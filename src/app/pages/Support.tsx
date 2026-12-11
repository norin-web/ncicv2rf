import { useState } from "react";
import { Link } from "react-router";
import { Plus, X } from "lucide-react";
import { app, faq, site } from "../content/site";
import AppleIcon from "../components/AppleIcon";

export default function Support() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <>
      <section className="inner-hero">
        <div className="container inner-hero-box">
          <h1 className="page-title">How can we help?</h1>
          <p className="page-lead">
            Answers on public BOP search, local contact storage, permissions, and the AI assistant.
          </p>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="support-faq-sheet">
            {faq.map((item, idx) => {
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
      </section>

      <section className="section">
        <div className="container">
          <div className="support-banner">
            <h2 className="support-banner-title">Still need assistance?</h2>
            <p className="support-banner-body">
              Write directly to{" "}
              <a href={`mailto:${site.email}`} className="inline-link">
                {site.email}
              </a>{" "}
              or send a message using our contact page.
            </p>
            <div className="editorial-actions">
              <a href={`mailto:${site.email}`} className="btn-pill-dark">
                Email {site.email}
              </a>
              <Link to="/contact" className="btn-pill-soft">
                Contact form
              </Link>
              <a
                href={app.url}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-pill-soft"
              >
                <AppleIcon size={14} />
                <span>App Store</span>
              </a>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
