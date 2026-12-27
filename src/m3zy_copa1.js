/* ================= COPA DA 1ª CLASSE NAS DUAS BANDAS (convés D) =================
   Planta do convés D da revista The Shipbuilder, 1911 (Plate 4c): a copa ia de costado a costado, entre o salão da 1ª classe e a cozinha, em volta da caixa das máquinas (a ré) e da caixa das caldeiras (a vante).
   Cada bordo tinha uma porta para o salão, com um anteparo na frente, uma porta para a cozinha e um balcão em U com uma peça comprida no meio. A escada dos camareiros ficava atravessada entre as duas caixas.
   CP1 guarda as medidas lidas numa imagem com cerca de 0,3 m por ponto: são aproximadas. A planta não diz o que eram o balcão e a peça do meio: aqui são bancadas e aparadores térmicos, os mesmos que a copa já tinha.
   Os cômodos pequenos, de nome ilegível, ficam fechados. Mobília, louça, canos, luzes e cores são reconstrução. x aponta para a popa e z para bombordo, como na cozinha. */
const CP1={H:2.7,x:8.97,zh:14.2,zc:3.25,xm:1.45,xb:-2.45,xe:-1.3,ze:2.75,
 /* em cada bordo: porta do salão, porta da cozinha, divisória com passagem, anteparo, balcão em U e peça do meio */
 b:[{s:1,ps:4.5,pc:6.1,xd:-5.96,zd:4.4,xa:-7.47,za:5.1,i:[-5.96,4.29,6.35],o:[-2.1,10.86],m:[-5.7,2.9,8.6]},{s:-1,ps:4.2,pc:7.9,xd:-6.3,zd:4.74,xa:-7.63,za:4.9,i:[-6.3,2.55,6.41],o:[-3.46,10.52],m:[-6.1,1.0,8.45]}],
 /* cômodos fechados: x0, x1, z0, z1, e as portas legíveis [z] na face de vante */
 q:[[5.9,8.97,3.25,5.45,[4.6]],[7.06,8.97,9.8,14.2,[10.4]],[-4.1,-2.1,10.86,14.2,[]],[-7.1,-4.1,11.8,14.2,[]],[-8.97,-7.6,8.3,10.8,[]],[5.9,8.97,-4.9,-3.25,[-4.2]],[5.9,8.97,-7,-5.34,[-6.2]],[5.9,8.97,-14.2,-8.9,[-10.1,-13.2]],[-7.13,-3.46,-14.2,-10.9,[]],[-8.97,-7.97,-10.5,-7.9,[]]]};
