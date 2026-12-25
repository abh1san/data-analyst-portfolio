/*
  type: software (a personal portfolio, built as a software page: the work shown is live analysis UI)
  deal: hero centred, palette card-pastels, type funnel, nav nav-mega, close close-type, footer footer-dark,
        rhythm surface-pairs, buttons arrow, mark arc, grounds none (flat tokens; the hero frame on the lit ground)
  moments: word-highlight in #about (the one statement turns to ink as it is read),
           liquid-type on the close's heading (the last line answers the pointer)
  why it moves: hero entrance, the name and role arrive first, then the actions; the query in the hero
  window plays its rows; the skills map gathers and spreads a cluster when one is chosen; hover, every link answers.
*/
import CareerChart from "@/components/CareerChart";
import ChartLines from "@/components/ChartLines";
import ContactTerminal from "@/components/ContactTerminal";
import EduFiles from "@/components/EduFiles";
import GitLog from "@/components/GitLog";
import PageMotion from "@/components/PageMotion";
import ProjectCards from "@/components/ProjectCards";
import SkillsNotebook from "@/components/SkillsNotebook";
import { profile } from "@/data/profile";

const arrow = (
  <svg className="m-arrow" viewBox="0 0 12 12" aria-hidden="true">
    <path className="m-arrow__stem" d="M1 6h8" />
    <path className="m-arrow__head" d="M4.5 2.5 8 6l-3.5 3.5" />
  </svg>
);

const mailto = `mailto:${profile.email}`;

