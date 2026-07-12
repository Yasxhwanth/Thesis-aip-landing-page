import type { Metadata } from 'next';
import './globals.css';
import { ThemeProvider } from '@/components/ThemeProvider';

export const metadata: Metadata = {
  title: 'Thesis AIP // Manufacturing Intelligence Platform',
  description: 'We\'re building Thesis AIP to become the enterprise intelligence platform for modern manufacturing—connecting machines, people, data, and AI agents into a unified operational model that helps teams make faster, better-informed decisions.',
  keywords: ['manufacturing AI', 'industrial intelligence', 'enterprise AI', 'ontology', 'Thesis AIP', 'agentic workflow'],
  openGraph: {
    title: 'Thesis AIP // Manufacturing Intelligence Platform',
    description: 'We\'re building Thesis AIP to become the enterprise intelligence platform for modern manufacturing.',
    type: 'website',
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body suppressHydrationWarning>
        <ThemeProvider>
          <div className="grid-bg" aria-hidden="true" />
          {children}
        </ThemeProvider>
      </body>
    </html>
  );
}

