import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import ts from 'typescript';
import { getSdk } from '../src/integrations/sdk.js';
const source = await readFile(new URL('../src/app/order-result.ts', import.meta.url), 'utf8');
const { outputText } = ts.transpileModule(source, { compilerOptions: { module: ts.ModuleKind.ESNext } });
const { confirmedOrderId } = await import(`data:text/javascript;base64,${Buffer.from(outputText).toString('base64')}`);

test('unconfigured checkout sends no request and cannot produce an order', async () => {
  const previous = globalThis.fetch;
  let calls = 0;
  globalThis.fetch = async () => { calls++; throw new Error('unexpected network call'); };
  try {
    const result = await getSdk().submitOrder({ items: [{ key: 'fig', qty: 1 }] });
    assert.equal(result.unconfigured, true);
    assert.equal(calls, 0);
    assert.equal(confirmedOrderId(result), null);
  } finally { globalThis.fetch = previous; }
});

test('only a successful backend order reference confirms checkout', () => {
  for (const result of [
    { ok: false, channel: 'backend', data: { orderId: 'example' } },
    { ok: true, channel: 'local', data: { orderId: 'example' } },
    { ok: true, channel: 'backend', data: { ok: false, orderId: 'example' } },
    { ok: true, channel: 'backend', data: {} },
    { ok: true, channel: 'backend', data: { orderId: ' ' } },
  ]) assert.equal(confirmedOrderId(result), null);
  assert.equal(confirmedOrderId({ ok: true, channel: 'backend', data: { orderId: 'order-123' } }), 'order-123');
});
