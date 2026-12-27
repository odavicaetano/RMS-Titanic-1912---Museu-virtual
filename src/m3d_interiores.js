
/* ===== MÓDULO 3d - acabamentos dos interiores públicos e das cabines (revisão de 2026) =====
   Acrescenta detalhes aos cenários já existentes (sem refazê-los) e cria a sala de recepção do convés D.
   Tudo aqui é reconstrução aproximada; as fontes e o que é suposição estão em CREDITOS.md. */
function enrich(id,fn){const s=SETS[id];if(!s)return;const b=s.build;s.build=g=>{b(g);fn(g,s);};}
/* forro em gesso com nervuras geométricas (estilo jacobino), visto só de baixo */
function strapCeil(g,w,d,x,y,z){const t=ctex(256,256,(c,W,H)=>{c.fillStyle='#f4f1e8';c.fillRect(0,0,W,H);c.strokeStyle='#d9d3c3';c.lineWidth=10;c.strokeRect(0,0,W,H);
  c.lineWidth=6;c.beginPath();c.moveTo(W/2,0);c.lineTo(W,H/2);c.lineTo(W/2,H);c.lineTo(0,H/2);c.closePath();c.stroke();c.beginPath();c.arc(W/2,H/2,46,0,PI*2);c.stroke();
  c.strokeStyle='#e8e2d2';c.lineWidth=3;c.beginPath();c.arc(W/2,H/2,30,0,PI*2);c.stroke();[[0,0],[W,0],[0,H],[W,H]].forEach(p=>{c.beginPath();c.arc(p[0],p[1],34,0,PI*2);c.stroke();});},w/2.2,d/2.2);
 const m=new T.Mesh(new T.PlaneGeometry(w,d),new T.MeshStandardMaterial({map:t,roughness:.8}));m.rotation.x=PI/2;m.position.set(x,y,z);g.add(m);return m;}
/* piso de ladrilhos de linóleo em padrão geométrico */
const linoTile=ctex(256,256,(c,w,h)=>{c.fillStyle='#e9e1cc';c.fillRect(0,0,w,h);c.fillStyle='#a8705a';c.fillRect(0,0,w/2,h/2);c.fillRect(w/2,h/2,w/2,h/2);c.fillStyle='#4a5a5e';
 [[w/2,h/2],[0,0],[w,0],[0,h],[w,h]].forEach(p=>{c.beginPath();c.moveTo(p[0],p[1]-26);c.lineTo(p[0]+26,p[1]);c.lineTo(p[0],p[1]+26);c.lineTo(p[0]-26,p[1]);c.closePath();c.fill();});c.strokeStyle='rgba(60,40,20,.35)';c.lineWidth=2;c.strokeRect(0,0,w,h);});
function floorOver(g,w,d,x,z,tex,r){const t=tex.clone();t.needsUpdate=true;t.repeat.set(w/(r||1.2),d/(r||1.2));const m=new T.Mesh(new T.PlaneGeometry(w,d),new T.MeshStandardMaterial({map:t,roughness:.55}));m.rotation.x=-PI/2;m.position.set(x,.004,z);g.add(m);return m;}
/* louça e copos em instâncias (uma chamada de desenho por tipo de peça) */
function tableware(g,places,opt){opt=opt||{};const m4=new T.Matrix4(),n=places.length;
 const pl=new T.InstancedMesh(new T.LatheGeometry([[0,-.006],[.07,-.006],[.084,0],[.118,.012],[.122,.013],[.116,.007],[.075,-.008],[0,-.008]].map(q=>new T.Vector2(q[0],q[1])),24),new T.MeshStandardMaterial({color:0xfbfaf4,roughness:.25,side:DS}),n);
 const rim=opt.rim?new T.InstancedMesh(new T.TorusGeometry(.1,.0035,4,24),new T.MeshStandardMaterial({color:0xc9a24a,metalness:.8,roughness:.3}),n):null;
 const gl=opt.glass?new T.InstancedMesh(new T.LatheGeometry([[0,.001],[.031,0],[.032,.0025],[.012,.006],[.0045,.014],[.0038,.045],[.006,.052],[.0038,.059],[.0045,.074],[.018,.084],[.031,.1],[.0365,.125],[.0345,.162],[.0328,.162],[.0345,.126],[.029,.102],[.016,.088],[0,.084]].map(q=>new T.Vector2(q[0],q[1])),20),new T.MeshStandardMaterial({color:0xe9f1f4,transparent:true,opacity:.34,roughness:.04,metalness:.1,side:DS,depthWrite:false}),n):null;
 const cup=opt.cup?new T.InstancedMesh(leiMug(opt.enam),new T.MeshStandardMaterial({vertexColors:true,roughness:.32,side:DS}),n):null;
 /* sombra de contato do prato e do copo */const dk=r=>new T.CircleGeometry(r,22),sh=new T.InstancedMesh(mqMerge([[dk(.132),0,0,.006,-PI/2],[dk(gl?.04:.05),-.112,.0004,.146,-PI/2]]),new T.MeshBasicMaterial({color:0x1a120a,transparent:true,opacity:.24,depthWrite:false}),n);sh.raycast=()=>{};
 const up=new T.Vector3(0,1,0),ang=p=>{const a=p[2]||0,b=p[3]||0,f=Math.abs(a)>.5?[a-b,a+b]:[0,b];return Math.atan2(f[0],f[1]);};
 const y=opt.y||.8,q=new T.Quaternion(),e=new T.Euler(PI/2,0,0),sc=new T.Vector3(1,1,1),v=new T.Vector3();
 places.forEach((p,i)=>{m4.makeTranslation(p[0],y+.008,p[1]);pl.setMatrixAt(i,m4);if(rim){q.setFromEuler(e);m4.compose(v.set(p[0],y+.017,p[1]),q,sc);rim.setMatrixAt(i,m4);}
  /* copo ou caneca adiante da faca, fora da aba do prato (raio .122); a asa fica para a mão direita, com pequena variação */const an=ang(p)+.05*Math.sin(i*2.7),gx=p[0]-.112*Math.cos(an)+.152*Math.sin(an),gz=p[1]+.112*Math.sin(an)+.152*Math.cos(an);if(gl){m4.makeTranslation(gx,y,gz);gl.setMatrixAt(i,m4);}if(cup){q.setFromAxisAngle(up,an+PI+.55+.45*Math.sin(i*1.9));m4.compose(v.set(gx,y,gz),q,sc);cup.setMatrixAt(i,m4);}q.setFromAxisAngle(up,an);m4.compose(v.set(p[0],y+.0016,p[1]),q,sc);sh.setMatrixAt(i,m4);});
 /* talheres: garfo à esquerda, faca e colher à direita de quem se senta */
 const ct=new T.InstancedMesh(mqMerge([[mqB(.008,.004,.12),.155,.003,-.03],[mqB(.024,.004,.016),.155,.004,.03],...[-.009,-.003,.003,.009].map(o=>[mqB(.003,.003,.045),.155+o,.005,.055]),[mqB(.012,.005,.09),-.152,.003,-.055],[mqB(.017,.002,.12),-.152,.004,.045],[mqB(.007,.004,.13),-.182,.003,-.03],[new T.SphereGeometry(.017,8,5,0,PI*2,0,PI/2),-.182,.001,.05]]),new T.MeshStandardMaterial({color:0xd4d6d8,metalness:.75,roughness:.3}),n);
 places.forEach((p,i)=>{q.setFromAxisAngle(up,ang(p));m4.compose(v.set(p[0],y,p[1]),q,sc);ct.setMatrixAt(i,m4);});
 [pl,cup].forEach(o=>{if(o)o.geometry.name='louca';});if(gl)gl.geometry.name='copo';if(rim){pl.userData.pal=rim;rim.userData.pal=pl;rim.geometry.name='louca';}[sh,pl,rim,gl,cup,ct].forEach(o=>{if(o)g.add(o);});}
/* ---- salões de jantar ---- */
enrich('jantar',g=>{
 /* 1ª classe (convés D): forro jacobino em relevo, piso de linóleo em ladrilhos, louça de borda dourada, copos e aparadores */
 strapCeil(g,14,10,0,3.08,0);floorOver(g,14,10,0,0,linoTile,.5);
 const p1=[];for(let x=-5;x<=5;x+=2.5)for(let z=-3.4;z<=3.4;z+=2.27){p1.push([x-.33,z,.6,-.6],[x+.33,z,-.6,.6],[x,z-.32,.6,.6],[x,z+.32,-.6,-.6]);}tableware(g,p1,{rim:true,glass:true,y:.79});
 [-6.5,6.5].forEach(x=>{const a=G();a.position.set(x,0,0);pc(a,bx(.55,.9,2.4),km(0xe9e6de),0,.45,0);pc(a,bx(.6,.05,2.45),km(0x6e2f1c),0,.92,0);pc(a,bx(.02,.6,2.2),km(0xd8d2c2),x<0?.28:-.28,.45,0);g.add(a);});
 /* 2ª classe (convés D, a ré): louça simples nas mesas compridas */
 const p2=[];[-2.4,0,2.4].forEach(z=>{for(let x=-4;x<=4;x+=.8)p2.push([x,13+z-.24,-.45,.7],[x,13+z+.24,.45,-.7]);});tableware(g,p2,{cup:true,y:.79});
 /* 3ª classe (convés F): pratos e canecas esmaltadas, sem toalha */
 const p3=[];[-2.5,0,2.5].forEach(z=>{for(let x=-4.4;x<=4.4;x+=.62)p3.push([x,24+z-.2,-.45,.62],[x,24+z+.2,.45,-.62]);});tableware(g,p3,{cup:true,enam:true,y:.79});});
/* ---- sala de recepção (convés D): ao pé da Grande Escadaria, antes do salão de jantar ---- */
/* ---- Sala de recepção da 1ª classe (convés D), ao pé da Grande Escadaria de vante.
   Configuração segundo as plantas do Titanic e as descrições do salão: a escadaria descia do convés C em dois lances laterais
   que partiam do patamar junto à antepara de vante; do patamar, um único lance largo e central descia em direção à popa e
   chegava ao piso da sala. Os três elevadores da 1ª classe ficavam à vante da escadaria; à ré, a sala dava para o salão de jantar.
   Ao pé da escada havia um grande candelabro de bronze dourado com 21 lâmpadas elétricas e, na parede em frente à escada,
   uma tapeçaria. A continuação para o convés E (lance mais estreito) não é reconstruída aqui.
   Sistema de eixos desta cena: x = −9 antepara de vante, x = +9 antepara de ré (salão de jantar); z = ±6 costados.
   Poço da escada: x −9…−5,2, z ±3,3, aberto até o forro do convés C (y 6,2). ---- */
const RC={rise:.172,run:.29,n:9,foot:-5.2,land:-7.8,yL:1.548,yC:3.1,cw:1.45,sz0:1.95,sz1:3.25,well:3.3,top:6.2};
/* pintura em perspectiva (trompe-l'oeil) da Grande Escadaria continuando para cima, na parede do topo dos lances:
   só indica a subida; ilustração do museu, não fotografia nem reconstrução exata */
function rcStairArt(){return ctex(768,512,(c,W,H)=>{const vx=W/2,vy=H*.30;
 const wall=c.createLinearGradient(0,0,0,H);wall.addColorStop(0,'#5a3a1e');wall.addColorStop(1,'#8a5a2c');c.fillStyle=wall;c.fillRect(0,0,W,H);
 /* painéis de carvalho nas paredes laterais */
 c.strokeStyle='rgba(40,22,8,.55)';c.lineWidth=3;for(let i=0;i<4;i++){const x0=10+i*42,x1=W-52-i*42;c.strokeRect(x0,40+i*18,30,H*.5-i*30);c.strokeRect(x1,40+i*18,30,H*.5-i*30);}
 /* cúpula de vidro iluminada ao fundo */
 const dm=c.createRadialGradient(vx,vy-70,10,vx,vy-70,190);dm.addColorStop(0,'rgba(255,246,214,.95)');dm.addColorStop(.5,'rgba(240,214,150,.45)');dm.addColorStop(1,'rgba(240,214,150,0)');c.fillStyle=dm;c.fillRect(0,0,W,vy+40);
 c.strokeStyle='rgba(120,90,40,.5)';c.lineWidth=2;for(let i=-5;i<=5;i++){c.beginPath();c.moveTo(vx,vy-150);c.lineTo(vx+i*36,vy-10);c.stroke();}c.beginPath();c.ellipse(vx,vy-10,190,26,0,PI,0);c.stroke();
 /* lance central subindo até o patamar, com degraus em perspectiva */
 const n=16,yb=H,yt=vy+40,wb=W*.62,wt=W*.20;
 for(let i=0;i<n;i++){const t0=i/n,t1=(i+1)/n,y0=yb-(yb-yt)*Math.pow(t0,.8),y1=yb-(yb-yt)*Math.pow(t1,.8),w0=wb-(wb-wt)*Math.pow(t0,.8),w1=wb-(wb-wt)*Math.pow(t1,.8),ym=(y0+y1)/2;
  c.fillStyle=i%2?'#a4733e':'#b8864c';c.beginPath();c.moveTo(vx-w0/2,y0);c.lineTo(vx+w0/2,y0);c.lineTo(vx+w1/2,ym);c.lineTo(vx-w1/2,ym);c.fill();
  c.fillStyle='#6e4520';c.beginPath();c.moveTo(vx-w1/2,ym);c.lineTo(vx+w1/2,ym);c.lineTo(vx+w1/2,y1);c.lineTo(vx-w1/2,y1);c.fill();
  c.fillStyle='rgba(212,170,90,.55)';c.fillRect(vx-w0/2,y0-2,w0,2);}
 /* patamar com o relógio entalhado */
 c.fillStyle='#6a4220';c.fillRect(vx-wt*.9,yt-70,wt*1.8,70);c.fillStyle='#3e2610';c.fillRect(vx-34,yt-64,68,58);c.fillStyle='#f1ead6';c.beginPath();c.arc(vx,yt-40,16,0,PI*2);c.fill();c.strokeStyle='#c9a24a';c.lineWidth=3;c.stroke();
 c.strokeStyle='#222';c.lineWidth=2;c.beginPath();c.moveTo(vx,yt-40);c.lineTo(vx,yt-51);c.moveTo(vx,yt-40);c.lineTo(vx+8,yt-40);c.stroke();
 /* balaustradas de ferro forjado com corrimão de carvalho, dos dois lados */
 [-1,1].forEach(sd=>{const xb=vx+sd*wb/2,xt=vx+sd*wt/2;c.strokeStyle='#1d1914';c.lineWidth=2;
  for(let k=0;k<=14;k++){const t=k/14,x=xb+(xt-xb)*Math.pow(t,.8),y=yb-(yb-yt)*Math.pow(t,.8),h=110*(1-t*.75);c.beginPath();c.moveTo(x,y);c.lineTo(x,y-h);c.stroke();
   if(k<14){c.beginPath();c.arc(x+sd*6*(1-t),y-h*.55,8*(1-t*.7),0,PI*2);c.stroke();}}
  c.strokeStyle='#5a3414';c.lineWidth=10;c.lineCap='round';c.beginPath();c.moveTo(xb,yb-112);c.lineTo(xt,yt-28);c.stroke();
  c.fillStyle='#6a3e18';c.fillRect(xb-sd*12-10,yb-150,20,150);c.fillStyle='#c9a24a';c.beginPath();c.arc(xb-sd*12,yb-158,10,0,PI*2);c.fill();});
 /* vinheta para fundir com a parede */
 const vg=c.createRadialGradient(W/2,H*.55,H*.35,W/2,H*.55,W*.62);vg.addColorStop(0,'rgba(0,0,0,0)');vg.addColorStop(1,'rgba(20,10,2,.55)');c.fillStyle=vg;c.fillRect(0,0,W,H);});}
