import type { Metadata } from "next";
import Link from "next/link";
import "./opportunities.css";
import OpportunitiesList from "./opportunities-list";
import { openJobs } from "./jobs";

export const metadata: Metadata = {
  title: "Open Opportunities | Careers at Zero Index",
  description: "Browse current job opportunities at Zero Index.",
};

export default function OpportunitiesPage() {
  const totalOpenings = openJobs.reduce((total, job) => total + job.openings, 0);

  return (
    <main className="opportunities-page">
      <header className="site-header opportunities-header">
        <a className="wordmark" href="/" aria-label="Zero Index home"><img className="brand-mark" src="/zero-index-mark.png" alt="" /><span>ZERO INDEX</span></a>
        <nav aria-label="Careers navigation"><a href="/careers#about">Who we are</a><a href="/careers#principles">Our principles</a><a href="/careers/opportunities" aria-current="page">Opportunities</a></nav>
        <a className="nav-cta" href="mailto:hello@zeroindex.co.za?subject=Open%20application%20%E2%80%94%20Zero%20Index">Join us <span aria-hidden="true">-&gt;</span></a>
      </header>

      <section className="opportunities-hero" aria-labelledby="opportunities-title">
        <div className="eyebrow"><span /> CAREERS AT ZERO INDEX / OPEN POSITIONS</div>
        <h1 id="opportunities-title">Find your next<br />challenge.</h1>
        <div className="opportunities-hero-bottom">
          <p>Explore current openings at Zero Index. Search by role, location or work arrangement, then open a listing to see the full details.</p>
          <Link className="button button-dark" href="#open-roles">Browse roles <span aria-hidden="true">-&gt;</span></Link>
        </div>
      </section>

      <section className="open-roles" id="open-roles" aria-labelledby="open-roles-title">
        <div className="section-label">CURRENT OPENINGS / {String(totalOpenings).padStart(2, "0")}</div>
        <div className="open-roles-heading"><h2 id="open-roles-title">Open roles</h2><p>Each listing shows the role title, work arrangement and location. Open it to read the full description and requirements.</p></div>
        <OpportunitiesList jobs={openJobs} />
      </section>

      <section className="opportunities-open-application" id="open-application">
        <div className="contact-label">NO ROLE THAT FITS?</div>
        <h2>Start a conversation.</h2>
        <div className="opportunities-open-application-bottom"><p>We welcome open applications from people who are curious about the work we do. Introduce yourself and tell us what you would like to build.</p><a className="button button-dark" href="mailto:hello@zeroindex.co.za?subject=Open%20application%20%E2%80%94%20Zero%20Index">Send an open application <span aria-hidden="true">-&gt;</span></a></div>
      </section>

      <footer>
        <div className="footer-brand"><img className="footer-mark" src="/zero-index-mark-dark.png" alt="" /><strong>ZERO INDEX</strong><p>Operations, automation<br />and data systems.</p></div>
        <div><span className="footer-label">CONTACT</span><a href="mailto:hello@zeroindex.co.za">hello@zeroindex.co.za</a><span>Johannesburg, South Africa</span><a href="https://www.linkedin.com/company/zero-index-technologies/" target="_blank" rel="noopener noreferrer">LinkedIn</a></div>
        <div><span className="footer-label">NAVIGATE</span><a href="/careers">Careers</a><a href="/careers/opportunities">Open positions</a><a href="/">Home</a></div>
        <div><span className="footer-label">LEGAL</span><a href="/legal/privacy">Privacy</a><a href="/legal/terms">Terms</a><span>Copyright 2026 Zero Index</span></div>
      </footer>
    </main>
  );
}
