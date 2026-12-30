/* ================= PASSAGEM PELAS PORTAS =================
   Tudo o que acontece entre o visitante e uma porta, num lugar só, para as salas, o convés e os ambientes internos do navio:
   - pzEmpurra: quem insiste em andar contra a porta fechada por meio segundo a abre, sem precisar do toque; chegar perto não basta;
   - pzBarra: a folha parada é sólida e segura o passo antes de a câmera encostar;
   - pzVeus: a folha que se abre por cima do visitante não o empurra; fica translúcida enquanto passa por ele;
   - pzPouso: quem atravessa chega num ponto livre, olhando para onde há espaço;
   - pzAguas: ao sair de um ambiente, torneiras fecham e a banheira volta a ficar vazia.
   A regra do toque (dkToca, dkAlvo) continua em m3zc_portas.js e é a mesma que o empurrão usa. */
const PZ={d:null,t:0,l:0,now:0,L:[],seca:[]},PZ_T=.5,PZ_R=.3,PZ_V=new T.Vector3();
/* ponta da folha nas medidas da dobradiça, lida da própria geometria: serve para qualquer modelo de porta */
function pzPonta(h){if(h.userData.pzx===undefined){h.updateWorldMatrix(true,true);const m=new T.Matrix4().copy(h.matrixWorld).invert(),b=new T.Box3(),c=new T.Box3();h.traverse(o=>{if(!o.isMesh||!o.geometry||o===h.userData.par)return;if(!o.geometry.boundingBox)o.geometry.computeBoundingBox();b.union(c.copy(o.geometry.boundingBox).applyMatrix4(new T.Matrix4().multiplyMatrices(m,o.matrixWorld)));});h.userData.pzx=Math.abs(b.max.x)>Math.abs(b.min.x)?b.max.x:b.min.x;}return h.userData.pzx;}
/* folha vista de cima: [x, z da dobradiça, x, z da ponta], nas mesmas medidas de F.p */
function pzSeg(h){const x=pzPonta(h);h.updateWorldMatrix(true,false);const r=[];[0,x].forEach(q=>{PZ_V.set(q,0,0);h.localToWorld(PZ_V);if(!S.visit)root.worldToLocal(PZ_V);r.push(PZ_V.x,PZ_V.z);});return r;}
function pzDist(s,x,z){const dx=s[2]-s[0],dz=s[3]-s[1],u=Math.max(0,Math.min(1,((x-s[0])*dx+(z-s[1])*dz)/(dx*dx+dz*dz||1)));return Math.hypot(x-s[0]-dx*u,z-s[1]-dz*u);}
/* portas de folha a até 2 m: posição, normal, quanto já abriu (0 a 1) e como abrir */
function pzPerto(){const L=[],s=S.visit?SETS[S.visit]:WALK[S.walk];if(!s)return L;const O=S.visit?s.O:Z0;
 const put=(d,x,y,z,n,h,a,on,abre)=>{const r=Math.hypot(F.p.x-x,F.p.z-z);if(r<2&&Math.abs(F.p.y-y)<1.2)L.push({d,x,z,n,h,a,on,r,abre});};
 (s.doors||[]).forEach(d=>{if(d.leaf)put(d,O.x+d.p[0],O.y+d.p[1],O.z+d.p[2],d.n,d.leaf,d.a||0,!!d.want,r=>dkToca(d,r));});
 if(!S.visit)CMD.doors.forEach(d=>{if(d.h&&pzNavio(d))put(d,d.c.x,d.c.y,d.c.z,d.n,d.h,Math.abs(d.a/d.open),!!d.force,r=>{d.force=true;d.fecha=0;d.wr=Math.max(5,r+1.5);});});
 if(S.walk==='caldeiras'&&!S.visit)[[CMD.holdDoor,[0,1]],[CMD.aloj,[1,0]]].forEach(([D,n])=>{if(D)put(D,D.c?D.c.x:D.x,D.c?D.c.y:Math.min(F.p.y,3),D.c?D.c.z:D.z,n,D.h,D.a,!!D.want,r=>dkToca(D,r));});return L;}
