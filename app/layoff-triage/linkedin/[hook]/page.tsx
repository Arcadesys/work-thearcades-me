import type { Metadata } from 'next';
import { triageHooks, triageLink } from '@/lib/triage-links';
import Triage, { metadata } from '../../page';

export const dynamicParams = false;
export const generateStaticParams = () => triageHooks.map(hook => ({ hook }));

export async function generateMetadata({ params }: { params: Promise<{ hook: string }> }): Promise<Metadata> {
  const { hook } = await params;
  // A separate social identity, never a second search result.
  const images = [{ url: '/layoff-triage/opengraph-image', alt: 'Career Coach in a Bottle: The Layoff Triage Skill' }];
  return {
    ...metadata,
    alternates: null,
    robots: { index: false, follow: true },
    openGraph: { ...metadata.openGraph, url: triageLink(hook), images },
    twitter: { ...metadata.twitter, images },
  };
}

export default Triage;
