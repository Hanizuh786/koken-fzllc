import ProductCard from "./ProductCard";
export default function ProductGrid({ items }) {
  return (
    <div className="product-grid">
      {items.map((p) => (
        <ProductCard product={p} key={p.slug} />
      ))}
    </div>
  );
}
