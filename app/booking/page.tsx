import type { Metadata } from "next";
import "./appointments.css";

const demoUrl = "https://zerobooker-production.zero-index-prospect-engine.workers.dev/demo";

export const metadata: Metadata = {
  title: "Artemis Booking | Online appointments for clinicians",
  description: "Let patients book appointments online, even after hours. Reduce routine scheduling calls and see when your practice is busiest with Artemis Booking.",
  alternates: { canonical: "https://zeroindex.co.za/booking" },
};

const features = [
  ["01", "Accept bookings after hours", "Give patients a direct way to see available times and book, even when your practice is closed."],
  ["02", "Spend less time arranging appointments", "Patients choose from your available times online, cutting down on routine calls and messages to schedule a visit."],
  ["03", "Understand your booking patterns", "Review historical bookings, returning patients and busier weekdays to get a clearer picture of how your practice is used."],
  ["04", "WhatsApp appointment updates (Planned)", "WhatsApp confirmations and reminders, with simple options for patients to manage or reschedule their appointments, are planned."],
  ["05", "Talk-to-book voice assistant (Planned)", "Patients will be able to ask what times are available on a certain date and book by talking with a voice-first assistant."],
];

const steps = [
  ["01", "Create your practice profile", "Add your specialty, location, contact details and appointment availability."],
  ["02", "Share your link", "Place your booking page on your website, in an email or in a message to patients."],
  ["03", "Manage your diary", "See upcoming appointments, adjust working hours and block time away from your dashboard."],
];

