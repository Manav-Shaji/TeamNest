import { Link } from "react-router-dom";

function Footer() {
  return (
    <footer className="site-footer">
      <div className="footer-brand">
        <Link className="brand" to="/">
          <span className="brand-mark">T</span>
          <span>
            <strong>TeamNest</strong>
          </span>
        </Link>
        <span>Your people, in one place.</span>
      </div>
      <nav className="footer-links" aria-label="Footer navigation">
        <Link to="/">Directory</Link>
        <Link to="/favorites">Favorites</Link>
        <Link to="/profile">Profile</Link>
      </nav>
      <span className="footer-copyright">© 2026 TeamNest</span>
    </footer>
  );
}

export default Footer;
