import { faqItems } from "../../constants";
import SectionHeader from "../ui/SectionHeader";

function Faq() {
  return (
    <section id="faq" className="mx-auto max-w-4xl px-5 py-16 md:px-8 lg:py-20">
      <SectionHeader
        eyebrow="FAQ"
        title="Review and support notes"
        text="Short answers for testers, app review and users looking for privacy information."
      />
      <div className="mt-10 divide-y divide-line overflow-hidden rounded-lg border border-line bg-white shadow-soft">
        {faqItems.map((item) => (
          <article className="p-5" key={item.question}>
            <h3 className="text-lg font-black text-ink">{item.question}</h3>
            <p className="mt-2 leading-7 text-muted">{item.answer}</p>
          </article>
        ))}
      </div>
    </section>
  );
}

export default Faq;
