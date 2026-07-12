import { INDUSTRIES, getIndustry } from '@/lib/industries';
import { notFound } from 'next/navigation';
import type { Metadata } from 'next';
import IndustryPageClient from './IndustryPageClient';

export function generateStaticParams() {
  return INDUSTRIES.map(i => ({ slug: i.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const industry = getIndustry(slug);
  if (!industry) return { title: 'Industry Not Found' };
  return {
    title: `${industry.label} — Thesis AIP`,
    description: industry.solution,
  };
}

export default async function IndustryPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const industry = getIndustry(slug);
  if (!industry) notFound();
  return <IndustryPageClient industry={industry} />;
}
