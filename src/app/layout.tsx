import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Alexandria – School library catalog and loans',
  description: 'A school library catalog that keeps track of every book and every due date.',
};

const css = `
:root{
  --ground:#FAFAFB;--surface:#F2F2F4;--card:#FFFFFF;--hover:#F7F7F9;
  --ink:#101013;--ink-secondary:#55555F;--ink-muted:#7C7C88;--hairline:#E4E4E9;
  --accent:#1E4D40;--accent-hover:#163c31;--tag-bg:rgba(30,77,64,0.12);--neutral-tag:rgba(16,16,19,0.07);
  --on-ink:#FAFAFB;--shadow:0 24px 64px rgba(16,16,19,0.10);
  --ease:cubic-bezier(0.22,1,0.36,1);
  --sans:Inter,system-ui,sans-serif;--mono:"JetBrains Mono",ui-monospace,monospace;
  color-scheme:light;
}
@media (prefers-color-scheme:dark){
  :root:not([data-theme="light"]){
    --ground:#101013;--surface:#15151A;--card:#1A1A20;--hover:#202027;
    --ink:#F2F2F4;--ink-secondary:#A3A3AE;--ink-muted:#7C7C88;--hairline:#2A2A31;
    --accent:#7FBFA9;--accent-hover:#9ED3C0;--tag-bg:rgba(127,191,169,0.14);--neutral-tag:rgba(242,242,244,0.09);
    --on-ink:#101013;--shadow:0 24px 64px rgba(0,0,0,0.5);color-scheme:dark;
  }
}
:root[data-theme="dark"]{
  --ground:#101013;--surface:#15151A;--card:#1A1A20;--hover:#202027;
  --ink:#F2F2F4;--ink-secondary:#A3A3AE;--ink-muted:#7C7C88;--hairline:#2A2A31;
  --accent:#7FBFA9;--accent-hover:#9ED3C0;--tag-bg:rgba(127,191,169,0.14);--neutral-tag:rgba(242,242,244,0.09);
  --on-ink:#101013;--shadow:0 24px 64px rgba(0,0,0,0.5);color-scheme:dark;
}
*{box-sizing:border-box;margin:0}
html{scroll-behavior:smooth;scroll-padding-top:calc(4rem + env(safe-area-inset-top,0px));-webkit-text-size-adjust:100%}
body{background:var(--ground);color:var(--ink);font:400 1rem/1.6 var(--sans);-webkit-font-smoothing:antialiased}
a{color:inherit;touch-action:manipulation;-webkit-tap-highlight-color:transparent}
:focus-visible{outline:2px solid var(--accent);outline-offset:2px}
.wrap{max-width:60rem;margin:0 auto;padding:0 1.25rem}
.text{max-width:40rem}

header{position:sticky;top:0;z-index:10;background:var(--ground);border-bottom:1px solid var(--hairline);
  height:calc(4rem + env(safe-area-inset-top,0px));padding-top:env(safe-area-inset-top,0px)}
@supports ((backdrop-filter:blur(1px)) or (-webkit-backdrop-filter:blur(1px))) and (background:color-mix(in srgb,red 50%,transparent)){
  header{background:color-mix(in srgb,var(--ground) 72%,transparent);-webkit-backdrop-filter:blur(20px) saturate(180%);backdrop-filter:blur(20px) saturate(180%)}
}
header .wrap{height:4rem;display:flex;align-items:center;justify-content:space-between}
.wordmark{font-size:1.125rem;line-height:1;font-weight:600;letter-spacing:-0.02em;text-decoration:none}
nav{display:flex;gap:.25rem}
nav a{font-size:.875rem;color:var(--ink-secondary);text-decoration:none;padding:.75rem .625rem;min-height:2.75rem;display:inline-flex;align-items:center;transition:color 120ms var(--ease)}
nav a:hover,nav a:active{color:var(--ink)}

h1,h2{font-weight:600}
h1{font-size:3rem;line-height:1.05;letter-spacing:-0.03em}
h2{font-size:1.75rem;line-height:1.25;letter-spacing:-0.02em}
h3{font-size:1rem;line-height:1.5;font-weight:500}
.lead{color:var(--ink-secondary)}
section{padding:5rem 0}
.alt{background:var(--surface)}

/* hero */
.hero{padding:5rem 0 0;text-align:center}
.hero h1{max-width:44rem;margin:0 auto}
.hero .lead{font-size:1.125rem;line-height:1.75rem;max-width:36rem;margin:1.5rem auto 0}
.btn{display:inline-flex;align-items:center;justify-content:center;min-height:3rem;padding:0 1.5rem;margin-top:2rem;border-radius:.5rem;
  background:var(--ink);color:var(--on-ink);font:500 1rem/1 var(--sans);text-decoration:none;touch-action:manipulation;
  transition:opacity 120ms var(--ease),transform 120ms var(--ease)}
.btn:hover,.btn:active{opacity:.86}
.btn:active{transform:scale(0.97)}

/* app window */
.win{margin:4rem auto 0;max-width:52rem;display:grid;grid-template-columns:11.5rem 1fr;text-align:left;
  background:var(--card);border:1px solid var(--hairline);border-radius:.75rem .75rem 0 0;border-bottom:0;box-shadow:var(--shadow);overflow:hidden;
  -webkit-mask-image:linear-gradient(#000 78%,transparent);mask-image:linear-gradient(#000 78%,transparent)}
.side{background:var(--surface);border-right:1px solid var(--hairline);padding:1rem .75rem;display:flex;flex-direction:column;gap:.25rem;min-height:21rem}
.brand{font-weight:600;font-size:.9375rem;letter-spacing:-0.01em;padding:.25rem .5rem 1rem}
.side span{font-size:.875rem;line-height:1.25rem;color:var(--ink-secondary);padding:.5rem;border-radius:.5rem}
.side span.on{background:var(--neutral-tag);color:var(--ink);font-weight:500}
.side small{margin-top:auto;padding:.5rem;font:400 .75rem/1rem var(--mono);color:var(--ink-muted);font-variant-numeric:tabular-nums}
.main{padding:1.25rem 1.5rem}
.main-head{display:flex;justify-content:space-between;align-items:center;margin-bottom:1rem}
.main-head b{font-size:1.125rem;font-weight:600;letter-spacing:-0.01em}
.fake{font-size:.8125rem;font-weight:500;background:var(--ink);color:var(--on-ink);border-radius:.5rem;padding:.5rem .875rem}
.row{display:grid;grid-template-columns:1fr 5rem 7rem 6rem;gap:1rem;align-items:center;padding:.875rem 0;border-top:1px solid var(--hairline)}
.row .t{font-size:.9375rem;font-weight:500;line-height:1.3}
.row .t small{display:block;font-size:.8125rem;font-weight:400;color:var(--ink-secondary)}
.row .m{font:400 .8125rem/1.25rem var(--mono);color:var(--ink-muted);font-variant-numeric:tabular-nums}
.tag{justify-self:start;font:500 .75rem/1rem var(--mono);font-variant-numeric:tabular-nums;text-transform:uppercase;letter-spacing:.06em;color:var(--accent);background:var(--tag-bg);border-radius:.25rem;padding:.25rem .5rem}
.tag.late{color:var(--ink);background:var(--neutral-tag)}
.tag.idle{color:var(--ink-muted);background:transparent;padding-left:0}

/* story */
.story ul{list-style:none;padding:0;margin-top:2rem;display:flex;flex-direction:column;gap:1.25rem}
.story li{color:var(--ink-secondary)}
.story li strong{color:var(--ink);font-weight:600}
.cta{display:inline-flex;align-items:center;min-height:2.75rem;margin-top:1.5rem;font-size:1.0625rem;font-weight:600;color:var(--accent);text-decoration:none;transition:color 120ms var(--ease)}
.cta:hover,.cta:active{color:var(--accent-hover);text-decoration:underline}

/* steps and features */
.steps{display:grid;grid-template-columns:repeat(auto-fit,minmax(13.75rem,1fr));gap:2rem;margin-top:2.5rem}
.step{border-top:1px solid var(--hairline);padding-top:1.25rem}
.num{display:block;font:500 .8125rem/1.25rem var(--mono);font-variant-numeric:tabular-nums;color:var(--accent);margin-bottom:.75rem}
.step p,.item p{font-size:.9375rem;line-height:1.5rem;color:var(--ink-secondary);margin-top:.25rem}
.list{margin-top:2.5rem;border-bottom:1px solid var(--hairline)}
.item{display:grid;grid-template-columns:13rem 1fr;gap:1.5rem;padding:1.5rem 0;border-top:1px solid var(--hairline)}
.item p{margin-top:0}

.closing{text-align:center}
.closing p{font-size:.9375rem;line-height:1.5rem;color:var(--ink-secondary);max-width:30rem;margin:1rem auto 0}
footer{border-top:1px solid var(--hairline);padding:2rem 0 calc(2rem + env(safe-area-inset-bottom,0px));text-align:center;font-size:.875rem;line-height:1.25rem;color:var(--ink-secondary)}

@media (max-width:47.5em){
  section{padding:4rem 0}
  h1{font-size:2rem}
  .hero{padding-top:3.5rem}
  .win{grid-template-columns:1fr;margin-top:3rem}
  .side{display:none}
  .main{padding:1rem}
  .row{grid-template-columns:1fr auto;gap:.25rem 1rem}
  .row .m:nth-of-type(1){display:none}
  .item{grid-template-columns:1fr;gap:.25rem}
}
@media (prefers-reduced-motion:reduce){html{scroll-behavior:auto}.btn:active{transform:none}}
@media (prefers-reduced-transparency:reduce){header{background:var(--ground);-webkit-backdrop-filter:none;backdrop-filter:none}}
@media (prefers-contrast:more){
  header{background:var(--ground);-webkit-backdrop-filter:none;backdrop-filter:none}
  .win,.row,.step,.item,header{border-color:var(--ink-muted)}
  .lead,.step p,.item p,.closing p,.story li,nav a,footer{color:var(--ink)}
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
        <link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600&family=JetBrains+Mono:wght@400;500&display=swap" />
        <style>{css}</style>
      </head>
      <body>{children}</body>
    </html>
  );
}