/* portas de aço dos vestíbulos (popa e proa) valem nos dois passeios; as outras, só no do convés */
const pzNavio=d=>S.walk==='ponte'||S.walk==='caldeiras'&&!!d.int;
/* uma vez por passo: refaz a lista e conta o tempo de insistência. (dx, dz) é o rumo do passo; f, se o comando é de avançar */
function pzEmpurra(dx,dz,f){const now=performance.now(),dt=Math.min(.12,(now-PZ.now)/1000);PZ.now=now;PZ.L=pzPerto();/* A posição da soleira é fixa; a trajetória da folha nunca entra na colisão do visitante. */
 const L=Math.hypot(dx,dz);let b=null,bl=0,bm=9;if(f>0&&L>0)for(const q of PZ.L){if(q.on||q.a>.3)continue;const X=F.p.x-q.x,Z=F.p.z-q.z,s=X*q.n[0]+Z*q.n[1],l=X*q.n[1]-Z*q.n[0],v=-(dx*q.n[0]+dz*q.n[1])/L*Math.sign(s||1);
  if(Math.abs(s)<.85&&Math.abs(l)<(q.d.larg||q.d.lw||.55)&&v>.86&&Math.abs(s)+Math.abs(l)<bm){bm=Math.abs(s)+Math.abs(l);b=q;bl=l;}}
 /* parou, virou ou passou de lado: a contagem recomeça */
 if(!b){PZ.d=null;PZ.t=0;return;}if(b.d!==PZ.d||Math.abs(bl-PZ.l)>.35){PZ.d=b.d;PZ.t=0;PZ.l=bl;return;}
 PZ.t+=dt;if(PZ.t>=PZ_T){PZ.d=null;PZ.t=0;b.abre(b.r);ac();if(!b.d.rev)tone(180,.12,'triangle',.04);}}
/* Quem segue em direção a uma porta espera só antes da soleira. Não há correção automática da posição nem empurrão pela folha. */
function pzGuia(dx,dz,f){if(S.walk&&!S.visit&&CMD.acc&&CMD.acc.sw)return true;const L=Math.hypot(dx,dz);if(f<=0||!L)return false;for(const q of PZ.L){if(!q.on||q.d.rev)continue;const X=F.p.x-q.x,Z=F.p.z-q.z,s=X*q.n[0]+Z*q.n[1],l=X*q.n[1]-Z*q.n[0],v=-(dx*q.n[0]+dz*q.n[1])/L*Math.sign(s||1);if(Math.abs(s)>1.35||Math.abs(l)>(q.d.larg||q.d.lw||.8)||v<.6)continue;
  if(q.a<.72&&Math.abs(s)<.38+L)return true;return false;}return false;}
function pzParou(){PZ.d=null;PZ.t=0;PZ.now=performance.now();}
/* Só a soleira fechada bloqueia a travessia. A folha em movimento não é corpo sólido e nunca muda F.p; afastar-se ou deslizar de lado é permitido. */
function pzBarra(x0,z0,x1,z1){for(const q of PZ.L){if(q.d.rev||q.a>.72)continue;const nx=q.n[0],nz=q.n[1],a=(x0-q.x)*nx+(z0-q.z)*nz,b=(x1-q.x)*nx+(z1-q.z)*nz,l=Math.abs((x1-q.x)*nz-(z1-q.z)*nx),w=(q.d.pp?.w||1)/2+.05;if(l>w)continue;if(a*b<0||(Math.abs(b)<.18&&Math.abs(b)<Math.abs(a)-1e-5))return true;}return false;}
/* piso em (x, z) para quem está em F.p, em qualquer dos passeios */
function pzPiso(x,z){const s=S.visit?SETS[S.visit]:WALK[S.walk];if(!s)return null;if(S.walk==='ponte'&&!S.visit&&NAV.d){for(const q of s.surf)if(q.up&&x>q[0]&&x<q[1]&&z>q[2]&&z<q[3]){const h=q[4]({x,z});if(Math.abs(h-F.p.y)<=.45)return h;}const a=navMove(F.p.x,F.p.z,F.p.y,x,z);if(a!==null)return a;}return surfY(s.surf,S.visit?s.O:Z0,x,z,F.p.y);}
/* folha em movimento junto ao visitante: ninguém sai do lugar. Ela fica translúcida enquanto passa rente à câmera e volta ao normal em seguida.
   O material é uma cópia só desta folha, usada apenas nesse instante: as outras portas do mesmo modelo não mudam */
