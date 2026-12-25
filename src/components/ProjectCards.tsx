"use client";

import { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { projects } from "@/data/profile";

gsap.registerPlugin(useGSAP, ScrollTrigger);

/*
  Projects as mini dashboard tiles. Each tile carries a small chart for its kind (bars for an
  analysis, a line for a dashboard, a grid of cells going from messy to clean for data
  cleaning). The charts play when the tiles scroll into view and replay when you hover a
  tile. The charts are decoration (no figures are claimed); the words carry the content.
  A project with an image gets a full-width tile with the picture in place of the chart.
*/
type Kind = (typeof projects)[number]["kind"];
const LABEL: Record<Kind, string> = { website: "Website", analysis: "Analysis", dashboard: "Dashboard", cleaning: "Data cleaning" };

const BARS = [0.42, 0.66, 0.5, 0.82, 0.6, 0.94, 0.74];
const LINE = [0.7, 0.62, 0.66, 0.48, 0.52, 0.36, 0.4, 0.22, 0.28, 0.14];
const CELLS = 6 * 4;
const MESSY = new Set([2, 5, 9, 10, 15, 19, 22]); // cells that start as gaps or errors

function Chart({ kind }: { kind: Kind }) {
  if (kind === "analysis") {
    return (
      <svg viewBox="0 0 280 120" className="pc-chart" aria-hidden="true">
        {BARS.map((h, i) => (
          <rect key={i} className="pc-bar" x={10 + i * 38} y={110 - h * 100} width="26" height={h * 100} rx="4" />
        ))}
        <line x1="0" x2="280" y1="110.5" y2="110.5" className="pc-axis" />
      </svg>
    );
  }
  if (kind === "dashboard") {
    const pts = LINE.map((y, i) => `${(i / (LINE.length - 1)) * 270 + 5},${y * 100 + 8}`);
    const d = `M${pts.join(" L")}`;
    return (
      <svg viewBox="0 0 280 120" className="pc-chart" aria-hidden="true">
        {[30, 60, 90].map((y) => (
          <line key={y} x1="0" x2="280" y1={y} y2={y} className="pc-gridline" />
        ))}
        <path d={`${d} L275,118 L5,118 Z`} className="pc-area" />
        <path d={d} className="pc-line" fill="none" />
        <circle cx="275" cy={LINE[LINE.length - 1] * 100 + 8} r="5" className="pc-end" />
      </svg>
    );
  }
  return (
    <div className="pc-cells" aria-hidden="true">
      {Array.from({ length: CELLS }, (_, i) => (
        <span key={i} className={`pc-cell${MESSY.has(i) ? " is-messy" : ""}`} />
      ))}
    </div>
  );
}

export default function ProjectCards() {
  const root = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const tiles = gsap.utils.toArray<HTMLElement>(".pc", root.current);

        // One chart animation per tile, built paused so it can be replayed on hover.
        const plays = tiles.map((tile) => {
          const tl = gsap.timeline({ paused: true });
          const bars = tile.querySelectorAll(".pc-bar");
          const line = tile.querySelector<SVGPathElement>(".pc-line");
          const cells = tile.querySelectorAll(".pc-cell.is-messy");
          if (bars.length) {
            tl.fromTo(bars, { scaleY: 0, transformOrigin: "50% 100%" }, { scaleY: 1, duration: 0.7, stagger: 0.06, ease: "back.out(1.6)" });
          }
          if (line) {
            const len = line.getTotalLength();
            tl.fromTo(line, { strokeDasharray: len, strokeDashoffset: len }, { strokeDashoffset: 0, duration: 1.2, ease: "power2.inOut" })
              .fromTo(tile.querySelector(".pc-area"), { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.6 }, "-=0.6")
              .fromTo(tile.querySelector(".pc-end"), { scale: 0, transformOrigin: "50% 50%" }, { scale: 1, duration: 0.4, ease: "back.out(3)" }, "-=0.2");
          }
          if (cells.length) {
            // messy cells (gaps and errors) get fixed one by one, in a shuffled order
            tl.call(() => cells.forEach((c) => c.classList.remove("is-clean")), [], 0);
            gsap.utils.shuffle([...cells]).forEach((c, i) => {
              tl.call(() => c.classList.add("is-clean"), [], 0.4 + i * 0.16);
            });
          }
          return tl;
        });
        const onHover = (e: Event) => plays[tiles.indexOf(e.currentTarget as HTMLElement)].restart();
        tiles.forEach((t) => t.addEventListener("mouseenter", onHover));

        gsap.set(tiles, { autoAlpha: 0, y: 50 });
        ScrollTrigger.batch(tiles, {
          start: "top 85%",
          onEnter: (batch) => {
            gsap.to(batch, { autoAlpha: 1, y: 0, duration: 0.8, stagger: 0.15, ease: "power3.out" });
            batch.forEach((t, i) => gsap.delayedCall(0.3 + i * 0.15, () => plays[tiles.indexOf(t as HTMLElement)].restart()));
          },
          onEnterBack: (batch) => batch.forEach((t) => plays[tiles.indexOf(t as HTMLElement)].restart()),
        });
        return () => tiles.forEach((t) => t.removeEventListener("mouseenter", onHover));
      });
    },
    { scope: root },
  );

  return (
    <div ref={root} className="grid pc-grid">
      {projects.map((p) => (
        <article key={p.title} className={`pc ${p.image ? "pc--wide" : "span-4"}`}>
          <div className="pc-head">
            <span className="pc-kind">{LABEL[p.kind]}</span>
            {p.placeholder && <span className="pc-badge">Coming soon</span>}
          </div>
          {p.image ? (
            <div className="pc-shot">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={p.image.src} alt={p.image.alt} width={p.image.width} height={p.image.height} loading="lazy" />
            </div>
          ) : (
            <div className="pc-viz">
              <Chart kind={p.kind} />
            </div>
          )}
          <h3 className="pc-title">{p.title}</h3>
          <p className="pc-desc">{p.description}</p>
          <ul className="pc-tools" aria-label="Tools">
            {p.tools.map((t) => (
              <li key={t.icon}>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={`/assets/icons/${t.icon}.svg`} alt="" />
                {t.name}
              </li>
            ))}
          </ul>
          {(p.link || p.caseStudy) && (
            <div className="pc-links">
              {p.link && (
                <a className="pc-link" href={p.link} target="_blank" rel="noreferrer">
                  {p.kind === "website" ? "Visit website" : "View project"} <span aria-hidden="true">→</span>
                </a>
              )}
              {p.caseStudy && (
                <a className="pc-link" href={p.caseStudy} target="_blank" rel="noreferrer">
                  Case study on Behance <span aria-hidden="true">→</span>
                </a>
              )}
            </div>
          )}
        </article>
      ))}
    </div>
  );
}
