import fs from 'node:fs';
import path from 'node:path';

const distDir = path.resolve('dist');
const assetsDir = path.join(distDir, 'assets');
const iconsDir = path.join(distDir, 'icons');
const swPath = path.join(distDir, 'sw.js');

if (fs.existsSync(swPath)) {
  const assetFiles = fs.existsSync(assetsDir)
    ? fs.readdirSync(assetsDir).map((f) => `./assets/${f}`)
    : [];

  const iconFiles = fs.existsSync(iconsDir)
    ? fs
        .readdirSync(iconsDir)
        .filter((f) => !f.startsWith('screenshot-'))
        .map((f) => `./icons/${f}`)
    : [];

  const allAssets = [
    './',
    './index.html',
    './icon.svg',
    './manifest.json',
    './manifest.webmanifest',
    ...iconFiles,
    ...assetFiles
  ];

  let swContent = fs.readFileSync(swPath, 'utf8');
  swContent = swContent.replace(
    /const CORE_ASSETS = \[[\s\S]*?\];/,
    `const CORE_ASSETS = ${JSON.stringify(allAssets, null, 2)};`
  );
  fs.writeFileSync(swPath, swContent, 'utf8');
  console.log(`Pre-cached ${allAssets.length} offline PWA assets in dist/sw.js`);
}
