
import { useState } from "react";
import { Link, NavLink } from "react-router-dom";
import {
  Globe2,
  Menu,
  X,
  Sprout,
  ScanLine,
  MessageCircle,
  History,
  Info,
} from "lucide-react";

import { useLanguage } from "../../context/LanguageContext";

const LOGO = "/images/cropveyra-logo.webp";

export default function Navbar() {
  const { language, toggleLanguage } = useLanguage();
  const [menuOpen, setMenuOpen] = useState(false);

  const bn = language === "bn";

  const links = [
    {
      to: "/",
      label: bn ? "হোম" : "Home",
      icon: Sprout,
    },
    {
      to: "/detect",
      label: bn ? "রোগ শনাক্তকরণ" : "Detection",
      icon: ScanLine,
    },
    {
      to: "/assistant",
      label: bn ? "এআই সহকারী" : "AI Assistant",
      icon: MessageCircle,
    },
    {
      to: "/history",
      label: bn ? "ইতিহাস" : "History",
      icon: History,
    },
    {
      to: "/about",
      label: bn ? "আমাদের সম্পর্কে" : "About",
      icon: Info,
    },
  ];

  const closeMenu = () => setMenuOpen(false);

  return (
    <header className="cv-header">
      <div className="cv-nav-container">

        {/* BRAND LOGO */}

        <Link
          to="/"
          className="cv-brand"
          onClick={closeMenu}
        >
          <span className="cv-brand-icon">
            <img
              src={LOGO}
              alt="CropVeyra Leaf Logo"
              style={{
                width: "100%",
                height: "100%",
                objectFit: "contain",
                display: "block",
              }}
            />
          </span>

          <span className="cv-brand-text">
            CropVeyra <span>AI</span>
          </span>
        </Link>

        {/* NAVIGATION LINKS */}

        <nav
          className={`cv-nav-links ${
            menuOpen ? "cv-nav-open" : ""
          }`}
        >
          {links.map((item) => {
            const Icon = item.icon;

            return (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.to === "/"}
                onClick={closeMenu}
                className={({ isActive }) =>
                  `cv-nav-link ${
                    isActive ? "cv-nav-active" : ""
                  }`
                }
              >
                <Icon size={17} />
                <span>{item.label}</span>
              </NavLink>
            );
          })}

          {/* MOBILE LANGUAGE BUTTON */}

          <button
            type="button"
            className="cv-mobile-language"
            onClick={() => {
              toggleLanguage();
              closeMenu();
            }}
          >
            <Globe2 size={17} />
            {bn ? "English" : "বাংলা"}
          </button>
        </nav>

        {/* NAVIGATION ACTIONS */}

        <div className="cv-nav-actions">

          <button
            type="button"
            className="cv-language-button"
            onClick={toggleLanguage}
            aria-label="Change language"
          >
            <Globe2 size={18} />
            {bn ? "বাংলা" : "EN"}
          </button>

          <Link
            to="/detect"
            className="cv-nav-start"
          >
            {bn ? "শুরু করুন" : "Get Started"}
          </Link>

          {/* MOBILE MENU */}

          <button
            type="button"
            className="cv-menu-button"
            onClick={() =>
              setMenuOpen((previous) => !previous)
            }
            aria-label="Toggle navigation menu"
            aria-expanded={menuOpen}
          >
            {menuOpen ? (
              <X size={23} />
            ) : (
              <Menu size={23} />
            )}
          </button>

        </div>
      </div>
    </header>
  );
}
