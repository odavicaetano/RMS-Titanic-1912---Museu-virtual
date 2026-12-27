/* ================= ESCADA COBERTA DE BOMBORDO, DO CONVÉS A AOS BOTES =================
   Plantas do convés dos Botes e do convés A da revista The Shipbuilder, 1911 (Plates 3, 3a e 3b): uma casinha a bombordo da caixa da terceira chaminé, com um lance de
   escada no mesmo retângulo nos dois conveses, patamar a vante e uma porta na face de ré em cada um. No convés dos Botes a casinha já existia no modelo do navio, no mesmo
   lugar; a do convés A é montada em m6b_acessos.js. O corredor de bombordo do convés A tem, na planta, uma porta para o passeio quase em frente à da escada dos camareiros.
   São reconstrução: sentido da subida, número de degraus, corrimãos, portas, luzes e cores. A planta marca no convés A um cômodo estreito, do lado de fora, sem nome legível: fica fechado.
   x aponta para a proa e z para boreste, como no navio. zp: faixa da passagem do convés A; zb: faixa da passagem do convés dos Botes; entre as duas, o lance. */
const EPA={H:2.95,h:2.83,hb:2.3,L:3.7,w:.6,zp:-1.7,zb:1.7,x0:.8,x1:2.75,n:14,
 /* no navio: face de ré, eixo do lance, pisos e casinha do convés A (z de fora e de dentro, forro) */
 X:-11.81,Z:-5.1,yA:25.57,yB:28.52,zo:-7.74,zi:-4.42,xf:-7.98,yt:28.42};
/* a casinha do convés A, com 30 cm de folga para o corpo, sai do piso caminhável */NAV.blk.push([EPA.X-.3,EPA.xf+.1,EPA.zo-.3,EPA.zi,EPA.yA]);
EPA.dA=EPA.Z-1.15;EPA.dB=EPA.Z+1.15;
Object.assign(DLBL,{escPA:'Escada coberta para o convés dos Botes','w:ponte:pasP':'Passeio do convés A (bombordo)','w:ponte:cobA':'Passeio do convés A (bombordo)','w:ponte:cobB':'Convés dos Botes (bombordo)'});
['pasP','cobA','cobB'].forEach(k=>XDOOR['w:ponte:'+k]={d:'w'});
SETS.escPA={n:'Escada coberta de bombordo (convés A aos Botes)',ph:'Titanic boat deck A deck companion stairs',c:[1.8,2,0],r:7,spawn:[.62,0,-1.15,-PI/2],surf:[],build(g){const s=SETS.escPA,{H,h,hb,L:W,w,zp,zb,x0,x1,n}=EPA,L=[],c=0x9a9484,wd=0x9a7447,ct=km(0xd9d4c6),T=H+hb;s.doors=[];
 crFlat(g,0,W,zp,w,0,linoT,1);crFlat(g,0,W,w,zb,H,linoT,1);crFlat(g,x1,W,-w,w,H,linoT,1);
 crFlat(g,0,W,zp,-w,h,ct,-1);crFlat(g,x1,W,-w,w,h,ct,-1);crFlat(g,0,W,-w,zb,T,ct,-1);
 const sd=(a,b,p,q,y,k,m,gp)=>crSide(g,L,bhSteelT,c,a,b,p,q,y,k,m,gp);
 sd(0,zp,0,w,0,h,[1,0],[[-1.15-zp,.5]]);sd(W,zp,W,w,0,h,[-1,0]);sd(0,zp,W,zp,0,h,[0,1]);sd(0,w,W,w,0,h,[0,-1]);
 sd(0,-w,0,zb,H,hb,[1,0],[[1.15+w,.5]]);sd(W,-w,W,zb,H,hb,[-1,0]);sd(0,-w,W,-w,H,hb,[0,1]);sd(0,zb,W,zb,H,hb,[0,-1]);
 /* faixa entre o forro de baixo e o piso de cima, no vão da escada */
 crWall(g,bhSteelT,0,-w,0,w,h,H-h,[1,0]);L.push([fnB(W,H-h+.02,.05),c,W/2,(H+h)/2,-w-.025],[fnB(x1,H-h+.02,.05),c,x1/2,(H+h)/2-.012,w+.025],[fnB(.05,H-h+.02,w*2),c,x1+.025,(H+h)/2-.012,0]);
 crFlight(L,x0,0,x1,H,0,w*2-.08,n,{c:wd,r:0xc9c4b4,str:0x7c7a70,nose:0xb8924a});
 /* corrimão do lance: na antepara de dentro e, do lado da passagem, solto até o forro */
 const t1=(h-.95)/H,X=t=>x0+(x1-x0)*t;L.push([hrGeo(V(x0,.93,w-.075),V(x1,H+.93,w-.075),'b'),wd],[hrGeo(V(x0,.93,-w+.03),V(X(t1),H*t1+.93,-w+.03),'b'),wd]);newelL(L,x0,0,-w+.03,wd,1.08);
 for(let i=1;i<9;i++){const t=t1*i/9;L.push([fnC(.009,.009,.9,8),0x3a3d3e,X(t),H*t+.47,-w+.03]);}
 /* guarda-corpo do vão no convés dos Botes */L.push([hrGeo(V(.03,H+.93,w+.04),V(x1,H+.93,w+.04),'b'),wd]);newelL(L,x1+.03,H,w+.04,wd,1.08);for(let x=.15;x<x1-.05;x+=.13)L.push([fnC(.009,.009,.92,8),0x3a3d3e,x,H+.46,w+.04]);
 addDoor(g,s,0,0,-1.15,1,0,'w:ponte:cobA');addDoor(g,s,0,H,1.15,1,0,'w:ponte:cobB');rfAdd(g,L,crM().ok);lampCage(1.5,h-.06,-1.15,g,.75,8);lampCage(1.9,T-.06,.5,g,.85,8);}};
{const {H,w,zp,zb,x0,x1,n,L}=EPA,m=.28;SETS.escPA.surf.push([m,L-m,zp+m,-w-m,0],[m,x0+.02,zp+m,w-m,0],Object.assign([x0,x1,-w+.24,w-.24,crStep(x0,0,x1,H,n)],{up:1}),[x1-.02,L-m,-w+.24,zb-m,H],[m,L-m,w+m,zb-m,H]);}
SETS.escPA.O=V(720,-3400,0);
