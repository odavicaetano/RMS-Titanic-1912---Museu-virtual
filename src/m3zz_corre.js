/* ================= CORREDORES DE BORESTE COM BECOS: CONVÉS E INTEIRO E CONVÉS D A VANTE =================
   Plantas dos conveses D e E da revista The Shipbuilder, 1911 (Plates 4c e 4d), na reprodução de GG Archives, só consultada. Delas vêm o corredor reto, os becos que saem dele para o costado entre as cabines,
   o lado e a posição das portas, as duas anteparas estanques que cruzam o do convés E e a abertura para a escadaria. No convés E, a ré da antepara do meio as cabines são de quatro leitos e de dois; a vante, de três e de um.
   Aproximado: medidas, tiradas da imagem. Os becos têm cerca de 0,75 m no desenho e foram feitos com 0,9 m. Os vãos para o centro do navio sem ligação no museu somem no escuro.
   Reconstrução: folhas das portas, painéis, piso, luzes e molduras das anteparas; a porta estanque em si não foi montada.
   x é a posição no navio, em metros, com a proa em +x; z aponta para boreste. */
/* C: x0 e x1 pontas, z eixo, w largura, ze fundo dos becos, b largura deles, fl piso; an anteparas; pi portas na parede de dentro; bc becos {x, portas na parede de ré, na de vante, em z};
   sd saídas para dentro com recuo {x, fundo do recuo, destino}, para quem segue pelo corredor não ser levado a elas; vao vãos escuros; re e va destino das pontas (nulo: escuro; '' parede);
   cab porta que abre para o modelo de camarote; tr travessas {x, w, portas na parede de vante}, do corredor até a linha de centro do navio, onde encontram a outra metade;
   ou:C outro bordo, com as medidas na mesma forma, desenhado num grupo girado de meia volta (x e z trocam de sinal) */
function cebSurf(C){const {x0,x1,z,w,ze,b,bc,sd:sa=[],tr=[]}=C,zi=z-w/2,zo=z+w/2,m=.32,F_=[[x0+m,x1-m,zi+m,zo-m,0]];
 bc.forEach(([x])=>F_.push([x-b/2+.29,x+b/2-.29,z,ze-.3,0]));sa.forEach(([x,e])=>F_.push([x-.3,x+.3,e+.28,z,0]));tr.forEach(t=>F_.push([t.x-t.w/2+.29,t.x+t.w/2-.29,-.05,z,0]));return F_;}
function cebCorr(id,C){const s=SETS[id],{x0,x1,z,ou}=C;s.surf=cebSurf(C);if(ou)cebSurf(ou).forEach(r=>s.surf.push([-r[1],-r[0],-r[3],-r[2],0]));s.c=[(x0+x1)/2,1.2,ou?0:z+1];s.r=(x1-x0)*.56;
 s.build=g=>{s.doors=[];cebLado(g,s,C);if(ou){const G=new T.Group(),k=s.doors.length;G.rotation.y=PI;g.add(G);cebLado(G,s,ou);if(s.doors.length!==k)console.warn('corredor '+id+': o outro bordo não aceita ligações');}};}
