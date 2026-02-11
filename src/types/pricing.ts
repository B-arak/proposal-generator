// === Pricing Calculator Types ===

export type BuildingCategory =
  | 'residential_multi'     // מגורים רוויים (דירות)
  | 'residential_private'   // מגורים פרטיים (וילה)
  | 'public_building'       // מבנה ציבור
  | 'commercial'            // מסחרי
  | 'office'                // משרדים
  | 'industrial'            // תעשייה
  | 'renovation'            // שיפוץ
  | 'tama38'                // תמ"א 38
  | 'taba'                  // תב"ע
  | 'feasibility';          // בדיקת היתכנות

export type PricingMethod =
  | 'percentage'      // אחוז מעלות הבנייה
  | 'per_sqm'         // מחיר למ"ר
  | 'per_unit'         // מחיר ליח"ד
  | 'fixed'           // מחיר קבוע
  | 'hourly';         // תעריף שעתי

export interface PricingInput {
  category: BuildingCategory;
  areaSqm: number;
  numberOfUnits?: number;         // יח"ד (לפרויקטים מגורים)
  estimatedConstructionCost?: number; // אומדן עלות בנייה (ש"ח)
  complexity: 'simple' | 'standard' | 'complex'; // רמת מורכבות
  location: 'center' | 'periphery'; // אזור
  includesInterior: boolean;       // כולל עיצוב פנים?
  includesSupervision: boolean;    // כולל פיקוח?
  includesFeasibility: boolean;    // כולל בדיקת היתכנות?
}

export interface PricingResult {
  method: PricingMethod;
  methodName: string;
  source: string;              // מקור (ספר צהוב, שוק, וכו')
  totalPrice: number;
  pricePerSqm: number;
  percentOfConstruction: number | null;
  breakdown: string;
  confidence: 'high' | 'medium' | 'low';
  notes: string;
}

export interface PricingComparison {
  input: PricingInput;
  results: PricingResult[];
  recommended: {
    min: number;
    max: number;
    sweet: number;              // נקודת מתוק - המחיר המומלץ
    reasoning: string;
  };
  historicalMatch: HistoricalMatch | null;
}

export interface HistoricalMatch {
  projectName: string;
  priceThen: number;
  areaSqm: number;
  pricePerSqm: number;
  date: string;
  similarity: number; // 0-100% match
}

export interface HistoricalProject {
  name: string;
  type: BuildingCategory;
  areaSqm: number;
  units?: number;
  totalPrice: number;
  pricePerSqm: number;
  date: string;
  location: string;
  notes: string;
}

export const BUILDING_CATEGORY_LABELS: Record<BuildingCategory, string> = {
  residential_multi: 'מגורים רוויים (דירות)',
  residential_private: 'מגורים פרטיים (וילה)',
  public_building: 'מבנה ציבור',
  commercial: 'מסחרי',
  office: 'משרדים',
  industrial: 'תעשייה',
  renovation: 'שיפוץ',
  tama38: 'תמ"א 38',
  taba: 'תב"ע',
  feasibility: 'בדיקת היתכנות',
};

export const BUILDING_CATEGORY_ICONS: Record<BuildingCategory, string> = {
  residential_multi: '🏢',
  residential_private: '🏡',
  public_building: '🏛️',
  commercial: '🏪',
  office: '🏬',
  industrial: '🏭',
  renovation: '🔨',
  tama38: '🏗️',
  taba: '📐',
  feasibility: '🔍',
};
