'use client';
import Link from 'next/link';
import Image from 'next/image';
import { useState, useEffect, useRef } from 'react';
import { Industry, INDUSTRIES } from '@/lib/industries';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import ScrambleText from '@/components/ScrambleText';
import styles from './IndustryPage.module.css';

export default function IndustryPageClient({ industry }: { industry: Industry }) {
  const [visible, setVisible] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const t = setTimeout(() => setVisible(true), 200);
    return () => clearTimeout(t);
  }, []);

  return (
    <>
      <Header />
      <main>
        {/* ── Hero ── */}
        <section className={styles.hero}>
          {/* Background photo */}
          {industry.photo && (
            <Image
              src={industry.photo}
              alt={industry.label}
              fill
              priority
              quality={85}
              className={styles.heroBgImg}
            />
          )}
          <div className={styles.heroOverlay} />

          <div className={styles.heroInner}>
            <div className={styles.breadcrumb}>
              <Link href="/#industries" className={styles.breadcrumbLink}>Thesis AIP</Link>
              <span className={styles.breadcrumbSep}>›</span>
              <Link href="/industries" className={styles.breadcrumbLink}>Industries</Link>
              <span className={styles.breadcrumbSep}>›</span>
              <span className={styles.breadcrumbCurrent}>{industry.label}</span>
            </div>

            <div className={styles.heroContent}>
              <div className={styles.heroLeft}>
                <span className="meta" style={{ color: 'rgba(255,255,255,0.5)' }}>INDUSTRY VERTICAL</span>
                <ScrambleText
                  as="h1"
                  text={industry.headline || industry.label}
                  className={styles.heroTitle}
                  trigger={visible}
                />
                <p className={styles.heroTagline}>{industry.subheading || industry.tagline}</p>
              </div>
            </div>
          </div>
        </section>

        {/* ── Problem / Solution or Custom Overview Details ── */}
        {industry.descriptionParagraphs ? (
          <>
            <section className={styles.detailsSection}>
              <div className={styles.detailsInner}>
                <div className={styles.descCol}>
                  <span className="section-eyebrow">OVERVIEW</span>
                  {industry.descriptionParagraphs.map((p, idx) => (
                    <p key={idx} className={styles.descPara}>{p}</p>
                  ))}
                </div>
                <div className={styles.listsCol}>
                  <div className={styles.listBlock}>
                    <span className={styles.listTitle}>BUILT FOR</span>
                    <div className={styles.pillsGrid}>
                      {industry.builtFor?.map(item => (
                        <span key={item} className={styles.pill}>{item}</span>
                      ))}
                    </div>
                  </div>
                  <div className={styles.listBlock}>
                    <span className={styles.listTitle}>DESIGNED TO SUPPORT</span>
                    <div className={styles.pillsGrid}>
                      {industry.designedToSupport?.map(item => (
                        <span key={item} className={`${styles.pill} ${styles.pillAccent}`}>{item}</span>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </section>

            {industry.vision && (
              <section className={styles.visionSection}>
                <div className={styles.visionInner}>
                  <span className="section-eyebrow">OUR VISION</span>
                  <blockquote className={styles.visionQuote}>
                    &ldquo;{industry.vision}&rdquo;
                  </blockquote>
                </div>
              </section>
            )}
          </>
        ) : (
          <section className={styles.psSection}>
            <div className={styles.psInner}>
              <div className={styles.psCard}>
                <span className={styles.psEyebrow}>THE CHALLENGE</span>
                <p className={styles.psBody}>{industry.challenge}</p>
              </div>
              <div className={styles.psArrow}>→</div>
              <div className={`${styles.psCard} ${styles.psCardSolution}`}>
                <span className={styles.psEyebrow}>THE THESIS AIP VISION</span>
                <p className={styles.psBody}>{industry.solution}</p>
              </div>
            </div>
          </section>
        )}

        {/* ── Use Cases ── */}
        <section ref={ref} className={styles.useCasesSection}>
          <div className={styles.useCasesInner}>
            <div className="section-header">
              <span className="section-eyebrow">AIP APPLICATIONS</span>
              <h2 className="section-title">HOW THESIS AIP WILL TRANSFORM {industry.label.toUpperCase()}</h2>
              <p className="section-desc">Our active deployment use cases for this vertical — four high-impact operational patterns currently running in production.</p>
            </div>

            <div className={styles.useCasesGrid}>
              {industry.useCases.map((uc, i) => (
                <div
                  key={uc.title}
                  className={`${styles.ucCard} ${visible ? styles.ucCardVisible : ''}`}
                  style={{ animationDelay: `${i * 100}ms` }}
                >
                  <div className={styles.ucTop}>
                    <span className={styles.ucNum}>0{i + 1}</span>
                    <span className="tag">{uc.tag}</span>
                  </div>
                  <h3 className={styles.ucTitle}>{uc.title}</h3>
                  <p className={styles.ucBody}>{uc.body}</p>

                  {/* AIP pillars involved */}
                  <div className={styles.ucPillars}>
                    <span className={styles.ucPillarLabel}>AIP LAYERS INVOLVED</span>
                    <div className={styles.ucPillarTags}>
                      {['ONTOLOGY', 'PIPELINES', 'AIP LOGIC'].map(p => (
                        <span key={p} className={styles.ucPillarTag}>▪ {p}</span>
                      ))}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ── Architecture note ── */}
        <section className={styles.archSection}>
          <div className={styles.archInner}>
            <div className={styles.archConsole}>
              <div className={styles.archConsoleBar}>
                <span>THESIS AIP {"//"} {industry.label.toUpperCase()} — ROADMAP PREVIEW</span>
                <span className={styles.archStatus}>
                  <span className="pulse-dot" />
                  BUILDING
                </span>
              </div>
              <div className={styles.archConsoleBody}>
                <div className={styles.archLine}><span className={styles.archDim}>{"//"}</span> Proposed deployment architecture for {industry.label}</div>
                <div className={styles.archLine}><span className={styles.archDim}>[DESIGN]</span> Ontology schema: {industry.useCases.length * 12} entities mapped to domain</div>
                <div className={styles.archLine}><span className={styles.archDim}>[DESIGN]</span> Pipeline builder: {industry.useCases.length} core data transformation workflows planned</div>
                <div className={styles.archLine}><span className={styles.archDim}>[DESIGN]</span> AIP Logic agents: {industry.useCases.length} decision agents in design phase</div>
                <div className={styles.archLine}><span className={styles.archDim}>[DESIGN]</span> Permission model: row-level ACL and classification marking planned</div>
                <div className={styles.archLine}><span className={styles.archOk}>[IN DEV]</span> Thesis AIP for {industry.label} — Status: PLANNING // Join waitlist</div>
                <div className={styles.archCursor}>▌</div>
              </div>
            </div>
          </div>
        </section>

        {/* ── Other Industries ── */}
        <section className={styles.otherSection}>
          <div className={styles.otherInner}>
            <span className="section-eyebrow" style={{ paddingLeft: 20, borderLeft: '2px solid var(--accent)' }}>OTHER VERTICALS</span>
            <div className={styles.otherGrid}>
              {INDUSTRIES.filter(i => i.slug !== industry.slug).slice(0, 6).map(i => (
                <Link key={i.slug} href={`/industries/${i.slug}`} className={styles.otherCard}>
                  <span className={styles.otherLabel}>{i.label}</span>
                  <span className={styles.otherArrow}>→</span>
                </Link>
              ))}
            </div>
            <Link href="/industries" className={`btn btn-ghost ${styles.allLink}`}>VIEW ALL 12 INDUSTRIES →</Link>
          </div>
        </section>

        {/* ── CTA ── */}
        <section className={styles.ctaSection}>
          <div className={styles.ctaInner}>
            <h2 className={styles.ctaTitle}>DEPLOY THESIS AIP FOR {industry.label.toUpperCase()}</h2>
            <p className={styles.ctaDesc}>Thesis AIP provides pre-configured templates and custom Ontology integrations for {industry.label}. Start your deployment today.</p>
            <div className={styles.ctaBtns}>
              <Link href="/#request" className="btn btn-primary">REQUEST DEPLOYMENT ACCESS ↗</Link>
              <Link href="/industries" className="btn btn-ghost">EXPLORE OTHER INDUSTRIES →</Link>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
