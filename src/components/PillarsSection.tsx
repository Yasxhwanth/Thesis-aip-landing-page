'use client';
import { useState } from 'react';
import Logo from './Logo';
import styles from './PillarsSection.module.css';

/* ══════════════════════════════════════════════════════
   01 · DATA INTEGRATION
   Central database cylinder with 4 source inputs (left)
   and 3 output icons (right), data dots falling from above.
   ══════════════════════════════════════════════════════ */
function DataIntegrationSVG() {
  return (
    <svg width="100%" viewBox="0 0 320 220" fill="none">
      {/* ── Layer 1: Lower Platform Back Half (drawn behind cylinder) ── */}
      {/* Back half of the main diamond background */}
      <path d="M160 85 L270 140 L160 195 L50 140 Z" fill="#fcfbf9" stroke="#e6e3de" strokeWidth="0.8" />
      <path d="M160 100 L240 140 L160 180 L80 140 Z" stroke="#e6e3de" strokeWidth="0.6" strokeDasharray="3 2" />

      {/* Back half of the cylinder hole */}
      <path d="M142 140 A 18 8 0 0 1 178 140" stroke="#1a1a1a" strokeWidth="0.8" fill="none" />

      {/* ── Layer 2: Cylinder (solid walls that block background lines) ── */}
      <g>
        {/* Segment 1 wall */}
        <path d="M 142 112 A 18 8 0 0 0 178 112 V 121 A 18 8 0 0 1 142 121 Z" fill="#f3f1ed" stroke="#1a1a1a" strokeWidth="0.9" />
        {/* Segment 2 wall */}
        <path d="M 142 121 A 18 8 0 0 0 178 121 V 130 A 18 8 0 0 1 142 130 Z" fill="#eae7e2" stroke="#1a1a1a" strokeWidth="0.9" />
        {/* Segment 3 wall */}
        <path d="M 142 130 A 18 8 0 0 0 178 130 V 139 A 18 8 0 0 1 142 139 Z" fill="#e0ddd8" stroke="#1a1a1a" strokeWidth="0.9" />
        {/* Segment 4 wall (goes through platform hole at y=140) */}
        <path d="M 142 139 A 18 8 0 0 0 178 139 V 148 A 18 8 0 0 1 142 148 Z" fill="#d6d2cc" stroke="#1a1a1a" strokeWidth="0.9" />
        {/* Segment 5 wall (below platform) */}
        <path d="M 142 148 A 18 8 0 0 0 178 148 V 157 A 18 8 0 0 1 142 157 Z" fill="#cccccc" stroke="#1a1a1a" strokeWidth="0.9" />

        {/* Ring outlines */}
        <ellipse cx="160" cy="112" rx="18" ry="8" fill="#f8f7f4" stroke="#1a1a1a" strokeWidth="0.9" />
        <ellipse cx="160" cy="121" rx="18" ry="8" fill="none" stroke="#1a1a1a" strokeWidth="0.9" />
        <ellipse cx="160" cy="130" rx="18" ry="8" fill="none" stroke="#1a1a1a" strokeWidth="0.9" />
        <ellipse cx="160" cy="139" rx="18" ry="8" fill="none" stroke="#1a1a1a" strokeWidth="0.9" />
        <ellipse cx="160" cy="148" rx="18" ry="8" fill="none" stroke="#1a1a1a" strokeWidth="0.9" />
        <ellipse cx="160" cy="157" rx="18" ry="8" fill="none" stroke="#1a1a1a" strokeWidth="0.9" />

        {/* Cylinder detail lines */}
        <circle cx="152" cy="117" r="1" fill="#1a1a1a" />
        <circle cx="152" cy="126" r="1" fill="#1a1a1a" />
        <circle cx="152" cy="135" r="1" fill="#1a1a1a" />
        <circle cx="152" cy="144" r="1" fill="#1a1a1a" />
        <circle cx="152" cy="153" r="1" fill="#1a1a1a" />
      </g>

      {/* ── Layer 3: Lower Platform Front Half (drawn on top of cylinder bottom) ── */}
      {/* Front half of the cylinder hole */}
      <path d="M142 140 A 18 8 0 0 0 178 140" stroke="#1a1a1a" strokeWidth="0.8" fill="none" />

      {/* ── Layer 4: Floating Upper Diamond (Data source plane - sits on top of cylinder top) ── */}
      <ellipse cx="160" cy="80" rx="14" ry="6" fill="#e0ddd8" opacity="0.7" />
      <path d="M160 45 L230 80 L160 115 L90 80 Z" fill="#f8f7f4" stroke="#1a1a1a" strokeWidth="0.8" />
      <path d="M160 55 L210 80 L160 105 L110 80 Z" stroke="#ccc" strokeWidth="0.5" strokeDasharray="2 2" />

      {/* Vertical projection drop lines and dots */}
      {[
        { x: 160, y: 15, r: 2.5, destY: 45 },
        { x: 140, y: 25, r: 2.5, destY: 70 },
        { x: 180, y: 28, r: 2.0, destY: 70 },
        { x: 120, y: 38, r: 2.0, destY: 80 },
        { x: 200, y: 35, r: 2.5, destY: 80 },
        { x: 150, y: 48, r: 1.8, destY: 90 },
        { x: 175, y: 52, r: 2.0, destY: 90 },
        { x: 130, y: 62, r: 1.5, destY: 100 },
        { x: 185, y: 65, r: 1.8, destY: 100 },
      ].map((dot, i) => (
        <g key={i}>
          <line x1={dot.x} y1={dot.y} x2={dot.x} y2={dot.destY} stroke="#bbb" strokeWidth="0.5" strokeDasharray="2 2" />
          <circle cx={dot.x} cy={dot.y} r={dot.r} fill={i % 3 === 0 ? '#888' : '#1a1a1a'} />
        </g>
      ))}

      {/* LEFT SOURCE ICONS */}
      {/* Cloud */}
      <g transform="translate(15, 80)">
        <rect x="0" y="0" width="26" height="20" rx="2" stroke="#1a1a1a" strokeWidth="0.8" fill="white" />
        <path d="M6 13 Q6 10 9 9.5 Q10 7 13 7 Q16 7 17 9.5 Q19 10 19 12 Q19 13.5 17.5 14 Z" stroke="#1a1a1a" strokeWidth="0.8" fill="none" />
      </g>
      {/* Database */}
      <g transform="translate(10, 110)">
        <rect x="0" y="0" width="26" height="20" rx="2" stroke="#1a1a1a" strokeWidth="0.8" fill="white" />
        <ellipse cx="13" cy="6" rx="7" ry="2.5" stroke="#1a1a1a" strokeWidth="0.7" fill="none" />
        <path d="M6 6 V10 C6 11.5 20 11.5 20 10 V6" stroke="#1a1a1a" strokeWidth="0.7" fill="none" />
        <path d="M6 10 V14 C6 15.5 20 15.5 20 14 V10" stroke="#1a1a1a" strokeWidth="0.7" fill="none" />
      </g>
      {/* Document */}
      <g transform="translate(15, 140)">
        <rect x="0" y="0" width="26" height="20" rx="2" stroke="#1a1a1a" strokeWidth="0.8" fill="white" />
        <line x1="6" y1="6" x2="20" y2="6" stroke="#888" strokeWidth="0.7" />
        <line x1="6" y1="10" x2="16" y2="10" stroke="#888" strokeWidth="0.7" />
        <line x1="6" y1="14" x2="20" y2="14" stroke="#888" strokeWidth="0.7" />
      </g>
      {/* Wifi */}
      <g transform="translate(25, 170)">
        <rect x="0" y="0" width="26" height="20" rx="2" stroke="#1a1a1a" strokeWidth="0.8" fill="white" />
        <circle cx="13" cy="14" r="1.5" fill="#1a1a1a" />
        <path d="M9 10 A6 6 0 0 1 17 10" stroke="#1a1a1a" strokeWidth="0.8" fill="none" />
        <path d="M6 7 A10 10 0 0 1 20 7" stroke="#1a1a1a" strokeWidth="0.8" fill="none" />
      </g>

      {/* RIGHT OUTPUT ICONS */}
      {/* Table */}
      <g transform="translate(275, 80)">
        <rect x="0" y="0" width="26" height="20" rx="2" stroke="#1a1a1a" strokeWidth="0.8" fill="white" />
        <line x1="9" y1="0" x2="9" y2="20" stroke="#ccc" strokeWidth="0.6" />
        <line x1="17" y1="0" x2="17" y2="20" stroke="#ccc" strokeWidth="0.6" />
        <line x1="0" y1="7" x2="26" y2="7" stroke="#ccc" strokeWidth="0.6" />
        <line x1="0" y1="13" x2="26" y2="13" stroke="#ccc" strokeWidth="0.6" />
      </g>
      {/* Chart */}
      <g transform="translate(280, 110)">
        <rect x="0" y="0" width="26" height="20" rx="2" stroke="#1a1a1a" strokeWidth="0.8" fill="white" />
        <line x1="6" y1="15" x2="6" y2="9" stroke="#1a1a1a" strokeWidth="2.0" />
        <line x1="13" y1="15" x2="13" y2="6" stroke="#1a1a1a" strokeWidth="2.0" />
        <line x1="20" y1="15" x2="20" y2="11" stroke="#1a1a1a" strokeWidth="2.0" />
      </g>
      {/* Gear */}
      <g transform="translate(275, 140)">
        <rect x="0" y="0" width="26" height="20" rx="2" stroke="#1a1a1a" strokeWidth="0.8" fill="white" />
        <circle cx="13" cy="10" r="4.5" stroke="#1a1a1a" strokeWidth="0.7" fill="none" />
        <circle cx="13" cy="10" r="2.0" stroke="#1a1a1a" strokeWidth="0.7" fill="none" />
        <path d="M13 4 V6 M13 14 V16 M7 10 H9 M17 10 H19" stroke="#1a1a1a" strokeWidth="1.0" />
      </g>

      {/* ── ROUTING: Left icons → Cylinder (strict 90-degree right-angle paths) ── */}
      {/* Cloud (right edge ~x=41, center y=90) → right to x=72, down to y=125, right to cylinder x=142 */}
      <path d="M41 90 H72 V125 H142" stroke="#1a1a1a" strokeWidth="0.85" fill="none" />
      <polygon points="68,122 72,125 68,128" fill="#1a1a1a" />

      {/* DB (right edge ~x=36, center y=120) → straight right to cylinder x=142 */}
      <path d="M36 120 H142" stroke="#1a1a1a" strokeWidth="0.85" fill="none" />
      <polygon points="138,117 142,120 138,123" fill="#1a1a1a" />

      {/* Doc (right edge ~x=41, center y=150) → right to x=72, UP to y=132, right to cylinder */}
      <path d="M41 150 H72 V132 H142" stroke="#1a1a1a" strokeWidth="0.85" fill="none" />
      <polygon points="138,129 142,132 138,135" fill="#1a1a1a" />

      {/* Wifi (right edge ~x=51, center y=180) → right to x=76, UP to y=138, right to cylinder */}
      <path d="M51 180 H76 V138 H142" stroke="#1a1a1a" strokeWidth="0.85" fill="none" />

      {/* ── ROUTING: Cylinder → Right icons (strict 90-degree right-angle paths) ── */}
      {/* Cylinder (left x=178, exit y=125) → right to x=240, UP to y=90, right to Table icon x=275 */}
      <path d="M178 125 H240 V90 H275" stroke="#1a1a1a" strokeWidth="0.85" fill="none" />
      <polygon points="236,87 240,90 236,93" fill="#1a1a1a" />

      {/* Cylinder → Chart (straight, both at ~y=130-120) */}
      <path d="M178 133 H280" stroke="#1a1a1a" strokeWidth="0.85" fill="none" />
      <polygon points="276,130 280,133 276,136" fill="#1a1a1a" />

      {/* Cylinder → Gear: right to x=240, DOWN to y=150, right to Gear icon x=275 */}
      <path d="M178 140 H240 V150 H275" stroke="#1a1a1a" strokeWidth="0.85" fill="none" />
    </svg>
  );
}

