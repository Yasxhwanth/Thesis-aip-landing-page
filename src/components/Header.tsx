'use client';
import Link from 'next/link';
import { useState, useEffect } from 'react';
import { usePathname } from 'next/navigation';
import { useTheme } from './ThemeProvider';
import Logo from './Logo';
import styles from './Header.module.css';

const NAV = [
  { label: 'ONTOLOGY', href: '#ontology' },
  { label: 'PILLARS',  href: '#pillars' },
  { label: 'CONCEPTS', href: '#concepts' },
  { label: 'INDUSTRIES', href: '/industries' },
  { label: 'SPECS',    href: '#specs' },
];

function ThemeToggle() {
  const { theme, toggle } = useTheme();
  return (
    <button
      onClick={toggle}
      className={styles.themeToggle}
      aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} mode`}
      title={`Switch to ${theme === 'dark' ? 'light' : 'dark'} mode`}
    >
      <span className={`${styles.toggleTrack} ${theme === 'light' ? styles.toggleTrackLight : ''}`}>
        <span className={`${styles.toggleThumb} ${theme === 'light' ? styles.toggleThumbLight : ''}`} />
        <span className={styles.toggleIcon}>{theme === 'dark' ? '☾' : '☀'}</span>
      </span>
    </button>
  );
}

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const { theme } = useTheme();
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
    <header className={`${styles.header} ${scrolled ? styles.scrolled : ''} ${theme === 'light' ? styles.headerLight : ''}`}>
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
          <ThemeToggle />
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
          <div className={styles.mobileThemeRow}>
            <ThemeToggle />
            <span className={styles.mobileThemeLabel}>TOGGLE THEME</span>
          </div>
        </nav>
      )}
    </header>
  );
}
