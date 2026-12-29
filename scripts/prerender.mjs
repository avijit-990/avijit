// Writes the finished page into dist/index.html, so search engines, link
// previews and slow phones get the content before any JavaScript runs.
import fs from 'node:fs';

const { html } = await import('../.prerender/prerender.js');
const page = 'dist/index.html';
fs.writeFileSync(page, fs.readFileSync(page, 'utf8').replace('<div id="root"></div>', () => `<div id="root">${html()}</div>`));
fs.rmSync('.prerender', { recursive: true });
