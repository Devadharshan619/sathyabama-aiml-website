
import { useState } from "react";
import {
  Menu,
  X,
  Search,
  ChevronDown,
  GraduationCap,
  Globe,
  Phone,
} from "lucide-react";

const navItems = [
  { label: "Home", href: "#home" },
  { label: "About Us", href: "#about" },
  { label: "Academics", href: "#academics", dropdown: true },
  { label: "Research", href: "#research" },
  { label: "Facilities", href: "#facilities" },
  { label: "Achievements", href: "#achievements" },
  { label: "Events", href: "#events" },
  { label: "Contact", href: "#contact" },
];

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);

  return (
    <header className="site-header">
      <div className="top-bar">
        <div className="header-container top-bar-inner">
          <div className="top-bar-left">
            <span><Phone size={13} /> Chennai, Tamil Nadu</span>
            <span><GraduationCap size={14} /> School of Computing</span>
          </div>

          <div className="top-bar-right">
            <a href="#academics">Admissions</a>
            <a href="#contact">Contact Us</a>
            <a href="#about"><Globe size={13} /> University</a>
          </div>
        </div>
      </div>

      <div className="brand-row">
        <div className="header-container brand-inner">
          <a href="#home" className="university-brand">
            <div className="brand-symbol">S</div>
            <div className="brand-name">
              <strong>SATHYABAMA</strong>
              <span>INSTITUTE OF SCIENCE AND TECHNOLOGY</span>
              <small>DEEMED TO BE UNIVERSITY</small>
            </div>
          </a>

          <div className="department-name">
            <span>SCHOOL OF COMPUTING</span>
            <strong>Department of Computer Science and Engineering</strong>
            <small>Artificial Intelligence & Machine Learning</small>
          </div>

          <button
            className="search-button"
            onClick={() => setSearchOpen(!searchOpen)}
            aria-label="Toggle search"
          >
            <Search size={21} />
          </button>

          <button
            className="mobile-menu-button"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="Toggle navigation"
          >
            {menuOpen ? <X size={25} /> : <Menu size={25} />}
          </button>
        </div>

        {searchOpen && (
          <div className="search-panel">
            <input
              type="search"
              placeholder="Search department website..."
              aria-label="Search department website"
            />
            <button onClick={() => setSearchOpen(false)}>Close</button>
          </div>
        )}
      </div>

      <nav className={`main-navigation ${menuOpen ? "nav-open" : ""}`}>
        <div className="header-container nav-inner">
          {navItems.map((item) => (
            <a
              href={item.href}
              key={item.label}
              className="nav-link"
              onClick={() => setMenuOpen(false)}
            >
              {item.label}
              {item.dropdown && <ChevronDown size={14} />}
            </a>
          ))}
        </div>
      </nav>
    </header>
  );
}
