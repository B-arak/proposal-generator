import {
  Document, Packer, Paragraph, TextRun, Footer, AlignmentType,
} from 'docx';
import { saveAs } from 'file-saver';
import type { Proposal } from '../types/proposal';
import {
  PAGE_WIDTH, PAGE_HEIGHT,
  MARGIN_TOP, MARGIN_BOTTOM, MARGIN_RIGHT, MARGIN_LEFT,
  SIGNATURE_FONT, FONT_SIZE, FOOTER_COLOR,
} from './styles';
import { buildHeader } from './sections/header';
import { buildTitle } from './sections/title';
import { buildProjectDetails } from './sections/projectDetails';
import { buildScope } from './sections/scope';
import { buildPricing } from './sections/pricing';
import { buildNotes } from './sections/notes';
import { buildClosing } from './sections/closing';

function buildFooter(proposal: Proposal): Footer {
  const contactText = `${proposal.architect.nameHebrew}   ${proposal.architect.titleHebrew}     ${proposal.architect.phone}  ${proposal.architect.email}`;

  return new Footer({
    children: [
      new Paragraph({
        bidirectional: true,
        alignment: AlignmentType.CENTER,
        children: [
          new TextRun({
            rightToLeft: true,
            text: contactText,
            font: {
              ascii: SIGNATURE_FONT,
              hAnsi: SIGNATURE_FONT,
              cs: SIGNATURE_FONT,
            },
            size: FONT_SIZE,
            color: FOOTER_COLOR,
          }),
        ],
      }),
    ],
  });
}

export function buildDocument(proposal: Proposal): Document {
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const children: any[] = [
    ...buildHeader(proposal),
    ...buildTitle(`הצעת מחיר - ${proposal.project.name}`),
    ...buildProjectDetails(proposal),
    ...buildScope(proposal),
    ...buildPricing(proposal),
    ...buildNotes(proposal),
    ...buildClosing(proposal),
  ];

  return new Document({
    sections: [
      {
        properties: {
          page: {
            size: { width: PAGE_WIDTH, height: PAGE_HEIGHT },
            margin: {
              top: MARGIN_TOP,
              bottom: MARGIN_BOTTOM,
              right: MARGIN_RIGHT,
              left: MARGIN_LEFT,
              header: 708,
              footer: 708,
            },
          },
          bidi: true,
        } as any,
        footers: { default: buildFooter(proposal) },
        children,
      },
    ],
  });
}

export async function generateAndDownload(proposal: Proposal): Promise<void> {
  const doc = buildDocument(proposal);
  const blob = await Packer.toBlob(doc);
  const fileName = `הצעת מחיר - ${proposal.project.name} - אדריכל ${proposal.architect.nameHebrew}.docx`;
  saveAs(blob, fileName);
}
