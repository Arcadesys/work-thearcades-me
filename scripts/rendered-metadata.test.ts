/**
 * Checks the metadata Next.js actually emitted, not the source config. Run after
 * `npm run build` with `npm run test:rendered`; it fails if no build exists.
 */
import assert from 'node:assert/strict';
import { existsSync, readdirSync, readFileSync, statSync } from 'node:fs';
import { join, relative } from 'node:path';
import { test } from 'node:test';
import { publicPosts } from '../lib/blog';
import { postHref } from '../lib/original-edition';

const SITE_URL = 'https://work.thearcades.me';
const APP_DIR = join(process.cwd(), '.next', 'server', 'app');

function html(route: string): string {
  const file = join(APP_DIR, route === '/' ? 'index.html' : `${route.slice(1)}.html`);
  assert(existsSync(file), `missing prerendered ${route}; run npm run build first`);
  return readFileSync(file, 'utf8');
}

function all(source: string, pattern: RegExp): string[] {
  return [...source.matchAll(pattern)].map((match) => match[1]);
}

const canonicals = (source: string) => all(source, /<link rel="canonical" href="([^"]*)"/g);
const ogUrls = (source: string) => all(source, /<meta property="og:url" content="([^"]*)"/g);
const titles = (source: string) => all(source, /<title>([^<]*)<\/title>/g);

const indexable: Array<{ route: string; title: string }> = [
  { route: '/', title: 'Hands-On AI Builder | Austen Tucker-Crowder' },
  { route: '/work-with-me', title: 'AI Building &amp; Workflow Consulting — Austen Tucker-Crowder' },
  { route: '/layoff-triage', title: 'Career Coach in a Bottle: The Layoff Triage Skill — Austen Tucker-Crowder' },
  { route: '/blog/when-in-crisis-make-tea', title: 'What I Did After a Layoff: Start With Tea — Austen Tucker-Crowder' },
  { route: '/blog/the-work-didnt-disappear', title: 'The Work Didn’t Disappear — Austen Tucker-Crowder' },
  { route: '/blog/my-resume-is-a-json-blob-ai-does-the-rest', title: 'My Résumé Is a JSON Blob. AI Does the Rest. — Austen Tucker-Crowder' },
  { route: '/work/bunch', title: 'Building an MCP Context System: Bunch' },
  { route: '/resume', title: 'Résumé — Austen Tucker-Crowder' },
  { route: '/privacy', title: 'Privacy — Austen Tucker-Crowder' },
];

test('public pages emit exactly one self-canonical and a matching og:url', () => {
  for (const { route, title } of indexable) {
    const source = html(route);
    const expected = route === '/' ? SITE_URL : `${SITE_URL}${route}`;
    assert.deepEqual(canonicals(source), [expected], `${route} canonical`);
    assert.deepEqual(ogUrls(source), [expected], `${route} og:url`);
    assert.deepEqual(titles(source), [title], `${route} title`);
  }
});

test('article and case-study JSON-LD images point at the same card as og:image', () => {
  for (const route of ['/blog/when-in-crisis-make-tea', '/work/bunch']) {
    const source = html(route);
    const [ogImage] = all(source, /<meta property="og:image" content="([^"]*)"/g);
    const images = all(source, /"image":"([^"]*)"/g);
    assert.deepEqual(images, [`${SITE_URL}${route}/opengraph-image/card`], `${route} JSON-LD image`);
    assert.equal(ogImage.split('?')[0], images[0], `${route} og:image`);
  }
  assert.deepEqual(all(html('/resume'), /<meta property="og:title" content="([^"]*)"/g), ['Résumé — Austen Tucker-Crowder']);
  // Card alt text names the piece rather than the site.
  assert.deepEqual(all(html('/blog/when-in-crisis-make-tea'), /<meta property="og:image:alt" content="([^"]*)"/g), ['Blog post: When in crisis, make tea. — Austen Tucker-Crowder']);
  assert.deepEqual(all(html('/work/bunch'), /<meta property="og:image:alt" content="([^"]*)"/g), ['Case study: Bunch: a context system for continuity across memory gaps — Austen Tucker-Crowder']);
});

test('copies of thearcades.me originals point there and leave the work sitemap', () => {
  const sitemap = readFileSync(join(APP_DIR, 'sitemap.xml.body'), 'utf8');
  for (const [slug, original] of [
    ['bunch', 'https://www.thearcades.me/projects/bunch/bunch'],
    ['four-stages-nobody-tells-you-about', 'https://www.thearcades.me/projects/arcade-blog/four-stages-nobody-tells-you-about'],
    ['claude-design-and-the-novel-t', 'https://www.thearcades.me/projects/the-singularity-log/claude-design-and-the-novel-t'],
  ]) {
    const source = html(`/blog/${slug}`);
    assert.deepEqual(canonicals(source), [original], `${slug} canonical`);
    assert.deepEqual(ogUrls(source), [original], `${slug} og:url`);
    assert.deepEqual(all(source, /"mainEntityOfPage":"([^"]*)"/g), [original], `${slug} mainEntityOfPage`);
    assert.match(source, new RegExp(`Originally published on <a href="${original}">The Arcades</a>`), `${slug} provenance line`);
    assert(!sitemap.includes(`${SITE_URL}/blog/${slug}<`), `${slug} still in work sitemap`);
  }
  assert(sitemap.includes(`${SITE_URL}/work/bunch<`), 'distinct case study stays in the sitemap');
  assert(sitemap.includes(`${SITE_URL}/blog/when-in-crisis-make-tea<`), 'work-only posts stay in the sitemap');
});

