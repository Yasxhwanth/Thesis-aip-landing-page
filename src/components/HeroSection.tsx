'use client';
import { useState, useEffect, useRef } from 'react';
import Image from 'next/image';
import ScrambleText from './ScrambleText';
import styles from './HeroSection.module.css';

export default function HeroSection() {
  const [scrolled, setScrolled] = useState(false);
  const [visible, setVisible] = useState(false);
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    const t = setTimeout(() => setVisible(true), 200);
    return () => clearTimeout(t);
  }, []);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <section ref={ref} className={styles.hero}>
      {/* Cinematic background */}
      <div className={styles.bgWrap}>
        <Image
          src="/images/hero-bg.jpg"
          alt="Thesis AIP Infrastructure"
          fill
          priority
          quality={90}
          style={{ objectFit: 'cover', objectPosition: 'center' }}
        />
        <div className={styles.bgOverlay} />
      </div>



      {/* Central headline */}
      <div className={`${styles.center} ${visible ? styles.centerVisible : ''}`}>
        <p className={styles.eyebrow}>AI-POWERED MANUFACTURING INTELLIGENCE</p>
        <ScrambleText
          as="h1"
          text="Thesis AIP — Enterprise Intelligence, Built for Manufacturing"
          className={styles.mainTitle}
          delay={0}
          speed={25}
          trigger={visible}
        />
        <p className={styles.subline}>
          Connecting machines, people, data, and AI agents into a unified operational model — so manufacturing teams can move faster and decide smarter.
        </p>
        <div className={styles.ctas}>
          <a href="#request" className={styles.ctaPrimary}>JOIN THE WAITLIST →</a>
          <a href="#pillars" className={styles.ctaGhost}>EXPLORE ARCHITECTURE</a>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className={`${styles.scrollHint} ${scrolled ? styles.scrollHintHidden : ''}`}>
        <span className={styles.scrollArrow}>↓</span>
        <span className={styles.scrollLabel}>SCROLL TO EXPLORE</span>
      </div>

    </section>
  );
}
