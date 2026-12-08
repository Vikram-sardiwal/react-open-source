import { useState } from "react";
import { NavLink } from "react-router-dom";

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  const closeMenu = () => setMenuOpen(false);

  const navItems = [
    {
      label: "Home",
      to: "/",
      internal: true,
    },
    {
      label: "Issues",
      href: "https://github.com/Vikram-sardiwal/react-open-source/issues",
    },
    {
      label: "Contributing",
      href: "https://github.com/Vikram-sardiwal/react-open-source/blob/main/CONTRIBUTING.md",
    },
    {
      label: "GitHub",
      href: "https://github.com/Vikram-sardiwal/react-open-source",
    },
  ];

  return (
    <header className="navbar">
      <div className="navbar-container">
        <div className="navbar-content">

          {/* Brand */}
          <NavLink
            to="/"
            className="navbar-brand"
            onClick={closeMenu}
          >
            <span className="brand-icon">
              <span className="brand-dot" />
            </span>

            <span className="brand-text">
              React <span>Open Source</span>
            </span>
          </NavLink>

          {/* Desktop Navigation */}
          <nav className="navbar-links">
            {navItems.map((item) =>
              item.internal ? (
                <NavLink
                  key={item.label}
                  to={item.to}
                  end
                  className={({ isActive }) =>
                    `navbar-link ${isActive ? "active" : ""}`
                  }
                >
                  {item.label}
                </NavLink>
              ) : (
                <a
                  key={item.label}
                  href={item.href}
                  className="navbar-link"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  {item.label}
                  {item.label === "GitHub" && (
                    <span className="external-icon">↗</span>
                  )}
                </a>
              )
            )}
          </nav>

          {/* GitHub Button */}
          <div className="navbar-actions">
            <a
              href="https://github.com/Vikram-sardiwal/react-open-source"
              target="_blank"
              rel="noopener noreferrer"
              className="github-button"
            >
              <svg
                viewBox="0 0 24 24"
                className="github-icon"
                aria-hidden="true"
              >
                <path
                  fill="currentColor"
                  d="M12 .9a11.1 11.1 0 0 0-3.51 21.63c.56.1.76-.24.76-.54v-2.08c-3.1.67-3.76-1.32-3.76-1.32-.5-1.28-1.23-1.62-1.23-1.62-1.01-.69.08-.68.08-.68 1.12.08 1.7 1.15 1.7 1.15.99 1.7 2.6 1.21 3.23.93.1-.72.39-1.21.71-1.49-2.48-.28-5.09-1.24-5.09-5.53 0-1.22.44-2.22 1.15-3-.12-.28-.5-1.42.11-2.96 0 0 .94-.3 3.05 1.14a10.6 10.6 0 0 1 5.55 0c2.11-1.44 3.04-1.14 3.04-1.14.61 1.54.23 2.68.12 2.96.71.78 1.14 1.78 1.14 3 0 4.3-2.61 5.24-5.1 5.52.4.35.75 1.02.75 2.06v3.06c0 .3.2.65.77.54A11.1 11.1 0 0 0 12 .9Z"
                />
              </svg>

              <span>Star on GitHub</span>
            </a>
          </div>

          {/* Mobile Hamburger */}
          <button
            className={`navbar-hamburger ${menuOpen ? "is-open" : ""}`}
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            aria-expanded={menuOpen}
            aria-controls="mobile-navigation"
            type="button"
          >
            <span />
            <span />
            <span />
          </button>
        </div>

        {/* Mobile Navigation */}
        <nav
          id="mobile-navigation"
          className={`navbar-mobile-menu ${menuOpen ? "show" : ""}`}
          aria-hidden={!menuOpen}
          inert={!menuOpen}
        >
          {navItems.map((item) =>
            item.internal ? (
              <NavLink
                key={item.label}
                to={item.to}
                end
                className={({ isActive }) =>
                  `mobile-link ${isActive ? "active" : ""}`
                }
                onClick={closeMenu}
              >
                {item.label}
                <span>↗</span>
              </NavLink>
            ) : (
              <a
                key={item.label}
                href={item.href}
                className="mobile-link"
                target="_blank"
                rel="noopener noreferrer"
                onClick={closeMenu}
              >
                {item.label}
                <span>↗</span>
              </a>
            )
          )}

          <a
            href="https://github.com/Vikram-sardiwal/react-open-source"
            target="_blank"
            rel="noopener noreferrer"
            className="mobile-github-button"
            onClick={closeMenu}
          >
            ⭐ Star this project on GitHub
          </a>
        </nav>
      </div>
    </header>
  );
}

export default Navbar;
