/* ===== MÓDULO 3i - Grande Escadaria e 3ª classe: acabamentos em geometria, quase sem textura =====
   Grande Escadaria: o que as fotografias do Olympic e as descrições da época registram: carvalho entalhado, forro claro de gesso, luminárias douradas de
   contas de cristal sob o convés dos Botes e o convés A, lustre no centro da cúpula, janelas em arco no nível dos Botes, poltronas e sofás azuis,
   palmeiras em vasos e um piano de armário no nível dos Botes. Não se conhecem fotografias da escadaria do Titanic. Número e posição das peças,
   desenho dos lustres e das molduras são reconstrução aproximada.
   3ª classe: pinho pintado de branco em tábuas simples, chapa esmaltada no salão de jantar, linóleo liso, vaus e canos à vista, beliches de ferro. */
const stGilt=()=>stGilt.m||(stGilt.m=new T.MeshStandardMaterial({color:0xc39a45,metalness:.75,roughness:.32}));
const stOak=()=>stOak.m||(stOak.m=new T.MeshStandardMaterial({color:0x351a0b,roughness:.42,metalness:.04}));
const stPlas=()=>stPlas.m||(stPlas.m=new T.MeshStandardMaterial({color:0xd6cdb8,roughness:.9,emissive:0x2a2418,emissiveIntensity:.8}));
const stBead=()=>stBead.m||(stBead.m=new T.MeshStandardMaterial({color:0xfff6e2,emissive:0xffdf9e,emissiveIntensity:.72,roughness:.18}));
const acM=(g,L,m)=>{const o=new T.Mesh(mqMerge(L),m);g.add(o);return o;};
/* luminária de teto: aro dourado, fios de contas de cristal formando a taça e remate */
let _stL=null;function stFixGeo(){if(_stL)return _stL;const A=[[mqC(.24,.2,.05,24),0,-.025,0],[new T.TorusGeometry(.235,.018,6,28),0,-.055,0,PI/2],[new T.TorusGeometry(.13,.01,6,20),0,-.215,0,PI/2],[new T.SphereGeometry(.028,8,6),0,-.3,0]],B=[[new T.SphereGeometry(.09,12,8),0,-.1,0]];
 const bd=new T.OctahedronGeometry(.0165);for(let i=0;i<18;i++){const a=i/18*2*PI;for(let k=0;k<7;k++){const t=k/6,r=.225*Math.cos(t*1.32)+.012;B.push([bd,Math.cos(a)*r,-.075-.19*Math.sin(t*1.45),Math.sin(a)*r]);}}
 for(let i=0;i<12;i++){const a=i/12*2*PI;B.push([mqC(.006,.011,.05,5),Math.cos(a)*.235,-.095,Math.sin(a)*.235]);}return _stL=[mqMerge(A),mqMerge(B)];}
function stFix(g,list){const q=stFixGeo();[[q[0],stGilt()],[q[1],stBead()]].forEach(([ge,m])=>{const im=new T.InstancedMesh(ge,m,list.length),x=new T.Matrix4();list.forEach((p,i)=>im.setMatrixAt(i,x.makeTranslation(p[0],p[1],p[2])));g.add(im);});}
/* cúpula da Grande Escadaria, seguindo as duas fotos de referência do proprietário do museu: vidro branco leitoso, 32 varetas de ferro (grossas e finas
   alternadas), anel intermediário de volutas pretas, cubo com grega acobreada, guirlandas douradas em leque e, junto ao aro, cartelas retangulares e ovais.
   O desenho é pintado numa faixa de 1/8 de volta que se repete; as varetas e os anéis são geometria. Uma fonte escrita fala em grande lustre pendente; a
   forma baixa, encostada no cubo, é a das fotos enviadas */
