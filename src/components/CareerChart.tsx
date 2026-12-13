"use client";

import { useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(useGSAP, ScrollTrigger);

/*
  "My career, plotted": the CV as a rising line chart. Each point is a real step; hover,
  focus or tap one to read it. The line draws itself when the chart scrolls into view and
  ends in a dashed segment to a pulsing point: the next step, which is the reader's team.
*/
const W = 1000;
const H = 300;
const PAD = { l: 40, r: 70, t: 40, b: 50 };

type Step = { x: number; y: number; when: string; title: string; note: string; tone: string };

// x: years since 2017 (0-10), y: 0-1 "what I can do", rising as each step adds a skill set.
const STEPS: Step[] = [
  { x: 0, y: 0.06, when: "Jan 2017", title: "Started a BCA", note: "Yeldo Mar Baselios College. First lines of code.", tone: "var(--c-development)" },
  { x: 2.95, y: 0.2, when: "Dec 2019", title: "Bachelor of Computer Applications", note: "Graduated with a computer science foundation.", tone: "var(--c-development)" },
  { x: 5.5, y: 0.38, when: "Jul 2022", title: "MERN developer at Luminar", note: "MongoDB schemas, REST APIs in Node.js and Express.", tone: "var(--c-development)" },
  { x: 6.7, y: 0.52, when: "Sep 2023", title: "UI/UX designer at LoopZero", note: "User research, Figma prototypes, developer handoff.", tone: "var(--c-design)" },
  { x: 7.7, y: 0.66, when: "Sep 2024", title: "Moved to Berlin for an MSc", note: "Data Analytics at BSBI: Python, SQL, Power BI.", tone: "var(--c-data)" },
  { x: 9.7, y: 0.8, when: "Sep 2026", title: "MSc Data Analytics, done", note: "Now a data analyst, looking for my first data team.", tone: "var(--c-data)" },
];
const NEXT = { x: 10.6, y: 0.97 };

const sx = (x: number) => PAD.l + (x / 10.6) * (W - PAD.l - PAD.r);
const sy = (y: number) => H - PAD.b - y * (H - PAD.t - PAD.b);

// Smooth line through the steps (Catmull-Rom as cubic Béziers).
function curve(pts: [number, number][]) {
  let d = `M${pts[0][0].toFixed(1)},${pts[0][1].toFixed(1)}`;
  for (let i = 0; i < pts.length - 1; i++) {
    const p0 = pts[i - 1] ?? pts[i];
    const [p1, p2] = [pts[i], pts[i + 1]];
    const p3 = pts[i + 2] ?? p2;
    d += ` C${(p1[0] + (p2[0] - p0[0]) / 6).toFixed(1)},${(p1[1] + (p2[1] - p0[1]) / 6).toFixed(1)} ${(p2[0] - (p3[0] - p1[0]) / 6).toFixed(1)},${(p2[1] - (p3[1] - p1[1]) / 6).toFixed(1)} ${p2[0].toFixed(1)},${p2[1].toFixed(1)}`;
  }
  return d;
}

const PTS = STEPS.map((s) => [sx(s.x), sy(s.y)] as [number, number]);
const LINE = curve(PTS);
const AREA = `${LINE} L${PTS[PTS.length - 1][0].toFixed(1)},${H - PAD.b} L${PTS[0][0].toFixed(1)},${H - PAD.b} Z`;
const LAST = PTS[PTS.length - 1];
const NX = sx(NEXT.x);
const NY = sy(NEXT.y);
const YEARS = [2017, 2019, 2021, 2023, 2025, 2027];

export default function CareerChart() {
  const root = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(STEPS.length - 1);
  const step = active >= 0 ? STEPS[active] : null;

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const line = root.current!.querySelector<SVGPathElement>(".cc-line")!;
        const len = line.getTotalLength();
        const tl = gsap.timeline({
          scrollTrigger: { trigger: root.current, start: "top 75%", once: true },
          defaults: { ease: "power2.out" },
        });
        tl.fromTo(line, { strokeDasharray: len, strokeDashoffset: len }, { strokeDashoffset: 0, duration: 1.8, ease: "power2.inOut", clearProps: "strokeDasharray,strokeDashoffset" })
          .from(".cc-area", { autoAlpha: 0, duration: 1 }, 0.6)
          .from(".cc-pt", { scale: 0, transformOrigin: "50% 50%", duration: 0.5, stagger: 0.22, ease: "back.out(3)" }, 0.2)
          .from(".cc-next", { autoAlpha: 0, duration: 0.6 }, "-=0.2")
          .from(".cc-tip", { y: 10, autoAlpha: 0, duration: 0.5 }, "-=0.3");
      });
    },
    { scope: root },
  );

  return (
    <div ref={root} className="cc">
      <p className="cc-label t-label">My career, plotted</p>
      <div className="cc-frame">
        <svg viewBox={`0 0 ${W} ${H}`} className="cc-svg" role="group" aria-label="Career timeline from 2017 to today">
          <defs>
            <linearGradient id="cc-fill" x1="0" x2="0" y1="0" y2="1">
              <stop offset="0%" stopColor="var(--c-data)" stopOpacity="0.35" />
              <stop offset="100%" stopColor="var(--c-data)" stopOpacity="0" />
            </linearGradient>
          </defs>

          {YEARS.map((y) => {
            const x = sx(y - 2017);
            return (
              <g key={y}>
                <line x1={x} x2={x} y1={PAD.t - 10} y2={H - PAD.b} className="cc-grid" />
                <text x={x} y={H - PAD.b + 28} className="cc-year" textAnchor="middle">
                  {y}
                </text>
              </g>
            );
          })}

          <path d={AREA} fill="url(#cc-fill)" className="cc-area" />
          <path d={LINE} className="cc-line" fill="none" />

          <g className="cc-next">
            <path d={`M${LAST[0]},${LAST[1]} Q${(LAST[0] + NX) / 2},${LAST[1] - 6} ${NX},${NY}`} className="cc-dash" fill="none" />
            <g aria-label="Next step: your team">
              <circle cx={NX} cy={NY} r="16" className="cc-pulse" />
              <circle cx={NX} cy={NY} r="8" className="cc-next-dot" />
              <text x={NX} y={NY - 22} textAnchor="end" className="cc-next-text">
                Your team?
              </text>
            </g>
          </g>

          {STEPS.map((s, i) => (
            <g
              key={s.when}
              className={`cc-pt${i === active ? " is-on" : ""}`}
              tabIndex={0}
              role="button"
              aria-pressed={i === active}
              aria-label={`${s.when}: ${s.title}. ${s.note}`}
              onMouseEnter={() => setActive(i)}
              onFocus={() => setActive(i)}
              onClick={() => setActive(i)}
              style={{ color: s.tone }}
            >
              <circle cx={sx(s.x)} cy={sy(s.y)} r="22" fill="transparent" />
              <circle cx={sx(s.x)} cy={sy(s.y)} r="7" className="cc-dot" />
            </g>
          ))}
        </svg>

        {step && (
          <div className="cc-tip" aria-live="polite">
            <span className="cc-tip__when" style={{ color: step.tone }}>
              {step.when}
            </span>
            <strong>{step.title}</strong>
            <span>{step.note}</span>
          </div>
        )}
      </div>
    </div>
  );
}
