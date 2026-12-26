import {NodeIO} from '@gltf-transform/core';import {ALL_EXTENSIONS} from '@gltf-transform/extensions';
import {dedup,prune,weld,simplify,flatten,join,meshopt,quantize} from '@gltf-transform/functions';
import {MeshoptSimplifier,MeshoptEncoder} from 'meshoptimizer';import fs from 'fs';import path from 'path';
await MeshoptSimplifier.ready;await MeshoptEncoder.ready;
const [src,dest]=process.argv.slice(2);fs.mkdirSync(dest,{recursive:true});
const io=new NodeIO().registerExtensions(ALL_EXTENSIONS).registerDependencies({'meshopt.encoder':MeshoptEncoder});
let tot=0;
for(const f of fs.readdirSync(src).filter(f=>f.endsWith('.glb'))){
 const doc=await io.read(path.join(src,f)); const island=f.includes('-'),sheet=f==='rainforest.glb',hat=!doc.getRoot().listNodes().some(n=>n.getName()==='legL');
 for(const m of doc.getRoot().listMeshes())for(const p of m.listPrimitives())p.setAttribute('TEXCOORD_0',null);
 const steps=[dedup(),weld()]; if(island)steps.push(flatten(),join({keepNamed:false}));
 steps.push(simplify({simplifier:MeshoptSimplifier,...(sheet?{ratio:.15,error:.013}:island?{ratio:.08,error:.005}:hat?{ratio:.06,error:.012}:{ratio:.03,error:.018})}),prune({keepLeaves:!island}),meshopt({encoder:MeshoptEncoder,level:'high',quantizeColor:12}));
 await doc.transform(...steps);
 const b=await io.writeBinary(doc);fs.writeFileSync(path.join(dest,f),b);tot+=b.length;
 let tris=0,prims=0;for(const m of doc.getRoot().listMeshes())for(const p of m.listPrimitives()){prims++;tris+=p.getIndices().getCount()/3}
 console.log(f,(b.length/1024|0)+'KB',tris+'tris',prims+'prims',doc.getRoot().listNodes().map(n=>n.getName()).slice(0,9).join(','));
}
console.log('total',tot/1024|0,'KB');