function stDomeTex(em){return ctex(512,1024,(c,w,h)=>{const P2=PI*2;c.fillStyle=em?'#fff6e4':'#f4f1e8';c.fillRect(0,0,w,h);
 /* juntas finas do vidro */c.strokeStyle='rgba(120,112,96,.35)';c.lineWidth=2;for(let x=w/16;x<w;x+=w/8){c.beginPath();c.moveTo(x,170);c.lineTo(x,h);c.stroke();}
 const G1=em?'#6a4a14':'#b98a35',G2=em?'#a07524':'#dcb562',K='#15120f';
 /* cubo: grega acobreada entre dois anéis */
 c.fillStyle='#2a1d12';c.fillRect(0,0,w,64);c.fillStyle=em?'#7a3d18':'#c9743a';c.fillRect(0,64,w,58);c.strokeStyle=em?'#2a1206':'#5a2a10';c.lineWidth=6;for(let x=0;x<w;x+=64){c.beginPath();c.moveTo(x,114);c.lineTo(x,74);c.lineTo(x+48,74);c.lineTo(x+48,104);c.lineTo(x+22,104);c.lineTo(x+22,90);c.lineTo(x+34,90);c.moveTo(x,114);c.lineTo(x+64,114);c.stroke();}
 c.fillStyle=K;c.fillRect(0,58,w,8);c.fillRect(0,120,w,9);
 /* remates em flor-de-lis onde as varetas chegam ao cubo */
 for(let i=0;i<4;i++){const x=(i+.5)*w/4;c.strokeStyle=K;c.lineWidth=6;c.beginPath();c.moveTo(x,129);c.lineTo(x,235);c.stroke();[-1,1].forEach(s=>{c.beginPath();c.arc(x+s*17,190,15,s>0?PI:0,s>0?PI*2.4:-PI*1.4,s<0);c.stroke();});c.fillStyle=K;c.beginPath();c.ellipse(x,165,8,17,0,0,P2);c.fill();}
 /* anel de volutas */
 const y0=440,y1=520;c.fillStyle=em?'rgba(255,246,228,1)':'#ebe6da';c.fillRect(0,y0,w,y1-y0);c.fillStyle=K;c.fillRect(0,y0-7,w,9);c.fillRect(0,y1-2,w,9);c.lineWidth=5;c.strokeStyle=K;for(let i=0;i<8;i++){const x=(i+.5)*w/8;[-1,1].forEach(s=>{c.beginPath();for(let k=0;k<=30;k++){const a=k/30*PI*2.6,r=15*(1-k/38);c[k?'lineTo':'moveTo'](x+s*(15-r*Math.cos(a)),(y0+y1)/2+s*4+r*Math.sin(a));}c.stroke();});c.beginPath();c.moveTo(x,y0);c.lineTo(x,y1);c.stroke();c.beginPath();c.arc(x+w/16,(y0+y1)/2,6,0,P2);c.fillStyle=K;c.fill();}
 /* guirlandas douradas em arco, com pontas e hastes verticais */
 for(let i=0;i<2;i++){const x0=i*w/2,cx=x0+w/4;const arc=(R,y,lw,col)=>{c.strokeStyle=col;c.lineWidth=lw;c.beginPath();for(let k=0;k<=40;k++){const t=k/40,x=x0+w/2*t,yy=y+R*4*t*(1-t);c[k?'lineTo':'moveTo'](x,yy);}c.stroke();};
  arc(150,560,17,'#4a3410');arc(150,558,11,G1);arc(150,555,4,G2);arc(78,548,6,G1);
  for(let k=1;k<16;k++){const t=k/16,x=x0+w/2*t,yy=558+150*4*t*(1-t),n=(t-.5)*.9;[[-1,16],[1,24]].forEach(([s,L])=>{c.strokeStyle=k%2?G1:G2;c.lineWidth=4;c.beginPath();c.moveTo(x,yy);c.lineTo(x+n*L*s,yy+s*L);c.stroke();});c.fillStyle=G2;c.beginPath();c.arc(x,yy,6,0,P2);c.fill();}
  [[cx,708,95],[x0,560,150],[x0+w/2,560,150]].forEach(([x,y,L])=>{c.strokeStyle=G1;c.lineWidth=7;c.beginPath();c.moveTo(x,y-16);c.lineTo(x,y+L);c.stroke();for(let k=0;k<5;k++){const yy=y+12+k*L/5.4,q=22-k*3.4;[-1,1].forEach(s=>{c.lineWidth=4;c.strokeStyle=G2;c.beginPath();c.moveTo(x,yy);c.quadraticCurveTo(x+s*q,yy-3,x+s*q,yy-16);c.stroke();});}});}
 /* cartelas: retângulo de cantos cortados e oval, com círculos dos lados */
 for(let i=0;i<4;i++){const x=(i+.5)*w/4,y=884,pr=()=>{c.beginPath();if(i%2){c.ellipse(x,y,34,50,0,0,P2);}else{const a=36,b=50,q=13;c.moveTo(x-a+q,y-b);c.lineTo(x+a-q,y-b);c.lineTo(x+a,y-b+q);c.lineTo(x+a,y+b-q);c.lineTo(x+a-q,y+b);c.lineTo(x-a+q,y+b);c.lineTo(x-a,y+b-q);c.lineTo(x-a,y-b+q);c.closePath();}};
  pr();c.lineWidth=11;c.strokeStyle=K;c.stroke();pr();c.lineWidth=4;c.strokeStyle=G2;c.stroke();c.fillStyle=G1;c.beginPath();c.ellipse(x,y,8,19,0,0,P2);c.fill();[-1,1].forEach(s=>{c.strokeStyle=K;c.lineWidth=5;c.beginPath();c.arc(x+s*51,y,10,0,P2);c.stroke();});c.strokeStyle=K;c.lineWidth=5;c.beginPath();c.moveTo(x,y-58);c.lineTo(x,800);c.moveTo(x,y+54);c.lineTo(x,966);c.stroke();}
 c.fillStyle=K;c.fillRect(0,806,w,7);c.fillRect(0,952,w,7);/* orla de círculos junto ao aro */for(let i=0;i<16;i++){c.strokeStyle=K;c.lineWidth=5;c.beginPath();c.arc((i+.5)*w/16,982,13,0,P2);c.stroke();}c.fillStyle='#1c1712';c.fillRect(0,1004,w,20);});}
function stDome(g,x,y,z){const dm=g.children.find(o=>o.userData.part==='cupula');if(!dm)return;const R0=4,SY=.55,K=[],GL_=[],pt=(a,t,k)=>V(Math.cos(a)*Math.sin(t)*(R0-k),y+Math.cos(t)*(R0*SY-k),Math.sin(a)*Math.sin(t)*(R0-k));
 const mp=[stDomeTex(false),stDomeTex(true)];mp.forEach(t=>{t.wrapS=T.RepeatWrapping;t.repeat.set(8,1);t.anisotropy=8;});dm.geometry.dispose();dm.geometry=new T.SphereGeometry(R0,96,24,0,PI*2,0,PI/2);dm.material=new T.MeshStandardMaterial({map:mp[0],emissive:0xffffff,emissiveMap:mp[1],emissiveIntensity:.3,side:DS,roughness:.45});
 /* varetas: fita de seção retangular ao longo do meridiano */
 const rib=(a,w,d,t0)=>{const n=18,P=[],I=[],c=-Math.sin(a),s=Math.cos(a);for(let i=0;i<=n;i++){const t=t0+(PI/2-t0)*i/n;[[.0,-1],[.0,1],[d,1],[d,-1]].forEach(q=>{const p=pt(a,t,q[0]);P.push(p.x+c*w*q[1],p.y,p.z+s*w*q[1]);});}for(let i=0;i<n;i++)for(let k=1;k<4;k++){const b=i*4+k,e=i*4+(k+1)%4;I.push(b,b+4,e,e,b+4,e+4);}
  const q=new T.BufferGeometry();q.setAttribute('position',new T.Float32BufferAttribute(P,3));q.setAttribute('uv',new T.Float32BufferAttribute(new Float32Array(P.length/3*2),2));q.setIndex(I);q.computeVertexNormals();return q;};
 for(let i=0;i<32;i++)K.push([rib((i+.5)/32*PI*2,i%2?.012:.022,i%2?.03:.05,.2),0,0,0]);
 const ring=(t,r,L,k)=>{const p=pt(0,t,k||.03);L.push([new T.TorusGeometry(p.x,r,6,72),0,p.y,0,PI/2]);};ring(.198,.03,K);ring(PI/2*.425,.022,K);ring(PI/2*.515,.022,K);ring(PI/2*.79,.014,K);ring(PI/2*.935,.018,K);ring(.105,.026,GL_,.05);ring(.19,.02,GL_,.06);ring(PI/2*.985,.045,GL_,.05);
 const m=stDome.m||(stDome.m=new T.MeshStandardMaterial({color:0x17130f,roughness:.5,metalness:.35,side:DS})),o=G();o.position.set(x,0,z);acM(o,K,m);acM(o,GL_,stGilt());g.add(o);}
