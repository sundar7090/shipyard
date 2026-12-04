import Link from "next/link";
import { notFound } from "next/navigation";
import ProductArtwork from "../../components/ProductArtwork";
import SiteHeader from "../../components/SiteHeader";
import { formatPrice, getProduct, products } from "../../data/products";

type ProductPageProps = {
  params: Promise<{ id: string }>;
};

export function generateStaticParams() {
  return products.map((product) => ({ id: product.id }));
}

export default async function ProductPage({ params }: ProductPageProps) {
  const { id } = await params;
  const product = getProduct(id);

  if (!product) {
    notFound();
  }

  return (
    <>
      <SiteHeader />
      <main className="detail-page page-width">
        <Link className="back-link" href="/#collection">
          <span aria-hidden="true">←</span> BACK TO THE COLLECTION
        </Link>
        <div className="detail-layout">
          <div className="detail-art">
            <ProductArtwork product={product} />
            <span className="detail-art-note">FORM &amp; FIELD / OBJECT NO. {String(products.indexOf(product) + 1).padStart(2, "0")}</span>
          </div>
          <section className="detail-copy">
            <p className="eyebrow">{product.category.toUpperCase()} <span>—</span> MADE TO BE KEPT</p>
            <h1>{product.name}</h1>
            <p className="detail-price">{formatPrice(product.price)}</p>
            <div className="detail-rule" />
            <p className="detail-description">{product.description}</p>
            <div className="detail-spec">
              <span>MATERIAL</span>
              <span>{product.material}</span>
            </div>
            <div className="detail-note">
              <span className="detail-note-mark" aria-hidden="true">✳</span>
              <p>Made with care. Chosen to become part of your everyday.</p>
            </div>
            <Link className="collection-button" href="/#collection">
              Explore all objects <span aria-hidden="true">↗</span>
            </Link>
          </section>
        </div>
      </main>
      <footer className="site-footer page-width">
        <span>FORM &amp; FIELD</span>
        <span>Thoughtful things, for everyday living.</span>
        <span>© 2026</span>
      </footer>
    </>
  );
}
