
/* ===== portas externas, passagem entre o convés e os ambientes internos e o mecanismo da âncora =====
   Vãos recortados no próprio modelo (sem mexer nos arquivos). Tipos de porta conforme fotos do Olympic (navio-irmão):
   - poços de convés (proa e popa): pares de portas de aço estanques à intempérie, cantos arredondados, garras de aperto na borda, sem maçaneta,
     abrindo para fora, com a pintura da antepara (branco em cima, escuro embaixo na face externa) e soleira alta na própria antepara, sem degrau solto;
   - convés dos Botes (1ª e 2ª classes): madeira escura almofadada, vigia redonda no alto, maçaneta redonda e fechadura lado a lado, aro branco.
   Lugar: faces cegas do modelo que coincidem com fotos e guias (ver CREDITOS.md). Reconstrução: medidas, número de garras, lado de algumas dobradiças
   e o vestíbulo atrás das portas da proa. */
/* furo por onde a amarra some: parede interna que escurece até o fundo preto */
let _hMat=null,_hGr=null;function holeMat(){return _hMat||(_hMat=new T.MeshBasicMaterial({color:0x020202}));}
function chHole(g,p,dir,r,dep){if(!_hGr)_hGr=new T.MeshBasicMaterial({side:T.BackSide,transparent:true,depthWrite:false,map:ctex(8,64,(c,w,h)=>{const q=c.createLinearGradient(0,0,0,h);q.addColorStop(0,'rgba(0,0,0,1)');q.addColorStop(.5,'rgba(0,0,0,.8)');q.addColorStop(1,'rgba(0,0,0,.35)');c.clearRect(0,0,w,h);c.fillStyle=q;c.fillRect(0,0,w,h);})});
 const c=new T.Mesh(new T.CylinderGeometry(r*.985,r*.985,dep,24,1,true),_hGr);c.position.copy(p).addScaledVector(dir,dep/2);c.quaternion.setFromUnitVectors(new T.Vector3(0,1,0),dir);g.add(c);
 const k=new T.Mesh(new T.CircleGeometry(r*.985,24),holeMat());k.position.copy(p).addScaledVector(dir,dep*.96);k.quaternion.setFromUnitVectors(new T.Vector3(0,0,1),dir.clone().negate());g.add(k);[c,k].forEach(o=>{o.userData.noEdge=true;o.userData.chain=1;});}