function cebLado(g,s,C){const {x0,x1,z,w,h,ze,b,fl:pf,an=[],pi,bc,sd:sa=[],vao=[],re,va,cab,tr=[],luz}=C,zi=z-w/2,zo=z+w/2,Q=PI/2;
 const L=[],D=[],T_=[],ct=crM().ceil;const fl=(...r)=>{crFlat(g,...r,0,pf,1);crFlat(g,...r,h,ct,-1);},sd=(a,c,d,e,n,gp)=>crSide(g,L,whiteT,CRW,a,c,d,e,0,h,n,gp),dk=(...r)=>{const k=s.doors.length;crPass(g,s,...r);s.doors.length=k;};
 fl(x0,x1,zi,zo);/* parede de dentro, aberta nas saídas */let u=x0;const ab=sa.map(q=>[q[0]-.6,q[0]+.6]).concat(tr.map(t=>[t.x-t.w/2,t.x+t.w/2])),cr=ab.concat(an.map(x=>[x,x])).sort((p,q)=>p[0]-q[0]).concat([[x1,x1]]);cr.forEach(([a,c])=>{sd(u,zi,a,zi,[0,1],pi.filter(x=>x>u&&x<a).map(x=>[x-u,.56]).concat(vao.filter(x=>x>u&&x<a).map(x=>[x-u,.6])));u=c;});
 pi.forEach(x=>x===cab?addDoor(g,s,x,0,zi,0,1,'cabines'):D.push([x,zi,0]));
 u=x0;bc.concat([[x1+b/2,0,0]]).forEach(([x,r,v])=>{sd(u,zo,x-b/2,zo,[0,-1]);u=x+b/2;if(!r)return;const a=x-b/2,c=x+b/2;fl(a,c,zo,ze);sd(a,zo,a,ze,[1,0],r.map(e=>[e-zo,.56]));sd(c,zo,c,ze,[-1,0],v.map(e=>[e-zo,.56]));sd(a,ze,c,ze,[0,-1]);r.forEach(e=>D.push([a,e,Q]));v.forEach(e=>D.push([c,e,-Q]));L.push([fnB(b,.05,.06),CRW,x,h-.025,zo]);T_.push([x,h-.02,z+3.4]);});
 /* anteparas estanques: moldura de aço com a passagem livre */an.forEach(x=>{[-1,1].forEach(q=>L.push([fnB(.16,h,.13),0xd9d4c6,x,h/2,z+q*(w/2-.065)],[fnB(.2,2.12,.03),0xc9c4b4,x,1.06,z+q*(w/2-.145)]));L.push([fnB(.16,.28,w),0xd9d4c6,x,h-.14,z],[fnB(.2,.03,w-.26),0xc9c4b4,x,h-.29,z]);for(let i=0;i<7;i++)[-1,1].forEach(q=>[-1,1].forEach(k=>L.push([new T.SphereGeometry(.012,8,6),0xc9c4b4,x+k*.081,.2+i*.3,z+q*(w/2-.06)])));});
 vao.forEach(x=>dk(x,0,zi,0,1,'escEF',{fl:linoT,w:.95,h:2.1,D:3.2}));
 [[x0,1,re],[x1,-1,va]].forEach(([x,n,t])=>{if(t===''){sd(x,zi,x,zo,[n,0]);return;}crWall(g,whiteT,x,zi,x,zo,0,h,[n,0]);(t?(...r)=>crPass(g,s,...r):dk)(x,0,z,n,0,t||'escEF',{fl:linoT,w:1.05,h:2.1,L:9});});
 sa.forEach(([x,e,t])=>{fl(x-.6,x+.6,e,zi);sd(x-.6,e,x-.6,zi,[1,0]);sd(x+.6,e,x+.6,zi,[-1,0]);crWall(g,whiteT,x-.6,e,x+.6,e,0,h,[0,1]);L.push([fnB(1.2,.05,.06),CRW,x,h-.025,zi]);crPass(g,s,x,0,e,0,1,t,{fl:linoT,w:1,h:2.1,D:3});});
 tr.forEach(t=>{const a=t.x-t.w/2,c=t.x+t.w/2;fl(a,c,0,zi);sd(a,0,a,zi,[1,0],(t.r||[]).map(e=>[e,.56]));(t.r||[]).forEach(e=>D.push([a,e,Q]));sd(c,0,c,zi,[-1,0],t.v.map(e=>[e,.56]));t.v.forEach(e=>D.push([c,e,-Q]));T_.push([t.x,h-.02,zi*.55]);});
 for(let x=x0+3;x<x1;x+=6.2)T_.push([x,h-.02,z]);stTulip(g,T_);luz.forEach(x=>crLight(g,x,h-.5,z,.75,15));cmaPortas(g,L,D);rfAdd(g,L,crM().wd);}
