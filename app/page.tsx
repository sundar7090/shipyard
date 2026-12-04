import type { Metadata } from "next";
import ProductCard from "./components/ProductCard";
import SiteHeader from "./components/SiteHeader";
import { products } from "./data/products";

export const metadata: Metadata = {
  title: "ShipYard: Everyday essentials",
  description:
    "Browse thoughtful home, desk, and everyday objects in the ShipYard catalog.",
};

export default function Home() {
  return (
    <>
      <SiteHeader />
      <main>
        <section className="hero page-width">
          <div className="hero-copy">
            <p className="eyebrow">THE EVERYDAY EDIT <span>—</span> NO. 01</p>
            <h1>ShipYard</h1>
            <p className="hero-description">
              Gear for people who build, run, and explore. Thoughtful everyday
              essentials, chosen to stay.
            </p>
            <a className="text-link" href="#collection">
              Explore the collection <span aria-hidden="true">↓</span>
            </a>
          </div>
          <div className="hero-note">
            <span className="hero-note-mark" aria-hidden="true">f.</span>
            <p>
              Useful by nature.<br />
              Lovely by design.
            </p>
            <span className="hero-note-index">OBJECTS FOR EVERYDAY / 2026</span>
          </div>
        </section>

        <section className="collection page-width" id="collection">
          <div className="section-heading">
            <div>
              <p className="eyebrow">MADE FOR THE MOMENTS IN BETWEEN</p>
              <h2>Find your new favorite.</h2>
            </div>
            <span className="product-count">{String(products.length).padStart(2, "0")} OBJECTS</span>
          </div>
          <div className="product-grid">
            {products.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </section>
      </main>
      <footer className="site-footer page-width">
        <span>SHIPYARD</span>
        <span>Thoughtful things, for everyday living.</span>
        <span>© 2026</span>
      </footer>
    </>
  );
}
