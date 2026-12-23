"use client";

import Link from "next/link";
import type { ReactNode } from "react";

const N = "#000572";
const G = "#00ff66";

function Art({ label, children }: { label: string; children: ReactNode }) {
  return (
    <svg width="220" height="202" viewBox="0 0 240 220" role="img" aria-label={label}>
      {children}
    </svg>
  );
}

function Bars({ x, y, widths, fill = N, opacity = 0.18 }: { x: number; y: number; widths: number[]; fill?: string; opacity?: number }) {
  return (
    <>
      {widths.map((w, i) => (
        <rect key={i} x={x} y={y + i * 12} width={w} height="5" rx="2.5" fill={fill} opacity={opacity} />
      ))}
    </>
  );
}

function Tick({ cx, cy }: { cx: number; cy: number }) {
  return (
    <>
      <circle cx={cx} cy={cy} r="32" fill={G} stroke={N} strokeWidth="6" />
      <path d={`M${cx - 14} ${cy} l10 10 l19 -20`} fill="none" stroke={N} strokeWidth="6" strokeLinecap="round" strokeLinejoin="round" />
    </>
  );
}

function Person({ x, y, fill = N }: { x: number; y: number; fill?: string }) {
  return (
    <>
      <circle cx={x} cy={y} r="11" fill={fill} />
      <path d={`M${x - 19} ${y + 36} a19 19 0 0 1 38 0 z`} fill={fill} />
    </>
  );
}

// Content digitization page
export const unpackArt = (
  <Art label="Manual pages spread out, one passage highlighted">
    <rect x="42" y="62" width="92" height="128" rx="6" fill={N} opacity=".1" transform="rotate(-12 80 130)" />
    <rect x="56" y="48" width="100" height="140" rx="6" fill={N} opacity=".2" />
    <g transform="rotate(10 140 100)">
      <rect x="90" y="24" width="100" height="136" rx="6" fill="#fff" />
      <rect x="104" y="40" width="44" height="8" rx="4" fill={N} />
      <Bars x={104} y={62} widths={[72, 66, 72, 54]} />
      <rect x="100" y="110" width="80" height="16" rx="4" fill={G} opacity=".55" />
      <Bars x={104} y={115} widths={[68]} opacity={0.7} />
      <Bars x={104} y={136} widths={[60]} />
    </g>
  </Art>
);

export const reshapeArt = (
  <Art label="Short lesson cards with a quiz">
    <rect x="66" y="26" width="156" height="84" rx="10" fill={N} opacity=".1" />
    <rect x="48" y="66" width="156" height="84" rx="10" fill={N} opacity=".2" />
    <rect x="30" y="108" width="156" height="84" rx="10" fill="#fff" />
    <circle cx="58" cy="136" r="13" fill={G} />
    <path d="M54 129 L65 136 L54 143 Z" fill={N} />
    <Bars x={82} y={128} widths={[84, 58]} opacity={0.25} />
    <rect x="44" y="164" width="38" height="14" rx="7" fill="none" stroke={N} strokeWidth="1.5" />
    <rect x="90" y="164" width="38" height="14" rx="7" fill={N} />
    <rect x="136" y="164" width="38" height="14" rx="7" fill="none" stroke={N} strokeWidth="1.5" />
  </Art>
);

export const buildArt = (
  <Art label="A course screen with an approval tick">
    <rect x="22" y="40" width="190" height="142" rx="10" fill="#fff" />
    {[38, 50, 62].map((cx) => (
      <circle key={cx} cx={cx} cy="55" r="3.5" fill={N} opacity=".3" />
    ))}
    <rect x="36" y="72" width="70" height="60" rx="6" fill={N} />
    <path d="M64 91 L81 102 L64 113 Z" fill="#fff" />
    <Bars x={118} y={78} widths={[78, 66, 72, 48]} />
    <Bars x={36} y={146} widths={[158, 120]} />
    <Tick cx={198} cy={166} />
  </Art>
);

