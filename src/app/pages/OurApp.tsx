import { useState } from "react";
import { app, appTabs } from "../content/site";
import { img } from "../utils/img";
import AppleIcon from "../components/AppleIcon";

export default function OurApp() {
  const [activeId, setActiveId] = useState<string>(appTabs[0].id);
  const current = appTabs.find((t) => t.id === activeId) ?? appTabs[0];
  const isMockup = current.id === "search" || current.id === "details";

  return (
    <>
      <section className="inner-hero">
        <div className="container inner-hero-box">
          <h1 className="page-title">Calm tools for every step.</h1>
          <p className="page-lead">
            Browse public BOP inmate records, save contacts locally, track requests, and prepare for video visits.
          </p>
          <a
            href={app.url}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-pill-accent btn-lg"
          >
            <AppleIcon size={17} />
            <span>Download on App Store</span>
          </a>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="tabs-card">
            <div className="tabs-bar" role="tablist" aria-label="App screens">
              {appTabs.map((tab) => {
                const selected = tab.id === current.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    role="tab"
                    aria-selected={selected}
                    className={selected ? "tab-pill tab-pill-active" : "tab-pill"}
                    onClick={() => setActiveId(tab.id)}
                  >
                    {tab.label}
                  </button>
                );
              })}
            </div>

            <div className="tabs-stage" role="tabpanel">
              <div className="tabs-copy">
                <h2 className="tabs-title">{current.title}</h2>
                <p className="tabs-body">{current.body}</p>
              </div>
              <div className="tabs-canvas">
                {isMockup ? (
                  <img
                    key={current.id}
                    src={img(current.image)}
                    alt={current.alt}
                    className="tab-phone-mockup"
                    width={260}
                    height={563}
                  />
                ) : (
                  <div key={current.id} className="tab-phone-bezel phone-bezel">
                    <img
                      src={img(current.image)}
                      alt={current.alt}
                      className="phone-bezel-img"
                      width={244}
                      height={529}
                    />
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
