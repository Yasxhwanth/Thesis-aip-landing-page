'use client';
import { useRef, useState, useEffect } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import ScrambleText from './ScrambleText';
import { INDUSTRIES } from '@/lib/industries';
import styles from './IndustriesSection.module.css';

export default function IndustriesSection() {
  const [visible, setVisible] = useState(false);
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    const obs = new IntersectionObserver(
      ([e]) => { if (e.isIntersecting) setVisible(true); },
      { threshold: 0.05 }
    );
    if (ref.current) obs.observe(ref.current);
    return () => obs.disconnect();
  }, []);

  return (
    <section ref={ref} id="industries" className={styles.section}>
      {/* Header */}
      <div className={styles.header}>
        <div className={styles.headerLeft}>
          <span className="section-eyebrow">07 / INDUSTRIES</span>
          <ScrambleText
            as="h2"
            text="ENTERPRISE INTELLIGENCE FOR EVERY SECTOR."
            className="section-title"
            delay={0}
            speed={22}
            trigger={visible}
          />
        </div>
        <div className={styles.headerRight}>
          <p className={styles.headerDesc}>
            Thesis powers enterprise intelligence across every industry—helping organizations understand, automate, and optimize their most critical operations with AI.
          </p>
          <div className={styles.headerActions}>
            <Link href="/industries" className="btn btn-primary">EXPLORE ALL INDUSTRIES ↗</Link>
            <div className={styles.stat}>
              <span className={styles.statNum}>12</span>
              <span className={styles.statLabel}>SECTORS COVERED</span>
            </div>
          </div>
        </div>
      </div>

      {/* Photo grid — Palantir style */}
      <div className={styles.grid}>
        {INDUSTRIES.map((ind, i) => (
          <Link
            key={ind.slug}
            href={`/industries/${ind.slug}`}
            className={`${styles.card} ${visible ? styles.cardVisible : ''}`}
            style={{ animationDelay: `${i * 40}ms` }}
          >
            {/* Top: real photo */}
            <div className={styles.photo}>
              <Image
                src={ind.photo}
                alt={ind.label}
                fill
                sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                style={{ objectFit: 'cover' }}
              />
              <div className={styles.photoOverlay} />
            </div>

            {/* Bottom: dark info panel */}
            <div className={styles.info}>
              <div className={styles.infoTop}>
                <span className={styles.infoLabel}>{ind.label}</span>
                <span className={styles.infoArrow}>↗</span>
              </div>
              <p className={styles.infoTagline}>{ind.tagline}</p>
              <div className={styles.infoTags}>
                {ind.useCases.slice(0, 2).map(uc => (
                  <span key={uc.tag} className={styles.infoTag}>{uc.tag}</span>
                ))}
              </div>
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
}
