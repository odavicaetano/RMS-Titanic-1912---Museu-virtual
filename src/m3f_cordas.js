
/* ===== MÓDULO 3f - conjunto de cordas na sala de recepção da 1ª classe (convés D) =====
   Homenagem aos músicos do Titanic: dois violinos, um violoncelo, arcos, estantes com partituras e cadeiras, como se os músicos
   tivessem acabado de sair. Reconstrução artística plausível: a posição dos instrumentos fora de uso não é documentada.
   Modelagem procedural por curvas (contorno Catmull-Rom com bojos, cintura e cantos; tampo e fundo abaulados por anéis sucessivos
   do contorno), tomando como referência tipológica violinos e violoncelos de fins do séc. XIX e início do XX (ver CREDITOS.md). */
const STR={lock:false,songId:'nearer',form:'cordas',prev:null,grp:null,items:{},glideT:0,pick:false};
/* ---- texturas de madeira (procedurais, sem fotografias) ---- */
const STRT={};
function strTex(){if(STRT.spruce)return STRT;
 STRT.spruce=ctex(256,512,(c,w,h)=>{c.fillStyle='#b9772f';c.fillRect(0,0,w,h);for(let x=0;x<w;x+=2+Math.random()*3){const a=.10+Math.random()*.22;c.fillStyle=Math.random()<.6?'rgba(92,42,10,'+a+')':'rgba(240,190,110,'+a*.7+')';c.fillRect(x,0,1+Math.random()*1.2,h);}
  const g=c.createRadialGradient(w/2,h*.55,10,w/2,h*.55,w*.9);g.addColorStop(0,'rgba(255,210,140,.18)');g.addColorStop(1,'rgba(60,20,5,.32)');c.fillStyle=g;c.fillRect(0,0,w,h);});
 STRT.maple=ctex(256,512,(c,w,h)=>{c.fillStyle='#7c3012';c.fillRect(0,0,w,h);for(let y=0;y<h;y+=7+Math.random()*7){c.fillStyle='rgba(205,120,55,'+(.18+Math.random()*.22)+')';c.beginPath();c.moveTo(0,y);for(let x=0;x<=w;x+=16)c.lineTo(x,y+Math.sin(x*.05+y)*3+(x/w)*6);c.lineTo(w,y+4);for(let x=w;x>=0;x-=16)c.lineTo(x,y+4+Math.sin(x*.05+y)*3+(x/w)*6);c.fill();}
  const g=c.createLinearGradient(0,0,w,0);g.addColorStop(0,'rgba(40,10,0,.35)');g.addColorStop(.5,'rgba(255,170,90,.12)');g.addColorStop(1,'rgba(40,10,0,.35)');c.fillStyle=g;c.fillRect(0,0,w,h);});
 STRT.mapleN=ctex(128,256,(c,w,h)=>{c.fillStyle='#8a4a22';c.fillRect(0,0,w,h);for(let i=0;i<120;i++){c.fillStyle='rgba(60,25,8,'+Math.random()*.2+')';c.fillRect(Math.random()*w,0,1,h);}});
 STRT.pern=ctex(64,256,(c,w,h)=>{c.fillStyle='#5a2412';c.fillRect(0,0,w,h);for(let i=0;i<60;i++){c.fillStyle='rgba(20,5,0,'+Math.random()*.3+')';c.fillRect(Math.random()*w,0,1,h);}});
 const var_=(map,col,rough)=>new T.MeshPhysicalMaterial({map:map,color:col||0xffffff,roughness:rough||.36,metalness:0,clearcoat:.5,clearcoatRoughness:.32});
 STRT.top=var_(STRT.spruce,0xe3a46a,.4);STRT.back=var_(STRT.maple);STRT.rib=var_(STRT.maple,0xe8d2c4);STRT.neck=var_(STRT.mapleN,0xd8c0a8,.42);
 STRT.ebony=M(0x171311,{roughness:.32,metalness:.05});STRT.purf=M(0x1a120c,{roughness:.5});STRT.fhole=new T.MeshBasicMaterial({color:0x080503});
 STRT.bridge=M(0xd6b07a,{roughness:.62});STRT.gut=M(0xcfb27a,{roughness:.45});STRT.silver=M(0xc9ccd0,{metalness:.9,roughness:.25});
 STRT.hair=M(0xeee6d2,{roughness:.8});STRT.stick=new T.MeshPhysicalMaterial({map:STRT.pern,color:0xffffff,roughness:.35,clearcoat:.4});STRT.pearl=M(0xf3f0ea,{roughness:.15,metalness:.2});
 STRT.iron=M(0x1c1d1f,{metalness:.55,roughness:.45});STRT.mah=M(0x4a2414,{roughness:.45});STRT.seat=M(0x2f5a3a,{roughness:.7});
 STRT.paper=new T.MeshStandardMaterial({roughness:.9,map:ctex(192,256,(c,w,h)=>{c.fillStyle='#efe5c8';c.fillRect(0,0,w,h);c.strokeStyle='#5a5246';c.lineWidth=1;
  for(let s=0;s<8;s++){const y0=18+s*29;for(let l=0;l<5;l++){c.beginPath();c.moveTo(10,y0+l*3.2);c.lineTo(w-10,y0+l*3.2);c.stroke();}c.fillStyle='#2a251f';for(let i=0;i<12;i++){const x=22+i*13+(s%2)*4,y=y0+((i*7+s*3)%9)*1.6;c.beginPath();c.ellipse(x,y,2.2,1.6,-.4,0,7);c.fill();c.fillRect(x+1.6,y-9,.9,9);}}})});

 [STRT.rib,STRT.back,STRT.top,STRT.purf].forEach(m=>m.side=DS);
 return STRT;}
