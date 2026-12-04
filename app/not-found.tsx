import Link from "next/link";
import SiteHeader from "./components/SiteHeader";

export default function NotFound() {
  return (
    <>
      <SiteHeader />
      <main className="not-found page-width">
        <p className="eyebrow">A LITTLE OFF THE SHELF</p>
        <span className="not-found-mark" aria-hidden="true">404</span>
        <h1>This one got away.</h1>
        <p>We couldn&apos;t find that object. It may have moved on to a new home.</p>
        <Link className="collection-button" href="/">
          Back to the collection <span aria-hidden="true">↗</span>
        </Link>
      </main>
      <footer className="site-footer page-width">
        <span>FORM &amp; FIELD</span>
        <span>Thoughtful things, for everyday living.</span>
        <span>© 2026</span>
      </footer>
    </>
  );
}
