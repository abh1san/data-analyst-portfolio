"use client";

import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SplitText } from "gsap/SplitText";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(useGSAP, ScrollTrigger, SplitText);

/*
  The page's GSAP layer. Every selector is qualified by a section id, so it only ever
  matches this page's own elements. Under prefers-reduced-motion nothing here runs and
  the page stands as written. Transforms are cleared after each reveal so the design
  kit's hover lift on cards and buttons keeps working.
*/
// The head script holds the hero hidden (html.hero-wait) from the first paint, so a phone that loads
// this script late never shows the finished hero first. Release it once the entrance has set its
// starting state; the head script also releases it after 6 s if this never runs.
const heroReady = () => document.documentElement.classList.remove("hero-wait");

export default function PageMotion() {
  useGSAP(() => {
    const mm = gsap.matchMedia();

    // Reduced motion: no movement, just a soft opacity fade so the hero still arrives gently.
    mm.add("(prefers-reduced-motion: reduce)", () => {
      gsap.from(["#hero-h", ".hero .hero__lead", ".hero .btn-row", ".hero .hero__window"], {
        autoAlpha: 0,
        duration: 0.8,
        stagger: 0.15,
        ease: "power1.out",
      });
      heroReady();
    });

    mm.add("(prefers-reduced-motion: no-preference)", () => {
      // Reading progress: a thin accent bar under the nav, scrubbed to the whole page.
      gsap.fromTo(
        "#scroll-progress",
        { scaleX: 0 },
        { scaleX: 1, ease: "none", scrollTrigger: { start: 0, end: "max", scrub: 0.3 } },
      );

      // Hero: the role arrives word by word, then the lead, the actions and the query window.
      const h1 = SplitText.create("#hero-h", { type: "words", mask: "words" });
      gsap
        .timeline({ defaults: { ease: "power3.out" } })
        .from(h1.words, { yPercent: 110, duration: 0.9, stagger: 0.08 })
        .from(".hero .hero__lead", { y: 24, autoAlpha: 0, duration: 0.7 }, "-=0.55")
        .from(".hero .btn-row > *", { y: 20, autoAlpha: 0, duration: 0.6, stagger: 0.1, clearProps: "transform" }, "-=0.45")
        .from(".hero .hero__window", { y: 90, scale: 0.96, autoAlpha: 0, duration: 1.2, ease: "expo.out", clearProps: "transform" }, "-=0.5");
      heroReady();

      // Section headings rise line by line as they come into view.
      gsap.utils.toArray<HTMLElement>("#skills-h, #projects-h, #experience-h").forEach((el) => {
        const split = SplitText.create(el, { type: "lines", mask: "lines" });
        gsap.from(split.lines, {
          yPercent: 100,
          duration: 0.9,
          stagger: 0.12,
          ease: "power3.out",
          scrollTrigger: { trigger: el, start: "top 85%", once: true },
        });
      });

      // The skills notebook lifts into place, scrubbed to the scroll so it settles as you arrive.
      gsap.from("#skills .nb", {
        y: 120,
        scale: 0.94,
        ease: "none",
        scrollTrigger: { trigger: "#skills .nb", start: "top bottom", end: "top 55%", scrub: 0.6 },
      });

      // Git log: the graph rail draws as you scroll through the commits; each commit slides in
      // from the rail with its node popping, then its "+" changes and tool chips follow.
      gsap.fromTo(".gl-rail", { scaleY: 0 }, {
        scaleY: 1,
        ease: "none",
        transformOrigin: "50% 0%",
        scrollTrigger: { trigger: ".gl-graph", start: "top 70%", end: "bottom 60%", scrub: 0.5 },
      });
      gsap.utils.toArray<HTMLElement>(".gl-commit").forEach((c) => {
        gsap.timeline({ scrollTrigger: { trigger: c, start: "top 80%", toggleActions: "play none none reverse" } })
          .from(c.querySelector(".gl-node"), { scale: 0, duration: 0.4, ease: "back.out(3)" })
          .from(c.querySelector(".gl-card"), { x: -30, autoAlpha: 0, duration: 0.7, ease: "power3.out" }, "<0.1")
          .from(c.querySelectorAll(".gl-changes li, .gl-tools li"), { x: -10, autoAlpha: 0, duration: 0.35, stagger: 0.05, ease: "power2.out" }, "-=0.35");
      });

      // Education and language files. Every time the section scrolls into view (from either
      // direction) each editor rises in and types its JSON line by line: the line being typed is
      // highlighted, the tab shows an unsaved dot, the language meters fill block by block and
      // the dot clears as if the file was saved. Then an idle loop runs while the section is on
      // screen, with every word still readable: a scan highlight walks down the lines, the
      // caret blinks after the last line and the filled meter blocks pulse. Leaving the section
      // stops it all; coming back plays it again.
      const bar = (k: number) => "█".repeat(k) + "░".repeat(10 - k);
      const level = (m: HTMLElement) => Number(m.dataset.level ?? 0);

      const runs = gsap.utils.toArray<HTMLElement>("#education .ed").map((ed, ei) => {
        const lines = gsap.utils.toArray<HTMLElement>(".ed-line", ed);
        const meters = gsap.utils.toArray<HTMLElement>(".ed-meter", ed);
        const dirty = ed.querySelector(".ed-dirty");
        // Hidden until the first visit, so the full text never flashes before typing starts.
        gsap.set(ed, { autoAlpha: 0 });

        // Idle: the scan walks down the lines (text stays fully visible) and the meters pulse.
        // The scan moves one line every 0.42 s, then rests SCAN_PAUSE seconds before the next pass.
        const SCAN_PAUSE = 7;
        const step = 0.42;
        const scan = gsap.timeline({ paused: true, repeat: -1, repeatDelay: SCAN_PAUSE });
        lines.forEach((line, i) => {
          scan.call(() => {
            lines.forEach((l) => l.classList.remove("is-scan"));
            line.classList.add("is-scan");
          }, [], i === 0 ? 0 : `+=${step}`);
        });
        scan.call(() => lines.forEach((l) => l.classList.remove("is-scan")), [], `+=${step}`);
        const pulse = gsap.to(meters, { opacity: 0.55, duration: 1.1, ease: "sine.inOut", repeat: -1, yoyo: true, paused: true });

        const stopIdle = () => {
          scan.pause(0);
          pulse.pause(0);
          ed.classList.remove("is-idle");
          lines.forEach((l) => l.classList.remove("is-scan", "is-typing"));
        };

        const tl = gsap.timeline({
          paused: true,
          delay: ei * 0.35,
          onComplete: () => {
            ed.classList.add("is-idle");
            scan.restart();
            pulse.restart();
          },
        });
        tl.set(lines, { clipPath: "inset(0 100% 0 0)" }, 0)
          .call(() => meters.forEach((m) => (m.textContent = bar(0))), [], 0)
          .fromTo(ed, { y: 50, autoAlpha: 0 }, { y: 0, autoAlpha: 1, duration: 0.8, ease: "power3.out" }, 0)
          .fromTo(dirty, { scale: 0 }, { scale: 1, duration: 0.3, ease: "back.out(3)" }, "-=0.3");
        lines.forEach((line) => {
          const chars = Math.max(2, (line.textContent ?? "").trimEnd().length);
          tl.call(() => line.classList.add("is-typing"))
            .to(line, { clipPath: "inset(0 0% 0 0)", duration: chars * 0.018, ease: `steps(${chars})` })
            .call(() => line.classList.remove("is-typing"));
        });
        meters.forEach((m, i) => {
          const st = { n: 0 };
          tl.fromTo(st, { n: 0 }, {
            n: level(m),
            duration: 0.07 * level(m),
            ease: "none",
            onUpdate: () => (m.textContent = bar(Math.round(st.n))),
          }, i === 0 ? ">" : "<0.25");
        });
        tl.call(() => meters.forEach((m) => (m.textContent = bar(level(m)))))
          .to(dirty, { scale: 0, duration: 0.3, ease: "back.in(2)" }, "+=0.2")
          .fromTo(ed, { boxShadow: "0 0 0 1px rgb(155 127 208 / .8), 0 30px 70px -34px rgb(0 0 0 / .7)" }, { boxShadow: "0 0 0 1px rgb(255 255 255 / .08), 0 30px 70px -34px rgb(0 0 0 / .7)", duration: 0.9 }, "<");

        return {
          play: () => {
            stopIdle();
            tl.restart(true);
          },
          stop: () => {
            tl.pause();
            stopIdle();
          },
        };
      });

      ScrollTrigger.create({
        trigger: "#education",
        start: "top 75%",
        end: "bottom 15%",
        onEnter: () => runs.forEach((r) => r.play()),
        onEnterBack: () => runs.forEach((r) => r.play()),
        onLeave: () => runs.forEach((r) => r.stop()),
        onLeaveBack: () => runs.forEach((r) => r.stop()),
      });
    });
  });

  return null;
}