/* Portal com perspectiva fora do eixo: o retângulo é uma janela para uma pequena cena independente.
   Nenhuma laje, degrau ou parede dessa cena existe fora do vão no cenário principal. */
function rcParallaxBuild(g,x,y){
 const W=3.6,H=2.4,D=3.15,st=new T.Scene(),eye=new T.PerspectiveCamera();
 st.background=new T.Color(0x292018);
 const target=new T.WebGLRenderTarget(window.innerWidth<900?480:768,window.innerWidth<900?320:512,{minFilter:T.LinearFilter,magFilter:T.LinearFilter,depthBuffer:true,stencilBuffer:false});
 target.texture.generateMipmaps=false;
 const portal=new T.Mesh(new T.PlaneGeometry(W,H),new T.MeshBasicMaterial({map:target.texture,side:T.FrontSide,toneMapped:false}));
 portal.position.set(x,y+H/2,0);portal.rotation.y=-PI/2;portal.visible=false;g.add(portal);
 g.userData.rcPortal=portal;g.userData.rcParallax={scene:st,camera:eye,target,x,y,W,H,D,last:null};
 const wood=triMat(woodGrainT('#a87a44',1,1),.55,{roughness:.45,metalness:.04}),
       tread=triMat(woodGrainT('#b88a52',1,1),.7,{roughness:.38,metalness:.04}),
       dark=triMat(woodGrainT('#694827',1,1),.55,{roughness:.65}),
       panel=mT(oakT,2,1,{roughness:.65}),gold=M(0xb99654,{roughness:.42,metalness:.4}),iron=M(0x28211b,{roughness:.6});
 const n=7,run=.29,rise=.172,lead=.22,sw=2.78,top=n*rise;
 // caixa interna com faces voltadas para dentro; o plano de renderização corta tudo no vão.
 const floor=new T.Mesh(new T.PlaneGeometry(D,W),dark);floor.rotation.x=-PI/2;floor.position.set(D/2,-.012,0);st.add(floor);
 const ceil=new T.Mesh(new T.PlaneGeometry(D,W),M(0x8d7254,{roughness:.9}));ceil.rotation.x=PI/2;ceil.position.set(D/2,3.25,0);st.add(ceil);
 wall(W,3.28,panel,D,1.62,0,-PI/2,st);
 [-1,1].forEach(sd=>{wall(D,3.28,panel,D/2,1.62,sd*W/2,sd>0?PI:0,st);
  pc(st,bx(D,.09,.10),wood,D/2,2.36,sd*(W/2-.05));
 });
 for(let i=0;i<n;i++){const h=(i+1)*rise,xx=lead+(i+.5)*run;
  pc(st,bx(run,h,sw),wood,xx,h/2,0);
  pc(st,bx(run+.018,.023,sw+.04),tread,xx-.008,h+.0115,0);
 }
 const land=D-lead-n*run;
 pc(st,bx(land,top,sw),wood,D-land/2,top/2,0);
 pc(st,bx(land,.025,sw),tread,D-land/2,top+.0125,0);
 [-1,1].forEach(sd=>{const z=sd*(sw/2-.06);
  rod(V(lead,.92,z),V(lead+n*run,top+.92,z),.048,.048,wood,st,8);
  rod(V(lead+n*run,top+.92,z),V(D-.12,top+.92,z),.048,.048,wood,st,8);
  for(let i=0;i<n;i++){const xx=lead+(i+.5)*run,yy=(i+1)*rise;cyl(.021,.025,.79,iron,xx,yy+.395,z,st,null,8);sph(.037,gold,xx,yy+.40,z,st);}
 });
 /* o mesmo painel do relógio do patamar (desenho, relevo e hora), em escala, encostado à parede do fundo */
 {const k=.44,r=clkRelief(true);r.scale.setScalar(k);r.rotation.y=-PI/2;r.position.set(D-.02,top+.04-1.65*k,0);st.add(r);}
 st.add(new T.HemisphereLight(0xfff1d4,0x483320,1.0));
 const key=new T.PointLight(0xffdfad,1.5,7,2);key.position.set(.55,2.8,0);st.add(key);
 const fill=new T.PointLight(0xffdfab,.5,5,2);fill.position.set(2.45,2.8,0);st.add(fill);
}
function rcPortalFrustum(x,y,z,W,H,D){
 const n=-x;if(n<.06)return null;
 return {left:-W/2-z,right:W/2-z,top:H-y,bottom:-y,near:n,far:n+D+4};
}
function rcParallaxView(){
 const s=SETS.recepcao;if(!s.g)return;const p=s.g.userData.rcPortal,v=s.g.userData.rcParallax;if(!p||!v)return;
 const x=cam.position.x-s.O.x-v.x,y=cam.position.y-s.O.y-v.y,z=cam.position.z-s.O.z;
 // Fora da primeira pessoa, volta a aparecer somente a antepara original, sem desenho da escada.
 const f=S.visit==='recepcao'&&S.fp?rcPortalFrustum(x,y,z,v.W,v.H,v.D):null;
 if(!f){p.visible=false;return;}
 if(v.last&&Math.hypot(x-v.last[0],y-v.last[1],z-v.last[2])<.012){p.visible=true;return;}
 const eye=v.camera;eye.position.set(x,y,z);eye.up.set(0,1,0);eye.lookAt(x+1,y,z);
 eye.near=f.near;eye.far=f.far;eye.projectionMatrix.makePerspective(f.left,f.right,f.top,f.bottom,f.near,f.far);
 eye.projectionMatrixInverse.copy(eye.projectionMatrix).invert();eye.updateMatrixWorld(true);
 const prev=R.getRenderTarget(),auto=R.autoClear,shadow=R.shadowMap.autoUpdate;
 try{R.autoClear=true;R.shadowMap.autoUpdate=false;R.setRenderTarget(v.target);R.render(v.scene,eye);v.last=[x,y,z];p.visible=true;}
 catch(err){p.visible=false;console.warn('Parallax da recepção indisponível',err);}
 finally{R.setRenderTarget(prev);R.autoClear=auto;R.shadowMap.autoUpdate=shadow;}
}
/* tapeçaria: um painel de Aubusson na parede da recepção é citado em descrições do salão, mas não há foto dele a bordo. O desenho é estilizado e novo:
   verdura com árvores, clareira e dois cervos, barra de folhagem e a trama visível do tecido, em cores baixas de lã */
function rcTapestry(){return ctex(1024,836,(c,W,H)=>{let sd=11;const r=()=>(sd=(sd*16807)%2147483647)/2147483647,leaf=(x,y,s,a,k)=>{c.save();c.translate(x,y);c.rotate(a);c.fillStyle=k;c.beginPath();c.moveTo(-s,0);c.quadraticCurveTo(0,-s*.55,s,0);c.quadraticCurveTo(0,s*.55,-s,0);c.fill();c.restore();},pick_=q=>q[r()*q.length|0];
 c.fillStyle='#4a3620';c.fillRect(0,0,W,H);const B=92,sk=c.createLinearGradient(0,B,0,H*.6);sk.addColorStop(0,'#b9b190');sk.addColorStop(1,'#cbbf98');c.fillStyle=sk;c.fillRect(B,B,W-2*B,H-2*B);c.save();c.beginPath();c.rect(B,B,W-2*B,H-2*B);c.clip();
 [['#9aa184',.44,16],['#848c66',.5,22],['#6f774c',.58,20]].forEach(([k,y,a],j)=>{c.fillStyle=k;c.beginPath();c.moveTo(0,H);for(let x=0;x<=W;x+=12)c.lineTo(x,H*y+Math.sin(x*.008+j*2)*a+Math.sin(x*.031+j)*a*.3);c.lineTo(W,H);c.fill();});
 for(let i=0;i<900;i++){const y=H*(.6+r()*.3);leaf(r()*W,y,5+r()*7,r()*3,pick_(['#5d6640','#7d8353','#8a8658','#4f5a3a']));}
 [[215,.68,1.15],[330,.6,.7],[820,.7,1.25],[700,.58,.62],[560,.55,.45]].forEach(([x,y,s])=>{c.strokeStyle='#4b3a26';c.lineWidth=20*s;c.lineCap='round';c.beginPath();c.moveTo(x,H*y+30*s);c.quadraticCurveTo(x+14*s,H*y-90*s,x-6*s,H*y-190*s);c.stroke();c.lineWidth=8*s;[[-1,-110],[1,-140]].forEach(q=>{c.beginPath();c.moveTo(x+4*s,H*y+q[1]*s+30*s);c.quadraticCurveTo(x+q[0]*40*s,H*y+q[1]*s,x+q[0]*66*s,H*y+(q[1]-46)*s);c.stroke();});
  for(let i=0;i<520;i++){const a=r()*6.28,d=Math.sqrt(r())*122*s,px=x+Math.cos(a)*d*1.05,py=H*y-215*s+Math.sin(a)*d*.8;leaf(px,py,(7+r()*8)*s,r()*3.1,pick_(['#3f4a30','#4f5c38','#66703f','#828250','#39452f']));}});
 /* dois cervos na clareira */[[470,.735,1,'#8b6a44'],[590,.755,-.85,'#77593a']].forEach(([x,y,s,k])=>{c.save();c.translate(x,H*y);c.scale(s,Math.abs(s));c.fillStyle=c.strokeStyle=k;c.beginPath();c.ellipse(0,0,44,20,0,0,7);c.fill();c.beginPath();c.moveTo(30,-8);c.lineTo(58,-52);c.lineTo(70,-46);c.lineTo(46,8);c.fill();c.beginPath();c.ellipse(72,-54,17,8,.25,0,7);c.fill();c.lineWidth=5;[[-34,10,-38,56],[-22,12,-18,56],[24,12,20,56],[34,8,40,54]].forEach(q=>{c.beginPath();c.moveTo(q[0],q[1]);c.lineTo(q[2],q[3]);c.stroke();});if(s>0){c.strokeStyle='#5b452c';c.lineWidth=3;[-1,1].forEach(q=>{c.beginPath();c.moveTo(64,-60);c.quadraticCurveTo(62+q*18,-84,58+q*10,-104);c.moveTo(64+q*8,-78);c.lineTo(66+q*20,-92);c.stroke();});}c.restore();});c.restore();
 /* barra: fundo escuro, festão de folhas e flores */c.strokeStyle='#a98a52';c.lineWidth=5;c.strokeRect(B,B,W-2*B,H-2*B);c.strokeRect(22,22,W-44,H-44);const bd=(x,y)=>{for(let i=0;i<7;i++)leaf(x+(r()-.5)*44,y+(r()-.5)*44,8+r()*7,r()*3.1,pick_(['#66703f','#828250','#8d7a48','#525c38']));if(r()>.55){const k=pick_(['#8c4a3a','#a98a52','#5c6a7c','#b7a06c']);for(let i=0;i<5;i++){c.fillStyle=k;c.beginPath();c.arc(x+Math.cos(i*1.257)*8,y+Math.sin(i*1.257)*8,6.5,0,7);c.fill();}c.fillStyle='#d2bf86';c.beginPath();c.arc(x,y,4.5,0,7);c.fill();}};
 for(let x=57;x<W-40;x+=36){bd(x,57);bd(x,H-57);}for(let y=93;y<H-80;y+=36){bd(57,y);bd(W-57,y);}
 /* trama da lã */for(let y=0;y<H;y+=3){c.fillStyle=y%6?'rgba(30,20,10,.1)':'rgba(255,240,205,.07)';c.fillRect(0,y,W,1.3);}for(let x=0;x<W;x+=5){c.fillStyle='rgba(30,20,10,.055)';c.fillRect(x,0,1.4,H);}for(let i=0;i<2600;i++){c.fillStyle=i%2?'rgba(40,28,14,.1)':'rgba(240,224,186,.09)';c.fillRect(r()*W,r()*H,8+r()*22,1.6);}c.fillStyle='rgba(120,96,58,.14)';c.fillRect(0,0,W,H);});}
