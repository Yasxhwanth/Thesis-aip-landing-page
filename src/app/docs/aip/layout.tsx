'use client';
import { useState, useEffect } from 'react';
import { usePathname } from 'next/navigation';
import Link from 'next/link';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { DOCS_SECTIONS } from '@/lib/docsData';
import styles from './DocsLayout.module.css';

export default function DocsLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [prevPathname, setPrevPathname] = useState(pathname);

  // Close sidebar on page changes (render-time state adjustment)
  if (pathname !== prevPathname) {
    setPrevPathname(pathname);
    setMobileOpen(false);
  }

  // Prevent background scroll when mobile sidebar is open
  useEffect(() => {
    if (mobileOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [mobileOpen]);

  // Find active label for mobile header
  const getActiveTitle = () => {
    for (const section of DOCS_SECTIONS) {
      const page = section.pages.find(p => `/docs/aip/${p.slug}` === pathname);
      if (page) return page.label;
    }
    return 'Documentation';
  };

  const sidebarContent = (
    <aside className={`${styles.sidebar} ${mobileOpen ? styles.sidebarOpen : ''}`}>
      {DOCS_SECTIONS.map((section, sIdx) => (
        <div key={sIdx} className={styles.section}>
          <h3 className={styles.sectionTitle}>{section.title}</h3>
          <ul className={styles.list}>
            {section.pages.map((page, pIdx) => {
              const href = `/docs/aip/${page.slug}`;
              const isActive = pathname === href;
              return (
                <li key={pIdx}>
                  <Link
                    href={href}
                    className={`${styles.link} ${isActive ? styles.activeLink : ''}`}
                  >
                    {page.label}
                  </Link>
                </li>
              );
            })}
          </ul>
        </div>
      ))}
    </aside>
  );

  return (
    <div className={styles.docsWrapper}>
      <Header />
      
      {/* Mobile Sticky Bar for Navigation Toggle */}
      <div className={styles.mobileToggleBar}>
        <button 
          className={styles.toggleBtn}
          onClick={() => setMobileOpen(prev => !prev)}
          aria-expanded={mobileOpen}
          aria-label="Toggle Documentation Menu"
        >
          <span>{mobileOpen ? '✕' : '☰'}</span> MENU
        </button>
        <span className={styles.mobileTitle}>{"// "}{getActiveTitle()}</span>
      </div>

      <div className={styles.docsContainer}>
        {sidebarContent}
        
        <main className={styles.mainContent}>
          {children}
        </main>
      </div>

      <Footer />
    </div>
  );
}
