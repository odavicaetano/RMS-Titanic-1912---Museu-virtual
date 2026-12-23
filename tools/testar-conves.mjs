// Rode com node tools/testar-conves.mjs. Usa a grade publicada sem abrir o WebGL.
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {runInNewContext} from 'node:vm';

const source=path=>readFileSync(new URL('../'+path,import.meta.url),'utf8');
/* as portas do navio têm teste próprio (testar-portas.mjs); aqui todas contam como abertas */
const env={dkBarra:()=>false,window:{},atob,PI:Math.PI,nav:{h:0},F:{p:{set(x,y,z){Object.assign(this,{x,y,z});}}}};
const {navLoad,navMove,navSpawn,kelvinPlatform,KELVIN,shipHeading,bearing,fullDegrees,quadrant}=
 runInNewContext(['assets/models/conves_nav.js','src/m3c_nav.js','src/m3h_bussola.js'].map(source).join('\n')+
 '\n({navLoad,navMove,navSpawn,kelvinPlatform,KELVIN,shipHeading,bearing,fullDegrees,quadrant})',env);
navLoad();
function start(id){
 navSpawn(id);
 const {x,y,z}=env.F.p;
 assert(Number.isFinite(x+y+z),id);
 return {x,y,z};
}
const bow=start('proa'),tip=start('pontaProa'),base=start('bussolaPadrao');
assert(bow.x>105&&tip.x>125&&base.x<4&&Math.abs(base.z)<.43);
const key=p=>[p.x,p.z,Math.round(p.y*100)].join('/');
function path(from,to){
 const queue=[from],seen=new Set([key(from)]),goal=key(to);
 for(let i=0;i<queue.length;i++){
  const p=queue[i];
  if(key(p)===goal)return true;
  for(const [dx,dz] of [[.25,0],[-.25,0],[0,.25],[0,-.25]]){
   const x=p.x+dx,z=p.z+dz,y=navMove(p.x,p.z,p.y,x,z);
   if(y===null)continue;
   const id=key({x,y,z});
   if(!seen.has(id)){seen.add(id);queue.push({x,y,z});}
  }
 }
 return false;
}
assert(path(bow,tip)&&path(tip,bow),'ponta da proa');
assert(path(bow,base)&&path(base,bow),'proa e convés dos Botes');

// Patamar de teste. No navegador, o museu mede os limites no modelo 3D.
KELVIN.floor={lip:6,y:32.65,x:7.12,end:6.6};
let {x,y,z}=base;
for(const dx of [.05,-.05]){
 for(let i=0;i<68;i++){
  const h=navMove(x,z,y,x+dx,z);
  assert(h!==null&&Math.abs(h-y)<.25,'continuidade da escada');
  x+=dx;y=h;
 }
 assert.equal(kelvinPlatform(x,y),dx>0);
}
assert.equal(y,base.y);
assert.equal(navMove(6.25,0,29.63,6.31,0),29.63);
assert.equal(navMove(6.14,.42,32.65,6.14,.48),null);
const magnetic=()=>bearing(shipHeading()-KELVIN.variation);
assert.equal(fullDegrees(shipHeading()),'266°');
assert.equal(fullDegrees(magnetic()),'290°');
assert.equal(quadrant(magnetic()),'N 70° W');
env.nav.h=70*Math.PI/180;
assert.equal(fullDegrees(magnetic()),'000°');
assert.equal(fullDegrees(-.3),'000°');
console.log('OK · proa, convés, escada, passagem inferior, rumos');
