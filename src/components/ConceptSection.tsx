'use client';
import { useRef, useState, useEffect } from 'react';
import ScrambleText from './ScrambleText';
import styles from './ConceptSection.module.css';

const CONCEPTS = [
  {
    num: '01',
    label: 'LLM VS. THESIS AIP',
    title: 'Stateless Prediction vs. Live Operational Context',
    body: 'A standalone Large Language Model is like a brain without access to your physical systems—it predicts the next word based on internet training, with no direct way to pull real-time SCADA sensor telemetry or trigger PLC logic. Thesis AIP is the middleware context engine: it wraps LLMs inside an Ontology, giving them validated toolchains, private database access, and secure execution boundaries.',
    highlight: 'DIFFERENCE: LLMS CANNOT READ TELEMETRY; THESIS AIP MAPS IT.'
  },
  {
    num: '02',
    label: 'DATA INGESTION VARIANCE',
    title: 'High-Frequency Sensors to Static Databases',
    body: 'Industrial operations produce highly variable data streams—from sub-second millisecond PLC vibration sensors to hourly MES production schedules and legacy PDF equipment manuals. Thesis AIP ingests and translates these diverse feeds into a single unified property graph. Ingestion rates adjust automatically, injecting live operational context into the reasoning loop at the appropriate latency curves.',
    highlight: 'INGESTION: ADAPTIVE FREQUENCY SHAPED INTO ONE ONTOLOGY.'
  },
  {
    num: '03',
    label: 'THE HALLUCINATION PROBLEM',
    title: 'Ground-Truth Grounding vs. Speculative Guesswork',
    body: 'Standard AI models hallucinate because they generate answers speculatively. If you ask why an oven is overheating, it guesses a generic reason. Thesis AIP solves this by Ground-Truth Grounding: we compile queries into exact ontology checks, verify current thermostat limits, pull active work orders, and supply the model with absolute facts, preventing hallucination entirely.',
    highlight: 'ACCURACY: SEMANTIC GROUNDING ENFORCES ABSOLUTE FACT CHECKING.'
  },
  {
    num: '04',
    label: 'FUTURE ROADMAP',
    title: 'Autonomous Scheduling & Machine Coordination',
    body: 'Thesis AIP is a landing page for our future development. We are designing the building blocks of decentralized industrial intelligence. Upcoming projects include: autonomous machine-to-machine capacity negotiations, self-driving floor scheduling bots, and predictive edge models running directly on local plant hardware.',
    highlight: 'FUTURE: DISTRIBUTED MULTI-AGENT COORDINATION AT THE EDGE.'
  }
];

export default function ConceptSection() {
  const [visible, setVisible] = useState(false);
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    const obs = new IntersectionObserver(([e]) => { if (e.isIntersecting) setVisible(true); }, { threshold: 0.15 });
    if (ref.current) obs.observe(ref.current);
    return () => obs.disconnect();
  }, []);

  return (
    <section ref={ref} className={styles.section} id="concepts">
      <div className={styles.inner}>
        <div className="asymmetric-layout" style={{ margin: 0 }}>
          <div className="asymmetric-sidebar">
            <div className="section-header" style={{ borderLeft: 'none', paddingLeft: 0, marginBottom: 0 }}>
              <span className="section-eyebrow">05 / CORE CONCEPTS</span>
              <ScrambleText as="h2" text="HOW THE PLATFORM WORKS" className="section-title" delay={0} speed={35} trigger={visible} />
              <p className="section-desc">
                Understand why standalone generative AI fails in industrial settings, how we handle highly variable manufacturing data feeds, and our roadmap for the future.
              </p>
            </div>
          </div>
          <div>
            <div className={styles.grid}>
              {CONCEPTS.map(c => (
                <div key={c.num} className={styles.card}>
                  <div>
                    <div className={styles.cardHeader}>
                      <span className={styles.label}>{c.label}</span>
                      <span className={styles.num}>[{c.num}]</span>
                    </div>
                    <h3 className={styles.cardTitle}>{c.title}</h3>
                    <p className={styles.cardBody}>{c.body}</p>
                  </div>
                  <span className={styles.highlightText}>{c.highlight}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
