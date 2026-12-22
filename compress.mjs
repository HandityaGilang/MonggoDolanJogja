import {NodeIO} from '@gltf-transform/core';
import {ALL_EXTENSIONS} from '@gltf-transform/extensions';
import {dedup,prune,meshopt,textureCompress} from '@gltf-transform/functions';
import {MeshoptEncoder} from 'meshoptimizer';
import sharp from 'sharp';
import fs from 'node:fs';
await MeshoptEncoder.ready;
const io=new NodeIO().registerExtensions(ALL_EXTENSIONS).registerDependencies({'meshopt.encoder':MeshoptEncoder});
const doc=await io.read(process.argv[2]);
// The source contains one two-triangle display floor.
const floor=doc.getRoot().listMeshes().flatMap(m=>m.listPrimitives()).filter(p=>p.getIndices().getCount()===6);
if(floor.length!==1) throw Error('Check the input floor mesh');
floor[0].dispose();
await doc.transform(prune(),dedup(),textureCompress({encoder:sharp,targetFormat:'webp',resize:[1024,1024],quality:84}),meshopt({encoder:MeshoptEncoder,level:'medium'}));
await io.write('assets/becak.glb',doc);
console.log(fs.statSync('assets/becak.glb').size);
