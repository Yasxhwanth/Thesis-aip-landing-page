'use client';
import { useState, useEffect, useRef } from 'react';
import ScrambleText from './ScrambleText';
import styles from './CapabilitiesSection.module.css';

const SLIDES = [
  {
    id: 'ontology',
    num: '01.',
    tab: 'ONTOLOGY LAYER',
    eyebrow: 'STRUCTURE & CONTEXT',
    title: 'MAP YOUR ENTIRE BUSINESS INTO A PROPERTY GRAPH',
    body: "Don't feed raw, disconnected tables to LLMs. The Thesis AIP Ontology defines clean, standardized classes and the precise relationships that connect them — giving models a reliable map of your operations.",
    bullets: ['Relational mapping via graph database', 'Strict schema & type safety', 'Unified API for frontend & LLM agents'],
    visual: 'graph',
  },
  {
    id: 'pipeline',
    num: '02.',
    tab: 'PIPELINE BUILDER',
    eyebrow: 'DATA ENGINEERING',
    title: 'VISUAL, NODE-BASED RELATIONAL OPERATIONS',
    body: 'Build robust pipelines using high-level blocks like Join, Transform, and Union. Designed for speed, our engine compiles pipelines into native, high-performance database executions.',
    bullets: ['No-code visual node graphs', 'Real-time execution previews', 'Automatic column schema propagation'],
    visual: 'pipeline',
  },
  {
    id: 'discovery',
    num: '03.',
    tab: 'AUTO-DISCOVERY',
    eyebrow: 'RELATIONSHIP DISCOVERY',
    title: 'LET AI MATERIALIZE IMPLICIT LINKS ACROSS SILOS',
    body: 'Siloed databases hide structural connections. Thesis AIP runs background algorithms that analyze foreign-key overlaps and schema similarities to automatically link datasets.',
    bullets: ['Asynchronous PK overlap detection', 'Confidence threshold constraints', 'Temporal scheduler orchestration'],
    visual: 'discovery',
  },
];

export default function CapabilitiesSection() {
  const [active, setActive] = useState(0);
  const [visible, setVisible] = useState(false);
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const obs = new IntersectionObserver(([e]) => { if (e.isIntersecting) setVisible(true); }, { threshold: 0.2 });
    if (sectionRef.current) obs.observe(sectionRef.current);
    return () => obs.disconnect();
  }, []);

  useEffect(() => {
    const id = setInterval(() => setActive(p => (p + 1) % SLIDES.length), 9000);
    return () => clearInterval(id);
  }, []);

  const slide = SLIDES[active];

  return (
    <section ref={sectionRef} id="ontology" style={{ position: 'relative', zIndex: 2, padding: '100px 40px' }}>
      <div className="section-wrap" style={{ padding: 0 }}>
        <div className="asymmetric-layout">
          <div className="asymmetric-sidebar">
            <div className="section-header" style={{ borderLeft: 'none', paddingLeft: 0, marginBottom: 0 }}>
              <span className="section-eyebrow">01 / CAPABILITIES</span>
              <ScrambleText as="h2" text="THE ENGINE OF AUTONOMY" className="section-title" delay={0} speed={35} trigger={visible} />
              <p className="section-desc">Traditional AI chatbots can&apos;t act. Thesis AIP links reasoning models to real-world infrastructure through three interconnected layers.</p>
            </div>
          </div>
          <div>
            <div className={styles.container}>
              {/* Tab bar */}
              <div className={styles.tabs}>
                {SLIDES.map((s, i) => (
                  <button key={s.id} className={`${styles.tab} ${i === active ? styles.tabActive : ''}`}
                    onClick={() => setActive(i)}>
                    <span className={styles.tabNum}>{s.num}</span>
                    <span className={styles.tabLabel}>{s.tab}</span>
                  </button>
                ))}
              </div>

              {/* Slide content */}
              <div className={styles.slideArea}>
                <div className={styles.slideGrid}>
                  <div className={styles.slideText}>
                    <span className="meta">{slide.eyebrow}</span>
                    <h3 className={styles.slideTitle}>{slide.title}</h3>
                    <p className={styles.slideDesc}>{slide.body}</p>
                    <ul className={styles.bullets}>
                      {slide.bullets.map(b => (
                        <li key={b}><span className={styles.bullet}>▪</span>{b}</li>
                      ))}
                    </ul>
                  </div>
                  <div className={styles.slideVisual}>
                    <div className={styles.mockWindow}>
                      <div className={styles.mockBar}>ENGINE // AUTONOMY_DEMO.MP4</div>
                      <video
                        src="/videos/aip.mp4"
                        autoPlay
                        loop
                        muted
                        playsInline
                        style={{
                          width: '100%',
                          height: '100%',
                          objectFit: 'cover',
                          display: 'block',
                          background: 'var(--bg-main)'
                        }}
                      />
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
