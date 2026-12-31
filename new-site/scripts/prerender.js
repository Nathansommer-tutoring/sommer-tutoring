// Writes the finished page into dist/index.html, so visitors and search
// engines see the content before any JavaScript runs.
import { readFile, writeFile, rm } from 'node:fs/promises';

const { render } = await import('../.ssr/entry-server.js');
const file = new URL('../dist/index.html', import.meta.url);
const html = await readFile(file, 'utf8');
const slot = '<div id="root"></div>';
if (!html.includes(slot)) throw new Error('Could not find the root element to fill');
await writeFile(file, html.replace(slot, () => `<div id="root">${render()}</div>`));
await rm(new URL('../.ssr', import.meta.url), { recursive: true });
