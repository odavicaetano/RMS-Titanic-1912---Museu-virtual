/* ================= ESCADA DA 3ª CLASSE DO CONVÉS E AO G, A VANTE, E OS BELICHES ABERTOS =================
   Relatório britânico de 1912: a escada de boreste a vante do espaço aberto da 3ª classe descia ao convés E e seguia ao F e ao G.
   Planta dos conveses F e G da revista The Shipbuilder, 1911 (Plate 5), na reprodução de GG Archives, só consultada:
   - no F, uma caixa de cerca de 3 m com dois lances lado a lado, a vante da escotilha nº 2, com passagens a ré, a vante e do lado do eixo do navio, e cabines em volta;
   - no G, só o trecho do lado do eixo, no meio de um espaço único de bordo a bordo, com o letreiro "third class open berths" (beliches abertos da 3ª classe).
   Daí a disposição daqui: dois lances do E ao F e um só do F ao G, na mesma prumada. O sentido foi deduzido da largura das passagens: desce-se para vante nos dois trechos.
   A planta não desenha os beliches: número, arrumação e desenho são reconstrução, como degraus, corrimãos, portas, luzes, canos e cores. As duas passagens estreitas que
   seguiam para bombordo no convés F e a que cruzava a antepara, a ré, levam às passagens das cabines (corr3f).
   x aponta para a proa e z para boreste, com a origem no centro da caixa da escada, no piso do convés F. */
const E3F={H:2.5,h:2.3,x0:-1.52,x1:1.52,w:1.4,n:13,xa:-3.27,xb:3.76,xd:-7.6,zb:-2.85,zd:-1.8,zc:2.2,
 /* convés G: anteparas, eixo do navio, meia boca a ré e a vante, escotilha nº 2 */ga:-8.2,gb:5.5,cl:-6.3,b0:10.3,b1:7.2,hx:-2.6,hz:3.5};
Object.assign(DLBL,{esc3F:'Escada para os conveses F e G'});
DOORS['cabines|esc3F']=['pinho',DKP,DKPF,'cabines'];DSTY.esc3F=DSTY.corr3v;
/* beliche de ferro de dois leitos, leve: comprimento em x */
const e3fLeito=k=>fnGet('e3fL'+k,()=>{const I=0x4a4e50,L=[],c=[0x6a5a4a,0x55606e,0x5c6654][k%3];[[-1,-1],[1,-1],[-1,1],[1,1]].forEach(p=>L.push([fnC(.018,.02,1.62,8),I,p[0]*.93,.81,p[1]*.36],[fnC(.03,.034,.02,8),I,p[0]*.93,.01,p[1]*.36]));
 [.36,1.2].forEach((y,j)=>{[-1,1].forEach(q=>L.push([fnB(1.86,.05,.025),I,0,y,q*.36],[fnB(.025,.05,.72),I,q*.93,y,0]));[-1,1].forEach(q=>L.push([fnB(.02,.02,.72),I,q*.93,y+.3,0]));L.push([leiMat(1.82,.68,.1,1),0xcfc4aa,0,y+.03,0],[leiRug(-.5,.9,.68,.1,.12,{lo:1,s:k+j}),c,0,y+.03,0],[leiPil(.3,.52,.1,k+j,1),0xe6dfcc,-.72,y+.175,0]);});
 L.push([fnB(.5,.02,.02),I,.45,1.42,.36]);return L;});
