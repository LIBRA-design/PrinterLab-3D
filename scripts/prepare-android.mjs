import { cp, mkdir } from 'node:fs/promises';

await mkdir('www/vendor', { recursive: true });
for (const file of ['index.html', 'manifest.webmanifest', 'sw.js']) {
  await cp(file, 'www/' + file);
}
await cp('node_modules/three/build/three.module.js', 'www/vendor/three.module.js');
console.log('Prepared offline PrinterLab 3D web assets in ./www');
