/*! Turning Point — the living history notice: the way between its banners. AGPL-3.0-or-later (see LICENSE). Built on Open Historia. */
// A wire-service newsroom: newsprint, black ink and the red of a stop-press
// stamp. The button is an inked plate, the arrows and page markers are punched
// tape holes, the lettering a typewriter's.

export const LH_GROUND = "#ECE3CC";
export const LH_CARD = "#F6F0DF";
export const LH_INK = "#1E1B16";
export const LH_SOFT = "rgba(30,27,22,0.78)";
export const LH_FAINT = "rgba(30,27,22,0.26)";
export const LH_RED = "#B3261E";
export const LH_TAPE = "#D9CBA3";
export const LH_FACE = "Georgia, \"Times New Roman\", serif";
export const LH_TYPE = "\"Courier New\", Courier, monospace";

export const LIVING_HISTORY_CHROME = Object.freeze({
  button: {
    background: LH_INK,
    border: `2px solid ${LH_INK}`,
    borderRadius: "4px",
    color: LH_GROUND,
    fontFamily: LH_TYPE,
    fontWeight: 700,
    letterSpacing: "0.08em",
    textTransform: "uppercase",
  },
  arrow: {
    background: LH_CARD,
    border: `2px solid ${LH_INK}`,
    borderRadius: "999px",
    color: LH_INK,
  },
  // The markers and Skip sit outside the page, on the dark backdrop: newsprint-coloured there.
  dot: { on: LH_RED, off: "rgba(236,227,204,0.38)", radius: "999px" },
  skip: { color: "rgba(236,227,204,0.8)", fontFamily: LH_TYPE, letterSpacing: "0.05em" },
});
