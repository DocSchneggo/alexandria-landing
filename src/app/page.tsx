'use client';

import { ArrowRight } from 'lucide-react';
import { useEffect, useState } from 'react';

const navLinks = [
  { href: '#problem', label: 'The problem' },
  { href: '#how', label: 'How it works' },
  { href: '#features', label: 'Features' },
];

export default function LandingPage() {
  const [darkMode, setDarkMode] = useState(false);

  useEffect(() => {
    const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
    setDarkMode(prefersDark);
  }, []);

  const wrapStyle = { maxWidth: 760, margin: '0 auto', padding: '0 20px' };
  const headerStyle = {
    position: 'sticky' as const,
    top: 0,
    zIndex: 10,
    background: 'var(--ground)',
    borderBottom: '1px solid var(--hairline)',
    height: 'calc(64px + env(safe-area-inset-top, 0px))',
    paddingTop: 'env(safe-area-inset-top, 0px)',
  };
  const wordmarkStyle = { fontSize: 18, lineHeight: 1, fontWeight: 600, letterSpacing: '-0.02em', textDecoration: 'none' };
  const navStyle = { display: 'flex', gap: 4 };
  const navLinkStyle = { fontSize: 14, lineHeight: 20, color: 'var(--ink-secondary)', textDecoration: 'none', padding: '12px 8px', minHeight: 44, display: 'inline-flex', alignItems: 'center', transition: 'color 120ms var(--ease)' };

  const btnStyle: React.CSSProperties = {
    display: 'inline-flex',
    alignItems: 'center',
    justifyContent: 'center',
    minHeight: 48,
    padding: '0 24px',
    marginTop: 32,
    borderRadius: 8,
    background: 'var(--ink)',
    color: 'var(--on-ink)',
    font: '500 16px/1 var(--sans)',
    textDecoration: 'none',
    boxShadow: '0 1px 2px rgba(0,0,0,0.05)',
    transition: 'background-color 120ms var(--ease), transform 120ms var(--ease)',
  };

  const bookStyle: React.CSSProperties = {
    alignSelf: 'flex-end',
    width: 280,
    flex: 'none',
    background: 'var(--card)',
    border: '1px solid var(--hairline)',
    borderRadius: '12px 12px 0 0',
    borderBottom: 0,
    boxShadow: 'var(--shadow-float)',
    transition: 'border-color 120ms var(--ease), background-color 120ms var(--ease)',
  };

  const coverStyle: React.CSSProperties = {
    height: 160,
    background: 'var(--surface)',
    borderRadius: '12px 12px 0 0',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    font: '500 40px/1 var(--mono)',
    color: 'var(--ink-muted)',
  };

  const bookBodyStyle: React.CSSProperties = {
    padding: '16px 16px 72px',
    display: 'flex',
    flexDirection: 'column',
    gap: 8,
    alignItems: 'flex-start',
  };

  const metaStyle: React.CSSProperties = {
    display: 'flex',
    gap: 16,
    font: '400 13px/20px var(--mono)',
    fontVariantNumeric: 'tabular-nums',
    color: 'var(--ink-muted)',
  };

  const tagStyle: React.CSSProperties = {
    font: '500 12px/16px var(--mono)',
    fontVariantNumeric: 'tabular-nums',
    textTransform: 'uppercase',
    letterSpacing: '0.06em',
    color: 'var(--accent)',
    background: 'var(--tag-bg)',
    borderRadius: 4,
    padding: '4px 8px',
  };

  const ctaStyle: React.CSSProperties = {
    display: 'inline-flex',
    alignItems: 'center',
    minHeight: 44,
    marginTop: 24,
    fontSize: 18,
    lineHeight: 28,
    fontWeight: 600,
    color: 'var(--accent)',
    textDecoration: 'none',
    transition: 'color 120ms var(--ease)',
  };

  const gridStyle: React.CSSProperties = { display: 'grid', gap: 24, marginTop: 40 };
  const cardStyle: React.CSSProperties = {
    background: 'var(--card)',
    border: '1px solid var(--hairline)',
    borderRadius: 12,
    padding: 24,
    transition: 'border-color 120ms var(--ease), background-color 120ms var(--ease)',
  };
  const numStyle: React.CSSProperties = {
    display: 'block',
    font: '500 13px/20px var(--mono)',
    fontVariantNumeric: 'tabular-nums',
    color: 'var(--accent)',
    marginBottom: 12,
  };

  return (
    <>
      <head>
        <meta charSet="utf-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover" />
        <title>Alexandria – School library catalog and loans</title>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=JetBrains+Mono:wght@400;500&family=Plus+Jakarta+Sans:wght@400;500;600&display=swap" />
        <style>{`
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
          nav a { font-size: 14px; line-height: 20px; color: var(--ink-secondary); text-decoration: none; padding: 12px 8px; min-height: 44px; display: inline-flex; align-items: center; transition: color 120ms var(--ease); }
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
          .book { align-self: flex-end; width: 280px; flex: none; background: var(--card); border: 1px solid var(--hairline); border-radius: 12px 12px 0 0; border-bottom: 0; box-shadow: var(--shadow-float); transition: border-color 120ms var(--ease), background-color 120ms var(--ease); }
          .book:hover { border-color: var(--ink-secondary); background: var(--hover); }
          .cover { height: 160px; background: var(--surface); border-radius: 12px 12px 0 0; display: flex; align-items: center; justify-content: center; font: 500 40px/1 var(--mono); color: var(--ink-muted); }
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
        `}</style>
      </head>

      <body>
        <header style={headerStyle}>
          <div className="wrap" style={{ height: 64, display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
            <a className="wordmark" href="#top" style={wordmarkStyle}>Alexandria</a>
            <nav aria-label="Page sections" style={navStyle}>
              {navLinks.map((link) => (
                <a key={link.href} href={link.href} style={navLinkStyle}>{link.label}</a>
              ))}
            </nav>
          </div>
        </header>

        <main id="top">
          <section className="hero" style={{ padding: '96px 0 0', minHeight: 'calc(100svh - 64px - env(safe-area-inset-top, 0px))', display: 'flex' }}>
            <div className="wrap" style={{ display: 'flex', gap: 40, justifyContent: 'space-between', alignItems: 'stretch', width: '100%' }}>
              <div className="hero-text" style={{ maxWidth: 420, paddingBottom: 80 }}>
                <h1 style={{ fontSize: 40, lineHeight: 1.05, letterSpacing: '-0.01em', fontWeight: 500 }}>
                  A school library catalog that keeps track of every book and every due date
                </h1>
                <p className="lead" style={{ fontSize: 18, lineHeight: 28, marginTop: 24, color: 'var(--ink-secondary)' }}>
                  Alexandria is a catalog and loan system for school libraries. It records each loan and calculates the due date. Staff lend and renew books, and students can see their own loans.
                </p>
                <a className="btn" href="#problem" style={{
                  display: 'inline-flex', alignItems: 'center', justifyContent: 'center', minHeight: 48, padding: '0 24px', marginTop: 32, borderRadius: 8,
                  background: 'var(--ink)', color: 'var(--on-ink)', font: '500 16px/1 var(--sans)', textDecoration: 'none',
                  boxShadow: '0 1px 2px rgba(0,0,0,0.05)', transition: 'background-color 120ms var(--ease), transform 120ms var(--ease)'
                }}>
                  Read the story <ArrowRight size={16} strokeWidth={2} />
                </a>
              </div>
              <article className="book" aria-label="Sample book record" style={bookStyle}>
                <div className="cover" aria-hidden="true" style={coverStyle}>A</div>
                <div className="book-body" style={bookBodyStyle}>
                  <div className="book-title" style={{ fontSize: 18, lineHeight: 1.2, fontWeight: 600 }}>To Kill a Mockingbird</div>
                  <div className="book-author" style={{ fontSize: 14, lineHeight: 20, color: 'var(--ink-secondary)' }}>Harper Lee</div>
                  <div className="meta" aria-hidden="true" style={metaStyle}><span>Copy 3</span><span>Due 14 Mar</span></div>
                  <span className="tag" style={tagStyle}>On loan</span>
                </div>
              </article>
            </div>
          </section>

          <section className="story" id="problem">
            <div className="wrap" style={wrapStyle}>
              <h2 style={{ fontSize: 28, lineHeight: 1.25, letterSpacing: '-0.01em', fontWeight: 500 }}>The problem</h2>
              <p className="lead" style={{ color: 'var(--ink-secondary)' }}>Three things go wrong when a school library tracks loans by hand.</p>
              <ul style={{ listStyle: 'none', padding: 0, marginTop: 32, display: 'flex', flexDirection: 'column', gap: 20 }}>
                <li style={{ color: 'var(--ink-secondary)' }}><strong style={{ color: 'var(--ink)', fontWeight: 600 }}>Overdue tracking is manual.</strong> A librarian notices a late book when a student returns it, or doesn&apos;t.</li>
                <li style={{ color: 'var(--ink-secondary)' }}><strong style={{ color: 'var(--ink)', fontWeight: 600 }}>Desktop catalog apps don&apos;t fit a school.</strong> Tools built for collectors assume one librarian on one machine.</li>
                <li style={{ color: 'var(--ink-secondary)' }}><strong style={{ color: 'var(--ink)', fontWeight: 600 }}>Students can&apos;t see their own loans.</strong> Due dates live on a paper slip in the book, if it survives.</li>
              </ul>
              <a className="cta" href="#how" style={ctaStyle}>Why Alexandria is different</a>
            </div>
          </section>

          <section className="alt" id="how">
            <div className="wrap" style={wrapStyle}>
              <h2 style={{ fontSize: 28, lineHeight: 1.25, letterSpacing: '-0.01em', fontWeight: 500 }}>How it works</h2>
              <p className="lead" style={{ color: 'var(--ink-secondary)' }}>What a librarian does, in order.</p>
              <div className="grid steps" style={{ display: 'grid', gap: 24, marginTop: 40, gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))' }}>
                <div className="card" style={cardStyle}>
                  <span className="num" aria-hidden="true" style={numStyle}>01</span>
                  <h3 style={{ fontSize: 16, lineHeight: 24, fontWeight: 500 }}>Catalog the shelves</h3>
                  <p style={{ fontSize: 14, lineHeight: 20, color: 'var(--ink-secondary)', marginTop: 8 }}>Add each title and its copies once, and every copy gets its own record.</p>
                </div>
                <div className="card" style={cardStyle}>
                  <span className="num" aria-hidden="true" style={numStyle}>02</span>
                  <h3 style={{ fontSize: 16, lineHeight: 24, fontWeight: 500 }}>Lend in one click</h3>
                  <p style={{ fontSize: 14, lineHeight: 20, color: 'var(--ink-secondary)', marginTop: 8 }}>Pick the copy and the student. The due date is set for you.</p>
                </div>
                <div className="card" style={cardStyle}>
                  <span className="num" aria-hidden="true" style={numStyle}>03</span>
                  <h3 style={{ fontSize: 16, lineHeight: 24, fontWeight: 500 }}>See what is due</h3>
                  <p style={{ fontSize: 14, lineHeight: 20, color: 'var(--ink-secondary)', marginTop: 8 }}>Staff see every open loan, and students see their own.</p>
                </div>
              </div>
            </div>
          </section>

          <section id="features">
            <div className="wrap" style={wrapStyle}>
              <h2 style={{ fontSize: 28, lineHeight: 1.25, letterSpacing: '-0.01em', fontWeight: 500 }}>Features</h2>
              <p className="lead" style={{ color: 'var(--ink-secondary)' }}>What the system includes besides the catalog and loans.</p>
              <div className="grid feats" style={{ display: 'grid', gap: 24, marginTop: 40, gridTemplateColumns: '1.3fr 0.7fr' }}>
                <div className="card" style={cardStyle}>
                  <h3 style={{ fontSize: 16, lineHeight: 24, fontWeight: 500 }}>Role-based access</h3>
                  <p style={{ fontSize: 14, lineHeight: 20, color: 'var(--ink-secondary)', marginTop: 8 }}>Students see only their own loans. Staff see and lend every book, and only admins can edit the catalog.</p>
                </div>
                <div className="card" style={cardStyle}>
                  <h3 style={{ fontSize: 16, lineHeight: 24, fontWeight: 500 }}>Four languages</h3>
                  <p style={{ fontSize: 14, lineHeight: 20, color: 'var(--ink-secondary)', marginTop: 8 }}>The interface follows the language each person chooses.</p>
                </div>
                <div className="card" style={cardStyle}>
                  <h3 style={{ fontSize: 16, lineHeight: 24, fontWeight: 500 }}>Overdue tracking</h3>
                  <p style={{ fontSize: 14, lineHeight: 20, color: 'var(--ink-secondary)', marginTop: 8 }}>The system calculates each due date and flags late books. Renewals are limited.</p>
                </div>
                <div className="card" style={cardStyle}>
                  <h3 style={{ fontSize: 16, lineHeight: 24, fontWeight: 500 }}>Audit trail</h3>
                  <p style={{ fontSize: 14, lineHeight: 20, color: 'var(--ink-secondary)', marginTop: 8 }}>Every change to a loan or to the catalog is logged with who made it and when.</p>
                </div>
              </div>
            </div>
          </section>

          <section className="alt closing">
            <div className="wrap" style={wrapStyle}>
              <h2 style={{ fontSize: 28, lineHeight: 1.25, letterSpacing: '-0.01em', fontWeight: 500 }}>Every book accounted for</h2>
              <p style={{ fontSize: 14, lineHeight: 20, color: 'var(--ink-secondary)', maxWidth: 480, margin: '16px auto 0' }}>A librarian can look up any title and see which copies are on the shelf and which are out.</p>
              <p style={{ fontSize: 14, lineHeight: 20, color: 'var(--ink-secondary)', maxWidth: 480, margin: '16px auto 0' }}>Overdue books show up in the loan list, so nobody has to remember to check.</p>
            </div>
          </section>
        </main>

        <footer style={{ borderTop: '1px solid var(--hairline)', padding: '32px 0 calc(32px + env(safe-area-inset-bottom, 0px))', textAlign: 'center', fontSize: 14, lineHeight: 20, color: 'var(--ink-secondary)' }}>
          © 2026 Matias Kühn · Alexandria
        </footer>
      </body>
    </>
  );
}