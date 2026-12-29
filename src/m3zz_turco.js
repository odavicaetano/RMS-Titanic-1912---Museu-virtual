/* ================= BANHOS TURCOS: AS OUTRAS SALAS (convés F, boreste) =================
   The Shipbuilder, 1911: salas de vapor, quente, temperada, de massagem ("shampooing") e de repouso. A planta da mesma revista (Plate 5) dá o arranjo: a ré da sala de repouso, a temperada;
   atrás dela, duas salas pequenas de paredes grossas, a quente e, junto do casco, a de vapor; a vante, duas células iguais e uma sala com divisões dos dois lados, sem letreiro.
   Nenhuma fonte consultada descreve o interior. Por isso não há bancos, bacias nem chuveiros: só as paredes, com os azulejos já usados na piscina do museu, e uma mesa de mármore em cada sala de
   massagem, que é reconstrução pela função. Vãos, portas, acabamento, luzes e medidas são reconstrução. x aponta para a proa e z para boreste (casco). */
const TUQ={h:2.5,x0:-2,x1:2,xj:-1.24,zj:2.4,z1:7,xi:-2.35,xf:-5.3,R:[[2.8,4.75,3.75],[5.2,7,6.1]]};

/* azulejo e piso na mesma escala da piscina (60 cm por repetição), contínuos de uma parede para a outra, com um material só para cada */
let _tuM=null;function tuEsc(g){if(!_tuM)_tuM=[bhM(bhTileT,{roughness:.3,emissive:0xffffff,emissiveMap:bhTileT,emissiveIntensity:.16}),bhM(bhHexT,{roughness:.45})];const v=new T.Vector3(),n=new T.Vector3();g.children.forEach(o=>{const m=o.isMesh&&o.material.map;if(!m)return;const k=m.image===bhTileT.image?0:m.image===bhHexT.image?1:-1;if(k<0)return;
 const G_=o.geometry.clone(),p=G_.attributes.position,uv=G_.attributes.uv;o.updateMatrix();n.set(0,0,1).applyQuaternion(o.quaternion);const lx=Math.abs(n.x)>.7;for(let i=0;i<p.count;i++){v.fromBufferAttribute(p,i).applyMatrix4(o.matrix);uv.setXY(i,(k?v.x:lx?v.z:v.x)/.6,(k?v.z:v.y)/.6);}o.geometry=G_;o.material=_tuM[k];});}
/* vão numa parede grossa (faces em xa e xb, xa > xb), com o batente ladrilhado: a face xa vai de p0 a p1 e a xb de q0 a q1 */
function tuGrosso(g,L,xa,xb,p0,p1,q0,q1,zc,h){const P=2.05,w=.45;[[xa,p0,p1,1],[xb,q0,q1,-1]].forEach(([x,a,b,n])=>{crWall(g,bhTileT,x,a,x,zc-w,0,h,[n,0]);crWall(g,bhTileT,x,zc+w,x,b,0,h,[n,0]);crWall(g,bhTileT,x,zc-w,x,zc+w,P,h-P,[n,0]);
  [-1,1].forEach(s=>L.push([fnB(.02,P,.07),CRW,x+n*.01,P/2,zc+s*(w+.035)]));L.push([fnB(.02,.07,w*2+.14),CRW,x+n*.01,P+.035,zc]);});
 const c=(xa+xb)/2,t=xa-xb;[-1,1].forEach(s=>L.push([fnB(t,P,.012),0xe8ebe6,c,P/2,zc+s*(w+.005)]));L.push([fnB(t,.012,w*2),0xe8ebe6,c,P+.005,zc]);crFlat(g,xb,xa,zc-w,zc+w,0,bhHexT,1);}