(function(){if(!GL||!WALK.ponte||!WALK.caldeiras)return;
 const A=CMD.acc={},ag=G();root.add(ag);A.g=ag;const Wp=WALK.ponte,Wc=WALK.caldeiras;Wp.spots=Wp.spots||{};
 /* x0,x1,y0,y1,z0,z1 */
 const BX=[];const cut=(...b)=>BX.push(b);
 const BF=21.66,PF=21.35,BO=[[5.95,6.71],[6.83,7.59]],PO=[[-100.62,-99.86],[-99.74,-98.98]],DH=1.84,oz=(s,a,b)=>s>0?[a,b]:[-b,-a];
 /* entradas do convés dos Botes: parede, centro do vão, normal, sentido da folha a partir da dobradiça */
 const EN=[{k:'esc_b',t:'escadaria',lab:'Entrada da 1ª classe',x:31.97,z:8.36,y:28.877,n:[0,1],d:[-1,0],op:2.7},
  {k:'esc_e',t:'escadaria',lab:'Entrada da 1ª classe',x:31.228,z:-7.53,y:28.864,n:[-1,0],d:[0,-1],op:2.7},
  {k:'esc2',t:'escada2',lab:'Entrada da 2ª classe',x:-64.1,z:2.936,y:28.648,n:[0,1],d:[-1,0],op:1.6},
  {k:'esc2',t:'escada2',lab:'Entrada da 2ª classe',x:-64.1,z:-2.92,y:28.648,n:[0,-1],d:[1,0],op:1.6,sp:'esc2b'},
  /* convés A: porta da entrada de ré para o passeio (planta do convés A); o lugar exato segue a face cega do modelo */
  {k:'re_b',t:'escRe',lab:'Escadaria de ré',out:'Passeio do convés A',x:-36.9,z:8.06,y:25.57,n:[0,1],d:[-1,0],op:1.6},
  /* casas dos tanques, ao lado da caixa das máquinas: uma porta de cada bordo, perto da ponta de ré (planta de 1911); a bombordo, no espaço livre entre a janela do modelo e a grade */
  ...Object.keys(EGC.P).map(k=>{const [s,x]=EGC.P[k];return {k,t:'w:caldeiras:'+k,lab:'Casa de máquinas',x,z:s*6.91,y:EGC.YT,n:[0,s],d:[-1,0],op:s>0?2.7:1.6};}),
  /* escada coberta de bombordo (m3zz_escob.js): porta do corredor do convés A para o passeio e portas da casinha nos dois conveses. nc: parede montada aqui, sem recorte no modelo */
  {k:'pasP',t:'escRe',lab:'Corredor do convés A',out:'Passeio do convés A',x:-17.8,z:-4.42,y:25.57,n:[0,-1],d:[1,0],op:1.6},
  {k:'copS',t:'copaL',lab:'Copa do lounge',out:'Passeio do convés A',x:CPL.X+CPL.dp,z:CPL.ze,y:25.57,n:[0,1],d:[-1,0],op:1.6},
  {k:'cosA',t:'escSA',lab:'Escada coberta',out:'Passeio do convés A',x:ESA.N.X,z:ESA.Z+ESA.dA,y:EPA.yA,n:[-1,0],d:[0,1],op:1.6,nc:1},
  {k:'cosB',t:'escSA',lab:'Escada coberta',x:ESA.X,z:ESA.Z+ESA.dB,y:EPA.yB,n:[-1,0],d:[0,1],op:1.6},
  {k:'cobA',t:'escPA',lab:'Escada coberta',out:'Passeio do convés A',x:EPA.X,z:EPA.dA,y:EPA.yA,n:[-1,0],d:[0,1],op:1.6,nc:1},
  {k:'cobB',t:'escPA',lab:'Escada coberta',x:EPA.X,z:EPA.dB,y:EPA.yB,n:[-1,0],d:[0,1],op:1.6}],EW=.86,EH=1.86,ES=.03;/* folha rente à parede e quase rente ao convés: só a folga de 3 cm para a água correr, sem degrau e sem moldura saliente */
 [-1,1].forEach(s=>{cut(95.9,98.6,BF-.02,BF+DH+.02,...oz(s,BO[0][0]-.02,BO[1][1]+.02));cut(PO[0][0]-.02,PO[1][1]+.02,PF-.04,PF-.02+DH+.02,...oz(s,4.2,5));});
 /* sala das lanternas: porta própria para o convés, a bombordo, entre o par de portas do castelo e o costado, fora da linha do cabeço de amarração */const LZ=-8.3;cut(95.9,98.6,BF-.02,BF+DH+.02,LZ-.4,LZ+.4);
 EN.forEach(e=>{if(e.nc)return;const w=EW/2+.02,q=(v,n)=>n>0?[v-1.65,v+.5]:[v-.5,v+1.65],/* o recorte vai até o fundo do vão: nenhum pedaço do modelo sobra lá dentro */c=e.n[0]?[...q(e.x,e.n[0]),e.z-w,e.z+w]:[e.x-w,e.x+w,...q(e.z,e.n[1])];cut(c[0],c[1],e.y+ES-.02,e.y+ES+EH+.02,c[2],c[3]);});
 /* Verandah Café: vão das duas portas de correr do fim do convés A (m3zz_veran.js); o recorte começa logo acima do convés e a soleira do modelo fica */
 const VC={X:-66.68,y:25.74,z:6.19};[-1,1].forEach(s=>cut(VC.X-.3,VC.X+1.9,VC.y+.045,VC.y+VR.H+.02,s*VC.z-(s>0?0:-.2)-VR.W-.02,s*VC.z-(s>0?0:-.2)+VR.W+.02));
 const V6=new T.Vector3(),lo=BX.map(b=>V(b[0],b[2],b[4])),hi=BX.map(b=>V(b[1],b[3],b[5]));while(lo.length<18){lo.push(V(0,-99,0));hi.push(V(0,-99,0));}
 const U=A.cut={inv:{value:new T.Matrix4()},on:{value:1}},bb=BX.map((b,i)=>new T.Box3(lo[i],hi[i]));
 root.updateMatrixWorld(true);const inv=new T.Matrix4().copy(root.matrixWorld).invert(),mats=new Map();
 items.filter(i=>i.id==='casco'||i.id==='superestrutura').forEach(it=>it.o.traverse(o=>{if(!o.isMesh||!o.geometry||Array.isArray(o.material))return;
  const b=new T.Box3().setFromObject(o).applyMatrix4(inv);if(!bb.some(q=>q.intersectsBox(b)))return;const old=o.material;let m=mats.get(old);
  if(!m){m=old.clone();const pv=old.onBeforeCompile,pk=old.customProgramCacheKey&&old.customProgramCacheKey();
   m.onBeforeCompile=(sh,r)=>{if(pv)pv.call(m,sh,r);sh.uniforms.uDbInv=U.inv;sh.uniforms.uDbOn=U.on;sh.uniforms.uDbLo={value:lo};sh.uniforms.uDbHi={value:hi};
    if(!/vCutW/.test(sh.vertexShader))sh.vertexShader='varying vec3 vCutW;\n'+sh.vertexShader.replace('#include <worldpos_vertex>','#include <worldpos_vertex>\nvCutW=(modelMatrix*vec4(transformed,1.)).xyz;');
    sh.fragmentShader=(/varying vec3 vCutW/.test(sh.fragmentShader)?'':'varying vec3 vCutW;\n')+'uniform mat4 uDbInv;uniform float uDbOn;uniform vec3 uDbLo[18];uniform vec3 uDbHi[18];\n'+
     sh.fragmentShader.replace('void main() {','void main() {\nif(uDbOn>.5){vec3 dq=(uDbInv*vec4(vCutW,1.)).xyz;for(int i=0;i<18;i++){if(all(greaterThan(dq,uDbLo[i]))&&all(lessThan(dq,uDbHi[i])))discard;}}');};
   m.customProgramCacheKey=()=>(pk||'')+'dbx';m.clippingPlanes=old.clippingPlanes;mats.set(old,m);}
  if(o.userData.real===old)o.userData.real=m;o.material=m;}));
 const wh=new T.MeshStandardMaterial({color:0xeeebe2,roughness:.6,metalness:.1,clippingPlanes:CLIP}),pnt=M(0xd8d2c2,{roughness:.86,side:DS}),flo=new T.MeshStandardMaterial({map:plateT,metalness:.4,roughness:.6,color:0xa6aaad}),blk=new T.MeshBasicMaterial({color:0x000000});
 const box=(p,x0,x1,y0,y1,z0,z1,m)=>{const b=new T.Mesh(new T.BoxGeometry(Math.abs(x1-x0),Math.abs(y1-y0),Math.abs(z1-z0)),m);b.position.set((x0+x1)/2,(y0+y1)/2,(z0+z1)/2);b.userData.noEdge=true;p.add(b);return b;};
 /* casinha do convés A, a bombordo da terceira chaminé (planta de 1911), rente à parede de ré do lounge; a do convés dos Botes é do próprio modelo */
 {const {X,xf,zo,zi,yA,yt,dA}=EPA,m=new T.MeshStandardMaterial({color:0xcecece,roughness:.6,metalness:0,clippingPlanes:CLIP}),y0=yA-.04,w=EW/2+.02,y1=yA+ES+EH+.02,b=(...a)=>box(ag,...a,m);b(X,xf+.05,y0,yt,zo,zo+.06);b(X,X+.06,y0,yt,zo+.06,dA-w);b(X,X+.06,y0,yt,dA+w,zi+.02);b(X,X+.06,y1,yt,dA-w,dA+w);
  /* a de boreste, igual (m3zz_escos.js) */{const {X,xf,z0,z1}=ESA.N,dz=ESA.Z+ESA.dA;b(X,xf+.05,y0,yt,z1-.06,z1);b(X,X+.06,y0,yt,z0,dz-w);b(X,X+.06,y0,yt,dz+w,z1-.06);b(X,X+.06,y1,yt,dz-w,dz+w);}}
 /* junta geometrias numa só malha: uma chamada de desenho por folha. fn(posição, normal) devolve uv; col = cor por peça */
 const join=(L,fn)=>{const P=[],N=[],U=[],C=[],c=new T.Color();L.forEach(q=>{const g=q[0].index?q[0].toNonIndexed():q[0],p=g.attributes.position,n=g.attributes.normal;c.setHex(q[1]||0xffffff);const bs=q[2]?c.clone():null;for(let i=0;i<p.count;i++){if(bs)c.copy(bs).multiplyScalar(q[2](p.getX(i)));P.push(p.getX(i),p.getY(i),p.getZ(i));N.push(n.getX(i),n.getY(i),n.getZ(i));const u=fn?fn(p.getY(i),n.getZ(i),p.getZ(i)):.5;U.push(.5,u);C.push(c.r,c.g,c.b);}g.dispose();});
  const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(P,3));g.setAttribute('normal',new T.Float32BufferAttribute(N,3));g.setAttribute('uv',new T.Float32BufferAttribute(U,2));g.setAttribute('color',new T.Float32BufferAttribute(C,3));return g;};
 const rr=(S,x0,y0,x1,y1,r)=>{S.moveTo(x0+r,y0);S.lineTo(x1-r,y0);S.absarc(x1-r,y0+r,r,-PI/2,0,false);S.lineTo(x1,y1-r);S.absarc(x1-r,y1-r,r,0,PI/2,false);S.lineTo(x0+r,y1);S.absarc(x0+r,y1-r,r,PI/2,PI,false);S.lineTo(x0,y0+r);S.absarc(x0+r,y0+r,r,PI,PI*1.5,false);return S;};
 const ext=(S,d,z)=>{const g=new T.ExtrudeGeometry(S,{depth:d,bevelEnabled:false,curveSegments:9});g.translate(0,0,z);return g;};
 const bg=(w,h,d,x,y,z)=>{const g=new T.BoxGeometry(w,h,d);g.translate(x,y,z);return g;},cg=(r,l,x,y,z,ax)=>{const g=new T.CylinderGeometry(r,r,l,r>.1?40:12);if(ax)g.rotateX(PI/2);g.translate(x,y,z);return g;};
 /* pintura da antepara: escuro abaixo da faixa, branco acima, nas mesmas cores do modelo */
 const twoT=new T.DataTexture(new Uint8Array([0x67,0x3b,0x1c,255,0xce,0xce,0xce,255]),1,2,T.RGBAFormat);twoT.magFilter=twoT.minFilter=T.NearestFilter;twoT.needsUpdate=true;
 const mS=new T.MeshStandardMaterial({map:twoT,vertexColors:true,roughness:.6,metalness:0,clippingPlanes:CLIP}),mWd=new T.MeshStandardMaterial({vertexColors:true,roughness:.4,metalness:.05,clippingPlanes:CLIP}),mBr=new T.MeshStandardMaterial({color:0xc9a35a,metalness:.8,roughness:.3,clippingPlanes:CLIP});
 const band=b=>(y,nz,z)=>Math.max(.03,Math.min(.97,.5+(y-b)*.2));
 /* folha: x a partir da dobradiça, f = lado de fora em z local */
 const gC=new Map(),memo=(k,f)=>{if(!gC.has(k))gC.set(k,f());return gC.get(k);};
 const LW=.86,LH=1.94,steel=(f,b)=>memo('s'+f+b,()=>{/* junta de vedação: um filete escuro em volta da folha *//* a folha salta da antepara e tem aba reforçada em volta: a luz do dia desenha a porta sem depender só do filete */const aba=rr(new T.Shape(),.012,.012,LW-.012,LH-.012,.12);aba.holes.push(rr(new T.Path(),.085,.085,LW-.085,LH-.085,.075));const L=[[ext(rr(new T.Shape(),0,0,LW,LH,.13),.045,f>0?-.015:-.03),0xdcdcdc],[ext(aba,.028,f>0?.03:-.058)],[ext(rr(new T.Shape(),-.022,-.022,LW+.022,LH+.022,.15),.006,-f*.009-.003),0x4a4a4a]];
  [[LW-.05,.3,0],[LW-.05,.97,0],[LW-.05,1.64,0],[.05,.62,0],[.05,1.32,0],[LW/2,.05,1],[LW/2,LH-.05,1]].forEach(q=>[-1,1].forEach(k=>{const v=q[2];const u=k*f>0?.032:0;L.push([bg(v?.03:.125,v?.125:.03,.02,q[0],q[1],k*(.036+u)),0x8c8c8c],[cg(.021,.04,q[0],q[1],k*(.03+u),1),0x5e5e5e]);}));
  [.3,1.64].forEach(y=>L.push([cg(.018,.13,0,y,f*.02),0x9a9a9a],[bg(.12,.04,.012,.06,y,f*.02),0xb4b4b4]));
  const bf=band(b);return join(L,(y,nz,z)=>z*f<-.0149?.9:bf(y));});
 /* quadro de aço com os dois vãos e o montante entre eles, embutido na antepara (sem saliência no piso) */
 const frame=(a,b,dp,bd)=>memo('f'+a+dp+bd,()=>{const S=rr(new T.Shape(),a[0]-.07,-.07,b[1]+.07,DH+.07,.02);[a,b].forEach(q=>S.holes.push(rr(new T.Path(),q[0],0,q[1],DH,.09)));const bf=band(bd);/* a faixa escura é a pintura da antepara, por fora: as laterais do vão são claras como o interior */return join([[ext(S,dp,-dp+.015)]],(y,nz)=>nz<.5?.9:bf(y));});
 /* folha de madeira pintada: branca por fora, como todas as faces externas de porta do navio, e de madeira escura por dentro; vigia redonda no terço de cima.
    A face de fora fica no plano da antepara (z local 0) e os painéis são só linhas finas, sem relevo */
 const wood=(f,k)=>memo('w'+f+(k||''),()=>{const W=k?0x3a1a0b:0x1d0b05,D=0x120603,P=0xdedbd2,Q=0x9d9a92,O=()=>{const S=rr(new T.Shape(),0,0,EW,EH,.004),h=new T.Path();h.absarc(EW/2,cy,r,0,PI*2,true);S.holes.push(h);return S;},cy=EH-.4,r=.15,z=a=>-f*a;
  const L=[[ext(O(),.02,f>0?-.02:0),P],[ext(O(),.025,f>0?-.045:.02),W,/* face interna em degradê: some na sombra do lado da dobradiça */k?()=>1.25:x=>.22+1.9*Math.max(0,x)/EW],[cg(r,.008,EW/2,cy,z(.02),1),0x5c686c]];
  [[P-0x101010,z(.002)],[D,z(.045)]].forEach(q=>{const t=new T.TorusGeometry(r+.012,.012,6,28);t.translate(EW/2,cy,q[1]);L.push([t,q[0]]);});
  [[Q,f*.0012,.007],[D,z(.0462),.018]].forEach(c=>[[.13,.86],[.98,EH-.66]].forEach(q=>{const x0=.12,x1=EW-.12,w=c[2];[[x1-x0,w,EW/2,q[0]],[x1-x0,w,EW/2,q[1]],[w,q[1]-q[0],x0,(q[0]+q[1])/2],[w,q[1]-q[0],x1,(q[0]+q[1])/2]].forEach(b=>L.push([bg(b[0],b[1],.002,b[2],b[3],c[1]),c[0]]));}));return join(L);});
 /* maçaneta de latão com espelho oval alongado */
 const brass=f=>memo('b'+f,()=>{const L=[];[[f,0],[-f,-f*.045]].forEach(q=>{const k=q[0],o=q[1],s=new T.SphereGeometry(.027,12,9),e=cg(.026,.005,0,0,0,1);e.scale(1,2.3,1);e.translate(EW-.065,.95,o+k*.003);s.translate(EW-.065,.97,o+k*.05);L.push([s],[cg(.01,.045,EW-.065,.97,o+k*.024,1)],[e]);});/* três dobradiças de pino no lado para onde a folha abre */[.2,.93,1.66].forEach(y=>L.push([cg(.0095,.095,.002,y,f*.007)],[bg(.05,.07,.003,.028,y,f*.0015)]));return join(L);});
 /* porta: hx,hz = dobradiça; d = direção da folha fechada; n = lado de fora. Abre para fora */
 const hang=(kind,x,y,z,d,n,op,w,lab,out,o)=>{const ry=Math.atan2(-d[1],d[0]),sg=Math.sign(d[1]*n[0]-d[0]*n[1]),hp=G(),L=G();hp.position.set(x,y,z);L.rotation.y=ry;hp.add(L);ag.add(hp);
  (kind==='s'?[[steel(-sg,o.band-y),mS]]:[[wood(-sg),mWd],[brass(-sg),mBr]]).forEach(q=>{const m=new T.Mesh(q[0],q[1]);m.userData.noEdge=true;L.add(m);});
  const e=Object.assign({h:hp,a:0,open:sg*op,c:V(x+d[0]*w/2,y,z+d[1]*w/2),lab,n,lp:lab,lm:out,lat:.9,ext:1,r:1.5},o.x||{});CMD.doors.push(e);return e;};
 const setFrame=(g,m,x,y,z,ry)=>{const f=new T.Mesh(g,m);f.position.set(x,y,z);f.rotation.y=ry;f.userData.noEdge=true;ag.add(f);};
 /* vão escuro atrás de uma porta aberta: caixa vista por dentro, que clareia só junto à soleira e chega ao preto no fundo.
    c = centro da porta no plano da parede, n = lado de fora. Os vãos de vo somem a pé, porque ali há um interior montado */
 const vo=G();ag.add(vo);A.vo=vo;/* popa e proa: o interior tem outra luz, então do convés só se vê o vão escuro; a troca acontece no escurecer */const ve=G();ag.add(ve);A.ve=ve;const vMat=new T.MeshBasicMaterial({vertexColors:true,side:T.BackSide,fog:false,clippingPlanes:CLIP});
 /* piso junto às portas: a mesma madeira do convés do modelo, com o mesmo mapeamento (as tábuas continuam as de fora) */
 let dkT=null;root.traverse(o=>{if(!dkT&&o.isMesh&&(o.name==='M_super_1'||o.name==='M_hdeck')&&!Array.isArray(o.material)&&o.material.map)dkT=o.material.map;});
 const mPis=new T.MeshStandardMaterial({map:dkT,vertexColors:true,roughness:.6,metalness:0,side:DS,clippingPlanes:CLIP});pasPiso(mPis);
 const piso=(p,x,y,z,n,w,dp,k)=>{if(!dkT)return;const N=8,P=[],U=[],C=[],I=[],R=[];for(let i=0;i<=N;i++)[-1,1].forEach(s=>{const d=dp*i/N,X=x-n[0]*d+n[1]*s*w/2,Z=z-n[1]*d+n[0]*s*w/2,v=k?.005+.795*Math.pow(Math.max(0,1-i/N),2.35)+(i===0?.2:0):1;P.push(X,y,Z);U.push(Z/8,-X/16);C.push(v,v,v);R.push(0,1,0);});for(let i=0;i<N;i++){const a=i*2;I.push(a,a+1,a+2,a+1,a+3,a+2);}
  const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(P,3));g.setAttribute('normal',new T.Float32BufferAttribute(R,3));g.setAttribute('uv',new T.Float32BufferAttribute(U,2));g.setAttribute('color',new T.Float32BufferAttribute(C,3));g.setIndex(I);const m=new T.Mesh(g,mPis);m.userData.noEdge=true;m.receiveShadow=true;p.add(m);return m;};
 const vaoEsc=(p,x,y,z,n,w,h,dp,liso)=>{/* liso: dentro do navio, sem as tábuas do convés */if(!liso)piso(p,x+n[0]*.03,y+.014,z+n[1]*.03,n,w,dp,1);const g=new T.BoxGeometry(w,h,dp,1,1,6),P=g.attributes.position,C=[];g.translate(0,h/2,-dp/2);for(let i=0;i<P.count;i++){const k=Math.max(0,1+P.getZ(i)/dp),v=.0035+.19*Math.pow(k,2.35);C.push(v,v*.96,v*.91);}g.setAttribute('color',new T.Float32BufferAttribute(C,3));
  const m=new T.Mesh(g,vMat);m.position.set(x,y,z);m.rotation.y=Math.atan2(n[0],n[1]);m.userData.noEdge=true;p.add(m);return m;};
 /* ---- proa: um par de portas de cada bordo na antepara do castelo, por fora da escada (foto do Olympic, 1911); vestíbulo até os refeitórios ---- */
 const vg=G();vg.visible=false;root.add(vg);A.v=vg;
 [-1,1].forEach(s=>{const z0=5.35,X0=96.2,X1=99.15,hw=x=>hb(x,22.4)-.16,o=(a,b)=>s>0?[a,b]:[-b,-a];
  /* quadro: x local corre ao longo da antepara; +z local aponta para fora (ré) */
  setFrame(frame(...(s<0?[[-BO[1][1],-BO[1][0]],[-BO[0][1],-BO[0][0]]]:BO),.09,22.775-BF),mS,96.2,BF,0,-PI/2);
  hang('s',96.165,BF-.05,s*(BO[1][1]+.05),[0,-s],[-1,0],1.6,LW,'Castelo de proa · refeitórios','Convés da proa',{band:22.775,x:{int:1}});hang('s',96.165,BF-.05,s*(BO[0][0]-.05),[0,s],[-1,0],1.6,LW,'Castelo de proa · refeitórios','Convés da proa',{band:22.775,x:{int:1}});
  vaoEsc(ve,96.22,BF-.01,s*(BO[0][0]+BO[1][1])/2,[-1,0],BO[1][1]-BO[0][0]+.06,DH+.05,1.7);
  box(vg,X0,98.93,BF-.03,BF,s*z0,s*(hw(97)+.1),flo);piso(vg,X0,BF+.004,s*(z0+hw(97))/2,[-1,0],hw(97)-z0+.1,98.93-X0,0);box(vg,98.9,98.94,21.36,BF,s*z0,s*hw(99),wh);box(vg,98.93,99.55,21.33,21.37,s*z0,s*hw(99),flo);
  /* parede do lado do eixo, com a porta da escada da 3ª classe que sobe do convés D (m3zz_esc3v.js) */{const x=E3V.X,y1=BF+2.092;box(vg,X0,x-.456,21.4,24.42,s*(z0-.05),s*z0,pnt);box(vg,x+.456,X1,21.4,24.42,s*(z0-.05),s*z0,pnt);box(vg,x-.456,x+.456,y1,24.42,s*(z0-.05),s*z0,pnt);[-.5,.5].forEach(e=>box(vg,x+e-.045,x+e+.045,BF,y1+.02,s*z0,s*(z0+.03),wh));box(vg,x-.545,x+.545,y1,y1+.09,s*z0,s*(z0+.03),wh);
   vaoEsc(vg,x,BF,s*(z0-.03),[0,s],1,y1-BF,1.7,1);const k='e3v'+(s>0?'E':'B');Wc.doors.push({p:[x,BF,s*(z0+.02)],n:[0,s],t:'aberto3',as:'w:caldeiras:'+k,...dkNavio(vg,x,BF+.006,s*z0,0,s,'w:caldeiras:'+k,'aberto3')});Wc.spots[k]=[[x,BF,s*(z0+.95)],s>0?PI*.72:PI*.28];}box(vg,X0,X1,24.38,24.42,s*z0,s*hw(97),pnt);
  {const P=[],I=[];for(let i=0;i<=4;i++){const x=X0+(X1-X0)*i/4;P.push(x,21.3,s*hw(x),x,24.42,s*hw(x));}for(let i=0;i<4;i++){const a=i*2;I.push(a,a+2,a+1,a+1,a+2,a+3);}const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(P,3));g.setIndex(I);g.computeVertexNormals();vg.add(new T.Mesh(g,pnt));}
  box(vg,X0,X0+.04,21.4,24.42,s*z0,s*(BO[0][0]-.03),pnt);if(s>0)box(vg,X0,X0+.04,21.4,24.42,s*(BO[1][1]+.03),s*hw(96.3),pnt);else{box(vg,X0,X0+.04,21.4,24.42,LZ+.41,-BO[1][1]-.03,pnt);box(vg,X0,X0+.04,21.4,24.42,-hw(96.3),LZ-.41,pnt);box(vg,X0,X0+.04,BF+DH+.03,24.42,LZ-.41,LZ+.41,pnt);
   /* paredes e piso da sala */box(vg,X0,X1,21.4,24.42,-7.76,-7.71,pnt);box(vg,99.1,X1,21.4,24.42,-hw(99),-7.76,pnt);box(vg,X0,99.1,BF-.02,BF+.009,-hw(97)-.1,-7.76,flo);}box(vg,X0,X0+.04,BF+DH+.03,24.42,s*(BO[0][0]-.03),s*(BO[1][1]+.03),pnt);
  const y=({x})=>x<98.93?BF:21.4,din=({x,z})=>{const a=Math.abs(z);if(a>hw(x)-.4)return NaN;return x<98.93?BF:21.4;};
  [Wp.surf,Wc.surf].forEach(q=>q.push([95.5,96.5,...o(BO[0][0]+.12,BO[0][1]-.12),y],[95.5,96.5,...o(BO[1][0]+.12,BO[1][1]-.12),y],[96.4,98.95,...o(z0+.3,s<0?7.45:9),din],[98.9,99.7,...o(6.13,6.87),y]));Wp.surf.push([99.6,101.2,...o(3.6,9),din]);
  if(s<0){[Wp.surf,Wc.surf].forEach(q=>q.push([95.5,96.5,LZ-.26,LZ+.26,y],[96.4,98.7,-11.4,-8.02,din]));
   setFrame(memo('f1',()=>{const S=rr(new T.Shape(),-.45,-.07,.45,DH+.07,.02);S.holes.push(rr(new T.Path(),-.38,0,.38,DH,.09));const bf=band(22.775-BF);return join([[ext(S,.09,-.075)]],(y,nz)=>nz<.5?.9:bf(y));}),mS,96.2,BF,LZ,-PI/2);
   hang('s',96.165,BF-.05,LZ-.43,[0,1],[-1,0],1.6,LW,'Sala das lanternas','Convés da proa',{band:22.775,x:{int:1,pz:LZ}});vaoEsc(ve,96.22,BF-.01,LZ,[-1,0],.82,DH+.05,1.7);}});
 /* A sala das lanternas conserva a sua própria camada de juntas e rebites; só a base e o forro aqui têm acabamento fino. */
 prFinish(vg,[[pnt,'paint'],[flo,'plate']]);
 /* ---- popa: entrada da 3ª classe sob o tombadilho; pares de portas nas paredes laterais da casa, atrás das escadas ---- */
 [-1,1].forEach(s=>{const y=PF-.02,o=(a,b)=>oz(s,a,b),PW=4.77;setFrame(frame(...(s<0?[[-PO[1][1],-PO[1][0]],[-PO[0][1],-PO[0][0]]]:PO),.17,22.057-y),mS,0,y,s*PW,s>0?0:PI);
  [[PO[1][1]+.05,-1],[PO[0][0]-.05,1]].forEach(q=>hang('s',q[0],y-.05,s*(PW+.035),[q[1],0],[0,s],1.6,LW,'Entrada da 3ª classe','Convés da popa',{band:22.057,x:{int:1}}));
  vaoEsc(ve,(PO[0][0]+PO[1][1])/2,y-.01,s*(PW-.04),[0,s],PO[1][1]-PO[0][0]+.06,DH+.05,1.7);
  /* a antepara tem soleira alta: a subida é só do ponto de vista de quem anda, sem peça no convés */
  PO.forEach(q=>{const r=[q[0]+.12,q[1]-.12,...o(4.1,5.75),({z})=>PF+.05-(PF+.05-A.py)*Math.max(0,Math.min(1,(Math.abs(z)-4.95)/.75))];r.up=1;Wp.surf.push(r);Wc.surf.push([q[0]+.12,q[1]-.12,...o(3.9,5.4),PF+.05]);});
  Wp.surf.push([-100.9,-98.7,...o(1.4,4.2),PF+.05]);});A.py=20.88;
 /* popa e proa vistas de dentro: o convés é outro cenário, com outra luz. As portas abertas mostram o mesmo vão escuro das outras, largo o bastante para as folhas, que abrem para fora */
 {const vi=G();vi.visible=false;root.add(vi);A.vi=vi;[-1,1].forEach(s=>{vaoEsc(vi,(PO[0][0]+PO[1][1])/2,PF-.03,s*4.79,[0,-s],PO[1][1]-PO[0][0]+.4,DH+.12,1.7,1);vaoEsc(vi,96.19,BF-.01,s*(BO[0][0]+BO[1][1])/2,[1,0],BO[1][1]-BO[0][0]+.4,DH+.12,1.7,1);});vaoEsc(vi,96.19,BF-.01,LZ,[1,0],.95,DH+.12,1.7,1);}
 /* salas da 3ª classe, vistas do vestíbulo da popa: o mesmo vão escuro. A sala iluminada só aparece depois do escurecer */
 Wc.doors.filter(d=>d.t==='geral3'||d.t==='fumar3').forEach(d=>vaoEsc(CMD.popa.g,d.p[0]-.1,d.p[1]-.05,d.p[2],d.n,1.02,2.13,1.5,1));
 /* ---- entradas do convés dos Botes: vestíbulos curtos e escuros, porque a sala é outro cenário ---- */
 {const F1=memo('fw',()=>{const S=rr(new T.Shape(),-EW/2-.03,-.03,EW/2+.03,EH+.03,.004);S.holes.push(rr(new T.Path(),-EW/2-.006,-.006,EW/2+.006,EH+.006,.004));return join([[ext(S,.07,-.067)]],()=>.9);});
  EN.forEach(e=>{const s=e.n[0]+e.n[1],y=e.y+ES,al=e.n[0]?[0,1]:[1,0],at=(a,o)=>[e.x+al[0]*a+e.n[0]*o,e.z+al[1]*a+e.n[1]*o],dg=e.d[0]+e.d[1],h=at(-dg*EW/2,.002);
   setFrame(F1,mS,e.x,y,e.z,Math.atan2(e.n[0],e.n[1]));const porta=hang('w',h[0],y,h[1],e.d,e.n,e.op,EW,e.lab,e.out||'Convés dos Botes',{});
   if(EGC.P[e.k])porta.claraboia=e.k;
   else{const c=at(0,-.03);vaoEsc(ag,c[0],y-.012,c[1],e.n,EW+.03,EH+.03,1.57);}
   const a=at(-.31,-1.35),b=at(.31,.9);Wp.surf.push([Math.min(a[0],b[0]),Math.max(a[0],b[0]),Math.min(a[1],b[1]),Math.max(a[1],b[1]),e.y+.02]);const p=at(0,-1.2);Wp.doors.push({p:[p[0],e.y,p[1]],n:e.n,t:e.t,as:'w:ponte:'+e.k});
   const sk=e.sp||e.k;if(!Wp.spots[sk]){const q=at(0,1.7);Wp.spots[sk]=[[q[0],e.y,q[1]],Math.atan2(-e.n[0],-e.n[1])];}});}
 /* Verandah Café: folhas que correm para trás da parede, uma sala de cada bordo */
 [[1,'palmB','verB'],[-1,'palm','verP']].forEach(([s,t,k])=>{const z=s>0?VC.z:-5.99,y=VC.y,m=mP=>{const n=mP.clone();n.clippingPlanes=CLIP;return n;},mv=A.vm||(A.vm=(()=>{let b=null;root.traverse(o=>{if(o.name==='M_super_75'&&!Array.isArray(o.material))b=o.material;});const n=new T.MeshStandardMaterial();if(b&&b.isMeshStandardMaterial)n.copy(b);n.color.setHex(0xffffff);n.vertexColors=true;n.clippingPlanes=CLIP;return n;})()),gl=A.vg||(A.vg=new T.MeshStandardMaterial({color:0x1a2226,transparent:true,opacity:.62,roughness:.08,metalness:.35,clippingPlanes:CLIP,depthWrite:false})),p=vrPar(ag,VC.X,y,z,-1,0,mv,gl,-.035),L=[vrAro(.12)];L[0][4]=-.075;rfAdd(p.g,L,mv);{const c=new T.Mesh(vrCanto(0)[0],A.vc||(A.vc=new T.MeshStandardMaterial({color:0xcecece,roughness:.6,metalness:0,clippingPlanes:CLIP})));c.receiveShadow=true;c.userData.noEdge=true;p.g.add(c);}vaoEsc(ag,VC.X+.07,y+.02,z,[-1,0],2*VR.W+.02,VR.H,1.7);
  CMD.doors.push({h:p.h,a:0,open:1.42,c:V(VC.X,y+.04,z),lab:'Verandah Café',n:[-1,0],lp:'Verandah Café',lm:'Passeio do convés A',lat:1.2,ext:1,r:1.5,lw:1.2});
  Wp.surf.push([VC.X-.9,VC.X+1.35,z-.6,z+.6,y+.06]);Wp.doors.push({p:[VC.X+1.2,y+.04,z],n:[-1,0],t,as:'w:ponte:'+k});Wp.spots[k]=[[VC.X-1.7,y+.04,z],PI/2];});
 /* ginásio: mesmo tipo de porta, dobradiça na borda de vante; aberta, a folha fica rente à antepara transversal */
 setFrame(memo('fw'),mS,29.67,28.88,8.36,0);hang('w',30.1,28.88,8.362,[-1,0],[0,1],1.55,EW,'Ginásio','Convés dos Botes',{x:{lat:1.4}});vaoEsc(vo,29.67,28.87,8.33,[0,1],EW+.06,EH+.05,1.6);
 /* bases dos guindastes: tambor, porta e interior ficam em m6l_guindastes.js */
 /* ---- vigias da casa dos oficiais: o modelo trazia só um disco de latão maciço; a mesma peça vira o aro e recebe o vidro escuro ---- */
 {if(GLX.exterior246?.vigias?.length===8)A.vig=8;else{let o=null;root.traverse(q=>{if(q.name==='M_super_82')o=q;});if(o){const P=o.geometry.attributes.position,m=new T.Matrix4().copy(root.matrixWorld).invert().multiply(o.matrixWorld),K=[],v=new T.Vector3();
  for(let i=0;i<P.count;i++){v.fromBufferAttribute(P,i).applyMatrix4(m);if(Math.abs(v.z)<6.9||v.y<30.75||v.y>32||v.x<44||v.x>67)continue;let k=K.find(q=>q.z*v.z>0&&Math.abs(q.x0-v.x)<.6);if(!k)K.push(k={x0:v.x,z:v.z,a:9e9,b:-9e9,c:9e9,d:-9e9});k.a=Math.min(k.a,v.x);k.b=Math.max(k.b,v.x);k.c=Math.min(k.c,v.y);k.d=Math.max(k.d,v.y);if(Math.abs(v.z)>Math.abs(k.z))k.z=v.z;}
  const gg=new T.MeshStandardMaterial({color:0x10171c,roughness:.12,metalness:.35,clippingPlanes:CLIP}),cg0=new T.CircleGeometry(1,36),tg=new T.TorusGeometry(1,.09,8,40);A.vig=K.length;
  K.forEach(k=>{const r=Math.min(k.b-k.a,k.d-k.c)/2,s=Math.sign(k.z);if(r<.1||r>.4)return;[[cg0,gg,r*.76,.004],[tg,mBr,r*.8,.002]].forEach(q=>{const e=new T.Mesh(q[0],q[1]);e.scale.setScalar(q[2]);e.position.set((k.a+k.b)/2,(k.c+k.d)/2,k.z+s*q[3]);if(s<0)e.rotation.y=PI;e.userData.noEdge=true;ag.add(e);});});}}}
 /* ---- escadas de mão da popa (convés B ao A): sobe-se andando de frente para elas, devagar ---- */
 [-1,1].forEach(s=>{const r=[-78.5,-77.72,s>0?6.6:-7.4,s>0?7.4:-6.6,({x})=>23.17+2.65*Math.max(0,Math.min(1,(x+78.42)/.7))];r.up=1;r.slow=1;Wp.surf.push(r);});
 /* ---- mecanismo da âncora, visto da sala das máquinas do molinete ---- */
 if(CMD.wind&&GLX.anc){const wg=CMD.wind.g,CY=21.35,YT=24.85,link=new T.TorusGeometry(.11,.036,6,10);link.scale(1,1.6,1);const cm=M(0x4a4038,{metalness:.55,roughness:.55}),iron=M(0x2a2b2d,{metalness:.5,roughness:.5}),pip=M(0x3a3c3e,{metalness:.4,roughness:.5,side:DS});
  const N=26,runs=[];A.runs=runs;const run=(p0,p1,sg)=>{const m=new T.InstancedMesh(link,cm,N);m.frustumCulled=false;m.userData.chain=1;wg.add(m);const d=p1.clone().sub(p0),L=d.length();d.normalize();runs.push({m,p0,d,L,sg,q:new T.Quaternion().setFromUnitVectors(V(0,1,0),d)});};
  GLX.anc.forEach(a=>{const d=a.A0.clone().sub(a.H).normalize(),t1=(YT+.1-a.H.y)/d.y,t0=(CY-.1-a.H.y)/d.y,p0=a.H.clone().addScaledVector(d,t0),p1=a.H.clone().addScaledVector(d,t1);
   /* tubo do escovém: inteiro do piso até acima do anete (a haste recolhida fica dentro dele); dali para cima a amarra corre à vista e entra no forro */
   {const yb=23.6,L0=(CY-.1-a.H.y)/d.y,L1=(yb-a.H.y)/d.y,pa=a.H.clone().addScaledVector(d,L0),pb=a.H.clone().addScaledVector(d,L1),p=new T.Mesh(new T.CylinderGeometry(.36,.36,L1-L0,28,1,true),pip);p.position.copy(pa).add(pb).multiplyScalar(.5);p.quaternion.setFromUnitVectors(V(0,1,0),d);wg.add(p);
    const lip=new T.Mesh(new T.TorusGeometry(.36,.05,10,32),iron);lip.position.copy(pb);lip.quaternion.setFromUnitVectors(V(0,0,1),d);wg.add(lip);chHole(wg,pb,d.clone().negate(),.35,.55);
    const cf=new T.Mesh(new T.CylinderGeometry(.5,.5,.05,32,1,true),iron),tf=(CY+.03-a.H.y)/d.y;cf.geometry=new T.TorusGeometry(.4,.06,8,32);cf.position.copy(a.H).addScaledVector(d,tf);cf.rotation.x=PI/2;cf.scale.set(1.06,1.06,.6);wg.add(cf);
    const pt=a.H.clone().addScaledVector(d,(YT-.02-a.H.y)/d.y),ct=new T.Mesh(new T.TorusGeometry(.3,.05,8,32),iron);ct.position.copy(pt);ct.rotation.x=PI/2;wg.add(ct);const k=new T.Mesh(new T.CircleGeometry(.29,28),holeMat());k.position.copy(pt);k.position.y-=.012;k.rotation.x=PI/2;wg.add(k);}
   run(p0,p1,-1);runs[runs.length-1].off=t0;
   const x=y=>118.6+(y-(CY+YT)/2)*-.12;run(V(x(CY-.1),CY-.1,a.s*2.3),V(x(YT+.1),YT+.1,a.s*2.3),1);{const dv=V(-.12,1,0).normalize();chHole(wg,V(x(CY+.42),CY+.42,a.s*2.3),dv.clone().negate(),.265,.36);chHole(wg,V(x(YT-.5),YT-.5,a.s*2.3),dv,.265,.4);}});
  A.sp={k:0,v:0};
  /* tocar na máquina ou na amarra aciona a âncora */
  A.hit=box(wg,113.75,118.1,CY,CY+1.75,-2.7,2.7,new T.MeshBasicMaterial({visible:false}));A.hit.userData.chain=1;}
 /* o mesmo jogo de peças, para o lado de dentro das salas (sem os planos de corte do navio) */
 A.mk={EW,EH,ES,wood:wood(-1,'i'),brass:brass(-1),fr:memo('fw'),m:null,mats(){return this.m||(this.m=[mWd,mBr].map(q=>{const n=q.clone();n.clippingPlanes=null;return n;}));}};
 /* as mesmas duas portas, vistas do alto da escada da claraboia */
 Object.keys(EGC.P).forEach(k=>{const s=EGC.P[k][0],as='w:caldeiras:'+k,t='w:ponte:'+k,z=s*(EGC.zb-.07);DOORS[[as,t].sort().join('|')]=['quatro',DKW1,DKB,t];DLBL[as]='Casa de máquinas (escadas da claraboia)';DLBL[t]='Convés dos Botes';
  const dk=dkNavio(CMD.maq.g,EGC.XP,EGC.YT,z,0,-s,as,t),l=dk.leaf;while(l.children.length)l.remove(l.children[0]);const w=G();w.position.set(.02,.01,-.022);[A.mk.wood,A.mk.brass].forEach((g,i)=>w.add(new T.Mesh(g,A.mk.mats()[i])));l.add(w);
  (Wc.doors=Wc.doors||[]).push({p:[EGC.XP,EGC.YT,s*(EGC.zb-.3)],n:[0,-s],t,as,...dk});Wc.spots[k]=[[EGC.XP,EGC.YT,s*(EGC.zb-1.15)],s>0?0:PI];});
 A.fn=V6;})();
{const Wp=WALK.ponte,y=29.62;Wp.spots=Object.assign(Wp.spots||{},{cartas:[[65.7,y,-4.7],-PI/2+.3],capitao:[[63.4,y,5.3],PI/2-.25],radio:[[46.7,y,-2.75],PI],ofc:[[43.2,y,-3.95],-PI/2],ofic:[[58.6,y,-3.95],-PI/2],telefones:[[69.75,y,-1.15],PI/2],quadroWTD:[[69.75,y,2.0],PI/2],wtd:[[69.55,y,2.05],PI/2],interiorComando:[[70.3,y,-2.2],PI/2-.5],pratico:[[67.55,y,1.1],PI/2-.55],tetoOficiais:[[72,32.16,1.5],PI/2]});
  (Wp.doors=Wp.doors||[]).push({p:[40.75,y,-3.95],n:[1,0],t:'escadaria',as:'w:ponte:ofc'},{p:[58.6,y,-5.2],n:[0,1],t:'oficial',as:'w:ponte:ofic'});}
