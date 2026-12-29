import Link from "next/link";

export const metadata = { title: "Page not found" };

export default function NotFound() {
  return (
    <section className="case-hero">
      <div className="wrap">
        <h1>No matching entry</h1>
        <div className="hero-row">
          <p className="lead">This address doesn’t match any page on the site.</p>
          <div className="hero-side">
            <div className="actions">
              <Link className="button" href="/">Go to the home page</Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
