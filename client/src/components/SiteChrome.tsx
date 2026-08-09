/* Stitch reference fidelity: shared dark header/footer, Playfair wordmark, compact navigation, and gold editorial ornament. */

import { Link } from "wouter";
import { assets } from "@/lib/assets";
import { useEffect, useState } from "react";

export const navItems = [
  { label: "Home", href: "/", key: "home" },
  { label: "Rooms", href: "/rooms", key: "rooms" },
  { label: "Restaurant & Bar", href: "/restaurant-and-bar", key: "dining" },
  { label: "Weddings & Events", href: "/weddings-and-events", key: "events" },
  { label: "Services", href: "/services", key: "services" },
  { label: "Contacts", href: "/contact", key: "contact" },
];

export function MaterialIcon({ name, className = "" }: { name: string; className?: string }) {
  return (
    <span aria-hidden="true" className={`material-symbols-outlined ${className}`}>
      {name}
    </span>
  );
}

export function SiteHeader({ active }: { active?: string }) {
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    if (!menuOpen) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setMenuOpen(false);
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [menuOpen]);

  const closeMenu = () => setMenuOpen(false);

  return (
    <header className="site-header">
      <div className="site-header__inner">
        <Link href="/" className="brand-lockup" aria-label="B. Pipples Suites home">
          <img className="brand-lockup__mark" src={assets.logo} alt="B. Pipples Suites logo" />
          <span className="brand-lockup__name">
            B. Pipples
            <br />
            Suites
          </span>
        </Link>

        <nav className="site-nav" aria-label="Primary navigation">
          {navItems.map((item) => (
            <Link
              key={item.key}
              href={item.href}
              className={`site-nav__link ${active === item.key ? "is-active" : ""}`}
              aria-current={active === item.key ? "page" : undefined}
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="site-header__actions">
          <Link href="/contact" className="button button--gold button--small">
            Book Now
          </Link>
          <button type="button" className="account-button" aria-label="Account">
            <MaterialIcon name="person" />
          </button>
          <button
            type="button"
            className="mobile-menu-toggle"
            aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
            aria-expanded={menuOpen}
            aria-controls="mobile-navigation-panel"
            onClick={() => setMenuOpen((open) => !open)}
          >
            <MaterialIcon name={menuOpen ? "close" : "menu"} />
          </button>
        </div>
      </div>

      <aside
        id="mobile-navigation-panel"
        className={`mobile-nav-panel ${menuOpen ? "is-open" : ""}`}
        aria-hidden={!menuOpen}
        aria-label="Mobile navigation"
      >
        <button type="button" className="mobile-nav-panel__scrim" aria-label="Close navigation menu" onClick={closeMenu} tabIndex={menuOpen ? 0 : -1} />
        <div className="mobile-nav-panel__content">
          <div className="mobile-nav-panel__heading">
            <span className="eyebrow eyebrow--gold">B. Pipples Suites</span>
            <button type="button" className="mobile-nav-panel__close" aria-label="Close navigation menu" onClick={closeMenu} tabIndex={menuOpen ? 0 : -1}>
              <MaterialIcon name="close" />
            </button>
          </div>
          <nav className="mobile-nav-panel__links" aria-label="Mobile primary navigation">
            {navItems.map((item) => (
              <Link
                key={item.key}
                href={item.href}
                className={`mobile-nav-panel__link ${active === item.key ? "is-active" : ""}`}
                aria-current={active === item.key ? "page" : undefined}
                onClick={closeMenu}
                tabIndex={menuOpen ? 0 : -1}
              >
                <span>{item.label}</span>
                <MaterialIcon name="arrow_forward" />
              </Link>
            ))}
          </nav>
          <Link href="/contact" className="button button--gold mobile-nav-panel__cta" onClick={closeMenu} tabIndex={menuOpen ? 0 : -1}>
            Book Now
          </Link>
        </div>
      </aside>
    </header>
  );
}

export function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="site-footer__main content-container">
        <div className="site-footer__brand">
          <Link href="/" className="footer-brand-lockup" aria-label="B. Pipples Suites home">
            <img src={assets.logo} alt="" className="footer-brand-lockup__mark" />
            <span className="footer-brand-lockup__name">B. Pipples Suites</span>
          </Link>
          <p>An urban sanctuary of serenity and high-end hospitality in the heart of Mowe.</p>
        </div>

        <div className="site-footer__contact">
          <p className="eyebrow eyebrow--gold">Contact Information</p>
          <div className="footer-contact-list">
            <div className="footer-contact-item">
              <MaterialIcon name="location_on" />
              <span>KM 4, Mowe Ofada Road, opposite the Assembly Hall of Jehovah’s Witnesses, Mowe, Ogun State, Nigeria</span>
            </div>
            <div className="footer-contact-item">
              <MaterialIcon name="call" />
              <a href="tel:+2347025004874">+234 702 500 4874</a>
            </div>
            <div className="footer-contact-item">
              <MaterialIcon name="chat" />
              <a href="https://wa.me/2347025004875">WhatsApp: +234 702 500 4875</a>
            </div>
            <div className="footer-contact-item">
              <MaterialIcon name="mail" />
              <a href="mailto:reservations@bpipplessuites.com">reservations@bpipplessuites.com</a>
            </div>
          </div>
        </div>
      </div>
      <div className="site-footer__bottom">
        <span>© 2024 B. Pipples Suites. Designed for excellence.</span>
      </div>
    </footer>
  );
}

export function SitePage({ active, children }: { active?: string; children: React.ReactNode }) {
  return (
    <div className="site-shell">
      <SiteHeader active={active} />
      <main className="page-main">{children}</main>
      <SiteFooter />
    </div>
  );
}

export function SectionDivider({ className = "" }: { className?: string }) {
  return (
    <div className={`ornamental-divider ${className}`} aria-hidden="true">
      <span />
      <b />
      <span />
    </div>
  );
}

export function SectionKicker({ children, centered = false }: { children: React.ReactNode; centered?: boolean }) {
  return <span className={`eyebrow eyebrow--gold ${centered ? "eyebrow--centered" : ""}`}>{children}</span>;
}

export function ArrowLink({ href, children }: { href: string; children: React.ReactNode }) {
  return (
    <Link href={href} className="text-link">
      {children}
      <MaterialIcon name="arrow_forward" />
    </Link>
  );
}
