/* ---------- bombas e dínamos de emergência ----------
   Fonte: relatório britânico de 1912, descrição das máquinas e da eletricidade. Turbina: quatro bombas centrífugas de circulação (tubos de 29 polegadas,
   máquina composta própria), quatro bombas de ar Weir "Dual", duas por condensador, dois tanques de alimentação e uma bomba de porão. Máquinas
   alternativas: duas bombas de lastro e duas de porão. Dois conjuntos de 30 kW numa plataforma do poço da turbina, no nível do convés D.
   As salas são documentadas; o ponto exato de cada peça, as medidas e o desenho são reconstrução. */
/* bomba a vapor de dois cilindros, também usada nas casas de bombas (m2d_doce.js) */
function bmbDup({V0,I0,B0,K0},mv,X,Z,k,s,f){const FL=1.8;const p=(L,geo,x,y,z,...r)=>L.push([geo,X+x*k,FL+y*k,Z+z*k*s,...r]),c=(r,h,n)=>mqC(r*k,r*k,h*k,n||20),b=(x,y,z)=>mqB(x*k,y*k,z*k);
  p(I0,b(1.02,.09,.72),0,.045,0);p(V0,b(.9,.2,.56),0,.18,0);p(V0,b(.86,.3,.24),0,.62,-.2);
  [-.23,.23].forEach((x,i)=>{p(V0,c(.17,.52),x,.54,.06);p(I0,c(.2,.05),x,.81,.06);p(V0,c(.16,.46),x,1.62,.06);[1.4,1.86].forEach(y=>p(I0,c(.195,.05),x,y,.06));p(K0,c(.166,.03),x,1.63,.06);p(K0,c(.055,.07,12),x,.86,.06);p(K0,c(.055,.07,12),x,1.36,.06);
   for(let q=0;q<6;q++){const a=q*PI/3;p(B0,c(.014,.03,6),x+Math.cos(a)*.172,1.9,.06+Math.sin(a)*.172);}
   mv([[c(.026,.56,12),0,0,0],[b(.12,.06,.09),0,0,0]],mBright,X+x*k,FL+1.11*k,Z+.06*k*s,{t:'y',a:.09*k,w:2.6,f:f+i*PI/2});});
  [[-.42,-.14],[.42,-.14],[-.42,.22],[.42,.22]].forEach(q=>p(B0,c(.022,.62,10),q[0],1.1,q[1]));p(V0,b(.36,.2,.18),0,1.62,-.12);p(V0,mqC(.09*k,.11*k,.46*k,18),0,1.0,-.2);p(V0,new T.SphereGeometry(.09*k,16,8,0,PI*2,0,PI/2),0,1.23,-.2);
  /* aspiração e descarga junto ao costado, com registros */[-.3,.3].forEach((x,i)=>{p(I0,c(.075,.5,14),x,.42,.42);p(K0,new T.TorusGeometry(.1*k,.013*k,8,22),x,.78,.42,PI/2);p(B0,c(.012,.14,8),x,.72,.42);p(I0,mqC(.075*k,.075*k,.34*k,14),x,.5,.28,PI/2);});}
