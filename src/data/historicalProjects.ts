import type { HistoricalProject } from '../types/pricing';

/**
 * נתונים מ-7 ההצעות הקיימות של אופיר בקר
 * שימש כבסיס לניתוח מגמות תמחור
 */
export const HISTORICAL_PROJECTS: HistoricalProject[] = [
  {
    name: 'גלובוס - מגרשים 603-604 עיר היין אשקלון',
    type: 'residential_multi',
    areaSqm: 580, // שטח בנייה
    units: undefined,
    totalPrice: 480000,
    pricePerSqm: 828, // 480000 / 580
    date: '02/2026',
    location: 'אשקלון',
    notes: 'שני מגרשים, 49.54 דונם, תעריף נוסף 350 ₪/מ"ר',
  },
  {
    name: 'תמ"א 38/2 דוד רמז 3 אשקלון',
    type: 'tama38',
    areaSqm: 4500, // ~45 יח"ד * ~100 מ"ר (הערכה)
    units: 45,
    totalPrice: 460000,
    pricePerSqm: 102, // 460000 / 4500
    date: '11/2022',
    location: 'אשקלון',
    notes: 'תמ"א 38/2 הריסה ובנייה, ~45 יח"ד',
  },
  {
    name: 'בדיקת היתכנות - תמ"א 38/2 דוד רמז 3',
    type: 'feasibility',
    areaSqm: 4500,
    units: undefined,
    totalPrice: 14000,
    pricePerSqm: 3,
    date: '11/2022',
    location: 'אשקלון',
    notes: 'בדיקת היתכנות בלבד - תמ"א 38/2',
  },
  {
    name: 'בית כנסת מרכזי - כרמי הנדיב',
    type: 'public_building',
    areaSqm: 900,
    units: undefined,
    totalPrice: 200000,
    pricePerSqm: 222,
    date: '11/2023',
    location: 'כרמי הנדיב',
    notes: 'מבנה ציבור, תעריף נוסף 230 ₪/מ"ר מעל 900 מ"ר',
  },
  {
    name: 'בית כנסת - קהילת עמיצור צור הדסה',
    type: 'public_building',
    areaSqm: 500,
    units: undefined,
    totalPrice: 150000,
    pricePerSqm: 300,
    date: '02/2025',
    location: 'צור הדסה',
    notes: 'מבנה ציבור, תעריף נוסף 230 ₪/מ"ר מעל 500 מ"ר',
  },
  {
    name: 'מבנה ציבור משולב - גני איילון לוד',
    type: 'public_building',
    areaSqm: 2300,
    units: undefined,
    totalPrice: 550000,
    pricePerSqm: 239,
    date: '01/2026',
    location: 'לוד',
    notes: 'מבנה ציבור משולב, תעריף נוסף 220 ₪/מ"ר מעל 2300 מ"ר',
  },
  {
    name: 'נוה עמל הרצליה - תכנון מגורים',
    type: 'residential_multi',
    areaSqm: 1250, // ~1.25 דונם
    units: undefined,
    totalPrice: 73000,
    pricePerSqm: 58, // תכנון בלבד ללא ביצוע מלא
    date: '07/2023',
    location: 'הרצליה',
    notes: 'תכנון מגורים, 1.25 דונם, תעריף 350 ₪/מ"ר נוסף',
  },
];

/**
 * חישוב סטטיסטיקות מצטברות מהפרויקטים ההיסטוריים
 */
export function getHistoricalStats(category?: string) {
  const projects = category
    ? HISTORICAL_PROJECTS.filter(p => p.type === category)
    : HISTORICAL_PROJECTS;

  if (projects.length === 0) return null;

  const prices = projects.map(p => p.pricePerSqm);
  return {
    count: projects.length,
    avgPricePerSqm: Math.round(prices.reduce((a, b) => a + b, 0) / prices.length),
    minPricePerSqm: Math.min(...prices),
    maxPricePerSqm: Math.max(...prices),
    projects,
  };
}
