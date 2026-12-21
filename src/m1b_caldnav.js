/* ===== salas de caldeiras: dados de referência e piso da visita a pé =====
   Funções puras (sem three.js), usadas pelo museu e pelo teste tools/testar-caldeiras.mjs. Metros, no referencial do modelo:
   x para vante, y para cima, z para boreste.
   Fontes: relatório do inquérito britânico de 1912 (29 caldeiras escocesas de 4,8 m de diâmetro, 24 de dupla face com 6,1 m e 5 de face
   simples com 3,6 m, em seis compartimentos estanques; a nº 6, a vante, com quatro; a nº 1, junto às máquinas, com as de face simples;
   12 portas estanques verticais logo acima do fundo duplo) e o depoimento do foguista Frederick Barrett (dia 4): de uma sala para a
   outra passa-se pela porta estanque entre as duas carvoeiras, uma de cada bordo; o "pass" é o vão estreito entre duas caldeiras.
   Reconstrução: posição transversal das portas (na linha de centro, entre as carvoeiras), largura das passagens, portas das carvoeiras,
   montes de carvão e o lugar de cada pá. */
const CALNAV=(()=>{
 const FL=1.8,BD=1.75,PW=.75,DW=.65,SP=5.05,R=2.4,LD=6.1,LS=3.6;
 const XB=[66,47,29.6,12,-5.4,-22,-33];                                  // anteparas estanques D a J
 const BRX=[[56.5,4],[38.3,5],[20.8,5],[3.3,5],[-13.7,5],[-29.4,5]];     // salas 6…1: centro x e nº de caldeiras
 const rooms=BRX.map((b,i)=>({i,no:6-i,xf:XB[i],xa:XB[i+1],xc:b[0],n:b[1],single:i===5,ba:i<5,x1:XB[i]-BD,x0:XB[i+1]+(i<5?BD:0)}));
 const boilers=[];rooms.forEach(r=>{const hl=(r.single?LS:LD)/2;for(let k=0;k<r.n;k++)boilers.push({room:r.i,k,x:r.xc,z:(k-(r.n-1)/2)*SP,hl});});
 /* pás em movimento: sala, face (+1 vante, −1 ré), caldeira e fornalha (−1, 0, +1); o monte fica do lado de dentro, entre a pá e a carvoeira */
 const rigs=[[0,1,0,1],[0,-1,3,-1],[1,1,3,1],[1,-1,1,-1],[2,1,1,-1],[3,1,1,-1],[4,-1,3,1],[5,1,3,1]].map(([ri,d,k,o])=>{const r=rooms[ri],zc=(k-(r.n-1)/2)*SP,z=zc+o*1.35,
  face=r.xc+d*(r.single?LS:LD)/2,sx=face+d*1.3,side=z>0?-1:1;return{room:ri,d,k,o,face,z,sx,side,pile:[sx+d*.85,z+side*.55]};});
 /* frentes das carvoeiras voltadas para cada praça de fornalhas; quatro portas em cada uma (duas por bordo) */
 const fronts=[];rooms.forEach(r=>{fronts.push({room:r.i,x:r.x1,into:-1,xb:r.xf});if(r.ba)fronts.push({room:r.i,x:r.x0,into:1,xb:r.xa});});
 const bdoors=[];fronts.forEach((f,j)=>[4.6,9.6].forEach((a,q)=>[-1,1].forEach(s=>bdoors.push({x:f.x,into:f.into,z:s*a,big:((j+q+(s>0?1:0))%2)===0}))));
 /* montes de carvão: [x, z, raio, altura] — junto às pás e diante das portas das carvoeiras (montes maiores em metade delas) */
 const piles=rigs.map(g=>[g.pile[0],g.pile[1],.62,.36]).concat(bdoors.map(b=>[b.x+b.into*(b.big?.55:.3),b.z,b.big?.78:.36,b.big?.42:.15]));
 const doors=XB.slice(1,6);   // passagens entre as salas (a porta de x 66 é a do túnel dos foguistas; a da antepara J fica fechada)
 /* piso: uma superfície por sala (entre as frentes das carvoeiras e o costado), menos as caldeiras; passagens pelas carvoeiras */
 function surfaces(hb){const S=[],fr=(x,z)=>{if(Math.abs(z)>hb(x,FL)-.32)return NaN;for(const b of boilers)if(Math.abs(x-b.x)<b.hl+.32&&Math.abs(z-b.z)<2.36)return NaN;return FL;};
  rooms.forEach(r=>S.push([r.x0+.3,r.x1-.3,-13.5,13.5,p=>fr(p.x,p.z)]));
  doors.forEach(x=>S.push([x-BD-.4,x+BD+.4,-.42,.42,FL]));
  S.push([63.4,64.6,-.8,.8,FL]);
  const blk=[];rigs.forEach(g=>{const a=g.face+g.d*.25,b=g.face+g.d*2.8,pz=g.pile[1];blk.push([Math.min(a,b),Math.max(a,b),Math.min(g.z-.55,pz-.62),Math.max(g.z+.55,pz+.62)]);});
  piles.forEach(p=>{const h=p[2]*.72;blk.push([p[0]-h,p[0]+h,p[1]-h,p[1]+h]);});
  return{S,blk};}
 function room(x,y){if(y>9||x>XB[0]+.3||x<XB[6]-.3)return null;for(let i=0;i<6;i++)if(x>XB[i+1]-.3&&x<=XB[i]+.3)return rooms[i];return null;}
 return{FL,BD,PW,DW,SP,R,LD,LS,XB,BRX,rooms,boilers,rigs,fronts,bdoors,piles,doors,surfaces,room};})();
