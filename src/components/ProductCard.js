import Link from "next/link";
import { PACKS, rupees } from "@/data/products";
import AddToCart from "./AddToCart";

export function Packs({ product, eager = false }) {
  return (
    <div className={`packs packs-${product.packs.length}`}>
      {product.packs.map((name, i) => (
        <img key={i} src={PACKS[name].src} width={PACKS[name].width} height={PACKS[name].height} alt={product.packs.indexOf(name) === i ? PACKS[name].alt : ""} loading={eager ? "eager" : "lazy"} />
      ))}
    </div>
  );
}

export default function ProductCard({ product: p }) {
  return (
    <article className="card">
      <Link href={`/products/${p.handle}`} className="card-tile" tabIndex={-1} aria-hidden="true"><Packs product={p} /></Link>
      <div className="card-body">
        <h3><Link href={`/products/${p.handle}`}>{p.name}</Link></h3>
        <p className="card-size">{p.size}</p>
        <p>{p.line}</p>
      </div>
      <div className="card-buy"><strong>{rupees(p.price)}</strong><AddToCart product={p} /></div>
    </article>
  );
}
