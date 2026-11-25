import assert from 'node:assert/strict';
import { once } from 'node:events';
import { test } from 'node:test';
import { blend, createApp } from '../src/app.js';

test('rounds halves up and formats leading zeroes', () => {
  assert.deepEqual(blend([[0, 1, 58], [1, 2, 59]], [1, 1]), { rgb: [1, 2, 59], hex: '#01023b' });
});

test('rejects a malformed palette', () => {
  assert.equal(blend([[0, 0, 0], [0, 256, 0]], [1, 2]), null);
  assert.equal(blend([[0, 0, 0], [0, 0, 0]], [2.5, 1]), null);
  assert.equal(blend([[0, 0, 0], [0, 0, 0]], [1]), null);
});

test('native HTTP serves readiness, valid blend and invalid payload', async () => {
  const server = createApp().listen(0, '127.0.0.1');
  try {
    await once(server, 'listening');
    const base = `http://127.0.0.1:${server.address().port}`;
    const post = (body) => fetch(`${base}/blend`, {
      method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify(body),
    });
    assert.deepEqual(await (await fetch(`${base}/readyz`)).json(), { status: 'ready' });
    const accepted = await post({ colors: [[254, 251, 255], [255, 255, 255]], weights: [1, 3] });
    assert.equal(accepted.status, 200);
    assert.deepEqual(await accepted.json(), { rgb: [255, 254, 255], hex: '#fffeff' });
    assert.equal((await post({ colors: [[-1, 0, 0], [1, 2, 3]], weights: [1, 1] })).status, 400);
  } finally {
    await new Promise((resolve) => server.close(resolve));
  }
});
