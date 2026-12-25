"use client";

import { useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { disciplines, type Discipline } from "@/data/profile";

gsap.registerPlugin(useGSAP, ScrollTrigger);

/*
  Skills as a Jupyter-style notebook. Cell 1 groups the skills by discipline and draws a
  bar per discipline; the bars are buttons that filter cell 2, a dataframe of that
  discipline's skills. When the notebook scrolls into view (every time) the cells "run":
  the kernel goes busy, In [*] counts up, the bars grow and the rows arrive. Picking a bar
  re-runs cell 2 with the next execution count. Everything stays readable throughout.
*/
const ORDER: Discipline[] = ["data", "development", "design"];
const COLOR: Record<Discipline, string> = {
  data: "var(--c-data)",
  development: "var(--c-development)",
  design: "var(--c-design)",
};

// Skill name -> icon file in /assets/icons (skills without a logo get a dot).
const ICON: Record<string, string> = {
  "Python (pandas)": "python",
  SQL: "sql",
  "Power BI": "power-bi",
  Excel: "xlsx",
  JavaScript: "javascript",
  React: "react",
  "Next.js": "nextjs-icon",
  "Tailwind CSS": "tailwindcss-icon",
  Angular: "angular",
  "Node.js": "nodejs",
  Express: "express",
  MongoDB: "mongodb",
  Git: "git",
  Figma: "figma",
  Sketch: "sketch",
  Photoshop: "photoshop",
};
const INK_ICONS = new Set(["express"]); // black logos, lightened on the dark page

const MAX = Math.max(...ORDER.map((d) => disciplines[d].skills.length));

export default function SkillsNotebook() {
  const root = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState<Discipline>("data");
  const [counts, setCounts] = useState<[number | "*" | " ", number | "*" | " "]>([1, 2]);
  const [busy, setBusy] = useState(false);
  const next = useRef(3);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const bars = gsap.utils.toArray<HTMLElement>(".nb-fill", root.current);
        const out1 = root.current!.querySelector(".nb-out-1");

        // The table rows are replaced when a bar is picked, so look them up when needed.
        const rows = () => root.current!.querySelectorAll(".nb-row");

        // Run both cells: busy kernel, counters at [*], bars grow, rows arrive.
        const run = gsap.timeline({ paused: true });
        run
          .call(() => {
            setBusy(true);
            setCounts(["*", " "]);
            next.current = 3;
          })
          .set(bars, { scaleX: 0 })
          .set(out1, { autoAlpha: 0 })
          .call(() => gsap.set(rows(), { autoAlpha: 0, x: -12 }))
          .to(out1, { autoAlpha: 1, duration: 0.3 }, 0.7)
          .call(() => setCounts([1, "*"]), [], 0.7)
          .to(bars, { scaleX: 1, duration: 0.9, stagger: 0.12, ease: "power3.out" }, 0.75)
          .call(() => setCounts([1, 2]), [], 1.6)
          .call(() => gsap.to(rows(), { autoAlpha: 1, x: 0, duration: 0.35, stagger: 0.06, ease: "power2.out" }), [], 1.6)
          .call(() => setBusy(false));

        ScrollTrigger.create({
          trigger: root.current,
          start: "top 70%",
          end: "bottom 20%",
          onEnter: () => run.restart(),
          onEnterBack: () => run.restart(),
        });
      });
    },
    { scope: root },
  );

  // Clicking a bar re-runs cell 2 for that discipline (short one-off tweens, safe outside the context).
  const pick = (d: Discipline) => {
    if (d === active) return;
    setActive(d);
    const n = next.current++;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setCounts((c) => [c[0], n]);
      return;
    }
    setBusy(true);
    setCounts((c) => [c[0], "*"]);
    gsap.delayedCall(0.45, () => {
      setCounts((c) => [c[0], n]);
      setBusy(false);
      gsap.fromTo(
        root.current!.querySelectorAll(".nb-row"),
        { autoAlpha: 0, x: -12 },
        { autoAlpha: 1, x: 0, duration: 0.35, stagger: 0.06, ease: "power2.out" },
      );
    });
  };

  const rows = disciplines[active].skills;
  const label = disciplines[active].label;

  return (
    <div ref={root} className="nb">
      <div className="nb-bar">
        <span className="q-win__dots" aria-hidden="true">
          <i />
          <i />
          <i />
        </span>
        <span className="nb-file">skills.ipynb</span>
        <span className={`nb-kernel${busy ? " is-busy" : ""}`} aria-hidden="true">
          <span className="nb-kdot" /> Python 3 {busy ? "busy" : "idle"}
        </span>
      </div>

      <div className="nb-cell">
        <span className="nb-in" aria-hidden="true">In [{counts[0]}]:</span>
        <pre className="nb-code">
          <span className="nb-k">import</span> pandas <span className="nb-k">as</span> pd{"\n"}
          skills = pd.read_csv(<span className="nb-s">&quot;abhijith_skills.csv&quot;</span>){"\n"}
          skills.groupby(<span className="nb-s">&quot;discipline&quot;</span>).size()
        </pre>
      </div>
      <div className="nb-cell nb-out nb-out-1">
        <span className="nb-in nb-in--out" aria-hidden="true">Out[{counts[0]}]:</span>
        <div className="nb-bars" role="group" aria-label="Skills per discipline. Pick one to list its skills.">
          {ORDER.map((d) => {
            const n = disciplines[d].skills.length;
            return (
              <button
                key={d}
                type="button"
                className={`nb-barrow${d === active ? " is-on" : ""}`}
                aria-pressed={d === active}
                onClick={() => pick(d)}
                style={{ ["--c" as string]: COLOR[d] }}
              >
                <span className="nb-name">{disciplines[d].label}</span>
                <span className="nb-track">
                  <span className="nb-fill" style={{ width: `${(n / MAX) * 100}%` }} />
                </span>
                <span className="nb-n">{n}</span>
              </button>
            );
          })}
        </div>
      </div>

      <div className="nb-cell">
        <span className="nb-in" aria-hidden="true">In [{counts[1]}]:</span>
        <pre className="nb-code">
          skills[skills.discipline == <span className="nb-s">&quot;{label}&quot;</span>]
        </pre>
      </div>
      <div className="nb-cell nb-out">
        <span className="nb-in nb-in--out" aria-hidden="true">Out[{counts[1]}]:</span>
        <div className="nb-df-wrap">
          <table className="nb-df" aria-live="polite">
            <caption className="nb-sr">{label} skills</caption>
            <thead>
              <tr>
                <th scope="col" aria-hidden="true" />
                <th scope="col">skill</th>
                <th scope="col">discipline</th>
              </tr>
            </thead>
            <tbody>
              {rows.map((s, i) => (
                <tr key={`${active}-${s}`} className="nb-row">
                  <td className="nb-idx" aria-hidden="true">{i}</td>
                  <td>
                    <span className="nb-skill">
                      {ICON[s] ? (
                        // eslint-disable-next-line @next/next/no-img-element
                        <img
                          src={`/assets/icons/${ICON[s]}.svg`}
                          alt=""
                          className={INK_ICONS.has(ICON[s]) ? "is-ink" : undefined}
                        />
                      ) : (
                        <span className="nb-dot" style={{ background: COLOR[active] }} aria-hidden="true" />
                      )}
                      {s}
                    </span>
                  </td>
                  <td className="nb-disc" style={{ color: COLOR[active] }}>{label}</td>
                </tr>
              ))}
            </tbody>
          </table>
          <p className="nb-shape" aria-hidden="true">
            {rows.length} rows × 2 columns
          </p>
        </div>
      </div>
    </div>
  );
}
