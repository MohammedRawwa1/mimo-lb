import type { Metadata } from "next";
import { siteContent } from "@/content/site-content";
import Link from "next/link";

export const metadata: Metadata = {
  title: "About",
  description: "About Mohammad Zakaria Al Rawwas and Mimo lb.",
};

export default function AboutPage() {
  return (
    <main className="inner-page">
      <section className="container about-page">
        <p className="eyebrow">About Mimo lb</p>
        <h1>Experience becomes valuable when people can understand it.</h1>

        <div className="about-grid">
          <div className="portrait-placeholder large">
            <div className="placeholder-label">Verified portrait placeholder</div>
            <div className="placeholder-mark">M</div>
          </div>

          <div className="about-copy">
            <p className="lead-copy">{siteContent.founder.bio}</p>

            <p>
              Mimo lb works at the intersection of motion-led websites,
              freelancing, and high-ticket sales.
            </p>

            <p>
              {siteContent.founder.extendedBio}
            </p>

            <p className="placeholder-copy">
              [Add verified personal history, education, client experience,
              credentials, and other approved biography details here.]
            </p>

            <Link className="button button-primary" href="/apply">
              Apply for a strategy call
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