/* ══════════════════════════════════════════════════════
   02 · MODEL INTEGRATION
   Neural grid of weights on a 3D isometric plane, with
   black and white nodes perfectly aligned to intersections.
   ══════════════════════════════════════════════════════ */
function ModelIntegrationSVG() {
  // 6x6 grid calculation:
  // x = 160 + i * 18 - j * 18
  // y = 65 + i * 9 + j * 9
  const gridPoints: { x: number; y: number; i: number; j: number }[] = [];
  for (let i = 0; i <= 5; i++) {
    for (let j = 0; j <= 5; j++) {
      gridPoints.push({
        x: 160 + i * 20 - j * 20,
        y: 65 + i * 10 + j * 10,
        i,
        j,
      });
    }
  }

  // Define some nodes to draw
  const nodes = [
    { i: 0, j: 1, type: 'white' },
    { i: 0, j: 3, type: 'black' },
    { i: 0, j: 5, type: 'white' },
    { i: 1, j: 0, type: 'black' },
    { i: 1, j: 2, type: 'white' },
    { i: 1, j: 4, type: 'black' },
    { i: 2, j: 1, type: 'white' },
    { i: 2, j: 2, type: 'black' },
    { i: 2, j: 3, type: 'white' },
    { i: 2, j: 5, type: 'black' },
    { i: 3, j: 0, type: 'white' },
    { i: 3, j: 2, type: 'white' },
    { i: 3, j: 4, type: 'black' },
    { i: 4, j: 1, type: 'black' },
    { i: 4, j: 3, type: 'white' },
    { i: 5, j: 0, type: 'white' },
    { i: 5, j: 2, type: 'white' },
    { i: 5, j: 4, type: 'black' },
  ];

  return (
    <svg width="100%" viewBox="0 0 320 200" fill="none">
      {/* Background grid diamond outer ring */}
      <path d="M160 45 L275 102.5 L160 160 L45 102.5 Z" fill="#fcfbf9" stroke="#e6e3de" strokeWidth="0.8" />

      {/* Grid lines along I axis */}
      {[0, 1, 2, 3, 4, 5].map((idx) => {
        const start = { x: 160 - idx * 20, y: 65 + idx * 10 };
        const end = { x: 160 + 5 * 20 - idx * 20, y: 65 + 5 * 10 + idx * 10 };
        return <line key={`i-${idx}`} x1={start.x} y1={start.y} x2={end.x} y2={end.y} stroke="#dcd8d2" strokeWidth="0.8" />;
      })}

      {/* Grid lines along J axis */}
      {[0, 1, 2, 3, 4, 5].map((idx) => {
        const start = { x: 160 + idx * 20, y: 65 + idx * 10 };
        const end = { x: 160 - 5 * 20 + idx * 20, y: 65 + 5 * 10 + idx * 10 };
        return <line key={`j-${idx}`} x1={start.x} y1={start.y} x2={end.x} y2={end.y} stroke="#dcd8d2" strokeWidth="0.8" />;
      })}

      {/* Diagonal interconnect pathways (neural structure) */}
      <path d="M120 85 L200 105 M160 65 L160 145 M100 105 L220 105 M80 125 L160 145 L200 125" stroke="#999" strokeWidth="0.6" strokeDasharray="2 2" />

      {/* Draw nodes */}
      {nodes.map((node, idx) => {
        const pt = gridPoints.find((p) => p.i === node.i && p.j === node.j);
        if (!pt) return null;
        return (
          <circle
            key={idx}
            cx={pt.x}
            cy={pt.y}
            r={node.type === 'black' ? 5.5 : 5.0}
            fill={node.type === 'black' ? '#1a1a1a' : 'white'}
            stroke="#1a1a1a"
            strokeWidth={1.2}
          />
        );
      })}
    </svg>
  );
}

