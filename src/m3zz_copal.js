/* ================= COPA DO LOUNGE (convés A) =================
   Plantas do convés A da revista The Shipbuilder, 1911 (Plates 3 e 3b): "Lounge pantry & bar", em L, logo a ré da caixa da terceira chaminé e com uma faixa a boreste dela.
   A escada dos camareiros fica dentro da copa, encostada na caixa. Há uma marca de porta para o corredor de bombordo e outra para o passeio de boreste. Uma divisória fecha a
   faixa a vante; o cômodo de trás dela não tem porta legível na planta e fica fechado. A planta não mostra móveis: bancadas, pia, prateleiras, louça, garrafas, luzes e cores
   são reconstrução. A janela é a do modelo do navio, no mesmo lugar por fora e por dentro.
   x aponta para a proa e z para boreste, com x = 0 na face de ré da caixa (x = -17,07 no navio). xs, zs: caixa da escada; jx: eixo da janela. */
const CPL={H:2.7,X:-17.07,xr:-3.45,xf:3.5,zb:-2.9,zc:2.9,ze:5.76,xs:-1.1,zs:1,dc:-.75,dp:-.33,jx:-2.76};
Object.assign(DOORS,{'copaL|escCam':['quatro',0xd8d2c2,0xbdb8a8,'escCam'],'copaL|escRe':['quatro',0xd8d2c2,0xbdb8a8,'copaL']});
Object.assign(DLBL,{copaL:'Copa do lounge','w:ponte:copS':'Passeio do convés A (boreste)'});XDOOR['w:ponte:copS']={d:'w'};
/* copos virados para baixo e garrafas sem rótulo, em fila */
const cplCopo=(D,y,j,x0,x1,z)=>{for(let x=x0+.12,i=0;x<x1-.08;x+=.11,i++)[-.07,.05].forEach(e=>D.push((i+j)%2?[czLat([[.034,0],[.036,.004],[.027,.095],[0,.098]],18),0xcfdcdd,x,y,z+e]:[czLat([[.036,0],[.038,.004],[.03,.06],[.008,.075],[.006,.12],[.03,.126],[.03,.13],[0,.13]],18),0xd8e3e3,x,y,z+e]));},
 cplGarr=(D,y,j,x0,x1,z)=>{const C=[0x1f3a26,0x2a1c10,0x24402c,0x3a2a14];for(let x=x0+.12,i=0;x<x1-.08;x+=.125,i++){const c=C[(i*3+j)%4],q=(i+j)%3===0;D.push([czLat(q?[[0,0],[.04,0],[.043,.02],[.04,.13],[.02,.2],[.014,.27],[.017,.272],[.017,.285],[0,.285]]:[[0,0],[.036,0],[.038,.02],[.038,.17],[.028,.2],[.014,.225],[.014,.28],[.017,.282],[.017,.295],[0,.295]],20),c,x,y,z],[fnC(.0125,.0125,.03,10),0xb08a56,x,y+(q?.29:.3),z]);}};
