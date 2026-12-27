/* ================= CORREDORES DO CONVÉS B, ENTRE AS DUAS ESCADARIAS E A VANTE =================
   Planta do convés B da revista The Shipbuilder, 1911 (Plate 4a), na reprodução de GG Archives, só consultada. Entre as escadarias: um corredor de cada bordo e quatro travessas; a vante:
   dois corredores, três travessas e becos curtos que saem para o costado. As portas junto do casco seguem os cantos marcados na planta; as do centro não se leem e não foram desenhadas.
   Aproximado: medidas, tiradas da imagem; os corredores têm cerca de 1,2 m no desenho e foram feitos com 1,5 m, e os becos e travessas estreitos, com 0,9 a 1 m.
   Reconstrução: folhas das portas, painéis, tapete e luzes. O corredor antigo do museu, de 26 m, foi trocado por este, na medida da planta, com as mesmas saídas.
   x é a posição no navio, em metros, com a proa em +x; z aponta para boreste. */
const CBA={a:30.75,z:3.8,w:1.5,h:2.5,cab:-2,sui:20,cam:-18.9,
 po:[-27.6,-24.5,-18.3,-16.9,-11.2,-8,-2,1.6,5.1,10.8,14.4,20,23.5,29.3],pi:[],so:[-27.2,-24.5,-18.4,-11,-8,-2,1.6,5.1,7.9,10.7,14.3,17.1,20.2,23.3,26.8],si:[],
 ex:{pi:[[-18.9,.6]]},t:[{x:-21.4,w:.95},{x:-.2,w:.95},{x:6.2,w:.95},{x:12.6,w:.95}]};
{const s=SETS.corredor;s.n='Corredores da 1ª classe (convés B)';s.c=[0,1.2,0];s.r=34;s.spawn=[CBA.a-1.6,0,CBA.z,PI/2];s.surf=crMalhaSurf(CBA);
s.build=g=>{const {a,z:zc,w,h,cab,sui,cam}=CBA,L=[],R=[],D=[];s.doors=[];crMalha(g,s,L,R,D,CBA);
 [1,-1].forEach(q=>{const z0=q*zc-w/2,z1=q*zc+w/2;crWall(g,whiteT,-a,z0,-a,z1,0,h,[1,0]);crWall(g,whiteT,a,z0,a,z1,0,h,[-1,0]);crPass(g,s,-a,0,q*zc,1,0,'escRe',{fl:carpetG});crPass(g,s,a,0,q*zc,-1,0,'entB',{fl:linoT});
  const T_=[];for(let x=-a+3.6;x<a;x+=6.2)T_.push([x,h-.02,q*zc]);stTulip(g,T_);[-22,0,22].forEach(x=>crLight(g,x,h-.5,q*zc,.75,19));});
 /* a bombordo: camarote, suíte e a escada dos camareiros */crPass(g,s,cam,0,-zc+w/2,0,-1,'escCam',{fl:carpetP,w:1.05,D:2.4});[[cab,'cabines'],[sui,'suite']].forEach(p=>addDoor(g,s,p[0],0,-zc-w/2,0,1,p[1]));
 stTulip(g,CBA.t.map(t=>[t.x,h-.02,0]));CBA.t.forEach(t=>crLight(g,t.x,h-.5,0,.45,7));cmaPortas(g,L,D.filter(d=>!(d[1]<-zc&&(d[0]===cab||d[0]===sui))));rfAdd(g,L,crM().wd);rfAdd(g,R,rfCeilMat());};}
const CBF={x0:46,x1:77,z:3.8,w:1.5,h:2.5,ze:9.3,b:.9,t:[[48.4,.95],[70.2,.95],[73.1,.95]],
 /* becos: x, portas na parede de ré e na de vante, medidas a partir do corredor */bc:[[48.4,[],[]],[52.9,[1.5,4.05],[1.5,4.05]],[61.1,[1.5,4.05],[1.5,4.05]],[69.4,[1.5,4.05],[1.5,4.05]],[74.1,[],[1.5]]]};