/* ---- contorno do corpo (meia-silhueta, unidades do violino: corpo de 356 mm) ---- */
const STR_OUT=[[0,.178],[.032,.176],[.058,.166],[.076,.149],[.084,.124],[.083,.096],[.077,.073],[.07,.058],[.066,.05],[.058,.043],[.054,.026],[.053,.004],[.055,-.018],[.062,-.036],[.07,-.046],[.075,-.052],[.088,-.066],[.1,-.088],[.105,-.116],[.101,-.144],[.087,-.163],[.06,-.175],[.03,-.179],[0,-.18]];
function strOutline(kL,kW,n){const pts=[];STR_OUT.forEach(p=>pts.push(new T.Vector3(p[0]*kW,p[1]*kL,0)));for(let i=STR_OUT.length-2;i>0;i--){const p=STR_OUT[i];pts.push(new T.Vector3(-p[0]*kW,p[1]*kL,0));}
 const cv2=new T.CatmullRomCurve3(pts,true,'centripetal',.5);return cv2.getSpacedPoints(n).slice(0,n);}
/* placa abaulada: anéis do contorno que encolhem em direção ao centro; dir=+1 tampo, -1 fundo */
function strPlate(out,cy,arch,z0,dir,mat){const S=[1,.992,.975,.95,.9,.82,.72,.6,.47,.33,.2,.09,0],n=out.length,pos=[],uv=[],idx=[];let W=0,L=0;out.forEach(p=>{W=Math.max(W,Math.abs(p.x));L=Math.max(L,Math.abs(p.y));});
 const h=s=>arch*Math.pow(Math.max(0,1-Math.pow(s,2.4)),.82);
 S.forEach(s=>{for(let i=0;i<n;i++){const x=out[i].x*s,y=cy+(out[i].y-cy)*s;pos.push(x,y,z0+dir*h(s));uv.push(.5+x/(2*W),.5+y/(2*L));}});
 for(let k=0;k<S.length-1;k++)for(let i=0;i<n;i++){const a=k*n+i,b=k*n+(i+1)%n,c=(k+1)*n+i,d=(k+1)*n+(i+1)%n;if(dir>0)idx.push(a,d,b,a,c,d);else idx.push(a,b,d,a,d,c);}
 const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(pos,3));g.setAttribute('uv',new T.Float32BufferAttribute(uv,2));g.setIndex(idx);g.computeVertexNormals();return {mesh:new T.Mesh(g,mat),h:h};}
function strBand(out,s,za,zb,mat,out2){const n=out.length,pos=[],uv=[],idx=[];for(let i=0;i<=n;i++){const p=out[i%n];pos.push(p.x*s,p.y*s,za,p.x*s,p.y*s,zb);uv.push(i/n*6,0,i/n*6,1);}
 for(let i=0;i<n;i++){const a=i*2,b=a+1,c=a+2,d=a+3;if(out2)idx.push(a,b,c,b,d,c);else idx.push(a,c,b,b,c,d);}const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(pos,3));g.setAttribute('uv',new T.Float32BufferAttribute(uv,2));g.setIndex(idx);g.computeVertexNormals();return new T.Mesh(g,mat);}
/* filete (purfling): faixa escura acompanhando a borda, levemente acima da superfície abaulada */
function strPurf(out,cy,h,z0,dir,sa,sb){const n=out.length,pos=[],idx=[];[sa,sb].forEach(s=>{for(let i=0;i<n;i++){pos.push(out[i].x*s,cy+(out[i].y-cy)*s,z0+dir*(h(s)+.0004));}});
 for(let i=0;i<n;i++){const a=i,b=(i+1)%n,c=n+i,d=n+(i+1)%n;if(dir>0)idx.push(a,d,b,a,c,d);else idx.push(a,b,d,a,d,c);}const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(pos,3));g.setIndex(idx);g.computeVertexNormals();return new T.Mesh(g,STRT.purf);}
