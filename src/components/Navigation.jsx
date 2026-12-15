"use client";

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';

const internalLinks = [
  { href: '/', label: 'Home', exact: true },
  { href: '/reading', label: 'Reading' },
  { href: '/writing', label: 'Writing' },
  { href: '/deep-dive', label: 'Deep Dives' },
];

const externalLinks = [
  { href: 'https://x.com/amarjeet_076', label: 'Twitter' },
  { href: 'https://www.linkedin.com/in/amarjeetsingh461/', label: 'LinkedIn' },
  { href: 'https://github.com/amarjeetsingh146', label: 'GitHub' },
];

export default function Navigation({ children }) {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    setIsMenuOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (!isMenuOpen) return undefined;

    const closeOnEscape = (event) => {
      if (event.key === 'Escape') setIsMenuOpen(false);
    };

    window.addEventListener('keydown', closeOnEscape);
    return () => window.removeEventListener('keydown', closeOnEscape);
  }, [isMenuOpen]);

  const isActive = ({ href, exact }) =>
    exact ? pathname === href : pathname.startsWith(href);

  const renderInternalLinks = (className = '', items = internalLinks) =>
    items.map((item) => (
      <Link
        key={item.href}
        href={item.href}
        className={`site-nav-link ${isActive(item) ? 'is-active' : ''} ${className}`}
        onClick={() => setIsMenuOpen(false)}
      >
        {item.label}
      </Link>
    ));

  const renderExternalLinks = (className = '') =>
    externalLinks.map(({ href, label }) => (
      <a
        key={href}
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        className={`site-nav-link ${className}`}
      >
        {label}
      </a>
    ));

  return (
    <>
      <header className="mobile-header">
        <nav className="mobile-header-inner" aria-label="Primary navigation">
          <div className="mobile-primary-links">
            {renderInternalLinks('', internalLinks.slice(0, 3))}
          </div>
          <button
            type="button"
            className="mobile-menu-button"
            onClick={() => setIsMenuOpen((open) => !open)}
            aria-label="Toggle navigation menu"
            aria-expanded={isMenuOpen}
            aria-controls="mobile-navigation-menu"
          >
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" aria-hidden="true">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16M4 18h16" />
            </svg>
          </button>
        </nav>
      </header>

      {isMenuOpen && (
        <>
          <button
            type="button"
            className="mobile-menu-dismiss"
            onClick={() => setIsMenuOpen(false)}
            aria-label="Close navigation menu"
          />
          <nav id="mobile-navigation-menu" className="mobile-menu" aria-label="More navigation">
            <section className="mobile-menu-group">
              <h2>NAVIGATION</h2>
              <div className="mobile-menu-links">{renderInternalLinks()}</div>
            </section>
            <section className="mobile-menu-group">
              <h2>FIND ME ON</h2>
              <div className="mobile-menu-links">{renderExternalLinks()}</div>
            </section>
          </nav>
        </>
      )}

      <div className="site-shell">
        <div className="desktop-top-bar" aria-hidden="true" />

        <aside className="desktop-sidebar" aria-label="Site navigation">
          <div className="desktop-sidebar-group">
            <p className="desktop-sidebar-label">NAVIGATION</p>
            {renderInternalLinks()}
          </div>
          <div className="desktop-sidebar-group">
            <p className="desktop-sidebar-label">FIND ME ON</p>
            {renderExternalLinks()}
          </div>
        </aside>

        <div className="site-content">{children}</div>
      </div>
    </>
  );
}
