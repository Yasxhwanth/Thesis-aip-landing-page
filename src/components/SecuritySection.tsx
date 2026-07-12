'use client';
import { useRef, useState, useEffect } from 'react';
import ScrambleText from './ScrambleText';
import styles from './SecuritySection.module.css';

const STATS = [
  { id: 'lat', val: 3.2, unit: 'ms', label: 'Avg. Link Traversal', decimals: 1 },
  { id: 'vol', val: 14.2, unit: 'M', label: 'Indexed Records', decimals: 1 },
  { id: 'up',  val: 99.99, unit: '%', label: 'Uptime Guarantee', decimals: 2 },
];

function useCountUp(target: number, decimals: number, active: boolean) {
  const [val, setVal] = useState(0);
  useEffect(() => {
    if (!active) return;
    const start = performance.now();
    const duration = 1800;
    const tick = (now: number) => {
      const p = Math.min((now - start) / duration, 1);
      const ease = p * (2 - p);
      setVal(parseFloat((target * ease).toFixed(decimals)));
      if (p < 1) requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
  }, [active, target, decimals]);
  return val;
}

function StatBox({ val: target, unit, label, decimals, active }: { val: number; unit: string; label: string; decimals: number; active: boolean }) {
  const val = useCountUp(target, decimals, active);
  return (
    <div className={styles.statBox}>
      <div className={styles.statNum}>
        {val.toFixed(decimals)}<span className={styles.statUnit}>{unit}</span>
      </div>
      <span className={styles.statLabel}>{label}</span>
    </div>
  );
}

export default function SecuritySection() {
  const [visible, setVisible] = useState(false);
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    const obs = new IntersectionObserver(([e]) => { if (e.isIntersecting) setVisible(true); }, { threshold: 0.25 });
    if (ref.current) obs.observe(ref.current);
    return () => obs.disconnect();
  }, []);

  return (
    <section ref={ref} id="security" style={{ position: 'relative', zIndex: 2, padding: '0 40px 100px' }}>
      <div className="section-wrap" style={{ padding: 0 }}>
        <div className="asymmetric-layout">
          <div className="asymmetric-sidebar">
            <div className="section-header" style={{ borderLeft: 'none', paddingLeft: 0, marginBottom: 0 }}>
              <span className="section-eyebrow">03 / SECURITY</span>
              <ScrambleText as="h2" text="ENTERPRISE-GRADE SECURITY" className="section-title" delay={0} speed={35} trigger={visible} />
              <p className="section-desc">
                Real AI safety is a business&apos;s ability to own and control its own data. Thesis AIP runs
                entirely within your VPC or private network bounds — your proprietary data is never used to
                train third-party models, ensuring absolute data sovereignty and compliance with the most
                rigorous enterprise standards.
              </p>
            </div>
          </div>
          <div>
            <div className={`panel ${styles.panel}`} style={{ background: 'var(--bg-surface)' }}>
              <div className={styles.grid}>
                {/* Text col */}
                <div>
                  <span className="meta" style={{ color: 'var(--text-dim)', marginBottom: 8 }}>ENTERPRISE COMPLIANCE</span>
                  <blockquote style={{
                    borderLeft: '2px solid var(--accent)',
                    paddingLeft: '12px',
                    marginBottom: '20px',
                    marginTop: '4px',
                    fontFamily: 'var(--font-mono)',
                    fontSize: '11px',
                    lineHeight: 1.6,
                    color: 'var(--text-primary)',
                    letterSpacing: '0.02em',
                  }}>
                    The real measure of AI safety is whether a business retains full ownership and control over its own data.
                  </blockquote>
                  <div className={styles.statsRow}>
                    {STATS.map(s => <StatBox key={s.id} {...s} active={visible} />)}
                  </div>

                  <ul className={styles.bullets}>
                    <li>
                      <span className={styles.bulletDiamond} />
                      <div>
                        <h4>Role-Based Access Control</h4>
                        <p>Propagate original database access controls down to LLM responses automatically.</p>
                      </div>
                    </li>
                    <li>
                      <span className={styles.bulletDiamond} />
                      <div>
                        <h4>Immutable Audit Trails</h4>
                        <p>Log all model prompts, output completions, tool actions, and human reviews securely.</p>
                      </div>
                    </li>
                  </ul>
                </div>

            {/* SVG Architecture */}
            <div className={styles.svgWrap}>
              <div className={styles.svgHeader}>
                <span>THESIS // SECURE_MESH</span>
                <span className={styles.shielded}>MODE: SHIELDED</span>
              </div>
              <svg viewBox="0 0 400 300" width="100%" style={{ display: 'block' }}>
                <rect x="10" y="10" width="380" height="280" rx="4" fill="none" stroke="var(--border-hover)" strokeWidth="1.5" strokeDasharray="5"/>
                <text x="24" y="28" fill="var(--text-muted)" fontFamily="Space Mono" fontSize="8" letterSpacing="1">PRIVATE VPC BOUNDARY</text>
                {/* Data Sources */}
                <rect x="30" y="50" width="100" height="55" rx="3" fill="var(--bg-elevated)" stroke="var(--border)" strokeWidth="1.5"/>
                <text x="42" y="73" fill="var(--text-dim)" fontFamily="Space Mono" fontSize="9" fontWeight="700">ENTERPRISE</text>
                <text x="42" y="87" fill="var(--text-muted)" fontFamily="Space Mono" fontSize="8">DATA SOURCES</text>
                {/* Arrow */}
                <path d="M 130 77 L 190 77" fill="none" stroke="var(--border-hover)" strokeWidth="1.5" strokeDasharray="3"/>
                <polygon points="190,77 184,73 184,81" fill="var(--text-dim)"/>
                {/* Ontology Engine */}
                <rect x="190" y="50" width="160" height="55" rx="3" fill="var(--bg-elevated)" stroke="var(--border-hover)" strokeWidth="1.5"/>
                <text x="202" y="73" fill="var(--text-primary)" fontFamily="Space Mono" fontSize="9" fontWeight="700">ONTOLOGY ENGINE</text>
                <text x="202" y="87" fill="var(--text-dim)" fontFamily="Space Mono" fontSize="8">Graph Schema Mesh</text>
                {/* Arrow down */}
                <path d="M 270 105 L 270 165" fill="none" stroke="var(--border)" strokeWidth="1.5"/>
                <polygon points="270,165 266,159 274,159" fill="var(--text-muted)"/>
                {/* LLM Reasoning */}
                <rect x="175" y="165" width="185" height="65" rx="3" fill="var(--bg-elevated)" stroke="var(--border-hover)" strokeWidth="1.5"/>
                <text x="188" y="188" fill="var(--text-primary)" fontFamily="Space Mono" fontSize="8" fontWeight="700">SHIELDED LLM REASONING</text>
                <text x="188" y="202" fill="var(--text-dim)" fontFamily="Space Mono" fontSize="7">Agent Studio Orchestration</text>
                <text x="188" y="216" fill="var(--text-muted)" fontFamily="Space Mono" fontSize="7">Local LLMs & Audited Gateway</text>
                {/* Arrow from data to reasoning */}
                <path d="M 80 105 L 80 197 L 175 197" fill="none" stroke="var(--border-hover)" strokeWidth="1.5"/>
                <polygon points="175,197 169,193 169,201" fill="var(--text-dim)"/>
              </svg>
            </div>
          </div>
        </div>
      </div>
      </div>
      </div>
    </section>
  );
}
