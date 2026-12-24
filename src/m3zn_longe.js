/* ================= SALAS VISTAS DE LONGE =================
   Na câmera de fora a sala é uma maquete aberta por cima. Saem de cena só ali, e voltam inteiros na primeira pessoa: as caixas escuras que ficam atrás das
   portas e das passagens, os forros, os vaus e a tubulação corrida junto ao teto. Luminárias, móveis, paredes e portas ficam.
   Nada é apagado: cada malha guarda a sua lista de triângulos e uma segunda, sem os que tapam a vista. Vale para qualquer sala, também as que vierem depois. */
const VL={s:null,t:0};
/* altura de corte própria: a recepção perde o fosso da escadaria acima do forro, e o porão aberto, o que sobe pela escotilha até o mastro */
if(SETS.recepcao)SETS.recepcao.vlY=3.1;if(SETS.aberto3)SETS.aberto3.vlY=2.5;if(SETS.suite)SETS.suite.vlY=2.2;
/* fora: malhas escuras inteiras; tr: [malha, geometria de sempre, geometria da vista de longe] */
function vlMonta(s){const R=s.vl={g:s.g,fora:[],tr:[]},g=s.g,M=[],inv=new T.Matrix4(),m4=new T.Matrix4(),v=new T.Vector3(),A={},B={};g.updateMatrixWorld(true);inv.copy(g.matrixWorld).invert();
 g.traverse(o=>{if(!o.isMesh||Array.isArray(o.material)||!o.geometry.attributes.position)return;const m=o.material;if(m.visible===false)return;if(o.userData.vlFora){R.fora.push(o);return;}
  if(m.isMeshBasicMaterial&&!m.transparent&&(m.vertexColors||m.color.getHex()<0x080808&&!m.map)){R.fora.push(o);return;}
  /* forro montado por repetição (os caixotões da suíte): só nas salas com altura de corte própria */if(o.isInstancedMesh&&s.vlY){const bb=o.geometry.boundingBox||(o.geometry.computeBoundingBox(),o.geometry.boundingBox),bx_=new T.Box3();let up=o.count>0;for(let i=0;i<o.count&&up;i++){o.getMatrixAt(i,m4);m4.premultiply(o.matrixWorld).premultiply(inv);bx_.copy(bb).applyMatrix4(m4);up=bx_.min.y>s.vlY;}if(up)R.fora.push(o);}
  if(o.isInstancedMesh||o.isSkinnedMesh)return;const P=o.geometry.attributes.position,n=P.count,W=new Float32Array(n*3),nz=P.normalized?1/({Int8Array:127,Uint8Array:255,Int16Array:32767,Uint16Array:65535}[(P.array||P.data.array).constructor.name]||1):1;m4.multiplyMatrices(inv,o.matrixWorld);for(let i=0;i<n;i++){v.fromBufferAttribute(P,i).multiplyScalar(nz).applyMatrix4(m4);W[i*3]=v.x;W[i*3+1]=v.y;W[i*3+2]=v.z;}
  let pt=false;for(let p=o;p&&p!==g;p=p.parent)if(p.userData.door)pt=true;const ix=o.geometry.index,k=ix?ix.count:n,q={o,W,k,pt,at:ix?i=>ix.getX(i):i=>i,sg:(m4.determinant()<0?-1:1)*(m.side===T.BackSide?-1:1)};M.push(q);
  /* áreas horizontais por altura: A viradas para baixo (forros), B viradas para cima */
  for(let i=0;i<k;i+=3){const a=q.at(i)*3,b=q.at(i+1)*3,c=q.at(i+2)*3,y=W[a+1];if(y<1.9||Math.abs(W[b+1]-y)>.01||Math.abs(W[c+1]-y)>.01)continue;const ny=((W[b+2]-W[a+2])*(W[c]-W[a])-(W[b]-W[a])*(W[c+2]-W[a+2]))*q.sg,h=Math.round(y*20);if(ny<0)A[h]=(A[h]||0)-ny/2;else B[h]=(B[h]||0)+ny/2;}});
 const big=Math.max(4,...Object.values(A),...Object.values(B)),lv=Object.keys(A).filter(h=>A[h]>big*.3).map(h=>h/20),up=Object.keys(B).filter(h=>B[h]>big*.6).map(h=>h/20),top=s.vlY||Math.max(0,...lv,...up);if(!top)return R;
 const cut=s.vlY?s.vlY-.06:top-.42;
 /* contorno do piso: nos dois lados virados para a câmera de abertura (+x e +z), painéis, rodapés e bordas encostados no contorno ficam de costas e tapam a sala */
 const fx=[-1e9,-1e9];M.forEach(q=>{const W=q.W;for(let i=0;i<q.k;i+=3){const a=q.at(i)*3,b=q.at(i+1)*3,c=q.at(i+2)*3;if(W[a+1]>top-.5||Math.abs(W[b+1]-W[a+1])>.01||Math.abs(W[c+1]-W[a+1])>.01)continue;const ny=((W[b+2]-W[a+2])*(W[c]-W[a])-(W[b]-W[a])*(W[c+2]-W[a+2]))*q.sg;if(ny<3)continue;fx[0]=Math.max(fx[0],W[a],W[b],W[c]);fx[1]=Math.max(fx[1],W[a+2],W[b+2],W[c+2]);}});
 const beira=p=>p.every(j=>j[0]>fx[0]-.2)||p.every(j=>j[2]>fx[1]-.2);
 M.forEach(q=>{const W=q.W,C=[],pai=new Map(),key=i=>Math.round(W[i*3]*500)+','+Math.round(W[i*3+1]*500)+','+Math.round(W[i*3+2]*500),acha=k=>{let r=k;while(pai.get(r)!==r)r=pai.get(r);while(pai.get(k)!==r){const n=pai.get(k);pai.set(k,r);k=n;}return r;};
  for(let i=0;i<q.k;i+=3){const p=[q.at(i),q.at(i+1),q.at(i+2)],y=p.map(j=>W[j*3+1]),lo=Math.min(...y),hi=Math.max(...y);let bd=false;if(lo<cut&&!q.pt&&beira(p.map(j=>[W[j*3],0,W[j*3+2]])))bd=true;else if(lo<cut){if(s.vlY&&hi>s.vlY+.6)bd=false;else if(!lv.some(l=>lo>=l-.42&&hi<=l+.02))continue;/* piso do andar de cima não é forro */if(hi-lo<.004){const [a,b,c]=p.map(j=>j*3);if(((W[b+2]-W[a+2])*(W[c]-W[a])-(W[b]-W[a])*(W[c+2]-W[a+2]))*q.sg>0&&q.o.geometry.type!=='BoxGeometry'&&up.some(l=>Math.abs(l-lo)<.06))continue;}}
   const ks=p.map(key);ks.forEach(k=>{if(!pai.has(k))pai.set(k,k);});const r=acha(ks[0]);pai.set(acha(ks[1]),r);pai.set(acha(ks[2]),r);C.push([i,ks[0],p,bd]);}
  if(!C.length)return;/* cada peça solta vale pelo seu tamanho: vigas e forros são compridos, luminárias não */const E=new Map();C.forEach(c=>{const r=acha(c[1]);let e=E.get(r);if(!e)E.set(r,e=[1e9,-1e9,1e9,-1e9,0]);if(c[3])e[4]=1;c[2].forEach(j=>{e[0]=Math.min(e[0],W[j*3]);e[1]=Math.max(e[1],W[j*3]);e[2]=Math.min(e[2],W[j*3+2]);e[3]=Math.max(e[3],W[j*3+2]);});});
  /* peça que continua para dentro da sala (encosto de sofá, armário) não é painel: fica */if(C.some(c=>c[3])){const cs=new Set(C.map(c=>c[0]));for(let i=0;i<q.k;i+=3)if(!cs.has(i))for(let j=0;j<3;j++){const k=key(q.at(i+j));if(pai.has(k)){const e=E.get(acha(k));if(e&&e[4])e[4]=2;}}}
  const fim=new Set();C.forEach(c=>{const e=E.get(acha(c[1]));if(e[4]===1||e[4]<2&&(s.vlY||Math.max(e[1]-e[0],e[3]-e[2])>1.5))fim.add(c[0]);});if(!fim.size)return;const I=[];for(let i=0;i<q.k;i+=3)if(!fim.has(i))I.push(q.at(i),q.at(i+1),q.at(i+2));if(!I.length){R.fora.push(q.o);return;}
  const G0=q.o.geometry,G1=new T.BufferGeometry();Object.keys(G0.attributes).forEach(k=>G1.setAttribute(k,G0.attributes[k]));G1.setIndex(I);G1.boundingSphere=G0.boundingSphere;G1.boundingBox=G0.boundingBox;R.tr.push([q.o,G0,G1]);});
 return R;}
function vlPoe(s,on){const R=s.vl;if(!R)return;R.fora.forEach(o=>o.layers.set(on?31:0));R.tr.forEach(q=>{if(q[0].geometry===q[on?1:2])q[0].geometry=q[on?2:1];});}
/* chamada a cada mudança de vista. Entrar numa sala já em primeira pessoa não monta nada */
function vlAplica(){const s=S.visit&&!S.fp?SETS[S.visit]:null;if(VL.s&&VL.s!==s){vlPoe(VL.s,false);VL.s=null;}clearTimeout(VL.t);if(s&&VL.s!==s)VL.t=setTimeout(()=>{if(!S.visit||S.fp||SETS[S.visit]!==s||!s.g)return;if(!s.vl||s.vl.g!==s.g)vlMonta(s);vlPoe(s,true);VL.s=s;},0);}
