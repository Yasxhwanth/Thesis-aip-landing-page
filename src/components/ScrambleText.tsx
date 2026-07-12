'use client';
import { useEffect, useRef, useState, useCallback } from 'react';

const CHARS = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789#@/\\%!-_';

interface Props {
  text: string;
  className?: string;
  delay?: number;    // ms before starting
  speed?: number;    // ms per character resolve
  trigger?: boolean; // external trigger
  as?: 'h1' | 'h2' | 'h3' | 'h4' | 'span' | 'p';
}

export default function ScrambleText({
  text,
  className = '',
  delay = 0,
  speed = 40,
  trigger = true,
  as: Tag = 'span',
}: Props) {
  const [display, setDisplay] = useState(() => text.split('').map(() => ' '));
  const frameRef = useRef<NodeJS.Timeout | null>(null);
  const resolvedRef = useRef(0);

  const scramble = useCallback(() => {
    resolvedRef.current = 0;
    const chars = text.split('');
    let iteration = 0;

    const tick = () => {
      setDisplay(chars.map((ch, i) => {
        if (ch === ' ') return ' ';
        if (i < resolvedRef.current) return ch;
        return CHARS[Math.floor(Math.random() * CHARS.length)];
      }));
      iteration++;
      if (iteration % Math.max(1, Math.floor(speed / 16)) === 0) {
        resolvedRef.current++;
      }
      if (resolvedRef.current < chars.length) {
        frameRef.current = setTimeout(tick, 16);
      } else {
        setDisplay(chars);
      }
    };

    frameRef.current = setTimeout(tick, delay);
  }, [text, delay, speed]);

  useEffect(() => {
    if (!trigger) return;
    if (frameRef.current) clearTimeout(frameRef.current);
    scramble();
    return () => { if (frameRef.current) clearTimeout(frameRef.current); };
  }, [trigger, scramble]);

  const words = text.split(' ');
  const wordStartIndices: number[] = [];
  let currentIndex = 0;
  for (const word of words) {
    wordStartIndices.push(currentIndex);
    currentIndex += word.length + 1;
  }

  return (
    <Tag className={`mono ${className}`} aria-label={text}>
      {words.map((word, wordIdx) => {
        const wordChars = word.split('');
        const startIndex = wordStartIndices[wordIdx];
        const renderedWord = (
          <span key={wordIdx} style={{ display: 'inline-block', whiteSpace: 'nowrap' }}>
            {wordChars.map((_, localIdx) => {
              const globalIdx = startIndex + localIdx;
              const ch = display[globalIdx] || ' ';
              return (
                <span
                  key={localIdx}
                  style={{ color: ch !== text[globalIdx] && ch !== ' ' ? 'var(--text-dim)' : undefined }}
                >
                  {ch}
                </span>
              );
            })}
          </span>
        );
        return (
          <span key={wordIdx} style={{ display: 'inline-block' }}>
            {renderedWord}
            {wordIdx < words.length - 1 && '\u00A0'}
          </span>
        );
      })}
    </Tag>
  );
}
