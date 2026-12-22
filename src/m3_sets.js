/* ===== MÓDULO 3 - ambientes internos visitáveis (reconstruções), montados sob demanda ===== */
const tx=(t,rx,ry)=>{const c=t.clone();c.repeat.set(rx,ry);c.needsUpdate=true;return c;};
function panelTex(base,dark,hi){return ctex(128,128,(c,w,h)=>{c.fillStyle=base;c.fillRect(0,0,w,h);for(let i=0;i<14;i++){c.fillStyle='rgba(0,0,0,'+(Math.random()*.03)+')';c.fillRect(Math.random()*w,0,1+Math.random()*2,h);}c.strokeStyle=dark;c.lineWidth=3;c.strokeRect(10,8,w-20,h-34);c.strokeStyle=hi;c.lineWidth=1;c.strokeRect(15,13,w-30,h-44);c.strokeStyle=dark;c.strokeRect(10,h-20,w-20,12);c.fillStyle=dark;c.fillRect(0,0,2,h);});}
const oakT=panelTex('#8a5a2e','#4a2c12','#b98a55'),mahT=panelTex('#6e2f1c','#32130a','#9a5a3a'),whiteT=panelTex('#e2dbc9','#b3aa94','#f3eee0'),pineT=panelTex('#dcd7c8','#bdb7a6','#e8e4d8');
const tileT=ctex(64,64,(c,w,h)=>{c.fillStyle='#e6dcc3';c.fillRect(0,0,w,h);c.fillStyle='#1d1b18';c.beginPath();c.moveTo(32,22);c.lineTo(42,32);c.lineTo(32,42);c.lineTo(22,32);c.fill();c.strokeStyle='rgba(0,0,0,.25)';c.strokeRect(0,0,w,h);});
const carpetT=ctex(64,64,(c,w,h)=>{c.fillStyle='#7a1f28';c.fillRect(0,0,w,h);c.strokeStyle='#b88a3a';c.lineWidth=2;c.beginPath();c.arc(32,32,14,0,7);c.stroke();c.fillStyle='#b88a3a';c.fillRect(0,0,4,4);c.fillRect(60,60,4,4);});
const linoT=ctex(64,64,(c,w,h)=>{c.fillStyle='#b9a27a';c.fillRect(0,0,w,h);c.fillStyle='#8c7550';c.fillRect(0,0,32,32);c.fillRect(32,32,32,32);});
const blueT=ctex(64,64,(c,w,h)=>{c.fillStyle='#2c4f7a';c.fillRect(0,0,w,h);c.fillStyle='#c9a85a';c.fillRect(28,28,8,8);c.strokeStyle='#a33';c.strokeRect(8,8,48,48);});
/* 3ª classe: cor lisa (o detalhe vem da geometria, no módulo 3i) */
const pine3T=ctex(8,8,(c,w,h)=>{c.fillStyle='#e3dfd3';c.fillRect(0,0,w,h);}),oak3T=ctex(8,8,(c,w,h)=>{c.fillStyle='#7d5630';c.fillRect(0,0,w,h);}),salm3T=ctex(8,8,(c,w,h)=>{c.fillStyle='#b9806c';c.fillRect(0,0,w,h);});
const redFlT=ctex(32,32,(c,w,h)=>{c.fillStyle='#7c4638';c.fillRect(0,0,w,h);c.fillStyle='rgba(0,0,0,.12)';c.fillRect(0,0,w,1);});
const leadT=ctex(64,96,(c,w,h)=>{c.fillStyle='#f2e6b8';c.fillRect(0,0,w,h);c.strokeStyle='#3a3a3a';for(let i=-96;i<160;i+=12){c.beginPath();c.moveTo(i,0);c.lineTo(i+96,96);c.stroke();c.beginPath();c.moveTo(i+96,0);c.lineTo(i,96);c.stroke();}c.lineWidth=4;c.strokeRect(0,0,w,h);});
const grilleT=ctex(64,96,(c,w,h)=>{c.fillStyle='#2a1c10';c.fillRect(0,0,w,h);c.strokeStyle='#caa25a';for(let x=4;x<w;x+=8){c.beginPath();c.moveTo(x,6);c.lineTo(x,h-6);c.stroke();}c.lineWidth=3;c.strokeRect(2,2,w-4,h-4);});
const clockT=ctex(256,128,(c,w,h)=>{c.fillStyle='#7a4c24';c.fillRect(0,0,w,h);c.strokeStyle='#3d2410';c.lineWidth=5;c.strokeRect(4,4,w-8,h-8);c.fillStyle='#5a3618';[[60,70],[196,70]].forEach(p=>{c.beginPath();c.ellipse(p[0],p[1],22,42,0,0,7);c.fill();c.beginPath();c.arc(p[0],22,11,0,7);c.fill();});c.fillStyle='#caa25a';c.beginPath();c.arc(128,58,30,0,7);c.fill();c.fillStyle='#f6f1e0';c.beginPath();c.arc(128,58,25,0,7);c.fill();c.strokeStyle='#111';c.lineWidth=2;c.beginPath();c.moveTo(128,58);c.lineTo(128,39);c.moveTo(128,58);c.lineTo(141,63);c.stroke();});
const chartT=ctex(256,160,(c,w,h)=>{c.fillStyle='#efe6cc';c.fillRect(0,0,w,h);c.strokeStyle='rgba(60,80,120,.35)';for(let x=0;x<w;x+=32){c.beginPath();c.moveTo(x,0);c.lineTo(x,h);c.stroke();}for(let y=0;y<h;y+=32){c.beginPath();c.moveTo(0,y);c.lineTo(w,y);c.stroke();}c.fillStyle='#c9bb8c';c.fillRect(0,0,34,70);c.fillRect(214,20,42,60);c.strokeStyle='#8a1a12';c.lineWidth=2;c.beginPath();c.moveTo(214,62);c.quadraticCurveTo(120,120,34,84);c.stroke();});
const domeT=ctex(256,64,(c,w,h)=>{c.fillStyle='#f6efd6';c.fillRect(0,0,w,h);c.strokeStyle='#4a3a22';c.lineWidth=2;for(let x=0;x<w;x+=16){c.beginPath();c.moveTo(x,0);c.lineTo(x,h);c.stroke();}[14,34,52].forEach(y=>{c.beginPath();c.moveTo(0,y);c.lineTo(w,y);c.stroke();});});
const mT=(t,rx,ry,o)=>new T.MeshStandardMaterial(Object.assign({map:tx(t,rx,ry),roughness:.7},o||{}));
function wall(w,h,m,x,y,z,ry,g){const p=new T.Mesh(new T.PlaneGeometry(w,h),m);p.position.set(x,y,z);p.rotation.y=ry;g.add(p);return p;}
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
function lampFit(g){const L=LAMPS.filter(f=>f.userData.pend&&f.parent===g);if(!L.length)return;g.updateMatrixWorld(true);const ms=[],rc=new T.Raycaster(),o=V(),d=V();g.traverse(m=>{if(!m.isMesh||!m.geometry.attributes.position)return;let p=m;while(p&&p!==g){if(LAMPS.includes(p))return;p=p.parent;}ms.push(m);});
 const hit=(x,y,z,dx,dy,dz,far)=>{rc.set(g.localToWorld(o.set(x,y,z)),d.set(dx,dy,dz));rc.far=far;const h=rc.intersectObjects(ms,false)[0];return h?h.distance:0;};
 L.forEach(f=>{const p=f.position,u=f.userData.pend;for(let n=0;n<3;n++){let mx=0,mz=0;for(let k=0;k<8;k++){const a=k*PI/4,c=Math.cos(a),s=Math.sin(a),h=hit(p.x,p.y-.05,p.z,c,0,s,.3);if(h){mx-=c*(.31-h);mz-=s*(.31-h);}}if(!mx&&!mz)break;p.x+=mx;p.z+=mz;}
  let H=hit(p.x,p.y-.02,p.z,0,1,0,3)-.02;if(H<=0)H=.587;if(H<.22){p.y-=.22-H;H=.22;}u.st.scale.y=(H-.07)/.52;u.st.position.y=(H+.07)/2;u.ro.position.y=H-.007;u.l.position.set(p.x,p.y-.2,p.z);});}
