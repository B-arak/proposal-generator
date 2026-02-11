import type {
  PricingInput,
  PricingResult,
  PricingComparison,
  BuildingCategory,
  HistoricalMatch,
} from '../types/pricing';
import { HISTORICAL_PROJECTS, getHistoricalStats } from './historicalProjects';
import { formatCurrency } from '../utils/formatting';

// ======================================================================
// נתוני תעריפים - מבוססים על נוהל תעריפים, ספר צהוב, ומידע שוק
// ======================================================================

/**
 * אחוז שכר טרחה מעלות בנייה - לפי סוג פרויקט
 * מקור: ספר צהוב + א.א.א.י + נתוני שוק
 */
const PERCENTAGE_RATES: Record<BuildingCategory, { min: number; typical: number; max: number }> = {
  residential_multi:    { min: 2.0, typical: 2.7, max: 3.5 },
  residential_private:  { min: 5.0, typical: 6.5, max: 8.0 },
  public_building:      { min: 3.0, typical: 4.0, max: 5.5 },
  commercial:           { min: 2.5, typical: 3.5, max: 4.5 },
  office:               { min: 2.5, typical: 3.5, max: 4.5 },
  industrial:           { min: 2.0, typical: 3.0, max: 4.0 },
  renovation:           { min: 6.0, typical: 8.0, max: 12.0 },
  tama38:               { min: 2.0, typical: 3.0, max: 4.0 },
  taba:                 { min: 0, typical: 0, max: 0 }, // לא רלוונטי
  feasibility:          { min: 0, typical: 0, max: 0 }, // לא רלוונטי
};

/**
 * תעריפים למ"ר - מבוססים על ספר צהוב החדש (2020/2021) + שוק
 * מחירים בש"ח למ"ר
 */
const PER_SQM_RATES: Record<BuildingCategory, { min: number; typical: number; max: number }> = {
  residential_multi:    { min: 80, typical: 150, max: 250 },
  residential_private:  { min: 200, typical: 350, max: 550 },
  public_building:      { min: 180, typical: 280, max: 400 },
  commercial:           { min: 120, typical: 200, max: 300 },
  office:               { min: 120, typical: 200, max: 300 },
  industrial:           { min: 60, typical: 120, max: 200 },
  renovation:           { min: 200, typical: 350, max: 600 },
  tama38:               { min: 80, typical: 130, max: 200 },
  taba:                 { min: 30, typical: 60, max: 100 },
  feasibility:          { min: 5, typical: 15, max: 30 },
};

/**
 * עלות בנייה ממוצעת למ"ר - לחישוב שיטת האחוזים כשאין אומדן
 * מעודכן ל-2025/2026
 */
const CONSTRUCTION_COST_PER_SQM: Record<BuildingCategory, number> = {
  residential_multi:    8500,
  residential_private:  10000,
  public_building:      9000,
  commercial:           7500,
  office:               8000,
  industrial:           5000,
  renovation:           6000,
  tama38:               8000,
  taba:                 0,
  feasibility:          0,
};

/**
 * מקדם מורכבות
 */
const COMPLEXITY_MULTIPLIER = {
  simple: 0.85,
  standard: 1.0,
  complex: 1.25,
};

/**
 * מקדם אזור
 */
const LOCATION_MULTIPLIER = {
  center: 1.1,
  periphery: 0.95,
};

// ======================================================================
// מנוע חישוב
// ======================================================================

function calculatePercentageMethod(input: PricingInput): PricingResult | null {
  const rates = PERCENTAGE_RATES[input.category];
  if (!rates.typical) return null;

  const constructionCost = input.estimatedConstructionCost
    || (input.areaSqm * CONSTRUCTION_COST_PER_SQM[input.category]);

  if (!constructionCost) return null;

  const complexityFactor = COMPLEXITY_MULTIPLIER[input.complexity];
  const locationFactor = LOCATION_MULTIPLIER[input.location];

  const basePercent = rates.typical;
  const adjustedPercent = basePercent * complexityFactor * locationFactor;
  const totalPrice = Math.round(constructionCost * (adjustedPercent / 100));
  const pricePerSqm = Math.round(totalPrice / input.areaSqm);

  const constructionCostFormatted = formatCurrency(constructionCost);
  return {
    method: 'percentage',
    methodName: 'אחוז מעלות בנייה',
    source: 'ספר צהוב / א.א.א.י',
    totalPrice,
    pricePerSqm,
    percentOfConstruction: Math.round(adjustedPercent * 100) / 100,
    breakdown: `${adjustedPercent.toFixed(1)}% × ${constructionCostFormatted} ₪ (אומדן בנייה)`,
    confidence: input.estimatedConstructionCost ? 'high' : 'medium',
    notes: input.estimatedConstructionCost
      ? 'מבוסס על אומדן בנייה שהוזן'
      : `אומדן בנייה מחושב: ${formatCurrency(CONSTRUCTION_COST_PER_SQM[input.category])} ₪/מ"ר`,
  };
}