export const phoneArt = (
  <Art label="A phone showing a lesson and progress">
    <rect x="66" y="10" width="108" height="200" rx="20" fill="#fff" />
    <rect x="102" y="18" width="36" height="7" rx="3.5" fill={N} />
    <rect x="78" y="36" width="84" height="66" rx="8" fill={N} />
    <path d="M112 57 L131 69 L112 81 Z" fill={G} />
    <Bars x={78} y={114} widths={[72, 54]} opacity={0.25} />
    <circle cx="120" cy="164" r="24" fill="none" stroke={N} strokeOpacity=".12" strokeWidth="7" />
    <circle cx="120" cy="164" r="24" fill="none" stroke={G} strokeWidth="7" strokeLinecap="round" strokeDasharray="113 151" transform="rotate(-90 120 164)" />
    <path d="M111 164 L117 170 L130 157" fill="none" stroke={N} strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round" />
  </Art>
);

// LMS page
export const understandArt = (
  <Art label="A team, with one person's learning need picked out">
    <Person x={62} y={108} fill="#9a9cc4" />
    <Person x={178} y={108} fill="#9a9cc4" />
    <Person x={120} y={116} />
    <rect x="68" y="30" width="104" height="52" rx="12" fill="#fff" />
    <path d="M110 82 L120 94 L130 82 Z" fill="#fff" />
    <Bars x={84} y={44} widths={[72, 48]} opacity={0.25} />
    <rect x="84" y="68" width="36" height="6" rx="3" fill={G} />
  </Art>
);

export const chooseArt = (
  <Art label="Three platform options, one selected">
    {[24, 92, 160].map((x) => (
      <rect key={x} x={x} y={x === 92 ? 44 : 62} width="56" height={x === 92 ? 132 : 96} rx="10" fill="#fff" opacity={x === 92 ? 1 : 0.65} />
    ))}
    <rect x="102" y="58" width="36" height="36" rx="8" fill={N} />
    <Bars x={102} y={108} widths={[36, 28, 36]} opacity={0.25} />
    <Bars x={36} y={120} widths={[32, 24]} />
    <Bars x={172} y={120} widths={[32, 24]} />
    <rect x="34" y="76" width="36" height="28" rx="6" fill={N} opacity=".2" />
    <rect x="170" y="76" width="36" height="28" rx="6" fill={N} opacity=".2" />
    <circle cx="120" cy="176" r="20" fill={G} stroke={N} strokeWidth="4" />
    <path d="M111 176 l6 6 l12 -13" fill="none" stroke={N} strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
  </Art>
);

export const setupArt = (
  <Art label="A learning platform with branding, users and courses">
    <rect x="28" y="34" width="184" height="152" rx="10" fill="#fff" />
    <path d="M28 44 a10 10 0 0 1 10 -10 h164 a10 10 0 0 1 10 10 v20 h-184 z" fill={N} />
    <rect x="42" y="45" width="40" height="9" rx="4.5" fill={G} />
    {[54, 82, 110].map((cx) => (
      <circle key={cx} cx={cx} cy="90" r="11" fill={N} opacity=".25" />
    ))}
    <circle cx="138" cy="90" r="11" fill="none" stroke={N} strokeWidth="1.5" />
    <path d="M132 90 h12 M138 84 v12" stroke={N} strokeWidth="1.5" />
    {[42, 98, 154].map((x) => (
      <g key={x}>
        <rect x={x} y="116" width="44" height="34" rx="5" fill={N} opacity={x === 42 ? 1 : 0.2} />
        <Bars x={x} y={158} widths={[44, 30]} />
      </g>
    ))}
  </Art>
);

