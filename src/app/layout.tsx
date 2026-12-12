import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Alexandria – School library catalog and loans',
  description: 'A school library catalog that keeps track of every book and every due date.',
};

const css = `
  :root {
    --ground: #FAF8F5;
    --surface: #F3EFEA;
    --card: #FFFFFF;
    --hover: #FCFAF6;
    --ink: #1E1C1A;
    --ink-secondary: #57524D;
    --ink-muted: #7B7266;
    --hairline: #E4DDD4;
    --accent: #1E4D40;
    --accent-hover: #163c31;
    --tag-bg: rgba(30,77,64,0.12);
    --on-ink: #FAF8F5;
    --shadow-float: 0 8px 24px rgba(0,0,0,0.06);
    --ease: cubic-bezier(0.22,1,0.36,1);
    --sans: "Plus Jakarta Sans", Inter, system-ui, sans-serif;
    --mono: "JetBrains Mono", ui-monospace, monospace;
  }
  @media (prefers-color-scheme: dark) {
    :root:not([data-theme="light"]) {
      --ground: #171513;
      --surface: #1E1B18;
      --card: #24201D;
      --hover: #2A2622;
      --ink: #F1EDE7;
      --ink-secondary: #B9B1A7;
      --ink-muted: #9A9186;
      --hairline: #363029;
      --accent: #7FBFA9;
      --accent-hover: #9ED3C0;
      --tag-bg: rgba(127,191,169,0.14);
      --on-ink: #171513;
      --shadow-float: 0 8px 24px rgba(0,0,0,0.35);
    }
  }
  :root[data-theme="dark"] {
    --ground: #171513;
    --surface: #1E1B18;
    --card: #24201D;
    --hover: #2A2622;
    --ink: #F1EDE7;
    --ink-secondary: #B9B1A7;
    --ink-muted: #9A9186;
    --hairline: #363029;
    --accent: #7FBFA9;
    --accent-hover: #9ED3C0;
    --tag-bg: rgba(127,191,169,0.14);
    --on-ink: #171513;
    --shadow-float: 0 8px 24px rgba(0,0,0,0.35);
  }
  * { box-sizing: border-box; margin: 0; }
  html { scroll-behavior: smooth; scroll-padding-top: calc(64px + env(safe-area-inset-top, 0px)); }
  @media (prefers-reduced-motion: reduce) { html { scroll-behavior: auto; } }
  body { background: var(--ground); color: var(--ink); font: 400 16px/24px var(--sans); -webkit-font-smoothing: antialiased; }
  a { color: inherit; }
  :focus-visible { outline: 2px solid var(--accent); outline-offset: 2px; }
  .wrap { max-width: 760px; margin: 0 auto; padding: 0 20px; }
  header { position: sticky; top: 0; z-index: 10; background: var(--ground); border-bottom: 1px solid var(--hairline); height: calc(64px + env(safe-area-inset-top, 0px)); padding-top: env(safe-area-inset-top, 0px); }
  header .wrap { height: 64px; display: flex; align-items: center; justify-content: space-between; }
  .wordmark { font-size: 18px; line-height: 1; font-weight: 600; letter-spacing: -0.02em; text-decoration: none; }
  nav { display: flex; gap: 4px; }
  nav a, .nav-link { font-size: 14px; line-height: 20px; color: var(--ink-secondary); text-decoration: none; padding: 12px 8px; min-height: 44px; display: inline-flex; align-items: center; transition: color 120ms var(--ease); }
  nav a:hover { text-decoration: underline; color: var(--ink); }
  h1, h2 { letter-spacing: -0.01em; font-weight: 500; }
  h1 { font-size: 40px; line-height: 1.05; }
  h2 { font-size: 28px; line-height: 1.25; }
  h3 { font-size: 16px; line-height: 24px; font-weight: 500; }
  .lead { color: var(--ink-secondary); }
  section { padding: 80px 0; }
  .alt { background: var(--surface); }
  .mono { font-family: var(--mono); font-variant-numeric: tabular-nums; }
  .hero { padding: 96px 0 0; min-height: calc(100svh - 64px - env(safe-area-inset-top, 0px)); display: flex; }
  .hero .wrap { display: flex; gap: 40px; justify-content: space-between; align-items: stretch; width: 100%; }
  .hero-text { max-width: 420px; padding-bottom: 80px; }
  .hero-text .lead { font-size: 18px; line-height: 28px; margin-top: 24px; }
  .btn { display: inline-flex; align-items: center; justify-content: center; min-height: 48px; padding: 0 24px; margin-top: 32px; border-radius: 8px; background: var(--ink); color: var(--on-ink); font: 500 16px/1 var(--sans); text-decoration: none; box-shadow: 0 1px 2px rgba(0,0,0,0.05); transition: background-color 120ms var(--ease), transform 120ms var(--ease); }
  .btn:hover { background: var(--ink-secondary); }
  .btn:active { transform: scale(0.97); }
  .book { align-self: flex-end; width: 280px; flex: none; background: var(--card); border: 1px solid var(--hairline); border-radius: 12px; overflow: hidden; box-shadow: var(--shadow-float); transition: border-color 120ms var(--ease), background-color 120ms var(--ease); }
  .book:hover { border-color: var(--ink-secondary); background: var(--hover); }
  .cover { height: 160px; background: var(--surface); border-radius: 12px 12px 0 0; overflow: hidden; display: flex; align-items: center; justify-content: center; font: 500 40px/1 var(--mono); color: var(--ink-muted); }
  .book-body { padding: 16px 16px 72px; display: flex; flex-direction: column; gap: 8px; align-items: flex-start; }
  .book-title { font-size: 18px; line-height: 1.2; font-weight: 600; }
  .book-author { font-size: 14px; line-height: 20px; color: var(--ink-secondary); }
  .meta { display: flex; gap: 16px; font: 400 13px/20px var(--mono); font-variant-numeric: tabular-nums; color: var(--ink-muted); }
  .tag { font: 500 12px/16px var(--mono); font-variant-numeric: tabular-nums; text-transform: uppercase; letter-spacing: 0.06em; color: var(--accent); background: var(--tag-bg); border-radius: 4px; padding: 4px 8px; }
  .story ul { list-style: none; padding: 0; margin-top: 32px; display: flex; flex-direction: column; gap: 20px; }
  .story li { color: var(--ink-secondary); }
  .story li strong { color: var(--ink); font-weight: 600; }
  .cta { display: inline-flex; align-items: center; min-height: 44px; margin-top: 24px; font-size: 18px; line-height: 28px; font-weight: 600; color: var(--accent); text-decoration: none; transition: color 120ms var(--ease); }
  .cta:hover { color: var(--accent-hover); text-decoration: underline; }
  .grid { display: grid; gap: 24px; margin-top: 40px; }
  .steps { grid-template-columns: repeat(auto-fit, minmax(220px, 1fr)); }
  .feats { grid-template-columns: 1.3fr 0.7fr; }
  .card { background: var(--card); border: 1px solid var(--hairline); border-radius: 12px; padding: 24px; transition: border-color 120ms var(--ease), background-color 120ms var(--ease); }
  .card:hover { border-color: var(--ink-secondary); background: var(--hover); }
  .card p { font-size: 14px; line-height: 20px; color: var(--ink-secondary); margin-top: 8px; }
  .num { display: block; font: 500 13px/20px var(--mono); font-variant-numeric: tabular-nums; color: var(--accent); margin-bottom: 12px; }
  .closing { text-align: center; }
  .closing p { font-size: 14px; line-height: 20px; color: var(--ink-secondary); max-width: 480px; margin: 16px auto 0; }
  footer { border-top: 1px solid var(--hairline); padding: 32px 0 calc(32px + env(safe-area-inset-bottom, 0px)); text-align: center; font-size: 14px; line-height: 20px; color: var(--ink-secondary); }
  @media (max-width: 760px) {
    section { padding: 64px 0; }
    h1 { font-size: 30px; }
    .hero { padding-top: 56px; min-height: 0; display: block; }
    .hero .wrap { flex-direction: column; align-items: center; gap: 40px; }
    .hero-text { padding-bottom: 0; }
    .book { align-self: center; border-bottom: 1px solid var(--hairline); border-radius: 12px; margin-bottom: 64px; }
    .book-body { padding-bottom: 16px; }
    .feats { grid-template-columns: 1fr; }
  }
`;

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <meta charSet="utf-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover" />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=JetBrains+Mono:wght@400;500&family=Plus+Jakarta+Sans:wght@400;500;600&display=swap" />
        <style>{css}</style>
      </head>
      <body>{children}</body>
    </html>
  );
}