/* ══════════════════════════════════════════════════════
   03 · ONTOLOGY
   5 floating bracketed labels (ATTRIBUTE, ENTITY, OBJECT,
   RELATION, CONTEXT) pointing to nodes on an object mesh,
   with 2 stacked ghost planes underneath.
   ══════════════════════════════════════════════════════ */
function OntologySVG() {
  const nodes = [
    { x: 160, y: 155, type: 'large-black' }, // center node
    { x: 130, y: 140, type: 'white' },
    { x: 190, y: 142, type: 'white' },
    { x: 115, y: 160, type: 'black' },
    { x: 205, y: 162, type: 'black' },
    { x: 160, y: 175, type: 'white' },
    { x: 140, y: 128, type: 'black' },
    { x: 175, y: 130, type: 'black' },
    { x: 95, y: 145, type: 'white' },
    { x: 225, y: 148, type: 'white' },
  ];

  const edges = [
    [160, 155, 130, 140],
    [160, 155, 190, 142],
    [160, 155, 115, 160],
    [160, 155, 205, 162],
    [160, 155, 160, 175],
    [130, 140, 140, 128],
    [130, 140, 95, 145],
    [190, 142, 175, 130],
    [190, 142, 225, 148],
    [115, 160, 95, 145],
    [115, 160, 160, 175],
    [205, 162, 225, 148],
    [205, 162, 160, 175],
    [140, 128, 175, 130],
  ];

  // Labels helper to draw corner brackets
  const renderBracket = (x: number, y: number, w: number, h: number) => {
    const pad = 4;
    const x0 = x - w / 2 - pad;
    const x1 = x + w / 2 + pad;
    const y0 = y - pad;
    const y1 = y + h + pad;
    const len = 4;
    return (
      <g stroke="#1a1a1a" strokeWidth="0.8" fill="none">
        {/* Top-left */}
        <path d={`M ${x0 + len} ${y0} H ${x0} V ${y0 + len}`} />
        {/* Top-right */}
        <path d={`M ${x1 - len} ${y0} H ${x1} V ${y0 + len}`} />
        {/* Bottom-left */}
        <path d={`M ${x0 + len} ${y1} H ${x0} V ${y1 - len}`} />
        {/* Bottom-right */}
        <path d={`M ${x1 - len} ${y1} H ${x1} V ${y1 - len}`} />
      </g>
    );
  };

  return (
    <svg width="100%" viewBox="0 0 320 240" fill="none">
      {/* Ghost Layer 2 (lowest) */}
      <path d="M160 170 L250 210 L160 250 L70 210 Z" stroke="#e6e3de" strokeWidth="0.6" strokeDasharray="3 2" />

      {/* Ghost Layer 1 (middle) */}
      <path d="M160 150 L250 190 L160 230 L70 190 Z" fill="#fcfbf9" stroke="#ccc" strokeWidth="0.7" strokeDasharray="3 2" />

      {/* Main Ground Plane */}
      <path d="M160 120 L254 162 L160 204 L66 162 Z" fill="#fcfbf9" stroke="#1a1a1a" strokeWidth="0.9" />

      {/* Concentric rings around center node */}
      <ellipse cx="160" cy="155" rx="34" ry="15" stroke="#ccc" strokeWidth="0.6" />
      <ellipse cx="160" cy="155" rx="20" ry="9" stroke="#ddd" strokeWidth="0.5" />

      {/* Graph Edges */}
      {edges.map(([x1, y1, x2, y2], i) => (
        <line key={i} x1={x1} y1={y1} x2={x2} y2={y2} stroke="#333" strokeWidth="0.9" />
      ))}

      {/* Graph Nodes */}
      {nodes.map((node, i) => (
        <circle
          key={i}
          cx={node.x}
          cy={node.y}
          r={node.type === 'large-black' ? 7.5 : node.type === 'black' ? 4.5 : 4.0}
          fill={node.type === 'white' ? 'white' : '#1a1a1a'}
          stroke="#1a1a1a"
          strokeWidth={1.2}
        />
      ))}

      {/* ── FLOATING BRACKETED LABELS ── */}

      {/* NODE (center top) */}
      <line x1="160" y1="58" x2="160" y2="155" stroke="#aaa" strokeWidth="0.6" strokeDasharray="2 2" />
      {renderBracket(160, 18, 36, 28)}
      {/* hexagon icon */}
      <path d="M160 22 L167 25.5 L167 32.5 L160 36 L153 32.5 L153 25.5 Z" stroke="#1a1a1a" strokeWidth="0.8" fill="none" />
      <text x="160" y="44" textAnchor="middle" fontSize="6.0" fontFamily="monospace" letterSpacing="0.8" fill="#1a1a1a" fontWeight="bold">NODE</text>

      {/* TYPE (mid left) */}
      <line x1="110" y1="72" x2="130" y2="140" stroke="#aaa" strokeWidth="0.6" strokeDasharray="2 2" />
      {renderBracket(110, 32, 36, 28)}
      {/* user/person icon */}
      <circle cx="110" cy="40" r="3" stroke="#1a1a1a" strokeWidth="0.8" fill="none" />
      <path d="M104 49 C104 45.5 116 45.5 116 49" stroke="#1a1a1a" strokeWidth="0.8" fill="none" />
      <text x="110" y="58" textAnchor="middle" fontSize="6.0" fontFamily="monospace" letterSpacing="0.8" fill="#1a1a1a" fontWeight="bold">TYPE</text>

      {/* LINK (mid right) */}
      <line x1="210" y1="72" x2="190" y2="142" stroke="#aaa" strokeWidth="0.6" strokeDasharray="2 2" />
      {renderBracket(210, 32, 36, 28)}
      {/* tree icon */}
      <circle cx="210" cy="38" r="1.8" stroke="#1a1a1a" strokeWidth="0.8" fill="none" />
      <circle cx="204" cy="45" r="1.8" stroke="#1a1a1a" strokeWidth="0.8" fill="none" />
      <circle cx="216" cy="45" r="1.8" stroke="#1a1a1a" strokeWidth="0.8" fill="none" />
      <line x1="210" y1="40" x2="210" y2="43" stroke="#1a1a1a" strokeWidth="0.8" />
      <line x1="210" y1="43" x2="204" y2="43" stroke="#1a1a1a" strokeWidth="0.8" />
      <line x1="210" y1="43" x2="216" y2="43" stroke="#1a1a1a" strokeWidth="0.8" />
      <text x="210" y="58" textAnchor="middle" fontSize="6.0" fontFamily="monospace" letterSpacing="0.8" fill="#1a1a1a" fontWeight="bold">LINK</text>

      {/* PROPERTY (far left) */}
      <line x1="60" y1="102" x2="95" y2="145" stroke="#aaa" strokeWidth="0.6" strokeDasharray="2 2" />
      {renderBracket(60, 62, 48, 28)}
      {/* tag icon */}
      <path d="M50 72 L50 82 L58 82 L68 76 L58 70 Z" stroke="#1a1a1a" strokeWidth="0.8" fill="none" />
      <circle cx="53" cy="74" r="1" fill="#1a1a1a" />
      <text x="60" y="88" textAnchor="middle" fontSize="6.0" fontFamily="monospace" letterSpacing="0.8" fill="#1a1a1a" fontWeight="bold">PROPERTY</text>

      {/* STATE (far right) */}
      <line x1="260" y1="102" x2="225" y2="148" stroke="#aaa" strokeWidth="0.6" strokeDasharray="2 2" />
      {renderBracket(260, 62, 36, 28)}
      {/* checkbox with check icon */}
      <rect x="253" y="69" width="14" height="12" rx="1" stroke="#1a1a1a" strokeWidth="0.8" fill="none" />
      <path d="M256 75 L259 78 L264 71" stroke="#1a1a1a" strokeWidth="0.9" fill="none" />
      <text x="260" y="88" textAnchor="middle" fontSize="6.0" fontFamily="monospace" letterSpacing="0.8" fill="#1a1a1a" fontWeight="bold">STATE</text>
    </svg>
  );
}