const CEP=[8.35,11.25],CEB={x0:-25.2,x1:40.2,z:6.4,w:1.2,h:2.4,ze:13.1,b:.9,fl:linoT,an:[10.3,30.5],sd:[[32,4.5,'escEF']],vao:[-22,-1.8,5.1],re:null,va:'corrE',luz:[-20,-7,6,19,33],
 pi:[-24.3,-19,-16,-13,-10.2,-7.3,2.1,12,14.9,17.9,21,24,34.2,37.3],bc:[[-22,[11.25],CEP],[-13.9,CEP,[]],[-7.5,CEP,CEP],[.8,CEP,CEP],[8.9,CEP,CEP],[17,CEP,CEP],[25.4,CEP,CEP],[33.4,CEP,[]]]};
Object.assign(DLBL,{corrE1:'Corredor de boreste do convés E'});
SETS.corrE1={n:'Corredor de boreste do convés E (1ª e 2ª classe)',ph:'Titanic E deck corridor starboard',spawn:[29.4,0,CEB.z,PI/2]};cebCorr('corrE1',CEB);
SETS.corrE1.O=V(1360,-5200,0);SETS.corrE1.spB={_:SETS.corrE1.spawn};DSTY.corrE1=DSTY.corrE;
/* trecho de vante do convés E: continua o de cima até a antepara da 3ª classe. As duas escadas de dentro: a que vem do D e a da quadra de squash, cada uma num ponto em que a planta desenha degraus */
SETS.corrE.spawn=[42,0,6.4,-PI/2];cebCorr('corrE',{x0:40.2,x1:77,z:6.4,w:1.2,h:2.4,ze:13.1,b:.9,fl:linoT,sd:[[69.1,4.5,'escDE'],[71.9,4.5,'escSq']],vao:[45.1,67.4],re:'corrE1',va:'',cab:60.2,luz:[44,56,68,75],
 pi:[48.5,51.1,54.1,57.1,60.2],bc:[[41.6,CEP,CEP],[49.2,CEP,CEP],[57.3,CEP,CEP],[65.5,CEP,CEP],[73.9,CEP,CEP]]});
/* convés D, a vante da escadaria: o corredor de boreste até a travessa que cruza o navio */
SETS.corrD.spawn=[49.5,0,6.2,-PI/2];cebCorr('corrD',{x0:47.7,x1:77,z:6.2,w:1.3,h:2.45,ze:12.6,b:.9,fl:carpetP,sd:[[71.6,4.2,'escDE']],vao:[50.2,69.6],re:'escEF',va:'',cab:61.3,luz:[51,62,73],tr:[{x:48.6,w:1.6,v:[]},{x:76.4,w:1,v:[1.6,4.6]}],
 pi:[55.4,58.2,61.3,64.5],bc:[[51.7,[8.25,11.1],[8.25,11.1]],[60,[8.25,11.1],[8.25,11.1]],[68.2,[8.25,11.1],[8.25,11.1]],[76.4,[8.25,11.1],[7.5]]],
 /* bombordo: x e z com o sinal trocado; aqui a parede "de ré" de um beco é a de vante do navio. A ponta de ré segue para a entrada da 1ª classe, que não existe no museu: vão escuro */
 ou:{x0:-77,x1:-47.7,z:6.2,w:1.3,h:2.45,ze:12.6,b:.9,fl:carpetP,vao:[-69.6,-50.2],re:'',va:null,luz:[-73,-62,-51],tr:[{x:-76.4,w:1,v:[],r:[1.6,4.6]},{x:-48.6,w:1.6,v:[]}],
  pi:[-67.5,-64.3,-61.2,-58],bc:[[-76.4,[7.5],[8.25,11.1]],[-68.2,[8.25,11.1],[8.25,11.1]],[-60,[8.25,11.1],[8.25,11.1]],[-51.7,[8.25,11.1],[8.25,11.1]]]}});
SETS.corrD.n='Corredores de vante da 1ª classe (convés D)';DLBL.corrD='Corredores do convés D (vante)';
/* saída da escadaria no convés E, para boreste */
enrich('escEF',(g,s)=>crPass(g,s,3.35,2.5,1.5,0,-1,'corrE1',{w:1.1,h:2.1,fl:linoT}));
