const HEBREW_LETTERS = ['א', 'ב', 'ג', 'ד', 'ה', 'ו', 'ז', 'ח', 'ט', 'י', 'יא', 'יב', 'יג', 'יד', 'טו', 'טז', 'יז', 'יח', 'יט', 'כ'];

export function hebrewLetter(index: number): string {
  if (index < HEBREW_LETTERS.length) return HEBREW_LETTERS[index] + "'";
  return String(index + 1);
}

export function formatCurrency(amount: number): string {
  return amount.toLocaleString('he-IL');
}

export function formatDate(date: Date = new Date()): string {
  const d = date.getDate().toString().padStart(2, '0');
  const m = (date.getMonth() + 1).toString().padStart(2, '0');
  const y = date.getFullYear();
  return `${d}/${m}/${y}`;
}

export function generateId(): string {
  return Math.random().toString(36).substring(2, 9);
}
