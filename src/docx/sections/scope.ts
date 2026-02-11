import { Paragraph, TextRun, UnderlineType } from 'docx';
import type { Proposal } from '../../types/proposal';
import { RTL_PARAGRAPH, RTL_RUN } from '../styles';

export function buildScope(proposal: Proposal): Paragraph[] {
  const paragraphs: Paragraph[] = [];
  const includedItems = proposal.scopeItems.filter(s => s.isIncluded);

  if (includedItems.length === 0) return paragraphs;

  paragraphs.push(
    new Paragraph({
      ...RTL_PARAGRAPH,
      children: [
        new TextRun({
          ...RTL_RUN,
          text: 'תכולת העבודה:',
          bold: true,
          underline: { type: UnderlineType.SINGLE },
        }),
      ],
    })
  );

  paragraphs.push(
    new Paragraph({
      ...RTL_PARAGRAPH,
      children: [
        new TextRun({
          ...RTL_RUN,
          text: 'תכולת העבודה כוללת את כל שלבי התכנון האדריכלי, כמפורט להלן:',
        }),
      ],
    })
  );

  for (const item of includedItems) {
    paragraphs.push(
      new Paragraph({
        ...RTL_PARAGRAPH,
        indent: { start: 360 },
        children: [new TextRun({ ...RTL_RUN, text: '• ' + item.description })],
      })
    );
  }

  paragraphs.push(new Paragraph({ ...RTL_PARAGRAPH, children: [] }));

  return paragraphs;
}