/* troca entre o passeio do convés e o dos ambientes internos, no mesmo ponto do navio: um piscar curto cobre a mudança de luz */
/* d: a porta por onde se passa. A chegada é do outro lado dela, em piso livre; na proa, já em linha com a passagem interna */
function accSwap(to,d){const A=CMD.acc;if(A.sw||A.gl)return;if(d&&cwVive(d)&&cwDesliza(to,d))return;accTroca(to,d);}
function accTroca(to,d,vivo){const A=CMD.acc;if(A.sw)return;A.sw=1;(vivo?f=>f():fadeDo)(()=>{A.sw=0;if((to==='ponte'?'caldeiras':'ponte')!==S.walk||S.visit)return;const p=F.p.clone(),y=F.yaw,pt=F.pitch,k0={...keys},den=to==='caldeiras';if(d&&!vivo){const k=den?-1.15:1.2;p.x=d.c.x+d.n[0]*k;p.z=d.c.z+d.n[1]*k;if(den){if(d.c.x>0)p.z=d.pz||6.5*Math.sign(d.c.z);const h=surfY(WALK.caldeiras.surf,Z0,p.x,p.z,d.c.y+.1);p.y=h===null?d.c.y+.1:h;}else p.y=d.c.x<0?A.py:d.c.y-.09;}F.fovT=fpFov('deck');
 /* setMode encerra o passeio anterior; posição e olhar são repostos em seguida */
 S.swap=1;try{setMode(to==='ponte'?'navio':'maq',true);}finally{S.swap=0;}S.walk=to;S.fp=true;F.p.copy(p);F.yaw=y;F.pitch=pt;F.ys=undefined;if(vivo)Object.assign(keys,k0);if(to==='ponte'){const rq=walkRequest;navLoad(()=>{if(rq!==walkRequest||S.walk!=='ponte')return;navMarkers();kelvinInit();if(d&&!vivo){const q=navNear(F.p.x,F.p.y,F.p.z,.4);if(q){F.p.set(q[0],q[1],q[2]);F.ys=undefined;}}applyLook();});}/* a porta por onde se passou continua aberta às costas e se fecha em seguida */CMD.doors.forEach(d=>{if(!d.int||!d.h)return;if(Math.hypot(p.x-d.c.x,p.z-d.c.z)<1.6&&Math.abs(d.a)>.5){d.force=true;d.fecha=performance.now()+1100;}else{d.a=0;d.force=false;d.h.rotation.y=0;}});applyLook();});}
