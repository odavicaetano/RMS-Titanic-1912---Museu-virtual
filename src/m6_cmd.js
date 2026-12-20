const MLAMP={q:[],i:0,t:0,on:0,a:0};/* estado da lâmpada de sinais da asa de boreste */
/* ================= COMANDO: casa do leme, salas de cartas e de navegação, asas da ponte, telefones, portas estanques ================= */
/* Os espaços ficam no lugar real, dentro do modelo: entra-se pelas portas do próprio navio, que se abrem quando o visitante se aproxima.
   Só a sala do comandante e a sala Marconi, mais a ré, continuam sendo cenários à parte (com transição). */
const CMD={doors:[],ring:0,ringT:0,call:false,ringN:null,hook:null,gong:null,ham:null,wtd:{a:0,tg:0,closed:false,lv:null,lit:-1,t0:0},lights:[],tip:null,tipT:''};
const _cmv=new T.Vector3();
/* itens criados depois do registro inicial: entram na lista de seleção (toque/clique) */
function regItem(it){if(!it)return it;if(!it.clip){root.updateMatrixWorld(true);const c=new T.Box3().setFromObject(it.o).applyMatrix4(new T.Matrix4().copy(root.matrixWorld).invert()).getCenter(new T.Vector3());it.half=c.x<XS?'S':'B';}
 it.o.traverse(o=>{if(!o.isMesh||meshes.indexOf(o)>=0)return;if(it.clip){const cl=m=>{const c=m.clone();c.clippingPlanes=CLIP;return c;};o.material=Array.isArray(o.material)?o.material.map(cl):cl(o.material);}o.userData.real=o.material;o.userData.it=it;let p=o,id=null;while(p){if(p.userData.part){id=p.userData.part;break;}p=p.parent;}o.userData.pid=id;(byPart[id]=byPart[id]||[]).push(o);meshes.push(o);});return it;}
/* texturas de acabamento */
function grainT(base,dark,light){return ctex(256,256,(c,w,h)=>{c.fillStyle=base;c.fillRect(0,0,w,h);for(let i=0;i<70;i++){const y=Math.random()*h,a=Math.random()*.16;c.strokeStyle=(Math.random()<.5?dark:light);c.globalAlpha=a;c.lineWidth=1+Math.random()*2.5;c.beginPath();c.moveTo(0,y);for(let x=0;x<=w;x+=16)c.lineTo(x,y+Math.sin(x*.03+i)*3+Math.sin(x*.11+i*2)*1.2);c.stroke();}c.globalAlpha=1;});}
const cmdMah=grainT('#5e2615','#2a0e05','#8a4426'),cmdTeak=grainT('#8a5a2e','#4a2c12','#b98a55');
const cmdPaint=ctex(256,256,(c,w,h)=>{c.fillStyle='#efeadf';c.fillRect(0,0,w,h);for(let x=0;x<w;x+=32){c.fillStyle='rgba(120,110,90,.16)';c.fillRect(x,0,2,h);c.fillStyle='rgba(255,255,255,.5)';c.fillRect(x+2,0,1,h);}for(let i=0;i<500;i++){c.fillStyle='rgba(90,80,60,'+(Math.random()*.035).toFixed(3)+')';c.fillRect(Math.random()*w,Math.random()*h,2+Math.random()*5,1+Math.random()*3);}},2,1);
const cmdLino=ctex(256,256,(c,w,h)=>{c.fillStyle='#7a4a2c';c.fillRect(0,0,w,h);for(let i=0;i<2600;i++){const v=Math.random();c.fillStyle=v<.5?'rgba(40,20,8,.22)':'rgba(170,110,70,.18)';c.fillRect(Math.random()*w,Math.random()*h,1+Math.random()*3,1+Math.random()*2);}c.strokeStyle='rgba(30,15,5,.35)';c.lineWidth=2;for(let x=0;x<=w;x+=128){c.beginPath();c.moveTo(x,0);c.lineTo(x,h);c.stroke();c.beginPath();c.moveTo(0,x);c.lineTo(w,x);c.stroke();}},3,3);
const cmdChart=ctex(512,384,(c,w,h)=>{c.fillStyle='#ece3c8';c.fillRect(0,0,w,h);c.strokeStyle='rgba(60,90,120,.35)';c.lineWidth=1;for(let x=0;x<w;x+=40){c.beginPath();c.moveTo(x,0);c.lineTo(x,h);c.stroke();}for(let y=0;y<h;y+=40){c.beginPath();c.moveTo(0,y);c.lineTo(w,y);c.stroke();}
 c.fillStyle='#d9c99c';c.strokeStyle='#6a5a3a';c.lineWidth=1.6;[[[0,40],[60,70],[90,140],[70,210],[110,260],[60,330],[0,360]],[[512,20],[470,60],[440,120],[480,170],[430,230],[470,300],[512,330]]].forEach(L=>{c.beginPath();c.moveTo(L[0][0],L[0][1]);L.forEach(p=>c.lineTo(p[0],p[1]));c.lineTo(L[0][0]<1?0:w,L[L.length-1][1]);c.closePath();c.fill();c.stroke();});
 c.strokeStyle='#9a2a1a';c.lineWidth=2;c.setLineDash([8,6]);c.beginPath();c.moveTo(440,150);c.bezierCurveTo(340,170,230,180,100,175);c.stroke();c.setLineDash([]);c.fillStyle='#2a2a2a';c.font='italic 15px Georgia';c.fillText('OCEANO ATLÂNTICO NORTE',190,90,230);c.font='11px Georgia';c.fillText('41°46′N  50°14′W',250,200);
 c.strokeStyle='#2a2a2a';c.beginPath();c.arc(420,300,38,0,7);c.stroke();for(let k=0;k<32;k++){const a=k/32*6.283;c.beginPath();c.moveTo(420+Math.cos(a)*(k%8?32:26),300+Math.sin(a)*(k%8?32:26));c.lineTo(420+Math.cos(a)*38,300+Math.sin(a)*38);c.stroke();}});
const cmdClock=ctex(256,256,(c,w,h)=>{c.fillStyle='#f6f1e3';c.beginPath();c.arc(128,128,124,0,7);c.fill();c.fillStyle='#1d1d1d';c.font='600 26px Georgia';c.textAlign='center';c.textBaseline='middle';for(let i=1;i<=12;i++){const a=i/12*6.283-1.5708;c.fillText(['I','II','III','IIII','V','VI','VII','VIII','IX','X','XI','XII'][i-1],128+Math.cos(a)*96,128+Math.sin(a)*96);}for(let i=0;i<60;i++){const a=i/60*6.283;c.fillRect(128+Math.cos(a)*112-1,128+Math.sin(a)*112-1,i%5?2:4,i%5?2:4);}c.lineWidth=6;c.strokeStyle='#1d1d1d';c.lineCap='round';c.beginPath();c.moveTo(128,128);c.lineTo(128+Math.cos(-1.9)*60,128+Math.sin(-1.9)*60);c.stroke();c.lineWidth=4;c.beginPath();c.moveTo(128,128);c.lineTo(128+Math.cos(-.35)*92,128+Math.sin(-.35)*92);c.stroke();});
function plateT2(txt,bg,fg){return ctex(256,52,(c,w,h)=>{c.fillStyle=bg;c.fillRect(0,0,w,h);c.strokeStyle=fg;c.lineWidth=2;c.strokeRect(4,4,w-8,h-8);c.fillStyle=fg;let fz=24;do{c.font='700 '+fz+'px Georgia,serif';}while(c.measureText(txt).width>w-20&&--fz>9);c.textAlign='center';c.textBaseline='middle';c.fillText(txt,w/2,h/2+1);});}
/* livros: lombadas com tiras douradas, em volumes de verdade (melhora todas as estantes do museu) */
{const cv=document.createElement('canvas');cv.width=256;cv.height=64;const c=cv.getContext('2d');c.fillStyle='#2a1a10';c.fillRect(0,0,256,64);
 for(let x=0;x<256;){const bw=7+Math.random()*10,ht=44+Math.random()*18,col=['#6a2a22','#24402f','#2d2f4c','#6a4c22','#4a2433','#5a1f19','#1f3a2e','#3c2a18'][Math.random()*8|0];c.fillStyle=col;c.fillRect(x,64-ht,bw-1,ht);c.fillStyle='rgba(255,255,255,.08)';c.fillRect(x+1,64-ht,2,ht);c.fillStyle='rgba(0,0,0,.25)';c.fillRect(x+bw-3,64-ht,2,ht);c.fillStyle='#c9a85a';[8,ht-10].forEach(o=>c.fillRect(x+1,64-ht+o,bw-3,1.5));if(bw>11){c.fillStyle='#d8bd73';c.fillRect(x+3,64-ht+18,bw-7,5);}x+=bw;}
 bookT.image=cv;bookT.needsUpdate=true;}