/* abertura em “f”: haste em S com olhos nas pontas (unidades do violino; k escala) */
function strFHole(k){const g=G(),H=.072*k,w=.0016*k,pts=[];for(let i=0;i<=20;i++){const t=i/20;pts.push([Math.sin((t-.5)*Math.PI)*.0055*k,-H/2+H*t]);}
 const sh=new T.Shape();pts.forEach((p,i)=>{const x=p[0]-w*(1-Math.abs(i/10-1)*.5);i?sh.lineTo(x,p[1]):sh.moveTo(x,p[1]);});for(let i=20;i>=0;i--){const p=pts[i];sh.lineTo(p[0]+w*(1-Math.abs(i/10-1)*.5),p[1]);}
 g.add(new T.Mesh(new T.ShapeGeometry(sh),STRT.fhole));[[.0055*k,H/2,.0034*k],[-.0055*k,-H/2,.0043*k]].forEach(e=>{const m=new T.Mesh(new T.CircleGeometry(e[2],18),STRT.fhole);m.position.set(e[0],e[1],0);g.add(m);});
 [[0,.006*k],[0,-.008*k]].forEach(n=>{const m=new T.Mesh(new T.PlaneGeometry(.006*k,.0012*k),STRT.fhole);m.position.set(n[0],n[1],0);g.add(m);});return g;}
/* cavalete com pés, recorte em coração e “rins” */
function strBridge(k,w,hgt){const sh=new T.Shape(),W=w/2;sh.moveTo(-W,0);sh.lineTo(-W*.55,0);sh.lineTo(-W*.5,hgt*.08);sh.quadraticCurveTo(0,hgt*.22,W*.5,hgt*.08);sh.lineTo(W*.55,0);sh.lineTo(W,0);
 sh.quadraticCurveTo(W*.95,hgt*.45,W*.72,hgt*.62);sh.quadraticCurveTo(W*.95,hgt*.85,W*.8,hgt);sh.quadraticCurveTo(0,hgt*1.07,-W*.8,hgt);sh.quadraticCurveTo(-W*.95,hgt*.85,-W*.72,hgt*.62);sh.quadraticCurveTo(-W*.95,hgt*.45,-W,0);
 const hole=(x,y,r)=>{const p=new T.Path();p.absellipse(x,y,r*1.4,r,0,Math.PI*2,false,0);sh.holes.push(p);};hole(0,hgt*.66,hgt*.07);hole(-W*.45,hgt*.42,hgt*.06);hole(W*.45,hgt*.42,hgt*.06);
 const g=new T.ExtrudeGeometry(sh,{depth:.0035*k,bevelEnabled:false,curveSegments:8});g.translate(0,0,-.00175*k);return new T.Mesh(g,STRT.bridge);}
