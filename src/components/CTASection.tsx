'use client';
import { useState, FormEvent } from 'react';
import Link from 'next/link';
import styles from './CTASection.module.css';

export default function CTASection() {
  const [email, setEmail] = useState('');
  const [status, setStatus] = useState<'idle' | 'sending' | 'done'>('idle');
  const [msg, setMsg] = useState('');

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!email.trim()) return;
    setStatus('sending');
    setTimeout(() => {
      setStatus('done');
      setMsg(`WAITLIST POSITION CONFIRMED — REF: THESIS-${Math.floor(100000 + Math.random() * 900000)}`);
      setEmail('');
    }, 1400);
  };

  return (
    <section id="request" className={styles.section}>
      {/* Tile 1 — light: Request Early Access */}
      <div className={styles.tileLight}>
        <div className={styles.tileInner}>
          <h2 className={styles.tileTitle}>Get Early Access</h2>
          <p className={styles.tileDesc}>
            Join the waitlist for Thesis AIP. Be the first to try our manufacturing intelligence platform when we launch developer sandboxes.
          </p>
          <form className={styles.form} onSubmit={handleSubmit}>
            <input
              type="email"
              required
              value={email}
              onChange={e => setEmail(e.target.value)}
              placeholder="WORK EMAIL"
              className={styles.input}
              disabled={status !== 'idle'}
            />
            <button type="submit" className={styles.btnDark} disabled={status !== 'idle'}>
              {status === 'sending' ? 'JOINING...' : 'JOIN THE WAITLIST →'}
            </button>
          </form>
          {msg && <p className={styles.feedback}>{msg}</p>}
        </div>
      </div>

      <div className={styles.tileDark}>
        <div className={styles.tileInner}>
          <h2 className={`${styles.tileTitle} ${styles.tileTitleLight}`}>See It In Action</h2>
          <p className={`${styles.tileDesc} ${styles.tileDescLight}`}>
            Thesis AIP is being built for 13 enterprise verticals — from manufacturing and logistics to healthcare and finance. Explore how the platform applies across industries.
          </p>
          <Link href="/industries" className={styles.btnLight}>
            EXPLORE INDUSTRIES →
          </Link>
        </div>
      </div>
    </section>
  );
}
