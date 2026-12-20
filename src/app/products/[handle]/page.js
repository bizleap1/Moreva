import { notFound } from "next/navigation";
import Faqs from "@/components/Faqs";
import ProductBuy from "@/components/ProductBuy";
import ProductCard, { Packs } from "@/components/ProductCard";
import { fullName, getProduct, products } from "@/data/products";
import { site } from "@/data/site";

export const dynamicParams = false;
export const generateStaticParams = () => products.map((p) => ({ handle: p.handle }));

export async function generateMetadata({ params }) {
  const p = getProduct((await params).handle);
  if (!p) return {};
  return { title: fullName(p), description: `${p.line} Grown and packed by MOREVA in Vidisha, Madhya Pradesh.`, alternates: { canonical: `/products/${p.handle}` } };
}

export default async function ProductPage({ params }) {
  const p = getProduct((await params).handle);
  if (!p) notFound();
  const data = {
    "@context": "https://schema.org", "@type": "Product", name: `MOREVA ${fullName(p)}`, description: p.line,
    image: p.packs.map((n) => `${site.url}/images/${n}.webp`), brand: { "@type": "Brand", name: "MOREVA" },
    offers: { "@type": "Offer", price: p.price, priceCurrency: "INR", url: `${site.url}/products/${p.handle}` },
  };
  return (
    <>
      <section className="wrap product">
        <div className="product-tile"><Packs product={p} eager /></div>
        <div className="product-info">
          <h1>{p.name}</h1>
          <p className="product-size">{p.size}</p>
          <p className="lead">{p.line}</p>
          <ProductBuy product={p} />
          <div className="faqs">
            <details open><summary>Ingredients</summary><p>{p.ingredients}</p></details>
            <details><summary>How to use</summary><p>{p.use}</p></details>
            <details><summary>Delivery</summary><p>Orders ship within 24 to 48 hours on business days, across India. Shipping is free from ₹500.</p></details>
            <details><summary>Made by</summary><p>{site.company}, {site.address}. FSSAI Lic. No. {site.fssai}.</p></details>
          </div>
        </div>
      </section>
      <section className="wrap section questions"><h2>Good questions.</h2><Faqs /></section>
      <section className="pale"><div className="wrap section"><h2>Also from the farm</h2>
        <div className="cards">{products.filter((o) => o.handle !== p.handle).slice(0, 3).map((o) => <ProductCard key={o.handle} product={o} />)}</div>
      </div></section>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }} />
    </>
  );
}
