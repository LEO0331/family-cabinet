import assert from 'node:assert/strict';
import test from 'node:test';
import { brownNoise } from '../src/lib/brown-noise.mjs';

function seededRandom() {
  let seed = 42;
  return () => ((seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0) / 2 ** 32);
}

test('brown noise is finite, centered, bounded, and dominated by gradual changes', () => {
  for (const sampleRate of [44100, 48000]) {
    const samples = brownNoise(sampleRate, 2, seededRandom());
    assert.equal(samples.length, sampleRate * 2);
    let mean = 0;
    let energy = 0;
    let differences = 0;
    for (let i = 0; i < samples.length; i++) {
      assert.ok(Number.isFinite(samples[i]));
      assert.ok(Math.abs(samples[i]) <= 0.901);
      mean += samples[i];
      energy += samples[i] ** 2;
      differences += (samples[i] - samples[(i + samples.length - 1) % samples.length]) ** 2;
    }
    assert.ok(Math.abs(mean / samples.length) < 1e-7);
    assert.ok(energy > 0);
    assert.ok(energy / differences > 30, 'brown noise should concentrate energy at lower frequencies');
    const rmsStep = Math.sqrt(differences / samples.length);
    assert.ok(Math.abs(samples[0] - samples.at(-1)) < 5 * rmsStep, 'loop seam should not introduce a large jump');
  }
});
