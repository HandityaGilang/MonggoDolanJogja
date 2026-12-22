import { createHash } from 'node:crypto';
import { copyFile, mkdir, readFile } from 'node:fs/promises';
import { dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import assert from 'node:assert/strict';

const assets = JSON.parse(await readFile(new URL('./assets.json', import.meta.url), 'utf8'));
for (const asset of assets) {
  assert.match(asset.file, /^assets\/[a-z0-9/._-]+$/i);
  const data = await readFile(new URL(asset.file, import.meta.url)).catch(() => null);
  assert.ok(data && data.length === asset.bytes && createHash('sha256').update(data).digest('hex') === asset.sha256,
    'Run npm run assets to restore: ' + asset.file);
}
for (const file of ['index.html', 'CREDITS.txt', 'OFL-baloo2.txt', 'OFL-mukta.txt', 'OFL-palanquindark.txt', 'OFL-yatraone.txt', ...['becak.glb','kawung.svg','andong.webp','band.svg','tugu.webp','tamansari.webp','gudeg.webp','malioboro.webp','sign.svg','pengayuh.webp'].map(n=>'assets/'+n), ...assets.map(item => item.file)]) {
  const destination = new URL('dist/' + file, import.meta.url);
  await mkdir(dirname(fileURLToPath(destination)), { recursive: true });
  await copyFile(new URL(file, import.meta.url), destination);
}
console.log('Built Monggo in dist');

for(const path of ['three/build/three.module.js','three/examples/jsm/loaders/GLTFLoader.js','three/examples/jsm/utils/BufferGeometryUtils.js','three/examples/jsm/environments/RoomEnvironment.js','three/examples/jsm/libs/meshopt_decoder.module.js','three/LICENSE','lenis/LICENSE','lenis/dist/lenis.min.js']){
 const out='dist/vendor/'+path.replace('lenis/dist/','');
 await mkdir(dirname(out),{recursive:true});
 await copyFile('node_modules/'+path,out);
}
