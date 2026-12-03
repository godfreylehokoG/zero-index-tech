import type { Metadata } from "next";
import "./appointments.css";

export const metadata: Metadata = {
  title: "Clinician Appointment Booking | Zero Index",
  description: "Give patients a simple way to book appointments online. Artemis Booking helps independent clinicians manage availability, patient bookings and follow-up.",
  alternates: { canonical: "https://zeroindex.co.za/clinicians-appointments" },
};

const features = [
  ["01", "Let patients book online", "Share a booking page with your availability, specialty and practice details. Patients can choose an open time without waiting for a call back."],
  ["02", "Keep availability current", "Set your weekly working hours, appointment length and booking horizon. Block leave or appointments arranged outside the system."],
  ["03", "Make changes easier", "Patients receive booking emails with a secure link to cancel or reschedule future appointments. Confirmation emails include calendar details."],
  ["04", "Stay informed", "Get booking and cancellation notifications, plus email reminders for upcoming appointments, so the practice can plan its day."],
];

const steps = [
  ["01", "Set up your profile", "Add your clinician details, location, working hours and appointment length."],
  ["02", "Share your booking page", "Send patients a direct link or let them discover your practice through Find My Doc."],
  ["03", "Manage the day", "Review appointments, update availability and block time away from your owner dashboard."],
];

