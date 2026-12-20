import { site } from "@/data/site";

export const metadata = { title: "Jivanti wholesale", description: "Jivanti (Leptadenia reticulata) for wholesale and bulk buyers, from Sukrut Organic Agriculture.", alternates: { canonical: "/pages/jivanti" } };

export default function Jivanti() {
  return (
    <section className="wrap page narrow prose">
      <h1>Jivanti, in bulk</h1>
      <p className="lead"><i>Leptadenia reticulata</i>, supplied to businesses by {site.company}.</p>
      <p>Jivanti is available as a botanical ingredient for further processing or product development. Tell us the quantity you need, the form you need it in and where it should be delivered, and we will reply with availability and a quote.</p>
      <div className="actions">
        <a className="button" href={`mailto:${site.email}?subject=Jivanti%20wholesale%20enquiry`}>Email an enquiry</a>
        <a className="text-link" href={site.phoneHref}>Call {site.phone}</a>
      </div>
    </section>
  );
}
