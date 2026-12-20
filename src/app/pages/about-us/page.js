import Link from "next/link";
import { site } from "@/data/site";

export const metadata = { title: "Our Story", description: "The mother and daughter behind MOREVA, and the moringa farm they run in Vidisha, Madhya Pradesh.", alternates: { canonical: "/pages/about-us" } };

export default function About() {
  return (
    <>
      <section className="wrap page narrow">
        <h1>Two generations. <em>One vision.</em></h1>
        <p className="lead">MOREVA is a mother and daughter partnership{site.founders && ` between ${site.founders}`}, by {site.company}.</p>
      </section>
      <img className="wide" src="/images/farm.webp" alt="The founders standing between rows of moringa trees on their farm" width="1788" height="1340" />
      <section className="wrap section narrow prose">
        <h2>It starts on the farm</h2>
        <p>We grow all the moringa in our products ourselves, on our farm in Vidisha, Madhya Pradesh. The leaves are harvested and washed there too.</p>
        <h2>Then the sun does its work</h2>
        <p>Leaves dry in a solar tunnel on the farm. Sunlight warms the air inside, and moving air carries the moisture away.</p>
        <h2>We finish it ourselves</h2>
        <p>At our own unit we mill the dried leaf, sort it, press the tablets and pack every pouch and bottle.</p>
        <h2>The person who inspired us</h2>
        <p>Our mentor, Mr. Rameshchandra L. Joshi, holds an M.Sc. in Experimental Biology (1971). He worked in the Public Health Department until he retired in 2006, and then turned to growing medicinal plants.</p>
        <Link className="button" href="/collections/products">Shop MOREVA</Link>
      </section>
    </>
  );
}
