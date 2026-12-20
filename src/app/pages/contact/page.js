import { site } from "@/data/site";

export const metadata = { title: "Contact", description: "Call or email MOREVA about an order, a product or a wholesale enquiry.", alternates: { canonical: "/pages/contact" } };

export default function Contact() {
  return (
    <section className="wrap page narrow prose">
      <h1>Talk to us</h1>
      <p className="lead">For help with an order, please keep your order number ready.</p>
      <h2>Call</h2><p><a href={site.phoneHref}>{site.phone}</a></p>
      <h2>Email</h2><p><a href={`mailto:${site.email}`}>{site.email}</a></p>
      <h2>Address</h2><p>{site.company}<br />{site.address}</p>
    </section>
  );
}