export default function BookingPage() {
  return (
    <main className="artemis-page">
      <header className="artemis-header">
        <a className="artemis-brand" href="/booking" aria-label="Artemis Booking home">
          <img src="/artemis-logo.png" alt="" />
          <span className="artemis-brand-name">Artemis Booking</span>
        </a>
        <nav aria-label="Main navigation">
          <a href="#features">Features</a>
          <a href="#for-practices">For practices</a>
          <a href="#how-it-works">How it works</a>
        </nav>
        <a className="artemis-header-cta" href={demoUrl}>Explore the demo <span aria-hidden="true">-&gt;</span></a>
      </header>

      <section className="artemis-hero">
        <div className="artemis-hero-copy">
          <div className="artemis-eyebrow">LESS TIME ON SCHEDULING. MORE TIME FOR PATIENTS.</div>
          <h1>Patients can book<br />after hours.</h1>
          <p className="artemis-lede">Give patients a direct way to choose an available appointment, even when your practice is closed. Spend less of your day answering routine calls and messages just to arrange a time.</p>
          <div className="artemis-hero-actions">
            <a className="artemis-button artemis-button-primary" href={demoUrl}>Explore the demo <span aria-hidden="true">-&gt;</span></a>
            <a className="artemis-text-link" href="#how-it-works">See how it works <span aria-hidden="true">&darr;</span></a>
          </div>
          <div className="artemis-hero-note">Your booking page stays open when your practice is closed</div>
        </div>

        <div className="artemis-product-visual">
          <div className="artemis-orbit artemis-orbit-one" />
          <div className="artemis-orbit artemis-orbit-two" />
          <div className="artemis-booking-card" aria-label="Illustration of Artemis patient booking">
            <div className="artemis-card-top"><span><i /> ARTEMIS BOOKING</span><span className="artemis-secure-label"><b /> SECURE BOOKING</span></div>
            <div className="artemis-clinician">
              <div className="artemis-avatar">NM</div>
              <div><span className="artemis-specialty">GENERAL PRACTITIONER</span><strong>Dr. Naledi Mokoena</strong><small>Johannesburg, South Africa</small></div>
            </div>
            <div className="artemis-card-rule" />
            <div className="artemis-calendar-heading"><div><span className="artemis-specialty">SELECT A DATE</span><strong>December 2026</strong></div><span className="artemis-calendar-nav">&lt; &nbsp; &gt;</span></div>
            <div className="artemis-calendar" aria-hidden="true">
              {["M", "T", "W", "T", "F", "S", "S"].map((day, index) => <span className="artemis-weekday" key={day + index}>{day}</span>)}
              {Array.from({ length: 35 }, (_, index) => <span className={index === 16 ? "artemis-date artemis-selected" : [14, 18, 21, 23, 25, 28].includes(index) ? "artemis-date artemis-available" : "artemis-date"} key={index}>{index < 1 ? "" : index <= 31 ? index : ""}</span>)}
            </div>
            <div className="artemis-times-heading"><span className="artemis-specialty">AVAILABLE TIMES</span><span>Wed, 16 December</span></div>
            <div className="artemis-times"><span>09:00</span><span>10:30</span><span className="artemis-time-selected">11:00</span><span>13:30</span></div>
            <div className="artemis-card-action"><span>Appointment time selected</span><b>Continue <span aria-hidden="true">-&gt;</span></b></div>
          </div>
          <div className="artemis-float-note"><span className="artemis-float-icon">&#10003;</span><span><strong>Booking confirmed</strong><small>Appointment details sent by email</small></span></div>
        </div>
      </section>

      <div className="artemis-value-strip" aria-label="Artemis Booking at a glance">
        <span>Bookings after hours</span><i />
        <span>Fewer scheduling calls</span><i />
        <span>Your diary stays in your control</span><i />
        <span>Historical booking insights</span>
      </div>

      <section className="artemis-features" id="features">
        <div className="artemis-section-kicker"><span>01</span> MORE TIME FOR PATIENTS</div>
        <div className="artemis-section-heading"><h2>Less time coordinating.<br />More time for care.</h2><p>Let patients handle routine appointment booking online, then use a clear view of your booking history to understand the rhythm of your practice.</p></div>
        <div className="artemis-feature-grid">
          {features.map(([number, title, body]) => <article className="artemis-feature-card" key={number}><span className="artemis-feature-number">{number}</span><div className="artemis-feature-icon" aria-hidden="true">{number === "04" ? <img src="/whatsapp-logo-green.svg" alt="" /> : number === "01" ? "BOOK" : number === "02" ? "HOURS" : number === "03" ? "EMAIL" : "VOICE"}</div><h3>{title}</h3><p>{body}</p></article>)}
        </div>
      </section>

      <section className="artemis-workflow" id="how-it-works">
        <div className="artemis-section-kicker"><span>02</span> UP AND RUNNING</div>
        <div className="artemis-section-heading"><h2>Your practice,<br />ready to book.</h2><p>Set up the details patients need, publish your availability and make changes whenever your schedule does.</p></div>
        <div className="artemis-steps">
          {steps.map(([number, title, body]) => <article key={number}><span className="artemis-step-number">{number}</span><div className="artemis-step-line" /><h3>{title}</h3><p>{body}</p></article>)}
        </div>
      </section>

      <section className="artemis-practice" id="for-practices">
        <div className="artemis-practice-art" aria-hidden="true"><div className="artemis-practice-window"><div className="artemis-window-top"><i /><i /><i /><span>YOUR PRACTICE</span></div><div className="artemis-week-row"><b>MON</b><b>TUE</b><b>WED</b><b>THU</b><b>FRI</b></div><div className="artemis-hour-row"><span>09:00</span><span>09:00</span><span>09:00</span><span>09:00</span><span>09:00</span></div><div className="artemis-hour-row"><span>17:00</span><span>17:00</span><span>17:00</span><span>17:00</span><span>17:00</span></div><div className="artemis-blocked-row"><b>Available</b><b>Available</b><b>Time off</b><b>Available</b><b>Available</b></div></div><div className="artemis-practice-caption"><span className="artemis-online-dot" /> Your schedule, in your control</div></div>
        <div className="artemis-practice-copy"><div className="artemis-section-kicker"><span>03</span> BUILT AROUND YOUR DIARY</div><h2>Designed for the way independent clinicians work.</h2><p>Set a weekly schedule that suits your practice, block one-off time away and share your own booking page. Patients can also find participating practices through the optional Find My Doc directory.</p><ul><li>Set your working hours and appointment length</li><li>Block leave and outside appointments</li><li>Choose whether your practice appears in Find My Doc</li></ul><a className="artemis-inline-link" href={demoUrl}>Take a look at Artemis <span aria-hidden="true">-&gt;</span></a></div>
      </section>

      <section className="artemis-patient-flow">
        <div className="artemis-patient-copy"><div className="artemis-section-kicker"><span>04</span> THE PATIENT EXPERIENCE</div><h2>A clear next step for every patient.</h2><p>Patients see the details you choose to share, select an available time and receive an email with their appointment information. They can use a secure link to manage future bookings.</p><div className="artemis-patient-points"><span><b>01</b> Choose an available time</span><span><b>02</b> Confirm appointment details</span><span><b>03</b> Manage a booking by email</span></div></div>
        <div className="artemis-confirmation-card"><div className="artemis-confirmation-icon">&#10003;</div><span className="artemis-specialty">BOOKING CONFIRMED</span><h3>Your appointment is in the diary.</h3><p>We have sent your appointment details to your email, along with a link to manage your booking.</p><div className="artemis-confirmation-detail"><span>WITH</span><strong>Dr. Naledi Mokoena</strong></div><div className="artemis-confirmation-detail"><span>WHEN</span><strong>Wednesday, 16 December at 11:00</strong></div><a href={demoUrl}>View booking details <span aria-hidden="true">-&gt;</span></a></div>
      </section>

      <section className="artemis-cta">
        <div className="artemis-cta-label">ARTEMIS BOOKING</div>
        <h2>Give patients a way<br />to book anytime.</h2>
        <p>See how Artemis can reduce routine scheduling work and help you understand your practice's booking patterns.</p>
        <a className="artemis-button artemis-button-light" href={demoUrl}>Explore the interactive demo <span aria-hidden="true">-&gt;</span></a>
      </section>

      <footer className="artemis-footer">
        <a href="/booking" className="artemis-footer-brand" aria-label="Artemis Booking home"><img src="/artemis-logo.png" alt="" /><span className="artemis-brand-name">Artemis Booking</span></a>
        <p>Online appointment booking<br />for independent clinicians.</p>
        <nav aria-label="Footer navigation"><a href="#features">Features</a><a href="#for-practices">For practices</a><a href="https://zerobooker-production.zero-index-prospect-engine.workers.dev/privacy">Privacy</a><a href="mailto:hello@zeroindex.co.za?subject=Artemis%20Booking">Contact</a></nav>
        <a className="artemis-footer-copy" href="https://zeroindex.co.za">A Product by Zero Index &middot; 2026</a>
      </footer>
    </main>
  );
}
