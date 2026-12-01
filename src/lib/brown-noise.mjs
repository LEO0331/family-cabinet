/** Original synthesized noise: no recordings, samples, or external audio assets. */
export function brownNoise(sampleRate, seconds = 12, random = Math.random) {
  const length = Math.floor(sampleRate * seconds);
  const overlap = Math.min(Math.floor(sampleRate / 4), Math.floor(length / 2));
  const raw = new Float32Array(length + overlap);
  // Leaky integration concentrates energy at lower frequencies without DC drift.
  const retention = Math.exp(-2 * Math.PI * 15 / sampleRate);
  let value = 0;
  for (let i = 0; i < raw.length; i++) {
    value = retention * value + (random() * 2 - 1) * 0.02;
    raw[i] = value;
  }
  const samples = raw.slice(0, length);
  // Blend the continuation into the beginning so the loop boundary stays smooth.
  for (let i = 0; i < overlap; i++) {
    const mix = (1 - Math.cos(Math.PI * i / overlap)) / 2;
    samples[i] = raw[length + i] * (1 - mix) + raw[i] * mix;
  }
  const mean = samples.reduce((sum, sample) => sum + sample, 0) / length;
  let peak = 0;
  for (let i = 0; i < length; i++) {
    samples[i] -= mean;
    peak = Math.max(peak, Math.abs(samples[i]));
  }
  if (peak) for (let i = 0; i < length; i++) samples[i] *= 0.9 / peak;
  return samples;
}
