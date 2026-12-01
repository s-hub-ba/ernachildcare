import Image from "next/image";
import Link from "next/link";
import heroImage from "../public/images/nanny-and-child.webp";
import { findNannyHref, site } from "./site-content";

const careOptions = [
  {
    name: "Full-time nannies",
    description:
      "Consistent care throughout the week, with a nanny who can get to know your children and their routine.",
    color: "blue",
  },
  {
    name: "Part-time nannies",
    description:
      "Recurring support for a few regular days, after-school hours, or anywhere you need an extra pair of hands.",
    color: "peach",
  },
  {
    name: "Occasional care",
    description:
      "Ask about backup care, date nights, or a change of plans when your usual childcare isn’t available.",
    color: "yellow",
  },
] as const;

const familySteps = [
  {
    title: "Tell us what you need",
    description:
      "Share your schedule, the kind of care you’re looking for, and what matters most to your family.",
  },
  {
    title: "Get to know your options",
    description:
      "We talk through your needs and introduce caregivers with relevant experience and availability.",
  },
  {
    title: "Meet your nanny",
    description:
      "Meet the candidates and get support from Erna as you decide who feels right for your home.",
  },
];

const questions = [
  {
    question: "Where does Erna work with families?",
    answer:
      "Erna works with families in New York City. Get in touch with your neighborhood and schedule so we can talk through what’s available.",
  },
  {
    question: "Can I ask about care for just one evening?",
    answer:
      "Yes. Contact our family team about date-night and occasional care. Availability depends on the date and location.",
  },
  {
    question: "How does Erna screen nannies?",
    answer:
      "Erna’s screening process includes interviews, reference checks, and background checks. The agency also requires CPR certification.",
  },
  {
    question: "What should I share when I first reach out?",
    answer:
      "A neighborhood, a rough schedule, and your preferred start date are enough to begin a conversation.",
  },
];

export default function Home() {
  return (
    <>
      <section className="hero" aria-labelledby="hero-title">
        <div className="shell hero-layout">
          <div className="hero-copy">
            <p className="eyebrow">New York City nanny agency</p>
            <h1 id="hero-title">
              Childcare that <span>fits real life.</span>
            </h1>
            <p className="hero-description">
              Find a nanny who fits your family, your schedule, and the way you
              live. Erna helps New York City parents find regular and occasional
              care.
            </p>
            <div className="actions">
              <Link className="button button-primary" href={findNannyHref}>
                Find a Nanny <span aria-hidden="true">→</span>
              </Link>
              <a className="button button-outline" href={site.applicationUrl}>
                Apply as a Nanny
              </a>
            </div>
          </div>

          <div className="hero-art">
            <div className="hero-photo">
              <Image
                alt="A nanny and a child making a paper collage at the kitchen table"
                src={heroImage}
                fill
                preload
                placeholder="blur"
                sizes="(max-width: 800px) calc(100vw - 3rem), (max-width: 1240px) 48vw, 566px"
              />
            </div>
          </div>
        </div>
      </section>

      <section
        className="shell section services"
        id="services"
        aria-labelledby="services-title"
      >
        <div className="section-intro">
          <h2 id="services-title">Care for the days you need it.</h2>
          <p>
            A steady weekly schedule, a few hours of help, or an evening out.
            Start with what would make life easier for your family.
          </p>
        </div>
        <ul className="care-grid" role="list">
          {careOptions.map((option) => (
            <li className="care-card" data-color={option.color} key={option.name}>
              <h3>{option.name}</h3>
              <p>{option.description}</p>
            </li>
          ))}
        </ul>
      </section>

      <section
        className="process section"
        id="families"
        aria-labelledby="families-title"
      >
        <div className="shell process-layout">
          <div className="section-intro">
            <h2 id="families-title">How it works for families.</h2>
            <p>Start with a conversation. We’ll help you from there.</p>
            <Link className="text-link" href={findNannyHref}>
              Start your nanny search <span aria-hidden="true">→</span>
            </Link>
          </div>
          <ol className="steps" role="list">
            {familySteps.map((step, index) => (
              <li className="step" key={step.title}>
                <span className="step-number" aria-hidden="true">
                  {index + 1}
                </span>
                <div>
                  <h3>{step.title}</h3>
                  <p>{step.description}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section
        className="shell section about"
        id="about"
        aria-labelledby="about-title"
      >
        <div className="section-intro">
          <p className="eyebrow">{site.tagline}</p>
          <h2 id="about-title">A New York agency with a personal approach.</h2>
          <p>
            Erna Childcare helps families find experienced caregivers for their
            homes. Our team takes time to understand your routine, priorities,
            and what a good fit looks like for you.
          </p>
        </div>
        <figure className="testimonial">
          <span className="quote-mark" aria-hidden="true">“</span>
          <blockquote>
            The candidates she introduced us to were excellent, and we felt
            supported throughout the process.
          </blockquote>
          <figcaption>
            <p><strong>Tea</strong> <span>·</span> Erna parent review</p>
            <a className="text-link" href={site.reviewsUrl}>
              Read more parent reviews <span aria-hidden="true">↗</span>
            </a>
          </figcaption>
        </figure>
      </section>

      <section className="section faq" id="faq" aria-labelledby="faq-title">
        <div className="shell faq-layout">
          <h2 id="faq-title">Questions families ask.</h2>
          <div className="faq-list">
            {questions.map(({ question, answer }) => (
              <details className="faq-item" key={question}>
                <summary>{question}</summary>
                <p>{answer}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <div className="shell section next-steps">
        <section
          className="action-panel action-panel-families"
          id="contact"
          aria-labelledby="contact-title"
        >
          <h2 id="contact-title">Let’s find your nanny.</h2>
          <p>
            Tell our family team what you’re looking for and when you’d like
            care to start.
          </p>
          <div className="actions">
            <a className="button button-light" href={"mailto:" + site.email.families}>
              Email our family team <span aria-hidden="true">↗</span>
            </a>
            <a className="text-link" href={site.phone.href}>{site.phone.label}</a>
          </div>
        </section>
        <section
          className="action-panel action-panel-nannies"
          id="nannies"
          aria-labelledby="nannies-title"
        >
          <h2 id="nannies-title">Work with Erna.</h2>
          <p>
            If you’re an experienced caregiver, tell us about your background
            and the kind of work you’re looking for.
          </p>
          <a className="button button-outline" href={site.applicationUrl}>
            Apply as a Nanny <span aria-hidden="true">↗</span>
          </a>
        </section>
      </div>
    </>
  );
}