Object.assign(DLBL,{corrBv:'Corredores de vante da 1ª classe (convés B)',corredor:'Corredores da 1ª classe (convés B)'});
SETS.corrBv={n:'Corredores de vante da 1ª classe (convés B)',ph:'Titanic B deck first class corridor',c:[61.5,1.2,0],r:20,spawn:[47.6,0,CBF.z,-PI/2],surf:[],build(g){const s=SETS.corrBv,{x0,x1,z,w,h,ze,b,t,bc}=CBF,L=[],D=[],T_=[],Q=PI/2,ct=crM().ceil,zi=z-w/2,zo=z+w/2;s.doors=[];
 const fl=(a,c,d,e)=>{const p=Math.min(d,e),r=Math.max(d,e);crFlat(g,a,c,p,r,0,carpetP,1);crFlat(g,a,c,p,r,h,ct,-1);},sd=(a,c,d,e,n,gp)=>crSide(g,L,whiteT,CRW,a,c,d,e,0,h,n,gp);
 [1,-1].forEach(q=>{fl(x0,x1,q*zi,q*zo);let u=x0;t.concat([[x1,0]]).forEach(([x,v])=>{sd(u,q*zi,x-v/2,q*zi,[0,q]);u=x+v/2;});
  u=x0;bc.concat([[x1+b/2,0,0]]).forEach(([x,r,v])=>{sd(u,q*zo,x-b/2,q*zo,[0,-q]);u=x+b/2;if(!r)return;const a=x-b/2,c=x+b/2;fl(a,c,q*zo,q*ze);sd(a,q*zo,a,q*ze,[1,0],r.map(e=>[e,.56]));sd(c,q*zo,c,q*ze,[-1,0],v.map(e=>[e,.56]));sd(a,q*ze,c,q*ze,[0,-q]);r.forEach(e=>D.push([a,q*(zo+e),Q]));v.forEach(e=>D.push([c,q*(zo+e),-Q]));L.push([fnB(b,.05,.06),CRW,x,h-.025,q*zo]);T_.push([x,h-.02,q*7]);});
  crWall(g,whiteT,x0,q*zi,x0,q*zo,0,h,[1,0]);sd(x1,q*zi,x1,q*zo,[-1,0]);const k=s.doors.length;crPass(g,s,x0,0,q*z,1,0,'entB',{fl:linoT,L:9});/* a de bombordo, no museu, cairia nos elevadores: fica escura */if(q<0)s.doors.length=k;
  for(let x=x0+3.6;x<x1;x+=6.2)T_.push([x,h-.02,q*z]);[51,62,73].forEach(x=>crLight(g,x,h-.5,q*z,.75,14));});
 t.forEach(([x,v])=>{fl(x-v/2,x+v/2,-zi,zi);sd(x-v/2,-zi,x-v/2,zi,[1,0]);sd(x+v/2,-zi,x+v/2,zi,[-1,0]);T_.push([x,h-.02,0]);});
 stTulip(g,T_);cmaPortas(g,L,D);rfAdd(g,L,crM().wd);}};
{const {x0,x1,z,w,ze,b,t,bc}=CBF,m=.32,F_=SETS.corrBv.surf;[-1,1].forEach(q=>{F_.push([x0+m,x1-m,q*z-w/2+m,q*z+w/2-m,0]);bc.forEach(([x])=>F_.push([x-b/2+.29,x+b/2-.29,Math.min(q*z,q*(ze-.3)),Math.max(q*z,q*(ze-.3)),0]));});t.forEach(([x,v])=>F_.push([x-v/2+.29,x+v/2-.29,-z,z,0]));}
SETS.corrBv.O=V(1300,-5400,0);SETS.corrBv.spB={_:SETS.corrBv.spawn};DSTY.corrBv=DSTY.corrC;
