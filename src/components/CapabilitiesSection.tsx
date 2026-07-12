'use client';
import { useState, useEffect, useRef } from 'react';
import ScrambleText from './ScrambleText';
import styles from './CapabilitiesSection.module.css';

export default function CapabilitiesSection() {
  const [visible, setVisible] = useState(false);
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const obs = new IntersectionObserver(([e]) => { if (e.isIntersecting) setVisible(true); }, { threshold: 0.2 });
    if (sectionRef.current) obs.observe(sectionRef.current);
    return () => obs.disconnect();
  }, []);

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
              <video
                src="/videos/video_project.mp4"
                autoPlay
                loop
                muted
                playsInline
                style={{
                  width: '100%',
                  height: 'auto',
                  display: 'block',
                }}
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
