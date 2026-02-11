import type { Proposal } from '../types/proposal';

export interface ValidationError {
  field: string;
  message: string;
}

export function validateProposal(proposal: Proposal): ValidationError[] {
  const errors: ValidationError[] = [];

  if (!proposal.client.name.trim()) {
    errors.push({ field: 'client.name', message: 'שם הלקוח הוא שדה חובה' });
  }

  if (!proposal.project.name.trim()) {
    errors.push({ field: 'project.name', message: 'שם הפרויקט הוא שדה חובה' });
  }

  if (!proposal.pricing.totalPrice || proposal.pricing.totalPrice <= 0) {
    errors.push({ field: 'pricing.totalPrice', message: 'יש להזין מחיר' });
  }

  const totalPercent = proposal.paymentStages.reduce((sum, s) => sum + s.percentage, 0);
  if (Math.abs(totalPercent - 100) > 0.01) {
    errors.push({
      field: 'paymentStages',
      message: `שלבי התשלום מסתכמים ב-${totalPercent}% (חייב להיות 100%)`,
    });
  }

  if (proposal.paymentStages.length === 0) {
    errors.push({ field: 'paymentStages', message: 'יש להוסיף לפחות שלב תשלום אחד' });
  }

  return errors;
}
