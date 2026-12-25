"use client";

import { useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { profile } from "@/data/profile";

gsap.registerPlugin(useGSAP, ScrollTrigger);

/*
  The contact block as a terminal session. When it scrolls into view each command types
  itself out and its output appears under it; the last command's output holds the real
  links and a copy-email button. Under reduced motion everything is shown at once.
*/
const PROMPT = "abhijith@berlin:~$";

export default function ContactTerminal() {
  const root = useRef<HTMLDivElement>(null);
  const [copied, setCopied] = useState(false);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const cmds = gsap.utils.toArray<HTMLElement>(".tm-cmd", root.current);
        const outs = gsap.utils.toArray<HTMLElement>(".tm-out", root.current);
        const tl = gsap.timeline({
          scrollTrigger: { trigger: root.current, start: "top 75%", once: true },
        });
        gsap.set(outs, { autoAlpha: 0 });
        cmds.forEach((cmd, i) => {
          const text = cmd.textContent ?? "";
          const state = { n: 0 };
          cmd.textContent = "";
          tl.to(state, {
            n: text.length,
            duration: text.length * 0.045,
            ease: "none",
            onUpdate: () => {
              cmd.textContent = text.slice(0, Math.round(state.n));
            },
          }).to(outs[i], { autoAlpha: 1, duration: 0.25 }, "+=0.15");
          tl.add(() => {}, "+=0.35");
        });
        // if the timeline is killed early (unmount), restore the full commands
        return () => cmds.forEach((c) => (c.textContent = c.dataset.text ?? c.textContent ?? ""));
      });
    },
    { scope: root },
  );

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      window.location.href = `mailto:${profile.email}`;
    }
  };

  return (
    <div ref={root} className="tm">
      <div className="tm-bar">
        <span className="q-win__dots" aria-hidden="true">
          <i />
          <i />
          <i />
        </span>
        <span className="tm-title">contact.sh</span>
      </div>
      <div className="tm-body">
        <p className="tm-row">
          <span className="tm-prompt" aria-hidden="true">{PROMPT}</span>{" "}
          <span className="tm-cmd" data-text="whoami">whoami</span>
        </p>
        <p className="tm-out">
          {profile.name}, data analyst in Berlin. MSc Data Analytics, BSBI 2026.
        </p>

        <p className="tm-row">
          <span className="tm-prompt" aria-hidden="true">{PROMPT}</span>{" "}
          <span className="tm-cmd" data-text="cat status.txt">cat status.txt</span>
        </p>
        <p className="tm-out">
          <span className="tm-ok" aria-hidden="true">●</span> Open to data analyst roles
        </p>

        <p className="tm-row">
          <span className="tm-prompt" aria-hidden="true">{PROMPT}</span>{" "}
          <span className="tm-cmd" data-text="./contact --all">./contact --all</span>
        </p>
        <div className="tm-out tm-links">
          <a className="btn btn--primary" href={`mailto:${profile.email}`}>
            Email me
          </a>
          <button type="button" className="tm-btn" onClick={copy} aria-live="polite">
            {copied ? "Copied" : "Copy email address"}
          </button>
          <a className="tm-btn" href={profile.linkedin} target="_blank" rel="noreferrer">
            LinkedIn
          </a>
          <a className="tm-btn" href={profile.github} target="_blank" rel="noreferrer">
            GitHub
          </a>
          <a className="tm-btn" href={profile.behance} target="_blank" rel="noreferrer">
            Behance
          </a>
        </div>
        <p className="tm-row tm-last" aria-hidden="true">
          <span className="tm-prompt">{PROMPT}</span> <span className="tm-caret" />
        </p>
      </div>
    </div>
  );
}
