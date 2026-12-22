import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import ts from 'typescript';
const source = await readFile(new URL('../src/three/scene-catalog.ts', import.meta.url), 'utf8');
const { outputText } = ts.transpileModule(source, { compilerOptions: { module: ts.ModuleKind.ESNext } });
const { initialProductIndex, productPose } = await import(`data:text/javascript;base64,${Buffer.from(outputText).toString('base64')}`);
test('scene selection survives removing the preferred product or retaining only one product', () => {
  assert.equal(initialProductIndex(['vanilla', 'fig']), 1);
  assert.equal(initialProductIndex(['vanilla']), 0);
  assert.equal(initialProductIndex(['sample', 'reed']), 0);
  assert.throws(() => initialProductIndex([]), /at least one product/);
});
test('new products have finite neutral animation coordinates without calibration', () => {
  const pose = { rx: 1, ry: 2, rz: 3, dx: 4, dy: 5, dz: 6 };
  assert.deepEqual(productPose({ fig: pose }, 'fig'), pose);
  const neutral = productPose({ fig: pose }, 'sample');
  assert.deepEqual(neutral, { rx: 0, ry: 0, rz: 0, dx: 0, dy: 0, dz: 0 });
  for (const value of Object.values(neutral)) assert.ok(Number.isFinite(3 + value * 0.5));
});
