const CHANNELS = ['level', 'low', 'mid', 'high'];

/** Validate a public energy sidecar against the configured, actual MP3 URL. */
export function parseMusicEnergy(data, { sourceUrl, baseUrl }) {
  if (!data || data.version !== 1 || typeof data.trackUrl !== 'string'
    || !/^[a-f\d]{64}$/i.test(data.sha256 || '')
    || !Number.isFinite(data.duration) || data.duration <= 0
    || !Number.isFinite(data.interval) || data.interval < 0.02 || data.interval > 0.25
    || !Number.isFinite(data.startTime) || data.startTime < 0 || data.startTime > data.interval
    || !Array.isArray(data.levels) || !data.levels.length || data.levels.length > 20000) return null;
  try {
    if (new URL(data.trackUrl, baseUrl).href !== new URL(sourceUrl, baseUrl).href) return null;
  } catch { return null; }
  if (Math.abs(data.levels.length - Math.ceil(data.duration / data.interval)) > 1) return null;
  if (!data.levels.every((row) => Array.isArray(row) && row.length === 4
    && row.every((value) => Number.isInteger(value) && value >= 0 && value <= 255))) return null;
  return data;
}

/**
 * Read-only visuals clocked by the existing native audio element. There is no
 * AudioContext, audio rerouting, independent timer or additional media element.
 * getSample returns the same object each frame; callers must not retain it as a
 * historical snapshot. Pausing/buffering/error removes energy immediately.
 */
export function createMusicReactive(config, { source, baseUrl, fetcher = globalThis.fetch }) {
  const sample = { available: false, playing: false, currentTime: 0, level: 0, low: 0, mid: 0, high: 0 };
  let energy = null;
  let attempted = false;
  let disposed = false;
  let abort;

  function reset() {
    sample.playing = false;
    for (const channel of CHANNELS) sample[channel] = 0;
    return sample;
  }

  return {
    async load() {
      if (attempted || disposed || source.status !== 'ready' || source.sourceType !== 'mp3'
        || typeof config.reactivityUrl !== 'string' || !config.reactivityUrl.trim()
        || typeof fetcher !== 'function') return;
      attempted = true;
      try {
        const url = new URL(config.reactivityUrl, baseUrl);
        if (!['https:', 'http:'].includes(url.protocol) || url.username || url.password) return;
        abort = new AbortController();
        const response = await fetcher(url.href, { signal: abort.signal, credentials: 'same-origin' });
        if (!response.ok) return;
        const text = await response.text();
        if (disposed || text.length > 400000) return;
        energy = parseMusicEnergy(JSON.parse(text), { sourceUrl: source.sourceUrl, baseUrl });
      } catch { /* Optional visual data never interrupts the music or letter. */ }
    },
    getSample(audio, isPlaying) {
      const time = Number.isFinite(audio?.currentTime) ? Math.max(0, audio.currentTime) : 0;
      sample.currentTime = time;
      const sameDuration = !Number.isFinite(audio?.duration)
        || !energy || Math.abs(audio.duration - energy.duration) <= 0.2;
      sample.available = !disposed && !!energy && !!audio && sameDuration;
      if (!sample.available || !isPlaying || audio.paused || audio.ended || audio.error
        || audio.seeking || audio.readyState < 2) return reset();
      sample.playing = true;
      const index = Math.max(0, Math.min(energy.levels.length - 1,
        (time - energy.startTime) / energy.interval));
      const first = Math.floor(index);
      const next = Math.min(first + 1, energy.levels.length - 1);
      const mix = index - first;
      for (let channel = 0; channel < CHANNELS.length; channel += 1) {
        sample[CHANNELS[channel]] = (energy.levels[first][channel]
          + (energy.levels[next][channel] - energy.levels[first][channel]) * mix) / 255;
      }
      return sample;
    },
    dispose() {
      disposed = true;
      abort?.abort();
      energy = null;
      sample.available = false;
      reset();
    },
  };
}