/* ══════════════════════════════════════════════════════
   04 · ANALYTICS
   Three overlapping vertical rectangular panels aligned
   to the 3D isometric plane containing a line chart,
   scatter dots, and bar columns.
   ══════════════════════════════════════════════════════ */
function AnalyticsSVG() {
  // Isometric projection helper for Panel 1 (front left)
  // Top-left: (40, 80), Top-right: (120, 120), Bottom-right: (120, 190), Bottom-left: (40, 150)
  const p1 = { x0: 40, y0: 80 };
  const projectP1 = (px: number, py: number) => ({
    x: p1.x0 + px,
    y: p1.y0 + px * 0.5 + py,
  });

  // Panel 2 (middle)
  // Top-left: (110, 60), Top-right: (190, 100), Bottom-right: (190, 168), Bottom-left: (110, 128)
  const p2 = { x0: 110, y0: 60 };
  const projectP2 = (px: number, py: number) => ({
    x: p2.x0 + px,
    y: p2.y0 + px * 0.5 + py,
  });

  // Panel 3 (back right)
  // Top-left: (180, 40), Top-right: (260, 80), Bottom-right: (260, 140), Bottom-left: (180, 100)
  const p3 = { x0: 180, y0: 40 };
  const projectP3 = (px: number, py: number) => ({
    x: p3.x0 + px,
    y: p3.y0 + px * 0.5 + py,
  });

  return (
    <svg width="100%" viewBox="0 0 320 210" fill="none">
      {/* ── PANEL 3 (BACK RIGHT - Scatter Plot) ── */}
      <g>
        {/* Panel outline */}
        <path d="M180 40 L260 80 L260 140 L180 100 Z" fill="#fcfbf9" stroke="#1a1a1a" strokeWidth="0.8" />
        {/* Header bar */}
        <path d="M180 40 L260 80 L260 90 L180 50 Z" fill="#e6e3de" stroke="#1a1a1a" strokeWidth="0.8" />
        {/* Window mini circles */}
        <circle cx={projectP3(8, 5).x} cy={projectP3(8, 5).y} r="1.5" fill="#aaa" />
        <circle cx={projectP3(14, 5).x} cy={projectP3(14, 5).y} r="1.5" fill="#aaa" />
        <circle cx={projectP3(20, 5).x} cy={projectP3(20, 5).y} r="1.5" fill="#aaa" />

        {/* Scatter dots inside Panel 3 */}
        {[
          { x: 20, y: 25 }, { x: 35, y: 15 }, { x: 50, y: 30 },
          { x: 25, y: 40 }, { x: 40, y: 22 }, { x: 60, y: 18 },
          { x: 30, y: 32 }, { x: 45, y: 38 }, { x: 55, y: 25 },
        ].map((pt, i) => {
          const coords = projectP3(pt.x, pt.y + 15);
          return (
            <circle
              key={i}
              cx={coords.x}
              cy={coords.y}
              r="2.5"
              fill={i % 2 === 0 ? '#1a1a1a' : 'white'}
              stroke="#1a1a1a"
              strokeWidth="0.8"
            />
          );
        })}
      </g>

      {/* ── PANEL 2 (MIDDLE - Bar Columns) ── */}
      <g>
        {/* Panel outline */}
        <path d="M110 60 L190 100 L190 168 L110 128 Z" fill="#fcfbf9" stroke="#1a1a1a" strokeWidth="0.8" />
        {/* Header bar */}
        <path d="M110 60 L190 100 L190 110 L110 70 Z" fill="#e6e3de" stroke="#1a1a1a" strokeWidth="0.8" />
        {/* Window mini circles */}
        <circle cx={projectP2(8, 5).x} cy={projectP2(8, 5).y} r="1.5" fill="#aaa" />
        <circle cx={projectP2(14, 5).x} cy={projectP2(14, 5).y} r="1.5" fill="#aaa" />
        <circle cx={projectP2(20, 5).x} cy={projectP2(20, 5).y} r="1.5" fill="#aaa" />

        {/* Grid axes */}
        <line x1={projectP2(10, 50).x} y1={projectP2(10, 50).y} x2={projectP2(70, 50).x} y2={projectP2(70, 50).y} stroke="#ccc" strokeWidth="0.7" />

        {/* Bar columns */}
        {[
          { x: 16, h: 20 },
          { x: 28, h: 32 },
          { x: 40, h: 25 },
          { x: 52, h: 38 },
          { x: 64, h: 18 },
        ].map((bar, i) => {
          const bottom = projectP2(bar.x, 50);
          const top = projectP2(bar.x, 50 - bar.h);
          const widthVector = { x: 6, y: 3 }; // offset along isometric x axis
          return (
            <path
              key={i}
              d={`
                M ${bottom.x} ${bottom.y}
                L ${top.x} ${top.y}
                L ${top.x + widthVector.x} ${top.y + widthVector.y}
                L ${bottom.x + widthVector.x} ${bottom.y + widthVector.y}
                Z
              `}
              fill="#eae7e2"
              stroke="#1a1a1a"
              strokeWidth="0.8"
            />
          );
        })}
      </g>

      {/* ── PANEL 1 (FRONT LEFT - Line Chart) ── */}
      <g>
        {/* Panel outline */}
        <path d="M40 80 L120 120 L120 190 L40 150 Z" fill="white" stroke="#1a1a1a" strokeWidth="0.9" />
        {/* Header bar */}
        <path d="M40 80 L120 120 L120 130 L40 90 Z" fill="#e6e3de" stroke="#1a1a1a" strokeWidth="0.9" />
        {/* Window mini circles */}
        <circle cx={projectP1(8, 5).x} cy={projectP1(8, 5).y} r="1.5" fill="#888" />
        <circle cx={projectP1(14, 5).x} cy={projectP1(14, 5).y} r="1.5" fill="#888" />
        <circle cx={projectP1(20, 5).x} cy={projectP1(20, 5).y} r="1.5" fill="#888" />

        {/* Grid axes */}
        <line x1={projectP1(10, 55).x} y1={projectP1(10, 55).y} x2={projectP1(70, 55).x} y2={projectP1(70, 55).y} stroke="#aaa" strokeWidth="0.8" />
        <line x1={projectP1(10, 15).x} y1={projectP1(10, 15).y} x2={projectP1(10, 55).x} y2={projectP1(10, 55).y} stroke="#aaa" strokeWidth="0.8" />

        {/* Line Chart Points */}
        {(() => {
          const pts = [
            { x: 12, y: 48 },
            { x: 24, y: 35 },
            { x: 36, y: 42 },
            { x: 48, y: 20 },
            { x: 60, y: 28 },
            { x: 68, y: 15 },
          ].map((pt) => projectP1(pt.x, pt.y + 10));

          const pathD = pts.reduce((acc, p, idx) => (idx === 0 ? `M ${p.x} ${p.y}` : `${acc} L ${p.x} ${p.y}`), '');

          return (
            <g>
              <path d={pathD} stroke="#1a1a1a" strokeWidth="1.3" fill="none" />
              {pts.map((p, i) => (
                <circle key={i} cx={p.x} cy={p.y} r="2.5" fill="#1a1a1a" />
              ))}
            </g>
          );
        })()}
      </g>
    </svg>
  );
}