SETS.copa1={n:'Copa da 1ª classe (convés D)',ph:'Olympic Titanic first class pantry',c:[0,1.2,0],r:21,spawn:[-6.75,0,7.75,-PI/2],surf:[],build(g){const {H,x:X,zh,zc,xm,xb,xe,ze}=CP1,s=SETS.copa1,D=[],M=[],L=[],P=[],C=[],c=0x9a9484,pt=0xe4e0d4,fr=0xbdb8a8,sd=(a,b,p,q,n,gp)=>crSide(g,L,bhSteelT,c,a,b,p,q,0,H,n,gp);s.doors=[];
 crFlat(g,-X,X,-zh,zh,0,p3Til,1);crFlat(g,-X,X,-zh,zh,H,km(0xd9d4c6),-1);
 /* costados, com cavernas e vigias */[1,-1].forEach(k=>{sd(-X,k*zh,X,k*zh,[0,-k]);for(let x=-8.5;x<X;x+=1.05)P.push([fnB(.06,H,.09),0xcfcabb,x,H/2,k*(zh-.045)]);(k>0?[-7.975,.425,1.475,3.575,5.675]:[-7.975,-2.725,.425,1.475,3.575]).forEach(x=>{const r=new T.Mesh(new T.TorusGeometry(.18,.03,8,24),mBrass);r.position.set(x,1.62,k*(zh-.03));g.add(r);const o=seaGlass(new T.CircleGeometry(.175,24));o.position.set(x,1.62,k*(zh-.025));o.rotation.y=k>0?PI:0;g.add(o);});});
 /* antepara do salão e antepara da cozinha */CP1.b.forEach(b=>{sd(-X,b.s*zc,-X,b.s*zh,[1,0],[[b.ps-zc,.85]]);sd(X,b.s*zc,X,b.s*zh,[-1,0],[[b.pc-zc,.85]]);});
 /* caixa das caldeiras, com a escada dos camareiros encostada, e caixa das máquinas */
 [1,-1].forEach(k=>{sd(-X,k*zc,xb,k*zc,[0,k]);sd(xm,k*zc,X,k*zc,[0,k]);sd(xb,k*ze,xb,k*zc,[1,0]);sd(xb,k*ze,xe,k*ze,[0,k]);});sd(xe,-ze,xe,ze,[1,0],[[ze,.56]]);sd(xm,-zc,xm,zc,[-1,0]);
 /* cômodos fechados */CP1.q.forEach(([a,b,u,v,pp])=>{const fr_=a<-X+.1;if(!fr_)sd(a,u,a,v,[-1,0],pp.map(z=>[z-u,.56]));if(b<X-.1)sd(b,u,b,v,[1,0]);if(Math.abs(v)<zh-.1&&Math.abs(v)>zc+.05)sd(a,v,b,v,[0,1]);if(Math.abs(u)<zh-.1&&Math.abs(u)>zc+.05)sd(a,u,b,u,[0,-1]);pp.forEach(z=>C.push([a,z,-PI/2]));});
 CP1.b.forEach((b,j)=>{const k=b.s,Z=v=>k*v,bx1=(w,h,d,x,y,z,q)=>P.push([fnB(w,h,d),q||pt,x,y,Z(z)]);
  /* divisória com passagem e anteparo diante da porta do salão */
  bx1(.1,H,b.zd-.47-zc,b.xd,H/2,(zc+b.zd-.47)/2);bx1(.1,H,b.i[2]-b.zd-.47,b.xd,H/2,(b.i[2]+b.zd+.47)/2);bx1(.1,H-2.12,.94,b.xd,(H+2.12)/2,b.zd);[-1,1].forEach(e=>bx1(.15,2.12,.06,b.xd,1.06,b.zd+e*.47,fr));bx1(.15,.07,1.0,b.xd,2.12,b.zd,fr);
  bx1(.07,2.1,b.za-zc,b.xa,1.05,(zc+b.za)/2);bx1(.11,.06,b.za-zc+.04,b.xa,2.12,(zc+b.za)/2,fr);bx1(.11,2.12,.07,b.xa,1.06,b.za,fr);
  /* balcão em U e aparador térmico no meio */const [i0,i1,iz]=b.i,[o0,oz]=b.o,zi=Z(iz+.41),zo=Z(oz-.41),l=oz-iz-1.64;czBench(D,M,i0,i1,zi,k);czBench(D,M,o0,i1,zo,-k);{const d=[],m=[];czBench(d,m,-l/2,l/2,0,1);npAt(D,d,i1-.41,0,Z((iz+oz)/2),PI/2);if(m.length)npAt(M,m,i1-.41,0,Z((iz+oz)/2),PI/2);}
  cpEstufa(D,M,b.m[0],b.m[1],Z(b.m[2]));
  /* estrado de ripas entre o balcão e o aparador */for(let i=0;i<4;i++)D.push([fnB(b.m[1]-b.m[0]-.4,.022,.075),0xa88250,(b.m[0]+b.m[1])/2,.025,Z(iz+.98+i*.1)]);for(let x=b.m[0]+.5;x<b.m[1];x+=2)D.push([fnB(.06,.014,.42),0x8a6638,x,.008,Z(iz+1.13)]);
  /* louça sobre os balcões */
  if(j===0){[-5.3,-4.6,-3.9].forEach((x,i)=>cpUrna(M,D,x,.915,zi,1,i===1?0xc4c8c8:0xb4653a));for(let i=0;i<6;i++)M.push([czLat([[0,0],[.05,0],[.062,.03],[.058,.09],[.03,.13],[.034,.15],[.028,.15],[.024,.13],[0,.12]],22),0xd4d8d8,-3.2+i*.24,.915,zi],[new T.TorusGeometry(.04,.006,6,16,PI),0xd4d8d8,-3.14+i*.24,.995,zi,0,0,-PI/2]);cpXic(D,.915,0,-1.2,3.2,zi);cpLouca(D,.915,0,-1.8,3.2,zo);}
  else{npAt(D,czBask(.5,.36,.14),-5.7,.915,zi,0);[[-.12,.02],[.1,-.05],[.02,.09]].forEach((p,i)=>npAt(D,czLoaf(i?'forma':'baguete'),-5.7+p[0],.96,zi+p[1],i*.7));npAt(D,czTray(.5,.32,0xc4c8c8),-4.8,.915,zi,0);for(let i=0;i<8;i++)npAt(D,czRoll(),-5+(i%4)*.13,.932,zi-.07+(i>>2)*.12,i*.5);npAt(D,czBrd(.5,.34),-3.8,.915,zi,0);npAt(D,czHam('pres'),-3.8,.945,zi,.2);npAt(D,czTray(.5,.34,0xc4c8c8),-2.8,.915,zi,0);[0,1,2,3,4].forEach(i=>npAt(D,i%2?czOrg():czApl(0xa8322a,0xc8a040,'maca'),-2.94+(i%3)*.12,.932,zi-.06+(i>>1)*.08,i));[0,1,2].forEach(i=>M.push([czLat([[0,0],[.045,0],[.05,.02],[.05,.16],[.03,.2],[.034,.22],[.028,.22],[0,.21]],20),0xd4d8d8,-1.95+i*.2,.915,zi]));cpLouca(D,.915,0,-1.2,1.5,zi);cpXic(D,.915,0,-3.2,1.5,zo);}
  /* caixa das máquinas: bancada com prateleiras; costado: pia com prateleiras */czBench(D,M,1.75,5.4,Z(zc+.46),k);cpPrat(D,1.75,5.4,Z(zc),k,[1.72,2.1],(q,y,n,x0,x1,z)=>((n+j)%2?cpLouca:cpXic)(q,y,n,x0,x1,z));{const x=j?-1.4:2.15;cpPia(D,M,x,Z(zh-.09),-k);}
  /* canos ao longo de cada bordo */[[.2,.05,0xb9b19c],[.38,.03,0x9a5a3a]].forEach(q=>P.push([fnC(q[1],q[1],X*2-.05,12),q[2],0,H-.2,Z(zc+q[0]),0,0,PI/2]));});
 /* armário da prataria, no costado de bombordo */{const x=4.9,b=zh-.09;D.push([fnB(2.3,2.05,.46),0x8a6638,x,1.025,b-.24],[fnB(2.4,.05,.52),0x7a5a30,x,2.07,b-.26]);[-.57,0,.57].forEach(e=>{D.push([fnB(.7,.86,.02),0x9c7846,x+e*1.3,1.5,b-.48],[fnB(.7,.86,.02),0x9c7846,x+e*1.3,.56,b-.48]);[1.5,.56].forEach(y=>{D.push([fnPad(.54,.014,.68,.006),0xa88250,x+e*1.3,y,b-.492,-PI/2]);M.push([fnC(.014,.014,.012,12),0xc09a50,x+e*1.3+.28,y,b-.497,PI/2]);});});}
 for(let x=-X+.7;x<X;x+=1.05)P.push([fnB(.1,.14,zh*2),0xdcd8cc,x,H-.07,0]);
 /* portas: bombordo primeiro, na mesma ordem do salão */CP1.b.forEach(b=>addDoor(g,s,-X,0,b.s*b.ps,1,0,'jantar'));addDoor(g,s,X,0,CP1.b[0].pc,-1,0,'cozinha');addDoor(g,s,xe,0,0,1,0,'escCam');
 cmaPortas(g,L,C,'quatro',0xd8d2c2,fr);cmaPortas(g,L,[[X,-CP1.b[1].pc,-PI/2]],'vigia',0xd6d3c6,fr);
 rfAdd(g,L,fnMat());rfAdd(g,P,p3Mat());rfAdd(g,D,fnMat());rfAdd(g,M,czMet());
 [[-7.6,6.6],[-3.4,7.75],[1.4,7.75],[6.4,7.6],[1.6,12.4],[.1,0],[-7.7,-6.4],[-3.6,-7.65],[4.4,-7.7],[.4,-12.3]].forEach(p=>lampCage(p[0],H-.14,p[1],g,.8,9.5));}};