const PZ_VE=new Map();
function pzVeu(h,o){let L=PZ_VE.get(h);if(o>.985){if(L){L.forEach(q=>q[0].material=q[1]);PZ_VE.delete(h);}h.userData.pzo=1;return;}h.userData.pzo=o;
 if(!L){L=[];[h].concat(h.userData.par||[]).forEach(g=>g.traverse(m=>{if(!m.isMesh||L.some(q=>q[0]===m))return;const v=m.userData.pzv||(m.userData.pzv=[].concat(m.material).map(a=>{const c=a.clone();c.onBeforeCompile=a.onBeforeCompile;c.customProgramCacheKey=a.customProgramCacheKey;c.transparent=true;c.depthWrite=false;c.userData=Object.assign({},a.userData,{pzOrig:a.opacity});return c;}));L.push([m,m.material,v]);m.material=Array.isArray(m.material)?v:v[0];}));PZ_VE.set(h,L);}
 L.forEach(q=>q[2].forEach(c=>c.opacity=c.userData.pzOrig*o));}
function pzVeus(dt){if(!S.fp||S.lad){if(PZ_VE.size)[...PZ_VE.keys()].forEach(h=>pzVeu(h,1));return;}const L=pzPerto();
 [...PZ_VE.keys()].forEach(h=>{if(!L.some(q=>q.h===h))pzVeu(h,1);});
 L.forEach(q=>{if(q.d.rev||/^(esta|corr)$/.test(q.h.userData.sv))return;const u=q.h.userData,mv=Math.abs(q.a-(u.pza===undefined?q.a:u.pza))>1e-4;u.pza=q.a;const o0=u.pzo===undefined?1:u.pzo;let o=1;if(q.a>.004){const d=Math.min(...[q.h].concat(u.par||[]).map(h=>pzDist(pzSeg(h),F.p.x,F.p.z))),k=Math.max(0,Math.min(1,(d-.16)/(mv?.48:.36)));o=.13+.87*k*k*(3-2*k);}
  if(o<1||o0<1)pzVeu(q.h,o0+(o-o0)*Math.min(1,dt*(o<o0?16:7)));});}
/* Penumbra estática compartilhada. Sem câmera auxiliar, alvo de renderização, textura por sala ou luz adicional.
   O vão raso tem uma textura única; o vão profundo tem cinco superfícies numa única malha, sem face na boca. */
let PZ_VAO_M=null,PZ_TUN_M=null;
function pzVao(w,h){if(!PZ_VAO_M){const t=ctex(128,256,(c,W,H)=>{c.fillStyle='#8c8474';c.fillRect(0,0,W,H);
  [[0,0,W*.34,0],[W,0,W*.66,0],[0,0,0,H*.32],[0,H,0,H*.62]].forEach((q,i)=>{const g=c.createLinearGradient(...q);g.addColorStop(0,i===3?'rgba(67,62,55,.48)':'rgba(48,46,43,.38)');g.addColorStop(.45,'rgba(24,23,22,.18)');g.addColorStop(1,'rgba(0,0,0,0)');c.fillStyle=g;c.fillRect(0,0,W,H);});
 });t.wrapS=t.wrapT=T.ClampToEdgeWrapping;PZ_VAO_M=new T.MeshBasicMaterial({fog:false,map:t,side:T.DoubleSide,toneMapped:false});}
 const m=new T.Mesh(new T.PlaneGeometry(w,h),PZ_VAO_M);m.userData.penumbra=1;return m;}
