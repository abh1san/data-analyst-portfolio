# Abhijith Sankar: data analyst portfolio

My personal portfolio site. I'm a data analyst in Berlin with an MSc in Data Analytics and a background in design and full-stack development.

**Live:** https://abhijith-sankar.vercel.app

The site is one dark page. Each section uses a data tool as its interface:

| Section | What it looks like |
|---|---|
| Hero | A SQL query window that counts my skills by discipline |
| Skills | A Jupyter-style notebook. The cells run when you scroll to it, and clicking a bar filters the skills table. |
| About | "My career, plotted": an animated line chart from 2019 to today |
| Projects | Small dashboard tiles, each with a chart for its kind of project |
| Experience | A `git log --graph` of my roles, plus `education.json` and `languages.json` typed out in code editors |
| Contact | A `contact.sh` terminal that types out my details |

Purple chart lines move slowly behind the whole page.

## Tech stack

- [Next.js 16](https://nextjs.org) (App Router) exported as a static site (`output: "export"`)
- React 19 and TypeScript
- Tailwind CSS 4, with hand-written page styles in `src/app/globals.css`
- [GSAP](https://gsap.com) with ScrollTrigger and SplitText for the animations
- Hosted on [Vercel](https://vercel.com)

All motion turns off for visitors who choose reduced motion in their system settings.

## Run it locally

You need Node.js 20 or later.

```bash
npm install
npm run dev      # http://localhost:3000
```

Other scripts:

```bash
npm run lint     # ESLint
npm run build    # static export into out/
```

## Project structure

```
src/
  app/
    layout.tsx        page head, colour tokens, fonts
    page.tsx          the page: every section in order
    globals.css       page styles, grouped by component
  data/
    profile.ts        ALL the content: summary, skills, experience, education, languages, projects
  components/
    ChartLines.tsx      moving chart lines behind the page
    SkillsNotebook.tsx  skills notebook (bar chart + filtered table)
    CareerChart.tsx     "My career, plotted" chart
    ProjectCards.tsx    project dashboard tiles
    GitLog.tsx          experience as a git log
    EduFiles.tsx        education.json and languages.json editors
    ContactTerminal.tsx contact terminal
    PageMotion.tsx      page-wide GSAP timelines (hero, headings, scroll progress)
public/
  assets/             CSS and JS base system, tool icons, motion helpers
```

## Editing the content

The text and data on the site live in **`src/data/profile.ts`**. Change it there and the page updates. You don't need to touch the components.

### Add a project

Each tile comes from one entry in the `projects` array:

```ts
{
  kind: "dashboard",            // "analysis" | "dashboard" | "cleaning" picks the mini chart; "website" needs an image
  title: "Berlin rent prices 2020–2026",
  description: "Who it's for, the data you used and what you found, in one or two sentences.",
  tools: [
    { icon: "power-bi", name: "Power BI" },
    { icon: "sql", name: "SQL" },
  ],
  image: { src: "/assets/projects/rent.webp", alt: "...", width: 1440, height: 870 }, // optional: full-width tile with a picture
  link: "https://github.com/...", // optional: adds a "View project" link
  caseStudy: "https://www.behance.net/...", // optional: adds a "Case study on Behance" link
  placeholder: false,             // true shows a "Coming soon" badge
}
```

`icon` must match an SVG file name in `public/assets/icons` (`python`, `sql`, `power-bi`, `xlsx`, `react`, `github` and others). To use a new tool, add its SVG there first.

### Add a skill

Add it under the right group in `disciplines`. The notebook's bar chart and table update on their own. The skills heading in `src/app/page.tsx` ("Python, SQL, Power BI and 17 more skills") and the hero's SQL result state counts, so update those numbers by hand.

## Deploy

The site deploys to Vercel as a static export.

```bash
npx vercel deploy --prod
```

Production is served at https://abhijith-sankar.vercel.app.

## License

The code is free to read and learn from. The content (my name, career details and text) is mine, so please don't republish it as your own. Tool icons belong to their owners, and their credits are in `public/assets/icons/icons-credits.json`.
