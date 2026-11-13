import { useState } from "react";
import { Link, NavLink } from "react-router-dom";
import "./Header.css";

const navItems = [
  { name: "होम",        path: "/" },
  { name: "राजनीति",   path: "/category/politics" },
  { name: "क्राइम",    path: "/category/crime" },
  { name: "बिजनेस",   path: "/category/business" },
  { name: "मनोरंजन",  path: "/category/entertainment" },
  { name: "खेल",       path: "/category/sports" },
  { name: "टेक",       path: "/category/tech" },
  { name: "लाइफस्टाइल", path: "/category/lifestyle" },
  { name: "राष्ट्रीय", path: "/category/india" },
  { name: "विदेश",    path: "/category/world" },
  { name: "वीडियो",   path: "/category/video" },
];

function IconSearch() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none"
      stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="11" cy="11" r="8" />
      <line x1="21" y1="21" x2="16.65" y2="16.65" />
    </svg>
  );
}

function IconUser() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none"
      stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
      <circle cx="12" cy="7" r="4" />
    </svg>
  );
}

function IconMenu() {
  return (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none"
      stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <line x1="3" y1="6"  x2="21" y2="6"  />
      <line x1="3" y1="12" x2="21" y2="12" />
      <line x1="3" y1="18" x2="21" y2="18" />
    </svg>
  );
}

function IconClose() {
  return (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none"
      stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <line x1="18" y1="6"  x2="6"  y2="18" />
      <line x1="6"  y1="6"  x2="18" y2="18" />
    </svg>
  );
}

function Header() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="site-header">

      {/* ── TOP BAR ─────────────────────────────────── */}
      <div className="header-top">
        <div className="container header-top-inner">

          {/* Hamburger (mobile) */}
          <button
            className="header-hamburger"
            aria-label="Menu"
            onClick={() => setMenuOpen(!menuOpen)}
          >
            {menuOpen ? <IconClose /> : <IconMenu />}
          </button>

          {/* Logo */}
          <Link to="/" className="header-logo">
            <img
              src="/images/circle-logo.png"
              alt="Truth Pinch"
              className="header-logo-mark"
            />
            <div className="header-logo-text">
              <span className="logo-name">TRUTH PINCH</span>
              <span className="logo-tagline">निर्भीक निष्पक्ष विश्वसनीय</span>
            </div>
          </Link>

          {/* Right actions */}
          <div className="header-actions">
            <button className="header-icon-btn" aria-label="Search">
              <IconSearch />
            </button>
            <button className="header-icon-btn" aria-label="Account">
              <IconUser />
            </button>
            <Link to="/subscribe" className="header-subscribe-btn">
              सब्सक्राइब
            </Link>
          </div>

        </div>
      </div>

      {/* ── NAV BAR ─────────────────────────────────── */}
      <nav className={`header-nav ${menuOpen ? "header-nav--open" : ""}`}>
        <div className="container header-nav-inner">
          {navItems.map((item) => (
            <NavLink
              key={item.path}
              to={item.path}
              end={item.path === "/"}
              className={({ isActive }) =>
                `header-nav-link${isActive ? " header-nav-link--active" : ""}`
              }
              onClick={() => setMenuOpen(false)}
            >
              {item.name}
            </NavLink>
          ))}
        </div>
      </nav>

    </header>
  );
}

export default Header;