function pzTunel(w,h,D,z0=-.16){
 const hw=w/2,y0=.002,N=12,P=[],C=[],I=[],f=.16,gr=t=>f+.16*Math.pow(Math.max(0,1-t),2.45);
 const v=(p,t)=>{const k=gr(t);P.push(...p);C.push(k,k*.96,k*.91);};
 const quad=(a,b,c,d)=>{I.push(a,b,c,a,c,d);};
 const strips=[z=>[[-hw,y0,z],[-hw,h,z]],z=>[[hw,h,z],[hw,y0,z]],z=>[[-hw,y0,z],[hw,y0,z]],z=>[[hw,h,z],[-hw,h,z]]];
 for(const side of strips){const base=P.length/3;for(let i=0;i<=N;i++){const t=i/N;side(z0-D*t).forEach(p=>v(p,t));}for(let i=0;i<N;i++){const k=base+i*2;quad(k,k+2,k+3,k+1);}}
 const z=z0-D,base=P.length/3;[[-hw,y0,z],[hw,y0,z],[hw,h,z],[-hw,h,z]].forEach(p=>v(p,1));quad(base,base+1,base+2,base+3);
 const ge=new T.BufferGeometry();ge.setAttribute('position',new T.Float32BufferAttribute(P,3));ge.setAttribute('color',new T.Float32BufferAttribute(C,3));ge.setIndex(I);
 if(!PZ_TUN_M)PZ_TUN_M=new T.MeshBasicMaterial({vertexColors:true,side:T.DoubleSide,fog:false,toneMapped:false});
 const m=new T.Mesh(ge,PZ_TUN_M);m.userData.penumbra=1;return m;
}
/* chegada: ponto livre diante da porta e olhar para onde há espaço. Calculado uma vez por porta */
function pzPouso(s,d){if(!s||!d)return;if(!d.po){const O=s.O||Z0,y=O.y+d.p[1],pi=(x,z)=>surfY(s.surf,O,x,z,y)!==null,livre=(x,z)=>pi(x,z)&&[[.14,0],[-.14,0],[0,.14],[0,-.14]].filter(q=>pi(x+q[0],z+q[1])).length>2;let x=F.p.x,z=F.p.z;
  if(!livre(x,z)){let ac_=null;for(const f of [livre,pi]){for(const a of [1.3,1.1,.95,1.5,.8,1.7,.65,.5]){for(const l of [0,.25,-.25,.5,-.5,.8,-.8,1.1,-1.1]){const X=O.x+d.p[0]+d.n[0]*a+d.n[1]*l,Z=O.z+d.p[2]+d.n[1]*a-d.n[0]*l;if(f(X,Z)){ac_=[X,Z];break;}}if(ac_)break;}if(ac_)break;}if(ac_){x=ac_[0];z=ac_[1];}}
  /* quanto se enxerga em frente, na altura dos olhos, até a primeira superfície sólida */
  const R=new T.Raycaster(),o=V(x,y+1.5,z),ms=(s.meshes||[]).filter(m=>m.visible&&m.material&&m.material.visible!==false&&!m.isSprite);R.far=4;const ve=w=>{R.set(o,V(-Math.sin(w),0,-Math.cos(w)));const h=R.intersectObjects(ms,false)[0];return h?h.distance:4;};
  let yaw=F.yaw;if(ms.length){s.g&&s.g.updateMatrixWorld(true);if(ve(yaw)<1.7){let m=-9;for(let i=0;i<=8;i++)for(const g of i?[1,-1]:[1]){const w=F.yaw+g*i*.2618,p=Math.min(ve(w-.12),ve(w),ve(w+.12))-i*.13;if(p>m+1e-3){m=p;yaw=w;}}}}
  d.po=[x-O.x,z-O.z,yaw];}
 const O=s.O||Z0;F.p.x=O.x+d.po[0];F.p.z=O.z+d.po[1];F.yaw=d.po[2];}
