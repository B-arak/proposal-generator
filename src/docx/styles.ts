import { AlignmentType } from 'docx';

export const BODY_FONT = 'David';
export const SIGNATURE_FONT = 'Varela Round';
export const FONT_SIZE = 24; // 12pt in half-points
export const FOOTER_COLOR = '002060';

export const PAGE_WIDTH = 11906; // A4 in twips
export const PAGE_HEIGHT = 16838;
export const MARGIN_TOP = 1440;
export const MARGIN_BOTTOM = 1440;
export const MARGIN_RIGHT = 1800;
export const MARGIN_LEFT = 1800;

export const RTL_PARAGRAPH = {
  bidirectional: true,
  alignment: AlignmentType.JUSTIFIED,
};

export const RTL_RUN = {
  rightToLeft: true as const,
  font: { ascii: BODY_FONT, hAnsi: BODY_FONT, cs: BODY_FONT },
  size: FONT_SIZE,
};

export const SIGNATURE_RUN = {
  rightToLeft: true as const,
  font: { ascii: SIGNATURE_FONT, hAnsi: SIGNATURE_FONT, cs: SIGNATURE_FONT },
  size: FONT_SIZE,
};
