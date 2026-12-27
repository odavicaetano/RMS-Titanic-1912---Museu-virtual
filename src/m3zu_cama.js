/* ================= CAMAROTES DE VANTE DO CONVÉS A (1ª classe) =================
   Planta do convés A publicada na revista The Shipbuilder, 1911 (Plate 3b): 28 camarotes de um leito e 4 de três leitos nos dois bordos, mais 2 de um leito na linha de centro.
   A soma, 34, é a do relatório britânico de 1912. Da planta vêm: os dois corredores, as passagens para os camarotes, as duas travessas entre os bordos, o lado de cada porta e o
   lugar dos banhos, da caixa das caldeiras e dos serviços. As medidas foram lidas na reprodução, de baixa resolução (cerca de 0,2 m por ponto): são aproximadas, e as passagens ganharam até 0,2 m.
   Reconstrução: forro, pintura, tapete, luzes, desenho das portas e todo o interior dos dois camarotes visitáveis. Os outros têm a porta no lugar, fechada.
   x aponta para a proa e z para boreste; z = 0 na linha de centro. */
const CMA={H:2.6,xa:-16.55,x0:-15.55,xb:-14.02,xf:14.02,zi:3,zo:4.4,ze:8.75,/* passagens entre os camarotes */ps:[[-7.6,-6.5],[-.35,.75],[6.96,8.06]],/* travessas entre os bordos */tv:[[-12.03,-11],[8.8,9.85]],zp:3.7,z1:5.65,z2:8,z3:6.2,x3:11.55,xc:13};
Object.assign(DLBL,{camA:'Camarotes do convés A',camA1:'Camarote de um leito',camA3:'Camarote de três leitos'});
Object.assign(DOORS,{'camA|camA1':['seis',DKW1,DKBW,'camA1'],'camA|camA3':['seis',DKW1,DKBW,'camA3']});
/* portas fechadas em qualquer das quatro direções: [x, z, rotação] */
function cmaPortas(g,L,D,k0,c0,f0){const CF=f0||CRW;dkSerie(g,k0||'seis',c0||DKW1,D.map(q=>[q[0],0,q[1],q[2]]));D.forEach(q=>{const c=Math.cos(q[2]),n=Math.sin(q[2]),P=(ge,k,u,y,v,rx)=>{const a=[];npAt(a,[[ge,k,0,0,0,rx||0]],q[0]+u*c+v*n,y,q[1]-u*n+v*c,q[2]);L.push(...a);};
 [-1,1].forEach(k=>P(fnB(.1,2.1,.035),CF,k*.5,1.05,.017));P(fnB(1.1,.1,.035),CF,0,2.14,.017);P(fnC(.04,.045,.012,14),0xc9a24a,.37,1.045,.031,PI/2);P(fnC(.012,.012,.05,8),0xc9a24a,.37,1.045,.055,PI/2);P(new T.SphereGeometry(.03,10,8),0xc9a24a,.37,1.045,.09);});}
