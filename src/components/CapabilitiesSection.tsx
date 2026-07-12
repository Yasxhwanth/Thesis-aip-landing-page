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

function GraphVisual() {
  return (
    <div className={styles.mockWindow}>
      <div className={styles.mockBar}>GRAPH VISUALIZER // SCHEMA_VIEW</div>
      <div className={styles.graphBody}>
        <svg width="100%" height="100%" viewBox="0 0 420 240">
          <line x1="110" y1="80" x2="200" y2="130" stroke="var(--border-hover)" strokeWidth="1.5" strokeDasharray="4"/>
          <line x1="200" y1="130" x2="320" y2="80" stroke="var(--border-hover)" strokeWidth="1.5" strokeDasharray="4"/>
          <line x1="110" y1="80" x2="320" y2="80" stroke="var(--border)" strokeWidth="1" strokeDasharray="3"/>
          {/* Nodes */}
          {[
            { cx: 110, cy: 80, label: 'CUSTOMER' },
            { cx: 200, cy: 150, label: 'ORDER' },
            { cx: 320, cy: 80, label: 'SHIPMENT' },
          ].map(n => (
            <g key={n.label}>
              <rect x={n.cx - 44} y={n.cy - 20} width={88} height={40} rx={3}
                fill="var(--bg-elevated)" stroke="var(--border-hover)" strokeWidth={1.5}/>
              <text x={n.cx} y={n.cy - 5} fill="var(--text-dim)" fontSize={7} textAnchor="middle" fontFamily="Space Mono">CLASS</text>
              <text x={n.cx} y={n.cy + 8} fill="var(--text-primary)" fontSize={9} textAnchor="middle" fontFamily="Space Mono" fontWeight="700">{n.label}</text>
            </g>
          ))}
          <text x="155" y="105" fill="var(--text-dim)" fontSize="8" fontFamily="Space Mono">PLACED_ORDER</text>
        </svg>
      </div>
    </div>
  );
}

function PipelineVisual() {
  return (
    <div className={styles.mockWindow}>
      <div className={styles.mockBar}>PIPELINE BUILDER // WORKSPACE</div>
      <div className={styles.graphBody}>
        <svg width="100%" height="100%" viewBox="0 0 420 240">
          {/* Connector lines */}
          <line x1="140" y1="70" x2="210" y2="120" stroke="var(--border-hover)" strokeWidth="1.5"/>
          <line x1="140" y1="170" x2="210" y2="140" stroke="var(--border-hover)" strokeWidth="1.5"/>
          <line x1="300" y1="128" x2="345" y2="128" stroke="var(--border-hover)" strokeWidth="1.5"/>
          {/* Input nodes */}
          {['Invoices\n24,500 records', 'Clients\n1,200 records'].map((label, i) => {
            const parts = label.split('\n');
            return (
              <g key={i}>
                <rect x={30} y={i === 0 ? 50 : 150} width={110} height={42} rx={3}
                  fill="var(--bg-elevated)" stroke="var(--border)" strokeWidth={1}/>
                <text x={85} y={i === 0 ? 68 : 168} fill="var(--text-primary)" fontSize={8} textAnchor="middle" fontFamily="Space Mono">{parts[0]}</text>
                <text x={85} y={i === 0 ? 80 : 180} fill="var(--text-dim)" fontSize={7} textAnchor="middle" fontFamily="Space Mono">{parts[1]}</text>
              </g>
            );
          })}
          {/* JOIN node */}
          <rect x={210} y={105} width={90} height={46} rx={3} fill="var(--bg-surface)" stroke="var(--border-hover)" strokeWidth={1.5}/>
          <text x={255} y={125} fill="var(--text-primary)" fontSize={8} textAnchor="middle" fontFamily="Space Mono" fontWeight="700">JOIN // INNER</text>
          <text x={255} y={138} fill="var(--text-dim)" fontSize={7} textAnchor="middle" fontFamily="Space Mono">On: Client_ID</text>
          {/* Output node */}
          <rect x={345} y={108} width={55} height={40} rx={3} fill="var(--bg-elevated)" stroke="var(--border)" strokeWidth={1}/>
          <text x={372} y={126} fill="var(--text-primary)" fontSize={7} textAnchor="middle" fontFamily="Space Mono">Output</text>
          <text x={372} y={138} fill="var(--text-dim)" fontSize={7} textAnchor="middle" fontFamily="Space Mono">[OK]</text>
        </svg>
      </div>
    </div>
  );
}

const DAEMON_LOGS = [
  '[INFO]  Scanning schema: sales_records...',
  '[INFO]  Candidate: orders.customer_id ↔ client.uuid',
  '[WARN]  Match score: 0.94 — threshold exceeded',
  '[RESOLVED]  Auto-link initialized',
  '[MERGED]  LinkType: [:LINKED] — 20,400 records',
  '[INFO]  Sleep state: 3600s',
  '[INFO]  Scanning schema: inventory_db...',
  '[INFO]  Candidate: product.sku ↔ line_items.sku',
  '[RESOLVED]  Auto-link initialized',
  '[MERGED]  LinkType: [:HAS_SKU] — 8,102 records',
];

function DiscoveryVisual() {
  const [lines, setLines] = useState<string[]>([]);
  const bodyRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let i = 0;
    const tick = () => {
      setLines(prev => {
        const next = [...prev, DAEMON_LOGS[i % DAEMON_LOGS.length]];
        return next.length > 8 ? next.slice(1) : next;
      });
      i++;
      setTimeout(tick, 900);
    };
    const t = setTimeout(tick, 300);
    return () => clearTimeout(t);
  }, []);

  useEffect(() => {
    if (bodyRef.current) bodyRef.current.scrollTop = bodyRef.current.scrollHeight;
  }, [lines]);

  return (
    <div className={styles.mockWindow}>
      <div className={styles.mockBar}>DISCOVERY DAEMON // LOGS</div>
      <div className={styles.logBody} ref={bodyRef}>
        {lines.map((line, i) => {
          const cls = line.startsWith('[WARN]') ? styles.logWarn
            : line.startsWith('[RESOLVED]') || line.startsWith('[MERGED]') ? styles.logOk
            : styles.logInfo;
          return <div key={i} className={cls}>{line}</div>;
        })}
        <div className="cursor-blink" style={{ fontFamily: 'var(--font-mono)', fontSize: 12, color: 'var(--text-muted)' }}>▌</div>
      </div>
    </div>
  );
}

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
                    {slide.visual === 'graph'    && <GraphVisual />}
                    {slide.visual === 'pipeline' && <PipelineVisual />}
                    {slide.visual === 'discovery'&& <DiscoveryVisual />}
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
