'use client';

import { useState } from 'react';

type Props = { path: string; title: string; kind: 'article' | 'case study' };

export function ShareReading({ path, title, kind }: Props) {
  const [status, setStatus] = useState('');
  // Use the editorial canonical, never the visitor's address or campaign parameters.
  const url = new URL(path, 'https://work.thearcades.me');
  url.search = new URLSearchParams({
    utm_source: 'reader', utm_medium: 'share', utm_campaign: 'work_reading',
    utm_content: kind === 'article' ? 'article' : 'case_study',
  }).toString();

  async function share() {
    setStatus('');
    if (navigator.share) {
      try {
        await navigator.share({ title, url: url.href });
        return;
      } catch (error) {
        if (error instanceof DOMException && error.name === 'AbortError') return;
      }
    }
    try {
      await navigator.clipboard.writeText(url.href);
      setStatus('Link copied.');
    } catch {
      setStatus(url.href);
    }
  }

  return (
    <div className="reading-share">
      <button className="btn btn-outline" type="button" onClick={share}>Share this {kind}</button>
      <span role="status">{status}</span>
    </div>
  );
}