const BMB={m:[],X:[-41.6,-44.3,-47,-49.4],Z:10.75};
{const g=G(),FL=1.8,V0=[],I0=[],B0=[],K0=[];
 const mv=(L,mat,x,y,z,o)=>{const m=new T.Mesh(mqMerge(L),mat);m.position.set(x,y,z);g.add(m);BMB.m.push(Object.assign({o:m,y},o));};
 /* bomba a vapor vertical de dois cilindros: vapor em cima, água embaixo, hastes à vista no meio */
 const dup=(...a)=>bmbDup({V0,I0,B0,K0},mv,...a);
 [1.05,1.05,.86,.86].forEach((k,i)=>dup(BMB.X[i],BMB.Z,k,1,i*.9));dup(-54.86,4.15,.84,1,.5);
 /* bombas de ar Weir "Dual": uma câmara úmida e uma seca, unidas por um balancim, com o cilindro de vapor por cima */
 [-1,1].forEach(s=>[-60.2,-65].forEach((X,j)=>{const Z=s*5.28,p=(L,geo,x,y,z,...r)=>L.push([geo,X+x,FL+y,Z+z*s,...r]),f=j*1.3+(s>0?.7:0);p(I0,mqB(1.36,.08,.62),0,.04,0);
  [-.34,.34].forEach((x,i)=>{p(V0,mqC(.26,.26,.86,26),x,.52,0);[.12,.95].forEach(y=>p(I0,mqC(.3,.3,.05,26),x,y,0));p(K0,mqC(.07,.07,.09,14),x,1.02,0);p(V0,mqC(.09,.09,.3,16),x,.5,.24,PI/2);for(let q=0;q<8;q++){const a=q*PI/4;p(B0,mqC(.014,.014,.03,6),x+Math.cos(a)*.275,.99,Math.sin(a)*.275);}
   mv([[mqC(.026,.026,.62,12),0,0,0]],mBright,X+x,FL+1.28,Z,{t:'y',a:.1,w:1.9,f:f+i*PI});});
  [-.6,.6].forEach(x=>p(B0,mqC(.028,.028,1.0,10),x,1.42,0));p(I0,mqB(1.36,.09,.4),0,1.95,0);p(V0,mqC(.2,.2,.56,24),-.34,2.28,0);[2.02,2.56].forEach(y=>p(I0,mqC(.235,.235,.05,24),-.34,y,0));p(K0,mqC(.206,.206,.03,24),-.34,2.3,0);p(V0,mqB(.18,.34,.18),-.08,2.28,0);
  mv([[mqB(.86,.08,.06),0,0,0],[mqC(.05,.05,.1,14),0,0,0,PI/2],[mqC(.035,.035,.09,12),-.34,0,0,PI/2],[mqC(.035,.035,.09,12),.34,0,0,PI/2]],mBright,X,FL+1.58,Z,{t:'z',a:.28,w:1.9,f});p(I0,mqB(.1,.56,.1),0,1.3,.0);
  /* descarga: sai da câmara e desce sob a chapa do piso */p(I0,mqX(.06,.36,0,0,0,14)[0],.72,.62,0,0,0,PI/2);p(I0,new T.SphereGeometry(.066,14,10),.9,.62,0);p(I0,mqC(.06,.06,.6,14),.9,.31,0);p(I0,mqC(.11,.11,.03,18),.9,.02,0);p(K0,new T.TorusGeometry(.09,.012,8,22),.9,.76,0,PI/2);p(B0,mqC(.012,.012,.12,8),.9,.71,0);}));
 /* tanques de alimentação, altos, na antepara de vante da turbina */
 [-1,1].forEach(s=>{const x=-55.05,z=s*9.4,y=8.3;V0.push([mqB(1.3,1.7,2.6),x,y,z]);[-.83,0,.83].forEach(q=>I0.push([mqB(1.36,.07,2.66),x,y+q,z]));[-.9,0,.9].forEach(q=>{I0.push([mqB(.06,1.7,.07),x-.66,y,z+q],[mqB(1.3,.12,.1),x,y-.92,z+q]);I0.push([mqB(.1,1.5,.09),x+.1,y-1.45,z+q,0,0,.8]);});K0.push([mqC(.022,.022,1.2,10),x-.72,y,z-s*.6],[mqC(.03,.03,.06,10),x-.72,y+.6,z-s*.6],[mqC(.03,.03,.06,10),x-.72,y-.6,z-s*.6]);});
 /* bombas centrífugas de circulação, nas pontas dos condensadores */
 [-1,1].forEach(s=>[[-55.5,8.6,-1],[-69.55,8.3,1]].forEach(([X,zc,d],j)=>{const Y=1.25,p=(L,geo,x,y,z,...r)=>L.push([geo,X+x,FL+y,s*(zc+z),...r]),f=j+(s>0?2:0);
  p(V0,mqC(.6,.6,.36,34),0,Y,0,PI/2);[-.19,.19].forEach(z=>p(I0,mqC(.64,.64,.04,34),0,Y,z,PI/2));p(V0,new T.TorusGeometry(.5,.15,12,34),0,Y,0);p(I0,mqC(.3,.3,.2,24),0,Y,-.26,PI/2);p(K0,mqC(.1,.1,.12,18),0,Y,-.4,PI/2);for(let q=0;q<12;q++){const a=q*PI/6;p(B0,mqC(.018,.018,.05,6),Math.cos(a)*.61,Y+Math.sin(a)*.61,-.21,PI/2);}
  /* boca de 29 polegadas e tubo até o condensador */p(V0,mqC(.37,.37,.85,26),0,Y+.75,0);p(I0,mqC(.46,.46,.07,26),0,Y+.72,0);p(V0,new T.SphereGeometry(.38,22,14),0,Y+1.18,0);p(V0,mqC(.37,.37,2.4,26),d*1.2,Y+1.18,0,0,0,PI/2);p(I0,mqC(.46,.46,.07,26),d*2.2,Y+1.18,0,0,0,PI/2);
  /* máquina composta */p(I0,mqB(.9,.12,.52),0,Y-.12,.62);[-.22,.22].forEach((x,i)=>{p(V0,mqC(i?.19:.14,i?.19:.14,.4,22),x,Y+1.02,.62);p(I0,mqC(i?.22:.17,i?.22:.17,.05,22),x,Y+1.24,.62);[-.16,.16].forEach(z=>p(V0,mqB(.07,.8,.06),x,Y+.4,.62+z));mv([[mqC(.022,.022,.4,10),0,0,0],[mqB(.09,.07,.09),0,-.16,0]],mBright,X+x,FL+Y+.62,s*(zc+.62),{t:'y',a:.07,w:11,f:f+i*PI/2});});
  mv([[mqC(.045,.045,.9,14),0,0,0,PI/2],[mqC(.13,.13,.05,18),0,0,.1,PI/2],[mqB(.24,.05,.05),0,0,-.1]],mBright,X,FL+Y,s*(zc+.5),{t:'r',w:11*s,f});}));
 g.add(new T.Mesh(mqMerge(V0),mIronG),new T.Mesh(mqMerge(I0),mIron),new T.Mesh(mqMerge(B0),mBright),new T.Mesh(mqMerge(K0),mBrass));add('bombas',g,{ex:V(0,-28,0),layer:'maq',clip:false});}