/* tira os pendentes de um cenário encaixado no navio, que já tem luminárias de teto próprias */
function lampStrip(g){for(let i=LAMPS.length-1;i>=0;i--){let p=LAMPS[i];while(p&&p!==g)p=p.parent;if(p){LAMPS[i].parent.remove(LAMPS[i]);LAMPS.splice(i,1);}}}
/* luminária das áreas de serviço: base de latão no teto, bulbo à vista com o filamento aceso, globo de vidro claro e grade de arame.
   Tipo comum a bordo na época; o modelo exato usado no Titanic não foi encontrado */
let _lcM=null;function lampCage(x,y,z,g,i,d){if(!_lcM){_lcM={gl:new T.MeshStandardMaterial({color:0xf6e6c4,transparent:true,opacity:.28,roughness:.1,depthWrite:false}),bu:new T.MeshStandardMaterial({color:0xffe9c0,emissive:0xffb860,emissiveIntensity:1.15,roughness:.3}),w:M(0x6b5a34,{metalness:.7,roughness:.4})};}
 const f=G();f.position.set(x,y,z);g.add(f);cyl(.085,.095,.045,mBrass,0,-.02,0,f,null,16);cyl(.05,.06,.03,mBrass,0,-.055,0,f,null,14);
 const gl=sph(.082,_lcM.gl,0,-.135,0,f);gl.scale.y=1.2;const bu=sph(.034,_lcM.bu,0,-.12,0,f);bu.scale.y=1.4;
 for(let k=0;k<3;k++){const w=new T.Mesh(new T.TorusGeometry(.1,.0045,4,14,PI),_lcM.w);w.rotation.set(PI,k*PI/3,0,'YXZ');w.position.y=-.06;w.scale.y=1.35;f.add(w);}const r=new T.Mesh(new T.TorusGeometry(.097,.0045,4,18),_lcM.w);r.rotation.x=PI/2;r.position.y=-.12;f.add(r);
 const l=new T.PointLight(0xffc27a,i||.5,d||9,1.6);l.position.set(x,y-.2,z);g.add(l);LAMPS.push(f);}
