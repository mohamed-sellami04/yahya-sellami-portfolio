// Rebuilds the CV PDF from cv/cv.html with headless Google Chrome.
//   npm run cv                 -> writes public/cv/Mohamed-Yahya-Sellami-CV.pdf
//   node cv/build.mjs out.pdf  -> writes to another file (to preview first)
// If Chrome is not found, set CHROME_PATH to its executable.
import { spawnSync } from 'node:child_process';
import { existsSync, mkdtempSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const here = path.dirname(fileURLToPath(import.meta.url));
const output = path.resolve(process.argv[2] || path.join(here, '../public/cv/Mohamed-Yahya-Sellami-CV.pdf'));

const chrome = [
  process.env.CHROME_PATH,
  'C:/Program Files/Google/Chrome/Application/chrome.exe',
  'C:/Program Files (x86)/Google/Chrome/Application/chrome.exe',
  '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',
  '/usr/bin/google-chrome',
  '/usr/bin/chromium',
].find(candidate => candidate && existsSync(candidate));
if (!chrome) {
  console.error('Google Chrome was not found. Set CHROME_PATH to its executable.');
  process.exit(1);
}

// A throwaway profile keeps this run separate from any Chrome window that is open.
const profile = mkdtempSync(path.join(tmpdir(), 'cv-chrome-'));
const result = spawnSync(chrome, [
  '--headless=new',
  `--user-data-dir=${profile}`,
  '--no-pdf-header-footer',
  `--print-to-pdf=${output}`,
  pathToFileURL(path.join(here, 'cv.html')).href,
], { stdio: 'ignore' });
rmSync(profile, { recursive: true, force: true });

if (result.status !== 0 || !existsSync(output)) {
  console.error('Chrome could not print the CV.');
  process.exit(1);
}
console.log(`CV written to ${path.relative(process.cwd(), output)}`);
