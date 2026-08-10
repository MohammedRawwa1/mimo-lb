import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Privacy",
  description: "How Mimo lb handles information submitted through this website.",
};

export default function PrivacyPage() {
  return (
    <main className="inner-page legal-page">
      <section className="container narrow-content">
        <p className="eyebrow">Legal</p>
        <h1>Privacy Policy</h1>

        <p className="placeholder-copy">
          [Privacy policy placeholder. Replace this section with reviewed legal
          copy before launch.]
        </p>

        <h2>Information collected</h2>
        <p>
          Mimo lb may collect information submitted through the application
          form, including name, email, phone number, business information,
          goals, and investment range.
        </p>

        <h2>Use of information</h2>
        <p>
          Information is used to review applications, contact applicants, and
          coordinate strategy-call conversations.
        </p>

        <h2>Storage</h2>
        <p>
          Application data may be stored in a secured database and forwarded by
          email to the Mimo lb application recipient.
        </p>

        <h2>Contact</h2>
        <p>[Add official privacy contact email here.]</p>

        <Link className="text-link" href="/apply">Continue to the application</Link>
      </section>
    </main>
  );
}