/* instrumento completo: cfg = {kL,kW,rib,arch,neck,fb,chin,endpin}; eixo local: comprimento em +y, tampo voltado para +z */
function strInstrument(cfg){strTex();const g=G(),k=cfg.kL,out=strOutline(cfg.kL,cfg.kW,140),cy=-.01*k,rib=cfg.rib,ar=cfg.arch;
 const top=strPlate(out,cy,ar,0,1,STRT.top);g.add(top.mesh);const back=strPlate(out,cy,ar*.92,-rib,-1,STRT.back);g.add(back.mesh);
 g.add(strBand(out,.985,-.002*k,-rib+.002*k,STRT.rib,true));g.add(strBand(out,1,0,-.0028*k,STRT.rib,true));g.add(strBand(out,1,-rib+.0028*k,-rib,STRT.rib,true));
 g.add(strPurf(out,cy,top.h,0,1,.962,.974));g.add(strPurf(out,cy,back.h,-rib,-1,.962,.974));
 /* aberturas em f, um pouco abaixo da cintura, acompanhando a altura do abaulamento */
 [-1,1].forEach(sd=>{const f=strFHole(k);f.position.set(sd*.034*k*(cfg.kW/k),-.004*k,top.h(.5)+.0008*k);f.rotation.z=-sd*.12;if(sd<0)f.scale.x=-1;g.add(f);});
 const yTop=.18*k,zb=top.h(0),bridgeY=-.006*k,bH=cfg.bridgeH*k,bridgeZ=zb;const br=strBridge(k,.041*cfg.kW,bH);br.rotation.x=Math.PI/2;br.position.set(0,bridgeY,bridgeZ);g.add(br);
 /* braço, espelho de ébano (cônico, levemente inclinado), pestana, caixa das cravelhas e voluta */
 const neckL=cfg.neck,yNut=yTop+neckL,fbEnd=yTop-cfg.fb*.32,zNut=.022*k,zFbEnd=.036*k;
 const fb=new T.BoxGeometry(1,1,1),fp=fb.attributes.position;for(let i=0;i<fp.count;i++){const y=fp.getY(i),t=y+.5,wd=(.024+(.042-.024)*(1-t))*cfg.kW;fp.setX(i,fp.getX(i)*wd);fp.setZ(i,fp.getZ(i)*.006*k);fp.setY(i,fbEnd+(yNut-fbEnd)*t);fp.setZ(i,fp.getZ(i)+zFbEnd+(zNut-zFbEnd)*t);}
 fb.computeVertexNormals();g.add(new T.Mesh(fb,STRT.ebony));
 const nk=new T.CylinderGeometry(.0105*cfg.kW,.012*cfg.kW,neckL,16,1,false,Math.PI/2,Math.PI);const nm=new T.Mesh(nk,STRT.neck);nm.position.set(0,yTop+neckL/2,zNut-.006*k);g.add(nm);
 box(.03*cfg.kW,.012*k,.022*k,STRT.neck,0,yTop-.004*k,.006*k,g);
 box(.025*cfg.kW,.003*k,.005*k,M(0xe8dcc0),0,yNut,zNut+.003*k,g);
 const pbL=.075*k;[-1,1].forEach(sd=>box(.0045*cfg.kW,pbL,.02*k,STRT.neck,sd*.0095*cfg.kW,yNut+pbL/2,zNut-.004*k,g));box(.022*cfg.kW,pbL,.004*k,STRT.neck,0,yNut+pbL/2,zNut-.013*k,g);
 const sc=[];for(let i=0;i<=60;i++){const t=i/60,a=-Math.PI*.15+t*Math.PI*3.4,r=(.019-.0145*t)*k;sc.push(new T.Vector3(0,yNut+pbL+.012*k+Math.cos(a)*r,zNut-.004*k+Math.sin(a)*r));}
 const scc=new T.CatmullRomCurve3(sc);[[-1,.0062],[0,.0072],[1,.0062]].forEach(q=>{const m=new T.Mesh(new T.TubeGeometry(scc,80,q[1]*cfg.kW*.9,10,false),STRT.neck);m.position.x=q[0]*.0058*cfg.kW;g.add(m);});
 /* cravelhas de ébano, duas de cada lado */
 [.012,.028,.044,.06].forEach((d,i)=>{const sd=i%2?1:-1,y=yNut+d*k*(pbL/(.075*k));const p=cyl(.0028*k,.0036*k,.05*cfg.kW,STRT.ebony,sd*.026*cfg.kW,y,zNut-.004*k,g,'x',10);const hd=sph(.009*k,STRT.ebony,sd*.052*cfg.kW,y,zNut-.004*k,g);hd.scale.set(.45,1.05,.8);cyl(.0022*k,.0022*k,.004*k,STRT.pearl,sd*.058*cfg.kW,y,zNut-.004*k,g,'x',8);});
 /* estandarte de ébano, corda de fixação e botão */
 const tY0=bridgeY-.05*k,tY1=-.165*k,tZ=top.h(.55)+.008*k,ts=new T.Shape();ts.moveTo(-.021*cfg.kW,0);ts.lineTo(.021*cfg.kW,0);ts.quadraticCurveTo(.016*cfg.kW,-(tY0-tY1)*.6,.011*cfg.kW,-(tY0-tY1));ts.lineTo(-.011*cfg.kW,-(tY0-tY1));ts.quadraticCurveTo(-.016*cfg.kW,-(tY0-tY1)*.6,-.021*cfg.kW,0);
 const tp=new T.Mesh(new T.ExtrudeGeometry(ts,{depth:.006*k,bevelEnabled:true,bevelThickness:.0012*k,bevelSize:.001*k,bevelSegments:2}),STRT.ebony);tp.position.set(0,tY0,tZ-.003*k);tp.rotation.x=-.06;g.add(tp);
 cyl(.0045*k,.0045*k,.008*k,STRT.ebony,0,-.181*k,-rib*.5,g,null,12);
 /* queixeira (só violino): ébano, à esquerda do estandarte, no estilo das usadas no início do séc. XX */
 if(cfg.chin){const c=sph(.032,STRT.ebony,-.045*cfg.kW,-.152*k,top.h(.93)+.0045,g);c.scale.set(1.15,.72,.2);box(.012,.03,.022,STRT.silver,-.03*cfg.kW,-.178*k,-.01,g);}
 /* espigão de metal do violoncelo, com colar de ébano */
 if(cfg.endpin){cyl(.012*k*.5,.012*k*.5,.03,STRT.ebony,0,-.18*k-.012,-rib*.5,g,null,14);cyl(.0045,.0045,cfg.endpin,STRT.silver,0,-.18*k-.02-cfg.endpin/2,-rib*.5,g,null,10);g.userData.tipY=-.18*k-.02-cfg.endpin;g.userData.tipZ=-rib*.5;}
 /* cordas: tripa (as três agudas, cor de tripa) e a mais grave revestida de prata */
 const bTop=bridgeZ+bH;[-1.5,-.5,.5,1.5].forEach((q,i)=>{const xb=q*.0112*cfg.kW,xn=q*.0053*cfg.kW,xt=q*.009*cfg.kW,mat=i===0?STRT.silver:STRT.gut,r=(i===0?.00055:.00042-.00004*i)*k;
  const seg=(a,b)=>{const d=b.clone().sub(a),m=new T.Mesh(new T.CylinderGeometry(r,r,d.length(),6),mat);m.position.copy(a).add(b).multiplyScalar(.5);m.quaternion.setFromUnitVectors(new T.Vector3(0,1,0),d.normalize());g.add(m);};
  const A=new T.Vector3(xt,tY0,tZ+.004*k),B=new T.Vector3(xb,bridgeY,bTop),C=new T.Vector3(xn,yNut,zNut+.0055*k),D=new T.Vector3(xn*.6,yNut+.02*k,zNut-.002*k);seg(A,B);seg(B,C);seg(C,D);});
 g.userData.br={y:bridgeY,z:bTop,dxb:.0112*cfg.kW,dxn:.0053*cfg.kW,fbEnd,yNut,zNut:zNut+.0055*k};g.userData.rib=rib;g.userData.backZ=-rib-ar*.92;g.userData.len=[-.18*k,yNut+pbL+.03*k];return g;}