/* luminária baixa da cúpula: aro dourado sob o cubo, taça grande de vidro fosco com nervuras douradas, franja de contas e uma taça pequena de cristal embaixo */
function stLustre(g,x,z,top){const A=[],B=[],R=.56,H=.44,bd=new T.OctahedronGeometry(.017),pr=(t)=>[R*Math.cos(t),-H*Math.sin(t)],o=G();o.position.set(x,top,z);
 A.push([mqC(.7,.62,.07,40),0,-.035,0],[new T.TorusGeometry(.64,.034,8,48),0,-.085,0,PI/2],[new T.TorusGeometry(R+.012,.024,8,48),0,-.13,0,PI/2]);for(let i=0;i<32;i++){const a=i/32*2*PI;A.push([mqC(.017,.01,.06,6),Math.cos(a)*.64,-.115,Math.sin(a)*.64]);}
 for(let i=0;i<16;i++){const a=i/16*2*PI,c=Math.cos(a),s=Math.sin(a);let p=null;for(let k=0;k<=7;k++){const q=pr(k/7*1.32),v=V(c*(q[0]+.006),-.13+q[1],s*(q[0]+.006));if(p)A.push(mqR(p,v,.0085,5));p=v;}for(let k=0;k<4;k++)B.push([bd,Math.cos(a+.196)*(R+.03),-.155-k*.036,Math.sin(a+.196)*(R+.03)]);}
 A.push([new T.TorusGeometry(.17,.02,8,28),0,-.13-H*.965,0,PI/2],[new T.SphereGeometry(.03,10,8),0,-.13-H-.215,0]);
 for(let i=0;i<20;i++){const a=i/20*2*PI;for(let k=0;k<7;k++){const t=k/6,r=.165*Math.cos(t*1.35)+.008;B.push([bd,Math.cos(a)*r,-.13-H-.02-.17*Math.sin(t*1.4),Math.sin(a)*r]);}}
 acM(o,A,stGilt());acM(o,B,stBead());const L=[];for(let k=0;k<=14;k++){const q=pr(k/14*1.33);L.push(new T.Vector2(q[0]-.004,q[1]-.13));}
 const gl=new T.Mesh(new T.LatheGeometry(L,40),new T.MeshStandardMaterial({color:0xfffaf0,emissive:0xffe9c2,emissiveIntensity:.62,roughness:.28,transparent:true,opacity:.86,side:DS}));o.add(gl);g.add(o);
 const l=new T.PointLight(0xffe4b8,.35,9,1.6);l.position.set(x,top-1.1,z);g.add(l);}
/* salões de jantar: luminárias presas ao forro. 1ª classe: aro de latão dourado com taça de vidro e contas de cristal; as escritas sobre o naufrágio citam
   luminárias de latão dourado neste salão. 2ª classe: florão de latão com quatro tulipas de vidro fosco voltadas para baixo. Não achei descrição nem foto
   de época que mostre o desenho exato: as duas são reconstrução no estilo das peças conhecidas do navio */
let _stT=null;function stTulip(g,list){if(!_stT){const A=[[mqC(.17,.13,.035,24),0,-.018,0],[new T.TorusGeometry(.165,.012,6,28),0,-.036,0,PI/2],[mqC(.05,.035,.12,14),0,-.09,0],[new T.SphereGeometry(.036,10,8),0,-.16,0]],B=[],tl=new T.LatheGeometry([[.026,0],[.036,-.02],[.058,-.055],[.066,-.095],[.086,-.125],[.082,-.126],[.06,-.095],[.0,-.05]].map(q=>new T.Vector2(q[0],q[1])),18);
  for(let i=0;i<4;i++){const a=i*PI/2+PI/4,c=Math.cos(a),s=Math.sin(a);let p=V(c*.03,-.1,s*.03);for(let k=1;k<=6;k++){const t=k/6,v=V(c*(.03+.2*t),-.1-.05*Math.sin(t*PI),s*(.03+.2*t));A.push(mqR(p,v,.0095,6));p=v;}A.push([mqC(.03,.026,.04,12),c*.23,-.11,s*.23]);B.push([tl,c*.23,-.125,s*.23]);}_stT=[mqMerge(A),mqMerge(B)];}
 const m2=stTulip.m||(stTulip.m=new T.MeshStandardMaterial({color:0xfff7e8,emissive:0xffe3b0,emissiveIntensity:.8,roughness:.4,side:DS}));[[_stT[0],stGilt()],[_stT[1],m2]].forEach(([ge,m])=>{const im=new T.InstancedMesh(ge,m,list.length),x=new T.Matrix4();list.forEach((p,i)=>im.setMatrixAt(i,x.makeTranslation(p[0],p[1],p[2])));g.add(im);});}
