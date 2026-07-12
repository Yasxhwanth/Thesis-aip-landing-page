import Link from 'next/link';
import Logo from './Logo';
import styles from './Footer.module.css';

export default function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={styles.grid}>
        <div className={styles.brand}>
          <div className={styles.logo} style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            <Logo size={18} />
            <span>THESIS AIP</span>
          </div>
          <p className={styles.tagline}>Autonomy, modeled directly on enterprise truth.</p>
          <div className={styles.sysinfo}>SYS_STATUS: IN_DEVELOPMENT // ALPHA_BUILD</div>
        </div>
        <div className={styles.col}>
          <span className={styles.colLabel}>• COMPANY</span>
          <a href="mailto:hello@thesisaip.com" className={styles.link}>Contact Us</a>
          <Link href="/industries" className={styles.link}>Industries</Link>
          <Link href="/#request" className={styles.link}>Join Waitlist</Link>
        </div>
        <div className={styles.col}>
          <span className={styles.colLabel}>• PLATFORM</span>
          <Link href="/#ontology" className={styles.link}>Ontology</Link>
          <Link href="/#pillars" className={styles.link}>Architecture</Link>
          <Link href="/#specs" className={styles.link}>Specifications</Link>
          <Link href="/#concepts" className={styles.link}>Core Concepts</Link>
        </div>
      </div>
      <div className={styles.bottom}>
        <span>© 2026 THESIS AIP. ALL RIGHTS RESERVED.</span>
        <span>BUILT WITH PURPOSE. ENTERPRISE AUTONOMY.</span>
      </div>
    </footer>
  );
}

