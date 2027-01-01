// Writes sw.js, which saves the whole app on the device: npm run offline. Run it after every change of the app; tests/content.test.mjs checks it.
import { generateSW, getManifest } from 'workbox-build';
import { createHash } from 'node:crypto'; import { readFileSync } from 'node:fs';
const files = {
  globDirectory: '.', globPatterns: ['index.html', 'manifest.webmanifest', 'style.css', '{app,art,audio,course,flags,lang,memory,offline,own,words}.js', 'lessons/*.js', 'lang/*.js', 'lib/*.js', 'fonts/*.woff2', 'icons/*.png', 'sounds/*.mp3', 'audio/clips.js', 'audio/packs/*.mp3'],
  // A file that does not match, for example because the server still hands out the old one, is not saved.
  manifestTransforms: [async m => ({ manifest: m.map(e => ({ ...e, integrity: 'sha256-' + createHash('sha256').update(readFileSync(e.url)).digest('base64') })), warnings: [] })]
};
export const manifest = () => getManifest(files);
if (import.meta.url === 'file://' + process.argv[1]) {
  const { count, size, warnings } = await generateSW({ ...files, swDest: 'sw.js', mode: 'production', sourcemap: false, inlineWorkboxRuntime: true, skipWaiting: false, clientsClaim: true, ignoreURLParametersMatching: [/^utm_/, /^fbclid$/, /^try$/], cleanupOutdatedCaches: true, cacheId: 'learn-thai' });
  warnings.forEach(w => console.warn(w)); console.log(`${count} files, ${(size / 1e6).toFixed(1)} MB`);
}