function balustrade(segs,g,mRail,skip){segs.forEach(s=>{const a=V(s[0],s[1],s[2]),b=V(s[3],s[4],s[5]);
  const r=rod(a.clone().setY(a.y+.95),b.clone().setY(b.y+.95),.07,.07,mRail,g,8);part(r,'balaustrada');[a,b].forEach(p=>{if(skip&&skip.some(k=>Math.abs(k[0]-p.x)<.01&&Math.abs(k[1]-p.y)<.01&&Math.abs(k[2]-p.z)<.01))return;lathe([[.11,0],[.09,.1],[.07,1],[.12,1.06],[.1,1.16],[0,1.2]],mRail,p.x,p.y,p.z,g,10);});});
 /* painéis de ferro forjado (volutas em C, estilo Luís XIV, com rosetas douradas) entre o corrimão de carvalho e o piso, como na Grande Escadaria;
    desenho aproximado a partir de fotografias do Olympic */
 const pos=[],uv=[],ix=[];segs.forEach(q=>{const a=V(q[0],q[1],q[2]),b=V(q[3],q[4],q[5]),u=a.distanceTo(b)/.55,k=pos.length/3;
  pos.push(a.x,a.y+.06,a.z, b.x,b.y+.06,b.z, b.x,b.y+.9,b.z, a.x,a.y+.9,a.z);uv.push(0,0,u,0,u,1,0,1);ix.push(k,k+1,k+2,k,k+2,k+3);});
 const gg=new T.BufferGeometry();gg.setAttribute('position',new T.Float32BufferAttribute(pos,3));gg.setAttribute('uv',new T.Float32BufferAttribute(uv,2));gg.setIndex(ix);gg.computeVertexNormals();
 const gm=new T.Mesh(gg,grilleMat());part(gm,'balaustrada');g.add(gm);}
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
let _clkNM=null;
function clkRelief(){const cg=G();
 if(!_clkNM){/* a cor do carvalho recebe o sombreado tirado do próprio mapa normal (luz de cima à esquerda e cavidades escuras),
   para o entalhe aparecer mesmo sob a luz difusa da escadaria; o mapa normal continua reagindo às luzes da cena */
  const cv=document.createElement('canvas');cv.width=750;cv.height=1000;const t=new T.CanvasTexture(cv);t.encoding=T.sRGBEncoding;
  {const c=cv.getContext('2d');c.fillStyle='#5a3a1e';c.fillRect(0,0,750,1000);}
  const n=new T.TextureLoader().load('assets/images/art/relogio-escadaria-normal.jpg',tx=>{const c=cv.getContext('2d');c.drawImage(tx.image,0,0,750,1000);const im=c.getImageData(0,0,750,1000),d=im.data;
   const Lx=-.45,Ly=.55,Lz=.70;for(let i=0;i<d.length;i+=4){const nx=d[i]/127.5-1,ny=d[i+1]/127.5-1,nz=d[i+2]/127.5-1,p=(i/4)%750,q=(i/4/750)|0;
    const g=.94+.06*Math.sin(p*.09+Math.sin(q*.013)*3)+.03*Math.sin(q*.37+p*.01),sh=Math.max(.22,Math.min(1.25,.42+.85*(nx*Lx+ny*Ly+nz*Lz)))*(.55+.45*Math.max(0,nz))*g;
    d[i]=Math.min(255,112*sh);d[i+1]=Math.min(255,72*sh);d[i+2]=Math.min(255,36*sh);}c.putImageData(im,0,0);t.needsUpdate=true;});
  _clkNM={n,t};}
 const W=3.15,H=4.2,pn=new T.Mesh(new T.PlaneGeometry(W,H),new T.MeshStandardMaterial({map:_clkNM.t,normalMap:_clkNM.n,normalScale:new T.Vector2(1,1),roughness:.5,metalness:.04}));pn.position.set(0,3.75,.005);cg.add(pn);
 const cf=new T.Mesh(new T.CircleGeometry(.27,40),new T.MeshStandardMaterial({map:clockFace(),roughness:.35,emissive:0x2a2418,emissiveMap:CLK.tex,emissiveIntensity:.5}));cf.position.set(0,3.75+H/2-.44*H,.02);cg.add(cf);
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
function cabBedding(p,x0,x1,y,z,W,cov,np){const L=x1-x0,cx=(x0+x1)/2,sheet=M(0xf6f3ea,{roughness:.95}),cm=M(cov,{roughness:.92});
 box(L-.02,.17,W-.02,M(0xefebe0,{roughness:.95}),cx,y+.085,z,p);
 const cs=L*.68;box(cs,.035,W+.03,cm,x1-cs/2,y+.185,z,p);[-1,1].forEach(sd=>box(cs,.2,.02,cm,x1-cs/2,y+.09,z+sd*(W/2+.012),p));box(.02,.2,W+.03,cm,x1+.012,y+.09,z,p);
 box(.16,.04,W+.03,sheet,x1-cs+.08,y+.2,z,p);
 for(let i=0;i<(np||1);i++){const q=new T.Mesh(fnPad(.4,.15,W/(np||1)-.07,.06),sheet);q.rotation.z=.08;q.position.set(x0+.25,y+.245,z+(np>1?(i-.5)*W/2:0));p.add(q);tqPillow(q);}
 const sh=new T.Mesh(new T.PlaneGeometry(L+.25,W+.25),new T.MeshBasicMaterial({color:0,transparent:true,opacity:.22,depthWrite:false}));sh.rotation.x=-PI/2;sh.position.set(cx,.004,z);p.add(sh);}
const SETS={
escadaria:{n:'Grande Escadaria (1ª classe)',c:[-1,3.4,0],r:26,spawn:[5.4,0,1.2,PI/2+.1],build(g){
 const oak=mT(oakT,1,1),oakS=triMat(woodGrainT('#a4743f',1,1),.55,{roughness:.42,metalness:.04}),tread=triMat(woodGrainT('#b89670',1,1),.7,{roughness:.8,metalness:0}),marble=M(0x94897a,{roughness:.85}),brs=new T.MeshStandardMaterial({color:0xc9a447,metalness:.85,roughness:.3});/* tons mais escuros do carvalho envernizado (o material triplanar ignora a codificação da textura, então o escurecimento vai pela cor) */oakS.color=new T.Color(0x4c2e16);tread.color=new T.Color(0x5a381c);
 /* piso com as duas aberturas da escada que desce aos conveses inferiores (ao lado do pé dos lances) */
 const fs_=new T.Shape();fs_.moveTo(-8,-9);fs_.lineTo(8,-9);fs_.lineTo(8,9);fs_.lineTo(-8,9);fs_.lineTo(-8,-9);[-1,1].forEach(sd=>{const h=new T.Path(),z0=sd*3.62-.66,z1=sd*3.62+.66;h.moveTo(-.6,z0);h.lineTo(-.6,z1);h.lineTo(.9,z1);h.lineTo(.9,z0);h.lineTo(-.6,z0);fs_.holes.push(h);});
 const f=new T.Mesh(new T.ShapeGeometry(fs_),mT(tileW,1,1));f.material.color=new T.Color(0x958b79);f.material.roughness=.85;f.rotation.x=-PI/2;g.add(f);
 wall(18,6.3,mT(oakH,12,3),8,3.15,0,-PI/2,g);wall(18,6.3,mT(oakH,12,3),-8,3.15,0,PI/2,g);wall(16,6.3,mT(oakH,10,3),0,3.15,9,PI,g);wall(16,6.3,mT(oakH,10,3),0,3.15,-9,0,g);
 const cs=new T.Shape();cs.moveTo(-8,-9);cs.lineTo(8,-9);cs.lineTo(8,9);cs.lineTo(-8,9);cs.lineTo(-8,-9);const hp=new T.Path();hp.absarc(-1,0,4,0,PI*2,true);cs.holes.push(hp);const ce=new T.Mesh(new T.ShapeGeometry(cs,32),M(0xbfae8c,{side:T.BackSide}));ce.rotation.x=-PI/2;ce.position.y=6.3;g.add(ce);
 const dm=part(new T.Mesh(new T.SphereGeometry(4,32,12,0,PI*2,0,PI/2),new T.MeshStandardMaterial({map:tx(domeT,2,1),side:DS,emissive:0xfff0c8,emissiveMap:tx(domeT,2,1),emissiveIntensity:.45})),'cupula');dm.scale.y=.55;dm.position.set(-1,6.3,0);g.add(dm);

 for(let i=0;i<9;i++){const h=(i+1)*.178;
  if(i<4){/* degrau curvo: perfil em planta extrudado para cima, com bisel arredondando o focinho */const hw=ST_HW[i],x0=1-i*.5,xb=x0-.5-.02,sh=new T.Shape(),N=28;sh.moveTo(xb,-hw);for(let k=0;k<=N;k++){const th=-PI/2+PI*k/N;sh.lineTo(x0-ST_C+(ST_BOW[i]+ST_C)*Math.cos(th),hw*Math.sin(th));}sh.lineTo(xb,hw);sh.lineTo(xb,-hw);
   const eg=new T.ExtrudeGeometry(sh,{depth:h-.03,bevelEnabled:true,bevelThickness:.03,bevelSize:.03,bevelSegments:4,curveSegments:8});eg.rotateX(PI/2);const st=new T.Mesh(eg,tread);st.position.y=h-.03;g.add(st);{const cg2=new T.ExtrudeGeometry(sh,{depth:.012,bevelEnabled:false,curveSegments:8});cg2.rotateX(PI/2);const cp=new T.Mesh(cg2,marble);cp.position.y=h+.012;cp.scale.set(.995,1,.995);g.add(cp);}
   const fr=[];for(let k=0;k<=N;k++){const th=-PI/2+PI*k/N;fr.push(V(x0-ST_C+(ST_BOW[i]+ST_C)*Math.cos(th)-.035,h+.006,hw*Math.sin(th)));}const tb=new T.Mesh(new T.TubeGeometry(new T.CatmullRomCurve3(fr),40,.016,6,false),brs);g.add(tb);}
  else{box(.5,h,5,tread,1-(i+.5)*.5,h*.5,0,g);box(.5,.014,5.02,marble,1-(i+.5)*.5,h+.007,0,g);box(.05,.022,5.04,brs,1-i*.5-.03,h+.012,0,g);}[-3.6,3.6].forEach(z=>{const y=1.6+h;box(.5,.22,1.8,tread,-3.5+(i+.5)*.5,y-.11,z,g);box(.5,.014,1.82,marble,-3.5+(i+.5)*.5,y+.007,z,g);box(.05,.022,1.84,brs,-3.5+i*.5+.03,y+.012,z,g);});}
 box(2,1.6,9,tread,-4.5,.8,0,g);[-1,1].forEach(s=>{const st=box(4.9,.5,.1,oakS,-1.25,2.2,s*2.72,g);st.rotation.z=.34;const s2=box(4.9,.5,.1,oakS,-1.25,2.2,s*4.5,g);s2.rotation.z=.34;});
 [[-6.75,0,2.5,18],[6.25,0,3.5,18],[-.5,6.8,10,4.4],[-.5,-6.8,10,4.4],[2.75,3.6,3.5,2],[2.75,-3.6,3.5,2]].forEach(r=>box(r[2],.25,r[3],oakS,r[0],3.075,r[1],g));
 wall(9,6.3,mT(oakH,6,2),-5.49,3.15,0,PI/2,g);
 /* “Honour and Glory Crowning Time”: entalhe em relevo, em carvalho, em volta do relógio, seguindo a foto de William H. Rau a bordo do
    Olympic (junho de 1911). Figuras simplificadas em baixo-relevo (silhuetas extrudadas), pilastras caneluradas e arco moldurado;
    reconstrução aproximada, não cópia da peça original. */
 {const cg=clkRelief();cg.position.set(-5.475,0,0);cg.rotation.y=PI/2;
  cg.traverse(o=>{if(o.isMesh)part(o,'relogio');});g.add(cg);}

 const NW=[[1,0,2.5],[1,0,-2.5],[1.25,0,0]];
 balustrade([[1.25,0,0,-3.5,1.6,0],[1,0,2.5,-3.5,1.6,2.5],[1,0,-2.5,-3.5,1.6,-2.5],[-3.5,1.6,2.72,1,3.2,2.72],[-3.5,1.6,-2.72,1,3.2,-2.72],[-5.5,3.2,4.6,1,3.2,4.6],[-5.5,3.2,-4.6,1,3.2,-4.6],[4.5,3.2,-2.6,4.5,3.2,2.6],[1,3.2,2.6,4.5,3.2,2.6],[1,3.2,-2.6,4.5,3.2,-2.6]],g,oakS,NW);
 /* pilar quadrado de carvalho com almofadas entalhadas (escuras) e friso dourado, como na foto do Olympic: base, fuste, capitel e tampo */
 if(SETS.escadaria&&SETS.escadaria.surf){const sf=SETS.escadaria.surf,bl=sf.blk=sf.blk||[];if(!bl.some(b=>b[0]===-3.55))bl.push([-3.55,1.5,-.12,.12]);}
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
 [-2.4,0,2.4].forEach(z=>{const d=part(new T.Mesh(new T.PlaneGeometry(1.6,2.3),new T.MeshStandardMaterial({map:grilleT})),'elevador');d.position.set(7.96,1.2,z);d.rotation.y=-PI/2;g.add(d);});
 {const l=new T.PointLight(0xffe2b4,.95,34,1.4);l.position.set(-1,6.1,0);g.add(l);}},
 surf:[[-8,8,-9,9,0],[-3.5,1.45,-2.92,2.92,stCen],[-5.5,-3.5,-4.5,4.5,1.6],[-3.5,1,2.7,4.5,stSide],[-3.5,1,-4.5,-2.7,stSide],[-8,-5.5,-9,9,3.2],[4.5,8,-9,9,3.2],[-5.5,4.5,4.6,9,3.2],[-5.5,4.5,-9,-4.6,3.2],[1,4.5,2.6,4.6,3.2],[1,4.5,-4.6,-2.6,3.2]]},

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
 const quilt=new T.MeshStandardMaterial({map:ctex(128,128,(c,w,h)=>{c.fillStyle='#6f6a5c';c.fillRect(0,0,w,h);c.strokeStyle='#57524a';c.lineWidth=3;for(let i=0;i<=4;i++){c.beginPath();c.moveTo(i*w/4,0);c.lineTo(i*w/4,h);c.stroke();c.beginPath();c.moveTo(0,i*h/4);c.lineTo(w,i*h/4);c.stroke();}c.fillStyle='#3e3a33';for(let i=0;i<4;i++)for(let j=0;j<4;j++){c.beginPath();c.arc((i+.5)*w/4,(j+.5)*h/4,3,0,7);c.fill();}}),roughness:.95});
 const qm=(w,h)=>{const m=quilt.clone();m.map=quilt.map.clone();m.map.wrapS=m.map.wrapT=T.RepeatWrapping;m.map.repeat.set(w/.6,h/.6);m.map.needsUpdate=true;return m;};
 const fl=(w,ox)=>{const f=new T.Mesh(new T.PlaneGeometry(w,D),mT(linoT,w,D));f.rotation.x=-PI/2;f.position.set(ox,0,0);g.add(f);const c=new T.Mesh(new T.PlaneGeometry(w,D),M(0xf2eee2));c.rotation.x=PI/2;c.position.set(ox,H,0);g.add(c);};
 fl(2.4,-3);fl(3.6,0);fl(2.6,3.1);
 /* paredes externas (planos voltados para dentro) */
 wall(2.4,H,pw,-3,H/2,-D/2,0,g);wall(2.4,H,pw,-3,H/2,D/2,PI,g);wall(D,H,pw,-4.2,H/2,0,PI/2,g);
 wall(3.6,H,pw,0,H/2,-D/2,0,g);wall(3.6,H,pw,0,H/2,D/2,PI,g);
 wall(2.6,H,qm(2.6,H),3.1,H/2,-D/2,0,g);wall(2.6,H,qm(2.6,H),3.1,H/2,D/2,PI,g);wall(D,H,qm(D,H),4.4,H/2,0,-PI/2,g);
 /* divisórias com vão de porta (z de .55 a 1.25), batentes e porta aberta encostada */
 [-1.8,1.8].forEach(x=>{const seg=(z0,z1,y0,y1)=>box(.08,y1-y0,z1-z0,pw,x,(y0+y1)/2,(z0+z1)/2,g);seg(-D/2,.55,0,H);seg(1.25,D/2,0,H);seg(.55,1.25,2.02,H);
  [.55,1.25].forEach(z=>box(.12,2.05,.05,wd,x,1.02,z,g));box(.12,.06,.76,wd,x,2.05,.9,g);box(.68,2,.04,wdD,x+(x<0?-.36:.36),1,.53,g);});
 /* lado silencioso da divisória leste: forro acolchoado */
 [[-D/2,.55],[1.25,D/2]].forEach(([z0,z1])=>wall(z1-z0,H,qm(z1-z0,H),1.845,H/2,(z0+z1)/2,PI/2,g));
 /* rodapés e eletrodutos na sala de operação */
 box(3.6,.12,.02,wd,0,.06,-D/2+.01,g);box(3.6,.12,.02,wd,0,.06,D/2-.01,g);
 [2.15,2.25].forEach(y=>box(3.5,.025,.025,cond,0,y,-D/2+.03,g));box(.025,1.3,.025,cond,1.6,1.55,-D/2+.03,g);box(.025,1.3,.025,cond,1.68,1.55,-D/2+.03,g);
 /* ---- sala de operação: mesa de mogno ao longo da antepara ---- */
 box(2.5,.05,.75,wd,-.25,.8,-1.12,g);box(2.4,.75,.68,wdD,-.25,.39,-1.14,g);
 const k=part(G(),'chaveMorse');box(.24,.03,.12,M(0x2a1c10),-.5,.85,-.95,k);box(.2,.015,.03,mBrass,-.5,.9,-.95,k);cyl(.03,.03,.04,ebo,-.58,.93,-.95,k);g.add(k);g.userData.key=k.children[1];
 const rc=part(G(),'receptor');box(.6,.26,.3,M(0x6e2f1c),.3,.96,-1.3,rc);[-.14,.14].forEach(o=>cyl(.1,.1,.04,mBrass,.3+o,1.1,-1.3,rc));box(.55,.4,.3,M(0x4a2c12),.85,1.03,-1.3,rc);for(let i=0;i<3;i++)cyl(.04,.04,.05,mBrass,.68+i*.17,1.05,-1.13,rc,'z');
 /* fiação até a parede e comutador de antena (transmitir / receber) em placa de mármore */
 box(.02,.02,.32,cond,.85,1.24,-1.42,rc);const sw=G();sw.position.set(.3,1.55,-D/2+.05);box(.42,.5,.03,marb,0,0,0,sw);[-.12,.12].forEach(x=>{box(.03,.2,.03,mBrass,x,.05,.04,sw);cyl(.025,.025,.06,ebo,x,.17,.06,sw,'z');});box(.3,.03,.03,mBrass,0,-.12,.06,sw);rc.add(sw);g.add(rc);
 const hp=part(G(),'fones');const hb2=new T.Mesh(new T.TorusGeometry(.1,.012,6,14,PI),mDark);hb2.position.set(-1.05,.91,-1.0);hp.add(hb2);[-.1,.1].forEach(o=>cyl(.05,.05,.03,mDark,-1.05+o,.86,-1.0,hp,'x'));g.add(hp);
 /* formulários, espeto de mensagens, lápis e livro de registro */
 const form=new T.MeshStandardMaterial({map:ctex(128,96,(c,w,h)=>{c.fillStyle='#f4efdc';c.fillRect(0,0,w,h);c.fillStyle='#8a3a2a';c.font='bold 11px Georgia';c.fillText('MARCONI',8,16);c.fillStyle='#444';for(let y=28;y<h-6;y+=9)c.fillRect(8,y,w-16,1);})});
 [[-.1,-.85],[.05,-.82]].forEach(p=>{const f=new T.Mesh(new T.PlaneGeometry(.21,.16),form);f.rotation.x=-PI/2;f.rotation.z=p[0]*.8;f.position.set(p[0],.828,p[1]);g.add(f);});
 cyl(.004,.004,.14,mBright,-.85,.89,-1.3,g);cyl(.05,.05,.01,mDark,-.85,.83,-1.3,g);for(let i=0;i<5;i++)box(.13,.003,.1,M(0xf1ebd6),-.85,.84+i*.006,-1.3,g);
 cyl(.004,.004,.15,M(0xc9a23a),.15,.83,-.86,g,'x');box(.26,.04,.34,M(0x2f3f2a),-1.2,.845,-1.25,g);
 /* transmissor de emergência (bobina de indução alimentada por baterias), na ponta da mesa, com as baterias embaixo */
 box(.35,.3,.25,wd,1.25,.95,-1.2,g);cyl(.06,.06,.3,M(0x222222),1.25,1.16,-1.2,g,'x');[-.1,.1].forEach(o=>cyl(.015,.015,.06,mBrass,1.25+o,1.14,-1.1,g));
 box(.5,.3,.35,M(0x2b2b2b),1.3,.15,-1.1,g);for(let i=0;i<3;i++)cyl(.03,.03,.04,M(0x444444),1.15+i*.15,.32,-1.1,g);
 /* relógio de parede */
 cyl(.17,.17,.05,wd,-.25,1.9,-D/2+.04,g,'z',20);const cf=new T.Mesh(new T.CircleGeometry(.14,24),new T.MeshStandardMaterial({map:ctex(128,128,(c,w,h)=>{c.fillStyle='#f3efe2';c.fillRect(0,0,w,h);c.strokeStyle='#222';c.lineWidth=3;for(let i=0;i<12;i++){const a=i/12*PI*2;c.beginPath();c.moveTo(64+Math.sin(a)*50,64-Math.cos(a)*50);c.lineTo(64+Math.sin(a)*58,64-Math.cos(a)*58);c.stroke();}c.beginPath();c.moveTo(64,64);c.lineTo(94,52);c.moveTo(64,64);c.lineTo(56,20);c.stroke();})}));cf.position.set(-.25,1.9,-D/2+.07);g.add(cf);
 /* cadeiras giratórias de madeira */
 [[-.5,-.35],[.35,-.3]].forEach(p=>{cyl(.21,.21,.05,wd,p[0],.47,p[1],g,null,16);cyl(.03,.03,.42,mIron,p[0],.23,p[1],g);cyl(.2,.24,.03,mIron,p[0],.02,p[1],g,null,12);box(.38,.3,.04,wd,p[0],.68,p[1]+.2,g);});
 /* quadro de avisos na parede sul */
 box(.6,.45,.02,M(0x3d2a17),1.1,1.5,D/2-.02,g);[[.95,1.55],[1.2,1.45]].forEach(p=>{const f=new T.Mesh(new T.PlaneGeometry(.18,.13),form);f.position.set(p[0],p[1],D/2-.035);f.rotation.y=PI;g.add(f);});
 lamp(-.25,H-.05,-.4,g,.7,8);
 /* ---- sala silenciosa: motor-gerador, transformador, condensadores, centelhador rotativo, bobina de sintonia e quadro ---- */
 const t=part(G(),'transmissor');const disc=G();disc.position.set(3.6,1,-1.0);cyl(.34,.34,.05,mBrass,0,0,0,disc,'z',20);for(let i=0;i<8;i++)box(.05,.05,.1,mBright,.3*Math.cos(i*PI/4),.3*Math.sin(i*PI/4),0,disc);t.add(disc);g.userData.disc=disc;
 box(.9,.7,.6,M(0x2c4a3a),3.6,.36,-1.0,t);const sp=sph(.07,glow(0x9fd8ff,0),3.6,1.38,-1.0,t);g.userData.spark=sp;const sl=new T.PointLight(0x9fd8ff,0,6);sl.position.set(3.6,1.4,-.9);t.add(sl);g.userData.sparkL=sl;
 box(1.1,.12,.45,mIron,2.45,.06,-1.1,t);cyl(.2,.2,.45,M(0x3a4a3e,{metalness:.4,roughness:.5}),2.25,.33,-1.1,t,'x',18);cyl(.18,.18,.4,M(0x3a4a3e,{metalness:.4,roughness:.5}),2.72,.31,-1.1,t,'x',18);cyl(.05,.05,.12,mBright,2.49,.32,-1.1,t,'x');
 box(.5,.6,.4,M(0x2a2a2a,{metalness:.3}),4.05,.3,-1.15,t);[3.95,4.15].forEach(x=>cyl(.04,.04,.12,M(0xe8e0c8),x,.66,-1.15,t));
 box(1.3,.04,.6,wd,2.95,1.0,-1.2,t);const ji=new T.InstancedMesh(new T.CylinderGeometry(.08,.08,.42,10),new T.MeshStandardMaterial({color:0x9fc3d6,transparent:true,opacity:.55}),12),m4=new T.Matrix4();for(let i=0;i<12;i++){m4.makeTranslation(2.45+(i%6)*.2,1.23,-1.3+(i/6|0)*.26);ji.setMatrixAt(i,m4);}t.add(ji);
 for(let i=0;i<10;i++){const r=new T.Mesh(new T.TorusGeometry(.16,.008,4,20),mBrass);r.rotation.x=PI/2;r.position.set(4.05,1.25+i*.05,-1.15);t.add(r);}cyl(.012,.012,H-1.75,cond,4.05,(H+1.75)/2,-1.15,t);cyl(.05,.05,.08,M(0xe8e0c8),4.05,H-.05,-1.15,t);
 box(.08,1.3,1.4,marb,4.36,1.4,.5,t);for(let i=0;i<4;i++)cyl(.1,.1,.05,mBrass,4.3,1.75,.1+i*.27,t,'x',14);for(let i=0;i<3;i++){box(.04,.18,.04,mBrass,4.3,1.25,.2+i*.3,t);cyl(.02,.02,.08,ebo,4.27,1.36,.2+i*.3,t,'x');}g.add(t);
 lamp(3.1,H-.05,0,g,.5,7);
 /* ---- camarote dos operadores: beliche, lavatório com espelho, armário, cadeira e uniformes no cabide ---- */
 [.35,1.3].forEach(y=>{box(1.9,.16,.75,M(0xf2efe6),-3.1,y+.12,-1.07,g);box(1.95,.1,.8,wd,-3.1,y,-1.07,g);box(1.95,.18,.03,wd,-3.1,y+.12,-.68,g);});[-4.08,-2.12].forEach(x=>box(.06,1.6,.8,wd,x,.8,-1.07,g));
 [.5,1.45].forEach(y=>box(.45,.1,.3,M(0xffffff),-3.85,y+.25,-1.15,g));box(.5,.85,.45,wd,-3.95,.42,.9,g);box(.52,.03,.47,marb,-3.95,.86,.9,g);cyl(.13,.1,.08,M(0xffffff),-3.95,.92,.9,g);box(.03,.45,.35,M(0xbcd0d8,{metalness:.9,roughness:.1}),-4.17,1.4,.9,g);
 box(.55,1.9,.5,mT(mahT,1,1),-2.4,.95,1.2,g);box(.4,.45,.4,wd,-3.1,.22,.6,g);box(.4,.4,.04,wd,-3.1,.62,.78,g);
 [-3.5,-3.25].forEach(x=>cyl(.012,.012,.08,mBrass,x,1.8,D/2-.05,g,'z'));box(.38,.6,.08,M(0x1e2433),-3.38,1.45,D/2-.1,g);
 lamp(-3,H-.05,.2,g,.45,6);},
 surf:[[-1.55,1.55,-.62,1.25,0],[2.05,4.1,-.55,1.25,0],[-3.95,-2.05,-.55,.6,0],[-3.4,-2.05,.6,.95,0],[-2.1,-1.5,.55,1.25,0],[1.5,2.1,.55,1.25,0]]},
