"use client";

import { useRef } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(useGSAP);

/*
  The page background: a few faint line-chart series in the accent purple, fixed behind
  the content like a live analytics chart. The lines draw in once on load, then every
  point keeps rising and falling on its own slow wave, so the series breathe like live
  data. Under reduced motion they stand still.
*/
const W = 1440;
const H = 900;

// Each series: y values (0 = top, 1 = bottom) at evenly spaced x positions.
const SERIES = [
  { ys: [0.78, 0.7, 0.74, 0.6, 0.64, 0.5, 0.56, 0.42, 0.47, 0.34, 0.38, 0.26], opacity: 0.32, width: 2 },
  { ys: [0.88, 0.84, 0.8, 0.82, 0.72, 0.75, 0.66, 0.69, 0.6, 0.62, 0.55, 0.5], opacity: 0.22, width: 1.5 },
  { ys: [0.35, 0.42, 0.38, 0.48, 0.44, 0.55, 0.5, 0.58, 0.54, 0.64, 0.6, 0.68], opacity: 0.16, width: 1.5 },
];

// Smooth curve through the points (Catmull-Rom converted to cubic Béziers).
function path(ys: number[]) {
  const pts = ys.map((y, i) => [(i / (ys.length - 1)) * W, y * H]);
  let d = `M${pts[0][0]},${pts[0][1]}`;
  for (let i = 0; i < pts.length - 1; i++) {
    const [x0, y0] = pts[i - 1] ?? pts[i];
    const [x1, y1] = pts[i];
    const [x2, y2] = pts[i + 1];
    const [x3, y3] = pts[i + 2] ?? pts[i + 1];
    const c1 = [x1 + (x2 - x0) / 6, y1 + (y2 - y0) / 6];
    const c2 = [x2 - (x3 - x1) / 6, y2 - (y3 - y1) / 6];
    d += ` C${c1[0].toFixed(1)},${c1[1].toFixed(1)} ${c2[0].toFixed(1)},${c2[1].toFixed(1)} ${x2.toFixed(1)},${y2.toFixed(1)}`;
  }
  return d;
}

const PATHS = SERIES.map((s) => ({ ...s, d: path(s.ys) }));

const AMP = 0.045; // how far a point drifts, as a share of the height

export default function ChartLines() {
  const ref = useRef<SVGSVGElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.utils.toArray<SVGPathElement>(".cl-line").forEach((p, i) => {
          const len = p.getTotalLength();
          gsap.fromTo(
            p,
            { strokeDasharray: len, strokeDashoffset: len },
            { strokeDashoffset: 0, duration: 2.4, delay: 0.3 + i * 0.25, ease: "power2.inOut", clearProps: "strokeDasharray,strokeDashoffset" },
          );
        });

        // Live data: each point follows its own slow sine wave; the paths are rebuilt every frame.
        const lines = gsap.utils.toArray<SVGPathElement>(".cl-line");
        const tick = (time: number) => {
          SERIES.forEach((s, si) => {
            const ys = s.ys.map((y, i) => y + Math.sin(time * (0.35 + si * 0.08) + i * 0.9 + si * 2) * AMP);
            lines[si]?.setAttribute("d", path(ys));
          });
        };
        gsap.ticker.add(tick);
        return () => gsap.ticker.remove(tick);
      });
    },
    { scope: ref },
  );

  return (
    <svg
      ref={ref}
      className="chart-lines"
      viewBox={`0 0 ${W} ${H}`}
      preserveAspectRatio="none"
      aria-hidden="true"
    >
      {PATHS.map((p, i) => (
        <path
          key={i}
          className="cl-line"
          d={p.d}
          fill="none"
          stroke="var(--c-data)"
          strokeOpacity={p.opacity}
          strokeWidth={p.width}
          strokeLinecap="round"
          vectorEffect="non-scaling-stroke"
        />
      ))}
    </svg>
  );
}
