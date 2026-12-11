import { useEffect, useState } from "react";
import { Link, NavLink, useLocation } from "react-router";
import { Menu, X } from "lucide-react";
import { app, nav, site } from "../content/site";
import { img } from "../utils/img";
import AppleIcon from "./AppleIcon";

export default function Header() {
  const [open, setOpen] = useState(false);
  const { pathname } = useLocation();

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  useEffect(() => {
    document.documentElement.classList.toggle("menu-open", open);
    return () => {
      document.documentElement.classList.remove("menu-open");
    };
  }, [open]);

  return (
    <header className="pill-header-wrap">
      <div className="pill-header">
        <Link to="/" className="brand-link" aria-label={site.brand}>
          <img
            src={img("/images/app-icon.png")}
            alt=""
            className="brand-icon"
            width={28}
            height={28}
          />
          <span className="brand-name">{site.brand}</span>
        </Link>

        <nav className="desktop-nav" aria-label="Main navigation">
          {nav.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.to === "/"}
              className={({ isActive }) =>
                isActive ? "nav-link nav-link-active" : "nav-link"
              }
            >
              {item.label}
            </NavLink>
          ))}
        </nav>

        <div className="header-actions">
          <a
            href={app.url}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-pill-dark btn-header"
          >
            <AppleIcon size={14} />
            <span>Download</span>
          </a>

          <button
            type="button"
            className="menu-toggle"
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            onClick={() => setOpen((v) => !v)}
          >
            {open ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </div>

      {open && (
        <div className="mobile-drawer" role="dialog" aria-label="Mobile navigation">
          <nav className="mobile-nav">
            {nav.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.to === "/"}
                className={({ isActive }) =>
                  isActive ? "mobile-nav-link mobile-nav-link-active" : "mobile-nav-link"
                }
              >
                {item.label}
              </NavLink>
            ))}
            <a
              href={app.url}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-pill-accent mobile-nav-cta"
            >
              <AppleIcon size={16} />
              <span>Download on App Store</span>
            </a>
          </nav>
        </div>
      )}
    </header>
  );
}