export const supportArt = (
  <Art label="Progress climbing on a chart">
    <rect x="24" y="36" width="184" height="148" rx="10" fill="#fff" />
    {[46, 78, 110, 142].map((x, i) => (
      <rect key={x} x={x} y={142 - i * 24} width="20" height={22 + i * 24} rx="4" fill={N} opacity={0.2 + i * 0.26} />
    ))}
    <path d="M48 118 L90 98 L122 80 L162 50" fill="none" stroke={G} strokeWidth="6" strokeLinecap="round" strokeLinejoin="round" />
    <Tick cx={198} cy={166} />
  </Art>
);

type Step = { name: string; text: string; art: ReactNode };

export default function ProcessFlow({ title, accent, steps, cta }: { title: string; accent: string; steps: Step[]; cta: string }) {
  return (
    <section className="lms-section pf">
      <h2>
        {title} <span>{accent}</span>
      </h2>
      <ol>
        {steps.map((step, i) => (
          <li key={step.name}>
            <div className="pf-art">{step.art}</div>
            <div className="pf-line" aria-hidden="true" />
            <p className="pf-number" aria-hidden="true">
              {String(i + 1).padStart(2, "0")}
            </p>
            <h3>{step.name}</h3>
            <p className="pf-text">{step.text}</p>
          </li>
        ))}
      </ol>
      <div className="pf-cta">
        <Link href="/contact" className="lms-button">
          {cta}
        </Link>
      </div>

      <style jsx global>{`
        .lms-page .pf { padding-top: 64px; padding-bottom: 64px; }
        .lms-page .pf h2 { margin: 0 0 48px; font-size: clamp(32px, 4.4vw, 56px); font-weight: 200; line-height: 1.15; }
        .lms-page .pf h2 span { font-weight: 400; border-bottom: 4px solid #00ff66; }
        .lms-page .pf ol { display: grid; grid-template-columns: repeat(4, minmax(0, 1fr)); gap: 48px 24px; margin: 0; padding: 0; list-style: none; }
        .lms-page .pf li { margin: 0; }
        .pf-art { display: flex; align-items: center; justify-content: center; height: 250px; border-radius: 18px; background: #eaf7ee; }
        .pf-art svg { max-width: 90%; height: auto; }
        .pf-line { position: relative; height: 1px; margin: 28px -12px; background: rgba(0, 5, 114, 0.15); }
        .pf-line::after { content: ""; position: absolute; left: 12px; top: -4px; width: 9px; height: 9px; border-radius: 50%; background: #00ff66; }
        .lms-page .pf .pf-number { margin: 0; color: #000572; font-size: 13px; font-weight: 600; }
        .lms-page .pf h3 { margin: 4px 0 8px; color: #000572; font-size: 26px; font-weight: 300; line-height: 1.3; }
        .lms-page .pf .pf-text { max-width: 280px; color: #3a3a48; font-weight: 300; }
        .pf-cta { margin-top: 48px; text-align: center; }

        html.dark .lms-page .pf h2, html.dark .lms-page .pf h3, html.dark .lms-page .pf .pf-number { color: #fff !important; }
        html.dark .lms-page .pf .pf-text { color: rgba(255, 255, 255, 0.82); }
        html.dark .pf-line { background: rgba(255, 255, 255, 0.18); }

        @media (max-width: 1024px) {
          .lms-page .pf ol { grid-template-columns: repeat(2, minmax(0, 1fr)); }
        }
        @media (max-width: 640px) {
          .lms-page .pf { padding-top: 40px; padding-bottom: 40px; }
          .lms-page .pf ol { grid-template-columns: minmax(0, 1fr); gap: 36px; }
          .pf-art { height: 210px; }
          .pf-line { margin: 22px 0; }
          .pf-line::after { left: 0; }
        }
        @supports (animation-timeline: view()) {
          @media (prefers-reduced-motion: no-preference) {
            .pf li { animation: pf-rise both ease-out; animation-timeline: view(); animation-range: entry 0% entry 60%; }
            @keyframes pf-rise { from { opacity: 0; transform: translateY(18px); } to { opacity: 1; transform: none; } }
          }
        }
      `}</style>
    </section>
  );
}