SETS.esc3F={n:'Escada e beliches abertos da 3ª classe (conveses E, F e G)',ph:'Titanic third class F deck G deck open berths',c:[0,1,-1],r:10,spawn:[-1.95,2.5,-.6,-PI/2],surf:[],build(g){const s=SETS.esc3F,{H,h,x0,x1,w,n,xa,xb,xd,zb,zd,zc,ga,gb,cl,b0,b1,hx,hz}=E3F,L=[],P=[],c=0x9a9484,wd=0x7a5a3a,st=0x8d918e,ir=0x55585a,ct=crM().ceil,q=PI/2,tE=H+h,tx=pine3T;s.doors=[];
 const sd=(a,b,p,r,y,k,m,gp)=>crSide(g,L,tx,0xe6e2d6,a,b,p,r,y,k,m,gp);
 /* ---- convés E: patamar a ré da caixa ---- */
 crFlat(g,xa,x0,-w,w,H,linoT,1);crFlat(g,xa,x1,-w,w,tE,ct,-1);sd(xa,-w,xa,w,H,h,[1,0],[[w,.7]]);crPass(g,s,xa,H,0,1,0,'corr3v',{w:1.3,h:2.1,tx:pine3T,fl:linoT});
 [-1,1].forEach(k=>{crSide(g,L,tx,0xe6e2d6,xa,k*w,x0,k*w,H,h,[0,-k]);crWall(g,tx,x0,k*w,x1,k*w,0,tE,[0,-k]);});crWall(g,tx,x1,-w,x1,w,h,tE-h,[-1,0]);
 /* ---- convés F: passagens em volta da caixa ---- */
 crFlat(g,xa,x0,zb,w,0,linoT,1);crFlat(g,x0,xb,zb,-w,0,linoT,1);crFlat(g,x1,xb,-w,zc,0,linoT,1);crFlat(g,xd,xa,zb,zd,0,linoT,1);
 crFlat(g,xa,x0,zb,w,h,ct,-1);crFlat(g,x0,xb,zb,-w,h,ct,-1);crFlat(g,x1,xb,-w,zc,h,ct,-1);crFlat(g,xd,xa,zb,zd,h,ct,-1);
 const BP=[-1.9,3.3];sd(xd,zb,xb,zb,0,h,[0,1],BP.map(x=>[x-xd,.42]));sd(xd,zd,xa,zd,0,h,[0,-1],[[-6.2-xd,.56]]);sd(xd,zb,xd,zd,0,h,[1,0],[[(zd-zb)/2,.45]]);sd(xa,zd,xa,w,0,h,[1,0],[[.35-zd,.56]]);sd(xa,w,x0,w,0,h,[0,-1],[[-2.4-xa,.56]]);
 sd(xb,zb,xb,zc,0,h,[-1,0],[[-1.75-zb,.56],[.5-zb,.56]]);sd(x1,zc,xb,zc,0,h,[0,-1]);sd(x1,w,x1,zc,0,h,[1,0]);
 /* caixa da escada: lado do eixo fechado, frente de ré com o vão da descida e a parte de fora fechada embaixo do lance de cima */
 crSide(g,L,tx,0xe6e2d6,x0,-w,x1,-w,0,h,[0,-1]);crSide(g,L,tx,0xe6e2d6,x0,0,x0,w,0,h,[-1,0]);
 /* divisória sob o lance de cima, do piso até a barriga dos degraus */{const V3=[[x0,-.2],[x1,-.2],[x0,H-.16]],ge=new T.BufferGeometry();ge.setAttribute('position',new T.Float32BufferAttribute(V3.flatMap(p=>[p[0],p[1],0]),3));ge.setAttribute('uv',new T.Float32BufferAttribute(V3.flatMap(p=>[(p[0]-x0)/(x1-x0),(p[1]+.2)/(H+.04)]),2));ge.computeVertexNormals();const m=mT(bhSteelT,2.5,1.5);m.side=DS;g.add(new T.Mesh(ge,m));}
 /* rebordo do piso e do forro na boca dos lances */L.push([fnB(.06,.22,w*2),c,x0+.02,H-.11,0],[fnB(.05,.2,w),c,x0+.01,-.1,-w/2],[fnB(.05,.2,w*2),c,x1,-.1,0]);
 const lance=(xi,ya,xf,yb,z,W)=>crFlight(L,xi,ya,xf,yb,z,W-.05,n,{c:wd,r:0xb8b2a2,str:0x8c8a80,so:0xd2cdbf,nose:0xa8884a}),a=Math.atan2(-H,x1-x0),l=Math.hypot(H,x1-x0),
  mao=(ya,z,solto)=>{L.push([hrGeo(V(x0,ya+.9,z),V(x1,ya-H+.9,z),'b'),wd]);if(solto){L.push([fnC(.012,.012,l,8),ir,0,ya-H/2+.48,z,0,0,a-q]);for(let i=0;i<=4;i++){const t=.03+i*.235;L.push([fnC(.017,.017,.92,10),ir,x0+(x1-x0)*t,ya-H*t+.46,z]);}}else for(let i=0;i<4;i++){const t=.08+i*.28;L.push([fnC(.009,.009,.07,8),0xb8924a,x0+(x1-x0)*t,ya-H*t+.86,z+(z<0?-1:1)*.03,q]);}};
 [-1,1].forEach(k=>lance(x1,0,x0,H,k*w/2,w));mao(H,-w+.07);mao(H,0,1);mao(H,w-.07);lance(x1,-H,x0,0,-w/2,w);mao(0,-w+.05,1);mao(0,-.06,1);
 /* passagens para bombordo e, a ré, através da antepara; mesma ordem dos vãos em corr3f */const pv={w:.8,h:2.05,tx:pine3T,fl:linoT};BP.forEach(x=>crPass(g,s,x,0,zb,0,1,'corr3f',pv));crPass(g,s,xd,0,(zb+zd)/2,1,0,'corr3f',pv);BP.forEach(x=>{[-1,1].forEach(k=>L.push([fnB(.07,2.1,.05),0xe6e2d6,x+k*.435,1.05,zb+.02]));L.push([fnB(.94,.09,.05),0xe6e2d6,x,2.1,zb+.02]);});
 /* cabines fechadas em volta */addDoor(g,s,-6.2,0,zd,0,-1,'cabines');addDoor(g,s,xa,0,.35,1,0,'cabines');addDoor(g,s,-2.4,0,w,0,-1,'cabines');addDoor(g,s,xb,0,-1.75,-1,0,'cabines');addDoor(g,s,xb,0,.5,-1,0,'cabines');
 /* vaus e canos do convés F */for(let x=-7;x<xa;x+=1.4)L.push([fnB(.09,.1,zd-zb),0xe9e6db,x,h-.05,(zb+zd)/2]);for(let x=x0+.2;x<xb;x+=1.4)L.push([fnB(.09,.1,-w-zb),0xe9e6db,x,h-.05,(zb-w)/2]);P.push([fnC(.045,.045,xb-xd-.04,10),0xe8e4da,(xb+xd)/2,h-.16,zb+.14,0,0,q],[fnC(.03,.03,xb-xd-.04,10),0xb98a55,(xb+xd)/2,h-.16,zb+.27,0,0,q]);
 /* ---- convés G: espaço único de bordo a bordo ---- */
 const y=-H,yt=-.2,k=yt-y,bo=x=>b0+(b1-b0)*(x-ga)/(gb-ga),nm=Math.hypot(gb-ga,b0-b1);crFlat(g,ga,gb,cl-b0,cl+b0,y,linoT,1);
 [[ga,x0,cl-b0,cl+b0],[x1,gb,cl-b0,cl+b0],[x0,x1,cl-b0,-w],[x0,x1,0,cl+b0]].forEach(r=>crFlat(g,...r,yt,ct,-1));
 [-1,1].forEach(m=>crSide(g,L,bhSteelT,c,ga,cl+m*b0,gb,cl+m*b1,y,k,[-(b0-b1)/nm,-m*(gb-ga)/nm]));crSide(g,L,bhSteelT,c,ga,cl-b0,ga,cl+b0,y,k,[1,0]);crSide(g,L,bhSteelT,c,gb,cl-b1,gb,cl+b1,y,k,[-1,0]);
 /* escotilha nº 2, fechada com tábuas */crSide(g,L,tx,c,ga,cl-hz,hx,cl-hz,y,k,[0,-1]);crSide(g,L,tx,c,ga,cl+hz,hx,cl+hz,y,k,[0,1]);crSide(g,L,tx,c,hx,cl-hz,hx,cl+hz,y,k,[1,0]);
 L.push([fnB(x1-x0+.1,.2,.05),c,0,-.1,-w-.02],[fnB(x1-x0+.1,.2,.05),c,0,-.1,.02]);
 /* cavernas do casco, vaus, pés de carneiro e canos */for(let x=ga+.5;x<gb;x+=.9)[-1,1].forEach(m=>P.push([fnB(.06,k,.14),st,x,y+k/2,cl+m*(bo(x)-.07)]));
 for(let x=ga+.95;x<gb;x+=1.8){const free=!(x>x0-.1&&x<x1+.1),B=bo(x)*2;if(free)P.push([fnB(.08,.15,B),0xc9c6ba,x,yt-.075,cl]);else P.push([fnB(.08,.15,cl+B/2),0xc9c6ba,x,yt-.075,(cl+B/2)/2+.02],[fnB(.08,.15,-w-.04-(cl-B/2)),0xc9c6ba,x,yt-.075,(-w-.04+cl-B/2)/2]);}
 [[2.4,cl-3.6],[2.4,cl],[2.4,cl+3.4]].forEach(p=>P.push([fnC(.06,.06,k,14),st,p[0],y+k/2,p[1]],[fnC(.1,.11,.04,14),ir,p[0],y+.02,p[1]],[fnC(.11,.09,.05,14),ir,p[0],yt-.17,p[1]]));
 [[1.9,.05,0xe8e4da],[2.2,.035,0xb98a55]].forEach(r=>[-1,1].forEach(m=>P.push([fnC(r[1],r[1],gb-ga-.04,10),r[2],(ga+gb)/2,yt-.2,cl+m*(hz+r[0]+(m>0?1.3:0)),0,0,q])));
 /* beliches: cabeceiras no casco, na escotilha e na antepara de vante, aos pares */const B=[],K=s.surf.blk;[-1,1].forEach(m=>[-7.35,-5.05,-2.75].forEach(x=>{const e=bo(x+.4)-1.25;[-.38,.38].forEach(d=>B.push([x+d+.0,cl+m*e,m>0?1:3]));if(x<-3)[-.38,.38].forEach(d=>B.push([x+d,cl+m*(hz+1.03),m>0?3:1]));}));
 [-13,-10.9,-8.8,-6.7,-4.6,-2.5].forEach(z=>[-.38,.38].forEach(d=>{if(z>-12.8||d>0)B.push([gb-1.05,z+d+(z<-12?.25:0),2]);}));[-9.9,-7.4,-4.9].forEach(z=>[-.38,.38].forEach(d=>B.push([.1,z+d,0])));
 [0,1,2].forEach(j=>{const Q=B.filter((_,i)=>i%3===j),im=new T.InstancedMesh(e3fLeito(j),p3Mat(),Q.length),m=new T.Matrix4();Q.forEach((b,i)=>im.setMatrixAt(i,m.makeRotationY(b[2]*q).setPosition(b[0],y,b[1])));im.frustumCulled=false;g.add(im);});
 /* só a bagagem de quem dormia ali: não há placas nem letreiros */p3Bag(P,-3.9,-2.1,.1,.6,.32,.4,0x5a4028,y);p3Bag(P,2.0,-7.9,1.4,.7,.36,.42,0x3d4a3a,y);p3Bag(P,-6.2,1.9,.2,.55,.3,.36,0x7a5230,y);
 rfAdd(g,L,crM().wd);rfAdd(g,P,p3Mat());lampCage(-2.4,tE-.03,0,g,.7,8);lampCage(-2.4,h-.03,-.6,g,.6,7);lampCage(2.7,h-.03,-.6,g,.7,8);[[3.1,.1],[-4.9,-.9],[1.5,-9],[-4.9,-11.6]].forEach(p=>lampCage(p[0],yt-.02,p[1],g,.85,12));}};
{const {H,x0,x1,w,n,xa,xb,xd,zb,zd,zc,ga,gb,cl,b0,b1,hx,hz}=E3F,s=SETS.esc3F,m=.28,F_=s.surf,up=(ya,z0,z1)=>F_.push(Object.assign([x0,x1,z0+.22,z1-.22,crStep(x1,ya-H,x0,ya,n)],{up:1}));
 F_.push([xa+m,x0+.02,-w+m,w-m,H]);up(H,-w,0);up(H,0,w);up(0,-w,0);
 F_.push([xa+m,x0-m+.3,zb+m,-w+.02,0],[xa+m,x0-m,-w,w-m,0],[x0-m-.02,x0+.02,-w+.22,-.22,0],[xa-.3,xb-m,zb+m,-w-m,0],[x1-.02,xb-m,-w+.2,w-.2,0],[x1+m,xb-m,zb+m,zc-m,0],[xd+m,xa+m+.02,zb+m,zd-m,0]);
 F_.push([ga+.3,gb-.3,cl-b0,cl+b0,-H]);const K=F_.blk=[],y0=-H-.3,y1=-H+1.5,X=(a,b,c,d)=>K.push([a,b,c,d,y0,y1]);
 X(ga,hx+m,cl-hz-m,cl+hz+m);for(let x=ga;x<gb;x+=.9){const b=b0+(b1-b0)*(x+.9-ga)/(gb-ga)-.4;X(x,x+.9,cl+b,cl+b0+1);X(x,x+.9,cl-b0-1,cl-b);}
 [-1,1].forEach(q=>[-7.35,-5.05,-2.75].forEach(x=>{const e=b0+(b1-b0)*(x+.4-ga)/(gb-ga)-1.25;X(x-.98,x+.98,Math.min(cl+q*(e-1.15),cl+q*(e+1.3)),Math.max(cl+q*(e-1.15),cl+q*(e+1.3)));if(x<-3)X(x-.98,x+.98,Math.min(cl+q*hz,cl+q*(hz+2.2)),Math.max(cl+q*hz,cl+q*(hz+2.2)));}));
 [-12.75,-10.9,-8.8,-6.7,-4.6,-2.5].forEach(z=>X(gb-2.2,gb,z-.98,z+.98));[-9.9,-7.4,-4.9].forEach(z=>X(-1.05,1.25,z-.98,z+.98));[[2.4,cl-3.6],[2.4,cl],[2.4,cl+3.4]].forEach(p=>X(p[0]-.3,p[0]+.3,p[1]-.3,p[1]+.3));
 /* embaixo do lance não se passa; o pé dele, a vante, fica livre */X(x0-.2,x1-.35,-w-.2,.2);K[K.length-1][5]=-H+.18;}
/* os costados do convés G abrem para cima e se curvam como o casco */
enrich('esc3F',g=>{const {ga,gb,b0,b1,cl,H,h}=E3F,b=x=>b0+(b1-b0)*(x-ga)/(gb-ga);csCurva(g,{X:97.27,y0:DY.F+2.75-H,cl,half:b,z0:x=>b(x)-.75,z1:x=>b(x)-.2,h:H-.2,yb:-H,lados:[-1,1]});});
SETS.esc3F.O=V(1200,-3400,0);SETS.esc3F.spB={z_cabG3:[2.6,-2.5,.2,.9],_:SETS.esc3F.spawn};
/* no corredor das cabines do convés E, a passagem para esta escada fica na ponta de vante; as malas que estavam ali foram para junto da parede */
enrich('corr3v',(g,s)=>crPass(g,s,6.5,0,0,-1,0,'esc3F',{w:1.3,h:2.1,tx:pine3T,fl:linoT}));SETS.corr3v.surf.blk=(SETS.corr3v.surf.blk||[]).concat([[3.75,4.75,.36,1]]);
csRemates();
