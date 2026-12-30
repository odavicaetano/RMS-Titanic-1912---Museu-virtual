/* Bússola padrão Kelvin, no convés dos Botes. As duas bússolas de governo
   da ponte continuam com suas próprias fichas e posições. */
const KELVIN={floor:null,dialog:null,sight:0,variation:-24};
function bearing(deg){return (deg%360+360)%360;}
function shipHeading(){return bearing(266+nav.h*180/PI);}
function fullDegrees(v){return String(Math.round(bearing(v))%360).padStart(3,'0')+'°';}
function quadrant(v){
 const d=Math.round(bearing(v))%360;
 if(d%90===0)return ['N','E','S','W'][d/90];
 return (d>90&&d<270?'S ':'N ')+Math.min(d,Math.abs(180-d),360-d)+'° '+(d<180?'E':'W');
}

/* A grade geral corta tudo acima de 30,40 m, logo após o segundo degrau.
   Medimos uma vez o patamar no próprio modelo, no referencial do navio.
   A escada fica entre os corrimãos, sem apagar o piso que passa por baixo. */
function kelvinMeasure(group){
 group.updateWorldMatrix(true,true);
 const inv=group.parent.matrixWorld.clone().invert(),levels=new Map(),center=[];
 const area=new T.Box3(V(3.9,30,-2.1),V(10,36,2.1));
 const a=V(),b=V(),c=V();
 group.traverse(m=>{
  if(!m.isMesh)return;
  const geo=m.geometry,p=geo.attributes.position,ix=geo.index?.array;
  const mat=new T.Matrix4().multiplyMatrices(inv,m.matrixWorld);
  if(!geo.boundingBox)geo.computeBoundingBox();
  if(!geo.boundingBox.clone().applyMatrix4(mat).intersectsBox(area))return;
  const read=(pt,i)=>pt.fromBufferAttribute(p,ix?ix[i]:i).applyMatrix4(mat);
  for(let i=0,n=ix?ix.length:p.count;i<n;i+=3){
   read(a,i);if(!area.containsPoint(a))continue;
   if(Math.abs(a.z)<.33)center.push([a.x,a.y]);
   read(b,i+1);read(c,i+2);
   if(!area.containsPoint(b)||!area.containsPoint(c)||Math.max(a.y,b.y,c.y)-Math.min(a.y,b.y,c.y)>.055)continue;
   const surface=Math.abs((b.x-a.x)*(c.z-a.z)-(c.x-a.x)*(b.z-a.z))*.5;
   if(surface<.0001)continue;
   const key=Math.round((a.y+b.y+c.y)/3*20);
   let level=levels.get(key);
   if(!level){level={bounds:new T.Box3(),area:0};levels.set(key,level);}
   level.bounds.expandByPoint(a).expandByPoint(b).expandByPoint(c);level.area+=surface;
  }
 });
 const decks=Array.from(levels.values()).filter(({bounds:{min,max},area})=>
  min.x>4.9&&min.x<7.7&&max.x-min.x>1&&min.z<-.4&&max.z>.4&&min.y>31.2&&max.y<34.5&&area>.76);
 decks.sort((a,b)=>b.area-a.area);
 const deck=decks.filter(d=>d.area>=decks[0].area*.72).sort((a,b)=>b.bounds.max.y-a.bounds.max.y)[0];
 // Limites conservadores entre os apoios se o patamar vier sem faces horizontais.
 const lip=deck?deck.bounds.min.x:5.87,front=deck?deck.bounds.max.x:8.02,y=deck?deck.bounds.max.y:32.35;
 const post=center.filter(([x,h])=>x>lip+.48&&x<front-.18&&h>y+.28&&h<y+1.6).map(q=>q[0]).sort((a,b)=>a-b);
 const x=post.length>8?post[Math.floor(post.length/2)]:lip+(front-lip)*.63;
 return {lip,y,x,end:Math.max(lip+.16,x-.52)};
}
/* triângulos do modelo na região da escada e da bitácula, no referencial do pai de G_super. Os raios verticais da caminhada e do
   acabamento da bitácula são testados só contra eles: percorrer a superestrutura inteira a cada raio travava a 1ª visita à ponte
   por cerca de 11 s. Mesmas regras do Raycaster do three.js: face de cada material, grupos de materiais, instâncias e camada 0. */
function kelvinTris(group,y0){
 const inv=group.parent.matrixWorld.clone().invert(),box=new T.Box3(V(3.5,y0-3.3,-.7),V(10.5,y0+2.8,.7)),P=[],O=[],Sd=[],L0=new T.Layers();
 const a=V(),b=V(),c=V(),tb=new T.Box3(),mat=new T.Matrix4(),im=new T.Matrix4();
 group.traverse(m=>{if(!m.isMesh||!m.layers.test(L0))return;const geo=m.geometry,p=geo&&geo.attributes.position;if(!p)return;const ix=geo.index?geo.index.array:null,n=ix?ix.length:p.count;
  const mats=Array.isArray(m.material)?m.material:null,side=i=>{if(!mats)return m.material?m.material.side:undefined;for(const q of geo.groups)if(i>=q.start&&i<q.start+q.count)return mats[q.materialIndex]?mats[q.materialIndex].side:undefined;return undefined;};
  if(!geo.boundingBox)geo.computeBoundingBox();
  for(let k=0,kn=m.isInstancedMesh?m.count:1;k<kn;k++){mat.multiplyMatrices(inv,m.matrixWorld);if(m.isInstancedMesh){m.getMatrixAt(k,im);mat.multiply(im);}
   if(!tb.copy(geo.boundingBox).applyMatrix4(mat).intersectsBox(box))continue;const flip=mat.determinant()<0;
   for(let i=0;i+2<n;i+=3){a.fromBufferAttribute(p,ix?ix[i]:i).applyMatrix4(mat);b.fromBufferAttribute(p,ix?ix[i+1]:i+1).applyMatrix4(mat);c.fromBufferAttribute(p,ix?ix[i+2]:i+2).applyMatrix4(mat);
    tb.makeEmpty().expandByPoint(a).expandByPoint(b).expandByPoint(c);if(!tb.intersectsBox(box))continue;const sd=side(i);if(sd===undefined)continue;
    if(flip)P.push(a.x,a.y,a.z,c.x,c.y,c.z,b.x,b.y,b.z);else P.push(a.x,a.y,a.z,b.x,b.y,b.z,c.x,c.y,c.z);O.push(m);Sd.push(sd);}}});
 return {P:new Float32Array(P),O,Sd,s:group.parent.matrixWorld.getMaxScaleOnAxis()};}
