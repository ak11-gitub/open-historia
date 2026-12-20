/*! Turning Point — the rebrand notice's banners. AGPL-3.0-or-later (see LICENSE). Built on Open Historia's update kit. */
// The page the game's new name opens on: the dial from its logo, whose arrow
// swings off the old road and onto a new one, over a strip of the four moments
// the game now starts from. Flat shapes only (no gradients), nothing purple, and
// still when Reduce motion is on.

import React from "react";

import { Brackets, FeatureCards, Plate, Reveal, Rule, forever, motion, noticeDate, useNarrow, useStill } from "../updateKit.jsx";
import { TP_BRASS, TP_CARD, TP_FACE, TP_FAINT, TP_GROUND, TP_INK, TP_RED, TP_SOFT } from "./turningPointChrome.js";

const KEYFRAMES_ID = "oh-upd-turning-point";
if (typeof document !== "undefined" && !document.getElementById(KEYFRAMES_ID)) {
  const style = document.createElement("style");
  style.id = KEYFRAMES_ID;
  style.textContent = `
  @keyframes tpSwing { 0% { transform: rotate(-45deg); } 60% { transform: rotate(6deg); } 100% { transform: rotate(0deg); } }
  @keyframes tpPulse { 0%, 100% { transform: scale(1); } 50% { transform: scale(1.12); } }
  @keyframes tpTick { from { opacity: 0; transform: translateY(6px); } to { opacity: 1; transform: translateY(0); } }
  @media (prefers-reduced-motion: reduce) { .tp-dial *, .tp-years * { animation: none !important; } }
  `;
  document.head.appendChild(style);
}

const Dial = ({ size, still }) => (
  <svg className="tp-dial" height={size} viewBox="0 0 512 512" width={size} aria-hidden="true">
    <circle cx="256" cy="256" r="248" fill={TP_GROUND} />
    <circle cx="256" cy="256" r="232" fill="none" stroke={TP_BRASS} strokeWidth="10" />
    <circle cx="256" cy="256" r="212" fill="none" stroke={TP_BRASS} strokeDasharray="4 14" strokeWidth="2" opacity="0.7" />
    <path d="M256 420 L256 256" stroke="#6f6a5c" strokeLinecap="round" strokeWidth="26" />
    <path d="M256 256 L256 120" stroke="#6f6a5c" strokeDasharray="2 30" strokeLinecap="round" strokeWidth="14" />
    <g style={{ transformBox: "view-box", transformOrigin: "256px 256px", ...motion(still, "tpSwing", 1400, 500) }}>
      <path d="M256 256 L352 160" stroke={TP_INK} strokeLinecap="round" strokeWidth="26" />
      <path d="M318 136 L384 128 L376 194 Z" fill={TP_INK} stroke={TP_INK} strokeLinejoin="round" strokeWidth="10" />
    </g>
    <circle cx="256" cy="256" r="34" fill={TP_RED} stroke={TP_BRASS} strokeWidth="8" style={{ transformBox: "fill-box", transformOrigin: "center", ...forever(still, "tpPulse", 2600, 1900, "ease-in-out") }} />
  </svg>
);

const YEARS = ["1914", "1936", "1962", "Today"];

const Years = ({ still, narrow }) => (
  <div className="tp-years" style={{ alignItems: "center", display: "flex", gap: narrow ? "0.4rem" : "0.8rem", margin: "1.1rem 0 0.2rem" }}>
    {YEARS.map((year, index) => (
      <React.Fragment key={year}>
        {index > 0 && <div style={{ background: TP_FAINT, flex: 1, height: "2px", minWidth: "0.6rem" }} />}
        <div
          style={{
            border: `2px solid ${index === YEARS.length - 1 ? TP_BRASS : TP_FAINT}`,
            borderRadius: "999px",
            color: index === YEARS.length - 1 ? TP_BRASS : TP_INK,
            fontFamily: TP_FACE,
            fontSize: narrow ? "0.82rem" : "0.95rem",
            fontWeight: 700,
            padding: narrow ? "0.25rem 0.55rem" : "0.3rem 0.8rem",
            whiteSpace: "nowrap",
            ...motion(still, "tpTick", 450, 900 + index * 160),
          }}
        >
          {year}
        </div>
      </React.Fragment>
    ))}
  </div>
);

const TurningPoint = ({ banner, update }) => {
  const still = useStill();
  const narrow = useNarrow();
  return (
    <Plate surface={{ background: TP_GROUND, border: `1px solid ${TP_FAINT}`, borderRadius: "14px" }}>
      <Brackets colour={TP_BRASS} />
      <div style={{ padding: narrow ? "1.4rem 1.1rem" : "2rem 2.2rem" }}>
        <Reveal delay={120} style={{ alignItems: "center", display: "flex", flexDirection: narrow ? "column" : "row", gap: narrow ? "0.8rem" : "1.4rem", textAlign: narrow ? "center" : "left" }}>
          <Dial size={narrow ? 104 : 132} still={still} />
          <div style={{ minWidth: 0 }}>
            <div style={{ color: TP_BRASS, fontFamily: TP_FACE, fontSize: "0.78rem", letterSpacing: "0.22em", textTransform: "uppercase" }}>{noticeDate(update.date)}</div>
            <div style={{ color: TP_INK, fontFamily: TP_FACE, fontSize: narrow ? "1.9rem" : "2.5rem", fontWeight: 700, lineHeight: 1.1 }}>{banner.title}</div>
            {banner.subtitle && <div style={{ color: TP_SOFT, fontFamily: TP_FACE, fontSize: "1rem", marginTop: "0.35rem" }}>{banner.subtitle}</div>}
          </div>
        </Reveal>
        {banner.lead && (
          <Reveal delay={320}>
            <p style={{ color: TP_SOFT, fontFamily: TP_FACE, fontSize: "1.02rem", lineHeight: 1.55, margin: "1.1rem 0 0" }}>{banner.lead}</p>
          </Reveal>
        )}
        <Years narrow={narrow} still={still} />
        <Rule colour={TP_BRASS} />
        <FeatureCards accent={TP_BRASS} card={{ background: TP_CARD, border: `1px solid ${TP_FAINT}` }} caps={false} delay={500} font={TP_FACE} sections={banner.sections ?? []} soft={TP_SOFT} />
      </div>
    </Plate>
  );
};

export default TurningPoint;
