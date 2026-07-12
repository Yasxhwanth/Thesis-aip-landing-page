'use client';
import { useEffect, useRef, useState } from 'react';
import ScrambleText from './ScrambleText';
import styles from './ArchitectureSection.module.css';

/* ─── Ontology nodes ─────────────────────────────────────────────────────── */
const NODES = [
  { id: 'hub',       x: 548, y: 380, label: 'Global Hub',  r: 44, primary: true,  alert: false },
  { id: 'supplier',  x: 355, y: 320, label: 'Supplier',    r: 32, primary: false, alert: false },
  { id: 'factory',   x: 248, y: 435, label: 'Factory',     r: 28, primary: false, alert: false },
  { id: 'port',      x: 418, y: 494, label: 'Port',        r: 28, primary: false, alert: false },
  { id: 'carrier',   x: 662, y: 474, label: 'Carrier',     r: 28, primary: false, alert: false },
  { id: 'customs',   x: 718, y: 352, label: 'Customs',     r: 30, primary: false, alert: true  },
  { id: 'warehouse', x: 852, y: 434, label: 'Warehouse',   r: 34, primary: false, alert: false },
  { id: 'order',     x: 490, y: 313, label: 'Order',       r: 28, primary: false, alert: false },
];
function getNode(id: string) { return NODES.find(n => n.id === id)!; }

/* ─── Edges ──────────────────────────────────────────────────────────────── */
const EDGES: { from: string; to: string; label: string }[] = [
  { from: 'hub',      to: 'supplier',  label: 'SOURCES'   },
  { from: 'hub',      to: 'order',     label: 'FULFILLS'  },
  { from: 'supplier', to: 'factory',   label: 'SUPPLIES'  },
  { from: 'supplier', to: 'port',      label: 'SHIPS TO'  },
  { from: 'order',    to: 'customs',   label: 'CLEARS'    },
  { from: 'customs',  to: 'warehouse', label: 'RELEASES'  },
  { from: 'carrier',  to: 'customs',   label: 'DELIVERS'  },
  { from: 'hub',      to: 'carrier',   label: 'ASSIGNS'   },
  { from: 'factory',  to: 'port',      label: 'LOADS'     },
];

/* ─── Action badges ──────────────────────────────────────────────────────── */
const BADGES = [
  { x: 148, y: 328, label: '→ Route Update',  w: 116 },
  { x: 836, y: 290, label: '→ Customs Flag',  w: 116 },
  { x: 834, y: 494, label: '→ Automation',    w: 102 },
  { x: 460, y: 518, label: '→ Track & Trace', w: 116 },
  { x: 148, y: 462, label: '→ Reorder',       w:  90 },
];

