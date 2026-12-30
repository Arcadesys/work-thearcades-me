import { triageHook } from './triage-links';
import posthog from 'posthog-js';
import { campaignProperties, caseStudySlug, collectionEnvironment, isPrivateAnalyticsPath, outgoingEvent, readingContentType, referrerDomain, safePath, sanitizeProperties, type AnalyticsEvent } from './analytics-policy';
import { sanitizeEngagement, type EngagementSnapshot } from './reading-engagement';

const DEFAULT_POSTHOG_KEY = 'phc_wH8qGy3tzYkfwDCLe9rZuBPxP7kaXWVocAnj6vVJFnaa';
const DEFAULT_POSTHOG_HOST = 'https://us.i.posthog.com';

let enabled = false;
let entry: Record<string, string> = {};
let lastPath: string | undefined;
let firstPage = true;

export function initializeAnalytics() {
  if (isPrivateAnalyticsPath(location.pathname)) return;

  const environment = collectionEnvironment(
    location.hostname,
    process.env.NEXT_PUBLIC_VERCEL_ENV,
    process.env.NEXT_PUBLIC_POSTHOG_PREVIEW_ENABLED,
  );
  const token = process.env.NEXT_PUBLIC_POSTHOG_KEY ?? DEFAULT_POSTHOG_KEY;
  const host = process.env.NEXT_PUBLIC_POSTHOG_HOST ?? DEFAULT_POSTHOG_HOST;

  if (!environment || !['https://us.i.posthog.com', 'https://eu.i.posthog.com'].includes(host)) return;

  try {
    // If session storage is unavailable, fail closed rather than persist elsewhere.
    sessionStorage.setItem('work-analytics-check', '1');
    sessionStorage.removeItem('work-analytics-check');

    const hook = triageHook(location.pathname);
    const explicit = campaignProperties(location.search);
    const campaign = hook && !Object.keys(explicit).length
      ? { utm_source: 'linkedin', utm_medium: 'social', utm_campaign: 'triage_jan27', utm_content: hook }
      : explicit;
    entry = {
      ...campaign,
      landing_page: safePath(location.pathname),
      referring_domain: referrerDomain(document.referrer),
    };

    const savedEntry = sessionStorage.getItem('work-analytics-entry');
    if (savedEntry && !hook) {
      const saved = sanitizeProperties(JSON.parse(savedEntry));
      entry = Object.fromEntries(
        Object.entries(saved).filter(
          ([key, value]) =>
            typeof value === 'string'
            && (key.startsWith('utm_') || key === 'landing_page' || key === 'referring_domain'),
        ),
      ) as Record<string, string>;
    } else {
      sessionStorage.setItem('work-analytics-entry', JSON.stringify(entry));
    }

    posthog.init(token, {
      api_host: host,
      persistence: 'sessionStorage',
      person_profiles: 'never',
      autocapture: false,
      capture_pageview: false,
      capture_pageleave: false,
      capture_dead_clicks: false,
      rageclick: false,
      capture_exceptions: false,
      capture_heatmaps: false,
      capture_performance: false,
      disable_session_recording: true,
      disable_capture_url_hashes: true,
      disable_scroll_properties: true,
      enable_recording_console_log: false,
      disable_surveys: true,
      disable_product_tours: true,
      disable_conversations: true,
      disable_web_experiments: true,
      disable_external_dependency_loading: true,
      advanced_disable_flags: true,
      advanced_disable_toolbar_metrics: true,
      save_referrer: false,
      save_campaign_params: false,
      ip: false,
      before_send: event => outgoingEvent(event, token),
    });

    enabled = true;
  } catch {
    enabled = false;
  }
}

export function track(name: AnalyticsEvent, properties: Record<string, string | number> = {}) {
  if (typeof location !== 'undefined' && isPrivateAnalyticsPath(location.pathname)) return;
  if (!enabled) return;

  try {
    posthog.capture(name, {
      ...entry,
      ...properties,
      hostname: location.hostname,
      pathname: safePath(location.pathname),
      environment: collectionEnvironment(
        location.hostname,
        process.env.NEXT_PUBLIC_VERCEL_ENV,
        process.env.NEXT_PUBLIC_POSTHOG_PREVIEW_ENABLED,
      ),
    });
  } catch {
    // Analytics must never interfere with navigation.
  }
}

/** Capture the original public path and entry attribution before navigation cleanup. */
export function createEngagementSender(pathname: string) {
  const environment = collectionEnvironment(location.hostname, process.env.NEXT_PUBLIC_VERCEL_ENV, process.env.NEXT_PUBLIC_POSTHOG_PREVIEW_ENABLED);
  const permitted = enabled && environment && readingContentType(pathname);
  // The SDK owns native session/window identity at capture time; do not override it.
  const context = { ...entry, hostname: location.hostname, pathname: safePath(pathname), environment };
  return (snapshot: EngagementSnapshot) => {
    const safe = sanitizeEngagement(snapshot);
    if (!permitted || !safe) return;
    try {
      // Final unload receipts must bypass the batching queue; delivery remains best effort.
      posthog.capture('reading-engagement', { ...context, ...safe }, safe.engagement_checkpoint === 'final'
        ? { send_instantly: true, transport: 'sendBeacon' } : undefined);
    } catch { /* Reading and navigation remain available. */ }
  };
}

export function trackNavigation(pathname: string) {
  if (isPrivateAnalyticsPath(pathname)) return;
  if (lastPath === pathname) return;

  lastPath = pathname;
  track('$pageview');

  if (firstPage && Object.keys(entry).some(key => key.startsWith('utm_'))) {
    track('campaign_landing');
  }
  firstPage = false;

  const slug = caseStudySlug(pathname);
  if (slug) track('case_study_view', { slug });
}
