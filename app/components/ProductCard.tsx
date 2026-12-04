import Link from "next/link";
import type { Product } from "../data/products";
import { formatPrice } from "../data/products";
import ProductArtwork from "./ProductArtwork";

type ProductCardProps = {
  product: Product;
};

export default function ProductCard({ product }: ProductCardProps) {
  return (
    <Link className="product-card" href={`/products/${product.id}`}>
      <div className="product-card-art">
        <ProductArtwork product={product} />
        {product.label && <span className="product-label">{product.label}</span>}
        <span className="card-arrow" aria-hidden="true">↗</span>
      </div>
      <div className="product-card-info">
        <div className="product-card-heading">
          <div>
            <p className="product-category">{product.category}</p>
            <h3>{product.name}</h3>
          </div>
          <span className="product-price">{formatPrice(product.price)}</span>
        </div>
        <p className="product-card-description">{product.description}</p>
      </div>
    </Link>
  );
}