/* luminária de teto (globo fosco preso ao forro): sem esfera flutuando; some quando a câmera está acima da sala sem forro */
function ceilLamp(x,yc,z,g,i,d){const f=G();f.position.set(x,yc,z);g.add(f);cyl(.09,.09,.018,mBrass,0,-.009,0,f,null,18);cyl(.012,.012,.12,mBrass,0,-.07,0,f,null,8);
 const sh=new T.Mesh(new T.LatheGeometry([[.03,0],[.1,-.03],[.15,-.1],[.155,-.13],[.12,-.155],[0,-.16]].map(q=>new T.Vector2(q[0],q[1])),20),new T.MeshStandardMaterial({color:0xfff6e4,emissive:0xffe6b8,emissiveIntensity:.85,roughness:.4,transparent:true,opacity:.96}));sh.position.y=-.12;f.add(sh);
 const l=new T.PointLight(0xffdcae,i||.9,d||8,1.6);l.position.set(x,yc-.35,z);g.add(l);LAMPS.push(f);return l;}

(function(){if(!GL)return;const sup=items.find(i=>i.id==='superestrutura');if(!sup||!WALK.ponte)return;root.updateMatrixWorld(true);
 const inv=new T.Matrix4().copy(root.matrixWorld).invert(),supAll=[];sup.o.traverse(m=>{if((m.isMesh||m.isLineSegments)&&m.geometry&&m.geometry.attributes.position)supAll.push(m);});
 const rbox=m=>{if(!m.geometry.boundingBox)m.geometry.computeBoundingBox();return m.geometry.boundingBox.clone().applyMatrix4(m.matrixWorld).applyMatrix4(inv);};
 const toSup=v=>sup.o.worldToLocal(root.localToWorld(v.clone()));
 const drop=o=>{if(o.parent)o.parent.remove(o);[meshes,lineObjs].forEach(a=>{const i=a.indexOf(o);if(i>=0)a.splice(i,1);});const id=o.userData&&o.userData.pid;if(id&&byPart[id]){const i=byPart[id].indexOf(o);if(i>=0)byPart[id].splice(i,1);}};
 const Y0=29.565,YC=31.95;

 /* ---- portas do modelo: a folha é recortada da superestrutura e ganha dobradiça ---- */
 function hingeDoor(B,hx,hz,sz,label,lab){const h=G();h.position.copy(toSup(V(hx,Y0,hz)));sup.o.add(h);h.updateMatrixWorld(true);let n=0;
  supAll.forEach(m=>{if(!rbox(m).intersectsBox(B))return;if(splitMesh(m,allIn(B),h))n++;});if(!n){sup.o.remove(h);return null;}
  const cx=(B.min.x+B.max.x)/2,dx=cx-hx,d={h:h,a:0,open:-sz*Math.sign(dx)*1.45,c:V(cx,Y0,(B.min.z+B.max.z)/2),lab:lab};
  if(label){const p=new T.Mesh(new T.PlaneGeometry(.24,.05),new T.MeshStandardMaterial({map:plaqueT(label),metalness:.55,roughness:.4}));const zf=(B.min.z+B.max.z)/2-sz*.042;p.position.copy(toSup(V(cx,31.18,zf))).sub(h.position);p.rotation.y=sz>0?PI:0;h.add(p);}
  CMD.doors.push(d);return d;}
 [-1,1].forEach(s=>{
  /* porta de ré da casa do leme → sala de cartas (bombordo) / sala de navegação (boreste) */
  hingeDoor(new T.Box3(V(68.205,29.5,s<0?-3.36:3.225),V(68.915,31.43,s<0?-3.225:3.37)),68.21,s*3.3,s,s<0?'SALA DE CARTAS':'SALA DE NAVEGAÇÃO',s<0?'Sala de cartas':'Sala de navegação');
  /* porta de vante da casa do leme → recanto e asa da ponte */
  hingeDoor(new T.Box3(V(69.325,29.6,s<0?-3.36:3.225),V(70.39,31.78,s<0?-3.225:3.37)),70.37,s*3.3,s,null,'Ponte e asa '+(s<0?'de bombordo':'de boreste'));});

 /* ---- telefones do próprio modelo (antepara de ré da casa do leme): os gongos de chamada do aparelho central
        são separados da malha para tremer quando a gávea liga; nada do modelo é retirado ---- */
 {const gm=supAll.find(m=>m.name==='M_super_53');if(gm){const gg=G();gg.position.copy(toSup(V(68.14,31.53,-.24)));sup.o.add(gg);gg.updateMatrixWorld(true);
   const o=takeComps(gm,c=>c.b.min.z>-.7&&c.b.max.z<.2,gg);if(o){CMD.gong=gg;CMD.ham=gg;CMD.hook=null;}}}
 /* ---- controle das portas estanques: o próprio aparelho do modelo, abaixo do quadro indicador, na antepara de ré da casa do leme.
        A chave preta é separada da malha e gira sobre o eixo do disco de latão; o quadro acende uma lâmpada por porta fechada ---- */
 {const pv=V(68.19,30.963,2.112),hg=G();hg.position.copy(toSup(pv));sup.o.add(hg);hg.updateMatrixWorld(true);
  const LB=new T.Box3(V(68.11,30.915,2.065),V(68.335,31.005,2.265));let nl=0;
  supAll.forEach(m=>{if(!rbox(m).intersectsBox(LB))return;const o=takeComps(m,c=>LB.containsBox(c.b),hg);if(o){nl++;if(o.isMesh){o.material=new T.MeshStandardMaterial({color:0x121212,roughness:.32,metalness:.35,clippingPlanes:CLIP});o.userData.real=o.material;}}});
  if(nl){CMD.wtd.lv=hg;CMD.wtd.a=0;CMD.wtd.tg=0;CMD.wtd.axis='x';}
  /* disco e cubo de latão polido */
  const DB=new T.Box3(V(68.11,30.86,2.0),V(68.27,31.07,2.215)),brass=new T.MeshStandardMaterial({color:0xe0b25a,metalness:.8,roughness:.26,emissive:0x2a1c08,clippingPlanes:CLIP});
  supAll.forEach(m=>{if(!m.isMesh||!rbox(m).intersectsBox(DB)||!/Metal_Aluminum_Anodized_1[02]/.test(m.material.name||''))return;const o=takeComps(m,c=>DB.containsBox(c.b),sup.o);if(o){o.material=brass;o.userData.real=brass;}});
  /* quadro indicador: arte nova (inspirada no filme), com doze lâmpadas que acendem conforme as portas fecham */
  const pm=supAll.find(m=>m.name==='M_super_57');
  if(pm){const W=1024,H=568,base=document.createElement('canvas'),glow=document.createElement('canvas');base.width=glow.width=W;base.height=glow.height=H;
   const LBL=['CARGA','GERADORES\nELÉTRICOS','SALA DA\nTURBINA','MÁQUINAS\nALTERNAT.','CALDEIRAS\nNº 1','CALDEIRAS\nNº 2','CALDEIRAS\nNº 3','CALDEIRAS\nNº 4','CALDEIRAS\nNº 5','CALDEIRAS\nNº 6','CARVOEIRA','PIQUE DE\nVANTE'],N=12,LX=k=>92+k*(W-170)/(N-1);
   const drawBase=()=>{const c=base.getContext('2d');c.fillStyle='#d9d6cc';c.fillRect(0,0,W,H);for(let i=0;i<3000;i++){c.fillStyle='rgba(90,85,70,'+(Math.random()*.05).toFixed(3)+')';c.fillRect(Math.random()*W,Math.random()*H,2,2);}
    c.fillStyle='#161616';c.textAlign='center';c.font='700 58px Georgia,serif';c.fillText('INDICADOR DAS PORTAS ESTANQUES',W/2,78,W-80);c.font='600 22px Georgia,serif';c.fillText('LUZES ACESAS INDICAM PORTAS ESTANQUES FECHADAS',W/2,112,W-80);
    c.strokeStyle='#1a1a1a';c.lineWidth=4;c.beginPath();c.moveTo(40,380);c.bezierCurveTo(250,300,780,300,W-30,350);c.bezierCurveTo(780,420,250,430,40,380);c.stroke();
    c.lineWidth=2.4;for(let k=0;k<N;k++){const x=LX(k),xb=x+((k%2)?14:-14);c.beginPath();c.moveTo(x,186);c.lineTo(x,250);c.lineTo(xb,250);c.lineTo(xb,345+Math.sin(k)*8);c.stroke();c.beginPath();c.moveTo(xb-30,410);c.lineTo(xb-30,470);c.stroke();}
    c.font='600 14px Arial';LBL.forEach((t,k)=>t.split('\n').forEach((l,j)=>c.fillText(l,LX(k),488+j*19,72)));
    for(let k=0;k<N;k++){c.fillStyle='#0d0d0d';c.beginPath();c.arc(LX(k),160,25,0,7);c.fill();c.strokeStyle='#8a7a5a';c.lineWidth=3;c.stroke();}
    c.fillStyle='#4a3a28';[[14,14],[W-14,14],[14,H-14],[W-14,H-14]].forEach(q=>{c.beginPath();c.arc(q[0],q[1],6,0,7);c.fill();});};
   drawBase();const tB=new T.CanvasTexture(base),tG=new T.CanvasTexture(glow);tB.flipY=tG.flipY=false;tB.encoding=T.sRGBEncoding;
   tB.flipY=tG.flipY=true;const pmat=new T.MeshStandardMaterial({map:tB,emissive:0xffffff,emissiveMap:tG,emissiveIntensity:1.8,roughness:.55,clippingPlanes:CLIP});const pl=new T.Mesh(new T.PlaneGeometry(1.1,.585),pmat);pl.position.copy(toSup(V(68.186,31.49,2.19)));pl.rotation.y=PI/2;sup.o.add(pl);
   const lt=supAll.find(m=>m.name==='M_super_56');if(lt)drop(lt);
   CMD.wtdLamps=n=>{const c=glow.getContext('2d');c.fillStyle='#000';c.fillRect(0,0,W,H);const b=base.getContext('2d');drawBase();for(let k=0;k<N;k++){const on=k<n,x=LX(k);if(on){const g=c.createRadialGradient(x,160,2,x,160,30);g.addColorStop(0,'#fff6d8');g.addColorStop(.6,'#ffd27a');g.addColorStop(1,'rgba(255,190,90,0)');c.fillStyle=g;c.beginPath();c.arc(x,160,30,0,7);c.fill();b.fillStyle='#ffe9a8';b.beginPath();b.arc(x,160,22,0,7);b.fill();b.fillStyle='#fffbe8';b.beginPath();b.arc(x-5,155,8,0,7);b.fill();}}tB.needsUpdate=true;tG.needsUpdate=true;};
   CMD.wtdLamps(0);}}
 /* ---- salas de cartas (bombordo) e de navegação (boreste), dentro da casa dos oficiais, atrás da casa do leme ---- */
 const rg=G(),mP=new T.MeshStandardMaterial({map:cmdPaint,roughness:.78}),mF=new T.MeshStandardMaterial({map:cmdLino,roughness:.62}),mCl=M(0xf4f1e8,{roughness:.9}),mSk=new T.MeshStandardMaterial({map:cmdTeak,roughness:.55}),mT2=new T.MeshStandardMaterial({map:cmdMah,roughness:.42});
 const slab=(x0,x1,y0,y1,z0,z1,m,p)=>{const b=new T.Mesh(new T.BoxGeometry(Math.abs(x1-x0),Math.abs(y1-y0),Math.abs(z1-z0)),m);b.position.set((x0+x1)/2,(y0+y1)/2,(z0+z1)/2);(p||rg).add(b);return b;};
 [-1,1].forEach(s=>{const zi=s*3.4,zo=s*6.85,zw=s*6.09,zd=s*5.3,X0=64.4,X1=68.97,Z=v=>s*v,lo=Math.min(zi,zo),hi=Math.max(zi,zo);
  slab(X0,X1,Y0-.02,Y0,lo,hi,mF);slab(X0,X1,YC,YC+.03,lo,hi,mCl);for(let x=X0+.6;x<X1;x+=1.1)slab(x-.05,x+.05,YC-.09,YC,lo,hi,mCl);
  const w=.05,iz=zi+s*w/2,oz=zo-s*w/2;
  slab(X0,68.2,Y0,YC,iz-w/2,iz+w/2,mP);slab(68.92,X1,Y0,YC,iz-w/2,iz+w/2,mP);slab(68.2,68.92,31.43,YC,iz-w/2,iz+w/2,mP);
  slab(X0,X1,Y0,YC,oz-w/2,oz+w/2,mP);
  const wl=Math.min(zw-s*.37,zw+s*.37),wh=Math.max(zw-s*.37,zw+s*.37);slab(X1-w,X1,Y0,YC,lo,hi,mP);
  {const gl=new T.Mesh(new T.PlaneGeometry(wh-wl-.06,1.1),new T.MeshStandardMaterial({color:0xc9dcea,emissive:0x9db4c6,emissiveIntensity:.55,roughness:.15,metalness:.1}));gl.position.set(X1-w-.004,31.28,zw);gl.rotation.y=-PI/2;rg.add(gl);
   slab(X1-w-.03,X1-w,30.7,30.74,wl-.04,wh+.04,mSk);slab(X1-w-.03,X1-w,31.82,31.86,wl-.04,wh+.04,mSk);slab(X1-w-.03,X1-w,30.7,31.86,wl-.04,wl,mSk);slab(X1-w-.03,X1-w,30.7,31.86,wh,wh+.04,mSk);slab(X1-w-.025,X1-w,31.26,31.29,wl,wh,mSk);slab(X1-w-.1,X1-w,30.66,30.7,wl-.06,wh+.06,mSk);}
  const dl=Math.min(zd-s*.45,zd+s*.45),dh=Math.max(zd-s*.45,zd+s*.45);slab(X0,X0+w,Y0,YC,lo,dl,mP);slab(X0,X0+w,Y0,YC,dh,hi,mP);slab(X0,X0+w,31.62,YC,dl,dh,mP);
  /* rodapé e porta de ré (corredor dos oficiais / aposentos do comandante) */
  slab(X0,X1,Y0,Y0+.12,oz-s*.035,oz-s*.025,mSk);slab(X0,68.2,Y0,Y0+.12,iz+s*.025,iz+s*.035,mSk);
  {/* porta de ré: folha presa por dobradiça no batente; abre para a sala da frente quando o visitante se aproxima (boreste: aposentos do comandante; bombordo: corredor dos oficiais) */
   const hp=G();hp.position.set(X0+.03,Y0,zd-s*.44);rg.add(hp);const lf=new T.Mesh(new T.PlaneGeometry(.88,2.04),new T.MeshStandardMaterial({map:doorT,roughness:.6,side:DS}));lf.position.set(0,1.02,s*.44);lf.rotation.y=PI/2;hp.add(lf);
   [-.03,.03].forEach(o=>knob(hp,o,1.052,s*.44,o<0?-1:1,0,.275*s,0));[.2,1.85].forEach(y=>slab(-.02,.02,y,y+.12,s>0?-.01:-.03,s>0?.03:.01,mBrass,hp));
   CMD.doors.push({h:hp,a:0,open:s*1.45,c:V(X0,Y0,zd),lab:s>0?'Aposentos do comandante':'Corredor dos oficiais'});}
  const pq=new T.Mesh(new T.PlaneGeometry(.26,.054),new T.MeshStandardMaterial({map:plaqueT(s<0?'ALOJAMENTO DOS OFICIAIS':'COMANDANTE'),metalness:.55,roughness:.4}));pq.rotation.y=PI/2;pq.position.set(.012,1.6,s*.44);rg.children[rg.children.length-1].add(pq);
  CMD.lights.push(ceilLamp(66.7,YC-.01,Z(5.1),rg,.7,7));
  const f=G();f.position.set(0,Y0,0);rg.add(f);
  if(s<0){/* sala de cartas: mesa de cartas sob a janela, gaveteiro, cronômetros, dois relógios-mestre, livros de sinais */
   slab(68.12,68.95,.0,.88,-6.75,-5.15,mT2,f);slab(68.08,68.97,.88,.93,-6.79,-5.11,mT2,f);
   for(let r=0;r<5;r++)for(let q=0;q<2;q++){slab(68.105,68.115,.1+r*.155,.22+r*.155,-6.7+q*.8,-5.98+q*.8,mSk,f);slab(68.098,68.104,.155+r*.155,.168+r*.155,-6.4+q*.8,-6.28+q*.8,mBrass,f);}
   const ch=new T.Mesh(new T.PlaneGeometry(.78,1.25),new T.MeshStandardMaterial({map:cmdChart,roughness:.85}));ch.rotation.x=-PI/2;ch.rotation.z=PI/2;ch.position.set(68.52,.935,-5.95);f.add(ch);
   [[-6.2,.0],[-6.05,.04]].forEach(q=>{const r=slab(68.3,68.8,.936,.948,q[0]-.02,q[0]+.02,M(0x1a1a1a,{roughness:.3}),f);r.rotation.y=.15+q[1];});
   const dv=G();dv.position.set(68.35,.95,-5.55);f.add(dv);[-.25,.25].forEach(a=>{const c=cyl(.004,.004,.18,mBrass,0,0,0,dv,null,6);c.rotation.z=PI/2+a;c.rotation.y=.3;});
   const cb=G();cb.position.set(68.55,.93,-5.3);f.add(cb);box(.2,.13,.2,mT2,0,.065,0,cb);box(.16,.005,.16,M(0x1a1410),0,.131,0,cb);const cf=new T.Mesh(new T.CircleGeometry(.065,24),new T.MeshStandardMaterial({map:cmdClock,roughness:.3}));cf.rotation.x=-PI/2;cf.position.y=.134;cb.add(cf);
   [66.1,67.0].forEach(x=>{const c=G();c.position.set(x,1.62,-3.425);c.rotation.y=PI;f.add(c);box(.34,.46,.06,mT2,0,0,.03,c);const fc=new T.Mesh(new T.CircleGeometry(.12,28),new T.MeshStandardMaterial({map:cmdClock,roughness:.3}));fc.position.set(0,.06,.062);c.add(fc);const rr=new T.Mesh(new T.TorusGeometry(.124,.008,6,28),mBrass);rr.position.set(0,.06,.063);c.add(rr);const pl=new T.Mesh(new T.PlaneGeometry(.22,.04),new T.MeshStandardMaterial({map:plateT2('RELÓGIO-MESTRE','#d9bd75','#2a1a08'),metalness:.4,roughness:.4}));pl.position.set(0,-.15,.062);c.add(pl);});
   shelf(f,65.6,-6.6,0,1.4);chair(f,67.75,-5.95,-PI/2,0x5a2a1a);
  }else{/* sala de navegação: mesa de reunião, cadeiras, sofá de couro, barômetro, estante de cartas */
   stab(f,66.5,5.1,1.5,.95,0x5a2a18);[[66.05,4.4,0],[66.95,4.4,0],[66.5,5.85,PI]].forEach(q=>chair(f,q[0],q[1],q[2],0x3a2a1a));
   sofa(f,66.6,6.43,PI,0x3a2416,2.2);shelf(f,64.62,4.0,PI/2,1.2);
   const br=G();br.position.set(67.6,1.4,3.43);f.add(br);box(.12,.9,.04,mT2,0,0,.02,br);const bd=new T.Mesh(new T.CircleGeometry(.09,24),new T.MeshStandardMaterial({map:cmdClock,roughness:.3}));bd.position.set(0,.3,.045);br.add(bd);cyl(.012,.012,.55,M(0xd9d4c4,{roughness:.2}),0,-.12,.045,br,null,8);
   const cr=G();cr.position.set(68.55,0,5.0);f.add(cr);box(.7,.8,1.2,mT2,0,.4,0,cr);for(let i=0;i<6;i++)box(.68,.012,1.18,mSk,0,.1+i*.12,0,cr);}
 });
 {const C=SETS.capitao,old=C.doors;C.doors=[];const cg=G();try{C.build(cg);}finally{C.doors=old;}
  /* sem portas de cenário (a passagem é a porta real), sem a parede de vante (a da sala de navegação faz esse papel) e sem luzes próprias */
  const kill=[];cg.traverse(o=>{if(o.userData&&o.userData.door)kill.push(o);if(o.isLight)kill.push(o);if(o.isMesh&&o.geometry&&o.geometry.type==='PlaneGeometry'&&Math.abs(o.position.x+4)<.05&&Math.abs(o.rotation.y-PI/2)<.01)kill.push(o);});
  kill.forEach(o=>o.parent&&o.parent.remove(o));/* a estante que ficava junto à antiga porta de cenário tamparia a passagem: vai para a parede oposta */cg.children.forEach(o=>{if(Math.abs(o.position.x+3.8)<.2&&Math.abs(o.position.z+.3)<.35){o.position.x=3.62;o.position.z=.9;o.rotation.y+=PI;}});const k=(YC-Y0)/2.6;cg.scale.set(1,k,1);cg.rotation.y=PI;cg.position.set(60.4,Y0,4.75);rg.add(cg);
  CMD.lights.push(ceilLamp(62.2,YC-.01,4.75,rg,.6,6),ceilLamp(57.8,YC-.01,4.75,rg,.5,6));}
 /* corredor dos oficiais, a bombordo, da sala de cartas até a antepara de ré da casa (x 41,4); portas fechadas das cabines dos oficiais no lado de dentro */
 /* o teto da casa dos oficiais desce para a ré (31,75 m sobre a Marconi): o corredor e a estação ficam abaixo dele */
 const YK=31.66;
 {const z0=-5.85,z1=-4.75,xa=41.4,xb=64.4;slab(xa,xb,Y0-.02,Y0,z0,z1,mF);slab(xa,xb,YK,YK+.03,z0,z1,mCl);slab(xa,xb,Y0,YK,z0-.05,z0,mP);slab(xa,xa+.05,Y0,YK,z0,z1,mP);
  slab(xa,xb,Y0,Y0+.12,z0,z0+.01,mSk);slab(50,xb,Y0,YK,z1,z1+.05,mP);slab(50,xb,Y0,Y0+.12,z1-.01,z1,mSk);
  [52.6,55.6,58.6,61.6].forEach(x=>{const d=new T.Mesh(new T.PlaneGeometry(.78,2),new T.MeshStandardMaterial({map:doorT,roughness:.6}));d.position.set(x,Y0+1,z1-.012);d.rotation.y=PI;rg.add(d);knob(rg,x,Y0+1.02,z1-.012,0,-1,.25,0);
   [[-.42,1,.04,2.06],[.42,1,.04,2.06],[0,2.04,.88,.05]].forEach(q=>slab(x+q[0]-q[2]/2,x+q[0]+q[2]/2,Y0+q[1]-q[3]/2,Y0+q[1]+q[3]/2,z1-.02,z1,mSk));});
  [61,55,48.5,43].forEach(x=>CMD.lights.push(ceilLamp(x,YK-.01,-5.3,rg,.45,5)));}
 /* estação Marconi: o cenário existente, girado e encaixado a bombordo da linha de centro (x 41,4–50; z −4,75 a −1,75), na zona da ficha;
    a parede da sala de operação voltada para o corredor ganha o vão da porta e uma porta de dobradiça */
 {const R=SETS.radio,old=R.doors;R.doors=[];const mg=G();try{R.build(mg);}finally{R.doors=old;}const kill=[];
  mg.traverse(o=>{if(o.userData&&o.userData.door)kill.push(o);if(o.isLight)kill.push(o);if(o.isMesh&&o.geometry&&o.geometry.type==='PlaneGeometry'&&Math.abs(o.position.x)<.05&&Math.abs(o.position.z-1.5)<.05&&Math.abs(Math.abs(o.rotation.y)-PI)<.01)kill.push(o);});
  kill.forEach(o=>o.parent&&o.parent.remove(o));mg.scale.set(1,(YK-Y0-.02)/2.4,1);mg.rotation.y=PI;mg.position.set(45.8,Y0,-3.25);rg.add(mg);
  const zw=-4.75;slab(44,46.25,Y0,YK,zw-.05,zw,mP);slab(47.15,47.6,Y0,YK,zw-.05,zw,mP);slab(46.25,47.15,Y0+2.06,YK,zw-.05,zw,mP);
  [[46.25-.03,46.25+.02],[47.15-.02,47.15+.03]].forEach(q=>slab(q[0],q[1],Y0,Y0+2.08,zw-.07,zw+.02,mSk));slab(46.22,47.18,Y0+2.04,Y0+2.09,zw-.07,zw+.02,mSk);
  const hp=G();hp.position.set(47.13,Y0,zw-.02);rg.add(hp);const lf=new T.Mesh(new T.PlaneGeometry(.86,2.02),new T.MeshStandardMaterial({map:doorT,roughness:.6,side:DS}));lf.position.set(-.43,1.01,0);hp.add(lf);
  [-.03,.03].forEach(o=>knob(hp,-.43,1.03,o,0,o<0?-1:1,.3,0));CMD.doors.push({h:hp,a:0,open:1.45,c:V(46.7,Y0,zw),lab:'Estação Marconi'});
  CMD.lights.push(ceilLamp(45.8,YK-.01,-3.25,rg,.6,6),ceilLamp(42.6,YK-.01,-3.25,rg,.4,4),ceilLamp(49,YK-.01,-3.25,rg,.4,4));}
 /* ginásio: o cenário existente (13 × 5,5 m), a boreste, logo a ré da entrada de boreste da Grande Escadaria (x 18–31; z 2,85–8,35).
    Espelhado para a porta do convés ficar na ponta de vante, junto à entrada da escadaria, como nas descrições do navio.
    A porta de ligação com o vestíbulo da escadaria fica fechada (a escadaria continua sendo um cenário à parte). */
 {const GY=29.27,sy=(31.72-GY)/2.9,R=SETS.ginasio,mg=G();R.build(mg);const kill=[];let ow=null;
  mg.traverse(o=>{if(o.isLight)kill.push(o);else if(o.userData&&o.userData.door){if(o.position.x<-6)delete o.userData.door;else kill.push(o);}
   else if(o.isMesh&&o.geometry&&o.geometry.type==='PlaneGeometry'&&Math.abs(o.position.z-2.75)<.01&&Math.abs(Math.abs(o.rotation.y)-PI)<.01&&o.geometry.parameters.width>12)ow=o;});
  kill.forEach(o=>o.parent&&o.parent.remove(o));const wm=ow.material;ow.parent.remove(ow);
  mg.traverse(o=>{if(o.isMesh){o.material=o.material.clone();o.material.side=DS;}});
  mg.scale.set(-1,sy,1);mg.position.set(24.5,GY,5.6);rg.add(mg);
  const H=2.9*sy,zw=8.33,zx=8.36;slab(18,29.75,GY,GY+H,zw,zx,wm);slab(30.65,31,GY,GY+H,zw,zx,wm);slab(29.75,30.65,GY+2.07,GY+H,zw,zx,wm);
  [[29.72,29.77],[30.63,30.68]].forEach(q=>slab(q[0],q[1],GY,GY+2.09,zw-.03,zx+.05,mSk));slab(29.72,30.68,GY+2.05,GY+2.1,zw-.03,zx+.05,mSk);
  slab(29.75,30.65,28.86,GY-.2,zx,8.78,mF);slab(29.75,30.65,GY-.2,GY,zw,zx+.1,mF);
  const hp=G();hp.position.set(30.64,GY,zx-.01);rg.add(hp);const lf=new T.Mesh(new T.PlaneGeometry(.88,2.04),new T.MeshStandardMaterial({map:doorT,roughness:.6,side:DS}));lf.position.set(-.45,1.02,0);hp.add(lf);
  [-.03,.03].forEach(o=>knob(hp,-.8,1.03,o,0,o<0?-1:1,.3,0));CMD.doors.push({h:hp,a:0,open:-1.45,c:V(30.2,GY,zx),lab:'Ginásio'});
  CMD.lights.push(ceilLamp(27.5,GY+H-.01,5.6,rg,.6,7),ceilLamp(21.5,GY+H-.01,5.6,rg,.6,7));
  /* vão da porta na antepara externa do modelo: o trecho da parede dentro desta caixa não é desenhado (desligado no explodido) */
  const sup=items.find(i=>i.id==='superestrutura');if(sup){root.updateMatrixWorld(true);const inv=new T.Matrix4().copy(root.matrixWorld).invert(),bx=new T.Box3(V(29.75,GY-.05,8.15),V(30.65,GY+2.06,8.8));
   CMD.cut={on:{value:1},inv:{value:new T.Matrix4()},mn:{value:bx.min},mx:{value:bx.max}};const U=CMD.cut;
   sup.o.traverse(o=>{if(!o.isMesh||!o.geometry)return;const b=new T.Box3().setFromObject(o).applyMatrix4(inv);if(!b.intersectsBox(bx))return;
    const m=o.material.clone(),pv=o.material.onBeforeCompile;m.onBeforeCompile=(sh,r)=>{if(pv)pv.call(m,sh,r);Object.assign(sh.uniforms,{uCutOn:U.on,uCutInv:U.inv,uCutMn:U.mn,uCutMx:U.mx});
     sh.vertexShader='varying vec3 vCutW;\n'+sh.vertexShader.replace('#include <worldpos_vertex>','#include <worldpos_vertex>\nvCutW=(modelMatrix*vec4(transformed,1.)).xyz;');
     sh.fragmentShader='uniform float uCutOn;uniform mat4 uCutInv;uniform vec3 uCutMn,uCutMx;varying vec3 vCutW;\n'+sh.fragmentShader.replace('void main() {','void main() {\nif(uCutOn>.5){vec3 cq=(uCutInv*vec4(vCutW,1.)).xyz;if(all(greaterThan(cq,uCutMn))&&all(lessThan(cq,uCutMx)))discard;}');};
    m.customProgramCacheKey=()=>'cutGin';if(o.userData.real===o.material)o.userData.real=m;o.material=m;});}}
 regItem(add('interiorComando',rg,{ex:V(0,34.5,0),shell:true,layer:'super'}));
 CMD.lights.forEach(l=>l.visible=false);

 /* ---- pisos caminháveis: ponte (seguindo a curva da frente), asas e cabines das asas, recantos, casa do leme, portas e salas ---- */
 const W=WALK.ponte,y=29.62;W.surf=[[72.45,76.45,-4.5,4.5,y],[68.4,71.3,-3.1,3.1,y]];
 [-1,1].forEach(s=>{const R=(x0,x1,a,b)=>W.surf.push([x0,x1,s>0?a:-b,s>0?b:-a,y]);
  R(72.45,76.1,4.5,6.2);R(72.45,75.4,6.2,7.4);R(72.4,74.75,7.4,8.4);R(72.1,74.15,8.4,9.4);R(71.95,73.55,9.4,14.35);
  R(69.45,72.6,3.75,6.75);R(69.45,70.3,3.0,3.85);R(68.3,68.85,3.0,3.7);R(64.65,68.75,3.65,6.6);});
 W.surf.push([64.15,64.75,4.95,5.65,y],[56.75,64.2,3.0,6.5,y],[64.15,64.75,-5.65,-4.95,y],[41.6,64.3,-5.7,-4.9,y],[46.3,47.1,-4.95,-4.55,y],[41.6,49.8,-4.6,-1.95,y],[18.4,30.6,3.25,7.95,29.325],[29.8,30.6,7.9,8.42,29.325],[29.8,30.6,8.42,8.9,29.125]);(W.surf.blk=W.surf.blk||[]).push([26.5,28.8,3.6,5.1],[22.8,25.2,4.2,5.0],[19.5,21.8,4.0,5.2],[18.7,19.3,6.7,7.3],[30.3,30.6,6.55,7.55],[43.94,44.06,-3.8,-1.7],[43.94,44.06,-4.8,-4.5],[47.54,47.66,-3.8,-1.7],[47.54,47.66,-4.8,-4.5],[44.2,47.4,-2.6,-1.7],[59.72,59.88,4.2,6.9],[56.75,58.9,5.3,6.9],[61.1,62.9,5.5,6.9]);
 W.doors=[
  /* convés dos Botes: entradas laterais da casa da Grande Escadaria (a ré dos aposentos dos oficiais) e porta do ginásio, a boreste; posições aproximadas */
  {p:[40,28.98,8.75],n:[0,1],t:'escadaria'},{p:[40,28.98,-8.75],n:[0,-1],t:'escadaria'}];
 [[40,8.75,'Grande Escadaria — entrada do convés dos Botes'],[40,-8.75,'Grande Escadaria — entrada do convés dos Botes']].forEach(q=>CMD.doors.push({room:true,c:V(q[0],28.98,q[1]),lab:q[2]}));
 

 /* ---- asa de boreste: lâmpada de sinais Morse e foguetes de socorro (usados por Boxhall na noite do naufrágio); forma aproximada ----
    Lâmpada elétrica de sinais sobre pedestal, com a cabeça acima da proteção da asa (topo a ~1,38 m do piso) para o facho passar livre.
    O operador abria e fechava um obturador de palhetas: luz contínua por trás, pontos e traços formados pelas palhetas. */
 {const y=29.62,br=M(0xb8924a,{metalness:.8,roughness:.32}),blk=M(0x1c1c1c,{roughness:.6}),wdB=M(0x6e4a28,{roughness:.7});
  const lm=G();cyl(.09,.12,.05,blk,73.62,y+.025,11.2,lm,null,14);cyl(.035,.045,1.55,blk,73.62,y+.8,11.2,lm,null,10);
  const hd=G();hd.position.set(73.62,y+1.73,11.2);hd.rotation.y=-.3;
  box(.26,.3,.26,br,0,0,0,hd);cyl(.13,.13,.04,br,.13,0,0,hd,'x',24);cyl(.035,.045,.1,br,0,.19,0,hd,null,10);box(.1,.03,.2,br,0,.25,0,hd);
  const lens=cyl(.11,.11,.02,M(0xf4f1e2,{emissive:0xfff2d0,emissiveIntensity:.05,roughness:.15}),.152,0,0,hd,'x',24);
  /* obturador: cinco palhetas horizontais na frente da lente; fechadas ficam em pé, abertas giram 90° */
  const sl=[];for(let i=0;i<5;i++){const p=G();p.position.set(.17,-.088+i*.044,0);box(.012,.046,.25,br,0,0,0,p);hd.add(p);sl.push(p);}
  /* gatilho do obturador atrás da cabeça e alça */
  const tr=G();tr.position.set(-.14,-.06,0);box(.12,.02,.03,blk,-.06,0,0,tr);hd.add(tr);box(.03,.12,.03,blk,-.15,.02,.0,hd);lm.add(hd);
  /* facho (cone aditivo, mais forte junto à lente) e brilho da lente */
  const bt=ctex(4,128,(c,w,h)=>{const g2=c.createLinearGradient(0,0,0,h);g2.addColorStop(0,'rgba(255,255,255,1)');g2.addColorStop(.3,'rgba(255,255,255,.35)');g2.addColorStop(1,'rgba(255,255,255,0)');c.fillStyle=g2;c.fillRect(0,0,w,h);});
  const bm=new T.MeshBasicMaterial({color:0xfff3dc,map:bt,transparent:true,opacity:0,blending:T.AdditiveBlending,depthWrite:false,side:DS});
  const L=36,beam=new T.Mesh(new T.ConeGeometry(1.6,L,24,1,true),bm);beam.rotation.z=PI/2;beam.position.set(.17+L/2,0,0);beam.userData.noPick=true;beam.visible=false;hd.add(beam);
  const gt=ctex(64,64,(c,w,h)=>{const g2=c.createRadialGradient(32,32,0,32,32,32);g2.addColorStop(0,'rgba(255,250,235,1)');g2.addColorStop(.25,'rgba(255,240,200,.6)');g2.addColorStop(1,'rgba(255,240,200,0)');c.fillStyle=g2;c.fillRect(0,0,w,h);});
  const glare=new T.Sprite(new T.SpriteMaterial({map:gt,color:0xffffff,transparent:true,opacity:0,blending:T.AdditiveBlending,depthWrite:false}));glare.position.set(.2,0,0);glare.scale.set(1.6,1.6,1);glare.userData.noPick=true;hd.add(glare);
  regItem(add('lampadaMorse',lm,{layer:'ext',clip:false}));
  MLAMP.sl=sl;MLAMP.tr=tr;MLAMP.lens=lens;MLAMP.beam=beam;MLAMP.bm=bm;MLAMP.glare=glare;
  /* foguetes: soquete de ferro preso por duas braçadeiras à face interna da proteção (x≈73,87), com a boca acima do topo; caixa no piso */
  const rk=G();const so=cyl(.045,.05,.42,blk,73.79,y+1.36,12.25,rk,null,12);[y+1.22,y+1.46].forEach(yy=>{box(.1,.035,.11,blk,73.82,yy,12.25,rk);});
  box(.7,.3,.4,wdB,72.5,y+.15,12.1,rk);box(.72,.04,.42,M(0x5a3a1e,{roughness:.7}),72.5,y+.32,12.1,rk);for(let i=0;i<4;i++)cyl(.03,.03,.5,M(0xdedad0),72.32+i*.12,y+.16,12.1,rk,'x',8);
  regItem(add('foguetes',rk,{layer:'ext',clip:false}));}
 /* sequenciador da lâmpada: unidade de 0,16 s (ritmo plausível de sinalização luminosa manual); ponto = 1, traço = 3, intervalo entre
    sinais = 1, entre letras = 3, entre palavras = 7. SOS vai como um só sinal (...---...), sem pausa entre as letras. Demonstração, não reprodução de um sinal do Titanic. */
 function lampSeq(groups){const u=.16,q=[];groups.forEach((w,wi)=>{if(wi)q.push([0,7*u]);w.forEach((ch,ci)=>{if(ci)q.push([0,3*u]);ch.split('').forEach((s,si)=>{if(si)q.push([0,u]);q.push([1,(s==='-'?3:1)*u]);});});});q.push([0,u]);return q;}
 function lampPlay(k){const sos='...---...',aa=MORSE.A+MORSE.A;MLAMP.q=k==='sos'?lampSeq([[sos],[sos]]):lampSeq([[aa],[aa],[aa]]);MLAMP.i=0;MLAMP.t=0;MLAMP.k=k;ac();
  if(S.walk==='ponte')flash(k==='sos'?'Lâmpada: SOS  ···−−−···  (demonstração)':'Lâmpada: chamada geral AA AA AA  (demonstração)');}
 document.addEventListener('click',e=>{const b=e.target&&e.target.closest&&e.target.closest('[data-lamp]');if(b){e.preventDefault();lampPlay(b.dataset.lamp);}});
 MLAMP.step=lampStep;
 function lampClick(){if(!AC||!S.snd)return;try{lay({D:.035,ty:'bandpass',f:2200,q:3,v:.06,a:.002});}catch(_){}}
 function lampStep(dt){const L=MLAMP;if(!L.sl)return;let want=0;if(L.q.length){L.t+=dt;while(L.i<L.q.length&&L.t>=L.q[L.i][1]){L.t-=L.q[L.i][1];L.i++;}if(L.i>=L.q.length){L.q=[];}else want=L.q[L.i][0];}
  if(want!==L.on){L.on=want;lampClick();}const a0=L.a;L.a+=(want-L.a)*Math.min(1,dt*45);if(Math.abs(L.a-a0)<1e-4&&L.a<.002&&!want)return;
  const a=L.a;L.sl.forEach(p=>p.rotation.z=a*PI/2);L.tr.rotation.z=-.35*a;L.lens.material.emissiveIntensity=.05+2.2*a;const nt=S.night?1.5:1;L.bm.opacity=.16*a*nt;L.beam.visible=a>.01;L.glare.material.opacity=Math.min(1,a*1.1);}
 /* ---- dica discreta perto de portas (substitui as placas grandes) ---- */
 const tip=document.createElement('div');tip.id='doorTip';tip.style.cssText='position:fixed;left:50%;bottom:132px;transform:translateX(-50%);padding:6px 12px;border-radius:8px;background:rgba(14,22,34,.72);color:#efe3c2;font:500 13px/1.2 Barlow,system-ui,sans-serif;letter-spacing:.03em;pointer-events:none;opacity:0;transition:opacity .35s;z-index:30';document.body.appendChild(tip);CMD.tip=tip;
})();