const _aq3=new T.Quaternion(),_ap3=new T.Vector3();
function accStep(dt){const A=CMD.acc;if(!A)return;if(A.gl)cwGlide(dt);A.cut.inv.value.copy(root.matrixWorld).invert();const ex=S.ex>.01;A.cut.on.value=ex?0:1;A.g.visible=!ex&&!S.bp;A.vo.visible=!S.walk;A.ve.visible=S.walk!=='caldeiras';
 const w=!S.visit&&!S.gavea&&!S.lad?S.walk:null,p=F.p,nb=w==='ponte'&&p.x>90&&p.x<103&&p.y>20&&p.y<23.4,np=w==='ponte'&&p.x<-92&&p.x>-103&&p.y>20&&p.y<23.4;
 if(nb||np)CMD.needMg=1;A.v.visible=w==='caldeiras'&&CMD.zk==='mess';A.vi.visible=w==='caldeiras'&&(CMD.zk==='popa'||CMD.zk==='mess')&&CMD.doors.some(d=>d.int&&Math.abs(d.a)>.004);
 /* popa e proa: com a folha aberta, quem anda para o vão passa pelo mesmo escurecer das outras portas e já chega ao lado certo, com a luz de lá. O interior nunca aparece com a luz do convés */
 if((w==='ponte'||w==='caldeiras')&&p.y>20.3&&p.y<23.4&&!A.sw){const g=w==='ponte'?1:-1;for(const d of CMD.doors){if(!d.int||!d.h||Math.abs(p.y-d.c.y)>1.4)continue;const X=p.x-d.c.x,Z=p.z-d.c.z,s=(X*d.n[0]+Z*d.n[1])*g,l=Math.abs(X*d.n[1]-Z*d.n[0]);if(l>.62||s>1.25||s<-1.2)continue;
  /* já do outro lado da soleira, por qualquer caminho: troca do mesmo jeito */
  if(s<-.25||Math.abs(d.a/d.open)>.55&&keys.w&&(Math.sin(F.yaw)*d.n[0]+Math.cos(F.yaw)*d.n[1])*g>.6){accSwap(g>0?'caldeiras':'ponte',d);break;}}}
 /* mecanismo: a amarra sobe do paiol e desce pelo escovém na velocidade da âncora; ao recolher, as máquinas e os eixos giram */
 const on=w==='caldeiras'&&CMD.zk==='wind';if(ANC.pan&&((ANC.pan===1&&!on)||(ANC.pan===2&&(w||S.mode!=='navio'||S.tab==='sink'))))ancPanel(false);
 if(on&&A.runs){const o=ANC.out||0;A.runs.forEach(r=>{let n=0;const P=.29,s0=r.sg<0?r.off:0;
   /* escovém: elos contados a partir do anete da âncora; paiol: mesmos elos, em sentido contrário */
   const a0=r.sg<0?o+s0:-o,k0=Math.ceil(a0/P);for(let k=k0;n<26;k++){const t=k*P-a0;if(t>r.L)break;if(r.sg<0&&k<0)continue;_aq3.setFromAxisAngle(r.d,k&1?PI/2:0).multiply(r.q);_am.compose(_ap3.copy(r.p0).addScaledVector(r.d,t),_aq3,_as);r.m.setMatrixAt(n++,_am);}
   r.m.count=n;r.m.instanceMatrix.needsUpdate=true;});
  /* as engrenagens giram nos dois sentidos, na velocidade da amarra; a alavanca acompanha o comando */
  A.sp.k-=(ANC.v||0)*dt*1.6;if(CMD.wind.lev){const g=CMD.wind.lev,q=ANC.dir*.5;g.rotation.z+=(q-g.rotation.z)*Math.min(1,dt*7);CMD.wind.whl.rotation.x+=((ANC.dir!==0?2.4:0)-CMD.wind.whl.rotation.x)*Math.min(1,dt*2.5);}
const R=CMD.wind.rot;if(R){R.forEach(q=>{if(q.y)q.o.rotation.y=A.sp.k*q.y;else if(q.z)q.o.rotation.z=A.sp.k*q.z;else q.o.position.x=.12*Math.sin(A.sp.k*2+q.p);});}}}
