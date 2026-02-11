import { Paragraph, TextRun, UnderlineType } from 'docx';
import type { Proposal } from '../../types/proposal';
import { RTL_PARAGRAPH, RTL_RUN } from '../styles';
import { formatCurrency } from '../../utils/formatting';

function sectionHeader(text: string): Paragraph {
  return new Paragraph({
    ...RTL_PARAGRAPH,
    children: [
      new TextRun({
        ...RTL_RUN,
        text,
        bold: true,
        underline: { type: UnderlineType.SINGLE },
      }),
    ],
  });
}

function detailLine(text: string): Paragraph {
  return new Paragraph({
    ...RTL_PARAGRAPH,
    indent: { start: 360 },
    children: [new TextRun({ ...RTL_RUN, text: '• ' + text })],
  });
}

export function buildProjectDetails(proposal: Proposal): Paragraph[] {
  const paragraphs: Paragraph[] = [];

  // Intro
  paragraphs.push(
    new Paragraph({
      ...RTL_PARAGRAPH,
      children: [new TextRun({ ...RTL_RUN, text: 'שלום רב,' })],
    })
  );

  paragraphs.push(
    new Paragraph({
      ...RTL_PARAGRAPH,
      children: [new TextRun({ ...RTL_RUN, text: proposal.introText })],
    })
  );

  paragraphs.push(new Paragraph({ ...RTL_PARAGRAPH, children: [] }));

  // Project details section
  const details: string[] = [];
  if (proposal.project.location) details.push(`מיקום: ${proposal.project.location}`);
  if (proposal.project.plotDetails) details.push(`פרטי מגרש: ${proposal.project.plotDetails}`);
  if (proposal.project.gushHelka) details.push(`גוש/חלקה: ${proposal.project.gushHelka}`);
  if (proposal.project.areaSqm) details.push(`שטח: ${formatCurrency(proposal.project.areaSqm)} מ"ר`);
  if (proposal.project.areaDunam) details.push(`שטח: ${proposal.project.areaDunam} דונם`);
  if (proposal.project.areaUnits) details.push(`מספר יחידות דיור: ${proposal.project.areaUnits}`);
  if (proposal.project.zoningInfo) details.push(`מצב תכנוני: ${proposal.project.zoningInfo}`);

  if (details.length > 0) {
    paragraphs.push(sectionHeader('נתוני הפרויקט:'));
    for (const d of details) {
      paragraphs.push(detailLine(d));
    }
    paragraphs.push(new Paragraph({ ...RTL_PARAGRAPH, children: [] }));
  }

  return paragraphs;
}
