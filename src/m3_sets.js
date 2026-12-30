/* ===== MÓDULO 3 - ambientes internos visitáveis (reconstruções), montados sob demanda ===== */
const tx=(t,rx,ry)=>{const c=t.clone();c.repeat.set(rx,ry);c.needsUpdate=true;return c;};
/* almofadado das paredes: o mesmo desenho e as mesmas cores da primeira versão, agora em definição quatro vezes maior, com molduras de perfil (sombra em cima e à esquerda,
   luz embaixo e à direita), almofada rebaixada e veio discreto. Serve às paredes de todas as salas que já usavam estes painéis */
function panelTex(base,dark,hi){return ctex(512,512,(c,w,h)=>{const px=(a,k)=>{const n=parseInt(a.slice(1),16);return 'rgba('+(n>>16)+','+(n>>8&255)+','+(n&255)+','+k+')';};c.fillStyle=base;c.fillRect(0,0,w,h);
 const lum=parseInt(base.slice(1,3),16),wood=lum<0xd0;for(let i=0;i<(wood?230:60);i++){const x=Math.random()*w,q=Math.random()*6-3;c.strokeStyle=px(Math.random()<.6?dark:hi,(wood?.05:.018)*(.4+Math.random()));c.lineWidth=.6+Math.random()*1.6;c.beginPath();c.moveTo(x,0);c.bezierCurveTo(x+q,h*.3,x-q,h*.7,x,h);c.stroke();}
 const edge=(x,y,W,H,t,a,b,k)=>{/* chanfro de quatro faces */const f=(p,s,z)=>{c.fillStyle=px(s,z);c.beginPath();p.forEach((q,i)=>i?c.lineTo(q[0],q[1]):c.moveTo(q[0],q[1]));c.closePath();c.fill();};f([[x,y],[x+W,y],[x+W-t,y+t],[x+t,y+t]],a,k);f([[x,y],[x+t,y+t],[x+t,y+H-t],[x,y+H]],a,k*.8);f([[x+W,y],[x+W,y+H],[x+W-t,y+H-t],[x+W-t,y+t]],b,k*.9);f([[x,y+H],[x+t,y+H-t],[x+W-t,y+H-t],[x+W,y+H]],b,k);};
 const pan=(x,y,W,H,s)=>{edge(x,y,W,H,5*s,hi,dark,.55);edge(x+5*s,y+5*s,W-10*s,H-10*s,7*s,dark,hi,.62);c.strokeStyle=px(dark,.55);c.lineWidth=1.6;c.strokeRect(x+12*s,y+12*s,W-24*s,H-24*s);c.fillStyle=px(dark,.055);c.fillRect(x+12*s,y+12*s,W-24*s,H-24*s);if(s===1)edge(x+30,y+30,W-60,H-60,9,hi,dark,.2);};
 pan(38,30,w-76,h-132,1);pan(38,h-82,w-76,52,.8);c.fillStyle=px(dark,.6);c.fillRect(0,0,2.5,h);c.fillStyle=px(hi,.5);c.fillRect(2.5,0,2,h);});}
const oakT=panelTex('#8a5a2e','#4a2c12','#b98a55'),mahT=panelTex('#6e2f1c','#32130a','#9a5a3a'),whiteT=panelTex('#e2dbc9','#b3aa94','#f3eee0'),pineT=panelTex('#dcd7c8','#bdb7a6','#e8e4d8');
const tileT=ctex(64,64,(c,w,h)=>{c.fillStyle='#e6dcc3';c.fillRect(0,0,w,h);c.fillStyle='#1d1b18';c.beginPath();c.moveTo(32,22);c.lineTo(42,32);c.lineTo(32,42);c.lineTo(22,32);c.fill();c.strokeStyle='rgba(0,0,0,.25)';c.strokeRect(0,0,w,h);});
const carpetT=ctex(64,64,(c,w,h)=>{c.fillStyle='#7a1f28';c.fillRect(0,0,w,h);c.strokeStyle='#b88a3a';c.lineWidth=2;c.beginPath();c.arc(32,32,14,0,7);c.stroke();c.fillStyle='#b88a3a';c.fillRect(0,0,4,4);c.fillRect(60,60,4,4);});
const linoT=ctex(64,64,(c,w,h)=>{c.fillStyle='#b9a27a';c.fillRect(0,0,w,h);c.fillStyle='#8c7550';c.fillRect(0,0,32,32);c.fillRect(32,32,32,32);});
const blueT=ctex(64,64,(c,w,h)=>{c.fillStyle='#2c4f7a';c.fillRect(0,0,w,h);c.fillStyle='#c9a85a';c.fillRect(28,28,8,8);c.strokeStyle='#a33';c.strokeRect(8,8,48,48);});
/* 3ª classe: cor lisa (o detalhe vem da geometria, no módulo 3i) */
const pine3T=ctex(8,8,(c,w,h)=>{c.fillStyle='#e3dfd3';c.fillRect(0,0,w,h);}),oak3T=ctex(8,8,(c,w,h)=>{c.fillStyle='#7d5630';c.fillRect(0,0,w,h);}),salm3T=ctex(8,8,(c,w,h)=>{c.fillStyle='#b9806c';c.fillRect(0,0,w,h);});
const redFlT=ctex(32,32,(c,w,h)=>{c.fillStyle='#7c4638';c.fillRect(0,0,w,h);c.fillStyle='rgba(0,0,0,.12)';c.fillRect(0,0,w,1);});
/* hora do museu nos vidros e nas cúpulas: cada material registrado aqui acompanha S.nf (0 dia, 1 noite), esteja a sala carregada ou não */
const LZW=[];let _lzN=-1;const _lzC=new T.Color();
function lzMat(m,d,n){m.userData.lz={d,n};LZW.push(m);_lzSet(m,Math.max(0,_lzN));/* cópia deste material (peças do navio) também segue a hora */m.clone=()=>lzMat(Object.getPrototypeOf(m).clone.call(m),d,n);return m;}
function _lzSet(m,k){const L=m.userData.lz;m.color.setHex(L.d[0]).lerp(_lzC.setHex(L.n[0]),k);m.emissive.setHex(L.d[1]).lerp(_lzC.setHex(L.n[1]),k);m.emissiveIntensity=L.d[2]+(L.n[2]-L.d[2])*k;}
function lzStep(nf){if(typeof _seaV!=='undefined'&&_seaV)_seaV.userData.tick(nf);if(Math.abs(nf-_lzN)<.002&&nf!==0&&nf!==1||nf===_lzN)return;_lzN=nf;LZW.forEach(m=>_lzSet(m,nf));}
/* vitral de chumbo: de dia deixa passar claridade; de noite o vidro fica escuro e só devolve um pouco da luz da sala */
let _leadM=null;const leadMat=()=>_leadM||(_leadM=lzMat(new T.MeshStandardMaterial({map:leadT,emissiveMap:leadT,roughness:.35}),[0xffffff,0xfff0c0,.66],[0x3a4458,0x2a3a5c,.16]));
const leadT=ctex(64,96,(c,w,h)=>{c.fillStyle='#f2e6b8';c.fillRect(0,0,w,h);c.strokeStyle='#3a3a3a';for(let i=-96;i<160;i+=12){c.beginPath();c.moveTo(i,0);c.lineTo(i+96,96);c.stroke();c.beginPath();c.moveTo(i+96,0);c.lineTo(i,96);c.stroke();}c.lineWidth=4;c.strokeRect(0,0,w,h);});
const grilleT=ctex(64,96,(c,w,h)=>{c.fillStyle='#2a1c10';c.fillRect(0,0,w,h);c.strokeStyle='#caa25a';for(let x=4;x<w;x+=8){c.beginPath();c.moveTo(x,6);c.lineTo(x,h-6);c.stroke();}c.lineWidth=3;c.strokeRect(2,2,w-4,h-4);});
const clockT=ctex(256,128,(c,w,h)=>{c.fillStyle='#7a4c24';c.fillRect(0,0,w,h);c.strokeStyle='#3d2410';c.lineWidth=5;c.strokeRect(4,4,w-8,h-8);c.fillStyle='#5a3618';[[60,70],[196,70]].forEach(p=>{c.beginPath();c.ellipse(p[0],p[1],22,42,0,0,7);c.fill();c.beginPath();c.arc(p[0],22,11,0,7);c.fill();});c.fillStyle='#caa25a';c.beginPath();c.arc(128,58,30,0,7);c.fill();c.fillStyle='#f6f1e0';c.beginPath();c.arc(128,58,25,0,7);c.fill();c.strokeStyle='#111';c.lineWidth=2;c.beginPath();c.moveTo(128,58);c.lineTo(128,39);c.moveTo(128,58);c.lineTo(141,63);c.stroke();});
const chartT=ctex(256,160,(c,w,h)=>{c.fillStyle='#efe6cc';c.fillRect(0,0,w,h);c.strokeStyle='rgba(60,80,120,.35)';for(let x=0;x<w;x+=32){c.beginPath();c.moveTo(x,0);c.lineTo(x,h);c.stroke();}for(let y=0;y<h;y+=32){c.beginPath();c.moveTo(0,y);c.lineTo(w,y);c.stroke();}c.fillStyle='#c9bb8c';c.fillRect(0,0,34,70);c.fillRect(214,20,42,60);c.strokeStyle='#8a1a12';c.lineWidth=2;c.beginPath();c.moveTo(214,62);c.quadraticCurveTo(120,120,34,84);c.stroke();});
const domeT=ctex(256,64,(c,w,h)=>{c.fillStyle='#f6efd6';c.fillRect(0,0,w,h);c.strokeStyle='#4a3a22';c.lineWidth=2;for(let x=0;x<w;x+=16){c.beginPath();c.moveTo(x,0);c.lineTo(x,h);c.stroke();}[14,34,52].forEach(y=>{c.beginPath();c.moveTo(0,y);c.lineTo(w,y);c.stroke();});});
const mT=(t,rx,ry,o)=>new T.MeshStandardMaterial(Object.assign({map:tx(t,rx,ry),roughness:.7},o||{}));
const CUR_WALL=new WeakSet();
function wall(w,h,m,x,y,z,ry,g){const p=new T.Mesh(new T.PlaneGeometry(w,h),m);p.position.set(x,y,z);p.rotation.y=ry;CUR_WALL.add(p);g.add(p);return p;}
function room(w,h,d,wt,ft,g,ox,oz,ceil){ox=ox||0;oz=oz||0;const f=new T.Mesh(new T.PlaneGeometry(w,d),mT(ft,w/1,d/1));f.rotation.x=-PI/2;f.position.set(ox,0,oz);g.add(f);
 wall(d,h,mT(wt,d/1.2,h/1.6),ox+w/2,h/2,oz,-PI/2,g);wall(d,h,mT(wt,d/1.2,h/1.6),ox-w/2,h/2,oz,PI/2,g);wall(w,h,mT(wt,w/1.2,h/1.6),ox,h/2,oz+d/2,PI,g);wall(w,h,mT(wt,w/1.2,h/1.6),ox,h/2,oz-d/2,0,g);
 if(ceil){const c=new T.Mesh(new T.PlaneGeometry(w,d),M(0xdcd5c4));c.rotation.x=PI/2;c.position.set(ox,h,oz);g.add(c);}}
const glow=(c,i)=>new T.MeshStandardMaterial({color:c,emissive:c,emissiveIntensity:i||1});
/* luminária pendente presa ao forro (haste de latão e cúpula de vidro fosco), no lugar da esfera de luz flutuante;
   a luz continua no mesmo ponto. As cúpulas somem quando a câmera olha de cima de uma sala sem forro */
const LAMPS=[];let _lampG=null,_lampS=null;
function lamp(x,y,z,g,i,d){if(!_lampG){_lampG=new T.LatheGeometry([[.025,.06],[.07,.04],[.13,-.03],[.15,-.08],[.12,-.1],[0,-.105]].map(q=>new T.Vector2(q[0],q[1])),20);_lampS=new T.MeshStandardMaterial({color:0xe9dcc2,emissive:0xffe2b0,emissiveIntensity:.5,roughness:.45});}
 const f=G();f.position.set(x,y,z);g.add(f);const st=cyl(.007,.007,.52,mBrass,0,.32,0,f,null,6),ro=cyl(.055,.055,.014,mBrass,0,.58,0,f,null,14);cyl(.03,.035,.035,mBrass,0,.07,0,f,null,12);f.add(new T.Mesh(_lampG,_lampS));
 const l=new T.PointLight(0xffcf8e,(i||.7)*.8,d||14,1.5);l.position.set(x,y-.2,z);g.add(l);f.userData.pend={st,ro,l};LAMPS.push(f);}
/* depois de montar a sala: a haste vai até o forro de verdade e a cúpula nunca encosta nele nem nas paredes, vaus ou móveis */
function lampFit(g,id){const L=LAMPS.filter(f=>f.userData.pend&&f.parent===g);if(!L.length)return;g.updateMatrixWorld(true);const ms=[],rc=new T.Raycaster(),o=V(),d=V();g.traverse(m=>{if(!m.isMesh||!m.geometry.attributes.position)return;let p=m;while(p&&p!==g){if(LAMPS.includes(p))return;p=p.parent;}ms.push(m);});
 const hit=(x,y,z,dx,dy,dz,far)=>{rc.set(g.localToWorld(o.set(x,y,z)),d.set(dx,dy,dz));rc.far=far;const h=rc.intersectObjects(ms,false)[0];return h?h.distance:0;};
 L.forEach(f=>{const p=f.position,u=f.userData.pend;for(let n=0;n<3;n++){let mx=0,mz=0;for(let k=0;k<8;k++){const a=k*PI/4,c=Math.cos(a),s=Math.sin(a),h=hit(p.x,p.y-.05,p.z,c,0,s,.3);if(h){mx-=c*(.31-h);mz-=s*(.31-h);}}if(!mx&&!mz)break;p.x+=mx;p.z+=mz;}
  let H=hit(p.x,p.y-.02,p.z,0,1,0,3)-.02;if(H<=0)H=.587;if(H<.22){p.y-=.22-H;H=.22;}u.st.scale.y=(H-.07)/.52;u.st.position.y=(H+.07)/2;u.ro.position.y=H-.007;u.l.position.set(p.x,p.y-.2,p.z);lumSwap(f,id,H);});}
/* tira os pendentes de um cenário encaixado no navio, que já tem luminárias de teto próprias */
function lampStrip(g){for(let i=LAMPS.length-1;i>=0;i--){let p=LAMPS[i];while(p&&p!==g)p=p.parent;if(p){LAMPS[i].parent.remove(LAMPS[i]);LAMPS.splice(i,1);}}}
/* luminária das áreas de serviço: base de latão no teto, bulbo à vista com o filamento aceso, globo de vidro claro e grade de arame.
   Tipo comum a bordo na época; o modelo exato usado no Titanic não foi encontrado */
