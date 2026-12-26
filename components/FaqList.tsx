import type { FaqGroup } from "@/lib/faqs";

/** Expandable questions, grouped under a heading for each trade. */
export default function FaqList({ groups }: { groups: FaqGroup[] }) {
  return groups.map((g) => (
    <div className="faqs__group" key={g.trade}>
      <h3>{g.trade}</h3>
      {g.items.map((f) => (
        <details className="faq" key={f.q}>
          <summary>{f.q}</summary>
          <p>{f.a}</p>
        </details>
      ))}
    </div>
  ));
}
