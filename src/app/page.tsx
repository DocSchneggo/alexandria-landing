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

  return (
    <>
      <header>
        <div className="wrap">
          <a className="wordmark" href="#top">Alexandria</a>
          <nav aria-label="Page sections">
            {navLinks.map((link) => (
              <a key={link.href} href={link.href} className="nav-link">{link.label}</a>
            ))}
          </nav>
        </div>
      </header>

      <main id="top">
        <section className="hero">
          <div className="wrap">
            <div className="hero-text">
              <h1>A school library catalog that keeps track of every book and every due date</h1>
              <p className="lead">
                Alexandria is a catalog and loan system for school libraries. It records each loan and calculates the due date. Staff lend and renew books, and students can see their own loans.
              </p>
              <a className="btn" href="#problem">
                Read the story <ArrowRight size={16} strokeWidth={2} />
              </a>
            </div>
            <article className="book" aria-label="Sample book record">
              <div className="cover" aria-hidden="true">A</div>
              <div className="book-body">
                <div className="book-title">To Kill a Mockingbird</div>
                <div className="book-author">Harper Lee</div>
                <div className="meta" aria-hidden="true"><span>Copy 3</span><span>Due 14 Mar</span></div>
                <span className="tag">On loan</span>
              </div>
            </article>
          </div>
        </section>

        <section className="story" id="problem">
          <div className="wrap">
            <h2>The problem</h2>
            <p className="lead">Three things go wrong when a school library tracks loans by hand.</p>
            <ul>
              <li><strong>Overdue tracking is manual.</strong> A librarian notices a late book when a student returns it, or doesn&apos;t.</li>
              <li><strong>Desktop catalog apps don&apos;t fit a school.</strong> Tools built for collectors assume one librarian on one machine.</li>
              <li><strong>Students can&apos;t see their own loans.</strong> Due dates live on a paper slip in the book, if it survives.</li>
            </ul>
            <a className="cta" href="#how">Why Alexandria is different</a>
          </div>
        </section>

        <section className="alt" id="how">
          <div className="wrap">
            <h2>How it works</h2>
            <p className="lead">What a librarian does, in order.</p>
            <div className="grid steps">
              <div className="card">
                <span className="num" aria-hidden="true">01</span>
                <h3>Catalog the shelves</h3>
                <p>Add each title and its copies once, and every copy gets its own record.</p>
              </div>
              <div className="card">
                <span className="num" aria-hidden="true">02</span>
                <h3>Lend in one click</h3>
                <p>Pick the copy and the student. The due date is set for you.</p>
              </div>
              <div className="card">
                <span className="num" aria-hidden="true">03</span>
                <h3>See what is due</h3>
                <p>Staff see every open loan, and students see their own.</p>
              </div>
            </div>
          </div>
        </section>

        <section id="features">
          <div className="wrap">
            <h2>Features</h2>
            <p className="lead">What the system includes besides the catalog and loans.</p>
            <div className="grid feats">
              <div className="card">
                <h3>Role-based access</h3>
                <p>Students see only their own loans. Staff see and lend every book, and only admins can edit the catalog.</p>
              </div>
              <div className="card">
                <h3>Four languages</h3>
                <p>The interface follows the language each person chooses.</p>
              </div>
              <div className="card">
                <h3>Overdue tracking</h3>
                <p>The system calculates each due date and flags late books. Renewals are limited.</p>
              </div>
              <div className="card">
                <h3>Audit trail</h3>
                <p>Every change to a loan or to the catalog is logged with who made it and when.</p>
              </div>
            </div>
          </div>
        </section>

        <section className="alt closing">
          <div className="wrap">
            <h2>Every book accounted for</h2>
            <p>A librarian can look up any title and see which copies are on the shelf and which are out.</p>
            <p>Overdue books show up in the loan list, so nobody has to remember to check.</p>
          </div>
        </section>
      </main>

      <footer>
        © 2026 Matias Kühn · Alexandria
      </footer>
    </>
  );
}