cabines:{n:'Cabines das três classes',c:[0,1,6],r:24,spawn:[1.6,0,0,PI/2],build(g){
 /* 1ª classe (convés B/C) */
 room(5,2.6,4.2,whiteT,carpetT,g,0,0);part(g.children[g.children.length-1],'cab1');
 const c1=part(G(),'cab1');box(2.1,.22,1.55,M(0x6e2f1c),-1.3,.27,-1.2,c1);cabBedding(c1,-2.33,-.27,.38,-1.2,1.5,0xe9e3d2,2);
 [[-2.36,1.3],[-.26,.95]].forEach(([x,hh])=>{[-1,1].forEach(sd=>{cyl(.025,.025,hh,mBrass,x,hh/2,-1.2+sd*.76,c1,null,10);sph(.04,mBrass,x,hh+.02,-1.2+sd*.76,c1);});
  [hh-.06,hh*.55].forEach(y=>cyl(.016,.016,1.52,mBrass,x,y,-1.2,c1,'z',8));for(let i=-3;i<=3;i++)cyl(.01,.01,hh*.45,mBrass,x,hh*.55+hh*.22,-1.2+i*.19,c1,null,6);});
 /* sofá, mesa, guarda-roupa, lavatório, aquecedor e cortinas: módulo 3l */g.add(c1);ceilLamp(.1,2.6,.1,g,.75,9);
 /* 2ª classe */
 room(3,2.4,2.6,pineT,linoT,g,0,7);const c2=part(G(),'cab2');[.45,1.35].forEach(y=>{box(2,.12,.82,M(0x6e2f1c),-.45,y,6.15,c2);cabBedding(c2,-1.4,.5,y+.06,6.15,.76,0x7a2c2c,1);});[-1.42,.52].forEach(x=>box(.06,1.7,.82,M(0x6e2f1c),x,.85,6.15,c2));
 g.add(c2);ceilLamp(.15,2.4,7.2,g,.5,6);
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
 [-4.5,-1.5,1.5,4.5].forEach(x=>[-4.96,4.96].forEach(z=>{const w=new T.Mesh(new T.PlaneGeometry(1.3,1.8),new T.MeshStandardMaterial({map:leadT,emissive:0xfff0c0,emissiveMap:leadT,emissiveIntensity:.7}));w.position.set(x,1.7,z);w.rotation.y=z>0?PI:0;g.add(w);}));
 [[-3.7,-1.1],[-3.7,1.1],[3.7,-1.1],[3.7,1.1],[0,-1.1],[0,1.1]].forEach(p=>lathe([[.16,0],[.16,.3],[.1,.4],[.1,2.8],[.17,2.95],[.17,3.1]],mWhite,p[0],0,p[1],g,12));lamp(0,2.8,0,g,1,22);lamp(-5,2.8,0,g,.5,12);lamp(5,2.8,0,g,.5,12);
 /* 2ª: painéis de carvalho, mesas longas, cadeiras giratórias fixas */
 room(12,2.8,8,oakT,linoT,g,0,13);const t2=[],c2=[];[-2.4,0,2.4].forEach(z=>{t2.push([0,13+z]);for(let x=-4;x<=4;x+=.8){c2.push([x,13+z-.65,-1],[x,13+z+.65,1]);}});tabs(t2,9,.8,0xfaf8f2);chairs(c2,g,0x8a2a2a);box(1.5,1.2,.6,M(0x4a2c12),-5.2,.6,13,g);lamp(0,2.5,13,g,.9,18);
 /* 3ª: esmalte branco, mesas longas, cadeiras de madeira */
 room(12,2.5,8,pine3T,redFlT,g,0,24);const t3=[],c3=[];[-2.5,0,2.5].forEach(z=>{t3.push([0,24+z]);for(let x=-4.4;x<=4.4;x+=.62){c3.push([x,24+z-.55,-1],[x,24+z+.55,1]);}});tabs(t3,9.6,.7,0xcfae7c);chairs(c3,g,0x9a7447);
 [-3.6,0,3.6].forEach(x=>lampCage(x,2.327,24,g,.75,11));},
 surf:[[-6.6,6.6,-4.6,4.6,0],[-5.6,5.6,9.4,16.6,0],[-5.6,5.6,20.4,27.6,0]]}
};
Object.keys(SETS).forEach((k,i)=>{SETS[k].O=V(i*140-280,-600,0);});
/* superfícies de caminhada dentro do navio (casa de máquinas e caldeiras) */
const WALK={maquinas:{spawn:[-36.5,1.8,0,PI/2],surf:[[-70,-34,-11.5,11.5,1.8]]},caldeiras:(()=>{const q=CALNAV.surfaces(hb);q.S.blk=q.blk;return{spawn:[9.6,1.8,-2.2,.65],surf:q.S};})()};