/* tira as luminárias de pêndulo genéricas de uma faixa da cena (as luzes ficam onde estavam) */
function stNoLamp(g,z0,z1){for(let i=LAMPS.length-1;i>=0;i--){const f=LAMPS[i];if(f.parent===g&&f.position.z>z0&&f.position.z<z1){g.remove(f);LAMPS.splice(i,1);}}}
/* forro claro também na sombra: as luminárias baixas não iluminam o próprio teto */
function stCeil(g){g.children.forEach(o=>{if(o.isMesh&&o.geometry.type==='PlaneGeometry'&&Math.abs(o.rotation.x-PI/2)<.01&&o.position.y>2&&o.material.emissive){o.material=o.material.clone();o.material.emissive.setHex(0xfff0d8);o.material.emissiveIntensity=.3;if(o.material.map)o.material.emissiveMap=o.material.map;}});}
enrich('jantar',g=>{stNoLamp(g,-6,18);stCeil(g);const F=[];for(const x of [-5.25,-1.75,1.75,5.25])for(const z of [-3.3,0,3.3])F.push([x,3.05,z]);stFix(g,F);const Q=[];for(const x of [-4,0,4])for(const z of [-2.4,0,2.4])Q.push([x,2.79,13+z]);stTulip(g,Q);
 [-4,4].forEach(x=>{const l=new T.PointLight(0xffdca4,.45,11,1.5);l.position.set(x,2.3,13);g.add(l);});});
enrich('restaurante',g=>{stCeil(g);const L=LAMPS.filter(f=>f.parent===g).map(f=>[f.position.x,f.position.z]);if(!L.length)return;let h=0;g.traverse(o=>{if(o.isMesh&&o.geometry.type==='PlaneGeometry'&&Math.abs(o.rotation.x-PI/2)<.01)h=Math.max(h,o.position.y);});stNoLamp(g,-99,99);stFix(g,L.map(q=>[q[0],(h||3)-.04,q[1]]));});
/* janela em arco com vidro voltado para o mar, moldura de carvalho e caixilhos claros numa malha cada */
function stWin(g,x,y,z,ry,w,h){const a=G();a.position.set(x,y,z);a.rotation.y=ry;const R=w/2,yb=-h/2,ya=h/2-R,sh=new T.Shape();sh.moveTo(-R,yb);sh.lineTo(R,yb);sh.lineTo(R,ya);sh.absarc(0,ya,R,0,PI,false);sh.lineTo(-R,yb);a.add(seaGlass(new T.ShapeGeometry(sh,16)));
 const F=[[mqB(.022,ya-yb,.03),-R/3,(ya+yb)/2,.02],[mqB(.022,ya-yb,.03),R/3,(ya+yb)/2,.02],[mqB(w,.022,.03),0,ya,.02],[mqB(w,.022,.03),0,yb+(ya-yb)/2,.02],[new T.TorusGeometry(R*.5,.012,5,16,PI),0,ya,.02]];[PI/4,PI/2,PI*3/4].forEach(t=>F.push(mqR(V(R*.5*Math.cos(t),ya+R*.5*Math.sin(t),.02),V(R*Math.cos(t),ya+R*Math.sin(t),.02),.011,5)));
 acM(a,F,km(0xe9e2d0));
 const O=[[mqB(.1,ya-yb,.09),-R-.04,(ya+yb)/2,.03],[mqB(.1,ya-yb,.09),R+.04,(ya+yb)/2,.03],[new T.TorusGeometry(R+.04,.05,6,24,PI),0,ya,.03],[mqB(w+.32,.07,.17),0,yb-.03,.06],[mqB(w+.22,.12,.05),0,yb-.12,.03],[mqB(.13,.2,.13),0,ya+R+.05,.05]];acM(a,O,stOak());g.add(a);}
/* piano de armário fechado (nível dos Botes), só forma */
function stPiano(g,x,y,z,ry){const w=0x4a2b18,d=0x22150c,L=[[fnB(1.46,1.24,.36),w,0,.64,-.1],[fnB(1.52,.045,.44),w,0,1.28,-.08],[fnB(1.4,.1,.4),d,0,.05,-.08],[fnB(1.3,.05,.3),w,0,.7,.2],[fnB(1.2,.022,.13),0xf4efe0,0,.735,.27],[fnB(1.3,.035,.03),w,0,.72,.35],[fnB(1.06,.34,.012),fnDark(w,1.35),0,1.02,.085],[fnB(1.12,.4,.008),d,0,1.02,.083],[fnB(1.06,.42,.012),fnDark(w,1.3),0,.36,.085]];
 for(let i=0;i<51;i++)if(![2,6].includes(i%7))L.push([fnB(.011,.014,.08),0x17120e,-.588+i*.0231,.752,.25]);[-1,1].forEach(s=>L.push([fnB(.07,.78,.5),w,s*.69,.4,.1],[fnC(.035,.05,.62,12),w,s*.6,.36,.3],[fnC(.02,.026,.02,10),0xc9a24a,s*.42,1.2,.1,PI/2],[fnC(.008,.008,.12,6),0xc9a24a,s*.42,1.2,.15,PI/2],[fnC(.014,.012,.09,8),0xf4efe0,s*.42,1.26,.2]));
 L.push([fnB(.5,.24,.01),0xf4efe0,0,1.03,.115,-.16],[fnB(.62,.025,.05),w,0,.9,.115]);const o=fnPut(g,fnMerge(L),x,z,ry);o.position.y=y;
 const s=fnPut(g,fnGet('stq',()=>[[fnPad(.5,.08,.32,.03),0x2f4a78,0,.5,0],[fnB(.5,.06,.32),w,0,.44,0],...[[-1,-1],[1,-1],[-1,1],[1,1]].map(p=>[fnC(.022,.014,.42,8),w,p[0]*.2,.21,p[1]*.12])]),x+Math.sin(ry)*.75,z+Math.cos(ry)*.75,ry);s.position.y=y;}
