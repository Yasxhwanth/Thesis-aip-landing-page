'use client';
import Link from 'next/link';
import { useState, useEffect } from 'react';
import { usePathname } from 'next/navigation';
import Logo from './Logo';
import styles from './Header.module.css';

const NAV = [
  { label: 'ONTOLOGY', href: '#ontology' },
  { label: 'PILLARS',  href: '#pillars' },
  { label: 'CONCEPTS', href: '#concepts' },
  { label: 'INDUSTRIES', href: '/industries' },
  { label: 'SPECS',    href: '#specs' },
];

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 30);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const getHref = (href: string) => {
    if (href.startsWith('#') && pathname !== '/') {
      return `/${href}`;
    }
    return href;
  };

  return (
    <header className={`${styles.header} ${scrolled ? styles.scrolled : ''}`}>
      <div className={styles.inner}>
        {/* Logo */}
        <Link href="/" className={styles.logo}>
          <Logo size={20} className={styles.logoMark} />
          <span className={styles.logoText}>THESIS AIP</span>
          <span className={styles.logoVer}>{"// IN DEVELOPMENT"}</span>
        </Link>

        {/* Desktop Nav */}
        <nav className={styles.nav} aria-label="Main navigation">
          {NAV.map(n => (
            <Link key={n.label} href={getHref(n.href)} className={styles.navLink}>
              {n.label}
            </Link>
          ))}
        </nav>

        {/* Right side controls */}
        <div className={styles.actions}>
          <a href="#request" className="btn btn-sm btn-ghost">JOIN THE WAITLIST ↗</a>
        </div>

        {/* Mobile hamburger */}
        <button
          className={styles.hamburger}
          onClick={() => setMenuOpen(p => !p)}
          aria-label="Toggle menu"
        >
          <span /><span /><span />
        </button>
      </div>

      {/* Mobile menu */}
      {menuOpen && (
        <nav className={styles.mobileMenu}>
          {NAV.map(n => (
            <Link key={n.label} href={getHref(n.href)} className={styles.mobileLink}
               onClick={() => setMenuOpen(false)}>
              {n.label}
            </Link>
          ))}
          <Link href={getHref('#request')} className={styles.mobileLink} onClick={() => setMenuOpen(false)}>
            JOIN THE WAITLIST
          </Link>
        </nav>
      )}
    </header>
  );
}
