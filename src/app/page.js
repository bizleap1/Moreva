import Link from "next/link";
import Faqs from "@/components/Faqs";
import Intro from "@/components/Intro";
import ProductCard from "@/components/ProductCard";
import Recipe from "@/components/Recipe";
import Story from "@/components/Story";
import { faqs } from "@/data/faqs";
import { products } from "@/data/products";
import { site } from "@/data/site";

export const metadata = { alternates: { canonical: "/" } };

export default function Home() {
  const faqData = {
    "@context": "https://schema.org", "@type": "FAQPage",
    mainEntity: faqs.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
  };
  return (
    <>
      <Intro />
      <Story />

      <ul className="facts wrap">
        <li>Grown on our own farm</li>
        <li>Dried in a solar tunnel</li>
        <li>Milled and packed in our own unit</li>
        <li>FSSAI licensed</li>
      </ul>

      <section className="wrap section" id="shop">
        <header className="sec-head"><h2>Shop MOREVA</h2></header>
        <div className="cards">{products.filter((p) => p.type === "single").map((p) => <ProductCard key={p.handle} product={p} />)}</div>
        <h3 className="sub-heading">Bundles</h3>
        <div className="cards">{products.filter((p) => p.type === "bundle").map((p) => <ProductCard key={p.handle} product={p} />)}</div>
      </section>

      <section className="pale">
        <div className="wrap section split">
          <h2>Powder or tablets?</h2>
          <div className="two">
            <div>
              <h3>Powder, if you cook</h3>
              <p>100% moringa leaf, nothing added. Stir it into curd, chaas, dal, soup or dough. You choose how much goes in, and you will taste it: mild, earthy, a little like spinach.</p>
              <Link className="text-link" href="/products/moreva-moringa-powder-100g">See the powder</Link>
            </div>
            <div>
              <h3>Tablets, if you are busy</h3>
              <p>Moringa leaf powder pressed with moringa gum and acacia gum. Take one with water after a meal. Nothing to measure or mix, and easy to carry.</p>
              <Link className="text-link" href="/products/moreva-super-moringa-tablets-60">See the tablets</Link>
            </div>
          </div>
        </div>
      </section>

      <section className="wrap section place-section">
        <header className="sec-head"><h2>The real place.</h2><p>The film above was made for the story. These are photographs of the farm itself.</p></header>
        <div className="place">
          <figure><img src="/images/farm.webp" alt="The founders standing between rows of moringa trees on their farm" width="1788" height="1340" loading="lazy" /><figcaption>Our moringa farm in Vidisha, Madhya Pradesh.</figcaption></figure>
          <figure><img src="/images/dryer.webp" alt="Moringa leaves spread across the floor of the MOREVA solar tunnel dryer" width="1788" height="1340" loading="lazy" /><figcaption>Leaves drying in our solar tunnel dryer.</figcaption></figure>
        </div>
      </section>

      <section className="founders">
        <img src="/images/founders.webp" alt="The mother and daughter who run MOREVA, laughing together on their moringa farm" width="1148" height="862" loading="lazy" />
        <div>
          <h2>Two generations. <em>One vision.</em></h2>
          <p>MOREVA is run by a mother and daughter{site.founders && `, ${site.founders}`}. They grow the moringa on their own farm, dry it there, and pack it in their own unit.</p>
          <Link className="text-link" href="/pages/about-us">Read our story</Link>
        </div>
      </section>

      <div className="wrap section"><Recipe /></div>

      <section className="forest">
        <div className="wrap section split">
          <div className="score"><strong>4.9</strong><p>out of 5, from 21 customers</p></div>
          <div className="quotes">
            <blockquote><p>MOREVA tablets make it so much easier to include moringa in my busy schedule!</p><cite>Shubhampatil, 120 tablets</cite></blockquote>
            <blockquote><p>A simple addition to my daily wellness routine!</p><cite>Ankush Patil, 60 tablets</cite></blockquote>
          </div>
        </div>
      </section>

      <section className="wrap section split">
        <h2>Good questions.</h2>
        <Faqs />
      </section>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqData) }} />
    </>
  );
}