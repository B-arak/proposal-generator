import { Paragraph, TextRun, UnderlineType } from 'docx';
import type { Proposal } from '../../types/proposal';
import { RTL_PARAGRAPH, RTL_RUN } from '../styles';

export function buildNotes(proposal: Proposal): Paragraph[] {
  const paragraphs: Paragraph[] = [];
  const includedNotes = proposal.notes.filter(n => n.isIncluded);

  if (includedNotes.length === 0) return paragraphs;

  paragraphs.push(new Paragraph({ ...RTL_PARAGRAPH, children: [] }));

  paragraphs.push(
    new Paragraph({
      ...RTL_PARAGRAPH,
      children: [
        new TextRun({
          ...RTL_RUN,
          text: 'הערות:',
          bold: true,
          underline: { type: UnderlineType.SINGLE },
        }),
      ],
    })
  );

  for (const note of includedNotes) {
    // Replace placeholders
    let text = note.text
      .replace('{hourlyRate}', String(proposal.architect.hourlyRate))
      .replace('{validityDays}', String(proposal.validityDays));

    paragraphs.push(
      new Paragraph({
        ...RTL_PARAGRAPH,
        indent: { start: 360 },
        children: [new TextRun({ ...RTL_RUN, text: '• ' + text + ';' })],
      })
    );
  }

  return paragraphs;
}
