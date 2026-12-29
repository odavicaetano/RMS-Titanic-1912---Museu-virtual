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
  /* encosto e assento de ripas ao comprido, como nas fotografias de 1912 */for(let i=0;i<6;i++){const x=(i-2.5)*.082;L.push(br(.052,.013,x,.1,.985,.6,.365,i%2?TK:TD),br(.052,.013,x,.6,.365,1.08,.385,i%2?TD:TK));}L.push([fnB(.56,.05,.03),TK,0,1.0,.07],[fnB(.54,.03,.03),TD,0,.37,1.1]);for(let i=0;i<4;i++){const k=(i+.5)/4;L.push([fnB(.5,.012,.07),TK,0,.385-.19*k,1.13+.55*k,.32]);}return fnMerge(L);};
 /* cadeira dobrada, de pé e encostada na antepara, como ficavam arrumadas */
 const dobr=()=>{const L=[];[-1,1].forEach(s=>{const x=s*.25;L.push(br(.032,.045,x,.10,1.08,.40,.02,TK),br(.03,.04,x*.88,.17,.98,.52,.16,TD),br(.03,.035,x*.88,.52,.17,.46,.0,TK),br(.045,.028,x,.14,1.0,.34,.42,TD));});for(let i=0;i<6;i++){const x=(i-2.5)*.078;L.push(br(.05,.012,x,.125,1.03,.27,.50,i%2?TK:TD));}for(let i=0;i<5;i++)L.push([fnB(.44,.055,.013),i%2?TD:TK,0,.80-i*.125,.265+i*.052,-.40]);
  L.push([fnB(.55,.055,.028),TK,0,1.08,.105,-.27],[fnB(.50,.03,.025),TD,0,.47,.29],[fnB(.46,.03,.025),TD,0,.15,.52]);return fnMerge(L);};
 /* seis cadeiras dobradas, deitadas em pilha */
 const pile=()=>{const L=[];for(let i=0;i<6;i++){const y=.05+i*.095,dx=(i%3-1)*.02,dz=((i*2)%5-2)*.018;[-.26,.26].forEach(x=>L.push([fnB(.04,.05,1.35),i%2?TK:TD,x+dx,y,.72+dz]));L.push([fnB(.48,.014,.62),CN,dx,y+.012,.42+dz],[fnB(.5,.02,.5),TK,dx,y-.008,1.08+dz],[fnB(.56,.035,.04),TD,dx,y+.02,.06+dz]);}return fnMerge(L);};
 /* banco de ripas de teca com três pés de bronze fundido: o mesmo desenho das salas (fnSlat), encostado na parede em z=0 */
 const bench=()=>fnMerge(fnSlat(1.9,[-.86,0,.86],TK,BZ,BZ,.335));
 const rug=()=>fnMerge([[fnB(.44,.05,.36),0xffffff,0,.41,.85,-.04],[fnB(.44,.02,.12),0xd8d0c0,0,.445,.85,-.04]]);
 /* cabo do turco aduchado: voltas de verdade, umas sobre as outras e ligeiramente desencontradas, com o chicote solto por cima; as cochas do cabo
    aparecem na cor de cada volta */
 const coil=()=>{const m=6,P=[],I=[],K=[],pt=[];const T1=3.15,N=80;for(let i=0;i<=N;i++){const t=i/N*T1,a=t*2*PI,l=Math.floor(t),f=t-l,s=f>.86?(f-.86)/.14:0,r=.3+[.0,.012,-.01,.004][l]*(1-s)+[.012,-.01,.004,0][l]*s+.007*Math.sin(a*2+l);pt.push([Math.cos(a)*r,.036+(l+s)*.06,Math.sin(a)*r]);}
  [[.285,.23],[.2,.235],[.09,.22],[-.02,.205],[-.12,.215]].forEach((q,i)=>pt.push([q[0]-.02,q[1],.24-i*.035]));
  const cv=new T.CatmullRomCurve3(pt.map(q=>V(q[0],q[1],q[2]))),g=new T.TubeGeometry(cv,104,.032,m,false),n=g.attributes.position.count,o=fnMerge([[g,RP]]),C=o.attributes.color;for(let i=0;i<n;i++){const k=((Math.floor(i/(m+1))+(i%(m+1))%m)%3)===0?.68:1.06;C.setXYZ(i,C.getX(i)*k,C.getY(i)*k,C.getZ(i)*k);}return o;};
 const bench2=()=>fnMerge(fnSlat(2.36,[-1.09,0,1.09],TK,BZ,BZ,0));
 const ty={dobr,chair,pile,bench,bench2,rug,coil},set={},R=(()=>{let s=7;return()=>(s=(s*16807)%2147483647)/2147483647;})();
 /* s = bordo; zw = parede; a peça olha para o mar */
 const put=(k,dk,x,s,zw,o)=>{const y=hy(Y[dk],x),low=dk==='B'||dk==='C',h=x<XS?'S':'B',g=(low?'l':'u')+h;((set[g]=set[g]||{})[k]=set[g][k]||[]).push([x,y,s*zw,(s>0?0:PI)+(o||0)]);return y;};
 const block=(x0,x1,s,z0,z1,y)=>FNV.blk.push([x0-.16,x1+.16,s>0?z0:-z1-.16,s>0?z1+.16:-z0,y]);
 const rows=(dk,x0,n,s,zw,st)=>{st=st||.84;let y=0;for(let i=0;i<n;i++){const x=x0+i*st,o=(R()-.5)*.07;y=put('chair',dk,x,s,zw+.04,o);if(R()<.34)put('rug',dk,x,s,zw+.04,o);}block(x0-.32,x0+(n-1)*st+.32,s,zw,zw+1.74,y);};
 const one=(k,dk,x,s,zw,w,d)=>block(x-w,x+w,s,zw,zw+d,put(k,dk,x,s,zw+.03));
 [-1,1].forEach(s=>{const p=s<0,d=p?-.14:0;
  /* convés A, passeio de vante coberto */
  [43.2,51.2,59.2].forEach(x=>rows('A',x,7,s,9.29));one('pile','A',50,s,9.29,.32,1.45);one('pile','A',58,s,9.29,.32,1.45);rows('A',34.2,5,s,8.24);
  /* convés A: cadeiras dobradas em fila contra a antepara, como nas fotografias do Olympic e do Titanic; afastadas das portas */
  const fila=(x0,n,zw)=>{let y=0;for(let i=0;i<n;i++)y=put('dobr','A',x0+i*.585,s,zw+.02,(R()-.5)*.03);block(x0-.3,x0+(n-1)*.585+.3,s,zw,zw+.6,y);};
  fila(-38.4,6,p?7.92:8.06);fila(-7.2,4,p?7.74:8.55);if(!p)fila(6.9,5,8.55);else fila(9.3,3,7.74);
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
 /* bancos que já vinham no modelo (assento inteiriço, escuro, com ferragem fina): dão lugar ao mesmo banco de ripas dos outros conveses, no mesmo ponto, com o mesmo
    comprimento e voltado para o mesmo lado. O piso é medido nos pés de cada um, porque o tombadilho sobe para a popa. [x0, x1, z0, z1, altura aproximada do encosto] */
 {const Bn=[];[-1,1].forEach(s=>{const z=(a,b)=>s>0?[a,b]:[-b,-a];[[-111.36,-109],[-108.96,-106.57]].forEach(x=>[[3.3,4.12],[4.14,4.95]].forEach(q=>Bn.push([...x,...z(...q),24.7])));[[-123.41,-121.03,25.2],[-121.01,-118.63,25.1],[-113,-110.62,24.8],[-108.48,-106.1,24.6],[-106.09,-103.69,24.5]].forEach(q=>Bn.push([q[0],q[1],...z(.01,.83),q[2]]));
   Bn.push([-83.72,-81.35,...z(3.14,3.95),24],[-76.73,-74.37,...z(6.34,7.13),26.6],[-62.37,-60.01,...z(3.05,3.85),29.4],[-83.72,-81.35,...z(2.1,2.92),26.6],[-70.57,-69.81,...z(2.68,5.08),29.4],[-58.02,-57.26,...z(5.1,7.49),29.4]);});
  Bn.push([23.21,25.57,-3.84,-3.05,29.5],[25.65,28.02,-3.84,-3.05,29.5],[13.79,16.15,4.85,5.63,29.4]);root.updateMatrixWorld(true);
  const I=Bn.map(()=>({w:[],f:[]}));root.traverse(o=>{if(!o.isMesh||o.isInstancedMesh||Array.isArray(o.material)||!/^M_(super|hdeck)_\d+(_corte)?$/.test(o.name))return;const wd=/Blinds_Wood_Natural/.test(o.material.name||''),fe=/DimGray/.test(o.material.name||'');if(!wd&&!fe)return;const a=rootPos(o),ix=o.geometry.index?o.geometry.index.array:null,n=ix?ix.length:a.length/3;
   for(let i=0;i<n;i+=3){const k=ix?[ix[i],ix[i+1],ix[i+2]]:[i,i+1,i+2];if(k[0]===k[1])continue;const x=(a[k[0]*3]+a[k[1]*3]+a[k[2]*3])/3,y=(a[k[0]*3+1]+a[k[1]*3+1]+a[k[2]*3+1])/3,z=(a[k[0]*3+2]+a[k[1]*3+2]+a[k[2]*3+2])/3;const j=Bn.findIndex(b=>x>b[0]-.03&&x<b[1]+.03&&z>b[2]-.03&&z<b[3]+.03&&Math.abs(y-b[4])<1);if(j<0)continue;I[j][wd?'w':'f'].push({o,i,p:k.map(q=>[a[q*3],a[q*3+1],a[q*3+2]])});}});
  /* altura do alto do encosto sobre os pés: igual em todos; medida só nos que estão em convés plano, pela mediana */const dh=I.filter(q=>{if(q.w.length<8||!q.f.length)return false;const y=q.w.flatMap(t=>t.p.map(p=>p[1]));return Math.max(...y)-Math.min(...y)<.74;}).map(q=>Math.max(...q.w.flatMap(t=>t.p.map(p=>p[1])))-Math.min(...q.f.flatMap(t=>t.p.map(p=>p[1])))).sort((a,b)=>a-b),DH=dh[dh.length>>1]||1.14;
  Bn.forEach((b,j)=>{const q=I[j];if(q.w.length<8||!q.f.length)return;const P=q.w.flatMap(t=>t.p),lx=b[1]-b[0]>b[3]-b[2],e=lx?2:0,mi=(L,i)=>Math.min(...L.map(p=>p[i])),ma=(L,i)=>Math.max(...L.map(p=>p[i])),top=ma(P,1),hi=P.filter(p=>p[1]>top-.12),mid=(mi(P,e)+ma(P,e))/2,bk=hi.reduce((s,p)=>s+p[e],0)/hi.length<mid?1:-1,xm=(mi(P,0)+ma(P,0))/2,zm=(mi(P,2)+ma(P,2))/2;
   const x0=mi(P,0),x1=ma(P,0),yl=ma(P.filter(p=>p[0]<x0+.12),1)-DH,yr=ma(P.filter(p=>p[0]>x1-.12),1)-DH,t=lx?Math.atan2(yr-yl,x1-x0):0;/* o encosto fica onde estava */const bp=(bk>0?mi(P,e):ma(P,e))+bk*.36,g=(xm<-79?'l':'u')+(xm<XS?'S':'B');
   ((set[g]=set[g]||{}).bench2=set[g].bench2||[]).push([lx?xm:bp,lx?(yl+yr)/2:top-DH,lx?bp:zm,lx?(bk>0?0:PI):bk*PI/2,t]);
   q.w.concat(q.f).forEach(({o,i})=>{const G=o.geometry;if(G.index){const v=G.index.getX(i);G.index.setX(i+1,v);G.index.setX(i+2,v);G.index.needsUpdate=true;}else{const p=G.attributes.position;[1,2].forEach(c=>p.setXYZ(i+c,p.getX(i),p.getY(i),p.getZ(i)));p.needsUpdate=true;}});FNV.troca=(FNV.troca||0)+1;});}
 const geo={},qz=new T.Quaternion(),ez=V(0,0,1),rm=new T.MeshStandardMaterial({vertexColors:true,roughness:.95}),m4=new T.Matrix4(),qt=new T.Quaternion(),up=V(0,1,0),on=V(1,1,1),cl=new T.Color(),RC=[0x8a3a34,0x3a5680,0x4f6a48,0x9a7a48];
 for(const g in set){const G_=G();for(const k in set[g]){const L=set[g][k],im=new T.InstancedMesh(geo[k]||(geo[k]=ty[k](),geo[k].name=k==='bench2'?'bench2.36':'dk'+k,geo[k]),k==='rug'?rm:fnMat(),L.length);L.forEach((p,i)=>{im.setMatrixAt(i,m4.compose(V(p[0],p[1],p[2]),qt.setFromAxisAngle(up,p[3]).premultiply(qz.setFromAxisAngle(ez,p[4]||0)),on));if(k==='rug')im.setColorAt(i,cl.setHex(RC[i%4]).convertSRGBToLinear());});im.frustumCulled=false;im.castShadow=k!=='rug'&&k!=='coil';im.receiveShadow=true;im.userData.noEdge=true;G_.add(im);}
  const it=add('cadeiras',G_,{ex:V(0,g[0]==='l'?EXH:34.5,0),layer:'ext',clip:false});regItem(it);it.half=g[1];FNV.its.push(it);}
 FNV.n=Object.values(set).reduce((a,q)=>{for(const k in q)a[k]=(a[k]||0)+q[k].length;return a;},{});})();
/* no naufrágio a mobília solta some antes do mergulho final: não há como saber o lugar de cada peça */
function fnvStep(){const sink=S.tab==='sink'&&typeof sk!=='undefined',v=!(sink&&sk.t>120);FNV.its.forEach(it=>it.o.children.forEach(m=>m.visible=v));}