let _lcM=null;function lampCage(x,y,z,g,i,d){if(!_lcM){_lcM={gl:new T.MeshStandardMaterial({color:0xf6e6c4,transparent:true,opacity:.28,roughness:.1,depthWrite:false}),bu:new T.MeshStandardMaterial({color:0xffe9c0,emissive:0xffb860,emissiveIntensity:1.15,roughness:.3}),w:M(0x6b5a34,{metalness:.7,roughness:.4})};}
 const f=G();f.position.set(x,y,z);g.add(f);cyl(.085,.095,.045,mBrass,0,-.02,0,f,null,16);cyl(.05,.06,.03,mBrass,0,-.055,0,f,null,14);
 const gl=sph(.082,_lcM.gl,0,-.135,0,f);gl.scale.y=1.2;const bu=sph(.034,_lcM.bu,0,-.12,0,f);bu.scale.y=1.4;
 for(let k=0;k<3;k++){const w=new T.Mesh(new T.TorusGeometry(.1,.0045,4,14,PI),_lcM.w);w.rotation.set(PI,k*PI/3,0,'YXZ');w.position.y=-.06;w.scale.y=1.35;f.add(w);}const r=new T.Mesh(new T.TorusGeometry(.097,.0045,4,18),_lcM.w);r.rotation.x=PI/2;r.position.y=-.12;f.add(r);
 const l=new T.PointLight(0xffc27a,i||.5,d||9,1.6);l.position.set(x,y-.2,z);g.add(l);LAMPS.push(f);}
/* corrimão de madeira com perfil moldurado, varrido de a até b. O perfil é cisalhado, não girado: as pontas ficam sempre a prumo, então lance inclinado
   e trecho plano se encontram na mesma seção, sem degrau nem quina. HRP: metade direita do perfil [largura, altura], de cima para baixo.
   a: 1ª classe, largo, com garganta e filete; b: 2ª classe e serviço, mais estreito; f: barra de ferro */
const HRP={a:[[0,.05],[.028,.048],[.054,.038],[.07,.021],[.075,.002],[.069,-.012],[.057,-.017],[.056,-.028],[.045,-.036],[.042,-.048],[0,-.048]],b:[[0,.043],[.022,.041],[.04,.029],[.048,.01],[.044,-.01],[.034,-.017],[.033,-.034],[0,-.034]],f:[[0,.011],[.013,.011],[.013,-.011],[0,-.011]]};
function hrGeo(a,b,k){const h=HRP[k||'a'],pf=h.concat(h.slice(1,-1).reverse().map(q=>[-q[0],q[1]])),n=pf.length,d=b.clone().sub(a),l=Math.hypot(d.x,d.z)||1,sx=-d.z/l,sz=d.x/l,P=[],I=[],pt=(o,q)=>P.push(o.x+sx*q[0],o.y+q[1],o.z+sz*q[0]);
 for(let i=0;i<n;i++){const p=pf[i],q=pf[(i+1)%n],c=P.length/3;pt(a,p);pt(b,p);pt(b,q);pt(a,q);I.push(c,c+1,c+2,c,c+2,c+3);}
 [a,b].forEach((o,e)=>{const c=P.length/3;pf.forEach(q=>pt(o,q));for(let i=1;i<n-1;i++)e?I.push(c,c+i+1,c+i):I.push(c,c+i,c+i+1);});
 const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(P,3));g.setIndex(I);g.computeVertexNormals();
 /* quinas suaves entre as faces vizinhas do perfil */const N=g.attributes.normal,m=n*4,K=new Map(),v=V(0,0,0);for(let i=0;i<m;i++){const y=[P[i*3],P[i*3+1],P[i*3+2]].map(q=>q.toFixed(4)).join();(K.get(y)||K.set(y,[]).get(y)).push(i);}K.forEach(L=>{const o=L.map(i=>V(N.getX(i),N.getY(i),N.getZ(i)));L.forEach((i,j)=>{v.set(0,0,0);o.forEach(q=>{if(q.dot(o[j])>.6)v.add(q);});v.normalize();N.setXYZ(i,v.x,v.y,v.z);});});return g;}
/* ferragem em volume sobre o desenho da grade: montantes a cada módulo, barra de baixo e de cima e a roseta de bronze no centro de cada painel */
let _hrM=null;function hrIron(g,segs,y0,y1,gold){const L=[],I=0x2c2620,B=0xb8913c;segs.forEach(s=>{const a=V(s[0],s[1],s[2]),b=V(s[3],s[4],s[5]),d=a.distanceTo(b),n=Math.floor(d/.55+.02),up=(q,y)=>q.clone().setY(q.y+y),r=Math.atan2(-(b.z-a.z),b.x-a.x),t=Math.atan2(b.y-a.y,Math.hypot(b.x-a.x,b.z-a.z));if(d<.2)return;
  L.push([hrGeo(up(a,y0),up(b,y0),'f'),I],[hrGeo(up(a,y1),up(b,y1),'f'),I]);const at=k=>a.clone().lerp(b,k*.55/d);
  for(let k=1;k<=n;k++){const p=at(k);if(k*.55<d-.1)L.push([fnC(.0085,.0085,y1-y0,8),I,p.x,p.y+(y0+y1)/2,p.z],[fnC(.018,.018,.022,10),gold?B:I,p.x,p.y+y0+(y1-y0)*.5,p.z]);}
  if(gold)for(let k=0;k<n+1;k++){if((k+.5)*.55>d-.06)break;const p=at(k+.5),y=p.y+(y0+y1)/2;[-1,1].forEach(q=>L.push([hrRose(),B,p.x+Math.sin(r)*q*.008,y,p.z+Math.cos(r)*q*.008,0,r+(q<0?PI:0),0]));}});
 if(!L.length)return;_hrM=_hrM||new T.MeshStandardMaterial({vertexColors:true,roughness:.42,metalness:.55,emissive:0x0c0906});const o=new T.Mesh(fnMerge(L),_hrM);part(o,'balaustrada');g.add(o);return o;}
/* roseta fundida: botão central e oito pétalas em relevo */
function hrRose(){return fnGet('hrRose',()=>{const c=0xffffff,L=[[new T.SphereGeometry(.013,10,6,0,PI*2,0,PI/2),c,0,0,.004,PI/2]];for(let i=0;i<8;i++){const a=i*PI/4,q=new T.SphereGeometry(.013,8,5);q.scale(1,.62,.45);L.push([q,c,Math.cos(a)*.021,Math.sin(a)*.021,.002,0,0,a]);}return L;});}
function balustrade(segs,g,mRail,skip){const _nw=new Set();segs.forEach(s=>{const a=V(s[0],s[1],s[2]),b=V(s[3],s[4],s[5]);
  const r=new T.Mesh(hrGeo(a.clone().setY(a.y+.95),b.clone().setY(b.y+.95),'a'),mRail);g.add(r);part(r,'balaustrada');[a,b].forEach(p=>{if(skip&&skip.some(k=>Math.abs(k[0]-p.x)<.01&&Math.abs(k[1]-p.y)<.01&&Math.abs(k[2]-p.z)<.01))return;/* pilarete comum a dois lances: uma peça só */const nk=[p.x,p.y,p.z].map(q=>q.toFixed(2)).join();if(_nw.has(nk))return;_nw.add(nk);lathe([[.115,0],[.115,.07],[.1,.09],[.088,.12],[.076,.16],[.07,.3],[.066,.86],[.074,.9],[.074,.99],[.09,1.0],[.108,1.03],[.112,1.055],[.1,1.08],[.07,1.095],[.066,1.11],[.088,1.14],[.09,1.17],[.07,1.2],[.03,1.222],[0,1.226]],mRail,p.x,p.y,p.z,g,18);});});
 /* painéis de ferro forjado (volutas em C, estilo Luís XIV, com rosetas douradas) entre o corrimão de carvalho e o piso, como na Grande Escadaria;
    desenho aproximado a partir de fotografias do Olympic */
 const pos=[],uv=[],ix=[];segs.forEach(q=>{const a=V(q[0],q[1],q[2]),b=V(q[3],q[4],q[5]),u=a.distanceTo(b)/.55,k=pos.length/3;
  pos.push(a.x,a.y+.06,a.z, b.x,b.y+.06,b.z, b.x,b.y+.9,b.z, a.x,a.y+.9,a.z);uv.push(0,0,u,0,u,1,0,1);ix.push(k,k+1,k+2,k,k+2,k+3);});
 const gg=new T.BufferGeometry();gg.setAttribute('position',new T.Float32BufferAttribute(pos,3));gg.setAttribute('uv',new T.Float32BufferAttribute(uv,2));gg.setIndex(ix);gg.computeVertexNormals();
 const gm=new T.Mesh(gg,grilleMat());part(gm,'balaustrada');g.add(gm);hrIron(g,segs,.06,.892,1);}
/* escadas de serviço da 1ª classe, da 2ª e da 3ª: mesma família de desenho da principal (volutas em C entre montantes), em ferro escuro e sem dourado */
let _grP=null;function grillePlain(){if(_grP)return _grP;const t=ctex(256,384,(c,w,h)=>{c.clearRect(0,0,w,h);const I='#26211c';c.lineCap='round';c.strokeStyle=I;c.lineWidth=13;c.strokeRect(6,6,w-12,h-12);c.lineWidth=10;c.beginPath();c.moveTo(w/2,0);c.lineTo(w/2,h);c.stroke();c.lineWidth=7;c.beginPath();c.moveTo(0,64);c.lineTo(w,64);c.moveTo(0,h-64);c.lineTo(w,h-64);c.stroke();
 [[1,1],[-1,1],[1,-1],[-1,-1]].forEach(([a,b])=>{c.save();c.translate(w/2,h/2);c.scale(a,b);c.lineWidth=8;c.beginPath();c.moveTo(8,-4);c.bezierCurveTo(26,-60,104,-34,98,-84);c.stroke();c.beginPath();c.arc(74,-86,24,0,PI*1.65);c.stroke();c.beginPath();c.arc(76,-90,9,0,PI*2);c.stroke();c.restore();});
 for(let i=0;i<4;i++){c.beginPath();c.arc(32+i*64,35,15,0,PI*2);c.stroke();c.beginPath();c.arc(32+i*64,h-35,15,0,PI*2);c.stroke();}c.fillStyle='#3a322a';c.beginPath();c.arc(w/2,h/2,14,0,PI*2);c.fill();});t.wrapS=T.RepeatWrapping;return _grP=new T.MeshStandardMaterial({map:t,alphaTest:.35,side:DS,roughness:.5,metalness:.35});}
/* grade corrida entre o piso e o corrimão; segs: [x,y,z,x,y,z] na linha do piso */
function grilleRun(g,segs,m,y0,y1){const P=[],U=[],I=[];segs.forEach(q=>{const a=V(q[0],q[1],q[2]),b=V(q[3],q[4],q[5]),u=a.distanceTo(b)/.55,k=P.length/3;P.push(a.x,a.y+y0,a.z,b.x,b.y+y0,b.z,b.x,b.y+y1,b.z,a.x,a.y+y1,a.z);U.push(0,0,u,0,u,1,0,1);I.push(k,k+1,k+2,k,k+2,k+3);});const o=new T.BufferGeometry();o.setAttribute('position',new T.Float32BufferAttribute(P,3));o.setAttribute('uv',new T.Float32BufferAttribute(U,2));o.setIndex(I);o.computeVertexNormals();const r=new T.Mesh(o,m||grillePlain());g.add(r);return r;}
/* pilar de escada: fuste com almofadas, base, capitel e remate torneado, em lista de peças para fnMerge */
function newelL(L,x,y,z,c,h){h=h||1.12;const d=fnDark(c,.78);L.push([fnB(.135,h,.135),c,x,y+h/2,z],[fnB(.17,.12,.17),d,x,y+.06,z],[fnB(.155,.03,.155),d,x,y+.135,z],[fnB(.18,.035,.18),d,x,y+h,z],[fnB(.15,.03,.15),c,x,y+h+.03,z],[fnC(.03,.055,.05,16),d,x,y+h+.07,z],[new T.SphereGeometry(.062,18,12),c,x,y+h+.145,z],[fnC(.006,.02,.03,10),d,x,y+h+.215,z]);[-1,1].forEach(s=>L.push([fnB(.075,h-.42,.012),d,x,y+h/2+.02,z+s*.066],[fnB(.012,h-.42,.075),d,x+s*.066,y+h/2+.02,z]));}
let _grM=null;function grilleMat(){if(_grM)return _grM;const t=ctex(256,384,(c,w,h)=>{c.clearRect(0,0,w,h);const iron='#1f1b17',gold='#c9a24a';c.lineCap='round';
 c.strokeStyle=iron;c.lineWidth=14;c.strokeRect(7,7,w-14,h-14);c.lineWidth=9;
 const S=(x,y,r,a0,a1,cw)=>{c.beginPath();c.arc(x,y,r,a0,a1,cw);c.stroke();};
 /* volutas em C espelhadas, em cima e embaixo, e eixo central */
 [[1,1],[-1,1],[1,-1],[-1,-1]].forEach(([sx,sy])=>{c.save();c.translate(w/2,h/2);c.scale(sx,sy);c.strokeStyle=iron;c.lineWidth=9;
  c.beginPath();c.moveTo(0,-20);c.bezierCurveTo(10,-80,90,-60,95,-120);c.stroke();S(70,-132,26,0,PI*1.6,false);S(70,-132,10,0,PI*2,false);
  c.beginPath();c.moveTo(18,0);c.bezierCurveTo(60,10,105,-10,104,-50);c.stroke();S(86,-52,18,PI*.1,PI*1.5,true);c.restore();});
 c.beginPath();c.moveTo(w/2,14);c.lineTo(w/2,h-14);c.stroke();
 /* medalhão oval e rosetas douradas */
 c.lineWidth=8;c.beginPath();c.ellipse(w/2,h/2,34,46,0,0,PI*2);c.stroke();c.fillStyle=gold;c.beginPath();c.ellipse(w/2,h/2,18,26,0,0,PI*2);c.fill();
 [[w/2,40],[w/2,h-40],[40,h/2],[w-40,h/2]].forEach(p=>{c.beginPath();c.arc(p[0],p[1],9,0,PI*2);c.fill();});});
 t.wrapS=T.RepeatWrapping;t.anisotropy=4;_grM=new T.MeshStandardMaterial({map:t,alphaTest:.45,transparent:false,side:DS,metalness:.55,roughness:.45});return _grM;}
function teleg(x,z,g,key){const t=part(G(),'telegrafoP');lathe([[.26,0],[.12,.12],[.09,.95],[.17,1.05],[0,1.05]],mBrass,x,0,z,t,12);const dm=M(0xffffff,{map:dialTex()});cyl(.3,.3,.2,dm,x,1.3,z,t,'z',24);const h=G();h.position.set(x,1.3,z);box(.04,.5,.04,mBrass,0,.25,.13,h);sph(.05,M(0x3a2414),0,.52,.13,h);box(.04,.5,.04,mBrass,0,.25,-.13,h);t.add(h);g.add(t);(g.userData.handles=g.userData.handles||[]).push(h);}