Object.assign(DLBL,{turcoQ:'Salas quentes',turcoM:'Salas de massagem'});DOORS['turco|turcoQ']=['quatro',0x6b4426,0x5e3a20,'turcoQ'];DOORS['turco|turcoM']=['quatro',0x6b4426,0x5e3a20,'turcoM'];
SETS.turcoQ={n:'Banhos turcos - salas temperada, quente e de vapor (convés F)',ph:'Titanic Turkish bath F deck plan',c:[-1.5,1,4],r:8,spawn:[.7,0,3.8,PI/2],surf:[],build(g){const s=SETS.turcoQ,{h,x0,x1,xj,zj,z1,xi,xf,R}=TUQ,L=[],tx=bhTileT,cr=CRW,q=PI/2,ct=crM().ceil;s.doors=[];const sd=(a,b,p,r,m,gp)=>crSide(g,L,tx,cr,a,b,p,r,0,h,m,gp);
 crFlat(g,xj,x1,0,zj,0,bhHexT,1);crFlat(g,x0,x1,zj,z1,0,bhHexT,1);crFlat(g,xj,x1,0,zj,h,ct,-1);crFlat(g,x0,x1,zj,z1,h,ct,-1);
 sd(x1,0,x1,z1,[-1,0],[[3.8,.6],[.75,.56]]);sd(xj,0,x1,0,[0,1]);sd(x0,z1,x1,z1,[0,-1]);sd(xj,0,xj,zj,[1,0],[[1.2,.56]]);sd(x0,zj,xj,zj,[0,1]);addDoor(g,s,x1,0,3.8,-1,0,'turco');
 /* sala de letreiro ilegível, a ré, e o cubículo a vante: só as portas, fechadas */srFecha(g,L,xj+.012,1.2,q,'quatro',0xe9e6dc,CRW);srFecha(g,L,x1-.012,.75,-q,'quatro',0xe9e6dc,CRW);
 const zm=(R[0][1]+R[1][0])/2;R.forEach(([a,b,zc],i)=>{tuGrosso(g,L,x0,xi,i?zm:zj,i?z1:zm,a,b,zc,h);crFlat(g,xf,xi,a,b,0,bhHexT,1);crFlat(g,xf,xi,a,b,h,ct,-1);sd(xf,a,xf,b,[1,0]);sd(xf,a,xi,a,[0,1]);sd(xf,b,xi,b,[0,-1]);lampCage(-3.9,h-.08,(a+b)/2,g,.55,5);});
 lampCage(.2,h-.08,1.8,g,.6,6);lampCage(0,h-.08,5,g,.75,7);rfAdd(g,L,crM().wd);tuEsc(g);}};
{const {x0,x1,xj,zj,z1,xi,xf,R}=TUQ,m=.27;SETS.turcoQ.surf=[[xj+m,x1-m,m,z1-m,0],[x0+m,x1-m,zj+m,z1-m,0]];R.forEach(([a,b,zc])=>SETS.turcoQ.surf.push([xf+m,xi-m,a+m,b-m,0],[xi-m-.02,x0+m+.02,zc-.22,zc+.22,0]));}
/* salas de massagem, a vante da sala de repouso */
const TUM={h:2.5,x0:-2.3,x1:2.2,xd:-.1,zc:3.4,z1:8,E:[-2.3,-.7,4.45],D:[1,2.2,4.85]};
SETS.turcoM={n:'Banhos turcos - salas de massagem (convés F)',ph:'Titanic Turkish bath F deck plan',c:[0,1,4],r:8,spawn:[-1.1,0,3.95,-PI/2],surf:[],build(g){const s=SETS.turcoM,{h,x0,x1,xd,zc,z1,E,D}=TUM,L=[],tx=bhTileT,cr=CRW,ct=crM().ceil;s.doors=[];const sd=(a,b,p,r,m,gp)=>crSide(g,L,tx,cr,a,b,p,r,0,h,m,gp);
 crFlat(g,x0,x1,0,z1,0,bhHexT,1);crFlat(g,x0,x1,0,z1,h,ct,-1);
 sd(x0,zc,x0,E[2],[1,0],[[.55,.6]]);sd(x1,zc,x1,D[2],[-1,0]);sd(E[0],E[2],E[1],E[2],[0,-1]);sd(D[0],D[2],D[1],D[2],[0,-1]);sd(E[1],E[2],E[1],z1,[1,0]);sd(D[0],D[2],D[0],z1,[-1,0]);sd(E[1],z1,D[0],z1,[0,-1]);addDoor(g,s,x0,0,zc+.55,1,0,'turco',true);
 [[x0,xd-.05,-1.0,-1.72],[xd+.05,x1,.95,1.62]].forEach(([a,b,c,xm])=>{srVao(g,L,tx,cr,'z',zc,a,b,c-.45,c+.45,h);sd(a,0,b,0,[0,1]);sd(a,0,a,zc,[1,0]);sd(b,0,b,zc,[-1,0]);
  /* mesa de mármore */L.push([fnB(.7,.07,1.9),0xeceae4,xm,.7,1.35],[fnB(.66,.02,1.86),0xdedbd2,xm,.655,1.35]);[.65,2.05].forEach(z=>L.push([fnB(.5,.64,.16),0xe2dfd7,xm,.32,z]));lampCage((a+b)/2,h-.08,1.8,g,.6,5);});
 [-1,1].forEach(q=>crWall(g,tx,xd-.05,zc+q*.03,xd+.05,zc+q*.03,0,h,[0,q]));lampCage(.15,h-.08,5.4,g,.7,7);rfAdd(g,L,crM().wd);tuEsc(g);}};
{const {x0,x1,xd,zc,z1,E,D}=TUM,m=.27;SETS.turcoM.surf=[[x0+m,x1-m,zc+.25,E[2]-.25,0],[E[1]+m,D[0]-m,zc+.25,z1-m,0]];[[x0,xd-.05,-1.0],[xd+.05,x1,.95]].forEach(([a,b,c])=>SETS.turcoM.surf.push([a+m,b-m,m,zc-m,0],[c-.22,c+.22,zc-m-.02,zc+m+.02,0]));SETS.turcoM.surf.blk=[[-2.3,-1.33,.3,2.42,-.2,1.2],[1.23,2.2,.3,2.42,-.2,1.2]];}
SETS.turcoQ.O=V(1360,-4000,0);SETS.turcoM.O=V(1360,-4200,0);['turcoQ','turcoM'].forEach(id=>SETS[id].spB={_:SETS[id].spawn});
