import { Link } from "react-router";
import { app, nav, site } from "../content/site";
import { img } from "../utils/img";
import AppleIcon from "./AppleIcon";

export default function Footer() {
  return (
    <footer className="footer-wrap">
      <div className="container">
        <div className="footer-card">
          <div className="footer-top">
            <div className="footer-brand-col">
              <Link to="/" className="brand-link">
                <img
                  src={img("/images/app-icon.png")}
                  alt=""
                  className="brand-icon"
                  width={30}
                  height={30}
                />
                <span className="brand-name">{site.brand}</span>
              </Link>
              <p className="footer-tagline">{site.tagline}</p>
              <a
                href={app.url}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-pill-dark footer-store-btn"
              >
                <AppleIcon size={14} />
                <span>App Store</span>
              </a>
            </div>

            <div className="footer-cols">
              <div className="footer-col">
                <h2 className="footer-heading">Pages</h2>
                <ul className="footer-list">
                  {nav.map((item) => (
                    <li key={item.to}>
                      <Link to={item.to} className="footer-link">
                        {item.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="footer-col">
                <h2 className="footer-heading">Legal</h2>
                <ul className="footer-list">
                  <li>
                    <Link to="/privacy" className="footer-link">
                      Privacy Policy
                    </Link>
                  </li>
                  <li>
                    <Link to="/terms" className="footer-link">
                      Terms of Use
                    </Link>
                  </li>
                </ul>
              </div>

              <div className="footer-col">
                <h2 className="footer-heading">Support</h2>
                <ul className="footer-list">
                  <li>
                    <a href={`mailto:${site.email}`} className="footer-link">
                      {site.email}
                    </a>
                  </li>
                  <li>
                    <Link to="/support" className="footer-link">
                      FAQ
                    </Link>
                  </li>
                  <li>
                    <Link to="/contact" className="footer-link">
                      Contact
                    </Link>
                  </li>
                </ul>
              </div>
            </div>
          </div>

          <div className="footer-bottom">
            <p className="footer-disclaimer">{site.disclaimer}</p>
            <p className="footer-copy">{site.copyright}</p>
          </div>
        </div>
      </div>
    </footer>
  );
}
