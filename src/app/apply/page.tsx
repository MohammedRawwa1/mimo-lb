import type { Metadata } from "next";
import { ApplicationForm } from "@/components/application-form";

export const metadata: Metadata = {
  title: "Apply",
  description: "Apply for a strategy call with Mimo lb.",
};

export default function ApplyPage() {
  return (
    <main className="inner-page">
      <section className="container application-layout">
        <div className="application-sidebar">
          <p className="eyebrow">Mimo lb / Application</p>
          <h1>A clearer offer starts with a clearer conversation.</h1>
          <p>
            Tell us what you do, who you serve, and where you want to go. The
            application helps determine whether the next conversation is a fit.
          </p>

          <div className="application-note">
            <span>Investment range</span>
            <strong>$1,000–$100,000+</strong>
          </div>

          <div className="application-note">
            <span>Location</span>
            <strong>Lebanon / Remote</strong>
          </div>
        </div>

        <ApplicationForm />
      </section>
    </main>
  );
}