/* ---- gávea: porta curva no mastro, logo abaixo do sino (o vigia subia pela escada dentro do mastro oco) ---- */
(function(){if(!GL)return;const mg=items.find(i=>i.id==='mastro');if(!mg)return;const fm=mg.o.children[0]||mg.o;root.updateMatrixWorld(true);
 const R=.343,W=.44,H=1.22,Yb=37.06;
 /* superfície recortada (cantos arredondados) enrolada no cilindro do mastro */
 const mask=(rr,frame)=>ctex(128,256,(c,w,h)=>{c.fillStyle='#000';c.fillRect(0,0,w,h);const rp=(x,y,ww,hh,r)=>{c.beginPath();c.moveTo(x+r,y);c.arcTo(x+ww,y,x+ww,y+hh,r);c.arcTo(x+ww,y+hh,x,y+hh,r);c.arcTo(x,y+hh,x,y,r);c.arcTo(x,y,x+ww,y,r);c.closePath();};c.fillStyle='#fff';rp(2,2,w-4,h-4,rr);c.fill();if(frame){c.fillStyle='#000';rp(14,14,w-28,h-28,rr*.8);c.fill();}});
 const wrapG=(w,h,r)=>{const g=new T.PlaneGeometry(w,h,24,2),p=g.attributes.position;for(let i=0;i<p.count;i++){const x=p.getX(i),y=p.getY(i),f=-x/r;p.setXYZ(i,r*Math.cos(f),y+h/2,r*Math.sin(f));}g.computeVertexNormals();return g;};
 const dg=G();dg.position.set(97.31,Yb,0);dg.rotation.z=.17;
 const mM=new T.MeshStandardMaterial({color:0xc9a66b,roughness:.62,alphaMap:mask(44),alphaTest:.5,side:T.DoubleSide});
 const hole=new T.Mesh(wrapG(W,H,R+.003),new T.MeshStandardMaterial({color:0x121110,roughness:1,alphaMap:mask(44),alphaTest:.5,side:T.DoubleSide}));dg.add(hole);
 const fr=new T.Mesh(wrapG(W+.07,H+.07,R+.007),new T.MeshStandardMaterial({color:0xb8945c,roughness:.55,alphaMap:mask(50,true),alphaTest:.5,side:T.DoubleSide}));fr.position.y=-.035;dg.add(fr);
 const fh=W/(2*R),hg=G();hg.position.set((R+.012)*Math.cos(-fh),0,(R+.012)*Math.sin(-fh));dg.add(hg);
 const leaf=new T.Mesh(wrapG(W-.01,H-.01,R+.012),mM);leaf.position.set(-hg.position.x,.005,-hg.position.z);hg.add(leaf);
 const kb=sph(.02,mBrass,(R+.035)*Math.cos(.32*fh*2),H*.5,(R+.035)*Math.sin(.32*fh*2),dg);hg.attach(kb);
 [.18,H-.2].forEach(y=>{const b=box(.03,.05,.05,M(0x6b5a3c,{metalness:.5}),(R+.02)*Math.cos(-fh),y,(R+.02)*Math.sin(-fh),dg);dg.remove(b);hg.attach(b);});
 GLX.nestDoor=hg;regItem(add('portaGavea',dg,{layer:'ext',clip:false}));root.updateMatrixWorld(true);fm.updateMatrixWorld(true);fm.attach(dg);})();