/* ─── Connector paths ────────────────────────────────────────────────────── */
const BOTTOM_PATHS = [
  { id: 'b0',  d: 'M 122,632 C 130,590 168,560 198,540', delay: 0.00 },
  { id: 'b1',  d: 'M 158,632 C 166,588 204,556 234,540', delay: 0.35 },
  { id: 'b2',  d: 'M 195,632 C 202,585 238,553 268,540', delay: 0.70 },
  { id: 'b3',  d: 'M 232,632 C 236,583 270,551 302,540', delay: 1.05 },
  { id: 'b4',  d: 'M 265,632 C 268,581 300,549 334,540', delay: 1.40 },
  { id: 'b5',  d: 'M 452,632 C 456,593 476,560 494,540', delay: 0.18 },
  { id: 'b6',  d: 'M 498,632 C 501,590 516,556 527,540', delay: 0.53 },
  { id: 'b7',  d: 'M 547,632 C 547,588 550,554 552,540', delay: 0.88 },
  { id: 'b8',  d: 'M 594,632 C 591,590 581,556 577,540', delay: 1.23 },
  { id: 'b9',  d: 'M 638,632 C 633,593 616,561 608,540', delay: 1.58 },
  { id: 'b10', d: 'M 778,632 C 782,594 793,561 806,540', delay: 0.08 },
  { id: 'b11', d: 'M 820,632 C 822,590 830,557 836,540', delay: 0.43 },
  { id: 'b12', d: 'M 862,632 C 861,587 860,555 861,540', delay: 0.78 },
  { id: 'b13', d: 'M 903,632 C 899,588 890,554 888,540', delay: 1.13 },
  { id: 'b14', d: 'M 940,632 C 936,591 920,559 915,540', delay: 1.48 },
];
const TOP_PATHS = [
  { id: 't0', d: 'M 190,285 C 190,248 188,215 186,175', delay: 0.0 },
  { id: 't1', d: 'M 228,285 C 226,244 216,212 210,175', delay: 0.4 },
  { id: 't2', d: 'M 266,285 C 262,240 240,210 228,175', delay: 0.8 },
  { id: 't3', d: 'M 166,285 C 166,248 173,215 176,175', delay: 1.2 },
  { id: 't4', d: 'M 494,285 C 494,240 514,208 522,175', delay: 0.2 },
  { id: 't5', d: 'M 532,285 C 532,236 544,204 547,175', delay: 0.6 },
  { id: 't6', d: 'M 574,285 C 574,236 562,204 559,175', delay: 1.0 },
  { id: 't7', d: 'M 614,285 C 612,240 592,210 580,175', delay: 1.4 },
  { id: 't8',  d: 'M 764,285 C 764,240 822,210 840,175', delay: 0.3 },
  { id: 't9',  d: 'M 802,285 C 802,237 844,208 856,175', delay: 0.7 },
  { id: 't10', d: 'M 842,285 C 842,238 870,208 874,175', delay: 1.1 },
  { id: 't11', d: 'M 882,285 C 882,240 894,212 897,175', delay: 1.5 },
];

/* ─── Grid data ──────────────────────────────────────────────────────────── */
const DATA_ITEMS   = [['SHIPMENT RECORDS','GPS / TELEMATICS'],['GEOSPATIAL DATA','CUSTOMS DOCS'],['SENSOR STREAMS','WEATHER API']];
const LOGIC_ITEMS  = [['DEMAND FORECASTING','ROUTE OPTIMIZER'],['RISK MODELING','DELAY PREDICTOR'],['CARRIER SCORER','RULE ENGINE']];
const SYSTEM_ITEMS = [['WMS','TMS'],['ERP / SAP','CUSTOMS API'],['LAST-MILE OPS','RETURNS']];

