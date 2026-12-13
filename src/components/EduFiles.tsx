import { education, profile } from "@/data/profile";

/*
  Education and languages as two code-editor windows: education.json and languages.json,
  with line numbers and syntax colours. The JSON is the real content, so it reads aloud
  as plain key and value text.
*/
type Tok = { t: string; c?: "k" | "s" | "n" | "p" | "c"; meter?: number };
type Line = Tok[];

const P = (t: string): Tok => ({ t, c: "p" });
const K = (t: string): Tok => ({ t: `"${t}"`, c: "k" });
const S = (t: string): Tok => ({ t: `"${t}"`, c: "s" });
const N = (t: string): Tok => ({ t, c: "n" });
const C = (t: string): Tok => ({ t, c: "c" });
const SP = (n: number): Tok => ({ t: " ".repeat(n) });

const year = (d: string) => d.slice(-4);

// Witty asides, one per entry, in the same order as `education` (newest first).
const EDU_ASIDES = [
  { above: "the plot twist", after: "shipped" },
  { above: "where my first bug was written", after: "compiled successfully" },
];

const eduLines: Line[] = [
  [C("// newest first, like any good changelog")],
  [P("[")],
  ...education.flatMap((e, i): Line[] => [
    [SP(2), P("{")],
    ...(EDU_ASIDES[i] ? [[SP(4), C(`// ${EDU_ASIDES[i].above}`)]] : []),
    [SP(4), K("degree"), P(": "), S(e.degree), P(",")],
    [SP(4), K("school"), P(": "), S(e.school), P(",")],
    [
      SP(4), K("from"), P(": "), N(year(e.start)), P(", "), K("to"), P(": "), N(year(e.end)),
      ...(EDU_ASIDES[i] ? [SP(3), C(`// ${EDU_ASIDES[i].after}`)] : []),
    ],
    [SP(2), P(i < education.length - 1 ? "}," : "}")],
  ]),
  [P("]")],
  [C("// TODO: stop writing comments in JSON")],
];

// CEFR-ish meter for the comment bars: native and fluent full, A2 at 3 of 10.
const LEVEL: Record<string, number> = { Native: 10, Fluent: 9, A2: 3 };
const bar = (lvl: string) => {
  const n = LEVEL[lvl] ?? 5;
  return "█".repeat(n) + "░".repeat(10 - n);
};

// A comment line above each language, keyed by name.
const LANG_ASIDES: Record<string, string> = {
  English: "also fluent in SQL and Python",
  German: "Ich lerne noch. Bitte langsam sprechen.",
  Malayalam: "the one I think in",
};

const langLines: Line[] = [
  [C("// yes, JSON has no comments.")],
  [C("// I am a data analyst, not a purist.")],
  [P("{")],
  ...profile.languages.flatMap((l, i): Line[] => [
    ...(LANG_ASIDES[l.name] ? [[SP(2), C(`// ${LANG_ASIDES[l.name]}`)]] : []),
    [
    SP(2),
    K(l.name),
    P(": "),
    S(l.level),
    P(i < profile.languages.length - 1 ? "," : " "),
    // pad so the comment bars line up in one column
    SP(Math.max(1, 24 - (l.name.length + l.level.length + 7))),
    C("// "),
    { t: bar(l.level), c: "c", meter: LEVEL[l.level] ?? 5 },
    ],
  ]),
  [P("}")],
];

function Editor({ file, lines, label }: { file: string; lines: Line[]; label: string }) {
  return (
    <figure className="ed" aria-label={label}>
      <div className="ed-bar">
        <span className="q-win__dots" aria-hidden="true">
          <i />
          <i />
          <i />
        </span>
        <span className="ed-tab">
          {file}
          <span className="ed-dirty" aria-hidden="true" />
        </span>
        <span className="ed-lang" aria-hidden="true">
          JSON
        </span>
      </div>
      <pre className="ed-code">
        {lines.map((line, i) => (
          <span className="ed-line" key={i}>
            <span className="ed-ln" aria-hidden="true">
              {i + 1}
            </span>
            {line.map((tok, j) => (
              <span
                key={j}
                className={[tok.c && `ed-${tok.c}`, tok.meter !== undefined && "ed-meter"].filter(Boolean).join(" ") || undefined}
                data-level={tok.meter}
              >
                {tok.t}
              </span>
            ))}
            {i === lines.length - 1 && <span className="ed-caret" aria-hidden="true" />}
            {"\n"}
          </span>
        ))}
      </pre>
    </figure>
  );
}

export default function EduFiles() {
  return (
    <div className="grid edu-files" id="education">
      <div className="span-7">
        <Editor file="education.json" lines={eduLines} label="Education" />
      </div>
      <div className="span-5">
        <Editor file="languages.json" lines={langLines} label="Languages" />
      </div>
    </div>
  );
}