enrich('escadaria',(g,s)=>{const BLU=0x2b4470,H2=3.2,bl=s.surf.blk=s.surf.blk||[],O=[],GL_=[],P=[];
 /* piso do nível dos Botes: os mesmos ladrilhos de linóleo claro com losangos pretos */
 const tm=mT(tileW,1,1);tm.color=new T.Color(0x8f8574);tm.roughness=.85;const R4=[[-8,-5.5,-9,9],[4.5,8,-9,9],[-5.5,4.5,4.6,9],[-5.5,4.5,-9,-4.6],[1,4.5,2.6,4.6],[1,4.5,-4.6,-2.6]];
 R4.forEach(r=>{const q=new T.Shape();q.moveTo(r[0],-r[3]);q.lineTo(r[1],-r[3]);q.lineTo(r[1],-r[2]);q.lineTo(r[0],-r[2]);const m=new T.Mesh(new T.ShapeGeometry(q),tm);m.rotation.x=-PI/2;m.position.y=H2+.006;g.add(m);
  /* forro de gesso sob o convés dos Botes, com nervuras em quadros e moldura */
  P.push([mqB(r[1]-r[0]-.04,.03,r[3]-r[2]-.04),(r[0]+r[1])/2,2.94,(r[2]+r[3])/2]);const nx=Math.max(1,Math.round((r[1]-r[0])/1.7)),nz=Math.max(1,Math.round((r[3]-r[2])/1.7));
  for(let i=0;i<=nx;i++){const x=Math.min(r[1]-.05,Math.max(r[0]+.05,r[0]+(r[1]-r[0])*i/nx));P.push([mqB(.1,.05,r[3]-r[2]),x,2.915,(r[2]+r[3])/2]);}for(let i=0;i<=nz;i++){const z=Math.min(r[3]-.05,Math.max(r[2]+.05,r[2]+(r[3]-r[2])*i/nz));P.push([mqB(r[1]-r[0],.05,.1),(r[0]+r[1])/2,2.915,z]);}});
 /* forro alto: nervuras retas e cornija circular da cúpula */
 for(let x=-7;x<=7.1;x+=2)[-1,1].forEach(k=>{const dx=x+1,z0=Math.abs(dx)<4.3?Math.sqrt(4.3*4.3-dx*dx):0;P.push([mqB(.12,.06,9-z0),x,6.27,k*(9+z0)/2]);});for(let z=-7.5;z<=7.6;z+=1.5){const h=Math.abs(z)<4.3?Math.sqrt(4.3*4.3-z*z):0;if(!h){P.push([mqB(16,.06,.12),0,6.27,z]);continue;}P.push([mqB(-1-h+8,.06,.12),(-8-1-h)/2,6.27,z],[mqB(8+1-h,.06,.12),(8-1+h)/2,6.27,z]);}
 [[4.12,.12,6.24],[4.02,.07,6.36],[4.3,.06,6.24]].forEach(q=>P.push([new T.TorusGeometry(q[0],q[1],8,56),-1,q[2],0,PI/2]));for(let i=0;i<48;i++){const a=i/48*2*PI;P.push([mqB(.1,.12,.1),-1+Math.cos(a)*4.2,6.2,Math.sin(a)*4.2,0,-a]);}
 acM(g,P,stPlas());g.children.forEach(o=>{if(o.isMesh&&o.geometry.type==='ShapeGeometry'&&Math.abs(o.position.y-6.3)<.01){o.material=stPlas().clone();o.material.side=T.BackSide;}});
 /* carvalho em volume nas paredes: rodapé, barra, cornija e pilastras caneladas com capitel dourado, nos dois níveis; vãos das portas livres */
 const gapL={'1':[-6.5,5.5],'-1':[-6.5,5.5]},gapU={'1':[],'-1':[6.3]};
 [-1,1].forEach(k=>[[0,2.9,gapL[k]],[H2,6.24,gapU[k]]].forEach(([y0,y1,gp])=>{const seg=(y,h,d)=>{let c=-8;gp.concat([99]).forEach(d0=>{const e=Math.min(8,d0-.6);if(e>c)O.push([mqB(e-c,h,d),(c+e)/2,y,k*(8.99-d/2)]);c=d0+.6;});};
   seg(y0+.09,.18,.05);seg(y0+.98,.07,.06);O.push([mqB(16,.16,.12),0,y1-.08,k*8.93],[mqB(16,.07,.2),0,y1-.03,k*8.9]);for(let x=-7.8;x<7.9;x+=.2)O.push([mqB(.08,.05,.05),x,y1-.19,k*8.94]);
   [-7.75,-5.35,-3.95,-1.55,.85,3.25,4.55,7.75].forEach(x=>{if(gp.some(q=>Math.abs(q-x)<.75))return;O.push([mqB(.34,y1-y0-.2,.08),x,(y0+y1)/2-.05,k*8.94],[mqB(.42,.3,.12),x,y0+.15,k*8.93],[mqB(.42,.1,.13),x,y1-.34,k*8.93]);[-.09,0,.09].forEach(o=>O.push([mqB(.035,y1-y0-1.0,.03),x+o,(y0+y1)/2+.02,k*8.895]));GL_.push([mqB(.3,.13,.02),x,y1-.47,k*8.892],[mqB(.36,.02,.14),x,y1-.41,k*8.93]);});}));
 /* parede dos elevadores e parede de ré, no nível dos Botes */
 [[7.99,-1,[-3.6,3.6]],[-7.99,1,[]]].forEach(([x,n,gp])=>[[0,2.9],[H2,6.24]].forEach(([y0,y1])=>{const sg=gp.length?[[-9,-3.6],[3.6,9]]:[[-9,9]];sg.forEach(q=>{const L=q[1]-q[0],c=(q[0]+q[1])/2;if(n>0&&y0>0){O.push([mqB(.05,.18,14.9),x+n*.025,y0+.09,-1.55],[mqB(.05,.18,1.9),x+n*.025,y0+.09,8.05],[mqB(.06,.07,14.9),x+n*.03,y0+.98,-1.55],[mqB(.06,.07,1.9),x+n*.03,y0+.98,8.05]);}else O.push([mqB(.05,.18,L),x+n*.025,y0+.09,c],[mqB(.06,.07,L),x+n*.03,y0+.98,c]);O.push([mqB(.12,.16,L),x+n*.06,y1-.08,c]);
   for(let z=q[0]+.6;z<q[1]-.3;z+=2.5)if(!(n>0&&y0>0&&Math.abs(z-6.5)<.8)){O.push([mqB(.08,y1-y0-.2,.34),x+n*.04,(y0+y1)/2-.05,z]);GL_.push([mqB(.02,.13,.3),x+n*.09,y1-.47,z]);}});}));
 acM(g,O,stOak());acM(g,GL_,stGilt());
 /* janelas em arco do nível dos Botes */
 [-1,1].forEach(k=>[-2.75,-.35,2.05].forEach(x=>stWin(g,x,4.98,k*8.965,k>0?PI:0,1.05,1.85)));
 /* luminárias de cristal: sob o convés dos Botes e no forro alto; lustre no centro da cúpula */
 const F=[];[-6.75,-3.85,-.4,2.9,6.25].forEach(x=>[-1,1].forEach(k=>F.push([x,2.9,k*6.8])));[[-6.75,-2.3],[-6.75,2.3],[6.25,-3.4],[6.25,0],[6.25,3.4],[2.75,-3.6],[2.75,3.6]].forEach(q=>F.push([q[0],2.9,q[1]]));[-6,-3,0,3,6].forEach(x=>[-1,1].forEach(k=>F.push([x,6.24,k*6.75])));[[6,-3],[6,0],[6,3],[-7,-2.25],[-7,2.25]].forEach(q=>F.push([q[0],6.24,q[1]]));
 stFix(g,F);stDome(g,-1,6.3,0);stLustre(g,-1,0,8.44);
 [[5,2.35,5.6,.62,13],[5,2.35,-5.6,.62,13],[-3.4,2.35,6.6,.6,11],[-3.4,2.35,-6.6,.6,11]].forEach(q=>{const l=new T.PointLight(0xffdfb0,q[3],q[4],1.4);l.position.set(q[0],q[1],q[2]);g.add(l);});
 /* sofás e poltronas azuis, mesinhas e palmeiras, junto às paredes, fora do caminho das portas, da escada e dos elevadores */
 const pf=(ge,x,y,z,ry,rx,rz)=>{const o=fnPut(g,ge,x,z,ry);o.position.y=y;if(rx)bl.push([x-rx,x+rx,z-rz,z+rz,y-.6,y+1.2]);},pm=(x,y,z)=>{palm(g,x,z).position.y=y;bl.push([x-.32,x+.32,z-.32,z+.32,y-.6,y+1.2]);};
 [-1,1].forEach(k=>{const r=k>0?PI:0,z=k*8.42;[-4.1,.9].forEach(x=>pf(fnSofaGeo(BLU,1.8),x,0,z,r,1.0,.45));pf(fnRoundGeo(.33,MAHc),-1.6,0,k*8.1,0,.36,.36);[-2.35,-.85].forEach((x,i)=>pf(fnArmGeo(BLU),x,0,k*8.25,r+(i?-1:1)*k*-.45,.4,.42));pm(3.2,0,k*8.35);pm(7.45,0,k*4.4);
  pf(fnRoundGeo(.33,MAHc),2.9,0,k*6.1,0,.36,.36);[2.05,3.75].forEach((x,i)=>pf(fnArmGeo(BLU),x,0,k*6.1,i?-PI/2:PI/2,.42,.42));
  pf(fnSofaGeo(BLU,1.8),-4.6,H2,z,r,1.0,.45);[-2.0,-1.0].forEach((x,i)=>{if(k<0)pf(fnArmGeo(BLU),x-.35+i*.7,H2,k*8.25,r+(i?-1:1)*k*-.4,.4,.42);});if(k<0)pf(fnRoundGeo(.33,MAHc),-1.5,H2,k*8.1,0,.3,.36);pf(fnSofaGeo(BLU,1.8),1.6,H2,z,r,1.0,.45);pm(3.3,H2,k*8.35);pm(-7.45,H2,-k*(k<0?8.4:8.4));pm(7.45,H2,k*4.4);});
 stPiano(g,-1.5,H2,8.6,PI);bl.push([-2.35,-.65,7.5,9,H2-.6,H2+1.2]);});