SETS.copaL={n:'Copa do lounge (convés A)',ph:'Titanic lounge pantry A deck plan 1911',c:[-.5,1.2,1.5],r:9,spawn:[-1.95,0,-2.3,PI],surf:[],build(g){const s=SETS.copaL,{H,xr,xf,zb,zc,ze,xs,zs,dc,dp,jx}=CPL,L=[],D=[],M=[],c=0x9a9484,ct=km(0xd9d4c6),sd=(a,b,p,q,n,gp)=>crSide(g,L,bhSteelT,c,a,b,p,q,0,H,n,gp);s.doors=[];
 crFlat(g,xr,0,zb,ze,0,p3Til,1);crFlat(g,0,xf,zc,ze,0,p3Til,1);crFlat(g,xr,0,zb,ze,H,ct,-1);crFlat(g,0,xf,zc,ze,H,ct,-1);
 sd(xr,zb,xr,ze,[1,0]);sd(xr,zb,0,zb,[0,1],[[dc-xr,.5]]);sd(xr,ze,xf,ze,[0,-1],[[dp-xr,.5]]);sd(0,zc,xf,zc,[0,1]);sd(xf,zc,xf,ze,[-1,0]);
 [[zb,-zs],[zs,zc]].forEach(q=>sd(0,q[0],0,q[1],[-1,0]));sd(xs,-zs,xs,zs,[-1,0],[[zs,.5]]);sd(xs,-zs,0,-zs,[0,-1]);sd(xs,zs,0,zs,[0,1]);
 /* janela em arco para o passeio */{const w=.36,y0=.62,y1=1.72,f=0xb08a56,z=ze-.02,S=new T.Shape();S.moveTo(-w,0);S.lineTo(w,0);S.lineTo(w,y1-y0);S.absarc(0,y1-y0,w,0,PI,false);S.closePath();const o=seaGlass(new T.ShapeGeometry(S,20));o.position.set(jx,y0,z+.005);o.rotation.y=PI;g.add(o);
  L.push([fnB(w*2+.12,.06,.05),f,jx,y0-.02,z-.01],...[-1,1].map(e=>[fnB(.06,y1-y0,.05),f,jx+e*w,(y0+y1)/2,z-.01]),[new T.TorusGeometry(w,.03,8,28,PI),f,jx,y1,z-.01],...[-1,1].map(e=>[fnB(.022,y1-y0+.3,.03),f,jx+e*.12,(y0+y1)/2+.15,z-.01]),...[0,.37,.74,1.1].slice(1).map(y=>[fnB(w*2,.022,.03),f,jx,y0+y,z-.01]));}
 /* parede de ré: bancada com urnas de chá e café, xícaras e louça nas prateleiras */
 {const d=[],m=[],a=[],l=3.6;czBench(d,m,-l/2,l/2,.46,1);cpPrat(a,-l/2,l/2,0,1,[1.62,2.02],(q,y,n,x0,x1,z)=>(n?cpLouca:cpXic)(q,y,n,x0,x1,z));[-1.25,-.65].forEach((x,i)=>cpUrna(m,d,x,.915,.42,1,i?0xb4653a:0xc4c8c8));npAt(d,czTray(.5,.32,0xc4c8c8),.15,.915,.46,0);for(let i=0;i<8;i++)npAt(d,czRoll(),-.05+(i%4)*.13,.932,.4+(i>>2)*.12,i*.5);cpXic(d,.915,0,.6,1.6,.46);
  [[d,D],[m,M],[a,D]].forEach(q=>npAt(q[1],q[0],xr,0,.1,PI/2));}
 /* faixa de boreste: bancada do bar na caixa, pia no costado e garrafas na divisória */
 czBench(D,M,.35,3.05,zc+.46,1);cpPrat(D,.35,3.05,zc,1,[1.62,2.02],(q,y,n,x0,x1,z)=>(n?cplGarr:cplCopo)(q,y,n,x0,x1,z));cplCopo(D,.915,0,.5,1.4,zc+.4);npAt(D,czTray(.5,.34,0xc4c8c8),1.9,.915,zc+.46,0);cplGarr(D,.932,1,1.66,2.1,zc+.46);
 cpPia(D,M,1.75,ze-.09,-1);{const a=[],l=2.2;cpPrat(a,-l/2,l/2,0,1,[.55,1,1.45,1.9],(q,y,n,x0,x1,z)=>(n%2?cplCopo:cplGarr)(q,y,n,x0,x1,z));npAt(D,a,xf,0,(zc+ze)/2+.15,-PI/2);}
 /* vigas e canos */for(let x=xr+.6;x<xf;x+=1.05){const a=x<0?zb:zc;L.push([fnB(.1,.14,ze-a),0xdcd8cc,x,H-.07,(a+ze)/2]);}[[.2,.05,0xb9b19c],[.38,.03,0x9a5a3a]].forEach(q=>L.push([fnC(q[1],q[1],ze-zb-.05,12),q[2],xr+q[0],H-.2,(zb+ze)/2,PI/2]));
 addDoor(g,s,dc,0,zb,0,1,'escRe');addDoor(g,s,xs,0,0,-1,0,'escCam');addDoor(g,s,dp,0,ze,0,-1,'w:ponte:copS');
 rfAdd(g,L,fnMat());rfAdd(g,D,fnMat());rfAdd(g,M,czMet());[[-1.9,-1.9],[-1.9,2.2],[-1.5,4.7],[2,4.4]].forEach(p=>lampCage(p[0],H-.14,p[1],g,.75,7.5));}};
SETS.copaL.O=V(880,-3400,0);
{const {xr,xf,zb,zc,ze,xs,zs}=CPL,m=.3,S_=SETS.copaL.surf;S_.push([xr+m,-m,zb+m,ze-m,0],[-m-.05,xf-m,zc+m,ze-m,0]);
 S_.blk=[[xs-m,1,-zs-m,zs+m],[xr-1,xr+1.15,-1.95,2.15],[.12,xf+1,zc-1,zc+1.12],[.65,2.85,ze-.98,ze+1],[xf-.62,xf+1,zc-1,ze+1]];}
