import { NavLink } from "react-router";
import type { LegalBlock } from "../content/legal";
import { site } from "../content/site";

export default function LegalPage({
  title,
  blocks,
}: {
  title: string;
  blocks: LegalBlock[];
}) {
  return (
    <section className="legal-section">
      <div className="container">
        <div className="legal-masthead">
          <div>
            <h1 className="legal-title">{title}</h1>
            <a href={`mailto:${site.email}`} className="legal-contact">
              {site.email}
            </a>
          </div>

          <nav className="legal-switch" aria-label="Legal documents">
            <NavLink
              to="/privacy"
              className={({ isActive }) =>
                isActive ? "tab-pill tab-pill-active" : "tab-pill"
              }
            >
              Privacy Policy
            </NavLink>
            <NavLink
              to="/terms"
              className={({ isActive }) =>
                isActive ? "tab-pill tab-pill-active" : "tab-pill"
              }
            >
              Terms of Use
            </NavLink>
          </nav>
        </div>

        <article className="legal-article">
          {blocks.map((block, i) => {
            if (block.type === "h2") {
              return (
                <h2 key={i} className="legal-h2">
                  {block.text}
                </h2>
              );
            }
            if (block.type === "h3") {
              return (
                <h3 key={i} className="legal-h3">
                  {block.text}
                </h3>
              );
            }
            if (block.type === "ul") {
              return (
                <ul key={i} className="legal-ul">
                  {block.items.map((item, j) => (
                    <li key={j} className="legal-li">
                      {item}
                    </li>
                  ))}
                </ul>
              );
            }
            return (
              <p key={i} className="legal-p">
                {block.text}
              </p>
            );
          })}
        </article>
      </div>
    </section>
  );
}