/* ===== Querubim da Grande Escadaria: malha do modelo enviado pelo autor (anjo alado com lâmpada), carregada sob demanda ===== */
const QB={state:0,q:[],gltf:null};
function stB64(s){const b=atob(s),u=new Uint8Array(b.length);for(let i=0;i<b.length;i++)u[i]=b.charCodeAt(i);return u;}
function querubimLoad(cb){if(QB.state===2){cb(QB.gltf);return;}if(QB.state===3){cb(null);return;}QB.q.push(cb);if(QB.state===1)return;QB.state=1;
 const done=o=>{QB.state=o?2:3;QB.gltf=o;const q=QB.q;QB.q=[];q.forEach(f=>f(o));};
 if(!T.GLTFLoader||typeof MeshoptDecoder==='undefined'){done(null);return;}
 const sc=document.createElement('script');sc.src='assets/models/querubim_glb.js';sc.async=true;sc.onerror=()=>done(null);
 sc.onload=()=>{try{const u=stB64(window.QUERUBIM_B64);window.QUERUBIM_B64=null;const L=new T.GLTFLoader();L.setMeshoptDecoder(MeshoptDecoder);L.parse(u.buffer,'',gl=>done(gl.scene),()=>done(null));}catch(e){done(null);}};
 document.head.appendChild(sc);}
/* piso caminhável: degraus reais (altura em patamares, sem rampas). Escada central: 9 degraus de .5 m e .178 m; lances laterais: 9 degraus do patamar até o nível superior */
/* degraus de baixo em leque: meia-largura, avanço da frente abaulada e recuo das quinas de cada um dos quatro primeiros */
/* a Grande Escadaria é uma só, do convés D ao A: a mesma planta em todos os andares. Medidas a partir da ponta de ré dos lances, para vante:
   r passo do degrau; n degraus; d1 fim dos lances e começo do patamar; d2 parede de vante; dc até onde vai o piso debaixo do lance central; c meia largura do lance central; s0 e s1 lances laterais */
const GE={r:.5,n:9,d1:4.5,d2:6.5,dc:2,c:2.5,s0:2.96,s1:4.28,zm:3.62};
/* pisos da escada do convés de baixo, vistos do de cima (y 0 = piso daqui): os dois lances laterais, o patamar e o lance central. x0 = ponta de ré; q = sentido da proa na sala; H = altura até o convés de baixo */
function geLances(x0,q,H,y0){const R=(a,b,z0,z1,f)=>[Math.min(x0+q*a,x0+q*b),Math.max(x0+q*a,x0+q*b),z0,z1,f],u=H/2/GE.n,D=p=>(p.x-x0)*q,lim=k=>Math.max(1,Math.min(GE.n,k)),lat=p=>y0+H/2+u*lim(Math.floor((GE.d1-D(p))/GE.r)+1),cen=p=>y0+u*lim(Math.floor(D(p)/GE.r)+1),m=.19;return[Object.assign(R(0,GE.d1,-GE.c+.2,GE.c-.2,cen),{up:1}),R(GE.d1-.02,GE.d2-.3,-GE.s1+.2,GE.s1-.2,y0+H/2),Object.assign(R(0,GE.d1,GE.s0+m,GE.s1-m,lat),{up:1}),Object.assign(R(0,GE.d1,-GE.s1+m,-GE.s0-m,lat),{up:1})];}
const geDesce=(x0,q,H)=>geLances(x0,q,H,-H);
const ST_HW=[2.9,2.8,2.68,2.58],ST_BOW=[.42,.31,.2,.1],ST_C=.2;
const stFront=(i,z)=>{const hw=i<4?ST_HW[i]:2.5,x0=1-i*.5;if(i>=4)return Math.abs(z)<=2.5?x0:-1e9;if(Math.abs(z)>hw)return -1e9;const t=Math.asin(Math.min(1,Math.abs(z)/hw));return x0-ST_C+(ST_BOW[i]+ST_C)*Math.cos(t);};
const stCen=p=>{let k=-1;for(let i=0;i<9;i++)if(p.x<=stFront(i,p.z))k=i;return k<0?NaN:(k+1)*.178;};
const stSide=p=>{const k=Math.floor((p.x+3.5)/.5);return k<0?NaN:1.6+Math.min(9,k+1)*.178;};

function woodGrainT(base,rx,ry){return ctex(256,256,(c,w,h)=>{c.fillStyle=base;c.fillRect(0,0,w,h);for(let i=0;i<150;i++){const x=Math.random()*w,l=.5+Math.random()*2.4,a=Math.random()*.11;c.fillStyle=(Math.random()<.5?'rgba(40,20,6,':'rgba(235,190,120,')+a+')';c.fillRect(x,0,l,h);}
  for(let k=0;k<7;k++){const x=Math.random()*w,y=Math.random()*h;c.strokeStyle='rgba(50,25,8,.22)';c.lineWidth=1;for(let r=2;r<14;r+=3){c.beginPath();c.ellipse(x,y,r*.7,r*2.8,0,0,7);c.stroke();}}},rx,ry);}
/* textura "triplanar": projeta a madeira pelas coordenadas do mundo, sem depender de UV (vale para qualquer caixa/degrau) */
function triMat(map,sc,o){const m=new T.MeshStandardMaterial(Object.assign({map:map},o||{}));
 m.onBeforeCompile=sh=>{sh.vertexShader=sh.vertexShader.replace('void main() {','varying vec3 vOP;varying vec3 vON;void main() {vOP=(modelMatrix*vec4(position,1.)).xyz;vON=normalize(mat3(modelMatrix)*normal);');sh.fragmentShader=sh.fragmentShader.replace('void main() {','varying vec3 vOP;varying vec3 vON;void main() {')
  .replace('#include <map_fragment>','vec3 an=pow(abs(normalize(vON)),vec3(6.));an/=(an.x+an.y+an.z+1e-4);vec4 tc=texture2D(map,vOP.zy*'+sc.toFixed(3)+')*an.x+texture2D(map,vec2(vOP.x,vOP.z)*'+sc.toFixed(3)+')*an.y+texture2D(map,vOP.xy*'+sc.toFixed(3)+')*an.z;diffuseColor*=tc;');};
 m.customProgramCacheKey=()=>'tri'+sc;return m;}
/* painel do relógio: baixo-relevo em madeira (duas figuras aladas ladeando o relógio, arco, grinaldas), desenhado por código */
/* mapa normal a partir da luminância de uma textura de tela (relevo raso: claro = saliente) */
function clkNormal(t,str){const src=t.image,w=src.width,h=src.height,d=src.getContext('2d').getImageData(0,0,w,h).data,H=new Float32Array(w*h);
 for(let i=0;i<w*h;i++)H[i]=(d[i*4]*.3+d[i*4+1]*.59+d[i*4+2]*.11)/255;
 const cv=document.createElement('canvas');cv.width=w;cv.height=h;const cx=cv.getContext('2d'),o=cx.createImageData(w,h),q=o.data,at=(x,y)=>H[((y+h)%h)*w+((x+w)%w)];
 for(let y=0;y<h;y++)for(let x=0;x<w;x++){const dx=(at(x+1,y)-at(x-1,y))*str,dy=(at(x,y+1)-at(x,y-1))*str,l=Math.hypot(dx,dy,1),k=(y*w+x)*4;q[k]=(-dx/l*.5+.5)*255;q[k+1]=(dy/l*.5+.5)*255;q[k+2]=(1/l*.5+.5)*255;q[k+3]=255;}
 cx.putImageData(o,0,0);const n=new T.CanvasTexture(cv);n.wrapS=t.wrapS;n.wrapT=t.wrapT;n.repeat.copy(t.repeat);return n;}
function clockPanelT(){return ctex(512,832,(c,w,h)=>{
 const g=c.createLinearGradient(0,0,w,0);g.addColorStop(0,'#8a5427');g.addColorStop(.5,'#b57a3c');g.addColorStop(1,'#8a5427');c.fillStyle=g;c.fillRect(0,0,w,h);
 for(let i=0;i<500;i++){c.fillStyle=(Math.random()<.5?'rgba(45,22,6,':'rgba(240,195,125,')+(Math.random()*.14)+')';c.fillRect(Math.random()*w,0,.6+Math.random()*1.6,h);}
 const sh=(a,b)=>{c.save();a();c.restore();};
 /* arco e moldura */
 c.strokeStyle='#4a2810';c.lineWidth=10;c.beginPath();c.moveTo(34,810);c.lineTo(34,260);c.arc(256,260,222,PI,0);c.lineTo(478,810);c.stroke();
 c.strokeStyle='#d6a45e';c.lineWidth=3;c.beginPath();c.moveTo(46,800);c.lineTo(46,262);c.arc(256,262,210,PI,0);c.lineTo(466,800);c.stroke();
 /* frontão com volutas */
 c.fillStyle='#6e4020';c.beginPath();c.ellipse(256,140,150,70,0,PI,0);c.fill();
 for(let i=0;i<11;i++){const a=PI+(i+.5)*PI/11;c.strokeStyle='rgba(240,200,130,.55)';c.lineWidth=3;c.beginPath();c.moveTo(256+40*Math.cos(a),140+20*Math.sin(a));c.quadraticCurveTo(256+110*Math.cos(a+.2),140+50*Math.sin(a+.2),256+145*Math.cos(a),140+68*Math.sin(a));c.stroke();}
 c.fillStyle='rgba(30,14,4,.45)';c.beginPath();c.arc(256,128,22,0,7);c.fill();c.strokeStyle='#e0b472';c.lineWidth=2;c.beginPath();c.arc(256,128,22,0,7);c.stroke();
 /* cornija com dentículos */
 c.fillStyle='#5a3418';c.fillRect(60,214,392,26);for(let x=66;x<446;x+=14){c.fillStyle='#d6a45e';c.fillRect(x,218,8,10);}
 /* moldura interna */
 c.fillStyle='#4a2810';c.fillRect(110,250,292,430);c.fillStyle='#a56c34';c.fillRect(120,260,272,410);
 /* figuras aladas */
 const fig=(cx,dir)=>{c.save();c.translate(cx,0);c.scale(dir,1);
  c.fillStyle='rgba(245,205,140,.55)';c.beginPath();c.moveTo(26,420);c.bezierCurveTo(70,320,96,290,70,262);c.bezierCurveTo(112,300,102,380,64,440);c.fill();/* asa */
  c.fillStyle='#8a5428';c.beginPath();c.ellipse(0,330,19,25,0,0,7);c.fill();/* cabeça */
  c.fillStyle='#7a4a22';c.beginPath();c.moveTo(-26,352);c.bezierCurveTo(-34,440,-40,540,-30,636);c.lineTo(46,636);c.bezierCurveTo(52,540,44,430,26,352);c.closePath();c.fill();/* túnica */
  c.strokeStyle='rgba(30,14,4,.55)';c.lineWidth=2;for(let k=-20;k<=36;k+=11){c.beginPath();c.moveTo(k,372);c.bezierCurveTo(k-6,470,k-10,560,k-4,632);c.stroke();}
  c.strokeStyle='rgba(250,215,150,.6)';c.lineWidth=2;for(let k=-14;k<=40;k+=11){c.beginPath();c.moveTo(k,372);c.bezierCurveTo(k-4,470,k-8,560,k-2,632);c.stroke();}
  c.strokeStyle='#7a4a22';c.lineWidth=14;c.lineCap='round';c.beginPath();c.moveTo(-8,400);c.quadraticCurveTo(-40,360,-52,300);c.stroke();/* braço erguido */
  c.restore();};
 /* as figuras ficam só no relevo em volume (abaixo); aqui, o fundo rebaixado do painel com veios */
 c.fillStyle='rgba(60,32,12,.18)';c.fillRect(124,264,264,402);
 /* palma no alto e coroa embaixo */
 c.strokeStyle='#e0b472';c.lineWidth=3;c.beginPath();c.moveTo(150,290);c.quadraticCurveTo(256,250,360,290);c.stroke();for(let i=0;i<9;i++){const x=170+i*20;c.beginPath();c.moveTo(x,282-Math.sin(i/8*PI)*18);c.lineTo(x-6,300-Math.sin(i/8*PI)*18);c.stroke();}
 /* coroa de louros ao pé do pedestal, como na foto de 1911 */
 for(let i=0;i<16;i++){const a=i/16*PI*2;c.fillStyle=i%2?'#7a4a22':'#9a6330';c.beginPath();c.ellipse(318+30*Math.cos(a),628+18*Math.sin(a),9,4,a+PI/2,0,7);c.fill();}
 /* pedestal do relógio */
 c.fillStyle='#6e4020';c.fillRect(236,470,40,150);c.fillStyle='#d6a45e';c.fillRect(226,612,60,12);
 /* grinaldas laterais */
 [70,442].forEach(x=>{for(let y=270;y<800;y+=26){c.fillStyle=(y/26|0)%2?'#9a6330':'#6a3e1a';c.beginPath();c.ellipse(x,y,9,15,0,0,7);c.fill();}});
 /* embasamento almofadado */
 c.fillStyle='#4a2810';c.fillRect(30,690,452,120);c.fillStyle='#9a6330';c.fillRect(54,708,404,84);c.strokeStyle='#d6a45e';c.lineWidth=2;c.strokeRect(54,708,404,84);
 /* iluminação do relevo */
 const l=c.createLinearGradient(0,0,w,h);l.addColorStop(0,'rgba(255,230,170,.16)');l.addColorStop(1,'rgba(0,0,0,.28)');c.fillStyle=l;c.fillRect(0,0,w,h);});}
/* relevo do painel do relógio em coordenadas do painel (x ao longo da parede, y como no cenário da escadaria, z para fora).
   Com panel=true inclui também o painel desenhado e o mostrador, para cópias em escala (vista a partir do lance inferior). */
let _clkPT=null;
/* painel "Honour and Glory Crowning Time": uma placa plana de carvalho com mapa normal do entalhe (figuras, grinaldas, moldura e mostrador),
   em vez de figuras modeladas em 3D; o mostrador de verdade, com a hora corrente, fica sobre o mostrador entalhado. O relevo é aparente (luz), não geometria. */
