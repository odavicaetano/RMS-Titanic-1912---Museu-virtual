/* ================= DUAS ESCADAS PEQUENAS JUNTO DO SALÃO DA 2ª CLASSE (conveses C, D e E) =================
   Plantas dos conveses C, D e E da revista The Shipbuilder, 1911 (Plates 4b, 4c e 4d), sobrepostas na mesma escala. Duas escadas retas aparecem no mesmo ponto em dois conveses:
   - a boreste, da travessa entre os quartos do hospital (D) até um patamar no convés C, com porta para a cirurgia e outra na antepara, para o lado da 2ª classe. Até a v216 o museu abria
     esse patamar para o corredor da 1ª classe; a digitalização do Titanic-Verein Schweiz, mais nítida, não mostra porta ali, e a ligação foi corrigida na v217;
   - a bombordo, do vestíbulo junto do salão da 2ª classe (D) até a passagem estreita que liga a Scotland Road ao casco (E).
   Das plantas vêm o lugar, o tamanho aproximado e os dois conveses. O sentido da subida foi deduzido do lugar dos patamares: o pé fica a vante e a saída a ré.
   Portas, degraus, corrimãos, luzes e cores são reconstrução. Nas duas salas, x aponta para a popa e z para bombordo. */
Object.assign(DLBL,{escHC:'Escada junto do hospital',escPB:'Escada de serviço de bombordo',corrCr:'Corredor de ré da 1ª classe (convés C)'});
Object.assign(DOORS,{'escHC|pasD':['quatro',0xe2dccb,0xd0cab8,'escHC'],'cirurg|escHC':['quatro',0xe2dccb,0xd0cab8,'cirurg'],'escPB|pasD':['quatro',0xd8d2c2,0xbdb8a8,'escPB'],'escPB|tripulacao':['aco',DKG,DKGF,'escPB',.35]});
const ECD={H:2.5,h:2.35,w:.56,xa:-2.8,x0:-1.6,x1:1.6,xb:2.85,xf:-1.62,n:13,xp:2.2};
function ecdMk(id,name,ph,lo,hi,k){k=k||1;const {H,h,w,xa,x0,x1,xb,xf,n,xp}=ECD,s=SETS[id]={n:name,ph,c:[0,2,0],r:7,spawn:[-2.3,0,0,-PI/2],surf:[],build(g){s.doors=[];const L=[],P=[],c=0x9a9484,wd=0x9a7447;
  crFlat(g,xa,x0,-w,w,0,linoT,1);crFlat(g,x1,xb,-w,w,H,linoT,1);const ct=km(0xd9d4c6);crFlat(g,xa,xf,-w,w,h,ct,-1);crFlat(g,xf,xb,-w,w,H+h,ct,-1);
  [-1,1].forEach(q=>{crWall(g,bhSteelT,xa,q*w,xb,q*w,0,H+h,[0,-q]);crTrimLine(L,xa,q*w,x0,q*w,0,h,[0,-q],c);if(q!==k)crTrimLine(L,x1,q*w,xb,q*w,H,h,[0,-q],c);});
  crWall(g,bhSteelT,xa,-w,xa,w,0,h,[1,0]);crWall(g,bhSteelT,xb,-w,xb,w,H,h,[-1,0]);crTrimLine(L,xb,-w,xb,w,H,h,[-1,0],c);crWall(g,bhSteelT,xf,-w,xf,w,h,H,[1,0]);
  crFlight(L,x0,0,x1,H,0,w*2-.06,n,{c:wd,r:0xc9c4b4,str:0x7c7a70,nose:0xb8924a});
  /* corrimão nas duas paredes, com suportes de latão */
  [-1,1].forEach(q=>{L.push([hrGeo(V(x0,.93,q*(w-.075)),V(x1,H+.93,q*(w-.075)),'b'),wd]);[.08,.36,.64,.92].forEach(t=>L.push([fnC(.009,.009,.07,8),0xb8924a,x0+(x1-x0)*t,H*t+.885,q*(w-.035),PI/2+q*.5],[fnC(.024,.024,.008,12),0xb8924a,x0+(x1-x0)*t,H*t+.868,q*(w-.005),PI/2]));});
  /* braçola do vão no piso de cima e canos junto ao forro */
  P.push([fnB(.07,.17,w*2),c,xf-.03,h+.075,0]);[[.4,.03,0x7a3a2a],[.28,.045,0xb9b19c]].forEach(p=>{P.push([fnC(p[1],p[1],xb-xf-.04,12),p[2],(xf+xb)/2,H+h-.1,-p[0],0,0,PI/2]);[-.6,.6,1.8].forEach(x=>P.push([fnC(p[1]*1.4,p[1]*1.4,.045,16),0x8d918e,x,H+h-.1,-p[0],0,0,PI/2]));});
  addDoor(g,s,xa,0,0,1,0,lo);addDoor(g,s,xp,H,k*w,0,-k,hi);if(k<0){const q=G(),A=[];q.position.y=H;g.add(q);cmaPortas(q,A,[[xb,0,-PI/2]],'quatro',0xd8d2c2,0xbdb8a8);rfAdd(q,A,fnMat());}
  rfAdd(g,L,crM().ok);rfAdd(g,P,p3Mat());lampCage(-1.95,h-.06,0,g,.7,7);lampCage(1.9,H+h-.06,.12,g,.8,8);}};
 const m=.24;s.surf.push([xa+.3,x0+.02,-w+m,w-m,0],Object.assign([x0,x1,-w+m,w-m,crStep(x0,0,x1,H,n)],{up:1}),[x1-.02,xb-.3,-w+m,w-m,H]);return s;}
