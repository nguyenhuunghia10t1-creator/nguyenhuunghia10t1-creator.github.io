import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { createHash } from 'node:crypto';
import { createMusicReactive, parseMusicEnergy } from '../vo-thi-hang/music-reactive.js';

let checks = 0;
function close(actual, expected) { assert.ok(Math.abs(actual - expected) < 1e-12, `${actual} ≈ ${expected}`); }
async function check(name, fn) {
  await fn();
  checks += 1;
  console.log(`PASS ${name}`);
}
const baseUrl = 'https://example.com/vo-thi-hang/';
const source = { status: 'ready', sourceType: 'mp3', sourceUrl: `${baseUrl}assets/music.mp3` };
const data = {
  version: 1, trackUrl: './assets/music.mp3', sha256: 'a'.repeat(64),
  duration: 0.2, interval: 0.05, startTime: 0.025,
  levels: [[0, 0, 0, 0], [255, 128, 64, 32], [0, 64, 128, 255], [128, 255, 32, 0]],
};
const config = { reactivityUrl: './assets/music-energy.json' };
const audio = { currentTime: 0, duration: 0.2, paused: false, ended: false,
  error: null, seeking: false, muted: false, readyState: 4 };
const reader = createMusicReactive(config, { source, baseUrl,
  fetcher: async () => ({ ok: true, text: async () => JSON.stringify(data) }) });