SETS.camA={n:'Camarotes de vante da 1ª classe (convés A)',ph:'Titanic A deck first class staterooms corridor',c:[0,1.2,0],r:19,spawn:[-14.9,0,3.7,-PI/2],surf:[],build(g){const {H,xa,x0,xb,xf,zi,zo,ze,ps,tv,zp,z1,z2,z3,x3,xc}=CMA,s=SETS.camA,L=[],D=[],c=CRW,sd=(a,b,p,q,n,gp)=>crSide(g,L,whiteT,c,a,b,p,q,0,H,n,gp);s.doors=[];
 crFlat(g,xa,xf,-ze,ze,0,carpetP,1);crFlat(g,xa,xf,-ze,ze,H,crM().ceil,-1);
 /* costas dos elevadores e centro do navio: banhos, caixa das caldeiras, serviços */
 sd(xa,-zi,xa,zi,[1,0]);sd(xb,-zi,xb,zi,[-1,0]);sd(tv[0][0],-zi,tv[0][0],zi,[1,0]);sd(tv[0][1],-zi,tv[0][1],zi,[-1,0]);sd(tv[1][0],-zi,tv[1][0],zi,[1,0]);sd(tv[1][1],-zi,tv[1][1],zi,[-1,0]);
 [-1,1].forEach(q=>{const Z=v=>q*v,rot=q>0?PI:0;
  sd(xa,Z(zi),xa,Z(ze),[1,0],[[zp-zi,.72],[z3-zi,.56]]);sd(x0,Z(zo),x0,Z(ze),[-1,0],[[z1-zo,.56],[z2-zo,.56]]);sd(xa,Z(ze),x0,Z(ze),[0,-q]);
  D.push([x0,Z(z1),-PI/2],[x0,Z(z2),-PI/2]);if(q<0)D.push([xa,Z(z3),PI/2]);
  let a=x0;ps.concat([[xf,0]]).forEach(p=>{sd(a,Z(zo),p[0],Z(zo),[0,-q],p[1]?0:[[x3-a,.56]]);a=p[1];});D.push([x3,Z(zo),rot]);
  ps.forEach((p,i)=>{const gp=[[z1-zo,.56],[z2-zo,.56]];sd(p[0],Z(zo),p[0],Z(ze),[1,0],gp);sd(p[1],Z(zo),p[1],Z(ze),[-1,0],gp);sd(p[0],Z(ze),p[1],Z(ze),[0,-q]);D.push([p[0],Z(z1),PI/2],[p[0],Z(z2),PI/2],[p[1],Z(z1),-PI/2]);if(q<0||i)D.push([p[1],Z(z2),-PI/2]);});
  sd(xf,Z(zi),xf,Z(zo),[-1,0]);
  sd(xb,Z(zi),tv[0][0],Z(zi),[0,q]);sd(tv[0][1],Z(zi),tv[1][0],Z(zi),[0,q]);sd(tv[1][1],Z(zi),xf,Z(zi),[0,q],[[xc-tv[1][1],.56]]);D.push([xc,Z(zi),q>0?0:PI]);
  crPass(g,s,xa,0,Z(zp),1,0,'escadaria',{tx:oakT,fl:linoT,c:CRW,w:1.3,h:2.25});/* a travessia fica dentro do vão: quem passa rente a ele, vindo do camarote de ré, segue no corredor */s.doors[s.doors.length-1].p[0]=xa-.75;
  /* montantes da parede da caixa das caldeiras e travessas do forro, como nos outros corredores do convés A */
  for(let x=tv[0][1]+1.4;x<tv[1][0]-.6;x+=2.8)L.push([fnB(.12,H-.3,.03),0xe6e1d4,x,H/2,Z(zi+.015)],[fnB(.17,.07,.045),CRW,x,H-.2,Z(zi+.02)]);
  for(let x=xb+1.2;x<xf;x+=2.8)L.push([fnB(.09,.035,zo-zi),CRW,x,H-.018,Z((zi+zo)/2)]);
  /* moldura do vão entre a entrada e o corredor, na linha tracejada da planta */
  [zi+.03,zo-.03].forEach(z=>L.push([fnB(.12,H,.06),CRW,xb-.02,H/2,Z(z)]));L.push([fnB(.12,.2,zo-zi),CRW,xb-.02,H-.1,Z((zi+zo)/2)]);});
 cmaPortas(g,L,D);addDoor(g,s,ps[0][1],0,z2,-1,0,'camA1');addDoor(g,s,xa,0,z3,1,0,'camA3');rfAdd(g,L,crM().wd);
 const T_=[];[-1,1].forEach(q=>{for(let x=-11.4;x<14;x+=5)T_.push([x,H-.02,q*3.7]);ps.forEach(p=>T_.push([(p[0]+p[1])/2,H-.02,q*6.8]));T_.push([-15.3,H-.02,q*3.4],[-16.05,H-.02,q*7]);});T_.push([-15.3,H-.02,0],[(tv[0][0]+tv[0][1])/2,H-.02,0],[(tv[1][0]+tv[1][1])/2,H-.02,0]);stTulip(g,T_);
 [-1,1].forEach(q=>[-10,0,10].forEach(x=>crLight(g,x,H-.5,q*3.7,.75,13)));crLight(g,-15.3,H-.5,0,.6,11);}};
{const {xa,x0,xb,xf,zi,zo,ze,ps,tv}=CMA,m=.33,Q=SETS.camA.surf;Q.push([xa+m,xb-m,-zo+m,zo-m,0]);tv.forEach(t=>Q.push([t[0]+m,t[1]-m,-zo+m,zo-m,0]));[-1,1].forEach(q=>{const R=(a,b,u,v)=>Q.push([a,b,Math.min(q*u,q*v),Math.max(q*u,q*v),0]);R(xa+m,xf-m,zi+m,zo-m);R(xa-.65,xa+m+.1,3.38,4.02);R(xa+m,x0-m,zo-m-.1,ze-m);ps.forEach(p=>R(p[0]+m,p[1]-m,zo-m-.1,ze-m));});}
/* cama de latão de solteiro, ao longo de z, com a cabeceira em z0; o = outro leito igual por cima, dobrável, preso à antepara de x = xw */
function cmaCama(g,x,z0,l,w,cov,M_){const a=G();a.position.set(x,0,z0+l/2);a.rotation.y=-PI/2;const b=[],h=l/2;b.push([fnB(l-.06,.2,w-.04),0x6e3a20,0,.28,0]);cabBedding(a,-h+.04,h-.04,.38,0,w,cov,1);rfAdd(a,b,fnMat());g.add(a);
 [[z0+.02,1.2],[z0+l-.02,.85]].forEach(([z,hh])=>{[-1,1].forEach(k=>M_.push([fnC(.022,.022,hh,14),0xc9a24a,x+k*(w/2-.02),hh/2,z],[new T.SphereGeometry(.034,14,10),0xc9a24a,x+k*(w/2-.02),hh+.02,z]));[hh-.06,hh*.55].forEach(y=>M_.push([fnC(.013,.013,w-.04,10),0xc9a24a,x,y,z,0,0,PI/2]));for(let i=-2;i<=2;i++)M_.push([fnC(.008,.008,hh*.39,8),0xc9a24a,x+i*w*.17,hh*.55+hh*.2,z]);});}
