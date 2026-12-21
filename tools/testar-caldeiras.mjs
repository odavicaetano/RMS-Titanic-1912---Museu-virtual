// Rode com node tools/testar-caldeiras.mjs. Testa o piso da visita às salas de caldeiras sem abrir o WebGL:
// rota do túnel dos foguistas até a sala nº 1 e de volta, a passagem da nº 2 para a nº 1, portas estanques fechadas,
// caldeiras, pás e montes de carvão como obstáculos.
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {runInNewContext} from 'node:vm';

const src=readFileSync(new URL('../src/m1b_caldnav.js',import.meta.url),'utf8');
const C=runInNewContext(src+'\nCALNAV',{});
// costado aproximado (meia-boca interna medida no modelo: ~12,45 m no piso das praças, ~13,37 m acima de 3 m)
const hb=(x,y)=>{const t=Math.max(0,Math.min(1,(y-1.6)/1.4)),fwd=Math.max(0,x-58)*.06*(1-t);return 12.3+(13.37-12.3)*t-fwd;};
const {S,blk}=C.surfaces(hb),FL=C.FL;
function surfY(x,z,extra){for(const b of blk.concat(extra||[]))if(x>b[0]&&x<b[1]&&z>b[2]&&z<b[3])return null;
 let best=null;for(const s of S){if(x<s[0]||x>s[1]||z<s[2]||z>s[3])continue;const y=typeof s[4]==='function'?s[4]({x,z}):s[4];if(!Number.isNaN(y)&&Math.abs(y-FL)<=.75)best=y;}return best;}
// busca em largura numa grade de 10 cm (pontos arredondados para a grade)
const step=.1,snap=v=>Math.round(v*10)/10,key=(x,z)=>Math.round(x*10)+'/'+Math.round(z*10);
function reach(from,to,extra){from=from.map(snap);to=to.map(snap);const q=[from],seen=new Set([key(...from)]),goal=key(...to);
 for(let i=0;i<q.length;i++){const [x,z]=q[i];if(key(x,z)===goal)return true;
  for(const [dx,dz] of [[step,0],[-step,0],[0,step],[0,-step]]){const nx=snap(x+dx),nz=snap(z+dz),k=key(nx,nz);if(seen.has(k))continue;seen.add(k);if(surfY(nx,nz,extra)===null)continue;q.push([nx,nz]);}}
 return false;}
// pontos: boca do túnel na nº 6, praças de vante/ré de cada sala, sala nº 1
const tunnel=[64.4,0],r1=[-25,0];
assert.notEqual(surfY(...tunnel),null,'boca do túnel');
assert.notEqual(surfY(...r1),null,'praça da nº 1');
assert(reach(tunnel,r1),'túnel → sala nº 1');
assert(reach(r1,tunnel),'sala nº 1 → túnel');
// cada sala: praça de vante ↔ praça de ré (pelo vão entre as caldeiras)
for(const r of C.rooms){const f=[r.x1-.6,0],a=[r.single?r.x0+.4:r.x0+.6,0];if(!r.ba&&!r.single)continue;
 assert.notEqual(surfY(...f),null,'praça de vante da nº '+r.no);
 assert(reach(f,a),'praça de vante → ré da nº '+r.no);}
// passagem da nº 2 para a nº 1 (antepara de x −22) e bloqueio com a porta fechada
const p2=[-22+C.BD+.8,0],p1=[-22-C.BD-.8,0];
assert(reach(p2,p1)&&reach(p1,p2),'nº 2 ↔ nº 1');
const shut=[[-22.2,-21.8,-.8,.8]];
assert(!reach(p2,p1,shut),'porta estanque fechada bloqueia a passagem');
// caldeiras, pás e montes não são atravessados
for(const b of C.boilers)assert.equal(surfY(b.x,b.z),null,'caldeira '+b.room+'/'+b.k);
for(const g of C.rigs)assert.equal(surfY(g.sx,g.z),null,'lugar da pá');
for(const p of C.piles)assert.equal(surfY(p[0],p[1]),null,'monte de carvão');
// sem atalho em linha reta pelo meio das caldeiras de dupla face (nº 5: só pelos vãos)
const r5=C.rooms[1];let blocked=false;for(let x=r5.x1-.6;x>r5.x0+.6;x-=.05)if(surfY(x,0)===null){blocked=true;break;}
assert(blocked,'nº 5: a linha de centro passa pela caldeira do meio');
// vão estreito entre duas caldeiras: livre, mas apertado
const pass=surfY(r5.xc,C.SP/2);assert.notEqual(pass,null,'vão entre caldeiras');
assert.equal(surfY(r5.xc,C.SP/2+.3),null,'vão estreito');
console.log('OK · túnel ↔ sala nº 1, praças de cada sala, nº 2 ↔ nº 1, porta fechada, obstáculos');
