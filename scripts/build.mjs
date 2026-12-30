import {readFile,writeFile,mkdir,rm,readdir,cp} from 'node:fs/promises';
import {join,extname} from 'node:path';
const types={'.html':'text/html; charset=utf-8','.js':'text/javascript; charset=utf-8','.css':'text/css; charset=utf-8','.json':'application/json; charset=utf-8','.webmanifest':'application/manifest+json','.png':'image/png','.svg':'image/svg+xml'};
const assets={};
async function walk(dir,prefix=''){for(const ent of await readdir(dir,{withFileTypes:true})){const p=join(dir,ent.name),rel=prefix+'/'+ent.name;if(ent.isDirectory())await walk(p,rel);else if(types[extname(ent.name)])assets[rel]={type:types[extname(ent.name)],b64:(await readFile(p)).toString('base64')}}}
await walk('web');await rm('dist',{recursive:true,force:true});await mkdir('dist/server',{recursive:true});await mkdir('dist/.openai',{recursive:true});await cp('.openai/hosting.json','dist/.openai/hosting.json');await cp('drizzle','dist/drizzle',{recursive:true});
await writeFile('dist/server/index.js','const ASSETS = '+JSON.stringify(assets)+';\n'+await readFile('worker/index.js','utf8'));
console.log('Worker built with '+Object.keys(assets).length+' assets');
