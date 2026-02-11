import { Paragraph, TextRun, AlignmentType } from 'docx';
import type { Proposal } from '../../types/proposal';
import { RTL_PARAGRAPH, RTL_RUN } from '../styles';

export function buildHeader(proposal: Proposal): Paragraph[] {
  const paragraphs: Paragraph[] = [];

  // בס"ד
  paragraphs.push(
    new Paragraph({
      ...RTL_PARAGRAPH,
      alignment: AlignmentType.RIGHT,
      children: [new TextRun({ ...RTL_RUN, text: 'בס"ד' })],
    })
  );

  // Hebrew date (if provided)
  if (proposal.hebrewDate) {
    paragraphs.push(
      new Paragraph({
        ...RTL_PARAGRAPH,
        alignment: AlignmentType.RIGHT,
        children: [new TextRun({ ...RTL_RUN, text: proposal.hebrewDate })],
      })
    );
  }

  // Gregorian date
  paragraphs.push(
    new Paragraph({
      ...RTL_PARAGRAPH,
      alignment: AlignmentType.RIGHT,
      children: [new TextRun({ ...RTL_RUN, text: proposal.gregorianDate })],
    })
  );

  // Empty line
  paragraphs.push(new Paragraph({ ...RTL_PARAGRAPH, children: [] }));

  // "לכבוד" + client name
  const clientLine = `לכבוד ${proposal.client.title} ${proposal.client.name},`.replace(/\s+/g, ' ');
  paragraphs.push(
    new Paragraph({
      ...RTL_PARAGRAPH,
      children: [new TextRun({ ...RTL_RUN, text: clientLine })],
    })
  );

  // Organization (if provided)
  if (proposal.client.organization) {
    paragraphs.push(
      new Paragraph({
        ...RTL_PARAGRAPH,
        children: [new TextRun({ ...RTL_RUN, text: proposal.client.organization + ',' })],
      })
    );
  }

  // Empty line
  paragraphs.push(new Paragraph({ ...RTL_PARAGRAPH, children: [] }));

  return paragraphs;
}
