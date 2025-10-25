import puppeteer from 'puppeteer';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const tmpDir = path.join(__dirname, 'tmpProfiles');


// Parse command-line arguments
// Usage: node index.js <url> [interval_in_seconds] [playButtonSelector] [videoSelector] [fullscreenButtonSelector]
const args = process.argv.slice(2);
if (args.length < 1) {
  console.error('Usage: node index.js <url> [interval_in_seconds] [playButtonSelector] [videoSelector] [fullscreenButtonSelector]');
  process.exit(1);
}

const url = args[0];
let intervalSeconds = 285; // default to 285 seconds
if (args[1] !== undefined) {
  const parsed = parseInt(args[1], 10);
  if (!isNaN(parsed) && parsed > 0) {
    intervalSeconds = parsed;
  } else {
    console.error('Interval must be a positive integer (seconds).');
    process.exit(1);
  }
}
const playButtonSelector = args[2] !== undefined ? args[2] : 'div.fs-player a.overlay-play-button';
const videoSelector = args[3] !== undefined ? args[3] : 'div.fs-player video';
const fullscreenButtonSelector = args[4] !== undefined ? args[4] : 'div.fs-player button.fullscreenButton';
const interval = intervalSeconds * 1000;

// Ensure tmpProfiles directory exists
if (!fs.existsSync(tmpDir)) {
  fs.mkdirSync(tmpDir);
} else {
  // Delete any old profile folders inside tmpProfiles
  fs.readdirSync(tmpDir).forEach(file => {
    const curPath = path.join(tmpDir, file);
    fs.rmSync(curPath, { recursive: true, force: true });
  });
}


async function run() {
  const tmpProfile = path.join(tmpDir, Date.now().toString());

  const browser = await puppeteer.launch({
    headless: false,
    userDataDir: tmpProfile,
    defaultViewport: null,
    args: [
      '--start-maximized',
      '--no-sandbox',
      '--disable-setuid-sandbox',
      '--incognito'
    ]
  });

  try {
    const page = await browser.newPage();

    // Go to the target site
    await page.goto(url, { waitUntil: 'networkidle2' });

    // Click a couple buttons (replace selectors)
    await page.waitForSelector(playButtonSelector, { visible: true, timeout: 15000 }); // wait for the play button to appear.
    await page.click(playButtonSelector).catch(() => console.log('First button not found.'));
    await page.waitForSelector(videoSelector, { visible: true, timeout: 15000 }); // wait for the video to appear.
    await page.hover(videoSelector); // hover over the video to show controls.
    await page.waitForSelector(fullscreenButtonSelector, { visible: true, timeout: 15000 }); // wait for the fullscreen button to appear.
    await page.click(fullscreenButtonSelector).catch(() => console.log('Next button not found.'));

    // Wait for 4 minutes 30 seconds before closing the browser
    await new Promise(resolve => setTimeout(resolve, interval));
  } catch (err) {
    console.error('Error in run:', err);
  } finally {
    await browser.close();
    // Remove the tmpProfile folder for this run
    try {
      fs.rmSync(tmpProfile, { recursive: true, force: true });
    } catch (e) {
      console.error('Failed to remove tmpProfile:', e);
    }
    // Call run again after closing the browser
    run();
  }
}

// Start the first run
run();
