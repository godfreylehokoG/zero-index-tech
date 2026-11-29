import type { Metadata } from "next";
import "./careers.css";

const principles = [
  {
    number: "01",
    title: "Dare to go there.",
    description: "Bring the courage to take on unfamiliar problems and find a way forward.",
  },
  {
    number: "02",
    title: "Beyond the horizon.",
    description: "Look past the obvious answer and imagine what else could be possible.",
  },
  {
    number: "03",
    title: "Turn it inside out.",
    description: "Stay curious, test assumptions and be willing to try a different approach.",
  },
  {
    number: "04",
    title: "See it through.",
    description: "Take ownership, follow through and make the work useful in the real world.",
  },
];

const waysOfWorking = [
  ["Multidisciplinary collaboration", "Work with people bringing different technical and creative perspectives."],
  ["Real ownership", "Take responsibility for meaningful work and carry ideas through to delivery."],
  ["Continuous learning", "Explore unfamiliar tools, technologies and ways of working."],
  ["Practical problem-solving", "Help solve business challenges with solutions people can use."],
  ["Room to contribute", "Share ideas and improve the work, whatever your job title."],
];

const disciplines = [
  ["01", "Data & Cloud Engineering", "Building data platforms, cloud infrastructure and intelligent data solutions."],
  ["02", "Software Engineering", "Designing and developing applications, integrations and custom software."],
  ["03", "AI & Automation", "Experimenting with intelligent agents, workflow automation and emerging technologies."],
  ["04", "Product & Experience Design", "Turning complex requirements into intuitive and useful experiences."],
  ["05", "Sales & Marketing", "Connecting the right people with useful technology through thoughtful communication and lasting relationships."],
];

const hiringCriteria = [
  "Curiosity and willingness to learn",
  "Problem-solving ability",
  "Practical skills and demonstrated work",
  "Initiative and ownership",
  "Collaboration and alignment with our principles",
];

export const metadata: Metadata = {
  title: "Careers | Zero Index",
  description: "Explore a career at Zero Index. Find out how we work, what we value and how to introduce yourself.",
};