// Draw a </> symbol on a panel using projected coordinates
const CodeTag = ({
  proj, px, py, s = 5, stroke = '#555', sw = 1.2,
}: {
  proj: (px: number, py: number) => { x: number; y: number };
  px: number; py: number; s?: number; stroke?: string; sw?: number;
}) => {
  // < : right-top → vertex-left → right-bottom
  const lt = proj(px + s, py - s);
  const lv = proj(px,     py    );
  const lb = proj(px + s, py + s);
  // /
  const ss = proj(px + s * 2.6, py + s);
  const se = proj(px + s * 3.6, py - s);
  // > : left-top → vertex-right → left-bottom
  const rt = proj(px + s * 5,   py - s);
  const rv = proj(px + s * 6,   py    );
  const rb = proj(px + s * 5,   py + s);
  return (
    <g stroke={stroke} strokeWidth={sw} fill="none"
      strokeLinecap="round" strokeLinejoin="round">
      <path d={`M ${lt.x} ${lt.y} L ${lv.x} ${lv.y} L ${lb.x} ${lb.y}`} />
      <line x1={ss.x} y1={ss.y} x2={se.x} y2={se.y} />
      <path d={`M ${rt.x} ${rt.y} L ${rv.x} ${rv.y} L ${rb.x} ${rb.y}`} />
    </g>
  );
};