/* ---- a câmera não entra em nada ----
   Cada sala ganha, na primeira visita, um mapa visto de cima do que existe na altura dos olhos: paredes, colunas, armários, cortinas. Ele sai da própria geometria, então vale para
   qualquer sala, móvel ou parede que venha depois, sem medida escrita à mão. É montado aos poucos (alguns milésimos por quadro) e consultado a cada passo: o que deixaria os olhos a menos
   de PZ_O de uma superfície não acontece. Quem já está perto demais sempre pode se afastar. Folhas de porta e peças que se mexem ficam de fora: as portas têm a sua regra. */
const PZ_C=.05,PZ_H=.12,PZ_O=.18;
/* lo e hi: faixa de alturas acima do piso; mg: folga em volta. A planta do minimapa pede as suas (m6t_planta.js) */
function pzMapa(s,lo=1.4,hi=1.8,mg=.3){const O=s.O;let x0=1e9,x1=-1e9,z0=1e9,z1=-1e9,y0=1e9,y1=-1e9;s.surf.forEach(q=>{x0=Math.min(x0,q[0]);x1=Math.max(x1,q[1]);z0=Math.min(z0,q[2]);z1=Math.max(z1,q[3]);if(typeof q[4]!=='function'){const y=q[4]||0;y0=Math.min(y0,y);y1=Math.max(y1,y);return;}for(let i=0;i<=4;i++)for(let j=0;j<=4;j++){const y=q[4]({x:q[0]+(q[1]-q[0])*i/4,z:q[2]+(q[3]-q[2])*j/4});if(y===y&&y!==null){y0=Math.min(y0,y);y1=Math.max(y1,y);}}});
 x0-=mg;z0-=mg;x1+=mg;z1+=mg;y0+=lo;y1+=hi;const nx=Math.ceil((x1-x0)/PZ_C),nz=Math.ceil((z1-z0)/PZ_C),ny=Math.ceil((y1-y0)/PZ_H),w=Math.ceil(ny/32),L=[],fora=new Set();(s.doors||[]).forEach(d=>{if(d.leaf){d.leaf.traverse(o=>fora.add(o));if(d.leaf.userData.par)d.leaf.userData.par.traverse(o=>fora.add(o));}});
 const ve=o=>{if(!o.visible||o.userData.mv||fora.has(o))return;if(o.isMesh&&!o.isSkinnedMesh&&o.geometry.attributes.position&&o.material&&o.material.visible!==false&&!o.userData.agua&&!(o.material.transparent&&(o.material.opacity<.4||!o.material.depthWrite)))L.push(o);o.children.forEach(ve);};s.g.updateMatrixWorld(true);ve(s.g);
 return{x0,z0,y0,nx,nz,ny,w,O,B:nx*nz*w>4e6?null:new Uint32Array(nx*nz*w),L,i:0,t:0,k:0,ok:false};}