/* arco: vareta de pau-brasil com curvatura (cambra), cabeça com placa, talão de ébano com olho de madrepérola, virola e crina */
function strBow(L){strTex();const g=G(),pts=[];for(let i=0;i<=24;i++){const t=i/24;pts.push(new T.Vector3(t*L,-Math.sin(t*Math.PI)*.011*(L/.75)+.003*t,0));}
 const c=new T.CatmullRomCurve3(pts);g.add(new T.Mesh(new T.TubeGeometry(c,60,.0033*(L/.75),8,false),STRT.stick));
 const hd=box(.02,.016,.0075,STRT.stick,L+.004,-.004,0,g);hd.rotation.z=.35;box(.0025,.017,.0078,STRT.pearl,L+.014,-.006,0,g).rotation.z=.35;
 box(.046,.018,.013,STRT.ebony,.035,-.013,0,g);const ey=new T.Mesh(new T.CircleGeometry(.003,14),STRT.pearl);ey.position.set(.035,-.013,.0067);g.add(ey);const ey2=ey.clone();ey2.position.z=-.0067;ey2.rotation.y=Math.PI;g.add(ey2);
 cyl(.0045,.0045,.016,STRT.silver,.006,0,0,g,'x',10);cyl(.0042,.0042,.06,M(0x3a2a1a,{roughness:.8}),.08,0,0,g,'x',10);cyl(.0036,.0036,.035,STRT.silver,.125,0,0,g,'x',10);
 const hair=box(L-.055,.0007,.009,STRT.hair,(L+.055)/2,-.022,0,g);hair.rotation.z=Math.atan2(-.006,L);return g;}
/* estante de partitura em ferro fundido, de tripé, com tampo de madeira e partitura aberta (duas páginas) */
function strStand(h){strTex();const g=G();const hub=.46;[0,1,2].forEach(i=>{const a=i*Math.PI*2/3,d=new T.Vector3(Math.cos(a)*.24,-hub,Math.sin(a)*.24),m=new T.Mesh(new T.CylinderGeometry(.007,.006,d.length(),8),STRT.iron);m.position.set(d.x/2,hub+d.y/2,d.z/2);m.quaternion.setFromUnitVectors(new T.Vector3(0,1,0),d.clone().normalize());g.add(m);sph(.012,STRT.iron,d.x,.01,d.z,g);});
 cyl(.011,.011,h-hub,STRT.iron,0,hub+(h-hub)/2,0,g,null,10);sph(.017,STRT.iron,0,hub,0,g);
 const desk=G();desk.position.set(0,h,0);desk.rotation.x=-.33;box(.5,.36,.012,STRT.mah,0,.15,0,desk);box(.5,.025,.04,STRT.mah,0,-.03,.02,desk);
 [-.125,.125].forEach((x,i)=>{const p=new T.Mesh(new T.PlaneGeometry(.235,.31),STRT.paper);p.position.set(x,.16,.008);p.rotation.y=i?-.06:.06;desk.add(p);});g.add(desk);return g;}