/* ---------- 3ª classe ---------- */
/* paredes: tábuas de pinho (juntas em relevo raso), chapa esmaltada com emendas rebitadas ou carvalho liso; rodapé, guarnição e, no teto, vaus e canos.
   gaps: vãos das portas por parede, {N,S,E,W}: posições ao longo da parede */
let AC3GAP=null;/* vãos da sala quando ela é encaixada no navio (as portas mudam de lugar) */
function ac3(g,o){const {w,h,d}=o,ox=o.ox||0,oz=o.oz||0,L=[],J=o.joint,T1=o.trim,gp=AC3GAP||o.gaps||{},wallL=(k)=>{const ew=k==='E'||k==='W',len=ew?d:w,sg=(k==='E'||k==='S')?-1:1,off=ew?w/2:d/2,free=(u,y)=>!(y<2.26&&(gp[k]||[]).some(q=>Math.abs(q-u)<.6));
  const put=(ge,u,y,dp)=>ew?L.push([ge,ge.c,ox-sg*(off-dp),y,oz+u,0,PI/2]):L.push([ge,ge.c,ox+u,y,oz-sg*(off-dp)]),b=(a,b_,c,col)=>{const q=new T.BoxGeometry(a,b_,c);q.c=col;return q;};
  const n=Math.round(len/o.step);if(o.kind!=='steel')for(let i=1;i<n;i++){const u=-len/2+len*i/n;if(free(u,1))put(b(.009,h-.16,.006),u,h/2+.03,.004);else put(b(.009,h-2.26,.006),u,(h+2.26)/2,.004);L[L.length-1][1]=J;}
  else for(let i=0;i<=n;i++){const u=-len/2+len*i/n,fr=free(u,1),y0=fr?.1:2.26;put(b(.07,h-y0,.012),u,(h+y0)/2,.007);L[L.length-1][1]=T1;for(let y=y0+.1;y<h;y+=.16){const r=mqC(.011,.013,.008,6);r.rotateX(PI/2);r.c=J;put(r,u,y,.017);}}
  const rail=(y,hh,dp,col)=>{let c=-len/2;(y<2.26?(gp[k]||[]).slice().sort((a,b)=>a-b):[]).concat([99]).forEach(q=>{const e=Math.min(len/2,q-.6);if(e>c+.02){put(b(e-c,hh,dp),(c+e)/2,y,dp/2);L[L.length-1][1]=col;}c=q+.6;});};
  rail(.07,.14,.022,o.base);if(o.dado)rail(o.dado,.05,.02,T1);rail(h-.03,.06,.04,T1);};['N','S','E','W'].forEach(wallL);
 /* forro claro com vaus de aço e canos com braçadeiras */
 L.push([fnB(w-.02,.02,d-.02),o.ceil,ox,h-.01,oz]);const n=Math.round(w/o.beam);for(let i=1;i<n;i++){const x=ox-w/2+w*i/n;L.push([fnB(.014,.15,d-.05),T1,x,h-.09,oz],[fnB(.09,.014,d-.05),T1,x+.04,h-.165,oz]);}
 (o.pipes||[]).forEach(p=>{const y=h-.165-p[1]-.012;L.push([fnC(p[1],p[1],w-.06,10),p[2],ox,y,oz+p[0],0,0,PI/2]);for(let i=1;i<n;i++)L.push([fnB(.03,p[1]*2+.024,p[1]*2+.024),J,ox-w/2+w*i/n,y,oz+p[0]]);});
 const m=new T.Mesh(fnMerge(L),ac3.m||(ac3.m=new T.MeshStandardMaterial({vertexColors:true,roughness:.6,emissive:0x1c1a16})));g.add(m);return m;}