/* ────────────────────────────────────────────────────────────────────────── */
export default function ArchitectureSection() {
  const [visible, setVisible] = useState(false);
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    const obs = new IntersectionObserver(
      ([e]) => { if (e.isIntersecting) setVisible(true); },
      { threshold: 0.06 }
    );
    if (ref.current) obs.observe(ref.current);
    return () => obs.disconnect();
  }, []);

  function renderGrid(panelX: number, items: string[][]) {
    const CELL_W = 138, GAP = 8, PAD = 12, ROW_H = 26;
    const ROWS_Y = [646, 678, 710];
    const col1X = panelX + PAD;
    const col2X = panelX + PAD + CELL_W + GAP;
    return items.flatMap(([left, right], row) => [
      <rect key={`l-bg-${row}`} x={col1X} y={ROWS_Y[row]} width={CELL_W} height={ROW_H} rx={1}
        fill="#f8f7f4" stroke="#d8d4ce" strokeWidth={0.7} />,
      <text key={`l-tx-${row}`} x={col1X + 8} y={ROWS_Y[row] + 17}
        fill="#1a1a1a" fontSize={8} fontFamily="Space Mono" letterSpacing="0.3">{left}</text>,
      <rect key={`r-bg-${row}`} x={col2X} y={ROWS_Y[row]} width={CELL_W} height={ROW_H} rx={1}
        fill="#f8f7f4" stroke="#d8d4ce" strokeWidth={0.7} />,
      <text key={`r-tx-${row}`} x={col2X + 8} y={ROWS_Y[row] + 17}
        fill="#1a1a1a" fontSize={8} fontFamily="Space Mono" letterSpacing="0.3">{right}</text>,
    ]);
  }

  return (
    <section ref={ref} id="architecture" style={{ position: 'relative', zIndex: 2, padding: '100px 40px' }}>
      <div className="section-wrap" style={{ padding: 0 }}>
        <div className="asymmetric-layout">

          {/* ── Sidebar ──────────────────────────────────────────────────── */}
          <div className="asymmetric-sidebar">
            <div className="section-header" style={{ borderLeft: 'none', paddingLeft: 0, marginBottom: 0 }}>
              <span className="section-eyebrow">05 / SYSTEM ARCHITECTURE</span>
              <ScrambleText
                as="h2"
                text="ONE ONTOLOGY. ALL CONTEXT."
                className="section-title"
                delay={0}
                speed={30}
                trigger={visible}
              />
              <p className="section-desc">
                The Ontology is the backbone of Thesis AIP — a living graph of your
                business. Every entity, relationship, and action across customers,
                orders, suppliers, and systems is modelled and connected in real-time.
                When everything is related, every decision is grounded.
              </p>
            </div>
          </div>

          {/* ── Diagram ──────────────────────────────────────────────────── */}
          <div className={`${styles.diagram} ${visible ? styles.diagramVisible : ''}`}>
            <svg viewBox="0 0 1100 820" width="100%"
              aria-label="Thesis AIP Ontology Architecture" className={styles.svg}>
              <defs>
                <marker id="arr" markerWidth="7" markerHeight="7" refX="6" refY="3.5" orient="auto">
                  <path d="M0,1 L6,3.5 L0,6 Z" fill="#999" />
                </marker>
                <marker id="arr-dark" markerWidth="7" markerHeight="7" refX="6" refY="3.5" orient="auto">
                  <path d="M0,1 L6,3.5 L0,6 Z" fill="#1a1a1a" />
                </marker>
              </defs>

              {/* ════════════════════════════════════════
                  TOP CARDS
              ════════════════════════════════════════ */}

              {/* Card 1 — Analytics & Workflows */}
              <g>
                <rect x={28} y={18} width={292} height={157} rx={2}
                  fill="#fafaf8" stroke="#1a1a1a" strokeWidth={1} />
                {/* Inner chart area */}
                <rect x={40} y={30} width={268} height={105} rx={1}
                  fill="#f4f3f0" stroke="#d4d0ca" strokeWidth={0.7} />
                {/* Y-axis grid + labels */}
                {[{y:40,v:'100'},{y:58,v:'75'},{y:76,v:'50'},{y:94,v:'25'},{y:112,v:'0'}].map(({y,v}) => (
                  <g key={y}>
                    <line x1={62} y1={y} x2={304} y2={y} stroke="#e0ddd7" strokeWidth={0.5} />
                    <text x={57} y={y+3} fill="#999" fontSize={7} fontFamily="Space Mono" textAnchor="end">{v}</text>
                  </g>
                ))}
                {/* X-axis ticks */}
                {[72,112,152,192,232,272,302].map(x => (
                  <line key={x} x1={x} y1={112} x2={x} y2={116} stroke="#ccc" strokeWidth={0.5} />
                ))}
                {/* Baseline */}
                <line x1={62} y1={112} x2={304} y2={112} stroke="#1a1a1a" strokeWidth={0.6} />
                <line x1={62} y1={40} x2={62} y2={112} stroke="#1a1a1a" strokeWidth={0.6} />
                {/* Sparkline + area */}
                <polygon
                  points="68,108 98,90 128,100 158,72 188,83 218,58 248,73 278,48 302,60 302,112 68,112"
                  fill="#1a1a1a" opacity="0.05" />
                <polyline
                  points="68,108 98,90 128,100 158,72 188,83 218,58 248,73 278,48 302,60"
                  fill="none" stroke="#1a1a1a" strokeWidth={1.5} strokeLinejoin="round" />
                <polyline
                  points="68,118 98,110 128,114 158,104 188,110 218,96 248,106 278,94 302,100"
                  fill="none" stroke="#aaa" strokeWidth={0.8} strokeDasharray="2 2" />
                {/* Live dot */}
                <circle cx={218} cy={58} r={2.5} fill="#1a1a1a" />
                {/* Stat bar below chart */}
                <line x1={40} y1={138} x2={308} y2={138} stroke="#d4d0ca" strokeWidth={0.7} />
                <rect x={42} y={140} width={42} height={14} rx={1} fill="#1a1a1a" />
                <text x={63} y={150} fill="#fff" fontSize={7.5} fontFamily="Space Mono" textAnchor="middle">LIVE</text>
                <text x={96} y={150} fill="#555" fontSize={7.5} fontFamily="Space Mono">+97.3%</text>
                <text x={188} y={150} fill="#888" fontSize={7.5} fontFamily="Space Mono">7D · 24H · 1H</text>
                {/* Title */}
                <text x={174} y={168} fill="#1a1a1a" fontSize={9.5}
                  fontFamily="Space Mono" textAnchor="middle" letterSpacing="2" fontWeight="700">
                  ANALYTICS &amp; WORKFLOWS
                </text>
              </g>

              {/* Card 2 — Automations */}
              <g>
                <rect x={404} y={18} width={292} height={157} rx={2}
                  fill="#fafaf8" stroke="#1a1a1a" strokeWidth={1} />
                <rect x={416} y={30} width={268} height={105} rx={1}
                  fill="#f4f3f0" stroke="#d4d0ca" strokeWidth={0.7} />
                {/* Pipeline row */}
                {['INGEST','ENRICH','ROUTE','DISPATCH'].map((label, i) => (
                  <g key={label}>
                    <rect x={420 + i * 66} y={40} width={58} height={22} rx={1}
                      fill="#fafaf8" stroke="#1a1a1a" strokeWidth={0.8} />
                    <text x={449 + i * 66} y={55} fill="#1a1a1a"
                      fontSize={7.5} fontFamily="Space Mono" textAnchor="middle">{label}</text>
                    {i < 3 && (
                      <line x1={478 + i * 66} y1={51} x2={492 + i * 66} y2={51}
                        stroke="#1a1a1a" strokeWidth={0.8} markerEnd="url(#arr-dark)" />
                    )}
                  </g>
                ))}
                {/* Divider */}
                <line x1={416} y1={67} x2={684} y2={67} stroke="#d4d0ca" strokeWidth={0.7} />
                {/* Detail rows */}
                <text x={422} y={80} fill="#888" fontSize={7} fontFamily="Space Mono">TRIGGER</text>
                <text x={468} y={80} fill="#1a1a1a" fontSize={7} fontFamily="Space Mono">shipment.delayed_risk &gt; 0.72</text>
                <text x={422} y={93} fill="#888" fontSize={7} fontFamily="Space Mono">ACTION</text>
                <text x={468} y={93} fill="#1a1a1a" fontSize={7} fontFamily="Space Mono">reroute + notify + update ETA</text>
                <text x={422} y={106} fill="#888" fontSize={7} fontFamily="Space Mono">ENGINE</text>
                <rect x={466} y={99} width={38} height={12} rx={1} fill="#1a1a1a" />
                <text x={485} y={109} fill="#fff" fontSize={7} fontFamily="Space Mono" textAnchor="middle">AIP</text>
                <text x={510} y={109} fill="#888" fontSize={7} fontFamily="Space Mono">+ Gemini</text>
                {/* Stat bar */}
                <line x1={416} y1={116} x2={684} y2={116} stroke="#d4d0ca" strokeWidth={0.7} />
                <text x={422} y={128} fill="#555" fontSize={7} fontFamily="Space Mono">ACTIVE</text>
                <text x={456} y={128} fill="#1a1a1a" fontSize={7} fontFamily="Space Mono" fontWeight="700">847</text>
                <text x={488} y={128} fill="#555" fontSize={7} fontFamily="Space Mono">FIRED TODAY</text>
                <text x={556} y={128} fill="#1a1a1a" fontSize={7} fontFamily="Space Mono" fontWeight="700">1,247</text>
                {/* Title */}
                <text x={550} y={168} fill="#1a1a1a" fontSize={9.5}
                  fontFamily="Space Mono" textAnchor="middle" letterSpacing="2" fontWeight="700">
                  AUTOMATIONS
                </text>
              </g>

              {/* Card 3 — Products & SDKs */}
              <g>
                <rect x={780} y={18} width={292} height={157} rx={2}
                  fill="#fafaf8" stroke="#1a1a1a" strokeWidth={1} />
                <rect x={792} y={30} width={268} height={105} rx={1}
                  fill="#f4f3f0" stroke="#d4d0ca" strokeWidth={0.7} />
                {/* Hub node */}
                <circle cx={926} cy={50} r={16} fill="#fafaf8" stroke="#1a1a1a" strokeWidth={1.2} />
                <circle cx={926} cy={50} r={11} fill="none" stroke="#1a1a1a" strokeWidth={0.4} strokeDasharray="2 2" />
                <text x={926} y={54.5} fill="#1a1a1a"
                  fontSize={9} fontFamily="Space Mono" textAnchor="middle" fontWeight="700">HUB</text>
                {/* Tree branches */}
                {[870, 926, 982].map((cx, i) => (
                  <g key={i}>
                    <line x1={926} y1={66} x2={cx} y2={78} stroke="#888" strokeWidth={0.8} />
                    <rect x={cx - 24} y={78} width={48} height={18} rx={1}
                      fill="#fafaf8" stroke="#1a1a1a" strokeWidth={0.8} />
                    <text x={cx} y={91} fill="#555"
                      fontSize={7.5} fontFamily="Space Mono" textAnchor="middle">NODE</text>
                  </g>
                ))}
                {/* SDK row */}
                <line x1={792} y1={100} x2={1060} y2={100} stroke="#d4d0ca" strokeWidth={0.7} />
                {[
                  { label: 'SDK  v2.4', x: 796 },
                  { label: 'SDK  v1.8', x: 890 },
                  { label: 'REST API', x: 984 },
                ].map((t) => (
                  <g key={t.x}>
                    <rect x={t.x} y={104} width={88} height={20} rx={1}
                      fill="#f4f3f0" stroke="#1a1a1a" strokeWidth={0.8} />
                    <text x={t.x + 44} y={118} fill="#1a1a1a"
                      fontSize={8} fontFamily="Space Mono" textAnchor="middle">{t.label}</text>
                  </g>
                ))}
                {/* Title */}
                <text x={926} y={168} fill="#1a1a1a" fontSize={9.5}
                  fontFamily="Space Mono" textAnchor="middle" letterSpacing="2" fontWeight="700">
                  PRODUCTS &amp; SDKs
                </text>
              </g>

              {/* ════════════════════════════════════════
                  TOP CONNECTORS
              ════════════════════════════════════════ */}
              {TOP_PATHS.map(p => (
                <path key={p.id} id={p.id} d={p.d}
                  fill="none" stroke="#bbb" strokeWidth={1} strokeDasharray="4 4" />
              ))}
              {visible && TOP_PATHS.map(p => (
                <circle key={p.id + '-pt'} r={2.5} fill="#1a1a1a">
                  <animateMotion dur="2.8s" repeatCount="indefinite" begin={`${p.delay}s`}>
                    <mpath href={`#${p.id}`} />
                  </animateMotion>
                </circle>
              ))}

              {/* ════════════════════════════════════════
                  PLATFORM
              ════════════════════════════════════════ */}

              {/* Main face */}
              <polygon points="138,285 962,285 990,540 110,540"
                fill="#f4f3f0" stroke="#1a1a1a" strokeWidth={1.2} />

              {/* Horizontal grid */}
              {[320,355,390,425,460,495,528].map((y) => {
                const pad = (y - 285) * 0.14;
                return <line key={y} x1={138 + pad} y1={y} x2={962 - pad * 1.1} y2={y}
                  stroke="#ddd9d3" strokeWidth={0.5} />;
              })}
              {/* Vertical grid */}
              {[220,300,380,460,540,620,700,780,860].map((x, i) => {
                const t = (x - 138) / (962 - 138);
                const y1 = 285;
                const y2b = 540;
                const x1 = 138 + (x - 138) * 1.0;
                const x2 = 110 + (990 - 110) * t;
                return <line key={i} x1={x1} y1={y1} x2={x2} y2={y2b}
                  stroke="#ddd9d3" strokeWidth={0.5} />;
              })}

              {/* Left face */}
              <polygon points="110,540 138,285 138,302 110,557"
                fill="#e8e4df" stroke="#1a1a1a" strokeWidth={0.9} />
              {/* Right face */}
              <polygon points="962,285 990,285 990,557 962,540"
                fill="#e8e4df" stroke="#1a1a1a" strokeWidth={0.9} />

              {/* Platform header rule */}
              <line x1={138} y1={305} x2={962} y2={305} stroke="#1a1a1a" strokeWidth={0.8} />
              <text x={152} y={299} fill="#1a1a1a"
                fontSize={10} fontFamily="Space Mono" letterSpacing="2" fontWeight="700">⊗ ONTOLOGY</text>
              {/* Right label */}
              <text x={958} y={299} fill="#888"
                fontSize={8} fontFamily="Space Mono" textAnchor="end" letterSpacing="1">REAL-TIME</text>

              {/* Governance band */}
              <rect x={138} y={548} width={824} height={20}
                fill="#e4e0da" stroke="#1a1a1a" strokeWidth={0.8} />
              <rect x={138} y={548} width={4} height={20} fill="#1a1a1a" />
              <text x={550} y={562} fill="#555"
                fontSize={8.5} fontFamily="Space Mono" textAnchor="middle" letterSpacing="3" fontWeight="700">
                GOVERNANCE · AUDIT TRAILS · DATA LINEAGE
              </text>

              {/* Bottom strip */}
              <polygon points="110,568 990,568 990,586 110,586"
                fill="#dddad4" stroke="#1a1a1a" strokeWidth={0.8} />

              {/* ── Graph Edges ─────────────────────────────────────────── */}
              {EDGES.map((e, i) => {
                const A = getNode(e.from);
                const B = getNode(e.to);
                const angle = Math.atan2(B.y - A.y, B.x - A.x);
                const x1 = A.x + A.r * Math.cos(angle);
                const y1 = A.y + A.r * 0.65 * Math.sin(angle);
                const x2 = B.x - B.r * Math.cos(angle);
                const y2 = B.y - B.r * 0.65 * Math.sin(angle);

                const dx = B.x - A.x, dy = B.y - A.y;
                const len = Math.sqrt(dx * dx + dy * dy);
                const perp = { x: -dy / len, y: dx / len };
                const bow = 0.08;
                const cpx = (x1 + x2) / 2 + perp.x * len * bow;
                const cpy = (y1 + y2) / 2 + perp.y * len * bow;

                // Label at ~30% along curve from source
                const t = 0.3;
                const lx = (1-t)*(1-t)*x1 + 2*(1-t)*t*cpx + t*t*x2;
                const ly = (1-t)*(1-t)*y1 + 2*(1-t)*t*cpy + t*t*y2;
                const lw = e.label.length * 5.5 + 12;

                const isAlert = A.alert || B.alert;
                const path = `M ${x1} ${y1} Q ${cpx} ${cpy} ${x2} ${y2}`;

                return (
                  <g key={i}>
                    <path d={path} fill="none"
                      stroke={isAlert ? '#1a1a1a' : '#999'}
                      strokeWidth={isAlert ? 1.2 : 0.9}
                      strokeDasharray={isAlert ? '5 3' : 'none'}
                      markerEnd={isAlert ? 'url(#arr-dark)' : 'url(#arr)'}
                    />
                    <rect x={lx - lw/2} y={ly - 8} width={lw} height={12} rx={1}
                      fill="#f4f3f0" stroke="none" opacity={0.9} />
                    <text x={lx} y={ly + 1} fill={isAlert ? '#1a1a1a' : '#777'}
                      fontSize={7.5} fontFamily="Space Mono" textAnchor="middle"
                      fontWeight="700" letterSpacing="0.2">
                      {e.label}
                    </text>
                  </g>
                );
              })}

              {/* ── Graph Nodes ─────────────────────────────────────────── */}
              {NODES.map((n) => {
                const isPrimary = n.primary;
                const isAlert = n.alert;
                const fillC = isPrimary ? '#eeecf6' : '#fafaf8';
                const strokeC = isPrimary ? '#1a1a1a' : isAlert ? '#1a1a1a' : '#888';
                const strokeW = isPrimary ? 1.8 : isAlert ? 1.4 : 1.0;

                return (
                  <g key={n.id}>
                    {/* Drop shadow */}
                    <ellipse cx={n.x + 2.5} cy={n.y + 2.5} rx={n.r} ry={n.r * 0.65}
                      fill="#1a1a1a" opacity={0.07} />
                    {/* Body */}
                    <ellipse cx={n.x} cy={n.y} rx={n.r} ry={n.r * 0.65}
                      fill={fillC} stroke={strokeC} strokeWidth={strokeW} />
                    {/* Primary inner ring */}
                    {isPrimary && (
                      <ellipse cx={n.x} cy={n.y} rx={n.r - 5} ry={(n.r - 5) * 0.65}
                        fill="none" stroke="#1a1a1a" strokeWidth={0.5} strokeDasharray="3 2" />
                    )}
                    {/* Alert exclamation */}
                    {isAlert && (
                      <g>
                        <text x={n.x + n.r - 6} y={n.y - n.r * 0.65 + 8}
                          fill="#1a1a1a" fontSize={9} fontFamily="Space Mono" fontWeight="700">!</text>
                      </g>
                    )}
                    <text x={n.x} y={n.y + 4} fill="#1a1a1a"
                      fontSize={isPrimary ? 12 : 9.5}
                      fontFamily="Space Mono" textAnchor="middle" fontWeight="700">
                      {n.label}
                    </text>
                  </g>
                );
              })}

              {/* ── Automation Badges ────────────────────────────────────── */}
              {BADGES.map((b, i) => (
                <g key={i}>
                  <rect x={b.x} y={b.y} width={b.w} height={17} rx={8}
                    fill="#fafaf8" stroke="#1a1a1a" strokeWidth={0.8} />
                  <text x={b.x + b.w / 2} y={b.y + 11.5}
                    fill="#1a1a1a" fontSize={8.5} fontFamily="Space Mono" textAnchor="middle">
                    {b.label}
                  </text>
                </g>
              ))}

              {/* ════════════════════════════════════════
                  BOTTOM CONNECTORS
              ════════════════════════════════════════ */}
              {BOTTOM_PATHS.map(p => (
                <path key={p.id} id={p.id} d={p.d}
                  fill="none" stroke="#bbb" strokeWidth={1} strokeDasharray="4 4" />
              ))}
              {visible && BOTTOM_PATHS.map(p => (
                <circle key={p.id + '-pt'} r={2.5} fill="#1a1a1a">
                  <animateMotion dur="3.2s" repeatCount="indefinite" begin={`${p.delay}s`}>
                    <mpath href={`#${p.id}`} />
                  </animateMotion>
                </circle>
              ))}

              {/* ════════════════════════════════════════
                  BOTTOM PANELS (header inside box)
              ════════════════════════════════════════ */}

              {/* Panel 1 — Data Sources */}
              <rect x={28} y={612} width={314} height={148} rx={2}
                fill="#fafaf8" stroke="#1a1a1a" strokeWidth={1} />
              <rect x={28} y={612} width={314} height={26} rx={2}
                fill="#f0ede8" stroke="none" />
              <rect x={28} y={628} width={314} height={10} rx={0}
                fill="#f0ede8" stroke="none" />
              <line x1={28} y1={638} x2={342} y2={638} stroke="#1a1a1a" strokeWidth={0.8} />
              <text x={40} y={630} fill="#1a1a1a" fontSize={8.5}
                fontFamily="Space Mono" letterSpacing="3" fontWeight="700">DATA SOURCES</text>
              {renderGrid(28, DATA_ITEMS)}

              {/* Panel 2 — Logic Sources */}
              <rect x={393} y={612} width={314} height={148} rx={2}
                fill="#fafaf8" stroke="#1a1a1a" strokeWidth={1} />
              <rect x={393} y={612} width={314} height={26} rx={2}
                fill="#f0ede8" stroke="none" />
              <rect x={393} y={628} width={314} height={10} rx={0}
                fill="#f0ede8" stroke="none" />
              <line x1={393} y1={638} x2={707} y2={638} stroke="#1a1a1a" strokeWidth={0.8} />
              <text x={405} y={630} fill="#1a1a1a" fontSize={8.5}
                fontFamily="Space Mono" letterSpacing="3" fontWeight="700">LOGIC SOURCES</text>
              {renderGrid(393, LOGIC_ITEMS)}

              {/* Panel 3 — Systems of Action */}
              <rect x={758} y={612} width={314} height={148} rx={2}
                fill="#fafaf8" stroke="#1a1a1a" strokeWidth={1} />
              <rect x={758} y={612} width={314} height={26} rx={2}
                fill="#f0ede8" stroke="none" />
              <rect x={758} y={628} width={314} height={10} rx={0}
                fill="#f0ede8" stroke="none" />
              <line x1={758} y1={638} x2={1072} y2={638} stroke="#1a1a1a" strokeWidth={0.8} />
              <text x={770} y={630} fill="#1a1a1a" fontSize={8.5}
                fontFamily="Space Mono" letterSpacing="3" fontWeight="700">SYSTEMS OF ACTION</text>
              {renderGrid(758, SYSTEM_ITEMS)}

            </svg>

            {/* ── Legend ──────────────────────────────────────────────── */}
            <div className={styles.legend}>
              {[
                { label: 'Data Flow',   style: { borderTop: '1px dashed #bbb', width: 28 } as React.CSSProperties },
                { label: 'Entity Node', style: { width: 14, height: 9, background: '#f4f3f0', border: '1px solid #888', borderRadius: 3 } as React.CSSProperties },
                { label: 'Alert Node',  style: { width: 14, height: 9, background: '#fafaf8', border: '1.5px dashed #1a1a1a', borderRadius: 3 } as React.CSSProperties },
                { label: 'AI Signal',   style: { width: 8, height: 8, background: '#1a1a1a', borderRadius: '50%' } as React.CSSProperties },
              ].map(item => (
                <div key={item.label} className={styles.legendItem}>
                  <span style={item.style} />
                  <span className={styles.legendLabel}>{item.label}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
