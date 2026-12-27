/* ---------- refrigeração e água: máquinas de CO2, sala dos evaporadores e tanques do fundo duplo ----------
   Fontes: The Shipbuilder, junho de 1911 (duas máquinas duplex de CO2, J. & E. Hall, tipo marítimo horizontal, a bombordo da casa de máquinas
   alternativas, no nível da plataforma de manobra; evaporadores numa sala isolada logo acima, no nível do órlope) e o relatório britânico de 1912
   (fundo duplo com 17 divisões transversais, uma longitudinal no centro e duas laterais: 46 compartimentos, seis só de água doce). */
const RFG={m:[],X:[-43.3,-48.5],Z:-10.7,R:.17,L:.62,CX:1.42,Y:.92};
{const g=G(),FL=1.8,V0=[],I0=[],B0=[],K0=[],Y0=RFG.Y;/* V0 verde de máquina, I0 ferro escuro, B0 aço polido, K0 latão e cobre */
 RFG.X.forEach((X,mi)=>{const p=(L,geo,x,y,z,...r)=>L.push([geo,X+x,FL+y,RFG.Z+z,...r]),px=(L,r,l,x,y,z,s)=>L.push(mqX(r,l,X+x,FL+y,RFG.Z+z,s));
  /* base de ferro fundido em duas metades: dentro dela ficavam as serpentinas do condensador de CO2 */
  [-1,1].forEach(s=>{p(V0,mqB(2.72,.56,.52),-.38,.28,s*.275);p(V0,mqB(2.8,.05,.55),-.38,.585,s*.28);p(V0,mqB(.98,.4,.14),1.45,.2,s*.47);p(V0,mqB(.24,.5,.16),1.42,.63,s*.47);p(I0,mqC(.11,.11,.17,18),1.42,Y0,s*.47,PI/2);p(K0,mqC(.028,.018,.07,8),1.42,Y0+.15,s*.47);});
  p(I0,mqB(3.75,.03,1.14),.04,.015,0);for(let i=0;i<4;i++){const x=-1.42+i*.7;p(I0,mqB(.56,.36,.025),x,.29,.546);[-1,1].forEach(a=>[-1,0,1].forEach(b=>p(B0,mqC(.012,.012,.02,6),x+b*.22,.29+a*.145,.562,PI/2)));}
  [-1,1].forEach((s,k)=>{const z=s*.275,r=k?.235:.18;
   /* cilindro a vapor, compressor em bloco de aço forjado e haste comum aos dois */px(V0,r,.6,-.1,Y0,z,26);[-.42,.22].forEach(x=>{px(I0,r+.035,.05,x,Y0,z,26);for(let q=0;q<8;q++){const a=q*PI/4+.2;px(B0,.012,.03,x+(x<0?-.035:.035),Y0+Math.cos(a)*(r+.012),z+Math.sin(a)*(r+.012),6);}});[-.25,.05].forEach(x=>px(K0,r+.006,.03,x,Y0,z,26));
   p(V0,mqB(.46,.15,.17),-.1,Y0+r+.05,z);p(V0,mqB(.3,.16,.3),-.1,.66,z);px(I0,.05,.07,.27,Y0,z,14);px(I0,.05,.07,-.47,Y0,z,14);
   p(I0,mqB(.56,.27,.27),-1.3,Y0,z);p(V0,mqB(.44,.2,.22),-1.3,.69,z);px(K0,.055,.06,-.99,Y0,z,14);[-1.48,-1.3,-1.12].forEach(x=>{p(B0,mqC(.05,.05,.09,6),x,Y0+.175,z);});p(K0,mqC(.012,.012,.2,8),-1.3,Y0+.3,z);p(K0,new T.TorusGeometry(.06,.01,6,18),-1.3,Y0+.4,z,PI/2);
   /* guias da cruzeta */[-1,1].forEach(q=>p(I0,mqB(.56,.035,.12),.62,Y0+q*.085,z));p(V0,mqB(.09,.36,.16),.4,.77,z);p(V0,mqB(.09,.22,.16),.86,.7,z);
   /* tubos de cobre de CO2 do compressor à sala isolada */p(K0,mqC(.024,.024,1.62,10),-1.48,Y0+.21+.81,z);
   const S=new T.Mesh(mqMerge([mqX(.028,.5,-.3,0,0,12),mqX(.026,1.0,-.95-.3,0,0,12),[mqB(.13,.13,.1),0,0,0]]),mBright),W=new T.Mesh(mqMerge([[mqB(RFG.L,.055,.035),RFG.L/2,0,0],[mqC(.06,.06,.06,16),0,0,0,PI/2],[mqC(.085,.085,.07,18),RFG.L,0,0,PI/2]]),mBright);
   S.position.set(X+.62,FL+Y0,RFG.Z+z);W.position.copy(S.position);g.add(S,W);RFG.m.push({S,W,X,f:mi*1.1+k*PI/2});});
  /* eixo de manivelas com o volante entre as duas metades */const C=[[mqC(.05,.05,1.16,16),0,0,0,PI/2],[new T.TorusGeometry(.44,.05,10,40),0,0,0],[mqC(.09,.09,.14,18),0,0,0,PI/2]];for(let q=0;q<6;q++)C.push([mqB(.045,.8,.05),0,0,0,0,0,q*PI/6]);
  [-1,1].forEach((s,k)=>{const f=k*PI/2,z=s*.275;[-.07,.07].forEach(e=>C.push([mqB(.09,.3,.035),Math.cos(f)*.07,Math.sin(f)*.07,z+e,0,0,f-PI/2]));C.push([mqC(.04,.04,.18,14),Math.cos(f)*RFG.R,Math.sin(f)*RFG.R,z,PI/2]);});
  const c=new T.Mesh(mqMerge(C),mBright);c.position.set(X+RFG.CX,FL+Y0,RFG.Z);g.add(c);RFG.m.push({C:c,f:mi*1.1});
  /* condensador de vapor junto ao costado, bombas movidas pelo eixo e manômetros */px(V0,.2,1.7,-.3,1.5,-.3,24);[-1.17,.57].forEach(x=>px(I0,.24,.05,x,1.5,-.3,24));[-.9,.3].forEach(x=>p(V0,mqB(.1,.62,.1),x,1.0,-.5));p(I0,mqC(.075,.075,.62,14),-.1,1.33,-.12,.5);
  p(K0,mqC(.1,.12,.34,18),1.86,.2,-.34);p(K0,mqC(.13,.13,.04,18),1.86,.39,-.34);p(V0,mqC(.1,.12,.34,18),1.86,.2,-.05);p(I0,mqC(.13,.13,.04,18),1.86,.39,-.05);
  p(I0,mqB(.05,.62,.05),-.75,.92,.5);p(I0,mqB(.5,.24,.03),-.75,1.34,.5);[-.88,-.62].forEach(x=>{p(K0,mqC(.095,.095,.04,24),x,1.34,.525,PI/2);p(B0,mqC(.078,.078,.045,24),x,1.34,.527,PI/2);p(I0,mqB(.008,.07,.006),x,1.36,.553,0,0,.6);});});
 /* sala isolada dos evaporadores: compartimento fechado sobre as máquinas. Nenhuma fonte consultada dá a porta, por isso ela não é representada */
 const x0=-51.4,x1=-40.6,z0=-12.35,z1=-10.5,y0=4.62,y1=7.18,xm=(x0+x1)/2,W0=[[mqB(x1-x0,y1-y0,z1-z0),xm,(y0+y1)/2,(z0+z1)/2]];
 for(let x=x0+.3;x<x1;x+=.9)I0.push([mqB(.07,y1-y0,.06),x,(y0+y1)/2,z1+.03]);[y0+.05,y1-.05].forEach(y=>I0.push([mqB(x1-x0+.06,.11,.09),xm,y,z1+.035]));for(let x=x0+.3;x<x1;x+=2.7)I0.push([mqB(.1,.16,2.1),x,y0-.08,-11.6],[mqB(.09,1.75,.09),x,y0-.8,-11.75,-.75]);
 /* salmoura: ida e volta em tubos galvanizados, para ré */[[6.75,.07],[6.5,.07],[6.25,.05]].forEach(q=>{B0.push(mqX(q[1],2.2,x0-1.0,q[0],-11.4,14));B0.push([mqC(q[1]*1.5,q[1]*1.5,.2,12),x0-.8,q[0],-11.4]);K0.push([new T.TorusGeometry(.1,.012,6,18),x0-.8,q[0]+.02,-11.18]);});
 /* bombas de salmoura: três, verticais e duplex, no mesmo nível dos evaporadores. O ponto exato, a plataforma e a forma são reconstrução */
 {const a=-40.35,b=-37.5,u=-12.7,v=-10.75,xp=(a+b)/2,zp=(u+v)/2;I0.push([mqB(b-a,.07,v-u),xp,y0-.035,zp]);[u+.1,v-.05].forEach(z=>I0.push([mqB(b-a,.16,.09),xp,y0-.14,z]));for(let x=a+.15;x<b;x+=1.25)I0.push([mqB(.09,1.5,.09),x,y0-.75,-12.0,-.75]);
  [.5,.98].forEach(h=>B0.push(mqX(.018,b-a,xp,y0+h,v-.04,8)));for(let i=0;i<4;i++)B0.push([mqC(.02,.02,.98,8),a+.05+i*(b-a-.1)/3,y0+.49,v-.04]);
  for(let i=0;i<3;i++){const x=a+.5+i*.92,z=-11.95;V0.push([mqB(.66,.1,.46),x,y0+.05,z],[mqB(.6,.2,.34),x,y0+.62,z]);[-.15,.15].forEach(q=>{V0.push([mqC(.105,.105,.44,20),x+q,y0+.32,z],[mqC(.115,.115,.34,20),x+q,y0+1.5,z]);I0.push([mqC(.135,.135,.035,20),x+q,y0+.74,z],[mqC(.145,.145,.035,20),x+q,y0+1.32,z],[mqC(.145,.145,.035,20),x+q,y0+1.68,z]);B0.push([mqC(.022,.022,.6,10),x+q,y0+1.03,z]);K0.push([mqC(.04,.04,.06,12),x+q,y0+.78,z],[mqC(.04,.04,.06,12),x+q,y0+1.28,z]);[-.09,.09].forEach(e=>I0.push([mqC(.016,.016,.56,8),x+q,y0+1.03,z+e]));});
   V0.push([mqB(.4,.16,.13),x,y0+1.5,z+.16]);I0.push([mqC(.05,.05,.4,12),x,y0+.36,z+.3,PI/2]);K0.push([mqC(.018,.018,.42,8),x,y0+1.86,z],[new T.TorusGeometry(.055,.009,6,18),x,y0+1.98,z+.02]);B0.push([mqC(.045,.045,.95,12),x+.32,y0+.9,z-.2]);}
  /* linhas de ida, para a sala isolada */B0.push(mqX(.06,b-a+.2,xp-.1,y0+1.38,-12.15,14),mqX(.05,b-a+.2,xp-.1,y0+.36,-11.5,14));}
 /* tanques de retorno da salmoura, logo acima dos evaporadores: sistema aberto, em que o retorno de cada circuito cai à vista no tanque. Número de tanques e de circuitos, medidas e forma são reconstrução */
 {const f=7.55,z=-12.52,w=.8,l=4.4,h=1.05,S0=[];[-48.7,-43.3].forEach(x=>{const y=f+.2;for(let i=-2;i<=2;i++)I0.push([mqB(.1,.2,w),x+i*1.0,f+.1,z]);S0.push([mqB(l,.04,w),x,y+.02,z],[mqB(l,h,.03),x,y+h/2,z-w/2],[mqB(l,h,.03),x,y+h/2,z+w/2],[mqB(.03,h,w),x-l/2,y+h/2,z],[mqB(.03,h,w),x+l/2,y+h/2,z]);
   /* cantoneira na borda, reforços e rebites */[-1,1].forEach(q=>{S0.push([mqB(l+.06,.05,.05),x,y+h,z+q*w/2],[mqB(.05,.05,w+.06),x+q*l/2,y+h,z]);});for(let i=-2;i<=2;i++)S0.push([mqB(.05,h,.05),x+i*1.05,y+h/2,z+w/2+.03]);for(let i=0;i<42;i++)[.07,h-.08].forEach(e=>S0.push([mqC(.011,.011,.014,6),x-l/2+.08+i*(l-.16)/41,y+e,z+w/2+.02,PI/2]));
   /* salmoura parada, abaixo da borda */S0.sal=S0.sal||[];S0.sal.push([mqB(l-.06,.01,w-.06),x,y+h-.24,z]);
   /* retornos: um tubo por circuito, com registro */B0.push(mqX(.05,l+.3,x,y+h+.62,z-.2,12));for(let i=0;i<6;i++){const q=x-1.75+i*.7;B0.push([mqC(.022,.022,.68,10),q,y+h+.29,z-.2],[mqC(.024,.036,.07,12),q,y+h-.08,z-.2]);K0.push([mqC(.032,.032,.07,10),q,y+h+.45,z-.2],[new T.TorusGeometry(.045,.008,6,16),q,y+h+.45,z-.12]);}
   /* descida para a sala isolada */B0.push([mqC(.055,.055,.5,12),x+l/2-.3,f-.08,z+.1]);});
  g.add(new T.Mesh(mqMerge(S0),M(0x9aa19f,{roughness:.55,metalness:.45})),new T.Mesh(mqMerge(S0.sal),M(0x33413f,{roughness:.12,metalness:.1})));}
 g.add(new T.Mesh(mqMerge(V0),mIronG),new T.Mesh(mqMerge(I0),mIron),new T.Mesh(mqMerge(B0),mBright),new T.Mesh(mqMerge(K0),mBrass),new T.Mesh(mqMerge(W0),M(0xb9b3a2,{roughness:.8})));add('refrig',g,{ex:V(0,-28,-14),layer:'maq',clip:false});}
