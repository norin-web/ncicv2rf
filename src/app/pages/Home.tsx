import { Link } from "react-router";
import {
  ChevronRight,
  EyeOff,
  HardDrive,
  ShieldCheck,
  SlidersHorizontal,
} from "lucide-react";
import {
  app,
  faq,
  featuresBento,
  hero,
  privacyHighlights,
} from "../content/site";
import { img } from "../utils/img";
import AppleIcon from "../components/AppleIcon";
import FaqSplit from "../components/FaqSplit";
import BottomCta from "../components/BottomCta";

const privacyIcons = {
  local: HardDrive,
  noads: ShieldCheck,
  noanalytics: EyeOff,
  permissions: SlidersHorizontal,
} as const;

export default function Home() {
  return (
    <>
      <section className="hero-section">
        <div className="container hero-inner">
          <h1 className="hero-title">{hero.title}</h1>
          <p className="hero-subtitle">{hero.subtitle}</p>

          <div className="cta-row hero-cta-row">
            <a
              href={app.url}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-pill-accent btn-lg"
            >
              <AppleIcon size={17} />
              <span>{hero.cta}</span>
            </a>
            <Link to="/app" className="text-link">
              <span>{hero.secondary}</span>
              <ChevronRight size={16} />
            </Link>
          </div>

          <div className="hero-wave-stage">
            <div className="hero-phones-trio">
              <div className="phone-trio-side phone-bezel">
                <img
                  src={img("/images/screen-request.webp")}
                  alt="NCIC Visitation contact request tracking screen"
                  className="phone-bezel-img"
                  width={236}
                  height={512}
                />
              </div>
              <img
                src={img("/images/screen-search.webp")}
                alt="NCIC Visitation inmate search screen"
                className="phone-mockup phone-trio-center"
                width={286}
                height={619}
              />
              <div className="phone-trio-side phone-bezel">
                <img
                  src={img("/images/screen-video.webp")}
                  alt="NCIC Visitation video visits screen"
                  className="phone-bezel-img"
                  width={236}
                  height={512}
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="features" className="section">
        <div className="container">
          <div className="section-head">
            <h2 className="section-title">Built for inmate lookup and visits.</h2>
            <p className="section-sub">
              Public federal inmate lookup, local contacts, contact requests, video visit tools, and an AI support assistant in one calm iPhone app.
            </p>
          </div>

          <div className="bento-grid">
            {featuresBento.map((item, idx) => {
              const isWide = idx === 0 || idx === 3;
              const isMockup = item.id === "search" || item.id === "details";
              return (
                <div
                  key={item.id}
                  className={isWide ? "bento-card bento-wide" : "bento-card bento-narrow"}
                >
                  <div className="bento-canvas">
                    {isMockup ? (
                      <img
                        src={img(item.image)}
                        alt={item.alt}
                        className="bento-phone-mockup"
                        width={240}
                        height={520}
                      />
                    ) : (
                      <div className="bento-phone-bezel phone-bezel">
                        <img
                          src={img(item.image)}
                          alt={item.alt}
                          className="phone-bezel-img"
                          width={224}
                          height={486}
                        />
                      </div>
                    )}
                  </div>
                  <div className="bento-copy">
                    <h3 className="bento-title">{item.title}</h3>
                    <p className="bento-body">{item.body}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <section id="security" className="section">
        <div className="container">
          <div className="security-split">
            <div className="security-left">
              <h2 className="section-title security-title">Private by design.</h2>
              <p className="security-body">
                Built to minimize personal data collection. Saved inmate contacts and AI support history stay locally on your device, with no ads and no analytics SDKs.
              </p>
            </div>

            <div className="security-grid">
              {privacyHighlights.map((item) => {
                const Icon = privacyIcons[item.id];
                return (
                  <div key={item.id} className="security-item">
                    <div className="peach-badge" aria-hidden="true">
                      <Icon size={18} />
                    </div>
                    <h3 className="security-item-title">{item.title}</h3>
                    <p className="security-item-body">{item.body}</p>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      <section id="faq" className="section">
        <div className="container">
          <FaqSplit items={faq} />
        </div>
      </section>

      <BottomCta />
    </>
  );
}