let _clkNM=null;const CLKW=2.3;
function clkRelief(){const cg=G();
 if(!_clkNM){/* a cor do carvalho recebe o sombreado tirado do próprio mapa normal (luz de cima à esquerda e cavidades escuras),
   para o entalhe aparecer mesmo sob a luz difusa da escadaria; o mapa normal continua reagindo às luzes da cena */
  const cv=document.createElement('canvas');cv.width=750;cv.height=1000;const t=new T.CanvasTexture(cv);t.encoding=T.sRGBEncoding;
  {const c=cv.getContext('2d');c.fillStyle='#54341a';c.fillRect(0,0,750,1000);}
  const n=new T.TextureLoader().load('assets/images/art/relogio-escadaria-normal.jpg',tx=>{const c=cv.getContext('2d');c.drawImage(tx.image,0,0,750,1000);const im=c.getImageData(0,0,750,1000),d=im.data;
   /* veio de carvalho: fibras verticais finas de larguras desiguais, que ondulam pouco ao longo da altura (antes havia um padrão ondulado que lembrava tecido) */
   const G1=new Float32Array(1600),rn=(q=>()=>(q=(q*16807)%2147483647)/2147483647)(1911);let gv=0;for(let i=0;i<1600;i++){gv=gv*.62+(rn()-.5)*.5;G1[i]=gv;}for(let k=0;k<70;k++){const p=(rn()*1590)|0,w=1+((rn()*3)|0);for(let j=0;j<w;j++)G1[p+j]-=.42;}
   const Lx=-.38,Ly=.6,Lz=.70;for(let i=0;i<d.length;i+=4){const nx=d[i]/127.5-1,ny=d[i+1]/127.5-1,nz=d[i+2]/127.5-1,p=(i/4)%750,q=(i/4/750)|0,u=p*2+9*Math.sin(q*.006+p*.004)+3*Math.sin(q*.021),
    g=1+.17*G1[Math.max(0,Math.min(1599,u|0))]+.035*Math.sin(p*.021+Math.sin(q*.004)*2),l=.46+.8*(nx*Lx+ny*Ly+nz*Lz),sh=Math.max(.2,Math.min(1.35,l))*(.5+.5*Math.max(0,nz))*g,hi=Math.max(0,l-1.02)*70;
    d[i]=Math.min(255,104*sh+hi);d[i+1]=Math.min(255,64*sh+hi*.78);d[i+2]=Math.min(255,31*sh+hi*.5);}c.putImageData(im,0,0);t.needsUpdate=true;});
  _clkNM={n,t};}
 const W=CLKW,H=W*4/3,yb=1.86,pn=new T.Mesh(new T.PlaneGeometry(W,H),new T.MeshStandardMaterial({map:_clkNM.t,normalMap:_clkNM.n,normalScale:new T.Vector2(1.1,1.1),roughness:.46,metalness:.02}));pn.position.set(0,yb+H/2,.03);cg.add(pn);
 const cf=new T.Mesh(new T.CircleGeometry(.27*W/3.15,40),new T.MeshStandardMaterial({map:clockFace(),roughness:.35,emissive:0x2a2418,emissiveMap:CLK.tex,emissiveIntensity:.5}));cf.position.set(0,yb+H*(1-.4375),.045);cg.add(cf);npClockArch(cg,W,H,yb);
 return cg;}
/* mostrador do relógio: usa a hora do navegador do visitante, atualizado a cada segundo */
const CLK={cv:null,tex:null,ctx:null};
function clockFace(){if(CLK.tex)return CLK.tex;const cv=document.createElement('canvas');cv.width=cv.height=256;CLK.cv=cv;CLK.ctx=cv.getContext('2d');CLK.tex=new T.CanvasTexture(cv);CLK.tex.encoding=T.sRGBEncoding;clockDraw();setInterval(clockDraw,1000);return CLK.tex;}
function clockDraw(){const c=CLK.ctx,w=256,d=new Date(),sec=d.getSeconds()+d.getMilliseconds()/1000,mi=d.getMinutes()+sec/60,hr=(d.getHours()%12)+mi/60;
 c.clearRect(0,0,w,w);let g=c.createRadialGradient(128,128,90,128,128,126);g.addColorStop(0,'#d9b25c');g.addColorStop(1,'#8f6a22');c.fillStyle=g;c.beginPath();c.arc(128,128,126,0,7);c.fill();
 c.fillStyle='#f4efdd';c.beginPath();c.arc(128,128,106,0,7);c.fill();c.strokeStyle='#5a4018';c.lineWidth=3;c.beginPath();c.arc(128,128,106,0,7);c.stroke();
 const R=['XII','I','II','III','IIII','V','VI','VII','VIII','IX','X','XI'];c.fillStyle='#1c1810';c.font='bold 21px serif';c.textAlign='center';c.textBaseline='middle';
 for(let i=0;i<12;i++){const a=i*PI/6-PI/2;c.save();c.translate(128+80*Math.cos(a),128+80*Math.sin(a));c.rotate(a+PI/2);c.fillText(R[i],0,0);c.restore();}
 for(let i=0;i<60;i++){const a=i*PI/30,l=i%5?4:9;c.strokeStyle='#2a2216';c.lineWidth=i%5?1:2;c.beginPath();c.moveTo(128+100*Math.cos(a),128+100*Math.sin(a));c.lineTo(128+(100-l)*Math.cos(a),128+(100-l)*Math.sin(a));c.stroke();}
 const hand=(ang,len,wd,col)=>{c.strokeStyle=col;c.lineWidth=wd;c.lineCap='round';c.beginPath();c.moveTo(128-len*.16*Math.sin(ang),128+len*.16*Math.cos(ang));c.lineTo(128+len*Math.sin(ang),128-len*Math.cos(ang));c.stroke();};
 hand(hr*PI/6,56,7,'#1a1409');hand(mi*PI/30,82,5,'#1a1409');c.fillStyle='#1a1409';c.beginPath();c.arc(128,128,6,0,7);c.fill();CLK.tex.needsUpdate=true;}


const oakH=panelTex('#5e381a','#2e1a0a','#7a4f28'),tileW=ctex(64,64,(c,w,h)=>{c.fillStyle='#f0ece2';c.fillRect(0,0,w,h);c.fillStyle='#161412';c.beginPath();c.moveTo(32,18);c.lineTo(46,32);c.lineTo(32,46);c.lineTo(18,32);c.fill();c.strokeStyle='rgba(60,50,40,.22)';c.strokeRect(0,0,w,h);});
/* roupa de cama: o leito vai de x0 a x1 (cabeceira em x0), largura W centrada em z, topo do estrado em y; cores da coberta e do lençol */
function cabBedding(p,x0,x1,y,z,W,cov,np){const L=x1-x0,cx=(x0+x1)/2,sheet=M(0xf6f3ea,{roughness:.95,side:DS});
 const o={l:L-.03,W:W-.04,h:.17,mc:0xefebe0,cc:cov,fc:0xf6f3ea,xb:L/2-L*.68,drop:.15,np:np||1,ph:.15,pl:.4,pc:0xf6f3ea,s:x0+y,solo:1};
 const bd=new T.Mesh(fnMerge(leiSet(o)),fnMat());bd.position.set(cx,y,z);p.add(bd);
 leiPils(o).forEach(q=>{const a=G(),m=new T.Mesh(q[0],sheet);a.position.set(cx+q[2],y+q[3],z+q[4]);a.rotation.set(0,q[6],q[7]);a.add(m);p.add(a);tqPillow(m);});
 const sh=new T.Mesh(new T.PlaneGeometry(L+.25,W+.25),new T.MeshBasicMaterial({color:0,transparent:true,opacity:.22,depthWrite:false}));sh.rotation.x=-PI/2;sh.position.set(cx,.004,z);p.add(sh);}
