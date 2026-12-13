import type { Metadata, Viewport } from "next";
import Script from "next/script";
import "./globals.css";

export const metadata: Metadata = {
  title: "Abhijith Sankar: data analyst in Berlin",
  description:
    "Portfolio of Abhijith Sankar, a data analyst in Berlin with an MSc in Data Analytics from BSBI who works in Python, SQL and Power BI and has a background in UI/UX design and web development.",
  icons: { icon: "/favicon.svg" },
  openGraph: {
    type: "website",
    title: "Abhijith Sankar: data analyst in Berlin",
    description:
      "Python, SQL and Power BI, with a background in UI/UX design and web development.",
  },
  twitter: { card: "summary_large_image" },
  other: { "site-kind": "software", "page-type": "software" },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  themeColor: "#0f1116",
};

// Design kit (design-taste-frontend): deal recorded in page.tsx. Kit files live in public/assets.
const kitCss = [
  "/assets/system.css",
  "/assets/ui/cards.css",
  "/assets/motion/motion.css",
  "/assets/backgrounds/backgrounds.css",
  "/assets/layout/layout.css",
  "/assets/icons/icon.css",
  "/assets/ui/base.css",
  "/assets/ui/code/fragment.css",
];

const tokens = `:root {
  --p-bg: #0f1116; --p-surface: #171a21; --p-ink: #ffffff; --p-muted: #d4d7de;
  --p-accent: #482f69; --p-accent-ink: #ffffff; --p-action: #5e3f8a; --p-action-ink: #ffffff;
  --p-inv-bg: #08090c; --p-inv-surface: #0c0d11; --p-inv-ink: #ffffff; --p-inv-muted: #c9ccd3;
  --ground-bg: #1c1f27; --ground-surface: #242832; --ground-ink: #ffffff; --ground-muted: #d4d7de; --ground-accent: #9b7fd0;
  --fx-bg: #1a1d24; --fx-surface: #22262e; --fx-ink: #ffffff; --fx-muted: #c9ccd3; --fx-accent: #9b7fd0; --fx-accent-ink: #ffffff;
  --p-inv-accent: #7b5aa6; --p-inv-accent-ink: #ffffff; --p-inv-action: #7b5aa6; --p-inv-action-ink: #ffffff;
  --font-display: "Funnel Display", system-ui, sans-serif;
  --font-text: "Funnel Sans", system-ui, sans-serif;
  --font-mono: "DM Mono", ui-monospace, "SFMono-Regular", Menlo, Consolas, monospace;
  --display-weight: 400;
  --display-tracking: -0.03em;
  --display-tracking-xl: -0.04em;
  --ly-scale: 0.98;
}`;

const guards = `document.documentElement.classList.add('mo-js');setTimeout(()=>document.documentElement.classList.add('mo-safe'),2500);document.documentElement.classList.add('hero-wait');setTimeout(()=>document.documentElement.classList.remove('hero-wait'),6000)`;

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      data-type="software"
      data-radius="soft"
      data-buttons="arrow"
      data-motion=""
      suppressHydrationWarning
    >
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=Funnel+Display:wght@400..700&family=Funnel+Sans:wght@400..600&family=DM+Mono:wght@400;500&display=swap"
        />
        {kitCss.map((href) => (
          <link key={href} rel="stylesheet" href={href} />
        ))}
        <style dangerouslySetInnerHTML={{ __html: tokens }} />
        {/* plain inline script so it runs before the first paint, not when Next boots */}
        <script id="kit-guards" dangerouslySetInnerHTML={{ __html: guards }} />
        <link rel="modulepreload" href="/assets/moments/moments.js" />
        <link rel="modulepreload" href="/assets/moments/lib.js" />
        <link rel="modulepreload" href="/assets/moments/word-highlight/moment.js" />
        <link rel="modulepreload" href="/assets/moments/liquid-type/moment.js" />
      </head>
      <body suppressHydrationWarning>
        {children}
        {/* Kit scripts run after hydration so React never re-renders over what they add. */}
        <Script type="module" src="/assets/system.js" strategy="afterInteractive" />
        <Script type="module" src="/assets/motion/motion.js" strategy="afterInteractive" />
        <Script type="module" src="/assets/layout/layout.js" strategy="afterInteractive" />
      </body>
    </html>
  );
}
