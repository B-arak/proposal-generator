import { Paragraph, TextRun, AlignmentType, UnderlineType } from 'docx';
import { RTL_PARAGRAPH, RTL_RUN } from '../styles';

export function buildTitle(titleText: string): Paragraph[] {
  return [
    new Paragraph({
      ...RTL_PARAGRAPH,
      alignment: AlignmentType.CENTER,
      children: [
        new TextRun({
          ...RTL_RUN,
          text: titleText,
          bold: true,
          underline: { type: UnderlineType.SINGLE },
        }),
      ],
    }),
    new Paragraph({ ...RTL_PARAGRAPH, children: [] }),
  ];
}
