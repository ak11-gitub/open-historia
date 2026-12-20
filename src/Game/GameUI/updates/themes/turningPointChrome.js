/*! Turning Point — the rebrand notice: the way between its banners. AGPL-3.0-or-later (see LICENSE). Built on Open Historia. */
// Brass on charcoal, the colours of the new logo: the button a brass plate, the
// arrows and page markers ringed like the dial's bezel, a serif hand.

export const TP_GROUND = "#141416";
export const TP_CARD = "#1d1b18";
export const TP_BRASS = "#D4A64A";
export const TP_RED = "#8C2230";
export const TP_INK = "#E8DCC0";
export const TP_SOFT = "rgba(232,220,192,0.74)";
export const TP_FAINT = "rgba(232,220,192,0.28)";
export const TP_FACE = "Georgia, \"Times New Roman\", serif";

export const TURNING_POINT_CHROME = Object.freeze({
  button: {
    background: TP_BRASS,
    border: `2px solid ${TP_BRASS}`,
    borderRadius: "10px",
    color: "#141416",
    fontFamily: TP_FACE,
    fontWeight: 800,
    letterSpacing: "0.04em",
  },
  arrow: {
    background: TP_CARD,
    border: `2px solid ${TP_BRASS}`,
    borderRadius: "999px",
    color: TP_BRASS,
  },
  dot: { on: TP_BRASS, off: TP_FAINT, radius: "999px" },
  skip: { color: TP_SOFT, fontFamily: TP_FACE, letterSpacing: "0.03em" },
});
