import test from 'node:test';
import assert from 'node:assert/strict';
import store from '../src/js/actions/store/image-store.js';

test('history startup recovers from a failed read and later cleanup reports the original error', {timeout: 2500}, async t => {
  const failure = new Error('cannot read history');
  const images = new Map();
  function request(result, error) {
    const pending = { result, error };
    queueMicrotask(() => error ? pending.onerror() : pending.onsuccess());
    return pending;
  }
  const objectStore = {
    getAll: () => request(null, failure),
    add: image => { images.set(image.id, image); return request(image.id); },
    get: id => request(images.get(id)),
  };
  const database = { transaction: () => ({ objectStore: () => objectStore }) };
  const saved = Object.getOwnPropertyDescriptor(globalThis, 'localStorage');
  Object.defineProperty(globalThis, 'localStorage', { configurable: true, value: {
    getItem: () => String(Date.now()), setItem() {},
  }});
  globalThis.window = { indexedDB: { open: () => request(database) } };
  t.mock.method(globalThis, 'setInterval', () => 0);
  t.after(() => {
    delete globalThis.window;
    if (saved) Object.defineProperty(globalThis, 'localStorage', saved);
    else delete globalThis.localStorage;
  });
  const id = await store.add('new layer');
  assert.equal(await store.get(id), 'new layer');
  await assert.rejects(store.delete_all(), error => error === failure);
});
