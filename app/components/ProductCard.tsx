import Image from "next/image";
import Link from "next/link";
import type { Product } from "../data/products";
import { formatPrice } from "../data/products";

type ProductCardProps = {
  product: Product;
};

export default function ProductCard({ product }: ProductCardProps) {
  return (
    <Link className="product-card" href={`/products/${product.id}`}>
      <div className="product-card-art">
        <Image
          src={product.image}
          alt={product.name}
          width={1000}
          height={750}
          sizes="(max-width: 760px) 50vw, (max-width: 1240px) 33vw, 400px"
          className="product-card-image"
        />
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
