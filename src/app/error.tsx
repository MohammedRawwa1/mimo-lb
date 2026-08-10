"use client";

import Link from "next/link";

export default function GlobalError({ reset }: { reset: () => void }) {
  return (
    <main className="inner-page status-page">
      <section className="container narrow-content">
        <p className="eyebrow">Something interrupted the page</p>
        <h1>The experience needs another pass.</h1>
        <p>Try loading this page again. Your application data is not submitted by viewing a page.</p>
        <div className="status-actions">
          <button className="button button-primary" type="button" onClick={reset}>Try again</button>
          <Link className="text-link" href="/">Return home</Link>
        </div>
      </section>
    </main>
  );
}
