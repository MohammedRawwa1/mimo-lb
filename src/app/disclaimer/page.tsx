import type { Metadata } from "next";
import { siteContent } from "@/content/site-content";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Disclaimer",
  description: "Important limitations concerning outcomes and Mimo lb services.",
};

export default function DisclaimerPage() {
  return (
    <main className="inner-page legal-page">
      <section className="container narrow-content">
        <p className="eyebrow">Legal</p>
        <h1>Disclaimer</h1>

        <p>{siteContent.disclaimer}</p>

        <p>
          Examples, educational material, positioning suggestions, and
          strategic recommendations are not promises of income, sales,
          conversion rates, business growth, or other specific outcomes.
        </p>

        <p className="placeholder-copy">
          [Add jurisdiction-specific legal language after professional review.]
        </p>

        <Link className="text-link" href="/#offers">Explore ways to work together</Link>
      </section>
    </main>
  );
}