/* cadeira de mogno com assento estofado em couro verde (como as poltronas da sala) */
function strChair(){strTex();const g=G(),sh=.46;[[-.19,-.18],[.19,-.18],[-.19,.18],[.19,.18]].forEach(p=>lathe([[.018,0],[.014,.08],[.019,.2],[.014,.34],[.02,sh-.04]],STRT.mah,p[0],0,p[1],g,10));
 box(.44,.05,.42,STRT.mah,0,sh-.025,0,g);const st=box(.42,.05,.4,STRT.seat,0,sh+.02,.005,g);st.scale.set(1,1,1);[-.19,.19].forEach(x=>{cyl(.014,.016,.5,STRT.mah,x,sh+.25,-.19,g,null,10);});
 box(.42,.07,.025,STRT.mah,0,sh+.47,-.19,g);box(.16,.36,.02,STRT.mah,0,sh+.24,-.195,g);box(.4,.025,.02,STRT.mah,0,sh+.06,-.19,g);g.userData.seatY=sh+.045;return g;}
/* monta o conjunto na sala de recepção; tudo fica num grupo marcado para o clique abrir o modo das cordas */
function strBuild(g){const root=G();root.userData.cordas='all';
 const VI={kL:1,kW:1,rib:.031,arch:.0155,neck:.13,fb:.27,chin:true,bridgeH:.033},VC={kL:2.12,kW:2.07,rib:.12,arch:.026,neck:.28,fb:.58,endpin:.32,bridgeH:.03};
 const chairA=strChair();chairA.position.set(5.75,0,3.55);chairA.rotation.y=-Math.PI/2-.25;root.add(chairA);
 const chairB=strChair();chairB.position.set(6.45,0,4.75);chairB.rotation.y=-Math.PI/2-.55;root.add(chairB);
 const chairC=strChair();chairC.position.set(7.35,0,3.75);chairC.rotation.y=-Math.PI/2-.1;root.add(chairC);
 /* violinos deitados sobre o fundo nos assentos, com o arco ao lado; a voluta passa um pouco da borda, o corpo apoia inteiro no assento */
 /* violinos em pé no assento, com o fundo apoiado no travessão do encosto (como o violoncelo, encostado na cadeira):
    a base do fundo fica no assento, a 5 cm da frente do encosto; a inclinação é a que leva o fundo a tocar o travessão superior */
 const putViolin=(ch,role,ang,dx)=>{const v=strInstrument(VI);v.userData.cordas=role;const w=G();w.add(v);const yB=v.userData.len[0],zB=v.userData.backZ,z0=.05,rail=ch.userData.seatY-.045+.47-ch.userData.seatY-.035,th=Math.atan2(z0+.1775,rail);
  v.rotation.x=-th;v.updateMatrix();const an=new T.Vector3(0,yB+.006,zB).applyMatrix4(v.matrix);v.position.sub(an);
  w.position.set(dx,ch.userData.seatY,z0);w.rotation.y=ang;ch.add(w);STR.items[role]=v;};
 putViolin(chairA,'v1',.12,.0);putViolin(chairB,'v2',-.12,.0);
 /* violoncelo apoiado: espigão no piso e fundo encostado na aresta frontal do assento da cadeira C.
    Inclina o instrumento ~20° para trás e procura, ao longo do fundo, o ponto cuja altura é a do assento; depois desloca tudo
    para esse ponto coincidir com a aresta e o espigão tocar o piso. */
 const vc=strInstrument(VC);vc.userData.cordas='vc';STR.items.vc=vc;const hold=G();hold.add(vc);vc.position.y=-vc.userData.tipY;vc.position.z=-vc.userData.tipZ;
 hold.rotation.x=-.36;const lean=G();lean.add(hold);lean.rotation.y=-Math.PI/2-.1;root.add(lean);root.updateMatrixWorld(true);
 const tipW=vc.localToWorld(new T.Vector3(0,vc.userData.tipY,vc.userData.tipZ)),seat=chairC.localToWorld(new T.Vector3(0,chairC.userData.seatY,.205));
 let best=null,bd=9;for(let dd=.3;dd<1.1;dd+=.005){const p=vc.localToWorld(new T.Vector3(0,vc.userData.tipY+dd,vc.userData.backZ*.96));const e=Math.abs((p.y-tipW.y)-seat.y);if(e<bd){bd=e;best=p;}}
 lean.position.set(seat.x-best.x+.006,-tipW.y,seat.z-best.z);
 /* Estantes laterais voltadas para o conjunto, fora da linha de visão dos instrumentos. */
 [[6.17,4.11,.68,'v1',.75],[6.01,5.40,.13,'v2',.75],[7.15,3.09,-.68,'vc',.72]].forEach(p=>{
  const s=strStand(p[3]==='vc'?.94:1.0);s.position.set(p[0],0,p[1]);s.rotation.y=-Math.PI/2+p[2];root.add(s);
  const desk=s.children[s.children.length-1],b=strBow(p[4]);b.userData.cordas=p[3];b.userData.L=p[4];
  b.position.set(-p[4]/2,.006,.026);desk.add(b);
  (STR.bows=STR.bows||{})[p[3]]=b;
  (STR.bowHome=STR.bowHome||{})[p[3]]={parent:desk,p:b.position.clone(),q:b.quaternion.clone()};
 });
 g.add(root);STR.grp=root;
 /* colisão: o visitante não atravessa o conjunto */
 return [4.90,7.95,2.46,5.66];}
