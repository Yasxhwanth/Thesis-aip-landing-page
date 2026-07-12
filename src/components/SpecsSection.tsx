'use client';
import { useRef, useState, useEffect } from 'react';
import ScrambleText from './ScrambleText';
import styles from './SpecsSection.module.css';

const ROWS = [
  { spec: 'Data Ingestion & Context', traditional: 'Manual SQL Schemas / Pipelines', llm: 'Vector DB / Prompt Embeddings', yaip: 'Active Property Graph Ontology' },
  { spec: 'Implicit Link Discovery',  traditional: 'Manual DB Joins & Indexes',       llm: 'N/A — No Structured Memory',     yaip: 'Automatic (Async PK Search)' },
  { spec: 'Reasoning Execution',       traditional: 'Static Stored Procedures',         llm: 'Loose Conversational Output',     yaip: 'Structured LLM Action Agents' },
  { spec: 'Auditability & Tracking',   traditional: 'Application Logs',                 llm: 'None / Standard API History',     yaip: 'Full State-Change Exec Trails' },
  { spec: 'Integration Gateways',      traditional: 'Hardcoded REST APIs',               llm: 'Manual Plugin Schemas',           yaip: 'Dynamic Agent Toolchains' },
];

export default function SpecsSection() {
  const [visible, setVisible] = useState(false);
  const ref = useRef<HTMLElement>(null);
  useEffect(() => {
    const obs = new IntersectionObserver(([e]) => { if (e.isIntersecting) setVisible(true); }, { threshold: 0.2 });
    if (ref.current) obs.observe(ref.current);
    return () => obs.disconnect();
  }, []);

  return (
    <section ref={ref} id="specs" style={{ position: 'relative', zIndex: 2, padding: '0 40px 100px' }}>
      <div className="section-wrap" style={{ padding: 0 }}>
        <div className="asymmetric-layout">
          <div className="asymmetric-sidebar">
            <div className="section-header" style={{ borderLeft: 'none', paddingLeft: 0, marginBottom: 0 }}>
              <span className="section-eyebrow">04 / SPECIFICATIONS</span>
              <ScrambleText as="h2" text="TECHNICAL EVALUATION" className="section-title" delay={0} speed={35} trigger={visible} />
              <p className="section-desc">Compare the architecture of Thesis AIP against traditional database setups and standard AI chat wrappers.</p>
            </div>
          </div>
          <div style={{ minWidth: 0 }}>
            <div className={styles.tableWrap}>
              <table className={styles.table}>
                <thead>
                  <tr>
                    <th>SPECIFICATION</th>
                    <th>TRADITIONAL DB / ETL</th>
                    <th>STANDALONE LLM</th>
                    <th className={styles.hlCol}>THESIS AIP</th>
                  </tr>
                </thead>
                <tbody>
                  {ROWS.map((row, i) => (
                    <tr key={i}>
                      <td className={styles.specName}>{row.spec}</td>
                      <td className={styles.cellDim}>{row.traditional}</td>
                      <td className={styles.cellDim}>{row.llm}</td>
                      <td className={`${styles.hlCol} ${styles.cellYaip}`}>{row.yaip}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