function bmbPose(t){BMB.m.forEach(q=>{const a=t*q.w+q.f;if(q.t==='y')q.o.position.y=q.y+Math.sin(a)*q.a;else if(q.t==='z')q.o.rotation.z=Math.asin(Math.max(-1,Math.min(1,-Math.sin(a)*.1/.34)));else q.o.rotation.z=a%(2*PI);});}bmbPose(0);
function bmbStep(dt){if(S.visit||!S.walk||F.p.x>-33||F.p.x<-72)return;BMB.t=((BMB.t||0)+Math.min(dt,.05))%6283.2;bmbPose(BMB.t);}
/* dínamos de emergência: plataforma no poço da turbina. Sem acesso representado: as fontes não descrevem a subida até ela */
{const g=G(),y=DY.D+.1,X=-62.5,V0=[],I0=[],B0=[],K0=[];I0.push([mqB(7.6,.1,5.4),X,y,0]);[-1,1].forEach(s=>{I0.push([mqB(7.6,.24,.14),X,y-.16,s*2.6]);[.55,1.05].forEach(h=>B0.push(mqX(.022,7.6,X,y+h,s*2.62,8)));for(let x=-3.7;x<3.8;x+=1.48)B0.push([mqC(.024,.024,1.05,8),X+x,y+.55,s*2.62]);
  const z=s*1.25,p=(L,geo,x,h,dz,...r)=>L.push([geo,X+x,y+.05+h,z+dz,...r]);p(I0,mqB(3.3,.16,.95),0,.08,0);p(V0,mqB(1.35,.5,.72),-.75,.4,0);[-1.05,-.45].forEach((x,i)=>{p(V0,mqC(i?.23:.17,i?.23:.17,.5,20),x,1.55,0);p(I0,mqC(i?.26:.2,i?.26:.2,.05,20),x,1.82,0);p(B0,mqC(.028,.028,.5,10),x,1.08,0);[-.24,.24].forEach(q=>p(V0,mqB(.09,.72,.08),x,.98,q));});
  p(B0,mqC(.46,.46,.11,28),.18,.72,0,0,0,PI/2);p(V0,new T.TorusGeometry(.48,.12,12,30),.8,.72,0,0,PI/2);p(V0,mqC(.36,.36,.34,24),.8,.72,0,0,0,PI/2);p(K0,mqC(.21,.21,.3,22),1.18,.72,0,0,0,PI/2);p(B0,mqC(.05,.05,2.3,12),.4,.72,0,0,0,PI/2);p(V0,mqB(.24,.56,.42),1.45,.42,0);});
 g.add(new T.Mesh(mqMerge(V0),mIronG),new T.Mesh(mqMerge(I0),mIron),new T.Mesh(mqMerge(B0),mBright),new T.Mesh(mqMerge(K0),mBrass));add('dinamoE',g,{ex:V(0,-10,0),layer:'maq',clip:false});}
