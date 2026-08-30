import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'Thesis AIP',
  description: 'Thesis AIP is the enterprise intelligence platform built for modern manufacturing—turning enterprise data into actionable decisions.',
  keywords: ['manufacturing AI', 'industrial intelligence', 'enterprise AI', 'ontology', 'Thesis AIP', 'agentic workflow'],
  openGraph: {
    title: 'Thesis AIP',
    description: 'Thesis AIP is the enterprise intelligence platform built for modern manufacturing—turning enterprise data into actionable decisions.',
    type: 'website',
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <div className="grid-bg" aria-hidden="true" />
        {children}
      </body>
    </html>
  );
}

