/* ===== ligações a pé entre os conveses e as classes =====
   Escadaria da 2ª classe (a de vante, com o elevador): segundo o relatório britânico de 1912 e descrições do navio, uma casa no convés dos Botes
   abrigava a entrada da 2ª classe, com escadaria e elevador; as escadas da 2ª classe ficavam nas pontas da biblioteca (convés C) e desciam aos
   conveses de baixo. Aqui a escada é inteira caminhável, do convés E ao dos Botes, em lances de ida e volta. Medidas, desenho do corrimão,
   revestimento e a posição de cada porta nos patamares são reconstrução. Só há porta onde existe um ambiente do museu ligado a ela. */
const E2={H:2.9,N:6,D:['E','D','C','B','A','Botes'],hx:3.1,zf:2.7,zm:-3.2,zb:-4.4,w:1.5};
SETS.escada2={n:'Escadaria da 2ª classe (convés E ao convés dos Botes)',ph:'Titanic second class staircase',c:[0,E2.H*2.6,-.8],r:15,spawn:[0,0,1.2,0],build(g){
 const {H,N,hx,zf,zm,zb,w}=E2,oak=km(0x8a5c32),oakD=km(0x6a4220),tread=M(0xa9804f,{roughness:.55}),riser=km(0xe9e4d6),iron=M(0x2a2622,{metalness:.4,roughness:.5}),top=H*N;
 const pan=(ww,hh,x,y,z,ry)=>wall(ww,hh,mT(sycT,Math.max(1,ww/2.2),Math.max(1,hh/2.9)),x,y,z,ry,g);
 /* paredes andar por andar: cada porta recorta só o seu pedaço */
 for(let k=0;k<N;k++){const y=k*H,cy=y+H/2;pan(hx*2,H,0,cy,zf,PI);[-1,1].forEach(s=>{pan(zf,H,s*hx,cy,zf/2,s>0?-PI/2:PI/2);pan(hx-w,H,s*(hx+w)/2,cy,0,0);pan(-zb,H,s*w,cy,zb/2,s>0?-PI/2:PI/2);});pan(w*2,H,0,cy,zb,0);
  /* piso do patamar e forro do andar de baixo */
  const f=new T.Mesh(new T.PlaneGeometry(hx*2,zf),mT(linoT,4,2));f.rotation.x=-PI/2;f.position.set(0,y,zf/2);g.add(f);
  const c=new T.Mesh(new T.PlaneGeometry(hx*2,zf),new T.MeshStandardMaterial({color:0xf2eee2,roughness:.85,emissive:0xfff0d8,emissiveIntensity:.14}));c.rotation.x=PI/2;c.position.set(0,y+H-.12,zf/2);g.add(c);
  pc(g,bx(w*2,.12,.06),oakD,0,y+H-.06,.02);pc(g,bx(hx*2,.12,.02),oakD,0,y+.06,zf-.01);[-1,1].forEach(s=>{pc(g,bx(.02,.12,zf),oakD,s*(hx-.01),y+.06,zf/2);pc(g,bx(.12,H,.12),oak,s*(w+.02),cy,.02);});
  /* letreiro do convés, como as placas de orientação do navio */
  {const m=new T.Mesh(new T.PlaneGeometry(.62,.2),new T.MeshStandardMaterial({map:rcSign([k===N-1?'BOAT DECK':E2.D[k]+' DECK'],320,104),metalness:.4,roughness:.45}));m.position.set(0,y+2.3,zf-.012);m.rotation.y=PI;g.add(m);}
  stTulip(g,[[0,y+H-.13,1.35]]);
  if(k===N-1)continue;
  /* dois lances de dez degraus e o patamar do meio */
  const n=10,rs=H/2/n,rn=-zm/n;for(let i=0;i<n;i++){const z1=-(i+.5)*rn,y1=y+rs*(i+1),z2=zm+(i+.5)*rn,y2=y+H/2+rs*(i+1);
   [[-w/2,z1,y1,1],[w/2,z2,y2,-1]].forEach(q=>{pc(g,bx(w-.06,.035,rn+.03),tread,q[0],q[2]-.017,q[1]);pc(g,bx(w-.06,rs,.02),riser,q[0],q[2]-rs/2,q[1]+q[3]*rn/2);pc(g,bx(w-.06,.012,.03),mBrass,q[0],q[2]+.003,q[1]+q[3]*(rn/2-.005));});}
  pc(g,bx(w*2,.1,zm-zb),tread,0,y+H/2-.05,(zm+zb)/2);
  /* soffitos inclinados, corrimãos de carvalho e balaústres de ferro */
  const L=Math.hypot(zm,H/2),a=Math.atan2(H/2,-zm);[[-w/2,y+H/4,a],[w/2,y+H*3/4,-a]].forEach(q=>{const b=new T.Mesh(bx(w-.06,.05,L),riser);b.position.set(q[0],q[1]-.12,zm/2);b.rotation.x=q[2];g.add(b);});
  [[-.07,y,y+H/2],[.07,y+H,y+H/2],[-w+.07,y,y+H/2],[w-.07,y+H,y+H/2]].forEach((q,i)=>{rod(V(q[0],q[1]+.92,0),V(q[0],q[2]+.92,zm),.035,.035,oak,g,8);if(i<2)for(let j=0;j<=10;j++){const t=j/10,yy=q[1]+(q[2]-q[1])*t;cyl(.012,.012,.9,iron,q[0],yy+.45,zm*t,g,null,6);}});
  [y,y+H/2].forEach((yy,i)=>{pc(g,bx(.13,1.12,.13),oak,0,yy+.56,i?zm:0);sph(.075,oak,0,yy+1.17,i?zm:0,g);});}
 /* último andar: guarda-corpo onde não há lance que suba; forro */
 {const y=(N-1)*H;rod(V(-w,y+.95,0),V(0,y+.95,0),.035,.035,oak,g,8);for(let j=0;j<=12;j++)cyl(.012,.012,.95,iron,-w+j*w/12,y+.475,0,g,null,6);const c=new T.Mesh(new T.PlaneGeometry(w*2,-zb),M(0xf2eee2));c.rotation.x=PI/2;c.position.set(0,y+H-.12,zb/2);g.add(c);pc(g,bx(.13,1.12,.13),oak,0,y+.56,0);sph(.075,oak,0,y+1.17,0,g);}
 {const f=new T.Mesh(new T.PlaneGeometry(w*2,-zb),mT(linoT,3,3));f.rotation.x=-PI/2;f.position.set(0,.002,zb/2);g.add(f);}
 for(const k of [0,2,4]){const l=new T.PointLight(0xffe2b4,.8,9,1.4);l.position.set(0,k*H+2.1,1.1);g.add(l);}
 /* elevador da 2ª classe: grade em cada patamar */
 const s=SETS.escada2;s.doors=[];for(let k=0;k<N;k++){const y=k*H,x=-hx+.03;pc(g,bx(.1,2.3,.08),oakD,x,y+1.15,.62);pc(g,bx(.1,2.3,.08),oakD,x,y+1.15,1.68);pc(g,bx(.1,.12,1.14),oakD,x,y+2.32,1.15);pc(g,bx(.02,2.2,1),km(0x1a1410),x,y+1.1,1.15);
  const p=new T.Mesh(new T.PlaneGeometry(1,2.2),rcGateMat());p.position.set(x+.06,y+1.1,1.15);p.rotation.y=PI/2;p.userData.door='lift';g.add(p);s.doors.push({p:[-hx,y,1.15],n:[1,0],t:'lift'});}
 addDoor(g,s,hx,0,1.35,-1,0,'tripulacao');addDoor(g,s,hx,H,1.35,-1,0,'jantar');addDoor(g,s,hx,2*H,1.35,-1,0,'biblioteca');addDoor(g,s,0,5*H,zf,0,-1,'w:ponte:esc2');},
 surf:[]};
{const {H,N,hx,zf,zm,zb,w}=E2,Q=SETS.escada2.surf,up=q=>{q.up=1;Q.push(q);};for(let k=0;k<N;k++){const y=k*H;Q.push([-hx+.3,hx-.3,-.02,zf-.3,y]);if(k===N-1)continue;
  up([-w+.16,-.16,zm,0,({z})=>y+H/2*(z/zm)]);Q.push([-w+.16,w-.16,zb+.25,zm+.02,y+H/2]);up([.16,w-.16,zm,0,({z})=>y+H-H/2*(z/zm)]);}}
{const i=Object.keys(SETS).indexOf('escada2');SETS.escada2.O=V((i%6)*160-400,-600-Math.floor(i/6)*200,0);}
Object.assign(DLBL,{escada2:'Escadaria da 2ª classe','w:ponte:esc2':'Convés dos Botes','w:ponte:esc_b':'Convés dos Botes (bombordo)','w:ponte:esc_e':'Convés dos Botes (boreste)','w:caldeiras:maqE':'Casa de máquinas (escadas de serviço)','w:caldeiras:popaE':'Escada da 3ª classe (popa)','w:recepcao':'1ª classe (porta de emergência)'});
DSTY.escada2={t:doorT,f:0x6a4220,m:0};
enrich('biblioteca',(g,s)=>addDoor(g,s,-6,0,-3,1,0,'escada2'));
/* Scotland Road (corredor de serviço do convés E): ligações citadas pelo relatório de 1912. A ordem segue o navio, da popa (esquerda) para a proa */
enrich('tripulacao',(g,s)=>{addDoor(g,s,-11.96,0,0,1,0,'w:caldeiras:popaE',true);addDoor(g,s,-7.4,0,-1.26,0,1,'escada2',true);addDoor(g,s,-2.3,0,-1.26,0,1,'w:caldeiras:maqE',true);addDoor(g,s,6.5,0,-1.26,0,1,'recepcao',true);
 const pl=(a,b,x,z,ry)=>{const m=new T.Mesh(new T.PlaneGeometry(.92,.2),new T.MeshStandardMaterial({map:rcSign([a,b],460,100),metalness:.4,roughness:.45}));m.position.set(x,1.62,z);m.rotation.y=ry;g.add(m);};
 pl('EMERGENCY DOOR','2ª classe',-6.35,-1.265,0);pl('ENGINE CASING','casa de máquinas',-3.4,-1.265,0);pl('EMERGENCY DOOR','1ª classe',5.4,-1.265,0);pl('THIRD CLASS','escada da popa',-10.9,-1.265,0);});
