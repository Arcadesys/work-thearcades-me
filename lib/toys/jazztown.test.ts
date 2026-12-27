import assert from 'node:assert/strict';
import { readFileSync, readdirSync, statSync } from 'node:fs';
import { join } from 'node:path';
import test from 'node:test';
import { gunzipSync } from 'node:zlib';

const directory = join(process.cwd(), 'public/toys/jazztown');
const read = (file: string) => readFileSync(join(directory, file));
const html = read('play.html').toString();

test('Jazztown ships the scenes, textures, four leads and 69 supporting toons', () => {
  const files = readdirSync(directory);
  const manifest = html.match(/data-parts='([^']+)'/);
  assert.ok(manifest);
  const parts: { file: string; bytes: number; lead?: number }[] = JSON.parse(manifest[1]);
  const leads: number[] = [];
  const models = new Set<string>();
  const expected = new Set(['play.html', 'licenses.txt', 'cover.jpg']);
  for (const [, file] of html.matchAll(/(?:href|src)="([\w.-]+\.(?:js|jpg))"/g)) {
    expected.add(file);
  }
  for (const { file, bytes, lead } of parts) {
    assert.match(file, /^cast-[a-f0-9]+\.bin$/);
    expected.add(file);
    const binary = read(file);
    assert.equal(binary.length, bytes);
    const data = gunzipSync(binary);
    if (lead !== undefined) {
      assert.equal(data.toString('ascii', 0, 4), 'glTF');
      assert.equal(data.readUInt32LE(8), data.length);
      leads.push(lead);
    } else {
      for (const id of Object.keys(JSON.parse(data.toString()))) models.add(id);
    }
  }
  assert.deepEqual(leads.sort(), [0, 1, 2, 3]);
  assert.equal(models.size, 69);
  assert.ok(models.has('pip'));
  assert.deepEqual(files.sort(), [...expected].sort());
  for (const file of files) assert.ok(statSync(join(directory, file)).size > 0);
});

test('the public game has no live service, microphone prompt or loopback links', () => {
  assert.ok(html.includes('href="/toys/jazztown"'));
  assert.ok(html.includes('name="robots" content="noindex"'));
  assert.ok(html.includes("connect-src 'self' blob: data:;"));
  for (const file of readdirSync(directory).filter(name => /\.(js|html)$/.test(name))) {
    const privateRef = /127\.0\.0\.1|localhost|elevenlabs|getUserMedia|xi-api-key|signed_url|agent_[a-z0-9]{18}/i;
    assert.ok(!privateRef.test(read(file).toString()), `unexpected private reference in ${file}`);
  }
});
