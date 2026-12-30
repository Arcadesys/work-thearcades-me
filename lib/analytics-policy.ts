import { triageHook } from './triage-links';
import { sanitizeEngagement } from './reading-engagement';

export const eventNames = ['$pageview', 'case_study_view', 'resume_click', 'contact_click', 'booking_click', 'triage_skill_download', 'image_ratchet_skill_download', 'subscribe_submit_intent', 'subscribe_request_accepted', 'campaign_landing', 'subscribe_verification_requested', 'subscribe_request_failed', 'reading-engagement', 'toy_started', 'first_choice_made', 'toy_completed', 'toy_restarted', 'next_toy_started'] as const;
export type AnalyticsEvent = typeof eventNames[number];

type CapturedEvent = {
  event: string;
  uuid?: string;
  timestamp?: Date;
  properties?: Record<string, unknown>;
};

const safeValue = /^[a-z0-9_-]{1,64}$/;
const safeHost = /^[a-z0-9.-]{1,253}$/;
const safeUserAgent = /^[\x20-\x7e]{1,512}$/;

export function campaignProperties(search: string): Record<string, string> {
  const parameters = new URLSearchParams(search);
  return Object.fromEntries(['source', 'medium', 'campaign', 'content'].flatMap(key => {
    const value = parameters.get(`utm_${key}`)?.toLowerCase();
    return value && safeValue.test(value) ? [[`utm_${key}`, value]] : [];
  }));
}

export function collectionEnvironment(hostname: string, environment?: string, preview?: string) {
  // The canonical hostname is itself sufficient evidence that this is production.
  // Requiring a browser-exposed Vercel env var caused production analytics to fail
  // closed when that optional variable was not configured.
  if (hostname === 'work.thearcades.me') return 'production';
  if (environment === 'preview' && preview === 'true' && hostname.endsWith('.vercel.app')) return 'preview';
  return null;
}

export function safePath(path: string) {
  if (triageHook(path)) return '/layoff-triage';
  // Public route shapes only; unknown paths cannot leak user-entered URL data.
  return /^\/(?:work-with-me|resume|privacy|layoff-triage|engineering|guides(?:\/how-to-make-ai-generated-pictures-that-arent-slop)?|blog(?:\/(?:tag\/)?[a-z0-9-]+)?|work\/(?:heinlein|bunch|guaranteed-rate|ai-enablement|job-search-cockpit))?\/?$/.test(path) ? path : '/other';
}

export function caseStudySlug(path: string) {
  return /^\/work\/(heinlein|bunch|guaranteed-rate|ai-enablement|job-search-cockpit)\/?$/.exec(path)?.[1];
}

export function isPrivateAnalyticsPath(path: string) {
  return path === '/jobs' || path.startsWith('/jobs/')
    || path === '/api/jobs' || path.startsWith('/api/jobs/')
    || path === '/newsletter/verify' || path === '/newsletter/unsubscribe';
}

export function readingContentType(path: string): 'article' | 'case_study' | 'resume' | null {
  if (path === '/resume') return 'resume';
  if (caseStudySlug(path)) return 'case_study';
  if (/^\/blog\/[a-z0-9-]+$/.test(path)) return 'article';
  return null;
}

export function referrerDomain(referrer: string) {
  try {
    const url = new URL(referrer);
    return /^https?:$/.test(url.protocol) ? url.hostname : '';
  } catch {
    return '';
  }
}

