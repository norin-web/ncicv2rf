import { FormEvent, useState } from "react";
import { app, site } from "../content/site";
import AppleIcon from "../components/AppleIcon";

const topics = [
  "Inmate search",
  "Video visits",
  "Privacy request",
  "General feedback",
] as const;

export default function Contact() {
  const [name, setName] = useState("");
  const [topic, setTopic] = useState<string>(topics[0]);
  const [message, setMessage] = useState("");

  function handleSubmit(e: FormEvent) {
    e.preventDefault();
    const subject = encodeURIComponent(`${site.brand} Support: ${topic}`);
    const lines = [
      name ? `Name: ${name}` : "",
      `Topic: ${topic}`,
      "",
      message,
    ].filter((l, idx) => l !== "" || idx === 2);
    const body = encodeURIComponent(lines.join("\n"));
    window.location.href = `mailto:${site.email}?subject=${subject}&body=${body}`;
  }

  return (
    <>
      <section className="inner-hero">
        <div className="container inner-hero-box">
          <h1 className="page-title">Get in touch.</h1>
          <p className="page-lead">
            Write directly to{" "}
            <a href={`mailto:${site.email}`} className="inline-link">
              {site.email}
            </a>{" "}
            or compose a message below.
          </p>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <form className="contact-single-card" onSubmit={handleSubmit}>
            <div className="field">
              <span className="field-label">Topic</span>
              <div className="topic-row" role="group" aria-label="Select topic">
                {topics.map((item) => (
                  <button
                    key={item}
                    type="button"
                    className={topic === item ? "tab-pill tab-pill-active" : "tab-pill"}
                    onClick={() => setTopic(item)}
                  >
                    {item}
                  </button>
                ))}
              </div>
            </div>

            <label className="field">
              <span className="field-label">Your name</span>
              <input
                type="text"
                className="field-input"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Jordan"
              />
            </label>

            <label className="field">
              <span className="field-label">Message</span>
              <textarea
                className="field-input field-textarea"
                rows={5}
                required
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="How can we help?"
              />
            </label>

            <div className="contact-actions">
              <button type="submit" className="btn-pill-accent btn-lg">
                Send message
              </button>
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
          </form>
        </div>
      </section>
    </>
  );
}
