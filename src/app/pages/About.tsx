import { Link } from "react-router";
import { about, app, site } from "../content/site";
import { img } from "../utils/img";
import AppleIcon from "../components/AppleIcon";

export default function About() {
  return (
    <>
      <section className="inner-hero">
        <div className="container inner-hero-box">
          <h1 className="page-title">{about.title}</h1>
          <p className="page-lead">{about.lead}</p>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="about-split">
            <div className="editorial-card">
              <div className="editorial-stack">
                {about.paragraphs.map((p) => (
                  <p key={p} className="editorial-p">
                    {p}
                  </p>
                ))}
              </div>

              <div className="editorial-meta">
                <div>
                  <div className="meta-label">Data source</div>
                  <div className="meta-value">U.S. Federal Bureau of Prisons</div>
                </div>
                <div>
                  <div className="meta-label">Support email</div>
                  <div className="meta-value">
                    <a href={`mailto:${site.email}`} className="inline-link">
                      {site.email}
                    </a>
                  </div>
                </div>
              </div>

              <div className="editorial-actions">
                <a
                  href={app.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-pill-accent"
                >
                  <AppleIcon size={15} />
                  <span>Download on App Store</span>
                </a>
                <Link to="/privacy" className="btn-pill-soft">
                  Privacy Policy
                </Link>
                <Link to="/terms" className="btn-pill-soft">
                  Terms of Use
                </Link>
              </div>
            </div>

            <div className="about-visual-card">
              <img
                src={img("/images/screen-details.webp")}
                alt="NCIC Visitation inmate profile preview"
                className="about-phone-mockup"
                width={260}
                height={563}
              />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
