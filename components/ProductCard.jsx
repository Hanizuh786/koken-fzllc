import Link from "next/link";
import { imageForPage } from "../lib/data";
export default function ProductCard({ product }) {
  return (
    <article className="product-card">
      <Link href={`/products/${product.slug}`}>
        <div className="product-img">
          <img
            src={imageForPage(product.page)}
            alt={`${product.name} ${product.category} packaging design`}
          />
        </div>
        <div className="product-body">
          <h3>{product.name}</h3>
          <p className="muted">{product.category}</p>
          <div className="tags">
            {product.notes.map((n) => (
              <span className="tag" key={n}>
                {n}
              </span>
            ))}
          </div>
          <span className="btn">View Product →</span>
        </div>
      </Link>
    </article>
  );
}