/* candelabro de bronze dourado com 21 lâmpadas, sobre pedestal no pé da escadaria (desenho aproximado) */
function rcCandelabra(g,x,z){const a=G();a.position.set(x,0,z);g.add(a);const gold=M(0xc9a24a,{metalness:.8,roughness:.3}),bulb=new T.MeshStandardMaterial({color:0xfff6dc,emissive:0xffe0a8,emissiveIntensity:1.1});
 lathe([[.24,0],[.24,.08],[.18,.12],[.15,.2],[.15,.82],[.2,.88],[.22,.95],[0,.95]],km(0x6e4220),0,0,0,a,16);
 lathe([[.12,.95],[.1,1.02],[.05,1.08],[.045,1.9],[.07,1.95],[.03,2.08],[0,2.12]],gold,0,0,0,a,14);
 const ring=(n,r,y,up)=>{for(let i=0;i<n;i++){const t=i/n*PI*2+(n===12?.26:0),bx_=Math.cos(t)*r,bz=Math.sin(t)*r;
  rod(V(0,y-.05,0),V(bx_*.55,y-.12,bz*.55),.012,.012,gold,a,5);rod(V(bx_*.55,y-.12,bz*.55),V(bx_,y,bz),.012,.012,gold,a,5);
  cyl(.022,.016,.05,gold,bx_,y+.02,bz,a,null,8);sph(.03,bulb,bx_,y+.075,bz,a);}};
 ring(12,.36,1.55);ring(8,.22,1.78);sph(.035,bulb,0,2.16,0,a);
 const L=new T.PointLight(0xffd9a0,.6,7,2);L.position.set(0,1.9,0);a.add(L);return a;}
/* portões dos elevadores (grade de bronze); a posição exata em relação à sala é aproximada */
/* grade pantográfica em volume: barras de latão em dois planos, treliça que se cruza entre elas, rebites, montante de fecho com puxador.
   O plano antigo continua ali, invisível: é ele que o museu usa para abrir, fechar e receber o toque, e a grade em volume se move com ele.
   lgPan(p, g, cor): p = plano da grade; g = sala, que recebe a parte fixa (trilhos, soleira e moldura) */
let _lg=null;function lgPan(p,g,c){_lg=_lg||{hid:new T.MeshBasicMaterial({visible:false,side:DS}),br:new T.MeshStandardMaterial({vertexColors:true,metalness:.72,roughness:.36,emissive:0x140e04}),wd:new T.MeshStandardMaterial({vertexColors:true,roughness:.5,metalness:.03})};
 const q=p.geometry.parameters,w=q.width,h=q.height,B=0xc39a4c,D=0x9a7634;p.material=_lg.hid;
 const m=new T.Mesh(fnGet('lgp'+w+'|'+h,()=>{const L=[],n=Math.max(8,Math.round(w/.095)),d=(w-.09)/n,x=i=>-w/2+.03+i*d,H=h-.09,R=5,rh=(H-.12)/R,an=Math.atan2(rh*.5,d),l=Math.hypot(d,rh*.5);
  for(let i=1;i<n;i++)L.push([fnB(.011,H,.007),i%2?B:D,x(i),0,i%2?.006:-.006]);for(let i=0;i<n;i++)for(let k=0;k<R;k++){const y=-H/2+.06+rh*(k+.5);L.push([fnB(l,.009,.003),B,x(i)+d/2,y,.0125,0,0,i%2?an:-an],[fnB(l,.009,.003),D,x(i)+d/2,y,-.0125,0,0,i%2?-an:an]);}
  for(let i=1;i<n;i++)for(let k=0;k<R;k++)L.push([fnC(.0065,.0065,.032,6),B,x(i),-H/2+.06+rh*(k+.5)+(i%2?1:-1)*rh*.25,0,PI/2]);
  L.push([fnB(.022,h-.05,.026),B,-w/2+.02,0,0],[fnB(.04,h-.05,.03),B,w/2-.032,0,0],[fnB(w-.04,.014,.018),D,0,h/2-.035,0],[fnB(w-.04,.014,.018),D,0,-h/2+.035,0]);
  /* puxador nas duas faces, a 1,05 m do piso */const y=-h/2+1.05;[-1,1].forEach(s=>L.push([fnB(.03,.17,.004),D,w/2-.032,y,s*.017],[fnC(.006,.006,.11,8),B,w/2-.032,y,s*.046],[fnC(.005,.005,.03,8),B,w/2-.032,y+.05,s*.032,PI/2],[fnC(.005,.005,.03,8),B,w/2-.032,y-.05,s*.032,PI/2]));return L;}),_lg.br);m.userData.door='lift';p.add(m);
 if(g){const a=G();a.position.copy(p.position);a.rotation.copy(p.rotation);a.userData.lg=1;g.add(a);const t=new T.Mesh(fnGet('lgt'+w+'|'+h,()=>[[fnB(w+.02,.036,.05),D,0,h/2-.002,0],[fnB(w+.02,.01,.056),B,0,-h/2+.005,0],[fnB(w+.02,.006,.01),D,0,-h/2+.013,.012],[fnB(w+.02,.006,.01),D,0,-h/2+.013,-.012]]),_lg.br);a.add(t);
  const k=fnDark(c||0x5a3317,1.12),f=new T.Mesh(fnGet('lgf'+w+'|'+h+'|'+k,()=>{const L=[];[-1,1].forEach(s=>L.push([fnB(.02,h,.034),k,s*(w/2+.008),0,.012],[fnB(.012,h,.046),k,s*(w/2+.022),0,.012]));L.push([fnB(w+.06,.02,.046),k,0,h/2+.024,.012]);return L;}),_lg.wd);a.add(f);}
 return p;}
/* almofada em relevo para lambris: moldura de quatro filetes e campo saliente. (x,y,z) = centro, ry = giro, w × h = medida externa */
function lgPanel(L,x,y,z,ry,w,h,c){const cs=Math.cos(ry),sn=Math.sin(ry),at=(u,v,d,W,H,D,k)=>L.push([fnB(W,H,D),k,x+u*cs+d*sn,y+v,z-u*sn+d*cs,0,ry,0]),k=fnDark(c,1.18);[-1,1].forEach(s=>{at(s*(w/2-.012),0,.007,.024,h,.014,k);at(0,s*(h/2-.012),.007,w-.048,.024,.014,k);});at(0,0,.004,w-.1,h-.1,.008,c);at(0,0,.0065,w-.15,h-.15,.013,k);}
let _rcGr=null;function rcGateMat(){if(!_rcGr)_rcGr=new T.MeshStandardMaterial({map:ctex(64,128,(c,w,h)=>{c.clearRect(0,0,w,h);c.strokeStyle='#caa25a';c.lineWidth=2;for(let i=4;i<w;i+=8){c.beginPath();c.moveTo(i,4);c.lineTo(i,h-4);c.stroke();}
  c.lineWidth=3;c.strokeRect(2,2,w-4,h-4);for(let y=20;y<h;y+=36){c.beginPath();c.moveTo(2,y);c.lineTo(w-2,y);c.stroke();}}),transparent:true,alphaTest:.3,side:DS,metalness:.6,roughness:.35});return _rcGr;}
/* interior da cabine visto pela grade: painéis de mogno, teto claro, corrimão de latão e cantos escuros, pintados numa textura só (sem luz a mais) */
let _rcCb=null;function rcCabBack(g,x,y,z,ry,w){if(!_rcCb)_rcCb=new T.MeshBasicMaterial({map:ctex(128,256,(c,W,H)=>{c.fillStyle='#4a2212';c.fillRect(0,0,W,H);const f=[22,34,84,176];/* fundo da cabine */c.fillStyle='#6b3319';c.fillRect(f[0],f[1],f[2],f[3]);
 c.fillStyle='#d9cdb0';c.beginPath();c.moveTo(0,0);c.lineTo(W,0);c.lineTo(f[0]+f[2],f[1]);c.lineTo(f[0],f[1]);c.fill();c.fillStyle='#5d4a37';c.beginPath();c.moveTo(0,H);c.lineTo(W,H);c.lineTo(f[0]+f[2],f[1]+f[3]);c.lineTo(f[0],f[1]+f[3]);c.fill();
 c.strokeStyle='#8a4a26';c.lineWidth=2;[0,1].forEach(i=>[[40,62],[112,86]].forEach(q=>{c.strokeRect(f[0]+7+i*38,q[0],32,q[1]);}));c.strokeStyle='#2f140a';c.lineWidth=1.5;[[0,0,f[0],f[1]],[W,0,f[0]+f[2],f[1]],[0,H,f[0],f[1]+f[3]],[W,H,f[0]+f[2],f[1]+f[3]]].forEach(q=>{c.beginPath();c.moveTo(q[0],q[1]);c.lineTo(q[2],q[3]);c.stroke();});
 c.strokeStyle='#d8b25e';c.lineWidth=3;c.beginPath();c.moveTo(0,150);c.lineTo(f[0],138);c.lineTo(f[0]+f[2],138);c.lineTo(W,150);c.stroke();const l=c.createRadialGradient(W/2,16,2,W/2,16,120);l.addColorStop(0,'rgba(255,236,190,.85)');l.addColorStop(.25,'rgba(255,220,160,.3)');l.addColorStop(1,'rgba(255,210,150,0)');c.fillStyle=l;c.fillRect(0,0,W,H);
 const e=c.createLinearGradient(0,0,W,0);e.addColorStop(0,'rgba(8,4,2,.72)');e.addColorStop(.25,'rgba(8,4,2,.12)');e.addColorStop(.75,'rgba(8,4,2,.12)');e.addColorStop(1,'rgba(8,4,2,.72)');c.fillStyle=e;c.fillRect(0,0,W,H);const b=c.createLinearGradient(0,H*.55,0,H);b.addColorStop(0,'rgba(8,4,2,0)');b.addColorStop(1,'rgba(8,4,2,.6)');c.fillStyle=b;c.fillRect(0,0,W,H);})});
 const p=new T.Mesh(new T.PlaneGeometry(w||1,2.2),_rcCb);p.position.set(x,y,z);p.rotation.y=ry;p.userData.noEdge=true;g.add(p);return p;}
function rcLiftGate(g,s,x,z){rcGateMat();
 const fr=km(0xe9e4d6);pc(g,bx(.08,2.3,.08),fr,x+.05,1.15,z-.47);pc(g,bx(.08,2.3,.08),fr,x+.05,1.15,z+.47);pc(g,bx(.08,.1,1.02),fr,x+.05,2.32,z);
 pc(g,bx(.02,2.2,.86),km(0x2b241c),x+.01,1.1,z);const p=new T.Mesh(new T.PlaneGeometry(.86,2.2),_rcGr);rcCabBack(g,x+.028,1.1,z,PI/2,.86);p.position.set(x+.066,1.1,z);p.rotation.y=PI/2;p.userData.door='lift';g.add(p);npGate(g,p,.86,2.2,0xe9e4d6);
 (s.doors=s.doors||[]).push({p:[x,0,z],n:[1,0],t:'lift'});}