/* ══════════════════════════════════════════════════════
   05 · APPLICATION BUILDING
   Three overlapping window panels in isometric fan layout.
   Each panel uses a projection helper so ALL content
   (code tag, lines, blocks) sits flush on the panel face.
   ══════════════════════════════════════════════════════ */
function AppBuildingSVG() {
  // Panel projection: origin (x0, y0) + iso angle 0.5
  // Moving px units right on the panel → screen (x0+px, y0 + px*0.5 + py)
  const mkProject = (x0: number, y0: number) =>
    (px: number, py: number) => ({ x: x0 + px, y: y0 + px * 0.5 + py });

  const P1 = mkProject(40, 80);   // front
  const P2 = mkProject(110, 58);  // middle
  const P3 = mkProject(180, 38);  // back

  return (
    <svg width="100%" viewBox="0 0 320 210" fill="none">
      {/* ── PANEL 3 — back right ── */}
      <g>
        {/* face */}
        <path d={`M ${P3(0,0).x} ${P3(0,0).y} L ${P3(80,0).x} ${P3(80,0).y} L ${P3(80,100).x} ${P3(80,100).y} L ${P3(0,100).x} ${P3(0,100).y} Z`}
          fill="#fcfbf9" stroke="#1a1a1a" strokeWidth="0.8" />
        {/* header bar */}
        <path d={`M ${P3(0,0).x} ${P3(0,0).y} L ${P3(80,0).x} ${P3(80,0).y} L ${P3(80,13).x} ${P3(80,13).y} L ${P3(0,13).x} ${P3(0,13).y} Z`}
          fill="#e6e3de" />
        {/* window dots */}
        {[6,12,18].map((dx,i) => { const p = P3(dx, 6.5); return <circle key={i} cx={p.x} cy={p.y} r="1.2" fill="#bbb" />; })}
        {/* content lines */}
        {[22,30,38,46,54,62,70,80].map((y,i) => (
          <line key={i}
            x1={P3(8, y).x} y1={P3(8, y).y}
            x2={P3(8 + (i%2===0 ? 62 : 48), y).x} y2={P3(8 + (i%2===0 ? 62 : 48), y).y}
            stroke="#ccc" strokeWidth={i%3===0 ? 1.0 : 0.7} />
        ))}
      </g>

      {/* ── PANEL 2 — middle ── */}
      <g>
        {/* face */}
        <path d={`M ${P2(0,0).x} ${P2(0,0).y} L ${P2(80,0).x} ${P2(80,0).y} L ${P2(80,110).x} ${P2(80,110).y} L ${P2(0,110).x} ${P2(0,110).y} Z`}
          fill="#f8f7f4" stroke="#1a1a1a" strokeWidth="0.8" />
        {/* header */}
        <path d={`M ${P2(0,0).x} ${P2(0,0).y} L ${P2(80,0).x} ${P2(80,0).y} L ${P2(80,13).x} ${P2(80,13).y} L ${P2(0,13).x} ${P2(0,13).y} Z`}
          fill="#e6e3de" />
        {/* window dots */}
        {[6,12,18].map((dx,i) => { const p = P2(dx, 6.5); return <circle key={i} cx={p.x} cy={p.y} r="1.2" fill="#bbb" />; })}
        {/* </> tag on panel face */}
        <CodeTag proj={P2} px={10} py={28} s={4.5} stroke="#888" sw={1.0} />
        {/* content lines below tag */}
        {[44,52,60,68,78,88,98].map((y,i) => (
          <line key={i}
            x1={P2(8, y).x} y1={P2(8, y).y}
            x2={P2(8 + (i%2===0 ? 62 : 46), y).x} y2={P2(8 + (i%2===0 ? 62 : 46), y).y}
            stroke="#bbb" strokeWidth={i%3===0 ? 1.0 : 0.7} />
        ))}
      </g>

      {/* ── PANEL 1 — front ── */}
      <g>
        {/* face */}
        <path d={`M ${P1(0,0).x} ${P1(0,0).y} L ${P1(80,0).x} ${P1(80,0).y} L ${P1(80,110).x} ${P1(80,110).y} L ${P1(0,110).x} ${P1(0,110).y} Z`}
          fill="white" stroke="#1a1a1a" strokeWidth="0.9" />
        {/* header */}
        <path d={`M ${P1(0,0).x} ${P1(0,0).y} L ${P1(80,0).x} ${P1(80,0).y} L ${P1(80,13).x} ${P1(80,13).y} L ${P1(0,13).x} ${P1(0,13).y} Z`}
          fill="#e6e3de" />
        {/* window dots */}
        {[6,12,18].map((dx,i) => { const p = P1(dx, 6.5); return <circle key={i} cx={p.x} cy={p.y} r="1.2" fill="#888" />; })}
        {/* </> tag on panel face — larger, darker */}
        <CodeTag proj={P1} px={10} py={26} s={5} stroke="#1a1a1a" sw={1.4} />
        {/* content lines */}
        {[44,52,60,68,78,88,98].map((y,i) => (
          <line key={i}
            x1={P1(8, y).x} y1={P1(8, y).y}
            x2={P1(8 + (i%2===0 ? 62 : 44), y).x} y2={P1(8 + (i%2===0 ? 62 : 44), y).y}
            stroke={i%3===0 ? '#888' : '#bbb'} strokeWidth={i%3===0 ? 1.0 : 0.7} />
        ))}
      </g>
    </svg>
  );
}

