import Link from "next/link";

export default function SiteHeader() {
  return (
    <header className="site-header page-width">
      <Link className="brand" href="/" aria-label="Form and Field home">
        <span className="brand-mark" aria-hidden="true">f.</span>
        <span>FORM <span className="brand-amp">&amp;</span> FIELD</span>
      </Link>
      <p className="header-note">USEFUL BY NATURE. LOVELY BY DESIGN.</p>
      <Link className="header-link" href="/#collection">
        THE COLLECTION <span aria-hidden="true">↗</span>
      </Link>
    </header>
  );
}
