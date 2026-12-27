/* ================= ESCADA COBERTA DE BORESTE, DO CONVÉS A AOS BOTES =================
   Relatório britânico de 1912: havia uma escada de cada lado, a meia-nau, do convés A aos Botes. Plantas da revista The Shipbuilder, 1911 (Plates 3, 3a e 3b): a boreste da caixa da
   terceira chaminé, o lance ocupa o mesmo retângulo nos dois conveses, com folga a vante no convés A e a ré no dos Botes; por isso aqui ele sobe para a ré. Cada casinha tem uma
   marca de porta na face de ré. A do convés dos Botes já existia no modelo do navio; a do convés A é montada em m6b_acessos.js.
   No convés dos Botes, o resto da casinha é um cômodo em que se lê "mess" (refeitório): a entrada não é legível e ele fica fechado, com a divisória suposta.
   São reconstrução: sentido da subida, número de degraus, divisória, corrimãos, portas, luzes e cores.
   x aponta para a proa e z para boreste, com x = 0 na face de ré da casinha dos Botes e z = 0 no eixo do lance. xa: face de ré da casinha do convés A. */
const ESA={H:2.95,h:2.83,hb:2.3,L:5.5,w:.5,xa:1.7,x0:4.3,x1:1.9,zo:1.9,zi:-1.1,n:14,dA:1.2,dB:-.4,
 X:-13.51,Z:6.2,/* casinha do convés A no navio */N:{X:-11.81,xf:-7.98,z0:5.74,z1:8.55}};
NAV.blk.push([ESA.N.X-.3,ESA.N.xf+.1,ESA.N.z0,ESA.N.z1+.3,EPA.yA]);
Object.assign(DLBL,{escSA:'Escada coberta para o convés dos Botes','w:ponte:cosA':'Passeio do convés A (boreste)','w:ponte:cosB':'Convés dos Botes (boreste)'});
['cosA','cosB'].forEach(k=>XDOOR['w:ponte:'+k]={d:'w'});
SETS.escSA={n:'Escada coberta de boreste (convés A aos Botes)',ph:'Titanic boat deck A deck companion stairs',c:[3,2,.4],r:7,spawn:[2.25,0,1.2,-PI/2],surf:[],build(g){const s=SETS.escSA,{H,h,hb,L:W,w,xa,x0,x1,zo,zi,n,dA,dB}=ESA,L=[],c=0x9a9484,wd=0x9a7447,ct=km(0xd9d4c6),T=H+hb;s.doors=[];
 crFlat(g,xa,W,-w,zo,0,linoT,1);crFlat(g,0,x1,zi,w,H,linoT,1);
 crFlat(g,xa,W,w,zo,h,ct,-1);crFlat(g,x0,W,-w,w,h,ct,-1);crFlat(g,xa,x1,-w,w,h,ct,-1);crFlat(g,0,x1,zi,w,T,ct,-1);crFlat(g,x1,x0,-w,w,T,ct,-1);
 const sd=(a,b,p,q,y,k,m,gp)=>crSide(g,L,bhSteelT,c,a,b,p,q,y,k,m,gp);
 sd(xa,-w,xa,zo,0,h,[1,0],[[dA+w,.5]]);sd(W,-w,W,zo,0,h,[-1,0]);sd(xa,zo,W,zo,0,h,[0,-1]);sd(xa,-w,W,-w,0,h,[0,1]);
 sd(0,zi,0,w,H,hb,[1,0],[[dB-zi,.5]]);sd(0,zi,x1,zi,H,hb,[0,1]);sd(x1,zi,x1,-w,H,hb,[-1,0]);sd(0,w,x1,w,H,hb,[0,-1]);
 /* poço da escada no convés dos Botes, sem rodapé */[[x1,-w,x0,-w,[0,1]],[x1,w,x0,w,[0,-1]],[x0,-w,x0,w,[-1,0]]].forEach(q=>crWall(g,bhSteelT,q[0],q[1],q[2],q[3],H,hb,q[4]));
 /* faixa entre o forro de baixo e o piso de cima, em volta do vão */
 {const y=(H+h)/2-.01,k=H-h+.04,cx=(x0+x1)/2,lx=x0-x1;L.push([fnB(lx,k,.05),c,cx,y,-w-.02],[fnB(lx+.1,k,.05),c,cx,y,w+.025],[fnB(.05,k,w*2),c,x0+.025,y,0],[fnB(.05,k-.03,w*2),c,x1-.025,y-.015,0]);}
 crFlight(L,x0,0,x1,H,0,w*2-.08,n,{c:wd,r:0xc9c4b4,str:0x7c7a70,nose:0xb8924a});
 /* corrimãos: na antepara de dentro, até em cima; do lado da passagem, solto até o forro e depois na parede do poço */
 const X=t=>x0+(x1-x0)*t,t1=(h-.95)/H;L.push([hrGeo(V(x0,.93,-w+.075),V(x1,H+.93,-w+.075),'b'),wd],[hrGeo(V(x0,.93,w-.03),V(X(t1),H*t1+.93,w-.03),'b'),wd],[hrGeo(V(X(.72),H*.72+.93,w-.075),V(x1,H+.93,w-.075),'b'),wd]);newelL(L,x0,0,w-.03,wd,1.08);
 for(let i=1;i<9;i++){const t=t1*i/9;L.push([fnC(.009,.009,.9,8),0x3a3d3e,X(t),H*t+.47,w-.03]);}
 addDoor(g,s,xa,0,dA,1,0,'w:ponte:cosA');addDoor(g,s,0,H,dB,1,0,'w:ponte:cosB');rfAdd(g,L,crM().ok);lampCage(3.6,h-.06,1.2,g,.75,8);lampCage(1.1,T-.06,-.3,g,.85,8);}};
{const {H,w,xa,x0,x1,zo,zi,n,L}=ESA,m=.28;SETS.escSA.surf.push([xa+m,L-m,w+m,zo-m,0],[x0-.02,L-m,-w+m,zo-m,0],Object.assign([x1,x0,-w+.24,w-.24,crStep(x0,0,x1,H,n)],{up:1}),[m,x1+.02,-w+.24,w-.24,H],[m,x1-m,zi+m,w-.24,H]);}
SETS.escSA.O=V(1040,-3400,0);
