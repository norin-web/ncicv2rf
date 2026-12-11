import { Link } from "react-router";

export default function NotFound() {
  return (
    <section className="notfound-section">
      <div className="container">
        <div className="notfound-card">
          <div className="notfound-code">404</div>
          <h1 className="notfound-title">Page not found</h1>
          <p className="notfound-body">
            The page you requested does not exist or may have moved.
          </p>
          <Link to="/" className="btn-pill-accent btn-lg">
            Back Home
          </Link>
        </div>
      </div>
    </section>
  );
}
