import { spawn } from 'node:child_process';
import { createReadStream } from 'node:fs';
import { mkdir, writeFile } from 'node:fs/promises';
import { createHash } from 'node:crypto';
import { dirname, resolve } from 'node:path';

// Offline only. The browser reads a small numeric sidecar and leaves the native
// MP3 playback path intact. No transcription or song text is extracted here.
const args = process.argv.slice(2);
function argument(name, fallback) {
  const index = args.indexOf(name);
  if (index === -1) return fallback;
  if (!args[index + 1] || args[index + 1].startsWith('--')) throw new Error(`Missing ${name} value.`);
  return args[index + 1];
}
if (args.includes('--help')) {
  console.log('node scripts/gift-audio-energy.mjs --input vo-thi-hang/assets/music.mp3 --output vo-thi-hang/assets/music-energy.json --track-url ./assets/music.mp3 [--ffmpeg /path/to/ffmpeg | --python /path/to/python-with-pyav]');
  process.exit(0);
}
const input = resolve(argument('--input', 'vo-thi-hang/assets/music.mp3'));
const output = resolve(argument('--output', 'vo-thi-hang/assets/music-energy.json'));
const ffmpeg = argument('--ffmpeg', 'ffmpeg');
const python = argument('--python', null);
const trackUrl = argument('--track-url', './assets/music.mp3');
const sampleRate = 22050;
const interval = 0.05;

function biquad(type, cutoff) {
  const omega = 2 * Math.PI * cutoff / sampleRate;
  const cosine = Math.cos(omega);
  const alpha = Math.sin(omega) / (2 * Math.SQRT1_2);
  const divisor = 1 + alpha;
  const a1 = -2 * cosine / divisor;
  const a2 = (1 - alpha) / divisor;
  const b0 = (type === 'low' ? 1 - cosine : 1 + cosine) / 2 / divisor;
  const b1 = (type === 'low' ? 1 - cosine : -(1 + cosine)) / divisor;
  const b2 = b0;
  let z1 = 0;
  let z2 = 0;
  return (value) => {
    const result = b0 * value + z1;
    z1 = b1 * value - a1 * result + z2;
    z2 = b2 * value - a2 * result;
    return result;
  };
}
const low = biquad('low', 200);
const midHighPass = biquad('high', 200);
const midLowPass = biquad('low', 2000);
const high = biquad('high', 2000);
const windows = [];
let sums = [0, 0, 0, 0];
let windowFrames = 0;
let totalFrames = 0;
let nextBoundary = Math.round(sampleRate * interval);
let leftover = Buffer.alloc(0);

function finishWindow() {
  if (!windowFrames) return;
  windows.push(sums.map((sum) => Math.sqrt(sum / windowFrames)));
  sums = [0, 0, 0, 0];
  windowFrames = 0;
}

const ffmpegArgs = [
  '-hide_banner', '-loglevel', 'error', '-i', input,
  '-vn', '-ac', '1', '-ar', String(sampleRate), '-f', 'f32le', 'pipe:1',
];
// PyAV is an optional decoder for environments whose bundled ffmpeg only has
// video codecs. It uses libav and emits the exact same mono float PCM stream.
const pythonDecoder = `import av, sys
resampler = av.AudioResampler(format='flt', layout='mono', rate=${sampleRate})
with av.open(sys.argv[1]) as source:
    for frame in source.decode(audio=0):
        for result in resampler.resample(frame):
            sys.stdout.buffer.write(result.to_ndarray().astype('<f4').tobytes())
    for result in resampler.resample(None):
        sys.stdout.buffer.write(result.to_ndarray().astype('<f4').tobytes())
`;
const decoder = spawn(python || ffmpeg, python ? ['-c', pythonDecoder, input] : ffmpegArgs,
  { windowsHide: true, stdio: ['ignore', 'pipe', 'pipe'] });
let diagnostic = '';
decoder.stderr.on('data', (chunk) => { diagnostic = (diagnostic + chunk.toString()).slice(-2000); });
decoder.stdout.on('data', (chunk) => {
  const data = leftover.length ? Buffer.concat([leftover, chunk]) : chunk;
  const end = data.length - data.length % 4;
  for (let offset = 0; offset < end; offset += 4) {
    const value = data.readFloatLE(offset);
    if (!Number.isFinite(value)) throw new Error('Decoder emitted non-finite PCM.');
    const lowValue = low(value);
    const midValue = midLowPass(midHighPass(value));
    const highValue = high(value);
    sums[0] += value * value;
    sums[1] += lowValue * lowValue;
    sums[2] += midValue * midValue;
    sums[3] += highValue * highValue;
    windowFrames += 1;
    totalFrames += 1;
    if (totalFrames >= nextBoundary) {
      finishWindow();
      nextBoundary = Math.round((windows.length + 1) * sampleRate * interval);
    }
  }
  leftover = Buffer.from(data.subarray(end));
});
await new Promise((resolveDone, reject) => {
  decoder.once('error', reject);
  decoder.once('close', (code) => code === 0 ? resolveDone()
    : reject(new Error(`Audio decoding failed (${code}): ${diagnostic}`)));
});
if (leftover.length) throw new Error('Incomplete decoded PCM frame.');
finishWindow();
if (!windows.length) throw new Error('No audio frames were decoded.');

// The 95th percentile prevents an isolated peak from flattening the entire
// visual range; absolute silence stays zero. A 34 dB window retains dynamics.
const floorLimitDb = -70;
const ceilings = [0, 1, 2, 3].map((channel) => {
  const values = windows.map((row) => 20 * Math.log10(Math.max(1e-9, row[channel])))
    .filter((value) => value > floorLimitDb).sort((a, b) => a - b);
  return values.length ? values[Math.floor((values.length - 1) * 0.95)] : floorLimitDb;
});
const levels = windows.map((row) => row.map((rms, channel) => {
  const db = 20 * Math.log10(Math.max(1e-9, rms));
  const floor = Math.max(floorLimitDb, ceilings[channel] - 34);
  if (db <= floor || ceilings[channel] <= floor) return 0;
  return Math.round(Math.min(1, (db - floor) / (ceilings[channel] - floor)) * 255);
}));
const hash = createHash('sha256');
for await (const chunk of createReadStream(input)) hash.update(chunk);
const data = {
  version: 1,
  trackUrl,
  sha256: hash.digest('hex'),
  duration: Number((totalFrames / sampleRate).toFixed(6)),
  interval,
  startTime: interval / 2,
  sampleRate,
  bandsHz: { low: [0, 200], mid: [200, 2000], high: [2000, sampleRate / 2] },
  normalization: { method: 'rms-db-percentile', percentile: 95, rangeDb: 34, floorDb: floorLimitDb,
    ceilingDb: ceilings.map((value) => Number(value.toFixed(3))) },
  levels,
};
const json = `${JSON.stringify(data)}\n`;
if (Buffer.byteLength(json) > 200000) throw new Error('Energy sidecar exceeds the 200 KB budget.');
await mkdir(dirname(output), { recursive: true });
await writeFile(output, json, 'utf8');
console.log(JSON.stringify({ output, seconds: data.duration, frames: levels.length,
  bytes: Buffer.byteLength(json), sha256: data.sha256 }));