/* ══════════════════════════════════════════════════════
   06 · SECURITY
   Shield icon floating in the center of concentric 3D
   isometric rings with security nodes.
   ══════════════════════════════════════════════════════ */
function SecuritySVG() {
  return (
    <svg width="100%" viewBox="0 0 320 200" fill="none">
      {/* Background concentric rings (ellipses) */}
      <ellipse cx="160" cy="140" rx="110" ry="46" stroke="#ebe8e3" strokeWidth="0.8" />
      <ellipse cx="160" cy="140" rx="85" ry="36" stroke="#dedad4" strokeWidth="0.9" />
      <ellipse cx="160" cy="140" rx="60" ry="25" stroke="#ccc" strokeWidth="0.9" strokeDasharray="3 2" />
      <ellipse cx="160" cy="140" rx="35" ry="15" stroke="#bbb" strokeWidth="0.9" strokeDasharray="2 2" />

      {/* Nodes situated on outer rings */}
      <circle cx="50" cy="140" r="2.5" fill="#1a1a1a" stroke="#1a1a1a" strokeWidth="0.5" />
      <circle cx="270" cy="140" r="2.5" fill="#1a1a1a" stroke="#1a1a1a" strokeWidth="0.5" />
      <circle cx="95" cy="128" r="1.5" fill="#888" />
      <circle cx="225" cy="128" r="1.5" fill="#888" />
      <circle cx="225" cy="152" r="1.5" fill="#888" />
      <circle cx="95" cy="152" r="1.5" fill="#888" />

      {/* Vertical dotted projector line from center of rings to shield */}
      <line x1="160" y1="92" x2="160" y2="140" stroke="#aaa" strokeWidth="0.8" strokeDasharray="3 2" />

      {/* Floating Shield */}
      <g transform="translate(138, 48)">
        {/* Shield body */}
        <path
          d="M0 12 L22 0 L44 12 V34 C44 52 22 64 22 64 C22 64 0 52 0 34 Z"
          fill="white"
          stroke="#1a1a1a"
          strokeWidth="1.2"
        />
        {/* Grid lines inside shield */}
        <line x1="22" y1="0" x2="22" y2="64" stroke="#555" strokeWidth="0.7" />
        <line x1="0" y1="23" x2="44" y2="23" stroke="#555" strokeWidth="0.6" />
        <line x1="0" y1="38" x2="44" y2="38" stroke="#555" strokeWidth="0.6" />

        {/* Checkmark inside shield */}
        <path
          d="M13 32 L19 38 L31 22"
          stroke="#1a1a1a"
          strokeWidth="1.6"
          strokeLinecap="round"
          strokeLinejoin="round"
          fill="none"
        />
      </g>
    </svg>
  );
}