/* peças da plataforma com espessura, no referencial do navio: p = esmalte, d = piso de desgaste. Eixos, larguras e alturas são os das folhas do modelo;
   a espessura das chapas, as sapatas dos pés, os parafusos e os reforços sob o piso são reconstrução, porque não foi encontrado desenho dessa estrutura */
function kelvinEstrutura(f){const p=[],d=[],zc=.01,xc=7.545,UP=V(0,1,0),
 caixa=(L,x0,x1,y0,y1,z0,z1)=>{const g=new T.BoxGeometry(x1-x0,y1-y0,z1-z0);g.translate((x0+x1)/2,(y0+y1)/2,(z0+z1)/2);L.push(g);},
 tubo=(L,a,b,r,n)=>{const u=b.clone().sub(a),g=new T.CylinderGeometry(r,r,u.length(),n||12);g.applyMatrix4(new T.Matrix4().makeRotationFromQuaternion(new T.Quaternion().setFromUnitVectors(UP,u.clone().normalize())));g.translate((a.x+b.x)/2,(a.y+b.y)/2,(a.z+b.z)/2);L.push(g);},
 bola=(L,q,r)=>{const g=new T.SphereGeometry(r,14,10);g.translate(q.x,q.y,q.z);L.push(g);},
 /* sólido entre duas faces de quatro cantos */
 prisma=(L,A,B)=>{const v=[],q=(a,b,c,e)=>[a,b,c,a,c,e].forEach(k=>v.push(k.x,k.y,k.z)),m=V(),k=V();A.concat(B).forEach(t=>m.add(t));m.multiplyScalar(1/8);const face=(a,b,c,e)=>{const n=b.clone().sub(a).cross(c.clone().sub(a));k.copy(a).add(c).multiplyScalar(.5).sub(m);if(n.dot(k)<0)q(a,e,c,b);else q(a,b,c,e);};
  face(A[0],A[1],A[2],A[3]);face(B[0],B[1],B[2],B[3]);for(let i=0;i<4;i++){const j=(i+1)%4;face(A[i],A[j],B[j],B[i]);}const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(v,3));g.computeVertexNormals();L.push(g);},
 lam=(L,poly,z0,z1)=>prisma(L,poly.map(q=>V(q[0],q[1],z0)),poly.map(q=>V(q[0],q[1],z1)));
 /* escada: degraus um a um, banzos em perfil U e corrimão de tubo */
 const dx=.1686,dy=.1647,X=i=>3.95+dx*i,Y=i=>30.03+dy*i,k=dy/dx,y0=29.852,x1=6.5,yl=(x,o)=>30.03+(x-3.95)*k+o,xl=(y,o)=>3.95+(y-o-30.03)/k,W=.42;
 for(let i=0;i<15;i++){caixa(d,X(i)-.012,X(i)+dx+.03,Y(i)-.032,Y(i),zc-W,zc+W);tubo(p,V(X(i)-.012,Y(i)-.0165,zc-W),V(X(i)-.012,Y(i)-.0165,zc+W),.0165,10);caixa(p,X(i)+dx+.012,X(i)+dx+.03,Y(i)-.075,Y(i)-.031,zc-W,zc+W);}
 caixa(d,X(15)-.012,6.665,Y(15)-.04,Y(15),zc-W,zc+W);tubo(p,V(X(15)-.012,Y(15)-.02,zc-W),V(X(15)-.012,Y(15)-.02,zc+W),.02,10);
 [-1,1].forEach(s=>{const z=o=>zc+s*o,al=(o0,o1,a,b)=>lam(p,[[xl(y0,o0),y0],[xl(y0,o1),y0],[x1,yl(x1,o1)],[x1,yl(x1,o0)]],z(a),z(b));
  al(-.19,.07,W,W+.022);al(.045,.07,W,W+.07);al(-.19,-.165,W,W+.07);
  caixa(p,xl(y0,.07)-.05,xl(y0,-.19)+.05,y0-.004,y0+.018,Math.min(z(W-.02),z(W+.1)),Math.max(z(W-.02),z(W+.1)));[[.02,W+.045],[.3,W+.045]].forEach(q=>tubo(p,V(xl(y0,.07)+q[0]-.03,y0,z(q[1])),V(xl(y0,.07)+q[0]-.03,y0+.034,z(q[1])),.013,6));
  const zr=z(W+.046),A=V(4.14,31.185,zr),B=V(6.585,31.185+(6.585-4.14)*k,zr);tubo(p,A,B,.021,14);bola(p,A,.034);[[4.14,A.y],[5.49,31.185+1.35*k]].forEach(q=>{const b=yl(q[0],.06);tubo(p,V(q[0],b,zr),V(q[0],q[1],zr),.017,12);tubo(p,V(q[0],b-.01,zr),V(q[0],b+.035,zr),.03,12);bola(p,V(q[0],q[1],zr),.031);});
  /* chegada do corrimão no anteparo */tubo(p,V(B.x,B.y,zr),V(6.615,B.y+.03*k,zr),.036,14);});
 /* pernas: cantoneiras que engrossam para cima, com as duas abas em chapa, sapata e parafusos */
 const c0=V(5.112,29.625,-2.43),c1=V(6.5,32.26,-1.035),sg=[[1,1],[-1,1],[1,-1],[-1,-1]];
 sg.forEach(m=>{const M=q=>V(m[0]>0?q.x:2*xc-q.x,q.y,m[1]>0?q.z:2*zc-q.z),e=.026,aba=(a0,a1,n)=>{const A=[c0,a0,a1,c1],B=A.map(q=>q.clone().add(n));prisma(p,A.map(M),B.map(M));};
  aba(V(5.255,29.625,-2.43),V(6.76,32.26,-1.035),V(0,0,e));aba(V(5.112,29.625,-2.287),V(6.5,32.26,-.775),V(e,0,0));
  const q=M(V(5.18,0,-2.36));caixa(p,q.x-.16,q.x+.16,29.6,29.648,q.z-.16,q.z+.16);[-1,1].forEach(i=>[-1,1].forEach(j=>tubo(p,V(q.x+i*.12,29.64,q.z+j*.12),V(q.x+i*.12,29.672,q.z+j*.12),.018,6)));
  /* esquadro no encontro da perna com o quadro */prisma(p,[V(6.5,32.27,-1.03),V(6.98,32.27,-1.03),V(6.98,32.25,-1.03),V(6.4,32.05,-1.11)].map(M),[V(6.5,32.27,-1.006),V(6.98,32.27,-1.006),V(6.98,32.25,-1.006),V(6.4,32.05,-1.086)].map(M));});
 /* tirantes cruzados, com chapa e rebite no cruzamento */
 const cr=(a,b,c)=>{tubo(p,a,b,.021,10);tubo(p,b,c,.021,10);},no=(q,n)=>{const a=q.clone().addScaledVector(n,-.022),b=q.clone().addScaledVector(n,.022);tubo(p,a,b,.085,20);tubo(p,q.clone().addScaledVector(n,-.036),q.clone().addScaledVector(n,.036),.02,8);};
 [-1,1].forEach(s=>{const z=o=>zc+s*o;[-1,1].forEach(m=>{const x=o=>xc+m*o;cr(V(x(2.15),29.875,z(2.3)),V(xc,31.258,z(1.58)),V(x(-1.02),31.905,z(1.235)));});no(V(xc,31.258,z(1.58)),V(0,-.46,s*.89).normalize());
  const x=o=>xc+s*o;[-1,1].forEach(m=>{cr(V(x(2.3),29.875,zc+m*2.15),V(x(1.562),31.258,zc),V(x(1.225),31.905,zc-m*1.0));});no(V(x(1.562),31.258,zc),V(s*.89,-.46,0).normalize());});
 /* vigotas sob o piso da plataforma */
 [-.55,0,.55].forEach(z=>{caixa(p,6.6,8.49,32.262,32.35,zc+z-.018,zc+z+.018);caixa(p,6.6,8.49,32.25,32.268,zc+z-.05,zc+z+.05);});
 /* cantoneira em volta do embasamento baixo */
 [-1,1].forEach(s=>{const a=zc+s*1.83,b=zc+s*1.875;caixa(p,-1.935,4.695,29.6,29.872,Math.min(a,b),Math.max(a,b));});[[-1.935,-1.89],[4.65,4.695]].forEach(q=>caixa(p,q[0],q[1],29.6,29.872,zc-1.875,zc+1.875));
 /* rodapé e cantoneiras do anteparo */
 [-1,1].forEach(s=>{const z=o=>zc+s*o,cx=(a,b,y0,y1,o0,o1)=>caixa(p,a,b,y0,y1,Math.min(z(o0),z(o1)),Math.max(z(o0),z(o1)));cx(6.592,8.51,32.478,32.56,.938,.96);[[6.592,6.65],[8.452,8.51]].forEach(q=>cx(q[0],q[1],32.478,33.728,.938,.956));cx(8.488,8.506,32.478,33.728,.882,.956);cx(6.594,6.612,32.478,33.728,.885,.956);});caixa(p,8.488,8.51,32.478,32.56,zc-.95,zc+.95);
 const junta=L=>{const Q=L.map(g=>g.index?g.toNonIndexed():g),n=Q.reduce((t,g)=>t+g.attributes.position.count,0),P=new Float32Array(n*3),N=new Float32Array(n*3);let o=0;Q.forEach(g=>{P.set(g.attributes.position.array,o);N.set(g.attributes.normal.array,o);o+=g.attributes.position.count*3;});const g=new T.BufferGeometry();g.setAttribute('position',new T.BufferAttribute(P,3));g.setAttribute('normal',new T.BufferAttribute(N,3));g.setAttribute('uv',new T.BufferAttribute(new Float32Array(n*2),2));return g;};
 return {p:junta(p),d:junta(d)};}
