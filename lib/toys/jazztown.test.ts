import assert from 'node:assert/strict';
import { createHash } from 'node:crypto';
import { readFileSync, readdirSync, statSync } from 'node:fs';
import { join } from 'node:path';
import test from 'node:test';
import { gunzipSync } from 'node:zlib';

const directory = join(process.cwd(), 'public/toys/jazztown');
const read = (file: string) => readFileSync(join(directory, file));
const html = read('play.html').toString();
const panel = read('connect.html').toString();

test('Jazztown ships the scenes, textures, four leads and 69 supporting toons', () => {
  const files = readdirSync(directory);
  const manifest = html.match(/data-parts='([^']+)'/);
  assert.ok(manifest);
  const parts: { file: string; bytes: number; lead?: number }[] = JSON.parse(manifest[1]);
  const leads: number[] = [];
  const models = new Set<string>();
  const expected = new Set(['play.html', 'connect.html', 'licenses.txt', 'cover.jpg']);
  for (const [, file] of html.matchAll(/(?:href|src)="([\w.-]+\.(?:js|jpg))"/g)) {
    expected.add(file);
  }
  const game = files.find(file => /^game-.*\.js$/.test(file));
  assert.ok(game);
  const rooms = new Set<number>();
  for (const [file, number] of read(game).toString().matchAll(/room-(\d+)-[A-Z0-9]+\.js/g)) {
    rooms.add(Number(number));
    expected.add(file);
    assert(!html.includes(file), 'venue audio should load on demand');
  }
  assert.deepEqual([...rooms].sort((a, b) => a - b), Array.from({ length: 16 }, (_, i) => i));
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

test('no credential is embedded and only the opt-in panel can contact ElevenLabs', () => {
  assert.ok(html.includes('href="/toys/jazztown"'));
  assert.ok(html.includes('name="robots" content="noindex"'));
  assert.ok(html.includes("connect-src 'self' blob: data:;"));
  assert(!html.includes('<iframe'));
  assert(panel.includes("default-src 'none'"));
  assert(panel.includes("connect-src https://api.elevenlabs.io wss://api.elevenlabs.io;"));
  assert(panel.includes("form-action 'none'"));
  assert(!/localStorage|sessionStorage|indexedDB|document\.cookie|console\./.test(panel));
  for (const tag of ['script', 'style']) {
    const body = panel.split(`<${tag}>`)[1].split(`</${tag}>`)[0];
    const hash = createHash('sha256').update(body).digest('base64');
    assert(panel.includes(`${tag}-src 'sha256-${hash}'`));
  }
  for (const file of readdirSync(directory).filter(name => /\.(js|html)$/.test(name))) {
    const source = read(file).toString();
    const privateRef = /127\.0\.0\.1|localhost|getUserMedia|agent_[a-z0-9]{18}|sk_[a-z0-9_-]{25}/i;
    assert.ok(!privateRef.test(source), `unexpected private reference in ${file}`);
    if (file !== 'connect.html') assert(!/api\.elevenlabs\.io|signed_url/.test(source), file);
  }
});