/* ---- modo das cordas: aproximação suave, interface igual à do piano, sair parando ou continuando a música ---- */
function strGlide(to,ms){STR.glideTo=to;const fr={p:F.p.clone(),yaw:F.yaw,pitch:F.pitch},t0=performance.now();cancelAnimationFrame(STR.glideT);let dy=to.yaw-fr.yaw;while(dy>Math.PI)dy-=2*Math.PI;while(dy<-Math.PI)dy+=2*Math.PI;
 const step=()=>{const k=Math.min(1,(performance.now()-t0)/ms),e=k<.5?2*k*k:1-Math.pow(-2*k+2,2)/2;F.p.lerpVectors(fr.p,to.p,e);F.ys=F.p.y;F.yaw=fr.yaw+dy*e;F.pitch=fr.pitch+(to.pitch-fr.pitch)*e;if(k<1)STR.glideT=requestAnimationFrame(step);else STR.glideTo=null;};step();}
function strEnter(role){if(S.strLock&&role&&role!=='all'&&!STR.bow&&typeof arcoEnter==='function'){arcoEnter(role);return;}if(S.strLock||S.visit!=='recepcao'||!STR.grp)return;if(typeof waitArm==='function')waitArm();if(S.pianoLock)pianoExit(false,true);STR.prev={p:F.p.clone(),yaw:F.yaw,pitch:F.pitch,fov:F.fovT,fp:S.fp,ys:F.ys};STR.pick=false;
 /* reabrir o reprodutor com o conjunto tocando recupera a mesma sessão */if(MUS.inst==='cordas'&&MUS.state!=='idle'&&MUS.song)STR.songId=MUS.song;
 if(window.__joyEnd)window.__joyEnd();keys.w=keys.a=keys.s=keys.d=false;if(S.tab)closeSheet();
 if(!S.fp){const s=SETS.recepcao;F.p.set(s.O.x+s.spawn[0],s.O.y,s.O.z+s.spawn[2]);F.yaw=s.spawn[3];F.pitch=0;F.ys=F.p.y;}

 S.fp=true;S.strLock=true;document.body.classList.add('pnoOn');applyLook();
 const v=STR.view={center:SETS.recepcao.O.clone().add(new T.Vector3(6.31,.79,3.93)),yaw:-2.18,pitch:-.34};
 strLens(v);v.size=innerWidth+':'+innerHeight;
 F.fovT=v.fov;
 strGlide({p:strEye(v.yaw,v.pitch),yaw:v.yaw,pitch:v.pitch},850);
 strUI();trkUI();
}
/* O visitante orbita o centro do trio. A altura e o raio mantêm a câmera na sala. */
function strLens(v){
 const side=musicSide();
 const aspect=Math.max(.3,cam.aspect*(side?.52:1));
 v.radius=Math.min(3.56,Math.max(2.65,1.85/aspect));
 v.fov=Math.min(91,Math.max(side?50:(innerHeight<700?60:55),Math.atan(1.48/(v.radius*aspect))*360/Math.PI));
}
function strEye(yaw,pitch){
 const v=STR.view,r=v.radius*Math.cos(pitch);
 return v.center.clone().add(new T.Vector3(r*Math.sin(yaw),-v.radius*Math.sin(pitch)-1.62,r*Math.cos(yaw)));
}
function strClamp(){
 const v=STR.view;if(!v||STR.bow)return;
 cancelAnimationFrame(STR.glideT);STR.glideTo=null;
 const dy=F.yaw-v.yaw;
 F.yaw=v.yaw+Math.max(-.74,Math.min(.78,Math.atan2(Math.sin(dy),Math.cos(dy))));
 F.pitch=Math.max(-.61,Math.min(-.08,F.pitch));
 F.fovT=Math.max(v.fov*.64,Math.min(v.fov*1.13,F.fovT));
 F.p.copy(strEye(F.yaw,F.pitch));F.ys=F.p.y;
}
function strResize(){
 const v=STR.view;
 const key=innerWidth+':'+innerHeight;if(key===v.size)return;
 v.size=key;const zoom=v.fov?F.fovT/v.fov:1;
 strLens(v);
 if(STR.bow){
  const prev=ARCO.prev;prev.p=strEye(prev.yaw,prev.pitch);prev.fov=v.fov;
  if(ARCO.role==='trio'){F.fovT=v.fov;strGlide({p:strEye(v.yaw,v.pitch),yaw:v.yaw,pitch:v.pitch},300);}else arcoView();
 }else{F.fovT=v.fov*zoom;strClamp();}
}
/* X: encerra (para a música; os arcos voltam às estantes). keep (“Sair e escutar”): a música segue, o painel some e o visitante
   volta a andar, de onde estava antes de abrir o conjunto, olhando para os instrumentos. */
