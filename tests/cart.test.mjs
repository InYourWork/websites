import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import ts from 'typescript';
const source = await readFile(new URL('../src/app/cart.ts', import.meta.url), 'utf8');
const { outputText } = ts.transpileModule(source, { compilerOptions: { module: ts.ModuleKind.ESNext, target: ts.ScriptTarget.ES2022 } });
const { normalizeCart } = await import(`data:text/javascript;base64,${Buffer.from(outputText).toString('base64')}`);
test('restored carts reject invalid products and quantities, merge duplicates and cap totals', () => {
  assert.deepEqual(normalizeCart(null, ['fig']), []);
  assert.deepEqual(normalizeCart([{key:'missing',qty:1},{key:'fig',qty:0},{key:'fig',qty:1.5},{key:'fig',qty:'2'},null], ['fig']), []);
  assert.deepEqual(normalizeCart([{key:'fig',qty:2},{key:'fig',qty:3}], ['fig']), [{key:'fig',qty:5}]);
  assert.deepEqual(normalizeCart([{key:'fig',qty:1000}], ['fig']), [{key:'fig',qty:99}]);
});
