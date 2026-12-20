import ProductCard from "@/components/ProductCard";
import { products } from "@/data/products";

export const metadata = { title: "Shop moringa powder and tablets", description: "Moringa leaf powder, tablets and bundles from MOREVA's own farm.", alternates: { canonical: "/collections/products" } };

export default function Shop() {
  return (
    <section className="wrap page">
      <h1>Shop MOREVA</h1>
      <p className="lead">Moringa leaf, as a powder or a tablet.</p>
      <div className="cards">{products.map((p) => <ProductCard key={p.handle} product={p} />)}</div>
    </section>
  );
}
