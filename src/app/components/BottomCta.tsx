import { Link } from "react-router";
import { ChevronRight } from "lucide-react";
import { app, site } from "../content/site";
import AppleIcon from "./AppleIcon";

export default function BottomCta() {
  return (
    <section className="section">
      <div className="container">
        <div className="peach-cta-card">
          <h2 className="peach-cta-title">Stay connected with clarity.</h2>
          <p className="peach-cta-sub">
            Download {site.brand} on iPhone to search public BOP records, organize contacts locally, and prepare for video visits.
          </p>
          <div className="cta-row">
            <a
              href={app.url}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-pill-accent btn-lg"
            >
              <AppleIcon size={17} />
              <span>Download on App Store</span>
            </a>
            <Link to="/contact" className="text-link">
              <span>Talk to us</span>
              <ChevronRight size={16} />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
