import assert from 'node:assert/strict';
import { readdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import test from 'node:test';
import nextConfig from '../next.config';

const root = join(__dirname, '..');
const allowed = (nextConfig.images?.remotePatterns ?? []).map(pattern => pattern.hostname);

test('the image optimizer only accepts exact hosts', () => {
  assert.ok(allowed.length > 0);
  for (const hostname of allowed) assert.doesNotMatch(hostname, /\*/);
});

test('every Blob store the site uses is allowed', () => {
  const used = new Set<string>();
  for (const directory of ['app', 'components', 'content', 'data']) {
    for (const entry of readdirSync(join(root, directory), { recursive: true, encoding: 'utf8' })) {
      if (!/\.(tsx?|json|md)$/.test(entry)) continue;
      const source = readFileSync(join(root, directory, entry), 'utf8');
      for (const [, hostname] of source.matchAll(/https:\/\/([a-z0-9]+\.public\.blob\.vercel-storage\.com)/g)) used.add(hostname);
    }
  }
  assert.ok(used.size > 0);
  assert.deepEqual([...used].filter(hostname => !allowed.includes(hostname)), []);
});
