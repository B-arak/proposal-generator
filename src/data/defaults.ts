import type { ArchitectProfile, NoteItem, ScopeItem, ProjectType } from '../types/proposal';

export const DEFAULT_ARCHITECT: ArchitectProfile = {
  nameHebrew: 'אופיר בקר',
  titleHebrew: 'אדריכל ים בע"מ',
  phone: '052-7577206',
  email: 'ophir.b.arch@gmail.com',
  hourlyRate: 350,
  defaultValidityDays: 30,
  footerColor: '#002060',
  bodyFont: 'David',
  signatureFont: 'Varela Round',
};

export const DEFAULT_NOTES: NoteItem[] = [
  { id: 'n1', text: 'השכר המבוקש אינו כולל מע"מ, העתקות ושליחויות', isIncluded: true },
  { id: 'n2', text: 'השכר אינו כולל שכר יועצים / מודדים / סקרים / בדיקות', isIncluded: true },
  { id: 'n3', text: 'חשבוניות חלקיות בהתאם להתקדמות אבני הדרך', isIncluded: true },
  { id: 'n4', text: 'תנאי תשלום: שוטף + 30 ימים מיום החשבונית', isIncluded: true },
  { id: 'n5', text: 'השכר צמוד למדד המחירים לצרכן הידוע ביום הגשת ההצעה', isIncluded: true },
  { id: 'n6', text: 'שינויים מהותיים יתומחרו בנפרד בתיאום עם המזמין', isIncluded: true },
  { id: 'n7', text: 'ישיבות ועדות ערר יחויבו בתעריף שעתי של {hourlyRate} ₪ + מע"מ', isIncluded: true },
  { id: 'n8', text: 'תוקף ההצעה {validityDays} ימים מיום שליחתה', isIncluded: true },
  { id: 'n9', text: 'זכויות היוצרים שמורות לאדריכל', isIncluded: true },
];

const SCOPE_RESIDENTIAL: ScopeItem[] = [
  { id: 's1', description: 'תכנון סכמטי בקנ"מ 1:200', isIncluded: true },
  { id: 's2', description: 'תכנון מפורט בקנ"מ 1:100', isIncluded: true },
  { id: 's3', description: 'תכנון לביצוע בקנ"מ 1:50', isIncluded: true },
  { id: 's4', description: 'הגשת בקשה להיתר בנייה', isIncluded: true },
  { id: 's5', description: 'ליווי מול הרשויות עד קבלת היתר', isIncluded: true },
  { id: 's6', description: 'הכנת תכניות ביצוע', isIncluded: true },
  { id: 's7', description: 'ליווי אדריכלי בשלב הביצוע', isIncluded: true },
  { id: 's8', description: 'ליווי עד מסירת דירות', isIncluded: true },
];

const SCOPE_TAMA: ScopeItem[] = [
  { id: 's1', description: 'בדיקת היתכנות ותכנון ראשוני', isIncluded: true },
  { id: 's2', description: 'תכנון ארכיטקטוני מלא כולל חזיתות', isIncluded: true },
  { id: 's3', description: 'הגשת בקשה להיתר בנייה על פי תמ"א 38', isIncluded: true },
  { id: 's4', description: 'ליווי מול הרשויות עד קבלת היתר', isIncluded: true },
  { id: 's5', description: 'הכנת תכניות ביצוע מפורטות', isIncluded: true },
  { id: 's6', description: 'ליווי אדריכלי בשלב הביצוע', isIncluded: true },
  { id: 's7', description: 'תכנון פנים דירות חדשות', isIncluded: true },
];

const SCOPE_PUBLIC: ScopeItem[] = [
  { id: 's1', description: 'תכנון סכמטי בקנ"מ 1:200', isIncluded: true },
  { id: 's2', description: 'תכנון מפורט בקנ"מ 1:100', isIncluded: true },
  { id: 's3', description: 'תכנון לביצוע בקנ"מ 1:50', isIncluded: true },
  { id: 's4', description: 'הגשת בקשה להיתר בנייה', isIncluded: true },
  { id: 's5', description: 'ליווי מול הרשויות עד קבלת היתר', isIncluded: true },
  { id: 's6', description: 'הכנת תכניות ביצוע ומפרטים', isIncluded: true },
  { id: 's7', description: 'ליווי אדריכלי בשלב הביצוע', isIncluded: true },
];

const SCOPE_FEASIBILITY: ScopeItem[] = [
  { id: 's1', description: 'בדיקת מצב תכנוני קיים', isIncluded: true },
  { id: 's2', description: 'בדיקת זכויות בנייה', isIncluded: true },
  { id: 's3', description: 'הכנת חלופות תכנוניות', isIncluded: true },
  { id: 's4', description: 'הכנת דו"ח היתכנות מסכם', isIncluded: true },
];

const SCOPE_TABA: ScopeItem[] = [
  { id: 's1', description: 'הכנת תכנית בינוי ופיתוח', isIncluded: true },
  { id: 's2', description: 'הכנת מסמכי תב"ע', isIncluded: true },
  { id: 's3', description: 'ליווי מול הוועדה המקומית', isIncluded: true },
  { id: 's4', description: 'ליווי מול הוועדה המחוזית', isIncluded: true },
  { id: 's5', description: 'תיקונים והשלמות עד אישור התכנית', isIncluded: true },
];

export const DEFAULT_SCOPE_BY_TYPE: Record<ProjectType, ScopeItem[]> = {
  residential: SCOPE_RESIDENTIAL,
  tama38_2: SCOPE_TAMA,
  public_building: SCOPE_PUBLIC,
  feasibility: SCOPE_FEASIBILITY,
  taba: SCOPE_TABA,
  custom: [],
};

export const DEFAULT_CLOSING_TEXT = 'בברכת הצלחה רבה,';

export const DEFAULT_INTRO_TEMPLATES: Record<ProjectType, string> = {
  residential: 'בהמשך לפגישתנו, להלן הצעתי לתכנון אדריכלי של הפרויקט.',
  tama38_2: 'בהמשך לפגישתנו, להלן הצעתי לתכנון אדריכלי במסגרת תמ"א 38/2.',
  public_building: 'בהמשך לפגישתנו אשמח להגיש את הצעתי לתכנון אדריכלי של הפרויקט.',
  feasibility: 'בהמשך לפגישתנו, להלן הצעתי לביצוע בדיקת היתכנות עבור הפרויקט.',
  taba: 'בהמשך לפגישתנו, להלן הצעתי להכנת תכנית בניין עיר.',
  custom: 'בהמשך לפגישתנו, להלן הצעתי.',
};
