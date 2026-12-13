import { education, experience, type Discipline } from "@/data/profile";

/*
  Work experience as a git log: newest commit on top, each job a commit on its own branch
  (data, design, development) with a short hash, its dates, a commit message (the headline),
  the role and the changes it brought (the job's points as "+" lines) and the tools used.
  The rail on the left draws as you scroll (PageMotion).
*/
const BRANCH: Record<Discipline, string> = { data: "data", design: "design", development: "dev" };

// A stable short "hash" from a string, purely decorative.
function hash(s: string) {
  let h = 2166136261;
  for (const ch of s) h = Math.imul(h ^ ch.charCodeAt(0), 16777619);
  return (h >>> 0).toString(16).padStart(8, "0").slice(0, 7);
}

type Commit = {
  id: string;
  discipline: Discipline;
  head?: boolean;
  dates: string;
  message: string;
  meta: string;
  changes: string[];
  tools: { icon: string; name: string }[];
};

const msc = education[0];
const COMMITS: Commit[] = [
  {
    id: hash(msc.degree),
    discipline: "data",
    head: true,
    dates: `${msc.start} to ${msc.end}`,
    message: "Switched to data: MSc Data Analytics",
    meta: msc.school,
    changes: ["Coursework in Python (pandas), SQL and Power BI", "Data visualization and analysis in Excel"],
    tools: [
      { icon: "python", name: "Python" },
      { icon: "sql", name: "SQL" },
      { icon: "power-bi", name: "Power BI" },
      { icon: "xlsx", name: "Excel" },
    ],
  },
  ...experience.map((job) => ({
    id: hash(job.company),
    discipline: job.discipline,
    dates: `${job.start} to ${job.end}`,
    message: job.headline,
    meta: job.role,
    changes: job.points,
    tools: job.tools,
  })),
];

export default function GitLog() {
  return (
    <div className="gl">
      <div className="gl-bar" aria-hidden="true">
        <span className="gl-prompt">$</span> git log --graph --oneline career
      </div>
      <div className="gl-graph">
      <span className="gl-rail" aria-hidden="true" />
      <ol className="gl-list">
        {COMMITS.map((c) => (
          <li key={c.id} className={`gl-commit gl-${c.discipline}`}>
            <span className="gl-node" aria-hidden="true" />
            <div className="gl-card">
              <p className="gl-refs">
                <span className="gl-hash" aria-hidden="true">
                  {c.id}
                </span>
                {c.head && <span className="gl-ref gl-ref--head">HEAD</span>}
                <span className="gl-ref">{BRANCH[c.discipline]}</span>
                <span className="gl-date">{c.dates}</span>
              </p>
              <h3 className="gl-msg">{c.message}</h3>
              <p className="gl-meta">{c.meta}</p>
              <ul className="gl-changes">
                {c.changes.map((x) => (
                  <li key={x}>{x}</li>
                ))}
              </ul>
              <ul className="gl-tools" aria-label="Tools">
                {c.tools.map((t) => (
                  <li key={t.icon}>
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={`/assets/icons/${t.icon}.svg`} alt="" />
                    {t.name}
                  </li>
                ))}
              </ul>
            </div>
          </li>
        ))}
      </ol>
      </div>
    </div>
  );
}