/* ---- telefone da gávea e chave das portas estanques: som, animação e diálogo ---- */
function cmdTrill(n,f1,f2,rate,vol){const a=AC;if(!a)return null;try{const t=a.currentTime,o1=a.createOscillator(),o2=a.createOscillator(),lfo=a.createOscillator(),lg=a.createGain(),vca=a.createGain(),g=a.createGain(),bp=a.createBiquadFilter();
 o1.type='triangle';o1.frequency.value=f1;o2.type='square';o2.frequency.value=f2;lfo.type='square';lfo.frequency.value=rate;lg.gain.value=.5;vca.gain.value=.5;lfo.connect(lg);lg.connect(vca.gain);bp.type='bandpass';bp.frequency.value=2200;bp.Q.value=.8;
 o1.connect(vca);o2.connect(vca);vca.connect(bp);bp.connect(g);g.connect(out());g.gain.setValueAtTime(0,t);for(let k=0;k<n;k++){g.gain.setValueAtTime(vol,t+k*1.7);g.gain.setValueAtTime(vol,t+k*1.7+1.05);g.gain.linearRampToValueAtTime(0,t+k*1.7+1.1);}
 const end=t+n*1.7+.2;[o1,o2,lfo].forEach(o=>{o.start(t);o.stop(end);});return{g:g,stop(){try{const u=a.currentTime;g.gain.cancelScheduledValues(u);g.gain.setValueAtTime(g.gain.value,u);g.gain.linearRampToValueAtTime(0,u+.06);[o1,o2,lfo].forEach(o=>o.stop(u+.1));}catch(e){}}};}catch(e){return null;}}
