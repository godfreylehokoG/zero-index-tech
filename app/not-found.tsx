import "./not-found.css";

export default function NotFound() {
  return (
    <main className="not-found-page">
      <header className="site-header not-found-header">
        <a className="wordmark" href="/" aria-label="Zero Index home">
          <img className="brand-mark" src="/zero-index-mark.png" alt="" />
          <span>ZERO INDEX</span>
        </a>
        <nav aria-label="Primary navigation">
          <a href="/">Home</a>
          <a href="/#solutions">Solutions</a>
          <a href="/#approach">How we work</a>
          <a href="/careers">Careers</a>
        </nav>
        <a className="not-found-header-link" href="/">Back to Zero Index <span aria-hidden="true">-&gt;</span></a>
      </header>

      <section className="not-found-content" aria-labelledby="not-found-title">
        <div className="not-found-copy">
          <p className="not-found-code"><span /> 404 / PAGE NOT FOUND</p>
          <h1 id="not-found-title">Oops,<br />wrong turn.</h1>
          <p className="not-found-description">Looks like you&apos;ve wandered off the beaten path. Let&apos;s get you back on track and help you find what you&apos;re looking for.</p>
          <a className="not-found-button" href="/">Return home <span aria-hidden="true">-&gt;</span></a>
        </div>

        <div className="not-found-art" aria-hidden="true">
          <svg viewBox="0 0 720 540" fill="none" xmlns="http://www.w3.org/2000/svg">
            <circle cx="493" cy="246" r="181" stroke="#151514" strokeOpacity=".13" strokeWidth="1.5" />
            <circle cx="493" cy="246" r="125" stroke="#151514" strokeOpacity=".13" strokeWidth="1.5" />
            <path d="M50 431h616" stroke="#151514" strokeWidth="2" />
            <path d="M74 430c63 0 54-112 122-112s52 76 123 76 60-145 130-145 57 92 126 92 42-84 90-84" stroke="#FF4D19" strokeWidth="3" strokeLinecap="round" strokeDasharray="2 13" />
            <path d="M84 167h150v94H84z" fill="#F2EFE7" stroke="#151514" strokeWidth="2" transform="rotate(-11 84 167)" />
            <path d="m121 204 23 34 21-55 24 53 24-60" stroke="#FF4D19" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" />
            <path d="M277 95h245v122H277z" fill="#F2EFE7" stroke="#151514" strokeWidth="2" transform="rotate(-18 277 95)" />
            <text x="329" y="169" fill="#151514" fontFamily="Arial, sans-serif" fontSize="64" fontWeight="700" letterSpacing="-5" transform="rotate(-18 329 169)">404</text>
            <path d="M450 331h164v100H450z" fill="#151514" />
            <path d="M475 381h111" stroke="#F2EFE7" strokeWidth="2" />
            <path d="m563 357 24 24-24 24" stroke="#FF4D19" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
            <path d="M114 431c14-43 31-53 51 0m-25 0v-37m-17 19 17 13m17-23-17 14" stroke="#151514" strokeWidth="2" strokeLinecap="round" />
            <path d="M608 431c-13-38-31-48-51 0m26 0v-35m-17 17 17 13m17-20-17 14" stroke="#151514" strokeWidth="2" strokeLinecap="round" />
            <circle cx="266" cy="302" r="11" fill="#FF4D19" />
            <circle cx="630" cy="154" r="7" fill="#FF4D19" />
            <circle cx="94" cy="337" r="6" stroke="#151514" strokeWidth="2" />
            <path d="m630 287 13 23h-26l13-23Z" fill="#FF4D19" />
            <path d="m578 69 11 20h-22l11-20Z" fill="#151514" />
            <path d="m230 94 8-8 8 8-8 8-8-8Z" fill="#FF4D19" />
          </svg>
        </div>
      </section>

      <div className="not-found-footer"><span>ZERO INDEX / JOHANNESBURG, SOUTH AFRICA</span><span>404 / 01</span></div>
    </main>
  );
}
