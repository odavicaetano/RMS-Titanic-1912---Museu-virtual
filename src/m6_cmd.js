const MLAMP={q:[],i:0,t:0,on:0,a:0};/* estado da lâmpada de sinais da asa de boreste */
/* ================= COMANDO: casa do leme, salas de cartas e de navegação, asas da ponte, telefones, portas estanques ================= */
/* Os espaços ficam no lugar real, dentro do modelo: entra-se pelas portas do próprio navio, que abrem com toque ou clique.
   Só a sala do comandante e a sala Marconi, mais a ré, continuam sendo cenários à parte (com transição). */
const CMD={zh:new Set(),_zk0:null,doors:[],ring:0,ringT:0,call:false,ringN:null,hook:null,gong:null,ham:null,wtd:{a:0,tg:0,closed:false,lv:null,lit:-1,t0:0},lights:[],tip:null,tipT:''};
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
/* mostrador só com a escala, para ponteiros de verdade */const cmdClkF=ctex(256,256,(c,w,h)=>{c.fillStyle='#f6f1e3';c.beginPath();c.arc(128,128,124,0,7);c.fill();c.fillStyle='#1d1d1d';c.font='600 26px Georgia';c.textAlign='center';c.textBaseline='middle';for(let i=1;i<=12;i++){const a=i/12*6.283-1.5708;c.save();c.translate(128+Math.cos(a)*90,128+Math.sin(a)*90);c.rotate(a+1.5708);c.fillText(['I','II','III','IIII','V','VI','VII','VIII','IX','X','XI','XII'][i-1],0,0);c.restore();}for(let i=0;i<60;i++){c.save();c.translate(128,128);c.rotate(i/60*6.2832);c.fillRect(i%5?-.8:-2.2,-119,i%5?1.6:4.4,i%5?7:10);c.restore();}c.lineWidth=1.2;c.strokeStyle='#1d1d1d';c.beginPath();c.arc(128,128,119,0,7);c.stroke();c.font='500 11px Georgia';c.fillText('MAGNETA',128,168);});
const cmdClock=ctex(256,256,(c,w,h)=>{c.fillStyle='#f6f1e3';c.beginPath();c.arc(128,128,124,0,7);c.fill();c.fillStyle='#1d1d1d';c.font='600 26px Georgia';c.textAlign='center';c.textBaseline='middle';for(let i=1;i<=12;i++){const a=i/12*6.283-1.5708;c.fillText(['I','II','III','IIII','V','VI','VII','VIII','IX','X','XI','XII'][i-1],128+Math.cos(a)*96,128+Math.sin(a)*96);}for(let i=0;i<60;i++){const a=i/60*6.283;c.fillRect(128+Math.cos(a)*112-1,128+Math.sin(a)*112-1,i%5?2:4,i%5?2:4);}c.lineWidth=6;c.strokeStyle='#1d1d1d';c.lineCap='round';c.beginPath();c.moveTo(128,128);c.lineTo(128+Math.cos(-1.9)*60,128+Math.sin(-1.9)*60);c.stroke();c.lineWidth=4;c.beginPath();c.moveTo(128,128);c.lineTo(128+Math.cos(-.35)*92,128+Math.sin(-.35)*92);c.stroke();});

/* livros: lombadas com tiras douradas, em volumes de verdade (melhora todas as estantes do museu) */
{const cv=document.createElement('canvas');cv.width=256;cv.height=64;const c=cv.getContext('2d');c.fillStyle='#2a1a10';c.fillRect(0,0,256,64);
 for(let x=0;x<256;){const bw=7+Math.random()*10,ht=44+Math.random()*18,col=['#6a2a22','#24402f','#2d2f4c','#6a4c22','#4a2433','#5a1f19','#1f3a2e','#3c2a18'][Math.random()*8|0];c.fillStyle=col;c.fillRect(x,64-ht,bw-1,ht);c.fillStyle='rgba(255,255,255,.08)';c.fillRect(x+1,64-ht,2,ht);c.fillStyle='rgba(0,0,0,.25)';c.fillRect(x+bw-3,64-ht,2,ht);c.fillStyle='#c9a85a';[8,ht-10].forEach(o=>c.fillRect(x+1,64-ht+o,bw-3,1.5));if(bw>11){c.fillStyle='#d8bd73';c.fillRect(x+3,64-ht+18,bw-7,5);}x+=bw;}
 bookT.image=cv;bookT.needsUpdate=true;}
/* luminária de teto (globo fosco preso ao forro): sem esfera flutuando; some quando a câmera está acima da sala sem forro */
function ceilLamp(x,yc,z,g,i,d,kind){const f=G();f.position.set(x,yc,z);g.add(f);cyl(.09,.09,.018,mBrass,0,-.009,0,f,null,18);cyl(.012,.012,.12,mBrass,0,-.07,0,f,null,8);
 const sh=new T.Mesh(new T.LatheGeometry([[.03,0],[.1,-.03],[.15,-.1],[.155,-.13],[.12,-.155],[0,-.16]].map(q=>new T.Vector2(q[0],q[1])),20),ceilLamp.m||(ceilLamp.m=new T.MeshStandardMaterial({color:0xe9dcc2,emissive:0xffe6b8,emissiveIntensity:.5,roughness:.4})));sh.position.y=-.12;f.add(sh);if(kind)lumPut(f,kind,0);
 const l=new T.PointLight(0xffdcae,i||.9,d||8,1.6);l.position.set(x,yc-.35,z);g.add(l);LAMPS.push(f);return l;}

/* luminária de serviço da ponte e da casa dos oficiais: base de latão, vidro prensado fosco e grade de três arames, rente ao forro. Tipo comum a bordo por
   volta de 1912; o modelo exato usado nestas salas não foi confirmado. As dos salões da 1ª classe não entram aqui */
let _cqL=null;function cqLamp(x,yc,z,g,i,d){const f=G();f.position.set(x,yc,z);g.add(f);if(!_cqL)_cqL={g:new T.LatheGeometry([[.072,0],[.074,-.03],[.066,-.062],[.046,-.086],[.018,-.097],[0,-.098]].map(q=>new T.Vector2(q[0],q[1])),24),m:new T.MeshStandardMaterial({color:0xe8e0cc,emissive:0xffdfae,emissiveIntensity:.42,roughness:.45})};
 const br=0xa98444,q=[[fnC(.1,.108,.018,28),br,0,-.009,0],[fnC(.084,.088,.022,28),br,0,-.028,0]];for(let k=0;k<3;k++){const a=k*PI/3;q.push([npTube([[-.084,-.034,0],[-.079,-.082,0],[-.05,-.126,0],[0,-.142,0],[.05,-.126,0],[.079,-.082,0],[.084,-.034,0]].map(p=>[p[0]*Math.cos(a),p[1],p[0]*Math.sin(a)]),.0036,20,6),br]);}q.push([new T.TorusGeometry(.076,.0036,6,28),br,0,-.088,0,PI/2]);for(let k=0;k<3;k++){const a=k*2*PI/3+.5;q.push([new T.SphereGeometry(.006,8,6),0x6e5428,Math.cos(a)*.096,-.018,Math.sin(a)*.096]);}
 rfAdd(f,q,fnMat());const sh=new T.Mesh(_cqL.g,_cqL.m);sh.position.y=-.036;f.add(sh);const l=new T.PointLight(0xffdcae,i||.6,d||6,1.7);l.position.set(x,yc-.32,z);g.add(l);LAMPS.push(f);return l;}
/* interruptor de latão torneado sobre base de madeira, preso à parede; n: normal da parede (x, z) */
function cqSwitch(L,x,y,z,nx,nz){npAt(L,[[fnC(.036,.038,.012,20),0x5a2f18,0,0,.006,PI/2],[fnC(.022,.027,.02,18),0xb48f4c,0,0,.02,PI/2],[fnB(.007,.02,.012),0xb48f4c,0,.006,.034,-.5]],x,y,z,Math.atan2(nx,nz));}
/* parede com vãos: corre em x (ax 'x', z = c) ou em z (ax 'z', x = c). Vão [de, até, y de baixo, y de cima]; vigia {s,y,r}. A pintura guarda a mesma medida em todas */
function cqWall(ax,c,t,a0,a1,y0,y1,H,mat,p){const s=new T.Shape(),D=H.filter(h=>!h.r&&h[2]<=y0+.02).sort((a,b)=>a[0]-b[0]);s.moveTo(a0,y0);D.forEach(h=>{s.lineTo(h[0],y0);s.lineTo(h[0],h[3]);s.lineTo(h[1],h[3]);s.lineTo(h[1],y0);});s.lineTo(a1,y0);s.lineTo(a1,y1);s.lineTo(a0,y1);s.closePath();
 H.forEach(h=>{const q=new T.Path();if(h.r)q.absarc(h.s,h.y,h.r,0,PI*2,true);else if(h[2]>y0+.02){q.moveTo(h[0],h[2]);q.lineTo(h[0],h[3]);q.lineTo(h[1],h[3]);q.lineTo(h[1],h[2]);q.closePath();}else return;s.holes.push(q);});
 const g=new T.ExtrudeGeometry(s,{depth:t,bevelEnabled:false,curveSegments:14}),P=g.attributes.position,U=g.attributes.uv;for(let i=0;i<P.count;i++)U.setXY(i,(P.getX(i)+P.getZ(i))/1.76,(P.getY(i)-29)/2.6);g.translate(0,0,-t/2);const m=new T.Mesh(g,mat);if(ax==='x')m.position.z=c;else{m.rotation.y=-PI/2;m.position.x=c;}p.add(m);return m;}
/* guarnição de vão: três ou quatro réguas em volta, na face da parede (f: face, d: lado para onde a régua salta). sill: peitoril */
function cqCase(L,ax,f,d,a0,a1,y0,y1,k,o){o=o||{};const w=o.w||.055,t=o.t||.018,b=(s0,s1,q0,q1,tt)=>{const u=(s0+s1)/2,v=(q0+q1)/2,z=f+d*tt/2;L.push(ax==='x'?[fnB(s1-s0,q1-q0,tt),k,u,v,z]:[fnB(tt,q1-q0,s1-s0),k,z,v,u]);};b(a0-w,a0,y0,y1+w,t);b(a1,a1+w,y0,y1+w,t);b(a0,a1,y1,y1+w,t);if(o.sill){b(a0-w-.02,a1+w+.02,y0-.028,y0,t+.03);b(a0-w,a1+w,y0-.075,y0-.028,t*.8);}}
/* forro do vão: tábuas que ligam a parede interna à chapa externa, onde está a janela do modelo */
function cqLine(L,ax,f0,f1,a0,a1,y0,y1,k){const m=(f0+f1)/2,D=Math.abs(f1-f0),b=(u,v,s,h)=>L.push(ax==='x'?[fnB(s,h,D),k,u,v,m]:[fnB(D,h,s),k,m,v,u]);b(a0-.006,(y0+y1)/2,.012,y1-y0+.024);b(a1+.006,(y0+y1)/2,.012,y1-y0+.024);b((a0+a1)/2,y1+.006,a1-a0,.012);b((a0+a1)/2,y0-.006,a1-a0,.012);}

await(async function(){if(!GL)return;const sup=items.find(i=>i.id==='superestrutura');if(!sup||!WALK.ponte)return;root.updateMatrixWorld(true);
 const inv=new T.Matrix4().copy(root.matrixWorld).invert(),supAll=[];sup.o.traverse(m=>{if((m.isMesh||m.isLineSegments)&&m.geometry&&m.geometry.attributes.position)supAll.push(m);});
 const rbox=m=>{if(!m.geometry.boundingBox)m.geometry.computeBoundingBox();return m.geometry.boundingBox.clone().applyMatrix4(m.matrixWorld).applyMatrix4(inv);};
 const toSup=v=>sup.o.worldToLocal(root.localToWorld(v.clone()));
 const drop=o=>{if(o.parent)o.parent.remove(o);[meshes,lineObjs].forEach(a=>{const i=a.indexOf(o);if(i>=0)a.splice(i,1);});const id=o.userData&&o.userData.pid;if(id&&byPart[id]){const i=byPart[id].indexOf(o);if(i>=0)byPart[id].splice(i,1);}};
 const Y0=29.565,YC=31.95;

 /* ---- portas do modelo: a folha é recortada da superestrutura e ganha dobradiça ---- */
 await mntVez();
 function hingeDoor(B,hx,hz,sz,label,lab){const h=G();h.position.copy(toSup(V(hx,Y0,hz)));sup.o.add(h);h.updateMatrixWorld(true);let n=0;
  supAll.forEach(m=>{if(!rbox(m).intersectsBox(B))return;if(splitMesh(m,allIn(B),h))n++;});if(!n){sup.o.remove(h);return null;}
  const cx=(B.min.x+B.max.x)/2,dx=cx-hx,d={h:h,a:0,open:-sz*Math.sign(dx)*1.45,c:V(cx,Y0,(B.min.z+B.max.z)/2),lab:lab,n:[0,sz],lp:'Casa do leme',lm:lab,lat:.8};

  CMD.doors.push(d);return d;}
 [-1,1].forEach(s=>{
  /* porta de ré da casa do leme → sala de cartas (bombordo) / sala de navegação (boreste) */
  /* a folha vai de x 68,205 a 68,915; a caixa passa 1 cm de cada lado, ainda dentro da folga do batente (68,18 e 68,94), para a borda de fechamento,
     a chapa do puxador e a fechadura saírem inteiras com a folha */
  hingeDoor(new T.Box3(V(68.194,29.5,s<0?-3.375:3.225),V(68.927,31.43,s<0?-3.225:3.375)),68.21,s*3.3,s,s<0?'SALA DE CARTAS':'SALA DE NAVEGAÇÃO',s<0?'Sala de cartas':'Sala de navegação');
  /* porta de vante da casa do leme → recanto e asa da ponte */
  hingeDoor(new T.Box3(V(69.325,29.6,s<0?-3.36:3.225),V(70.39,31.78,s<0?-3.225:3.37)),70.37,s*3.3,s,null,'Ponte e asa '+(s<0?'de bombordo':'de boreste'));});

 await mntVez();
 /* ---- telefones do próprio modelo (antepara de ré da casa do leme): os gongos de chamada do aparelho central
        são separados da malha para tremer quando a gávea liga; nada do modelo é retirado ---- */
 {const gm=supAll.find(m=>m.name==='M_super_53');if(gm){const gg=G();gg.position.copy(toSup(V(68.14,31.53,-.24)));sup.o.add(gg);gg.updateMatrixWorld(true);
   const o=takeComps(gm,c=>c.b.min.z>-.7&&c.b.max.z<.2,gg);if(o){CMD.gong=gg;CMD.ham=gg;CMD.hook=null;}}}
 await mntVez();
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
    c.fillStyle='#161616';c.textAlign='center';c.font='700 58px Georgia,serif';c.fillText('INDICADOR DAS PORTAS ESTANQUES',W/2,78,W-80);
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
 await mntVez();
 /* ---- salas de cartas (bombordo) e de navegação (boreste), dentro da casa dos oficiais, atrás da casa do leme ---- */
 const rg=G(),mP=new T.MeshStandardMaterial({map:cmdPaint,roughness:.78}),mF=new T.MeshStandardMaterial({map:cmdLino,roughness:.62}),mCl=M(0xf4f1e8,{roughness:.9}),mSk=new T.MeshStandardMaterial({map:cmdTeak,roughness:.55}),mT2=new T.MeshStandardMaterial({map:cmdMah,roughness:.42});
 const slab=(x0,x1,y0,y1,z0,z1,m,p)=>{const b=new T.Mesh(new T.BoxGeometry(Math.abs(x1-x0),Math.abs(y1-y0),Math.abs(z1-z0)),m);b.position.set((x0+x1)/2,(y0+y1)/2,(z0+z1)/2);(p||rg).add(b);return b;};
 /* folha das portas da área de comando: a do próprio modelo (branca, de venezianas, com placa de mogno e fechadura de latão de alavanca curta),
    recortada da porta entre a casa do leme e a sala de navegação e repetida nas demais. Vai de 0 a w no eixo x local (o grupo gira com ry) */
 const cqP=0xe3dfd3,cqM=0x64301a,cqT=0x8a5c34,cqB=0xb8924a;mP.color.setHex(0xe7e3d8);
 const cdN=CMD.doors.find(d=>d.lm==='Sala de navegação'),cdT=cdN?cdN.h.children.filter(o=>o.isMesh):[],cdK=cdT.find(o=>/Corrogated/.test(o.material.name||'')),cdW=.712,cdH=1.864;
 /* miolo da borda: a folha do modelo é só a face; quatro filetes finos dão a espessura vista com a porta aberta */
 const cdE=()=>fnGet('cdE',()=>[[.004,cdH/2,.008,cdH],[cdW-.004,cdH/2,.008,cdH],[cdW/2,.004,cdW,.008],[cdW/2,cdH-.004,cdW,.008]].map(q=>[fnB(q[2],q[3],.028),0xf1f2f0,q[0]-.005,q[1]-.008,.001]));
 const cdC=(o,p)=>{const c=new T.Mesh(o.geometry,o.material);c.position.copy(o.position);c.quaternion.copy(o.quaternion);c.scale.copy(o.scale);p.add(c);return c;};
 const dLeaf=(g,w,h,ry)=>{const L=G(),q=G();L.rotation.y=ry;g.add(L);q.scale.set(w/cdW,h/cdH,1);q.position.set(.005*w/cdW,.008*h/cdH,0);L.add(q);cdT.forEach(o=>cdC(o,q));q.add(new T.Mesh(cdE(),fnMat()));return L;};
 CMD.dLeaf=dLeaf;
 const clearH=h=>{h.children.slice().forEach(o=>{drop(o);h.remove(o);});},regD=h=>h.traverse(o=>{if(!o.isMesh||meshes.indexOf(o)>=0)return;const c=o.material.clone();c.clippingPlanes=CLIP;o.material=c;o.userData.real=c;o.userData.it=sup;o.userData.pid='superestrutura';(byPart.superestrutura=byPart.superestrutura||[]).push(o);meshes.push(o);});
 await mntVez();
 /* as quatro folhas da casa do leme são as do modelo; aqui só ganham o que faltava ao recorte: borda com espessura, dobradiças e batente */
 CMD.doors.slice(0,4).forEach((d,i)=>{const h=d.h,fw=i%2,s=d.n[1],L=[];
  if(!fw){h.add(new T.Mesh(cdE(),fnMat()));[.24,1.62].forEach(y=>[-1,1].forEach(q=>L.push([fnC(.006,.006,.08,10),cqB,-.002,y,q*.02])));}
  else if(cdK)[-1,1].forEach(f=>{const k=G();k.rotation.y=PI;k.position.set(-.295,.27,s*.01+.0035+f*.0312);h.add(k);cdC(cdK,k);});
  if(L.length)rfAdd(h,L,fnMat());regD(h);});
 {const L=[];[-1,1].forEach(s=>[[.012,1.88,68.197,30.505],[.012,1.88,68.923,30.505],[.738,.012,68.56,31.43]].forEach(q=>{const p=toSup(V(q[2],q[3],s*3.335));L.push([fnB(q[0],q[1],.13),0xeceeec,p.x,p.y,p.z]);}));const h=G();sup.o.add(h);rfAdd(h,L,fnMat());
  /* bandeira do modelo acima das portas de ré: volta; o oval vazio que parecia uma peça dourada solta recebe a pintura da folha */
  const w=M(0xe4e7e8,{roughness:.6}).clone();w.clippingPlanes=CLIP;[-1,0,1].forEach(s=>{const B=s?new T.Box3(V(68.45,31.5,s<0?-3.36:3.22),V(68.66,31.61,s<0?-3.22:3.36)):new T.Box3(V(68.08,31.5,.9),V(68.14,31.61,1.11));supAll.forEach(m=>{if(!/^M_super_(20|70)$/.test(m.name||'')||!rbox(m).intersectsBox(B))return;const o=takeComps(m,c=>B.containsBox(c.b),h);if(o){o.material=w;o.userData.real=w;}});});regD(h);}
 await mntVez();
 /* passeio dos oficiais: os bancos de pés trabalhados, iguais aos dos passageiros, dão lugar a um banco de serviço de teca, reto e aparafusado ao convés,
    encostado à casa no mesmo ponto. Não há foto conhecida deste trecho com um banco: peça e lugar são interpretação */
 [-1,1].forEach(s=>{const B=new T.Box3(V(50.7,29.12,s<0?-7.95:6.96),V(53.4,30.5,s<0?-6.96:7.95)),h=G();sup.o.add(h);supAll.forEach(m=>{if(!rbox(m).intersectsBox(B))return;if(/^M_super_61$/.test(m.name||'')||m.isLineSegments)splitMesh(m,allIn(B),h);else{takeComps(m,c=>B.containsBox(c.b),h);}});CMD.bn=(CMD.bn||0)+h.children.length;clearH(h);
  const L=[],t=0x9a6c40,d=0x7d5430,m=0x55534c;[-.92,0,.92].forEach(x=>{L.push([fnB(.055,.42,.055),d,x,.21,.47],[fnB(.055,.86,.055),d,x,.43,.075,-.09],[fnB(.05,.06,.46),d,x,.4,.27],[fnB(.045,.05,.36),d,x,.12,.27]);[.075,.47].forEach(z=>L.push([fnB(.075,.006,.11),m,x,.003,z],[fnC(.008,.008,.012,6),m,x,.011,z+.045]));});[-.95,.95].forEach(x=>L.push([fnB(.06,.03,.5),t,x,.655,.27],[fnB(.045,.24,.045),d,x,.53,.47]));
  for(let i=0;i<6;i++)L.push([fnB(2.0,.024,.066),t,0,.442-.003*Math.abs(i-2.5),.485-i*.076]);for(let i=0;i<4;i++)L.push([fnB(2.0,.066,.02),t,0,.55+i*.088,.082-i*.0085,-.09]);[-.92,0,.92].forEach(x=>{for(let i=0;i<6;i++)L.push([fnC(.006,.006,.004,8),m,x,.455-.003*Math.abs(i-2.5),.485-i*.076]);});
  const g=G();g.position.copy(toSup(V(52.02,29.205,s*6.95)));g.rotation.set(0,s>0?0:PI,s*.0172);h.add(g);sitAdd(g,0,0,0,0,2,.455,.3);const o=rfAdd(g,L,fnMat());o.castShadow=o.receiveShadow=true;regD(h);});
 const WO=[],zD=-3.95;/* zD: eixo do corredor dos oficiais */
 [-1,1].forEach(s=>{const zi=s*3.4,zo=s*6.85,zd=s>0?5.3:zD,X0=64.4,X1=68.97,lo=Math.min(zi,zo),hi=Math.max(zi,zo),w=.05,iz=zi+s*w/2,oz=zo-s*w/2,zx=s>0?6.94:6.92,L=[];
  {const b=slab(X0,X1,Y0-.02,Y0+.004,lo,hi,mF.clone());b.material.map=cmdLino.clone();b.material.map.needsUpdate=true;b.material.map.repeat.set(2.5,1.9);}slab(X0,X1,YC,YC+.03,lo,hi,mCl);for(let x=X0+.6;x<X1;x+=1.1)L.push([fnB(.09,.075,hi-lo),cqP,x,YC-.0375,(lo+hi)/2],[fnB(.05,.022,hi-lo),fnDark(cqP,.93),x,YC-.086,(lo+hi)/2]);
  const V1=[66.36,66.94,30.74,31.8],V2=[67.71,68.29,30.77,31.83],VG={s:65.335,y:31.48,r:.175},zf=s>0?[5.815,6.395]:[-6.38,-5.8];
  cqWall('x',iz,w,X0,X1,Y0,YC,[[68.2,68.92,Y0,31.43]],mP,rg);cqWall('x',oz,w,X0,X1,Y0,YC,[V1,V2,VG],mP,rg);cqWall('z',X1-w/2,w,lo+w,hi-w,Y0,YC,[[zf[0],zf[1],30.8,31.85]],mP,rg);cqWall('z',X0+w/2,w,lo+w,hi-w,Y0,YC,[[zd-.45,zd+.45,Y0,31.62]],mP,rg);
  /* janelas do próprio casco: guarnição, peitoril e forro do vão até a chapa externa */
  [V1,V2].forEach(v=>{cqCase(L,'x',oz-s*w/2,-s,v[0],v[1],v[2],v[3],cqM,{sill:1});cqLine(L,'x',oz-s*w/2,s*zx,v[0],v[1],v[2],v[3],cqP);});cqCase(L,'z',X1-w,-1,zf[0],zf[1],30.8,31.85,cqM,{sill:1});cqLine(L,'z',X1-w,69.01,zf[0],zf[1],30.8,31.85,cqP);
  L.push([new T.TorusGeometry(.185,.018,10,36),cqB,VG.s,VG.y,oz-s*(w/2+.004)],[new T.CylinderGeometry(.176,.176,.13,28,1,true),cqP,VG.s,VG.y,s*(6.8+.06),PI/2]);WO.push([VG.s,VG.y,s*zx]);
  /* guarnições das portas, rodapé, rodateto e interruptores */
  cqCase(L,'x',iz+s*w/2,s,68.2,68.92,Y0,31.43,cqM,{w:.05});[X0+w,X0].forEach((x,k)=>cqCase(L,'z',x,k?-1:1,zd-.45,zd+.45,Y0,31.62,cqM,{w:.05}));
  const sk=(ax,f,d,a,b)=>{if(b-a>.03)[[.06,.12,.016],[.128,.016,.024]].forEach(q=>L.push(ax==='x'?[fnB(b-a,q[1],q[2]),cqM,(a+b)/2,Y0+q[0],f+d*q[2]/2]:[fnB(q[2],q[1],b-a),cqM,f+d*q[2]/2,Y0+q[0],(a+b)/2]));};
  sk('x',iz+s*w/2,s,X0+w,68.15);sk('x',oz-s*w/2,-s,X0+w,X1-w);sk('z',X1-w,-1,lo+w,hi-w);sk('z',X0+w,1,lo+w,zd-.5);sk('z',X0+w,1,zd+.5,hi-w);
  [[iz+s*w/2,s,'x'],[oz-s*w/2,-s,'x']].forEach(q=>L.push([fnB(X1-X0-.1,.05,.028),cqP,(X0+X1)/2,YC-.025,q[0]+q[1]*.014]));[[X0+w,1],[X1-w,-1]].forEach(q=>L.push([fnB(.028,.05,hi-lo-.1),cqP,q[0]+q[1]*.014,YC-.025,(lo+hi)/2]));
  cqSwitch(L,67.98,Y0+1.32,iz+s*w/2,0,s);
  {/* porta de ré: folha presa por dobradiça no batente; abre para a sala da frente, com toque (boreste: aposentos do comandante; bombordo: corredor dos oficiais) */
   const hp=G();hp.position.set(X0+.03,Y0,zd-s*.44);rg.add(hp);dLeaf(hp,.88,2.04,s>0?-PI/2:PI/2);
   [.2,1.85].forEach(y=>slab(-.02,.02,y,y+.12,s>0?-.01:-.03,s>0?.03:.01,mBrass,hp));
   {const lb=s>0?'Aposentos do comandante':'Corredor dos oficiais';CMD.doors.push({h:hp,a:0,open:s*1.45,c:V(X0,Y0,zd),lab:lb,n:[1,0],lp:lb,lm:s<0?'Sala de cartas':'Sala de navegação',lat:.9});}}
  CMD.lights.push(cqLamp(66.7,YC-.112,s*5.1,rg,.62,6.5));
  const f=G();f.position.set(0,Y0,0);rg.add(f);
  /* livros de bordo em prateleira com régua de segurança: volumes de tamanho real, de pé, com lombada lisa. ry 0: frente para +z */
  const books=(L,x,y,z,ry,wd,sd)=>{const q=[],C=[0x3c2a1e,0x2b3a34,0x2c3044,0x5a2722,0x4a3a22,0x6a5a3c];let u=-wd/2+.012,k=sd;while(u<wd/2-.05){k=(k*16807)%2147483647;const r=(k%1000)/1000,t=.022+.026*r,h=.2+.075*((k>>5)%100)/100,c=C[(k>>9)%6];q.push([fnB(t-.002,h,.17),c,u+t/2,h/2,-.004],[fnB(t-.004,h-.012,.165),0xd8cdb0,u+t/2,h/2,-.0095]);if(r>.45)q.push([fnB(t-.001,.004,.002),0xa98444,u+t/2,h*.8,.0815],[fnB(t-.001,.004,.002),0xa98444,u+t/2,h*.2,.0815]);u+=t;}npAt(L,q,x,y,z,ry);};
  const dial=(g,x,y,z,ry,r,mp)=>{const c=new T.Mesh(new T.CircleGeometry(r,32),new T.MeshStandardMaterial({map:mp,roughness:.35}));c.position.set(x,y,z);c.rotation.y=ry;g.add(c);return c;};
  if(s<0){/* SALA DE CARTAS: mesa com gavetas de cartas sob a janela de vante, armário baixo de publicações, escaninho de cartas enroladas, dois
      relógios-mestres e dois cronômetros. Documentados: a mesa, os portfólios de cartas, os livros, o Código Internacional de Sinais e os dois
      relógios-mestres. A posição de cada peça e o desenho dos móveis são interpretação */
   const M_=[],B=cqB;M_.push([fnB(.8,.8,1.56),cqM,68.55,.48,-5.95],[fnB(.74,.08,1.5),fnDark(cqM,.55),68.55,.04,-5.95],[fnB(.9,.032,1.68),cqM,68.51,.906,-5.95],[fnB(.02,.024,1.68),fnDark(cqM,.8),68.055,.934,-5.95]);[-6.78,-5.12].forEach(z=>M_.push([fnB(.9,.024,.02),fnDark(cqM,.8),68.51,.934,z]));
   for(let r=0;r<6;r++)[-6.34,-5.56].forEach(z=>{const y=.155+r*.125;M_.push([fnB(.018,.112,.74),fnDark(cqM,1.14),68.142,y,z],[fnB(.006,.09,.7),fnDark(cqM,1.3),68.131,y,z]);[-.2,.2].forEach(o=>M_.push([npTube([[68.13,y+.006,z+o-.032],[68.112,y-.008,z+o-.02],[68.112,y-.008,z+o+.02],[68.13,y+.006,z+o+.032]],.0035,8,5),B]));M_.push([fnB(.003,.026,.07),0xe9e2cc,68.1275,y+.026,z]);});
   /* cartas em uso: uma aberta, presa por pesos de latão, outra por baixo */
   const ct=(x,z,w,h,r,y)=>{const c=new T.Mesh(new T.PlaneGeometry(w,h),new T.MeshStandardMaterial({map:cmdChart,roughness:.9}));c.rotation.set(-PI/2,0,-PI/2+r);c.position.set(x,y,z);f.add(c);return c;};ct(68.5,-6.0,1.12,.76,.05,.9235);ct(68.48,-5.92,1.08,.74,-.02,.9265);
   [[68.2,-6.4],[68.78,-6.38],[68.2,-5.46]].forEach(p=>M_.push([fnC(.024,.026,.022,20),B,p[0],.938,p[1]],[new T.SphereGeometry(.009,10,8),B,p[0],.955,p[1]]));
   /* réguas paralelas de ébano ligadas por duas hastes de latão */npAt(M_,[[fnB(.46,.008,.036),0x17130f,0,0,-.028],[fnB(.46,.008,.036),0x17130f,0,0,.028],[fnB(.075,.003,.01),B,-.13,.006,0,0,.7],[fnB(.075,.003,.01),B,.13,.006,0,0,.7],...[-.15,-.11,.11,.15].map((x,i)=>[fnC(.005,.005,.006,10),B,x,.008,i%2?.022:-.022])],68.42,.932,-6.06,1.25);
   /* compasso de pontas secas, aberto sobre a carta */npAt(M_,[[npTube([[0,0,0],[.055,0,.075],[.098,-.004,.155]],.0036,8,6),B],[npTube([[0,0,0],[-.004,0,.09],[-.03,-.004,.18]],.0036,8,6),B],[fnC(.008,.008,.012,14),B,0,0,0],[new T.SphereGeometry(.006,8,6),B,0,.008,0]],68.34,.934,-5.72,2.3);
   /* lápis, borracha e livro de registro dos cronômetros */M_.push([fnC(.0035,.0035,.17,6),0x7a3a1c,68.3,.9305,-5.6,0,.6,PI/2],[fnB(.03,.012,.018),0xc9b7a4,68.62,.933,-5.52,0,.3]);npAt(M_,[[fnB(.2,.022,.3),0x2f3a33,0,.011,0],[fnB(.194,.016,.292),0xe4dcc4,.004,.012,0],[fnB(.07,.001,.03),0xe9e2cc,0,.0226,-.07]],68.72,.922,-5.4,.12);
   /* dois cronômetros na suspensão cardã, em caixas de mogno abertas */[[68.72,-6.6],[68.45,-6.62]].forEach((p,i)=>{npAt(M_,[[fnB(.19,.012,.19),cqM,0,.006,0],[fnB(.19,.12,.012),cqM,0,.06,.089],[fnB(.19,.12,.012),cqM,0,.06,-.089],[fnB(.012,.12,.17),cqM,.089,.06,0],[fnB(.012,.12,.17),cqM,-.089,.06,0],[fnB(.19,.1,.012),cqM,.0,.165,-.112,-.28],[new T.TorusGeometry(.07,.004,8,32),B,0,.1,0,PI/2],[fnC(.06,.05,.05,28),B,0,.078,0],[fnB(.03,.01,.004),B,0,.1,.097],[fnC(.005,.005,.03,8),B,.078,.1,0,0,0,PI/2],[fnC(.005,.005,.03,8),B,-.078,.1,0,0,0,PI/2]],p[0],.922,p[1],-PI/2);const c=dial(f,p[0],1.0265,p[1],0,.056,cmdClock);c.rotation.set(-PI/2,0,-PI/2+i*.12);});
   /* luminária da mesa: braço de latão preso à parede, cúpula metálica voltada para baixo, que não clareia a ponte */{const lz=-5.62,q=[[fnC(.036,.04,.014,22),B,68.913,1.5,lz,0,0,PI/2],[npTube([[68.91,1.5,lz],[68.8,1.53,lz],[68.7,1.52,lz],[68.62,1.47,lz]],.0065,18,8),B],[new T.CylinderGeometry(.02,.074,.07,24,1,true),0x2f4438,68.6,1.436,lz],[new T.TorusGeometry(.074,.0035,6,28),B,68.6,1.401,lz,PI/2],[new T.SphereGeometry(.02,12,10),0xfff0cc,68.6,1.425,lz]];const o=G();f.add(o);rfAdd(o,q,fnMat());const l=new T.PointLight(0xffd59a,.34,1.9,1.8);l.position.set(68.56,Y0+1.3,lz);rg.add(l);CMD.lights.push(l);tqTap(o,()=>{l.intensity=l.intensity>.1?0:.34;tqSnd(TQS.click);});}
   /* armário baixo: publicações náuticas de um lado, portfólios de cartas do outro */{const x0=65.0,x1=67.35,zb=-6.8,D=.36,xm=66.2;M_.push([fnB(x1-x0,.03,D+.03),cqM,(x0+x1)/2,.905,zb+D/2+.01],[fnB(x1-x0,.07,D-.03),fnDark(cqM,.6),(x0+x1)/2,.035,zb+D/2-.01],[fnB(x1-x0,.02,D),cqM,(x0+x1)/2,.08,zb+D/2],[fnB(x1-x0,.82,.014),fnDark(cqM,.7),(x0+x1)/2,.48,zb+.01],[fnB(x1-xm,.018,D-.02),cqM,(x1+xm)/2,.5,zb+D/2]);[x0+.012,xm,x1-.012].forEach(x=>M_.push([fnB(.024,.82,D),cqM,x,.48,zb+D/2]));
    books(M_,(xm+x1)/2,.51,zb+.24,0,x1-xm-.06,7);books(M_,(xm+x1)/2,.092,zb+.24,0,x1-xm-.06,91);[.57,.15].forEach(y=>M_.push([fnC(.005,.005,x1-xm-.03,8),B,(xm+x1)/2,y,zb+D-.012,0,0,PI/2]));
    /* portfólios deitados: pastas de lona com etiqueta */for(let i=0;i<9;i++){const y=.125+i*.082;M_.push([fnB(xm-x0-.05,.01,D-.02),fnDark(cqM,.9),(x0+xm)/2,y-.02,zb+D/2]);M_.push([fnB(.96-.02*(i%3),.034+.006*(i%2),D-.05),[0x6d6a52,0x5b5344,0x74705c][i%3],(x0+xm)/2+.02*(i%2),y+.006,zb+D/2+.004],[fnB(.13,.024,.003),0xe9e2cc,(x0+xm)/2-.25,y+.006,zb+D-.02]);}
    /* bandeirolas do Código Internacional, dobradas em bandeja */M_.push([fnB(.5,.05,.26),fnDark(cqM,1.1),65.42,.945,zb+.19]);[0x24406e,0xb03028,0xe6e0cc,0xc9a23a].forEach((c,i)=>M_.push([fnPad(.105,.05,.2,.012),c,65.24+i*.12,.985,zb+.19]));}
   /* escaninho de cartas enroladas, na parede de ré */{const zc=-5.72,W_=1.5,n=5;for(let i=0;i<=n;i++)M_.push([fnB(.4,.66,.016),cqM,64.66,1.32,zc-W_/2+W_*i/n]);[.99,1.21,1.43,1.65].forEach(y=>M_.push([fnB(.4,.016,W_),cqM,64.66,y,zc]));M_.push([fnB(.012,.68,W_),fnDark(cqM,.65),64.462,1.32,zc]);[-W_/2+.1,W_/2-.1].forEach(o=>M_.push([fnB(.3,.14,.03),cqM,64.61,.92,zc+o,0,0,-.5]));
    for(let i=0;i<n;i++)for(let j=0;j<3;j++){const m=1+(i*5+j*3)%3;for(let k=0;k<m;k++){const r=.024+.006*((i+j+k)%3),y=.998+j*.22+r+(k===2?.052:0),z=zc-W_/2+W_*(i+.5)/n+(k===2?0:(k-.5*(m>1?1:0))*.07);M_.push([fnC(r,r,.36,16),[0xe6dcc0,0xdccfae,0xece4cd][(i+j+k)%3],64.68,y,z,0,0,PI/2],[fnC(r*.55,r*.55,.362,12),0xb9a884,64.68,y,z,0,0,PI/2],[fnC(r+.0012,r+.0012,.012,16),[0x8a2f28,0x2f4a6a][(i+k)%2],64.74,y,z,0,0,PI/2]);}}}
   /* os dois relógios-mestres (sistema Magneta): caixas de mogno com porta de vidro, mostrador e pêndulo */[65.55,66.55].forEach((x,i)=>{npAt(M_,[[fnB(.32,.94,.12),cqM,0,0,.06],[fnB(.37,.04,.15),fnDark(cqM,1.12),0,.49,.07],[fnB(.33,.03,.135),fnDark(cqM,1.12),0,.52,.065],[fnB(.36,.035,.14),fnDark(cqM,1.12),0,-.485,.07],[fnB(.24,.4,.004),0x1c120c,0,-.2,.121],[fnB(.012,.41,.01),B,-.124,-.2,.122],[fnB(.012,.41,.01),B,.124,-.2,.122],[fnB(.26,.012,.01),B,0,.008,.122],[fnB(.26,.012,.01),B,0,-.408,.122],[new T.TorusGeometry(.126,.009,10,40),B,0,.25,.123]],x,1.62,-3.45,PI);dial(f,x,1.87,-3.572,PI,.122,cmdClkF);clkAdd(f,x,1.87,-3.5735,PI,.122,'cartas');penAdd(f,x,1.622,-3.5765,PI,i*1.9);tqSpot(f,x,1.62,-3.56,.36,1,.1,()=>tqClock(),penIn);});
   rfAdd(f,M_,fnMat());chair(f,67.62,-5.95,PI/2,0x5a2a1a);
  }else{/* SALA DE NAVEGAÇÃO: pequena, com mesa, sofá e gaveteiro, ponto de encontro do comandante com os oficiais e o prático */
   const M_=[],B=cqB;stab(f,66.6,5.2,1.35,.82,0x5a2a18);[[66.15,4.5,0],[67.05,4.5,0]].forEach(q=>chair(f,q[0],q[1],q[2],0x3a2a1a));sofa(f,66.6,6.36,PI,0x3a2416,2.2);
   /* prateleira suspensa de livros, na parede interna */M_.push([fnB(1.1,.022,.22),cqM,65.6,1.5,3.56],[fnB(1.1,.022,.22),cqM,65.6,1.83,3.56],[fnB(1.14,.026,.24),cqM,65.6,2.14,3.57],[fnB(1.1,.66,.012),fnDark(cqM,.7),65.6,1.82,3.456]);[-.55,.55].forEach(o=>M_.push([fnB(.022,.68,.22),cqM,65.6+o,1.81,3.56]));books(M_,65.6,1.512,3.56,0,1.04,33);books(M_,65.6,1.842,3.56,0,1.04,57);[1.57,1.9].forEach(y=>M_.push([fnC(.004,.004,1.08,8),B,65.6,y,3.668,0,0,PI/2]));
   /* barômetro de coluna de mercúrio, em suspensão, e termômetro */npAt(M_,[[fnB(.1,.92,.028),cqM,0,0,.03],[fnPad(.13,.1,.05,.02),cqM,0,-.47,.04],[fnB(.07,.17,.006),0xeee7d2,0,.32,.047],[fnC(.006,.006,.78,10),0xd5dbd8,0,-.03,.05],[fnC(.007,.007,.52,10),0x9aa0a2,0,-.14,.051],[fnC(.034,.034,.06,18),B,0,-.42,.056],[new T.TorusGeometry(.016,.004,6,16),B,0,.485,.03],[fnB(.03,.004,.003),B,0,.3,.051],[fnB(.012,.2,.004),0xeee7d2,.03,-.02,.047]],67.55,1.42,3.45,0);
   /* gaveteiro de cartas sob a janela de vante */M_.push([fnB(.62,.78,1.22),cqM,68.6,.46,5.0],[fnB(.58,.07,1.18),fnDark(cqM,.55),68.6,.035,5.0],[fnB(.68,.03,1.28),cqM,68.58,.865,5.0]);for(let i=0;i<6;i++){const y=.14+i*.124;M_.push([fnB(.016,.11,1.16),fnDark(cqM,1.14),68.285,y,5.0]);[-.36,.36].forEach(o=>M_.push([npTube([[68.277,y+.008,5+o-.036],[68.258,y-.006,5+o-.022],[68.258,y-.006,5+o+.022],[68.277,y+.008,5+o+.036]],.0038,8,5),B]));}
   /* carta e régua sobre a mesa, caixa de sextante sobre o gaveteiro */{const c=new T.Mesh(new T.PlaneGeometry(.8,.56),new T.MeshStandardMaterial({map:cmdChart,roughness:.9}));c.rotation.set(-PI/2,0,PI+.06);c.position.set(66.5,.7835,5.18);f.add(c);}
   npAt(M_,[[fnB(.29,.13,.29),fnDark(cqM,1.15),0,.065,0],[fnB(.294,.004,.294),fnDark(cqM,.6),0,.1,0],[fnB(.03,.02,.006),B,0,.095,.148],[npTube([[-.05,.13,0],[-.045,.155,0],[.045,.155,0],[.05,.13,0]],.005,12,6),B]],68.6,.88,4.66,-PI/2+.08);
   rfAdd(f,M_,fnMat());}
  rfAdd(rg,L,fnMat());
 });
 await mntVez();
 {const C=SETS.capitao,old=C.doors;C.doors=[];const cg=G();try{C.build(cg);}finally{C.doors=old;}lampStrip(cg);
  /* sem portas de cenário (a passagem é a porta real), sem a parede de vante (a da sala de navegação faz esse papel) e sem luzes próprias */
  const kill=[];cg.traverse(o=>{if(o.userData&&o.userData.door)kill.push(o);if(o.isLight)kill.push(o);if(o.isMesh&&o.geometry&&(o.userData.wall||o.geometry.type==='PlaneGeometry')&&Math.abs(o.position.x+4)<.05&&Math.abs(o.rotation.y-PI/2)<.01)kill.push(o);});
  kill.forEach(o=>o.parent&&o.parent.remove(o));/* a mesma parede almofadada volta inteira, com o vão no lugar da porta verdadeira */{const w=wall(4.2,2.6,mT(whiteT,3.5,1.6),-3.965,1.3,0,PI/2,cg);/* o cenário é achatado em altura (k): o vão sobe até o topo da folha e da guarnição da porta */holeWall(cg,-3.965,0,-.55,PI/2,.5,0,2.105*2.6/(31.912-Y0));w.userData.fica=1;}/* a estante que ficava junto à antiga porta de cenário tamparia a passagem: vai para a parede oposta */cg.children.forEach(o=>{if(!o.userData.fica&&Math.abs(o.position.x+3.8)<.2&&Math.abs(o.position.z+.3)<.35){o.position.x=3.8;o.position.z=-.04;o.rotation.y+=PI;}});
  /* janelas do casco neste trecho: a parede abre exatamente onde elas estão */const kY=(31.912-Y0)/2.6,L=[];[[63.68,64.27,30.68,31.74],[62.34,62.92,30.65,31.71],[58.23,58.82,30.59,31.64]].forEach(v=>{holeWall(cg,60.4-(v[0]+v[1])/2,0,-2.1,0,(v[1]-v[0])/2,(v[2]-Y0)/kY,(v[3]-Y0)/kY);cqCase(L,'x',6.85,-1,v[0],v[1],v[2],v[3],0xefeade,{sill:1,t:.024});cqLine(L,'x',6.84,6.94,v[0],v[1],v[2],v[3],cqP);});
  holeWall(cg,60.4-60.655,0,-2.1,0,.176,(31.395-.176-Y0)/kY,(31.395+.176-Y0)/kY);{/* o canto entre o vão quadrado e a vigia redonda é a própria parede: mesmo plano, mesmo material e o mesmo ponto do desenho almofadado */const w=cg.children.find(m=>m.userData.wall&&Math.abs(m.position.z+2.1)<.12&&Math.abs(Math.sin(m.rotation.y))<.01&&Math.cos(m.rotation.y)>0&&m.userData.wall.holes.some(h=>Math.abs(h[0]+h[1]-2*(60.4-60.655-m.position.x))<.01));if(w){const {W,H,holes}=w.userData.wall,h=holes.find(h=>Math.abs(h[0]+h[1]-2*(60.4-60.655-w.position.x))<.01),x=(h[0]+h[1])/2,y=(h[2]+h[3])/2,s=new T.Shape(),q=new T.Path();s.moveTo(h[0],h[2]);s.lineTo(h[1],h[2]);s.lineTo(h[1],h[3]);s.lineTo(h[0],h[3]);s.closePath();q.absellipse(x,y,.172,.172/kY,0,PI*2,true);s.holes.push(q);const g=new T.ShapeGeometry(s,18),P=g.attributes.position,U=g.attributes.uv;for(let i=0;i<P.count;i++)U.setXY(i,(P.getX(i)+W/2)/W,(P.getY(i)+H/2)/H);w.add(new T.Mesh(g,w.material));}L.push([new T.TorusGeometry(.182,.017,10,36),cqB,60.655,31.395,6.832],[new T.CylinderGeometry(.173,.173,.1,28,1,true),cqP,60.655,31.395,6.89,PI/2]);WO.push([60.655,31.395,6.94]);}rfAdd(rg,L,fnMat());
  /* o convés do modelo desce para a ré: o forro dos aposentos fica logo abaixo dele */const YA=31.912,k=(YA-Y0)/2.6;cg.scale.set(1,k,1);cg.rotation.y=PI;cg.position.set(60.4,Y0,4.75);rg.add(cg);/* o guarda-roupa abre com o toque também para quem está a pé */cg.children.forEach(o=>{if(o.isMesh&&/^gr/.test(o.geometry.name))tqTap(o,h=>tqFurn(h),()=>S.walk==='ponte'&&F.p.x>56&&F.p.x<64.5&&F.p.z>2.5&&F.p.z<7&&F.p.y>28);});
  CMD.lights.push(ceilLamp(62.2,YA-.005,4.75,rg,.6,6,'plafon'),ceilLamp(57.8,YA-.005,4.75,rg,.5,6,'plafon'));}
 await mntVez();
 /* corredor dos oficiais, a bombordo, da sala de cartas até a antepara de ré da casa (x 41,4); portas fechadas das cabines dos oficiais no lado de dentro */
 /* o teto da casa dos oficiais desce para a ré (31,75 m sobre a Marconi): o corredor e a estação ficam abaixo dele */
 const YK=31.66;
 {/* na planta, as cabines ficam do lado de fora, com janela para o convés, e o corredor corre por dentro, junto ao tronco da chaminé */
  const z0=zD-.55,z1=zD+.55,xa=41.4,xb=64.4,L=[],DX=[52.6,55.6,58.6,61.6],dh=Y0+2.03;{const b=slab(xa,xb,Y0-.02,Y0+.004,z0,z1,mF.clone());b.material.map=cmdLino.clone();b.material.map.needsUpdate=true;b.material.map.repeat.set(12.8,.61);}slab(xa,xb,YK,YK+.03,z0,z1,mCl);
  cqWall('x',z0-.025,.05,xa,xb,Y0,YK,DX.map(x=>[x-.4,x+.4,Y0,dh]),mP,rg);cqWall('x',z1+.025,.05,50,xb,Y0,YK,[],mP,rg);
  /* antepara de ré: porta para a entrada da 1ª classe (Grande Escadaria), como no relatório de 1912 */cqWall('z',xa+.025,.05,z0,z1,Y0,YK,[[zD-.41,zD+.41,Y0,Y0+2.02]],mP,rg);cqCase(L,'z',xa+.05,1,zD-.41,zD+.41,Y0,Y0+2.02,cqM,{w:.05});
  /* rodapé de mogno, corrimão baixo do lado da chaminé, rodateto e nervuras do forro */
  const run=(f,d,a,b)=>{if(b-a>.03)[[.06,.12,.016],[.128,.016,.024]].forEach(q=>L.push([fnB(b-a,q[1],q[2]),cqM,(a+b)/2,Y0+q[0],f+d*q[2]/2]));};let a=xa+.06;DX.concat([99]).forEach(x=>{run(z0,1,a,Math.min(xb,x-.45));a=x+.45;});run(z1,-1,50.02,xb);[[z0,1],[z1,-1]].forEach(q=>L.push([fnB(xb-xa-.1,.05,.028),cqP,(xa+xb)/2,YK-.027,q[0]+q[1]*.014]));
  for(let x=xa+1.9;x<xb-.4;x+=1.9)L.push([fnB(.07,.045,1.1),cqP,x,YK-.022,zD]);
  L.push([npTube([[50.4,Y0+.94,z1-.075],[57,Y0+.94,z1-.075],[64.0,Y0+.94,z1-.075]],.019,30,12),cqM]);for(let x=50.7;x<64;x+=1.65)L.push([npTube([[x,Y0+.94,z1-.072],[x,Y0+.915,z1-.05],[x,Y0+.9,z1-.004]],.0065,8,6),cqB],[fnC(.022,.022,.006,16),cqB,x,Y0+.9,z1-.004,PI/2]);
  /* atrás das duas portas que abrem: escuro em degradê até o ambiente seguinte */
  const esc=(x,z,ry)=>{const g=new T.BoxGeometry(.86,2.06,1.3,1,1,6),P=g.attributes.position,C=[];g.translate(0,1.02,-.65);for(let i=0;i<P.count;i++){const k=Math.max(0,1+P.getZ(i)/1.3),v=.0035+.22*Math.pow(k,2.35);C.push(v,v*.96,v*.91);}g.setAttribute('color',new T.Float32BufferAttribute(C,3));const m=new T.Mesh(g,new T.MeshBasicMaterial({vertexColors:true,side:T.BackSide,fog:false}));m.position.set(x,Y0,z);m.rotation.y=ry;rg.add(m);};
  esc(xa,zD,PI/2);esc(58.6,z0-.05,0);/* a antepara do casco passa 8 cm atrás da porta da escadaria: o fundo escuro fica antes dela */{const p=pzVao(.88,2.06);p.position.set(xa-.055,Y0+1.02,zD);p.rotation.y=PI/2;rg.add(p);}
  {const hp=G();hp.position.set(xa+.03,Y0,zD-.39);rg.add(hp);dLeaf(hp,.78,2,-PI/2);CMD.doors.push({h:hp,a:0,open:1.45,c:V(xa,Y0,zD),lab:'Grande Escadaria',n:[1,0],lp:'Grande Escadaria',lm:'Corredor dos oficiais',lat:.9,r:1.5});}
  /* cabines dos oficiais: vão de verdade na antepara, com batente, soleira de latão e folha recuada na espessura da parede */
  DX.forEach(x=>{const d=G();d.position.set(x-.39,Y0,z0-.024);rg.add(d);dLeaf(d,.78,2.015,0);if(x===58.6)CMD.doors.push({h:d,a:0,open:1.45,c:V(x,Y0,z0),lab:'Cabine de oficial',n:[0,1],lp:'Cabine de oficial',lm:'Corredor dos oficiais',lat:.7,r:1.05});cqCase(L,'x',z0,1,x-.4,x+.4,Y0,dh,cqM,{w:.05});L.push([fnB(.8,.006,.07),cqB,x,Y0+.003,z0-.02]);});
  [54.1,60.1].forEach(x=>cqSwitch(L,x,Y0+1.32,z1,0,-1));rfAdd(rg,L,fnMat());
  [61.3,55.7,50.1,44.5].forEach(x=>CMD.lights.push(cqLamp(x,YK-.002,zD,rg,.6,6.5)));}
 await mntVez();
 /* estação Marconi: o cenário existente, girado e encaixado a ré do tronco da chaminé, na linha de centro (x 41,4-50; z -3,4 a -0,4), na zona da ficha;
    a parede da sala de operação voltada para o corredor ganha o vão da porta e uma porta de dobradiça */
 {const R=SETS.radio,old=R.doors;R.doors=[];const mg=G();try{R.build(mg);}finally{R.doors=old;}lampStrip(mg);const kill=[];
  mg.traverse(o=>{if(o.userData&&o.userData.door)kill.push(o);if(o.isLight)kill.push(o);if(o.isMesh&&o.geometry&&o.geometry.type==='PlaneGeometry'&&Math.abs(o.position.x)<.05&&Math.abs(o.position.z-1.5)<.05&&Math.abs(Math.abs(o.rotation.y)-PI)<.01)kill.push(o);});
  kill.forEach(o=>o.parent&&o.parent.remove(o));mg.scale.set(1,(YK-Y0-.02)/2.4,1);mg.rotation.y=PI;mg.position.set(45.8,Y0,-1.9);rg.add(mg);
  const zw=zD+.55;slab(44,46.25,Y0,YK,zw-.05,zw,mP);/* sala silenciosa e camarote: as paredes do cenário são planos de uma face só, invisíveis pelo corredor; antepara maciça do lado do corredor */slab(41.4,44,Y0,YK,zw-.05,zw,mP);slab(47.6,50,Y0,YK,zw-.05,zw,mP);slab(47.15,47.6,Y0,YK,zw-.05,zw,mP);slab(46.25,47.15,Y0+2.06,YK,zw-.05,zw,mP);
  [[46.25-.03,46.25+.02],[47.15-.02,47.15+.03]].forEach(q=>slab(q[0],q[1],Y0,Y0+2.08,zw-.07,zw+.02,mSk));slab(46.22,47.18,Y0+2.04,Y0+2.09,zw-.07,zw+.02,mSk);
  const hp=G();hp.position.set(47.13,Y0,zw-.02);rg.add(hp);dLeaf(hp,.86,2.02,PI);
  CMD.doors.push({h:hp,a:0,open:1.45,c:V(46.7,Y0,zw),lab:'Estação Marconi',n:[0,-1],lp:'Estação Marconi',lm:'Corredor dos oficiais',lat:1.2});
 /* portas de vante da casa do leme: batente por dentro, nos dois bordos */
 [-1,1].forEach(s=>{const zi=3.272,mJ=mP.clone();mJ.emissive=new T.Color(0x24221d);[[69.27,69.34,29.62,31.82],[70.37,70.44,29.62,31.82],[69.27,70.44,31.75,31.82]].forEach(q=>slab(q[0],q[1],q[2],q[3],s*(zi-.035),s*zi,mJ));});
  CMD.lights.push(cqLamp(45.8,YK-.01,-1.9,rg,.6,6),cqLamp(42.6,YK-.01,-1.9,rg,.4,4),cqLamp(49,YK-.01,-1.9,rg,.4,4));}
 await mntVez();
 /* ginásio: o cenário existente (13 × 5,5 m), a boreste, logo a ré da entrada de boreste da Grande Escadaria (x 18–31; z 2,85–8,35).
    Espelhado para a porta do convés ficar na ponta de vante, junto à entrada da escadaria, como nas descrições do navio.
    A porta de ligação com o vestíbulo da escadaria fica fechada (a escadaria continua sendo um cenário à parte). */
 {const GY=28.87,sy=(31.72-GY)/2.9,R=SETS.ginasio,mg=G(),od=R.doors;DOOR_PLAIN=true;try{R.build(mg);}finally{DOOR_PLAIN=false;R.doors=od;}lampStrip(mg);mg.updateMatrixWorld(true);const kill=[],wv=new T.Vector3();let ow=null;
  mg.traverse(o=>{if(o.isLight)kill.push(o);else if(o.userData&&o.userData.door){if(o.getWorldPosition(wv).x<-6)delete o.userData.door;else kill.push(o);}
   else if(o.isMesh&&o.geometry&&o.geometry.type==='PlaneGeometry'&&Math.abs(o.position.z-2.75)<.01&&Math.abs(Math.abs(o.rotation.y)-PI)<.01&&o.geometry.parameters.width>12)ow=o;});
  kill.forEach(o=>o.parent&&o.parent.remove(o));const wm=ow.material;ow.parent.remove(ow);
  mg.traverse(o=>{if(o.isMesh){o.material=o.material.clone();o.material.side=DS;}});
  mg.scale.set(-1,sy,1);mg.position.set(24.5,GY,5.6);rg.add(mg);
  const H=2.9*sy,zw=8.32,zx=8.35;/* porta entre a última janela e a antepara transversal do modelo (x 30,44): o vão inteiro cabe na parede, sem peça cortando a folha */
  slab(18,29.22,GY,GY+H,zw,zx,wm);slab(30.12,31,GY,GY+H,zw,zx,wm);slab(29.22,30.12,GY+1.93,GY+H,zw,zx,wm);
  /* batente de aço pintado (sem guarnição de madeira numa antepara externa); um leve brilho próprio evita a faixa escura no vão */const mJb=mP.clone();mJb.emissive=new T.Color(0x4a4840);
  [[29.19,29.24],[30.1,30.15]].forEach(q=>slab(q[0],q[1],GY,GY+1.95,zw-.03,zx,mJb));slab(29.19,30.15,GY+1.91,GY+1.96,zw-.03,zx,mJb);
  /* soleira rente ao piso, dentro da espessura da antepara: nada passa da face externa do modelo */
  slab(29.22,30.12,28.84,GY+.004,zw-.03,zx,mP);
  /* a folha e o quadro externo são os mesmos das outras entradas do convés dos Botes (m6b_acessos.js) */{const Wp=WALK.ponte;Wp.spots=Wp.spots||{};Wp.spots.ginasio=[[29.2,28.925,5.6],PI/2];}
  CMD.lights.push(ceilLamp(27.75,GY+H-.01,5.5,rg,.6,7),ceilLamp(21.25,GY+H-.01,5.5,rg,.6,7));
  /* vão da porta na antepara externa do modelo: o trecho da parede dentro desta caixa não é desenhado (desligado no explodido) */
  const sup=items.find(i=>i.id==='superestrutura');if(sup){root.updateMatrixWorld(true);const inv=new T.Matrix4().copy(root.matrixWorld).invert(),bx=new T.Box3(V(29.22,GY+.035,8.15),V(30.12,GY+1.885,8.8)),bx2=new T.Box3(V(18.06,GY+.03,2.9),V(30.94,GY+H-.03,8.3));/* bx2: peças do modelo (claraboia, caixilhos) que atravessavam o interior do ginásio */
   CMD.cut={on:{value:1},inv:{value:new T.Matrix4()},mn:{value:bx.min},mx:{value:bx.max},mn2:{value:bx2.min},mx2:{value:bx2.max}};const U=CMD.cut;
   sup.o.traverse(o=>{if(!o.isMesh||!o.geometry)return;const b=new T.Box3().setFromObject(o).applyMatrix4(inv);if(!b.intersectsBox(bx)&&!b.intersectsBox(bx2))return;
    const m=o.material.clone(),pv=o.material.onBeforeCompile,pk=o.material.customProgramCacheKey();m.onBeforeCompile=(sh,r)=>{if(pv)pv.call(m,sh,r);Object.assign(sh.uniforms,{uCutOn:U.on,uCutInv:U.inv,uCutMn:U.mn,uCutMx:U.mx,uCutMn2:U.mn2,uCutMx2:U.mx2});
     sh.vertexShader='varying vec3 vCutW;\n'+sh.vertexShader.replace('#include <worldpos_vertex>','#include <worldpos_vertex>\nvCutW=(modelMatrix*vec4(transformed,1.)).xyz;');
     sh.fragmentShader='uniform float uCutOn;uniform mat4 uCutInv;uniform vec3 uCutMn,uCutMx,uCutMn2,uCutMx2;varying vec3 vCutW;\n'+sh.fragmentShader.replace('void main() {','void main() {\nif(uCutOn>.5){vec3 cq=(uCutInv*vec4(vCutW,1.)).xyz;if((all(greaterThan(cq,uCutMn))&&all(lessThan(cq,uCutMx)))||(all(greaterThan(cq,uCutMn2))&&all(lessThan(cq,uCutMx2))))discard;}');};
    m.customProgramCacheKey=()=>pk+'cutGin2';if(o.userData.real===o.material)o.userData.real=m;o.material=m;});}}
 await mntVez();
 /* ---- camarote do prático do porto. Planta e estudo de Bob Read (Titanic's Chart Room and Pilot's Room Windows): 8 pés de largura, logo a ré da casa do leme, encostado
 à sala do comandante, a boreste; cama com gavetas junto à parede lateral, guarda-roupa, lavatório dobrável, assento a ré. Era um camarote interno, sem vista para fora:
 a única janela, de teca, abria para o duto dos ventiladores, a ré. Vidro fosco: provável, segundo o estudo. Acabamentos e cores: comparação com os móveis do prático do Olympic, leiloados em 1935 ---- */
 {const B=new T.Box3(V(68.03,29.5,.645),V(68.15,31.43,1.368)),h=G();h.position.copy(toSup(V(68.09,Y0,.66)));sup.o.add(h);h.updateMatrixWorld(true);let n=0;supAll.forEach(m=>{if(m.parent&&rbox(m).intersectsBox(B)&&splitMesh(m,allIn(B),h))n++;});
  if(!n)sup.o.remove(h);else{const L=[],x0=65.7,x1=68.02,z0=.55,z1=3.03,yc=31.785,w=.05,d0=.63,d1=1.39,hd=31.43;
   [.24,1.62].forEach(y=>[-1,1].forEach(q=>rfAdd(h,[[fnC(.006,.006,.08,10),cqB,q*.022,y,-.002]],fnMat())));regD(h);
   CMD.doors.push({h,a:0,open:-1.45,c:V(68.09,Y0,1.01),lab:'Camarote do prático',n:[1,0],lp:'Camarote do prático',lm:'Casa do leme',lat:.7});
   {const b=slab(x0,68.1,Y0-.02,Y0+.004,z0,z1,mF.clone());b.material.map=cmdLino.clone();b.material.map.needsUpdate=true;b.material.map.repeat.set(1.9,2.2);}slab(x0,x1,yc,yc+.03,z0,z1,mCl);
   cqWall('z',x1-w/2,w,z0,z1,Y0,yc,[[d0,d1,Y0,hd]],mP,rg);cqWall('z',x0+w/2,w,z0,z1,Y0,yc,[[.7,1.12,Y0+1.12,Y0+1.74]],mP,rg);cqWall('x',z0+w/2,w,x0+w,x1-w,Y0,yc,[],mP,rg);cqWall('x',z1-w/2,w,x0+w,x1-w,Y0,yc,[],mP,rg);
   cqCase(L,'z',x1-w,-1,d0,d1,Y0,hd,cqM,{w:.05});
   const bar=(ax,f,d,a,b)=>[[Y0+.06,.12,.016,cqM],[Y0+.128,.016,.024,cqM],[yc-.025,.05,.028,cqP]].forEach(q=>{if(b-a<.03)return;L.push(ax==='x'?[fnB(b-a,q[1],q[2]),q[3],(a+b)/2,q[0],f+d*q[2]/2]:[fnB(q[2],q[1],b-a),q[3],f+d*q[2]/2,q[0],(a+b)/2]);});
   bar('x',z0+w,1,x0+w,x1-w);bar('x',z1-w,-1,x0+w,x1-w);bar('z',x0+w,1,z0+w,z1-w);bar('z',x1-w,-1,z0+w,d0-.05);bar('z',x1-w,-1,d1+.05,z1-w);
   for(let x=x0+.4;x<x1-.2;x+=.75)L.push([fnB(.08,.06,z1-z0),cqP,x,yc-.03,(z0+z1)/2]);
   cqSwitch(L,x1-w,Y0+1.32,1.49,-1,0);
   /* janela para o duto: caixilho e peitoril de teca, montante fora do centro, vidro fosco. A claridade vem do alto do duto: fria de dia, quase nada à noite */
   {const tk=0x8a5c34,X=x0+w,a=.7,b=1.12,y0=Y0+1.12,y1=Y0+1.74,gm=lzMat(new T.MeshStandardMaterial({roughness:.9}),[0x98a4a2,0x8fa0a0,.24],[0x59646a,0x4a5a68,.07]);cqCase(L,'z',X,1,a,b,y0,y1,tk,{w:.05,t:.022,sill:1});L.push([fnB(.03,y1-y0,.032),tk,x0+.03,(y0+y1)/2,.98],[fnB(.02,.012,.03),cqB,x0+w+.012,y0+.2,.98]);const v=new T.Mesh(new T.PlaneGeometry(b-a,y1-y0),gm);v.rotation.y=PI/2;v.position.set(x0+.02,(y0+y1)/2,(a+b)/2);rg.add(v);/* fundo do duto, por trás do vidro */const f=new T.Mesh(fnB(.02,y1-y0+.1,b-a+.1),M(0x3c4448));f.position.set(x0-.02,(y0+y1)/2,(a+b)/2);rg.add(f);CMD.pvid=v;}
   /* cama com três gavetas, junto à parede de boreste */
   {const xa=65.77,xb=67.71,zf=2.36,zb=z1-w,cx=(xa+xb)/2,ln=xb-xa,d=zb-zf,cz=(zf+zb)/2;L.push([fnB(ln,.5,d-.02),cqM,cx,Y0+.31,cz+.01],[fnB(ln-.08,.06,d-.08),fnDark(cqM,.6),cx,Y0+.03,cz+.03],[fnB(ln+.02,.2,.035),cqM,cx,Y0+.62,zf+.01],[fnB(ln+.03,.028,.05),fnDark(cqM,1.2),cx,Y0+.73,zf+.01],[fnB(.035,.52,d),cqM,xa+.01,Y0+.7,cz],[fnB(.035,.38,d),cqM,xb-.01,Y0+.63,cz],[fnPad(ln-.08,.15,d-.06,.03),0xe9e4d6,cx,Y0+.63,cz+.01],[fnPad(ln*.72,.05,d-.03,.02),0x7a2a26,cx+ln*.12,Y0+.722,cz+.005],[fnPad(.09,.056,d-.03,.02),0xf1ede2,cx-ln*.25,Y0+.724,cz+.005],[fnPad(.4,.11,.46,.035),0xf4f1e8,xa+.27,Y0+.755,cz+.01]);
    for(let i=0;i<3;i++){const x=xa+ln*(i+.5)/3,q=ln/3-.03;L.push([fnB(q,.34,.018),fnDark(cqM,1.12),x,Y0+.29,zf],[fnB(q-.09,.25,.008),cqM,x,Y0+.29,zf-.011]);[-1,1].forEach(e=>L.push([fnC(.013,.016,.02,12),cqB,x+e*q*.27,Y0+.3,zf-.02,PI/2]));}
    /* cortina encarnada, corrida para a cabeceira, no varão de latão */L.push([fnC(.009,.009,ln,10),cqB,cx,Y0+1.93,zf,0,0,PI/2]);const P=[];for(let i=0;i<=28;i++)P.push([xa+.03+i*.0145,0,zf+Math.sin(i*1.25)*.028]);for(let i=0;i<28;i++){const p=P[i],q=P[i+1],l=Math.hypot(q[0]-p[0],q[2]-p[2]);L.push([fnB(+l.toFixed(3),1.08,.007),i%2?0x84261f:0x92302a,(p[0]+q[0])/2,Y0+1.375,(p[2]+q[2])/2,0,-Math.atan2(q[2]-p[2],q[0]-p[0])]);}}
   /* guarda-roupa de duas portas, na antepara da casa do leme */
   {const xf=67.52,xb=x1-w,za=1.6,zb=2.28,cz=(za+zb)/2,W_=zb-za,H=1.96,cx=(xf+xb)/2,D=xb-xf;L.push([fnB(D,H-.1,W_),cqM,cx,Y0+.05+H/2,cz],[fnB(D-.05,.1,W_-.04),fnDark(cqM,.6),cx+.02,Y0+.05,cz],[fnB(D+.05,.05,W_+.06),fnDark(cqM,1.2),cx-.02,Y0+H+.05,cz]);[-1,1].forEach(e=>{const c=cz+e*W_/4;L.push([fnB(.02,H-.2,W_/2-.02),fnDark(cqM,1.1),xf-.008,Y0+.05+H/2,c],[fnB(.012,.62,W_/2-.12),cqM,xf-.022,Y0+1.5,c],[fnB(.012,.72,W_/2-.12),cqM,xf-.022,Y0+.62,c],[fnC(.013,.016,.024,12),cqB,xf-.034,Y0+1.05,cz+e*.035,0,0,PI/2]);});}
   /* lavatório dobrável, aberto, com espelho e prateleira, na antepara de ré */
   {const X=x0+w,cz=1.77,W_=.46;L.push([fnB(.16,1.02,W_),cqM,X+.08,Y0+.71,cz],[fnB(.02,.5,W_-.06),fnDark(cqM,1.1),X+.167,Y0+.5,cz],[fnB(.35,.028,W_),cqM,X+.32,Y0+.83,cz],[fnTorn('prbacia',[[0,.012],[.06,.012],[.115,.05],[.145,.095],[.155,.1],[.15,.085],[.12,.035],[.06,0],[0,0]],30),0xf3f1ea,X+.33,Y0+.842,cz],[npTube([[X+.16,Y0+.98,cz],[X+.21,Y0+1.0,cz],[X+.24,Y0+.96,cz]],.009,12,8),cqB],[fnC(.018,.018,.012,14),cqB,X+.17,Y0+1.03,cz+.05,0,0,PI/2],[fnB(.012,.5,.38),cqM,X+.008,Y0+1.62,cz],[fnB(.13,.018,W_),cqM,X+.075,Y0+1.31,cz],[fnC(.028,.026,.085,18),0xdfe6e4,X+.08,Y0+1.362,cz-.13],[fnB(.05,.02,.075),0xe8dfc4,X+.08,Y0+1.33,cz+.12]);[-1,1].forEach(e=>L.push([fnB(.24,.012,.012),cqB,X+.27,Y0+.79,cz+e*.2,0,0,-.35]));
    const e=new T.Mesh(new T.PlaneGeometry(.33,.45),new T.MeshStandardMaterial({color:0xb9c3c6,metalness:.85,roughness:.16}));e.rotation.y=PI/2;e.position.set(X+.0155,Y0+1.62,cz);rg.add(e);L.push([fnB(.008,.05,.05),cqB,X+.012,Y0+1.88,cz]);/* toalha */L.push([fnC(.006,.006,.3,8),cqB,X+.03,Y0+1.05,2.17,PI/2],[fnB(.016,.42,.2),0xefece2,X+.034,Y0+.86,2.17]);}
   /* assento de canto estofado, sob a janela */
   {const X=x0+w;L.push([fnB(.42,.34,.5),cqM,X+.21,Y0+.19,.86],[fnPad(.44,.11,.5,.035),0x6e2c28,X+.215,Y0+.41,.86],[fnPad(.44,.06,.5,.02).clone(),0x6e2c28,X+.03,Y0+.68,.86,0,0,-PI/2+.08]);}
   rfAdd(rg,L,fnMat());{const t=new T.Mesh(new T.PlaneGeometry(.92,.6),mT(carpetP,1.4,.9));t.rotation.x=-PI/2;t.position.set(66.88,Y0+.006,1.72);rg.add(t);}
   CMD.lights.push(cqLamp(66.78,yc-.062,1.68,rg,.55,4.6));}}
 await mntVez();
 {const U=CMD.win={on:{value:0},inv:{value:new T.Matrix4()}},vg=WO.map(v=>`length(cq.xy-vec2(${v[0].toFixed(3)},${v[1].toFixed(3)}))<.2&&cq.z*${v[2]>0?'1.':'-1.'}>6.7`).join('||');
  sup.o.traverse(o=>{const w=o.isMesh&&/^M_super_(76|78|79|82)$/.exec(o.name);if(!w)return;const m=o.material.clone(),pv=o.material.onBeforeCompile,pk=o.material.customProgramCacheKey();m.onBeforeCompile=(sh,r)=>{if(pv)pv.call(m,sh,r);sh.uniforms.uWin=U.on;sh.uniforms.uWinI=U.inv;
    sh.vertexShader='varying vec3 vWinW;\n'+sh.vertexShader.replace('#include <worldpos_vertex>','#include <worldpos_vertex>\nvWinW=(modelMatrix*vec4(transformed,1.)).xyz;');
    sh.fragmentShader='uniform float uWin;uniform mat4 uWinI;varying vec3 vWinW;\n'+sh.fragmentShader.replace('void main() {','void main() {\nif(uWin>.5){vec3 cq=(uWinI*vec4(vWinW,1.)).xyz;'+(w[1]==='76'||w[1]==='78'?'if(cq.x>65.62&&cq.x<68.02&&cq.y>29.7&&cq.y<31.81&&cq.z>.5&&cq.z<3.08)discard;':'')+(w[1]==='79'?'if(cq.y>30.2&&cq.y<31.95&&cq.x>56.&&((abs(cq.z)>6.85&&abs(cq.z)<7.&&cq.x<69.)||(cq.x>68.99&&cq.x<69.06&&abs(cq.z)>5.)))discard;':'')+/* bocas de ventilador do convés de cima que furavam o forro das salas */(w[1]==='76'?'if(cq.x>41.4&&cq.x<64.46&&cq.y>29.7&&cq.y<31.675&&cq.z>-4.52&&cq.z<-3.4)discard;if(cq.x>64.45&&cq.x<68.95&&cq.y>29.7&&cq.y<31.985&&abs(cq.z)>3.45&&abs(cq.z)<6.8)discard;':'')+'if(abs(cq.z)<7.12&&('+vg+'))discard;}');};
   m.customProgramCacheKey=()=>pk+'win'+w[1];if(o.userData.real===o.material)o.userData.real=m;o.material=m;});}
 regItem(add('interiorComando',rg,{ex:V(0,34.5,0),shell:true,layer:'super'}));CMD.curBridge=rg;
 CMD.lights.forEach(l=>l.visible=false);

 await mntVez();
 /* ---- pisos caminháveis: ponte (seguindo a curva da frente), asas e cabines das asas, recantos, casa do leme, portas e salas ---- */
 const W=WALK.ponte,y=29.62;W.surf=[[72.45,76.45,-4.5,4.5,y],[68.4,71.3,-3.1,3.1,y]];
 [-1,1].forEach(s=>{const R=(x0,x1,a,b)=>W.surf.push([x0,x1,s>0?a:-b,s>0?b:-a,y]);
  R(72.45,76.1,4.5,6.2);R(72.45,75.4,6.2,7.4);R(72.4,74.75,7.4,8.4);R(72.1,74.15,8.4,9.4);R(71.95,73.55,9.4,14.35);
  R(69.45,72.6,3.75,6.75);R(69.45,70.3,3.0,3.85);R(68.3,68.85,3.0,3.7);R(64.65,68.75,3.65,6.6);});
 /* camarote do prático */W.surf.push([66.4,67.8,.83,2.12,y],[67.6,68.6,.83,1.19,y]);(W.surf.blk=W.surf.blk||[]).push([67.3,68,1.42,2.4]);
 W.surf.push([64.15,64.75,4.95,5.65,y],[56.75,64.2,3.0,6.5,y],[64.15,64.75,-4.3,-3.6,y],[41.6,64.3,-4.22,-3.68,y],[40.4,41.8,-4.19,-3.71,y],[58.4,58.8,-5.3,-4.1,y],[46.3,47.1,-3.75,-3.2,y],[41.6,49.8,-3.25,-.6,y],[18.4,30.6,3.25,7.95,28.925],[29.36,29.98,7.9,8.95,28.925]);(W.surf.blk=W.surf.blk||[]).push([26.5,28.8,3.6,5.1],[22.8,25.2,4.2,5.0],[19.5,21.8,4.0,5.2],[18.7,19.3,6.7,7.3],[30.3,30.6,6.55,7.55],[43.94,44.06,-2.45,-.35],[43.94,44.06,-3.45,-3.15],[47.54,47.66,-2.45,-.35],[47.54,47.66,-3.45,-3.15],[44.2,47.4,-1.25,-.35],/* sala de cartas: mesa, cadeira, armário e escaninho; sala de navegação: mesa com cadeiras e sofá, gaveteiro */[67.9,69,-6.9,-5],[67.3,67.95,-6.3,-5.6],[64.9,67.5,-6.9,-6.3],[64.4,65,-6.6,-4.85],[65.75,67.45,4.25,6.9],[68.05,69,4.25,5.75],[59.72,59.88,4.2,6.9],[56.75,58.9,5.3,6.9],[61.1,62.9,5.5,6.9],/* estante, guarda-roupa, sofá e mesinha do comandante */[56,56.98,3.98,5.3],[56.4,57.75,2.8,3.32],[62,64,2.8,3.72],[60.95,61.45,3.4,3.9]);
 /* convés dos Botes: as entradas laterais da casa da Grande Escadaria existiam, mas o modelo não mostra os vãos e a posição exata delas
    não foi confirmada; sem um vão no modelo, não há gatilho no convés (o visitante saía de uma parede). A escadaria fica no menu Explorar. */
 W.doors=[];
 

 await mntVez();
 /* ---- asa de boreste: lâmpada de sinais Morse e foguetes de socorro (usados por Boxhall na noite do naufrágio); forma aproximada ----
    Lâmpada elétrica de sinais sobre pedestal, com a cabeça acima da proteção da asa (topo a ~1,38 m do piso) para o facho passar livre.
    O operador abria e fechava um obturador de palhetas: luz contínua por trás, pontos e traços formados pelas palhetas. */
 {const y=29.62,br=M(0xb8924a,{metalness:.8,roughness:.32}),blk=M(0x1c1c1c,{roughness:.6}),wdB=M(0xffffff,{map:grainT('#815b36','#3d2514','#b78b58'),roughness:.85,metalness:0});
  const lm=G();cyl(.09,.12,.05,blk,73.62,y+.025,11.2,lm,null,14);cyl(.035,.045,1.55,blk,73.62,y+.8,11.2,lm,null,10);
  const hd=G();hd.position.set(73.62,y+1.73,11.2);hd.rotation.y=-.3;
  /* Carcaça compacta, aros da óptica, tampa traseira, alça e ferragens; forma interpretativa. */
   const brassD=M(0x8a6a39,{metalness:.65,roughness:.46}),rim=M(0xc9a264,{metalness:.72,roughness:.38});
   box(.24,.278,.25,brassD,0,0,0,hd);cyl(.127,.14,.065,br,.108,0,0,hd,'x',24);cyl(.139,.139,.022,rim,.139,0,0,hd,'x',28);
   cyl(.112,.12,.044,br,-.133,0,0,hd,'x',24);cyl(.049,.06,.035,blk,-.166,0,0,hd,'x',16);
   box(.023,.063,.026,rim,-.035,.159,-.076,hd);box(.023,.063,.026,rim,-.035,.159,.076,hd);box(.027,.022,.174,rim,-.035,.195,0,hd);
   for(const z of [-.128,.128]){for(const x of [-.09,.09])for(const yy of [-.105,.105])cyl(.009,.009,.008,rim,x,yy,z,hd,'z',8);box(.17,.018,.012,rim,0,-.08,z,hd);}
   cyl(.055,.068,.055,br,73.62,y+1.57,11.2,lm,null,16);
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
  regItem(add('lampadaMorse',lm,{ex:V(0,34.5,0),layer:'ext',clip:false}));
  MLAMP.sl=sl;MLAMP.tr=tr;MLAMP.lens=lens;MLAMP.beam=beam;MLAMP.bm=bm;MLAMP.glare=glare;
  /* foguetes: soquete de ferro preso por duas braçadeiras à face interna da proteção (x≈73,87), com a boca acima do topo; caixa no piso */
  const rk=G();const so=cyl(.045,.05,.42,blk,73.79,y+1.36,12.25,rk,null,12);[y+1.22,y+1.46].forEach(yy=>{box(.1,.035,.11,blk,73.82,yy,12.25,rk);});
  /* Estojo fechado: madeira, tampa emoldurada, ferragens discretas e plaqueta didática.
     Dimensões e marcação são ilustrativas; não há confirmação da aparência exata do estojo de 1912. */
   const chest=G();chest.position.set(72.5,y,12.1);rk.add(chest);
   const edge=M(0x594021,{roughness:.84,metalness:0}),iron=M(0x3e3b32,{metalness:.64,roughness:.55}),fastener=M(0x998051,{metalness:.7,roughness:.5});
   box(.69,.27,.39,wdB,0,.155,0,chest);box(.712,.022,.412,edge,0,.022,0,chest);box(.716,.014,.416,iron,0,.293,0,chest);
   box(.72,.039,.42,wdB,0,.32,0,chest);
   for(const z of [-.198,.198]){box(.714,.022,.032,edge,0,.343,z,chest);for(const x of [-.326,.326])box(.045,.255,.032,edge,x,.159,z,chest);}
   for(const x of [-.342,.342]){box(.035,.022,.368,edge,x,.343,0,chest);for(const z of [-.18,.18])box(.016,.255,.045,iron,x,.157,z,chest);}
   for(const z of [-.065,.065])box(.67,.004,.003,edge,0,.341,z,chest);
   for(const x of [-.21,.21]){box(.047,.071,.014,iron,x,.279,-.215,chest);box(.031,.033,.022,fastener,x,.269,-.228,chest);box(.06,.046,.014,iron,x,.28,.215,chest);cyl(.008,.008,.064,iron,x,.305,.221,chest,'x',10);}
   for(const x of [-.355,.355]){for(const z of [-.064,.064])box(.017,.055,.045,iron,x,.18,z,chest);cyl(.012,.012,.13,iron,x*1.05,.147,0,chest,'z',10);}
   const plateT=ctex(256,64,(c,w,h)=>{c.fillStyle='#493c2c';c.fillRect(0,0,w,h);c.strokeStyle='#bca477';c.lineWidth=3;c.strokeRect(3,3,w-6,h-6);c.font='bold 25px serif';c.textAlign='center';c.textBaseline='middle';c.fillStyle='#e0cfaa';c.fillText('DISTRESS SIGNALS',w/2,h/2);});
   const plateM=new T.MeshStandardMaterial({map:plateT,roughness:.78,metalness:.28});
   for(const [x,z,ry] of [[-.351,0,-PI/2],[0,-.199,PI]]){const plate=new T.Mesh(new T.PlaneGeometry(.245,.063),plateM);plate.position.set(x,.203,z);plate.rotation.y=ry;plate.userData.noPick=true;chest.add(plate);}
  regItem(add('foguetes',rk,{ex:V(0,34.5,0),layer:'ext',clip:false}));}
 /* sequenciador da lâmpada: unidade de 0,16 s (ritmo plausível de sinalização luminosa manual); ponto = 1, traço = 3, intervalo entre
    sinais = 1, entre letras = 3, entre palavras = 7. SOS vai como um só sinal (...---...), sem pausa entre as letras. Demonstração, não reprodução de um sinal do Titanic. */
 function lampSeq(groups){const u=.16,q=[];groups.forEach((w,wi)=>{if(wi)q.push([0,7*u]);w.forEach((ch,ci)=>{if(ci)q.push([0,3*u]);ch.split('').forEach((s,si)=>{if(si)q.push([0,u]);q.push([1,(s==='-'?3:1)*u]);});});});q.push([0,u]);return q;}
 CMD.lampTap=()=>{S.sel=['lampadaMorse'];S.pick=null;S.aqui='lampadaMorse';openTab('lamp');};
 CMD.lampActive=()=>MLAMP.q.length>0;
 CMD.lampPlay=groups=>{if(!groups.length||!MLAMP.sl)return;MLAMP.q=lampSeq(groups);MLAMP.i=0;MLAMP.t=0;ac();lampUI();};
 CMD.lampStop=()=>{MLAMP.q=[];MLAMP.i=0;MLAMP.t=0;lampUI();};
 MLAMP.step=lampStep;
 function lampClick(){if(!AC||!S.snd)return;try{lay({D:.035,ty:'bandpass',f:2200,q:3,v:.06,a:.002});}catch(_){}}
 function lampStep(dt){const L=MLAMP;if(!L.sl)return;let want=0;if(L.q.length){L.t+=dt;while(L.i<L.q.length&&L.t>=L.q[L.i][1]){L.t-=L.q[L.i][1];L.i++;}if(L.i>=L.q.length){L.q=[];lampUI();}else want=L.q[L.i][0];}
  if(want!==L.on){L.on=want;$('#lampIndicator')?.classList.toggle('on',!!want);lampClick();}const a0=L.a;L.a+=(want-L.a)*Math.min(1,dt*45);if(Math.abs(L.a-a0)<1e-4&&L.a<.002&&!want)return;
  const a=L.a;L.sl.forEach(p=>p.rotation.z=a*PI/2);L.tr.rotation.z=-.35*a;L.lens.material.emissiveIntensity=.05+2.2*a;const nt=1+.5*S.nf;L.bm.opacity=.16*a*nt;L.beam.visible=a>.01;L.glare.material.opacity=Math.min(1,a*1.1);}
 /* ---- dica discreta perto de portas (substitui as placas grandes) ---- */
 const tip=document.createElement('div');tip.id='doorTip';tip.style.cssText='position:fixed;left:50%;bottom:132px;transform:translateX(-50%);padding:7px 14px;border-radius:16px;border:1px solid rgba(201,162,74,.4);background:rgba(10,17,32,.72);backdrop-filter:blur(8px);-webkit-backdrop-filter:blur(8px);color:#efe3c2;font:500 13px/1.2 Barlow,system-ui,sans-serif;letter-spacing:.03em;pointer-events:none;opacity:0;transition:opacity .35s;z-index:30';document.body.appendChild(tip);CMD.tip=tip;
})();

/* ---- gávea: porta curva no mastro, logo abaixo do sino (o vigia subia pela escada dentro do mastro oco) ---- */
(function(){if(!GL)return;const mg=items.find(i=>i.id==='mastro');if(!mg)return;const fm=mg.o.children[0]||mg.o;root.updateMatrixWorld(true);
 const R=.343,W=.44,H=1.22,Yb=37.06;
 /* superfície recortada (cantos arredondados) enrolada no cilindro do mastro */
 const mask=(rr,frame)=>ctex(128,256,(c,w,h)=>{c.fillStyle='#000';c.fillRect(0,0,w,h);const rp=(x,y,ww,hh,r)=>{c.beginPath();c.moveTo(x+r,y);c.arcTo(x+ww,y,x+ww,y+hh,r);c.arcTo(x+ww,y+hh,x,y+hh,r);c.arcTo(x,y+hh,x,y,r);c.arcTo(x,y,x+ww,y,r);c.closePath();};c.fillStyle='#fff';rp(2,2,w-4,h-4,rr);c.fill();if(frame){c.fillStyle='#000';rp(14,14,w-28,h-28,rr*.8);c.fill();}});
 const wrapG=(w,h,r)=>{const g=new T.PlaneGeometry(w,h,24,2),p=g.attributes.position;for(let i=0;i<p.count;i++){const x=p.getX(i),y=p.getY(i),f=-x/r;p.setXYZ(i,r*Math.cos(f),y+h/2,r*Math.sin(f));}g.computeVertexNormals();return g;};
 const dg=G();dg.position.set(97.31,Yb,0);dg.rotation.z=.17;
 const mM=new T.MeshStandardMaterial({color:0xc9a66b,roughness:.62,alphaMap:mask(44),alphaTest:.5,side:T.DoubleSide});
 const hole=new T.Mesh(wrapG(W,H,R+.003),new T.MeshStandardMaterial({color:0x121110,roughness:1,alphaMap:mask(44),alphaTest:.5}));dg.add(hole);
 const fr=new T.Mesh(wrapG(W+.07,H+.07,R+.007),new T.MeshStandardMaterial({color:0xb8945c,roughness:.55,alphaMap:mask(50,true),alphaTest:.5,side:T.DoubleSide}));fr.position.y=-.035;dg.add(fr);
 const fh=W/(2*R),hg=G();hg.position.set((R+.012)*Math.cos(-fh),0,(R+.012)*Math.sin(-fh));dg.add(hg);
 const leaf=new T.Mesh(wrapG(W-.01,H-.01,R+.012),mM);leaf.position.set(-hg.position.x,.005,-hg.position.z);hg.add(leaf);
 const kb=sph(.02,mBrass,(R+.035)*Math.cos(.32*fh*2),H*.5,(R+.035)*Math.sin(.32*fh*2),dg);hg.attach(kb);
 [.18,H-.2].forEach(y=>{const b=box(.03,.05,.05,M(0x6b5a3c,{metalness:.5}),(R+.02)*Math.cos(-fh),y,(R+.02)*Math.sin(-fh),dg);dg.remove(b);hg.attach(b);});
 GLX.nestDoor=hg;regItem(add('portaGavea',dg,{ex:V(0,26,0),layer:'ext',clip:false}));
 /* máscara do vão: só grava profundidade, para o interior do mastro (desenhado antes) aparecer pela porta aberta */
 const hm=new T.Mesh(wrapG(W-.03,H-.03,R+.008),new T.MeshBasicMaterial({colorWrite:false,alphaMap:mask(40),alphaTest:.5}));hm.position.y=.015;hm.renderOrder=-1;hm.visible=false;dg.add(hm);GLX.nestMask=hm;
root.updateMatrixWorld(true);fm.updateMatrixWorld(true);fm.attach(dg);})();

/* ---- telefone da gávea e chave das portas estanques: som, animação e diálogo ---- */
function cmdTrill(n,f1,f2,rate,vol){const a=AC;if(!a)return null;try{const t=a.currentTime,o1=a.createOscillator(),o2=a.createOscillator(),lfo=a.createOscillator(),lg=a.createGain(),vca=a.createGain(),g=a.createGain(),bp=a.createBiquadFilter();
 o1.type='triangle';o1.frequency.value=f1;o2.type='square';o2.frequency.value=f2;lfo.type='square';lfo.frequency.value=rate;lg.gain.value=.5;vca.gain.value=.5;lfo.connect(lg);lg.connect(vca.gain);bp.type='bandpass';bp.frequency.value=2200;bp.Q.value=.8;
 o1.connect(vca);o2.connect(vca);vca.connect(bp);bp.connect(g);g.connect(out());g.gain.setValueAtTime(0,t);for(let k=0;k<n;k++){g.gain.setValueAtTime(vol,t+k*1.7);g.gain.setValueAtTime(vol,t+k*1.7+1.05);g.gain.linearRampToValueAtTime(0,t+k*1.7+1.1);}
 const end=t+n*1.7+.2;[o1,o2,lfo].forEach(o=>{o.start(t);o.stop(end);});return{g:g,stop(){try{const u=a.currentTime;g.gain.cancelScheduledValues(u);g.gain.setValueAtTime(g.gain.value,u);g.gain.linearRampToValueAtTime(0,u+.06);[o1,o2,lfo].forEach(o=>o.stop(u+.1));}catch(e){}}};}catch(e){return null;}}
function phoneRing(auto){if(!CMD.gong||CMD.call)return;ac();CMD.call=true;CMD.ring=1;CMD.ringT=performance.now();CMD.ringN=cmdTrill(4,1150,1390,24,.07);
 if(S.walk==='ponte'||S.tab==='gavea')flash('Telefone da gávea tocando na casa do leme - toque no aparelho CROW’S NEST para atender');
 if(auto)setTimeout(()=>{if(CMD.call)phoneAnswer(true);},1900);else setTimeout(()=>{if(CMD.call&&CMD.ring){CMD.ring=0;CMD.call=false;}},7600);}
function phoneAnswer(auto){if(!CMD.call){return false;}CMD.call=false;CMD.ring=0;if(CMD.ringN)CMD.ringN.stop();CMD.ringN=null;CMD.lift=performance.now();
 const L=['Fleet: “Is there anyone there?” - Há alguém aí?','Moody: “Yes. What do you see?” - Sim. O que você vê?','Fleet: “Iceberg right ahead!” - Iceberg bem à frente!','Moody: “Thank you.” - e avisa o primeiro oficial Murdoch.'];
 L.forEach((s,i)=>setTimeout(()=>flash(s),i*2300));return true;}
function wtdToggle(force){const W=CMD.wtd;if(force!==undefined&&W.closed===force)return;ac();W.closed=force!==undefined?force:!W.closed;W.tg=W.closed?1.25:0;W.t0=performance.now();
 tone(120,.12,'square',.05);tone(85,.25,'sine',.12,.05);tone(2400,.03,'square',.02,.06);if(W.closed){cmdTrill(1,880,1060,18,.035);setTimeout(()=>{tone(48,1.2,'sine',.12);tone(62,.9,'triangle',.05,.1);},1300);}
 if(force===undefined)flash(W.closed?'Chave em CLOSED: o eletroímã solta as portas estanques das salas de caldeiras e máquinas, que descem pelo próprio peso.':'Chave em OPEN: as portas só se reabrem à mão, no local.');}
function cmdReset(){if(CMD.ringN)CMD.ringN.stop();CMD.call=false;CMD.ring=0;CMD.wtd.closed=false;CMD.wtd.tg=0;}
/* junta as peças fixas de um conjunto numa malha por material: menos chamadas de desenho no celular. Ficam de fora as que se mexem
   (userData.rot no grupo), as instanciadas e as que têm dados de toque */
let _cWarm=null;
function fuseMeshes(g){sitScan(g);const inv=new T.Matrix4().copy(g.matrixWorld).invert(),by=new Map(),mx=new T.Matrix4(),nm=new T.Matrix3(),v=new T.Vector3();
 (function go(o){if(o!==g&&(o.userData.rot||Object.keys(o.userData).some(k=>k!=='noEdge')))return;if(o.isMesh&&!o.isInstancedMesh&&!Array.isArray(o.material)&&o.geometry.attributes.position&&!o.geometry.attributes.color&&!o.children.length&&o.visible&&!o.renderOrder&&!Object.prototype.hasOwnProperty.call(o,'onBeforeRender')){const k=o.material.uuid;if(!by.has(k))by.set(k,[]);by.get(k).push(o);}o.children.slice().forEach(go);})(g);
 by.forEach(L=>{if(L.length<2)return;const P=[],N=[],U=[];L.forEach(o=>{const ge=o.geometry;if(!ge.attributes.normal)ge.computeVertexNormals();const p=ge.attributes.position,n=ge.attributes.normal,u=ge.attributes.uv,ix=ge.index,c=ix?ix.count:p.count;mx.multiplyMatrices(inv,o.matrixWorld);nm.getNormalMatrix(mx);
   for(let i=0;i<c;i++){const k=ix?ix.getX(i):i;v.fromBufferAttribute(p,k).applyMatrix4(mx);P.push(v.x,v.y,v.z);v.fromBufferAttribute(n,k).applyMatrix3(nm).normalize();N.push(v.x,v.y,v.z);U.push(u?u.getX(k):0,u?u.getY(k):0);}o.parent.remove(o);});
  const q=new T.BufferGeometry();q.setAttribute('position',new T.Float32BufferAttribute(P,3));q.setAttribute('normal',new T.Float32BufferAttribute(N,3));q.setAttribute('uv',new T.Float32BufferAttribute(U,2));const m=new T.Mesh(q,L[0].material);m.userData.noEdge=true;g.add(m);});}
/* luminária de antepara: base de ferro, copo de vidro e guarda de arame fechada em volta dele. h = distância do ponto ao teto; n = normal, quando presa à parede.
   O modelo exato usado nestes compartimentos não consta das fontes consultadas; o tipo é o comum em espaços de serviço da época */
function cageLamp(p,x,y,z,h,bulb,iron,n){const c=G(),A=cageLamp,g=A.g||(A.g={b:new T.CylinderGeometry(.07,.075,.02,16),s:new T.CylinderGeometry(.016,.016,1,8),c:new T.CylinderGeometry(.04,.068,.045,16),r:new T.TorusGeometry(.072,.0055,5,20),w:new T.TorusGeometry(.072,.005,4,12,PI),
  v:new T.LatheGeometry([[.001,-.135],[.026,-.13],[.043,-.112],[.05,-.085],[.05,0]].map(q=>new T.Vector2(q[0],q[1])),16)}),a=(q,m,Y)=>{const o=new T.Mesh(q,m);o.position.y=Y;c.add(o);return o;},d=n?.07:h*.45+.03;
 if(n){c.position.set(x,y,z);c.quaternion.setFromUnitVectors(new T.Vector3(0,-1,0),n);}else c.position.set(x,y+h,z);
 a(g.b,iron,-.01);a(g.s,iron,-d/2).scale.y=d;a(g.c,iron,-d+.02);a(g.v,bulb,-d);a(g.r,iron,-d-.012).rotation.x=PI/2;a(g.r,iron,-d-.075).rotation.x=PI/2;
 for(let i=0;i<3;i++){const w=a(g.w,iron,-d-.012);w.rotation.set(PI,i*PI/3,0);w.scale.y=2.05;}p.add(c);return c;}
/* a mesma luminária em instâncias, para os espaços grandes. Cada item: [x, y, z, h], com h = distância até o teto; sem h, vale o suporte curto de antepara */
function lampGuarda(g,L,vidro,ferro){const tor=(r,t,y,n)=>[new T.TorusGeometry(r,t,5,n||20),0,0,y,0,PI/2],q=[[fnC(.07,.075,.02,16),0,0,.075,0],[fnC(.04,.068,.05,16),0,0,.04,0],tor(.072,.0055,-.012),tor(.074,.0055,-.075)];for(let i=0;i<3;i++)q.push([new T.TorusGeometry(.073,.005,4,14,PI).scale(1,2.05,1),0,0,-.012,0,PI,i*PI/3]);
 const jar=new T.LatheGeometry([[.001,-.135],[.026,-.13],[.043,-.112],[.05,-.085],[.05,.02]].map(p=>new T.Vector2(p[0],p[1])),16),fe=fnMerge(q);fe.deleteAttribute('color');const n=L.length,im=[new T.InstancedMesh(fe,ferro,n),new T.InstancedMesh(jar,vidro,n),new T.InstancedMesh(new T.CylinderGeometry(.014,.014,1,8),ferro,n),new T.InstancedMesh(fnC(.06,.05,.03,14),ferro,n)],m=new T.Matrix4(),u=new T.Quaternion();
 L.forEach((p,i)=>{const h=p[3]||.09;m.makeTranslation(p[0],p[1],p[2]);im[0].setMatrixAt(i,m);im[1].setMatrixAt(i,m);m.compose(V(p[0],p[1]+h/2+.03,p[2]),u,V(1,Math.max(.02,h-.05),1));im[2].setMatrixAt(i,m);m.makeTranslation(p[0],p[1]+h-.012,p[2]);im[3].setMatrixAt(i,m);});
 im.forEach(o=>{o.instanceMatrix.needsUpdate=true;o.frustumCulled=false;g.add(o);});return im;}
/* setor maciço (degrau ou patamar de escada em espiral): topo em y 0, com as faces de corte fechadas */
function sectorGeo(r0,r1,len,h){const S=new T.Shape(),n=Math.max(3,Math.ceil(len/.12));for(let i=0;i<=n;i++){const a=len*i/n;S[i?'lineTo':'moveTo'](r1*Math.sin(a),r1*Math.cos(a));}for(let i=n;i>=0;i--){const a=len*i/n;S.lineTo(r0*Math.sin(a),r0*Math.cos(a));}const g=new T.ExtrudeGeometry(S,{depth:h,bevelEnabled:false});g.rotateX(PI/2);return g;}
/* Proa (v239): acabamentos funcionais de 1912. Texturas originais e determinísticas,
   compartilhadas por material. Padrões/dimensões são aproximados, não plantas de rebitagem.
   Só altera UV e material de peças fixas existentes: sem novas malhas, luzes ou eventos. */
const PROA_ACAB={tex:new Map(),scale:{steel:[1.82,1.22],paint:[.65,.65],plate:[.8,.8],lino:[1.82,1.82],wood:[2.4,.8],grain:[1.15,.22],tile:[.8,.8]}};
function prHash(x,y,k){let h=Math.imul(x+1,374761393)^Math.imul(y+1,668265263)^Math.imul(k+1,1274126177);h=Math.imul(h^(h>>>13),1274126177);return ((h^(h>>>16))>>>0)/4294967295;}
function prTexture(kind){
 if(PROA_ACAB.tex.has(kind))return PROA_ACAB.tex.get(kind);
 const n=/^(steel|wood|tile)$/.test(kind)?256:128,A=new Uint8Array(n*n*4),tau=Math.PI*2,fract=x=>x-Math.floor(x),wrap=x=>Math.min(fract(x),1-fract(x)),cl=(x,a,b)=>Math.max(a,Math.min(b,x));
 const line=(x,w)=>Math.max(0,1-Math.abs(x)/w),disc=(x,y,r)=>Math.max(0,1-Math.hypot(x,y)/r);
 for(let y=0;y<n;y++)for(let x=0;x<n;x++){
  const u=(x+.5)/n,v=(y+.5)/n,noise=prHash(x,y,31)-.5,grain=prHash(x,y,73)-.5,mott=Math.sin(tau*(u*2+v))*Math.sin(tau*(v*3-u*2))+.6*Math.sin(tau*(u*5-v*4))*Math.sin(tau*v*6);let c=247+noise*8+mott*2.7;
  if(kind==='steel'){
   // Folha pintada, com emenda e cabeças pequenas em vez de pontos pretos. Sem ferrugem.
   const sx=wrap(u)*n,sy=wrap(v)*n;
   c-=37*line(sx,1.6)+32*line(sy,1.6);c+=9*line(wrap(u-2/n)*n,1)+9*line(wrap(v-2/n)*n,1);
   const rx=wrap(v*8)*n/8,ry=wrap(u*12)*n/12;
   c-=44*disc((u-.026)*n,rx,2.2)+44*disc(ry,(v-.028)*n,2.2);
   c+=18*disc((u-.023)*n,rx-.5,1.2)+18*disc(ry-.5,(v-.025)*n,1.2);
  }else if(kind==='plate'){
   // Chapa de passagem escura; os traços oblíquos simulam relevo, sem normal map.
   const q=wrap((u+v)*8)*n/8,r=wrap((u-v)*8)*n/8;
   c=83+noise*13+mott*2+20*Math.max(line(q-.7,1.4),line(r-.7,1.4))-14*Math.max(line(q+1.2,1.5),line(r+1.2,1.5));
  }else if(kind==='lino'){
   // Linóleo/cobertura lisa utilitária, sem estampas de primeira classe.
   c=236+noise*14+mott*4+grain*4-8*line(wrap(v)*n,1.2);
  }else if(kind==='wood'||kind==='grain'){
   // O veio segue x. Tábuas só no piso; tampos de mesas e apoios recebem apenas veio.
   const row=Math.floor(v*5),w=Math.sin(tau*(v*31+.08*Math.sin(tau*u*3)))+.55*Math.sin(tau*(v*67+.10*Math.sin(tau*u*5)));
   c=232+w*8+noise*7+mott*3;
   if(kind==='wood'){c+=(prHash(row,7,53)-.5)*21;c-=45*line(wrap(v*5)*n/5,1.4);const e=wrap(u+row*.37)*n;c-=39*line(e,1.25);}
  }else if(kind==='tile'){
   // Ladrilho cerâmico utilitário em terracota; juntas suaves de escala métrica.
   const row=Math.floor(v*4),col=Math.floor(u*4),edge=Math.min(wrap(u*4),wrap(v*4))*n/4;
   c=236+(prHash(col,row,23)-.5)*13+noise*8+mott*3;c-=63*line(edge,1.8);c+=8*line(edge-2.2,1);
  }
  const i=(y*n+x)*4,b=Math.round(cl(c,0,255));A[i]=A[i+1]=A[i+2]=b;A[i+3]=255;
 }
 const t=new T.DataTexture(A,n,n,T.RGBAFormat);t.encoding=T.sRGBEncoding;t.wrapS=t.wrapT=T.RepeatWrapping;t.magFilter=T.LinearFilter;t.minFilter=T.LinearMipmapLinearFilter;t.generateMipmaps=true;t.anisotropy=4;t.needsUpdate=true;t.name='Proa / '+kind;PROA_ACAB.tex.set(kind,t);return t;
}
function prMaterial(old,kind,color){
 const m=old.clone();m.map=prTexture(kind);if(color!==undefined)m.color.setHex(color);m.clippingPlanes=old.clippingPlanes;m.needsUpdate=true;return m;
}
/* UV em metros. Nas superfícies curvas compridas, a projeção segue o eixo
   longitudinal sem mudar de eixo no bico. Nas torres, usa a volta real do cilindro. */
function prUV(geo,matrix,kind){
 const p=geo.attributes.position,n=geo.attributes.normal,uv=geo.attributes.uv;if(!p||!n)return false;
 const q=new T.Vector3(),nn=new T.Vector3(),nm=new T.Matrix3().getNormalMatrix(matrix),b=new T.Box3();if(!geo.boundingBox)geo.computeBoundingBox();b.copy(geo.boundingBox).applyMatrix4(matrix);
 const sz=b.getSize(new T.Vector3()),s=PROA_ACAB.scale[kind],a=new Float32Array(p.count*2),box=geo.type==='BoxGeometry',cy=geo.type==='CylinderGeometry'&&uv&&kind==='steel';
 let whole=sz.y<.025?1:sz.x>=sz.z?2:0;
 for(let i=0;i<p.count;i++){
  q.fromBufferAttribute(p,i).applyMatrix4(matrix);let u,v;
  if(cy){const o=geo.parameters;u=(o.thetaStart+uv.getX(i)*o.thetaLength)*(o.radiusTop+o.radiusBottom)/2;v=q.y;}
  else{
   let ax=whole;if(box){nn.fromBufferAttribute(n,i).applyMatrix3(nm);const x=Math.abs(nn.x),y=Math.abs(nn.y),z=Math.abs(nn.z);ax=y>=x&&y>=z?1:z>=x?2:0;}
   if(ax===1){u=q.x;v=q.z;}else if(ax===2){u=q.x;v=q.y;}else{u=q.z;v=q.y;}
  }
  a[i*2]=u/s[0];a[i*2+1]=v/s[1];
 }
 geo.setAttribute('uv',new T.BufferAttribute(a,2));return true;
}
function prFinish(g,entries){
 const spec=new Map(entries.map(e=>[e[0],e])),materials=new Map(),refs=new Map(),jobs=[];
 g.updateMatrixWorld(true);const inv=new T.Matrix4().copy(g.matrixWorld).invert(),mx=new T.Matrix4();
 g.traverse(o=>{if(o.isMesh&&o.geometry)refs.set(o.geometry,(refs.get(o.geometry)||0)+1);if(!o.isMesh||o.isInstancedMesh||!o.geometry||!spec.has(o.material)||o.material.transparent||o.material.alphaMap)return;jobs.push(o);});
 for(const o of jobs){
  const old=o.material,[,kind,color]=spec.get(old);if(!o.geometry.attributes.normal)continue;
  // Apoios estreitos/curvos já têm relevo; use só o grão fino nas peças que não são chapas.
  const k=kind==='steel'&&/^(TorusGeometry|TubeGeometry|SphereGeometry)$/.test(o.geometry.type)?'paint':kind,key=old.uuid+'|'+k;
  if(refs.get(o.geometry)>1)o.geometry=o.geometry.clone();mx.multiplyMatrices(inv,o.matrixWorld);if(!prUV(o.geometry,mx,k))continue;
  if(!materials.has(key))materials.set(key,prMaterial(old,k,color));o.material=materials.get(key);if(o.userData.real===old)o.userData.real=o.material;
 }
}
/* Tampos e bancos de refeitório já são instâncias; mantém exatamente a contagem
   de draw calls. A geometria unitária é compartilhada com pernas e louça. */
function prWoodInstance(o){
 if(!o?.isInstancedMesh||!o.count)return;const mx=new T.Matrix4();o.getMatrixAt(0,mx);const sz=new T.Vector3().setFromMatrixScale(mx);mx.makeScale(sz.x,sz.y,sz.z);const g=o.geometry.clone();if(!prUV(g,mx,'grain')){g.dispose();return;}o.geometry=g;o.material=prMaterial(o.material,'grain');
}

/* ---- escadas em espiral e túnel dos foguistas ----
   Relatório britânico de 1912: no convés D, logo a ré dos alojamentos dos foguistas, uma escada em espiral de cada lado da linha de
   centro descia até a ponta de vante de um túnel logo acima do teto do fundo duplo; o túnel, estanque, levava canos e válvulas das
   bombas e dos guinchos de vante e terminava na sala de caldeiras de vante (nº 6) com uma porta estanque vertical de corrediça.
   Aqui: túnel na linha de centro pelos porões 3 e 2 (x 64,2 a 98) e as duas escadas no porão 1, logo a vante da antepara de x 98.
   Diâmetro das escadas, altura do túnel, patamares e altura do convés D neste ponto são reconstrução aproximada. */
(function(){if(!GL||!WALK.caldeiras)return;
 const W=WALK.caldeiras,FY=1.75,TOP=18.65,CX=100.2,R0=.11,R1=1.02,RW=1.1,TUN=.95,TH=2.3,TAU=PI*2,TH_=11*PI,sl=(TOP-FY)/TH_;
 const TW=[{cz:-1.25,dir:-1},{cz:1.25,dir:1}];
 /* hélice contínua, com o mesmo degrau do pé ao topo: os patamares planos que o modelo tinha a cada volta não eram documentados, abriam falhas nos degraus e entortavam o corrimão */
 const Hf=t=>FY+Math.max(0,Math.min(TH_,t))*sl;
 const dphi=(tw,x,z)=>{const a=Math.atan2(z-tw.cz,x-CX);let d=tw.dir*(a-PI);d=((d%TAU)+TAU)%TAU;return d;};
 const posAt=(tw,t,r)=>{const a=PI+tw.dir*t;return [CX+r*Math.cos(a),Hf(t),tw.cz+r*Math.sin(a)];};
 const fg=G();root.add(fg);fg.visible=false;
 const paint=M(0xd3ccb9,{roughness:.86}),paintL=M(0xc4bca8,{roughness:.84}),iron=M(0x2c2f33,{metalness:.55,roughness:.45}),
  plate=new T.MeshStandardMaterial({map:plateT,metalness:.45,roughness:.55,color:0xbfc3c6}),pipeR=M(0x8a3a2a,{metalness:.25,roughness:.6}),pipeG=M(0x8e928f,{metalness:.5,roughness:.45}),
  bulb=new T.MeshStandardMaterial({color:0xfff4dc,emissive:0xffe2a8,emissiveIntensity:1.1,roughness:.3});
 paint.side=DS;paintL.side=DS;
 const bx3=(x0,x1,y0,y1,z0,z1,m,p)=>{const b=new T.Mesh(new T.BoxGeometry(Math.abs(x1-x0),Math.abs(y1-y0),Math.abs(z1-z0)),m);b.position.set((x0+x1)/2,(y0+y1)/2,(z0+z1)/2);(p||fg).add(b);return b;};
 const cage=(x,y,z,n)=>cageLamp(fg,x,y,z,.145,bulb,iron,n);
 /* túnel: piso de chapa xadrez, paredes e teto pintados, cavernas a cada 2,4 m, canos com válvulas e lâmpadas em gaiola */
 const X0=64.2,X1=98.05;bx3(X0,X1,FY-.06,FY,-TUN,TUN,plate);bx3(X0,X1,FY+TH,FY+TH+.05,-TUN,TUN,paint);bx3(X0,X1,FY,FY+TH,-TUN,-TUN-.05,paint);bx3(X0,87.65,FY,FY+TH,TUN,TUN+.05,paint);bx3(88.55,X1,FY,FY+TH,TUN,TUN+.05,paint);bx3(87.65,88.55,FY+1.87,FY+TH,TUN,TUN+.05,paint);
 for(let x=X0+1.2;x<X1;x+=2.4){[-1,1].forEach(s=>bx3(x-.04,x+.04,FY,FY+TH,s*(TUN-.06),s*TUN,paintL));bx3(x-.04,x+.04,FY+TH-.08,FY+TH,-TUN,TUN,paintL);}
 [[-.78,FY+.32,.07,pipeR],[-.78,FY+.62,.05,pipeG],[.8,FY+1.95,.06,pipeG],[.62,FY+2.12,.045,pipeR],[-.55,FY+2.14,.04,pipeG]].forEach(([z,y,r,m])=>{const xe=X1-.58,p=new T.Mesh(new T.CylinderGeometry(r,r,xe-66.15,10),m);p.rotation.z=PI/2;p.position.set((66.15+xe)/2,y,z);fg.add(p);
  /* fim do túnel: o cano faz curva de 90° e entra na antepara lateral (antes terminava solto no ar); na antepara estanque, um flange */
  {const sg=Math.sign(z),cp=new T.CurvePath();cp.add(new T.LineCurve3(V(xe-.01,y,z),V(X1-.44,y,z)));cp.add(new T.QuadraticBezierCurve3(V(X1-.44,y,z),V(X1-.3,y,z),V(X1-.3,y,z+sg*.14)));cp.add(new T.LineCurve3(V(X1-.3,y,z+sg*.14),V(X1-.3,y,sg*(TUN+.04))));
   fg.add(new T.Mesh(new T.TubeGeometry(cp,24,r,10,false),m));const fl=new T.Mesh(new T.CylinderGeometry(r+.03,r+.03,.025,14),iron);fl.position.set(X1-.3,y,sg*(TUN-.01));fl.rotation.x=PI/2;fg.add(fl);
   const f0=new T.Mesh(new T.CylinderGeometry(r+.03,r+.03,.025,14),iron);f0.rotation.z=PI/2;f0.position.set(66.17,y,z);fg.add(f0);}
  for(let x=67.4;x<X1;x+=2.4){const c=new T.Mesh(new T.TorusGeometry(r+.012,.01,4,10),iron);c.rotation.y=PI/2;c.position.set(x,y,z);fg.add(c);}});
 for(let x=X0+4.5;x<X1-1;x+=7.2){const v=G();v.position.set(x,FY+.62,-.78);fg.add(v);const bd=new T.Mesh(new T.CylinderGeometry(.08,.08,.2,10),mBrass);bd.rotation.z=PI/2;v.add(bd);const st=new T.Mesh(new T.CylinderGeometry(.015,.015,.3,6),mBrass);st.position.y=.18;v.add(st);
  const hw=new T.Mesh(new T.TorusGeometry(.11,.012,6,16),M(0x7a2a1e,{roughness:.6}));hw.rotation.x=PI/2;hw.position.y=.33;v.add(hw);}
 for(let x=X0+2.4;x<X1;x+=4.8)cage(x,FY+TH-.14,0);
 /* porta estanque vertical de corrediça na antepara da sala de caldeiras nº 6 (x 66): guias, porta e caixa acima do vão */
 const DX=66;[-1,1].forEach(s=>bx3(DX-.12,DX+.12,FY,FY+TH,s*.72,s*.84,iron));const door=G();door.position.set(DX,FY,0);fg.add(door);
 bx3(-.06,.06,0,2.2,-.73,.73,M(0x5d6166,{metalness:.5,roughness:.5}),door);for(let i=0;i<5;i++)bx3(-.08,.08,.2+i*.45,.26+i*.45,-.7,.7,iron,door);
 CMD.fog={g:fg,door,a:1,blk:[0,0,0,0],lights:[],on:{value:0},inv:{value:new T.Matrix4()}};
 /* vestíbulo ao pé das escadas e paredes entre as torres */
 const VX0=X1,VX1=CX-RW+.05;bx3(VX0,CX,FY-.06,FY,-2.4,2.4,plate);{/* forro do vestíbulo recortado pelas torres: antes a chapa entrava nelas e cortava a volta de baixo da escada */const P=[],I=[],n=60;for(let i=0;i<=n;i++){const z=-2.4+4.8*i/n,d=Math.abs(z)-1.25,x=Math.abs(d)<RW?CX-Math.sqrt(RW*RW-d*d)+.01:CX;P.push(VX0,FY+TH,z,x,FY+TH,z);}for(let i=0;i<n;i++){const a=i*2;I.push(a,a+1,a+2,a+1,a+3,a+2);}const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(P,3));g.setIndex(I);g.computeVertexNormals();fg.add(new T.Mesh(g,paint));}/* piso inteiro no pé das duas torres (a metade de vante ficava aberta) */TW.forEach(tw=>{const p=new T.Mesh(new T.CylinderGeometry(RW,RW,.06,32),plate);p.position.set(CX,FY-.034,tw.cz);fg.add(p);});
 [-1,1].forEach(s=>{bx3(VX0-.05,VX0,FY,FY+TH,s*TUN,s*2.4,paint);bx3(VX0,CX+2.7,FY,TOP+2.45,s*2.4,s*2.45,paint);});
 bx3(CX-RW,CX+1.05,FY,TOP+2.45,-.16,.16,paint);cage(VX0+.6,FY+TH-.14,0);
 /* torres: casco cilíndrico com vão embaixo (lado do túnel) e em cima (lado dos alojamentos), escada de ferro fundido */
 const segN=Math.round((TOP-FY)/.19),stepA=TH_/segN,rise=(TOP-FY)/segN;
 /* degraus e patamares são setores maciços. Antes eram fatias de cilindro sem as faces de corte: por elas aparecia o fundo azul da cena */
 const trG=sectorGeo(R0-.02,R1+.05,stepA*1.16,.04),treadM=new T.MeshStandardMaterial({map:plateT,metalness:.25,roughness:.7,color:0xb4b2ab,emissive:0x1c1a17}),
  railM=M(0x5a3820,{roughness:.42}),noseM=M(0x24262a,{metalness:.5,roughness:.5}),noseG=new T.BoxGeometry(R1+.03-R0,.05,.035),colG=new T.CylinderGeometry(R0+.035,R0+.035,.07,14),balG=new T.CylinderGeometry(.013,.013,1,6);
 class Helix extends T.Curve{constructor(tw,a,b,r,h){super();Object.assign(this,{tw,a,b,r,h});}getPoint(k,o){const p=posAt(this.tw,this.a+(this.b-this.a)*k,this.r);return (o||new T.Vector3()).set(p[0],p[1]+this.h,p[2]);}getPointAt(k,o){return this.getPoint(k,o);}getTangentAt(k,o){return this.getTangent(k,o);}};
 TW.forEach(tw=>{const th=a=>PI/2-a;/* ângulo três.js correspondente ao ângulo a no plano xz */
  const band=(y0,y1,gapA,gw)=>{const g=gapA===null?new T.CylinderGeometry(RW,RW,y1-y0,40,1,true):new T.CylinderGeometry(RW,RW,y1-y0,40,1,true,th(gapA)+gw,TAU-2*gw);const m=new T.Mesh(g,paint);m.position.set(CX,(y0+y1)/2,tw.cz);fg.add(m);};
  band(FY,FY+2.15,PI,.45);band(FY+2.15,TOP,null);band(TOP,TOP+2.15,0,.45);band(TOP+2.15,TOP+2.45,null);
  bx3(CX-RW,CX+RW,TOP+2.45,TOP+2.5,tw.cz-RW,tw.cz+RW,paint);
  /* anéis de reforço e rebites */
  for(let y=FY+2.6;y<TOP;y+=1.6){const r=new T.Mesh(new T.TorusGeometry(RW-.01,.018,4,40),paintL);r.rotation.x=PI/2;r.position.set(CX,y,tw.cz);fg.add(r);}
  /* coluna central */
  const nw=new T.Mesh(new T.CylinderGeometry(R0,R0,TOP-FY+.9,12),iron);nw.position.set(CX,(FY+TOP+.9)/2,tw.cz);fg.add(nw);
  /* degraus (instanciados), todos iguais: chapa xadrez, filete na borda e luva na coluna */
  const im=new T.InstancedMesh(trG,treadM,segN-1),ns=new T.InstancedMesh(noseG,noseM,segN-1),cl=new T.InstancedMesh(colG,iron,segN-1),bal=new T.InstancedMesh(balG,iron,segN),dm=new T.Object3D();let bn=0;const RR=R1-.09,HR=.92,uA=.62,uB=TH_-.8;
  const put=(q,i,x,y,z,ry,sy)=>{dm.position.set(x,y,z);dm.rotation.set(0,ry,0);dm.scale.set(1,sy||1,1);dm.updateMatrix();q.setMatrixAt(i,dm.matrix);};
  for(let i=0;i<segN-1;i++){const u=i*stepA,y=FY+(i+1)*rise,a=PI+tw.dir*(u+stepA*.5),b=PI+tw.dir*(u-stepA*.04),rm=(R0+R1)/2;put(im,i,CX,y,tw.cz,th(a)-stepA*.58);put(ns,i,CX+rm*Math.cos(b),y-.02,tw.cz+rm*Math.sin(b),-b);put(cl,i,CX,y-.03,tw.cz,0);
   const ub=u+stepA*.5;if(ub>uA&&ub<uB){const p=posAt(tw,ub,RR),h=p[1]+HR-y;put(bal,bn++,p[0],y+h/2,p[2],0,h);}}
  bal.count=bn;[im,ns,cl,bal].forEach(q=>{q.instanceMatrix.needsUpdate=true;q.frustumCulled=false;fg.add(q);});
  /* patamar de chegada, no topo, voltado para os alojamentos, com guarda do lado do vão */
  {const g=sectorGeo(R0-.02,R1+.05,stepA+.75,.05),m=new T.Mesh(g,treadM);m.position.set(CX,TOP,tw.cz);m.rotation.y=th(0)-(tw.dir>0?.75:stepA);fg.add(m);
   const a=tw.dir*.75,c=Math.cos(a),s=Math.sin(a);[.5,HR].forEach((h,k)=>{const L=RR-R0,b=new T.Mesh(new T.CylinderGeometry(k?.022:.013,k?.022:.013,L,8),k?railM:iron);b.position.set(CX+(R0+L/2)*c,TOP+h,tw.cz+(R0+L/2)*s);b.rotation.set(0,-a,PI/2,'YXZ');fg.add(b);});}
  /* corrimão: hélice exata, sempre à mesma altura dos degraus; pontas com pilarete e bola de latão */
  fg.add(new T.Mesh(new T.TubeGeometry(new Helix(tw,uA,uB,RR,HR),Math.round((uB-uA)/.1),.024,8,false),railM));
  [uA,uB].forEach(u=>{const p=posAt(tw,u,RR),h=HR+.1,b=new T.Mesh(new T.CylinderGeometry(.024,.028,h,10),iron);b.position.set(p[0],p[1]+h/2-.06,p[2]);fg.add(b);const k=new T.Mesh(new T.SphereGeometry(.045,14,10),mBrass);k.position.set(p[0],p[1]+h-.02,p[2]);fg.add(k);});
  /* banzo: chapa contínua que segura os degraus pela parede */
  {const P=[],I=[],n=Math.round(TH_/.13);for(let i=0;i<=n;i++){const p=posAt(tw,TH_*i/n,R1+.045);P.push(p[0],p[1]-.1,p[2],p[0],p[1]+rise+.1,p[2]);if(i<n){const a=i*2;I.push(a,a+1,a+2,a+1,a+3,a+2);}}const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(P,3));g.setIndex(I);g.computeVertexNormals();const m=new T.Mesh(g,M(0x4a4d50,{metalness:.35,roughness:.6}));m.material.side=DS;fg.add(m);}
  /* lâmpadas em gaiola na parede, uma por volta */
  for(let k=0;k<6;k++){const p=posAt(tw,TAU*k+.7*PI,RW-.005);cage(p[0],p[1]+2.1,p[2],V(CX-p[0],0,tw.cz-p[2]).normalize());}
 });
 /* convés D: pequeno vestíbulo de chegada e a porta (fechada) dos alojamentos dos foguistas */
 /* um pouco abaixo do patamar das torres, para as duas chapas não disputarem o mesmo plano */bx3(CX+.95,CX+2.7,TOP-.07,TOP-.012,-2.4,2.4,plate);bx3(CX+.95,CX+2.7,TOP+2.45,TOP+2.5,-2.4,2.4,paint);bx3(CX+2.65,CX+2.7,TOP,TOP+2.45,-2.4,2.4,paint);
 {const dr=new T.Mesh(new T.PlaneGeometry(.86,2),new T.MeshStandardMaterial({map:doorT,roughness:.6}));dr.position.set(CX+2.64,TOP+1,0);dr.rotation.y=-PI/2;fg.add(dr);knob(fg,CX+2.64,TOP+1,0,-1,0,.35,0);
  [[-.45,.05],[.45,.05]].forEach(q=>bx3(CX+2.6,CX+2.65,TOP,TOP+2.05,q[0]-q[1]/2,q[0]+q[1]/2,iron));bx3(CX+2.6,CX+2.65,TOP+2.03,TOP+2.08,-.47,.47,iron);}
 cage(CX+1.8,TOP+2.3,0);
 const L=(x,y,z,i,d)=>{const l=new T.PointLight(0xffe2b0,i,d,1.6);l.position.set(x,y,z);l.visible=false;fg.add(l);CMD.fog.lights.push(l);};
 L(73,FY+2,0,.6,13);L(89,FY+2,0,.6,13);L(CX,FY+6,0,.7,13);L(CX+1.2,TOP-1.4,0,.4,10);
 /* caminhada: túnel, vestíbulo, entrada das escadas, uma superfície por volta da hélice e o topo */
 const sy=FY+.05;W.surf.push([64,98.2,-.82,.82,sy],[98.0,99.35,-2.25,-.2,sy],[98.0,99.35,.2,2.25,sy],[CX+.9,CX+2.5,-2.25,2.25,TOP+.05]);
 TW.forEach(tw=>{const x0=CX-RW,x1=CX+RW,z0=tw.cz-RW,z1=tw.cz+RW,rr=(x,z)=>Math.hypot(x-CX,z-tw.cz);
  W.surf.push([x0,x1,z0,z1,p=>{const r=rr(p.x,p.z);if(r<R0+.13||r>R1-.06)return NaN;const d=dphi(tw,p.x,p.z);return (d>TAU-1||d<.05)?sy:NaN;}]);
  for(let k=0;k<6;k++)W.surf.push([x0,x1,z0,z1,p=>{const r=rr(p.x,p.z);if(r<R0+.13||r>R1-.06)return NaN;const t=TAU*k+dphi(tw,p.x,p.z);return t>TH_+.001?NaN:Hf(t)+.05;}]);
  W.surf.push([x0,x1,z0,z1,p=>{const r=rr(p.x,p.z);if(r>R1-.06)return NaN;const a=Math.atan2(p.z-tw.cz,p.x-CX);return Math.abs(a)<.7&&r*Math.cos(a)>.2?TOP+.05:NaN;}]);});
 (W.surf.blk=W.surf.blk||[]).push(CMD.fog.blk);
 W.spots=W.spots||{};W.spots.tunelFog=[[72,FY+.05,0],-PI/2];W.spots.escadaFog=[[CX+1.75,TOP+.05,1.25],PI/2];
 CMD.fog.tw=TW;CMD.fog.geo={CX,RW,R1,FY,TOP,TH:TH_,Hf};
 prFinish(fg,[[paint,'steel'],[paintL,'paint'],[plate,'plate']]);
 /* vãos do túnel nas peças do modelo (anteparas de x 66, 82 e 98, a carvoeira e a porta esquemática da antepara de x 66): o trecho
    dentro das caixas não é desenhado durante o passeio pelas caldeiras */
 root.updateMatrixWorld(true);const inv=new T.Matrix4().copy(root.matrixWorld).invert(),U=CMD.fog;
 const boxes=[new T.Box3(V(64.1,FY-.1,-.97),V(65.9,FY+TH+.02,.97)),new T.Box3(V(65.55,FY-.1,-.97),V(66.25,FY+2.7,.97)),new T.Box3(V(81.9,FY-.1,-.97),V(82.1,FY+TH+.02,.97)),new T.Box3(V(97.9,FY-.1,-.97),V(98.1,FY+TH+.02,.97))];
 items.filter(i=>['carvao','portas','anteparas'].includes(i.id)).forEach(it=>it.o.traverse(o=>{if(!o.isMesh||!o.geometry)return;const b=new T.Box3().setFromObject(o).applyMatrix4(inv);const bx=boxes.find(q=>q.intersectsBox(b));if(!bx)return;
  const base=o.userData.real&&!Array.isArray(o.userData.real)?o.userData.real:o.material;if(Array.isArray(base))return;const m=base.clone(),pv=base.onBeforeCompile,mn={value:bx.min.clone()},mx={value:bx.max.clone()};
  m.onBeforeCompile=(sh,r)=>{if(pv)pv.call(m,sh,r);Object.assign(sh.uniforms,{uCutOn:U.on,uCutInv:U.inv,uCutMn:mn,uCutMx:mx});
   sh.vertexShader='varying vec3 vCutW;\n'+sh.vertexShader.replace('#include <worldpos_vertex>','#include <worldpos_vertex>\nvCutW=(modelMatrix*vec4(transformed,1.)).xyz;');
   sh.fragmentShader='uniform float uCutOn;uniform mat4 uCutInv;uniform vec3 uCutMn,uCutMx;varying vec3 vCutW;\n'+sh.fragmentShader.replace('void main() {','void main() {\nif(uCutOn>.5){vec3 cq=(uCutInv*vec4(vCutW,1.)).xyz;if(all(greaterThan(cq,uCutMn))&&all(lessThan(cq,uCutMx)))discard;}');};
  m.customProgramCacheKey=()=>'cutFog';if(o.userData.real===o.material)o.userData.real=m;o.material=m;}));
})();
/* ---- salas de caldeiras na visita a pé ----
   Na caminhada o casco, as anteparas e as carvoeiras do modelo ficam ocultos (modo de máquinas); este conjunto fecha cada sala por
   dentro: costado pela forma do casco (hb), frentes das carvoeiras de bombordo e de boreste com a passagem central da porta estanque
   (depoimento do foguista Barrett), teto, cavernas, longarinas, vaus, condutos de fumaça, lâmpadas e as portas estanques de corrediça
   vertical, que seguem a chave da casa do leme. Reconstrução aproximada: altura do teto (convés F), espaçamento das cavernas (0,91 m),
   posição das lâmpadas e das portas das carvoeiras, medidas das portas estanques e da passagem. A porta da antepara de ré da sala nº 1,
   para a casa de máquinas, dá passagem para ela. As escadas de fuga estão em m2e_fuga.js. */
(function(){if(!GL||!WALK.caldeiras||!CMD.fog)return;
 const C=CALNAV,W=WALK.caldeiras,FL=C.FL,CE=10.6,DH=1.85,PH=4.4,cg=G();root.add(cg);cg.visible=false;
 const ss=(x,a,b)=>{const u=Math.max(0,Math.min(1,(x-a)/(b-a)));return u*u*(3-2*u);},hbw=(x,y)=>hb(x,Math.max(FL,y));
 /* superfícies em grade, numa geometria só, com cor por vértice (escurece o pé das paredes, os cantos e o encontro com o teto) */
 const P=[],CO=[],IX=[],_a=new T.Vector3(),_b=new T.Vector3(),_o=new T.Vector3(),at=(k,o)=>o.set(P[k*3],P[k*3+1],P[k*3+2]);
 const grid=(nu,nv,fn,nd)=>{const b=P.length/3;for(let j=0;j<=nv;j++)for(let i=0;i<=nu;i++){const q=fn(i/nu,j/nv,i,j);P.push(q[0],q[1],q[2]);CO.push(q[3],q[4],q[5]);}
  for(let j=0;j<nv;j++)for(let i=0;i<nu;i++){const a=b+j*(nu+1)+i,c=a+nu+1;at(a,_o);at(a+1,_a).sub(_o);at(c,_b).sub(_o);if(_a.cross(_b).dot(nd)>=0)IX.push(a,a+1,c,a+1,c+1,c);else IX.push(a,c,a+1,a+1,c,c+1);}};
 const tint=(c,k)=>[c[0]*k,c[1]*k,c[2]*k],HUL=[.3,.285,.26],BNK=[.19,.185,.175],CEL=[.24,.235,.22],PAS=[.22,.215,.2];
 const YS=[FL-.02,2.0,2.25,2.5,2.8,3.15,3.6,4.4,5.4,6.6,7.8,9.0,CE],NY=YS.length-1;
 /* frentes das carvoeiras (n = sentido para dentro da sala); a de ré da nº 1 é a antepara da casa de máquinas, sem carvoeira */
 const FRN=[];C.rooms.forEach(r=>{FRN.push({x:r.x1,n:-1,nw:r.i===0?1.0:.75,nh:r.i===0?4.1:PH,r});FRN.push(r.ba?{x:r.x0,n:1,nw:.75,nh:PH,r}:{x:r.x0,n:1,nw:.66,nh:FL+DH+.12,r,j:true});});
 C.rooms.forEach(r=>{const x0=r.x0,x1=r.x1,nu=Math.max(6,Math.round((x1-x0)/1.1));
  [-1,1].forEach(s=>grid(nu,NY,(u,v,i,j)=>{const x=x0+(x1-x0)*u,y=YS[j],e=Math.min(x-x0,x1-x);
   return [x,y,s*hbw(x,y),...tint(HUL,(.4+.6*ss(y,FL,FL+1.6))*(.6+.4*ss(e,0,1.5))*(.7+.3*ss(CE-y,0,1.4)))];},V(0,0,-s)));
  const fu=FUG.find(q=>q.no===r.no),teto=(xa,xb,za,zb,n,m)=>grid(n,m,(u,v)=>{const x=xa+(xb-xa)*u,h=hbw(x,CE),a=za===null?-h:za,b=zb===null?h:zb,z=a+(b-a)*v,e=Math.min(x-x0,x1-x);return [x,CE,z,...tint(CEL,(.62+.38*ss(e,0,1.4))*(.66+.34*ss(h-Math.abs(z),0,1.4)))];},V(0,-1,0));
  if(!fu)teto(x0,x1,null,null,nu,10);else{/* teto com a abertura da escada de fuga */const a=Math.min(fu.ho,fu.hf),b=Math.max(fu.ho,fu.hf),p=fu.z-.5,q=fu.z+.5;teto(x0,x1,null,p,nu,5);teto(x0,x1,q,null,nu,5);teto(x0,a,p,q,4,1);teto(b,x1,p,q,4,1);}});
 FRN.forEach(f=>{const x=f.x+f.n*.002,col=f.j?HUL:BNK,kk=(y,z)=>(.4+.6*ss(y,FL,FL+1.6))*(.58+.42*ss(hbw(f.x,y)-Math.abs(z),0,1.4))*(f.nw&&y<f.nh+.4?.66+.34*ss(Math.abs(z)-f.nw,0,.9):1)*(.7+.3*ss(CE-y,0,1.4));
  const rb=f.n>0&&!f.j?CBM.de(f.x):null,NB=YS.indexOf(CBM.h);
  [-1,1].forEach(s=>{if(!rb||rb.s!==s)return grid(12,NY,(u,v,i,j)=>{const y=YS[j],h=hbw(f.x,y),z=s*(f.nw+(h-f.nw)*u);return [x,y,z,...tint(col,kk(y,z))];},V(f.n,0,0));
   /* frente com o recuo das bombas: vão de altura igual à da passagem */const pt=(z0,z1,n,j0,j1)=>grid(n,j1-j0,(u,v,i,j)=>{const y=YS[j+j0],h=z1===null?hbw(f.x,y):z1,z=s*(z0+(h-z0)*u);return [x,y,z,...tint(col,kk(y,z))];},V(f.n,0,0));pt(f.nw,CBM.z0,1,0,NB);pt(CBM.z1,null,10,0,NB);pt(f.nw,null,12,NB,NY);
   const X0=rb.xb+.1,X1=f.x+.002,za=CBM.z0,zb=CBM.z1,rk=(y,e)=>(.4+.6*ss(y,FL,FL+1.4))*(.75+.25*ss(CBM.h-y,0,.8))*(.7+.3*ss(e,0,.6));
   [[za,1],[zb,-1]].forEach(([z,d])=>grid(4,NB,(u,v,i,j)=>{const X=X0+(X1-X0)*u;return [X,YS[j],s*z,...tint(PAS,rk(YS[j],X-X0))];},V(0,0,s*d)));grid(6,NB,(u,v,i,j)=>[X0,YS[j],s*(za+(zb-za)*u),...tint(PAS,rk(YS[j],Math.min(u,1-u)*(zb-za)))],V(1,0,0));grid(4,4,(u,v)=>[X0+(X1-X0)*u,CBM.h,s*(za+(zb-za)*v),...tint(CEL,.62)],V(0,-1,0));});
  if(f.nw)grid(2,5,(u,v)=>{const y=f.nh+(CE-f.nh)*v,z=-f.nw+2*f.nw*u;return [x,y,z,...tint(col,kk(y,z))];},V(f.n,0,0));});
 /* passagens entre as carvoeiras: paredes, forro e a antepara acima da porta (dos dois lados) */
 C.doors.forEach(xb=>{const xa=xb-C.BD,xf=xb+C.BD;
  [-1,1].forEach(s=>grid(6,4,(u,v)=>{const x=xa+(xf-xa)*u,y=FL-.02+(PH-FL+.02)*v;return [x,y,s*.75,...tint(PAS,(.45+.55*ss(y,FL,FL+1.4))*(.78+.22*ss(PH-y,0,.7))*(.8+.2*ss(Math.abs(x-xb),.1,.6)))];},V(0,0,-s)));
  grid(6,2,(u,v)=>[xa+(xf-xa)*u,PH,-.75+1.5*v,...tint(CEL,.62+.2*Math.sin(v*PI))],V(0,-1,0));
  [-1,1].forEach(n=>grid(2,2,(u,v)=>[xb+n*.04,FL+DH+.12+(PH-FL-DH-.12)*v,-.75+1.5*u,...tint(HUL,.62+.18*v)],V(n,0,0)));});
 /* estrutura em caixas instanciadas (uma chamada de desenho): cavernas, longarinas, vaus, sicordas, condutos, reforços, portas */
 const BX=[],box=(x,y,z,sx,sy,sz,c,q)=>BX.push([x,y,z,sx,sy,sz,c,q]),qA=(ax,a)=>new T.Quaternion().setFromAxisAngle(ax,a),AX=V(1,0,0),AZ=V(0,0,1);
 const FRC=[.27,.255,.235],STC=[.2,.195,.18],BMC=[.25,.24,.22],UPC=[.15,.145,.14],DRC=[.17,.175,.18],DKC=[.02,.02,.02],WTC=[.2,.21,.22];
 C.rooms.forEach(r=>{const x0=r.x0,x1=r.x1,L=x1-x0,xm=(x0+x1)/2;
  for(let x=x0+.46;x<x1-.2;x+=.91)[-1,1].forEach(s=>{const zA=hbw(x,FL),zB=hbw(x,3.15),th=Math.atan2(zB-zA,3.15-FL),l=Math.hypot(zB-zA,3.15-FL);
   box(x,(FL+3.15)/2,s*((zA+zB)/2-.1),.07,l+.04,.2,FRC,qA(AX,s*th));box(x,(3.15+CE)/2,s*(hbw(x,6)-.1),.07,CE-3.15,.2,FRC);});
  [4.6,7.6].forEach(y=>[-1,1].forEach(s=>box(xm,y,s*(hbw(xm,y)-.17),L,.07,.34,STC)));
  const fu=FUG.find(q=>q.no===r.no),fa=fu?Math.min(fu.ho,fu.hf):0,fb=fu?Math.max(fu.ho,fu.hf):0;for(let x=x0+.46;x<x1-.2;x+=1.82){const h=hbw(x,CE)-.03;if(fu&&x>fa-.08&&x<fb+.08){const p=fu.z-.5,q=fu.z+.5;box(x,CE-.13,(p-h)/2,.12,.26,p+h,BMC);box(x,CE-.13,(q+h)/2,.12,.26,h-q,BMC);}else box(x,CE-.13,0,.12,.26,2*h,BMC);}
  const zs=C.boilers.filter(b=>b.room===r.i).map(b=>b.z).sort((a,b)=>a-b);for(let k=0;k<zs.length-1;k++){const z=(zs[k]+zs[k+1])/2;if(fu&&Math.abs(z-fu.z)<.1){box((x0+fa)/2,CE-.33,z,fa-x0,.4,.16,BMC);box((fb+x1)/2,CE-.33,z,x1-fb,.4,.16,BMC);}else box(xm,CE-.33,z,L,.4,.16,BMC);}
  if(fu){[fu.z-.5,fu.z+.5].forEach(z=>box((fa+fb)/2,CE-.2,z,fb-fa+.2,.4,.08,BMC));[fa,fb].forEach(x=>box(x,CE-.2,fu.z,.08,.4,1.08,BMC));}});
 /* condutos de fumaça: sobem da caixa de fumaça de cada frente, inclinam para o meio da caldeira e atravessam o teto */
 C.boilers.forEach(b=>{const ds=b.room===5?[1]:[1,-1];ds.forEach(d=>{const fx=b.x+d*(b.hl+.17),tx=b.x+d*.5,dx=tx-fx,dy=9.4-7.6,l=Math.hypot(dx,dy);
   box(fx,6.95,b.z,.34,1.3,3.5,UPC);box((fx+tx)/2,8.5,b.z,.34,l+.25,3.5,UPC,qA(AZ,Math.atan2(-dx,dy)));});
  box(b.x,(9.3+CE)/2,b.z,ds.length>1?1.4:1.0,CE-9.3,3.6,UPC);});
 /* frentes das carvoeiras: reforços verticais, cantoneiras, portas (vão escuro, moldura, chapa erguida nas guias) e lâmpadas */
 const LM=[],LL=[];
 FRN.forEach(f=>{const x=f.x,n=f.n,hw=hbw(x,FL)-.35;if(f.j)return;const drs=C.bdoors.filter(b=>Math.abs(b.x-x)<.01);
  for(let z=-hw+.2;z<hw;z+=.76){if(Math.abs(z)<f.nw+.12||(f.n>0&&CBM.de(x)&&z*CBM.de(x).s>CBM.z0-.02&&z*CBM.de(x).s<CBM.z1+.05)){box(x+n*.06,(f.nh+CE)/2,z,.12,CE-f.nh,.07,STC);continue;}
   const d=drs.find(b=>Math.abs(b.z-z)<(b.big?.62:.5)),y0=d?FL+(d.big?2.4:1.9):FL;box(x+n*.06,(y0+CE)/2,z,.12,CE-y0,.07,STC);}
  [f.nh+.04,7.4].forEach(y=>box(x+n*.05,y,0,.1,.08,2*hbw(x,y)-.3,STC));
  drs.forEach(d=>{const w=d.big?.95:.7,h=d.big?1.05:.8,yb=FL+.1,xo=x+n*.035;
   box(x+n*.012,yb+h/2,d.z,.02,h,w,DKC);[-1,1].forEach(s=>box(xo,yb+h/2+.05,d.z+s*(w/2+.05),.07,h+.1,.1,DRC));box(xo,yb+h+.06,d.z,.07,.1,w+.2,DRC);box(xo,yb-.03,d.z,.07,.06,w+.2,DRC);
   box(x+n*.085,yb+h+.06+h*.45,d.z,.03,h*.9,w+.08,DRC);[-1,1].forEach(s=>box(x+n*.06,yb+h*1.5+.1,d.z+s*(w/2+.09),.05,h*1.2+.2,.05,STC));});
  [2.4,7.2,11.2].forEach(a=>[-1,1].forEach(s=>{const z=s*a;if(Math.abs(z)>hbw(x,5)-.5||Math.abs(z)<f.nw+.3)return;LM.push([x+n*.2,5.0,z]);box(x+n*.07,5.0,z,.1,.26,.18,DRC);box(x+n*.14,5.13,z,.16,.03,.04,DRC);}));
  const xs=x+n*1.9;[-1,1].forEach(s=>{const l=new T.PointLight(0xffd9a0,1.05,12,1.6);l.position.set(xs,5.2,s*6.5);l.visible=false;cg.add(l);LL.push(l);});});
 /* portas estanques: batentes, verga e guias de cada lado da antepara; a chapa corre na face de vante */
 /* recuos das bombas: cantoneiras do vão, piso livre e peças que não se atravessam (m2d_doce.js) */
 CBM.R.forEach(q=>{[CBM.z0,CBM.z1].forEach(z=>box(q.x0+.05,(FL+CBM.h)/2,q.s*z,.12,CBM.h-FL,.08,DRC));const a=q.s*CBM.z0,b=q.s*CBM.z1;W.surf.push([q.xb+1.3,q.x0+.4,Math.min(a,b)+.3,Math.max(a,b)-.3,FL]);[-1,1].forEach(e=>W.surf.blk.push([Math.min(q.ex,q.ex+q.en*.85),Math.max(q.ex,q.ex+q.en*.85),e*CBM.ze-.42,e*CBM.ze+.42,1.3,2.3]));});
 /* guinchos de cinza (m2f_guincho.js): não se atravessam */GCZ.forEach(q=>W.surf.blk.push([Math.min(q.x,q.x+q.n*1.3),Math.max(q.x,q.x+q.n*1.3),Math.min(q.z-q.s*.3,q.zm+q.s*.45),Math.max(q.z-q.s*.3,q.zm+q.s*.45),1.3,2.3]));{const q=GCZ.find(q=>q.no===3);W.spots=W.spots||{};W.spots.guincho=[[q.x+3.3,FL,q.z-q.s*.35],PI/2-.34];}
 /* escadas de fuga (m2e_fuga.js): lance sobre a caldeira, passarela, lance de cima e poço até a porta do convés E */
 CMD.fugD=[];FUG.forEach(q=>{const {d,z,YG,YE,xs,xf,xg,xt,xe,ta,tb,YT}=q,W0=.72,RL=[.2,.19,.175],TR=[.26,.255,.245];
  const ln=(xa,ya,xb,yb,w,z=q.z)=>{const n=Math.round((yb-ya)/.24),rx=(xb-xa)/n,ry=(yb-ya)/n,sl=Math.atan2(yb-ya,xb-xa),L=Math.hypot(yb-ya,xb-xa),Q=qA(AZ,sl);for(let i=0;i<n;i++)for(let k=-1;k<2;k++)box(xa+rx*(i+.5)+k*.07,ya+ry*(i+1)-.02,z,.045,.03,w-.05,TR);
   [-1,1].forEach(s=>{const zz=z+s*w/2;box((xa+xb)/2,(ya+yb)/2-.02,zz,L,.18,.03,RL,Q);[[.95,.04],[.5,.026]].forEach(e=>box((xa+xb)/2,(ya+yb)/2+e[0],zz,L,e[1],e[1],RL,Q));for(let i=0;i<=n;i+=4)box(xa+rx*i,ya+ry*i+.47,zz,.034,.95,.034,RL);});
   const sf=[Math.min(xa,xb)-.01,Math.max(xa,xb)+.01,z-w/2+.05,z+w/2-.05,({x})=>ya+(yb-ya)*Math.max(0,Math.min(1,(x-xa)/(xb-xa)))];sf.up=1;W.surf.push(sf);};
  const gr=(xa,xb,za,zb,y)=>{const a=Math.min(xa,xb),b=Math.max(xa,xb);for(let x=a+.03;x<b;x+=.075)box(x,y-.015,(za+zb)/2,.024,.03,zb-za,TR);for(let v=za+.02;v<zb;v+=.3)box((a+b)/2,y-.03,v,b-a,.03,.02,RL);[za,zb].forEach(v=>box((a+b)/2,y-.07,v,b-a,.15,.04,RL));[a,b].forEach(x=>box(x,y-.07,(za+zb)/2,.04,.15,zb-za,RL));};
  const rl=(xa,za,xb,zb,y)=>{const L=Math.hypot(xb-xa,zb-za),ax=Math.abs(xb-xa)>Math.abs(zb-za),n=Math.max(1,Math.round(L/1.3));for(let i=0;i<=n;i++)box(xa+(xb-xa)*i/n,y+.5,za+(zb-za)*i/n,.034,1,.034,RL);[[1,.04],[.5,.026]].forEach(e=>box((xa+xb)/2,y+e[0],(za+zb)/2,ax?L:e[1],e[1],ax?e[1]:L,RL));};
  ln(xf,FL,xg,YG,W0);gr(xg,xs,z-W0/2,z+W0/2,YG);[-1,1].forEach(s=>rl(xg,z+s*W0/2,xs,z+s*W0/2,YG));W.surf.push([Math.min(xg,xs)-.01,Math.max(xg,xs)+.01,z-W0/2+.05,z+W0/2-.05,YG]);ln(xs,YG,xt,YE,W0);
  /* embaixo do trecho baixo da primeira escada não se passa */{const X=h=>xf+d*h*(xg-xf)*d/(YG-FL),p=X(.85),e=X(1.9);W.surf.blk.push([Math.min(p,e),Math.max(p,e),z-W0/2,z+W0/2,1.3,2.1]);}
  gr(xt,xe,ta,tb,YE);W.surf.push([Math.min(xt,xe)+.22*(d<0?1:0)-.01*(d>0?1:0),Math.max(xt,xe)-.22*(d>0?1:0)+.01*(d<0?1:0),ta+.22,tb-.14,YE]);
  if(q.gal){gr(xt,q.gal,ta,z-.42,YE);rl(xt,z-.42,q.gal,z-.42,YE);W.surf.push([xt-.1,q.gal-.15,ta+.22,z-.5,YE]);}
  /* quatro lances do convés E até o patamar sob a grade do convés dos Botes */
  {const N=4,h=(q.TP-YE)/N,{x0,x1,ha,zA,zB}=q,mm=(a,b)=>[Math.min(a,b),Math.max(a,b)];for(let i=0;i<N;i++){const o=i%2===0,y=YE+h*(i+1),xa=o?x1:x0,xb=o?ha+d*.03:xe;ln(o?x0:x1,y-h,xa,y,.6,o?zA:zB);const [l,r]=mm(xa,xb);gr(l,r,ta,tb,y);rl(xa,i===N-1?ta+.05:zA+.32,xa,zB-.32,y);
    /* piso: um palmo antes da parede do fundo, um pouco além da borda aberta */const s=Math.sign(xb-xa),[e,f]=mm(xa-s*.03,xb-s*.24);W.surf.push([e,f,ta+.22,tb-.14,y]);if(o)LM.push([ha+d*.16,y+2.05,z-.4]);}
   LM.push([xe-d*.16,YE+2*h+2.05,z-.4]);[YE+h+1.5,YE+3*h+1.4].forEach(y=>{const l=new T.PointLight(0xffd9a0,1.0,9,1.6);l.position.set((x0+x1)/2,y,z-.35);l.visible=false;cg.add(l);LL.push(l);});}
  /* poço: paredes de chapa, fundo no convés F e, no alto, a grade e o céu */
  const a=Math.min(q.ha,xe),b=Math.max(q.ha,xe),pk=(y,e)=>(.45+.55*ss(y,CE,CE+1))*(.72+.28*ss(e,0,.6))*(.9+.3*ss(y,23,YT));
  [[ta,1],[tb,-1]].forEach(([v,n])=>grid(8,20,(u,w)=>{const x=a+(b-a)*u,y=CE+(YT-CE)*w;return [x,y,v,...tint(HUL,pk(y,Math.min(x-a,b-x)))];},V(0,0,n)));
  [[a,1],[b,-1]].forEach(([x,n])=>grid(3,20,(u,w)=>{const v=ta+(tb-ta)*u,y=CE+(YT-CE)*w;return [x,y,v,...tint(HUL,pk(y,Math.min(v-ta,tb-v)))];},V(n,0,0)));gr(a,b,ta,tb,YT);{const o=new T.Mesh(new T.PlaneGeometry(b-a+5,tb-ta+5),MCEU);o.rotation.x=PI/2;o.position.set((a+b)/2,YT+.5,(ta+tb)/2);cg.add(o);}[DY.D,DY.C,DY.B,DY.A,DY.BT].forEach(y=>{[ta+.03,tb-.03].forEach(v=>box((a+b)/2,y,v,b-a,.14,.06,STC));[a+.03,b-.03].forEach(x=>box(x,y,(ta+tb)/2,.06,.14,tb-ta,STC));});
  const pl=(xa,xb,za,zb)=>grid(4,1,(u,w)=>[xa+(xb-xa)*u,CE+.03,za+(zb-za)*w,...tint(CEL,.5)],V(0,1,0)),hb1=Math.max(q.ho,q.hf),ha1=Math.min(q.ho,q.hf);pl(a,b,ta,z-.5);if(ha1>a)pl(a,ha1,z-.5,tb);if(hb1<b)pl(hb1,b,z-.5,tb);
  for(let x=a+.35;x<b-.1;x+=.75)[[ta,1],[tb,-1]].forEach(([v,n])=>{if(n>0&&Math.abs(x-q.xd)<.62){box(x,(YE+2.3+YT)/2,v+n*.03,.05,YT-YE-2.3,.06,STC);box(x,(CE+YE-.2)/2,v+n*.03,.05,YE-.2-CE,.06,STC);}else box(x,(CE+YT)/2,v+n*.03,.05,YT-CE,.06,STC);});
  /* porta de aço para a Scotland Road */const vo=pzVao(.9,2.05),Z=ta+.03;vo.position.set(q.xd,YE+1.025,Z);cg.add(vo);[-1,1].forEach(s=>box(q.xd+s*.5,YE+1.05,Z+.03,.09,2.14,.12,DRC));box(q.xd,YE+2.13,Z+.03,1.09,.09,.12,DRC);
  const as='w:caldeiras:'+q.k,dk=dkNavio(cg,q.xd,YE,Z+.05,0,1,as,'tripulacao');(W.doors=W.doors||[]).push({p:[q.xd,YE,ta+.33],n:[0,1],t:'tripulacao',as,...dk});W.spots=W.spots||{};W.spots[q.k]=[[q.xd,YE,ta+.75],PI];CMD.fugD.push({c:V(q.xd,YE,ta+.1),n:[0,1],lp:'Scotland Road',lm:'Escada de fuga',lat:1.2});
  LM.push([q.xe-d*.16,YE+2.05,z-.2],[q.ha+d*.16,CE+1.6,z+.28]);const l=new T.PointLight(0xffd9a0,1.0,9,1.6);l.position.set((xt+xe)/2-d*.5,YE+1.9,z-.3);l.visible=false;cg.add(l);LL.push(l);});
 {const q=FUG.find(q=>q.no===5);W.spots.fuga=[[q.xf+.95,FL,q.z-.15],PI/2];}
 {const ge=new T.BufferGeometry();ge.setAttribute('position',new T.Float32BufferAttribute(P,3));ge.setAttribute('color',new T.Float32BufferAttribute(CO,3));ge.setIndex(IX);ge.computeVertexNormals();
  cg.add(new T.Mesh(ge,new T.MeshStandardMaterial({vertexColors:true,roughness:.86,metalness:.22})));}
 const WD=C.doors.concat([C.XB[6]]);
 WD.forEach((xb,i)=>{const j=i===WD.length-1,ox=j?.06:.19;[-1,1].forEach(s=>{box(xb+(j?.05:0),FL+(DH+.12)/2,s*.68,j?.1:.3,DH+.12,.16,WTC);box(xb+ox,(FL+PH)/2,s*.7,.08,PH-FL,.06,WTC);});box(xb+(j?.05:0),FL+DH+.06,0,j?.1:.3,.12,1.52,WTC);});
 {const im=new T.InstancedMesh(new T.BoxGeometry(1,1,1),new T.MeshStandardMaterial({roughness:.78,metalness:.32}),BX.length),m=new T.Matrix4(),q0=new T.Quaternion(),c=new T.Color();
  BX.forEach((b,i)=>{m.compose(V(b[0],b[1],b[2]),b[7]||q0,V(b[3],b[4],b[5]));im.setMatrixAt(i,m);c.setRGB(b[6][0],b[6][1],b[6][2]);im.setColorAt(i,c);});
  im.instanceMatrix.needsUpdate=true;im.instanceColor.needsUpdate=true;im.frustumCulled=false;cg.add(im);}
 /* lâmpadas: bulbo aceso e grade de proteção */
 lampGuarda(cg,LM,new T.MeshStandardMaterial({color:0xfff4dc,emissive:0xffe2a8,emissiveIntensity:1.2,roughness:.3}),M(0x2a2c2e,{metalness:.5,roughness:.5}));
 /* chapas das portas estanques */
 const pg=(()=>{const L=[[0,0,0,.07,DH+.06,1.32]];for(let k=0;k<4;k++)L.push([.045,-DH/2+.25+k*(DH-.4)/3,0,.03,.08,1.28]);L.push([.045,0,-.5,.03,DH-.1,.08],[.045,0,.5,.03,DH-.1,.08]);
  const Pp=[],Nn=[];L.forEach(b=>{const g=new T.BoxGeometry(b[3],b[4],b[5]).toNonIndexed();g.translate(b[0],b[1],b[2]);const p=g.attributes.position,nn=g.attributes.normal;for(let i=0;i<p.count;i++){Pp.push(p.getX(i),p.getY(i),p.getZ(i));Nn.push(nn.getX(i),nn.getY(i),nn.getZ(i));}});
  const o=new T.BufferGeometry();o.setAttribute('position',new T.Float32BufferAttribute(Pp,3));o.setAttribute('normal',new T.Float32BufferAttribute(Nn,3));return o;})();
 const dp=new T.InstancedMesh(pg,M(0x4e5257,{metalness:.5,roughness:.5}),WD.length),dm=new T.Matrix4(),dq=new T.Quaternion(),d1=V(1,1,1),y0=FL+(DH+.06)/2;
 const DOORS=WD.map((xb,i)=>{const j=i===WD.length-1,d={x:xb,i,j,a:1,blk:[0,0,0,0],ox:j?.1:.22};dm.compose(V(xb+d.ox,y0+DH+.05,0),dq,d1);dp.setMatrixAt(i,dm);W.surf.blk.push(d.blk);return d;});
 dp.instanceMatrix.needsUpdate=true;dp.frustumCulled=false;cg.add(dp);
 /* piso até o costado: a chapa da vista técnica é retangular e parava antes do casco. A borda continua com a mesma chapa, no mesmo alinhamento */
 {const p=[],u=[],ix=[];C.rooms.forEach(r=>[-1,1].forEach(s=>{const N=14;for(let i=0;i<=N;i++){const x=r.x0+(r.x1-r.x0)*i/N,a=6,b=Math.max(a,hbw(x,FL)+.05),k=p.length/3;[a,b].forEach(z=>{p.push(x,FL-.012,s*z);u.push((x-16.5)/99+.5,.5-s*z/25);});if(i)ix.push(k-2,k,k-1,k-1,k,k+1);}}));
  const f=new T.BufferGeometry();f.setAttribute('position',new T.Float32BufferAttribute(p,3));f.setAttribute('uv',new T.Float32BufferAttribute(u,2));f.setAttribute('normal',new T.Float32BufferAttribute(p.map((v,i)=>i%3===1?1:0),3));f.setIndex(ix);const m=new T.Mesh(f,M(0x8f8c86,{map:plateT,roughness:.62,metalness:.3,side:DS}));m.frustumCulled=false;cg.add(m);}
 /* faixas de sombra no piso, junto às paredes (textura em degradê compartilhada) */
 {const aoT=ctex(4,64,(c,w,h)=>{const g=c.createLinearGradient(0,0,0,h);g.addColorStop(0,'rgba(255,255,255,1)');g.addColorStop(.5,'rgba(255,255,255,.35)');g.addColorStop(1,'rgba(255,255,255,0)');c.fillStyle=g;c.fillRect(0,0,w,h);});
  const Pp=[],Uu=[],Ii=[],q4=(a,b,c,d)=>{const k=Pp.length/3;Pp.push(...a,...b,...c,...d);Uu.push(0,1,1,1,1,0,0,0);Ii.push(k,k+1,k+2,k,k+2,k+3);},y=FL+.006,Wd=.75;
  C.rooms.forEach(r=>{for(let x=r.x0;x<r.x1-.01;x+=1){const xe=Math.min(r.x1,x+1);[-1,1].forEach(s=>{const a=hbw(x,FL),b=hbw(xe,FL);q4([x,y,s*a],[xe,y,s*b],[xe,y,s*(b-Wd)],[x,y,s*(a-Wd)]);});}});
  FRN.forEach(f=>{const h=hbw(f.x,FL);[-1,1].forEach(s=>{const z0=s*f.nw,z1=s*h;for(let k=0;k<6;k++){const za=z0+(z1-z0)*k/6,zb=z0+(z1-z0)*(k+1)/6;q4([f.x,y,za],[f.x,y,zb],[f.x+f.n*Wd,y,zb],[f.x+f.n*Wd,y,za]);}});});
  const ge=new T.BufferGeometry();ge.setAttribute('position',new T.Float32BufferAttribute(Pp,3));ge.setAttribute('uv',new T.Float32BufferAttribute(Uu,2));ge.setIndex(Ii);
  const mt=new T.MeshBasicMaterial({color:0,map:aoT,transparent:true,opacity:.5,depthWrite:false,side:DS,polygonOffset:true,polygonOffsetFactor:-2,polygonOffsetUnits:-2});const m=new T.Mesh(ge,mt);m.frustumCulled=false;cg.add(m);}
 /* passo: portas estanques seguem a chave (fecham devagar, pelo peso; reabrem mais rápido); fechada, a porta bloqueia a passagem e
    afasta o visitante que estiver no vão */
 CMD.cald={g:cg,L:LL,doors:DOORS,step(dt,on){const tg=CMD.wtd&&CMD.wtd.closed?0:1;let ch=false;
  DOORS.forEach(d=>{const a0=d.a;d.a=tg<d.a?Math.max(tg,d.a-dt/4.5):Math.min(tg,d.a+dt/2.5);if(d.a!==a0){const e=d.a*d.a*(3-2*d.a);dm.compose(V(d.x+d.ox,y0+e*(DH+.05),0),dq,d1);dp.setMatrixAt(d.i,dm);ch=true;}
   if(d.a<.9){d.blk[0]=d.x-.26;d.blk[1]=d.x+.46;d.blk[2]=-.8;d.blk[3]=.8;if(on&&F.p.x>d.blk[0]&&F.p.x<d.blk[1]&&Math.abs(F.p.z)<.8&&F.p.y<FL+1)F.p.x=F.p.x<d.x+.1?d.blk[0]-.01:d.blk[1]+.01;}else d.blk.fill(0);});
  if(ch)dp.instanceMatrix.needsUpdate=true;
  /* de frente para uma porta estanque (até ~3 m): o rótulo do alto da tela diz para onde ela leva e se está fechada */
  let tip=null;if(on&&F.p.y<FL+1&&Math.abs(F.p.z)<1.6){const fx=-Math.sin(F.yaw);
   for(const d of DOORS){const dx=d.x-F.p.x;if(Math.abs(dx)<(d.j?2.4:C.BD+1.5)&&dx*fx>.2*Math.abs(dx)){const r=d.j&&dx<0?null:C.room(d.x+(dx>0?3:-3),FL);tip=(d.a<.9?'Porta estanque fechada · ':'')+'→ '+(r?'Sala de caldeiras nº '+r.no:'Casa de máquinas');break;}}
   if(!tip&&F.p.x>61&&F.p.x<64.7&&fx>.3)tip=(CMD.fog.a<.85?'Porta estanque fechada · ':'')+'→ Túnel dos foguistas';}
  this.tip=tip;}};
})();
/* ---- casa de máquinas na visita a pé ----
   Dois compartimentos, como no navio: as máquinas alternativas (x −33 a −54) e, a ré da antepara estanque, a turbina de baixa pressão com os
   condensadores (x −54 a −71,4). Portas estanques verticais na linha de centro ligam as caldeiras às máquinas e as máquinas à turbina.
   Costado pela forma do casco (hb), cavernas, vaus, anteparas reforçadas, galerias de grade ao longo do costado com escadas, lâmpadas e os postos
   de manobra. Reconstrução aproximada: altura do teto, posição das galerias, das escadas e dos postos de manobra. */
const MAQV=new Set(['maquina','turbina','condensador','valvulas','salaMaq','telegrafoM','eixo','tubos','refrig','bombas','evapor','dinamoE']);
(function(){if(!GL||!WALK.caldeiras||!CMD.cald)return;
 const W=WALK.caldeiras,FL=1.8,CE=15.0,XA=-33.12,XM=-54,XF=-71.3,DH=1.9,DW=.68,qg=G();root.add(qg);qg.visible=false;
 const hw=(x,y)=>hb(x,Math.max(FL,y))-.02,ss=(x,a,b)=>{const u=Math.max(0,Math.min(1,(x-a)/(b-a)));return u*u*(3-2*u);};
 const P=[],C=[],I=[],grid=(nu,nv,f)=>{const b=P.length/3;for(let j=0;j<=nv;j++)for(let i=0;i<=nu;i++){const q=f(i/nu,j/nv);P.push(q[0],q[1],q[2]);C.push(q[3],q[4],q[5]);}for(let j=0;j<nv;j++)for(let i=0;i<nu;i++){const a=b+j*(nu+1)+i,c=a+nu+1;I.push(a,a+1,c,a+1,c+1,c);}};
 /* pintura clara envelhecida; o pé das paredes, manchado de óleo, é mais escuro */
 const col=(k,y)=>{const m=ss(y,FL+1.1,FL+1.35);return [k*(.2+.42*m),k*(.215+.395*m),k*(.2+.33*m)];};
 [-1,1].forEach(s=>grid(36,12,(u,v)=>{const x=XA+(XF-XA)*u,y=FL-.03+(CE-FL+.03)*v,e=Math.min(Math.abs(x-XA),Math.abs(x-XF),Math.abs(x-XM));return [x,y,s*hw(x,y),...col((.62+.38*ss(e,0,1.6))*(.72+.28*ss(CE-y,0,1.6)),y)];}));
 /* teto, com a abertura do poço da turbina (m2g_saidas.js) */
 {const E=ETB,tt=(xa,xb,za,zb,n,m)=>grid(n,m,(u,v)=>{const x=xa+(xb-xa)*u,h=hw(x,CE),a=za===null?-h:za,b=zb===null?h:zb;return [x,CE,a+(b-a)*v,.4,.385,.34];});
  {const K=EGC;tt(XA,K.xb,null,null,2,10);tt(K.xa,E.xb,null,null,18,10);tt(K.xb,K.xa,null,-K.zb,8,4);tt(K.xb,K.xa,K.zb,null,8,4);
   /* paredes da caixa das máquinas: mais claras no alto, sob a claraboia */const cw=(x,y,z,e)=>{const k=(.6+.4*ss(e,0,1))*(.86+.3*ss(y,24,K.yt));return [x,y,z,.6*k,.58*k,.52*k];};
   [-K.zb,K.zb].forEach(z=>grid(12,16,(u,v)=>{const x=K.xb+(K.xa-K.xb)*u;return cw(x,CE+(K.yt-CE)*v,z,Math.min(x-K.xa,K.xb-x));}));[K.xa,K.xb].forEach(x=>grid(10,16,(u,v)=>{const z=-K.zb+2*K.zb*u;return cw(x,CE+(K.yt-CE)*v,z,K.zb-Math.abs(z));}));
   /* aba em volta da claraboia */[[K.xb,-35.0,-K.zb,K.zb],[-40.8,K.xa,-K.zb,K.zb],[-35.0,-40.8,-K.zb,-2.6],[-35.0,-40.8,2.6,K.zb]].forEach(q=>grid(1,1,(u,v)=>[q[0]+(q[1]-q[0])*u,K.yt,q[2]+(q[3]-q[2])*v,.62,.6,.54]));}tt(E.xa,XF,null,null,2,10);tt(E.xb,E.xa,null,E.za,12,4);tt(E.xb,E.xa,E.zb,null,12,4);
  /* paredes do poço: somem no escuro da chaminé falsa */const pk=(y,e)=>(.55+.45*ss(e,0,1))*(1-.985*ss(y,E.PY+1.4,E.yt-.9)),cz=(x,y,z,e)=>{const k=pk(y,e);return [x,y,z,.52*k,.5*k,.44*k];};
  [E.za,E.zb].forEach(z=>grid(14,12,(u,v)=>{const x=E.xa+(E.xf-E.xa)*u;return cz(x,CE+(E.yt-CE)*v,z,Math.min(x-E.xa,E.xf-x));}));[E.xa,E.xf].forEach(x=>grid(8,12,(u,v)=>{const z=E.za+(E.zb-E.za)*u;return cz(x,CE+(E.yt-CE)*v,z,Math.min(z-E.za,E.zb-z));}));
  grid(1,1,(u,v)=>[E.xa+(E.xf-E.xa)*u,E.yt,E.za+(E.zb-E.za)*v,.004,.004,.004]);grid(4,4,(u,v)=>[E.xb+(E.xf-E.xb)*u,CE+.02,E.za+(E.zb-E.za)*v,.2,.195,.18]);}
 [XA,XM+.03,XM-.03,XF].forEach(x=>{const dr=x!==XF;[-1,1].forEach(s=>grid(12,12,(u,v)=>{const y=FL-.03+(CE-FL+.03)*v,h=hw(x,y),z0=dr?DW:0;return [x,y,s*(z0+(h-z0)*u),...col((.62+.38*ss(h*(1-u),0,1.4))*.96,y)];}));if(dr)grid(2,6,(u,v)=>{const y=FL+DH+(CE-FL-DH)*v;return [x,y,-DW+2*DW*u,...col(.92,y)];});});
 {const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(P,3));g.setAttribute('color',new T.Float32BufferAttribute(C,3));g.setIndex(I);g.computeVertexNormals();qg.add(new T.Mesh(g,new T.MeshStandardMaterial({vertexColors:true,roughness:.8,metalness:.08,side:DS})));}
 /* piso contínuo até o costado: a chapa da vista técnica é retangular e deixava frestas junto ao casco */
 {const N=44,p=[],u=[],ix=[];for(let i=0;i<=N;i++){const x=XA+(XF-XA)*i/N,h=hw(x,FL)+.05;[-h,h].forEach(z=>{p.push(x,FL-.012,z);u.push((x+60.5)/55+.5,.5-z/25);});if(i){const a=i*2-2;ix.push(a,a+2,a+1,a+1,a+2,a+3);}}const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(p,3));g.setAttribute('uv',new T.Float32BufferAttribute(u,2));g.setIndex(ix);g.computeVertexNormals();qg.add(new T.Mesh(g,M(0xffffff,{map:plateT,side:DS})));}
 /* máquinas de refrigeração (m2b_agua.js): não se atravessam */RFG.X.forEach(x=>W.surf.blk.push([x-1.85,x+2.0,-11.4,-10.1,1.3,2.3]));/* bombas (m2c_bombas.js) */BMB.X.forEach(x=>W.surf.blk.push([x-.55,x+.55,10.35,11.4,1.3,2.3]));W.surf.blk.push([-55.32,-54.3,3.85,4.6]);[-60.2,-65].forEach(x=>[-1,1].forEach(s=>W.surf.blk.push([x-.68,x+.68,s*5.33-.36,s*5.33+.36])));
 /* estrutura e galerias em caixas instanciadas */
 const B=[],bx1=(x,y,z,a,b,c,k,r)=>B.push([x,y,z,a,b,c,k,r]),FR=[.5,.485,.42],DK=[.13,.135,.14],GRT=[.2,.21,.215],BR=[.62,.47,.2];
 for(let x=XA-.5;x>XF;x-=.91){if(Math.abs(x-XM)<.3)continue;[-1,1].forEach(s=>{for(let y=FL;y<CE-.1;y+=1.65){const y2=Math.min(CE,y+1.65),z1=hw(x,y)-.1,z2=hw(x,y2)-.1;bx1(x,(y+y2)/2,s*(z1+z2)/2,.07,Math.hypot(y2-y,z2-z1)+.03,.2,FR,[s*Math.atan2(z2-z1,y2-y),0,0]);}});}
 for(let x=XA-.5;x>XF;x-=1.82){if(x<ETB.xb+.1&&x>ETB.xa-.1){const h=hw(x,CE)-.03;bx1(x,CE-.16,(ETB.za-h)/2,.14,.32,h+ETB.za,FR);bx1(x,CE-.16,(ETB.zb+h)/2,.14,.32,h-ETB.zb,FR);}else if(x<EGC.xb+.1&&x>EGC.xa-.1){const h=hw(x,CE)-.03,z=EGC.zb;[-1,1].forEach(s=>bx1(x,CE-.16,s*(z+h)/2,.14,.32,h-z,FR));}else bx1(x,CE-.16,0,.14,.32,2*hw(x,CE)-.05,FR);}
 {const E=ETB;[E.za,E.zb].forEach(z=>bx1((E.xa+E.xb)/2,CE-.16,z,E.xb-E.xa,.34,.12,FR));[E.xa,E.xb].forEach(x=>bx1(x,CE-.16,(E.za+E.zb)/2,.12,.34,E.zb-E.za,FR));}
 {const K=EGC;[-K.zb,K.zb].forEach(z=>bx1((K.xa+K.xb)/2,CE-.16,z,K.xb-K.xa,.34,.12,FR));[K.xa,K.xb,/* viga que segura os tirantes */-36.4].forEach(x=>bx1(x,CE-.16,0,.12,.34,2*K.zb,FR));
  /* caixa: cantoneiras em pé e uma cinta na altura de cada convés */for(let x=K.xb-.6;x>K.xa+.3;x-=.91)[-1,1].forEach(s=>{const p=Math.abs(x-K.XP)<.62;bx1(x,(CE+(p?K.YT-.12:K.yt))/2,s*(K.zb-.05),.06,(p?K.YT-.12:K.yt)-CE,.1,FR);});for(let z=-2.4;z<=2.5;z+=.8)[K.xa+.05,K.xb-.05].forEach(x=>bx1(x,(CE+K.yt)/2,z,.1,K.yt-CE,.06,FR));
  [DY.D,DY.C,DY.B,DY.A,DY.BT].forEach(y=>{[-1,1].forEach(s=>bx1((K.xa+K.xb)/2,y,s*(K.zb-.06),K.xb-K.xa,.16,.12,FR));[K.xa+.06,K.xb-.06].forEach(x=>bx1(x,y,0,.12,.16,2*K.zb,FR));});}
 [-1,1].forEach(s=>[4.7,11.4].forEach(y=>[[XA,XM],[XM,XF]].forEach(q=>{const n=4;for(let i=0;i<n;i++){const xa=q[0]+(q[1]-q[0])*i/n,xb=q[0]+(q[1]-q[0])*(i+1)/n,za=hw(xa,y)-.16,zb=hw(xb,y)-.16;bx1((xa+xb)/2,y,s*(za+zb)/2,Math.hypot(xb-xa,zb-za)+.02,.08,.32,FR,[0,-Math.atan2(s*(zb-za),xb-xa),0]);}})));
 [[XA,-1],[XM+.03,1],[XM-.03,-1],[XF,1]].forEach(([x,n])=>{for(let z=-12;z<=12;z+=.8){if(Math.abs(z)>hw(x,FL+1)-.1)continue;const y0=x!==XF?Math.abs(z)<DW+.1?FL+DH+.2:FL:Math.abs(z+4.4)<.75?FL+2.24:FL;bx1(x+n*.06,(y0+CE)/2,z,.12,CE-y0,.06,FR);}[5.2,9.6].forEach(y=>bx1(x+n*.05,y,0,.1,.09,2*hw(x,y)-.2,FR));});
 /* moldura das portas estanques e chapa erguida nas guias (antepara das máquinas para a turbina) */
 [[XA,-1],[XM+.03,1],[XM-.03,-1]].forEach(([x,n])=>{[-1,1].forEach(s=>bx1(x+n*.08,FL+1.95,s*(DW+.05),.14,3.9,.1,DK));bx1(x+n*.08,FL+DH+.05,0,.14,.12,2*DW+.2,DK);});bx1(XM+.13,FL+DH+1.05,0,.06,DH+.05,2*DW+.02,[.3,.31,.32]);
 /* galerias, plataformas e escadas, todas caminháveis. As fontes descrevem o posto de manobra no nível mais baixo, entre as duas máquinas, e
    plataformas de grade acima dele, mas não dão as alturas; os três níveis daqui (manivelas e cruzetas, pé dos cilindros, tampas dos cilindros),
    as escadas e os guarda-corpos são reconstrução */
 const GY=7.55,Y1=4.7,Y3=11.4,GP=[],GU=[],GI=[],bk6=(x0,x1,z0,z1,ya,yb)=>W.surf.blk.push([x0,x1,z0,z1,ya,yb]);
 const gq=(a,b,c,d)=>{const k=GP.length/3;[a,b,c,d].forEach(p=>{GP.push(...p);GU.push(p[0]*4,p[2]*4);});GI.push(k,k+1,k+2,k,k+2,k+3);};
 const plat=(x0,x1,z0,z1,y)=>{gq([x0,y,z0],[x1,y,z0],[x1,y,z1],[x0,y,z1]);[z0,z1].forEach(z=>bx1((x0+x1)/2,y-.07,z,x1-x0,.15,.05,DK));[x0,x1].forEach(x=>bx1(x,y-.07,(z0+z1)/2,.05,.15,z1-z0,DK));
  for(let x=x0+1.6;x<x1-.5;x+=1.6)bx1(x,y-.08,(z0+z1)/2,.05,.11,z1-z0,DK);W.surf.push([x0,x1,z0,z1,y]);};
 const gr2=(xa,za,xb,zb,y)=>{const ax=Math.abs(xb-xa)>Math.abs(zb-za),L=ax?Math.abs(xb-xa):Math.abs(zb-za),n=Math.max(1,Math.round(L/1.5));for(let i=0;i<=n;i++){const t=i/n;bx1(xa+(xb-xa)*t,y+.5,za+(zb-za)*t,.034,1.0,.034,DK);bx1(xa+(xb-xa)*t,y+1.03,za+(zb-za)*t,.06,.06,.06,BR);}
  [[.52,.026,DK],[1.0,.042,BR],[.06,.09,DK]].forEach(q=>bx1((xa+xb)/2,y+q[0],(za+zb)/2,ax?L:q[1]*.7,q[1],ax?q[1]*.7:L,q[2]));};
 /* escada inclinada de (xa,ya) no pé a (xb,yb) no alto, centrada em z, largura w */
 const lad=(xa,ya,xb,yb,z,w)=>{const n=Math.round((yb-ya)/.23),rn=(xb-xa)/n,rs=(yb-ya)/n,d=Math.sign(xb-xa),sl=Math.atan2(yb-ya,xb-xa),L=Math.hypot(yb-ya,xb-xa);
  for(let i=0;i<n;i++){bx1(xa+rn*(i+.5),ya+rs*(i+1)-.02,z,.24,.03,w-.06,GRT);bx1(xa+rn*(i+.5)-d*.115,ya+rs*(i+1)-.012,z,.02,.045,w-.06,BR);}
  [-1,1].forEach(o=>{const zo=z+o*w/2;bx1((xa+xb)/2,(ya+yb)/2-.04,zo,L,.2,.035,DK,[0,0,sl]);bx1((xa+xb)/2,(ya+yb)/2+.92,zo,L,.042,.042,BR,[0,0,sl]);bx1((xa+xb)/2,(ya+yb)/2+.48,zo,L,.024,.024,DK,[0,0,sl]);
   for(let i=0;i<=n;i+=4)bx1(xa+rn*i,ya+rs*i+.46,zo,.034,.92,.034,DK);});
  const x0=Math.min(xa,xb),x1=Math.max(xa,xb);const sf=[x0-.01,x1+.01,z-w/2+.03,z+w/2-.03,({x})=>ya+(yb-ya)*Math.max(0,Math.min(1,(x-xa)/(xb-xa)))];sf.up=1;W.surf.push(sf);
  /* embaixo do trecho baixo da escada não se passa */const xp=h=>xa+(xb-xa)*h/(yb-ya),p=xp(.8),q=xp(1.85);bk6(Math.min(p,q),Math.max(p,q),z-w/2,z+w/2,ya-.5,ya+.5);};
 [-1,1].forEach(s=>{const zz=(a,b)=>s>0?[a,b]:[-b,-a],pl=(x0,x1,a,b,y)=>{const q=zz(a,b);plat(x0,x1,q[0],q[1],y);};
  /* costado: galeria e escada de cada bordo */
  for(let x=XA-.3;x>XM+.4;x-=1.0){const za=hw(x,GY)-.22,zb=hw(x-1,GY)-.22;gq([x,GY,s*9.75],[x-1,GY,s*9.75],[x-1,GY,s*zb],[x,GY,s*za]);}
  for(let x=XA-.4;x>XM+.4;x-=1.95)bx1(x,GY-.18,s*(9.75+hw(x,GY)-.2)/2,.06,.3,hw(x,GY)-9.95,DK);bx1((XA+XM)/2,GY-.07,s*9.77,XA-XM-.8,.15,.05,DK);gr2(-34.75,s*9.8,XM+.5,s*9.8,GY);
  W.surf.push([XM+.5,XA-.35,...zz(9.8,13),({x,z})=>Math.abs(z)<hw(x,GY)-.4?GY:NaN]);
  lad(XA-6.2,FL,-34.72,GY,s*9.3,.8);
  /* nível 1: ao lado das máquinas, na altura das cruzetas, com vista de perto das manivelas */
  pl(-52.4,-34.9,2.75,3.95,Y1);pl(-45.2,-44.2,1.6,2.75,Y1);pl(-40.2,-39.2,1.6,2.75,Y1);gr2(-52.4,s*3.95,-33.9,s*3.95,Y1);
  [[-52.4,-45.2],[-44.2,-40.2],[-39.2,-34.9]].forEach(q=>gr2(q[0],s*2.75,q[1],s*2.75,Y1));gr2(-52.4,s*2.75,-52.4,s*3.95,Y1);
  [[-45.2,-44.2],[-40.2,-39.2]].forEach(q=>gr2(q[0],s*1.6,q[1],s*1.6,Y1));gr2(-44.2,s*1.6,-44.2,s*2.75,Y1);gr2(-39.2,s*1.6,-39.2,s*2.75,Y1);
  [-52.2,-47.4,-40.2,-35.4].forEach(x=>bx1(x,(FL+Y1)/2-.05,s*3.9,.13,Y1-FL-.1,.13,DK));
  lad(-47.5,FL,-45.2,Y1,s*2.05,.8);
  /* nível 2: passarela central e ligação com as galerias do costado */
  lad(-40.2,Y1,-42.5,GY,s*2.05,.8);pl(-43.5,-42.5,1.3,2.5,GY);pl(-47,-46,1.3,2.5,GY);[-43.5,-46].forEach(x=>gr2(x,s*1.3,x,s*2.5,GY));[[-43.5,-42.5],[-47,-46]].forEach(q=>gr2(q[0],s*2.5,q[1],s*2.5,GY));
  [[-53.4,-47],[-46,-43.5],[-42.5,-34.72]].forEach(q=>gr2(q[0],s*1.3,q[1],s*1.3,GY));gr2(-34.72,s*1.3,-34.72,s*8.85,GY);
  /* nível 3: ao lado das tampas dos cilindros */
  lad(-47,GY,-50,Y3,s*2.05,.8);pl(-51,-50,1.6,2.65,Y3);pl(-52.9,-34.9,2.65,4.6,Y3);gr2(-52.9,s*4.6,-34.9,s*4.6,Y3);gr2(-34.9,s*2.65,-34.9,s*4.6,Y3);if(s<0)gr2(-50,s*2.65,-34.9,s*2.65,Y3);else{/* vão no pé da escada da claraboia */gr2(-50,s*2.65,EGC.X0,s*2.65,Y3);gr2(EGC.X0+EGC.L,s*2.65,-34.9,s*2.65,Y3);}gr2(-51,s*1.6,-50,s*1.6,Y3);gr2(-51,s*1.6,-51,s*2.65,Y3);gr2(-51.8,s*2.65,-51,s*2.65,Y3);
  /* tirantes que penduram o nível 3 nos vaus do teto e a passarela central no nível 3 */
  [-36.4,-41.86,-45.5,-50.96].forEach(x=>{bx1(x,(Y3+CE)/2,s*2.62,.05,CE-Y3,.05,DK);bx1(x,(GY+CE)/2,s*1.34,.045,CE-GY,.045,DK);});});
 plat(-34.9,-33.9,-3.95,3.95,Y1);gr2(-34.9,-2.75,-34.9,2.75,Y1);gr2(-33.9,-3.95,-33.9,3.95,Y1);
 plat(-53.4,-34.72,-1.3,1.3,GY);gr2(-53.4,-1.3,-53.4,1.3,GY);plat(-34.72,-33.5,-9.8,9.8,GY);gr2(-33.5,-9.8,-33.5,9.8,GY);
 plat(-52.9,-51.8,-2.65,2.65,Y3);gr2(-52.9,-4.6,-52.9,4.6,Y3);gr2(-51.8,-2.65,-51.8,2.65,Y3);
 /* saída de serviço: do nível das tampas, uma escada sobe à porta do corredor de serviço do convés E. O relatório de 1912 cita escadas e grades da casa de
    máquinas até o convés dos Botes e as saídas para esse corredor; a altura e o ponto exato da porta são aproximados */
 const Y4=12.85;lad(-37.6,Y3,-34.97,Y4,-3.62,.8);plat(-34.95,-33.2,-4.62,-2.62,Y4);W.surf.push([-35.08,-34.9,-4.0,-3.24,Y4]);gr2(-34.95,-4.62,-33.2,-4.62,Y4);gr2(-34.95,-2.62,-33.2,-2.62,Y4);gr2(-34.95,-4.62,-34.95,-4.06,Y4);gr2(-34.95,-3.18,-34.95,-2.62,Y4);[-4.55,-2.7].forEach(z=>bx1(-34.9,(Y3+Y4)/2,z,.08,Y4-Y3,.08,DK));
 {const fm=M(0x7c7a70,{metalness:.35,roughness:.5});const b=(a,h,w,m,x,y,z,p)=>{const o=new T.Mesh(new T.BoxGeometry(a,h,w),m);o.position.set(x,y,z);p.add(o);};
  {const v=pzVao(.86,1.9);v.position.set(XA-.061,Y4+.95,-3.62);v.rotation.y=-PI/2;qg.add(v);}[-4.1,-3.14].forEach(z=>b(.1,1.98,.08,fm,XA-.08,Y4+.99,z,qg));b(.1,.08,1.04,fm,XA-.08,Y4+1.96,-3.62,qg);
  const dk=dkNavio(qg,XA-.1,Y4,-3.62,-1,0,'w:caldeiras:maqE','tripulacao');dk.leaf.parent.scale.set(.94,.925,1);
  (W.doors=W.doors||[]).push({p:[-33.55,Y4,-3.62],n:[-1,0],t:'tripulacao',as:'w:caldeiras:maqE',...dk});W.spots.maqE=[[-34.45,Y4,-3.62],PI/2];CMD.maqDoor={h:dk.leaf.parent,a:0,c:V(-33.2,Y4,-3.62)};}
 /* porta estanque da antepara M, para a sala dos dínamos: a tabela do relatório de 1912 dá uma, comandada da ponte. A posição na antepara é aproximada */
 {const v=pzVao(.96,2.13),Z=-4.4;v.position.set(XF+.03,FL+1.065,Z);v.rotation.y=PI/2;qg.add(v);[-1,1].forEach(s=>bx1(XF+.07,FL+1.07,Z+s*.53,.14,2.16,.1,DK));bx1(XF+.07,FL+2.18,Z,.14,.1,1.16,DK);
  const dk=dkNavio(qg,XF+.13,FL,Z,1,0,'w:caldeiras:dinV','dinamos');(W.doors=W.doors||[]).push({p:[XF+.35,FL,Z],n:[1,0],t:'dinamos',as:'w:caldeiras:dinV',...dk});W.spots.dinV=[[XF+1.35,FL,Z],-PI/2];CMD.dinDoor={h:dk.leaf.parent,a:0,c:V(XF+.1,FL,Z)};}
 /* escadas da claraboia (m2h_claraboia.js): cinco lances até o convés dos Botes */
 {const {Y3:Yb,YT,N,h,X0,X1,Z1,Z2,W:w,L,zb,XP}=EGC,z0=Z2-w/2-.05,z1=Z1+w/2+.05,xr=X0+L,xl=X1-L;
  plat(X0,xr,Z1-w/2-.05,2.67,Yb);gr2(xr,Z1-w/2-.05,xr,2.65,Yb);gr2(X0,Z1-w/2-.05,xr,Z1-w/2-.05,Yb);
  for(let i=0;i<N;i++){const o=i%2===0,y=Yb+h*i;lad(o?X0:X1,y,o?X1:X0,y+h,o?Z1:Z2,w);if(i===N-1)break;const a=o?xl:X0,b=o?X1:xr,e=o?xl:xr;plat(a,b,z0,z1,y+h);gr2(e,z0,e,z1,y+h);gr2(a,z0,b,z0,y+h);gr2(a,z1,b,z1,y+h);
   /* apoio do patamar na parede da caixa */[z0+.04,z1-.04].forEach(z=>{const p=o?EGC.xa:EGC.xb;bx1((e+p)/2,y+h-.12,z,Math.abs(e-p),.14,.07,DK);});W.surf.push(o?[X1-.45,X1+.05,z0+.1,z1-.1,y+h]:[X0-.05,X0+.45,z0+.1,z1-.1,y+h]);}
  /* patamar do alto, de um bordo ao outro, com uma porta de cada lado */plat(xl,X1,-zb+.03,zb-.03,YT);gr2(X1,-zb+.1,X1,Z1-w/2-.05,YT);gr2(X1,z1,X1,zb-.1,YT);W.surf.push([X1-.45,X1+.05,Z1-.3,Z1+.3,YT]);
  bk6(EGC.xa,xl+.22,-zb,zb,Yb+1,YT+.5);bk6(xr-.22,EGC.xb,z0-.1,z1+.1,Yb+1,YT+.5);[-1,1].forEach(s=>bk6(xl-.2,X1+.2,s>0?zb-.32:-zb,s>0?zb:-zb+.32,YT-.5,YT+.5));
  {const fm=M(0x7c7a70,{metalness:.35,roughness:.5});[-1,1].forEach(s=>{const v=pzVao(.9,1.9);v.position.set(XP,YT+.95,s*(zb-.02));v.rotation.y=s>0?PI:0;qg.add(v);[[-.49,.95,.08,1.98],[.49,.95,.08,1.98],[0,1.94,1.06,.08]].forEach(q=>{const o=new T.Mesh(new T.BoxGeometry(q[2],q[3],.12),fm);o.position.set(XP+q[0],YT+q[1],s*(zb-.05));qg.add(o);});});}
  /* claraboia em arco: vidro com o céu do lado de fora, mais claro de dia, e caixilhos */
  {const xa=-40.8,xb=-35.0,y0=EGC.yt,H=1.15,Zw=2.6,n=8,pt=i=>{const a=PI*i/n;return [-Math.cos(a)*Zw,y0+.12+Math.sin(a)*H];},gp=[],gi=[],sk=MCEU;
   for(let i=0;i<=n;i++){const p=pt(i);gp.push(xa,p[1],p[0],xb,p[1],p[0]);if(i){const a=i*2-2;gi.push(a,a+1,a+2,a+1,a+3,a+2);}}[xa,xb].forEach(x=>{const b=gp.length/3;for(let i=0;i<=n;i++){const p=pt(i);gp.push(x,p[1],p[0]);}for(let i=1;i<n;i++)gi.push(b,b+i,b+i+1);});
   const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(gp,3));g.setIndex(gi);g.computeVertexNormals();qg.add(new T.Mesh(g,sk));
   for(let i=0;i<n;i++){const p=pt(i),q=pt(i+1),dz=q[0]-p[0],dy=q[1]-p[1];for(let k=0;k<=5;k++)bx1(xa+(xb-xa)*k/5,(p[1]+q[1])/2-.02,(p[0]+q[0])/2,.07,.07,Math.hypot(dz,dy)+.03,FR,[-Math.atan2(dy,dz),0,0]);if(i)bx1((xa+xb)/2,p[1]-.02,p[0],xb-xa,.06,.06,FR);}
   [-1,1].forEach(s=>bx1((xa+xb)/2,y0+.06,s*Zw,xb-xa+.1,.2,.08,FR));[xa,xb].forEach(x=>bx1(x,y0+.06,0,.08,.2,2*Zw,FR));}
  W.spots=W.spots||{};W.spots.escMaq=[[X0+.5,Yb,3.7],.35];}
 /* escada da sala da turbina: três lances até a plataforma dos dínamos de emergência e mais um rumo à chaminé falsa */
 {const E=ETB,{A,PY,X0,X1,Z1,Z2,W:w}=E,Yb=E.B,z0=Z2-w/2-.05,z1=Z1+w/2+.05,xl=X1-1.02,xr=X0+1.02;
  lad(X0,FL,X1,A,Z1,w);plat(xl,X1,z0,z1,A);gr2(xl,z0,xl,z1,A);gr2(xl,z1,X1,z1,A);gr2(xl,z0,X1,z0,A);
  lad(X1,A,X0,Yb,Z2,w);plat(X0,xr,z0,z1,Yb);gr2(xr,z0,xr,z1,Yb);gr2(X0,z0,xr,z0,Yb);gr2(X0,z1,xr,z1,Yb);
  lad(X0,Yb,X1,PY,Z1,w);const ga=-2.35,gb=-1.05;plat(xl,X1,Z1-w/2-.05,gb,PY);plat(X1,E.pa,ga,gb,PY);gr2(xl,Z1-w/2-.05,xl,gb,PY);gr2(xl,Z1-w/2-.05,X1,Z1-w/2-.05,PY);gr2(X1,z1,X1,ga,PY);gr2(X1,ga,E.pa,ga,PY);gr2(xl,gb,E.pa,gb,PY);
  W.surf.push([X1-.05,E.pa+.4,ga+.1,gb-.1,PY],[E.pa-.02,E.pb+.02,-2.42,2.42,PY]);
  /* patamares: colunas até o piso ou até o teto */[[xl+.05,z0,A],[xr-.05,z0,Yb]].forEach(q=>bx1(q[0],(FL+q[2])/2,q[1],.1,q[2]-FL-.1,.1,DK));[[xl+.05,z1,A,CE],[xr-.05,z1,Yb,CE]].forEach(q=>bx1(q[0],(q[2]+q[3])/2,q[1],.07,q[3]-q[2],.07,DK));
  /* pontas da plataforma */gr2(E.pa,-2.62,E.pa,ga,PY);gr2(E.pa,gb,E.pa,2.62,PY);gr2(E.pb,-2.62,E.pb,-.42,PY);gr2(E.pb,.42,E.pb,2.62,PY);
  /* segue para a chaminé: último lance caminhável, patamar e a continuação no escuro */const x4=E.pb+2.42,Y4=E.Y4;lad(E.pb,PY,x4,Y4,0,w);plat(x4,E.xf-.02,-.45,1.35,Y4);gr2(x4,-.45,E.xf-.02,-.45,Y4);gr2(x4,1.35,E.xf-.02,1.35,Y4);gr2(x4,.4,x4,.5,Y4);
  const n0=W.surf.length;lad(x4,Y4,x4-3.6,E.yt-.05,.9,w);W.surf.length=n0;W.surf.blk.pop();
  W.surf.push([X0-.05,xr-.2,z0+.2,z1-.2,Yb],[X0-.45,X0+.1,Z2-.31,Z2+.31,({x})=>Yb-(Yb-A)*Math.max(0,(X0-x)/(X0-X1))]);
  /* os dois conjuntos */[-1,1].forEach(s=>bk6(-64.45,-60.6,s>0?.62:-1.92,s>0?1.92:-.62,PY-.5,PY+.5));
  /* um palmo antes das paredes do poço: a vista não as atravessa */bk6(E.xa,xl+.32,z0-.1,gb+.1,A-.5,PY+.5);bk6(E.xf-.55,E.xf+.1,-.6,1.5,PY,Y4+.5);
  W.spots=W.spots||{};W.spots.escTurb=[[-62.7,FL,-4.05],PI/2-.12];W.spots.dinEm=[[-66.6,PY,-1.7],-PI/2-.5];}
 {const t=ctex(64,64,(c,w,h)=>{c.clearRect(0,0,w,h);c.fillStyle='#8a8f92';for(let x=0;x<w;x+=16)c.fillRect(x,0,6,h);c.fillStyle='#6f7477';c.fillRect(0,0,w,7);c.fillRect(0,32,w,7);});t.wrapS=t.wrapT=T.RepeatWrapping;t.anisotropy=4;
  const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(GP,3));g.setAttribute('normal',new T.Float32BufferAttribute(GP.map((_,i)=>i%3===1?1:0),3));g.setAttribute('uv',new T.Float32BufferAttribute(GU,2));g.setIndex(GI);
  const o=new T.Mesh(g,new T.MeshStandardMaterial({map:t,alphaTest:.3,side:DS,roughness:.6,metalness:.3,color:0x8f9497}));o.userData.grade=1;qg.add(o);}
 /* postos de manobra: pedestal com volante da válvula principal e duas alavancas (mudança de marcha e estrangulamento) */
 const br=mBrass;[-1,1].forEach(s=>{const o=G();o.position.set(-43.5,FL,s*3.55);qg.add(o);box(1.1,.75,.34,mIronG,0,.375,0,o);box(1.18,.05,.42,mIron,0,.77,0,o);
  const vw=G();vw.position.set(-.32,1.12,-s*.05);o.add(vw);vw.add(new T.Mesh(new T.TorusGeometry(.26,.022,8,28),br));for(let i=0;i<3;i++){const sp=cyl(.01,.01,.5,br,0,0,0,vw,null,6);sp.rotation.z=i*PI/3;}tqValve(vw,'z','maq','m'+s);cyl(.03,.03,.36,mIron,-.32,.95,0,o);
  [.12,.38].forEach((x,i)=>{const l=cyl(.016,.02,.8,mBright,x,1.1,-s*.04,o,null,8);l.rotation.z=i?-.22:.14;const k=sph(.035,mIron,x-(i?-.09:.056),1.5,-s*.04,o);k.scale.y=1.4;box(.03,.09,.3,br,x,.84,0,o);});});
 {const im=new T.InstancedMesh(new T.BoxGeometry(1,1,1),new T.MeshStandardMaterial({roughness:.7,metalness:.25}),B.length),m=new T.Matrix4(),q=new T.Quaternion(),e=new T.Euler(),c=new T.Color();B.forEach((b,i)=>{m.compose(V(b[0],b[1],b[2]),q.setFromEuler(e.set(...(b[7]||[0,0,0]))),V(b[3],b[4],b[5]));im.setMatrixAt(i,m);im.setColorAt(i,c.setRGB(...b[6]));});im.frustumCulled=false;qg.add(im);}
 /* lâmpadas nas anteparas, sob as galerias e no teto */
 const LP=[],L=[];[-1,1].forEach(s=>{[-37,-41.5,-46,-50.5].forEach(x=>LP.push([x,GY-.42,s*10.2]));[-57,-62.5,-68].forEach(x=>LP.push([x,5.4,s*(hw(x,5.4)-.3)]));LP.push([XA-.25,4.9,s*2.4],[XM+.3,4.9,s*2.4],[XM-.3,4.9,s*2.4]);});[-44,-50].forEach(x=>LP.push([x,CE-.5,0]));/* viga e patamares da caixa das máquinas */LP.push([-36.4,CE-.46,0]);for(let i=1;i<=EGC.N;i++)LP.push([i%2?EGC.X1-.5:EGC.X0+.5,EGC.Y3+EGC.h*i-.28,i===EGC.N?0:1.75]);/* no poço da turbina: sob a plataforma e sobre ela */[-60,-65].forEach(x=>LP.push([x,ETB.PY-.42,0]));[[-68.1,ETB.PY+2.1,ETB.za+.3],[-62.5,ETB.PY+2.3,ETB.za+.3],[-62.5,ETB.PY+2.3,ETB.zb-.3]].forEach(q=>LP.push(q));[-37.4,-41,-44.6,-48.2,-51.8].forEach(x=>[-1,1].forEach(s=>LP.push([x,Y1-.28,s*3.35],[x,Y3-.3,s*3.4])));
 lampGuarda(qg,LP,new T.MeshStandardMaterial({color:0xfff0d0,emissive:0xffcf88,emissiveIntensity:1.15,roughness:.3}),M(0x2a2c2e,{metalness:.5,roughness:.5}));
 [[-37,4.2,0,1.0,13],[-43.5,4.2,0,1.1,14],[-50.5,4.2,0,1.0,13],[-43.5,6.6,-3.4,1.0,13],[-43.5,6.6,3.4,1.0,13],[-43.5,5.6,-10.4,.7,11],[-43.5,5.6,10.4,.7,11],[-38.5,13.6,0,1.1,15],[-48.5,13.6,0,1.1,15],[-58,6.8,-4.5,.95,12],[-58,6.8,4.5,.95,12],[-66,6.8,0,1.05,13],[-62.5,ETB.PY+2.4,-3.3,.95,11],[-62.5,ETB.PY+2.4,2.4,.7,9],[-67.4,11.6,-3.0,.8,10],[-39,17.4,-1.2,1.0,11],[-39,22.4,-1.2,1.0,11],[-39,27.6,-1.0,1.05,12]].forEach(q=>{const l=new T.PointLight(0xffd9a4,q[3],q[4],1.5);l.position.set(q[0],q[1],q[2]);l.visible=false;qg.add(l);L.push(l);});
 /* os canos de vapor da vista técnica são translúcidos; na visita a pé, viram canos revestidos, opacos */
 let pm=null,pOn=null;const pipe=on=>{if(!pm){pm=new Set();items.filter(i=>i.id==='tubos').forEach(i=>i.o.traverse(o=>{if(o.isMesh)pm.add(o.userData.real||o.material);}));}if(on===pOn)return;pOn=on;pm.forEach(m=>{if(m.userData.q0===undefined)m.userData.q0=[m.opacity,m.color.getHex()];m.transparent=!on;m.opacity=on?1:m.userData.q0[0];m.depthWrite=on;m.color.setHex(on?0xb9b19c:m.userData.q0[1]);m.userData.o0=undefined;m.needsUpdate=true;});MQW.cov.forEach(o=>o.visible=on);MQW.plat.forEach(o=>o.visible=!on);};
 CMD.maq={g:qg,L,pipe};
 /* caminhada: passagem da antepara das caldeiras, piso dos dois compartimentos e obstáculos */
 W.surf.push([-34.6,-32.4,-.42,.42,FL],[XF+.4,XA-.3,-12.6,12.6,({x,z})=>Math.abs(z)<hw(x,FL)-.45?FL:NaN]);const b2=(x0,x1,z0,z1)=>[-1,1].forEach(s=>W.surf.blk.push([x0,x1,s>0?z0:-z1,s>0?z1:-z0]));
 b2(XM-.3,XM+.3,.45,13);b2(-57.6,-54.3,5.3,7.5);b2(XF,-57.6,5.7,7.1);b2(-68,-56.8,7.6,12);W.surf.blk.push([-69.4,-55.7,-3.2,3.2,1,12],[XF,-69.4,-1.3,1.3,1,12]);
 /* obstáculos do nível do piso e do primeiro nível valem só na altura deles */
 const b3=(x0,x1,z0,z1,yb)=>[-1,1].forEach(s=>bk6(x0,x1,s>0?z0:-z1,s>0?z1:-z0,FL-.5,yb));b3(-53.2,-34.6,4.0,8.75,GY-.8);b3(-36.4,-35.6,.8,1.6,FL+1);b3(-44.2,-42.8,3.2,4.0,FL+1);[-52.2,-47.4,-40.2,-35.4].forEach(x=>b3(x-.15,x+.15,3.7,4,FL+1));
 EVP.Z.forEach(z=>W.surf.blk.push([XF,EVP.X+.95,z-.8,z+.85,1.3,2.3]));W.spots=W.spots||{};{const q=CBM.R.find(q=>q.no===5);W.spots.bombasC=[[q.x0+2.1,FL,-1.2],PI/2-.38];}W.spots.evapor=[[-67.2,FL,4.05],PI/2-.24];W.spots.bombas=[[-68.4,FL,3.9],-PI/2-.32];W.spots.refrig=[[-39.9,FL,-9.35],PI/2+.42];W.spots.maq=[[-37.2,FL,0],PI/2];W.spots.maqTopo=[[-36.2,Y3,3.2],PI/2+.25];W.spots.maqManivelas=[[-38.6,Y1,3.4],PI/2+.55];})();
/* escadas em espiral: dentro da torre o visitante anda sobre a própria hélice, sem esbarrar em nada. Avançar segue o sentido em que ele entrou (desce
   quem entrou por cima, sobe quem entrou por baixo), recuar volta; a câmera fica travada no rumo e gira com a volta da escada. O caminho é um
   só: trecho reto na entrada, a hélice, trecho reto na saída */
const SPR=.62;
function spirTower(){const G_=CMD.fog;if(!G_||!G_.geo||S.walk!=='caldeiras'||S.visit||S.lad)return null;const {CX,RW,FY,TOP}=G_.geo,p=F.p;if(p.y<FY-.5||p.y>TOP+.6||Math.abs(p.x-CX)>RW)return null;return G_.tw.find(t=>Math.hypot(p.x-CX,p.z-t.cz)<RW-.05)||null;}
function spirPos(tw,t,o){const {CX,TH,Hf}=CMD.fog.geo,k=Math.max(0,Math.min(TH,t)),a=PI+tw.dir*k,d=(t<0?-t:t>TH?t-TH:0)*SPR,r=SPR+d;return o.set(CX+r*Math.cos(a),Hf(k)+.05,tw.cz+r*Math.sin(a));}
const _sp=new T.Vector3(),_sq=new T.Vector3();
function spirIn(tw){const G_=CMD.fog,{CX,FY,TOP,TH,Hf}=G_.geo;if(G_.in===tw&&G_.last.distanceTo(F.p)<.3)return;const p=F.p,x=p.x-CX,z=p.z-tw.cz,r=Math.hypot(x,z);G_.in=tw;G_.lk=p.y-FY<TOP-p.y?1:-1;G_.vs=0;G_.want=0;
 let d=tw.dir*(Math.atan2(z,x)-PI);const lo=p.y<FY+.3,hi=p.y>TOP-.3;d=((d%(2*PI))+2*PI)%(2*PI);if(lo)G_.t=r>SPR?-(r-SPR)/SPR:Math.min(1,d>PI?0:d);else if(hi)G_.t=TH+(r>SPR?(r-SPR)/SPR:0);else{const k=Math.round((p.y-.05-Hf(0))/((TOP-FY)/TH)/(2*PI)-d/(2*PI));G_.t=Math.max(0,Math.min(TH,d+k*2*PI));}
 G_.off=(G_.off||new T.Vector3()).copy(p).sub(spirPos(tw,G_.t,_sp));G_.last=(G_.last||new T.Vector3()).copy(p);}
function fogAssist(dx,dz,dt,f){const tw=spirTower();if(!tw)return null;spirIn(tw);if(f)CMD.fog.want=CMD.fog.lk*(f<0?-1:1);return 1;}
function spirStep(dt){const G_=CMD.fog;if(!G_)return;const tw=S.fp?spirTower():null;if(!tw){if(G_.in){G_.in=null;G_.lv=1;}if(G_.lv){F.pitch*=Math.max(0,1-dt*4);if(Math.abs(F.pitch)<.02)G_.lv=0;}return;}
 spirIn(tw);const {TH,CX,RW}=G_.geo;/* velocidade que cresce e para com suavidade: cerca de um degrau e meio por segundo */G_.vs+=(G_.want-G_.vs)*(1-Math.exp(-dt*6));G_.want=0;if(Math.abs(G_.vs)<.004)G_.vs=0;
 G_.t+=G_.vs*1.75*dt*(G_.t<0||G_.t>TH?1.15:1);G_.off.multiplyScalar(Math.exp(-dt*5));spirPos(tw,G_.t,_sp);F.p.copy(_sp).add(G_.off);G_.last.copy(F.p);
 /* olha para os degraus que vêm pela frente, por cima da volta, e não para a parede da torre */const s=G_.lk;spirPos(tw,G_.t+s*(s>0?1.45:1.35),_sq);const yw=Math.atan2(_sp.x-_sq.x,_sp.z-_sq.z);let d=yw-F.yaw;d=Math.atan2(Math.sin(d),Math.cos(d));F.yaw+=d*(1-Math.exp(-dt*9));
 const e=Math.max(0,Math.min(1,Math.min(G_.t+.3,TH+.3-G_.t)/.9)),pt=(s>0?-.06:-.62)*e;F.pitch+=(pt-F.pitch)*(1-Math.exp(-dt*5));
 /* saída: entrega o visitante ao passeio normal, já fora da torre e de frente para o caminho */
 const o=G_.t<0?-1:G_.t>TH?1:0;if(o&&Math.abs(F.p.x-CX)>RW-.07){F.p.x=CX+o*(RW-.02);F.p.z=tw.cz+Math.max(-.3,Math.min(.3,F.p.z-tw.cz));G_.in=null;G_.lv=1;}}
/* lugares apertados do passeio (escadas em espiral, túnel, escada da 3ª classe): a câmera abre o ângulo ao entrar e volta ao normal ao sair */
function tightHere(){if(S.visit){const s=SETS[S.visit],a=s&&s.surf&&s.surf[0];if(!a)return false;const w=a[1]-a[0],d=a[3]-a[2];return Math.min(w,d)<2.4||w*d<9;}
 if(S.walk!=='caldeiras')return false;const k=CMD.zk;return k==='esc'||k==='tun'||(k==='popa'&&F.p.y<20.4);}
/* na casa dos oficiais, a lente abre ao entrar num cômodo pequeno e volta ao normal ao sair para o convés ou para a casa do leme */
function smallStep(){if(!S.fp||S.visit||S.walk!=='ponte'||S.gavea||S.lad){CMD._sm=null;return;}const k=cmdIn();if(k!==CMD._sm){F.fovT=fpFov('deck');CMD._sm=k;}}
function tightStep(){smallStep();const on=S.fp&&S.walk==='caldeiras'&&!S.visit&&!S.gavea&&!S.lad,k=on?tightHere()?2:1:0;if(k!==CMD._tk){if(k&&(CMD._tk||k===2))F.fovT=fpFov('deck');CMD._tk=k;}}
/* vigia redonda assentada no costado, alinhada à curva do casco, com vista para o mar */
function cmdPort(p,x,y,s,hw,rimM){const k=(hw(x+.2)-hw(x-.2))/.4,c=G();c.position.set(x,y,s*hw(x));c.rotation.y=Math.atan2(k,-s);c.add(new T.Mesh(new T.TorusGeometry(.19,.03,8,24),rimM));const gl=seaGlass(new T.CircleGeometry(.185,24));gl.position.z=.012;c.add(gl);
 const h=new T.Mesh(new T.CylinderGeometry(.018,.018,.09,8),rimM);h.position.set(-.215,0,.02);c.add(h);const b=new T.Mesh(new T.CylinderGeometry(.014,.014,.07,8),rimM);b.rotation.x=PI/2;b.position.set(.215,0,.03);c.add(b);c.children.forEach(o=>{if(o!==gl)o.position.z+=.018;});p.add(c);}
/* ===== porão de carga nº 2 (entre as anteparas estanques de x 82 e x 98) e o Renault de William E. Carter =====
   Reconstrução: o costado acompanha a forma do casco do modelo (hb); cavernas a cada 0,91 m com sarrafos de carga de madeira;
   piso de tábuas sobre o teto do fundo duplo; teto = parte de baixo do convés de cima, com vaus e a escotilha de carga fechada
   (no mar ela ficava coberta). O túnel dos foguistas atravessa o porão pelo meio, como no navio; não há porta entre túnel e porão,
   então a visita ao porão é feita pelo menu do museu. Altura do convés de cima, arrumação e marcas da carga são hipotéticas,
   baseadas nas categorias do manifesto; iluminação é de exposição. */
(function(){if(!GL||!WALK.caldeiras||!CMD.fog)return;
 const W=WALK.caldeiras,FY=1.75,YC=5.6,X0=82.06,X1=97.94,TUN=1.0,hg=G();root.add(hg);hg.visible=false;
 const hw=(x,y)=>Math.max(2,hb(x,Math.max(1.75,y))-.14);
 const paint=M(0x6f6a60,{roughness:.88,side:DS}),frameM=M(0x5f5b54,{roughness:.8}),iron=M(0x2c2f33,{metalness:.55,roughness:.45}),
  woodD=new T.MeshStandardMaterial({map:plankT,color:0x6a5038,roughness:.85,side:DS}),batten=M(0x7a5e40,{roughness:.8}),
  bulb=new T.MeshStandardMaterial({color:0xfff4dc,emissive:0xffe2a8,emissiveIntensity:1.1,roughness:.3});
 const bx3=(x0,x1,y0,y1,z0,z1,m,p)=>{const b=new T.Mesh(new T.BoxGeometry(Math.abs(x1-x0),Math.abs(y1-y0),Math.abs(z1-z0)),m);b.position.set((x0+x1)/2,(y0+y1)/2,(z0+z1)/2);(p||hg).add(b);return b;};
 /* malha genérica a partir de uma grade (u,v) -> ponto */
 const grid=(nu,nv,f,m,uvs)=>{const P=[],U=[],I=[];for(let i=0;i<=nu;i++)for(let j=0;j<=nv;j++){const p=f(i/nu,j/nv);P.push(p[0],p[1],p[2]);U.push(uvs?uvs(p)[0]:i/nu,uvs?uvs(p)[1]:j/nv);}
  for(let i=0;i<nu;i++)for(let j=0;j<nv;j++){const a=i*(nv+1)+j,b=a+nv+1;I.push(a,b,a+1,b,b+1,a+1);}const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(P,3));g.setAttribute('uv',new T.Float32BufferAttribute(U,2));g.setIndex(I);g.computeVertexNormals();const o=new T.Mesh(g,m);hg.add(o);return o;};
 /* costado dos dois bordos */
 [-1,1].forEach(s=>grid(32,16,(u,v)=>{const x=X0+(X1-X0)*u,y=FY+(YC-FY)*v;return [x,y,s*hw(x,y)];},paint));
 /* piso: tábuas do forro do porão, do túnel até o costado */
 [-1,1].forEach(s=>{const fl=grid(32,6,(u,v)=>{const x=X0+(X1-X0)*u;return [x,FY+.01,s*(TUN+(hw(x,FY)-TUN)*v)];},woodD,p=>[p[0]/2,p[2]/2]);fl.material=woodD;});
 woodD.map=plankT;
 /* teto: chapa do convés de cima e vaus a cada 0,91 m, com a boca da escotilha aberta no prumo da escotilha nº 2 do poço de vante do modelo (x 90,7 a 95,7) */
 const XH0=POC.c.x-POC.c.a,XH1=POC.c.x+POC.c.a,ZH=POC.c.b;
 [[X0,XH0,-1,1],[XH1,X1,-1,1]].forEach(q=>grid(16,8,(u,v)=>{const x=q[0]+(q[1]-q[0])*u,h=hw(x,YC);return [x,YC,(v*2-1)*h];},paint));[-1,1].forEach(s=>grid(8,2,(u,v)=>{const x=XH0+(XH1-XH0)*u;return [x,YC,s*(ZH+(hw(x,YC)-ZH)*v)];},paint));
 const ims=(geo,m,list)=>{const im=new T.InstancedMesh(geo,m,list.length),o=new T.Object3D();list.forEach((q,i)=>{o.position.set(q[0],q[1],q[2]);o.rotation.set(q[3]||0,q[4]||0,q[5]||0);o.scale.set(q[6]||1,q[7]||1,q[8]||1);o.updateMatrix();im.setMatrixAt(i,o.matrix);});hg.add(im);return im;};
 const unit=new T.BoxGeometry(1,1,1),beams=[],frames=[],bats=[];
 for(let x=X0+.45;x<X1;x+=.91){const h=hw(x,YC)-.05;if(x>XH0-.1&&x<XH1+.1){[-1,1].forEach(s=>beams.push([x,YC-.13,s*(ZH+h)/2,0,0,0,.1,.26,h-ZH]));}else beams.push([x,YC-.13,0,0,0,0,.1,.26,2*h]);
  /* cavernas: segmentos curtos seguindo o casco */
  [-1,1].forEach(s=>{for(let y=FY;y<YC-.2;y+=.3){const y2=Math.min(YC-.25,y+.3),z1=s*(hw(x,y)-.08),z2=s*(hw(x,y2)-.08);const L=Math.hypot(y2-y,z2-z1);beams.push([x,(y+y2)/2,(z1+z2)/2,Math.atan2(z2-z1,y2-y)*-1,0,0,.09,L+.02,.16]);}});}
 ims(unit,frameM,beams);
 /* sarrafos de carga horizontais sobre as cavernas (madeira) */
 [-1,1].forEach(s=>{for(let y=FY+.5;y<YC-.3;y+=.42){for(let x=X0+.1;x<X1-.1;x+=.9){const x2=Math.min(X1-.1,x+.9),z1=s*(hw(x,y)-.19),z2=s*(hw(x2,y)-.19);bats.push([(x+x2)/2,y,(z1+z2)/2,0,-Math.atan2(z2-z1,x2-x),0,Math.hypot(x2-x,z2-z1)+.01,.15,.05]);}}});
 prWoodInstance(ims(unit,batten,bats));
 /* boca, poço, tampas e carga: m3z_porao.js */
 pocTrunk(hg,FY);
 /* lado de fora do túnel dos foguistas: montantes de cantoneira, juntas das chapas e rodapé, com o vão da porta livre */
 {const l=[];[-1,1].forEach(s=>{const z=s*(TUN+.045);for(let x=X0+.5;x<X1-.2;x+=.76){if(s>0&&Math.abs(x-88.1)<.72)continue;l.push([x,FY+1.12,z,0,0,0,.016,2.2,.09],[x,FY+1.12,z+s*.045,0,0,0,.075,2.2,.012]);}[[X0,s>0?87.4:X1],s>0?[88.8,X1]:null].forEach(q=>{if(!q)return;const c=(q[0]+q[1])/2,w=q[1]-q[0];[[.06,.12,.05],[1.2,.13,.012],[2.2,.08,.06]].forEach(e=>l.push([c,FY+e[0],s*(TUN+e[2]/2+.004),0,0,0,w,e[1],e[2]]));});});ims(unit,frameM,l);}
 /* pés-de-carneiro (colunas) */
 for(let x=X0+2.3;x<X1-1;x+=3.64)[-1,1].forEach(s=>{if((x>XH0-.3&&x<XH1+.3)||(s>0&&x<89))return;const c=new T.Mesh(new T.CylinderGeometry(.07,.07,YC-FY,10),iron);c.position.set(x,(FY+YC)/2,s*2.3);hg.add(c);});
 /* anteparas de vante e de ré com o vão do túnel, reforços verticais */
 [[X0,1],[X1,-1]].forEach(([x,f])=>{const rows=18;for(let r=0;r<rows;r++){const y0=FY+(YC-FY)*r/rows,y1=FY+(YC-FY)*(r+1)/rows,h0=hw(x,y0),h1=hw(x,y1),tun=y0<FY+2.42;
   const segs=tun?[[-1,-TUN],[TUN,1]]:[[-1,1]];segs.forEach(([a,b])=>{const za0=a===-1?-h0:a,zb0=b===1?h0:b,za1=a===-1?-h1:a,zb1=b===1?h1:b;
    const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute([x,y0,za0,x,y0,zb0,x,y1,zb1,x,y1,za1],3));g.setIndex(f>0?[0,1,2,0,2,3]:[0,2,1,0,3,2]);g.computeVertexNormals();hg.add(new T.Mesh(g,paint));});}
  for(let z=-hw(x,FY)+.3;z<hw(x,FY);z+=.76){if(Math.abs(z)<TUN+.1)continue;bx3(x+f*.02,x+f*.1,FY,YC-.26,z-.04,z+.04,frameM);}});
 /* iluminação de exposição: a mesma luminária de copo e guarda de arame dos outros espaços de serviço, presa ao teto, e luz quente suave */
 const L=[];lampGuarda(hg,[[85,-3.2],[85,3.2],[90,-3.6],[90,3.6],[96.4,-2.2],[96.4,2.2]].map(q=>[q[0],YC-.42,q[1],.42]),bulb,iron);
 [[85.5,0,.75],[92,-3,.6],[92,3,.6]].forEach(q=>{const l=new T.PointLight(0xffe6c0,q[2]*.55,14,1.6);l.position.set(q[0],YC-.6,q[1]);hg.add(l);L.push(l);});{const l=new T.PointLight(0xdfeaf2,.62,11,1.4);l.position.set(93.2,YC+.9,0);hg.add(l);L.push(l);POC.lit=l;}
 /* ---- carga (categorias do manifesto; arrumação hipotética) ---- */
 const blk=[],ctT={};const stencil=(lines,base)=>ctT[lines.join('|')+base]||(ctT[lines.join('|')+base]=ctex(256,128,(c,w,h)=>{c.fillStyle=base;c.fillRect(0,0,w,h);for(let y=0;y<h;y+=32){c.fillStyle='rgba(0,0,0,'+(.05+Math.random()*.08)+')';c.fillRect(0,y,w,2);for(let k=0;k<5;k++){c.fillStyle='rgba(90,60,30,.18)';c.fillRect(Math.random()*w,y+4+Math.random()*24,30+Math.random()*60,1);}}
  c.fillStyle='rgba(20,16,12,.85)';c.textAlign='center';lines.forEach((t,i)=>{c.font=(i?'600 17px':'700 24px')+' "Courier New",monospace';c.fillText(t,w/2,h/2-((lines.length-1)*13)+i*26+8);});}));
 const box=(x,z,y,lx,ly,lz,lines,base)=>{const mt=new T.MeshStandardMaterial({map:stencil(lines||[''],base||'#b68d5c'),roughness:.85});const b=new T.Mesh(new T.BoxGeometry(lx,ly,lz),mt);b.position.set(x,y+ly/2,z);hg.add(b);return b;};
 const dun=(x0,x1,z0,z1)=>{for(let x=x0+.1;x<x1;x+=.6)bx3(x-.05,x+.05,FY,FY+.08,z0,z1,woodD);};
 const stack=(x0,z0,nx,nz,ny,lx,ly,lz,lines,base)=>{const z1=z0+Math.sign(z0)*nz*lz;dun(x0,x0+nx*lx,Math.min(z0,z1),Math.max(z0,z1));for(let i=0;i<nx;i++)for(let k=0;k<nz;k++)for(let j=0;j<ny;j++){if(j===ny-1&&(i+k)%3===2)continue;box(x0+lx*(i+.5),z0+Math.sign(z0)*lz*(k+.5),FY+.08+j*ly,lx-.03,ly-.02,lz-.03,lines,base);}blk.push([x0-.1,x0+nx*lx+.1,Math.min(z0,z1)-.1,Math.max(z0,z1)+.1]);};
 const fits=(x,z)=>Math.abs(z)<hw(x,FY+.3)-.25;
 /* bombordo: caixas de vinho, de livros e de mercadorias; fardos; barris */
 stack(83.4,-2.4,3,2,3,.8,.55,.65,['ACKER, MERRALL & CONDIT','WINE  -  NEW YORK'],'#bf9563');
 stack(87.0,-2.4,2,2,2,.9,.7,.75,['BARING BROS. & CO.','RUBBER  -  NEW YORK'],'#b38657');
 {const bale=new T.MeshStandardMaterial({map:ctex(64,64,(c,w,h)=>{c.fillStyle='#b9a77e';c.fillRect(0,0,w,h);for(let i=0;i<300;i++){c.fillStyle='rgba(80,60,30,.15)';c.fillRect(Math.random()*w,Math.random()*h,2,1);}c.fillStyle='#4a3a26';[14,32,50].forEach(y=>c.fillRect(0,y,w,2));}),roughness:.95});
  for(let i=0;i<4;i++)for(let j=0;j<2;j++){const x=92.6+i*.82,z=-1.9-j*.75;if(!fits(x,z-.4))continue;const b=new T.Mesh(new T.BoxGeometry(.78,.62,.72),bale);b.position.set(x,FY+.31+((i+j)%2?0:.0),z);b.rotation.y=(i*7+j*3)%5*.03;hg.add(b);}blk.push([92.1,95.9,-3.5,-1.4]);}
 {const brl=new T.LatheGeometry([[.0,-.45],[.27,-.45],[.31,-.25],[.33,0],[.31,.25],[.27,.45],[.255,.45],[.25,.42],[0,.42]].map(p=>new T.Vector2(p[0],p[1])),28),bm=new T.MeshStandardMaterial({color:0x8a5e34,roughness:.75}),hm=M(0x3a3a3a,{metalness:.5});
  [[90.0,-2.2],[90.0,-2.9],[90.7,-2.55]].forEach(q=>{const b=new T.Mesh(brl,bm);b.position.set(q[0],FY+.45,q[1]);hg.add(b);[-.42,-.2,.2,.42].forEach(y=>{const r=new T.Mesh(new T.TorusGeometry(Math.abs(y)>.3?.28:.317,.009,5,28).scale(1,1,2.2),hm);r.rotation.x=PI/2;r.position.set(q[0],FY+.45+y,q[1]);hg.add(r);});});blk.push([89.6,91.1,-3.3,-1.8]);}
 /* boreste, depois do carro: rolos de linóleo e caixas diversas */
 {const roll=new T.LatheGeometry([[.045,.93],[.05,.95],[.168,.95],[.171,.944],[.171,-.944],[.168,-.95],[.05,-.95],[.045,-.93]].map(p=>new T.Vector2(p[0],p[1])),28),rm=new T.MeshStandardMaterial({color:0x6b5a44,roughness:.9});for(let i=0;i<3;i++)for(let j=0;j<3-i;j++){const r=new T.Mesh(roll,rm);r.rotation.x=PI/2;r.position.set(90.2+j*.36+i*.18,FY+.25+i*.31,3.2);hg.add(r);/* miolo escuro e duas cintas de lona */[-.93,.93].forEach(y=>{const c=new T.Mesh(new T.CylinderGeometry(.046,.046,.012,14),iron);c.position.y=y;r.add(c);});[-.55,.55].forEach(y=>{const c=new T.Mesh(new T.CylinderGeometry(.1735,.1735,.05,28,1,true),woodD);c.position.y=y;r.add(c);});}dun(89.9,91.4,2.2,4.2);blk.push([89.8,91.4,2.1,4.3]);}
 stack(92.0,2.3,3,1,2,.85,.6,.8,['SPENCERIAN PEN CO.','PENS  -  NEW YORK'],'#c29a68');
 /* ---- Renault de William E. Carter, no engradado (boreste, junto à antepara de vante) ----
    Reconstrução pela referência fotográfica de um Renault coupé de ville de 1912, vermelho e preto: capô em rampa com os
    radiadores dos lados, atrás do motor; banco do motorista aberto, com para-brisa de latão; cabine alta, com porta articulada
    atrás e cortinas; rodas de raios de madeira e pneus claros; estepe a boreste, ao lado do motorista; baú preto atrás.
    Modelo, carroceria e cores do carro de Carter não são documentados (ver a ficha). Medidas em metros; x para a frente,
    z para boreste, y a partir do piso do engradado. */
 const car=G(),CX=86.2,CZ=3.7;car.position.set(CX+.1,FY+.2,CZ);hg.add(car);
 const std=(c,r,mt,o)=>new T.MeshStandardMaterial(Object.assign({color:c,roughness:r,metalness:mt||0},o||{}));
 const red=std(0x2c0204,.3,.05,{side:DS}),ebon=std(0x060607,.32,.05,{side:DS}),chs=std(0x0c0c0d,.6,.2),brs=std(0x9c6a1e,.3,.75),nick=std(0xbfc2c4,.16,.9),
  wdW=std(0x4a1a06,.42),walnut=std(0x2a1206,.4),frW=std(0x250a03,.36),tyre=std(0xcfc8b6,.85),cloth=std(0x5d5646,.95,0,{side:DS}),ceil=std(0x8a8270,.95,0,{side:DS}),curt=std(0xb3a37c,.95,0,{side:DS}),
  glass=std(0x9fb3b9,.05,0,{transparent:true,opacity:.2,depthWrite:false,side:DS}),lens=std(0xe6ecee,.08,.2),
  lth=std(0xffffff,.5,0,{map:ctex(128,128,(c,w,h)=>{c.fillStyle='#1c1918';c.fillRect(0,0,w,h);c.strokeStyle='#272320';c.lineWidth=2;for(let k=-w;k<2*w;k+=32){c.beginPath();c.moveTo(k,0);c.lineTo(k+h,h);c.stroke();c.beginPath();c.moveTo(k,h);c.lineTo(k+h,0);c.stroke();}
   c.fillStyle='#0b0a0a';for(let x=0;x<=w;x+=32)for(let y=0;y<=h;y+=32){c.beginPath();c.arc(x+((y/32)%2?16:0),y,3,0,PI*2);c.fill();}},2,1)}),
  gill=std(0xffffff,.55,.3,{map:ctex(64,64,(c,w,h)=>{c.fillStyle='#121212';c.fillRect(0,0,w,h);c.fillStyle='#3c3c3c';for(let x=2;x<w;x+=5)c.fillRect(x,0,2,h);}),side:DS});
 const cb=(x0,x1,y0,y1,z0,z1,m)=>bx3(x0,x1,y0,y1,z0,z1,m,car);
 const put=(g,m,x,y,z,rx,ry,rz,p)=>{const o=new T.Mesh(g,m);o.position.set(x,y,z);o.rotation.set(rx||0,ry||0,rz||0);(p||car).add(o);return o;};
 const rod=(a,b,r,m,seg)=>{const A=V(a[0],a[1],a[2]),B=V(b[0],b[1],b[2]),d=B.clone().sub(A),o=new T.Mesh(new T.CylinderGeometry(r,r,d.length(),seg||8),m);o.position.copy(A).add(B).multiplyScalar(.5);o.quaternion.setFromUnitVectors(V(0,1,0),d.normalize());car.add(o);return o;};
 const mesh=(P,U,I,m)=>{const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(P,3));g.setAttribute('uv',new T.Float32BufferAttribute(U,2));g.setIndex(I);g.computeVertexNormals();const o=new T.Mesh(g,m);car.add(o);return o;};
 /* superfície (nu x nv) a partir de f(u,v) -> [x,y,z] */
 const sheet=(nu,nv,f,m)=>{const P=[],U=[],I=[];for(let i=0;i<=nu;i++)for(let j=0;j<=nv;j++){const p=f(i/nu,j/nv);P.push(p[0],p[1],p[2]);U.push(i/nu,j/nv);}
  for(let i=0;i<nu;i++)for(let j=0;j<nv;j++){const a=i*(nv+1)+j,b=a+nv+1;I.push(a,b,a+1,b,b+1,a+1);}return mesh(P,U,I,m);};
 /* ---- cabine: planta retangular de cantos arredondados (traseira mais redonda), lados com leve recolhimento ---- */
 const XB0=-2.0,XC1=-.25,RR=.2,RF=.05,BELT=1.45,SILL=.62,WY0=1.49,WY1=2.10,EV=2.17,RW0=1.72,RW1=1.98;
 const ST=[],arcS=(cx,s,r,a0,a1,n)=>{for(let i=1;i<n;i++){const a=a0+(a1-a0)*i/n;ST.push({t:'A',c:0,f:(w,d)=>[cx+(r-d)*Math.cos(a),s*(w-r)+(r-d)*Math.sin(a)]});}};
 const sx=[-.30,-.38,-.62,-.87,-1.12,-1.24,-1.49,-1.74,-1.80];
 ST.push({t:'F',c:-9,f:(w,d)=>[XC1-d,-(w-RF)]});[-.56,-.31,-.06,0,.06,.31,.56].forEach(z=>ST.push({t:'F',c:z,f:(w,d)=>[XC1-d,z]}));ST.push({t:'F',c:9,f:(w,d)=>[XC1-d,w-RF]});
 arcS(XC1-RF,1,RF,0,PI/2,3);sx.forEach(x=>ST.push({t:'S',c:x,f:(w,d)=>[x,w-d]}));arcS(XB0+RR,1,RR,PI/2,PI,5);
 ST.push({t:'B',c:9,f:(w,d)=>[XB0+d,w-RR]});[.3,0,-.3].forEach(z=>ST.push({t:'B',c:z,f:(w,d)=>[XB0+d,z]}));ST.push({t:'B',c:-9,f:(w,d)=>[XB0+d,-(w-RR)]});
 arcS(XB0+RR,-1,RR,PI,1.5*PI,5);sx.slice().reverse().forEach(x=>ST.push({t:'S',c:x,f:(w,d)=>[x,-(w-d)]}));arcS(XC1-RF,-1,RF,1.5*PI,2*PI,3);
 const winS=[[-1.74,-1.24],[-1.12,-.38]],winF=[[-.56,-.06],[.06,.56]];
 const hole=(t,c,y)=>t==='S'?y>WY0&&y<WY1&&winS.some(r=>c>r[0]&&c<r[1]):t==='F'?y>WY0&&y<WY1&&winF.some(r=>c>r[0]&&c<r[1]):t==='B'&&y>RW0&&y<RW1&&c>-.3&&c<.3;
 const loft=(nv,yf,wf,d,m,hl)=>{const P=[],U=[],I=[],n=ST.length;ST.forEach((s,i)=>{const x0=s.f(.68,d)[0];for(let j=0;j<nv;j++){const y=yf(x0,j),q=s.f(wf(y),d);P.push(q[0],y,q[1]);U.push(i/n,y);}});
  for(let i=0;i<n;i++){const k=(i+1)%n,a=ST[i],b=ST[k];for(let j=0;j<nv-1;j++){if(hl&&a.t===b.t&&a.t!=='A'&&hole(a.t,(a.c+b.c)/2,(yf(0,j)+yf(0,j+1))/2))continue;const p=i*nv+j,q=k*nv+j;I.push(p,q,q+1,p,q+1,p+1);}}return mesh(P,U,I,m);};
 const wL=y=>.68-.07*Math.pow((BELT-y)/(BELT-SILL),2),wU=y=>.68-.02*(y-BELT)/(EV-BELT),UY=[BELT,WY0,RW0,RW1,WY1,EV],LF=[0,.06,.2,.42,.66,.86,1];
 const yb=x=>SILL+.1*Math.pow(Math.min(1,Math.max(0,(-1.55-x)/.45)),2);
 loft(7,(x,j)=>yb(x)+(BELT-yb(x))*LF[j],wL,0,red);                 /* parte de baixo, vermelha, com a borda traseira curva */
 loft(6,(x,j)=>UY[j],wU,0,ebon,true);                              /* parte de cima, preta, com as janelas abertas */
 loft(6,(x,j)=>UY[j],wU,.035,cloth,true);                          /* forro interno */
 loft(2,(x,j)=>[BELT-.015,BELT+.02][j],()=>.68,-.008,ebon);                 /* friso da cintura */
 loft(2,(x,j)=>[EV,EV+.038][j],()=>.66,-.02,ebon);                  /* aba do teto */
 cb(XB0+.15,XC1,SILL,SILL+.02,-.6,.6,chs);
 /* teto abaulado e forro do teto, sobre a mesma planta */
 const zm=(x,w,o)=>x<XB0+RR?(w-RR)+Math.sqrt(Math.max(0,(RR+o)*(RR+o)-(XB0+RR-x)*(XB0+RR-x))):x>XC1-RF?(w-RF)+Math.sqrt(Math.max(0,(RF+o)*(RF+o)-(x-XC1+RF)*(x-XC1+RF))):w+o;
 const xm=(XB0+XC1)/2,hx=(XC1-XB0)/2+.02;
 sheet(24,12,(u,v)=>{const x=XB0-.02+(XC1-XB0+.04)*u,z=(2*v-1)*zm(x,.66,.02),xn=(x-xm)/hx;return [x,EV+.038+.055*(1-Math.pow(z/zm(x,.66,.02),2))*(1-Math.pow(xn,8)),z];},ebon);
 sheet(20,8,(u,v)=>{const x=XB0+.035+(XC1-XB0-.07)*u;return [x,EV-.018,(2*v-1)*zm(x,.66,-.035)];},ceil);
 /* vidros, caixilhos de madeira envernizada e cortinas presas dos lados */
 const gl=(w,h,x,y,z,ry)=>put(new T.PlaneGeometry(w,h),glass,x,y,z,0,ry||0,0),cur=(x0,x1,y0,y1,z0,z1)=>cb(x0,x1,y0,y1,z0,z1,curt);
 [-1,1].forEach(s=>{winS.forEach(([a,b])=>{gl(b-a,WY1-WY0,(a+b)/2,(WY0+WY1)/2,s*(wU(1.92)-.017));
   const z0=s>0?.62:-.69,z1=s>0?.69:-.62;cb(a-.012,b+.012,WY1-.012,WY1+.012,z0,z1,frW);cb(a-.012,b+.012,WY0-.012,WY0+.012,z0,z1,frW);cb(a-.012,a+.012,WY0,WY1,z0,z1,frW);cb(b-.012,b+.012,WY0,WY1,z0,z1,frW);
   cur(a+.01,a+.09,WY0+.03,WY1-.02,s*.598,s*.618);cur(b-.09,b-.01,WY0+.03,WY1-.02,s*.598,s*.618);});});
 winF.forEach(([a,b])=>{gl(b-a,WY1-WY0,XC1-.017,(WY0+WY1)/2,(a+b)/2,PI/2);const x0=XC1-.045,x1=XC1+.008;
  cb(x0,x1,WY1-.012,WY1+.012,a-.012,b+.012,frW);cb(x0,x1,WY0-.012,WY0+.012,a-.012,b+.012,frW);cb(x0,x1,WY0,WY1,a-.012,a+.012,frW);cb(x0,x1,WY0,WY1,b-.012,b+.012,frW);});
 cur(XC1-.065,XC1-.045,WY0+.03,WY1-.02,-.55,-.47);cur(XC1-.065,XC1-.045,WY0+.03,WY1-.02,.47,.55);
 gl(.6,RW1-RW0,XB0+.017,(RW0+RW1)/2,0,PI/2);[[RW0,RW0+.024],[RW1-.024,RW1]].forEach(q=>cb(XB0-.008,XB0+.045,q[0]-.012,q[1],-.312,.312,frW));[-.3,.3].forEach(z=>cb(XB0-.008,XB0+.045,RW0,RW1,z-.012,z+.012,frW));
 /* banco traseiro de tecido, visto pelas janelas */
 cb(XB0+.04,XB0+.18,.86,1.8,-.56,.56,cloth);put(new T.CylinderGeometry(.055,.055,1.12,12),cloth,XB0+.12,1.8,0,PI/2,0,0);cb(XB0+.18,XB0+.62,.84,.98,-.56,.56,cloth);
 /* porta articulada atrás (frisos pretos na parte vermelha), maçaneta perto da borda da frente, dobradiças atrás */
 const gap=(x,y0,y1,s)=>sheet(1,6,(u,v)=>{const y=y0+(y1-y0)*v;return [x-.005+.01*u,y,s*(wL(y)+.002)];},ebon);
 [-1,1].forEach(s=>{gap(-1.18,.66,BELT,s);gap(-.32,.66,BELT,s);sheet(10,1,(u,v)=>{const x=-1.18+.86*u,y=.66+.01*v;return [x,y,s*(wL(y)+.002)];},ebon);
  put(new T.BoxGeometry(.1,.018,.02),brs,-.4,1.3,s*(wL(1.3)+.018));put(new T.CylinderGeometry(.012,.012,.04,8),brs,-.36,1.3,s*(wL(1.3)+.008),PI/2,0,0);
  [.86,1.28].forEach(y=>put(new T.CylinderGeometry(.013,.013,.07,8),brs,-1.18,y,s*(wL(y)+.006)));});
 /* ---- compartimento do motorista, aberto ---- */
 const sp=new T.Shape();sp.moveTo(XC1,SILL);sp.lineTo(.60,SILL);sp.lineTo(.60,1.38);sp.quadraticCurveTo(.42,1.24,.22,1.2);sp.quadraticCurveTo(-.12,1.19,XC1,BELT);sp.lineTo(XC1,SILL);
 const spG=new T.ExtrudeGeometry(sp,{depth:.03,bevelEnabled:true,bevelThickness:.008,bevelSize:.008,bevelSegments:2,curveSegments:10});
 put(spG,red,0,0,.64);put(spG,red,0,0,-.67);
 /* porta baixa do motorista a bombordo (o lado de boreste fica para o estepe) */
 [[-.02,.66,1.17],[.5,.66,1.33]].forEach(q=>cb(q[0]-.005,q[0]+.005,q[1],q[2],-.684,-.678,ebon));cb(-.02,.5,.66,.67,-.684,-.678,ebon);put(new T.BoxGeometry(.08,.016,.018),brs,.42,1.08,-.69);
 cb(XC1,.6,.62,.66,-.62,.62,chs);cb(.58,.62,.66,1.38,-.62,.62,walnut);[-.25,.15].forEach(z=>put(new T.CylinderGeometry(.034,.034,.03,14),brs,.575,1.14,z,0,0,PI/2));
 cb(-.22,.24,.82,.95,-.6,.6,lth);put(new T.BoxGeometry(.12,.56,1.2),lth,-.19,1.18,0,0,0,.1);
 /* volante à direita, coluna inclinada; alavancas de câmbio e de freio ao lado do motorista */
 {const A=V(.52,.74,.3),B=V(.17,1.3,.3),d=B.clone().sub(A).normalize();rod([A.x,A.y,A.z],[B.x,B.y,B.z],.022,chs);const sw=G();sw.position.copy(B);sw.quaternion.setFromUnitVectors(V(0,0,1),d);car.add(sw);
  sw.add(new T.Mesh(new T.TorusGeometry(.2,.016,8,32),walnut));for(let i=0;i<4;i++){const o=new T.Mesh(new T.BoxGeometry(.012,.19,.01),brs);const a=i*PI/2+PI/4;o.position.set(Math.cos(a)*.1,Math.sin(a)*.1,0);o.rotation.z=a-PI/2;sw.add(o);}
  const hb=new T.Mesh(new T.CylinderGeometry(.035,.035,.03,14),brs);hb.rotation.x=PI/2;sw.add(hb);}
 [[.18,1.2],[.3,1.14]].forEach(q=>{rod([q[0]+.08,.66,.56],[q[0],q[1],.56],.01,chs);put(new T.SphereGeometry(.022,10,8),brs,q[0],q[1],.56);});
 /* para-brisa de latão em duas folhas, com escoras */
 [-1,1].forEach(s=>{rod([.62,1.38,s*.6],[.62,2.06,s*.6],.016,brs);rod([.62,1.72,s*.6],[.8,1.4,s*.56],.009,brs);});
 [1.41,1.73,2.05].forEach(y=>rod([.62,y,-.6],[.62,y,.6],.014,brs));gl(1.17,.32,.62,1.57,0,PI/2);gl(1.17,.32,.62,1.89,0,PI/2);
 /* lanternas de carruagem nos cantos da frente da cabine */
 [-1,1].forEach(s=>{const z=s*.715,LY=1.78;cb(XC1-.02,XC1+.01,LY,LY+.04,s*.67,z,brs);cb(XC1-.04,XC1+.05,LY+.02,LY+.18,z-.045,z+.045,brs);put(new T.PlaneGeometry(.07,.13),glass,XC1+.052,LY+.1,z,0,PI/2,0);
  put(new T.ConeGeometry(.068,.07,4),brs,XC1+.005,LY+.215,z,0,PI/4,0);put(new T.CylinderGeometry(.012,.016,.05,8),ebon,XC1+.005,LY+.27,z);put(new T.SphereGeometry(.025,10,8),lens,XC1+.03,LY+.1,z);});
 /* ---- capô em rampa ("pá de carvão") e radiadores dos lados, atrás do motor ---- */
 const sect=(x,hw,top,v)=>{/* v em [0,1]: de baixo a bombordo, por cima, até baixo a boreste */const sh=top-.14;
  if(v<.18){const t=v/.18;return [x,SILL+(sh-SILL)*t,-hw];}if(v>.82){const t=(1-v)/.18;return [x,SILL+(sh-SILL)*t,hw];}
  const b=(v-.18)/.64*PI,cb_=Math.cos(PI-b),sb=Math.sin(PI-b);return [x,sh+(top-sh)*Math.pow(Math.abs(sb),.5),hw*Math.sign(cb_)*Math.pow(Math.abs(cb_),.5)];};
 const XS=.6,XR0=.92,XN=2.02;
 sheet(8,24,(u,v)=>{const x=XS+(XR0-XS)*u,hw=.44+.2*Math.pow(1-u,2);return sect(x,hw,1.4,v);},red);   /* curva do painel para o capô */
 sheet(32,24,(t,v)=>{const n=t*32,ph=n>22?(n-22)/10*PI/2:0,u=n<=22?n/22*.85:.85+.15*Math.sin(ph),k=Math.cos(ph),x=XR0+(XN-XR0)*u,hw=.44-.13*u,top=1.4-.32*u,p=sect(x,hw,top,v);return [x,p[1],p[2]*Math.max(k,0)];},red);
 [-1,1].forEach(s=>{const th=Math.atan(.13/1.1),z=s*(.44-.13*(.18/1.1)+.008);put(new T.PlaneGeometry(.3,.36),gill,1.1,1.02,z,0,s>0?th:PI-th,0);
  [[.95,1.25,1.195,1.21],[.95,1.25,.83,.845]].forEach(q=>cb(q[0],q[1],q[2],q[3],z-.02,z+.02,brs));[.95,1.25].forEach(x=>cb(x-.008,x+.008,.83,1.21,z-.02,z+.02,brs));
  /* friso de latão ao longo do ombro do capô */
  const pts=[];for(let i=0;i<=12;i++){const u=i/12,x=XR0-.3+(1.85-XR0+.3)*u,uu=Math.max(0,(x-XR0)/(XN-XR0)),hw=x<XR0?.44+.2*Math.pow(1-(x-XS)/(XR0-XS),2):.44-.13*uu,top=x<XR0?1.4:1.4-.32*uu;pts.push(V(x,top-.13,s*(hw-.005)));}
  car.add(new T.Mesh(new T.TubeGeometry(new T.CatmullRomCurve3(pts),40,.011,6,false),brs));});
 put(new T.CylinderGeometry(.045,.05,.05,16),brs,.8,1.425,0);
 /* buzina de latão (trombeta) a bombordo, ao lado do capô, com o tubo vindo do painel */
 car.add(new T.Mesh(new T.TubeGeometry(new T.CatmullRomCurve3([V(.6,1.33,-.62),V(.7,1.15,-.6),V(.82,1.0,-.52),V(1.0,.96,-.48),V(1.3,.96,-.47)]),28,.012,6,false),brs));
 put(new T.CylinderGeometry(.055,.012,.15,16),brs,1.37,.96,-.47,0,0,-PI/2);
 cb(.62,2.04,.595,.62,-.6,-.3,chs);cb(.62,2.04,.595,.62,.3,.6,chs);
 /* faróis grandes de latão, à frente, sobre suportes */
 [-1,1].forEach(s=>{const z=s*.47,hl=G();hl.position.set(2.0,1.03,z);car.add(hl);const bd=new T.Mesh(new T.CylinderGeometry(.13,.13,.17,24),brs);bd.rotation.z=PI/2;hl.add(bd);
  const bk=new T.Mesh(new T.SphereGeometry(.13,20,10,0,PI*2,0,PI/2),brs);bk.rotation.z=PI/2;bk.scale.set(1,.45,1);bk.position.x=-.085;hl.add(bk);
  const rim=new T.Mesh(new T.TorusGeometry(.125,.014,8,28),brs);rim.rotation.y=PI/2;rim.position.x=.088;hl.add(rim);const ln=new T.Mesh(new T.CircleGeometry(.118,28),lens);ln.rotation.y=PI/2;ln.position.x=.09;hl.add(ln);
  const rf=new T.Mesh(new T.CircleGeometry(.07,20),std(0xd8d8d6,.28,.5));rf.rotation.y=PI/2;rf.position.x=.092;hl.add(rf);rod([2.0,.9,z],[1.98,.62,s*.42],.014,chs);rod([2.0,.9,z],[2.0,.9,s*.32],.012,chs);});
 /* ---- chassi, eixos, molas, cárter, câmbio, transmissão e escapamento ---- */
 [-1,1].forEach(s=>{cb(-2.15,1.95,.5,.62,s*.37,s*.43,chs);rod([1.95,.56,s*.4],[2.14,.46,s*.4],.03,chs);[[1.1,2.0,1.55],[-2.0,-.9,-1.45]].forEach(q=>[0,.025,.05].forEach((e,i)=>cb(q[0]+i*.08,q[1]-i*.08,.465-e,.49-e,s*.37,s*.43,chs)));});
 cb(2.06,2.13,.44,.54,-.43,.43,chs);cb(-2.2,-2.12,.5,.6,-.43,.43,chs);cb(1.53,1.57,.39,.47,-.68,.68,chs);rod([-1.45,.445,-.7],[-1.45,.445,.7],.04,chs);
 put(new T.SphereGeometry(.14,16,12),chs,-1.45,.445,0).scale.set(1,.85,.8);cb(.95,1.85,.46,.62,-.26,.26,chs);cb(.2,.62,.42,.6,-.15,.15,chs);rod([.2,.5,0],[-1.32,.45,0],.035,chs);
 rod([.9,.46,.3],[-.7,.42,.3],.035,chs);put(new T.CylinderGeometry(.08,.08,.7,14),chs,-1.05,.42,.3,0,0,PI/2);
 put(new T.CylinderGeometry(.012,.012,.16,8),chs,2.16,.5,0,0,0,PI/2);rod([2.24,.5,0],[2.24,.42,.04],.01,chs);put(new T.CylinderGeometry(.016,.016,.07,8),brs,2.24,.4,.08,PI/2,0,0);
 /* ---- rodas de artilharia (raios de madeira), pneus claros e cubos de latão ---- */
 const spokeG=new T.BoxGeometry(.04,.22,.05);{const p=spokeG.attributes.position;for(let i=0;i<p.count;i++)if(p.getY(i)<0){p.setX(i,p.getX(i)*1.6);p.setZ(i,p.getZ(i)*1.25);}spokeG.computeVertexNormals();}
 const tyreG=new T.TorusGeometry(.385,.06,12,40),felG=new T.TorusGeometry(.316,.024,8,40),hubG=new T.CylinderGeometry(.1,.1,.08,20),capG=new T.CylinderGeometry(.05,.058,.08,16),capT=new T.CylinderGeometry(.032,.042,.03,16);
 const wheel=(x,y,z,s,spare)=>{const w=G();w.position.set(x,y,z);car.add(w);w.add(new T.Mesh(tyreG,tyre));w.add(new T.Mesh(felG,wdW));
  for(let i=0;i<12;i++){const a=i/12*PI*2,o=new T.Mesh(spokeG,wdW);o.position.set(Math.cos(a)*.195,Math.sin(a)*.195,0);o.rotation.z=a-PI/2;w.add(o);}
  const h=new T.Mesh(hubG,chs);h.rotation.x=PI/2;w.add(h);if(spare){const n=new T.Mesh(new T.CylinderGeometry(.04,.04,.06,6),brs);n.rotation.x=PI/2;n.position.z=s*.06;w.add(n);return w;}
  const c=new T.Mesh(capG,brs);c.rotation.x=PI/2;c.position.z=s*.07;w.add(c);const c2=new T.Mesh(capT,brs);c2.rotation.x=PI/2;c2.position.z=s*.125;w.add(c2);return w;};
 const WR=.445,TRK=.74;[[1.55,1],[1.55,-1],[-1.45,1],[-1.45,-1]].forEach(([x,s])=>wheel(x,WR,s*TRK,s));
 wheel(.2,.445+WR,.835,1,true);cb(.17,.23,.87,.91,.66,.8,chs);
 /* ---- para-lamas longos e estribos ---- */
 const wing=(pts,s)=>{const cv=new T.CatmullRomCurve3(pts.map(p=>V(p[0],p[1],0))),P=cv.getPoints(30),n=P.length-1,x0=pts[0][0],x1=pts[pts.length-1][0];
  sheet(n,7,(u,v)=>{const p=P[Math.round(u*n)],tip=Math.min(1,Math.abs(p.x-x0)/.2,Math.abs(p.x-x1)/.2),k=Math.min(v/.85,1),ex=Math.min(1,Math.abs(p.x-x1)/.3),z=.58+.32*k*(.72+.28*Math.sqrt(ex)),sk=v>.85?(v-.85)/.15:0;return [p.x,p.y+.045*Math.sin(PI*k)-.035*(1-Math.min(1,v/.12))-.12*tip*sk,s*z];},red);};
 [-1,1].forEach(s=>{wing([[.62,.445],[.78,.5],[.95,.64],[1.12,.8],[1.3,.91],[1.5,.955],[1.7,.95],[1.88,.9],[2.02,.82],[2.12,.74]],s);
  wing([[-.86,.445],[-.98,.56],[-1.12,.79],[-1.3,.92],[-1.5,.96],[-1.7,.935],[-1.88,.85],[-2.0,.75],[-2.08,.64]],s);
  cb(-.86,.62,.4,.445,s>0?.62:-.92,s>0?.92:-.62,ebon);cb(-.86,.62,.398,.447,s>0?.918:-.928,s>0?.928:-.918,brs);[-.5,.3].forEach(x=>cb(x-.02,x+.02,.445,.52,s>0?.43:-.7,s>0?.7:-.43,chs));
  cb(-.86,.62,.445,.62,s>0?.6:-.62,s>0?.62:-.6,ebon);});
 /* ---- baú preto de tampa abaulada sobre o bagageiro traseiro, com cintas, contorno e fechadura de latão ---- */
 [-1,1].forEach(s=>{cb(-2.44,-1.98,.8,.84,s*.5,s*.56,chs);rod([-2.4,.8,s*.53],[-2.16,.6,s*.4],.012,chs);});cb(-2.44,-2.4,.8,.84,-.56,.56,chs);
 const tkS=o=>{const h=new T.Shape();h.moveTo(-2.42-o,.84-o);h.lineTo(-2.0+o,.84-o);h.lineTo(-2.0+o,1.3);h.quadraticCurveTo(-2.21,1.5+2*o,-2.42-o,1.3);h.lineTo(-2.42-o,.84-o);return h;};
 const tkX=(h,d,z,m)=>{const g=new T.ExtrudeGeometry(h,{depth:d,bevelEnabled:false,curveSegments:14});g.translate(0,0,z);put(g,m,0,0,0);};
 tkX(tkS(0),1.16,-.58,std(0x0b0b0c,.42));[-.3,.3].forEach(z=>tkX(tkS(.007),.04,z-.02,brs));
 [-1,1].forEach(s=>{const h=tkS(.008);h.holes.push(tkS(-.03));tkX(h,.012,s>0?.578:-.59,brs);});
 cb(-2.425,-1.995,1.288,1.302,-.585,.585,brs);cb(-2.432,-2.418,1.17,1.27,-.045,.045,brs);
 /* tudo o que é estático vira poucas malhas, uma por material */
 {car.updateMatrixWorld(true);const inv=new T.Matrix4().copy(car.matrixWorld).invert(),by=new Map();car.traverse(o=>{if(o.isMesh)(by.get(o.material)||by.set(o.material,[]).get(o.material)).push(o);});
  const out=[];by.forEach((list,m)=>{let nv=0,ni=0;list.forEach(o=>{const ge=o.geometry;nv+=ge.attributes.position.count;ni+=ge.index?ge.index.count:ge.attributes.position.count;});
   const P=new Float32Array(nv*3),N=new Float32Array(nv*3),Uv=new Float32Array(nv*2),I=new Uint32Array(ni),v=V(),mt=new T.Matrix4(),nm=new T.Matrix3();let ov=0,oi=0;
   list.forEach(o=>{mt.multiplyMatrices(inv,o.matrixWorld);nm.getNormalMatrix(mt);const ge=o.geometry,p=ge.attributes.position,q=ge.attributes.normal,u=ge.attributes.uv;
    for(let i=0;i<p.count;i++){v.fromBufferAttribute(p,i).applyMatrix4(mt);P[(ov+i)*3]=v.x;P[(ov+i)*3+1]=v.y;P[(ov+i)*3+2]=v.z;v.fromBufferAttribute(q,i).applyMatrix3(nm).normalize();N[(ov+i)*3]=v.x;N[(ov+i)*3+1]=v.y;N[(ov+i)*3+2]=v.z;if(u){Uv[(ov+i)*2]=u.getX(i);Uv[(ov+i)*2+1]=u.getY(i);}}
    if(ge.index)for(let i=0;i<ge.index.count;i++)I[oi++]=ge.index.getX(i)+ov;else for(let i=0;i<p.count;i++)I[oi++]=i+ov;ov+=p.count;});
   const mg=new T.BufferGeometry();mg.setAttribute('position',new T.BufferAttribute(P,3));mg.setAttribute('normal',new T.BufferAttribute(N,3));mg.setAttribute('uv',new T.BufferAttribute(Uv,2));mg.setIndex(new T.BufferAttribute(I,1));mg.computeBoundingSphere();
   out.push(new T.Mesh(mg,m));});
  while(car.children.length)car.remove(car.children[0]);out.forEach(o=>car.add(o));}
 /* reflexos discretos do porão no verniz e no latão: um ambiente pequeno, gerado só na primeira vez que o carro aparece */
 {const em=[red,ebon,brs,nick,lens,glass,walnut,frW];let done=0;car.children[0].onBeforeRender=()=>{if(done)return;done=1;setTimeout(()=>{try{const e=new T.Scene(),rm=new T.Mesh(new T.BoxGeometry(14,4,9),new T.MeshBasicMaterial({color:0x2b241c,side:T.BackSide}));e.add(rm);
  [[-1.2,1.9,-2.2],[3.8,1.9,-2.6],[3.8,1.9,2.6]].forEach(q=>{const l=new T.Mesh(new T.PlaneGeometry(1.4,1.4),new T.MeshBasicMaterial({color:0xfff1d6}));l.position.set(q[0],q[1],q[2]);l.rotation.x=PI/2;e.add(l);});
  const pg=new T.PMREMGenerator(R),tx=pg.fromScene(e,.03).texture;pg.dispose();em.forEach(m=>{m.envMap=tx;m.envMapIntensity=m===brs||m===nick?1.1:m===red?.45:.7;m.needsUpdate=true;});}catch(err){}},0);};}
 /* engradado de madeira: base com patins, tábuas e calços; sem paredes nem teto, para o carro ser visto de todos os lados */
 const cr=G();cr.position.set(CX,FY,CZ);hg.add(cr);const pine=new T.MeshStandardMaterial({map:stencil(['W. E. CARTER','1 CASE AUTO  -  NEW YORK'],'#a8814f'),roughness:.85}),pineP=M(0x9a7650,{roughness:.85}),CL=4.95,CW=2.1,CH=2.6;
 [-1,1].forEach(s=>bx3(-CL/2,CL/2,0,.16,s*(CW/2-.12)-.08,s*(CW/2-.12)+.08,pineP,cr));bx3(-CL/2,CL/2,.16,.2,-CW/2,CW/2,pineP,cr);
 for(let x=-CL/2+.2;x<CL/2;x+=.62)bx3(x-.05,x+.05,0,.16,-CW/2+.02,CW/2-.02,pineP,cr);
 /* calços de madeira diante e atrás das rodas (nada em volta: o carro pode ser visto de todos os lados) */
 [1.55,-1.45].forEach(wx=>[-1,1].forEach(s=>[-1,1].forEach(e=>{const w=new T.Mesh(new T.CylinderGeometry(.09,.09,.24,3),pineP);w.rotation.x=PI/2;w.position.set(wx+.1+e*.4,.24,s*.74);cr.add(w);})));
 bx3(-CL/2,CL/2,.02,.15,-CW/2-.012,-CW/2,pine,cr);
 /* tábuas retiradas, encostadas ao lado */
 for(let i=0;i<6;i++){const b=new T.Mesh(new T.BoxGeometry(1.15,.03,.28),pineP);b.position.set(94.6+(i%2)*.04,FY+.1+i*.035,3.0+(i%3)*.3);b.rotation.y=(i%2)*.05;hg.add(b);}
 blk.push([CX-CL/2-.1,CX+CL/2+.1,CZ-CW/2-.1,CZ+CW/2+.1],[93.9,95.3,2.75,3.8]);
 /* o carro e o engradado abrem a ficha do Renault */
 const fake={o:hg,id:'renault',clip:false,shell:false,layer:'maq',ex:V(0,0,0),base:V(0,0,0)};
 [car,cr].forEach(g=>g.traverse(o=>{if(o.isMesh){o.userData.it=fake;o.userData.pid='renault';o.userData.real=o.material;meshes.push(o);}}));
 /* caminhada: piso dos dois lados do túnel; carga bloqueia */
 W.surf.push([X0+.4,X1-.4,-12,12,({x,z})=>Math.abs(z)>TUN+.2&&Math.abs(z)<hw(x,FY+.4)-.45?FY+.05:NaN]);
 (W.surf.blk=W.surf.blk||[]).push(...blk,POC.blk=[0,0,0,0]);for(let x=X0+2.3;x<X1-1;x+=3.64)[-1,1].forEach(s=>{if((x>XH0-.3&&x<XH1+.3)||(s>0&&x<89))return;W.surf.blk.push([x-.15,x+.15,s*2.3-.15,s*2.3+.15]);});
 W.spots=W.spots||{};W.spots.porao2=[[83.2,FY+.05,1.65],-PI/2+.35];W.spots.renault=[[CX+3.4,FY+.05,1.45],2.16];
 /* porta de acesso do museu entre o túnel e o porão (x 88,1, boreste): chapa de aço com reforços, travas e dobradiças, no padrão das portas
    estanques de dobradiça do navio. As fontes não registram porta neste ponto: é um acesso de visita, dito na ficha do porão */
 {const DX=88.1,Z0=.95,fg=CMD.fog.g,stl=M(0x7f827c,{metalness:.35,roughness:.55}),stD=M(0x5a5e5c,{metalness:.45,roughness:.5});
  [[87.6,87.67],[88.53,88.6]].forEach(q=>bx3(q[0],q[1],FY,FY+1.92,Z0-.03,Z0+.09,stD,fg));bx3(87.6,88.6,FY+1.85,FY+1.92,Z0-.03,Z0+.09,stD,fg);bx3(87.67,88.53,FY,FY+.05,Z0-.02,Z0+.08,stD,fg);
  const hp=G();hp.position.set(87.68,FY+.05,Z0+.07);fg.add(hp);bx3(0,.84,0,1.79,-.02,.02,stl,hp);
  [[.03,.81,.04,.1],[.03,.81,1.69,1.75],[.03,.09,.04,1.75],[.75,.81,.04,1.75],[.09,.75,.87,.93]].forEach(q=>[-1,1].forEach(f=>bx3(q[0],q[1],q[2],q[3],f*.02,f*.034,stD,hp)));
  [.3,.9,1.5].forEach(y=>[-1,1].forEach(f=>{const b=new T.Mesh(new T.CylinderGeometry(.022,.022,.03,10),mBrass);b.rotation.x=PI/2;b.position.set(.78,y,f*.045);hp.add(b);const l=bx3(.66,.8,y-.014,y+.014,f*.05,f*.068,mBrass,hp);l.rotation.z=.35;}));
  [.35,1.45].forEach(y=>{const c=new T.Mesh(new T.CylinderGeometry(.02,.02,.16,8),stD);c.position.set(-.005,y,0);hp.add(c);});
  const sy=FY+.05,blkD=[0,0,0,0];W.surf.push([87.8,88.4,.6,1.6,sy]);W.surf.blk.push(blkD);CMD.holdDoor={h:hp,a:0,blk:blkD,x:DX,z:1.0};}
 prFinish(hg,[[paint,'steel'],[frameM,'paint'],[woodD,'wood'],[batten,'grain']]);
 CMD.hold={g:hg,L:L,car:car,crate:cr};})();
/* buzina do Renault: toca a gravação assets/audio/ship/buzina-renault.mp3 (carHorn). Se o arquivo não carregar, vale a versão sintetizada abaixo, uma buzina de pera: a pera de borracha sopra uma palheta de latão e a trompa dá o timbre. A palheta é uma onda própria, rica em
   harmônicos ímpares e pares; três ressonâncias fixas fazem a trompa; o sopro entra um instante antes e o tom cai quando a pera esvazia. Dois toques: curto e longo */
let _hornT=0;function carHornAt(a,dst,t0){const N=26,re=new Float32Array(N),im=new Float32Array(N);for(let k=1;k<N;k++)im[k]=(k%2?1:.72)*Math.pow(k,-.82)*(k>14?.55:1);const reed=a.createPeriodicWave(re,im);
 const bus=a.createGain(),hp=a.createBiquadFilter(),cp=a.createDynamicsCompressor();bus.gain.value=.5;hp.type='highpass';hp.frequency.value=170;cp.threshold.value=-16;cp.ratio.value=5;cp.attack.value=.004;cp.release.value=.12;bus.connect(hp);hp.connect(cp);cp.connect(dst);
 const nb=a.createBuffer(1,Math.floor(a.sampleRate*.7),a.sampleRate),nd=nb.getChannelData(0);for(let i=0;i<nd.length;i++)nd[i]=Math.random()*2-1;
 [[0,.17,1],[.27,.46,1.03]].forEach(([d,L,k])=>{const t=t0+d,e=a.createGain(),f0=208*k;e.gain.setValueAtTime(.0001,t);e.gain.linearRampToValueAtTime(.9,t+.022);e.gain.linearRampToValueAtTime(.72,t+L*.55);e.gain.linearRampToValueAtTime(.34,t+L*.9);e.gain.linearRampToValueAtTime(.0001,t+L+.05);
  /* a trompa: ressonâncias em paralelo */[[430,5,1],[980,6,.95],[1720,7,.5],[2900,5,.18]].forEach(([fr,q,v])=>{const b=a.createBiquadFilter(),g=a.createGain();b.type='bandpass';b.frequency.value=fr;b.Q.value=q;g.gain.value=v*1.5;e.connect(b);b.connect(g);g.connect(bus);});const dr=a.createGain();dr.gain.value=.1;e.connect(dr);dr.connect(bus);
  [[1,.62,0],[1.006,.34,.3]].forEach(([m,v,p])=>{const o=a.createOscillator(),g=a.createGain();o.setPeriodicWave(reed);g.gain.value=v;const F=o.frequency;F.setValueAtTime(f0*m*.86,t);F.linearRampToValueAtTime(f0*m*1.04,t+.035);F.linearRampToValueAtTime(f0*m,t+.09);F.setValueAtTime(f0*m,t+L*.6);F.linearRampToValueAtTime(f0*m*.88,t+L+.05);o.connect(g);g.connect(e);o.start(t);o.stop(t+L+.08);});
  /* sopro da pera */const n=a.createBufferSource(),nf=a.createBiquadFilter(),ng=a.createGain();n.buffer=nb;nf.type='bandpass';nf.frequency.value=1500;nf.Q.value=.7;ng.gain.setValueAtTime(.0001,t-.015);ng.gain.linearRampToValueAtTime(.09,t+.01);ng.gain.linearRampToValueAtTime(.022,t+.08);ng.gain.linearRampToValueAtTime(.0001,t+L+.1);n.connect(nf);nf.connect(ng);ng.connect(bus);n.start(Math.max(0,t-.015));n.stop(t+L+.12);});}
function carHorn(){if(!S.snd)return;const a=ac();if(!a)return;const n=performance.now();if(n-_hornT<900)return;_hornT=n;const f=()=>carHornAt(a,out(),a.currentTime+.03);sndLoad('carro','assets/audio/ship/buzina-renault.mp3');if(SND.carro)SND.carro.fb=f;if(!sndPlay('carro',.5,2))f();}
/* ===== alojamento dos foguistas no convés D, a vante das escadas em espiral =====
   Relatório britânico de 1912: no convés D, a vante, ficavam os alojamentos de 108 foguistas, com os lavatórios a ré, dos lados,
   e as escadas em espiral logo a ré dos alojamentos; o tronco da escotilha nº 1 atravessava esses alojamentos (às 0h00 a água subia
   por ele). Aqui: um compartimento com beliches de ferro de dois níveis, armários, o tronco da escotilha fechado no meio, vigias no
   costado, canos de aquecimento e lâmpadas em gaiola. A porta de madeira entre o patamar das escadas e o alojamento abre com toque.
   Divisões internas, número de beliches mostrados (parte dos 108), acabamentos e a parede de vante (x 116, além dela a área fica
   fechada) são reconstrução aproximada. */
(function(){if(!GL||!WALK.caldeiras||!CMD.fog||!CMD.fog.geo)return;
 const W=WALK.caldeiras,{CX,TOP}=CMD.fog.geo,XA=CX+2.7,XF=116,YC=TOP+2.45,ag=G();root.add(ag);ag.visible=false;
 const hw=x=>Math.max(2.5,hb(x,TOP+1)-.16);
 const paint=M(0xd2ccbc,{roughness:.86,side:DS}),paintL=M(0xbfb8a6,{roughness:.84}),iron=M(0x2c2f33,{metalness:.55,roughness:.45}),
  floorM=M(0x4a2c20,{roughness:.8,side:DS}),bulb=new T.MeshStandardMaterial({color:0xfff4dc,emissive:0xffe2a8,emissiveIntensity:1.1,roughness:.3}),
  pipeG=M(0x8e928f,{metalness:.5,roughness:.45});
 const bx3=(x0,x1,y0,y1,z0,z1,m,p)=>{const b=new T.Mesh(new T.BoxGeometry(Math.abs(x1-x0),Math.abs(y1-y0),Math.abs(z1-z0)),m);b.position.set((x0+x1)/2,(y0+y1)/2,(z0+z1)/2);(p||ag).add(b);return b;};
 const grid=(nu,nv,f,m)=>{const P=[],I=[];for(let i=0;i<=nu;i++)for(let j=0;j<=nv;j++){const p=f(i/nu,j/nv);P.push(p[0],p[1],p[2]);}for(let i=0;i<nu;i++)for(let j=0;j<nv;j++){const a=i*(nv+1)+j,b=a+nv+1;I.push(a,b,a+1,b,b+1,a+1);}
  const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(P,3));g.setIndex(I);g.computeVertexNormals();const o=new T.Mesh(g,m);ag.add(o);return o;};
 const cage=(x,y,z)=>cageLamp(ag,x,y,z,.3,bulb,iron);
 /* piso, teto, costado e paredes de ré (com o vão da porta) e de vante */
 grid(26,10,(u,v)=>{const x=XA+(XF-XA)*u;return [x,TOP+.002,(v*2-1)*hw(x)];},floorM);
 grid(26,10,(u,v)=>{const x=XA+(XF-XA)*u;return [x,YC,(v*2-1)*hw(x)];},paint);
 [-1,1].forEach(s=>grid(26,6,(u,v)=>{const x=XA+(XF-XA)*u;return [x,TOP+(YC-TOP)*v,s*hw(x)];},paint));
 [-1,1].forEach(s=>bx3(XA,XA+.05,TOP,YC,s*2.4,s*hw(XA),paint));bx3(XF-.05,XF,TOP,YC,-hw(XF),hw(XF),paint);
 for(let x=XA+.6;x<XF;x+=.91){bx3(x-.05,x+.05,YC-.22,YC,-hw(x),hw(x),paintL);[-1,1].forEach(s=>bx3(x-.04,x+.04,TOP,YC,s*(hw(x)-.08),s*hw(x),paintL));}
 /* vigias no costado */
 const rimM=M(0xb08d4a,{metalness:.75,roughness:.3}),glassM=new T.MeshStandardMaterial({color:0x9fb8c8,emissive:0x40566a,emissiveIntensity:.5,roughness:.1});
 for(let x=XA+1.055;x<XF-.4;x+=1.82)[-1,1].forEach(s=>cmdPort(ag,x,TOP+1.55,s,hw,rimM));/* no meio do vão entre duas cavernas */
 /* tronco da escotilha nº 1, fechado, no meio do compartimento */
 const HX0=108.5,HX1=111.5,HZ=2.0;bx3(HX0,HX1,TOP,YC,-HZ,HZ,paint);for(let x=HX0+.3;x<HX1;x+=.6)[-1,1].forEach(s=>bx3(x-.03,x+.03,TOP,YC-.2,s*HZ,s*(HZ+.06),paintL));
 [-1,1].forEach(s=>bx3(HX0-.06,HX0,TOP,YC-.2,s*.3,s*(HZ-.3),paintL));
 /* beliches de ferro de dois níveis (instanciados): colunas, estrados, colchões de palha, cobertores e travesseiros */
 const bunks=[];const row=(x,z0,s)=>bunks.push([x,s*(z0+.95),s]);
 [[103.6,104.42],[106.0,106.82]].forEach(pr=>pr.forEach(x=>[-1,1].forEach(s=>{row(x,2.75,s);if(hw(x)>6.9)row(x,4.75,s);})));
 [[112.6,113.42],[114.62,115.38]].forEach(pr=>pr.forEach(x=>[-1,1].forEach(s=>{row(x,2.75,s);if(hw(x)>6.9)row(x,4.75,s);})));
 npAloj({ag,bunks,TOP,YC,XA,XF,HX0,HX1,HZ,hw,W});
 /* canos de aquecimento e lâmpadas */
 [-1,1].forEach(s=>{const p=new T.Mesh(new T.CylinderGeometry(.04,.04,XF-XA,8),pipeG);p.rotation.z=PI/2;p.position.set((XA+XF)/2,YC-.3,s*2.6);ag.add(p);});
 [[104.5,-3.5],[104.5,3.5],[107.5,0],[113,-3.5],[113,3.5],[114.8,0]].forEach(q=>cage(q[0],YC-.3,q[1]));
 const L=[];[[106,0,.5],[113,0,.45]].forEach(q=>{const l=new T.PointLight(0xffe2b0,q[2],12,1.6);l.position.set(q[0],YC-.6,q[1]);ag.add(l);L.push(l);});
 /* porta do patamar (x CX+2.67): folha simples de chapa pintada, com quadro de cantoneira e maçaneta de ferro, que abre para vante. O material não consta das fontes consultadas:
    seguimos o padrão das portas de serviço em anteparas de aço */
 const lob=CMD.fog.g;lob.children.slice().forEach(o=>{if(!o.isMesh&&!o.isGroup)return;const p=o.position;if(Math.abs(p.x-(CX+2.64))<.08&&Math.abs(p.z)<.6&&o.isMesh&&o.geometry.type==='PlaneGeometry')lob.remove(o);
  if(o.isMesh&&o.geometry.type==='BoxGeometry'&&Math.abs(p.x-(CX+2.675))<.01&&Math.abs(p.z)<.01&&o.geometry.parameters.depth>4)lob.remove(o);
  if(o.isGroup&&Math.abs(p.x-(CX+2.64))<.06&&Math.abs(p.y-(TOP+1.02))<.05)lob.remove(o);});
 [-1,1].forEach(s=>bx3(CX+2.65,CX+2.7,TOP,YC,s*.47,s*2.4,paint));bx3(CX+2.65,CX+2.7,TOP+2.08,YC,-.47,.47,paint);
 const hp=G();hp.position.set(CX+2.67,TOP,-.45);lob.add(hp);
 const stl=M(0x9c9a8c,{metalness:.12,roughness:.62}),stE=M(0x86857a,{metalness:.15,roughness:.6}),lb=(w,h,d,x,y,z,m)=>{const o=new T.Mesh(new T.BoxGeometry(w,h,d),m);o.position.set(x,y,z);hp.add(o);return o;};
 lb(.014,2.02,.9,0,1.02,.45,stl);[-1,1].forEach(s=>{const x=s*.013;lb(.012,2.02,.05,x,1.02,.025,stE);lb(.012,2.02,.05,x,1.02,.875,stE);[.035,1.02,2.005].forEach(y=>lb(.012,.05,.9,x,y,.45,stE));
  const pl=new T.Mesh(new T.CylinderGeometry(.03,.03,.012,16),iron);pl.rotation.z=PI/2;pl.position.set(s*.024,1.12,.82);hp.add(pl);const st=new T.Mesh(new T.CylinderGeometry(.01,.01,.05,8),iron);st.rotation.z=PI/2;st.position.set(s*.045,1.12,.82);hp.add(st);const hn=new T.Mesh(new T.CylinderGeometry(.011,.009,.12,10),iron);hn.rotation.x=PI/2;hn.position.set(s*.066,1.12,.765);hp.add(hn);});
 [.22,1.0,1.8].forEach(y=>{const c=new T.Mesh(new T.CylinderGeometry(.011,.011,.1,8),rimM);c.position.set(-.024,y,.005);hp.add(c);});
 CMD.aloj={g:ag,h:hp,a:0,L,blk:[CX+2.55,CX+2.8,-.5,.5,TOP-1.2,TOP+1.9],c:V(CX+2.67,TOP,0)};
 /* caminhada: vão da porta e piso do alojamento; tronco, beliches e armários bloqueiam */
 const sy=TOP+.05;W.surf.push([CX+2.4,CX+3.0,-.42,.42,sy],[XA+.05,XF-.35,-11,11,({x,z})=>Math.abs(z)<hw(x)-.35?sy:NaN]);
 /* só na altura do alojamento: sem o limite, a porta e os beliches barravam também a cozinha, no convés de cima */
 const B=W.surf.blk,aY=b=>B.push(b.concat([sy-1.2,sy+1.9]));B.push(CMD.aloj.blk);[[HX0-.15,HX1+.15,-HZ-.15,HZ+.15],[HX0-2.75,HX0,-1.88,-.95],[HX0-2.75,HX0,.95,1.88],[HX1,HX1+2.8,-1.88,-.95],[HX1,HX1+2.8,.95,1.88],[108.75,109.75,2,2.5],[110.3,111.2,-2.5,-2]].forEach(aY);
 bunks.forEach(([x,z])=>aY([x-.45,x+.45,z-1.02,z+1.02]));
 prFinish(ag,[[paint,'steel'],[paintL,'paint'],[floorM,'lino',0x755b48]]);
 W.spots.alojFog=[[CX+3.4,sy,0],-PI/2];})();
/* ===== convés C sob o castelo de proa: cozinha da tripulação e refeitórios dos marinheiros e dos foguistas =====
   Relatório britânico de 1912: sob o castelo de proa, no convés C, ficavam a cozinha da tripulação e os refeitórios dos marinheiros e dos
   foguistas. Piso no nível do convés C do modelo (o mesmo do poço de vante) e teto sob o convés do castelo. Arranjo: cozinha no meio,
   com fogão a carvão, caldeirões a vapor, mesa e pia, e passa-pratos para os dois refeitórios; foguistas a bombordo, marinheiros a boreste;
   o tronco da escotilha nº 1 sobe pelo meio. A posição exata de cada cômodo, as escadas internas e a parede de vante (x 112,5) são
   reconstrução. O mastro de proa atravessa a cozinha junto à parede de ré (posição medida no modelo): o fogão fica dividido em duas
   metades, uma de cada lado dele, e a parede de ré recua num nicho em volta do mastro (arranjo reconstruído). Fora a escada vertical
   dentro do mastro, que sobe até a gávea, não há uma escada documentada até aqui; a visita também é feita pelo menu. */
(function(){if(!GL||!WALK.caldeiras||!CMD.fog||!CMD.fog.geo)return;
 const W=WALK.caldeiras,CY=21.35,YT=24.4,XA=99.2,XF=112.5,mg=G();root.add(mg);mg.visible=false;
 const hw=x=>Math.max(2.5,hb(x,CY+1)-.16);
 const paint=M(0xd8d2c2,{roughness:.86,side:DS}),paintL=M(0xc4bca8,{roughness:.84}),iron=M(0x2a2b2d,{metalness:.5,roughness:.5}),
  lino=M(0x3a2418,{roughness:.8,side:DS}),tileM=new T.MeshStandardMaterial({map:ctex(64,64,(c,w,h)=>{c.fillStyle='#8a3a2a';c.fillRect(0,0,w,h);c.strokeStyle='#5a2418';c.lineWidth=2;for(let i=0;i<=64;i+=16){c.beginPath();c.moveTo(i,0);c.lineTo(i,64);c.moveTo(0,i);c.lineTo(64,i);c.stroke();}}),roughness:.7}),
  wood=M(0xb08a5a,{roughness:.6}),woodD=M(0x7a5a38,{roughness:.65}),tin=M(0xbfc3c6,{metalness:.7,roughness:.35}),
  bulb=new T.MeshStandardMaterial({color:0xfff4dc,emissive:0xffe2a8,emissiveIntensity:1.1,roughness:.3});
 const bx3=(x0,x1,y0,y1,z0,z1,m,p)=>{const b=new T.Mesh(new T.BoxGeometry(Math.abs(x1-x0),Math.abs(y1-y0),Math.abs(z1-z0)),m);b.position.set((x0+x1)/2,(y0+y1)/2,(z0+z1)/2);(p||mg).add(b);return b;};
 const grid=(nu,nv,f,m)=>{const P=[],U=[],I=[];for(let i=0;i<=nu;i++)for(let j=0;j<=nv;j++){const p=f(i/nu,j/nv);P.push(p[0],p[1],p[2]);U.push(p[0],p[2]);}for(let i=0;i<nu;i++)for(let j=0;j<nv;j++){const a=i*(nv+1)+j,b=a+nv+1;I.push(a,b,a+1,b,b+1,a+1);}
  const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(P,3));g.setAttribute('uv',new T.Float32BufferAttribute(U,2));g.setIndex(I);g.computeVertexNormals();const o=new T.Mesh(g,m);mg.add(o);return o;};
 const cage=(x,y,z)=>cageLamp(mg,x,y,z,.3,bulb,iron);
 /* casca: piso, teto com vaus, costado, paredes de ré e de vante */
 grid(20,10,(u,v)=>{const x=XA+(XF-XA)*u;return [x,CY+.002,(v*2-1)*hw(x)];},lino);
 grid(20,10,(u,v)=>{const x=XA+(XF-XA)*u;return [x,YT,(v*2-1)*hw(x)];},paint);
 [-1,1].forEach(s=>grid(20,6,(u,v)=>{const x=XA+(XF-XA)*u;return [x,CY+(YT-CY)*v,s*hw(x)];},paint));
 {const NZ=.62,NX=98.72;[-1,1].forEach(s=>{bx3(XA-.05,XA,CY,YT,s*NZ,s*6.0,paint);bx3(XA-.05,XA,CY,YT,s*7.0,s*hw(XA),paint);bx3(XA-.05,XA,23.72,YT,s*6.0,s*7.0,paint);[6.0,7.0].forEach(z=>bx3(XA-.08,XA+.04,CY,23.74,s*(z-.03),s*(z+.03),paintL));bx3(NX,XA,CY,YT,s*NZ,s*(NZ+.05),paint);});bx3(NX-.05,NX,CY,YT,-NZ,NZ,paint);bx3(NX,XA,CY,CY+.004,-NZ,NZ,lino);bx3(NX,XA,YT-.004,YT,-NZ,NZ,paint);}
 /* antepara de vante: a divisória entre os refeitórios e as máquinas é reconstrução nossa; as duas passagens laterais, ao lado do tronco da escotilha, também */
 bx3(XF,XF+.05,CY,YT,-2.6,2.6,paint);[-1,1].forEach(s=>{bx3(XF,XF+.05,CY,YT,s*3.55,s*hw(XF),paint);bx3(XF,XF+.05,CY+2.12,YT,s*2.6,s*3.55,paint);[2.6,3.55].forEach(z=>bx3(XF-.04,XF+.09,CY,CY+2.14,s*(z-.03),s*(z+.03),paintL));bx3(XF-.04,XF+.09,CY+2.09,CY+2.15,s*2.57,s*3.58,paintL);});
 for(let x=XA+.5;x<XF;x+=.91){if(x<100.2)[-1,1].forEach(s=>bx3(x-.06,x+.06,YT-.24,YT,s*.2,s*hw(x),paintL));else bx3(x-.06,x+.06,YT-.24,YT,-hw(x),hw(x),paintL);[-1,1].forEach(s=>bx3(x-.04,x+.04,CY,YT,s*(hw(x)-.08),s*hw(x),paintL));}
 const rimM=M(0xb08d4a,{metalness:.75,roughness:.3}),glassM=new T.MeshStandardMaterial({color:0x9fb8c8,emissive:0x40566a,emissiveIntensity:.5,roughness:.1});
 for(let x=XA+.955;x<XF-.5;x+=1.82)[-1,1].forEach(s=>cmdPort(mg,x,CY+1.6,s,hw,rimM));
 /* tronco da escotilha nº 1 (continua o do convés D) */
 const HX0=108.5,HX1=111.5,HZ=2.0;bx3(HX0,HX1,CY,YT,-HZ,HZ,paint);for(let x=HX0+.3;x<HX1;x+=.6)[-1,1].forEach(s=>bx3(x-.03,x+.03,CY,YT-.24,s*HZ,s*(HZ+.06),paintL));
 /* cozinha: paredes com passa-pratos para os refeitórios e vão para vante; piso de ladrilho */
 const GX0=XA,GX1=104.4,GZ=1.7;bx3(GX0,GX1,CY+.004,CY+.01,-GZ,GZ,tileM);
 [-1,1].forEach(s=>{bx3(GX0,GX1,CY,CY+.95,s*GZ,s*(GZ+.08),paint);bx3(GX0,GX1,CY+1.85,YT,s*GZ,s*(GZ+.08),paint);[[GX0,GX0+.6],[GX1-.5,GX1]].forEach(q=>bx3(q[0],q[1],CY+.95,CY+1.85,s*GZ,s*(GZ+.08),paint));
  bx3(GX0+.6,GX1-.5,CY+.95,CY+1.0,s*(GZ-.15),s*(GZ+.25),woodD);bx3(GX1,GX1+.08,CY,YT,s*.55,s*(GZ+.08),paint);});
 bx3(GX1,GX1+.08,CY+2.1,YT,-.55,.55,paint);
 /* fogão a carvão com chapas, portas de forno, grade de latão e coifa; o mastro de proa passa entre as duas metades (arranjo reconstruído) */
 {const R0=GX0+.05,R1=GX0+.95,tp=M(0x3a3c3e,{metalness:.6,roughness:.35}),dk=M(0x1a1a1a,{metalness:.5,roughness:.4}),hmM=M(0x6a6c6e,{metalness:.4,roughness:.5,side:DS}),flM=M(0x6a6c6e,{metalness:.4,roughness:.5});
  [-1,1].forEach(s=>{const zc=s*1.08;bx3(R0,R1,CY,CY+.85,s*.64,s*1.52,iron);bx3(R0,R1,CY+.85,CY+.9,s*.62,s*1.54,tp);
   [zc-.2,zc+.2].forEach(z=>{bx3(R1,R1+.02,CY+.2,CY+.62,z-.17,z+.17,dk);const h=new T.Mesh(new T.CylinderGeometry(.015,.015,.22,6),rimM);h.rotation.x=PI/2;h.position.set(R1+.05,CY+.56,z);mg.add(h);});
   const rl=new T.Mesh(new T.CylinderGeometry(.015,.015,.9,8),rimM);rl.rotation.x=PI/2;rl.position.set(R1+.08,CY+.8,zc);mg.add(rl);
   const hood=new T.Mesh(new T.CylinderGeometry(.22,.68,.7,4,1,true),hmM);hood.rotation.y=PI/4;hood.position.set(GX0+.55,CY+2.05,zc);mg.add(hood);bx3(GX0+.4,GX0+.7,CY+2.4,YT,zc-.15,zc+.15,flM);
   /* chapas redondas do fogão */[[.28,.2],[.62,-.18],[.28,-.2],[.62,.2]].forEach(q=>{const c=new T.Mesh(new T.CylinderGeometry(.13,.13,.008,20),dk);c.position.set(GX0+q[0],CY+.903,zc+q[1]);mg.add(c);});});}
 /* cozinha: passagem livre na linha de centro, do mastro ao vão de vante. A boreste, dois caldeirões a vapor; a bombordo, mesa de trabalho e pia.
    Peças modeladas com cor por vértice (sem textura); a disposição é reconstrução */
 {const TN=0xc9cdd0,TD=0x9aa0a4,CU=0xb8733a,IRN=0x3a3c3e,WD=0xb99462,WK=0x7a5a38,WH=0xf1eee4,BL=0x2f4a78,BRD=0xb9803f,put=(k,f)=>{const o=new T.Mesh(fnMerge(f()),fnMat());mg.add(o);return o;},
   lt=(p,n)=>new T.LatheGeometry(p.map(q=>new T.Vector2(q[0],q[1])),n||24),tor=(r,t,a)=>new T.TorusGeometry(r,t,6,18,a||PI*2),HZ_=.03;
  const kett=(x,z)=>[[lt([[0,.3],[.16,.31],[.29,.38],[.37,.52],[.39,.66],[.39,.98],[.42,.98],[.42,1.02],[.36,1.02],[.35,.6],[0,.45]],28),TD,x,CY,z],[lt([[.41,1.03],[.38,1.09],[.22,1.17],[.05,1.2],[0,1.2]],28),TN,x,CY,z],[fnC(.03,.03,.06,10),IRN,x,CY+1.23,z],[tor(.42,.014),TD,x,CY+.78,z,PI/2],
   ...[0,1,2].map(i=>[fnC(.028,.036,.42,8),IRN,x+.27*Math.cos(i*2.1+.5),CY+.21,z+.27*Math.sin(i*2.1+.5)]),[fnC(.022,.022,.2,8),CU,x,CY+.42,z-.42,PI/2],[fnC(.02,.02,.1,8),CU,x,CY+.38,z-.51],[fnB(.09,.014,.02),CU,x,CY+.47,z-.44],[fnB(.08,.05,.05),IRN,x,CY+1.03,z+.43],
   [fnC(.022,.022,1.5,8),CU,x+.3,CY+1.05,z+.42],[fnC(.022,.022,.2,8),CU,x+.3,CY+.32,z+.33,PI/2]];
  const lid=(L,i,n,id,x,y,z,s)=>{const q=G(),m=new T.Mesh(fnMerge(L.splice(i,n).map(p=>[p[0],p[1],p[2]-x,p[3]-y,p[4]-z,p[5]||0,p[6]||0,p[7]||0])),fnMat()),o=G();q.position.set(x,y,z);q.add(o);o.add(m);mg.add(q);q.userData.rot=1;if(id==='chaleira')tqKettle(mg,o,x+.3,y+.2,z);else tqLid(mg,o,id,x,y,z,s);},K1=kett(101.35,1.2),K2=kett(102.45,1.2);lid(K1,1,2,'kt1',101.35,CY+1.03,1.2,1);lid(K2,1,2,'kt2',102.45,CY+1.03,1.2,1);
  put('kt',()=>[...K1,...K2,[fnC(.026,.026,2.6,8),CU,101.9,CY+1.8-.02,1.63,0,0,PI/2]]);
  /* panelas do fogão: caçarola, caldeirão de duas alças e chaleira, com tampas */
  const pot=(x,z,r,h,c)=>[[lt([[0,0],[r*.94,0],[r,.02],[r,h],[r+.012,h+.006],[r-.008,h],[r-.012,.03],[0,.02]],22),c,x,CY+.905,z],[lt([[r+.008,0],[r*.9,.022],[r*.3,.045],[0,.05]],22),fnDark(c,1.08),x,CY+.905+h,z],[fnC(.018,.012,.03,8),IRN,x,CY+.97+h,z],...[-1,1].map(k=>[tor(.045,.009),IRN,x,CY+.905+h*.78,z+k*(r+.03),PI/2])];
  const PT=[[99.5,1.3,.15,.24,TN],[99.86,.9,.17,.2,CU],[99.48,-1.26,.17,.28,TN],[99.88,-1.3,.12,.15,CU]].map((q,i)=>{const L=pot(...q);lid(L,1,2,'pn'+i,q[0],CY+.905+q[3],q[1],.55);return L;}),CH=[
   /* chaleira de ferro */[lt([[0,0],[.13,0],[.16,.05],[.15,.12],[.09,.18],[.03,.2],[0,.23]],20),IRN,99.86,CY+.905,-.9],[fnC(.012,.024,.17,8),IRN,99.86+.18,CY+1.02,-.9,0,0,-.85],[tor(.1,.009,PI),IRN,99.86,CY+1.09,-.9]];lid(CH,0,3,'chaleira',99.86,CY+.905,-.9,1);put('pt',()=>PT.flat());tqSpot(mg,103.35,CY+1.0,-1.45,.4,.36,.4,()=>npTap(mg,[-.1,.1].map(o=>[103.35+o,CY+1.055,CY+.655,-1.46,.006]),'pia'),tqZone('mess'));
  /* mesa de trabalho a bombordo, com gavetas, tábua, pão, faca, rolo e tigelas */
  put('ms',()=>{const x=101.7,z=-1.3,L=[[fnB(1.7,.06,.7),WD,x,CY+.87,z],[fnB(1.6,.12,.6),WK,x,CY+.77,z],[fnB(1.55,.035,.55),WK,x,CY+.22,z]];[[-1,-1],[1,-1],[-1,1],[1,1]].forEach(p=>L.push([fnB(.075,.84,.075),WK,x+p[0]*.77,CY+.42,z+p[1]*.28]));
   [-.4,.4].forEach(o=>L.push([fnB(.62,.09,.012),fnDark(WK,1.15),x+o,CY+.77,z+.306],[fnC(.014,.014,.03,8),IRN,x+o,CY+.77,z+.325,PI/2]));
   L.push([fnB(.46,.022,.3),0x9a7444,x-.4,CY+.911,z+.08],[fnPad(.3,.12,.13,.05),BRD,x-.44,CY+.98,z+.05],[fnPad(.09,.115,.13,.05),fnDark(BRD,1.25),x-.24,CY+.978,z+.05],[fnB(.2,.003,.03),TN,x-.33,CY+.925,z+.19,0,.2],[fnB(.1,.016,.022),IRN,x-.18,CY+.93,z+.16,0,.2],
    [fnC(.028,.028,.3,12),WD,x+.18,CY+.93,z+.12,PI/2,0,.5],[lt([[0,0],[.07,0],[.15,.1],[.16,.105],[.145,.1],[.06,.015],[0,.015]],22),WH,x+.55,CY+.9,z-.05],[lt([[0,0],[.06,0],[.12,.08],[.13,.085],[.115,.08],[.05,.015],[0,.015]],20),WH,x+.3,CY+.9,z-.18],[tor(.158,.005),BL,x+.55,CY+1.004,z-.05,PI/2]);
   /* embaixo: saca de farinha e panelões emborcados */L.push([fnPad(.42,.3,.3,.09),0xd9cdae,x-.45,CY+.39,z],[lt([[0,.26],[.17,.26],[.19,.24],[.2,0],[.215,0]],20),TN,x+.1,CY+.24,z],[lt([[0,.2],[.13,.2],[.15,.18],[.16,0]],20),CU,x+.52,CY+.24,z]);return L;});
  /* pia de ferro esmaltado com escorredor, duas torneiras e louça lavada */
  put('pi',()=>{const x=103.35,z=-1.32,L=[[fnB(.62,.05,.62),WH,x-.02,CY+.84,z-.0]];L.length=0;[[0,-.27,.62,.05],[0,.27,.62,.05]].forEach(q=>L.push([fnB(q[2],.26,q[3]),WH,x+q[0],CY+.75,z+q[1]]));[-.285,.285].forEach(o=>L.push([fnB(.05,.26,.54),WH,x+o,CY+.75,z]));L.push([fnB(.6,.03,.56),0xdcd8cc,x,CY+.635,z]);
   [[-.25,-.22],[.25,-.22],[-.25,.22],[.25,.22]].forEach(p=>L.push([fnC(.025,.025,.62,8),IRN,x+p[0],CY+.31,z+p[1]]));L.push([fnB(.5,.03,.55),WD,x+.57,CY+.86,z,0,0,.06]);for(let i=0;i<5;i++)L.push([fnB(.5,.012,.02),WK,x+.57,CY+.882,z-.2+i*.1,0,0,.06]);
   [-.1,.1].forEach(o=>L.push(...npAt([],leiPil2(.12,.14,CU),x+o,CY+.88,z-.27),...npAt([],leiHand(CU),x+o,CY+1.05,z-.27)));L.push([fnC(.018,.018,.55,8),IRN,x,CY+.34,z]);
   for(let i=0;i<4;i++)L.push([lt([[0,0],[.075,0],[.115,.02],[.12,.022],[.11,.02],[0,.006]],18),WH,x+.45+i*.07,CY+.99,z-.05,0,0,1.3]);return L;});
  /* prateleiras na parede de vante, dos dois lados do vão, com pratos empilhados, canecas penduradas e vasilhas; conchas penduradas na barra */
  put('pr',()=>{const L=[];[-1,1].forEach(s=>{[1.35,1.72].forEach(y=>{L.push([fnB(.26,.028,1.0),WK,GX1-.14,CY+y,s*1.12]);[-.42,.42].forEach(o=>L.push([fnB(.2,.16,.02),WK,GX1-.1,CY+y-.09,s*1.12+o]));});
    [-.32,-.02].forEach(o=>{for(let i=0;i<8;i++)L.push([lt([[0,0],[.07,0],[.112,.016],[.116,.018],[.108,.016],[0,.005]],16),WH,GX1-.14,CY+1.366+i*.013,s*1.12+o]);});[.28,.4].forEach((o,i)=>L.push([lt([[0,0],[.05,0],[.055,.1],[.03,.13],[.034,.15],[0,.15]],14),i?0x8a6a3a:WH,GX1-.14,CY+1.366,s*1.12+o]));
    for(let i=0;i<5;i++){const z=s*1.12-.36+i*.18;L.push([lt([[0,0],[.038,0],[.04,.085],[.043,.087],[.036,.085],[.034,.006],[0,.006]],14),WH,GX1-.14,CY+1.736,z],[tor(.026,.005),WH,GX1-.14+.05,CY+1.78,z,0,0,0]);}
    /* barra de utensílios sobre o fogão */L.push([fnC(.01,.01,.86,8),IRN,GX0+.1,CY+1.62,s*1.08,PI/2]);[-.3,-.12,.08,.27].forEach((o,i)=>{L.push([fnB(.008,.34,.014),TN,GX0+.12,CY+1.45,s*1.08+o]);L.push(i%2?[new T.SphereGeometry(.045,12,6,0,PI*2,PI/2,PI/2),TN,GX0+.16,CY+1.3,s*1.08+o]:[fnB(.01,.12,.07),TN,GX0+.12,CY+1.24,s*1.08+o]);});});
   /* balde de carvão com pá, ao lado do fogão */L.push([lt([[0,0],[.12,0],[.16,.28],[.165,.28],[.15,.27],[.11,.02],[0,.02]],18),IRN,100.42,CY,-1.35],[new T.SphereGeometry(.14,10,5,0,PI*2,0,PI/2),0x17171a,100.42,CY+.2,-1.35],[fnC(.014,.014,.6,8),WK,100.5,CY+.45,-1.42,.2,0,-.25]);return L;});}
 /* refeitórios: foguistas a bombordo, marinheiros a boreste; mesas longas com bancos, pratos e canecas de folha */
 const ins=(geo,m,list)=>{const im=new T.InstancedMesh(geo,m,list.length),o=new T.Object3D();list.forEach((q,i)=>{o.position.set(q[0],q[1],q[2]);o.rotation.set(0,0,0);o.scale.set(q[3],q[4],q[5]);o.updateMatrix();im.setMatrixAt(i,o.matrix);});mg.add(im);return im;};
 /* louça de folha esmaltada (branca de borda azul), talheres, cestos de pão e saleiros: uma chamada de desenho por tipo */
 const lt2=(p,n)=>new T.LatheGeometry(p.map(q=>new T.Vector2(q[0],q[1])),n||20),ES=0xf1eee4,EB=0x2f4a78,
  gPl=fnMerge([[lt2([[0,.002],[.072,.002],[.086,.008],[.112,.02],[.116,.02],[.112,.014],[.08,0],[0,0]],22),ES],[new T.TorusGeometry(.115,.0032,4,24),EB,0,.02,0,PI/2],
   /* garfo, faca e colher ao lado do prato */[fnB(.012,.004,.17),0xb9bec2,-.155,.003,0],[fnB(.02,.004,.05),0xb9bec2,-.155,.004,-.085],[fnB(.015,.004,.2),0xb9bec2,.152,.003,0],[fnB(.01,.004,.12),0xb9bec2,.182,.003,.02],[new T.SphereGeometry(.018,8,5),0xb9bec2,.182,.004,-.05]]),
  gMg=fnMerge([[lt2([[0,.004],[.036,.004],[.036,.085],[.039,.088],[.042,.085],[.042,0],[0,0]],18),ES],[new T.TorusGeometry(.0405,.003,4,20),EB,0,.087,0,PI/2],[new T.TorusGeometry(.026,.0055,6,14,PI*1.15),ES,.041,.045,0,0,0,-PI*.57]]),
  gBk=fnMerge([[lt2([[0,0],[.11,0],[.15,.07],[.155,.075],[.14,.07],[.1,.01],[0,.01]],16),0xa9793f],[fnPad(.13,.07,.09,.03),0xb9803f,-.04,.06,.02,0,.4],[fnPad(.13,.07,.09,.03),0xc08a48,.045,.065,-.02,0,-.6],[fnC(.022,.028,.07,12),ES,.24,.035,0],[fnC(.012,.022,.015,10),0xb9bec2,.24,.077,0]]);
 gPl.name=gMg.name='louca';const inv=(geo,list,ry)=>{const im=new T.InstancedMesh(geo,fnMat(),list.length),m=new T.Matrix4(),q=new T.Quaternion(),u=V(0,1,0),o1=V(1,1,1);list.forEach((p,i)=>im.setMatrixAt(i,m.compose(V(p[0],p[1],p[2]),q.setFromAxisAngle(u,p[3]||0),o1)));im.frustumCulled=false;mg.add(im);if(geo.name)TQ.ship.push({o:im,ok:tqZone('mess')});};
 const unit=new T.BoxGeometry(1,1,1),tops=[],legs=[],benches=[],plates=[],mugs=[],bask=[],rails=[],blk=[];
 [-1,1].forEach(s=>{for(const zc of [3.0,5.3,7.7]){const ax0=XA+2.1,ax1=HX0-2.3;if(hw(ax1)-.9<zc+.55)continue;const z=s*zc;tops.push([(ax0+ax1)/2,CY+.74,z,ax1-ax0,.05,.78]);
   for(let x=ax0+.3;x<ax1;x+=1.8)[-.3,.3].forEach(o=>legs.push([x,CY+.36,z+o,.06,.72,.06]));
   [-.62,.62].forEach(o=>{benches.push([(ax0+ax1)/2,CY+.44,z+o,ax1-ax0-.2,.05,.3]);sitAdd(mg,(ax0+ax1)/2,CY,z+o,o>0?PI:0,ax1-ax0-.2,.465);});
   for(let x=ax0+.35;x<ax1-.2;x+=.62)[-.22,.22].forEach(o=>{plates.push([x,CY+.766,z+o,o>0?0:PI]);mugs.push([x+(o>0?.2:-.2),CY+.766,z+o*.62,(x*7+zc)%3]);});
   for(let x=ax0+.97;x<ax1-.3;x+=1.86)bask.push([x,CY+.766,z,(x+zc)%1.2]);
   /* rebordo do tampo, travessa dos pés e pés dos bancos */[-.385,.385].forEach(o=>rails.push([(ax0+ax1)/2,CY+.775,z+o,ax1-ax0,.03,.02]));rails.push([(ax0+ax1)/2,CY+.16,z,ax1-ax0-.5,.06,.05]);for(let x=ax0+.35;x<ax1;x+=1.7)[-.62,.62].forEach(o=>{legs.push([x,CY+.21,z+o,.05,.42,.24]);});
   blk.push([ax0-.05,ax1+.05,z-.85,z+.85]);}});
 prWoodInstance(ins(unit,wood,tops));ins(unit,woodD,legs);prWoodInstance(ins(unit,woodD,benches));ins(unit,woodD,rails);inv(gPl,plates);inv(gMg,mugs);inv(gBk,bask);
 [[101.5,-3.6],[101.5,3.6],[106.5,-3.8],[106.5,3.8],[106.5,0],[102.2,0]].forEach(q=>cage(q[0],YT-.3,q[1]));
 const ML=[];[[102,0,.6],[106.5,-2.6,.55],[106.5,2.6,.55]].forEach(q=>{const l=new T.PointLight(0xffe2b0,q[2],12,1.6);l.position.set(q[0],YT-.6,q[1]);mg.add(l);ML.push(l);});
 prFinish(mg,[[paint,'steel'],[paintL,'paint'],[lino,'lino',0x6c4d38],[tileM,'tile',0x994c36],[woodD,'grain']]);
 CMD.mess={g:mg,L:ML};
 /* caminhada */
 const sy=CY+.05;W.surf.push([XA+.3,XF-.35,-11,11,({x,z})=>Math.abs(z)<hw(x)-.35?sy:NaN],[XF-.5,XF+.6,2.75,3.4,sy],[XF-.5,XF+.6,-3.4,-2.75,sy]);
 /* os bloqueios do refeitório valem só na altura do refeitório: antes, o fogão e as mesas também barravam as escadas em espiral logo abaixo */
 const B=W.surf.blk;B.push(...[...blk,[HX0-.15,HX1+.15,-HZ-.15,HZ+.15],[GX0,GX0+1.1,-1.6,-.5],[GX0,GX0+1.1,.5,1.6],[GX0-.5,100.6,-.6,.6],[100.9,102.95,.72,1.7],[100.8,104.3,-1.7,-.9],[100.2,100.7,-1.6,-1.1]].map(b=>b.concat([sy-1.2,sy+3])));
 [-1,1].forEach(s=>{B.push([GX0,GX1+.1,s>0?GZ-.12:-GZ-.2,s>0?GZ+.2:-GZ+.12,sy-1.2,sy+3],[GX1-.06,GX1+.16,s>0?.5:-GZ-.1,s>0?GZ+.1:-.5,sy-1.2,sy+3]);});
 W.spots.refeitorio=[[107.3,sy,0],PI/2];W.spots.mastro=[[100.95,sy,0],-PI/2];})();
/* ===== escada vertical de ferro dentro do mastro de proa =====
   Relatório britânico de 1912: "Access to the cage was obtained by an iron vertical ladder inside of the foremast, with an opening at
   C deck and one at the lookout cage." Eixo e afinamento medidos no modelo: inclinação de 0,16 rad para ré, raio de 0,43 m no convés C
   e de 0,35 m na porta da gávea. O lado e o formato da abertura do convés C (repetem a porta da gávea), o espaçamento dos degraus e o
   piso interno são reconstrução. Com a câmera dentro do tubo, o revestimento é desenhado por último e cobre o convés do castelo e o
   forro da cozinha que cortariam o mastro; as duas aberturas continuam vazadas. */
(function(){if(!GL||!CMD.mess||!GLX.nestDoor||!WALK.caldeiras)return;
 const CY=21.35,AX=99.841,K=.1614,TH=Math.atan(K),R0=.427,TP=.005,mg=CMD.mess.g,cT=Math.cos(TH);
 const rE=h=>R0-TP*h*cT,rIn=h=>rE(h)-.018;
 const lg=G();lg.position.set(AX,CY,0);lg.rotation.z=TH;root.add(lg);lg.visible=false;root.updateMatrixWorld(true);
 const dg=GLX.nestDoor.parent;dg.updateMatrixWorld(true);const dp=lg.worldToLocal(dg.getWorldPosition(new T.Vector3()));
 const DH=1.22,DW=.44,BH0=.30/cT,BH1=1.60/cT,BW=.46,HT=dp.y+1.55;
 /* sombreamento próprio: sem luzes da cena, claro perto de quem olha e junto das aberturas, escuro no meio do tubo */
 const uD={value:new T.Vector4(dp.y+DH/2,DH/2,DW/2+.012,.15)},uB={value:new T.Vector4((BH0+BH1)/2,(BH1-BH0)/2,BW/2+.012,.15)};
 const vs='varying vec3 vL;varying vec3 vW;varying vec3 vN;void main(){vL=position;vec4 w=modelMatrix*vec4(position,1.);vW=w.xyz;vN=normalize(mat3(modelMatrix)*normal);gl_Position=projectionMatrix*viewMatrix*w;}';
 const fsS='uniform vec3 uC;uniform vec4 uD;uniform vec4 uB;uniform float uHole;varying vec3 vL;varying vec3 vW;varying vec3 vN;'+
  'float rr(vec2 p,vec2 b,float r){vec2 q=abs(p)-b+r;return length(max(q,0.))+min(max(q.x,q.y),0.)-r;}'+
  'void main(){float r=length(vL.xz),a=atan(vL.z,vL.x),s=a*r,g=1.;if(uHole>.5){if(vL.x>0.){if(rr(vec2(s,vL.y-uD.x),vec2(uD.z,uD.y),uD.w)<0.)discard;if(rr(vec2(s,vL.y-uB.x),vec2(uB.z,uB.y),uB.w)<0.)discard;}'+
  /* chapas de 1,83 m com emendas rebitadas (horizontais e nos dois lados), e manchas leves */
  'float sy=abs(fract(vL.y/1.83+.5)-.5)*1.83,sv=abs(abs(a)-1.5708)*r;g-=.3*(1.-smoothstep(.003,.009,min(sy,sv)));'+
  'g+=.2*(1.-smoothstep(.004,.008,length(vec2((fract(s/.07)-.5)*.07,abs(sy-.028)))))+.2*(1.-smoothstep(.004,.008,length(vec2((fract(vL.y/.07)-.5)*.07,abs(sv-.028)))));'+
  'g*=.9+.1*sin(vL.y*3.1+s*7.)*sin(vL.y*1.3-s*3.)-.1*smoothstep(1.5,0.,vL.y);}'+
  'vec3 V=cameraPosition-vW;float d=length(V);float ndl=abs(dot(normalize(vN),V/max(d,1e-4)));'+
  'float lit=.05+.9*exp(-d*d*.35)+.35*exp(-pow((vL.y-uD.x)*.9,2.))+.4*exp(-pow((vL.y-uB.x)*1.1,2.));'+
  'gl_FragColor=vec4(uC*g*min(lit,1.3)*(.38+.62*ndl),1.);\n#include <tonemapping_fragment>\n#include <encodings_fragment>\n}';
 const lm=(hex,side,hole)=>new T.ShaderMaterial({uniforms:{uC:{value:new T.Color(hex)},uD:uD,uB:uB,uHole:{value:hole?1:0}},vertexShader:vs,fragmentShader:fsS,side:side});
 /* revestimento interno (lado de dentro do tubo), piso de chapa no convés C e tampa acima da porta da gávea */
 const lgeo=new T.CylinderGeometry(rIn(HT),rIn(-.12),HT+.12,40,1,true);lgeo.translate(0,(HT-.12)/2,0);
 const liner=new T.Mesh(lgeo,lm(0x29231d,T.BackSide,true));liner.renderOrder=-2;lg.add(liner);
 const pl=new T.CircleGeometry(rIn(.05),40);pl.rotateX(-PI/2);pl.translate(0,.05,0);const plate=new T.Mesh(pl,lm(0x26221e,T.DoubleSide,false));plate.renderOrder=-2;lg.add(plate);
 const cp=new T.CircleGeometry(rIn(HT),40);cp.rotateX(PI/2);cp.translate(0,HT,0);const cap=new T.Mesh(cp,lm(0x1c1916,T.DoubleSide,false));cap.renderOrder=-2;lg.add(cap);
 /* degraus de ferro presos à parede de ré do tubo: barra redonda e dois suportes, a cada 30 cm */
 const P=[],N=[],I=[];const put=(g)=>{const p=g.attributes.position,n=g.attributes.normal,o=P.length/3;for(let i=0;i<p.count;i++){P.push(p.getX(i),p.getY(i),p.getZ(i));N.push(n.getX(i),n.getY(i),n.getZ(i));}const ix=g.index;for(let j=0;j<ix.count;j++)I.push(ix.getX(j)+o);};
 let nR=0;for(let h=.38;h<dp.y-.1;h+=.3){const ri=rIn(h),xb=-(ri-.13),zw=.165,xw=-Math.sqrt(ri*ri-zw*zw)-.004;
  const bar=new T.CylinderGeometry(.011,.011,.34,7);bar.rotateX(PI/2);bar.translate(xb,h,0);put(bar);
  [-zw,zw].forEach(z=>{const L=Math.abs(xw-xb)+.012,b=new T.CylinderGeometry(.009,.009,L,6);b.rotateZ(PI/2);b.translate((xb+xw)/2,h,z);put(b);});nR++;}
 const rg=new T.BufferGeometry();rg.setAttribute('position',new T.Float32BufferAttribute(P,3));rg.setAttribute('normal',new T.Float32BufferAttribute(N,3));rg.setIndex(I);
 const rungs=new T.Mesh(rg,lm(0x8a857c,T.FrontSide,false));rungs.renderOrder=-2;lg.add(rungs);
 /* trecho do mastro dentro da cozinha (convés C ao forro), com a abertura de vante vazada e um aro em volta */
 const tg=G();tg.position.copy(lg.position);tg.rotation.copy(lg.rotation);mg.add(tg);
 const h0=-.12,h1=(24.52-CY)/cT,TL=h1-h0,rM=rE((BH0+BH1)/2);
 const am=ctex(1024,512,(c,w,h)=>{c.fillStyle='#fff';c.fillRect(0,0,w,h);const sx=w/(2*PI*rM),sy=h/TL;c.setTransform(sx,0,0,-sy,w/2,h1*sy);
  const x0=-BW/2,x1=BW/2,y0=BH0,y1=BH1,r=.15;c.beginPath();c.moveTo(x0+r,y0);c.arcTo(x1,y0,x1,y1,r);c.arcTo(x1,y1,x0,y1,r);c.arcTo(x0,y1,x0,y0,r);c.arcTo(x0,y0,x1,y0,r);c.closePath();c.fillStyle='#000';c.fill();});
 const tgeo=new T.CylinderGeometry(rE(h1),rE(h0),TL,48,1,true,-PI/2,2*PI);tgeo.translate(0,(h0+h1)/2,0);
 const trunk=new T.Mesh(tgeo,new T.MeshStandardMaterial({color:0xcfc8b6,roughness:.8,alphaMap:am,alphaTest:.5}));tg.add(trunk);
 const wrap=(w,h,r)=>{const g=new T.PlaneGeometry(w,h,24,2),p=g.attributes.position;for(let i=0;i<p.count;i++){const x=p.getX(i),y=p.getY(i),f=-x/r;p.setXYZ(i,r*Math.cos(f),y+h/2,r*Math.sin(f));}g.computeVertexNormals();return g;};
 const fm=ctex(256,512,(c,w,h)=>{const rp=(x,y,ww,hh,r)=>{c.beginPath();c.moveTo(x+r,y);c.arcTo(x+ww,y,x+ww,y+hh,r);c.arcTo(x+ww,y+hh,x,y+hh,r);c.arcTo(x,y+hh,x,y,r);c.arcTo(x,y,x+ww,y,r);c.closePath();};
  c.fillStyle='#000';c.fillRect(0,0,w,h);const k=w/(BW+.1);c.fillStyle='#fff';rp(1,1,w-2,h-2,.2*k);c.fill();c.fillStyle='#000';rp(.05*k,.05*k*(h/w)*((BW+.1)/(BH1-BH0+.1)),w-.1*k,h-.1*k*(h/w)*((BW+.1)/(BH1-BH0+.1)),.15*k);c.fill();});
 const frame=new T.Mesh(wrap(BW+.1,BH1-BH0+.1,rM+.012),new T.MeshStandardMaterial({color:0xb9b1a0,roughness:.7,alphaMap:fm,alphaTest:.5,side:DS}));frame.position.y=BH0-.05;tg.add(frame);
 /* toque no mastro ou na abertura: sobe à gávea */
 const fake={o:mg,id:'escadaMastro',clip:false,shell:false,layer:'maq',ex:V(0,0,0),base:V(0,0,0)};
 [trunk,frame].forEach(o=>{o.userData.it=fake;o.userData.pid='escadaMastro';o.userData.real=o.material;meshes.push(o);});
 CMD.lad={g:lg,liner:liner,ins:[plate,cap,rungs],rIn:rIn,inside:false,n:nR};})();
/* ===== máquinas do molinete sob o castelo de proa (convés C, a vante dos refeitórios) =====
   No convés C, sob o castelo, ficavam as máquinas a vapor (Napier Brothers) que moviam molinetes e cabrestantes do convés de cima por eixos
   verticais, e o carretel do cabo de aço usado com a âncora central. As amarras passavam pelos tubos de corrente rumo aos paióis.
   Forma das máquinas, posição exata e tubulações são reconstrução; o contorno da sala segue o casco do modelo até a roda de proa. As duas
   aberturas entre os refeitórios e esta sala também: nenhuma planta consultada mostra como se passava de um lado ao outro. */
(function(){if(!GL||!WALK.caldeiras||!CMD.mess)return;
 const W=WALK.caldeiras,CY=21.35,YT=24.85,XA=112.55,XF=133.2,wg=G();root.add(wg);wg.visible=false;
 const hw=x=>Math.max(.3,hb(x,CY+1)-.16);
 const paint=M(0xd8d2c2,{roughness:.86,side:DS}),paintL=M(0xc4bca8,{roughness:.84}),green=M(0x2f3b33,{metalness:.35,roughness:.5}),iron=M(0x2a2b2d,{metalness:.5,roughness:.5}),
  steel=M(0xa9adb0,{metalness:.8,roughness:.3}),brass=M(0xc9a24e,{metalness:.85,roughness:.28}),lag=M(0xe6e1d4,{roughness:.9}),dark=M(0x4a4640,{roughness:.8,side:DS}),redM=M(0x7a2a1e,{roughness:.6}),pipeM=M(0x3a3c3e,{metalness:.4,roughness:.5,side:DS}),
  plate=new T.MeshStandardMaterial({map:plateT,metalness:.45,roughness:.55,color:0xa6aaad,side:DS}),
  bulb=new T.MeshStandardMaterial({color:0xfff4dc,emissive:0xffe2a8,emissiveIntensity:1.1,roughness:.3});
 const bx3=(x0,x1,y0,y1,z0,z1,m,p)=>{const b=new T.Mesh(new T.BoxGeometry(Math.abs(x1-x0),Math.abs(y1-y0),Math.abs(z1-z0)),m);b.position.set((x0+x1)/2,(y0+y1)/2,(z0+z1)/2);(p||wg).add(b);return b;};
 const cyl=(r,l,m,x,y,z,ax,seg)=>{const c=new T.Mesh(new T.CylinderGeometry(r,r,l,seg||16),m);c.position.set(x,y,z);if(ax==='x')c.rotation.z=PI/2;else if(ax==='z')c.rotation.x=PI/2;wg.add(c);return c;};
 const grid=(nu,nv,f,m)=>{const P=[],U=[],I=[];for(let i=0;i<=nu;i++)for(let j=0;j<=nv;j++){const p=f(i/nu,j/nv);P.push(p[0],p[1],p[2]);U.push(p[0]/1.5,p[2]/1.5);}for(let i=0;i<nu;i++)for(let j=0;j<nv;j++){const a=i*(nv+1)+j,b=a+nv+1;I.push(a,b,a+1,b,b+1,a+1);}
  const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(P,3));g.setAttribute('uv',new T.Float32BufferAttribute(U,2));g.setIndex(I);g.computeVertexNormals();const o=new T.Mesh(g,m);wg.add(o);return o;};
 const cage=(x,y,z)=>cageLamp(wg,x,y,z,.3,bulb,iron);
 /* casca: os dois costados convergem sem degrau até a roda de proa, seguindo a forma do casco do modelo */
 grid(30,8,(u,v)=>{const x=XA+(XF-XA)*u;return [x,CY+.003,(v*2-1)*hw(x)];},plate);
 grid(30,8,(u,v)=>{const x=XA+(XF-XA)*u;return [x,YT,(v*2-1)*hw(x)];},paint);
 [-1,1].forEach(s=>{grid(30,6,(u,v)=>{const x=XA+(XF-XA)*u;return [x,CY+(YT-CY)*v,s*hw(x)];},paint);
  /* trincaniz escuro no piso e faixa escura baixa no costado: as duas linhas se encontram na ponta e mostram o afunilamento */
  grid(30,1,(u,v)=>{const x=XA+(XF-XA)*u;return [x,CY+.008,s*Math.max(0,hw(x)-.34*v)];},dark);grid(30,1,(u,v)=>{const x=XA+(XF-XA)*u;return [x,CY+.62*v,s*(hw(x)-.012)];},dark);
  /* longarinas do costado */
  [1.15,2.35].forEach(h=>{const n=22;for(let i=0;i<n;i++){const a=XA+(XF-XA)*i/n,b=XA+(XF-XA)*(i+1)/n,za=hw(a)-.07,zb=hw(b)-.07,L=Math.hypot(b-a,zb-za),m=new T.Mesh(new T.BoxGeometry(L+.02,.09,.14),paintL);m.position.set((a+b)/2,CY+h,s*(za+zb)/2);m.rotation.y=-Math.atan2(s*(zb-za),b-a);wg.add(m);}});});
 bx3(XF,XF+.05,CY,YT,-hw(XF)-.05,hw(XF)+.05,paint);bx3(XA-.03,XA+.02,24.3,YT,-hw(XA),hw(XA),paint);
 /* roda de proa: barra vertical de aço onde os costados se encontram, e buçardas (chapas triangulares que amarram um bordo ao outro) */
 bx3(XF-.16,XF+.02,CY,YT,-.14,.14,iron);
 [.95,1.95,2.85].forEach(h=>{const xa=130.9;grid(6,2,(u,v)=>{const x=xa+(XF-xa)*u;return [x,CY+h,(v*2-1)*hw(x)];},paintL);grid(6,2,(u,v)=>{const x=xa+(XF-xa)*u;return [x,CY+h-.05,(v*2-1)*hw(x)];},paintL);bx3(xa-.03,xa+.03,CY+h-.12,CY+h+.03,-hw(xa),hw(xa),paintL);});
 /* cavernas e vaus: mais juntos na ponta */
 for(let x=XA+.4;x<XF-.5;x+=x<123?.91:.61){bx3(x-.05,x+.05,YT-.2,YT,-hw(x),hw(x),paintL);[-1,1].forEach(s=>bx3(x-.035,x+.035,CY,YT,s*(hw(x)-.1),s*hw(x),paintL));}
 /* fundo do poço da âncora central, que desce do convés do castelo */
 bx3(125.9,131.6,YT-.1,YT+.02,-.62,.62,iron);for(let x=126.4;x<131.6;x+=.6)[-.56,.56].forEach(z=>{const r=new T.Mesh(new T.SphereGeometry(.022,6,5),steel);r.position.set(x,YT-.1,z);wg.add(r);});
 /* máquina do molinete: dois cilindros a vapor horizontais, cruzetas em guias e virabrequim; na mesma árvore, dois parafusos sem fim
    giram as coroas dos eixos verticais, que sobem aos molinetes do convés do castelo */
 const EX=115.6;bx3(EX-1.75,EX+1.35,CY,CY+.16,-1.35,1.35,iron);bx3(EX-1.6,EX+.95,CY+.16,CY+.34,-1.15,1.15,green);
 [-1,1].forEach(s=>{const z=s*.75;cyl(.29,1.05,green,EX-.75,CY+.78,z,'x',28);cyl(.345,.05,iron,EX-1.3,CY+.78,z,'x',28);cyl(.345,.05,iron,EX-.2,CY+.78,z,'x',28);cyl(.24,.06,steel,EX-1.34,CY+.78,z,'x',24);
  for(let i=0;i<10;i++){const a=i/10*PI*2;cyl(.018,.05,steel,EX-1.345,CY+.78+Math.sin(a)*.305,z+Math.cos(a)*.305,'x',6);}
  [.25,.55,.85].forEach(k=>cyl(.3,.03,brass,EX-1.3+k*1.1,CY+.78,z,'x',28));bx3(EX-1.15,EX-.35,CY+.34,CY+.52,z-.2,z+.2,green);
  /* caixa da válvula de distribuição, com tampa aparafusada, e chegada do vapor */
  bx3(EX-1.1,EX-.4,CY+1.05,CY+1.27,z-.17,z+.17,green);bx3(EX-1.14,EX-.36,CY+1.27,CY+1.31,z-.2,z+.2,iron);for(let i=0;i<4;i++)[-.16,.16].forEach(o=>cyl(.016,.03,steel,EX-1.08+i*.22,CY+1.325,z+o,null,6));
  cyl(.05,YT-.42-(CY+1.31),lag,EX-.75,(YT-.42+CY+1.31)/2,z);cyl(.075,.05,brass,EX-.75,CY+1.36,z);
  /* guias da cruzeta */
  [.13,-.17].forEach(o=>bx3(EX-.15,EX+.72,CY+.78+o,CY+.82+o,z-.1,z+.1,steel));bx3(EX+.62,EX+.72,CY+.34,CY+.62,z-.1,z+.1,green);
  {const rg_=G();rg_.userData.rot=1;const r_=new T.Mesh(new T.CylinderGeometry(.035,.035,.8,12),steel);r_.rotation.z=PI/2;r_.position.set(EX+.1,CY+.78,z);rg_.add(r_);const h_=new T.Mesh(new T.BoxGeometry(.18,.2,.2),iron);h_.position.set(EX+.4,CY+.78,z);rg_.add(h_);const b_=new T.Mesh(new T.BoxGeometry(.72,.07,.06),steel);b_.position.set(EX+.72,CY+.83,z);rg_.add(b_);wg.add(rg_);(CMD.windR=CMD.windR||[]).push({o:rg_,p:s>0?0:PI/2});}});
 {const KG=G();KG.userData.rot=1;KG.position.set(EX+1.05,CY+.95,0);wg.add(KG);CMD.windR.push({o:KG,z:2});const kc=(r,l,m,z,n)=>{const c=new T.Mesh(new T.CylinderGeometry(r,r,l,n||28),m);c.rotation.x=PI/2;c.position.z=z;KG.add(c);};kc(.07,5,steel,0);kc(.17,.1,iron,.62);kc(.17,.1,iron,.88);kc(.17,.1,iron,-.62);kc(.17,.1,iron,-.88);
  const t=new T.Mesh(new T.TorusGeometry(.56,.06,8,34),iron);KG.add(t);for(let i=0;i<3;i++){const b=new T.Mesh(new T.BoxGeometry(1.1,.08,.06),iron);b.rotation.z=i*PI/3;KG.add(b);}kc(.12,.18,iron,0);
  /* parafusos sem fim, um para cada eixo vertical */
  [-2,2].forEach(z=>{kc(.1,.62,steel,z);const P=[];for(let i=0;i<=72;i++){const a=i/72*PI*2*5;P.push(V(Math.cos(a)*.125,Math.sin(a)*.125,z-.28+.56*i/72));}KG.add(new T.Mesh(new T.TubeGeometry(new T.CatmullRomCurve3(P),90,.026,5,false),brass));});}
 [-2.45,-1.5,1.5,2.45].forEach(z=>{bx3(EX+.9,EX+1.2,CY,CY+.86,z-.07,z+.07,green);cyl(.15,.16,iron,EX+1.05,CY+.95,z,'z',18);cyl(.035,.07,brass,EX+1.05,CY+1.13,z);});
 bx3(EX+.85,EX+2.75,CY,CY+.14,-2.75,2.75,iron);
 /* cada eixo vertical num grupo próprio, centrado nele: gira em torno de si */
 [-2,2].forEach(z=>{const g_=G();g_.userData.rot=1;g_.position.set(EX+1.98,0,z);wg.add(g_);CMD.windR.push({o:g_,y:z>0?1:-1});const c_=(r,l,m,y,n)=>{const c=new T.Mesh(new T.CylinderGeometry(r,r,l,n||16),m);c.position.y=y;g_.add(c);return c;};
  c_(.12,YT-CY-.3,steel,(CY+.3+YT)/2,20);c_(.74,.05,iron,CY+.95,40);c_(.2,.34,iron,CY+.95,20);{const r=new T.Mesh(new T.TorusGeometry(.72,.075,8,44),iron);r.rotation.x=PI/2;r.position.y=CY+.95;g_.add(r);}
  for(let i=0;i<40;i++){const a=i/40*PI*2,t=new T.Mesh(new T.BoxGeometry(.07,.17,.05),iron);t.position.set(Math.cos(a)*.79,CY+.95,Math.sin(a)*.79);t.rotation.y=-a;g_.add(t);}
  for(let i=0;i<6;i++){const a=i/6*PI*2,b=new T.Mesh(new T.CylinderGeometry(.13,.13,.07,12),plate);b.position.set(Math.cos(a)*.46,CY+.96,Math.sin(a)*.46);g_.add(b);}
  c_(.27,.09,iron,CY+2.05,6);c_(.27,.09,iron,CY+2.17,6);for(let i=0;i<6;i++){const a=i/6*PI*2,b=new T.Mesh(new T.CylinderGeometry(.025,.025,.32,8),brass);b.position.set(Math.cos(a)*.2,CY+2.11,Math.sin(a)*.2);g_.add(b);}
  /* mancais do eixo: embaixo na base e em cima, no forro */
  const L=(r,h,m,y)=>cyl(r,h,m,EX+1.98,y,z,null,20);L(.3,.3,green,CY+.29);L(.24,.1,brass,YT-.05);L(.34,.05,iron,YT-.12);});
 /* amarras: descem das coroas dos molinetes e entram no convés, rumo ao paiol. O tubo tem só os trechos de cima e de baixo (corte didático),
    para a corrente ficar à vista */
 [-1,1].forEach(s=>{const px=y=>118.6+(y-(CY+YT)/2)*-.12,tb=(ya,yb)=>{const p=new T.Mesh(new T.CylinderGeometry(.27,.27,yb-ya,20,1,true),pipeM);p.position.set(px((ya+yb)/2),(ya+yb)/2,s*2.3);p.rotation.z=.12;wg.add(p);};tb(CY-.05,CY+.42);tb(YT-.5,YT+.05);
  [[CY+.04,.42],[CY+.42,.31],[YT-.05,.42],[YT-.5,.31]].forEach(q=>{const c=new T.Mesh(new T.TorusGeometry(q[1]-.05,.045,6,24),iron);c.rotation.x=PI/2;c.position.set(px(q[0]),q[0],s*2.3);wg.add(c);});});
 /* carretel do cabo de aço da âncora central e sua maquininha */
 {const rx=121,rm=new T.MeshStandardMaterial({map:ctex(64,64,(c,w,h)=>{c.fillStyle='#6a6e70';c.fillRect(0,0,w,h);c.strokeStyle='#9aa0a2';for(let x=0;x<w;x+=3){c.beginPath();c.moveTo(x,0);c.lineTo(x+2,h);c.stroke();}}),metalness:.6,roughness:.45});
  const d=new T.Mesh(new T.CylinderGeometry(.5,.5,1.5,28),rm);d.rotation.x=PI/2;d.position.set(rx,CY+.85,0);wg.add(d);[-.8,.8].forEach(z=>{cyl(.72,.05,green,rx,CY+.85,z,'z',32);const t=new T.Mesh(new T.TorusGeometry(.72,.035,6,36),iron);t.position.set(rx,CY+.85,z);wg.add(t);
   [-1,1].forEach(k=>{const b=new T.Mesh(new T.BoxGeometry(.09,.98,.08),green);b.position.set(rx+k*.24,CY+.42,z*1.12);b.rotation.z=k*.5;wg.add(b);});});cyl(.06,2.0,steel,rx,CY+.85,0,'z');bx3(rx-.65,rx+.65,CY,CY+.07,-1.05,1.05,iron);}
 /* vapor: canos isolados no teto, válvulas com volante na haste e manômetro num pedestal */
 [-.75,.75].forEach(z=>cyl(.08,6.6,lag,XA+3.3,YT-.42,z,'x'));
 [-1,1].forEach(s=>{const x=EX-1.75,z=s*.75;cyl(.12,.22,brass,x,YT-.42,z,null,14);cyl(.016,.95,steel,x,YT-1.0,z,null,8);const vw=G();vw.position.set(x,YT-1.47,z);wg.add(vw);const h=new T.Mesh(new T.TorusGeometry(.15,.018,8,24),redM);h.rotation.x=PI/2;vw.add(h);for(let i=0;i<3;i++){const b=new T.Mesh(new T.CylinderGeometry(.009,.009,.3,6),redM);b.rotation.set(PI/2,0,i*PI/3);vw.add(b);}tqValve(vw,'y','wind','w'+s);});
 {cyl(.03,1.35,iron,EX-1.95,CY+.68,-1.45);cyl(.12,.03,iron,EX-1.95,CY+.015,-1.45);const gg=G();gg.position.set(EX-1.95,CY+1.45,-1.45);gg.rotation.y=-PI/2;const dial=new T.Mesh(new T.CylinderGeometry(.13,.13,.05,24),brass);dial.rotation.x=PI/2;gg.add(dial);
  const f=new T.Mesh(new T.CircleGeometry(.112,24),new T.MeshStandardMaterial({roughness:.6,map:ctex(128,128,(c,w,h)=>{c.fillStyle='#f2ecd8';c.fillRect(0,0,w,h);c.strokeStyle='#1c1a16';c.lineWidth=2;for(let i=0;i<=10;i++){const a=PI*.75+i/10*PI*1.5;c.beginPath();c.moveTo(64+Math.cos(a)*56,64+Math.sin(a)*56);c.lineTo(64+Math.cos(a)*(i%5?48:42),64+Math.sin(a)*(i%5?48:42));c.stroke();}c.lineWidth=4;c.beginPath();c.moveTo(64,64);c.lineTo(64+Math.cos(PI*1.55)*44,64+Math.sin(PI*1.55)*44);c.stroke();c.beginPath();c.arc(64,64,6,0,7);c.fillStyle='#1c1a16';c.fill();})}));f.position.z=.027;gg.add(f);wg.add(gg);}
 /* posto de comando entre os dois cilindros: alavanca de marcha num setor dentado (arriar, parar, içar) e volante da válvula de vapor.
    Nenhuma fonte consultada mostra os comandos desta máquina: a forma segue o arranjo comum das máquinas a vapor de convés da época */
 {const px=EX-1.52,py=CY+.34;bx3(px-.16,px+.16,py,py+.05,-.34,.34,iron);bx3(px-.05,px+.05,py+.05,py+.62,-.05,.05,green);
  const sec=new T.Mesh(new T.TorusGeometry(.34,.02,6,26,PI*.62),brass);sec.position.set(px,py+.6,.07);sec.rotation.z=PI*.19;wg.add(sec);for(let i=0;i<=8;i++){const a=PI*.19+PI*.62*i/8,t=new T.Mesh(new T.BoxGeometry(.03,.035,.03),brass);t.position.set(px+Math.cos(a)*.355,py+.6+Math.sin(a)*.355,.07);t.rotation.z=a;wg.add(t);}
  [-1,1].forEach(k=>{const a=PI/2+k*PI*.29,b=new T.Mesh(new T.CylinderGeometry(.012,.012,.36,6),brass);b.position.set(px+Math.cos(a)*.17,py+.6+Math.sin(a)*.17,.07);b.rotation.z=a-PI/2;wg.add(b);});
  cyl(.045,.2,steel,px,py+.6,.03,'z',14);
  const lv=G();lv.userData.rot=1;lv.position.set(px,py+.6,.12);wg.add(lv);const m=(g,mt,y)=>{const o=new T.Mesh(g,mt);o.position.y=y;lv.add(o);};m(new T.CylinderGeometry(.014,.02,.62,10),steel,.31);m(new T.CylinderGeometry(.024,.02,.16,12),iron,.66);m(new T.SphereGeometry(.03,12,8),iron,.75);
  cyl(.03,.42,brass,px,py+.26,-.24,null,12);cyl(.014,.2,steel,px-.1,py+.5,-.24,'x',8);cyl(.055,.12,brass,px,py+.5,-.24,'x',14);
  const vw=G();vw.userData.rot=1;vw.position.set(px-.2,py+.5,-.24);wg.add(vw);{const h=new T.Mesh(new T.TorusGeometry(.13,.014,8,26),redM);h.rotation.y=PI/2;vw.add(h);for(let i=0;i<4;i++){const b=new T.Mesh(new T.CylinderGeometry(.008,.008,.26,6),redM);b.rotation.x=i*PI/4;vw.add(b);}}
  CMD.windLv=lv;CMD.windWh=vw;}
 /* vigias: só nos lugares em que o costado do modelo mostra uma vigia neste convés */
 const rimM=M(0xb08d4a,{metalness:.75,roughness:.3});
 [[114.82,24.24],[116.73,24.4],[122.6,22.97]].forEach(q=>[-1,1].forEach(s=>cmdPort(wg,q[0],q[1],s,hw,rimM)));
 [[113.6,0],[118.9,0],[118.4,-4],[118.4,4],[124,0],[129.6,0]].forEach(q=>cage(q[0],YT-.3,q[1]));
 const l=new T.PointLight(0xffe2b0,.55,12,1.6);l.position.set(117,YT-.6,0);wg.add(l);CMD.mess.L.push(l);{const l2=new T.PointLight(0xffe2b0,.6,10,1.6);l2.position.set(127,YT-.7,0);wg.add(l2);CMD.mess.L.push(l2);}
 prFinish(wg,[[paint,'steel'],[paintL,'paint'],[plate,'plate'],[dark,'paint']]);
 fuseMeshes(wg);
 CMD.wind={g:wg,rot:CMD.windR,lev:CMD.windLv,whl:CMD.windWh};
 const sy=CY+.05;W.surf.push([XA+.3,132.1,-11,11,({x,z})=>Math.abs(z)<hw(x)-.35?sy:NaN]);
 W.surf.blk.push(...[[EX-1.8,EX+2.8,-2.85,2.85],[118.25,118.95,-2.65,-1.95],[118.25,118.95,1.95,2.65],[120.3,121.7,-1.1,1.1],[127.5,129.3,-3,-.95],[127.5,129.3,.95,3]].map(b=>b.concat([sy-1.2,sy+3])));
 W.spots.molinete=[[113.3,sy,4.6],-PI/2+.2];W.spots.escovens=[[123.4,sy,0],-PI/2];})();
/* ===== âncora central no castelo de proa =====
   The Shipbuilder (1911): âncora de 15½ t, do tipo Hall aperfeiçoado (Hingley), guardada "num poço no convés, logo acima da roda de proa" e
   movimentada por um guindaste na linha de centro (o do próprio modelo, mantido). Medidas da âncora: cerca de 5,6 m por 3,2 m (Hingley).
   O modelo trazia uma âncora de cepo com unhas em seta deitada sobre um estrado, que não corresponde ao tipo; ela é recortada aqui.
   Forma e medidas do poço, o tubo inclinado até a roda e a abertura na roda são reconstrução. */
(function(){if(!GL)return;const sup=items.find(i=>i.id==='superestrutura'),hul=items.find(i=>i.id==='casco');if(!sup)return;
 const ag=G();root.add(ag);const X0=125.95,X1=132.1,DY=25.55,FY=24.95,zw=x=>Math.max(.45,Math.min(1.75,3.15-.47*(x-127)-.5));
 /* recorte do modelo: (1) a âncora de cepo e o estrado acima do convés, sem alcançar o guarda-corpo curvo da ponta, que começa em x 132,28; (2) o convés na área do poço */
 root.updateMatrixWorld(true);const inv=new T.Matrix4().copy(root.matrixWorld).invert();
 const U={inv:{value:new T.Matrix4()},on:{value:1}};CMD.ancCut=U;
 const R1=new T.Box3(V(127.4,25.84,-3.2),V(132.25,27.2,3.2)),R2=new T.Box3(V(X0,24.3,-1.8),V(X1,25.92,1.8));
 items.filter(i=>i.id==='superestrutura'||i.id==='casco').forEach(it=>it.o.traverse(o=>{if(!o.isMesh||!o.geometry)return;const b=new T.Box3().setFromObject(o).applyMatrix4(inv);if(!b.intersectsBox(R1)&&!b.intersectsBox(R2))return;
  const m=o.material.clone(),pv=o.material.onBeforeCompile,pk=o.material.customProgramCacheKey&&o.material.customProgramCacheKey();
  m.onBeforeCompile=(sh,r)=>{if(pv)pv.call(m,sh,r);sh.uniforms.uAcInv=U.inv;sh.uniforms.uAcOn=U.on;
   if(!/vCutW/.test(sh.vertexShader))sh.vertexShader='varying vec3 vCutW;\n'+sh.vertexShader.replace('#include <worldpos_vertex>','#include <worldpos_vertex>\nvCutW=(modelMatrix*vec4(transformed,1.)).xyz;');
   sh.fragmentShader=(/varying vec3 vCutW/.test(sh.fragmentShader)?'':'varying vec3 vCutW;\n')+'uniform mat4 uAcInv;uniform float uAcOn;\n'+sh.fragmentShader.replace('void main() {','void main() {\nif(uAcOn>.5){vec3 aq=(uAcInv*vec4(vCutW,1.)).xyz;float zl=min(1.75,3.15-.47*(aq.x-127.)-.5);'+
    'if((aq.x>127.4&&aq.x<132.25&&aq.y>25.84&&aq.y<27.2&&abs(aq.z)<3.0-.47*(aq.x-127.))||(aq.x>125.95&&aq.x<132.1&&aq.y>24.3&&aq.y<25.92&&abs(aq.z)<max(.45,zl)))discard;}');};
  m.customProgramCacheKey=()=>(pk||'')+'anc';if(o.userData.real===o.material)o.userData.real=m;o.material=m;}));
 /* estrado branco da âncora antiga do modelo */
 items.filter(i=>i.id==='superestrutura').forEach(it=>it.o.traverse(o=>{if(o.isMesh&&/^M_super/.test(o.name)){const b=new T.Box3().setFromObject(o).applyMatrix4(inv);if(b.min.x>129&&b.max.x<133.5&&b.max.y<26)o.visible=false;}}));
 const tick=()=>{root.updateMatrixWorld();U.inv.value.copy(root.matrixWorld).invert();};CMD.ancTick=tick;tick();
 const paint=M(0x6a655d,{roughness:.8,side:DS}),deckM=M(0x6d5a40,{roughness:.85}),iron=M(0x2e3033,{metalness:.55,roughness:.45}),dark=new T.MeshBasicMaterial({color:0x050506});
 const strip=(f,m)=>{const P=[],I=[];const n=24;for(let k=0;k<=n;k++){const x=X0+(X1-X0)*k/n;f(x).forEach(p=>P.push(p[0],p[1],p[2]));}for(let k=0;k<n;k++){const a=k*2,b=a+2;I.push(a,b,a+1,b,b+1,a+1);}
  const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(P,3));g.setIndex(I);g.computeVertexNormals();const o=new T.Mesh(g,m);o.userData.noEdge=true;ag.add(o);return o;};
 /* poço: fundo, costados que acompanham o afinamento da proa, parede de ré e braçola de ferro na borda */
 strip(x=>[[x,FY,-zw(x)],[x,FY,zw(x)]],paint);[-1,1].forEach(sg=>strip(x=>[[x,FY,sg*zw(x)],[x,DY+.02,sg*zw(x)]],paint));
 {const b=new T.Mesh(new T.BoxGeometry(.05,DY-FY+.02,zw(X0)*2),paint);b.position.set(X0,(DY+FY)/2,0);ag.add(b);}
 [-1,1].forEach(sg=>{for(let k=0;k<12;k++){const xa=X0+(X1-X0)*k/12,xb=X0+(X1-X0)*(k+1)/12,za=sg*zw(xa),zb=sg*zw(xb);const L=Math.hypot(xb-xa,zb-za),c=new T.Mesh(new T.BoxGeometry(L+.02,.09,.07),iron);c.position.set((xa+xb)/2,DY+.045,(za+zb)/2+sg*.035);c.rotation.y=-Math.atan2(zb-za,xb-xa);ag.add(c);}});
 {const c=new T.Mesh(new T.BoxGeometry(.07,.09,zw(X0)*2+.14),iron);c.position.set(X0-.035,DY+.045,0);ag.add(c);}
 /* boca do tubo da âncora na frente do poço, descendo até a roda */
 {const p0=V(X1-.15,FY+.05,0),p1=V(133.05,24.11,0),d=p1.clone().sub(p0),L=d.length();const t=new T.Mesh(new T.CylinderGeometry(.34,.34,L,20,1,true),M(0x1e1f21,{side:DS,roughness:.6}));t.position.copy(p0).add(p1).multiplyScalar(.5);t.quaternion.setFromUnitVectors(V(0,1,0),d.normalize());ag.add(t);/* o fundo do tubo some no escuro, antes de encontrar a abertura da roda */{const f=new T.Mesh(new T.CircleGeometry(.34,20),new T.MeshBasicMaterial({color:0x000000,side:DS,fog:false}));f.position.y=L/2-.01;f.rotation.x=PI/2;t.add(f);}
  const lip=new T.Mesh(new T.TorusGeometry(.36,.05,8,24),iron);lip.position.copy(p0);lip.lookAt(p0.clone().sub(d));ag.add(lip);const hole=new T.Mesh(new T.CircleGeometry(.33,24),dark);hole.position.copy(p0).addScaledVector(d,.12);hole.lookAt(p0.clone().sub(d));ag.add(hole);}
 /* a abertura fundida da roda, por onde passava o cabo de aço desta âncora (The Shipbuilder, 1911), fica em m6o_cabos.js */
 /* âncora tipo Hall (sem cepo): haste, cabeça com as duas unhas giratórias e palmas, anete e manilha; deitada no poço, cabeça a vante */
 {const A=G();A.position.set(130.95,FY+.2,.07);A.rotation.z=-.07;A.rotation.y=.15;/* a haste passa ao lado da coluna do guindaste, que desce até o fundo do poço */ag.add(A);const am=M(0x141516,{metalness:.35,roughness:.6});
  const sh=new T.Mesh(new T.BoxGeometry(4.1,.34,.3),am);sh.position.set(-2.15,.05,0);A.add(sh);
  const cr=new T.Mesh(new T.BoxGeometry(.85,.42,1.15),am);A.add(cr);
  [-1,1].forEach(sg=>{const f=G();f.position.set(-.2,0,sg*.5);f.rotation.y=sg*.5;A.add(f);
   const fp=new T.Shape();fp.moveTo(0,-.22);fp.lineTo(-1.55,-.14);fp.lineTo(-1.95,0);fp.lineTo(-1.55,.14);fp.lineTo(0,.22);fp.lineTo(0,-.22);
   const fl=new T.Mesh(new T.ExtrudeGeometry(fp,{depth:.38,bevelEnabled:true,bevelSize:.04,bevelThickness:.04,bevelSegments:1}),am);fl.rotation.x=-PI/2;fl.position.set(0,-.12,sg>0?.0:-.0);fl.position.z=sg*.0;f.add(fl);
   const pl=new T.Mesh(new T.BoxGeometry(.5,.08,.55),am);pl.position.set(-1.0,.18,0);f.add(pl);});
  const ring=new T.Mesh(new T.TorusGeometry(.32,.07,10,24),am);ring.position.set(-4.45,.05,0);A.add(ring);
  const sk=new T.Mesh(new T.TorusGeometry(.2,.06,8,18,PI*1.3),am);sk.position.set(-4.85,.05,0);sk.rotation.z=PI/2;A.add(sk);
  A.traverse(o=>{if(o.isMesh)o.userData.noEdge=true;});}
 /* calço de madeira sob a haste, na borda de ré do poço */
 {const c=new T.Mesh(new T.BoxGeometry(.4,.35,.6),deckM);c.position.set(X0+.27,FY+.18,.84);c.rotation.y=.15;ag.add(c);}
 ag.traverse(o=>{if(o.isMesh)o.userData.noEdge=true;});CMD.ancG=ag;
 /* não cair no poço: bloqueio só na altura do castelo */
 const Wp=WALK.ponte;if(Wp&&Wp.surf){(Wp.surf.blk=Wp.surf.blk||[]).push([X0-.05,X1+.4,-1.85,1.85,24,27.5]);}
})();
/* ===== popa: sob o tombadilho (convés C) - entrada e escada da 3ª classe, sala geral (boreste), sala de fumar (bombordo)
   e, na ponta, a casa da máquina do leme =====
   Arranjo segundo o relatório britânico de 1912 e a Encyclopedia Titanica: entrada principal da 3ª classe sob o tombadilho, com a
   escada que descia até o convés G; a ré dela, a sala de fumar e a sala geral; entre essas salas e a popa, o aparelho de governo a vapor
   (dois conjuntos de máquinas verticais de três cilindros movendo, por pinhões e engrenagens cônicas, o setor de molas e a cana na madre
   do leme) e as máquinas do cabrestante de ré. As salas geral e de fumar são os cenários já existentes, encaixados no navio.
   Dimensões, posição das portas entre a entrada e as salas, acabamentos e o desenho das máquinas são reconstrução. A casa do leme não era
   área de passageiros: a visita a ela é pelo menu. */
(function(){if(!GL||!WALK.caldeiras||!CMD.mess)return;
 const W=WALK.caldeiras,CY=21.3,YT=23.75,XH0=-98.5,XH1=-103.5,XC=-101.22,ZC=4.62,XR=-114.6,XS0=-119.0,XS1=-127.0,pg=G();root.add(pg);pg.visible=false;
 const hw=x=>Math.max(2.3,hb(x,CY+1)-.16);
 const paint=M(0xd8d2c2,{roughness:.86,side:DS}),paintL=M(0xc4bca8,{roughness:.84}),pine=new T.MeshStandardMaterial({map:tx(pineT,3,1),roughness:.7,side:DS}),
  red=new T.MeshStandardMaterial({map:tx(redFlT,6,6),roughness:.7}),iron=M(0x2a2b2d,{metalness:.5,roughness:.5}),green=M(0x2f3b33,{metalness:.35,roughness:.5}),
  steel=M(0xa9adb0,{metalness:.8,roughness:.3}),brass=M(0xc9a24e,{metalness:.85,roughness:.28}),teak=M(0x7a5232,{roughness:.6}),
  plate=new T.MeshStandardMaterial({map:plateT,metalness:.45,roughness:.55,color:0xa6aaad,side:DS}),bulb=new T.MeshStandardMaterial({color:0xfff4dc,emissive:0xffe2a8,emissiveIntensity:1.1,roughness:.3});
 const bx3=(x0,x1,y0,y1,z0,z1,m,p)=>{const b=new T.Mesh(new T.BoxGeometry(Math.abs(x1-x0)||.001,Math.abs(y1-y0)||.001,Math.abs(z1-z0)||.001),m);b.position.set((x0+x1)/2,(y0+y1)/2,(z0+z1)/2);/* painéis com a mesma medida em todas as paredes, sempre no prumo */if(m===pine){const g=b.geometry,p=g.attributes.position,n=g.attributes.normal,u=g.attributes.uv;for(let i=0;i<p.count;i++)u.setXY(i,((Math.abs(n.getX(i))>.5?p.getZ(i)+b.position.z:p.getX(i)+b.position.x))/2.1,(p.getY(i)+b.position.y-CY)/(YT-CY));}(p||pg).add(b);return b;};
 const cyl=(r,l,m,x,y,z,ax,seg)=>{const c=new T.Mesh(new T.CylinderGeometry(r,r,l,seg||16),m);c.position.set(x,y,z);if(ax==='x')c.rotation.z=PI/2;else if(ax==='z')c.rotation.x=PI/2;pg.add(c);return c;};
 const grid=(xa,xb,nu,nv,f,m)=>{const P=[],U=[],I=[],wl=Math.abs(f(xa,0)[1]-f(xa,1)[1])>.5&&m===pine;for(let i=0;i<=nu;i++)for(let j=0;j<=nv;j++){const p=f(xa+(xb-xa)*i/nu,j/nv);P.push(p[0],p[1],p[2]);if(wl)U.push(p[0]/2.1,j/nv);else U.push(p[0]/1.5,(p[1]+p[2])/1.5);}for(let i=0;i<nu;i++)for(let j=0;j<nv;j++){const a=i*(nv+1)+j,b=a+nv+1;I.push(a,b,a+1,b,b+1,a+1);}
  const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(P,3));g.setAttribute('uv',new T.Float32BufferAttribute(U,2));g.setIndex(I);g.computeVertexNormals();const o=new T.Mesh(g,m);pg.add(o);return o;};
 const cage=(x,y,z)=>cageLamp(pg,x,y,z,.3,bulb,iron);
 const PL=[],light=(x,y,z,i)=>{const l=new T.PointLight(0xffe2b0,i,13,1.6);l.position.set(x,y,z);pg.add(l);CMD.mess.L.push(l);};
 /* ---- entrada da 3ª classe: costado, teto, piso de ladrilho com o poço da escada, bancos, parede de vante ---- */
 /* a antepara do tombadilho avança no meio e recua dos lados (medida no modelo): o vestíbulo acompanha esse contorno */
 const hh=x=>x>XC?ZC:hw(x);[-1,1].forEach(s=>{grid(XH1,XC,4,4,(x,v)=>[x,CY+(YT-CY)*v,s*hw(x)],pine);/* paredes laterais com os vãos das portas (m6b_acessos.js) */bx3(XC,-100.64,CY,YT,s*ZC,s*(ZC+.03),pine);bx3(-98.96,XH0,CY,YT,s*ZC,s*(ZC+.03),pine);bx3(-100.64,-98.96,CY+1.93,YT,s*ZC,s*(ZC+.03),pine);bx3(XC-.05,XC,CY,YT,s*ZC,s*hw(XC),pine);});grid(XH1,XC,4,6,(x,v)=>[x,YT,(v*2-1)*hw(x)],paint);grid(XC,XH0,4,6,(x,v)=>[x,YT,(v*2-1)*ZC],paint);
 bx3(XH0,XH0+.05,CY,YT,-ZC,ZC,pine);
 const WX0=-99.6,WX1=-102.4,WZ=1.25,hz=hw(XC);
 [-1,1].forEach(s=>{bx3(XC,XH0,CY-.04,CY,s*WZ,s*ZC,red);bx3(XH1,XC,CY-.04,CY,s*WZ,s*hz,red);});bx3(WX0,XH0,CY-.04,CY,-WZ,WZ,red);bx3(XH1,WX1,CY-.04,CY,-WZ,WZ,red);
 /* escada que desce aos conveses de baixo (até o convés G); vê-se o primeiro lance e o patamar */
 {const n=14,rise=(CY-18.65)/n,run=(WX0-WX1)/n;for(let i=0;i<n;i++){const x=WX0-run*(i+.5);bx3(x-run/2,x+run/2+.02,CY-rise*(i+1)-.04,CY-rise*(i+1),-WZ+.05,WZ-.05,teak);bx3(x+run/2+.004,x+run/2+.02,CY-rise*(i+1),CY-rise*i-.04,-WZ+.05,WZ-.05,M(0x3a3a38));}
  bx3(WX1-1.2,WX1,18.6,18.65,-WZ-.6,WZ+.6,red);[-1,1].forEach(s=>bx3(WX1-1.2,WX0,18.6,CY-.04,s*(WZ-.012),s*(WZ+.05),pine));
  /* a escada seguia para os conveses de baixo: o patamar termina num vão escuro, sem inventar porta */
  {const y0=18.652,hh_=2.02,k=pzVao(1.0,hh_);k.position.set(WX1-1.19,y0+hh_/2,0);k.rotation.y=PI/2;pg.add(k);
   [-1,1].forEach(s=>bx3(WX1-1.2,WX1-1.15,y0,y0+hh_+.08,s*.5,s*.58,teak));bx3(WX1-1.2,WX1-1.15,y0+hh_,y0+hh_+.08,-.5,.5,teak);}bx3(WX1-1.25,WX1-1.2,18.6,CY,-WZ-.6,WZ+.6,pine);bx3(WX1-1.2,WX0,18.55,18.6,-WZ-.6,WZ+.6,M(0x222222));
  /* balaustrada em volta do poço */
  {const L=[],wd=0x7a4e2c,dk=0x5c3a20,ir=0x2c2d2f,nw=(x,z)=>L.push([fnTorn('e3nw',[[.075,0],[.075,.1],[.062,.115],[.062,.135],[.05,.15],[.046,.5],[.05,.88],[.062,.9],[.062,.925],[.074,.94],[.074,.985],[.06,1.0],[.064,1.03],[.05,1.06],[.02,1.078],[0,1.08]],20),wd,x,CY,z]);
   const rail=(x0,z0,x1,z1)=>{const n=Math.max(2,Math.round(Math.hypot(x1-x0,z1-z0)/.125));L.push([hrGeo(V(x0,CY+.95,z0),V(x1,CY+.95,z1),'b'),wd]);const ax=Math.abs(x1-x0)>.1,W=Math.hypot(x1-x0,z1-z0);L.push([fnB(ax?W:.045,.09,ax?.045:W),dk,(x0+x1)/2,CY+.03,(z0+z1)/2],[fnB(ax?W:.02,.012,ax?.02:W),ir,(x0+x1)/2,CY+.905,(z0+z1)/2]);for(let k=1;k<n;k++){const x=x0+(x1-x0)*k/n,z=z0+(z1-z0)*k/n;L.push([fnC(.0105,.0105,.84,10),ir,x,CY+.485,z],[fnC(.018,.018,.014,10),ir,x,CY+.082,z]);if(k%2)L.push([fnC(.017,.017,.03,10),ir,x,CY+.52,z]);}};
   rail(WX1,-WZ,WX0,-WZ);rail(WX1,WZ,WX0,WZ);rail(WX1,-WZ,WX1,WZ);[[WX1,-WZ],[WX1,WZ],[WX0,-WZ],[WX0,WZ]].forEach(q=>nw(q[0],q[1]));
   /* testa do piso em volta do poço, corrimão de parede nos dois lados do lance, com suportes de ferro, banzo e focinhos metálicos */
   const y1=18.65,sl=Math.atan2(CY-y1,WX0-WX1),len=Math.hypot(CY-y1,WX0-WX1);[-1,1].forEach(s=>{const z=s*(WZ-.09);L.push([hrGeo(V(WX0-.05,CY+.86,z),V(WX1+.05,y1+.9,z),'b'),wd]);for(let k=0;k<4;k++){const f=(k+.5)/4,x=WX0+(WX1-WX0)*f,y=CY+(y1-CY)*f+.83;L.push([npTube([[x,y-.05,s*(WZ-.012)],[x,y-.055,s*(WZ-.06)],[x,y+.02,z]],.008,8,6),ir],[fnC(.03,.03,.008,14),ir,x,y-.05,s*(WZ-.014),PI/2]);}
    L.push([fnB(len+.1,.24,.028),wd,(WX0+WX1)/2,(CY+y1)/2+.02,s*(WZ-.022),0,0,sl],[fnB(WX0-WX1,.14,.03),dk,(WX0+WX1)/2,CY-.07,s*(WZ-.01)],[fnB(1.2,.14,.022),wd,WX1-.6,y1+.07,s*(WZ-.01)]);});L.push([fnB(.03,.14,WZ*2),dk,WX1+.01,CY-.07,0]);
   for(let k=0;k<14;k++)L.push([fnB(.034,.008,WZ*2-.12),0xa8a59a,WX0-(WX0-WX1)/14*k-.012,CY-(CY-y1)/14*(k+1)+.004,0]);rfAdd(pg,L,fnMat());}}
 /* bancos de ripas de teca, os mesmos das salas da 3ª classe, encostados e paralelos ao costado */
 [-1,1].forEach(s=>{const a=Math.atan((hw(-101.7)-hw(-103.1))/1.4),b=fnPut(pg,fnBenchGeo(1.6),-102.36,s*(hw(-102.36)-.33),s>0?PI-a:a);b.position.y=CY;});
 for(let x=XH0-.5;x>XH1;x-=.91)bx3(x-.06,x+.06,YT-.2,YT,-hh(x),hh(x),paintL);
 [[-99.1,-3],[-99.1,3],[-102.3,-6],[-102.3,6]].forEach(q=>cage(q[0],YT-.3,q[1]));light(-100.5,YT-.6,0,.5);
 /* parede de ré da entrada (lado da entrada) com os dois vãos para as salas */
 /* as duas portas ficam lado a lado, no topo da escada, como na fotografia do Olympic (RMG, BL, convés C, olhando para ré): sala geral à esquerda, sala de fumar à direita */const DZ=[[.45,1.45],[-1.45,-.45]],XW=-103.38;let zc=-hw(XW);[[-1.45,-.45],[.45,1.45]].forEach(q=>{bx3(XW-.06,XW+.06,CY,YT,zc,q[0],pine);bx3(XW-.06,XW+.06,CY+2.1,YT,q[0],q[1],pine);zc=q[1];});bx3(XW-.06,XW+.06,CY,YT,zc,hw(XW),pine);
 DZ.forEach(q=>{[q[0],q[1]].forEach(z=>bx3(XW-.14,XW+.1,CY,CY+2.15,z-.04,z+.04,teak));bx3(XW-.14,XW+.1,CY+2.08,CY+2.16,q[0]-.04,q[1]+.04,teak);
  });
 /* ---- as salas: cenários existentes encaixados (sem as portas de passagem e sem as luzes próprias) ---- */
 const place=(id,cx,cz,dz)=>{const S_=SETS[id],g=G(),od=S_.doors;DOOR_PLAIN=true;AC3GAP={E:[dz]};try{S_.build(g);}finally{DOOR_PLAIN=false;AC3GAP=null;S_.doors=od;}
  const kill=[];g.traverse(o=>{if(o.isLight)kill.push(o);else if(o.userData&&o.userData.door&&o.parent===g)kill.push(o);});kill.forEach(o=>o.parent&&o.parent.remove(o));
  const wE=g.children.find(o=>o.isMesh&&o.geometry.type==='PlaneGeometry'&&Math.abs(o.rotation.y+PI/2)<.01&&o.position.x>0);
  holeWall(g,wE?wE.position.x:0,0,dz,-PI/2,.5,0,2.1);g.position.set(cx,CY,cz);g.scale.y=(YT-CY-.05)/2.6;pg.add(g);return g;};
 const gG=place('geral3',XH1-5.5,4.5,.95-4.5),gF=place('fumar3',XH1-4.5,-4.0,-.95+4.0);/* cópias sem a luz da sala: não se desenham, porque pela porta aberta apareceriam apagadas antes de a sala verdadeira carregar */gG.visible=gF.visible=false;
 /* parede de ré das salas e corredor estreito até a casa do leme fechado (área da tripulação) */
 bx3(XR-.05,XR,CY,YT,-hw(XR),hw(XR),paint);grid(XR,XH1,8,6,(x,v)=>[x,YT-.07,(v*2-1)*hw(x)],paint);[-1,1].forEach(s=>grid(XR,XH1,8,4,(x,v)=>[x,CY+(YT-CY)*v,s*hw(x)],paint));for(let x=XH1-.5;x>XR;x-=.91)bx3(x-.06,x+.06,YT-.27,YT-.07,-hw(x),hw(x),paintL);
 /* ---- casa da máquina do leme ---- */
 [-1,1].forEach(s=>grid(XS1,XS0,8,4,(x,v)=>[x,CY+(YT-CY)*v,s*hw(x)],paint));grid(XS1,XS0,8,6,(x,v)=>[x,YT,(v*2-1)*hw(x)],paint);grid(XS1,XS0,8,6,(x,v)=>[x,CY+.003,(v*2-1)*hw(x)],plate);
 bx3(XS0,XS0+.05,CY,YT,-hw(XS0),hw(XS0),paint);bx3(XS1-.05,XS1,CY,YT,-hw(XS1),hw(XS1),paint);
 for(let x=XS0-.4;x>XS1;x-=.91)bx3(x-.06,x+.06,YT-.2,YT,-hw(x),hw(x),paintL);
 const RX=XS1+.55;/* madre do leme, setor de molas e cana */
 cyl(.32,YT-CY,steel,RX,(CY+YT)/2,0);cyl(.5,.25,iron,RX,CY+.85,0);
 {const sec=new T.Mesh(new T.CylinderGeometry(3.4,3.4,.12,40,1,false,PI/2-.62,1.24),green);sec.position.set(RX,CY+.9,0);pg.add(sec);
  const rim=new T.Mesh(new T.CylinderGeometry(3.5,3.5,.22,48,1,true,PI/2-.62,1.24),M(0x3a3c3e,{metalness:.6,roughness:.4,side:DS}));rim.position.set(RX,CY+.9,0);pg.add(rim);
  for(let a=-.6;a<=.6;a+=.04){const t=new T.Mesh(new T.BoxGeometry(.06,.22,.05),iron);t.position.set(RX+Math.cos(a)*3.55,CY+.9,Math.sin(a)*3.55);t.rotation.y=-a;pg.add(t);}
  bx3(RX,RX+3.3,CY+.98,CY+1.12,-.12,.12,steel);[-1,1].forEach(s=>{const sp=cyl(.09,1.0,steel,RX+2.2,CY+1.05,s*.55,'z');cyl(.12,.15,iron,RX+2.2,CY+1.05,s*1.1,'z');});}
 /* dois conjuntos de máquinas a vapor verticais de três cilindros (um de reserva), com pinhão engrenando no setor */
 [-1,1].forEach(s=>{const ex=RX+4.6,ez=s*2.1;bx3(ex-.7,ex+.7,CY,CY+.35,ez-.6,ez+.6,green);
  for(let k=-1;k<=1;k++){cyl(.17,.7,green,ex+k*.42,CY+1.55,ez);cyl(.19,.06,steel,ex+k*.42,CY+1.92,ez);bx3(ex+k*.42-.05,ex+k*.42+.05,CY+.35,CY+1.2,ez-.05,ez+.05,steel);}
  bx3(ex-.7,ex+.7,CY+.35,CY+1.2,ez-.35,ez-.3,green);cyl(.05,1.6,steel,ex,CY+.75,ez,'x');cyl(.3,.1,iron,ex-.85,CY+.75,ez,'x');
  cyl(.04,Math.abs(ez)-.3,steel,ex-.9,CY+.9,ez/2+s*.15,'z');cyl(.22,.18,iron,RX+3.62,CY+.9,s*.9);cyl(.05,.6,brass,ex,CY+2.2,ez);});
 /* receptor do telemotor (ligado à roda da ponte) */
 bx3(RX+6.4,RX+6.9,CY,CY+1.1,-.3,.3,green);cyl(.18,.4,brass,RX+6.65,CY+1.3,0);
 [[RX+2,-3],[RX+2,3],[RX+5.5,0]].forEach(q=>cage(q[0],YT-.3,q[1]));light(RX+4,YT-.6,0,.5);light(-109,YT-.7,4.5,.6);light(-108.5,YT-.7,-4,.6);
 CMD.popa={g:pg};
 /* caminhada: entrada (sem o poço), vãos, as duas salas; casa do leme separada */
 /* o primeiro lance da escada e o patamar do convés D são caminháveis; a escada seguia até o convés G */const yD=18.7,ramp=[WX1-.02,WX0+.06,-WZ+.16,WZ-.16,({x})=>sy-(sy-yD)*Math.max(0,Math.min(1,(WX0-x)/(WX0-WX1)))];ramp.up=1;
 const sy=CY+.05;W.surf.push(ramp,[WX1-1.0,WX1+.02,-WZ-.4,WZ+.4,yD],[XH1+.2,XH0-.05,-11.5,11.5,({x,z})=>Math.abs(z)<hh(x)-.4?sy:NaN],[XW-.5,XW+.3,.5,1.4,sy],[XW-.5,XW+.3,-1.4,-.5,sy],[XH1-10.65,XH1-.35,.35,8.65,sy],[XH1-8.65,XH1-.35,-7.65,-.35,sy],[XS1+.5,XS0-.3,-8,8,({x,z})=>Math.abs(z)<hw(x)-.4?sy:NaN]);
 W.surf.blk.push([WX1-.1,WX0+.05,-WZ-.1,-WZ+.1,sy-.6,sy+2],[WX1-.1,WX0+.05,WZ-.1,WZ+.1,sy-.6,sy+2],[WX1-.12,WX1+.02,-WZ-.05,WZ+.05,sy-.6,sy+2],[RX-3.7,RX+3.7,-3.7,3.7],[RX+3.85,RX+5.35,-2.75,-1.45],[RX+3.85,RX+5.35,1.45,2.75],[RX+6.3,RX+7.0,-.4,.4]);
 (W.doors=W.doors||[]).push({p:[WX1-1.0,yD,0],n:[1,0],t:'corr3',as:'w:caldeiras:popaE'});W.spots.popaE=[[WX1-.45,yD,0],-PI/2];
 /* cada sala tem o seu vão no vestíbulo: a geral a boreste, a de fumar a bombordo; o visitante sai e volta pelo mesmo */
 [['geral3','entG3',.95],['fumar3','entF3',-.95]].forEach(q=>{/* a folha é a mesma que se vê de dentro da sala; aberta, mostra o vão escuro (m6b_acessos.js): a sala com a sua luz é outro cenário */W.doors.push({p:[XW-.02,sy,q[2]],n:[1,0],t:q[0],as:'w:caldeiras:'+q[1],...dkNavio(pg,XW+.06,CY,q[2],1,0,'w:caldeiras:'+q[1],q[0])});W.spots[q[1]]=[[XW+.62,sy,q[2]],-PI/2];});
 W.spots.entrada3=[[-99.2,sy,-2.6],PI/2-.35];W.spots.lemeMaq=[[RX+7.1,sy,-2.6],PI/2+.45];})();
/* ---- escada do mastro: descida da gávea ao convés C e subida de volta ----
   A câmera segue o eixo inclinado do mastro (medido no modelo); um toque durante o trajeto acelera. */
const LADO=.2;
function ladAx(y){return 99.841-.1614*(y-21.35);}
function ladYaw(cur,t){return t+2*PI*Math.round((cur-t)/(2*PI));}
let ladFov0=0;
function ladGo(dir){const L=CMD.lad;if(!L||S.lad||S.visit)return false;
 const y0=F.yaw,p0=F.pitch,E0=V(F.p.x,F.p.y+1.62,F.p.z),K=[{e:E0,yaw:y0,pitch:p0,d:0}],EY=21.4+1.62;
 const k=(x,y,yw,pt,d,o)=>{K.push(Object.assign({e:V(x,y,0),yaw:yw,pitch:pt,d:d},o||{}));};
 if(dir>0){if(!S.gavea)return false;ladFov0=F.fovT;const yA=ladYaw(y0,PI/2);
  k(97.9,38.62,yA,-.3,Math.max(.55,Math.abs(yA-y0)*.5));k(97.7,38.36,yA,-.24,.6);k(97.47,38.05,yA,-.4,.5);k(ladAx(37.9)+LADO,37.9,yA,-1,.6);
  k(ladAx(EY)+LADO,EY,yA,-.5,8.5,{axis:1,f:'walk'});k(ladAx(EY)+.2,EY,yA+PI,-.08,1.0);k(100.06,22.82,yA+PI,-.05,.7);k(100.55,EY,yA+PI,0,.55);k(100.95,EY,yA+PI,0,.5,{f:'endDown'});
  S.nestOpen=true;}
 else{if(S.walk!=='caldeiras'||Math.hypot(F.p.x-100.9,F.p.z)>3.2||F.p.y>22.5||F.p.y<20.5)return false;const yA=ladYaw(y0,PI/2),dd=Math.hypot(E0.x-100.75,E0.z);
  k(100.75,EY,yA,-.08,Math.max(.6,dd*.7+Math.abs(yA-y0)*.35));k(100.06,22.82,yA,-.05,.7);k(ladAx(EY)+LADO,EY,yA,.9,.6);
  k(ladAx(37.9)+LADO,37.9,yA,.5,10,{axis:1,f:'top'});k(ladAx(37.92)+.2,37.92,yA+PI,-.08,1.0);k(97.47,38.05,yA+PI,-.1,.55);k(97.7,38.36,yA+PI,-.1,.5);k(97.9,38.62,yA+PI,-.12,.55,{f:'endUp'});}
 if(S.tab)closeSheet();ac();if(S.snd)tone(140,.18,'triangle',.06);F.fovT=fpFov('deck');
 S.lad={dir:dir,K:K,i:0,t:0,fast:false,n:0};applyLook();return true;}
/* troca de ambiente no meio do tubo, sem mexer na câmera */
function ladToWalk(){const A=S.lad,p=F.p.clone(),yw=F.yaw,pt=F.pitch;F.fovT=fpFov('deck');setMode('maq',true);S.walk='caldeiras';S.fp=true;F.p.copy(p);F.yaw=yw;F.pitch=pt;F.ys=undefined;S.lad=A;applyLook();}
function ladToGavea(){const A=S.lad,p=F.p.clone(),yw=F.yaw,pt=F.pitch;setMode('navio',true);S.gavea=true;S.fp=true;F.p.copy(p);F.yaw=yw;F.pitch=pt;F.ys=undefined;S.lad=A;applyLook();}
function ladAct(f){if(S.lad.teto){const A=S.lad;S.lad=null;F.yaw=Math.atan2(Math.sin(F.yaw),Math.cos(F.yaw));tetFim(A,f);}else if(f==='walk'){ladToWalk();S.nestOpen=false;}else if(f==='top')ladToGavea();
 else{S.lad=null;F.yaw=Math.atan2(Math.sin(F.yaw),Math.cos(F.yaw));if(f==='endUp'){S.nestOpen=false;if(ladFov0)F.fovT=ladFov0;applyLook();openTab('gavea');}else{F.pitch=0;applyLook();}}}
function ladStep(dt){const A=S.lad;if(!A)return;A.t+=Math.min(dt,.1)*(A.fast?4:1);
 while(A.i<A.K.length-1&&A.t>=A.K[A.i+1].d){A.t-=A.K[A.i+1].d;A.i++;const k=A.K[A.i];F.p.set(k.e.x,k.e.y-1.62,k.e.z);F.yaw=k.yaw;F.pitch=k.pitch;F.ys=undefined;if(k.f){ladAct(k.f);if(S.lad!==A)return;}}
 const a=A.K[A.i],b=A.K[A.i+1];if(!b)return;const u=Math.min(1,A.t/b.d),e=u*u*(3-2*u);
 let y=a.e.y+(b.e.y-a.e.y)*e;const x=b.axis?ladAx(y)+LADO:a.e.x+(b.e.x-a.e.x)*e,z=a.e.z+(b.e.z-a.e.z)*e;
 if(b.axis){const q=Math.abs(y-a.e.y)/.6,n=Math.floor(q);y+=.012*Math.sin(q*2*PI);if(n!==A.n){A.n=n;if(S.snd&&AC)tone(620+(n%3)*70,.06,'triangle',.016);}if(A.dir<0&&y>35.4&&!S.nestOpen)S.nestOpen=true;}
 if(b.bob){const q=Math.abs(y-a.e.y)/.35,n=Math.floor(q);y+=.01*Math.sin(q*2*PI);if(n!==A.n){A.n=n;if(S.snd&&AC)tone(620+(n%3)*70,.06,'triangle',.016);}}
 F.p.set(x,y-1.62,z);F.yaw=a.yaw+(b.yaw-a.yaw)*e;F.pitch=a.pitch+(b.pitch-a.pitch)*e;F.ys=undefined;}
/* a cada quadro: anda a animação, mostra o interior quando ele pode ser visto e escolhe a ordem de desenho */
const _lv2=new T.Vector3();
function ladFrame(dt,cw,zk){const L=CMD.lad;ladStep(dt);if(S.lad&&S.walk==='caldeiras')cw=true,zk='mess';
 const LV=(!!S.lad&&!S.lad.teto)||(cw&&zk==='mess')||(S.mode==='navio'&&!S.walk&&!S.visit&&GLX.nestDoor.rotation.y>.02);
 if(L.g.visible!==LV)L.g.visible=LV;if(GLX.nestMask&&GLX.nestMask.visible!==LV)GLX.nestMask.visible=LV;
 let IN=false;if(S.lad&&!S.lad.teto){_lv2.set(F.p.x,F.p.y+1.62,F.p.z);root.localToWorld(_lv2);L.g.worldToLocal(_lv2);IN=_lv2.y>-.3&&_lv2.y<18&&Math.hypot(_lv2.x,_lv2.z)<L.rIn(_lv2.y)-.004;}
 if(IN!==L.inside){L.inside=IN;L.liner.material.depthFunc=IN?T.AlwaysDepth:T.LessEqualDepth;L.liner.renderOrder=IN?1000:-2;L.ins.forEach(m=>{m.renderOrder=IN?1001:-2;});}
 if(S.lad)return '';/* subida e descida do mastro em tempo real, sem atalho para acelerar */
 return '';}
/* ---- identificação das portas só no letreiro do canto (#where): perto de uma porta acessível e olhando para ela, o nome do
   ambiente dá lugar ao destino; ao olhar para outro lado ou se afastar, o nome volta. Cada porta tem uma normal (n) e o rótulo de cada
   lado (lp: visitante do lado de n; lm: do outro lado), de modo que o nome nunca aparece do lado errado da antepara. ---- */
const HUDD={tgt:null,sh:null,t:0,cur:null,vk:null,vt:null};
function hudDoorList(){
 if(S.walk==='ponte'&&!S.visit)return TET.hud?TET.hud():CMD.doors;
 if(S.visit&&SETS[S.visit]&&!S.strLock&&!S.pianoLock){const st=SETS[S.visit];if(HUDD.vk!==S.visit){HUDD.vk=S.visit;const O=st.O;HUDD.vt=O?(st.doors||[]).filter(d=>DLBL[d.t]).map(d=>({c:V(O.x+d.p[0],O.y+d.p[1],O.z+d.p[2]),n:d.n,lp:doorName(d.t),lm:doorName(d.t),lat:1.2})).concat((st.emb||[]).map(d=>({c:V(O.x+d.x,O.y+d.y,O.z+d.z),n:d.n,lp:'Porta de embarque: toque para abrir ou fechar',lat:1}))).concat((st.lbl||[]).map(d=>({c:V(O.x+d.p[0],O.y+d.p[1],O.z+d.p[2]),n:d.n,lp:d.lp,lm:d.lp,lat:2}))):[];}return HUDD.vt;}
 if(S.walk==='caldeiras'&&!S.visit&&CMD.lad&&!S.lad)return CMD.lad.hud||(CMD.lad.hud=[{c:V(100.27,21.35,0),n:[1,0],lp:'Gávea do mastro de proa',lm:'Gávea do mastro de proa',lat:.6}].concat(CMD.holdDoor?[{c:V(CMD.holdDoor.x,1.8,CMD.holdDoor.z),n:[0,1],lp:'Túnel dos foguistas',lm:'Porão de carga de vante',lat:1.2}]:[],CMD.maqDoor?[{c:CMD.maqDoor.c,n:[-1,0],lp:'Scotland Road',lm:'Casa de máquinas',lat:1.2}]:[],CMD.dinDoor?[{c:CMD.dinDoor.c,n:[1,0],lp:'Sala dos dínamos',lm:'Sala da turbina',lat:1.2}]:[],CMD.fugD||[],CMD.doors.filter(d=>d.int)));
 return null;}
/* clique numa porta do modelo (coordenadas do navio): abre se estiver fechada, fecha se estiver aberta */
function cmdDoorClick(lp){let bd=null,bs=1.15;for(const d of CMD.doors){if(!d.h||(!S.walk&&!d.ext))continue;const r=Math.hypot(lp.x-d.c.x,lp.z-d.c.z)/(d.lw||1);if(r<bs&&lp.y>d.c.y-.3&&lp.y<d.c.y+2.5){bs=r;bd=d;}}if(!bd)return false;const br=Math.hypot(F.p.x-bd.c.x,F.p.z-bd.c.z);bd.force=!(Math.abs(bd.a)>.5&&bd.force);bd.fecha=0;bd.wr=Math.max(5,br+1.5);if(!bd.force&&S.walk&&br<.5)bd.force=true;ac();tone(180,.12,'triangle',.04);/* por fora: o nome da porta tocada */if(!S.walk&&bd.lab)S.pick={p:V(bd.c.x,bd.c.y+2.1,bd.c.z),n:['Porta',bd.lab],z:null,t:performance.now()+5000};return true;}
function hudDoorStep(dt){const w=document.getElementById('where');if(!w)return;
 const L=w.classList.contains('show')&&S.fp&&!S.lad&&!S.gavea?hudDoorList():null;
 const now=performance.now();if(!L){if(HUDD.t>0){HUDD.t=0;w.style.opacity='';}HUDD.tgt=null;HUDD.sh=null;HUDD.cur=null;return;}
 let lab=null;if(Math.abs(F.pitch)<.85){const fx=-Math.sin(F.yaw),fz=-Math.cos(F.yaw);let bs=1e9,bd=null,bl=null;
  for(const d of L){if(!d.n)continue;const dx=d.c.x-F.p.x,dz=d.c.z-F.p.z;if(Math.abs(F.p.y-d.c.y)>1.2)continue;const r=Math.hypot(dx,dz);if(r>2.8||r<.01)continue;
   const sd=-(dx*d.n[0]+dz*d.n[1]),lt=Math.abs(dx*d.n[1]-dz*d.n[0]);if(lt>(d.lat||1.4)||Math.abs(sd)<.03)continue;
   const an=Math.acos(Math.max(-1,Math.min(1,(dx*fx+dz*fz)/r)));if(an>(r<1.1?1.05:.6))continue;
   let sc=an+r*.3;if(d===HUDD.cur)sc*=.7;if(sc<bs){bs=sc;bd=d;bl=sd>0?d.lp:d.lm;}}
  HUDD.cur=bd;lab=bl||null;}else HUDD.cur=null;
 const base=hudBase(),fl=HUDD.fl&&now<HUDD.flt&&S.walk==='ponte'?HUDD.fl:null,want=fl&&base?String(base).replace(/<small>[\s\S]*$/,'')+'<small>'+fl+'</small>':lab?(base?String(base).replace(/<small>[\s\S]*$/,''):lab)+'<small>&#8594; '+lab+'</small>':base;if(want===null)return;
 /* troca suave: apaga, escreve o novo nome e acende (o catálogo de traduções reescreve o texto depois de cada troca) */
 /* tempo real: o dt do quadro é limitado e, em aparelhos lentos, a troca demoraria segundos */
 if(HUDD.t>0){if(now>=HUDD.t){HUDD.t=0;w.innerHTML=HUDD.tgt;HUDD.sh=undefined;w.style.opacity='';}return;}
 if(want!==HUDD.tgt){const first=HUDD.tgt===null;HUDD.tgt=want;if(first){HUDD.sh=undefined;return;}HUDD.t=now+140;if(!w.style.transition)w.style.transition='opacity .14s';w.style.opacity='0';return;}
 /* outro trecho do código reescreveu o letreiro (troca de zona do passeio): vale o nome calculado aqui */
 if(HUDD.sh===undefined)HUDD.sh=w.innerHTML;else if(w.innerHTML!==HUDD.sh){w.innerHTML=HUDD.tgt;HUDD.sh=undefined;}}
/* nome do ambiente atual, o mesmo que applyLook escreve */
function hudBase(){if(S.visit&&SETS[S.visit])return SETS[S.visit].n+'<small>Reconstrução visual</small>';if(S.lad&&!S.walk)return 'Escada do mastro de proa';if(S.gavea)return 'Gávea do mastro de proa';if(S.walk==='ponte')return navZone(F.p.x,F.p.y,F.p.z);if(S.walk==='maquinas')return 'Casa de máquinas';if(S.walk)return calZone();return null;}
/* nome do lugar no passeio pelos interiores (rótulo no topo da tela) */
function calZone(){if(S.lad)return 'Escada do mastro de proa';/* F.p já está nas medidas do navio; converter de novo trocava proa e popa quando o navio tinha mudado de rumo */const {x,y,z}=F.p;
 if(x<-118.8&&y>20)return 'Popa · máquina do leme';if(x<-103.4&&y>20)return z>0?'Popa · sala geral da 3ª classe':'Popa · sala de fumar da 3ª classe';if(x<-96&&y>20)return 'Popa · entrada da 3ª classe';if(x<-96&&y>17.5)return 'Popa · escada da 3ª classe';
 if(x>122.5&&y>20.5)return 'Proa · escovéns das âncoras';if(x>112.4&&y>20.5)return 'Proa · máquinas do molinete';if(x>95&&x<99.2&&y>20.5&&z<-7.74)return 'Proa · sala das lanternas';if(x>95&&x<99.2&&y>20.5)return 'Proa · entrada sob o castelo';if(x>98&&y>20.5)return 'Proa · cozinha e refeitórios';if(x>102.8&&y>17)return 'Proa · alojamento dos foguistas';
 if(x<-54&&x>-72&&y>14&&y<24)return y>ETB.PY+.6?'Escada da chaminé falsa':'Dínamos de emergência';if(x<-33.3&&x>-42&&y>12.4&&y<32)return 'Escadas da claraboia';if(x<-33.3&&x>-72&&y<14)return (CMD.cald&&CMD.cald.tip)||(x<-54?'Sala da turbina':'Casa de máquinas');if(x>97.6&&y<20)return 'Proa · escadas em espiral';if(x>64&&Math.abs(z)<1)return 'Túnel dos foguistas';if(x>82&&x<98)return 'Porão de carga de vante';const r=CALNAV.room(x,y);if(!r&&y>9&&x>-13&&x<62){let b=null,m=1e9;FUG.forEach(q=>{const e=Math.abs(x-q.xt);if(e<m){m=e;b=q;}});return 'Escada de fuga · sala de caldeiras nº '+b.no;}if(!r)return 'Salas de caldeiras';return (CMD.cald&&CMD.cald.tip)||'Sala de caldeiras nº '+r.no;}
/* nome do destino como ele é de fato: salão de jantar e camarotes dizem a classe para onde a porta leva */
function doorName(t){const k=classRoom(t,null,S.visit);return k!==t&&SETS[k]?SETS[k].n:DLBL[t];}
/* zona da caminhada (para mostrar só o que pode ser visto dali) */
function calKey(x,y,z){if(S.lad)return 'mess';if(x<-96&&y>17.5)return 'popa';if(x>112.4&&y>20.5)return 'wind';if(x>95&&y>20.5)return 'mess';if(x>102.8&&y>17)return 'aloj';if(x>97.5)return 'esc';if(x>64&&Math.abs(z)<1.05)return 'tun';if(x>66)return 'hold';if(x<-33.3&&x>-72&&(y<14||(x<-54&&y<24)||(x>-42&&y<32)))return 'maq';return x>-34&&(y<10||(x>-13&&x<62&&y<30))?'br':'out';}
function calVis(k,n,x){if(k==='br')return n==='cg'||(n==='fog'&&x>44)||(n==='maq'&&x<-15);if(k==='maq')return n==='maq'||(n==='cg'&&x>-55);if(k==='popa')return n==='popa';if(k==='wind')return n==='mess'||n==='wind';if(k==='mess')return n!=='cg'&&n!=='maq'&&n!=='popa'&&n!=='hold';if(n==='maq'||n==='popa')return false;
 if(k==='tun')return n==='fog'||n==='cg'||(n==='hold'&&Math.abs(x-88.1)<9);/* a sala de caldeiras já está à vista desde a outra ponta do túnel: nada surge de repente */if(k==='esc')return n==='cg'?F.p.y<4.5:true;return n!=='cg';}
/* desempenho: no passeio pelas caldeiras, as peças fixas de cada ambiente interno (túnel, porões, alojamento, refeitório, castelo, popa) são fundidas por material,
   uma chamada de desenho por material em vez de uma por peça; a aparência não muda. Ficam independentes as portas, o automóvel e o engradado (que se movem),
   as peças clicáveis (userData), as ocultas, as transparentes e as que têm desenho próprio */
function cmdMerge(g,keep){sitScan(g);const inv=new T.Matrix4().copy(g.matrixWorld).invert(),bins=new Map(),_m=new T.Matrix4(),dflt=T.Object3D.prototype.onBeforeRender;let n0=0,n1=0;
 const okA=a=>Object.keys(a).every(k=>k==='position'||k==='normal'||k==='uv')&&a.position&&a.normal&&a.position.itemSize===3&&!a.position.isInterleavedBufferAttribute;
 const walk=o=>{if(keep.has(o)||(o!==g&&(!o.visible||Object.keys(o.userData).length)))return;
  if(o.isMesh&&!o.isInstancedMesh&&!o.isSkinnedMesh&&o.geometry&&o.geometry.isBufferGeometry&&o.material&&!Array.isArray(o.material)&&!o.material.transparent&&o.onBeforeRender===dflt&&!o.children.length&&okA(o.geometry.attributes)&&!Object.keys(o.geometry.morphAttributes).length){
   const a=o.geometry.attributes,sig=o.material.uuid+'|'+(a.uv?1:0)+'|'+o.castShadow+o.receiveShadow+'|'+o.renderOrder+'|'+o.frustumCulled;let b=bins.get(sig);if(!b)bins.set(sig,b={o:[],uv:!!a.uv});b.o.push(o);return;}
  o.children.slice().forEach(walk);};
 walk(g);
 bins.forEach(b=>{if(b.o.length<2)return;let nv=0,ni=0;b.o.forEach(o=>{const q=o.geometry;nv+=q.attributes.position.count;ni+=q.index?q.index.count:q.attributes.position.count;});
  const P=new Float32Array(nv*3),N=new Float32Array(nv*3),U=b.uv?new Float32Array(nv*2):null,I=nv>65535?new Uint32Array(ni):new Uint16Array(ni);let vo=0,io=0;
  b.o.forEach(o=>{_m.multiplyMatrices(inv,o.matrixWorld);const q=o.geometry.clone();q.applyMatrix4(_m);const p=q.attributes.position,nn=q.attributes.normal,k=p.count;
   P.set(p.array.subarray?p.array.subarray(0,k*3):p.array,vo*3);N.set(nn.array.subarray(0,k*3),vo*3);if(U)U.set(q.attributes.uv.array.subarray(0,k*2),vo*2);
   const flip=_m.determinant()<0,ix=q.index?q.index.array:null,cnt=ix?q.index.count:k;for(let i=0;i<cnt;i+=3){const a0=ix?ix[i]:i,a1=ix?ix[i+1]:i+1,a2=ix?ix[i+2]:i+2;I[io++]=vo+a0;I[io++]=vo+(flip?a2:a1);I[io++]=vo+(flip?a1:a2);}
   vo+=k;q.dispose();o.parent.remove(o);n0++;});
  const geo=new T.BufferGeometry();geo.setAttribute('position',new T.BufferAttribute(P,3));geo.setAttribute('normal',new T.BufferAttribute(N,3));if(U)geo.setAttribute('uv',new T.BufferAttribute(U,2));geo.setIndex(new T.BufferAttribute(I,1));geo.computeBoundingSphere();geo.computeBoundingBox();
  const f=b.o[0],m=new T.Mesh(geo,f.material);m.castShadow=f.castShadow;m.receiveShadow=f.receiveShadow;m.renderOrder=f.renderOrder;m.frustumCulled=f.frustumCulled;m.name='fundido';g.add(m);n1++;});
 return [n0,n1];}
/* ---- corte: peças que não são recortadas (máquinas, caldeiras, tubos, hélices, partes do mastro...) somem quando ficam inteiras do lado
   removido, em vez de flutuar no ar; as que atravessam o plano continuam inteiras ---- */
const CUTH={list:null,hid:[],inst:[],key:'',was:false,cm:[]},_cpl=new T.Plane(),_rinv=new T.Matrix4(),_m4=new T.Matrix4(),_m0=new T.Matrix4().makeScale(0,0,0),_bb=new T.Box3();
/* material.clone() do three.js copia os planos de corte (cópias paradas que não cortam nada): religa ao plano global */
function cutFixPlanes(){root.traverse(o=>{if(!o.material)return;(Array.isArray(o.material)?o.material:[o.material]).forEach(q=>{const c=q&&q.clippingPlanes;if(c&&c.length===1&&c[0]!==clip&&c[0].constant===1e4&&c[0].normal.z===-1){q.clippingPlanes=CLIP;q.needsUpdate=true;}});
 const r=o.userData&&o.userData.real;if(r)(Array.isArray(r)?r:[r]).forEach(q=>{const c=q&&q.clippingPlanes;if(c&&c.length===1&&c[0]!==clip&&c[0].constant===1e4&&c[0].normal.z===-1){q.clippingPlanes=CLIP;q.needsUpdate=true;}});});}
function cutHideStep(){if(!CUTH.boot||(S.tab==='sink'&&!CUTH.sk)){CUTH.boot=1;if(S.tab==='sink')CUTH.sk=1;cutFixPlanes();}if(S.tab!=='sink')CUTH.sk=0;const on=S.cut&&!S.visit&&!S.walk&&S.tab!=='sink';
 if(!on){CUTH.cm.forEach(q=>{q.m.clippingPlanes=q.c;q.m.needsUpdate=true;});CUTH.cm=[];if(CUTH.hid.length){CUTH.hid.forEach(o=>{o.visible=true;});CUTH.hid=[];}CUTH.inst.forEach(q=>{if(q.z){q.z=false;q.o.instanceMatrix.copyArray(q.orig);q.o.instanceMatrix.needsUpdate=true;}});CUTH.key='';CUTH.was=false;return;}
 if(!CUTH.was){CUTH.was=true;cutFixPlanes();CUTH.list=null;CUTH.inst=[];}
 if(!CUTH.list){CUTH.list=[];root.updateMatrixWorld(true);_rinv.copy(root.matrixWorld).invert();items.forEach(it=>it.o.traverse(o=>{if(!(o.isMesh||o.isPoints||o.isLine)||!o.geometry)return;const ms=Array.isArray(o.material)?o.material:[o.material];if(ms.some(q=>q&&q.clippingPlanes&&q.clippingPlanes.length))return;
  if(o.isInstancedMesh){if(!o.geometry.boundingBox)o.geometry.computeBoundingBox();const bs=[];for(let i=0;i<o.count;i++){o.getMatrixAt(i,_m4);bs.push(_bb.copy(o.geometry.boundingBox).applyMatrix4(_m4).applyMatrix4(o.matrixWorld).applyMatrix4(_rinv).clone());}
   CUTH.inst.push({o,bs,orig:Float32Array.from(o.instanceMatrix.array),z:false});return;}
  const b=new T.Box3().setFromObject(o);if(b.isEmpty())return;b.applyMatrix4(_rinv);CUTH.list.push({o,b});}));}
 const key=clip.normal.toArray().map(v=>v.toFixed(3)).join()+clip.constant.toFixed(2);if(key===CUTH.key)return;CUTH.key=key;
 root.updateMatrixWorld(true);_rinv.copy(root.matrixWorld).invert();_cpl.copy(clip).applyMatrix4(_rinv);const n=_cpl.normal,out=b=>n.x*(n.x>0?b.max.x:b.min.x)+n.y*(n.y>0?b.max.y:b.min.y)+n.z*(n.z>0?b.max.z:b.min.z)+_cpl.constant<0;
 CUTH.hid.forEach(o=>{o.visible=true;});CUTH.hid=[];const ax=Math.abs(n.z)<.5;if(!ax){CUTH.cm.forEach(q=>{q.m.clippingPlanes=q.c;q.m.needsUpdate=true;});CUTH.cm=[];}const seen=new Set(CUTH.cm.map(q=>q.m));
 CUTH.list.forEach(q=>{if(out(q.b)){if(q.o.visible){q.o.visible=false;CUTH.hid.push(q.o);}return;}
  /* atravessa o plano (tubulações, partículas): recorta enquanto o corte transversal ou horizontal estiver ativo */
  if(ax)(Array.isArray(q.o.material)?q.o.material:[q.o.material]).forEach(mt=>{if(mt&&!seen.has(mt)&&mt.clippingPlanes!==CLIP){seen.add(mt);CUTH.cm.push({m:mt,c:mt.clippingPlanes});mt.clippingPlanes=CLIP;mt.needsUpdate=true;}});});
 CUTH.inst.forEach(q=>{const a=q.o.instanceMatrix.array;a.set(q.orig);let any=false;q.bs.forEach((b,i)=>{if(out(b)){_m0.toArray(a,i*16);any=true;}});q.z=any;q.o.instanceMatrix.needsUpdate=true;});}
/* modo caldeiras: só as 4 luzes pontuais mais próximas do visitante ficam acesas; o número fixo evita recompilar os materiais */
function caldLights(){if(S.walk!=='caldeiras'||!CMD.fog)return;const all=CMD.poolL||(CMD.poolL=[].concat(CMD.fog.lights,CMD.hold?CMD.hold.L:[],CMD.aloj?CMD.aloj.L:[],CMD.mess?CMD.mess.L:[],CMD.cald?CMD.cald.L:[],CMD.maq?CMD.maq.L:[])),lp=F.p;
 /* todas as luzes do conjunto ficam num grupo só, visível durante a caminhada: o número de luzes acesas não muda de uma zona para outra */
 if(!CMD.lpG){CMD.lpG=G();root.add(CMD.lpG);root.updateMatrixWorld(true);all.forEach(l=>CMD.lpG.attach(l));}
 all.map(l=>[l,Math.hypot(l.position.x-lp.x,l.position.z-lp.z)+3*Math.abs(l.position.y-lp.y)]).sort((a,b)=>a[1]-b[1]).forEach((q,i,A)=>{const v=i<4,l=q[0];if(l.userData.i0===undefined)l.userData.i0=l.intensity;if(l.visible!==v)l.visible=v;
  /* o peso cai a zero quando a luz deixa de ser uma das quatro mais próximas: nenhuma acende ou apaga de repente */
  if(v)l.intensity=l.userData.i0*Math.min(1,Math.max(0,(A[4]?A[4][1]-q[1]:9)/2.2));});}
function cmdStep(dt){caldLights();cutHideStep();{const k=1-(S.nf||0);MCEU.color.setRGB(.02+.73*k,.03+.79*k,.055+.8*k);}const cw=S.walk==='caldeiras'&&!S.visit,zk=cw?calKey(F.p.x,F.p.y,F.p.z):null,ZV=n=>cw&&calVis(zk,n,F.p.x);
 if((cw||CMD.needMg)&&!CMD._mg){CMD._mg=1;const keep=new Set([CMD.fog&&CMD.fog.door,CMD.aloj&&CMD.aloj.h,CMD.holdDoor&&CMD.holdDoor.h,CMD.hold&&CMD.hold.car,CMD.hold&&CMD.hold.crate,POC.g,...(CMD.dkN||[])].filter(Boolean));CMD.curRecv=Object.create(null);CMD.mgN=['fog','hold','aloj','mess','wind','popa','maq'].map(k=>{const g=CMD[k]?.g;if(!g)return null;try{CMD.curRecv[k]=curCapture(g,WALK.caldeiras.surf);}catch(e){console.warn('Curadoria de faces:',k,e);}return [k].concat(cmdMerge(g,keep));});}CMD.zk=zk;if(CMD.lpG)CMD.lpG.visible=S.walk==='caldeiras';
 /* O mesmo acabamento nas áreas reais do casco, só na primeira aproximação.
    Guarda as faces antes da fusão e monta a sombra depois, por compartimento. */
 if(cw&&zk&&zk!=='out'){const k=zk==='br'?'cald':zk==='tun'||zk==='esc'?'fog':zk,g=CMD[k]?.g;if(g)curLater(g,WALK.caldeiras.surf,{native:true,receivers:CMD.curRecv?.[k]});if(zk==='mess'&&CMD.acc?.v)curLater(CMD.acc.v,WALK.caldeiras.surf,{native:true});}
 else if(!S.visit&&S.walk==='ponte'&&S.fp&&(ofIn()||nbIn())&&CMD.curBridge)curLater(CMD.curBridge,WALK.ponte.surf,{native:true});

 /* zonas: nas salas de caldeiras, no túnel, no porão e nas escadas em espiral (ambientes fechados) só ficam à vista as caldeiras e o piso das salas; as peças do modelo das outras partes do navio somem */
 if(cw&&zk&&zk!=='out'){const kp=zk==='mess'?'mastro':zk==='wind'?'ancora':'';const cg=ZV('cg'),mq=ZV('maq');for(const it of items){const v=(cg&&(it.id==='caldeira'||it.id==='salaCald'||it.id==='bombasC'||it.id==='guinchos'))||(mq&&MAQV.has(it.id))||(!!kp&&it.id===kp);if(it.o.visible!==v){CMD.zh.add(it);it.o.visible=v;}}}
 else if(CMD.zh.size){const back=cw;CMD.zh.clear();if(back)items.forEach(it=>{if(!it.shell&&it.layer!=='zone'&&it.layer!=='flood')it.o.visible=true;});else applyLook();}
 {const dT=(zk==='br'||zk==='tun')?1:zk==='maq'?.8:zk==='esc'?.75:zk==='hold'?.6:(zk==='aloj'||zk==='mess'||zk==='wind'||zk==='popa')?.7:0;CMD.dim=CMD._zk0===null&&zk?dT:(CMD.dim||0)+(dT-(CMD.dim||0))*Math.min(1,dt*2.5);CMD._zk0=zk;if(CMD.dim>.001&&S.tab!=='sink'){const d=CMD.dim;/* ambiente fechado: a luz de preenchimento perde o azul do céu (era ela que pintava de azul o lado sombreado das paredes) */_cWarm=_cWarm||{f:fillL.color.clone(),h:hemi.color.clone(),g:hemi.groundColor.clone(),w:new T.Color(0xffd6a6)};const q=Math.min(1,d*1.6);fillL.color.copy(_cWarm.f).lerp(_cWarm.w,q);hemi.color.copy(_cWarm.h).lerp(_cWarm.w,q);hemi.groundColor.copy(_cWarm.g).lerp(_cWarm.w,q*.6);CMD._wm=1;hemi.intensity*=1-.8*d;sun.intensity*=1-.94*d;fillL.intensity*=1-.8*d;}}
 if(CMD._wm&&_cWarm&&!(CMD.dim>.001)){CMD._wm=0;fillL.color.copy(_cWarm.f);hemi.color.copy(_cWarm.h);hemi.groundColor.copy(_cWarm.g);}
 if(CMD.cald){CMD.cald.g.visible=ZV('cg');CMD.cald.step(dt,cw);}
 if(CMD.maq){CMD.maq.g.visible=ZV('maq');CMD.maq.pipe(zk==='maq'||(zk==='br'&&F.p.x<-15));}
 pocStep();if(CMD.holdDoor){const D=CMD.holdDoor,r=Math.hypot(F.p.x-D.x,F.p.z-D.z),q=cw&&F.p.y<4,tg=dkAlvo(D,q?r:99,0,0)||q&&r<.5&&D.a>.5?1:0;D.a+=(tg-D.a)*Math.min(1,dt*(tg?4:2.5));const e=D.a*D.a*(3-2*D.a);D.h.rotation.y=-1.5*e;if(D.a<.6){D.blk[0]=D.x-.6;D.blk[1]=D.x+.6;D.blk[2]=.86;D.blk[3]=1.14;}else D.blk.fill(0);}
 /* casco das caldeiras: mais escuro na caminhada (fora dela, a cor da vista técnica) */
 {const w=cw?1:0;if(CALD._sh!==w){CALD._sh=w;CALD.shell.forEach(m=>{const r=m.userData.real||m.material;(Array.isArray(r)?r:[r]).forEach(q=>q.color.setHex(w?0x3b302b:0x5b3a2e));});}}
 if(CMD.popa)CMD.popa.g.visible=ZV('popa');if(S.walk==='caldeiras'&&!S.visit){const zn=calZone();if(zn!==CMD._cz){CMD._cz=zn;const w=document.getElementById('where');if(w)w.textContent=zn;}}else CMD._cz=null;if(CMD.wind)CMD.wind.g.visible=ZV('wind');if(CMD.mess)CMD.mess.g.visible=ZV('mess');if(CMD.aloj){const A=CMD.aloj,on=S.walk==='caldeiras';A.g.visible=ZV('aloj');const r=on?Math.hypot(F.p.x-A.c.x,F.p.z-A.c.z):99,tg=dkAlvo(A,r,Math.abs(F.p.y-A.c.y),0)||r<.5&&A.a>.5?1:0;A.a+=(tg-A.a)*Math.min(1,dt*(tg?4:2.5));const e=A.a*A.a*(3-2*A.a);A.h.rotation.y=e*1.4;if(A.a<.7){A.blk[0]=A.c.x-.12;A.blk[1]=A.c.x+.13;A.blk[2]=-.5;A.blk[3]=.5;}else A.blk[0]=A.blk[1]=A.blk[2]=A.blk[3]=0;}if(CMD.hold)CMD.hold.g.visible=ZV('hold');if(CMD.fog){const U=CMD.fog,on=S.walk==='caldeiras';U.g.visible=ZV('fog');U.on.value=on?1:0;U.inv.value.copy(root.matrixWorld).invert();if(!on)U.lights.forEach(l=>{if(l.visible!==on)l.visible=on;});const tg=CMD.wtd&&CMD.wtd.closed?0:1;U.a+=(tg-U.a)*Math.min(1,dt*1.2);U.door.position.y=1.75+U.a*2.2;if(U.a<.85){U.blk[0]=65.6;U.blk[1]=66.4;U.blk[2]=-1;U.blk[3]=1;if(cw&&F.p.x>65.6&&F.p.x<66.4&&Math.abs(F.p.z)<1&&F.p.y<2.8)F.p.x=F.p.x<66?65.59:66.41;}else U.blk[0]=U.blk[1]=U.blk[2]=U.blk[3]=0;}if(CMD.cut){CMD.cut.inv.value.copy(root.matrixWorld).invert();CMD.cut.on.value=S.ex>.01?0:1;}if(CMD.ancCut){CMD.ancCut.inv.value.copy(root.matrixWorld).invert();CMD.ancCut.on.value=S.ex>.01?0:1;if(CMD.ancG)CMD.ancG.visible=!(S.ex>.01);}const now=performance.now(),k=Math.min(1,dt*7);if(MLAMP.step)MLAMP.step(dt);
 /* portas das casas do convés: abrem por toque (cmdDoorClick) ou por insistência (pzEmpurra); fecham devagar quando o visitante se afasta, nunca em cima dele */
 let tipS='';if(S.walk==='ponte'||S.walk==='caldeiras'){CMD.doors.forEach(d=>{if(!pzNavio(d))return;const r=Math.hypot(F.p.x-d.c.x,F.p.z-d.c.z);if(d.h){/* não se fecha sozinha sobre quem ainda está no vão; se já vinha fechando, torna a abrir */if(d.fecha&&now>d.fecha&&r<1.5&&Math.abs(F.p.y-d.c.y)<=1.5)d.fecha=now+700;if(d.force&&(r>(d.wr||5)||Math.abs(F.p.y-d.c.y)>1.5||d.fecha&&now>d.fecha))d.force=d.fecha=0;const tg=d.force||r<=.5&&Math.abs(d.a)>=.3?d.open:0;d.a+=(tg-d.a)*Math.min(1,dt*(tg?4:2.2));d.h.rotation.y=d.a;}});}
 if(typeof ptStep==='function')ptStep(dt);if(typeof tetStep==='function')tetStep(dt);
 if(S.walk!=='ponte')CMD.doors.forEach(d=>{if(d.ext&&d.force&&S.mode==='navio'&&!S.walk&&!S.visit){d.a+=(d.open-d.a)*Math.min(1,dt*4);d.h.rotation.y=d.a;}else if(d.h&&d.a&&!(S.walk&&pzNavio(d))){d.a+=(0-d.a)*k;d.h.rotation.y=d.a;}});
 if(CMD.lad)tipS=ladFrame(dt,cw,zk)||tipS;
 hudDoorStep(dt);
 if(CMD.tip&&tipS!==CMD.tipT){CMD.tipT=tipS;if(tipS)CMD.tip.textContent=tipS;CMD.tip.style.opacity=tipS?1:0;}
 const inR=S.walk==='ponte';CMD.lights.forEach(l=>{if(l.visible!==inR)l.visible=inR;});
 /* telefone tocando: os gongos do aparelho do modelo vibram */
 if(CMD.gong){const ring=CMD.ring&&((now-CMD.ringT)%1700)<1050;const g=CMD.gong;if(!g.userData.p0)g.userData.p0=g.position.clone();g.position.copy(g.userData.p0);if(ring){g.position.y+=.0025*Math.sin(now*.45);g.position.z+=.0018*Math.sin(now*.37);}}
 const W=CMD.wtd;if(W.lv){W.a+=(W.tg-W.a)*Math.min(1,dt*5);W.lv.rotation.x=W.a;}
 if(CMD.wtdLamps){const want=W.closed?Math.min(12,Math.floor((now-(W.t0||0))/450)):0;if(want!==W.lit){W.lit=want;CMD.wtdLamps(want);}}
 if(GLX.nestDoor){const tg=S.nestOpen?1.5:0;GLX.nestDoor.rotation.y+=(tg-GLX.nestDoor.rotation.y)*Math.min(1,dt*3);}
 /* luminárias das salas: escondidas quando se olha de cima de um cenário sem forro */
 if(S.visit&&!S.fp){LAMPS.forEach(f=>{f.getWorldPosition(_cmv);f.visible=cam.position.y<_cmv.y+.2;});}else if(LAMPS.length&&!LAMPS[0].visible)LAMPS.forEach(f=>f.visible=true);}

