/*! Turning Point — the living history notice's banners. AGPL-3.0-or-later (see LICENSE). Built on Open Historia's update kit. */
// A newsroom on the day the update lands: a desk calendar whose leaves flip
// from 1914 to today's own date (the Modern Day scenario now starts on it), a
// strip of wire-service tape running the years the scenarios begin in, and a
// red stop-press stamp. Two pages: `scene: "today"` (the calendar) and
// `scene: "flags"` (a line of pennants rising on their staffs, for the flags of
// each era). Flat shapes only, nothing purple, still when Reduce motion is on.

import React from "react";

import { Brackets, FeatureCards, Plate, Reveal, Rule, forever, motion, noticeDate, useNarrow, useStill } from "../updateKit.jsx";
import { LH_CARD, LH_FACE, LH_FAINT, LH_GROUND, LH_INK, LH_RED, LH_SOFT, LH_TAPE, LH_TYPE } from "./livingHistoryChrome.js";

const KEYFRAMES_ID = "oh-upd-living-history";
if (typeof document !== "undefined" && !document.getElementById(KEYFRAMES_ID)) {
  const style = document.createElement("style");
  style.id = KEYFRAMES_ID;
  style.textContent = `
  @keyframes lhFlip { 0% { transform: rotateX(0deg); opacity: 1; } 100% { transform: rotateX(-100deg); opacity: 0; } }
  @keyframes lhTape { from { transform: translateX(0); } to { transform: translateX(-50%); } }
  @keyframes lhStamp { 0% { transform: scale(2.2) rotate(-14deg); opacity: 0; } 70% { transform: scale(0.94) rotate(-8deg); opacity: 1; } 100% { transform: scale(1) rotate(-8deg); opacity: 1; } }
  @keyframes lhRaise { from { transform: translateY(var(--lh-drop, 60px)); } to { transform: translateY(0); } }
  @keyframes lhWave { 0%, 100% { transform: skewY(0deg) scaleX(1); } 50% { transform: skewY(-5deg) scaleX(0.94); } }
  @media (prefers-reduced-motion: reduce) { .lh-art * { animation: none !important; } }
  `;
  document.head.appendChild(style);
}

const LEAVES = ["1914", "1936", "1939", "1962", "1989"];
const YEARS = ["1914", "1936", "1939", "1962", "1989", "Today"];

// The desk calendar: the old years' leaves flip away one after another and
// leave today's date, the day the player opens this.
const Calendar = ({ still, size }) => {
  const today = new Date();
  const day = String(today.getDate());
  const month = today.toLocaleDateString(undefined, { month: "short" }).toUpperCase();
  const year = String(today.getFullYear());
  const leaf = (key, children, style) => (
    <div key={key} style={{ background: LH_CARD, border: `2px solid ${LH_INK}`, borderRadius: "6px", inset: 0, position: "absolute", transformOrigin: "50% 0%", ...style }}>
      <div style={{ background: LH_RED, borderBottom: `2px solid ${LH_INK}`, height: "22%" }} />
      <div style={{ alignItems: "center", color: LH_INK, display: "flex", flexDirection: "column", fontFamily: LH_TYPE, height: "78%", justifyContent: "center" }}>{children}</div>
    </div>
  );
  return (
    <div aria-hidden="true" className="lh-art" style={{ flex: "none", height: size, perspective: "600px", position: "relative", width: size * 0.86 }}>
      {leaf("today", (
        <>
          <div style={{ fontSize: size * 0.11, fontWeight: 700, letterSpacing: "0.1em" }}>{month}</div>
          <div style={{ fontFamily: LH_FACE, fontSize: size * 0.36, fontWeight: 700, lineHeight: 1 }}>{day}</div>
          <div style={{ fontSize: size * 0.1 }}>{year}</div>
        </>
      ), {})}
      {!still && LEAVES.slice().reverse().map((leafYear, index) => leaf(leafYear, (
        <div style={{ fontFamily: LH_FACE, fontSize: size * 0.24, fontWeight: 700 }}>{leafYear}</div>
      ), motion(still, "lhFlip", 420, 500 + (LEAVES.length - 1 - index) * 380, "cubic-bezier(0.5, 0, 0.75, 0)")))}
    </div>
  );
};

// The wire-service tape, punched along its edges, running the scenario years.
const Tape = ({ still, narrow }) => {
  const run = [...YEARS, ...YEARS];
  return (
    <div aria-hidden="true" className="lh-art" style={{ background: LH_TAPE, borderBottom: `2px dashed ${LH_FAINT}`, borderTop: `2px dashed ${LH_FAINT}`, margin: "1.1rem 0 0.3rem", overflow: "hidden", padding: "0.35rem 0" }}>
      <div style={{ display: "flex", gap: narrow ? "1.2rem" : "2rem", width: "max-content", ...forever(still, "lhTape", 16000, 0, "linear") }}>
        {run.map((year, index) => (
          <span key={`${year}-${index}`} style={{ color: year === "Today" ? LH_RED : LH_INK, fontFamily: LH_TYPE, fontSize: narrow ? "0.85rem" : "0.95rem", fontWeight: 700, letterSpacing: "0.15em", textTransform: "uppercase", whiteSpace: "nowrap" }}>
            {year} {"\u2022"}
          </span>
        ))}
      </div>
    </div>
  );
};