/* tons já compensados para o realce de cor das malhas de vértice */
const AC3W={trim:0xf0ede4,joint:0xcfcabc,base:0xc4beae,ceil:0xf4f1ea};
/* beliche de ferro de dois leitos: tubos esmaltados, grade da cabeceira e dos pés, estrado de arame, colchão de palha, travesseiro e cobertor de lã */
const ac3Bunk=()=>fnGet('bk3',()=>{const I=0xe2ded4,Lh=.95,W=.36,L=[];[[-1,-1],[1,-1],[-1,1],[1,1]].forEach(p=>L.push([fnC(.019,.021,1.74,10),I,p[0]*Lh,.87,p[1]*W],[new T.SphereGeometry(.03,10,8),I,p[0]*Lh,1.76,p[1]*W],[fnC(.03,.034,.03,10),I,p[0]*Lh,.015,p[1]*W]));
 [.32,1.2].forEach((y,j)=>{[-W,W].forEach(z=>L.push([fnB(2*Lh,.045,.008),I,0,y,z],[fnB(2*Lh,.008,.035),I,0,y-.02,z-Math.sign(z)*.014]));[-Lh,Lh].forEach(x=>{L.push([fnB(.008,.045,2*W),I,x,y,0],[fnC(.013,.013,2*W,8),I,x,y+.4,0,PI/2]);for(let i=-2;i<=2;i++)L.push([fnC(.0075,.0075,.4,6),I,x,y+.2,i*.12]);});
  /* estrado: arames cruzados */for(let i=-4;i<=4;i++)L.push([fnB(2*Lh-.02,.005,.007),0x9a9c9e,0,y-.005,i*.078]);for(let i=-8;i<=8;i++)L.push([fnB(.007,.005,2*W-.02),0x9a9c9e,i*.11,y,0]);
  /* colchão estofado, com costura em volta */L.push([fnPad(1.84,.13,.67,.045),0xd8cfb6,0,y+.07,0],[fnB(1.845,.01,.675),0xb3a888,0,y+.075,0]);for(let i=-3;i<=3;i++)L.push([fnB(1.8,.004,.012),0x8794a8,0,y+.128,i*.09]);
  L.push([fnPad(.36,.13,.54,.055),0xf1ede2,-Lh+.25,y+.2,0,0,0,.07]);
  /* cobertor estendido com a dobra do lado da cabeceira, caindo um pouco nas laterais */L.push([fnPad(1.22,.05,.7,.02),0x74634f,.3,y+.15,0],[fnPad(.16,.062,.705,.022),0x8b7a64,-.27,y+.153,0]);[-1,1].forEach(k=>L.push([fnB(1.2,.12,.012),fnDark(0x74634f,.93),.3,y+.095,k*.349]));[.72,.8].forEach(x=>L.push([fnB(.03,.004,.7),0xa8977c,x,y+.174,0]));
  /* tábua de proteção do leito, do lado aberto */L.push([fnB(.95,.17,.018),0xb48a58,.05,y+.17,W+.012],[fnC(.006,.006,.03,6),0x6a6a68,-.4,y+.17,W+.02,PI/2],[fnC(.006,.006,.03,6),0x6a6a68,.5,y+.17,W+.02,PI/2]);});return L;});
