import { faqs } from "@/data/faqs";

export default function Faqs() {
  return (
    <div className="faqs">
      {faqs.map((f) => (
        <details key={f.q}><summary>{f.q}</summary><p>{f.a}</p></details>
      ))}
    </div>
  );
}
