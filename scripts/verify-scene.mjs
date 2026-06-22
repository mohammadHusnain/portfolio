import { mkdir } from "node:fs/promises";
import { chromium } from "playwright";

await mkdir(".tmp", { recursive: true });

const browser = await chromium.launch({ headless: true });
const checks = [];

for (const config of [
  {
    name: "desktop",
    viewport: { width: 1280, height: 900 },
    isMobile: false,
    hasTouch: false,
  },
  {
    name: "mobile",
    viewport: { width: 375, height: 812 },
    isMobile: true,
    hasTouch: true,
  },
]) {
  const page = await browser.newPage({
    deviceScaleFactor: 1,
    hasTouch: config.hasTouch,
    isMobile: config.isMobile,
    viewport: config.viewport,
  });
  const messages = [];

  page.on("console", (message) => {
    if (message.type() === "error" || message.type() === "warning") {
      messages.push(`${message.type()}: ${message.text()}`);
    }
  });
  page.on("pageerror", (error) => {
    messages.push(`pageerror: ${error.message}`);
  });

  await page.goto("http://localhost:3001", {
    timeout: 45000,
    waitUntil: "networkidle",
  });
  await page.waitForTimeout(1200);

  const state = await page.evaluate(() => {
    const canvas = document.querySelector("canvas");
    const fallback = document.querySelector("[data-scene-fallback]");
    const layer = document.querySelector("[data-scene='webgl']");
    const sections = Array.from(
      document.querySelectorAll("main section[id]")
    ).map((section) => section.id);

    return {
      canvas:
        canvas instanceof HTMLCanvasElement
          ? {
              height: canvas.height,
              width: canvas.width,
            }
          : null,
      fallback: fallback?.getAttribute("data-scene-fallback") ?? null,
      hasWebglLayer: Boolean(layer),
      sections,
    };
  });

  const screenshot = await page.screenshot({
    fullPage: false,
    path: `.tmp/scene-${config.name}.png`,
  });
  const screenshotPixelSummary = await page.evaluate(async (dataUrl) => {
    const image = new Image();
    image.src = dataUrl;
    await image.decode();

    const canvas = document.createElement("canvas");
    canvas.width = image.naturalWidth;
    canvas.height = image.naturalHeight;

    const context = canvas.getContext("2d");

    if (!context) {
      return null;
    }

    context.drawImage(image, 0, 0);

    const samplePoints = [
      [0.5, 0.18],
      [0.62, 0.28],
      [0.72, 0.32],
      [0.82, 0.44],
      [0.9, 0.58],
      [0.74, 0.72],
    ];
    const pixels = samplePoints.map(([x, y]) => {
      const data = context.getImageData(
        Math.max(0, Math.min(canvas.width - 1, Math.floor(canvas.width * x))),
        Math.max(0, Math.min(canvas.height - 1, Math.floor(canvas.height * y))),
        1,
        1
      ).data;

      return Array.from(data);
    });

    return {
      brightPixels: pixels.filter(
        ([red, green, blue, alpha]) =>
          alpha > 0 && red + green + blue > 140
      ).length,
      height: canvas.height,
      pixels,
      unique: new Set(pixels.map((pixel) => pixel.join(","))).size,
      width: canvas.width,
    };
  }, `data:image/png;base64,${screenshot.toString("base64")}`);

  checks.push({
    messages,
    name: config.name,
    state,
    screenshotPixelSummary,
  });

  await page.close();
}

await browser.close();

console.log(JSON.stringify(checks, null, 2));
