import { chromium } from "playwright-core";
const b = await chromium.launch({
  channel: "chrome",
  headless: true,
  args: ["--ignore-gpu-blocklist"],
});
try {
  const page = await b.newPage({ viewport: { width: 1920, height: 1080 } });
  await page.goto(process.argv[2], { waitUntil: "networkidle" });
  await page.click('[data-do="solo"]');
  for (let i = 0; i < 4; i++) await page.click('[data-do="plus"]');
  await page.click('[data-do="start"]');
  await page.waitForSelector("body.play", { state: "attached" });
  await page.waitForTimeout(2000);
  const result = await page.evaluate(async () => {
    const gl = document.querySelector("#world").getContext("webgl2"),
      debug = gl.getExtension("WEBGL_debug_renderer_info");
    const gpu = debug
      ? gl.getParameter(debug.UNMASKED_RENDERER_WEBGL)
      : "unknown";
    const last = performance.now(),
      dt = [];
    let t = last;
    while (t - last < 10500) {
      const now = await new Promise(requestAnimationFrame);
      dt.push(now - t);
      t = now;
    }
    return {
      gpu,
      scene: document.body.className,
      paused: document.querySelector("dialog").open,
      size: [gl.drawingBufferWidth, gl.drawingBufferHeight],
      frames: dt.length,
      ms: t - last,
      fps: (1000 * dt.length) / (t - last),
      p95: dt.sort((a, b) => a - b)[Math.floor(dt.length * 0.95)],
    };
  });
  console.log(result);
} finally {
  await b.close();
}