test('the campaign essay emits its own identity and discoverable download', () => {
  const route = '/blog/the-work-didnt-disappear';
  const source = html(route);
  assert.deepEqual(all(source, /"mainEntityOfPage":"([^"]*)"/g), [`${SITE_URL}${route}`]);
  assert.match(source, /<meta name="description" content="A tabletop campaign, twenty years in software engineering/);
  assert.match(source, /href="\/downloads\/message-in-a-bottle-campaign-walkthrough\.pdf"/);
  assert.match(source, /href="\/campaigns\/message-in-a-bottle\/"/);
  assert.match(source, /full GM spoilers/);
  assert.match(source, /href="\/campaigns\/message-in-a-bottle-module\/"/);
  assert.match(source, /href="\/downloads\/message-in-a-bottle-module\.pdf"/);
  assert.match(source, /href="\/downloads\/message-in-a-bottle-free-module\.zip"/);
  for (const image of ['maze', 'portal', 'design']) assert(source.includes(`${image}-pdf-excerpt.png`));
  assert(html('/blog').includes(`href="${route}"`));
  assert(readFileSync(join(APP_DIR, 'sitemap.xml.body'), 'utf8').includes(`${SITE_URL}${route}<`));
  assert(!source.includes('Originally published on'));
});

test('the homepage features the newest public post at its canonical reading destination', () => {
  const latest = publicPosts()[0];
  assert(latest, 'expected a published post');
  assert(html('/').includes(`href="${postHref(latest.slug)}"`));
});

test('the résumé harness essay exposes its approved hero and remains discoverable', () => {
  const route = '/blog/my-resume-is-a-json-blob-ai-does-the-rest';
  const source = html(route);
  assert.deepEqual(all(source, /"mainEntityOfPage":"([^"]*)"/g), [`${SITE_URL}${route}`]);
  assert.match(source, /src="\/images\/blog\/my-resume-is-a-json-blob-hero-v1\.png"/);
  assert.match(source, /alt="Paper collage labelled Facts, Review, and Apply:/);
  assert(html('/blog').includes(`href="${route}"`));
  assert(readFileSync(join(APP_DIR, 'sitemap.xml.body'), 'utf8').includes(`${SITE_URL}${route}<`));
});

test('blog list thumbnails for posts without a hero use the generated card route', () => {
  const source = html('/blog');
  const cardThumbs = all(source, /<img[^>]*src="(\/blog\/[a-z0-9-]+\/opengraph-image[^"]*)"/g);
  assert(cardThumbs.length > 0, 'expected at least one generated-card thumbnail');
  for (const src of cardThumbs) assert.match(src, /^\/blog\/[a-z0-9-]+\/opengraph-image\/card$/, src);
});

test('links recommending a copy lead to its thearcades.me original (#290)', () => {
  const original = 'https://www.thearcades.me/projects/bunch/bunch';
  for (const route of ['/blog', '/work/bunch']) {
    const source = html(route);
    assert(source.includes(`href="${original}"`), `${route} should link the Bunch original`);
    assert(!/href="\/blog\/bunch"/.test(source), `${route} still links the work copy`);
  }
  // Distinct pieces keep their own work links.
  assert(html('/work/bunch').includes('href="/blog/bunch-part-two"'));
});

test('the résumé page renders the published edition that matches its downloads (#50)', () => {
  const manifest = JSON.parse(readFileSync(join(process.cwd(), 'public', 'resume', 'manifest.json'), 'utf8'));
  const source = html('/resume');
  const edition = manifest.editions.find((item: { profileId: string }) => item.profileId === 'ai-builder');
  assert.deepEqual(all(source, /data-resume-profile="([^"]*)"/g), ['ai-builder']);
  assert.deepEqual(all(source, /data-resume-digest="([^"]*)"/g), [edition.contentDigest], 'page and export manifest share one content digest');
  assert.match(source, new RegExp(`href="/resume.pdf" download="" data-funnel-event="resume_click" data-funnel-placement="resume_pdf">Download résumé PDF \\(<!-- -->${edition.pdf.pages}`));
  assert(source.includes('href="/resume/Austen-Tucker-Crowder-AI-Builder.txt"'));
  assert(source.includes('href="/work/ai-enablement"'), 'role evidence link');
  // One published edition: no edition switcher, and no draft edition pages.
  assert(!source.includes('aria-label="Résumé editions"'));
  for (const draft of ['technical-program-owner', 'program-owner', 'cv', 'ai-builder']) {
    assert(!existsSync(join(APP_DIR, 'resume', `${draft}.html`)), `${draft} prerendered`);
  }
});

test('noindex utility pages emit no canonical at all', () => {
  for (const route of ['/newsletter/verify', '/newsletter/unsubscribe']) {
    const source = html(route);
    assert.match(source, /<meta name="robots" content="noindex, nofollow"\/>/, `${route} robots`);
    assert.deepEqual(canonicals(source), [], `${route} canonical`);
    assert.deepEqual(ogUrls(source), [], `${route} og:url`);
  }
});

test('no prerendered page other than the homepage claims the homepage URL', () => {
  const files: string[] = [];
  const walk = (dir: string) => {
    for (const name of readdirSync(dir)) {
      const path = join(dir, name);
      if (statSync(path).isDirectory()) walk(path);
      else if (name.endsWith('.html')) files.push(path);
    }
  };
  walk(APP_DIR);
  assert(files.length > 10, 'expected a full prerendered build');
  for (const file of files) {
    const name = relative(APP_DIR, file);
    if (name === 'index.html') continue;
    const source = readFileSync(file, 'utf8');
    for (const url of [...canonicals(source), ...ogUrls(source)]) {
      assert.notEqual(url.replace(/\/$/, ''), SITE_URL, `${name} inherits the homepage URL`);
    }
  }
});


test('Little Buddy is featured and the article renders its captioned hero before the prose', () => {
  const home = html('/');
  const card = home.slice(home.indexOf('id="little-buddy"'), home.indexOf('id="cockpit-case"'));
  assert.match(card, /href="https:\/\/buddy\.thearcades\.me\//);
  assert.match(card, /Little Buddy body design render\./);
  const article = html('/blog/engineering-with-love');
  const figure = article.indexOf('class="blog-hero-figure"');
  const opening = article.indexOf('The first thing I want the kids to do');
  assert(figure >= 0 && figure < opening);
  assert.match(article.slice(figure, opening), /Little Buddy body design render\./);
  assert.equal((article.slice(0, article.indexOf('</article>')).match(/src="\/images\/blog\/little-buddy-body-render\.png"/g) ?? []).length, 1);
});

test('Jazztown has a single indexable game page with a playable link and its own cover', () => {
  const route = '/toys/jazztown';
  const source = html(route);
  const address = SITE_URL + route;
  assert.deepEqual(canonicals(source), [address]);
  assert.deepEqual(ogUrls(source), [address]);
  assert.deepEqual(all(source, /<meta property="og:image" content="([^"]*)"/g), [address + '/cover.jpg']);
  assert.deepEqual(all(source, /<meta property="og:image:alt" content="([^"]*)"/g).map(alt => alt.includes('Benny') && alt.includes('Fenton')), [true]);
  assert(source.includes('href="/toys/jazztown/play.html"'));
  assert(source.includes('href="/toys/jazztown/play.html#visit/benny"'));
  const shelf = html('/toys');
  assert(shelf.includes('href="/toys/jazztown"'));
  assert(shelf.includes('Walk into Jazztown'));
  assert(shelf.includes('Start driving'));
  const sitemap = readFileSync(join(APP_DIR, 'sitemap.xml.body'), 'utf8');
  assert(sitemap.includes(address + '<'));
  assert(!sitemap.includes(address + '/play.html'));
});

test('public articles and studies offer sharing and only curated posts link to fiction', () => {
  for (const post of publicPosts()) {
    const source = html('/blog/' + post.slug);
    assert.match(source, /class="reading-share"/);
    assert.equal(source.includes('class="story-link"'), ['my-writing-harness', 'talk-draft-iterate-building-heinlein', 'why-i-built-heinlein'].includes(post.slug));
  }
  assert.match(html('/work/heinlein'), /class="reading-share"/);
  assert.match(html('/blog/my-writing-harness'), /novels\/it-takes-a-zoo\/cold-boot\?utm_source=work&amp;utm_medium=site&amp;utm_campaign=reading_handoff/);
});

test('LinkedIn cards retain post paths without indexing copies of the triage page', () => {
  const sitemap = readFileSync(join(APP_DIR, 'sitemap.xml.body'), 'utf8');
  for (const hook of ['one-task', 'what-changed']) {
    const path = '/layoff-triage/linkedin/' + hook;
    const source = html(path);
    assert.deepEqual(ogUrls(source), [SITE_URL + path]);
    assert(source.includes('property="og:image" content="' + SITE_URL + '/layoff-triage/opengraph-image"'));
    assert.deepEqual(canonicals(source), []);
    assert.match(source, /name="robots" content="noindex, follow"/);
    assert.match(source, /data-funnel-event="triage_skill_download"/);
    assert(!sitemap.includes(path));
  }
});
