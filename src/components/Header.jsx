import { useRef, useState } from "react";
import { RxCross2, RxHamburgerMenu } from "react-icons/rx";

const navLinks = [
  { href: "#home", label: "Home" },
  { href: "#about", label: "About Me" },
  { href: "#projects", label: "My Projects" },
  { href: "#contact", label: "Contact" },
];

export default function Header({ onProjectPage = false }) {
  const homePath = onProjectPage ? window.location.pathname : "";
  const [isNavOpen, setIsNavOpen] = useState(false);
  const toggleRef = useRef(null);

  function handleKeyDown(event) {
    if (event.key === "Escape" && isNavOpen) {
      setIsNavOpen(false);
      toggleRef.current?.focus();
    }
  }

  return (
    <header
      className={`site-header${isNavOpen ? " nav-open" : ""}`}
      onKeyDown={handleKeyDown}
    >
      <a href={`${homePath}#home`} className="logo" onClick={() => setIsNavOpen(false)}>
        SAMUEL SARFO<span aria-hidden="true">.</span>
      </a>

      <button
        ref={toggleRef}
        type="button"
        className="nav-toggle"
        aria-label={isNavOpen ? "Close navigation" : "Open navigation"}
        aria-expanded={isNavOpen}
        aria-controls="portfolio-navigation"
        onClick={() => setIsNavOpen((open) => !open)}
      >
        {isNavOpen ? (
          <RxCross2 aria-hidden="true" />
        ) : (
          <RxHamburgerMenu aria-hidden="true" />
        )}
      </button>

      <nav id="portfolio-navigation" className="nav" aria-label="Main navigation">
        <ul className="nav_list">
          {navLinks.map(({ href, label }) => (
            <li key={href} className="nav_item">
              <a
                href={`${homePath}${href}`}
                className="nav_link"
                onClick={() => setIsNavOpen(false)}
              >
                {label}
              </a>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  );
}