SETS.recepcao={n:'Sala de recepção da 1ª classe (convés D)',ph:'Titanic reception room D deck',c:[-1,1.6,0],r:22,spawn:[7,0,0,PI/2],build(g){
 const w=18,d=12,h=3.1,R=RC;room(w,h,d,whiteT,carpetP,g,0,0);
 /* tapete com padrão discreto (cor e desenho exatos não documentados) */
 floorOver(g,w,d,0,0,ctex(128,128,(c,W,H)=>{c.fillStyle='#5a2e26';c.fillRect(0,0,W,H);c.strokeStyle='#7a4a34';c.lineWidth=3;c.strokeRect(10,10,W-20,H-20);c.fillStyle='#6e3c2e';c.beginPath();c.arc(W/2,H/2,18,0,PI*2);c.fill();
  c.strokeStyle='#8a5a3c';c.lineWidth=2;c.beginPath();c.moveTo(W/2,14);c.lineTo(W-14,H/2);c.lineTo(W/2,H-14);c.lineTo(14,H/2);c.closePath();c.stroke();}),1.4).position.y=.002;
 /* forro em painéis: inteiro à ré do poço, e só nas faixas laterais acima do poço da escada */
 strapCeil(g,9-R.foot,d,(R.foot+9)/2,h-.02,0);
 strapCeil(g,R.foot+9,d/2-R.well,(-9+R.foot)/2,h-.02,(R.well+d/2)/2);strapCeil(g,R.foot+9,d/2-R.well,(-9+R.foot)/2,h-.02,-(R.well+d/2)/2);
 /* tapetes sob os grupos de poltronas */
 [[-2.3,-3.9],[-2.3,3.9],[1.8,-3.9],[1.8,3.9],[5.9,-3.9]].forEach(p=>floorOver(g,2.8,2.4,p[0],p[1],carpetG,1.6));
 [-6,-2,2,6].forEach(x=>{win(g,x,1.8,d/2-.03,PI,1.3,1.8);win(g,x,1.8,-d/2+.03,0,1.3,1.8);});
 /* ---- escadaria ---- */
 const oak=triMat(woodGrainT('#80552f',1,1),.55,{roughness:.48,metalness:.04}),oakD=triMat(woodGrainT('#65401f',1,1),.55,{roughness:.48,metalness:.04}),pan=km(0xeeeae0),wm=whiteT.clone();wm.needsUpdate=true;
 const wallM=new T.MeshStandardMaterial({map:wm,side:DS,roughness:.7});wm.repeat.set(3.2,4);
 /* lance central: 9 degraus de 17,2 cm, do piso (x −5,2) até o patamar (x −7,8), largura 2,9 m */
 for(let i=0;i<R.n;i++){const hh=R.rise*(i+1);pc(g,bx(R.run,hh,R.cw*2),oak,R.foot-R.run*(i+.5),hh/2,0);pc(g,bx(R.run+.02,.012,R.cw*2+.02),oakD,R.foot-R.run*(i+.5)+.01,hh+.006,0);}
 /* patamar junto à antepara de vante */
 pc(g,bx(9+R.land,R.yL-.06,R.sz1*2),pan,(-9+R.land)/2,(R.yL-.06)/2,0);pc(g,bx(9+R.land,.06,R.sz1*2),oak,(-9+R.land)/2,R.yL-.03,0);
 /* lances laterais: do patamar sobem em direção à popa até o convés C */
 [-1,1].forEach(sd=>{const zc=sd*(R.sz0+R.sz1)/2,wz=R.sz1-R.sz0;for(let i=0;i<R.n;i++){const hh=R.yL+R.rise*(i+1),xx=R.land+R.run*(i+.5);pc(g,bx(R.run,hh-R.rise,wz),pan,xx,(hh-R.rise)/2,zc);pc(g,bx(R.run,R.rise,wz),oak,xx,hh-R.rise/2,zc);pc(g,bx(R.run+.02,.012,wz+.02),oakD,R.land+R.run*(i+.5)-.01,hh+.006,zc);}
  /* vão entre o lance central e o lateral: fechado por baixo, como na escada real */
  for(let i=0;i<R.n;i++){const hh=R.rise*(i+1);pc(g,bx(R.run,hh,R.sz0-R.cw),oakD,R.foot-R.run*(i+.5),hh/2,sd*(R.cw+R.sz0)/2);}
 });
 /* faixa do convés C ao topo dos lances laterais (x −5,2…−4,2) */
 pc(g,bx(1,.06,R.well*2),km(0x5a2e26),R.foot+.5,R.yC-.034,0);
 /* paredes do poço da escada (painéis brancos), abertas até o forro do convés C */
 [-1,1].forEach(sd=>{wall(9+R.foot,R.top,wallM,(-9+R.foot)/2,R.top/2,sd*R.well,0,g);wall(1,R.top-R.yC,wallM,R.foot+.5,R.yC+(R.top-R.yC)/2,sd*R.well,0,g);});
 wall(R.well*2,R.top-h,wallM,-9+.01,h+(R.top-h)/2,0,PI/2,g);
 wall(R.well*2,R.top-R.yC,wallM,R.foot+1,R.yC+(R.top-R.yC)/2,0,-PI/2,g);
 {const c=new T.Mesh(new T.PlaneGeometry(9+R.foot+1,R.well*2),M(0xf2eee2));c.rotation.x=PI/2;c.position.set((-9+R.foot+1)/2,R.top,0);g.add(c);}
 /* borda do piso do convés C vista de baixo (viga) */
 pc(g,bx(.25,.3,R.well*2),km(0xeeeae0),R.foot+.12,h-.158,0);
 /* balaustradas de ferro forjado com corrimão de carvalho */
 balustrade([[R.foot,0,-R.cw-.04,R.land,R.yL,-R.cw-.04],[R.foot,0,R.cw+.04,R.land,R.yL,R.cw+.04],
  [R.land,R.yL,-R.sz0+.04,R.foot,R.yC,-R.sz0+.04],[R.land,R.yL,R.sz0-.04,R.foot,R.yC,R.sz0-.04],
  [R.land,R.yL,-R.cw-.04,R.land,R.yL,-R.sz0+.04],[R.land,R.yL,R.cw+.04,R.land,R.yL,R.sz0-.04],
  [R.foot+.04,R.yC,-R.sz0+.04,R.foot+.04,R.yC,R.sz0-.04]],g,oakD);
 /* corrimão encostado nas paredes externas dos lances laterais */
 [-1,1].forEach(sd=>rod(V(R.land,R.yL+.9,sd*(R.well-.05)),V(R.foot,R.yC+.9,sd*(R.well-.05)),.03,.03,oakD,g,6));
 /* colunas decorativas nos cantos do poço e no meio da sala */
 [[-4.9,-3.55],[-4.9,3.55],[2.6,-2.3],[2.6,2.3]].forEach(p=>colm(g,p[0],p[1],h,0xeeeae0));
 /* candelabro de 21 lâmpadas no pé da escadaria */
 rcCandelabra(g,R.foot+.15,-R.cw-.35);
 /* tapeçaria em frente à escada (desenho estilizado, sem fotografia) */
 {const tm=new T.MeshStandardMaterial({map:rcTapestry(),roughness:1}),t=new T.Mesh(new T.PlaneGeometry(2.3,1.875),tm);t.position.set(w/2-.095,1.75,-1.9);t.rotation.y=-PI/2;g.add(t);
  pc(g,bx(.05,1.98,2.42),km(0x5a3a1c),w/2-.06,1.75,-1.9);
  pc(g,bx(.05,.06,2.5),km(0xc9a24a),w/2-.05,2.72,-1.9);}
 /* sem placas explicativas no cenário (curadoria v73): a transição e o que não foi reconstruído ficam na ficha e nos créditos */
 /* Janela de parallax: geometria em uma cena isolada, nunca no volume da recepção. */
 rcParallaxBuild(g,R.foot+.97,R.yC+.05);
 pc(g,bx(.05,.08,3.8),km(0xc9a24a),R.foot+.96,R.yC+2.49,0);
 /* poltronas de vime, sofás, mesinhas e palmeiras */
 [[-2.3,-3.9],[-2.3,3.9],[1.8,-3.9],[1.8,3.9],[5.9,-3.9]].forEach((p,i)=>grp(g,p[0],p[1],4,i%2?WICK:0xb79a68,MAHc,1.0));
 [[-1.5,-d/2+.5,0],[-1.5,d/2-.5,PI],[4.6,-d/2+.5,0],[4.6,d/2-.5,PI]].forEach(p=>sofa(g,p[0],p[1],p[2],GRN,2));
 [[8.3,-5.3],[-4.3,5.4],[-4.3,-5.4]].forEach(p=>palm(g,p[0],p[1]));
 [-3.2,1.2,5.6].forEach(x=>lamp(x,h-.1,0,g,.9,16));lamp(-7,R.top-.1,0,g,.8,12);lamp(-7.2,h-.1,4.7,g,.5,8);lamp(-7.2,h-.1,-4.7,g,.4,8);},
 /* piso: o poço da escada fica fora do piso plano; lance central e lances laterais degrau a degrau (17,2 cm), patamar contínuo
    e faixa do convés C no topo */
 surf:[[-5.2,8.6,-5.6,5.6,0],[-8.6,-5.2,-5.6,-3.45,0],[-8.6,-5.2,3.45,5.6,0],
  [-7.8,-5.2,-1.4,1.4,p=>RC.rise*Math.max(1,Math.min(RC.n,Math.floor((RC.foot-p.x)/RC.run)+1))],
  [-8.85,-7.8,-3.15,3.15,RC.yL],
  [-7.8,-5.2,1.98,3.15,p=>RC.yL+RC.rise*Math.max(1,Math.min(RC.n,Math.floor((p.x-RC.land)/RC.run)+1))],
  [-7.8,-5.2,-3.15,-1.98,p=>RC.yL+RC.rise*Math.max(1,Math.min(RC.n,Math.floor((p.x-RC.land)/RC.run)+1))],
  [-5.2,-4.35,-3.15,-1.98,RC.yC],[-5.2,-4.35,1.98,3.15,RC.yC]]};
/* portas: salão de jantar à ré (duas, ladeando a tapeçaria), elevadores à vante (três) e, no topo dos lances laterais, a transição
   para a cena da Grande Escadaria - sem porta na parede: a passagem fica no próprio convés C */
/* uma só porta para o salão de jantar, ao lado da tapeçaria (antes havia duas portas lado a lado na mesma parede); o arranjo exato da divisória não está documentado */
enrich('recepcao',(g,s)=>{addDoor(g,s,9,0,2.2,-1,0,'jantar');[3.75,4.65,5.55].forEach(z=>rcLiftGate(g,s,-9,z));
 [-1,1].forEach(sd=>s.doors.push({p:[-4.4,2.9,sd*2.55],n:[-1,0],t:'escadaria'}));});
{const i=Object.keys(SETS).indexOf('recepcao');SETS.recepcao.O=V((i%6)*160-400,-600-Math.floor(i/6)*200,0);}
DLBL.recepcao='Sala de recepção';
/* ---- Grande Escadaria: as três grades de elevador (nos dois níveis) levam ao painel do elevador, e os poços ficam bloqueados
   (antes só a grade do meio funcionava e dava para atravessar as outras). Abertura no piso, ao lado dos lances, com a escada
   que desce aos conveses inferiores: transição do museu para a sala de recepção do convés D. ---- */
enrich('escadaria',(g,s)=>{[-2.4,2.4].forEach(z=>[0,3.2].forEach(y=>s.doors.push({p:[6.2,y,z],n:[-1,0],t:'lift'})));
 (s.surf.blk=s.surf.blk||[]).push([6.45,8.1,-3.4,3.4]);
 const oak=km(0x6a4220),dark=M(0x120c08,{roughness:1});
 [-1,1].forEach(sd=>{const zc=sd*3.62,x0=-.6,x1=.9,hw=.66,N=17,RI=.178,RU=.27,XE=x1-N*RU-1.3,YB=-N*RI;
  /* lance que desce em direção à proa e continua por baixo do piso; cor escurece com a profundidade (luz que se perde no poço) */
  const shade=(c,y)=>{const k=Math.max(.06,1+y/3.4);return new T.Color(c).multiplyScalar(k);};
  const trM=y=>M(shade(0xa77a46,y),{roughness:.4}),riM=y=>M(shade(0x6a4220,y),{roughness:.55}),mbM=y=>M(shade(0xe6e0d2,y),{roughness:.3}),brM=y=>new T.MeshStandardMaterial({color:shade(0xc9a447,y),metalness:.8,roughness:.32});
  for(let i=0;i<N;i++){const y=-(i+1)*RI,x=x1-(i+.5)*RU;pc(g,bx(RU,.05,hw*2-.06),trM(y),x,y-.025,zc);pc(g,bx(RU+.01,.012,hw*2-.05),mbM(y),x-.005,y+.006,zc);
   pc(g,bx(.03,.016,hw*2-.04),brM(y),x+RU/2-.03,y+.014,zc);pc(g,bx(.025,RI,hw*2-.06),riM(y),x+RU/2,y+RI/2,zc);}
  pc(g,bx(1.3,.05,hw*2-.06),trM(YB),x1-N*RU-.65,YB-.025,zc);
  /* paredes do poço revestidas de carvalho em painéis, também escurecendo; teto inclinado acompanhando o lance */
  const pnl=y=>{const m=new T.MeshStandardMaterial({map:tx(oakH,2,1),roughness:.6});m.color=shade(0xffffff,y);return m;};
  for(let k=0;k<4;k++){const ya=-k*1.0,yb=ya-1.0,ym=(ya+yb)/2;[-1,1].forEach(w=>pc(g,bx(x1-XE,k?1:.994,.04),pnl(ym),(x1+XE)/2,k?ym:ym-.003,zc+w*hw));pc(g,bx(.04,1.0,hw*2),pnl(ym),XE,ym,zc);}
  pc(g,bx(.04,.9,hw*2),pnl(-.45),x1,-.45,zc);
  /* corrimãos de carvalho inclinados nos dois lados, com balaústres de ferro e pontos de latão */
  [-1,1].forEach(w=>{const z=zc+w*(hw-.07),L=Math.hypot(N*RU,N*RI),a=Math.atan2(N*RI,N*RU);
   const hr=new T.Mesh(new T.BoxGeometry(L,.06,.07),M(0x6a4220,{roughness:.45}));hr.position.set(x1-N*RU/2,-N*RI/2+.88,z);hr.rotation.z=a;g.add(hr);
   for(let i=0;i<N;i+=2){const y=-(i+1)*RI,x=x1-(i+.5)*RU;const b=new T.Mesh(new T.CylinderGeometry(.012,.012,.86,6),M(shade(0x1e1c1a,y),{metalness:.5,roughness:.5}));b.position.set(x,y+.43,z);g.add(b);
    const k=new T.Mesh(new T.SphereGeometry(.022,8,6),brM(y));k.position.set(x,y+.58,z);g.add(k);}});
  /* arandela no meio da descida: só o brilho (sem luz própria) */
  {const y=-1.55,x=x1-8.7*RU;const ar=new T.Mesh(new T.SphereGeometry(.07,12,8),new T.MeshStandardMaterial({color:0xfff2d8,emissive:0xffd9a0,emissiveIntensity:.9}));ar.position.set(x,y+1.1,zc-sd*(hw-.08));g.add(ar);
   const bk=new T.Mesh(new T.CylinderGeometry(.012,.012,.12,6),brM(0));bk.rotation.x=PI/2;bk.position.set(x,y+1.1,zc-sd*(hw-.02));g.add(bk);}
  /* fundo: o lance some na penumbra de um patamar, com um véu escuro em degradê em vez de parede chapada */
  {const cv=document.createElement('canvas');cv.width=8;cv.height=64;const c=cv.getContext('2d');
   const vt=new T.CanvasTexture(cv);const gm=c.createLinearGradient(0,0,0,64);gm.addColorStop(0,'rgba(0,0,0,0)');gm.addColorStop(1,'rgba(0,0,0,1)');c.clearRect(0,0,8,64);c.fillStyle=gm;c.fillRect(0,0,8,64);vt.needsUpdate=true;
   for(let k=0;k<3;k++){const v=new T.Mesh(new T.PlaneGeometry(hw*2,3.6),new T.MeshBasicMaterial({map:vt,transparent:true,depthWrite:false,side:DS,opacity:.55+k*.2}));v.rotation.y=PI/2;v.rotation.x=0;v.position.set(x1-N*RU*(.62+k*.17),-1.6,zc);v.rotation.z=0;g.add(v);}}
  pc(g,bx(x1-XE,.04,hw*2),M(0x050403),(x1+XE)/2,YB-.06,zc);
  /* balaustrada em três lados; a ré fica aberta, por onde se desce */
  balustrade([[x0,0,zc-hw,x1,0,zc-hw],[x0,0,zc+hw,x1,0,zc+hw],[x0,0,zc-hw,x0,0,zc+hw]],g,km(0x4e2f16));
  s.doors.push({p:[.55,0,zc],n:[1,0],t:'recepcao'});});});
/* ---- viagem de elevador em primeira pessoa: a tela escurece como o interior da cabine (grade de latão correndo no sentido
   do movimento), o indicador de andar passa pelos conveses até o destino, um zumbido acompanha a subida ou descida e uma
   campainha marca a chegada; o ambiente de destino é carregado enquanto a cabine "anda". ---- */
{const st=document.createElement('style');st.textContent=`
 #liftRide{position:fixed;inset:0;z-index:80;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:14px;opacity:0;pointer-events:none;transition:opacity .3s ease;
  background:radial-gradient(ellipse at 50% 40%,rgba(70,46,22,.55),rgba(5,8,13,.97) 70%),#05080d;color:#efe6cc;font-family:Barlow,system-ui,sans-serif;overflow:hidden}
 #liftRide.on{opacity:1;pointer-events:auto}
 #liftRide .gr{position:absolute;inset:-80px 0;background:repeating-linear-gradient(90deg,rgba(201,162,74,.16) 0 3px,transparent 3px 34px),repeating-linear-gradient(0deg,rgba(201,162,74,.12) 0 4px,transparent 4px 160px);opacity:.75}
 #liftRide.down .gr{animation:lrDown .9s linear infinite}#liftRide.up .gr{animation:lrUp .9s linear infinite}
 @keyframes lrDown{from{transform:translateY(0)}to{transform:translateY(-160px)}}@keyframes lrUp{from{transform:translateY(-160px)}to{transform:translateY(0)}}
 #liftRide svg{position:relative;width:min(78vw,340px);height:auto;filter:drop-shadow(0 6px 18px rgba(0,0,0,.6))}
 #liftRide .t1{position:relative;font:600 13px "IBM Plex Mono",monospace;letter-spacing:.14em;text-transform:uppercase;color:#d9b36a}
 #liftRide .t2{position:relative;font:600 20px Barlow,system-ui,sans-serif;text-align:center;max-width:86vw}
 #liftRide .t3{position:relative;font-size:13px;color:#9fb0c3;text-align:center;max-width:86vw}`;document.head.appendChild(st);}
