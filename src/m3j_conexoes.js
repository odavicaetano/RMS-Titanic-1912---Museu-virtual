/* ===== ligações a pé entre os conveses e as classes =====
   Escadaria da 2ª classe (a de vante, com o elevador): segundo o relatório britânico de 1912 e descrições do navio, uma casa no convés dos Botes
   abrigava a entrada da 2ª classe, com escadaria e elevador; as escadas da 2ª classe ficavam nas pontas da biblioteca (convés C) e desciam aos
   conveses de baixo. Aqui a escada é inteira caminhável, do convés E ao dos Botes, em lances de ida e volta. Medidas, desenho do corrimão,
   revestimento e a posição de cada porta nos patamares são reconstrução. Só há porta onde existe um ambiente do museu ligado a ela. */
const E2={H:2.9,N:6,D:['E','D','C','B','A','Botes'],hx:3.1,zf:2.7,zm:-3.2,zb:-4.4,w:1.5};
SETS.escada2={n:'Escadaria da 2ª classe (convés E ao convés dos Botes)',ph:'Titanic second class staircase',c:[0,E2.H*2.6,-.8],r:15,spawn:[0,0,1.2,0],build(g){
 const {H,N,hx,zf,zm,zb,w}=E2,oak=triMat(woodGrainT('#5c3414',1,1),.55,{roughness:.48,metalness:.04,color:0x94664a}),oakD=km(0x4a2e16),tread=km(0x4c2c15),riser=km(0x54351a),top=H*N,TL=[],GR=[],OK=0x5a3317,OD=0x331b0c;
 const pan=(ww,hh,x,y,z,ry)=>wall(ww,hh,mT(oakT,Math.max(1,ww/1.2),Math.max(1,hh/1.6)),x,y,z,ry,g);
 /* paredes andar por andar: cada porta recorta só o seu pedaço */
 for(let k=0;k<N;k++){const y=k*H,cy=y+H/2;pan(hx*2,H,0,cy,zf,PI);[-1,1].forEach(s=>{pan(zf,H,s*hx,cy,zf/2,s>0?-PI/2:PI/2);pan(hx-w,H,s*(hx+w)/2,cy,0,0);pan(-zb,H,s*w,cy,zb/2,s>0?-PI/2:PI/2);});pan(w*2,H,0,cy,zb,0);
  /* piso do patamar e forro do andar de baixo */
  const f=new T.Mesh(new T.PlaneGeometry(hx*2,zf),mT(linoT,4,2));f.rotation.x=-PI/2;f.position.set(0,y,zf/2);g.add(f);
  const c=new T.Mesh(new T.PlaneGeometry(hx*2,zf),new T.MeshStandardMaterial({color:0xf2eee2,roughness:.85,emissive:0xfff0d8,emissiveIntensity:.14}));c.rotation.x=PI/2;c.position.set(0,y+H-.12,zf/2);g.add(c);
  /* testeira entre o piso de cima e o forro de baixo: passa 1 cm abaixo do forro e para 5 mm antes do piso; o rodapé é um só (T1) */pc(g,bx(w*2,.125,.06),oakD,0,y+H-.0675,.02);[-1,1].forEach(s=>{pc(g,bx(.12,H,.12),oak,s*(w+.02),cy,.02);});
  stTulip(g,[[-1.7,y+H-.13,1.35],[1.7,y+H-.13,1.35]]);
  /* rodapé, friso e cornija em volta do patamar, abertos nas portas; o mesmo acabamento da escadaria principal, sem os dourados */
  {const T1=(x0,z0,x1,z1,n)=>{crTrimLine(TL,x0,z0,x1,z1,y,H-.12,n,OD);TL.push([fnB(Math.hypot(x1-x0,z1-z0),.05,.045),OK,(x0+x1)/2+n[0]*.022,y+.98,(z0+z1)/2+n[1]*.022,0,Math.atan2(n[0],n[1]),0]);};
   if(k<4){T1(hx,.05,hx,.75,[-1,0]);T1(hx,1.95,hx,zf,[-1,0]);}else T1(hx,.05,hx,zf,[-1,0]);T1(-hx,.05,-hx,.54,[1,0]);T1(-hx,1.76,-hx,zf,[1,0]);if(k===N-1){T1(-hx,zf,-.6,zf,[0,-1]);T1(.6,zf,hx,zf,[0,-1]);}else T1(-hx,zf,hx,zf,[0,-1]);[-1,1].forEach(s=>T1(s*(w+.1),0,s*hx,0,[0,1]));/* a cornija corre inteira junto ao forro, por cima do elevador e das portas; só rodapé e friso param nos vãos */{const C=(l,x,z,r)=>TL.push([fnB(l,.09,.04),OD,x,y+H-.17,z,0,r,0]);C(1.24,-hx+.02,1.15,PI/2);if(k<4)C(1.22,hx-.02,1.35,PI/2);if(k===N-1)C(1.22,0,zf-.02,0);}}
  if(k===N-1)continue;
  /* dois lances de dez degraus e o patamar do meio */
  const n=10,rs=H/2/n,rn=-zm/n;for(let i=0;i<n;i++){const z1=-(i+.5)*rn,y1=y+rs*(i+1),z2=zm+(i+.5)*rn,y2=y+H/2+rs*(i+1);
   [[-w/2,z1,y1,1],[w/2,z2,y2,-1]].forEach(q=>{pc(g,bx(w-.06,.035,rn+.03),tread,q[0],q[2]-.017,q[1]);pc(g,bx(w-.06,rs-.034,.02),riser,q[0],q[2]-.034-(rs-.034)/2,q[1]+q[3]*rn/2);pc(g,bx(w-.06,.012,.03),mBrass,q[0],q[2]+.003,q[1]+q[3]*(rn/2+.003));});}
  pc(g,bx(w*2,.1,zm-zb),tread,0,y+H/2-.05,(zm+zb)/2);
  /* soffitos inclinados, corrimãos de carvalho e balaústres de ferro */
  const L=Math.hypot(zm,H/2),a=Math.atan2(H/2,-zm);[[-w/2,y+H/4,a],[w/2,y+H*3/4,-a]].forEach(q=>{TL.push([fnB(w-.06,.05,L),0xe2dac6,q[0],q[1]-.14,zm/2,q[2]]);
   /* forro inclinado com molduras e longarinas laterais */[-1,1].forEach(s=>TL.push([fnB(.05,.02,L-.3),0xcfc4aa,q[0]+s*(w/2-.26),q[1]-.175,zm/2,q[2]],[fnB(.045,.28,L+.06),OD,q[0]+s*(w/2-.03),q[1]-.03,zm/2,q[2]]));[-.28,.02,.32].forEach(f=>TL.push([fnB(w-.5,.02,.05),0xcfc4aa,q[0],q[1]-.175-f*L*Math.sin(q[2]),zm/2+f*L*Math.cos(q[2]),q[2]]));});
  [[-.07,y,y+H/2],[.07,y+H,y+H/2],[-w+.07,y,y+H/2],[w-.07,y+H,y+H/2]].forEach((q,i)=>{if(i<2){g.add(new T.Mesh(hrGeo(V(q[0],q[1]+.95,0),V(q[0],q[2]+.95,zm),'b'),oak));GR.push([q[0],q[1]+.02,0,q[0],q[2]+.02,zm]);}else{rod(V(q[0],q[1]+.92,0),V(q[0],q[2]+.92,zm),.035,.035,oak,g,10);[.12,.5,.88].forEach(t=>{const yy=q[1]+(q[2]-q[1])*t+.88,s=Math.sign(q[0]);rod(V(q[0],yy,zm*t),V(q[0]+s*.07,yy-.03,zm*t),.01,.01,mBrass,g,6);});}});
  [y,y+H/2].forEach((yy,i)=>newelL(TL,0,yy,i?zm:0,OK));}
 /* último andar: guarda-corpo onde não há lance que suba; forro */
 {const y=(N-1)*H;g.add(new T.Mesh(hrGeo(V(-w,y+.95,0),V(0,y+.95,0),'b'),oak));GR.push([-w,y+.02,0,0,y+.02,0]);const c=new T.Mesh(new T.PlaneGeometry(w*2,-zb),M(0xf2eee2));c.rotation.x=PI/2;c.position.set(0,y+H-.12,zb/2);g.add(c);newelL(TL,0,y,0,OK);}
 /* patamares do meio: rodapé, friso e um painel almofadado na parede do fundo */
 for(let k=0;k<N-1;k++){const y=k*H+H/2;[[-w,zb,w,zb,[0,1]],[-w,zb,-w,zm,[1,0]],[w,zb,w,zm,[-1,0]]].forEach(q=>{const l=Math.hypot(q[2]-q[0],q[3]-q[1]),n=q[4],r=Math.atan2(n[0],n[1]),X=(q[0]+q[2])/2,Z=(q[1]+q[3])/2;TL.push([fnB(l,.15,.025),OD,X+n[0]*.013,y+.075,Z+n[1]*.013,0,r,0],[fnB(l,.05,.045),OK,X+n[0]*.022,y+.98,Z+n[1]*.022,0,r,0]);});
  TL.push([fnB(1.9,.06,.05),OD,0,y+2.3,zb+.02],[fnB(1.9,.06,.05),OD,0,y+1.12,zb+.02],[fnB(.06,1.24,.05),OD,-.95,y+1.71,zb+.02],[fnB(.06,1.24,.05),OD,.95,y+1.71,zb+.02],[fnB(1.66,.96,.02),0x693c1e,0,y+1.71,zb+.015]);}
 grilleRun(g,GR,null,.05,.92);hrIron(g,GR,.05,.91);rfAdd(g,TL,crM().ok);
 {const f=new T.Mesh(new T.PlaneGeometry(w*2,-zb),mT(linoT,3,3));f.rotation.x=-PI/2;f.position.set(0,.002,zb/2);g.add(f);}
 for(const k of [0,2,4]){const l=new T.PointLight(0xffdcae,1.05,10,1.35);l.position.set(0,k*H+2.1,1.1);g.add(l);}
 /* elevador da 2ª classe: grade em cada patamar */
 const s=SETS.escada2;s.doors=[];for(let k=0;k<N;k++){const y=k*H,x=-hx+.03;pc(g,bx(.1,2.3,.08),oakD,x,y+1.15,.62);pc(g,bx(.1,2.3,.08),oakD,x,y+1.15,1.68);pc(g,bx(.1,.12,1.14),oakD,x,y+2.32,1.15);pc(g,bx(.02,2.2,1),km(0x1a1410),x,y+1.1,1.15);
  const p=new T.Mesh(new T.PlaneGeometry(1,2.2),rcGateMat());rcCabBack(g,x+.03,y+1.1,1.15,PI/2,1);p.position.set(x+.066,y+1.1,1.15);p.rotation.y=PI/2;p.userData.door='lift';g.add(p);lgPan(p,g,0x4a2e16);s.doors.push({p:[-hx,y,1.15],n:[1,0],t:'lift'});}
 addDoor(g,s,hx,0,1.35,-1,0,'travE');addDoor(g,s,hx,H,1.35,-1,0,'jantar');addDoor(g,s,hx,2*H,1.35,-1,0,'biblioteca');addDoor(g,s,hx,3*H,1.35,-1,0,'fumar2');addDoor(g,s,0,5*H,zf,0,-1,'w:ponte:esc2');},
 surf:[]};
{const {H,N,hx,zf,zm,zb,w}=E2,Q=SETS.escada2.surf,up=q=>{q.up=1;Q.push(q);};for(let k=0;k<N;k++){const y=k*H;Q.push([-hx+.3,hx-.3,.3,zf-.3,y],[-w+.12,w-.12,-.02,.32,y]);if(k===N-1)continue;
  up([-w+.16,-.16,zm,0,({z})=>y+H/2*(z/zm)]);Q.push([-w+.16,w-.16,zb+.25,zm+.02,y+H/2]);up([.16,w-.16,zm,0,({z})=>y+H-H/2*(z/zm)]);}}
{const i=Object.keys(SETS).indexOf('escada2');SETS.escada2.O=V((i%6)*160-400,-600-Math.floor(i/6)*200,0);}
Object.assign(DLBL,{escada2:'Escadaria da 2ª classe','w:ponte:esc2':'Convés dos Botes','w:ponte:esc_b':'Convés dos Botes (boreste)','w:ponte:esc_e':'Convés dos Botes (bombordo)','w:caldeiras:maqE':'Casa de máquinas (escadas de serviço)','w:caldeiras:popaE':'Escada da 3ª classe (popa)','w:recepcao':'1ª classe (porta de emergência)'});
DSTY.escada2={t:doorT,f:0x6a4220,m:0};
enrich('biblioteca',(g,s)=>addDoor(g,s,-6,0,-3,1,0,'escAr2'));
/* Scotland Road (corredor de serviço do convés E): ligações citadas pelo relatório de 1912. A ordem segue o navio, da popa (esquerda) para a proa */
enrich('tripulacao',(g,s)=>{addDoor(g,s,SCO.x1-.04,0,0,-1,0,'corr3',true);addDoor(g,s,SCO.p.travE.x,0,-1.26,0,1,'travE',true);addDoor(g,s,SCO.p.maqE.x,0,SCO.p.maqE.z,0,1,'w:caldeiras:maqE',true);addDoor(g,s,SCO.p.escEF.x,0,-1.26,0,1,'escEF',true);
});