/* ══════════════════════════════════════════════════════
   CAPABILITY CARDS DATA
   ══════════════════════════════════════════════════════ */
const CAPABILITIES = [
  {
    num: '01',
    title: 'Data integration',
    items: ['Data Pipeline Builder', 'Custom transforms', 'Connector Library'],
    Visual: DataIntegrationSVG,
  },
  {
    num: '02',
    title: 'Model integration',
    items: ['Model Ingestion & Registration', 'Model Benchmarking & Evals', 'Production Deployment & Agents'],
    Visual: ModelIntegrationSVG,
  },
  {
    num: '03',
    title: 'Ontology',
    items: ['Entity Types & Schemas', 'Logic & Graph Functions', 'Operational Object Views'],
    Visual: OntologySVG,
  },
  {
    num: '04',
    title: 'Analytics',
    items: ['Visual Explorer', 'Graph Analytics', 'Interactive Notebooks'],
    Visual: AnalyticsSVG,
  },
  {
    num: '05',
    title: 'Application building',
    items: ['App Builder Studio', 'Custom UI Designer', 'Workspace Layouts'],
    Visual: AppBuildingSVG,
  },
  {
    num: '06',
    title: 'Security',
    items: ['Base Access Control', 'Row-Level Privacy', 'Audit Compliance & Governance'],
    Visual: SecuritySVG,
  },
];

const PRODUCTS = [
  { num: 'P/01', tag: 'PIPELINES', title: 'Thesis Connection', desc: 'Unify data from any source. Build enterprise pipelines that power your operations.' },
  { num: 'P/02', tag: 'AI LAYER',  title: 'Thesis Registry',   desc: 'Deploy, evaluate, and operationalize AI models at scale within governed boundaries.' },
  { num: 'P/03', tag: 'KNOWLEDGE', title: 'Thesis Ontology',   desc: 'Model your enterprise with connected objects, relationships, and operational context.' },
  { num: 'P/04', tag: 'ANALYTICS', title: 'Thesis Canvas',     desc: 'Explore data visually. Build collaborative notebooks and live dashboards.' },
  { num: 'P/05', tag: 'BUILDER',   title: 'Thesis Studio',     desc: 'Construct decision apps and operator portals directly on top of your ontology.' },
  { num: 'P/06', tag: 'TRUST',     title: 'Secure Mesh',       desc: 'Row-level and object-level permissions across every surface. Zero tolerance for data leaks.' },
];

/* ══════════════════════════════════════════════════════
   MAIN EXPORT
   ══════════════════════════════════════════════════════ */
export default function PillarsSection() {
  const [tab, setTab] = useState<'capabilities' | 'products'>('capabilities');

  return (
    <section id="pillars" className={styles.section}>
      <div className={styles.inner}>

        {/* ── Header ── */}
        <div className={styles.headerRow}>
          <div>
            <div className={styles.siteTag}>
              <Logo size={14} />
              THESIS AIP
              <span className={styles.siteTagLine} />
            </div>
            <h2 className={styles.title}>Capabilities</h2>
            <p className={styles.desc}>
              Enterprise intelligence capabilities to connect data,
              models, and operations across your organization.
            </p>
          </div>

          <div className={styles.toggleGroup}>
            <button
              onClick={() => setTab('capabilities')}
              className={`${styles.toggleBtn} ${tab === 'capabilities' ? styles.toggleBtnActive : ''}`}
            >
              CAPABILITIES
            </button>
            <button
              onClick={() => setTab('products')}
              className={`${styles.toggleBtn} ${tab === 'products' ? styles.toggleBtnActive : ''}`}
            >
              PRODUCTS
            </button>
          </div>
        </div>

        {/* ── Grid ── */}
        {tab === 'capabilities' ? (
          <div className={styles.grid}>
            {CAPABILITIES.map(c => (
              <div key={c.num} className={styles.card}>
                <span className={styles.cardNum}>{c.num}</span>
                <div className={styles.cardNumBar} />
                <div className={styles.visualWrap}>
                  <c.Visual />
                </div>
                <h3 className={styles.cardTitle}>{c.title}</h3>
                <div className={styles.list}>
                  {c.items.map(item => (
                    <a key={item} href="#request" className={styles.listItem}>
                      <span>{item}</span>
                      <span className={styles.itemArrow}>→</span>
                    </a>
                  ))}
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className={styles.grid}>
            {PRODUCTS.map(p => (
              <div key={p.num} className={styles.prodCard}>
                <div className={styles.prodHeader}>
                  <span className={styles.prodNum}>{p.num}</span>
                  <span className={styles.prodTag}>{p.tag}</span>
                </div>
                <h3 className={styles.prodTitle}>{p.title}</h3>
                <p className={styles.prodDesc}>{p.desc}</p>
              </div>
            ))}
          </div>
        )}

        {/* ── Bottom bar ── */}
        <div className={styles.footerBar}>
          <div className={styles.footerLeft}>
            <Logo size={14} />
            <span>THESIS AIP</span>
          </div>
          <div className={styles.footerRight}>
            <span>REASON. DECIDE. EXECUTE.</span>
            <span className={styles.starIcon}>✦</span>
          </div>
        </div>

      </div>
    </section>
  );
}