export default function Home() {
  return (
    <>
      <ChartLines />
      <header className="nav">
        <div className="wrap nav__bar">
          <a className="skip-link" href="#top">
            Skip to content
          </a>
          <a className="nav__logo" href="#top">
                        {profile.name}
          </a>
          <nav className="nav__links" aria-label="Main">
            <div className="nav__item">
              <a className="nav__link" href="#skills">
                Skills
              </a>
            </div>
            <div className="nav__item">
              <a className="nav__link" href="#about">
                About
              </a>
            </div>
            <div className="nav__item">
              <a className="nav__link" href="#projects">
                Projects
              </a>
            </div>
            <div className="nav__item">
              <a className="nav__link" href="#experience">
                Experience
              </a>
            </div>
            <div className="nav__item">
              <a className="nav__link" href="#education">
                Education
              </a>
            </div>
          </nav>
          <div className="nav__actions">
            <a className="btn btn--primary" href={mailto}>
              Email me
            </a>
          </div>
          <button className="nav__toggle" type="button" aria-expanded="false" aria-label="Menu">
            <svg width="18" height="18" viewBox="0 0 18 18" aria-hidden="true">
              <path d="M2 5h14M2 13h14" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
            </svg>
          </button>
        </div>
        <div id="scroll-progress" aria-hidden="true" />
      </header>

      <main id="top">
        <section className="hero hero--centred" aria-labelledby="hero-h">
          <div className="wrap">
            <div className="hero-text">
              <div className="hero__c">
                <h1 id="hero-h">Data analyst in Berlin</h1>
                <p className="hero__lead">
                  I answer business questions with Python, SQL and Power BI. Before data I designed
                  interfaces and built web apps, so my results are easy to read and act on.
                </p>
                <div className="btn-row">
                  <a className="btn btn--primary" href={mailto}>
                    Email me{arrow}
                  </a>
                  <a className="btn btn--secondary" href="#experience">
                    See my experience
                  </a>
                </div>
              </div>
              <div
                className="hero__window frame--lit"
                role="img"
                aria-label="A SQL query that counts Abhijith's skills by discipline: development 7, data 6, design 5"
              >
                <div className="ly-piece q-win" aria-hidden="true">
                  <div className="q-win__bar">
                    <span className="q-win__dots">
                      <i />
                      <i />
                      <i />
                    </span>
                    <span>
                      <b>skills.sql</b>
                    </span>
                    <span className="sp" />
                    <span>cv.db</span>
                  </div>
                  <div className="q-win__body">
                    <div className="q-files">
                      <span className="is-on">skills.sql</span>
                      <span>experience.sql</span>
                      <span>education.sql</span>
                      <span>languages.sql</span>
                    </div>
                    <div className="q-main" data-ly-steps="800">
                      <pre className="q-sql">
                        <span className="k">SELECT</span> discipline, <span className="f">COUNT</span>(*) <span className="k">AS</span> skills{"\n"}
                        <span className="k">FROM</span> skills <span className="k">GROUP BY</span> discipline{"\n"}
                        <span className="k">ORDER BY</span> skills <span className="k">DESC</span>;
                      </pre>
                      <div className="q-status" data-step>
                        3 rows returned
                      </div>
                      <table className="q-table">
                        <thead>
                          <tr>
                            <th>discipline</th>
                            <th>skills</th>
                          </tr>
                        </thead>
                        <tbody>
                          <tr data-step>
                            <td>
                              <span className="q-bar" style={{ width: 70, background: "var(--c-development)" }} />
                              Development
                            </td>
                            <td>7</td>
                          </tr>
                          <tr data-step>
                            <td>
                              <span className="q-bar" style={{ width: 60, background: "var(--c-data)" }} />
                              Data
                            </td>
                            <td>6</td>
                          </tr>
                          <tr data-step>
                            <td>
                              <span className="q-bar" style={{ width: 50, background: "var(--c-design)" }} />
                              Design
                            </td>
                            <td>5</td>
                          </tr>
                        </tbody>
                      </table>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="section" id="skills" aria-labelledby="skills-h">
          <div className="wrap">
            <div className="grid">
              <h2 id="skills-h" className="span-5">
                Python, SQL, Power BI and 15 more skills
              </h2>
              <p className="span-6 start-7 t-lead">
                Data is what I do now. Development and design are where I come from. Click a bar to
                list the skills in it.
              </p>
            </div>
            <SkillsNotebook />
          </div>
        </section>

        <section
          className="section statement"
          id="about"
          data-moment="word-highlight"
          aria-label="About"
        >
          <div className="wrap">
            <p className="mo-wh__text">
              I hold an MSc in Data Analytics from BSBI in Berlin. I designed interfaces at
              LoopZero and built web apps at Luminar, so I start from the question a person needs
              answered and finish with a result they can read <strong>without a walkthrough</strong>.
            </p>
            <CareerChart />
          </div>
        </section>

        <section className="section" id="projects" aria-labelledby="projects-h">
          <div className="wrap">
            <div className="section-head">
              <h2 id="projects-h">
                Data analytics projects. <span className="muted">Analysis, dashboards and data cleaning.</span>
              </h2>
            </div>
            <ProjectCards />
          </div>
        </section>
        <section className="section" id="experience" aria-labelledby="experience-h">
          <div className="wrap">
            <div className="section-head">
              <h2 id="experience-h">
                Work experience and education. <span className="muted">Design and code first, now data.</span>
              </h2>
            </div>
            <GitLog />
            <EduFiles />
          </div>
        </section>

      </main>

      <footer className="footer closing footer--dark ground-inverse" id="contact" aria-labelledby="close-h">
        <div className="wrap">
          <div className="section-head">
            <h2 id="close-h" data-moment="liquid-type">
              Email me about data analyst roles
            </h2>
          </div>
          <ContactTerminal />
          <div className="statusbar">
            <div className="sb-group">
              <a className="sb-item sb-brand" href="#top">
                {profile.name}
              </a>
              <span className="sb-item sb-dim">
                <span className="sb-dot" aria-hidden="true" /> open to work
              </span>
              <span className="sb-item sb-dim">Berlin</span>
            </div>
            <nav className="sb-group sb-nav" aria-label="Footer">
              <a className="sb-item" href="#skills">Skills</a>
              <a className="sb-item" href="#about">About</a>
              <a className="sb-item" href="#projects">Projects</a>
              <a className="sb-item" href="#experience">Experience</a>
              <a className="sb-item" href="#education">Education</a>
            </nav>
            <div className="sb-group">
              <a className="sb-item" href={profile.linkedin} target="_blank" rel="noreferrer">LinkedIn</a>
              <a className="sb-item" href={profile.github} target="_blank" rel="noreferrer">GitHub</a>
              <a className="sb-item" href={profile.behance} target="_blank" rel="noreferrer">Behance</a>
              <a className="sb-item sb-top" href="#top">Back to top</a>
            </div>
          </div>
          <p className="sb-legal">
            &copy; 2026 {profile.name}, Berlin. Product names and logos are trademarks of their owners.
          </p>
        </div>
      </footer>
      <PageMotion />
      <nav className="actionbar" aria-label="Quick actions">
        <a className="btn btn--primary" href={mailto}>
          Email me
        </a>
      </nav>
    </>
  );
}