ecdMk('escHC','Escada junto do hospital (conveses D e C)','Titanic deck C D plan stairs hospital','pasD','cirurg',-1);
ecdMk('escPB','Escada de serviço de bombordo (conveses D e E)','Titanic deck D E plan working passage stairs','tripulacao','pasD');
/* ---- corredores de ré do convés C, da escadaria de ré até a antepara da 2ª classe: 20,4 m na planta de 1911, um de cada bordo, com uma travessa inteira a ré e outra que dá nos sanitários
   e acaba neles dos dois lados. x aponta para a proa e z para boreste, com a origem no eixo do navio (ver crMalha, em m3m_corredores.js) ---- */
const CCR={a:10.2,z:7.9,w:1.6,h:2.6,xs:-8.4,po:[-8.1,-6.2,-.4,3.1,6.4],pi:[.6,2.4,8.4],so:[-5.9,-1.1,3.2,6.5,9.3],si:[-1.1,1,6.1,7.8],t:[{x:-7,w:.95,r:[-5.2,-2.2,5.3]},{x:-4.15,w:.95,e:[-3.3,2.9]}]};
SETS.corrCr={n:'Corredores de ré da 1ª classe (convés C)',ph:'Titanic C deck first class corridor aft',c:[0,1.2,0],r:12,spawn:[8.8,0,CCR.z,PI/2],surf:crMalhaSurf(CCR),build(g){const s=SETS.corrCr,{a,z,w,h,xs}=CCR,L=[],R=[],D=[],T_=[];s.doors=[];crMalha(g,s,L,R,D,CCR);
 [1,-1].forEach(q=>{const z0=q*z-w/2,z1=q*z+w/2;crSide(g,L,whiteT,CRW,-a,z0,-a,z1,0,h,[1,0],[[w/2,.56]]);D.push([-a,q*z,PI/2]);crWall(g,whiteT,a,z0,a,z1,0,h,[-1,0]);crPass(g,s,a,0,q*z,-1,0,'escRe',{fl:carpetG});
  for(let x=-a+2.9;x<a;x+=5.8)T_.push([x,h-.02,q*z]);[-5,5].forEach(x=>crLight(g,x,h-.5,q*z,.75,13));});
 T_.push([-7,h-.02,-3.4],[-7,h-.02,3.4],[-4.15,h-.02,-5.2],[-4.15,h-.02,5]);crLight(g,-7,h-.5,0,.6,10);stTulip(g,T_);cmaPortas(g,L,D);rfAdd(g,L,crM().wd);rfAdd(g,R,rfCeilMat());}};
enrich('escRe',(g,s)=>[4.6,-4.6].forEach(z=>crPass(g,s,-CRE.X,0,z,1,0,'corrCr',{fl:carpetP,L:9})));
enrich('tripulacao',(g,s)=>addDoor(g,s,SCDV.xs-.04,0,SCDV.esc,-1,0,'escPB',true));
SETS.escHC.O=V(240,-3400,0);SETS.escPB.O=V(400,-3400,0);SETS.corrCr.O=V(560,-3400,0);
