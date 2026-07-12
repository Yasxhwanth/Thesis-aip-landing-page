'use client';
import { useRef, useState, useEffect } from 'react';
import ScrambleText from './ScrambleText';
import styles from './ToolkitSection.module.css';

const CARDS = [
  {
    num: 'T/01',
    title: 'THESIS LOGIC',
    desc: 'Design structured, multi-step LLM reasoning paths. Compose inputs, tools, loops, and conditions with a visual IDE that outputs clean, structured JSON schemas.',
    tag: 'AGENT CONFIG',
  },
  {
    num: 'T/02',
    title: 'AGENT STUDIO',
    desc: "Deploy custom assistants that operate on your organization's graph ontology. Connect agent actions directly to external APIs, databases, and secure system gateways.",
    tag: 'INTEGRATIONS',
  },
  {
    num: 'T/03',
    title: 'THESIS EVALS',
    desc: 'Run automated regression testing across your AI apps. Track accuracy, execution latency, token spend, and regression rates before pushing models to production.',
    tag: 'TEST SUITE',
  },
];

export default function ToolkitSection() {
  const [visible, setVisible] = useState(false);
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    const obs = new IntersectionObserver(([e]) => { if (e.isIntersecting) setVisible(true); }, { threshold: 0.2 });
    if (ref.current) obs.observe(ref.current);
    return () => obs.disconnect();
  }, []);

  return (
    <section ref={ref} id="builder" style={{ position: 'relative', zIndex: 2, padding: '0 40px 100px' }}>
      <div className="section-wrap" style={{ padding: 0 }}>
        <div className="asymmetric-layout">
          <div className="asymmetric-sidebar">
            <div className="section-header" style={{ borderLeft: 'none', paddingLeft: 0, marginBottom: 0 }}>
              <span className="section-eyebrow">02 / DEVELOPER TOOLKIT</span>
              <ScrambleText as="h2" text="BUILT FOR IMPLEMENTATION" className="section-title" delay={0} speed={35} trigger={visible} />
              <p className="section-desc">An integrated suite of tools to configure, inspect, and evaluate agentic logic in production environments.</p>
            </div>
          </div>
          <div>
            <div className={styles.grid}>
              {CARDS.map(card => (
                <div key={card.num} className={styles.card}>
                  <span className={styles.num}>{card.num}</span>
                  <h3 className={styles.title}>{card.title}</h3>
                  <p className={styles.desc}>{card.desc}</p>
                  <span className="tag">{card.tag}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
