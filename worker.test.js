import test from 'node:test';
import assert from 'node:assert/strict';
import worker from './worker.js';

test('the pilot page labels the evidence and exposes its raw data', async () => {
  const response = worker.fetch(new Request('https://buildsystembench.com/'));
  assert.equal(response.status, 200);
  assert.match(response.headers.get('content-type'), /text\/html/);
  const html = await response.text();
  assert.match(html, /Not a ranking/);
  assert.match(html, /Clean build.*Warm no-op.*Warm leaf edit/);
  assert.match(html, /href="\/pilot.tar.gz"/);
});

test('HEAD has no body and other paths and methods fail explicitly', async () => {
  assert.equal(await worker.fetch(new Request('https://buildsystembench.com/', { method: 'HEAD' })).text(), '');
  assert.equal(worker.fetch(new Request('https://buildsystembench.com/missing')).status, 404);
  assert.equal(worker.fetch(new Request('https://buildsystembench.com/', { method: 'POST' })).status, 405);
});
