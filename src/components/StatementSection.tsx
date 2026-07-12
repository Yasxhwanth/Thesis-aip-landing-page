'use client';
import { useRef, useState, useEffect } from 'react';
import styles from './StatementSection.module.css';

export default function StatementSection() {
  const [visible, setVisible] = useState(false);
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    const obs = new IntersectionObserver(
      ([e]) => { if (e.isIntersecting) setVisible(true); },
      { threshold: 0.1 }
    );
    if (ref.current) obs.observe(ref.current);
    return () => obs.disconnect();
  }, []);

  return (
    <section ref={ref} className={styles.section}>
      <div className={`${styles.inner} ${visible ? styles.visible : ''}`}>
        <p className={styles.overflow}>
          Thesis AIP is being built to connect machines, people, data, and AI agents into a unified operational model — giving manufacturing teams a single source of truth to act on.
        </p>
        <div className={styles.bottom}>
          <a href="#pillars" className={styles.link}>PLATFORM ARCHITECTURE →</a>
          <span className={styles.meta}>BUILDING THE FUTURE OF MANUFACTURING OPERATIONS</span>
        </div>
      </div>
    </section>
  );
}
