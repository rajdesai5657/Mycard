import { cp, mkdir, readFile, rm, writeFile } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import path from 'node:path';

const root = path.dirname(fileURLToPath(import.meta.url));
const out = path.join(root, 'dist');
const publicUrl = process.env.VITE_PUBLIC_SITE_URL || process.env.PUBLIC_SITE_URL || '';

if (publicUrl && !/^https:\/\//i.test(publicUrl)) {
  throw new Error('VITE_PUBLIC_SITE_URL must be a public https:// URL.');
}

await rm(out, { recursive: true, force: true });
await mkdir(out, { recursive: true });
for (const file of ['index.html', 'styles.css', 'app.js', 'favicon.svg']) {
  await cp(path.join(root, file), path.join(out, file));
}
const config = `window.IDENTITY_PUBLIC_URL = ${JSON.stringify(publicUrl)};\n`;
await writeFile(path.join(out, 'site-config.js'), config);
console.log(`Built static identity card in ${out}${publicUrl ? ` (QR: ${publicUrl})` : ' (QR uses deployed origin)'}`);