let _kS=null;
/* pontos atingidos por um raio que desce em (x,z) a partir da altura y, do mais alto para o mais baixo; far em unidades do mundo */
function kelvinDown(K,x,y,z,far,dbl){const W=_kS||(_kS={r:new T.Ray(),a:V(),b:V(),c:V(),p:V()}),_kR=W.r,_kA=W.a,_kB=W.b,_kC=W.c,_kP=W.p,P=K.P,hs=[];_kR.origin.set(x,y,z);_kR.direction.set(0,-1,0);
 /* triângulos separados em faixas de 25 cm: cada raio testa só a faixa por onde passa */if(!K.B){K.B=new Map();for(let i=0,t=0;i<P.length;i+=9,t++){const a=Math.floor(Math.min(P[i],P[i+3],P[i+6])*4),b=Math.floor(Math.max(P[i],P[i+3],P[i+6])*4);for(let q=a;q<=b;q++){let l=K.B.get(q);if(!l)K.B.set(q,l=[]);l.push(t);}}}
 for(const t of K.B.get(Math.floor(x*4))||[]){const i=t*9;if(x<Math.min(P[i],P[i+3],P[i+6])||x>Math.max(P[i],P[i+3],P[i+6])||z<Math.min(P[i+2],P[i+5],P[i+8])||z>Math.max(P[i+2],P[i+5],P[i+8]))continue;
  _kA.set(P[i],P[i+1],P[i+2]);_kB.set(P[i+3],P[i+4],P[i+5]);_kC.set(P[i+6],P[i+7],P[i+8]);const sd=dbl?T.DoubleSide:K.Sd[t];
  const h=sd===T.BackSide?_kR.intersectTriangle(_kC,_kB,_kA,true,_kP):_kR.intersectTriangle(_kA,_kB,_kC,sd!==T.DoubleSide,_kP);if(!h)continue;
  const d=(y-h.y)*K.s;if(d<0||d>far)continue;hs.push({y:h.y,o:K.O[t]});}
 return hs.sort((p,q)=>q.y-p.y);}