await check('valid sidecar resolves relative track against actual MP3 source', () => {
  assert.equal(parseMusicEnergy(data, { sourceUrl: source.sourceUrl, baseUrl }), data);
});
await check('different track, malformed arrays and invalid numeric values are rejected', () => {
  for (const changed of [
    { trackUrl: './assets/other.mp3' }, { sha256: '' }, { version: 2 }, { duration: Infinity },
    { interval: 0 }, { startTime: -1 }, { startTime: 0.5 }, { levels: [] },
    { levels: [[0, 0, 0, 256]] }, { levels: [[0, NaN, 0, 0]] }, { levels: [[0, 1.2, 0, 0]] },
    { levels: [[0, 0, 0]] }, { duration: 12 },
  ]) assert.equal(parseMusicEnergy({ ...data, ...changed }, { sourceUrl: source.sourceUrl, baseUrl }), null);
});
await check('optional sidecar initially unavailable without blocking playback', () => {
  assert.deepEqual(reader.getSample(audio, true), {
    available: false, playing: false, currentTime: 0, level: 0, low: 0, mid: 0, high: 0,
  });
});
await reader.load();
await check('50ms data interpolates using actual media currentTime', () => {
  audio.currentTime = 0.1;
  const sample = reader.getSample(audio, true);
  assert.equal(sample.available, true);
  assert.equal(sample.playing, true);
  close(sample.level, 0.5);
  close(sample.low, 96 / 255);
  close(sample.mid, 96 / 255);
  close(sample.high, 143.5 / 255);
});
await check('sampler reuses a single object rather than allocating per frame', () => {
  const first = reader.getSample(audio, true);
  audio.currentTime = 0.075;
  assert.equal(reader.getSample(audio, true), first);
  assert.ok(Math.abs(first.level - 1) < 1e-12);
});
await check('mute does not stop actual-media reactive clock', () => {
  audio.muted = true;
  assert.equal(reader.getSample(audio, true).playing, true);
  audio.currentTime = 0.125;
  close(reader.getSample(audio, true).high, 1);
});
await check('pause immediately zeros energy and preserves the native media position', () => {
  audio.paused = true;
  const sample = reader.getSample(audio, false);
  assert.equal(sample.available, true);
  assert.equal(sample.playing, false);
  assert.equal(sample.currentTime, 0.125);
  for (const channel of ['level', 'low', 'mid', 'high']) assert.equal(sample[channel], 0);
  audio.paused = false;
});
await check('buffering, seeking, end and media error each suppress reactive pulses', () => {
  for (const state of [{ readyState: 1 }, { seeking: true }, { ended: true }, { error: { code: 3 } }]) {
    const media = { ...audio, ...state };
    assert.equal(reader.getSample(media, true).playing, false);
    assert.equal(reader.getSample(media, true).level, 0);
  }
});
await check('seek backward, playback-rate changes and loop immediately select actual time', () => {
  audio.currentTime = 0.175;
  audio.playbackRate = 2;
  close(reader.getSample(audio, true).level, 128 / 255);
  audio.currentTime = 0.025;
  assert.equal(reader.getSample(audio, true).level, 0);
  audio.currentTime = 0.075;
  assert.ok(Math.abs(reader.getSample(audio, true).level - 1) < 1e-12);
});
await check('out-of-range and non-finite media times cannot produce NaN output', () => {
  for (const currentTime of [-3, 99, NaN]) {
    audio.currentTime = currentTime;
    const sample = reader.getSample(audio, true);
    for (const channel of ['level', 'low', 'mid', 'high']) {
      assert.ok(Number.isFinite(sample[channel]) && sample[channel] >= 0 && sample[channel] <= 1);
    }
  }
});
await check('different decoded duration suppresses a stale same-path sidecar', () => {
  assert.equal(reader.getSample({ ...audio, duration: 10 }, true).available, false);
});
await check('missing or broken optional data is silent and never invokes media controls', async () => {
  for (const fetcher of [
    async () => ({ ok: false }), async () => { throw new Error('offline'); },
    async () => ({ ok: true, text: async () => 'invalid JSON' }),
    async () => ({ ok: true, text: async () => JSON.stringify({ ...data, trackUrl: './other.mp3' }) }),
  ]) {
    const unavailable = createMusicReactive(config, { source, baseUrl, fetcher });
    await unavailable.load();
    assert.equal(unavailable.getSample(audio, true).available, false);
    unavailable.dispose();
  }
});
await check('YouTube, disabled source and unconfigured effect never request an envelope', async () => {
  let calls = 0;
  for (const options of [
    { config, source: { ...source, sourceType: 'youtube' } },
    { config, source: { ...source, status: 'disabled' } },
    { config: {}, source },
  ]) {
    const inactive = createMusicReactive(options.config, { source: options.source, baseUrl,
      fetcher: async () => { calls += 1; } });
    await inactive.load();
    assert.equal(inactive.getSample(null, false).available, false);
    inactive.dispose();
  }
  assert.equal(calls, 0);
});
await check('disposing pending data aborts and cannot revive visual state', async () => {
  let resolveText;
  let signal;
  const pending = createMusicReactive(config, { source, baseUrl, fetcher: async (url, options) => {
    signal = options.signal;
    return { ok: true, text: () => new Promise((resolve) => { resolveText = resolve; }) };
  } });
  const loading = pending.load();
  await Promise.resolve();
  pending.dispose();
  assert.equal(signal.aborted, true);
  resolveText(JSON.stringify(data));
  await loading;
  assert.equal(pending.getSample(audio, true).available, false);
});
await check('optional data is requested at most once and getter never changes playback', async () => {
  let calls = 0;
  const once = createMusicReactive(config, { source, baseUrl, fetcher: async () => {
    calls += 1;
    return { ok: true, text: async () => JSON.stringify(data) };
  } });
  await Promise.all([once.load(), once.load()]);
  await once.load();
  const before = { ...audio };
  for (let index = 0; index < 500; index += 1) once.getSample(audio, true);
  assert.deepEqual(audio, before);
  assert.equal(calls, 1);
  once.dispose();
});
await check('actual generated envelope matches exact MP3 and stays within 200 KB', async () => {
  const publicData = await readFile(new URL('../vo-thi-hang/assets/music-energy.json', import.meta.url));
  const real = JSON.parse(publicData);
  const mp3 = await readFile(new URL('../vo-thi-hang/assets/music.mp3', import.meta.url));
  assert.equal(real.sha256, createHash('sha256').update(mp3).digest('hex'));
  assert.ok(publicData.length < 200000);
  assert.equal(parseMusicEnergy(real, { sourceUrl: source.sourceUrl, baseUrl }), real);
  assert.ok(real.levels.length > 4000);
  for (let channel = 0; channel < 4; channel += 1) {
    const values = real.levels.map((row) => row[channel]);
    assert.equal(Math.min(...values), 0);
    assert.equal(Math.max(...values), 255);
    assert.ok(new Set(values).size > 150);
  }
});
reader.dispose();
console.log(`\n${checks} reactive music checks passed (numeric sidecar and read-only media clock).`);