function strExit(quiet,keep){if(!S.strLock)return;STR.view=null;STR.glideTo=null;STR.pick=false;if(STR.bow&&typeof arcoExit==='function')arcoExit(false,true);cancelAnimationFrame(STR.glideT);if(!keep&&MUS.inst!=='piano')trkStop();S.strLock=false;document.body.classList.remove('pnoOn');pianoUI(null);
 const p=STR.prev;if(!quiet&&p){
  if(keep){const s=SETS.recepcao,to=p.fp?p.p.clone():new T.Vector3(s.O.x+s.spawn[0],s.O.y,s.O.z+s.spawn[2]),c=s.O.clone().add(new T.Vector3(6.31,.79,3.93)),d=c.sub(new T.Vector3(to.x,to.y+1.62,to.z));
   S.fp=true;F.fovT=p.fp?p.fov:fpFov('in');applyLook();strGlide({p:to,yaw:Math.atan2(-d.x,-d.z),pitch:Math.max(-.55,Math.min(.25,Math.atan2(d.y,Math.hypot(d.x,d.z))))},950);}
  else{F.p.copy(p.p);F.yaw=p.yaw;F.pitch=p.pitch;F.fovT=p.fov;F.ys=undefined;S.fp=p.fp;applyLook();}}
 trkUI();}
const STR_FORMS=[['violino','Violino solo'],['violoncelo','Violoncelo solo'],['cordas','Conjunto de cordas']];
function strPlaying(){return MUS.state!=='idle'&&MUS.inst!=='piano';}
function strUI(){
 if(!S.strLock||!PNO.ui)return;
 if(STR.bow){arcoUI();return;}
 musicPanel('cordas',STR.songId);
}
/* escolha dos instrumentos (Violino 1, Violino 2, Violoncelo, Trio): aparece depois do toque em “Tocar canções com o arco”; no Modo livre não há Trio */
function strPanelSync(u,free){const r=u.querySelector('.pl-roles'),b=u.querySelector('[data-pl="bows"]');if(!r||!b)return;r.hidden=!STR.pick;b.setAttribute('aria-expanded',String(!!STR.pick));const t=r.querySelector('[data-ab="trio"]');if(t)t.hidden=free;}
function strPlay(){if(STR.songId==='livre')return;STR.form='cordas';const same=MUS.inst===STR.form&&MUS.song===STR.songId;if(same&&MUS.state==='paused'){trkResume();return;}if(same&&MUS.state==='playing')return;MUS.mute=null;trkPlay(STR.songId,STR.form,{});}
/* toque num instrumento enquanto no modo: escolhe a formação correspondente */
const _sr=new T.Raycaster(),_sn=new T.Vector2();
function strTap(){/* toque nos instrumentos com o player aberto: sem efeito (sempre o conjunto) */}
{const u=()=>PNO.ui;setTimeout(()=>{const ui=u();if(!ui)return;
 ui.addEventListener('click',e=>{const b=e.target.closest('[data-s]');if(!b||b.tagName==='SELECT')return;const k=b.dataset.s;
  if(k==='play')strPlay();else if(k==='pause')trkPause();else if(k==='out')strExit();else if(k==='outk')strExit(false,true);});
 ui.addEventListener('change',e=>{const t=e.target;if(!t.dataset||!t.dataset.s)return;const was=MUS.state==='playing'&&MUS.inst!=='piano';
  if(t.dataset.s==='song'){STR.songId=t.value;if(strPlaying())trkStop();if(was)strPlay();}else if(t.dataset.s==='form'){STR.form=t.value;if(was)trkPlay(STR.songId,STR.form,{});else if(strPlaying())trkStop();}strUI();});},0);}
window.addEventListener('keydown',e=>{if(S.strLock&&e.key==='Escape'){/* Esc só recolhe a lista de músicas; a saída é pelo X */const pk=PNO.ui&&PNO.ui.querySelector('.pl-song-picker');if(pk)trkMenuOpen(pk,false,false);e.preventDefault();e.stopImmediatePropagation();}},true);
/* instala o conjunto na sala de recepção */
enrich('recepcao',(g,s)=>{const blk=strBuild(g);(s.surf.blk=s.surf.blk||[]).push(blk);});
