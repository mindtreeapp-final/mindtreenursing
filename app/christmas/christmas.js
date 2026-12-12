import { Fraunces, Plus_Jakarta_Sans } from "next/font/google";
import Image from "next/image";
import Link from "next/link";
// Same Zoho form as the Best Nursing Consultancy page.
import LeadForm from "../best-nursing-consultancy/LeadForm.js";
import HeroVideo from "./HeroVideo";
import "./christmas.css";

// Page fonts: a warm serif for headings, a clean sans for everything else.
const headingFont = Fraunces({
  subsets: ["latin"],
  style: ["normal", "italic"],
  variable: "--xm-font-head",
});
const bodyFont = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--xm-font-body",
});

const WHATSAPP_URL = `https://wa.me/919778286707?text=${encodeURIComponent(
  "Hi, I would like to register for the 2-week New Zealand OSCE training (NZD 800)."
)}`;
const PHONE_URL = "tel:+919778286707";

/* ──────────────────────────────────────────────────────────
   PAGE CONTENT — edit the text here.
   The layout below updates on its own.
   ────────────────────────────────────────────────────────── */
const CONTENT = {
  hero: {
    badge: "Christmas Special · Auckland & Christchurch",
    title: "2 Weeks of OSCE Training in New Zealand —",
    highlight: "Just NZD 800",
    subtitle:
      "Preparing to become a Registered Nurse in New Zealand? Even after clearing the theory exam, many people fail at the OSCE. Mindtree Academy is here to help you prepare.",
    tags: [
      "OSCE Exam Pattern",
      "Clinical Skills",
      "Nursing Procedures",
      "Station Tips",
      "Simulation Practice",
      "Auckland & Christchurch",
    ],
    formHeading: "Reserve your seat",
    formButton: "Register Now",
    seats: "Seats are limited in every batch",
  },
  steps: {
    label: "Simple & Quick",
    heading: "Register in 3 easy steps",
    items: [
      { title: "Submit the form", body: "Share your name and phone number." },
      { title: "Talk to our team", body: "We call you back about your batch." },
      { title: "Attend the training", body: "Join a two-week batch in Auckland or Christchurch." },
    ],
    button: "Fill the Form to Register",
  },
  learn: {
    label: "OSCE Classes",
    heading: "What you will learn",
    items: [
      "OSCE exam pattern",
      "Key clinical skills",
      "Nursing procedures",
      "Station-by-station preparation tips",
    ],
  },
  details: {
    label: "The Program",
    heading: "Where & who it's for",
    items: [
      { title: "2-Week Program", body: "A focused two-week OSCE training program." },
      { title: "Auckland", body: "Train with us in Auckland, New Zealand." },
      { title: "Christchurch", body: "Train with us in Christchurch, New Zealand." },
      {
        title: "For IQNs",
        body: "For internationally qualified nurses who have cleared the theory exam.",
      },
    ],
  },
  cta: {
    heading: "Seats are limited in every batch",
    text: "To register, fill the form, WhatsApp us or call 9778286707.",
    image: "/christmas/santa-chair.jpg",
    imageAlt: "Santa Claus sitting in a red armchair beside Christmas gifts",
  },
};

function SectionHead({ label, heading }) {
  return (
    <div className="xm-head">
      <span className="xm-label">{label}</span>
      <h2>{heading}</h2>
      <div className="xm-bar" />
    </div>
  );
}

export default function Christmas() {
  const { hero, steps, learn, details, cta } = CONTENT;

  return (
    <main className={`xm-page ${headingFont.variable} ${bodyFont.variable}`}>
      {/* ── Top nav: brand | Home, Register ── */}
      <header className="xm-nav">
        <nav className="xm-nav__inner" aria-label="Christmas page">
          <Link href="/" className="xm-nav__brand">
            <Image src="/logo-1.png" alt="" width={40} height={40} loading="eager" />
            <span className="xm-nav__name">
              <strong>Mindtree</strong>
              <small>Nursing Solutions</small>
            </span>
          </Link>

          <div className="xm-nav__actions">
            <Link href="/" className="xm-nav__home" aria-label="Home">
              <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M3 10.5 12 3l9 7.5" />
                <path d="M5 9.5V21h14V9.5" />
                <path d="M10 21v-6h4v6" />
              </svg>
              <span>Home</span>
            </Link>
            <a href="#enquire" className="xm-nav__register">
              Register Now
            </a>
          </div>
        </nav>
      </header>

      {/* ── Lead hero: video on top, then message | form ── */}
      <section className="xm-lead">
        <div className="xm-panel xm-panel--hero">
          <HeroVideo />

          <div>
            <span className="xm-badge">{hero.badge}</span>
            <h1 className="xm-title">
              {hero.title} <em>{hero.highlight}</em>
            </h1>
            <p className="xm-intro">{hero.subtitle}</p>

            <div className="xm-tags">
              {hero.tags.map((tag) => (
                <span key={tag}>{tag}</span>
              ))}
            </div>
          </div>

          <div>
            <LeadForm
              heading={hero.formHeading}
              buttonLabel={hero.formButton}
              defaultCourse="OSCE"
            />

            <p className="xm-note">
              <strong>{hero.seats}.</strong> Or register by{" "}
              <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer">
                WhatsApp
              </a>{" "}
              or <a href={PHONE_URL}>phone</a>.
            </p>
          </div>
        </div>
      </section>

      {/* ── 3 steps ── */}
      <section className="xm-section xm-section--dots">
        <SectionHead label={steps.label} heading={steps.heading} />
        <div className="xm-grid xm-grid--3">
          {steps.items.map((step, i) => (
            <article key={step.title} className="xm-card xm-card--center">
              <span className="xm-num">{i + 1}</span>
              <h3>{step.title}</h3>
              <p>{step.body}</p>
            </article>
          ))}
        </div>
        <a href="#enquire" className="xm-cta-btn">
          {steps.button}
        </a>
      </section>

      {/* ── What you will learn ── */}
      <section className="xm-section xm-section--blush">
        <SectionHead label={learn.label} heading={learn.heading} />
        <div className="xm-grid xm-grid--4">
          {learn.items.map((topic, i) => (
            <article key={topic} className="xm-card">
              <span className="xm-index">0{i + 1}</span>
              <h3>{topic}</h3>
            </article>
          ))}
        </div>
      </section>

      {/* ── Training details ── */}
      <section className="xm-section xm-section--dots">
        <SectionHead label={details.label} heading={details.heading} />
        <div className="xm-grid xm-grid--4">
          {details.items.map((item) => (
            <article key={item.title} className="xm-card">
              <h3>{item.title}</h3>
              <p>{item.body}</p>
            </article>
          ))}
        </div>
      </section>

      {/* ── Bottom banner ── */}
      <section className="xm-banner">
        <div className="xm-panel xm-panel--banner">
          <div className="xm-banner__image">
            <Image
              src={cta.image}
              alt={cta.imageAlt}
              fill
              sizes="(max-width: 980px) 100vw, 640px"
            />
          </div>
          <div className="xm-banner__text">
            <h2>{cta.heading}</h2>
            <p>{cta.text}</p>
            <div className="xm-banner__actions">
              <a href="#enquire" className="xm-banner__btn xm-banner__btn--gold">
                Register Now
              </a>
              <a
                href={WHATSAPP_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="xm-banner__btn"
              >
                WhatsApp
              </a>
              <a href={PHONE_URL} className="xm-banner__btn">
                Call
              </a>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
