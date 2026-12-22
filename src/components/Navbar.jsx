import { useState } from "react";
import { NavLink } from "react-router-dom";

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const toggleMenu = () => setMenuOpen((prev) => !prev);
  const closeMenu = () => setMenuOpen(false);

  return (
    <header className="navbar">
      <div className="navbar-content">
        <NavLink to="/" className="navbar-brand" onClick={closeMenu}>
          <span className="navbar-dot" />
          React Open Source
        </NavLink>

        <nav className="navbar-links">
          <NavLink
            to="/"
            end
            className={({ isActive }) =>
              isActive ? "navbar-link active" : "navbar-link"
            }
          >
            Home
          </NavLink>

          <a
            href="https://github.com/Vikram-sardiwal/react-open-source/issues"
            className="navbar-link"
            target="_blank"
            rel="noopener noreferrer"
          >
            Issues
          </a>

          <a
            href="https://github.com/Vikram-sardiwal/react-open-source/blob/main/CONTRIBUTING.md"
            className="navbar-link"
            target="_blank"
            rel="noopener noreferrer"
          >
            Contributing
          </a>

          <a
            href="https://github.com/Vikram-sardiwal/react-open-source"
            className="navbar-link"
            target="_blank"
            rel="noopener noreferrer"
          >
            GitHub
          </a>
        </nav>

        <button
          className="navbar-hamburger"
          onClick={toggleMenu}
          aria-label="Toggle navigation menu"
          aria-expanded={menuOpen}
          aria-controls="mobile-navigation"
        >
          <span className={`hamburger-line ${menuOpen ? "open" : ""}`} />
          <span className={`hamburger-line ${menuOpen ? "open" : ""}`} />
          <span className={`hamburger-line ${menuOpen ? "open" : ""}`} />
        </button>
      </div>

      {menuOpen && (
        <nav id="mobile-navigation"
             className="navbar-mobile-menu"
             aria-label="Mobile navigation">
              
          <NavLink
            to="/"
            end
            className={({ isActive }) =>
              isActive ? "mobile-link active" : "mobile-link"
            }
            onClick={closeMenu}
          >
            Home
          </NavLink>

          <a
            href="https://github.com/Vikram-sardiwal/react-open-source/issues"
            className="mobile-link"
            target="_blank"
            rel="noopener noreferrer"
            onClick={closeMenu}
          >
            Issues
          </a>

          <a
            href="https://github.com/Vikram-sardiwal/react-open-source/blob/main/CONTRIBUTING.md"
            className="mobile-link"
            target="_blank"
            rel="noopener noreferrer"
            onClick={closeMenu}
          >
            Contributing
          </a>

          <a
            href="https://github.com/Vikram-sardiwal/react-open-source"
            className="mobile-link"
            target="_blank"
            rel="noopener noreferrer"
            onClick={closeMenu}
          >
            GitHub
          </a>
        </nav>
      )}
    </header>
  );
}

export default Navbar;