import type { Metadata } from 'next';
import './globals.css';
import { ThemeProvider } from '@/components/ThemeProvider';

export const metadata: Metadata = {
  title: 'Thesis AIP // Turning Enterprise Data into Actionable Decisions',
  description: 'Thesis AIP is the enterprise intelligence platform built for modern manufacturing—turning enterprise data into actionable decisions.',
  keywords: ['manufacturing AI', 'industrial intelligence', 'enterprise AI', 'ontology', 'Thesis AIP', 'agentic workflow'],
  openGraph: {
    title: 'Thesis AIP // Turning Enterprise Data into Actionable Decisions',
    description: 'Thesis AIP is the enterprise intelligence platform built for modern manufacturing—turning enterprise data into actionable decisions.',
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

