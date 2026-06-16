'use client';
import { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';

const navLinks = [
  { href: '/', label: 'Home' },
  { href: '/about', label: 'About' },
  { href: '/for-patients', label: 'For Patients' },
  { href: '/for-doctors', label: 'For Doctors' },
  { href: '/radiology-learning', label: 'Radiology Learning' },
  { href: '/structured-reporting', label: 'Structured Reporting' },
  { href: '/articles', label: 'Articles' },
  { href: '/contact', label: 'Contact' },
];

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => { setMenuOpen(false); }, [pathname]);

  return (
    <>
      <style>{`
        .header {
          position: sticky;
          top: 0;
          z-index: 100;
          background: rgba(26,43,69,0.97);
          backdrop-filter: blur(8px);
          border-bottom: 1px solid rgba(168,135,74,0.2);
          transition: box-shadow 0.2s;
        }
        .header.scrolled { box-shadow: 0 2px 20px rgba(0,0,0,0.2); }
        .header-inner {
          max-width: 1100px;
          margin: 0 auto;
          padding: 0 1.5rem;
          display: flex;
          align-items: center;
          justify-content: space-between;
          height: 64px;
        }
        .logo {
          display: flex;
          flex-direction: column;
          text-decoration: none;
          line-height: 1.2;
        }
        .logo-name {
          font-family: 'Playfair Display', Georgia, serif;
          font-size: 1.05rem;
          font-weight: 600;
          color: white;
          letter-spacing: -0.01em;
        }
        .logo-title {
          font-size: 0.7rem;
          font-weight: 400;
          color: rgba(201,169,110,0.85);
          letter-spacing: 0.06em;
          text-transform: uppercase;
        }
        .nav {
          display: flex;
          align-items: center;
          gap: 0.25rem;
        }
        .nav a {
          font-size: 0.8rem;
          font-weight: 500;
          color: rgba(255,255,255,0.78);
          padding: 0.4rem 0.6rem;
          border-radius: 4px;
          letter-spacing: 0.01em;
          transition: color 0.15s, background 0.15s;
          text-decoration: none;
          white-space: nowrap;
        }
        .nav a:hover { color: white; background: rgba(255,255,255,0.08); }
        .nav a.active { color: #C9A96E; }
        .hamburger {
          display: none;
          flex-direction: column;
          gap: 5px;
          background: none;
          border: none;
          cursor: pointer;
          padding: 0.4rem;
        }
        .hamburger span {
          display: block;
          width: 22px;
          height: 2px;
          background: white;
          border-radius: 2px;
          transition: transform 0.2s, opacity 0.2s;
        }
        .mobile-menu {
          display: none;
          position: fixed;
          top: 64px;
          left: 0;
          right: 0;
          bottom: 0;
          background: rgba(26,43,69,0.98);
          padding: 1.5rem;
          z-index: 99;
          overflow-y: auto;
        }
        .mobile-menu.open { display: flex; flex-direction: column; gap: 0.25rem; }
        .mobile-menu a {
          font-size: 1.05rem;
          font-weight: 500;
          color: rgba(255,255,255,0.82);
          padding: 0.9rem 0.5rem;
          border-bottom: 1px solid rgba(255,255,255,0.08);
          text-decoration: none;
          display: block;
          transition: color 0.15s;
        }
        .mobile-menu a:hover, .mobile-menu a.active { color: #C9A96E; }
        @media (max-width: 900px) {
          .nav { display: none; }
          .hamburger { display: flex; }
        }
      `}</style>
      <header className={`header${scrolled ? ' scrolled' : ''}`} role="banner">
        <div className="header-inner">
          <Link href="/" className="logo" aria-label="Dr Dhaval Kulkarni – Home">
            <span className="logo-name">Dr Dhaval Kulkarni</span>
            <span className="logo-title">MD Radiodiagnosis · KIMS Hospitals, Bangalore</span>
          </Link>
          <nav className="nav" aria-label="Main navigation">
            {navLinks.map(l => (
              <Link
                key={l.href}
                href={l.href}
                className={pathname === l.href || (l.href !== '/' && pathname.startsWith(l.href)) ? 'active' : ''}
              >
                {l.label}
              </Link>
            ))}
          </nav>
          <button
            className="hamburger"
            aria-label={menuOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen(m => !m)}
          >
            <span style={{ transform: menuOpen ? 'rotate(45deg) translateY(7px)' : 'none' }} />
            <span style={{ opacity: menuOpen ? 0 : 1 }} />
            <span style={{ transform: menuOpen ? 'rotate(-45deg) translateY(-7px)' : 'none' }} />
          </button>
        </div>
      </header>
      <nav className={`mobile-menu${menuOpen ? ' open' : ''}`} aria-label="Mobile navigation">
        {navLinks.map(l => (
          <Link
            key={l.href}
            href={l.href}
            className={pathname === l.href || (l.href !== '/' && pathname.startsWith(l.href)) ? 'active' : ''}
          >
            {l.label}
          </Link>
        ))}
      </nav>
    </>
  );
}
