import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Terms",
  description: "Terms governing use of the Mimo lb website.",
};

export default function TermsPage() {
  return (
    <main className="inner-page legal-page">
      <section className="container narrow-content">
        <p className="eyebrow">Legal</p>
        <h1>Terms of Use</h1>

        <p className="placeholder-copy">
          [Terms of use placeholder. Replace this section with reviewed legal
          copy before launch.]
        </p>

        <h2>General information</h2>
        <p>
          Website content is provided for general informational purposes and
          does not constitute legal, financial, or professional advice.
        </p>

        <h2>Services</h2>
        <p>
          Specific services, scope, timelines, responsibilities, and investment
          are discussed separately after qualification.
        </p>

        <h2>Contact</h2>
        <p>[Add official terms contact email here.]</p>

        <Link className="text-link" href="/">Return to the homepage</Link>
      </section>
    </main>
  );
}