function kelvinInit(){
 if(KELVIN.floor)return;
 const group=root.getObjectByName('G_super');
 if(!group)return;
 const floor=KELVIN.floor=kelvinMeasure(group);
 /* perfil dos degraus do próprio modelo (raios de cima para baixo no centro da escada): a caminhada segue os degraus, não uma rampa */
 let K=null;try{group.parent.updateMatrixWorld(true);K=kelvinTris(group,floor.y);}catch(e){}
 try{const prof=[];if(!K)throw 0;
  for(let x=3.9;x<=floor.lip+.001;x+=.02){let best=-1;for(const z of [-.2,0,.2]){const h=kelvinDown(K,x,floor.y+1,z,3.5,true).find(q=>q.y<floor.y+.12);if(h)best=Math.max(best,h.y);}prof.push(best);}
  if(prof.filter(y=>y>29).length>prof.length*.8)floor.prof=prof;}catch(e){}
 /* acabamento da bitácula do modelo: o latão (material próprio do latão da superestrutura) ganha brilho de metal polido, sem
    escurecer na falta de mapa de ambiente; as esferas compensadoras seguem vermelha (BB) e verde (BE), como nas Kelvin da época.
    Sobre o capitel fica a alidade: anel de azimute graduado com pínula de fenda à ré, pínula de fio à vante e prisma,
    que gira com a mira do painel */
 try{if(!K)throw 0;group.updateMatrixWorld(true);const pm=group.parent.matrixWorld,inv=pm.clone().invert(),ms=[];group.traverse(o=>{if(o.isMesh)ms.push(o);});
  let top=null,bx=0,ped=null;
  /* pedestal da bitácula: a coluna de madeira apoiada no piso da plataforma */
  for(const o of ms){const bb=new T.Box3().setFromObject(o).applyMatrix4(inv),sz=bb.getSize(V());if(sz.x>.3&&sz.x<.7&&sz.z>.3&&sz.z<.7&&sz.y>.8&&sz.y<1.3&&Math.abs(bb.min.y-floor.y)<.1&&bb.min.x>floor.lip&&(!ped||sz.y>ped.s))ped={x:(bb.min.x+bb.max.x)/2,s:sz.y};}
  const xa=ped?ped.x-.25:floor.lip+.4,xb=ped?ped.x+.25:floor.lip+2.6;
  for(let x=xa;x<xb;x+=.01){const h=kelvinDown(K,x,floor.y+2.4,0,Infinity)[0];if(!h)continue;const y=h.y;if(y>floor.y+.9&&y<floor.y+1.6&&(!top||y>top.y+.001)){top={y,o:h.o};bx=x;}}
  if(top){let x0=bx,x1=bx;for(let x=bx;x<bx+.3;x+=.01){const h=kelvinDown(K,x,floor.y+2.4,0,Infinity)[0];if(h&&h.y>top.y-.004)x1=x;}
   const cx=ped?ped.x:(x0+x1)/2,b=top.o.material;if(b&&!Array.isArray(b)&&b.isMeshStandardMaterial&&!b.map){b.color.setHex(0xa77d2c);b.metalness=.38;b.roughness=.36;b.needsUpdate=true;}
   const brass=new T.MeshStandardMaterial({color:0xb48a3a,metalness:.4,roughness:.32}),dark=new T.MeshStandardMaterial({color:0x2b2218,metalness:.2,roughness:.55}),
    glass=new T.MeshStandardMaterial({color:0xbcd2de,metalness:.1,roughness:.05,transparent:true,opacity:.35,depthWrite:false});
   [brass,dark,glass].forEach(m=>{m.clippingPlanes=CLIP;});
   const R=.105,al=new T.Group();al.position.set(cx,top.y+.006,0);
   const ring=new T.Mesh(new T.TorusGeometry(R,.007,8,48),brass);ring.rotation.x=PI/2;al.add(ring);
   const tk=new T.InstancedMesh(new T.BoxGeometry(1,1,1),dark,72),mt=new T.Matrix4(),q=new T.Quaternion(),sc=V();
   for(let i=0;i<72;i++){const a=i/72*PI*2;q.setFromAxisAngle(V(0,1,0),-a);sc.set(i%9?.012:.02,.003,i%9?.002:.004);mt.compose(V(Math.cos(a)*(R-.004),.0075,Math.sin(a)*(R-.004)),q,sc);tk.setMatrixAt(i,mt);}al.add(tk);
   const vane=(x,slit)=>{const g=new T.Group();g.position.x=x;const pl=new T.Mesh(new T.BoxGeometry(.004,.07,.03),brass);pl.position.y=.038;g.add(pl);
    if(slit){const s=new T.Mesh(new T.BoxGeometry(.006,.045,.003),dark);s.position.y=.042;g.add(s);}else{const w=new T.Mesh(new T.BoxGeometry(.0015,.066,.0015),dark);w.position.set(.003,.038,0);g.add(w);}return g;};
   al.add(vane(R,false),vane(-R,true));const pr=new T.Mesh(new T.BoxGeometry(.02,.02,.02),glass);pr.position.set(-R+.016,.016,0);al.add(pr);
   group.parent.add(al);KELVIN.alid=al;}}catch(e){console.warn('kelvin binnacle',e);}
 /* estrutura metálica da plataforma: no modelo, a escada, os corrimãos, as pernas e os tirantes são folhas sem espessura, com os pés terminando no ar.
    Essas faces saem da grande malha da superestrutura e kelvinEstrutura refaz cada peça com volume, no mesmo lugar e no mesmo tamanho. O quadro da plataforma
    fica como era. O embasamento baixo sob a escada e os ventiladores também sai para ter tom de chapa pintada: em branco puro ele estourava no sol. */
 try{const big=group.getObjectByName('M_super_76');if(big&&big.geometry.index){group.updateMatrixWorld(true);
  const G=big.geometry,P=G.attributes.position,I=G.index.array,toP=new T.Matrix4().multiplyMatrices(group.parent.matrixWorld.clone().invert(),big.matrixWorld),
   v=[V(),V(),V()],keep=[],frame=[],base=[],em=(q,x0,x1,y0,y1,z)=>q.x>x0&&q.x<x1&&q.y>y0&&q.y<y1&&Math.abs(q.z-.01)<z,lado=q=>Math.abs(Math.abs(q.z-.01)-.42)<.015;let fora=0;
  for(let i=0;i<I.length;i+=3){for(let j=0;j<3;j++)v[j].fromBufferAttribute(P,I[i+j]).applyMatrix4(toP);const t=[I[i],I[i+1],I[i+2]],x=Math.min(v[0].x,v[1].x,v[2].x),y=Math.min(v[0].y,v[1].y,v[2].y);
   if(v.every(q=>em(q,-1.95,4.7,29.55,29.858,1.87)))base.push(...t);
   else if(v.every(q=>em(q,3.7,6.72,29.8,33.7,.44)&&lado(q))&&x<6.6)fora++;
   else if(v.every(q=>em(q,3.7,10.05,29.62,floor.y+.1,2.46))){if(y>32.24)frame.push(...t);else fora++;}
   else keep.push(...t);}
  if(fora>300&&fora+frame.length/3<1200){
   const paint=new T.MeshStandardMaterial({color:0xb9b5ab,roughness:.42,metalness:.08,clippingPlanes:CLIP}),wear=new T.MeshStandardMaterial({color:0x4b4944,roughness:.9,metalness:.1,clippingPlanes:CLIP}),chapa=new T.MeshStandardMaterial({color:0x5a5852,roughness:.85,metalness:.04,clippingPlanes:CLIP});
   const pos=(m,nm)=>{m.name=nm;m.userData=Object.assign({},big.userData,{real:m.material});m.castShadow=big.castShadow;return m;};
   [[frame,paint,'M_super_kelvinFrame'],[base,chapa,'M_super_kelvinBase']].forEach(([ix,mat,nm])=>{if(!ix.length)return;const gs=new T.BufferGeometry();for(const k in G.attributes)gs.setAttribute(k,G.attributes[k]);gs.setIndex(ix);
    const st=pos(new T.Mesh(gs,mat),nm);st.position.copy(big.position);st.quaternion.copy(big.quaternion);st.scale.copy(big.scale);big.parent.add(st);});
   const E=kelvinEstrutura(floor);[[E.p,paint,'M_super_kelvinPecas'],[E.d,wear,'M_super_kelvinTreads']].forEach(([g,mat,nm])=>{const m=pos(new T.Mesh(g,mat),nm);group.parent.add(m);m.updateMatrixWorld(true);big.parent.attach(m);});
   G.setIndex(keep);}}}catch(e){console.warn('kelvin frame',e);}
 /* fundo da plataforma: no modelo, o piso é uma chapa sem espessura e a base de madeira da bitácula termina na mesma altura dela (32,419 m). Vistas de baixo, as duas
    disputavam os mesmos pixels: a madeira aparecia através do branco e piscava com a câmera. Um forro opaco, com espessura, fecha o fundo por dentro do quadro */
 try{const M=group.parent.matrixWorld.clone().invert(),w=group.getObjectByName('M_super_kelvinFrame');if(w){const b=new T.Mesh(new T.BoxGeometry(1.83,.045,1.82),w.material);b.position.set(7.545,floor.y-.055,.01);b.name='M_super_kelvinForro';b.userData=Object.assign({},w.userData);group.parent.add(b);b.updateMatrixWorld(true);w.parent.attach(b);
  /* a face de baixo do pedestal, que ninguém vê, sai da malha */
  const a=V(),c=V(),d=V();group.traverse(o=>{if(!o.isMesh||o===b||o===w||!o.geometry.index)return;const g=o.geometry;if(!g.boundingBox)g.computeBoundingBox();const m=new T.Matrix4().multiplyMatrices(M,o.matrixWorld),q=g.boundingBox.clone().applyMatrix4(m),s=q.getSize(V());if(s.x>.7||s.z>.8||q.min.x<7||q.max.x>8.6||Math.abs(q.min.y-floor.y)>.004)return;
   const I=g.index;let n=0;for(let i=0;i<I.count;i+=3){a.fromBufferAttribute(g.attributes.position,I.getX(i)).applyMatrix4(m);c.fromBufferAttribute(g.attributes.position,I.getX(i+1)).applyMatrix4(m);d.fromBufferAttribute(g.attributes.position,I.getX(i+2)).applyMatrix4(m);if(Math.max(a.y,c.y,d.y)<q.min.y+.003){I.setX(i+1,I.getX(i));I.setX(i+2,I.getX(i));n++;}}if(n)I.needsUpdate=true;});}}catch(e){console.warn('kelvin forro',e);}
 P.bussolaPadrao.av.set(floor.x,floor.y+1,0);
}
function kelvinHeight(x,f){
 if(f.prof&&x<f.lip){/* altura do degrau mais alto num pequeno trecho em volta do pé: nunca abaixo do degrau */let h=29.85;const i0=Math.max(0,Math.round((x-.07-3.9)/.02)),i1=Math.min(f.prof.length-1,Math.round((x+.07-3.9)/.02));for(let i=i0;i<=i1;i++)if(f.prof[i]>h)h=f.prof[i];return Math.min(f.y,h);}
 if(x>=f.lip)return f.y;
 if(x<=4.375)return 29.85+Math.max(0,x-3.96)*(.5/.415);
 return 30.35+(x-4.375)/(f.lip-4.375)*(f.y-30.35);
}
function kelvinClimbing(x,y,z){
 const f=KELVIN.floor;
 return f&&x>=3.65&&x<=f.end+.01&&Math.abs(z)<=.43&&Math.abs(y-kelvinHeight(x,f))<.25;
}
function kelvinPlatform(x,y){
 const f=KELVIN.floor;
 return f&&x>=f.lip&&x<=f.end+.01&&Math.abs(y-f.y)<.08;
}
function kelvinStep(x,z,y,nx,nz){
 const f=KELVIN.floor;
 // undefined devolve a decisão à grade. null bloqueia o passo.
 if(!f||nx<3.96||!kelvinClimbing(x,y,z))return undefined;
 if(nx>f.end||Math.abs(nz)>.43)return null;
 return kelvinHeight(nx,f);
}
function kelvinTarget(lp){
 const f=KELVIN.floor;
 return f&&Math.abs(lp.x-f.x)<.52&&Math.abs(lp.z)<.62&&lp.y>f.y+.05&&lp.y<f.y+1.85;
}
/* perto da bússola (na plataforma ou no convés ao pé dela): o clique abre direto a vista da rosa */
function kelvinNear(){const f=KELVIN.floor;return S.fp&&S.walk==='ponte'&&!!f&&(kelvinHere()||Math.hypot(F.p.x-f.x,F.p.z)<6.5&&Math.abs(F.p.y-f.y)<4.2);}
/* de qualquer lugar: vai à plataforma e já abre a vista da rosa */
function kelvinGo(){if(kelvinNear()){if(S.tab&&window.innerWidth<900)closeSheet();kelvinOpen();return;}if(S.tab)closeSheet();walk('ponte:bussolaPadrao');const t0=performance.now(),w=()=>{if(S.walk!=='ponte'||performance.now()-t0>15000)return;if(kelvinNear()&&NAV.d){setTimeout(()=>{if(kelvinNear())kelvinOpen();},700);return;}setTimeout(w,120);};setTimeout(w,300);}
function kelvinHere(){return S.fp&&S.walk==='ponte'&&kelvinPlatform(F.p.x,F.p.y);}
function kelvinButton(w){
 const b=document.createElement('button');
 b.id='lookKelvin';b.className='btn on';b.innerHTML=ic('compass')+'<span>Visualizar bússola</span>';
 b.onclick=kelvinOpen;w.appendChild(b);
}
/* A rosa gira sob a linha de fé (fixa na direção da proa). Apenas a mira
   gira ao toque. O azimute lido por ela é magnético, como o da rosa. */