const ac3Post=()=>ac3Post.m||(ac3Post.m=new T.MeshStandardMaterial({roughness:.8,map:ctex(128,88,(c,w,h)=>{c.fillStyle='#d9cfb0';c.fillRect(0,0,w,h);c.fillStyle='#8fa9b8';c.fillRect(8,8,w-16,h-30);c.fillStyle='#3f6478';c.fillRect(8,48,w-16,h-70);c.fillStyle='#23201c';c.beginPath();c.moveTo(24,44);c.lineTo(106,44);c.lineTo(98,53);c.lineTo(32,53);c.fill();c.fillStyle='#f0ead8';c.fillRect(38,39,54,5);c.fillStyle='#b8823a';[46,58,70,82].forEach(x=>c.fillRect(x,27,5,12));c.fillStyle='#8a2a22';c.font='bold 11px Georgia';c.textAlign='center';c.fillText('WHITE STAR LINE',w/2,h-8);})}));
function ac3Poster(g,x,y,z,ry){const o=G();o.position.set(x,y,z);o.rotation.y=ry;const p=new T.Mesh(new T.PlaneGeometry(.74,.5),ac3Post());p.position.z=.018;o.add(p);o.add(new T.Mesh(fnGet('qdr',()=>[[fnB(.82,.045,.03),0x6a4a2c,0,.27,.012],[fnB(.82,.045,.03),0x6a4a2c,0,-.27,.012],[fnB(.045,.58,.03),0x6a4a2c,-.39,0,.012],[fnB(.045,.58,.03),0x6a4a2c,.39,0,.012]]),fnMat()));g.add(o);}
enrich('cabines',g=>{ac3(g,Object.assign({w:2.8,h:2.3,d:2.2,oz:12.5,step:.115,beam:.93,kind:'pine',gaps:{S:[.35],E:[.5]},pipes:[[-.82,.035,0xe8e4da],[-.68,.022,0xb98a52]]},AC3W));
 const c=G();[[.43,11.81,0],[-1.0,12.6,PI/2]].forEach(q=>fnPut(c,ac3Bunk(),q[0],q[1],q[2]));
 /* lavatório de parede com reservatório de cobre esmaltado enchido à mão, espelho, régua de ganchos com casaco e boné, malas sob os leitos */
 const lt=(p,n)=>new T.LatheGeometry(p.map(q=>new T.Vector2(q[0],q[1])),n||20);
 fnPut(c,fnGet('c3x',()=>[[fnB(.36,.5,.1),0xe9e5da,-.4,1.08,13.545],[fnB(.38,.03,.12),0xcfcabc,-.4,1.345,13.54],[lt([[0,.0],[.05,.0],[.13,.07],[.155,.1],[.165,.1],[.165,.085],[.06,-.02],[0,-.02]],22),0xf4f2ea,-.4,.72,13.4],[fnB(.05,.05,.26),0xd8d4c8,-.4,.66,13.47],[fnC(.012,.012,.09,8),0xb8863a,-.4,.9,13.46,PI/2],[fnC(.01,.01,.04,8),0xb8863a,-.4,.885,13.42],[fnC(.016,.016,.5,8),0xe9e5da,-.4,.42,13.5],[lt([[0,0],[.1,0],[.12,.22],[.125,.22],[.115,.21],[.09,.01],[0,.01]],18),0xb9bdb8,-.4,.0,13.42],
  [fnB(.32,.42,.02),0x7a5230,-.4,1.64,13.585],[fnB(.26,.36,.006),0xc7d6da,-.4,1.64,13.572],
  /* régua de ganchos na parede de leste */[fnB(.02,.09,.62),0xb48a58,1.385,1.72,11.98],...[-.24,-.08,.08,.24].flatMap(o=>[[fnC(.007,.007,.06,6),0x8a8c8c,1.355,1.72,11.98+o,0,0,PI/2],[new T.SphereGeometry(.012,8,6),0x8a8c8c,1.325,1.72,11.98+o]])]),0,0,0);
 /* malas de viagem no piso, sob os leitos */
 fnPut(c,fnGet('mala',()=>[[fnPad(.56,.18,.34,.02),0x6b4526,0,.1,0],[fnB(.565,.012,.345),0x3c2614,0,.12,0],[fnB(.03,.185,.345),0x3c2614,-.16,.1,0],[fnB(.03,.185,.345),0x3c2614,.16,.1,0],[fnB(.05,.03,.012),0xb8923e,-.16,.12,.176],[fnB(.05,.03,.012),0xb8923e,.16,.12,.176],[new T.TorusGeometry(.05,.009,6,12,PI),0x3c2614,0,.13,.175]]),.35,11.85,.06);fnPut(c,FNG.mala,-1.0,12.75,PI/2+.08);
 g.add(c);});
{const s=SETS.cabines.surf;(s.blk=s.blk||[]).push([-.6,-.2,13.15,13.6]);}
enrich('jantar',g=>{ac3(g,Object.assign({w:12,h:2.5,d:8,oz:24,step:1.2,beam:1.2,kind:'steel',gaps:{E:[0],W:[0]},pipes:[[-3.6,.055,0xe8e4da],[-3.42,.03,0xb98a52],[3.6,.045,0xe8e4da]]},AC3W));
 [-3.6,-1.2,1.2,3.6].forEach(x=>{ac3Poster(g,x+.0,1.62,20.03,0);ac3Poster(g,x,1.62,27.97,PI);});
 const L=[];[[-3,1.25],[3,1.25],[-3,-1.25],[3,-1.25]].forEach(p=>L.push([fnC(.055,.055,2.5,14),0xe9e5da,p[0],1.25,24+p[1]],[fnC(.09,.1,.05,14),0xcfcabc,p[0],.025,24+p[1]],[fnC(.1,.06,.08,14),0xcfcabc,p[0],2.3,24+p[1]]));g.add(new T.Mesh(fnMerge(L),fnMat()));});
enrich('geral3',g=>{ac3(g,Object.assign({w:11,h:2.6,d:9,step:.14,beam:1.1,dado:1.05,kind:'pine',gaps:{E:[-2,2],W:[0]},pipes:[[-4.1,.05,0xe8e4da],[-3.94,.03,0xb98a52]]},AC3W));[-3.6,-1.2,1.2,3.6].forEach(x=>ac3Poster(g,x,1.68,-4.47,0));});
enrich('fumar3',g=>ac3(g,{w:9,h:2.6,d:8,step:.16,beam:1.12,dado:1.05,kind:'oak',gaps:{E:[0]},trim:0x74502c,joint:0x4a3018,base:0x573a1e,ceil:0xf4f1ea,pipes:[[-3.6,.045,0xe8e4da]]}));