/* cabine em 3D: painéis de madeira, porta pantográfica de latão que fecha na partida e abre na chegada, e os andares passando do lado de fora.
   Cena própria e leve, criada na primeira viagem. Forma e medidas da cabine são reconstrução */
const LCAB={on:false,sc:null,cam:null,p:0,g:0,want:0};
function liftCab(n){if(!LCAB.sc){const sc=LCAB.sc=new T.Scene(),br=M(0xc9a24e,{metalness:.85,roughness:.3}),wd=mT(mahT,1,1),wd2=mT(mahT,1.4,1),st=M(0x3b3f42,{metalness:.3,roughness:.8});sc.background=new T.Color(0x14110d);LCAB.cam=new T.PerspectiveCamera(72,1,.05,30);
  sc.add(new T.HemisphereLight(0xfff0d8,0x2a1c10,.55));const l=new T.PointLight(0xffe0aa,1.05,7,1.5);l.position.set(0,2.15,.1);sc.add(l);const b=(w,h,d,m,x,y,z,p)=>{const o=new T.Mesh(new T.BoxGeometry(w,h,d),m);o.position.set(x,y,z);(p||sc).add(o);return o;};
  b(2,.05,1.9,mT(rbtileT,2,2),0,-.025,0);b(2,.05,1.9,M(0xe9e0c8),0,2.4,0);[-1,1].forEach(s=>{b(.05,2.4,1.9,wd2,s*1,1.2,0);b(.03,.06,1.8,br,s*.94,.95,0);b(.25,2.14,.06,wd,s*.845,1.07,-.918);b(.02,2.16,.09,br,s*.71,1.08,-.92);});b(1.94,.235,.066,wd,0,2.2575,-.918);b(1.44,.025,.1,br,0,.012,-.92);
  sph(.11,new T.MeshStandardMaterial({color:0xfff2d8,emissive:0xffdca0,emissiveIntensity:1.1}),0,2.3,.1,sc);cyl(.14,.14,.03,br,0,2.36,.1,sc);
  /* manivela do ascensorista e corrimão */b(.05,.26,.2,br,.95,1.22,-.45);rod(V(.9,1.24,-.45),V(.9,1.4,-.34),.012,.012,br,sc,8);sph(.028,wd,.9,1.41,-.33,sc);
  /* porta pantográfica: barras verticais e tesouras; recolhe para a esquerda */
  const gt=LCAB.gt=G();gt.position.set(-.7,0,-.86);sc.add(gt);const nb=9,w=1.4,dx=w/(nb-1);for(let i=0;i<nb;i++)b(.014,2.06,.014,br,i*dx,1.06,0,gt);for(let i=0;i<nb-1;i++)for(let k=0;k<4;k++){const y=.2+k*.48;rod(V(i*dx,y,.01),V((i+1)*dx,y+.4,.01),.005,.005,br,gt,5);rod(V(i*dx,y+.4,-.01),V((i+1)*dx,y,-.01),.005,.005,br,gt,5);}
  LCAB.sh=G();sc.add(LCAB.sh);const F1=LCAB.fl=G(),wl=mT(whiteT,2,1),dk=M(0x5a2c1a,{roughness:.55}),cr=mT(carpetP,2,1);
  b(3.6,.3,.08,st,0,-.17,-1.02,F1);b(3.6,.62,.08,st,0,2.7,-1.02,F1);b(3.6,.04,2.2,cr,0,-.02,-2.1,F1);b(3.6,.04,2.2,M(0xe9e2d0),0,2.4,-2.1,F1);b(3.6,2.4,.06,wl,0,1.2,-3.2,F1);b(3.6,.09,.1,dk,0,.05,-3.15,F1);b(3.6,.07,.1,dk,0,.92,-3.15,F1);[-1,1].forEach(s=>{b(.08,2.4,2.2,wl,s*1.78,1.2,-2.1,F1);b(.09,2.4,.09,br,s*.78,1.2,-1.02,F1);b(.96,2.4,.05,wl,s*1.28,1.2,-1.02,F1);});
  {const g=new T.Mesh(new T.PlaneGeometry(1.1,.8),new T.MeshStandardMaterial({color:0xffe7bd,emissive:0xffd9a0,emissiveIntensity:.5}));g.position.set(0,2.37,-2.2);g.rotation.x=PI/2;F1.add(g);}fuseMeshes(F1);}
 if(LCAB.n!==n){while(LCAB.sh.children.length)LCAB.sh.remove(LCAB.sh.children[0]);for(let i=0;i<n;i++){const f=LCAB.fl.clone();f.position.y=-i*3.01;LCAB.sh.add(f);}LCAB.n=n;}}
function liftCabDraw(dt){const c=LCAB.cam;if(c.aspect!==cam.aspect){c.aspect=cam.aspect;c.fov=cam.aspect<1?84:66;c.updateProjectionMatrix();}LCAB.g+=(LCAB.want-LCAB.g)*Math.min(1,dt*6);LCAB.gt.scale.x=.1+.9*LCAB.g;LCAB.sh.position.y=LCAB.p*3.01;const m=LCAB.mv||0;c.position.set(0,1.56+Math.sin(performance.now()*.021)*.004*m,.72);c.rotation.set(-.04,0,0);R.render(LCAB.sc,c);}
{const st=document.createElement('style');st.textContent='body.lifting #app>*:not(canvas){opacity:0!important;pointer-events:none!important}#liftRide{background:none;justify-content:flex-start;gap:6px;padding-top:calc(env(safe-area-inset-top,0px) + 12px)}#liftRide .bk{position:absolute;inset:0;background:#0c0a08;opacity:1;transition:opacity .32s}#liftRide .bk.off{opacity:0}#liftRide svg{width:min(48vw,190px)}#liftRide .t1,#liftRide .t2,#liftRide .t3{text-shadow:0 1px 5px #000,0 0 2px #000}';document.head.appendChild(st);}
function liftRide(t,done,o){const L=o?o.L:LIFT,to=o?o.to:L.findIndex(l=>l[2]===t);let cur=o?o.cur:L.findIndex(l=>l[2]===classBase(S.visit||''));
 if(to<0){fadeDo(done);return;}if(cur<0)cur=to;
 let ov=document.getElementById('liftRide');if(!ov){ov=document.createElement('div');ov.id='liftRide';document.body.appendChild(ov);}
 const n=L.length,R=118,cx=150,cy=140,ang=i=>Math.PI*(1-(n<2?.5:i/(n-1)))*.8+Math.PI*.1;
 let marks='';L.forEach((l,i)=>{const a=ang(i),x=cx+Math.cos(a)*R,y=cy-Math.sin(a)*R;marks+='<circle cx="'+(cx+Math.cos(a)*(R-22)).toFixed(1)+'" cy="'+(cy-Math.sin(a)*(R-22)).toFixed(1)+'" r="3" fill="#6d5424"/><text data-i="'+i+'" x="'+x.toFixed(1)+'" y="'+(y+7).toFixed(1)+'" text-anchor="middle" font-family="Georgia,serif" font-weight="700" font-size="20" fill="#3a2a10">'+l[0]+'</text>';});
 ov.className=to>cur?'down':to<cur?'up':'';
 ov.innerHTML='<div class="bk"></div><div class="t1">'+(o?o.t:'Elevador da 1ª classe')+'</div><svg viewBox="0 0 300 170" aria-hidden="true"><defs><radialGradient id="lrB" cx="40%" cy="30%" r="80%"><stop offset="0" stop-color="#f6e2a8"/><stop offset=".55" stop-color="#c99a45"/><stop offset="1" stop-color="#7e5a22"/></radialGradient></defs>'+
  '<path d="M10 150 A140 140 0 0 1 290 150 Z" fill="url(#lrB)" stroke="#5a4218" stroke-width="3"/><path d="M28 150 A122 122 0 0 1 272 150" fill="none" stroke="#7d6430" stroke-width="1.5"/>'+marks+
  '<g id="lrN"><path d="M'+cx+' '+cy+' L'+(cx-5)+' '+(cy-8)+' L'+cx+' '+(cy-92)+' L'+(cx+5)+' '+(cy-8)+' Z" fill="#1d150a"/></g><circle cx="'+cx+'" cy="'+cy+'" r="11" fill="#2a1d0a" stroke="#c9a24a" stroke-width="2"/></svg>'+
  '<div class="t2"></div><div class="t3">'+(to===cur?'Mesmo convés':(to>cur?'Descendo':'Subindo')+' · transição do museu')+'</div>';
 const N=ov.querySelector('#lrN'),T2=ov.querySelector('.t2'),labs=ov.querySelectorAll('text[data-i]');
 const set=p=>{const a=ang(p),deg=90-a*180/Math.PI;N.setAttribute('transform','rotate('+deg.toFixed(2)+' '+cx+' '+cy+')');const k=Math.round(p);
  labs.forEach(e=>e.setAttribute('fill',+e.dataset.i===k?'#fff6dc':'#3a2a10'));T2.textContent=(L[k][0]==='BT'?'Convés dos Botes':'Convés '+L[k][0])+(k===to&&L[to][1]?' - '+L[to][1].replace(/^Convés [A-Z] - /,''):'');};
 set(cur);liftCab(n);LCAB.p=cur;LCAB.g=0;LCAB.want=1;LCAB.mv=0;const bk=ov.querySelector('.bk');void ov.offsetWidth;ov.classList.add('on');setTimeout(()=>{LCAB.on=true;document.body.classList.add('lifting');bk.classList.add('off');},330);
 const steps=Math.abs(to-cur),dur=Math.max(1200,900+steps*750),t0=performance.now()+1500;
 try{ac();tone(70,dur/1000+.3,'sawtooth',.025);tone(105,dur/1000+.3,'triangle',.02);}catch(_){}
 let loaded=false;const tick=now=>{const q=Math.min(1,Math.max(0,(now-t0)/dur)),e=q<.5?2*q*q:1-Math.pow(-2*q+2,2)/2;set(cur+(to-cur)*e);LCAB.p=cur+(to-cur)*e;LCAB.mv=q>0&&q<1?1:0;
  if(!loaded&&q>.35){loaded=true;try{done();}catch(err){console.error(err);}}
  if(q<1)requestAnimationFrame(tick);else{try{tone(1318,.5,'sine',.06);tone(1046,.7,'sine',.05,.18);}catch(_){}LCAB.want=0;setTimeout(()=>bk.classList.remove('off'),950);setTimeout(()=>{LCAB.on=false;document.body.classList.remove('lifting');ov.classList.remove('on');},1300);}};
 requestAnimationFrame(tick);}
LIFT.forEach(q=>{if(q[0]==='D'){q[1]='Convés D - sala de recepção e salão de jantar';q[2]='recepcao';}});
/* o salão de jantar ganha uma porta de volta para a recepção */
enrich('jantar',(g,s)=>addDoor(g,s,-7,0,2.5,1,0,'recepcao'));
/* ---- lounge da 1ª classe (convés A, estilo Luís XV): lustre central de bronze e a estatueta de Ártemis (Diana de Versalhes) sobre a lareira ---- */
enrich('lounge',(g,s)=>{const br=M(0xb8924a,{metalness:.8,roughness:.35}),bulb=glow(0xfff1c8,1.2),h=3.7;
 const ch=G();ch.position.set(0,h,0);cyl(.012,.012,.5,br,0,-.25,0,ch);lathe([[.0,0],[.18,-.05],[.26,-.25],[.2,-.45],[.08,-.55],[0,-.6]],br,0,-.5,0,ch,16);
 for(let k=0;k<2;k++){const R=.55-k*.22,n=12-k*4,y=-.85+k*.2;const ring=new T.Mesh(new T.TorusGeometry(R,.015,6,40),br);ring.rotation.x=PI/2;ring.position.y=y;ch.add(ring);for(let i=0;i<n;i++){const a=i/n*PI*2;sph(.045,bulb,R*Math.cos(a),y+.06,R*Math.sin(a),ch);}}
 const pl=new T.PointLight(0xffe0b0,1,26,1.5);pl.position.y=-1.4;ch.add(pl);g.add(ch);
 cafDiana(g,-8.72,1.352,0,PI/2);});
/* ---- sala de leitura e escrita (convés A, estilo georgiano, branca): tinteiros, mata-borrões e papel de carta nas escrivaninhas ---- */
enrich('leitura',(g,s)=>{const d=9;[-4,-1.5,1.5,4].forEach(x=>{const z=d/2-.8;pc(g,bx(.5,.01,.35),km(0x2f4a3a),x,.795,z);pc(g,bx(.21,.003,.28),km(0xf4efe0),x+.12,.802,z+.02);cyl(.03,.035,.05,M(0x1a1a22,{roughness:.2}),x-.35,.815,z-.1,g,null,10);cyl(.004,.004,.14,M(0xd8c8a0),x-.32,.86,z-.08,g).rotation.z=.4;});});
/* ---- cabines das três classes: coletes salva-vidas de cortiça guardados na cabine, vigias, cortinas dos beliches da 2ª classe,
   tapete e campainha do camareiro na 1ª. Posições aproximadas. ---- */
