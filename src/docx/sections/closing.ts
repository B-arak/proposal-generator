import { Paragraph, TextRun, AlignmentType } from 'docx';
import type { Proposal } from '../../types/proposal';
import { RTL_PARAGRAPH, SIGNATURE_RUN } from '../styles';

export function buildClosing(proposal: Proposal): Paragraph[] {
  return [
    new Paragraph({ ...RTL_PARAGRAPH, children: [] }),
    new Paragraph({ ...RTL_PARAGRAPH, children: [] }),
    new Paragraph({
      ...RTL_PARAGRAPH,
      alignment: AlignmentType.CENTER,
      children: [new TextRun({ ...SIGNATURE_RUN, text: proposal.closingText })],
    }),
    new Paragraph({
      ...RTL_PARAGRAPH,
      alignment: AlignmentType.CENTER,
      children: [
        new TextRun({
          ...SIGNATURE_RUN,
          text: `${proposal.architect.nameHebrew}, אדריכל`,
        }),
      ],
    }),
  ];
}