SETS.copa1.O=V(-240,-3000,0);
{const {x:X,zh,zc,xm,xe,q}=CP1,m=.33,S_=SETS.copa1.surf,B=S_.blk=[];[1,-1].forEach(k=>S_.push([-X+m,X-m,k>0?zc+m:-zh+m,k>0?zh-m:-zc-m,0]));S_.push([xe+m,xm-m,-zc-.6,zc+.6,0]);
 q.forEach(r=>B.push([r[0]-m,r[1]+m,r[2]-m,r[3]+m]));
 CP1.b.forEach((b,j)=>{const k=b.s,f=(a,c,u,v)=>B.push([a,c,k>0?u:-v,k>0?v:-u]),[i0,i1,iz]=b.i,[o0,oz]=b.o,z=b.m[2];f(b.xd-.28,b.xd+.28,3,b.zd-.27);f(b.xd-.28,b.xd+.28,b.zd+.27,iz+.1);f(b.xa-.25,b.xa+.25,3,b.za+.25);
  f(i0-.24,i1+.25,iz-.25,iz+1.0);f(o0,i1+.25,oz-1.0,oz+.25);f(i1-1.0,i1+.25,iz,oz);f(b.m[0]-.2,b.m[1]+.3,z-.68,z+.68);f(1.5,5.6,3,zc+1.05);if(j)f(-2.45,-.35,zh-1.05,zh+1);else f(1.1,6.3,zh-1.05,zh+1);});}