function calculatePerSqmMethod(input: PricingInput): PricingResult {
  const rates = PER_SQM_RATES[input.category];
  const complexityFactor = COMPLEXITY_MULTIPLIER[input.complexity];
  const locationFactor = LOCATION_MULTIPLIER[input.location];

  // Scale factor - projects above 1000 sqm get lower per-sqm rate
  let scaleFactor = 1.0;
  if (input.areaSqm > 3000) scaleFactor = 0.7;
  else if (input.areaSqm > 1500) scaleFactor = 0.8;
  else if (input.areaSqm > 800) scaleFactor = 0.9;

  const baseRate = rates.typical;
  const adjustedRate = Math.round(baseRate * complexityFactor * locationFactor * scaleFactor);
  const totalPrice = adjustedRate * input.areaSqm;

  // Extras
  let extras = 0;
  let extrasDesc = '';
  if (input.includesInterior) {
    extras += totalPrice * 0.15;
    extrasDesc += ' + עיצוב פנים (15%)';
  }
  if (input.includesSupervision) {
    extras += totalPrice * 0.10;
    extrasDesc += ' + פיקוח (10%)';
  }
  if (input.includesFeasibility && input.category !== 'feasibility') {
    extras += 15000;
    extrasDesc += ' + בדיקת היתכנות';
  }

  const finalPrice = Math.round(totalPrice + extras);
  const constructionCost = input.areaSqm * CONSTRUCTION_COST_PER_SQM[input.category];
  const percent = constructionCost > 0 ? (finalPrice / constructionCost) * 100 : null;

  return {
    method: 'per_sqm',
    methodName: 'מחיר למ"ר',
    source: 'ספר צהוב חדש (2020) + שוק',
    totalPrice: finalPrice,
    pricePerSqm: Math.round(finalPrice / input.areaSqm),
    percentOfConstruction: percent ? Math.round(percent * 100) / 100 : null,
    breakdown: `${formatCurrency(adjustedRate)} ₪/מ"ר × ${formatCurrency(input.areaSqm)} מ"ר${extrasDesc}`,
    confidence: 'high',
    notes: scaleFactor < 1 ? `הנחת היקף (${Math.round((1 - scaleFactor) * 100)}%)` : '',
  };
}

function calculateHistoricalMethod(input: PricingInput): PricingResult | null {
  const stats = getHistoricalStats(input.category);
  if (!stats || stats.count < 1) return null;

  const complexityFactor = COMPLEXITY_MULTIPLIER[input.complexity];
  const locationFactor = LOCATION_MULTIPLIER[input.location];

  const adjustedRate = Math.round(stats.avgPricePerSqm * complexityFactor * locationFactor);
  const totalPrice = adjustedRate * input.areaSqm;

  const projectNames = stats.projects.map(p => p.name).join(', ');

  return {
    method: 'per_sqm',
    methodName: 'ניסיון קודם (אופיר)',
    source: `ממוצע ${stats.count} פרויקטים דומים`,
    totalPrice: Math.round(totalPrice),
    pricePerSqm: adjustedRate,
    percentOfConstruction: null,
    breakdown: `${formatCurrency(adjustedRate)} ₪/מ"ר (ממוצע היסטורי) × ${formatCurrency(input.areaSqm)} מ"ר`,
    confidence: stats.count >= 2 ? 'medium' : 'low',
    notes: `מבוסס על: ${projectNames}`,
  };
}

function findHistoricalMatch(input: PricingInput): HistoricalMatch | null {
  const matches = HISTORICAL_PROJECTS
    .filter(p => p.type === input.category)
    .map(p => {
      // Similarity score based on area proximity and same type
      const areaDiff = Math.abs(p.areaSqm - input.areaSqm) / Math.max(p.areaSqm, input.areaSqm);
      const similarity = Math.round((1 - areaDiff) * 100);
      return { project: p, similarity: Math.max(0, similarity) };
    })
    .sort((a, b) => b.similarity - a.similarity);

  if (matches.length === 0) return null;

  const best = matches[0];
  return {
    projectName: best.project.name,
    priceThen: best.project.totalPrice,
    areaSqm: best.project.areaSqm,
    pricePerSqm: best.project.pricePerSqm,
    date: best.project.date,
    similarity: best.similarity,
  };
}

// ======================================================================
// API ראשי
// ======================================================================

export function calculatePricing(input: PricingInput): PricingComparison {
  const results: PricingResult[] = [];

  // Method 1: Per-sqm (always available)
  results.push(calculatePerSqmMethod(input));

  // Method 2: Percentage of construction (when relevant)
  const percentResult = calculatePercentageMethod(input);
  if (percentResult) results.push(percentResult);

  // Method 3: Historical data
  const historicalResult = calculateHistoricalMethod(input);
  if (historicalResult) results.push(historicalResult);

  // Sort by confidence
  results.sort((a, b) => {
    const conf = { high: 3, medium: 2, low: 1 };
    return conf[b.confidence] - conf[a.confidence];
  });

  // Calculate recommendation
  const prices = results.map(r => r.totalPrice);
  const min = Math.min(...prices);
  const max = Math.max(...prices);

  // Sweet spot: weighted average, preferring per-sqm and historical
  const weights = results.map(r => {
    if (r.confidence === 'high') return 3;
    if (r.confidence === 'medium') return 2;
    return 1;
  });
  const totalWeight = weights.reduce((a, b) => a + b, 0);
  const sweet = Math.round(
    results.reduce((sum, r, i) => sum + r.totalPrice * weights[i], 0) / totalWeight
  );

  // Reasoning
  let reasoning = '';
  if (historicalResult && percentResult) {
    const diff = Math.abs(historicalResult.totalPrice - percentResult.totalPrice);
    const avg = (historicalResult.totalPrice + percentResult.totalPrice) / 2;
    const diffPercent = Math.round((diff / avg) * 100);
    if (diffPercent > 30) {
      reasoning = `יש פער של ${diffPercent}% בין התעריף הרשמי לניסיון שלך. שווה לבדוק למה.`;
    } else {
      reasoning = 'התעריף הרשמי והניסיון שלך קרובים - סימן טוב.';
    }
  } else {
    reasoning = 'מבוסס על תעריפים מקצועיים ונתוני שוק עדכניים.';
  }

  return {
    input,
    results,
    recommended: {
      min: Math.round(min * 0.9),
      max: Math.round(max * 1.1),
      sweet,
      reasoning,
    },
    historicalMatch: findHistoricalMatch(input),
  };
}
