import { Link } from "react-router-dom";

function NotFound() {
  return (
    <main className="page-shell">
      <section className="empty-state">
        <p>404</p>
        <h2>Page not found</h2>
        <p>The page you are looking for does not exist.</p>
        <Link className="primary-button" to="/">
          Return to directory
        </Link>
      </section>
    </main>
  );
}

export default NotFound;