function phoneRing(auto){if(!CMD.gong||CMD.call)return;ac();CMD.call=true;CMD.ring=1;CMD.ringT=performance.now();CMD.ringN=cmdTrill(4,1150,1390,24,.07);
 if(S.walk==='ponte'||S.tab==='gavea')flash('Telefone da gávea tocando na casa do leme — toque no aparelho CROW’S NEST para atender');
 if(auto)setTimeout(()=>{if(CMD.call)phoneAnswer(true);},1900);else setTimeout(()=>{if(CMD.call&&CMD.ring){CMD.ring=0;CMD.call=false;}},7600);}
function phoneAnswer(auto){if(!CMD.call){return false;}CMD.call=false;CMD.ring=0;if(CMD.ringN)CMD.ringN.stop();CMD.ringN=null;CMD.lift=performance.now();
 const L=['Fleet: “Is there anyone there?” — Há alguém aí?','Moody: “Yes. What do you see?” — Sim. O que você vê?','Fleet: “Iceberg right ahead!” — Iceberg bem à frente!','Moody: “Thank you.” — e avisa o primeiro oficial Murdoch.'];
 L.forEach((s,i)=>setTimeout(()=>flash(s),i*2300));return true;}
function wtdToggle(force){const W=CMD.wtd;if(force!==undefined&&W.closed===force)return;ac();W.closed=force!==undefined?force:!W.closed;W.tg=W.closed?1.25:0;W.t0=performance.now();
 tone(120,.12,'square',.05);tone(85,.25,'sine',.12,.05);tone(2400,.03,'square',.02,.06);if(W.closed){cmdTrill(1,880,1060,18,.035);setTimeout(()=>{tone(48,1.2,'sine',.12);tone(62,.9,'triangle',.05,.1);},1300);}
 if(force===undefined)flash(W.closed?'Chave em CLOSED: o eletroímã solta as portas estanques das salas de caldeiras e máquinas, que descem pelo próprio peso.':'Chave em OPEN: as portas só se reabrem à mão, no local.');}