export function sanitizeProperties(properties: Record<string, unknown>) {
  const clean: Record<string, unknown> = {};

  for (const key of ['distinct_id', '$session_id', '$window_id', '$lib', '$lib_version']) {
    const value = properties[key];
    if (typeof value === 'string' && /^[a-zA-Z0-9_.-]{1,100}$/.test(value)) clean[key] = value;
  }

  // Keep the SDK-provided browser user agent only for PostHog's traffic
  // classification. It remains event-scoped: person profiles and IP enrichment
  // stay disabled, and malformed/control-bearing values fail closed.
  const rawUserAgent = properties.$raw_user_agent;
  if (typeof rawUserAgent === 'string' && safeUserAgent.test(rawUserAgent)) {
    clean.$raw_user_agent = rawUserAgent;
  }

  for (const key of ['placement', 'slug', 'utm_source', 'utm_medium', 'utm_campaign', 'utm_content']) {
    const value = properties[key];
    if (typeof value === 'string' && safeValue.test(value)) clean[key] = value;
  }

  for (const key of ['hostname', 'referring_domain']) {
    const value = properties[key];
    if (typeof value === 'string' && safeHost.test(value)) clean[key] = value;
  }

  for (const key of ['pathname', 'landing_page']) {
    if (typeof properties[key] === 'string') clean[key] = safePath(properties[key]);
  }

  if (properties.environment === 'production' || properties.environment === 'preview') {
    clean.environment = properties.environment;
  }

  // Reconstruct only privacy-safe PostHog Web Analytics properties from the
  // allowlisted host/path/referrer values. This makes native page, source,
  // channel, and session reports work without leaking query strings/fragments.
  const hostname = typeof clean.hostname === 'string' ? clean.hostname : undefined;
  const pathname = typeof clean.pathname === 'string' ? clean.pathname : undefined;
  const referringDomain = typeof clean.referring_domain === 'string' ? clean.referring_domain : undefined;

  if (hostname && pathname) {
    clean.$host = hostname;
    clean.$pathname = pathname;
    clean.$current_url = `https://${hostname}${pathname}`;
  }
  if (referringDomain) {
    clean.$referrer = `https://${referringDomain}`;
    clean.$referring_domain = referringDomain;
  }

  clean.$process_person_profile = false;
  clean.$geoip_disable = true;
  clean.$ip = '0.0.0.0';
  return clean;
}

export function outgoingEvent(event: CapturedEvent | null, token: string) {
  if (!event || !event.uuid || !event.timestamp || !eventNames.includes(event.event as AnalyticsEvent)) return null;
  const routeValues = [event.properties?.pathname, event.properties?.landing_page];
  if (routeValues.some(value => typeof value === 'string' && isPrivateAnalyticsPath(value))) return null;

  const properties = sanitizeProperties(event.properties ?? {});
  if (event.event === 'reading-engagement') {
    const contentType = readingContentType(String(properties.pathname));
    const metrics = sanitizeEngagement(event.properties ?? {});
    if (!contentType || !metrics) return null;
    Object.assign(properties, metrics, { content_type: contentType });
  }
  if (event.event === 'resume_click') {
    const value = event.properties?.interaction_type;
    const kind = typeof value === 'string' ? value : undefined;
    properties.interaction_type = ['resume_pdf', 'resume_text'].includes(String(kind)) ? kind : 'resume_navigation';
    properties.conversion_stage = kind === 'resume_pdf' || kind === 'resume_text' ? 'resume_download_intent' : 'resume_navigation_intent';
  }
  if (event.event === 'contact_click') properties.conversion_stage = 'contact_intent';
  if (event.event === 'booking_click') properties.conversion_stage = 'booking_intent';
  if (event.event === 'subscribe_submit_intent') properties.conversion_stage = 'request_intent';
  if (event.event === 'subscribe_verification_requested') properties.conversion_stage = 'verification_request_accepted';
  if (event.event === 'subscribe_request_failed') properties.conversion_stage = 'request_failed';
  // Historical verification-page name is retained for old callers, never called active signup.
  if (event.event === 'subscribe_request_accepted') properties.conversion_stage = 'first_party_verification_accepted';
  const outgoingProperties: Record<string, unknown> & { token: string } = { ...properties, token };

  return {
    event: event.event,
    uuid: event.uuid,
    timestamp: event.timestamp,
    // Reconstruct the SDK payload so top-level $set/$set_once cannot update people.
    properties: outgoingProperties,
  };
}
