/* ================= CORREDOR DE BORESTE DO CONVÉS E (da caixa das máquinas à escadaria de vante) =================
   Planta do convés E da revista The Shipbuilder, 1911 (Plate 4d), na reprodução de GG Archives, só consultada. Dela vêm o corredor reto, os becos que saem dele para o costado entre as cabines,
   o lado e a posição das portas, as duas anteparas estanques que o cruzam e a abertura para a escadaria. A ré da antepara do meio as cabines são de quatro leitos e de dois; a vante, de três e de um.
   Aproximado: medidas, tiradas da imagem. Os becos têm cerca de 0,75 m no desenho e foram feitos com 0,9 m. Os três vãos para o centro do navio e a ponta de ré somem no escuro.
   Reconstrução: folhas das portas, painéis, piso, luzes e molduras das anteparas; a porta estanque em si não foi montada.
   x é a posição no navio, em metros, com a proa em +x; z aponta para boreste. */
const CEB={x0:-25.2,x1:40.2,z:6.4,w:1.2,h:2.4,ze:13.1,b:.9,an:[10.3,30.5],esc:32,er:4.5,vao:[-22,-1.8,5.1],
 pi:[-24.3,-19,-16,-13,-10.2,-7.3,2.1,12,14.9,17.9,21,24,34.2,37.3],
 /* becos: x, portas na parede de ré, na de vante */bc:[[-22,[11.25],[8.35,11.25]],[-13.9,[8.35,11.25],[]],[-7.5,[8.35,11.25],[8.35,11.25]],[.8,[8.35,11.25],[8.35,11.25]],[8.9,[8.35,11.25],[8.35,11.25]],[17,[8.35,11.25],[8.35,11.25]],[25.4,[8.35,11.25],[8.35,11.25]],[33.4,[8.35,11.25],[]]]};
Object.assign(DLBL,{corrE1:'Corredor de boreste do convés E'});
SETS.corrE1={n:'Corredor de boreste do convés E (1ª e 2ª classe)',ph:'Titanic E deck corridor starboard',c:[8,1.2,7],r:36,spawn:[29.4,0,CEB.z,PI/2],surf:[],build(g){const s=SETS.corrE1,{x0,x1,z,w,h,ze,b,an,esc,er,vao,pi,bc}=CEB,L=[],D=[],T_=[],zi=z-w/2,zo=z+w/2,Q=PI/2,ct=crM().ceil;s.doors=[];
 const fl=(...r)=>{crFlat(g,...r,0,linoT,1);crFlat(g,...r,h,ct,-1);},sd=(a,c,d,e,n,gp)=>crSide(g,L,whiteT,CRW,a,c,d,e,0,h,n,gp);
 fl(x0,x1,zi,zo);/* a parede de dentro, por compartimento, aberta na saída para a escadaria */[[x0,an[0]],[an[0],an[1]],[an[1],esc-.6],[esc+.6,x1]].forEach(([a,c])=>sd(a,zi,c,zi,[0,1],pi.filter(x=>x>a&&x<c).map(x=>[x-a,.56]).concat(vao.filter(x=>x>a&&x<c).map(x=>[x-a,.6]))));pi.forEach(x=>D.push([x,zi,0]));
 let u=x0;bc.concat([[x1+b/2,0,0]]).forEach(([x,r,v])=>{sd(u,zo,x-b/2,zo,[0,-1]);u=x+b/2;if(!r)return;const a=x-b/2,c=x+b/2;fl(a,c,zo,ze);sd(a,zo,a,ze,[1,0],r.map(e=>[e-zo,.56]));sd(c,zo,c,ze,[-1,0],v.map(e=>[e-zo,.56]));sd(a,ze,c,ze,[0,-1]);r.forEach(e=>D.push([a,e,Q]));v.forEach(e=>D.push([c,e,-Q]));L.push([fnB(b,.05,.06),CRW,x,h-.025,zo]);T_.push([x,h-.02,9.8]);});
 /* anteparas estanques: moldura de aço com a passagem livre */an.forEach(x=>{[-1,1].forEach(q=>L.push([fnB(.16,h,.13),0xd9d4c6,x,h/2,z+q*(w/2-.065)],[fnB(.2,2.12,.03),0xc9c4b4,x,1.06,z+q*(w/2-.145)]));L.push([fnB(.16,.28,w),0xd9d4c6,x,h-.14,z],[fnB(.2,.03,w-.26),0xc9c4b4,x,h-.29,z]);for(let i=0;i<7;i++)[-1,1].forEach(q=>[-1,1].forEach(k=>L.push([new T.SphereGeometry(.012,8,6),0xc9c4b4,x+k*.081,.2+i*.3,z+q*(w/2-.06)])));});
 /* ponta de ré e vãos para o centro do navio: escuros, sem ligação */
 crWall(g,whiteT,x0,zi,x0,zo,0,h,[1,0]);crPass(g,s,x0,0,z,1,0,'escEF',{fl:linoT,w:1,h:2.1,L:8});vao.forEach(x=>crPass(g,s,x,0,zi,0,1,'escEF',{fl:linoT,w:.95,h:2.1,D:3.2}));s.doors.length=0;
 /* abertura para a escadaria: trecho curto antes do vão, para quem segue pelo corredor não ser levado a ela */fl(esc-.6,esc+.6,er,zi);sd(esc-.6,er,esc-.6,zi,[1,0]);sd(esc+.6,er,esc+.6,zi,[-1,0]);crWall(g,whiteT,esc-.6,er,esc+.6,er,0,h,[0,1]);L.push([fnB(1.2,.05,.06),CRW,esc,h-.025,zi]);crPass(g,s,esc,0,er,0,1,'escEF',{fl:linoT,w:1,h:2.1,D:3});crWall(g,whiteT,x1,zi,x1,zo,0,h,[-1,0]);crPass(g,s,x1,0,z,-1,0,'corrE',{fl:linoT,w:1.05,h:2.1,L:9});
 for(let x=x0+3;x<x1;x+=6.2)T_.push([x,h-.02,z]);stTulip(g,T_);[-20,-7,6,19,33].forEach(x=>crLight(g,x,h-.5,z,.75,15));cmaPortas(g,L,D);rfAdd(g,L,crM().wd);}};
{const {x0,x1,z,w,ze,b,bc,esc,er}=CEB,m=.32;SETS.corrE1.surf.push([esc-.3,esc+.3,er+.28,z,0]);SETS.corrE1.surf.push([x0+m,x1-m,z-w/2+m,z+w/2-m,0]);bc.forEach(([x])=>SETS.corrE1.surf.push([x-b/2+.29,x+b/2-.29,z,ze-.3,0]));}
SETS.corrE1.O=V(1360,-5200,0);SETS.corrE1.spB={_:SETS.corrE1.spawn};DSTY.corrE1=DSTY.corrE;
/* saída da escadaria no convés E, para boreste */
enrich('escEF',(g,s)=>crPass(g,s,3.35,2.5,1.5,0,-1,'corrE1',{w:1.1,h:2.1,fl:linoT}));