function cmdReset(){if(CMD.ringN)CMD.ringN.stop();CMD.call=false;CMD.ring=0;CMD.wtd.closed=false;CMD.wtd.tg=0;}
function cmdStep(dt){if(CMD.cut){CMD.cut.inv.value.copy(root.matrixWorld).invert();CMD.cut.on.value=S.ex>.01?0:1;}const now=performance.now(),k=Math.min(1,dt*7);if(MLAMP.step)MLAMP.step(dt);
 /* portas: abrem com o visitante perto, fecham devagar quando ele se afasta */
 let tipS='';if(S.walk==='ponte'){CMD.doors.forEach(d=>{const r=Math.hypot(F.p.x-d.c.x,F.p.z-d.c.z);if(r<1.5&&d.lab)tipS=d.lab;if(d.h){const tg=r<1.55?d.open:(r>2.3?0:null);if(tg!==null)d.a+=(tg-d.a)*Math.min(1,dt*(tg?4:2.2));d.h.rotation.y=d.a;}});}
 else CMD.doors.forEach(d=>{if(d.h&&d.a){d.a+=(0-d.a)*k;d.h.rotation.y=d.a;}});
 if(CMD.tip&&tipS!==CMD.tipT){CMD.tipT=tipS;if(tipS)CMD.tip.textContent='Porta: '+tipS;CMD.tip.style.opacity=tipS?1:0;}
 const inR=S.walk==='ponte';CMD.lights.forEach(l=>{if(l.visible!==inR)l.visible=inR;});
 /* telefone tocando: os gongos do aparelho do modelo vibram */
 if(CMD.gong){const ring=CMD.ring&&((now-CMD.ringT)%1700)<1050;const g=CMD.gong;if(!g.userData.p0)g.userData.p0=g.position.clone();g.position.copy(g.userData.p0);if(ring){g.position.y+=.0025*Math.sin(now*.45);g.position.z+=.0018*Math.sin(now*.37);}}
 const W=CMD.wtd;if(W.lv){W.a+=(W.tg-W.a)*Math.min(1,dt*5);W.lv.rotation.x=W.a;}
 if(CMD.wtdLamps){const want=W.closed?Math.min(12,Math.floor((now-(W.t0||0))/450)):0;if(want!==W.lit){W.lit=want;CMD.wtdLamps(want);}}
 if(GLX.nestDoor){const tg=S.nestOpen?1.5:0;GLX.nestDoor.rotation.y+=(tg-GLX.nestDoor.rotation.y)*Math.min(1,dt*3);}
 /* luminárias das salas: escondidas quando se olha de cima de um cenário sem forro */
 if(S.visit&&!S.fp){LAMPS.forEach(f=>{f.getWorldPosition(_cmv);f.visible=cam.position.y<_cmv.y+.2;});}else if(LAMPS.length&&!LAMPS[0].visible)LAMPS.forEach(f=>f.visible=true);}