enrich('cabines',g=>{const lb=(x,y,z,ry,n)=>{for(let i=0;i<n;i++){const a=G();a.position.set(x+Math.sin(ry)*i*.06,y+i*.07,z+Math.cos(ry)*i*.06);a.rotation.y=ry;pc(a,bx(.5,.06,.34),km(0xefe9d8),0,0,0);for(let j=-1;j<=1;j++)pc(a,bx(.012,.064,.344),km(0xb9b2a0),j*.16,0,0);g.add(a);}};
 const port=(x,y,z,ry)=>{const r=new T.Mesh(new T.TorusGeometry(.17,.03,8,24),mBrass);r.position.set(x,y,z);r.rotation.y=ry;g.add(r);const gl=seaGlass(new T.CircleGeometry(.16,24));gl.position.set(x+Math.sin(ry)*-.005,y,z+Math.cos(ry)*-.005);gl.rotation.y=ry;g.add(gl);};
 /* 1ª classe */
 lb(-1.6,2.04,1.8,0,2);port(1.5,1.65,-2.08,0);floorOver(g,2.2,1.4,.6,.3,ctex(128,128,(c,W,H)=>{c.fillStyle='#6a2a30';c.fillRect(0,0,W,H);c.strokeStyle='#c9a24a';c.lineWidth=4;c.strokeRect(8,8,W-16,H-16);}),2.2).position.y=.003;
 pc(g,bx(.07,.1,.02),mBrass,-.35,.95,-2.08);sph(.015,km(0xf4f1e2),-.35,.95,-2.065,g);
 /* 2ª classe: cortinas meio fechadas na frente dos dois leitos, vigia sobre o sofá e coletes no alto */
 port(-.3,1.6,8.28,PI);pc(g,bx(.38,.03,.6),km(0x6e2f1c),-1.3,1.955,7.4);lb(-1.3,2.0,7.4,PI/2,2);
 /* 3ª classe: coletes numa prateleira alta */
 pc(g,bx(.9,.03,.3),km(0xe6e2d6),.9,1.98,11.57);lb(.9,2.03,11.57,0,2);});
/* ---- sala geral da 3ª classe (convés C, popa): piano de armário, relógio e quadro de avisos ---- */
enrich('geral3',g=>{const w=11,d=9;
 cyl(.2,.2,.05,km(0x6e2f1c),-w/2+.04,1.95,-2.8,g,'x',20);const f=new T.Mesh(new T.CircleGeometry(.17,24),new T.MeshStandardMaterial({color:0xf3efe2}));f.position.set(-w/2+.075,1.95,-2.8);f.rotation.y=PI/2;g.add(f);
 [[.12,.9],[.08,2.6]].forEach(([l,a])=>{const hd=pc(g,bx(.01,.02,l),km(0x111111),-w/2+.085,1.95,-2.8);hd.geometry=hd.geometry.clone();hd.geometry.translate(0,0,-l/2);hd.rotation.x=a;});
 const nb=new T.Mesh(new T.PlaneGeometry(1,.7),new T.MeshStandardMaterial({map:ctex(160,112,(c,W,H)=>{c.fillStyle='#6a4a2a';c.fillRect(0,0,W,H);c.fillStyle='#efe6cc';[[10,10],[60,14],[110,8],[22,60],[80,58]].forEach(p=>{c.fillRect(p[0],p[1],42,40);c.fillStyle='#888';for(let y=p[1]+8;y<p[1]+36;y+=6)c.fillRect(p[0]+4,y,34,1);c.fillStyle='#efe6cc';});})}));nb.position.set(0,1.6,d/2-.03);nb.rotation.y=PI;g.add(nb);});

/* ---- piano de armário tocável (sala geral da 3ª classe): 88 teclas (lá 0 a dó 8) em duas instâncias, caixa de nogueira com
   painel vazado, estante com partitura, pedais e rodízios. Toque/clique nas teclas toca a nota; o som sai pelo canal de efeitos. ---- */
const PNO={keys:[],press:[],raf:0,voices:[],songId:'nearer',songPlaying:false,songT:0,songToken:0,songIndex:0,songPosMs:0,songStartedAt:0};
/* partitura: duas páginas de papel creme levemente curvas, com sistemas de pauta dupla, chaves de compasso, hastes e barras de ligação */
function scoreTex(){if(scoreTex.t)return scoreTex.t;return scoreTex.t=[0,1].map(pg=>ctex(384,512,(c,w,h)=>{c.fillStyle='#f3ebd6';c.fillRect(0,0,w,h);const sh=c.createLinearGradient(pg?0:w,0,pg?w*.16:w*.84,0);sh.addColorStop(0,'rgba(92,70,40,.3)');sh.addColorStop(1,'rgba(92,70,40,0)');c.fillStyle=sh;c.fillRect(0,0,w,h);
  const ink='#2b2620',L=34,R_=w-26,gp=5.2;for(let s=0;s<4;s++){const y0=42+s*116;c.strokeStyle='rgba(60,52,42,.75)';c.lineWidth=1;[0,48].forEach(o=>{for(let l=0;l<5;l++){c.beginPath();c.moveTo(L,y0+o+l*gp);c.lineTo(R_,y0+o+l*gp);c.stroke();}});
   c.lineWidth=1.2;for(let b=0;b<=4;b++){const x=L+(R_-L)*b/4;c.beginPath();c.moveTo(x,y0);c.lineTo(x,y0+48+4*gp);c.stroke();}
   c.strokeStyle=ink;c.lineWidth=2;c.beginPath();c.moveTo(L-4,y0);c.quadraticCurveTo(L-11,y0+17,L-6,y0+28);c.quadraticCurveTo(L-6,y0+33,L-12,y0+34.4);c.quadraticCurveTo(L-6,y0+36,L-6,y0+41);c.quadraticCurveTo(L-11,y0+52,L-4,y0+48+4*gp);c.stroke();
   /* clave de sol e de fá simplificadas */c.lineWidth=1.5;c.beginPath();c.arc(L+11,y0+gp*3,4.2,0,5.2);c.bezierCurveTo(L+3,y0+gp*2,L+16,y0,L+13,y0-7);c.bezierCurveTo(L+9,y0-6,L+10,y0+9,L+13,y0+26);c.stroke();c.beginPath();c.arc(L+10,y0+48+gp*1.5,5,PI,PI*2.3);c.quadraticCurveTo(L+14,y0+48+gp*3,L+6,y0+48+gp*3.8);c.stroke();
   c.fillStyle=ink;const head=(x,y)=>{c.beginPath();c.ellipse(x,y,3.4,2.5,-.35,0,7);c.fill();};
   for(let b=0;b<4;b++)for(let k=0;k<4;k++){const x=L+(R_-L)*b/4+(b?12:26)+k*((R_-L)/4-(b?14:28))/4,i=pg*64+s*16+b*4+k,n=(i*5+((i*i)%7)+s)%8,y=y0+gp*4-n*gp/2;head(x,y);c.lineWidth=1.2;c.beginPath();const up=n<4;c.moveTo(x+(up?3:-3),y);c.lineTo(x+(up?3:-3),y+(up?-17:17));c.stroke();
    if(k%2===0){const m=(i*3+s)%5,yb=y0+48+gp*4-m*gp/2;head(x,yb);head(x,yb-gp);c.beginPath();c.moveTo(x+3,yb);c.lineTo(x+3,yb-19);c.stroke();}}}}));}
function scorePages(w,h){const g=G();scoreTex().forEach((t,i)=>{const ge=new T.PlaneGeometry(w,h,8,1),p=ge.attributes.position,s=i?1:-1;for(let k=0;k<p.count;k++){const u=Math.min(1,Math.max(0,(p.getX(k)*s+w/2)/w));p.setX(k,s*u*w*.985);p.setZ(k,.013*Math.sin(Math.pow(u,.6)*PI));}ge.computeVertexNormals();const m=new T.Mesh(ge,scorePages['m'+i]||(scorePages['m'+i]=new T.MeshStandardMaterial({map:t,roughness:.92,side:DS})));g.add(m);});return g;}
function pianoUp(g,x,z,ry){const a=G();a.position.set(x,0,z);a.rotation.y=ry||0;
 /* verniz liso, sem desenho de veio: a forma e os filetes é que dão o detalhe */const wood=new T.MeshStandardMaterial({color:0x4a2b18,roughness:.42,metalness:.03}),dark=M(0x1e130b,{roughness:.4}),brass=M(0xc9a24a,{metalness:.85,roughness:.3});
 const W=1.48,KW=1.22,KY=.735;
 /* caixa, tampo com borda boleada e rodapé fino, tudo na mesma madeira */
 const lite=new T.MeshStandardMaterial({color:0x5a3620,roughness:.38,metalness:.03}),rod=(l,r,m,x,y,z,ax)=>{const c=pc(a,new T.CylinderGeometry(r,r,l,12),m,x,y,z);if(ax==='x')c.rotation.z=PI/2;else if(ax==='z')c.rotation.x=PI/2;return c;};
 pc(a,bx(W,1.24,.34),wood,0,.68,-.13);pc(a,bx(W+.03,.03,.375),lite,0,1.315,-.12);rod(W+.03,.015,lite,0,1.315,.0675,'x');[-1,1].forEach(s=>rod(.375,.015,lite,s*(W/2+.015),1.315,-.12,'z'));
 pc(a,bx(W,.06,.36),lite,0,.03,-.13);
 /* braços do teclado: lateral com a frente arredondada, sobre pernas torneadas que descem até uma sapata baixa ligada à caixa */
 const lathe2=(P,x,y,z)=>pc(a,new T.LatheGeometry(P.map(p=>new T.Vector2(p[0],p[1])),20),wood,x,y,z);
 [-1,1].forEach(s=>{const lx=s*(KW/2+.06);pc(a,bx(.07,.16,.32),wood,lx,.78,.17);const f=pc(a,new T.CylinderGeometry(.08,.08,.07,20),wood,lx,.78,.33);f.rotation.z=PI/2;
  lathe2([[0,0],[.026,0],[.034,.012],[.034,.03],[.021,.045],[.019,.075],[.026,.13],[.036,.24],[.04,.34],[.034,.44],[.022,.52],[.02,.545],[.032,.56],[.032,.58],[.024,.592],[.024,.6],[.036,.612],[.036,.64],[0,.64]],lx,.062,.29);
  pc(a,bx(.075,.045,.3),lite,lx,.04,.17);const t=pc(a,new T.CylinderGeometry(.0375,.0375,.045,18),lite,lx,.04,.32);[.33].forEach(z=>rod(.02,.017,brass,lx,.017,z,'x'));});
 /* teclado: base, frente do teclado e régua de feltro atrás das teclas */
 pc(a,bx(KW+.02,.05,.3),wood,0,KY-.035,.17);pc(a,bx(KW+.02,.05,.025),wood,0,KY-.02,.315);pc(a,bx(KW,.012,.02),M(0x7a1a1a,{roughness:.9}),0,KY+.022,.02);
 /* painel superior folheado, com um filete claro fino, e moldura boleada da própria madeira; os dois painéis de baixo seguem o mesmo desenho */
 const vene=(vw,vh)=>new T.MeshStandardMaterial({roughness:.4,metalness:.03,map:ctex(256,Math.max(64,Math.round(256*vh/vw)),(c,w,h)=>{const g=c.createLinearGradient(0,0,w,h);g.addColorStop(0,'#57331e');g.addColorStop(.5,'#603a23');g.addColorStop(1,'#54311c');c.fillStyle=g;c.fillRect(0,0,w,h);
  for(let i=0;i<26;i++){const x=w*(i+.5)/26;c.strokeStyle='rgba(38,20,10,.05)';c.lineWidth=2;c.beginPath();c.moveTo(x,0);c.quadraticCurveTo(x+Math.sin(i*1.7)*9,h/2,x+Math.sin(i)*4,h);c.stroke();}
  c.strokeStyle='rgba(196,150,96,.5)';c.lineWidth=1.4;const q=15,r=12;c.beginPath();c.moveTo(q+r,q);c.lineTo(w-q-r,q);c.arc(w-q,q,r,PI,PI/2,true);c.lineTo(w-q,h-q-r);c.arc(w-q,h-q,r,-PI/2,PI,true);c.lineTo(q+r,h-q);c.arc(q,h-q,r,0,-PI/2,true);c.lineTo(q,q+r);c.arc(q,q,r,PI/2,0,true);c.stroke();})});
 const framed=(x,y,vw,vh)=>{const p=new T.Mesh(new T.PlaneGeometry(vw,vh),vene(vw,vh));p.position.set(x,y,.0425);a.add(p);[-1,1].forEach(s=>{rod(vw+.012,.008,lite,x,y+s*vh/2,.041,'x');rod(vh,.008,lite,x+s*vw/2,y,.041);});};
 framed(0,1.09,1.16,.34);[-1,1].forEach(s=>framed(s*.33,.36,.56,.46));
 /* estante: régua com friso e a partitura aberta, encostada no painel */
 pc(a,bx(.62,.016,.075),lite,0,.905,.082);rod(.62,.008,lite,0,.913,.118,'x');const sm=scorePages(.2,.27);sm.position.set(0,1.05,.092);sm.rotation.x=-.17;a.add(sm);
 /* tampa do teclado aberta, encostada, e pedais de latão */
 const fb=pc(a,bx(KW,.015,.12),wood,0,KY+.11,-.02);fb.rotation.x=-1.25;
 [-.09,0,.09].forEach(px=>{pc(a,bx(.03,.012,.13),brass,px,.075,.115);const pt=pc(a,new T.CylinderGeometry(.021,.021,.012,16),brass,px,.075,.18);pt.scale.z=1.25;});pc(a,bx(.34,.075,.02),dark,0,.075,.052);
 /* teclas: 52 brancas e 36 pretas */
 const bl=[1,3,6,8,10],ww=KW/52,wk=[],bk=[];let wi=0;for(let m=21;m<=108;m++){const isB=bl.includes(m%12);if(isB)bk.push([m,-KW/2+wi*ww]);else{wk.push([m,-KW/2+(wi+.5)*ww]);wi++;}}
 const wm=new T.InstancedMesh(new T.BoxGeometry(ww*.93,.022,.15),new T.MeshStandardMaterial({color:0xf4efe2,roughness:.28}),wk.length),bm=new T.InstancedMesh(new T.BoxGeometry(ww*.56,.024,.092),new T.MeshStandardMaterial({color:0x14110e,roughness:.22}),bk.length),m4=new T.Matrix4();
 wk.forEach((k,i)=>{m4.makeTranslation(k[1],KY,.235);wm.setMatrixAt(i,m4);});bk.forEach((k,i)=>{m4.makeTranslation(k[1],KY+.021,.19);bm.setMatrixAt(i,m4);});
 wm.userData.pkey=wk;bm.userData.pkey=bk;wm.userData.base=[KY,.235];bm.userData.base=[KY+.021,.19];a.add(wm,bm);part(a,'piano3');g.add(a);a.userData.keys=[wm,bm];wm.userData.pgrp=a;bm.userData.pgrp=a;tqTap(a,()=>pianoEnter(a));return a;}