export default function CliniciansAppointmentsPage() {
  return (
    <main className="appointments-page">
      <header className="site-header appointments-header">
        <a className="wordmark" href="/" aria-label="Zero Index home"><img className="brand-mark" src="/zero-index-mark.png" alt="" /><span>ZERO INDEX</span></a>
        <nav aria-label="Primary navigation"><a href="#how-it-works">How it works</a><a href="#features">Features</a><a href="/#solutions">What we build</a><a href="/careers">Careers</a></nav>
        <a className="nav-cta" href="mailto:hello@zeroindex.co.za?subject=Artemis%20Booking%20enquiry">Talk to our team <span aria-hidden="true">-&gt;</span></a>
      </header>

      <section className="appointments-hero" id="top">
        <div className="appointments-hero-copy">
          <div className="eyebrow"><span /> APPOINTMENT BOOKING FOR CLINICIANS</div>
          <h1>More time for<br />the people<br />in your care.</h1>
          <p className="appointments-lede">Artemis Booking gives independent clinicians a clear way to publish availability and helps patients book, manage and keep track of appointments online.</p>
          <div className="appointments-actions"><a className="button button-dark" href="mailto:hello@zeroindex.co.za?subject=Artemis%20Booking%20walkthrough">Request a walkthrough <span aria-hidden="true">-&gt;</span></a><a className="text-link" href="#how-it-works">See how it works <span aria-hidden="true">-&darr;</span></a></div>
          <div className="appointments-meta"><span>Built for independent clinicians</span><span>Designed in South Africa</span></div>
        </div>

        <div className="booking-preview" aria-label="Illustration of a patient appointment booking page">
          <div className="preview-topbar"><span className="preview-brand"><i /> ARTEMIS BOOKING</span><span className="preview-secure">PRIVATE BOOKING</span></div>
          <div className="preview-profile"><div className="preview-avatar">DR</div><div><span className="preview-overline">GENERAL PRACTITIONER</span><strong>Dr. Naledi Mokoena</strong><small>Johannesburg, South Africa</small></div></div>
          <div className="preview-divider" />
          <div className="preview-booking-head"><div><span className="preview-overline">CHOOSE A DATE</span><strong>December 2026</strong></div><span className="preview-month-arrows">{"<"} &nbsp; {">"}</span></div>
          <div className="preview-calendar" aria-hidden="true">
            {["M", "T", "W", "T", "F", "S", "S"].map((day, index) => <span className="preview-day-name" key={day + index}>{day}</span>)}
            {Array.from({ length: 35 }, (_, index) => <span className={index === 18 ? "preview-date selected" : [18, 20, 23, 25, 27].includes(index) ? "preview-date available" : "preview-date"} key={index}>{index < 3 ? "" : index - 2 <= 31 ? index - 2 : ""}</span>)}
          </div>
          <div className="preview-times-label"><span className="preview-overline">AVAILABLE TIMES</span><span>Wed, 16 December</span></div>
          <div className="preview-times"><span>09:00</span><span>10:30</span><span className="chosen-time">11:00</span><span>13:30</span></div>
          <div className="preview-confirm"><span>Appointment time selected</span><b>Confirm booking <span aria-hidden="true">-&gt;</span></b></div>
        </div>
      </section>

      <section className="appointments-intro">
        <div className="section-label">THE EVERYDAY CHALLENGE / 01</div>
        <div className="appointments-intro-grid"><h2>Make booking the easy part of a busy practice.</h2><div><p>When appointments are arranged one call or message at a time, coordinating the diary can take attention away from patient care.</p><p>Artemis gives patients a direct route to available times and gives clinicians a practical place to manage their schedule.</p></div></div>
      </section>

      <section className="appointments-features" id="features">
        <div className="section-label light">A PRACTICAL BOOKING SYSTEM / 02</div>
        <div className="appointments-features-heading"><h2>Simple for patients.<br />Useful for clinicians.</h2><p>One connected flow for publishing availability, confirming appointments and keeping practice details up to date.</p></div>
        <div className="appointments-feature-list">{features.map(([number, title, body]) => <article key={number}><span>{number}</span><div><h3>{title}</h3><p>{body}</p></div><b aria-hidden="true">&#8599;</b></article>)}</div>
      </section>

      <section className="appointments-how" id="how-it-works">
        <div className="section-label">HOW IT WORKS / 03</div>
        <div className="appointments-how-heading"><h2>From profile to<br />a clearer diary.</h2><p>Get the basics in place, share one direct link and manage your schedule as the practice changes.</p></div>
        <div className="appointments-steps">{steps.map(([number, title, body]) => <article key={number}><span>{number}</span><h3>{title}</h3><p>{body}</p></article>)}</div>
        <div className="find-doc-note"><span>OPTIONAL DISCOVERY</span><p>Clinicians can opt in to Find My Doc, a public directory where patients can search participating practices by city and specialty.</p></div>
      </section>

      <section className="appointments-fit">
        <div className="section-label">MADE FOR YOUR PRACTICE / 04</div>
        <div className="appointments-fit-grid"><h2>A better fit for independent clinicians.</h2><div><p>Artemis Booking is designed for a clinician who wants patients to self-book and needs a straightforward way to manage one practice diary.</p><ul><li>General practitioners</li><li>Psychologists and counsellors</li><li>Physiotherapists</li><li>Other independent practitioners</li></ul></div></div>
      </section>

      <section className="appointments-privacy">
        <div className="appointments-privacy-mark" aria-hidden="true">A/</div>
        <div><span className="section-label light">BUILT WITH CARE / 05</span><h2>Patient details deserve thoughtful handling.</h2><p>Booking details are handled through the application rather than exposed in a public directory. Practices can provide their own privacy information as part of setup. Zero Index can help you understand the product&apos;s current controls and what your practice needs to configure before launch.</p></div>
      </section>

      <section className="appointments-cta">
        <div className="contact-label">SEE IF IT FITS YOUR PRACTICE</div><h2>Give your patients a simpler way to book.</h2>
        <div className="appointments-cta-bottom"><p>Talk with Zero Index about Artemis Booking, your practice setup and the right next step for a pilot.</p><a className="button button-light" href="mailto:hello@zeroindex.co.za?subject=Artemis%20Booking%20enquiry">Talk to our team <span aria-hidden="true">-&gt;</span></a></div>
      </section>

      <footer>
        <div className="footer-brand"><img className="footer-mark" src="/zero-index-mark-dark.png" alt="" /><strong>ZERO INDEX</strong><p>Operations, automation<br />and data systems.</p></div>
        <div><span className="footer-label">CONTACT</span><a href="mailto:hello@zeroindex.co.za">hello@zeroindex.co.za</a><span>Johannesburg, South Africa</span><a href="https://www.linkedin.com/company/zero-index-technologies/" target="_blank" rel="noopener noreferrer">LinkedIn</a></div>
        <div><span className="footer-label">PRODUCT</span><a href="#top">Artemis Booking</a><a href="/#solutions">Solutions</a><a href="/careers">Careers</a></div>
        <div><span className="footer-label">LEGAL</span><a href="https://zeroindex.co.za/legal/privacy">Privacy</a><a href="https://zeroindex.co.za/legal/terms">Terms</a><span>? 2026 Zero Index</span></div>
      </footer>
    </main>
  );
}
