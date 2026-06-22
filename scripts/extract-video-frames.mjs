import { mkdir, readFile, writeFile } from "node:fs/promises";
import { chromium } from "playwright";

const videoPath =
  "C:/Users/PC/Downloads/original-8bb2193fbab4f9b1cac096f86b611e99.mp4";
const outputDir = ".tmp/video-frames";

await mkdir(outputDir, { recursive: true });
const videoBuffer = await readFile(videoPath);
const videoUrl = `data:video/mp4;base64,${videoBuffer.toString("base64")}`;

const browser = await chromium.launch({ headless: true });
const page = await browser.newPage({ viewport: { width: 1280, height: 720 } });

await page.setContent(`<video id="source" muted playsinline preload="auto"></video>`);

const frames = await page.evaluate(async (sourceUrl) => {
  const video = document.querySelector("video");

  if (!(video instanceof HTMLVideoElement)) {
    throw new Error("Video element was not created.");
  }

  video.src = sourceUrl;
  video.load();

  await Promise.race([
    new Promise((resolve, reject) => {
      video.addEventListener("loadedmetadata", () => resolve(null), { once: true });
      video.addEventListener(
        "error",
        () => reject(new Error("Video failed to load.")),
        {
          once: true,
        }
      );
    }),
    new Promise((_, reject) => {
      window.setTimeout(() => reject(new Error("Video metadata timed out.")), 10000);
    }),
  ]);

  const duration = Number.isFinite(video.duration) ? video.duration : 0;
  const sampleTimes = [0.1, duration * 0.25, duration * 0.5, duration * 0.75].map(
    (time) => Math.max(0, Math.min(duration - 0.1, time))
  );

  const canvas = document.createElement("canvas");
  canvas.width = video.videoWidth;
  canvas.height = video.videoHeight;
  const context = canvas.getContext("2d");

  if (!context) {
    throw new Error("Could not create 2D canvas context.");
  }

  const captures = [];

  for (const time of sampleTimes) {
    await new Promise((resolve) => {
      video.addEventListener("seeked", () => resolve(), { once: true });
      video.currentTime = time;
    });

    context.drawImage(video, 0, 0, canvas.width, canvas.height);
    captures.push({
      dataUrl: canvas.toDataURL("image/png"),
      time,
    });
  }

  return captures;
}, videoUrl);

for (const [index, frame] of frames.entries()) {
  const base64 = frame.dataUrl.replace(/^data:image\/png;base64,/, "");
  await writeFile(`${outputDir}/frame-${index + 1}.png`, Buffer.from(base64, "base64"));
}

await browser.close();

console.log(JSON.stringify(frames.map(({ time }, index) => ({
  file: `${outputDir}/frame-${index + 1}.png`,
  time,
})), null, 2));