const SETS={
escadaria:{n:'Grande Escadaria (1ª classe)',c:[-1,3.4,0],r:26,spawn:[5.4,0,1.2,PI/2+.1],build(g){
 const oak=mT(oakT,1,1),oakS=triMat(woodGrainT('#a4743f',1,1),.55,{roughness:.42,metalness:.04}),tread=triMat(woodGrainT('#b89670',1,1),.7,{roughness:.8,metalness:0}),marble=triMat(woodGrainT('#a4743f',1,1),.55,{roughness:.55,color:0x5a3317}),brs=new T.MeshStandardMaterial({color:0xc9a447,metalness:.85,roughness:.3});/* tons mais escuros do carvalho envernizado (o material triplanar ignora a codificação da textura, então o escurecimento vai pela cor) */oakS.color=new T.Color(0x4c2e16);tread.color=new T.Color(0x5a3317);
 /* piso aberto sobre a mesma escada no convés B (m3zt_comis.js): os dois lances laterais, o patamar e a parte alta do lance central dela */
 const fs_=new T.Shape();fs_.moveTo(-8,-9);fs_.lineTo(8,-9);fs_.lineTo(8,9);fs_.lineTo(-8,9);fs_.lineTo(-8,-9);{const h=new T.Path(),a=GE.s0,b=GE.s1,m=1-GE.dc,e=1-GE.d2;[[1,a],[1,b],[e,b],[e,-b],[1,-b],[1,-a],[m,-a],[m,a],[1,a]].forEach((p,i)=>i?h.lineTo(p[0],p[1]):h.moveTo(p[0],p[1]));fs_.holes.push(h);}
 const f=new T.Mesh(new T.ShapeGeometry(fs_),mT(tileW,1,1));f.material.color=new T.Color(0x958b79);f.material.roughness=.85;f.rotation.x=-PI/2;g.add(f);
 wall(18,6.3,mT(oakH,12,3),8,3.15,0,-PI/2,g);wall(18,6.3,mT(oakH,12,3),-8,3.15,0,PI/2,g);wall(16,6.3,mT(oakH,10,3),0,3.15,9,PI,g);wall(16,6.3,mT(oakH,10,3),0,3.15,-9,0,g);
 const cs=new T.Shape();cs.moveTo(-8,-9);cs.lineTo(8,-9);cs.lineTo(8,9);cs.lineTo(-8,9);cs.lineTo(-8,-9);const hp=new T.Path();hp.absarc(-1,0,4,0,PI*2,true);cs.holes.push(hp);const ce=new T.Mesh(new T.ShapeGeometry(cs,32),M(0xbfae8c,{side:T.BackSide}));ce.rotation.x=-PI/2;ce.position.y=6.3;g.add(ce);
 const dm=part(new T.Mesh(new T.SphereGeometry(4,32,12,0,PI*2,0,PI/2),lzMat(new T.MeshStandardMaterial({map:tx(domeT,2,1),side:DS,emissiveMap:tx(domeT,2,1)}),[0xffffff,0xfff0c8,.45],[0xb8a88c,0xffb868,.24])),'cupula');dm.scale.y=.55;dm.position.set(-1,6.3,0);g.add(dm);

 for(let i=0;i<9;i++){const h=(i+1)*.178;
  if(i<4){/* degrau curvo: perfil em planta extrudado para cima, com bisel arredondando o focinho */const hw=ST_HW[i],x0=1-i*.5,xb=x0-.5-.02,sh=new T.Shape(),N=28;sh.moveTo(xb,-hw);for(let k=0;k<=N;k++){const th=-PI/2+PI*k/N;sh.lineTo(x0-ST_C+(ST_BOW[i]+ST_C)*Math.cos(th),hw*Math.sin(th));}sh.lineTo(xb,hw);sh.lineTo(xb,-hw);
   const eg=new T.ExtrudeGeometry(sh,{depth:h-.03,bevelEnabled:true,bevelThickness:.03,bevelSize:.03,bevelSegments:4,curveSegments:8});eg.rotateX(PI/2);const st=new T.Mesh(eg,tread);st.position.y=h-.03;g.add(st);{const cg2=new T.ExtrudeGeometry(sh,{depth:.012,bevelEnabled:false,curveSegments:8});cg2.rotateX(PI/2);const cp=new T.Mesh(cg2,marble);cp.position.y=h+.012;cp.scale.set(.995,1,.995);g.add(cp);}
   const fr=[];for(let k=0;k<=N;k++){const th=-PI/2+PI*k/N;fr.push(V(x0-ST_C+(ST_BOW[i]+ST_C)*Math.cos(th)-.035,h+.006,hw*Math.sin(th)));}const tb=new T.Mesh(new T.TubeGeometry(new T.CatmullRomCurve3(fr),40,.016,6,false),brs);g.add(tb);}
  else{/* do quinto degrau em diante o lance é oco: por baixo passa a escada do convés B */const e=i<4?h:.24;box(.5,e,5,tread,1-(i+.5)*.5,h-e/2,0,g);box(.5,.014,5.02,marble,1-(i+.5)*.5,h+.007,0,g);box(.05,.022,5.04,brs,1-i*.5-.03,h+.012,0,g);}[-3.6,3.6].forEach(z=>{const y=1.6+h;box(.5,.22,1.8,tread,-3.5+(i+.5)*.5,y-.11,z,g);box(.5,.014,1.82,marble,-3.5+(i+.5)*.5,y+.007,z,g);box(.05,.022,1.84,brs,-3.5+i*.5+.03,y+.012,z,g);});}
 box(2,.2,9,tread,-4.5,1.5,0,g);/* parede de vante, debaixo do patamar */box(.1,1.6,9,oakS,-5.52,.6,0,g);{const a=box(2.66,.05,4.98,oakS,-2.25,.84,0,g);a.rotation.z=-Math.atan2(.178,.5);}[-1,1].forEach(s=>{const st=box(4.9,.5,.1,oakS,-1.25,2.2,s*2.72,g);st.rotation.z=.34;const s2=box(4.9,.5,.1,oakS,-1.25,2.2,s*4.5,g);s2.rotation.z=.34;});
 [[-6.75,0,2.5,18],[6.25,0,3.5,18],[-.5,6.8,10,4.4],[-.5,-6.8,10,4.4],[2.75,3.6,3.5,2],[2.75,-3.6,3.5,2]].forEach(r=>box(r[2],.25,r[3],oakS,r[0],3.075,r[1],g));
 wall(9,6.3,mT(oakH,6,2),-5.49,3.15,0,PI/2,g);
 /* costas da parede do relógio: antes ela só existia de frente, e por trás o painel e o arco pareciam soltos no ar. A mesma madeira almofadada, com rodapé e as duas quinas fechadas */
 {const bk=mT(oakH,6,2);bk.color.setScalar(2.3);/* as luzes do salão ficam do outro lado: cor mais clara, para igualar a parede vizinha */box(.06,6.3,9,bk,-5.53,3.15,0,g);[-1,1].forEach(q=>box(.12,6.3,.07,oakS,-5.52,3.15,q*4.525,g));[0,3.2].forEach(y=>box(.03,.2,9,oakS,-5.572,y+.1,0,g));}
 /* “Honour and Glory Crowning Time”: entalhe em relevo, em carvalho, em volta do relógio, seguindo a foto de William H. Rau a bordo do
    Olympic (junho de 1911). Figuras simplificadas em baixo-relevo (silhuetas extrudadas), pilastras caneluradas e arco moldurado;
    reconstrução aproximada, não cópia da peça original. */
 {const cg=clkRelief();cg.position.set(-5.475,0,0);cg.rotation.y=PI/2;
  cg.traverse(o=>{if(o.isMesh)part(o,'relogio');});g.add(cg);}

 const NW=[[1,0,2.5],[1,0,-2.5],[1.25,0,0]];
 balustrade([[1.25,0,0,-3.5,1.6,0],[1,0,2.5,-3.5,1.6,2.5],[1,0,-2.5,-3.5,1.6,-2.5],[-3.5,1.6,2.72,1,3.2,2.72],[-3.5,1.6,-2.72,1,3.2,-2.72],[-5.5,3.2,4.6,1,3.2,4.6],[-5.5,3.2,-4.6,1,3.2,-4.6],/* mesmo eixo do lance de cima: um pilar só em cada canto */[4.5,3.2,-2.72,4.5,3.2,2.72],[1,3.2,2.72,4.5,3.2,2.72],[1,3.2,-2.72,4.5,3.2,-2.72],/* lado de fora dos lances de cima e do patamar, sobre a viga lateral */[-3.5,1.6,4.46,1,3.2,4.46],[-3.5,1.6,-4.46,1,3.2,-4.46],[-5.42,1.6,4.46,-3.5,1.6,4.46],[-5.42,1.6,-4.46,-3.5,1.6,-4.46]],g,oakS,NW.concat([[1,3.2,4.46],[1,3.2,-4.46],[-5.42,1.6,4.46],[-5.42,1.6,-4.46]]));
 /* pilar quadrado de carvalho com almofadas entalhadas (escuras) e friso dourado, como na foto do Olympic: base, fuste, capitel e tampo */
 if(SETS.escadaria&&SETS.escadaria.surf){const sf=SETS.escadaria.surf,bl=sf.blk=sf.blk||[];if(!bl.some(b=>b[0]===-3.55))bl.push([-3.55,1.5,-.12,.12,-.5,9]);/* a parede do relógio barra o visitante dos dois lados (antes a câmera a atravessava) */if(!bl.some(b=>b[0]===-5.86))bl.push([-5.86,-5.2,-4.72,4.72]);}
 const oakD=M(0x3a2414,{roughness:.6}),gild=new T.MeshStandardMaterial({color:0xb8913c,metalness:.8,roughness:.35});
 NW.forEach(p=>{const n=G();n.position.set(p[0],p[1],p[2]);g.add(n);box(.46,.16,.46,oakS,0,.08,0,n);box(.38,.92,.38,oakS,0,.62,0,n);[[0,.2],[PI/2,.2],[PI,.2],[-PI/2,.2]].forEach(([a])=>{const pn=box(.26,.66,.012,oakD,0,.62,0,n);pn.rotation.y=a;pn.translateZ(.192);const fr=box(.3,.7,.006,gild,0,.62,0,n);fr.rotation.y=a;fr.translateZ(.1915);});
  box(.44,.06,.44,gild,0,1.11,0,n);box(.5,.08,.5,oakS,0,1.18,0,n);if(p[2]!==0){/* pinha entalhada sobre folhas, como nos pilares do Olympic */lathe([[.13,0],[.1,.03],[.06,.05],[.06,.08],[.125,.12],[.14,.19],[.13,.27],[.095,.35],[.045,.41],[0,.43]],oakS,0,1.22,0,n,14);for(let i=0;i<8;i++){const a=i*PI/4,lf=box(.075,.13,.02,gild,Math.sin(a)*.128,1.345,Math.cos(a)*.128,n);lf.rotation.y=a;lf.rotation.x=.12;}for(let r=0;r<3;r++)for(let i=0;i<9;i++){const a=(i+r*.5)*2*PI/9,rr=[.136,.124,.09][r],kb=box(.038,.05,.03,oakS,Math.sin(a)*rr,1.44+r*.068,Math.cos(a)*rr,n);kb.rotation.y=a;kb.rotation.z=PI/4;}}});
 const q=part(G(),'querubim');g.add(q);/* área de toque: a figura é vazada e o dedo acertava a balaustrada atrás */{const h=new T.Mesh(new T.CylinderGeometry(.27,.2,1.25,10),new T.MeshBasicMaterial({visible:false}));h.position.set(1.31,1.8,0);h.userData.noEdge=true;q.add(h);}
 querubimLoad(o=>{if(!o){const bd=sph(.085,M(0x8a6a3a,{metalness:.6,roughness:.4}),1.25,1.3,0,q);bd.scale.set(1,1.7,1);return;}const c=o.clone(true);c.traverse(m=>{if(m.isMesh){const mm=m.material;/* bronze com as texturas do autor: cor, normal e metálico-rugosidade; leve reforço para o salão de luz quente e pouco reflexo */if(mm.map){mm.map.encoding=T.sRGBEncoding;mm.map.anisotropy=4;}mm.color=new T.Color(0xffffff);mm.metalness=.85;mm.roughness=1;if(mm.normalMap)mm.normalScale=new T.Vector2(1.2,-1.2);mm.emissive=new T.Color(0x1a1006);mm.envMapIntensity=1;mm.needsUpdate=true;m.frustumCulled=false;}});const k=new T.Group();k.add(c);k.rotation.y=PI/2;const bb=new T.Box3().setFromObject(c),sc=1.05/(bb.max.y-bb.min.y);c.scale.setScalar(sc);bb.setFromObject(c);
 /* centro da base: vértices dos 6% mais baixos da escultura (sem o braço e a tocha, que puxariam o centro para o lado) */
 {c.updateMatrixWorld(true);const lim=bb.min.y+.06*(bb.max.y-bb.min.y),v=new T.Vector3(),bs=new T.Box3();c.traverse(m=>{if(!m.isMesh)return;const P=m.geometry.attributes.position,a=P.array,dv=!P.normalized?1:a instanceof Int16Array?32767:a instanceof Int8Array?127:a instanceof Uint16Array?65535:a instanceof Uint8Array?255:1;for(let i=0;i<P.count;i++){v.fromBufferAttribute(P,i).multiplyScalar(1/dv).applyMatrix4(m.matrixWorld);if(v.y<=lim)bs.expandByPoint(v);}});
  if(!bs.isEmpty()){const w=Math.max(bs.max.x-bs.min.x,bs.max.z-bs.min.z);if(w>.44){c.scale.multiplyScalar(.44/w);bb.setFromObject(c);bs.min.multiplyScalar(.44/w);bs.max.multiplyScalar(.44/w);}c.position.set(-(bs.min.x+bs.max.x)/2,-bb.min.y,-(bs.min.z+bs.max.z)/2);}else c.position.set(-(bb.min.x+bb.max.x)/2,-bb.min.y,-(bb.min.z+bb.max.z)/2);}
 k.position.set(1.25,1.22,0);q.add(k);
 /* tocha acesa: chama branco-amarelada no ponto mais alto da escultura + luz quente */
 q.updateMatrixWorld(true);const iq=new T.Matrix4().copy(q.matrixWorld).invert(),vv=new T.Vector3();let tip=null;c.updateMatrixWorld(true);c.traverse(m=>{if(m.isMesh&&m.geometry.attributes.position){const P=m.geometry.attributes.position,W=new T.Matrix4().multiplyMatrices(iq,m.matrixWorld);for(let i=0;i<P.count;i++){vv.fromBufferAttribute(P,i);if(P.normalized){const a=P.array,dv=a instanceof Int16Array?32767:a instanceof Int8Array?127:a instanceof Uint16Array?65535:a instanceof Uint8Array?255:1;vv.multiplyScalar(1/dv);}vv.applyMatrix4(W);if(!tip||vv.y>tip.y)tip=vv.clone();}}});
 if(tip){const fl=new T.Mesh(new T.SphereGeometry(.04,12,10),new T.MeshBasicMaterial({color:0xfff1c4}));fl.scale.set(1,1.5,1);fl.position.set(tip.x,tip.y-.1,tip.z);q.add(fl);const cv=document.createElement('canvas');cv.width=cv.height=64;{const x=cv.getContext('2d'),gr=x.createRadialGradient(32,32,0,32,32,32);gr.addColorStop(0,'rgba(255,240,200,.95)');gr.addColorStop(.3,'rgba(255,215,140,.4)');gr.addColorStop(1,'rgba(255,200,110,0)');x.fillStyle=gr;x.fillRect(0,0,64,64);}const hl=new T.Sprite(new T.SpriteMaterial({map:new T.CanvasTexture(cv),transparent:true,depthWrite:false,blending:T.AdditiveBlending}));hl.scale.set(.42,.42,1);hl.position.copy(fl.position);q.add(hl);const pl=new T.PointLight(0xffe2a8,1.3,15,1.5);pl.position.set(tip.x,tip.y+.2,tip.z);q.add(pl);}});
 [[4.5,2.6],[4.5,-2.6],[-5.5,4.6],[-5.5,-4.6],[1,4.6],[1,-4.6]].forEach(p=>{lathe([[.2,0],[.2,.25],[.14,.35],[.13,2.85],[.2,2.98],[.2,3.08]],oakS,p[0],0,p[1],g,14);});
 [-2.4,0,2.4].forEach(z=>{const d=part(new T.Mesh(new T.PlaneGeometry(1.6,2.3),new T.MeshStandardMaterial({color:0x16110d,roughness:.9})),'elevador');d.position.set(-7.96,1.2,z);d.rotation.y=PI/2;g.add(d);});
 {const l=new T.PointLight(0xffe2b4,.95,34,1.4);l.position.set(-1,6.1,0);g.add(l);}},
 surf:[[.98,8,-9,9,0],[-8,1-GE.d2,-9,9,0],[1-GE.d2,1.02,4.54,9,0],[1-GE.d2,1.02,-9,-4.54,0],...geDesce(1,-1,2.9),[-3.5,1.45,-2.92,2.92,stCen],[-5.5,-3.5,-4.5,4.5,1.6],[-3.5,1,2.7,4.5,stSide],[-3.5,1,-4.5,-2.7,stSide],[-8,-5.5,-9,9,3.2],[4.5,8,-9,9,3.2],[-5.5,4.5,4.6,9,3.2],[-5.5,4.5,-9,-4.6,3.2],[1,4.5,2.6,4.6,3.2],[1,4.5,-4.6,-2.6,3.2]]},

ponte:{n:'Ponte de comando',c:[0,1.2,0],r:24,spawn:[-.4,0,5.5,-PI/2],build(g){
 const f=new T.Mesh(new T.PlaneGeometry(11,28),mT(plankT,3,7));f.rotation.x=-PI/2;f.position.x=-.5;g.add(f);const rf=new T.Mesh(new T.PlaneGeometry(11,28),M(0xf2eee2));rf.rotation.x=PI/2;rf.position.set(-.5,2.6,0);g.add(rf);
 box(.12,1.25,28,mWhite,4.9,.62,0,g);for(let z=-13.5;z<=13.5;z+=1.5)cyl(.04,.04,1.35,mWhite,4.9,1.92,z,g);const gl=new T.Mesh(new T.PlaneGeometry(28,1.3),new T.MeshStandardMaterial({color:0x9fc3d6,transparent:true,opacity:.18,side:DS}));gl.position.set(4.9,1.9,0);gl.rotation.y=PI/2;g.add(gl);
 const gm=new T.MeshStandardMaterial({color:0x9fc3d6,transparent:true,opacity:.2,side:DS,depthWrite:false});
 [[2.2,0,.1,6.8],[.5,3.4,3.4,.1],[.5,-3.4,3.4,.1]].forEach(w=>{box(w[2],1,w[3],mT(mahT,3,1),w[0],.5,w[1],g);box(w[2],1.6,w[3],gm,w[0],1.8,w[1],g);});
 box(.1,2.6,9,mT(whiteT,6,2),-1.25,1.3,0,g);box(.1,2.6,9,mT(whiteT,6,2),-5.9,1.3,0,g);[-4.5,4.5].forEach(z=>box(4.6,2.6,.1,mT(whiteT,3,2),-3.6,1.3,z,g));
 teleg(3.7,-7.5,g);teleg(3.7,-4.6,g);teleg(3.7,4.6,g);teleg(3.7,7.5,g);
 const bin=(x,z)=>{const b=part(G(),'bussola');lathe([[.3,0],[.22,.1],[.2,1],[.28,1.1],[.28,1.25],[0,1.25]],M(0x6e2f1c,{roughness:.4}),x,0,z,b,14);const hd=new T.Mesh(new T.SphereGeometry(.26,14,8,0,PI*2,0,PI/2),mBrass);hd.position.set(x,1.25,z);b.add(hd);[-1,1].forEach(s=>sph(.11,M(s>0?0x2a8a3a:0xa02a22),x,1.15,z+s*.42,b));g.add(b);};
 const wheel=(x,z)=>{const w=part(G(),'timao');lathe([[.2,0],[.1,.1],[.08,1],[0,1]],mBrass,x,0,z,w,10);const wg=G();wg.position.set(x-.15,1.1,z);const rim=new T.Mesh(new T.TorusGeometry(.5,.045,8,24),M(0x6e2f1c,{roughness:.4}));rim.rotation.y=PI/2;wg.add(rim);for(let i=0;i<8;i++){const sp=box(.03,1.25,.03,M(0x6e2f1c),0,0,0,wg);sp.rotation.x=i*PI/4;}cyl(.08,.08,.1,mBrass,0,0,0,wg,'x');w.add(wg);g.add(w);(g.userData.wheels=g.userData.wheels||[]).push(wg);};
 bin(3.6,0);wheel(2.9,0);bin(1.5,0);wheel(.6,0);
 const tm=part(G(),'telemotor');lathe([[.22,0],[.16,.2],[.16,.85],[.22,.95],[0,.95]],mBrass,.95,0,0,tm,12);cyl(.1,.1,.2,mBrass,.95,1.05,0,tm);g.add(tm);
 const ph=part(G(),'telefone');[-1.6,-1,1,1.6].forEach(z=>{box(.14,.34,.24,M(0x3a2414),-1.12,1.5,z,ph);cyl(.04,.05,.12,mBrass,-1.02,1.5,z,ph,'x');});g.add(ph);
 const tb=part(G(),'cartas');box(1.5,.06,2.6,M(0x6e2f1c),-3.6,.92,0,tb);const cht=new T.Mesh(new T.PlaneGeometry(2.3,1.3),new T.MeshStandardMaterial({map:chartT}));cht.rotation.x=-PI/2;cht.rotation.z=PI/2;cht.position.set(-3.6,.96,0);tb.add(cht);box(1.4,.9,2.4,M(0x5a2a18),-3.6,.45,0,tb);
 box(.2,.14,.2,M(0x6e2f1c),-3.2,1.03,1,tb);cyl(.07,.07,.02,mBrass,-3.2,1.11,1,tb);rod(V(-3.9,.98,-.6),V(-3.5,.98,-.9),.008,.008,mBrass,tb,5);rod(V(-3.9,.98,-.6),V(-3.6,.98,-.4),.008,.008,mBrass,tb,5);box(.5,.01,.05,M(0x222222),-3.8,.97,.5,tb);g.add(tb);
 const ck=part(cyl(.2,.2,.06,M(0xf3efe2),-5.82,1.9,0,g,'x',18),'relogioN');box(.5,1.6,1.6,M(0x5a2a18),-5.6,.8,3,g);
 [-13.2,13.2].forEach(z=>{box(2.4,1.25,.1,mWhite,3.7,.62,z+(z>0?.75:-.75),g);});lamp(-3.6,2.3,0,g,.7,12);lamp(1,2.3,0,g,.6,12);},
 surf:[[-5.8,4.6,-13.8,13.8,0]]},
radio:{n:'Estação Marconi - sala de operação, sala silenciosa e camarote',c:[0,1.1,0],r:10,spawn:[-.3,0,.9,0],build(g){
 /* Reconstrução aproximada da estação no convés dos Botes (na linha de centro, a ré da chaminé de vante, dentro da casa dos oficiais).
    Três compartimentos lado a lado: camarote dos operadores (oeste, x<-1.8), sala de operação (centro) e sala silenciosa do
    transmissor (leste, x>1.8), forrada para abafar o estalo da centelha. Medidas e disposição plausíveis, não tiradas de planta. */
 const H=2.4,D=3,wd=M(0x6e2f1c,{roughness:.6}),wdD=M(0x4a2c12,{roughness:.6}),cond=M(0x8e8e86,{metalness:.5,roughness:.45}),ebo=M(0x1b1712,{roughness:.35}),marb=M(0xd9d4c4,{roughness:.3});
 const pw=mT(whiteT,1.2,1.4);
 /* forro da sala silenciosa: tábuas pintadas. As fontes dizem que as paredes eram grossas e abafadas, sem descrever o acabamento */
 const qm=(w,h)=>mT(pineT,w/.62,h/1.2);
 const fl=(w,ox)=>{const f=new T.Mesh(new T.PlaneGeometry(w,D),mT(linoT,w,D));f.rotation.x=-PI/2;f.position.set(ox,0,0);g.add(f);const c=new T.Mesh(new T.PlaneGeometry(w,D),M(0xf2eee2));c.rotation.x=PI/2;c.position.set(ox,H,0);g.add(c);};
 fl(2.4,-3);fl(3.6,0);fl(2.6,3.1);
 /* paredes externas (planos voltados para dentro) */
 wall(2.4,H,pw,-3,H/2,-D/2,0,g);wall(2.4,H,pw,-3,H/2,D/2,PI,g);wall(D,H,pw,-4.2,H/2,0,PI/2,g);
 wall(3.6,H,pw,0,H/2,-D/2,0,g);wall(3.6,H,pw,0,H/2,D/2,PI,g);
 wall(2.6,H,qm(2.6,H),3.1,H/2,-D/2,0,g);wall(2.6,H,qm(2.6,H),3.1,H/2,D/2,PI,g);wall(D,H,qm(D,H),4.4,H/2,0,-PI/2,g);
 /* divisórias com vão de porta (z de .55 a 1.25), batentes e porta aberta encostada */
 [-1.8,1.8].forEach(x=>{const seg=(z0,z1,y0,y1)=>box(.08,y1-y0,z1-z0,pw,x,(y0+y1)/2,(z0+z1)/2,g);seg(-D/2,.55,0,H);seg(1.25,D/2,0,H);seg(.55,1.25,2.02,H);
  [.55,1.25].forEach(z=>box(.12,2.05,.05,wd,x,1.02,z,g));box(.12,.06,.76,wd,x,2.05,.9,g);/* folha de quatro almofadas, aberta e encostada na divisória */{const q=x+(x<0?-.075:.075),L=[[fnB(.036,2,.68),0x55301a,q,1,.2]];[-1,1].forEach(f=>{[[1.45,.92],[.52,.76]].forEach(p=>[-.155,.155].forEach(o=>L.push([fnB(.008,p[1],.22),0x6a3d22,q+f*.019,p[0],.2+o],[fnB(.01,p[1]-.09,.13),0x5c341c,q+f*.022,p[0],.2+o])));L.push([fnC(.02,.024,.012,18),0xb48f4c,q+f*.025,1.0,-.08,0,0,PI/2],[new T.SphereGeometry(.024,16,12),0xb48f4c,q+f*.055,1.0,-.08]);});[.25,1.0,1.75].forEach(y=>L.push([fnC(.008,.008,.09,10),0xb48f4c,q,y,.545]));rfAdd(g,L,fnMat());}});
 /* lado silencioso da divisória leste: forro acolchoado */
 [[-D/2,.55],[1.25,D/2]].forEach(([z0,z1])=>wall(z1-z0,H,qm(z1-z0,H),1.845,H/2,(z0+z1)/2,PI/2,g));
 /* rodapés e eletrodutos na sala de operação */
 box(3.6,.12,.02,wd,0,.06,-D/2+.01,g);box(3.6,.12,.02,wd,0,.06,D/2-.01,g);
 [2.15,2.25].forEach(y=>box(3.5,.025,.025,cond,0,y,-D/2+.03,g));box(.025,1.3,.025,cond,1.6,1.55,-D/2+.03,g);box(.025,1.3,.025,cond,1.68,1.55,-D/2+.03,g);
 /* ---- sala de operação: mesa de mogno ao longo da antepara, com dois gaveteiros e vão para as pernas ---- */
 (SETS.radio.all=SETS.radio.all||[]).push(g);const mah=M(0x5e2c1a,{roughness:.42}),mahD=M(0x43200f,{roughness:.5}),cop=M(0xb8703f,{metalness:.85,roughness:.3}),galv=M(0x98a1a3,{metalness:.5,roughness:.42}),grn=M(0x2f4538,{metalness:.35,roughness:.45}),porc=M(0xeee9dc,{roughness:.22}),stl=M(0xb9bec1,{metalness:.85,roughness:.26});
 const tor=(r,t,m,x,y,z,p,ax,arc)=>{const o=new T.Mesh(new T.TorusGeometry(r,t,8,arc?18:32,arc||PI*2),m);o.position.set(x,y,z);if(ax==='y')o.rotation.x=PI/2;if(ax==='x')o.rotation.y=PI/2;p.add(o);return o;};
 const tube=(pts,r,m,p)=>{const o=new T.Mesh(new T.TubeGeometry(new T.CatmullRomCurve3(pts.map(q=>V(q[0],q[1],q[2]))),pts.length*8,r,7,false),m);p.add(o);return o;};
 const term=(x,y,z,p)=>{cyl(.009,.011,.02,mBrass,x,y+.01,z,p,null,12);sph(.0085,mBrass,x,y+.026,z,p);};
 /* mostrador: escala desenhada, aro de latão e ponteiro que se move */
 const dialM=new T.MeshStandardMaterial({roughness:.5,map:ctex(128,128,(c,w,h)=>{c.fillStyle='#f3eedd';c.fillRect(0,0,w,h);c.strokeStyle='#2a2620';for(let i=0;i<=30;i++){const a=PI*.8+i/30*PI*1.4,b=i%5?50:45;c.lineWidth=i%5?1.2:2.4;c.beginPath();c.moveTo(64+Math.cos(a)*56,64+Math.sin(a)*56);c.lineTo(64+Math.cos(a)*b,64+Math.sin(a)*b);c.stroke();}c.lineWidth=1;c.beginPath();c.arc(64,64,56,PI*.8,PI*2.2);c.stroke();})});
 const nd=g.userData.needles=[],dial=(r,x,y,z,p,live)=>{cyl(r*1.12,r*1.12,.03,mBrass,x,y,z,p,'z',28);const f=new T.Mesh(new T.CircleGeometry(r,28),dialM);f.position.set(x,y,z+.016);p.add(f);tor(r*1.04,r*.07,mBrass,x,y,z+.016,p);const n=G();n.position.set(x,y,z+.02);n.userData.rot=1;box(r*.03+.0015,r*.8,.002,mDark,0,r*.3,0,n);n.rotation.z=PI*.62;p.add(n);cyl(r*.09,r*.09,.008,mDark,x,y,z+.021,p,'z',10);if(live)nd.push({o:n,v:live});};
 box(2.5,.035,.76,mah,-.25,.8075,-1.115,g);box(2.46,.05,.72,mahD,-.25,.765,-1.12,g);cyl(.0175,.0175,2.5,mah,-.25,.8075,-.735,g,'x',12);
 [-1.22,.72].forEach(x=>{box(.5,.68,.64,mahD,x,.4,-1.13,g);box(.53,.06,.67,mah,x,.03,-1.13,g);[.19,.4,.61].forEach(y=>{box(.44,.175,.015,mah,x,y,-.805,g);[-.1,.1].forEach(o=>sph(.013,mBrass,x+o,y,-.79,g));});});box(1.44,.6,.02,mahD,-.25,.46,-1.42,g);
 /* manipulador: alavanca de latão em mancais, contatos e mola; gira no eixo quando transmite */
 {const k=part(G(),'chaveMorse'),x=-.45,z=-1.0,y=.825;box(.13,.022,.27,mah,x,y+.011,z,k);box(.115,.01,.25,ebo,x,y+.027,z,k);[-.032,.032].forEach(o=>{box(.012,.05,.03,mBrass,x+o,y+.055,z,k);sph(.007,mBrass,x+o*1.35,y+.066,z,k);});
  const L=G();L.position.set(x,y+.066,z);L.userData.rot=1;k.add(L);cyl(.006,.006,.075,stl,0,0,0,L,'x',10);box(.018,.012,.235,mBrass,0,0,.0,L);cyl(.006,.006,.028,mBrass,0,.0,-.095,L,null,10);cyl(.012,.012,.006,mBrass,0,.014,-.095,L,null,14);cyl(.007,.007,.022,mBrass,0,-.012,.05,L,null,10);
  cyl(.005,.005,.02,mBrass,0,.012,.1,L,null,8);cyl(.026,.022,.008,ebo,0,.022,.1,L,null,22);sph(.017,ebo,0,.036,.1,L).scale.y=.8;
  cyl(.009,.011,.018,mBrass,x,y+.041,z+.05,k,null,12);{const P=[];for(let i=0;i<=40;i++){const a=i/40*PI*10;P.push([x+Math.cos(a)*.007,y+.034+i/40*.026,z+.028+Math.sin(a)*.007]);}tube(P,.0012,stl,k);}
  [-.042,.042].forEach(o=>term(x+o,y+.032,z-.11,k));g.add(k);g.userData.key=L;}
 /* sintonizador múltiplo (caixa de mogno, tampo de ebonite, dois mostradores na face e três manípulos em cima) e detector magnético (fita de fio de ferro que corre
    sem parar em duas polias, movida a corda, diante dos ímãs) */
 {const rc=part(G(),'receptor'),x=.2,z=-1.2,y=.825;box(.5,.2,.3,mah,x,y+.11,z,rc);box(.53,.02,.33,mahD,x,y+.01,z,rc);box(.52,.014,.32,ebo,x,y+.217,z,rc);box(.44,.15,.006,ebo,x,y+.115,z+.152,rc);[-.115,.115].forEach(o=>dial(.055,x+o,y+.12,z+.16,rc));
  [-.165,0,.165].forEach((o,i)=>{const cx=x+o,cy=y+.224;for(let j=0;j<11;j++){const a=-PI*.75+j/10*PI*1.5;cyl(.005,.005,.006,mBrass,cx+Math.sin(a)*.05,cy+.003,z+.02-Math.cos(a)*.05,rc,null,8);}cyl(.012,.014,.014,mBrass,cx,cy+.007,z+.02,rc,null,14);const h=G();h.position.set(cx,cy+.017,z+.02);h.rotation.y=[.7,-.4,1.3][i];rc.add(h);box(.011,.005,.062,mBrass,0,0,-.022,h);cyl(.017,.02,.022,ebo,0,.012,0,h,null,18);});
  [-.2,-.12,.12,.2].forEach(o=>term(x+o,y+.224,z-.12,rc));
  const X=.725,W=.52;box(W,.13,.28,mah,X,y+.075,z,rc);box(W+.03,.02,.31,mahD,X,y+.01,z,rc);box(W+.02,.012,.3,mahD,X,y+.146,z,rc);const top=y+.152,mg=g.userData.mag=[];
  [-.17,.17].forEach(o=>{const d=G();d.position.set(X+o,top+.024,z);d.userData.rot=1;rc.add(d);const w=M(0x7a4a28,{roughness:.5});cyl(.084,.084,.012,w,0,.007,0,d,null,36);cyl(.084,.084,.008,w,0,-.012,0,d,null,36);cyl(.077,.077,.026,w,0,0,0,d,null,30);cyl(.014,.014,.012,mBrass,0,.018,0,d,null,14);for(let i=0;i<3;i++){const a=i*PI*2/3;cyl(.0055,.0055,.004,mBrass,Math.cos(a)*.052,.014,Math.sin(a)*.052,d,null,8);}mg.push(d);cyl(.01,.01,.02,mIron,X+o,top+.004,z,rc,null,8);});
  const band=M(0x3f4d3c,{roughness:.8});[-.081,.081].forEach(o=>cyl(.0032,.0032,.34,band,X,top+.022,z+o,rc,'x',8));[[-1,PI/2],[1,-PI/2]].forEach(q=>{const t=new T.Mesh(new T.TorusGeometry(.081,.0032,6,20,PI),band);t.rotation.set(PI/2,0,q[1]);t.position.set(X+q[0]*.17,top+.022,z);rc.add(t);});
  cyl(.017,.017,.05,M(0x2f5a3a,{roughness:.7}),X,top+.022,z+.081,rc,'x',18);[-.027,.027].forEach(o=>cyl(.023,.023,.005,ebo,X+o,top+.022,z+.081,rc,'x',18));
  [-.04,.04].forEach(o=>{const a=tor(.028,.0085,M(0x23262a,{metalness:.6,roughness:.4}),X+o,top+.012,z-.015,rc,'y',PI);a.rotation.set(PI/2,0,PI);[-.028,.028].forEach(k=>cyl(.0085,.0085,.07,k*o>0?stl:M(0x23262a,{metalness:.6,roughness:.4}),X+o+k,top+.012,z+.02,rc,'z',10));});
  cyl(.02,.02,.012,mBrass,X+.16,y+.075,z+.146,rc,'z',18);const wk=G();wk.position.set(X+.16,y+.075,z+.166);wk.userData.rot=1;rc.add(wk);cyl(.006,.006,.03,stl,0,0,0,wk,'z',8);[-1,1].forEach(s=>{const o=cyl(.013,.013,.005,mBrass,s*.015,0,.014,wk,null,16);});g.userData.wind=wk;
  [-.21,-.15].forEach(o=>term(X+o,top,z+.1,rc));tube([[.4,1.06,-1.32],[.47,1.09,-1.33],[.56,1.0,-1.33],[.58,.985,-1.1]],.003,mDark,rc);
  /* comutador de antena (transmitir / receber): duas facas de latão num painel de ardósia */
  const sw=G();sw.position.set(.3,1.55,-D/2+.02);rc.add(sw);const sl8=M(0x34373b,{roughness:.55});box(.36,.42,.025,sl8,0,0,0,sw);[[-.15,-.18],[.15,-.18],[-.15,.18],[.15,.18]].forEach(q=>cyl(.009,.009,.012,mBrass,q[0],q[1],.016,sw,'z',10));
  [-.07,.07].forEach(o=>{[.11,-.11].forEach(q=>{[-.012,.012].forEach(e=>box(.004,.035,.03,mBrass,o+e,q,.028,sw));box(.05,.045,.006,mBrass,o,q,.015,sw);});box(.012,.24,.006,cop,o,0,.036,sw);cyl(.011,.013,.07,ebo,o,.165,.045,sw,null,12);});box(.17,.014,.012,ebo,0,.135,.04,sw);
  tube([[.3,1.76,-1.47],[.3,1.95,-1.47],[.32,2.12,-1.47]],.007,mDark,rc);tube([[.02,1.05,-1.33],[.0,1.2,-1.45],[.12,1.33,-1.47],[.2,1.36,-1.47]],.005,mDark,rc);g.add(rc);}
 /* fones: duas hastes de aço no arco, almofada de couro, cápsulas de metal com tampa de ebonite e cordão até o sintonizador */
 {const hp=part(G(),'fones'),H_=G();H_.position.set(-.98,.852,-.98);H_.rotation.set(-1.12,.25,0,'YXZ');hp.add(H_);[-.008,.008].forEach(o=>{const b=new T.Mesh(new T.TorusGeometry(.088,.0028,6,30,PI),stl);b.scale.y=1.12;b.position.set(0,.028,o);H_.add(b);});{const p=new T.Mesh(new T.TorusGeometry(.088,.008,8,18,PI*.5),M(0x4a2a18,{roughness:.75}));p.scale.set(1,1.12,1.7);p.position.y=.028;p.rotation.z=PI*.25;H_.add(p);}
  [-1,1].forEach(s=>{const c=G();c.position.set(s*.084,0,0);H_.add(c);box(.008,.05,.02,stl,s*.004,.024,0,c);cyl(.033,.033,.02,stl,0,0,0,c,'x',28);cyl(.036,.034,.012,ebo,-s*.014,0,0,c,'x',28);cyl(.012,.012,.004,mDark,-s*.021,0,0,c,'x',14);cyl(.004,.004,.012,mBrass,s*.012,-.02,0,c,'x',8);});
  tube([[-1.06,.85,-.96],[-1.0,.829,-.86],[-.82,.829,-.84],[-.72,.829,-1.0],[-.72,.829,-1.25],[-.4,.829,-1.34],[-.1,.835,-1.33],[.0,1.0,-1.37],[.0,1.055,-1.33]],.0035,M(0x5a4a2c,{roughness:.9}),hp);g.add(hp);}
 /* formulários, espeto de mensagens, lápis e livro de registro */
 const form=new T.MeshStandardMaterial({map:ctex(128,96,(c,w,h)=>{c.fillStyle='#f4efdc';c.fillRect(0,0,w,h);c.fillStyle='#8a3a2a';c.font='bold 11px Georgia';c.fillText('MARCONI',8,16);c.fillStyle='#444';for(let y=28;y<h-6;y+=9)c.fillRect(8,y,w-16,1);})});
 [[-.1,-.85],[.05,-.82]].forEach(p=>{const f=new T.Mesh(new T.PlaneGeometry(.21,.16),form);f.rotation.x=-PI/2;f.rotation.z=p[0]*.8;f.position.set(p[0],.828,p[1]);g.add(f);});
 cyl(.004,.004,.14,mBright,-.85,.89,-1.3,g);cyl(.05,.05,.01,mDark,-.85,.83,-1.3,g);for(let i=0;i<5;i++)box(.13,.003,.1,M(0xf1ebd6),-.85,.84+i*.006,-1.3,g);
 cyl(.004,.004,.15,M(0xc9a23a),.15,.83,-.86,g,'x');box(.26,.04,.34,M(0x2f3f2a),-1.2,.845,-1.25,g);
 /* conjunto de emergência: bobina de indução de 10 polegadas, com as duas hastes e esferas do centelhador, numa mesinha própria. Os acumuladores ficam na sala silenciosa */
 {const e=G(),x=1.34,z=-1.14;g.add(e);box(.56,.035,.5,mah,x,.79,z,e);[[-.24,-.2],[.24,-.2],[-.24,.2],[.24,.2]].forEach(q=>box(.04,.78,.04,mahD,x+q[0],.39,z+q[1],e));box(.48,.02,.42,mahD,x,.22,z,e);
  box(.5,.09,.24,mah,x,.853,z,e);box(.52,.012,.26,mahD,x,.903,z,e);cyl(.062,.062,.3,ebo,x,.985,z,e,'x',28);[-.155,.155].forEach(o=>{cyl(.082,.082,.014,ebo,x+o,.985,z,e,'x',28);box(.02,.06,.05,mahD,x+o,.93,z,e);});for(let i=0;i<9;i++)tor(.0625,.0012,M(0x3a332a),x-.12+i*.03,.985,z,e,'x');
  [-.1,.1].forEach(o=>{cyl(.009,.012,.12,mBrass,x+o,1.1,z,e,null,12);sph(.014,mBrass,x+o,1.165,z,e);cyl(.004,.004,.11,mBrass,x+o*.55,1.165,z,e,'x',8);sph(.011,mBrass,x+(o>0?.022:-.022),1.165,z,e);cyl(.01,.01,.05,ebo,x+o*1.55,1.165,z,e,'x',10);});
  cyl(.013,.013,.05,mBrass,x+.215,.935,z+.05,e,null,12);cyl(.016,.016,.012,mIron,x+.2,.985,z,e,'x',14);[-.18,-.12].forEach(o=>term(x+o,.909,z+.09,e));}
 /* relógio de parede: aro de latão e ponteiros que marcam a hora de verdade */
 {const c=G();c.position.set(-.25,1.86,-D/2+.03);g.add(c);cyl(.165,.175,.05,mah,0,0,0,c,'z',36);tor(.142,.012,mBrass,0,0,.026,c);const f=new T.Mesh(new T.CircleGeometry(.14,36),new T.MeshStandardMaterial({roughness:.5,map:ctex(256,256,(q,w,h)=>{q.fillStyle='#f4efe0';q.fillRect(0,0,w,h);q.fillStyle=q.strokeStyle='#1f1c18';q.textAlign='center';q.textBaseline='middle';q.font='600 25px Georgia';['XII','I','II','III','IV','V','VI','VII','VIII','IX','X','XI'].forEach((s,i)=>{const a=i/12*PI*2;q.save();q.translate(128+Math.sin(a)*88,128-Math.cos(a)*88);q.rotate(a);q.fillText(s,0,0);q.restore();});for(let i=0;i<60;i++){const a=i/60*PI*2;q.lineWidth=i%5?1.5:4;q.beginPath();q.moveTo(128+Math.sin(a)*112,128-Math.cos(a)*112);q.lineTo(128+Math.sin(a)*119,128-Math.cos(a)*119);q.stroke();}})}));f.position.z=.027;c.add(f);
  const hd=(w,l,z)=>{const o=G();o.position.z=z;o.userData.rot=1;box(w,l,.002,mDark,0,l*.42,0,o);c.add(o);return o;};g.userData.clock=[hd(.011,.075,.031),hd(.007,.112,.034)];cyl(.008,.008,.012,mBrass,0,0,.034,c,'z',12);}
 /* cadeiras giratórias: assento redondo, encosto curvo com travessas e pé de ferro de quatro braços */
 [[-.5,-.28,.12],[.42,-.12,-.5]].forEach(p=>{const c=G();c.position.set(p[0],0,p[1]);c.rotation.y=p[2];g.add(c);sitAdd(c,0,0,0,PI,.44,.5);cyl(.205,.195,.035,mah,0,.47,0,c,null,30);cyl(.17,.19,.012,mahD,0,.492,0,c,null,28);cyl(.022,.03,.3,mIron,0,.3,0,c,null,14);cyl(.045,.06,.05,mIron,0,.13,0,c,null,16);for(let i=0;i<4;i++){const a=i*PI/2+PI/4,b=box(.26,.028,.035,mIron,Math.cos(a)*.13,.085,Math.sin(a)*.13,c);b.rotation.set(0,-a,-.28,'YXZ');sph(.022,mIron,Math.cos(a)*.255,.022,Math.sin(a)*.255,c);}
  const bk=new T.Mesh(new T.TorusGeometry(.19,.017,8,22,PI*1.02),mah);bk.rotation.x=PI/2;bk.position.set(0,.8,0);c.add(bk);for(let i=0;i<7;i++){const a=.14*PI+i/6*PI*.72;const q=cyl(.0085,.0085,.3,mah,Math.cos(a)*.187,.645,Math.sin(a)*.187,c,null,8);}});
 /* quadro de avisos na parede sul */
 box(.6,.45,.02,M(0x3d2a17),1.1,1.5,D/2-.02,g);[[.95,1.55],[1.2,1.45]].forEach(p=>{const f=new T.Mesh(new T.PlaneGeometry(.18,.13),form);f.position.set(p[0],p[1],D/2-.035);f.rotation.y=PI;g.add(f);});
 lamp(-.25,H-.05,-.4,g,.7,8);
 /* ---- sala silenciosa ----
    Ordem do conjunto ao longo da antepara, da esquerda para a direita: motor, alternador, centelhador de disco na caixa de teca com tampa de dobradiça,
    e o banco de condensadores em cubas de chapa galvanizada. Acima dele a indutância em espiral, o jigger na parede e a grande caixa da indutância de sintonia
    da antena; sobre o motor e o alternador, os quadros de contínua e de alternada com os reguladores de campo. Ordem descrita por Parks Stephenson a partir do
    naufrágio e da instalação do Olympic (jproc.ca); não existe foto desta sala. Formas e medidas de cada peça são reconstrução */
 {const t=part(G(),'transmissor'),Z=-1.18,Y=.44,teak=M(0x8f5f36,{roughness:.5}),teakD=M(0x6a4324,{roughness:.55});g.add(t);
 box(1.36,.1,.5,mIron,2.5,.05,Z,t);[2.0,3.0].forEach(x=>[-.2,.2].forEach(o=>cyl(.014,.014,.02,stl,x,.11,Z+o,t,null,6)));
 /* carcaças fixas: motor e alternador, com pés, tampas, olhal e caixa de ligação */
 [[2.12,.185,.32],[2.72,.2,.3]].forEach((q,k)=>{const [x,r,l]=q;cyl(r,r,l,grn,x,Y,Z,t,'x',36);[-1,1].forEach(s=>{cyl(r*1.05,r*1.05,.025,grn,x+s*l/2,Y,Z,t,'x',36);cyl(r*.94,r*.6,.05,grn,x+s*(l/2+.035),Y,Z,t,'x',30).scale.y=1;cyl(.045,.045,.07,mBrass,x+s*(l/2+.07),Y,Z,t,'x',18);for(let i=0;i<8;i++){const a=(i+.5)*PI/4;cyl(.008,.008,.012,stl,x+s*(l/2+.017),Y+Math.sin(a)*r*.97,Z+Math.cos(a)*r*.97,t,'x',6);}});
  [-.11,.11].forEach(o=>box(l*.7,.2,.06,grn,x,.19,Z+o*1.2,t));tor(.024,.007,mIron,x,Y+r+.02,Z,t);box(.12,.07,.05,grn,x,Y+.06,Z+r+.01,t);[-.03,.03].forEach(o=>cyl(.006,.006,.03,mBrass,x+o,Y+.08,Z+r+.04,t,'z',8));});
 /* eixo comum: gira o acoplamento, o volante e o disco de 16 pinos */
 const piv=G();piv.position.set(0,Y,Z);piv.rotation.y=PI/2;t.add(piv);const disc=G();disc.userData.rot=1;piv.add(disc);g.userData.disc=disc;const ax=(r,l,m,x,n)=>cyl(r,r,l,m,0,0,x,disc,'z',n||20);
 ax(.018,1.65,stl,2.72);ax(.07,.03,mIron,2.405,28);ax(.07,.03,mIron,2.44,28);for(let i=0;i<6;i++){const a=i*PI/3;cyl(.008,.008,.09,mBrass,Math.cos(a)*.05,Math.sin(a)*.05,2.42,disc,'z',8);}
 const DX=3.36,DR=.2;ax(DR,.022,mBrass,DX,44);ax(DR*.8,.03,M(0x7d5f2c,{metalness:.8,roughness:.35}),DX,40);ax(.045,.06,stl,DX);for(let i=0;i<16;i++){const a=i*PI/8;const p=cyl(.011,.011,.055,cop,Math.cos(a)*(DR+.018),Math.sin(a)*(DR+.018),DX,disc,null,10);p.rotation.z=a+PI/2;}
 /* caixa de teca, com a tampa levantada para trás e a frente rebaixada; dentro, os dois eletrodos fixos reguláveis em pilares de porcelana */
 box(.44,.04,.66,teakD,DX,.12,Z,t);[-.21,.21].forEach(o=>{box(.022,.3,.64,teak,DX+o,.29,Z,t);[-.19,.19].forEach(k=>box(.022,.3,.26,teak,DX+o,.59,Z+k,t));box(.022,.18,.13,teak,DX+o,.65,Z,t);});box(.44,.6,.022,teak,DX,.44,Z-.32,t);box(.44,.2,.022,teak,DX,.24,Z+.32,t);[-.21,.21].forEach(o=>box(.03,.6,.03,teakD,DX+o,.44,Z+.32,t));
 {const ld=G();ld.position.set(DX,.745,Z-.31);ld.rotation.x=-1.75;t.add(ld);box(.46,.03,.64,teak,0,.015,.32,ld);box(.38,.012,.54,M(0x8d8f8c,{metalness:.35,roughness:.6}),0,-.003,.32,ld);[-.15,.15].forEach(o=>cyl(.009,.009,.06,mBrass,DX+o,.745,Z-.315,t,'x',10));}
 [-1,1].forEach(s=>{const z=Z+s*.268;cyl(.024,.03,.2,porc,DX,.24,z,t,null,18);[.18,.23,.28].forEach(y=>tor(.028,.007,porc,DX,y,z,t,'y'));cyl(.016,.016,.12,mBrass,DX,.4,z,t,null,14);cyl(.009,.009,.09,cop,DX,Y,z-s*.0,t,'z',12);cyl(.022,.022,.016,ebo,DX,Y,z+s*.04,t,'z',16);});
 const sp=G();sp.visible=false;t.add(sp);const gm=glow(0xbfe4ff,3);gm.toneMapped=false;[-1,1].forEach(s=>{const o=sph(.012,gm,DX,Y,Z+s*.228,sp);o.scale.set(1,1.3,.8);for(let i=0;i<4;i++){const a=i*PI/2+.4,b=box(.0025,.045,.0025,gm,DX+Math.cos(a)*.012,Y+Math.sin(a)*.016,Z+s*.228,sp);b.rotation.set(a,0,a);}});g.userData.spark=sp;const sl=new T.PointLight(0x9fd8ff,0,5);sl.position.set(DX,.62,Z+.05);t.add(sl);g.userData.sparkL=sl;
 /* condensadores: duas cubas galvanizadas com nervuras, tampa de ebonite, isoladores e barramento de cobre */
 const tub=(x,z,w,h,d)=>{box(w,h,d,galv,x,h/2+.03,z,t);box(w+.03,.025,d+.03,galv,x,h+.03,z,t);box(w-.02,.012,d-.02,ebo,x,h+.047,z,t);[-1,1].forEach(s=>{for(let i=0;i<3;i++)box(.014,h-.06,.012,galv,x+(i-1)*w*.32,h/2+.03,z+s*(d/2+.004),t);tor(.028,.006,mIron,x+s*(w/2+.012),h*.78,z,t,'x');});box(w-.06,.03,d-.06,mIron,x,.015,z,t);},ins=(x,y,z)=>{cyl(.02,.027,.09,porc,x,y+.045,z,t,null,16);[.02,.05].forEach(k=>tor(.024,.006,porc,x,y+k,z,t,'y'));cyl(.007,.007,.04,mBrass,x,y+.105,z,t,null,10);sph(.01,mBrass,x,y+.128,z,t);};
 [3.79,4.18].forEach(x=>{tub(x,Z,.34,.52,.5);[-.13,.13].forEach(o=>ins(x,.575,Z+o));});[-.13,.13].forEach(o=>box(.42,.006,.022,cop,3.985,.7,Z+o,t));
 /* indutância de alta frequência: fita de cobre em espiral plana numa cruzeta de madeira */
 {const c=G();c.position.set(3.98,1.02,-D/2+.07);t.add(c);[0,PI/2].forEach(a=>{const b=box(.5,.035,.02,teakD,0,0,-.02,c);b.rotation.z=a+PI/4;});const P=[];for(let i=0;i<=150;i++){const a=i/150*PI*2*6,r=.055+.155*i/150;P.push(V(Math.cos(a)*r,Math.sin(a)*r,.004));}c.add(new T.Mesh(new T.TubeGeometry(new T.CatmullRomCurve3(P),320,.0055,6,false),cop));cyl(.02,.02,.03,ebo,0,0,.0,c,'z',14);tube([[.055,0,.01],[.09,-.1,.05],[.0,-.24,.03]],.004,cop,c);}
 /* jigger: bobinas de fita de cobre num núcleo de madeira, na parede; caixa grande da indutância de sintonia, no canto de cima, com a descida da antena */
 {const x=3.44,y=1.42,z=-D/2+.17;cyl(.105,.105,.4,teak,x,y,z,t,'x',30);for(let i=0;i<5;i++)tor(.112,.006,cop,x-.15+i*.032,y,z,t,'x');for(let i=0;i<3;i++)cyl(.125,.125,.03,cop,x+.05+i*.045,y,z,t,'x',34);[-.19,.19].forEach(o=>{box(.022,.3,.28,teakD,x+o,y,z-.02,t);});box(.46,.03,.3,teakD,x,y-.165,z-.02,t);
  box(.62,.5,.4,teak,4.05,1.83,-D/2+.21,t);[-.3,.3].forEach(o=>box(.03,.5,.41,teakD,4.05+o,1.83,-D/2+.21,t));[-.24,.24].forEach(o=>box(.62,.03,.41,teakD,4.05,1.83+o,-D/2+.21,t));box(.5,.4,.006,ebo,4.05,1.83,-D/2+.412,t);for(let i=0;i<12;i++){const a=i/12*PI*2;cyl(.009,.009,.014,mBrass,4.05+Math.cos(a)*.13,1.83+Math.sin(a)*.13,-D/2+.42,t,'z',10);}{const h=box(.02,.15,.008,mBrass,4.05,1.83,-D/2+.43,t);h.position.x+=.04;h.position.y+=.05;h.rotation.z=-.68;}cyl(.022,.026,.03,ebo,4.05,1.83,-D/2+.44,t,'z',18);
  ins(4.2,2.08,-D/2+.2);tube([[4.2,2.2,-1.3],[4.2,2.28,-1.3],[4.2,H,-1.3]],.006,cop,t);cyl(.05,.035,.06,porc,4.2,H-.03,-1.3,t,null,18);tube([[3.62,1.42,-1.24],[3.7,1.5,-1.24],[3.72,1.75,-1.26]],.005,cop,t);tube([[3.98,.71,-1.05],[3.9,.86,-1.2],[3.98,.8,-1.4]],.005,cop,t);tube([[3.29,1.3,-1.24],[3.2,1.1,-1.3],[3.55,.95,-1.42],[3.77,1.02,-1.42]],.005,cop,t);
  /* centelhador de terra e lâmpada de sintonia, ao lado do jigger */
  box(.1,.13,.02,ebo,3.12,1.5,-D/2+.012,t);[-.022,.022].forEach(o=>cyl(.02,.02,.014,mBrass,3.12,1.5+o,-D/2+.03,t,null,18));}
 /* quadros de contínua e de alternada em barras de aço: mostradores, chave de faca, lâmpada-piloto; reguladores de campo embaixo */
 const sla=M(0x3a3d41,{roughness:.5});g.userData.pil=[];[2.12,2.68].forEach((x,k)=>{const z=-D/2+.06;[-.16,.16].forEach(o=>box(.03,1.32,.03,stl,x+o,1.36,z-.03,t));box(.46,.62,.025,sla,x,1.66,z,t);[[-.2,-.28],[.2,-.28],[-.2,.28],[.2,.28]].forEach(q=>cyl(.01,.01,.012,mBrass,x+q[0],1.66+q[1],z+.016,t,'z',10));
  [-.11,.11].forEach((o,j)=>dial(.075,x+o,1.77,z+.03,t,.55+.12*((k+j)%2)));{const m=glow(0xffe3b0,.25);g.userData.pil.push(m);cyl(.02,.024,.02,mBrass,x,1.92,z+.025,t,'z',14);sph(.022,m,x,1.92,z+.05,t);}
  [-.05,.05].forEach(o=>{[.05,-.05].forEach(q=>{[-.01,.01].forEach(e=>box(.004,.028,.026,mBrass,x+o+e,1.52+q,z+.026,t));});box(.01,.13,.005,cop,x+o,1.52,z+.032,t);});box(.13,.014,.012,ebo,x,1.592,z+.036,t);cyl(.011,.013,.07,ebo,x,1.62,z+.05,t,'z',12);
  /* regulador de campo: caixa ventilada, anel de contatos e manivela */
  box(.34,.34,.12,mIron,x,1.13,z+.03,t);for(let i=0;i<5;i++)[-1,1].forEach(s=>box(.004,.03,.09,sla,x+s*.171,1.02+i*.055,z+.03,t));cyl(.13,.13,.012,sla,x,1.13,z+.095,t,'z',34);for(let i=0;i<15;i++){const a=PI*.8+i/14*PI*1.4;cyl(.0085,.0085,.012,mBrass,x+Math.cos(a)*.105,1.13-Math.sin(a)*.105,z+.105,t,'z',10);}
  const h=G();h.position.set(x,1.13,z+.112);h.userData.rot=1;t.add(h);box(.016,.12,.006,mBrass,0,.045,0,h);cyl(.018,.018,.014,mBrass,0,0,0,h,'z',14);cyl(.01,.012,.04,ebo,0,.095,.024,h,'z',12);h.rotation.z=k?-.5:.9;tube([[x,.96,z+.03],[x+.02,.82,z+.05],[x+.01,.68,Z+.1]],.009,mDark,t);});
 /* transformador em cuba própria e os oito acumuladores do conjunto de emergência, junto à antepara de vante */
 tub(4.12,-.52,.42,.56,.44);[-.11,.11].forEach(o=>ins(4.02,.615,-.52+o));[-.08,.08].forEach(o=>cyl(.012,.012,.06,mBrass,4.22,.66,-.52+o,t,null,10));tube([[4.02,.74,-.63],[4.0,.82,-.85],[4.18,.71,-1.02]],.006,mDark,t);
 box(.42,.05,.94,teakD,4.13,.06,.32,t);box(.02,.1,.94,teak,3.93,.13,.32,t);[-.14,.8].forEach(z=>box(.42,.1,.02,teak,4.13,.13,z,t));for(let i=0;i<8;i++){const x=4.03+(i%2)*.19,z=-.02+(i>>1)*.225;box(.17,.24,.2,M(0x4b5358,{roughness:.35,metalness:.1}),x,.21,z,t);box(.175,.015,.205,ebo,x,.335,z,t);[-.05,.05].forEach(o=>cyl(.012,.012,.03,M(0x8d9294,{metalness:.5,roughness:.5}),x,.355,z+o,t,null,10));if(i<6)box(.02,.006,.13,M(0x8d9294,{metalness:.5,roughness:.5}),x,.372,z+.112,t);}
 [2.15,2.25].forEach(y=>cyl(.011,.011,2.5,cond,3.08,y,-D/2+.02,t,'x',10));}
 lamp(3.1,H-.05,0,g,.5,7);
 /* ---- camarote dos operadores: beliche, lavatório com espelho, armário, cadeira e uniformes no cabide ---- */
 [.35,1.3].forEach(y=>{{const m=new T.Mesh(fnMerge(leiSet({l:1.86,W:.7,h:.14,mc:0xefebe0,cc:0x46536a,fc:0xf2efe6,xb:-.3,drop:.11,pc:0xf6f3ea,s:y})),fnMat());m.position.set(-3.1,y+.05,-1.07);g.add(m);}box(1.95,.1,.8,wd,-3.1,y,-1.07,g);box(1.95,.18,.03,wd,-3.1,y+.12,-.68,g);});[-4.08,-2.12].forEach(x=>box(.06,1.6,.8,wd,x,.8,-1.07,g));
 box(.5,.85,.45,wd,-3.95,.42,.9,g);box(.52,.03,.47,marb,-3.95,.86,.9,g);cyl(.13,.1,.08,M(0xffffff),-3.95,.92,.9,g);box(.03,.45,.35,M(0xbcd0d8,{metalness:.9,roughness:.1}),-4.17,1.4,.9,g);
 box(.55,1.9,.5,mT(mahT,1,1),-2.4,.95,1.2,g);box(.4,.45,.4,wd,-3.1,.22,.6,g);sitAdd(g,-3.1,0,.6,PI,.42,.45);box(.4,.4,.04,wd,-3.1,.62,.78,g);
 rfAdd(g,npRack([],-3.3,1.8,D/2-.004,PI,.86,[{coat:{t:'farda',c:0x1e2433,s:2}},{hat:'quepe',c:0x171c28,tilt:.08}]),p3Mat());
 lamp(-3,H-.05,.2,g,.45,6);},
 surf:[[-1.55,1.55,-.62,1.25,0],[2.05,3.72,-.58,1.25,0],[-3.95,-2.05,-.55,.6,0],[-3.4,-2.05,.6,.95,0],[-2.1,-1.5,.55,1.25,0],[1.5,2.1,.55,1.25,0]]},
cabines:{n:'Cabines das três classes',c:[0,1,6],r:24,spawn:[1.6,0,0,PI/2],build(g){
 /* 1ª classe (convés B/C) */
 room(5,2.6,4.2,whiteT,carpetT,g,0,0);part(g.children[g.children.length-1],'cab1');
 const c1=part(G(),'cab1');box(2.1,.22,1.55,M(0x6e2f1c),-1.3,.27,-1.2,c1);cabBedding(c1,-2.33,-.27,.38,-1.2,1.5,0xe9e3d2,2);
 [[-2.36,1.3],[-.26,.95]].forEach(([x,hh])=>{[-1,1].forEach(sd=>{cyl(.025,.025,hh,mBrass,x,hh/2,-1.2+sd*.76,c1,null,10);sph(.04,mBrass,x,hh+.02,-1.2+sd*.76,c1);});
  [hh-.06,hh*.55].forEach(y=>cyl(.016,.016,1.52,mBrass,x,y,-1.2,c1,'z',8));for(let i=-3;i<=3;i++)cyl(.01,.01,hh*.45,mBrass,x,hh*.55+hh*.22,-1.2+i*.19,c1,null,6);});
 /* sofá, mesa, guarda-roupa, lavatório, aquecedor e cortinas: módulo 3l */g.add(c1);ceilLamp(.1,2.6,.1,g,.75,9,'tulipa');
 /* 2ª classe */
 room(3,2.4,2.6,pineT,linoT,g,0,7);const c2=part(G(),'cab2');[.45,1.35].forEach(y=>{box(2,.12,.82,M(0x6e2f1c),-.45,y,6.15,c2);cabBedding(c2,-1.4,.5,y+.06,6.15,.76,0x7a2c2c,1);});[-1.42,.52].forEach(x=>box(.06,1.7,.82,M(0x6e2f1c),x,.85,6.15,c2));
 g.add(c2);ceilLamp(.15,2.4,7.2,g,.5,6,'opala');
 /* 3ª classe - cabine de quatro leitos (havia cabines de 2, 4 e 6 leitos; esta é uma configuração entre várias).
    Dois beliches de ferro em “L”: um na antepara norte (ao longo do comprimento) e outro na antepara oeste, deixando livres a área
    junto às portas (leste, para a sala geral; sul, para o corredor da tripulação) e o centro da cabine. Disposição aproximada. */
 room(2.8,2.3,2.2,pine3T,salm3T,g,0,12.5);
 /* beliches, lavatório, ganchos e malas: módulo 3i */lampCage(0,2.285,12.6,g,.55,5);},
 surf:[[-2.3,2.3,-1.9,1.9,0],[-1.3,1.3,5.9,8.1,0],[-.58,1.33,12.24,13.52,0]]},
jantar:{n:'Salões de jantar das três classes',c:[0,1.2,12],r:38,spawn:[5.5,0,0,PI/2],build(g){
 const tabs=(list,w,d,col)=>fnTables(list,g,w,d,col);
 /* 1ª: jacobino branco, mesas pequenas, cadeiras de couro verde, vitrais */
 room(14,3.1,10,whiteT,blueT,g,0,0);part(g.children[g.children.length-5],'jan1');const t1=[],c1=[];for(let x=-5;x<=5;x+=2.5)for(let z=-3.4;z<=3.4;z+=2.27){t1.push([x,z]);c1.push([x-.72,z,0,PI/2],[x+.72,z,0,-PI/2],[x,z-.72,-1],[x,z+.72,1]);}tabs(t1,1.05,1.05,0xfaf8f2);chairs(c1,g,0x2f5a3a);
 [-4.5,-1.5,1.5,4.5].forEach(x=>[-4.96,4.96].forEach(z=>{const w=new T.Mesh(new T.PlaneGeometry(1.3,1.8),leadMat());w.position.set(x,1.7,z);w.rotation.y=z>0?PI:0;g.add(w);}));
 [[-3.7,-1.1],[-3.7,1.1],[3.7,-1.1],[3.7,1.1],[0,-1.1],[0,1.1]].forEach(p=>lathe([[.16,0],[.16,.3],[.1,.4],[.1,2.8],[.17,2.95],[.17,3.1]],mWhite,p[0],0,p[1],g,12));lamp(0,2.8,0,g,1,22);lamp(-5,2.8,0,g,.5,12);lamp(5,2.8,0,g,.5,12);
 /* 2ª: painéis de carvalho, mesas longas, cadeiras giratórias fixas */
 room(12,2.8,8,oakT,linoT,g,0,13);const t2=[],c2=[];[-2.4,0,2.4].forEach(z=>{t2.push([0,13+z]);for(let x=-4;x<=4;x+=.8){c2.push([x,13+z-.65,-1],[x,13+z+.65,1]);}});tabs(t2,9,.8,0xfaf8f2);chairs(c2,g,0x8a2a2a);/* encostado à parede, ao lado da porta da escadaria de ré, sem fechar a passagem */pnoPut(g,-5.66,10.4,PI/2);lamp(0,2.5,13,g,.9,18);
 /* 3ª: esmalte branco, mesas longas, cadeiras de madeira */
 room(12,2.5,8,pine3T,redFlT,g,0,24);const t3=[],c3=[];[-2.5,0,2.5].forEach(z=>{t3.push([0,24+z]);for(let x=-4.4;x<=4.4;x+=.62){c3.push([x,24+z-.55,-1],[x,24+z+.55,1]);}});tabs(t3,9.6,.7,0xcfae7c);chairs(c3,g,0x9a7447);
 [-3.6,0,3.6].forEach(x=>lampCage(x,2.327,24,g,.75,11));},
 surf:[[-6.6,6.6,-4.6,4.6,0],[-5.6,5.6,9.4,16.6,0],[-5.6,5.6,20.4,27.6,0]]}
};
Object.keys(SETS).forEach((k,i)=>{SETS[k].O=V(i*140-280,-600,0);});
/* superfícies de caminhada dentro do navio (casa de máquinas e caldeiras) */
const WALK={maquinas:{spawn:[-36.5,1.8,0,PI/2],surf:[[-70,-34,-11.5,11.5,1.8]]},caldeiras:(()=>{const q=CALNAV.surfaces(hb);q.S.blk=q.blk;return{spawn:[9.6,1.8,-2.2,.65],surf:q.S};})()};
