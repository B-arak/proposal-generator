import {
  Paragraph, TextRun, Table, TableRow, TableCell,
  WidthType, AlignmentType, UnderlineType, BorderStyle,
} from 'docx';
import type { Proposal } from '../../types/proposal';
import { RTL_PARAGRAPH, RTL_RUN, BODY_FONT, FONT_SIZE } from '../styles';
import { formatCurrency, hebrewLetter } from '../../utils/formatting';

const cellBorders = {
  top: { style: BorderStyle.SINGLE, size: 1, color: '000000' },
  bottom: { style: BorderStyle.SINGLE, size: 1, color: '000000' },
  left: { style: BorderStyle.SINGLE, size: 1, color: '000000' },
  right: { style: BorderStyle.SINGLE, size: 1, color: '000000' },
};

function cell(text: string, bold = false, alignment: (typeof AlignmentType)[keyof typeof AlignmentType] = AlignmentType.RIGHT): TableCell {
  return new TableCell({
    borders: cellBorders,
    children: [
      new Paragraph({
        bidirectional: true,
        alignment,
        children: [
          new TextRun({
            rightToLeft: true,
            text,
            bold,
            font: { ascii: BODY_FONT, hAnsi: BODY_FONT, cs: BODY_FONT },
            size: FONT_SIZE,
          }),
        ],
      }),
    ],
  });
}

export function buildPricing(proposal: Proposal): Paragraph[] {
  const paragraphs: Paragraph[] = [];
  const price = proposal.pricing;

  // Price section header
  paragraphs.push(
    new Paragraph({
      ...RTL_PARAGRAPH,
      children: [
        new TextRun({
          ...RTL_RUN,
          text: 'שכר מבוקש:',
          bold: true,
          underline: { type: UnderlineType.SINGLE },
        }),
      ],
    })
  );

  // Price line
  const vatText = price.includesVAT ? 'כולל מע"מ' : 'בתוספת מע"מ';
  const priceText = `${formatCurrency(price.totalPrice || 0)} ₪ ${vatText}`;
  paragraphs.push(
    new Paragraph({
      ...RTL_PARAGRAPH,
      children: [new TextRun({ ...RTL_RUN, text: priceText })],
    })
  );

  // Per-sqm overage
  if (price.perSqmOverage) {
    const overageText = price.overageNote
      ? price.overageNote
      : `עבור שטח נוסף מעבר לתכולה, התשלום יהיה ${formatCurrency(price.perSqmOverage)} ₪ למ"ר בתוספת מע"מ`;
    paragraphs.push(
      new Paragraph({
        ...RTL_PARAGRAPH,
        children: [new TextRun({ ...RTL_RUN, text: overageText })],
      })
    );
  }

  paragraphs.push(new Paragraph({ ...RTL_PARAGRAPH, children: [] }));

  // Payment stages header
  paragraphs.push(
    new Paragraph({
      ...RTL_PARAGRAPH,
      children: [
        new TextRun({
          ...RTL_RUN,
          text: 'אבני דרך לתשלום:',
          bold: true,
          underline: { type: UnderlineType.SINGLE },
        }),
      ],
    })
  );

  // Payment stages table
  const headerRow = new TableRow({
    children: [
      cell('שלב', true, AlignmentType.CENTER),
      cell('%', true, AlignmentType.CENTER),
      cell('אבן דרך', true, AlignmentType.CENTER),
    ],
  });

  const stageRows = proposal.paymentStages.map((stage, i) =>
    new TableRow({
      children: [
        cell(hebrewLetter(i), false, AlignmentType.CENTER),
        cell(`${stage.percentage}%`, false, AlignmentType.CENTER),
        cell(stage.description),
      ],
    })
  );

  // Total row
  const totalRow = new TableRow({
    children: [
      cell('סה"כ', true, AlignmentType.CENTER),
      cell('100%', true, AlignmentType.CENTER),
      cell(''),
    ],
  });

  const table = new Table({
    rows: [headerRow, ...stageRows, totalRow],
    width: { size: 100, type: WidthType.PERCENTAGE },
    visuallyRightToLeft: true,
  });

  paragraphs.push(new Paragraph({ ...RTL_PARAGRAPH, children: [] }));

  return [...paragraphs, table as unknown as Paragraph];
}