/* tecla tocada: afunda 8 mm e volta; o som é sintetizado na hora */
function pianoHit(o,id,lk,silent){const L=o.userData.pkey;if(!L||id===undefined||!L[id])return false;if(!lk&&!S.pianoLock){pianoEnter(o.userData.pgrp);return true;}if(!silent)pianoNote(L[id][0]);if(!lk&&!S.pianoLock){PNO.last=o.userData.pgrp;pianoUI('invite');}const ex=PNO.press.find(p=>p.o===o&&p.i===id);if(ex){ex.t=Math.min(ex.t,.02);}else PNO.press.push({o:o,i:id,t:0});if(!PNO.raf){PNO.lt=performance.now();PNO.raf=requestAnimationFrame(pianoAnim);}return true;}
/* tecla: desce rápido (feltro), fica no fundo enquanto a nota soa e volta com um pequeno repique amortecido; tempo real (não depende do fps) */
function pianoAnim(){const m4=new T.Matrix4(),now=performance.now(),dt=Math.min(.05,(now-(PNO.lt||now))/1000);PNO.lt=now;PNO.press=PNO.press.filter(p=>{p.t+=dt;const b=p.o.userData.base,x=p.o.userData.pkey[p.i][1],t=p.t;let d;
 if(t<.03){const k=t/.03;d=1-(1-k)*(1-k);}else if(t<.17)d=1;else{const r=t-.17;d=Math.exp(-r*26)*Math.cos(r*30);}
 m4.makeTranslation(x,b[0]-.0095*d,b[1]);p.o.setMatrixAt(p.i,m4);p.o.instanceMatrix.needsUpdate=true;if(t>=.42){m4.makeTranslation(x,b[0],b[1]);p.o.setMatrixAt(p.i,m4);return false;}return true;});PNO.raf=PNO.press.length?requestAnimationFrame(pianoAnim):0;}
/* síntese de piano: duas cordas por nota levemente desafinadas, parciais inarmônicas com decaimento mais rápido nos agudos,
   filtro que escurece ao longo da nota, batida curta do martelo e abafador depois de ~1,6 s. Sem efeitos além de um pouco de sala. */
function pianoNote(m,at,dest,vg){if(!S.snd||!ac())return;const a=AC,t=at!=null?Math.max(a.currentTime+.003,at):a.currentTime+.005,f=440*Math.pow(2,(m-69)/12),B=.00035*Math.pow(f/261.6,1.2);
 PNO.voices=PNO.voices.filter(v=>v.end>a.currentTime);if(PNO.voices.length>=14){const v=PNO.voices.shift();try{v.g.gain.cancelScheduledValues(a.currentTime);v.g.gain.setTargetAtTime(0,a.currentTime,.03);}catch(_){}}
 const g=a.createGain(),lp=a.createBiquadFilter();lp.type='lowpass';lp.Q.value=.5;const br=Math.min(9000,f*9+600);lp.frequency.setValueAtTime(br,t);lp.frequency.exponentialRampToValueAtTime(Math.max(400,f*2.2),t+1.4);
 const tau=Math.max(.35,Math.min(3.2,2.6*Math.sqrt(220/f))),hold=Math.min(1.6,tau*1.1),vol=.11*Math.min(1,Math.pow(261.6/f,.18))*(vg||1);
 g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(vol,t+.004);g.gain.setTargetAtTime(vol*.55,t+.004,.09);g.gain.setTargetAtTime(0,t+.25,tau);g.gain.setTargetAtTime(0,t+hold,.12);
 const n=f>1800?3:f>700?5:7;for(let k=1;k<=n;k++){const fk=k*f*Math.sqrt(1+B*k*k);if(fk>14000)break;[-1,1].forEach(sg=>{const o=a.createOscillator(),og=a.createGain();o.frequency.value=fk*(1+sg*.0004);og.gain.setValueAtTime(.5/Math.pow(k,1.35),t);og.gain.setTargetAtTime(0,t,tau/(1+.55*(k-1)));o.connect(og);og.connect(lp);o.start(t);o.stop(t+hold+.6);});}
 /* martelo: ruído curto filtrado */
 try{const nb=a.createBuffer(1,a.sampleRate*.03|0,a.sampleRate),d=nb.getChannelData(0);for(let i=0;i<d.length;i++)d[i]=(Math.random()*2-1)*Math.pow(1-i/d.length,3);const ns=a.createBufferSource(),nf=a.createBiquadFilter(),ng=a.createGain();ns.buffer=nb;nf.type='bandpass';nf.frequency.value=Math.min(5000,f*4+800);nf.Q.value=1.2;ng.gain.value=.05;ns.connect(nf);nf.connect(ng);ng.connect(lp);ns.start(t);}catch(_){}
 lp.connect(g);g.connect(dest||out());try{const r=a.createGain();r.gain.value=.12;g.connect(r);r.connect(dest?auEco(dest):rev());}catch(_){}PNO.voices.push({g:g,end:t+hold+.6,mus:!!dest});}
/* ---- modo piano: câmera travada diante do teclado para tocar (descoberto ao tocar uma tecla) ----
   Entrar: convite que aparece depois da primeira nota, ou botão na ficha do piano. Dentro: tocar/arrastar nas teclas (glissando),
   teclado do computador A S D F G H J K (brancas) e W E T Y U (pretas), ◀ ▶ mudam de oitava, Esc ou “Sair” devolvem a câmera. */
{const st=document.createElement('style');st.textContent=`#pnoUI{position:fixed;left:0;right:0;margin:0 auto;width:max-content;bottom:118px;z-index:40;display:none;align-items:center;gap:8px;flex-wrap:wrap;justify-content:center;
 max-width:min(94vw,640px);padding:8px 10px;border-radius:12px;background:rgba(10,17,32,.92);border:1px solid rgba(201,162,74,.55);box-shadow:0 6px 24px rgba(0,0,0,.45);font-family:Barlow,system-ui,sans-serif;color:#efe6cc}
 #pnoUI.show{display:flex}#pnoUI.inv{bottom:auto;top:92px;flex-wrap:nowrap}#pnoUI button{font:600 14px Barlow,system-ui,sans-serif;color:#0a1120;background:#c9a24a;border:0;border-radius:8px;padding:9px 14px;cursor:pointer;min-height:40px}
 #pnoUI button.sec{background:rgba(255,255,255,.1);color:#efe6cc;border:1px solid rgba(255,255,255,.18)}#pnoUI small{flex-basis:100%;text-align:center;font-size:12px;color:#b9c3d0;line-height:1.35}
 #pnoUI .pnoPlay{display:inline-flex;align-items:center;justify-content:center;gap:7px;white-space:nowrap}#pnoUI .pnoPlay svg{width:16px;height:16px;flex:none;display:block;fill:currentColor}#pnoUI button:disabled{opacity:.42;cursor:default}
 #pnoUI select{font:500 13px Barlow,system-ui,sans-serif;color:#efe6cc;background:#202c3a;border:1px solid rgba(201,162,74,.5);border-radius:8px;padding:9px 8px;min-height:40px;min-width:0;max-width:285px;cursor:pointer}
 @media (max-width:600px){#pnoUI{bottom:calc(118px + env(safe-area-inset-bottom,0px));gap:6px;padding:8px}#pnoUI select{flex:1 1 100%;max-width:none}#pnoUI .pnoPlay{flex:1 1 70px;padding:9px 8px}#pnoUI [data-p="out"]{flex:1 1 96px;padding:9px 8px}}
 body.pnoOn #dpad{display:none!important}body.pnoOn #hint{opacity:0!important}`;document.head.appendChild(st);
 const ui=document.createElement('div');ui.id='pnoUI';document.body.appendChild(ui);PNO.ui=ui;
 ui.addEventListener('pointerdown',e=>e.stopPropagation());ui.addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;const k=b.dataset.p;
  if(k==='go')pianoEnter(PNO.last);else if(k==='x'){ui.classList.remove('show');}else if(k==='out')pianoExit();else if(k==='outk'){pianoExit(false,true);trkUI();}else if(k==='play')pianoSongPlay();else if(k==='pause')pianoSongPause();});
 ui.addEventListener('change',e=>{if(e.target.matches('[data-p="choose"]')){const playing=PNO.songPlaying;pianoSongStop();PNO.songId=e.target.value;pianoUI('lock');if(playing)pianoSongPlay();}});}
function pianoUI(mode){const u=PNO.ui;clearTimeout(PNO.uiT);if(!mode){u.classList.remove('show','music');VO.tx=VO.ty=0;return;}u.classList.toggle('inv',mode==='invite');if(mode==='invite')u.classList.remove('plm','arc','music');
 if(mode==='invite'){u.innerHTML='<button data-p="go"><svg viewBox="0 0 24 24" style="width:16px;height:16px;fill:none;stroke:currentColor;stroke-width:1.9;stroke-linecap:round;stroke-linejoin:round;vertical-align:-3px;margin-right:6px"><path d="M9 18V5l11-2v13"/><circle cx="6.5" cy="18" r="2.5"/><circle cx="17.5" cy="16" r="2.5"/></svg>Tocar o piano</button><button class="sec" data-p="x" aria-label="Fechar"><svg viewBox="0 0 24 24" style="width:16px;height:16px;fill:none;stroke:currentColor;stroke-width:1.9;stroke-linecap:round;vertical-align:-3px"><path d="M6 6l12 12M18 6L6 18"/></svg></button>';PNO.uiT=setTimeout(()=>{if(!S.pianoLock)u.classList.remove('show');},12000);}
 else musicPanel('piano',PNO.songId);
 u.classList.add('show');}
 /* nota → [malha, índice] para o teclado do computador */
function pianoFind(a,m){for(const o of a.userData.keys){const L=o.userData.pkey;for(let i=0;i<L.length;i++)if(L[i][0]===m)return [o,i];}return null;}
function pianoKeyX(a,m){const r=pianoFind(a,m);return r?r[0].userData.pkey[r[1]][1]:0;}
function pianoCam(){const a=PNO.cur;if(!a)return;a.updateMatrixWorld(true);
 /* Mobile retrato: trazer as 88 teclas até perto das bordas, sem cortá-las, e retirar o banquinho do foco.
    O cálculo usa a largura real do teclado (1,22 m), a proporção da tela e uma margem de segurança. */
 const portrait=cam.aspect<.85,mobile=window.innerWidth<900,fov=portrait?68:mobile?62:50;
 const pianoKeysWidth=1.22,keyboardFill=.92;
 const dz=portrait?Math.max(1.75,pianoKeysWidth/(2*keyboardFill*Math.tan(fov*PI/360)*Math.max(.2,cam.aspect))):mobile?Math.max(1.15,1.7/(2*Math.tan(fov*PI/360)*cam.aspect)):.72;
 const ey=portrait?1.36:1.28,eye=a.localToWorld(new T.Vector3(0,ey,.235+dz)),fr=new T.Vector3(0,0,1).transformDirection(a.matrixWorld);
 /* no retrato a câmera recua para dentro da sala: o que ficar entre ela e a banqueta sai do quadro */PNO.corte=portrait&&dz>1.7?dz-.71:0;
 F.p.set(eye.x,eye.y-1.62,eye.z);F.ys=F.p.y;F.yaw=Math.atan2(fr.x,fr.z);F.pitch=Math.atan2(.76-ey,dz);F.fovT=fov;}
 /* ida e volta ao teclado: a câmera desliza da posição em que estava, em vez de trocar de lugar num quadro só */
function pnoDesliza(){PNO.gl=S.fp&&S.visit?{p:cam.position.clone(),q:cam.quaternion.clone(),k:0,v:S.visit}:null;}
function pnoCam(dt){const g=PNO.gl;if(!g)return;if(g.v!==S.visit){PNO.gl=null;return;}if(!g.ms){const d=g.p.distanceTo(cam.position);if(d>16||d<.02&&g.q.angleTo(cam.quaternion)<.02){PNO.gl=null;return;}g.ms=520+Math.min(560,d*75);}g.k=Math.min(1,g.k+Math.min(dt,.05)*1000/g.ms);const e=tqE(g.k),p=g.a||(g.a=new T.Vector3()),q=g.b||(g.b=new T.Quaternion());p.copy(g.p).lerp(cam.position,e);q.copy(g.q).slerp(cam.quaternion,e);cam.position.copy(p);cam.quaternion.copy(q);if(g.k>=1)PNO.gl=null;}
function pianoEnter(a){if(!a||S.pianoLock)return;pnoDesliza();sitOff(true);if(typeof waitArm==='function')waitArm();PNO.cur=a;PNO.prev={p:F.p.clone(),yaw:F.yaw,pitch:F.pitch,fov:F.fovT,fp:S.fp,ys:F.ys};if(window.__joyEnd)window.__joyEnd();keys.w=keys.a=keys.s=keys.d=false;
 if(S.tab)closeSheet();S.fp=true;S.pianoLock=true;PNO.oct=0;pianoCam();document.body.classList.add('pnoOn');applyLook();pianoUI('lock');trkUI();}
function pianoExit(quiet,keep){if(!S.pianoLock)return;if(!keep)pianoSongStop();PNO.acts.clear();S.pianoLock=false;document.body.classList.remove('pnoOn');pianoUI(null);const p=PNO.prev;PNO.act=null;
 if(!quiet&&p){pnoDesliza();F.p.copy(p.p);F.yaw=p.yaw;F.pitch=p.pitch;F.fovT=p.fov;F.ys=undefined;S.fp=p.fp;applyLook();}trkUI();}