mkRoom('camA1','Camarote de um leito da 1ª classe',3.1,2.6,2.7,whiteT,carpetT,(g,w,d,h)=>{const M_=[];cmaCama(g,w/2-.5,-d/2+.06,1.95,.92,0xe9e3d2,M_);rfAdd(g,M_,czMet());
 winSea(g,-.25,1.6,d/2-.02,PI,.62,.9);rfCurtains(g,[[-.25,1.6,d/2-.03,PI]],.62,.9,0x2f4a6a,{pw:.24});sofa(g,-.25,d/2-.44,PI,0x2f4a6a,1.4);
 rfPut(g,rfWardrobe(.9,2,.5),-.95,-d/2+.27);rfPut(g,rfWash(.8,.46),.12,-d/2+.26);rfPut(g,rfHeater(),-w/2+.1,.9,PI/2);
 stTulip(g,[[0,h-.02,0]]);crLight(g,0,h-.5,0,.85,8);},[['W',-.25,'camA']],'Titanic first class single stateroom');
mkRoom('camA3','Camarote de três leitos da 1ª classe',2.65,2.6,3.9,whiteT,carpetT,(g,w,d,h)=>{const M_=[],L=[],z0=-.12,l=1.98,bx_=-w/2+.5;cmaCama(g,bx_,z0,l,.92,0xe9e3d2,M_);
 /* leito dobrável por cima, aberto: estrado de mogno, colchão, grade baixa e correntes à antepara */
 {const y=1.52,c=.76,x=-w/2+c/2+.02,a=G();L.push([fnB(c,.05,l),0x6e3a20,x,y,z0+l/2],[fnB(.03,.15,l),0x5a2c18,x+c/2,y+.05,z0+l/2]);a.position.set(x,0,z0+l/2);a.rotation.y=-PI/2;cabBedding(a,-l/2+.05,l/2-.05,y+.03,0,c-.08,0xe9e3d2,1);a.children.pop();g.add(a);
  [z0+.12,z0+l-.12].forEach(z=>{const v=.78,u=c-.03,n=Math.hypot(u,v);M_.push([fnC(.007,.007,n,8),0xc9a24a,-w/2+.02+u/2,y+.12+v/2,z,0,0,Math.atan2(u,v)],[fnC(.03,.03,.02,14),0xc9a24a,-w/2+.012,y+.12+v,z,0,0,PI/2]);});}
 rfAdd(g,L,fnMat());rfAdd(g,M_,czMet());
 winSea(g,.42,1.6,d/2-.02,PI,.62,.9);rfCurtains(g,[[.42,1.6,d/2-.03,PI]],.62,.9,0x6a2a30,{pw:.24});sofa(g,.42,d/2-.44,PI,0x6a2a30,1.65);
 rfPut(g,rfWardrobe(1,2,.5),-w/2+.27,-.75,PI/2);rfPut(g,rfWash(.85,.48),-.2,-d/2+.27);rfPut(g,rfHeater(),w/2-.1,.35,-PI/2);
 stTulip(g,[[.2,h-.02,-.3]]);crLight(g,.25,h-.5,-.2,.9,9);},[['E',-1.45,'camA']],'Titanic first class stateroom three berths');
enrich('camA1',(g,s)=>rfTrim(g,s,3.1,2.6,2.7));enrich('camA3',(g,s)=>rfTrim(g,s,2.65,2.6,3.9));
SETS.camA1.spawn=[-1.05,0,-.1,-PI/2-.25];SETS.camA3.spawn=[.75,0,-1.35,PI-.35];
SETS.camA1.surf=[[-1.22,.62,-.5,.4,0]];SETS.camA3.surf=[[-.5,1,-1.1,.8,0],[-.6,1,-1.5,-1,0]];SETS.camA3.surf.blk=[[-1.4,-.78,-1.3,-.2]];
SETS.camA.spB={z_camA:SETS.camA.spawn,_:SETS.camA.spawn};
SETS.camA.O=V(560,-3200,0);SETS.camA1.O=V(720,-3200,0);SETS.camA3.O=V(800,-3200,0);
/* os dois acessos, na antepara de vante da entrada, ao lado dos elevadores. O de bombordo fica entre dois pilares da sala, um pouco mais para fora que o de boreste */
{const b=SETS.escadaria.build;SETS.escadaria.build=g=>{b(g);[-7.07,5.5].forEach(z=>crPass(g,SETS.escadaria,8,0,z,-1,0,'camA',{fl:carpetP,c:CROK,w:1.3,h:2.25,L:12}));};}
