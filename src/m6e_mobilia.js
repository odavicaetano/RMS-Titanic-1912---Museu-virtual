/* ===== MÓDULO 6e - mobília dos conveses externos =====
   Cadeiras de convés (espreguiçadeiras) de teca com palhinha, pilhas de cadeiras dobradas, mantas, bancos de ripas e cabos aduchados junto aos turcos.
   Cada tipo é uma malha só, repetida por instância e sem textura: poucas chamadas de desenho para o navio inteiro.
   Documentado: as cadeiras de convés de teca alugadas aos passageiros, os bancos de teca com pés de bronze e o lugar de alguns deles.
   A arrumação (quantas em cada trecho) é reconstrução; nenhuma peça fica na frente de porta ou fecha a passagem. */
const FNV={blk:[],its:[]};
/* só bloqueia quem vem de fora da peça */
function fnvBlk(x0,z0,x,z,y){for(const b of FNV.blk)if(Math.abs(y-b[4])<1.2&&x>b[0]&&x<b[1]&&z>b[2]&&z<b[3]&&!(x0>b[0]&&x0<b[1]&&z0>b[2]&&z0<b[3]))return true;return false;}
(function(){if(!GL)return;
 const TK=0x9a6c40,TD=0x80562f,CN=0xbd9f68,BZ=0x6a4f28,RP=0xa8966c,RD=0x8c7a54;
 const hy=(T_,x)=>{let i=0;while(i<T_.length-2&&x>T_[i+1][0])i++;const a=T_[i],b=T_[i+1];return a[1]+(b[1]-a[1])*Math.max(0,Math.min(1,(x-a[0])/(b[0]-a[0])));};
 /* altura do piso de cada convés ao longo do navio, medida no modelo */
 const Y={BT:[[-56.4,28.6],[-38.4,28.49],[-20,28.49],[-7.2,28.53],[8.4,28.59],[18,28.71],[30,28.85],[39.6,28.99]],A:[[-70,25.76],[-56,25.67],[-40,25.57],[-28,25.57],[-7.6,25.6],[9.2,25.68],[20,25.82],[32,25.97],[42,26.115],[54,26.31],[65.6,26.49]],
  B:[[-72,23.12],[-60,23.04],[-48,22.97],[-36,22.89]],C:[[-76.4,20.41],[-72.8,20.32],[-69.2,20.24],[-64.4,20.21],[-60,20.17]]};
 /* barra no plano YZ, de (z0,y0) a (z1,y1) */
 const br=(w,t,x,z0,y0,z1,y1,c)=>{const L=Math.hypot(z1-z0,y1-y0);return[fnB(w,t,L),c,x,(y0+y1)/2,(z0+z1)/2,-Math.atan2(y1-y0,z1-z0),0,0];};
 /* espreguiçadeira: encosto na parede (z=0), pés para o mar (+z) */
 const chair=()=>{const L=[];[-1,1].forEach(s=>{const x=s*.27;L.push(br(.035,.045,x,.08,1.0,.62,.33,TK),br(.035,.045,x,.55,.36,1.12,.38,TK),br(.03,.035,x*.93,1.1,.38,1.68,.19,TK),br(.045,.03,x,.3,.62,.98,.6,TD),br(.03,.035,x,.93,.6,1.06,0,TK),br(.03,.035,x,.2,.02,.95,.42,TD),br(.03,.035,x*.93,1.6,.21,1.62,0,TK));});
  L.push(br(.48,.012,0,.13,.95,.6,.37,CN),br(.48,.012,0,.62,.365,1.08,.385,CN),[fnB(.56,.05,.03),TK,0,1.0,.07],[fnB(.54,.03,.03),TD,0,.37,1.1]);for(let i=0;i<4;i++){const k=(i+.5)/4;L.push([fnB(.5,.012,.07),TK,0,.385-.19*k,1.13+.55*k,.32]);}return fnMerge(L);};
 /* seis cadeiras dobradas, deitadas em pilha */
 const pile=()=>{const L=[];for(let i=0;i<6;i++){const y=.05+i*.095,dx=(i%3-1)*.02,dz=((i*2)%5-2)*.018;[-.26,.26].forEach(x=>L.push([fnB(.04,.05,1.35),i%2?TK:TD,x+dx,y,.72+dz]));L.push([fnB(.48,.014,.62),CN,dx,y+.012,.42+dz],[fnB(.5,.02,.5),TK,dx,y-.008,1.08+dz],[fnB(.56,.035,.04),TD,dx,y+.02,.06+dz]);}return fnMerge(L);};
 /* banco de ripas de teca com três pés de bronze fundido */
 const bench=()=>{const L=[];for(let i=0;i<5;i++)L.push([fnB(1.9,.028,.075),TK,0,.44,.2+i*.09]);for(let i=0;i<4;i++)L.push([fnB(1.9,.075,.026),TK,0,.55+i*.1,.15-i*.024,-.24]);
  [-.82,0,.82].forEach(x=>L.push(br(.045,.04,x,.17,.42,.05,.92,BZ),br(.045,.04,x,.12,.415,.62,.415,BZ),br(.045,.04,x,.18,.42,.08,0,BZ),br(.045,.04,x,.55,.41,.63,0,BZ)));return fnMerge(L);};
 const rug=()=>fnMerge([[fnB(.44,.05,.36),0xffffff,0,.41,.85,-.04],[fnB(.44,.02,.12),0xd8d0c0,0,.445,.85,-.04]]);
 const coil=()=>{const P=[];for(let i=0;i<3;i++)for(let k=0;k<4;k++){const a=-PI/2+k*PI/3;P.push(new T.Vector2(.3+.035*Math.cos(a),.036+i*.066+.036*Math.sin(a)));}for(let k=0;k<3;k++)P.push(new T.Vector2(.29-k*.05,.21-(k%2)*.02));P.push(new T.Vector2(.14,.15));return fnMerge([[new T.LatheGeometry(P,16),RP],[fnC(.03,.03,.3,6),RD,.12,.215,.12,0,.6,PI/2]]);};
 const ty={chair,pile,bench,rug,coil},set={},R=(()=>{let s=7;return()=>(s=(s*16807)%2147483647)/2147483647;})();
 /* s = bordo; zw = parede; a peça olha para o mar */
 const put=(k,dk,x,s,zw,o)=>{const y=hy(Y[dk],x),low=dk==='B'||dk==='C',h=x<XS?'S':'B',g=(low?'l':'u')+h;((set[g]=set[g]||{})[k]=set[g][k]||[]).push([x,y,s*zw,(s>0?0:PI)+(o||0)]);return y;};
 const block=(x0,x1,s,z0,z1,y)=>FNV.blk.push([x0-.16,x1+.16,s>0?z0:-z1-.16,s>0?z1+.16:-z0,y]);
 const rows=(dk,x0,n,s,zw,st)=>{st=st||.84;let y=0;for(let i=0;i<n;i++){const x=x0+i*st,o=(R()-.5)*.07;y=put('chair',dk,x,s,zw+.04,o);if(R()<.34)put('rug',dk,x,s,zw+.04,o);}block(x0-.32,x0+(n-1)*st+.32,s,zw,zw+1.74,y);};
 const one=(k,dk,x,s,zw,w,d)=>block(x-w,x+w,s,zw,zw+d,put(k,dk,x,s,zw+.03));
 [-1,1].forEach(s=>{const p=s<0,d=p?-.14:0;
  /* convés A, passeio de vante coberto */
  [43.2,51.2,59.2].forEach(x=>rows('A',x,7,s,9.29));one('pile','A',50,s,9.29,.32,1.45);one('pile','A',58,s,9.29,.32,1.45);rows('A',34.2,5,s,8.24);
  /* convés A, meia-nau e ré */
  rows('A',-54,4,s,9.24+d);rows('A',-43.6,4,s,9.24+d);rows('A',-32.4,5,s,9.5+(p?-.08:0));one('bench','A',-61.6,s,10.35+d,.97,.66);one('bench','A',-47,s,8.06+d,.97,.66);
  /* convés dos Botes: passeio da 1ª classe ao lado do ginásio e das claraboias; bancos na área da 2ª classe, encostados à casa */
  if(p)rows('BT',17,6,s,8.42);else{rows('BT',18.4,5,s,8.36);rows('BT',23.4,5,s,8.36);}
  rows('BT',2.5,3,s,9.54);rows('BT',-3.5,3,s,9.54);[-54.5,-50,-45.5,-41].forEach(x=>one('bench','BT',x,s,8.31,.97,.66));
  /* passeio coberto da 2ª classe no convés C e passeio de ré do convés B */
  [-72,-68.4,-64.8].forEach(x=>one('bench','C',x,s,9,.97,.66));one('bench','B',-69.6,s,9.39,.97,.66);one('pile','C',-62.2,s,9,.32,1.45);});
 one('bench','B',-49,1,8.27,.97,.66);one('bench','B',-44,1,8.27,.97,.66);
 /* cabos dos turcos, aduchados no convés junto a cada bote de costado */
 root.updateMatrixWorld(true);const inv=new T.Matrix4().copy(root.matrixWorld).invert();(GLX.boats||[]).slice(0,16).forEach(b=>{if(!b)return;const q=new T.Box3().setFromObject(b).applyMatrix4(inv);if(q.isEmpty()||q.max.x-q.min.x>12)return;const s=q.min.z+q.max.z>0?1:-1,zi=s>0?q.min.z:-q.max.z;[q.min.x+.5,q.max.x-.5].forEach(x=>{const y=x>39.6?28.99+(x-39.6)*.0172:hy(Y.BT,x),h=x<XS?'S':'B',g='u'+h;((set[g]=set[g]||{}).coil=set[g].coil||[]).push([x,y,s*(zi-.1),R()*6]);});});
 const geo={},rm=new T.MeshStandardMaterial({vertexColors:true,roughness:.95}),m4=new T.Matrix4(),qt=new T.Quaternion(),up=V(0,1,0),on=V(1,1,1),cl=new T.Color(),RC=[0x8a3a34,0x3a5680,0x4f6a48,0x9a7a48];
 for(const g in set){const G_=G();for(const k in set[g]){const L=set[g][k],im=new T.InstancedMesh(geo[k]||(geo[k]=ty[k](),geo[k].name='dk'+k,geo[k]),k==='rug'?rm:fnMat(),L.length);L.forEach((p,i)=>{im.setMatrixAt(i,m4.compose(V(p[0],p[1],p[2]),qt.setFromAxisAngle(up,p[3]),on));if(k==='rug')im.setColorAt(i,cl.setHex(RC[i%4]).convertSRGBToLinear());});im.frustumCulled=false;im.castShadow=k!=='rug'&&k!=='coil';im.receiveShadow=true;im.userData.noEdge=true;G_.add(im);}
  const it=add('cadeiras',G_,{ex:V(0,g[0]==='l'?EXH:34.5,0),layer:'ext',clip:false});regItem(it);it.half=g[1];FNV.its.push(it);}
 FNV.n=Object.values(set).reduce((a,q)=>{for(const k in q)a[k]=(a[k]||0)+q[k].length;return a;},{});})();
/* no naufrágio a mobília solta some antes do mergulho final: não há como saber o lugar de cada peça */
function fnvStep(){const sink=S.tab==='sink'&&typeof sk!=='undefined',v=!(sink&&sk.t>120);FNV.its.forEach(it=>it.o.children.forEach(m=>m.visible=v));}
