"use client";

import { motion, useReducedMotion } from "motion/react";
import { ArrowUpRight, Plus } from "lucide-react";
import Link from "next/link";
import { siteContent } from "@/content/site-content";

function Reveal({
  children,
  className = "",
}: {
  children: React.ReactNode;
  className?: string;
}) {
  const reducedMotion = useReducedMotion();

  return (
    <motion.div
      className={className}
      initial={reducedMotion ? false : { opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  );
}

export function Marquee() {
  const words =
    "EXPERIENCE / POSITIONING / OFFER DESIGN / PREMIUM SALES / CLARITY / TRANSFORMATION /";

  return (
    <div className="marquee" aria-label={words}>
      <div className="marquee-track">
        <span>{words}</span>
        <span aria-hidden="true">{words}</span>
      </div>
    </div>
  );
}

export function ProblemSection() {
  return (
    <section className="section problem-section">
      <div className="container">
        <div className="section-heading split-heading">
          <Reveal>
            <p className="eyebrow">The friction</p>
            <h2>Valuable experience can still feel difficult to explain.</h2>
          </Reveal>

          <Reveal>
            <p className="muted-copy">
              The problem is rarely a lack of capability. It is usually a lack
              of structure, positioning, and clear communication.
            </p>
          </Reveal>
        </div>

        <div className="problem-list">
          {siteContent.problems.map((problem, index) => (
            <Reveal key={problem.number} className="problem-item">
              <span className="problem-number">{problem.number}</span>

              <div className="problem-line">
                <span />
              </div>

              <div className="problem-content">
                <h3>{problem.title}</h3>
                <p>{problem.text}</p>
              </div>

              <div className={`problem-orb orb-${index + 1}`} />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

export function MethodSection() {
  return (
    <section className="section method-section" id="method">
      <div className="container">
        <Reveal>
          <p className="eyebrow">The method</p>
          <h2 className="section-title">
            Clarity has movement.
            <br />Move from experience to expression.
          </h2>
        </Reveal>

        <div className="method-grid">
          <div className="method-rail">
            <div className="method-rail-line" />
            <div className="method-rail-dot" />
          </div>

          <div className="method-items">
            {siteContent.method.map((item) => (
              <Reveal key={item.number} className="method-item">
                <span className="method-number">{item.number}</span>
                <div>
                  <h3>{item.title}</h3>
                  <p>{item.description}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

export function OfferGrid() {
  return (
    <section className="section offers-section" id="offers">
      <div className="container">
        <div className="section-heading split-heading">
          <Reveal>
            <p className="eyebrow">Ways to work together</p>
            <h2>Choose the next level of clarity.</h2>
          </Reveal>

          <Reveal>
            <p className="muted-copy">
              Scope and investment are discussed after qualification.
            </p>
          </Reveal>
        </div>

        <div className="offer-grid">
            {siteContent.offers.map((offer, index) => (
              <Reveal key={offer.title} className="offer-card">
              <div className="offer-card-top">
                <span>0{index + 1}</span>
                <ArrowUpRight size={20} />
              </div>

              <div>
                <h3>{offer.title}</h3>
                <p>{offer.description}</p>
              </div>

              <div className="offer-card-bottom">
                <span>Qualification required</span>
                <ArrowUpRight size={16} />
              </div>
                <Link className="offer-card-action" href="/apply">
                  Explore this path <ArrowUpRight size={16} />
                </Link>
              </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

export function StorySection() {
  return (
    <section className="section story-section" id="about">
      <div className="container story-grid">
        <Reveal className="portrait-placeholder">
          <div className="placeholder-label">Portrait placeholder</div>
          <div className="placeholder-mark">M</div>
          <p>
            Replace this panel with a verified portrait of Mohammad Zakaria Al
            Rawwas.
          </p>
        </Reveal>

        <Reveal className="story-copy">
          <p className="eyebrow">The person behind Mimo lb</p>
          <h2>Real expertise deserves a clearer form.</h2>

          <p>
            {siteContent.founder.bio}
          </p>

          <p>
            {siteContent.founder.extendedBio}
          </p>

          <blockquote>
            &ldquo;The goal is not to invent expertise. It is to organize real value
            into a clear offer.&rdquo;
          </blockquote>

          <Link className="text-link" href="/about">
            Read the full story <ArrowUpRight size={16} />
          </Link>
        </Reveal>
      </div>
    </section>
  );
}

export function FAQSection() {
  const faqs = [
    {
      question: "Who is this for?",
      answer:
        "The work is designed for experienced professionals, consultants, coaches, freelancers, agency owners, educators, and service providers who want to communicate and sell their value more clearly.",
    },
    {
      question: "Do you guarantee results?",
      answer: siteContent.disclaimer,
    },
    {
      question: "How much does it cost?",
      answer:
        "There are no fixed public prices. Scope and investment are discussed after qualification. Applications include investment ranges from $1,000 to $100,000 and above.",
    },
    {
      question: "What happens after I apply?",
      answer:
        "Your application is reviewed, stored securely, and forwarded by email. You will receive a confirmation message with a Calendly booking link.",
    },
  ];

  return (
    <section className="section faq-section">
      <div className="container faq-grid">
        <Reveal>
          <p className="eyebrow">Questions</p>
          <h2>Before you apply.</h2>
        </Reveal>

        <Reveal className="faq-list">
          {faqs.map((faq) => (
            <details key={faq.question} className="faq-item">
              <summary>
                <span>{faq.question}</span>
                <Plus size={19} />
              </summary>
              <p>{faq.answer}</p>
            </details>
          ))}
        </Reveal>
      </div>
    </section>
  );
}

export function FinalCTA() {
  return (
    <section className="final-cta">
      <div className="container final-cta-inner">
        <Reveal>
          <p className="eyebrow">The next move</p>
          <h2>
            You already have experience.
            <br />
            The question is how clearly it is packaged.
          </h2>

          <Link className="button button-primary" href="/apply">
            Apply for a Strategy Call
            <ArrowUpRight size={17} />
          </Link>
        </Reveal>
      </div>
    </section>
  );
}
