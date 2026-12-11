import { useState } from "react";
import { Link } from "react-router";
import { ChevronRight, Plus, X } from "lucide-react";

type FaqItem = { readonly q: string; readonly a: string };

export default function FaqSplit({
  items,
  title = "Questions, answered.",
}: {
  items: readonly FaqItem[];
  title?: string;
}) {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <div className="faq-split">
      <div className="faq-left">
        <h2 className="section-title faq-left-title">{title}</h2>
        <p className="faq-left-sub">
          Clear answers about public BOP lookup, local storage, permissions, and the AI support assistant.
        </p>
        <Link to="/contact" className="text-link">
          <span>Contact support</span>
          <ChevronRight size={16} />
        </Link>
      </div>

      <div className="faq-right">
        {items.map((item, idx) => {
          const isOpen = openIndex === idx;
          return (
            <div key={item.q} className="faq-row">
              <button
                type="button"
                className="faq-trigger"
                aria-expanded={isOpen}
                onClick={() => setOpenIndex(isOpen ? null : idx)}
              >
                <span className="faq-question">{item.q}</span>
                <span className="faq-icon" aria-hidden="true">
                  {isOpen ? <X size={18} /> : <Plus size={18} />}
                </span>
              </button>
              {isOpen && <p className="faq-answer">{item.a}</p>}
            </div>
          );
        })}
      </div>
    </div>
  );
}