export default function CareersPage() {
  return (
    <main className="careers-page">
      <header className="site-header careers-header">
        <a className="wordmark" href="/" aria-label="Zero Index home"><img className="brand-mark" src="/zero-index-mark.png" alt="" /><span>ZERO INDEX</span></a>
        <nav aria-label="Careers navigation"><a href="#about">Who we are</a><a href="#principles">Our principles</a><a href="#opportunities">Opportunities</a></nav>
        <a className="nav-cta" href="#opportunities">Join us <span aria-hidden="true">-&gt;</span></a>
      </header>

      <section className="careers-hero" aria-labelledby="careers-title">
        <div className="careers-hero-content">
          <div className="careers-eyebrow"><span /> CAREERS AT ZERO INDEX</div>
          <h1 id="careers-title">Build what<br />doesn&apos;t exist yet.</h1>
          <div className="careers-hero-bottom">
            <p>We explore possibilities, challenge conventions and engineer solutions to problems worth solving. If you see a challenge as an invitation, you might belong here.</p>
            <a className="button button-dark" href="#opportunities">Explore opportunities <span aria-hidden="true">-&gt;</span></a>
          </div>
          <div className="careers-hero-meta"><span>CURIOUS MINDS. PRACTICAL IDEAS.</span><span>JOHANNESBURG, SOUTH AFRICA</span></div>
        </div>
      </section>

      <section className="careers-image-section" aria-label="Our team">
        <img className="careers-feature-image" src="/happy-employees.jpg" alt="Colleagues celebrating and sharing a high five at work" />
      </section>

      <section className="careers-about" id="about">
        <div className="section-label">WHO WE ARE / 01</div>
        <div className="careers-about-layout">
          <h2>Technology can take us further.</h2>
          <div>
            <p>Zero Index is a technology company built around solving problems and bridging the gap between what technology makes possible and what businesses can achieve.</p>
            <p>We bring people from different disciplines together to explore ideas, engineer practical solutions and create meaningful impact. The best solutions don&apos;t always come from following established paths. They can start with a better question, unfamiliar territory or the courage to try something different.</p>
          </div>
        </div>
      </section>

      <section className="careers-principles" id="principles">
        <div className="section-label light">OUR CULTURAL PRINCIPLES / 02</div>
        <div className="careers-principles-intro"><h2>How we choose<br />to move forward.</h2><p>Four ideas guide how we approach a challenge, work with each other and turn possibilities into something real.</p></div>
        <div className="principle-grid">
          {principles.map((principle) => (
            <article key={principle.number}>
              <span>{principle.number}</span>
              <h3>{principle.title}</h3>
              <p>{principle.description}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="careers-working">
        <div className="section-label">WORKING AT ZERO INDEX / 03</div>
        <div className="careers-working-intro"><h2>Bring your perspective.<br />Take the work seriously.</h2><p>We&apos;re an evolving company. The work calls for curiosity, initiative and care, with space to learn as we build.</p></div>
        <div className="working-list">
          {waysOfWorking.map(([title, description], index) => (
            <article key={title}><span>{String(index + 1).padStart(2, "0")}</span><h3>{title}</h3><p>{description}</p></article>
          ))}
        </div>
      </section>

      <section className="careers-disciplines">
        <div className="section-label">WHERE WE WORK / 04</div>
        <div className="careers-disciplines-intro"><h2>Different skills.<br />Shared curiosity.</h2><p>Our work spans disciplines. Tell us where you can contribute, or what you&apos;re excited to learn.</p></div>
        <div className="discipline-list">
          {disciplines.map(([number, title, description]) => (
            <article key={number}><span>{number}</span><h3>{title}</h3><p>{description}</p></article>
          ))}
        </div>
      </section>

      <section className="careers-opportunities" id="opportunities">
        <div className="section-label light">OPPORTUNITIES / 05</div>
        <div className="careers-opportunities-intro"><h2>There&apos;s more than<br />one way to join us.</h2><p>We&apos;ll share open roles here as they become available. You can also introduce yourself when there isn&apos;t a role that fits.</p></div>
        <div className="opportunity-grid">
          <article><span>01 / OPEN POSITIONS</span><h3>Current openings</h3><p>Browse advertised roles by title, work arrangement and location. Each listing includes the full role details.</p><a href="/careers/opportunities">View open positions <span aria-hidden="true">-&gt;</span></a></article>
          <article><span>02 / OPEN APPLICATIONS</span><h3>Start a conversation</h3><p>Share what you do, what you&apos;re curious about and the kind of problems you want to help solve.</p><a href="mailto:hello@zeroindex.co.za?subject=Open%20application%20%E2%80%94%20Zero%20Index">Introduce yourself <span aria-hidden="true">-&gt;</span></a></article>
        </div>
        <div className="showcase-callout"><span>OPTIONAL / SHOW US WHAT YOU&apos;VE BUILT</span><p>A project you made, a problem you solved in an unexpected way, an experiment that didn&apos;t work, or something you&apos;re curious about now.</p></div>
      </section>

      <section className="careers-hiring">
        <div className="section-label">OUR HIRING APPROACH / 06</div>
        <div className="careers-hiring-layout"><h2>Potential is more than a qualification.</h2><div><p>We look at how people think, learn and work with others. Qualifications matter in context, alongside the practical work you can show and the initiative you bring.</p><ol>{hiringCriteria.map((item) => <li key={item}>{item}</li>)}</ol><p className="hiring-note">Portfolios, personal projects and practical challenges can all help show us what you&apos;re made of.</p></div></div>
      </section>

      <section className="careers-cta">
        <div className="contact-label">COME BUILD WITH US</div>
        <h2>Think you belong here?</h2>
        <div className="careers-cta-bottom"><p>You don&apos;t have to fit a conventional mould. Bring curiosity, initiative and a willingness to build. Let&apos;s see what we can create together.</p><a className="button button-dark" href="mailto:hello@zeroindex.co.za?subject=Careers%20at%20Zero%20Index">Let&apos;s talk <span aria-hidden="true">-&gt;</span></a></div>
      </section>

      <footer>
        <div className="footer-brand"><img className="footer-mark" src="/zero-index-mark-dark.png" alt="" /><strong>ZERO INDEX</strong><p>Operations, automation<br />and data systems.</p></div>
        <div><span className="footer-label">CONTACT</span><a href="mailto:hello@zeroindex.co.za">hello@zeroindex.co.za</a><span>Johannesburg, South Africa</span><a href="https://www.linkedin.com/company/zero-index-technologies/" target="_blank" rel="noopener noreferrer">LinkedIn</a></div>
        <div><span className="footer-label">NAVIGATE</span><a href="/#solutions">Solutions</a><a href="/#results">Client results</a><a href="/careers">Careers</a></div>
        <div><span className="footer-label">LEGAL</span><a href="/legal/privacy">Privacy</a><a href="/legal/terms">Terms</a><span>Copyright 2026 Zero Index</span></div>
      </footer>
    </main>
  );
}
