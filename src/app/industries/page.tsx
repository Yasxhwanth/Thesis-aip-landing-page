import { Metadata } from 'next';
import Link from 'next/link';
import { INDUSTRIES } from '@/lib/industries';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import styles from './IndustriesIndex.module.css';

export const metadata: Metadata = {
  title: 'Industries — Thesis AIP',
  description: 'Explore how Thesis AIP solves complex problems across 12 industries in days, not years.',
};

export default function IndustriesIndexPage() {
  return (
    <>
      <Header />
      <main>
        <section className={styles.hero}>
          <div className={styles.heroInner}>
            <span className="meta">ALL INDUSTRIES</span>
            <h1 className={styles.heroTitle}>SOLVING COMPLEX PROBLEMS ACROSS ALL INDUSTRIES IN DAYS, NOT YEARS.</h1>
            <p className={styles.heroDesc}>
              Thesis AIP deploys a unified ontology, pipeline, and AI agent stack across every vertical —
              connecting siloed enterprise data into a living graph that powers real decisions.
            </p>
          </div>
        </section>

        <section className={styles.gridSection}>
          <div className={styles.gridInner}>
            {INDUSTRIES.map(ind => (
              <Link key={ind.slug} href={`/industries/${ind.slug}`} className={styles.card}>
                <div className={styles.cardHead}>
                  <span className={styles.cardArrow}>↗</span>
                </div>
                <h2 className={styles.cardTitle}>{ind.label}</h2>
                <p className={styles.cardTagline}>{ind.tagline}</p>
                <div className={styles.cardUseCases}>
                  {ind.useCases.map(uc => (
                    <span key={uc.title} className={styles.cardUC}>▪ {uc.title}</span>
                  ))}
                </div>
              </Link>
            ))}
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