// A line of pennants on staffs, each rising in turn and stirring in the wind:
// plain stripes and fields in the colours of the eras' flags, not any one flag.
const PENNANTS = [
  ["#1E1B16", "#ECE3CC", "#B3261E"],
  ["#C9A227", "#1E1B16", "#ECE3CC"],
  ["#B3261E", "#ECE3CC", "#2E5A88"],
  ["#2E6B3A", "#ECE3CC", "#B3261E"],
  ["#2E5A88", "#C9A227", "#2E5A88"],
  ["#B3261E", "#C9A227", "#B3261E"],
];

const Pennants = ({ still, narrow }) => (
  <svg aria-hidden="true" className="lh-art oh-upd-svg" height={narrow ? 90 : 120} style={{ display: "block", margin: "1rem auto 0.2rem", maxWidth: "100%" }} viewBox="0 0 600 140" width={narrow ? 340 : 560}>
    <line stroke={LH_INK} strokeWidth="3" x1="0" x2="600" y1="136" y2="136" />
    {PENNANTS.map((stripes, index) => {
      const x = 40 + index * 96;
      return (
        <g key={x} style={{ "--lh-drop": "70px", ...motion(still, "lhRaise", 700, 300 + index * 220) }}>
          <line stroke={LH_INK} strokeLinecap="round" strokeWidth="4" x1={x} x2={x} y1="20" y2="136" />
          <circle cx={x} cy="18" fill={LH_INK} r="4" />
          <g style={{ transformBox: "fill-box", transformOrigin: "0% 50%", ...forever(still, "lhWave", 2400 + index * 170, 1200 + index * 220, "ease-in-out") }}>
            {stripes.map((colour, stripe) => (
              <rect fill={colour} height="14" key={colour + stripe} stroke={LH_INK} strokeWidth="1.5" width="62" x={x + 2} y={24 + stripe * 14} />
            ))}
          </g>
        </g>
      );
    })}
  </svg>
);

const Stamp = ({ still }) => (
  <div aria-hidden="true" className="lh-art" style={{ border: `3px solid ${LH_RED}`, borderRadius: "6px", color: LH_RED, flex: "none", fontFamily: LH_TYPE, fontSize: "0.8rem", fontWeight: 700, letterSpacing: "0.18em", padding: "0.25rem 0.55rem", textTransform: "uppercase", transform: "rotate(-8deg)", ...motion(still, "lhStamp", 520, 2600) }}>
    Stop press
  </div>
);

const LivingHistory = ({ banner, update }) => {
  const still = useStill();
  const narrow = useNarrow();
  const flags = banner.scene === "flags";
  return (
    <Plate surface={{ background: LH_GROUND, border: `2px solid ${LH_INK}`, borderRadius: "10px" }}>
      <Brackets colour={LH_INK} />
      <div style={{ padding: narrow ? "1.4rem 1.1rem" : "2rem 2.2rem" }}>
        <Reveal delay={120} style={{ alignItems: "center", display: "flex", flexDirection: narrow ? "column" : "row", gap: narrow ? "0.8rem" : "1.4rem", textAlign: narrow ? "center" : "left" }}>
          {!flags && <Calendar size={narrow ? 96 : 124} still={still} />}
          <div style={{ flex: 1, minWidth: 0 }}>
            <div style={{ alignItems: "center", display: "flex", gap: "0.8rem", justifyContent: narrow ? "center" : "flex-start" }}>
              <div style={{ color: LH_RED, fontFamily: LH_TYPE, fontSize: "0.8rem", fontWeight: 700, letterSpacing: "0.2em", textTransform: "uppercase" }}>{noticeDate(update.date)}</div>
              {!flags && !narrow && <Stamp still={still} />}
            </div>
            <div style={{ color: LH_INK, fontFamily: LH_FACE, fontSize: narrow ? "1.9rem" : "2.5rem", fontWeight: 700, lineHeight: 1.1 }}>{banner.title}</div>
            {banner.subtitle && <div style={{ color: LH_SOFT, fontFamily: LH_FACE, fontSize: "1rem", fontStyle: "italic", marginTop: "0.35rem" }}>{banner.subtitle}</div>}
          </div>
        </Reveal>
        {flags && <Pennants narrow={narrow} still={still} />}
        {banner.lead && (
          <Reveal delay={320}>
            <p style={{ color: LH_SOFT, fontFamily: LH_FACE, fontSize: "1.02rem", lineHeight: 1.55, margin: "1.1rem 0 0" }}>{banner.lead}</p>
          </Reveal>
        )}
        {!flags && <Tape narrow={narrow} still={still} />}
        <Rule colour={LH_INK} />
        <FeatureCards accent={LH_RED} card={{ background: LH_CARD, border: `1px solid ${LH_FAINT}` }} caps={false} delay={500} font={LH_FACE} sections={banner.sections ?? []} soft={LH_SOFT} />
      </div>
    </Plate>
  );
};

export default LivingHistory;