/* seda=1: folha vazada no centro, como a rosa seca (o miolo é só fio de seda e agulhas) */
function kelvinCard(canvas,seda){
 const ctx=canvas.getContext('2d'),ink='#20252a',red='#9b3829';
 canvas.width=canvas.height=1024;
 ctx.translate(512,512);
 function ring(r,w,color){
  ctx.beginPath();ctx.arc(0,0,r,0,PI*2);ctx.lineWidth=w;ctx.strokeStyle=color;ctx.stroke();
 }
 function line(x,y,u,v,w,color){
  ctx.beginPath();ctx.moveTo(x,y);ctx.lineTo(u,v);ctx.lineWidth=w;ctx.strokeStyle=color;ctx.stroke();
 }
 function flag(tip,edge,base,color,edgeColor){
  ctx.beginPath();ctx.moveTo(0,-tip);ctx.lineTo(edge,-base);ctx.lineTo(0,-base);
  ctx.closePath();ctx.fillStyle=color;ctx.fill();ctx.strokeStyle=edgeColor;ctx.lineWidth=2;ctx.stroke();
 }
 const paper=ctx.createRadialGradient(-80,-110,10,0,0,516);
 paper.addColorStop(0,'#fffae8');paper.addColorStop(.84,'#f4e8c8');paper.addColorStop(1,'#cab993');
 if(seda){ctx.beginPath();ctx.arc(0,0,510,0,PI*2);ctx.arc(0,0,230,0,PI*2,true);ctx.fillStyle=paper;ctx.fill();ctx.clip();}else{ctx.fillStyle=paper;ctx.fillRect(-512,-512,1024,1024);}
 ctx.textAlign='center';ctx.textBaseline='middle';
 for(const r of [390,397,462,502])ring(r,r===390?3:1.8,ink);
 for(let i=0;i<360;i++){
  ctx.save();ctx.rotate(i*PI/180);
  const major=i%10===0;
  line(0,-502,0,major?-462:i%5===0?-469:-482,major?3:1.6,ink);
  if(major){
   ctx.font='bold 34px Georgia,serif';ctx.fillStyle=ink;
   ctx.fillText(String(Math.min(i,Math.abs(180-i),360-i)),0,-430);
  }
  ctx.restore();
 }
 for(let i=0;i<128;i++){
  ctx.save();ctx.rotate(i*PI/64);
  line(0,-389,0,i%4===0?-362:i%2===0?-369:-378,1.85,ink);
  ctx.restore();
 }
 ring(362,1.7,ink);ring(96,1.5,ink);
 for(let i=0;i<32;i++){
  ctx.save();ctx.rotate(i*PI/16);
  const major=i%8===0,half=i%4===0,c=i===0?red:ink;
  const tip=major?259:half?274:i%2===0?288:309;
  const base=seda?(half?232:236):half?45:i%2===0?160:226,w=major?34:half?24:i%2===0?18:13;
  if(!half)line(0,-base,0,-96,1.8,ink);
  flag(tip,-w,base,c,c);flag(tip,w,base,'#f8efd6',c);
  if(half){
   ctx.fillStyle=c;ctx.font=major?'bold 81px Georgia,serif':'bold 40px Georgia,serif';
   ctx.fillText(['N','NE','E','SE','S','SW','W','NW'][i/4],0,-315);
  }else if(i%2===0){
   ctx.fillStyle=ink;ctx.font='bold 28px Georgia,serif';
   ctx.fillText(['NNE','ENE','ESE','SSE','SSW','WSW','WNW','NNW'][(i-2)/4],0,-326);
  }else line(0,-314,0,-359,2.4,ink);
  ctx.restore();
 }
 if(seda){ring(232,5,ink);return;}ring(53,7,ink);ring(47,5,'#f6e5b3');
}
function kelvinDialog(){
 const box=document.createElement('dialog');
 box.id='kelvin';box.setAttribute('aria-labelledby','kelvinTitle');
 box.innerHTML='<header><h2 id="kelvinTitle">Bússola Kelvin</h2><button aria-label="Fechar" type="button">'+ic('x')+'</button></header>'+
  '<div class="kvWrap"><div class="kvRim"><canvas class="kv3" aria-hidden="true"></canvas><canvas class="kvc" aria-hidden="true"></canvas><i class="kvIndex"></i>'+
  '<div class="kvAim" tabindex="0" role="slider" aria-label="Mira de azimute" aria-valuemin="0" aria-valuemax="359">'+
  '<svg viewBox="0 0 400 400" aria-hidden="true"><g stroke="#533c20" stroke-width="1.7" fill="#c9a65d">'+
  '<path d="M200 12V387" stroke="#fff8dd" stroke-width="2.4"/><path d="M200 12V387" stroke="#722218" stroke-width="1.25"/>'+
  '<rect x="185" y="11" width="30" height="18" rx="4"/><path d="M193 23L200 35L207 23Z" fill="#992d1f"/>'+
  '<rect x="180" y="369" width="40" height="17" rx="4"/><rect x="185" y="372" width="30" height="10" rx="2" fill="#78929a"/>'+
  '<circle cx="200" cy="200" r="17" fill="#554830"/><circle cx="200" cy="200" r="12"/><circle cx="200" cy="200" r="5" fill="#ffe4a1"/>'+
  '</g></svg></div></div></div>'+
  '<section><div class="kvValues">'+
   '<div><span>Magnético</span><b id="kvMag"></b></div><div><span>Verdadeiro</span><b id="kvTrue"></b></div><div><span>Azimute</span><b id="kvAz"></b></div>'+
  '</div><p id="kvRel"></p><p class="kvHint"></p><small>Declinação estimada em 24° W · abril de 1912</small></section>';
 document.body.appendChild(box);
 box.querySelector('button').onclick=()=>box.close();
 const card=KELVIN.card=box.querySelector('.kvc'),aim=KELVIN.aim=box.querySelector('.kvAim');
 kelvinCard(card);
 let drag=null,a0=null,anda=0;
 /* a alidade gira o tanto que a mão gira em volta do centro, de onde quer que ela pegue; um toque parado leva a mira até o ponto */
 const ang=e=>kv3Ang(e.clientX,e.clientY,aim.parentNode.getBoundingClientRect()),giro=(p,q)=>((p-q)%360+540)%360-180;
 aim.onpointerdown=e=>{if(drag!==null||e.button!==0)return;drag=e.pointerId;aim.setPointerCapture(drag);a0=ang(e);anda=0;};
 aim.onpointermove=e=>{const k=KELVIN.v3;if(k){const r=aim.getBoundingClientRect();k.vx=Math.max(-1,Math.min(1,(e.clientX-r.left)/r.width*2-1));k.vy=Math.max(-1,Math.min(1,(e.clientY-r.top)/r.height*2-1));}
  if(e.pointerId!==drag)return;anda+=Math.abs(e.movementX||0)+Math.abs(e.movementY||0);const a=ang(e);if(a===null){a0=null;return;}if(a0!==null){KELVIN.sight=bearing(KELVIN.sight+giro(a,a0));kelvinRead();}a0=a;};
 aim.onpointerleave=()=>{const k=KELVIN.v3;if(k)k.vx=k.vy=0;};
 aim.addEventListener('pointerup',e=>{if(e.pointerId===drag&&anda<5){const a=ang(e);if(a!==null){KELVIN.sight=bearing(a);kelvinRead();}}});
 aim.onpointerup=aim.onpointercancel=aim.onlostpointercapture=e=>{if(e.pointerId===drag)drag=null;};
 aim.onkeydown=e=>{
  const step=({ArrowLeft:-1,ArrowRight:1,ArrowDown:-1,ArrowUp:1,PageDown:-10,PageUp:10}[e.key]||0)*(e.shiftKey&&/Arrow/.test(e.key)?10:1);
  if(!step&&e.key!=='Home'&&e.key!=='End')return;
  e.preventDefault();e.stopPropagation();
  KELVIN.sight=step?bearing(Math.round(KELVIN.sight)+step):e.key==='Home'?0:359;
  kelvinRead();
 };
 aim.parentNode.addEventListener('wheel',e=>{e.preventDefault();KELVIN.sight=bearing(Math.round(KELVIN.sight)+Math.sign(e.deltaY||e.deltaX)*(e.shiftKey?10:1));kelvinRead();},{passive:false});
 /* sensor de direção, ligado sozinho ao abrir: no telefone, a mira acompanha o giro do aparelho a partir do azimute em que estava. No computador, usa o sensor de
    direção, se houver, ou o rumo dado pela geolocalização, que o navegador só informa com o aparelho em movimento; parado, a posição não diz para onde a tela aponta */
 const hint=box.querySelector('.kvHint'),phone=matchMedia('(pointer:coarse)').matches,say=t=>{hint.textContent=window.TitanicI18n?.tr(t)||t;};
 const HT={on:'Arraste ou gire o celular para mover a alidade',tap:'Arraste a alidade ou toque para usar o sensor',man:'Arraste para mover a alidade',
  pc:'Arraste para mover a alidade',pcOn:'Arraste para mover a alidade',pcNo:'Arraste para mover a alidade'};
 const feed=h=>{if(h==null||!isFinite(h)||drag!==null)return;const k=KELVIN;if(k.s0===undefined){k.s0=k.sight;k.h0=h;say(phone?HT.on:HT.pcOn);}k.live=true;k.sight=bearing(k.s0+h-k.h0);kelvinRead();};
 const on=e=>feed(typeof e.webkitCompassHeading==='number'?e.webkitCompassHeading:(e.alpha==null?null:bearing(360-e.alpha+(screen.orientation?.angle||0))));
 const ev='ondeviceorientationabsolute' in window?'deviceorientationabsolute':'deviceorientation';let geo=null,wait=0;
 KELVIN.sensStop=()=>{clearTimeout(wait);window.removeEventListener(ev,on);if(geo!==null){navigator.geolocation.clearWatch(geo);geo=null;}KELVIN.sens=false;KELVIN.live=false;KELVIN.s0=undefined;};
 KELVIN.sensGo=async()=>{const k=KELVIN;if(k.sens)return;k.s0=undefined;k.live=false;
  const DO=window.DeviceOrientationEvent;
  if(DO&&typeof DO.requestPermission==='function'){say(HT.tap);try{await DO.requestPermission();}catch(_){return;/* o iOS só aceita o pedido dentro de um toque: o próximo toque na bússola tenta de novo */}if(!box.open)return;}/* sem autorização nenhuma leitura chega, e o aviso de baixo passa a pedir para arrastar */
  k.sens=true;if(DO)window.addEventListener(ev,on);say(phone?HT.on:HT.pc);
  if(!phone&&navigator.geolocation)geo=navigator.geolocation.watchPosition(p=>{if(p.coords.heading!=null)feed(p.coords.heading);else if(!k.live)say(HT.pcNo);},()=>{if(!k.live)say(HT.pc);},{enableHighAccuracy:true});
  wait=setTimeout(()=>{if(!k.live&&phone)say(HT.man);},2500);};
 aim.addEventListener('click',()=>{if(phone)KELVIN.sensGo();});
 /* arrastar com o dedo redefine o ponto de partida do sensor */
 aim.addEventListener('pointerdown',()=>{KELVIN.s0=undefined;});
 box.addEventListener('close',()=>{drag=null;KELVIN.sensStop?.();kelvinSolta();});
 /* um toque fora do instrumento não fecha nem passa para o navio */box.addEventListener('cancel',e=>e.stopPropagation());
 return box;
}
function kelvinOpen(){
 if(!kelvinNear())return;
 if(!KELVIN.dialog){KELVIN.sight=45;KELVIN.dialog=kelvinDialog();}
 window.__joyEnd?.();
 if(!KELVIN.dialog.open){if(!KELVIN.ida&&KELVIN.alid&&!S.tab&&ainAbreK()){if(!KELVIN.dito){KELVIN.dito=1;setTimeout(()=>{if(OBS.m)flash('Toque na rosa para medir azimutes');},1700);}return;}if(!KELVIN.ida&&KELVIN.alid&&kelvinHere()&&!obsCalmo()&&!S.tab&&!OBS.m){KELVIN.ida=1;klvChega(()=>{kelvinOpen();KELVIN.ida=0;});return;}KELVIN.ida=0;kelvinPrende();KELVIN.dialog.showModal();kv3Abre();}
 KELVIN.sensGo();
 kelvinRead();
}
/* a vista do navio fica guardada e parada enquanto a bússola está aberta, e volta igual ao fechar */
function kelvinPrende(){if(V360.on)v360Sai();for(const k in keys)keys[k]=false;ptr.clear();tween=null;KELVIN.vista={p:F.p.clone(),yaw:F.yaw,pitch:F.pitch,ys:F.ys,fov:F.fovT,fl:F.followLadder,gir:GIR.on};GIR.on=0;KELVIN.rr=1;}
function kelvinSolta(){kv3Livre();if(OBS.m)obsVolta(1);const v=KELVIN.vista;KELVIN.vista=null;if(!v||!S.fp||S.walk!=='ponte')return;F.p.copy(v.p);F.yaw=v.yaw;F.pitch=v.pitch;F.ys=v.ys;F.fovT=v.fov;F.followLadder=v.fl;ptr.clear();if(v.gir){GIR.on=1;GIR.s=GIR.h=null;}}
/* a mira e a alidade seguem o alvo com uma mola curta pelo caminho mais curto (sem dar a volta por 360°) e continuam do ponto em que estão quando o alvo muda no meio do giro */
function kelvinAimGo(){
 const k=KELVIN;if(k.shown===undefined){k.shown=k.sight;k.av=0;}
 const draw=()=>{k.aim.style.transform='rotate('+k.shown.toFixed(2)+'deg)';if(k.alid)k.alid.rotation.y=-k.shown*PI/180;};
 if(matchMedia('(prefers-reduced-motion: reduce)').matches){k.shown=k.sight;k.av=0;draw();return;}
 if(k.araf)return;let last=performance.now();
 const tick=now=>{const dt=Math.min(.05,(now-last)/1000);last=now;let d=((k.sight-k.shown)%360+540)%360-180;
  for(let i=0;i<2;i++){const h=dt/2;k.av+=(d*420-k.av*36)*h;k.shown+=k.av*h;d=((k.sight-k.shown)%360+540)%360-180;}
  if(Math.abs(d)<.05&&Math.abs(k.av)<.5){k.shown=k.sight;k.av=0;k.araf=0;draw();return;}
  draw();k.araf=requestAnimationFrame(tick);};
 k.araf=requestAnimationFrame(tick);
}
function kelvinRead(){
 const k=KELVIN,t=shipHeading(),m=bearing(t-k.variation),s=k.sight;
 if(t===k.lastT&&s===k.lastS)return;
 k.lastT=t;k.lastS=s;k.mag=m;
 k.card.style.transform='rotate('+(-m)+'deg)';
 kelvinAimGo();
 const set=(selector,value)=>{const el=$(selector);if(el.textContent!==value)el.textContent=value;};
 const rel=Math.round(bearing(s))%360;const L=v=>window.TitanicI18n?.tr(v)||v;set('#kvRel',L('Marcação relativa')+': '+fullDegrees(rel)+' · '+(rel===0?L('pela proa'):rel===180?L('pela popa'):rel<180?L('por boreste'):(360-rel)+'° '+L('por bombordo')));
 set('#kvMag',fullDegrees(m));set('#kvTrue',fullDegrees(t));set('#kvAz',fullDegrees(m+s));
 k.aim.setAttribute('aria-valuenow',String(Math.round(s)%360));
 k.aim.setAttribute('aria-valuetext',fullDegrees(m+s)+' · '+quadrant(m+s));
}