function pzMonta(m,ms){const T0=performance.now(),A=V(0,0,0),B=V(0,0,0),C=V(0,0,0),M4=new T.Matrix4(),yM=m.y0+m.ny*PZ_H;if(!m.B){m.ok=true;m.L=null;return;}
 while(m.i<m.L.length){const o=m.L[m.i],g=o.geometry,P=g.attributes.position,I=g.index,n=(I?I.count:P.count)/3,N=o.isInstancedMesh?o.count:1;
  if(!m.t&&!m.k){if(!g.boundingBox)g.computeBoundingBox();}
  for(;m.k<N;m.k++,m.t=0){if(o.isInstancedMesh){o.getMatrixAt(m.k,M4);M4.premultiply(o.matrixWorld);}else M4.copy(o.matrixWorld);
   if(!m.t){const b=new T.Box3().copy(g.boundingBox).applyMatrix4(M4);if(b.max.y-m.O.y<m.y0||b.min.y-m.O.y>yM)continue;}
   for(;m.t<n;m.t++){if((m.t&255)===255&&performance.now()-T0>ms)return;const q=m.t*3;[A,B,C].forEach((v,j)=>v.fromBufferAttribute(P,I?I.getX(q+j):q+j).applyMatrix4(M4).sub(m.O));
    if(Math.max(A.y,B.y,C.y)<m.y0||Math.min(A.y,B.y,C.y)>yM)continue;const e=Math.max(A.distanceTo(B),A.distanceTo(C),B.distanceTo(C)),r=Math.min(700,Math.max(1,Math.ceil(e/.045)));
    for(let a=0;a<=r;a++)for(let b=0;b<=r-a;b++){const u=a/r,v=b/r,t=1-u-v,y=A.y*t+B.y*u+C.y*v-m.y0;if(y<0)continue;const iy=y/PZ_H|0;if(iy>=m.ny)continue;const ix=Math.floor((A.x*t+B.x*u+C.x*v-m.x0)/PZ_C),iz=Math.floor((A.z*t+B.z*u+C.z*v-m.z0)/PZ_C);if(ix<0||iz<0||ix>=m.nx||iz>=m.nz)continue;m.B[(iz*m.nx+ix)*m.w+(iy>>5)]|=1<<(iy&31);}}}
  m.i++;m.t=m.k=0;if(performance.now()-T0>ms)return;}
 m.ok=true;m.L=null;}
/* folga, em metros, entre os olhos de quem está em (x, y, z) da sala e a superfície mais próxima (no máximo 0,2) */
function pzFolga(m,x,y,z){const X=(x-m.x0)/PZ_C,Z=(z-m.z0)/PZ_C,a=Math.max(0,Math.floor((y+1.46-m.y0)/PZ_H)),b=Math.min(m.ny-1,Math.floor((y+1.77-m.y0)/PZ_H));let d=.2;for(let i=-4;i<=4;i++)for(let j=-4;j<=4;j++){const ix=Math.floor(X)+i,iz=Math.floor(Z)+j;if(ix<0||iz<0||ix>=m.nx||iz>=m.nz)continue;let h=0;for(let k=a;k<=b;k++)if(m.B[(iz*m.nx+ix)*m.w+(k>>5)]>>>(k&31)&1){h=1;break;}if(h)d=Math.min(d,Math.hypot(ix+.5-X,iz+.5-Z)*PZ_C);}return d;}
/* o passo de F.p até (x, z) deixaria a câmera dentro de alguma coisa? O vão das portas fica livre */
function pzCega(x,z,y){if(!S.visit||F.sit||F.eye<1.5)return false;const s=SETS[S.visit];if(!s||!s.g||!s.surf)return false;const m=s.pzm||(s.pzm=pzMapa(s));if(!m.ok)return false;const O=s.O,X=x-O.x,Z=z-O.z;if(m.B===null)return false;
 for(const d of s.doors||[]){const a=X-d.p[0],b=Z-d.p[2];if(Math.abs(a*d.n[0]+b*d.n[1])<.48&&Math.abs(a*d.n[1]-b*d.n[0])<Math.max(.22,(d.ctp?.w||d.pp?.w||.84)/2-.14)&&Math.abs(y-O.y-d.p[1])<1)return false;}
 const k=pzFolga(m,X,y-O.y,Z);return k<PZ_O&&k<pzFolga(m,F.p.x-O.x,F.p.y-O.y,F.p.z-O.z)-1e-4;}
/* um pedaço do mapa por quadro, enquanto a sala está aberta */
function pzQuadro(){if(!S.visit||!S.fp)return;const s=SETS[S.visit];if(!s||!s.g||!s.surf||s.ship)return;const m=s.pzm||(s.pzm=pzMapa(s));if(!m.ok)pzMonta(m,4);}
/* ao sair de qualquer ambiente: a água para na hora e o que ela encheu se esvazia */
function pzAguas(){for(let i=TQ.an.length-1;i>=0;i--){const a=TQ.an[i];if(typeof a.np==='function'){TQ.an.splice(i,1);if(a.end)a.end();}}PZ.seca.forEach(f=>f());}