function rfgPose(a){RFG.m.forEach(o=>{const t=a+o.f;if(o.C){o.C.rotation.z=t;return;}const s=Math.sin(t)*RFG.R,x=RFG.CX+Math.cos(t)*RFG.R-Math.sqrt(RFG.L*RFG.L-s*s);o.S.position.x=o.W.position.x=o.X+x;o.W.rotation.z=Math.asin(s/RFG.L);});}rfgPose(0);
/* só se move quando alguém está a pé na casa de máquinas */
function rfgStep(dt){if(S.visit||!S.walk||F.p.x>-33||F.p.x<-54.5)return;RFG.a=((RFG.a||0)+Math.min(dt,.05)*4.4)%(2*PI);rfgPose(RFG.a);}
/* fundo duplo: os 46 compartimentos, só no Blueprint. As divisões transversais seguem as anteparas do modelo e mais duas intermediárias; sete vãos largos levam
   quatro tanques e nove, dois. Quais eram os seis de água doce não consta do relatório: a posição deles é esquemática */
const TQF={o:[],l:[],n:[0,0]};
{const B=[114,98,82,74,66,47,29.6,12,-5.4,-22,-33,-54,-62.7,-71.4,-88,-103,-116],L=[[[],[]],[[],[]]],yb=.18,yt=1.5,hw=(x,y)=>Math.max(.3,hb(x,y)-.15);
 const tanque=(k,x0,x1,a,b,s)=>{const [P,I]=L[k],n=4;TQF.n[k]++;for(let i=0;i<=n;i++){const x=x0+(x1-x0)*i/n,wt=hw(x,yt),wb=hw(x,.4),zi=a?a*wt+.06:.06,zo=b<1?b*wt-.06:0,q=P.length/3;P.push(x,yt,s*zi,x,yt,s*(zo||wt),x,yb,s*Math.max(zo?zi+.05:.12,zo||wb),x,yb,s*Math.min(zi,zo||wb));if(i)for(let j=0;j<4;j++){const c=q-4+j,d=q-4+(j+1)%4;I.push(c,d,c+4,d,d+4,c+4);}if(i===0||i===n)I.push(q,q+1,q+2,q,q+2,q+3);}};
 for(let i=0;i<16;i++){const a=B[i+1]+.12,b=B[i]-.12,larg=B[i]<=66&&B[i+1]>=-54,doce=B[i]<=-54&&B[i+1]>=-88?1:0;[-1,1].forEach(s=>larg?(tanque(0,a,b,0,.5,s),tanque(0,a,b,.5,1,s)):tanque(doce,a,b,0,1,s));}
 const g=G();L.forEach(([P,I],k)=>{const q=new T.BufferGeometry();q.setAttribute('position',new T.Float32BufferAttribute(P,3));q.setAttribute('normal',new T.Float32BufferAttribute(P.map((_,i)=>i%3===1?1:0),3));q.setIndex(I);
  const m=new T.Mesh(q,new T.MeshBasicMaterial({color:k?0x7ff0ff:0xffb35c,transparent:true,opacity:k?.42:.2,depthWrite:false,side:DS}));m.userData.keep=1;m.userData.noEdge=1;m.visible=false;g.add(m);TQF.o.push(m);
  const l=new T.LineSegments(new T.EdgesGeometry(q,20),new T.LineBasicMaterial({color:k?0x9ff6ff:0xffc27a,transparent:true,opacity:.75}));l.userData={bpOnly:true,flt:1,rc:0x9bd8ff};l.visible=false;g.add(l);TQF.l.push(l);});
 add('tanques',g,{ex:V(0,-14,0),layer:'estr'});}
