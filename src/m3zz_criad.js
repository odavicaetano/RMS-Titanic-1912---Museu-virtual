/* ================= REFEITÓRIO DAS CRIADAS E DOS CRIADOS (convés C, boreste) =================
   Planta do convés C da revista The Shipbuilder, 1911 (Plate 4b, letreiro "maids & valets saloon"), lida na digitalização do Titanic-Verein Schweiz, só consultada: sala interna,
   sem vigia, de cerca de 15,9 m por 3,9 m, entre o vestíbulo da escadaria de ré e a sala dos operadores da Marconi. A planta mostra três portas: a do vestíbulo, na parede de ré;
   a da copa, na parede da caixa das máquinas; e a da sala dos operadores, na parede de vante.
   Não existe foto conhecida: mesas, cadeiras, louça, armário, cores e luzes são reconstrução, feita como sala simples de serviço. O número de mesas é só um exemplo.
   x aponta para a proa e z para boreste. */
const CRI={x:7.95,z:1.97,h:2.6,pz:-.72,mx:[-4.9,-1.7,1.5,4.7],mz:.72,cp:5.2,mc:-1.2};
Object.assign(DLBL,{criados:'Refeitório das criadas e dos criados'});
Object.assign(DOORS,{'criados|escRe':['seis',0xf0ede4,0xe2dccb,'criados'],'barbC|escRe':['seis',0xf0ede4,0xe2dccb,'barbC']});
SETS.criados={n:'Refeitório das criadas e dos criados (convés C)',ph:'Titanic maids and valets saloon plan',c:[0,1.1,0],r:9,spawn:[-7,0,CRI.pz,-PI/2],surf:[],build(g){const s=SETS.criados,{x:X,z:Z,h,pz,mx,mz,cp,mc}=CRI,L=[],P=[],D=[],q=PI/2,wd=0x7a5a3a,br=0xb8924a,ni=0xc4c8ca,lo=0xf4f1e8;s.doors=[];
 crFlat(g,-X,X,-Z,Z,0,linoT,1);crFlat(g,-X,X,-Z,Z,h,crM().ceil,-1);
 crSide(g,L,whiteT,CRW,-X,-Z,-X,Z,0,h,[1,0],[[pz+Z,.56]]);crSide(g,L,whiteT,CRW,X,-Z,X,Z,0,h,[-1,0],[[mc+Z,.56]]);crSide(g,L,whiteT,CRW,-X,-Z,X,-Z,0,h,[0,1],[[cp+X,.56]]);crSide(g,L,whiteT,CRW,-X,Z,X,Z,0,h,[0,-1]);
 addDoor(g,s,-X,0,pz,1,0,'escRe');D.push([cp,-Z,0],[X,mc,-q]);cmaPortas(g,L,D);
 /* vaus pintados e montantes das paredes */for(let x=-X+1.06;x<X;x+=1.06)L.push([fnB(.09,.09,Z*2),0xe6e1d4,x,h-.045,0]);
 for(let x=-X+1.59;x<X-.5;x+=1.59){L.push([fnB(.1,h-.3,.026),0xe6e1d4,x,h/2,Z-.013]);if(Math.abs(x-cp)>.7)L.push([fnB(.1,h-.3,.026),0xe6e1d4,x,h/2,-Z+.013]);}
 /* quatro mesas de madeira, com cadeiras dos dois lados */const C=[];mx.forEach(x=>{stab(g,x,mz,2.3,.76,wd);[-.72,0,.72].forEach(u=>C.push([x+u,mz-.6,-1],[x+u,mz+.6,1]));});chairs(C,g,0x6a4526);
 /* lugares postos: prato, talheres, copo e guardanapo na argola prateada */const yt=.782,pr=czLat([[0,0],[.065,0],[.075,.006],[.118,.018],[.12,.021],[.072,.011],[0,.009]],30),cp1=czLat([[0,0],[.028,0],[.032,.05],[.036,.09],[.0335,.09],[.029,.05],[.026,.006],[0,.006]],20);
 mx.forEach((x,i)=>{[-.72,0,.72].forEach(u=>[-1,1].forEach(k=>{const z=mz+k*.235,a=x+u;P.push([pr,lo,a,yt,z],[fnB(.012,.004,.19),ni,a-k*.155,yt+.003,z],[fnB(.02,.003,.055),ni,a-k*.155,yt+.003,z-k*.09],[fnB(.014,.003,.2),ni,a+k*.15,yt+.003,z],[cp1,0xcfdde0,a+k*.16,yt,z-k*.15],[fnC(.02,.02,.12,14),0xfaf8f2,a,yt+.034,z,0,0,q],[fnC(.0235,.0235,.036,20),ni,a,yt+.034,z,0,0,q]);}));
  /* saleiro, pimenteiro e jarra de água no meio */P.push([fnTorn('criJar',[[0,0],[.05,0],[.068,.03],[.07,.07],[.045,.14],[.04,.17],[.05,.2],[.047,.2],[.036,.17],[.04,.14],[.063,.07],[.06,.03],[0,.008]],24),0xe9e4d6,x+.36,yt,mz],[new T.TorusGeometry(.045,.007,8,20,PI),0xe9e4d6,x+.415,yt+.12,mz,0,0,-q]);[-.02,.05].forEach((e,j)=>P.push([fnC(.013,.018,.05,14),j?0xd8d2c2:lo,x-.36+e,yt+.025,mz],[new T.SphereGeometry(.012,10,6),ni,x-.36+e,yt+.052,mz]));});
 /* armário de louça encostado à parede da caixa das máquinas */const ax=-1.6,az=-Z+.21;P.push([fnB(1.9,.84,.4),wd,ax,.45,az],[fnB(1.96,.035,.45),0x86643c,ax,.885,az+.01],[fnB(1.84,.06,.36),0x2c1c10,ax,.03,az],[fnB(1.9,1.1,.02),wd,ax,1.45,-Z+.012],[fnB(1.96,.04,.27),0x86643c,ax,2.0,-Z+.14]);[-.93,0,.93].forEach(u=>P.push([fnB(.035,1.1,.24),wd,ax+u,1.45,-Z+.13]));[1.22,1.6].forEach(y=>P.push([fnB(1.86,.022,.22),wd,ax,y,-Z+.13],[fnB(1.86,.012,.012),br,ax,y+.06,-Z+.232]));
 [-.71,-.237,.237,.71].forEach((u,i)=>P.push([fnB(.42,.68,.014),0x6a4526,ax+u,.47,az+.206],[fnB(.3,.54,.012),wd,ax+u,.47,az+.214],[new T.SphereGeometry(.013,10,8),br,ax+u+(i%2?-.17:.17),.5,az+.225]));
 [1.235,1.615].forEach((y,j)=>{for(let i=0;i<7;i++){const x=ax-.8+i*.2667;if(Math.abs(x-ax)<.05)continue;P.push(j?[pr,lo,x,y+.12,-Z+.07,q-.18]:[pr,lo,x,y,-Z+.13],...(j?[]:[1,2,3,4,5].map(k=>[pr,lo,x,y+k*.011,-Z+.13])));}});
 [[-.62,.07],[-.45,.07],[-.28,.07]].forEach(e=>P.push([czLat([[0,0],[.025,0],[.036,.03],[.042,.06],[.039,.06],[.033,.03],[0,.008]],18),lo,ax+e[0],.905,az+e[1]]));P.push([fnB(.5,.02,.32),0x8a6a40,ax+.45,.915,az+.02],[fnTorn('criBule',[[0,0],[.06,0],[.088,.04],[.09,.08],[.06,.13],[.045,.14],[0,.15]],24),0x8f5a34,ax+.4,.926,az],[npTube([[.08,.05,0],[.13,.08,0],[.15,.13,0]],.011,10,8),0x8f5a34,ax+.4,.926,az],[new T.TorusGeometry(.04,.008,8,18,PI),0x8f5a34,ax+.315,1.0,az,0,0,q],[new T.SphereGeometry(.013,10,8),0x8f5a34,ax+.4,1.084,az]);
 stTulip(g,[-6.4,-3.2,0,3.2,6.4].map(x=>[x,h-.02,0]));[-5.4,0,5.4].forEach(x=>crLight(g,x,h-.55,0,.72,9.5));rfAdd(g,L,crM().wd);rfAdd(g,P,p3Mat());}};
{const {x,z,mx,mz}=CRI,m=.3;SETS.criados.surf.push([-x+m,x-m,-z+m,z-m,0]);SETS.criados.surf.blk=mx.map(q=>[q-1.3,q+1.3,mz-.8,z,-.2,2]).concat([[-2.7,-.5,-z,-z+.62,-.2,2]]);}
SETS.criados.O=V(1360,-5400,0);
