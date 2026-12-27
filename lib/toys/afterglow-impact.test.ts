import assert from 'node:assert/strict';
import { existsSync, readFileSync } from 'node:fs';
import path from 'node:path';
import test from 'node:test';

test('the hosted game ships every script and model it loads', () => {
  const directory = path.join(process.cwd(), 'public/toys/afterglow-impact');
  const html = readFileSync(path.join(directory, 'play.html'), 'utf8');
  const main = readFileSync(path.join(directory, 'physics/main.js'), 'utf8');

  for (const [, src] of html.matchAll(/<script[^>]+src="([^"]+)"/g)) {
    assert.ok(existsSync(path.join(directory, src)), `missing script: ${src}`);
  }
  for (const [, file] of main.matchAll(/from '\.\/([^']+)'/g)) {
    assert.ok(existsSync(path.join(directory, 'physics', file)), `missing module: ${file}`);
  }
  for (const model of ['roadster', 'coupe', 'hatch', 'van', 'truck']) {
    assert.ok(existsSync(path.join(directory, 'models', `${model}.js`)), `missing model: ${model}`);
  }
  assert.ok(html.includes('href="/toys/afterglow-impact"'));
});
