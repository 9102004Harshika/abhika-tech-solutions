import { useState } from "react";
import { Link } from "react-router-dom";
import PageHero from "../components/PageHero";
import { faq } from "../data/content";

export default function FaqPage() {
  const [open, setOpen] = useState(0);

  return (
    <>
      <PageHero kicker="Questions" title="Frequently Asked Questions" lede="Everything you need to know." />
      <section className="mx-auto max-w-3xl px-5 py-12 lg:py-16">
        {faq.map((item, index) => {
          const isOpen = open === index;
          const panelId = `faq-panel-${index}`;
          return (
            <div key={item.question} className="border-b border-sage/40">
              <h2>
                <button
                  type="button"
                  className="flex w-full items-center justify-between gap-6 py-6 text-left"
                  aria-expanded={isOpen}
                  aria-controls={panelId}
                  onClick={() => setOpen(isOpen ? -1 : index)}
                >
                  <span className="font-header text-xl text-primary">{item.question}</span>
                  <span aria-hidden="true" className="text-xl text-text">
                    {isOpen ? "–" : "+"}
                  </span>
                </button>
              </h2>
              <div id={panelId} className={`grid transition-[grid-template-rows] duration-300 ${isOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]"}`}>
                <div className="overflow-hidden">
                  <p className="pb-6 leading-relaxed text-text/85">{item.answer}</p>
                </div>
              </div>
            </div>
          );
        })}
        <p className="mt-10">
          Still have a question?{" "}
          <Link to="/contact" className="font-semibold text-primary">
            Contact the studio
          </Link>
          .
        </p>
      </section>
    </>
  );
}
