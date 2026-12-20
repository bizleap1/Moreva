import Link from "next/link";

export default function NotFound() {
  return (
    <section className="wrap page narrow">
      <h1>This page isn&rsquo;t here.</h1>
      <p className="lead">The link may be old. You can find every product in the shop.</p>
      <Link className="button" href="/collections/products">Go to the shop</Link>
    </section>
  );
}