/* toque/arrasto nas teclas enquanto travado */
const _pr=new T.Raycaster(),_pn=new T.Vector2();
function pianoRay(e){const r=cv.getBoundingClientRect();_pn.set((e.clientX-r.left)/r.width*2-1,-(e.clientY-r.top)/r.height*2+1);_pr.setFromCamera(_pn,cam);const h=_pr.intersectObjects(PNO.cur.userData.keys,false)[0];return h&&h.instanceId!==undefined?[h.object,h.instanceId]:null;}
/* multitoque: cada dedo (pointerId) controla a sua tecla; uma tecla já sob outro dedo não é tocada de novo */
PNO.acts=new Map();const pnoHeld=(key,id)=>{for(const [i,k] of PNO.acts)if(i!==id&&k===key)return true;return false;};
cv.addEventListener('pointerdown',e=>{if(!S.pianoLock)return;const k=pianoRay(e),key=k?k[0].uuid+k[1]:null;const held=key&&pnoHeld(key,e.pointerId);PNO.acts.set(e.pointerId,key);if(k&&!held){pianoHit(k[0],k[1],true);}});
cv.addEventListener('pointermove',e=>{if(!S.pianoLock||!PNO.acts.has(e.pointerId))return;const A=PNO.acts.get(e.pointerId),k=pianoRay(e);const key=k?k[0].uuid+k[1]:null;if(key&&key!==A){PNO.acts.set(e.pointerId,key);if(!pnoHeld(key,e.pointerId)){pianoHit(k[0],k[1],true);}}});
['pointerup','pointercancel'].forEach(v=>cv.addEventListener(v,e=>{PNO.acts.delete(e.pointerId);}));
/* teclado do computador */
const PKM={a:0,w:1,s:2,e:3,d:4,f:5,t:6,g:7,y:8,h:9,u:10,j:11,k:12,o:13,l:14,p:15,';':16};
window.addEventListener('keydown',e=>{if(!S.pianoLock)return;if(e.target&&e.target.tagName==='INPUT')return;const k=e.key.toLowerCase();
 if(k==='escape'){
  const p=PNO.ui.querySelector('.pl-song-picker');
  if(p?.querySelector('[aria-expanded="true"]'))trkMenuOpen(p,false,true);else pianoExit();e.preventDefault();e.stopImmediatePropagation();return;}
 if(PKM[k]!==undefined){e.preventDefault();e.stopImmediatePropagation();if(e.repeat)return;const r=pianoFind(PNO.cur,60+12*PNO.oct+PKM[k]);if(r){pianoHit(r[0],r[1],true);}}},true);
window.addEventListener('keyup',e=>{if(S.pianoLock&&PKM[e.key.toLowerCase()]!==undefined)e.stopImmediatePropagation();},true);
document.addEventListener('click',e=>{const b=e.target&&e.target.closest&&e.target.closest('[data-piano]');if(b){e.preventDefault();const s=S.visit&&SETS[S.visit];let a=null;if(s&&s.g)s.g.traverse(o=>{if(o.userData.keys)a=o;});if(a)pianoEnter(a);}});
/* ---- modo contemplação: esconde toda a interface e deixa só o navio ----
   Entrar: botão de moldura na coluna da esquerda. Dentro: girar e aproximar continuam; ao mexer o mouse ou tocar na tela aparece
   um único botão circular com ícone de retorno à interface, que some sozinho depois de 2,5 s parado. Esc também sai. Toques no navio não abrem fichas. */
{const st=document.createElement('style');st.textContent=`
 #top,#hud,#cutbar,#deckbar,#where,#side,#dpad,#sheet,#hint,#bottom,#labels,#pnoUI{transition:opacity .6s ease}
 body.zen #top,body.zen #hud,body.zen #cutbar,body.zen #deckbar,body.zen #where,body.zen #shipMap,body.zen #side,body.zen #dpad,body.zen #sheet,body.zen #hint,body.zen #kbHint,body.zen #bottom,body.zen #labels{opacity:0!important;pointer-events:none!important}
 #zenB{position:fixed;right:calc(18px + env(safe-area-inset-right,0px));bottom:calc(18px + env(safe-area-inset-bottom,0px));width:44px;height:44px;min-height:44px;padding:0;z-index:60;display:flex;align-items:center;justify-content:center;border-radius:50%;
  background:rgba(12,20,36,.24);color:#fbf7ec;border:1px solid rgba(255,255,255,.24);backdrop-filter:blur(10px) saturate(1.2);-webkit-backdrop-filter:blur(10px) saturate(1.2);box-shadow:inset 0 1px 0 rgba(255,255,255,.14);cursor:pointer;opacity:0;pointer-events:none;transform:translateY(8px);transition:opacity .45s ease,transform .45s ease,background .3s ease,border-color .3s ease}
 #zenB svg{width:20px;height:20px;fill:none;stroke:currentColor;stroke-width:1.8;stroke-linecap:round;stroke-linejoin:round}
 body.zen.zenAct #zenB{opacity:.42;pointer-events:auto;transform:none}
 body.zen.zenAct #zenB:hover,body.zen.zenAct #zenB:focus-visible{opacity:.92;background:rgba(12,20,36,.5);border-color:rgba(255,255,255,.42)}
 @media (hover:none){body.zen.zenAct #zenB{opacity:.6}}
 /* botão de moldura (Wallpaper) com o mesmo acabamento 3D dos botões escuros da coluna */
 #bZen{background:#0f1b2d;border-color:rgba(241,238,230,.18);color:#f1eee6;box-shadow:0 2px 6px rgba(0,0,0,.3);transition:transform .15s ease,filter .2s ease}
 #bZen:hover{filter:brightness(1.12)}#bZen:active{transform:scale(.94)}
 #side{left:calc(14px + env(safe-area-inset-left,0px))}@media (max-width:899px){#side{left:auto;right:env(safe-area-inset-right,0px)}}
 /* computador com janela baixa: a coluna desliza (mesma técnica do celular; a largura extra transparente deixa os painéis dos botões abrirem sem corte) */
 #side.scr{left:env(safe-area-inset-left,0px);width:306px;align-items:flex-start;overflow-y:auto;overflow-x:hidden;pointer-events:none;scrollbar-width:none;overscroll-behavior:contain;touch-action:pan-y;margin-top:-8px;padding:10px 0 12px 14px;-webkit-mask-image:linear-gradient(to bottom,transparent 0,#000 var(--mt,0px),#000 calc(100% - var(--mb,0px)),transparent 100%);mask-image:linear-gradient(to bottom,transparent 0,#000 var(--mt,0px),#000 calc(100% - var(--mb,0px)),transparent 100%)}#side.scr::-webkit-scrollbar{display:none}#side.scr>*{pointer-events:auto;flex:none}
 #zenTip{position:fixed;left:0;right:0;top:40%;margin:0 auto;width:max-content;max-width:86vw;text-align:center;z-index:60;padding:10px 16px;border-radius:12px;background:rgba(10,17,32,.5);color:#efe6cc;
  font:500 14px Barlow,system-ui,sans-serif;opacity:0;pointer-events:none;transition:opacity .6s ease}#zenTip.on{opacity:1}`;document.head.appendChild(st);
 const b=document.createElement('button');b.id='zenB';b.type='button';b.innerHTML='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5"/></svg>';b.setAttribute('aria-label','Mostrar interface');b.title='Mostrar interface';document.body.appendChild(b);
 const tip=document.createElement('div');tip.id='zenTip';tip.textContent=(matchMedia('(pointer:fine)').matches?'Mova o mouse':'Toque na tela')+' para trazer o botão de voltar';document.body.appendChild(tip);
 let tm=0;const wake=()=>{if(!S.zen)return;document.body.classList.add('zenAct');clearTimeout(tm);tm=setTimeout(()=>document.body.classList.remove('zenAct'),2500);};
 ['pointermove','pointerdown','wheel','touchstart'].forEach(v=>window.addEventListener(v,wake,{passive:true}));
 /* No naufrágio, contemplação mantém a linha do tempo e o movimento ativos.
    Tela cheia nativa quando possível; em navegadores incompatíveis, a cena fica limpa mesmo assim. */
 let zenFullscreen=false;
 window.zenOn=(full=false)=>{if(S.zen)return;
  if(S.tab&&S.tab!=='sink')closeSheet();
  if(S.pianoLock)pianoExit(false,true);
  S.zen=true;document.body.classList.add('zen');document.body.classList.remove('zenAct');
  VO.x=VO.y=VO.tx=VO.ty=0;voApply();
  if(full&&S.tab==='sink'&&$('#app').requestFullscreen){
   try{const p=$('#app').requestFullscreen({navigationUI:'hide'});zenFullscreen=true;
    if(p&&p.catch)p.catch(()=>{zenFullscreen=false;resize();});}
   catch(_){zenFullscreen=false;}
  }
  resize();
  if(!localStorage.getItem('zenTip')){tip.classList.add('on');setTimeout(()=>tip.classList.remove('on'),3200);try{localStorage.setItem('zenTip','1');}catch(_){}}};
 window.zenOff=()=>{if(!S.zen)return;
  S.zen=false;clearTimeout(tm);document.body.classList.remove('zen','zenAct');tip.classList.remove('on');
  const ownsFullscreen=zenFullscreen&&document.fullscreenElement===$('#app');zenFullscreen=false;
  if(ownsFullscreen)document.exitFullscreen().catch(()=>{});
  resize();};
 document.addEventListener('fullscreenchange',()=>{resize();
  if(zenFullscreen&&!document.fullscreenElement){zenFullscreen=false;if(S.zen)zenOff();}
 });
 b.addEventListener('pointerdown',e=>e.stopPropagation());b.addEventListener('click',e=>{e.stopPropagation();zenOff();});
 window.addEventListener('keydown',e=>{if(S.zen&&e.key==='Escape'){zenOff();e.preventDefault();}});
 $('#bZen').addEventListener('click',()=>zenOn());}
/* Repertório que já existia antes de 1912; trechos simplificados para demonstração ao piano.
   Não há alegação de que estas peças tenham sido tocadas a bordo durante a viagem. */
const PSONG=(()=>{const G4=67,A4=69,B4=71,E4=64,D4=62,G2=43,C3=48,D3=50;const ph=[[B4,2,G2],[A4,1],[G4,2],[G4,1],[E4,2,C3],[D4,4,D3],[D4,1],[G4,2,G2],[B4,1],[A4,3,D3]];
 return ph.concat([[G4,3,G2]],ph,[[G4,6,G2]]);})();
/* Pequenos excertos melódicos e acompanhamento simplificado, sem áudio gravado nem dependências externas. */
function pianoExcerpt(notes,bass){return notes.map((m,i)=>[m,i%8===3?1.5:1,i%4===0?bass:0]);}
const PSONGS=[
 {id:'nearer',name:'Nearer, My God, to Thee',year:1856,midi:true},
 {id:'entertainer',name:'The Entertainer',year:1902,beat:.24,notes:pianoExcerpt([86,88,84,81,81,83,79,74,76,72,69,69,71,67,74,76,72,69,69,71,67,74,75,76,72,76,72,76,72,74,75,76,72,74,76,76,71,74,72],48)},
 {id:'maple',name:'Maple Leaf Rag',year:1899,beat:.22,notes:pianoExcerpt([68,63,68,72,63,67,63,67,70,63,63,68,63,68,72,63,67,63,67,70,63,63,63,68,71,76,75,75,68,71,76,75,68,71,68,68,71,68],44)},
 {id:'elise',name:'Für Elise',year:1810,midi:true},
 {id:'barcarolle',name:'Barcarolle, Op. 60',year:1846,midi:true},
 {id:'bluedanube',name:'The Blue Danube',year:1867,midi:true},
 {id:'wedding',name:'Wedding Dance',year:1905,midi:true},
 {id:'septembre',name:'Valse Septembre',year:1909,midi:true},
 {id:'portrait',name:'The Portrait (Titanic)',year:1997,midi:true},
 {id:'rose',name:'Rose (Titanic)',year:1997,midi:true},
 {id:'myheart',name:'My Heart Will Go On',year:1997,midi:true}
];
/* Eventos MIDI em base64 simples: delta de 20 ms (2 bytes) + nota (1 byte).
   Sem dependência de DecompressionStream, de rede ou de outro arquivo em cache. */
const PMIDI_CACHE={};
async function pianoMidiNotes(id){
 if(PMIDI_CACHE[id])return PMIDI_CACHE[id];
 const src=window.TITANIC_PIANO_MIDI&&window.TITANIC_PIANO_MIDI[id];
 if(!src||!src.raw)throw Error('Missing MIDI '+id);
 const raw=Uint8Array.from(atob(src.raw),c=>c.charCodeAt(0)),notes=[];
 if(raw.length!==src.count*3)throw Error('Invalid MIDI '+id);
 let at=0;for(let i=0;i<raw.length;i+=3){at+=((raw[i]<<8)|raw[i+1])*20;notes.push([at,raw[i+2]]);}
 PMIDI_CACHE[id]=notes;return notes;
}
/* Play e Pause do piano usam o motor musical compartilhado (m3e_musica.js): a posição fica guardada a cada pausa,
   a música continua se o visitante sair do piano escolhendo “continuar tocando” e para sozinha no fim da faixa. */
Object.defineProperty(PNO,'songPlaying',{get:()=>MUS.state==='playing'&&MUS.inst==='piano',set:()=>{},configurable:true});
function pianoSongStop(){if(MUS.inst==='piano'&&MUS.state!=='idle')trkStop();}
function pianoSongPause(){if(MUS.inst==='piano')trkPause();if(S.pianoLock)pianoUI('lock');}
function pianoTimedNotes(song){
 const events=[];let at=0;
 for(const n of song.notes){
  if(n[0])events.push([Math.round(at),n[0]]);
  if(n[2])events.push([Math.round(at),n[2]]);
  at+=n[1]*song.beat*1000;
 }
 return events;
}
function pianoSongPlay(){if(!PNO.cur)return;if(MUS.inst==='piano'&&MUS.state==='paused'&&MUS.song===PNO.songId){MUS.grp=PNO.cur;trkResume();return;}if(MUS.state==='playing'&&MUS.inst==='piano'&&MUS.song===PNO.songId)return;trkPlay(PNO.songId,'piano',{grp:PNO.cur});}
