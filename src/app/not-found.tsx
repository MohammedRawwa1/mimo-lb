import Link from "next/link";

export default function NotFound() {
  return (
    <main className="inner-page status-page">
      <section className="container narrow-content">
        <p className="eyebrow">404 / Not found</p>
        <h1>This page moved somewhere else.</h1>
        <p>Use one of the routes below to continue exploring the Mimo lb method.</p>
        <div className="status-actions">
          <Link className="button button-primary" href="/">Return home</Link>
          <Link className="text-link" href="/#method">Explore the method</Link>
          <Link className="text-link" href="/apply">Apply for a strategy call</Link>
        </div>
      </section>
    </main>
  );
}
