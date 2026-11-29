import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import "../opportunities.css";
import { openJobs } from "../jobs";

type OpportunityDetailPageProps = {
  params: Promise<{ slug: string }>;
};

export async function generateMetadata({ params }: OpportunityDetailPageProps): Promise<Metadata> {
  const { slug } = await params;
  const job = openJobs.find((item) => item.slug === slug);
  return { title: job ? `${job.title} | Careers at Zero Index` : "Opportunity | Careers at Zero Index" };
}

export default async function OpportunityDetailPage({ params }: OpportunityDetailPageProps) {
  const { slug } = await params;
  const job = openJobs.find((item) => item.slug === slug);
  if (!job) notFound();

  return (
    <main className="opportunities-page">
      <header className="site-header opportunities-header">
        <a className="wordmark" href="/" aria-label="Zero Index home"><img className="brand-mark" src="/zero-index-mark.png" alt="" /><span>ZERO INDEX</span></a>
        <nav aria-label="Careers navigation"><a href="/careers#about">Who we are</a><a href="/careers#principles">Our principles</a><a href="/careers/opportunities" aria-current="page">Opportunities</a></nav>
        <a className="nav-cta" href="mailto:hello@zeroindex.co.za?subject=Open%20application%20%E2%80%94%20Zero%20Index">Join us <span aria-hidden="true">-&gt;</span></a>
      </header>

      <article className="role-detail">
        <Link className="back-to-roles" href="/careers/opportunities"><span aria-hidden="true">&lt;-</span> All opportunities</Link>
        <div className="eyebrow"><span /> {job.team} / {job.employmentType}</div>
        <h1>{job.title}</h1>
        <div className="role-detail-meta"><span>{job.workMode}</span>{job.location !== job.workMode && <span>{job.location}</span>}<span>{job.openings} openings</span>{job.applicationDeadline && <span>Apply by {job.applicationDeadline}</span>}</div>
        <p className="role-detail-summary">{job.summary}</p>

        <div className="role-detail-grid">
          <section><h2>About the role</h2><p>{job.description}</p></section>
          <section><h2>What we help businesses with</h2><ul>{job.services.map((item) => <li key={item}>{item}</li>)}</ul></section>
          <section><h2>What you’ll do</h2><ul>{job.responsibilities.map((item) => <li key={item}>{item}</li>)}</ul></section>
          <section><h2>What we’re looking for</h2><ul>{job.requirements.map((item) => <li key={item}>{item}</li>)}</ul></section>
          {job.niceToHaves.length > 0 && <section><h2>Helpful experience</h2><ul>{job.niceToHaves.map((item) => <li key={item}>{item}</li>)}</ul></section>}
          <section><h2>How compensation works</h2><ul>{job.compensation.map((item) => <li key={item}>{item}</li>)}</ul></section>
          <section><h2>What we offer</h2><ul>{job.whatWeOffer.map((item) => <li key={item}>{item}</li>)}</ul></section>
        </div>
        <a className="button button-dark role-apply" href={`mailto:hello@zeroindex.co.za?subject=${encodeURIComponent(`Application — ${job.title}`)}&body=${encodeURIComponent(job.applicationPrompt)}`}>Apply for this role <span aria-hidden="true">-&gt;</span></a>
      </article>

      <footer><div className="footer-brand"><img className="footer-mark" src="/zero-index-mark-dark.png" alt="" /><strong>ZERO INDEX</strong><p>Operations, automation<br />and data systems.</p></div><div><span className="footer-label">CONTACT</span><a href="mailto:hello@zeroindex.co.za">hello@zeroindex.co.za</a><span>Johannesburg, South Africa</span><a href="https://www.linkedin.com/company/zero-index-technologies/" target="_blank" rel="noopener noreferrer">LinkedIn</a></div><div><span className="footer-label">NAVIGATE</span><a href="/careers">Careers</a><a href="/careers/opportunities">Open positions</a><a href="/">Home</a></div><div><span className="footer-label">LEGAL</span><a href="/legal/privacy">Privacy</a><a href="/legal/terms">Terms</a><span>Copyright 2026 Zero Index</span></div></footer>
    </main>
  );
}
