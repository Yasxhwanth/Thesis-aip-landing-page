import { notFound } from 'next/navigation';
import type { Metadata } from 'next';
import { DOCS_DATA } from '@/lib/docsData';
import styles from './DocPage.module.css';

interface PageProps {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return Object.keys(DOCS_DATA).map(slug => ({ slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const page = DOCS_DATA[slug];
  if (!page) return { title: 'Page Not Found — Thesis AIP' };
  
  return {
    title: `${page.title} — Thesis AIP Documentation`,
    description: page.description,
  };
}

// Inline formatting helper for bold text and inline code ticks
function formatText(text: string) {
  if (!text) return '';
  const parts = text.split(/(\*\*.*?\*\*|`.*?`)/g);
  return parts.map((part, index) => {
    if (part.startsWith('**') && part.endsWith('**')) {
      return <strong key={index}>{part.slice(2, -2)}</strong>;
    }
    if (part.startsWith('`') && part.endsWith('`')) {
      return <code key={index} className={styles.inlineCode}>{part.slice(1, -1)}</code>;
    }
    return part;
  });
}

export default async function DocArticlePage({ params }: PageProps) {
  const { slug } = await params;
  const page = DOCS_DATA[slug];
  
  if (!page) {
    notFound();
  }

  return (
    <article className={styles.article}>
      <span className={styles.eyebrow}>{page.section}</span>
      <h1 className={styles.title}>{page.title}</h1>
      <p className={styles.desc}>{page.description}</p>

      <div className={styles.content}>
        {page.blocks.map((block, idx) => {
          switch (block.type) {
            case 'heading':
              if (block.level === 1) return null; // Already rendered main title
              if (block.level === 2) {
                return (
                  <h2 key={idx} className={styles.h2} id={block.text?.toLowerCase().replace(/\s+/g, '-')}>
                    {block.text}
                  </h2>
                );
              }
              return (
                <h3 key={idx} className={styles.h3} id={block.text?.toLowerCase().replace(/\s+/g, '-')}>
                  {block.text}
                </h3>
              );

            case 'paragraph':
              return (
                <p key={idx} className={styles.p}>
                  {formatText(block.text || '')}
                </p>
              );

            case 'list':
              return (
                <ul key={idx} className={styles.list}>
                  {block.items?.map((item, lIdx) => (
                    <li key={lIdx} className={styles.listItem}>
                      {formatText(item)}
                    </li>
                  ))}
                </ul>
              );

            case 'alert': {
              const alertClass = 
                block.alertType === 'tip' ? styles.alertTip :
                block.alertType === 'important' ? styles.alertImportant :
                block.alertType === 'warning' ? styles.alertWarning :
                block.alertType === 'caution' ? styles.alertCaution :
                styles.alertNote;
              
              return (
                <div key={idx} className={`${styles.alert} ${alertClass}`}>
                  <div className={styles.alertContent}>
                    <span className={styles.alertLabel}>{block.alertType || 'note'}</span>
                    <p>{formatText(block.text || '')}</p>
                  </div>
                </div>
              );
            }

            case 'code':
              return (
                <div key={idx} className={styles.codeContainer}>
                  <div className={styles.codeBar}>
                    <span className={styles.codeLang}>{"// "}{block.language || 'code'}</span>
                    <div className={styles.codeDots}>
                      <span />
                      <span />
                      <span />
                    </div>
                  </div>
                  <pre className={styles.pre}>
                    <code className={styles.code}>
                      {block.code}
                    </code>
                  </pre>
                </div>
              );

            case 'image':
              return (
                <div key={idx} className={styles.imageContainer}>
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={block.src} alt={block.alt || 'Thesis AIP Diagram'} className={styles.image} />
                  {block.caption && <span className={styles.imageCaption}>{block.caption}</span>}
                </div>
              );

            case 'table':
              return (
                <div key={idx} className={styles.tableContainer}>
                  <table className={styles.table}>
                    <thead>
                      <tr>
                        {block.headers?.map((header, hIdx) => (
                          <th key={hIdx} className={styles.th}>
                            {header}
                          </th>
                        ))}
                      </tr>
                    </thead>
                    <tbody>
                      {block.rows?.map((row, rIdx) => (
                        <tr key={rIdx} className={styles.tr}>
                          {row.map((cell, cIdx) => (
                            <td key={cIdx} className={styles.td}>
                              {formatText(cell)}
                            </td>
                          ))}
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              );

            default:
              return null;
          }
        })}
      </div>
    </article>
  );
}
