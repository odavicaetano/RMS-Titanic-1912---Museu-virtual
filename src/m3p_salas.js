/* ================= CORREDORES QUE FALTAVAM E SALAS NOVAS =================
   Ligações tiradas do relatório britânico de 1912 (acomodações e acessos):
   - 2ª classe: duas escadarias, uma em cada ponta da biblioteca (convés C) e do salão de jantar (D); a sala de fumar (B) entre elas; no convés E, o
     corredor de boreste passava pelas cabines e ligava a passagem transversal às duas escadarias;
   - 3ª classe: a escada da popa descia ao convés E e dava na "working passage" (Scotland Road), com cabines da 3ª classe no trecho de ré; a passagem
     transversal de vante (E) tinha escadas para o espaço aberto da 3ª classe (D) e cabines em volta;
   - convés D: a cozinha única da 1ª e da 2ª classes ficava entre os dois salões; convés A: jardim de inverno atrás do salão de fumar;
   - correio no convés G; dínamos principais num compartimento a ré da turbina.
   Medidas, quantidade de portas por corredor, móveis e cores são reconstrução. Correio, dínamos e câmaras frias não têm porta ligada ao resto do
   museu: nenhuma fonte consultada dá o trajeto dos visitantes até lá, e a visita é independente, pelo menu. */
/* corredor reto em x. doors: [x, lado (-1 = -z, 1 = +z)] ; ends: {E,W}: função que monta a passagem da ponta */
function p3Corr(id,name,ph,o){const {L:len,w,h}=o,a=len/2,s=SETS[id]={n:name,ph,c:[0,1.2,0],r:len*.6,spawn:o.spawn||[a-1.6,0,0,PI/2],surf:[[-a+.32,a-.32,-w/2+.34,w/2-.34,0]],build(g){s.doors=[];const L=[],R=[],D=o.doors,c=o.c||CRW,ex={N:[],S:[]};
  crFlat(g,-a,a,-w/2,w/2,0,o.fl,1);crFlat(g,-a,a,-w/2,w/2,h,crM().ceil,-1);
  [-1,1].forEach(q=>crSide(g,L,o.tx,c,-a,q*w/2,a,q*w/2,0,h,[0,-q],D.filter(d=>d[1]===q).map(d=>[d[0]+a,.56])));
  [[-1,'W'],[1,'E']].forEach(([q,k])=>{crSide(g,L,o.tx,c,q*a,-w/2,q*a,w/2,0,h,[-q,0],o.ends[k]?[[w/2,.72]]:[]);if(o.ends[k])o.ends[k](g,s,q*a);});
  D.forEach(d=>addDoor(g,s,d[0],0,d[1]*w/2,0,-d[1],'cabines'));
  if(o.st3){/* 3ª classe: vaus de aço, canos junto ao forro, lambri em almofadas e corrimão */
   for(let x=-a+.7;x<a;x+=1.4)L.push([fnB(.09,.12,w),0xe9e6db,x,h-.06,0]);[[-w/2+.13,.045,0xe8e4da],[-w/2+.26,.03,0xb98a55]].forEach(q=>L.push([new T.CylinderGeometry(q[1],q[1],len-.1,10),q[2],0,h-.19,q[0],0,0,PI/2]));
   [-1,1].forEach(q=>{const free=x=>!D.some(d=>d[1]===q&&Math.abs(d[0]-x)<.95);for(let x=-a+.55;x<a-.3;x+=.86)if(free(x))L.push([fnB(.7,.78,.012),0xcfc8b6,x,.56,q*(w/2-.008)],[fnB(.58,.66,.02),0xf0ecdf,x,.56,q*(w/2-.012)]);
    let x0=-a+.1;D.filter(d=>d[1]===q).map(d=>d[0]).sort((m,n)=>m-n).concat([a+.6]).forEach(dx=>{const x1=dx-.66;if(x1-x0>.4){L.push([new T.CylinderGeometry(.022,.022,x1-x0,10),0x8a5a32,(x0+x1)/2,1.03,q*(w/2-.065),0,0,PI/2]);for(let x=x0+.2;x<x1;x+=1.2)L.push([fnB(.02,.02,.07),0x9a8a66,x,1.02,q*(w/2-.035)]);}x0=dx+.66;});});
   for(let x=-a+2.4;x<a;x+=4.8)lampCage(x,h,0,g,.7,9);}
  else{for(let x=-a+1.6;x<a;x+=3.2)R.push([fnB(.09,.035,w-.06),c,x,h-.018,0]);const T_=[];for(let x=-a+2;x<a;x+=5)T_.push([x,h-.02,0]);stTulip(g,T_);[-a*.55,a*.55].forEach(x=>crLight(g,x,h-.5,0,.8,13));}
  if(o.extra)o.extra(g,L);rfAdd(g,L,crM().wd);if(R.length)rfAdd(g,R,rfCeilMat());}};return s;}
/* mala de viagem e baú, simples e leves */
/* a luz de preenchimento acompanha a cor da peça: o preto continua preto e a madeira escura não fica acinzentada */
let _p3M=null;function p3Mat(){if(_p3M)return _p3M;_p3M=new T.MeshStandardMaterial({vertexColors:true,roughness:.6,emissive:0x474440,side:DS});_p3M.onBeforeCompile=s=>{s.fragmentShader=s.fragmentShader.replace('#include <emissivemap_fragment>','#include <emissivemap_fragment>\ntotalEmissiveRadiance*=vColor;');};return _p3M;}
function p3Bag(L,x,z,ry,w,h,d,c,y){const m=(px,py,pz,W,H,D,k)=>{const q=Math.cos(ry),r=Math.sin(ry);L.push([fnB(W,H,D),k,x+px*q+pz*r,(y||0)+py,z-px*r+pz*q,0,ry,0]);},e=fnDark(c,.6),b=0xb08d4a;m(0,h/2,0,w,h,d,c);m(0,h*.68,0,w+.012,.014,d+.012,e);[-.3,.3].forEach(k=>m(k*w,h/2,0,.045,h+.014,d+.014,e));m(0,h*.68,d/2+.01,.06,.05,.012,b);[-1,1].forEach(k=>m(k*(w/2+.012),h*.5,0,.02,.03,d*.3,e));m(0,h+.02,0,w*.22,.018,.03,e);}
DLBL.volta='Corredor';
p3Corr('corr2','Corredor da 2ª classe (convés E, boreste)','Titanic second class corridor stateroom',{L:18,w:1.9,h:2.4,tx:whiteT,fl:carpetB,doors:[[-6,-1],[-2,-1],[2,-1],[6,-1],[-4,1],[0,1],[4,1]],
 ends:{E:(g,s,x)=>crPass(g,s,x,0,0,-1,0,'travE',{w:1.3,h:2.1,fl:linoT}),W:(g,s,x)=>addDoor(g,s,x,0,0,1,0,'escAr2')}});
p3Corr('corr3','Corredor da 3ª classe (convés E, ré)','Titanic third class corridor cabin',{L:18,w:2,h:2.4,tx:pine3T,fl:redFlT,c:0xe6e2d6,st3:1,doors:[[-6,-1],[-2,-1],[2,-1],[6,-1],[-4,1],[0,1],[4,1]],
 ends:{E:(g,s,x)=>crPass(g,s,x,0,0,-1,0,'tripulacao',{w:1.3,h:2.1,tx:pine3T,fl:redFlT}),W:(g,s,x)=>crPass(g,s,x,0,0,1,0,'w:caldeiras:popaE',{w:1.3,h:2.1,tx:pine3T,fl:redFlT,st:1})},extra(g,L){p3Bag(L,7.9,.74,0,.62,.4,.24,0x6b4426);}});
p3Corr('corr3v','Corredor da 3ª classe (vante)','Titanic third class corridor cabin',{L:13,w:2,h:2.4,tx:pine3T,fl:linoT,c:0xe6e2d6,st3:1,spawn:[-5,0,0,-PI/2],doors:[[-3.4,-1],[.4,-1],[4.2,-1],[-1.5,1],[2.3,1]],
 ends:{W:(g,s,x)=>crPass(g,s,x,0,0,1,0,'travF',{w:1.3,h:2.1,fl:linoT})},extra(g,L){p3Bag(L,6.02,-.4,PI/2,.8,.46,.42,0x4a3524);p3Bag(L,6.05,-.4,PI/2,.55,.3,.3,0x7a5230,.46);}});
DSTY.corr3=DSTY.corr3v={t:doorPineT,f:0xd8d4c6,m:0};DSTY.corr2={t:doorT,f:0xd8d2c2,m:0};
/* ---- escadaria de ré da 2ª classe: do convés B ao E (seguia até o G) ---- */
crStack('escAr2','Escadaria de ré da 2ª classe (conveses B a E)','Titanic second class aft staircase',4,2.6,{dado:1,tc:SCK,ri:SCD,spawn:[3.2,5.2,.5,PI/2],tx:[whiteT,whiteT,whiteT,whiteT],fl:[linoT,linoT,linoT,linoT],gaps:[0,1,2,3].map(()=>[['E',.5]]),doors(g,s,H,X){
 ['corr2','jantar_2','biblioteca','fumar2'].forEach((t,k)=>addDoor(g,s,X,k*H,.5,-1,0,t));}});
DSTY.escAr2={t:doorT,f:0x6a4220,m:0};
/* ---- sala de fumar da 2ª classe (B): carvalho e couro verde ---- */
mkRoom('fumar2','Sala de fumar da 2ª classe (convés B)',11,2.9,9.5,oakT,linoT,(g,w,d,h)=>{[-3.2,0,3.2].forEach(x=>{[-2.2,2.2].forEach(z=>{stab(g,x,z,.8,.8,MAHc);[[.82,0,-PI/2],[-.82,0,PI/2],[0,.82,PI],[0,-.82,0]].forEach(p=>armch(g,x+p[0],z+p[1],p[2],0x24472f));});});
 [-3.6,0,3.6].forEach(x=>[-1,1].forEach(q=>{win(g,x,1.75,q*(d/2-.03),q<0?0:PI,1.1,1.35);}));[-1.8,1.8].forEach(x=>[-1,1].forEach(q=>sofa(g,x,q*(d/2-.42),q<0?0:PI,0x24472f,1.9)));
 [[-1.7,0],[1.7,0]].forEach(p=>cyl(.09,.07,.55,mBrass,p[0],.28,p[1],g,null,14));[-2.8,2.8].forEach(x=>lamp(x,h-.32,0,g,.95,13));},[['E',0,'escada2'],['W',0,'escAr2']],'Titanic second class smoking room');
enrich('fumar2',(g,s)=>{const w=11,h=2.9,d=9.5;rfTrim(g,s,w,h,d,{c:0x5a3a1e});rfCeil(g,w,h,d,4,3);});
/* ---- Verandah Café / Palm Court (A), sala de bombordo ---- */
const p3Chk=ctex(128,128,(c,w)=>{for(let i=0;i<4;i++)for(let j=0;j<4;j++){c.fillStyle=(i+j)%2?'#2b2723':'#d9ccae';c.fillRect(i*w/4,j*w/4,w/4,w/4);}c.strokeStyle='rgba(60,50,40,.35)';for(let i=0;i<=4;i++){c.beginPath();c.moveTo(i*w/4,0);c.lineTo(i*w/4,w);c.moveTo(0,i*w/4);c.lineTo(w,i*w/4);c.stroke();}});
mkRoom('palm','Verandah Café e Palm Court (convés A, bombordo)',9,3,7.6,trellisT,p3Chk,(g,w,d,h)=>{[[-2.7,-2],[-2.7,.3],[-2.7,2.4],[0,-1.9],[0,.9],[2.5,-2.2]].forEach(p=>{rtab(g,p[0],p[1],.4,0xe9e4d6);[[.78,0,-PI/2],[-.78,0,PI/2]].forEach(q=>armch(g,p[0]+q[0],p[1]+q[1],q[2],WICK));});
 [-3,0,3].forEach(x=>win(g,x,1.65,-d/2+.03,0,1.7,2.1,0xf4f1e6));[-2.4,0,2.4].forEach(z=>win(g,-w/2+.03,1.65,z,PI/2,1.6,2.1,0xf4f1e6));[[-4,-3.3],[-4,3.3],[3.9,-3.3],[3.9,3.3]].forEach(p=>palm(g,p[0],p[1]));
 /* hera subindo pelas treliças: folhas em instâncias */const n=520,lv=new T.InstancedMesh(new T.SphereGeometry(.06,5,4),M(0x3f6e34,{roughness:.8}),n),m=new T.Matrix4(),q=new T.Quaternion(),e=new T.Euler();let r=7;const rn=()=>(r=(r*16807)%2147483647)/2147483647;
 for(let i=0;i<n;i++){const k=i%5,y=rn(),t=(rn()-.5)*.55*(1.25-y);let x,z;if(k<3){x=[-1.5,1.5,-4.1][k]+t;z=-d/2+.06;}else{x=(k===3?1.6:-1.8)+t;z=d/2-.06;}e.set(rn()*3,rn()*3,rn()*3);m.compose(V(x,.25+y*2.6,z),q.setFromEuler(e),V(1,.35,.9));lv.setMatrixAt(i,m);}g.add(lv);
 lamp(-1.6,h-.3,0,g,.85,12);lamp(2.4,h-.3,0,g,.7,10);},[],'Titanic Verandah Cafe Palm Court');
enrich('palm',(g,s)=>{crRevolve(g,s,4.5,0,.6,-1,0,'fumar',{tx:mahT,fl:rbtileT,c:0x5a2818});stCeil(g);rfTrim(g,s,9,3,7.6,{c:0xe9e4d2});});SETS.palm.spawn=[3.1,0,.6,PI/2];
enrich('fumar',(g,s)=>crRevolve(g,s,-7,0,-3.7,1,0,'palm',{tx:trellisT,fl:p3Chk,c:0x5a2818}));
/* ---- suíte de luxo do convés B: sala e passeio privativo ---- */
SETS.suite={n:'Suíte de luxo com passeio privativo (convés B)',ph:'Titanic B deck parlour suite private promenade',c:[0,1.2,1.6],r:11,spawn:[2.4,0,-1.2,PI/2+.5],surf:[[-3.4,3.4,-2.2,2.15,0],[-.4,.4,2,3.2,0],[-5.6,5.6,2.95,5.15,0]],build(g){const s=SETS.suite,L=[],h=2.65;s.doors=[];
 /* sala: painéis brancos com friso dourado, lareira elétrica, sofá, escrivaninha */
 crFlat(g,-3.75,3.75,-2.55,2.5,0,carpetP,1);crFlat(g,-3.75,3.75,-2.55,2.5,h,crM().ceil,-1);crSide(g,L,whiteT,CRW,-3.75,-2.55,3.75,-2.55,0,h,[0,1],[[6.3,.58]]);crSide(g,L,whiteT,CRW,-3.75,-2.55,-3.75,2.5,0,h,[1,0]);crSide(g,L,whiteT,CRW,3.75,-2.55,3.75,2.5,0,h,[-1,0]);
 [[-3.75,-.55],[.55,3.75]].forEach(q=>crSide(g,L,whiteT,CRW,q[0],2.5,q[1],2.5,0,h,[0,-1]));crWall(g,whiteT,-.55,2.5,.55,2.5,2.1,h-2.1,[0,-1]);
 [[-3,-1.6],[-1.55,-.2],[1.1,1.9]].forEach(q=>{const x=(q[0]+q[1])/2,W=q[1]-q[0];[[W,.03,x,2.15],[W,.03,x,.95]].forEach(b=>L.push([fnB(b[0],b[1],.02),0xc9a24a,b[2],b[3],-2.54]));[-1,1].forEach(k=>L.push([fnB(.03,1.2,.02),0xc9a24a,x+k*W/2,1.55,-2.54]));});
 firep(g,-3.55,0,PI/2,'eletrica','espelho');sofa(g,1.6,1.95,PI,0x7d3440,2);armch(g,-1.9,-1.25,.5,0x7d3440);armch(g,-1.9,1.25,PI-.5,0x7d3440);rtab(g,-.9,0,.45,MAHc);stab(g,3.3,-.2,.65,1.2,MAHc);chair(g,2.55,-.2,PI/2,0xa8566a);{const k=rfPut(g,rfDesk(),3.32,-.2,-PI/2);}palm(g,-3.05,-1.9);
 /* passeio privativo: 15 m no navio, aqui 12 m; meia-madeira de estilo Tudor do lado de dentro, janelas do costado do outro */
 const z0=2.6,z1=5.5,W=6,wh=0xf1ecdf,tb=0x4a2e18;crFlat(g,-W,W,z0,z1,0,linoT,1);crFlat(g,-W,W,z0,z1,h,crM().ceil,-1);const pl=km(wh);pc(g,bx(W-.55,h,.06),pl,-(W+.55)/2,h/2,z0);pc(g,bx(W-.55,h,.06),pl,(W+.55)/2,h/2,z0);pc(g,bx(1.1,h-2.1,.06),pl,0,(h+2.1)/2,z0);[-1,1].forEach(q=>pc(g,bx(.06,h,z1-z0),pl,q*W,h/2,(z0+z1)/2));pc(g,bx(W*2,h,.06),pl,0,h/2,z1);
 const B=(w_,h_,x,y,z)=>L.push([fnB(w_,h_,.03),tb,x,y,z]);[-1,1].forEach(q=>{for(let i=0;i<5;i++){const x=q*(.62+i*1.32);B(.12,h,x,h/2,z0+.04);if(i<4){L.push([fnB(.09,1.42,.028),tb,x+q*.66,.72,z0+.038,0,0,(i%2?1:-1)*q*.8]);}}[.1,1.25,2.2,h-.08].forEach(y=>B(W-.62,.11,q*(W+.62)/2,y,z0+.042));});B(1.36,.12,0,2.14,z0+.045);
 for(let i=0;i<7;i++){const x=-5.1+i*1.7;winSea(g,x,1.62,z1-.05,PI,1.05,1.1);B(.1,h,x+.85,h/2,z1-.045);}[.1,.92,h-.08].forEach(y=>B(W*2,.1,0,y,z1-.046));
 [[-4.4,3.35],[-2.7,3.35],[2.7,3.35],[4.4,3.35]].forEach(p=>armch(g,p[0],p[1],0,WICK));[-3.55,3.55].forEach(x=>rtab(g,x,3.4,.32,0xe9e4d6));[-5.5,5.5].forEach(x=>palm(g,x,3.1));
 stTulip(g,[[0,h-.02,-.2],[-3.4,h-.02,4],[3.4,h-.02,4]]);crLight(g,0,h-.55,-.2,.95,9);[-3.4,3.4].forEach(x=>crLight(g,x,h-.5,4.1,.7,9));addDoor(g,s,2.55,0,-2.55,0,1,'corredor');rfAdd(g,L,crM().wd);}};
/* ---- cozinha da 1ª e da 2ª classes (D) ---- */
const p3Til=ctex(128,128,(c,w)=>{for(let i=0;i<4;i++)for(let j=0;j<4;j++){const v=172+((i*5+j*3)%4)*5;c.fillStyle='rgb('+v+','+(v-5)+','+(v-16)+')';c.fillRect(i*w/4,j*w/4,w/4,w/4);}c.strokeStyle='#8d897c';c.lineWidth=2;for(let i=0;i<=4;i++){c.beginPath();c.moveTo(i*w/4,0);c.lineTo(i*w/4,w);c.moveTo(0,i*w/4);c.lineTo(w,i*w/4);c.stroke();}});
mkRoom('cozinha','Cozinha da 1ª e da 2ª classes (convés D)',15,2.7,9.5,bhSteelT,p3Til,(g,w,d,h)=>{const L=[],ir=0x2c2e31,st=0x8d9296,br=0xb8924a,cu=0xb4653a,wd=0x9a7447,wt=0xe9e6dc;
 /* dois fogões compridos a carvão, com fornos dos dois lados, chapa, trilhos e coifa */
 [-1.7,1.7].forEach(z=>{L.push([fnB(6.4,.8,1.25),ir,-.6,.44,z],[fnB(6.5,.05,1.35),st,-.6,.87,z],[fnB(6.6,.035,.035),br,-.6,.82,z-.74],[fnB(6.6,.035,.035),br,-.6,.82,z+.74]);for(let i=0;i<7;i++)[-1,1].forEach(q=>{const x=-3.3+i*.9;L.push([fnB(.78,.5,.03),0x3b3e42,x,.42,z+q*.635],[fnB(.5,.02,.03),br,x,.58,z+q*.665]);});
  L.push([fnB(6.2,.3,1.15),0xb9bdbd,-.6,2.28,z],[fnB(5.6,.28,.6),0xb9bdbd,-.6,2.56,z]);
  for(let i=0;i<9;i++){const x=-3.4+i*.7,q=i%2?.28:-.3,r=.11+.05*((i*7)%3)/2,H=.12+.07*((i*5)%4)/3;L.push([fnC(r,r,H,18),i%3?cu:st,x,.895+H/2,z+q],[fnB(.24,.02,.03),i%3?0x7a4526:st,x+r+.1,.9+H*.75,z+q],[fnC(r+.008,r+.008,.012,18),fnDark(i%3?cu:st,.7),x,.9+H,z+q]);}});
 /* bancadas de madeira, cepo do açougueiro, pias e caldeirões a vapor */
 L.push([fnB(5.5,.07,.85),wd,-3.4,.88,-d/2+.5],[fnB(5.4,.04,.8),wt,-3.4,.3,-d/2+.5],[fnB(4.2,.07,.85),wd,4.2,.88,d/2-.5],[fnB(4.1,.04,.8),wt,4.2,.3,d/2-.5]);[[-6,-1],[-3.4,-1],[-.8,-1],[2.2,1],[4.2,1],[6.2,1]].forEach(q=>[-.32,.32].forEach(e=>L.push([fnB(.07,.86,.07),wt,q[0],.43,q[1]*(d/2-.5)+e])));
 L.push([fnC(.38,.4,.8,20),wd,4.6,.4,-2.9],[fnB(.24,.012,.09),st,4.6,.81,-2.9,0,.5],[fnB(.13,.02,.025),0x3a2113,4.78,.815,-3,0,.5]);
 [3.4,4.5,5.6].forEach(x=>{L.push([fnC(.42,.3,.75,22),cu,x-6.9,.75,d/2-.62],[fnC(.44,.44,.04,22),st,x-6.9,1.14,d/2-.62],[new T.SphereGeometry(.42,18,8,0,PI*2,0,PI/2),st,x-6.9,1.15,d/2-.62],[fnC(.025,.025,1.2,8),br,x-6.9,2,d/2-.2]);});
 for(let i=0;i<11;i++)L.push([fnC(.13,.13,.012+.05*(i%3),18),wt,-5.6+i*.42,.93+.02*(i%3),-d/2+.42+(i%2)*.2]);for(let i=0;i<6;i++)L.push([new T.SphereGeometry(.07,10,6),0xb98146,2.7+i*.3,.965,d/2-.5+(i%2)*.16]);
 /* prateleira de panelas de cobre na antepara */L.push([fnB(5.4,.03,.3),wd,-3.4,1.75,-d/2+.17]);for(let i=0;i<9;i++){const r=.09+.012*i;L.push([fnC(r,r,r*1.2,18),cu,-5.8+i*.6,1.77+r*.6,-d/2+.18]);}
 /* máquinas elétricas e forno do padeiro */L.push([fnB(1.6,1.9,1),0xc9c2b2,w/2-.62,.95,-2.1],[fnB(.03,.42,.7),ir,w/2-1.44,1.25,-2.1],[fnB(.03,.42,.7),ir,w/2-1.44,.65,-2.1],[fnB(.03,.03,.5),br,w/2-1.47,1.42,-2.1],[fnB(.03,.03,.5),br,w/2-1.47,.82,-2.1]);
 for(let x=-6.8;x<7.4;x+=1.25)L.push([fnB(.09,.1,d),0xdcd8cc,x,h-.05,0]);rfAdd(g,L,p3Mat());[[-4,0],[0,0],[4,0]].forEach(p=>lampCage(p[0],h-.1,p[1],g,.85,11));
 (SETS.cozinha.surf.blk=[]).push([-3.95,2.75,-2.45,-.95],[-3.95,2.75,.95,2.45],[-6.3,-.5,-4.75,-3.7],[1.9,6.5,3.7,4.75],[4.1,5.1,-3.4,-2.4],[-4.1,-.7,3.6,4.75],[5.8,7.5,-2.75,-1.45]);},[['W',0,'jantar'],['E',0,'jantar_2']],'Titanic galley kitchen');
/* ---- espaço aberto da 3ª classe (D, vante) ---- */
mkRoom('aberto3','Espaço aberto da 3ª classe (convés D, vante)',15,2.6,12,pine3T,linoT,(g,w,d,h)=>{const L=[],pt=0xe6e2d6;[-1,1].forEach(q=>{[-4.6,0,4.6].forEach(x=>bench(g,x,q*(d/2-.4),3,q<0?0:PI));});[[-2.6,-2.4],[2.6,-2.4]].forEach(p=>bench(g,p[0],p[1],1.9,0));stab(g,5.6,-3.4,1.5,.7,0x9a6a3a);bench(g,5.6,-4.05,1.5,0);
 [-5,0,5].forEach(x=>[-2.9,2.9].forEach(z=>L.push([fnC(.075,.085,h,14),pt,x,h/2,z],[fnC(.13,.15,.05,14),pt,x,.025,z],[fnC(.15,.1,.09,14),pt,x,h-.16,z])));for(let x=-w/2+.6;x<w/2;x+=1.2)L.push([fnB(.1,.14,d),0xe9e6db,x,h-.07,0]);
 [[-d/2+.14,.05,0xe8e4da],[-d/2+.3,.034,0xb98a55],[d/2-.14,.05,0xe8e4da]].forEach(q=>L.push([new T.CylinderGeometry(q[1],q[1],w-.1,10),q[2],0,h-.21,q[0],0,0,PI/2]));
 /* bagagem de mão; o violino e a sanfona dos passageiros estão em m3r_terceira.js */
 p3Bag(L,6.7,2.2,PI/2,.85,.5,.45,0x5a4028);p3Bag(L,6.72,2.2,PI/2,.6,.36,.2,0x7a5230,.5);p3Bag(L,6.75,3.3,PI/2,.7,.42,.26,0x3d4a3a);p3Bag(L,-6.9,-3.6,PI/2,.66,.4,.24,0x6b4426);
 rfAdd(g,L,p3Mat());[[-4.6,0],[0,0],[4.6,0]].forEach(p=>lampCage(p[0],h-.14,p[1],g,.85,12));SETS.aberto3.surf.blk=[-5,0,5].flatMap(x=>[-2.9,2.9].map(z=>[x-.22,x+.22,z-.22,z+.22]));},[],'Titanic third class open space');
enrich('aberto3',(g,s)=>{crPass(g,s,-7.5,0,0,1,0,'travF',{w:1.3,h:2.1,tx:pine3T,fl:linoT,st:-1});});SETS.aberto3.spawn=[-6,0,0,-PI/2];
/* ---- cabine de oficial (convés dos Botes): cama de mogno com gavetas, sofá, lavatório e escrivaninha ---- */
mkRoom('oficial','Cabine de oficial (convés dos Botes)',3.4,2.3,2.8,whiteT,linoT,(g,w,d,h)=>{const L=[],m=0x5e2a18;L.push([fnB(.86,.52,1.95),m,-1.25,.26,-.38],[fnPad(.8,.16,1.88,.03),0xf2efe6,-1.25,.6,-.38],[fnPad(.5,.1,.34,.04),0xffffff,-1.25,.72,-1.1],[fnB(.82,.03,1.2),0x24395a,-1.25,.69,.0],[fnB(.03,.34,1.95),m,-.83,.6,-.38],[fnB(.86,.75,.05),m,-1.25,.4,.62]);[-.8,.05].forEach(z=>L.push([fnB(.02,.3,.8),fnDark(m,1.2),-.81,.24,z],[new T.SphereGeometry(.015,8,6),0xc9a24a,-.795,.24,z]));
 /* quepe, sextante na caixa e livros */L.push([fnC(.13,.12,.05,18),0x141821,.52,.83,-1.14],[fnC(.15,.13,.03,18),0x141821,.52,.87,-1.14],[fnB(.16,.012,.1),0x0c0d10,.52,.81,-1.0,.25],[fnB(.26,.14,.26),m,1.05,.861,-1.16],[fnB(.03,.025,.012),0xc9a24a,1.05,.88,-1.025]);
 for(let i=0;i<6;i++)L.push([fnB(.035,.2-.02*(i%3),.15),[0x5a1f22,0x24395a,0x2f4a3a,0x6b4a2a][i%4],.3+i*.042,1.52,-1.3]);L.push([fnB(.7,.025,.18),m,.5,1.41,-1.3]);rfAdd(g,L,fnMat());stab(g,.75,-1.05,1.15,.55,MAHc);chair(g,.75,-.45,PI,0x24472f);sofa(g,.75,1.02,PI,0x24472f,1.5);
 lamp(.2,h-.25,0,g,.75,8);},[],'Titanic officers quarters cabin');
enrich('oficial',(g,s)=>{addDoor(g,s,1.7,0,.1,-1,0,'w:ponte:ofic');rfTrim(g,s,3.4,2.3,2.8);stCeil(g);rfPut(g,rfWash(.55,.42),-.45,-1.18);});SETS.oficial.spawn=[1.1,0,.1,PI/2];
/* ---- correio (G) ---- */
mkRoom('correio','Agência dos correios (convés G)',9,2.5,7,bhSteelT,pineT,(g,w,d,h)=>{const L=[],wd=0x9a7447,dk=0x5f4326,sk=0xb7a47c;
 /* escaninhos de triagem em duas paredes, com cartas */const rack=(x,z,ry,n,m)=>{const a=(px,py,pz,W,H,D,c)=>{const q=Math.cos(ry),r=Math.sin(ry);L.push([fnB(W,H,D),c,x+px*q+pz*r,py,z-px*r+pz*q,0,ry,0]);},cw=.26,W=n*cw;a(0,1.5,-.13,W+.06,m*.2+.06,.02,dk);for(let i=0;i<=n;i++)a(-W/2+i*cw,1.5,0,.018,m*.2,.26,wd);for(let j=0;j<=m;j++)a(0,1.5-m*.1+j*.2,0,W+.04,.018,.27,wd);
  for(let i=0;i<n;i++)for(let j=0;j<m;j++){const k=(i*7+j*13)%5;if(k)a(-W/2+(i+.5)*cw+((k%3)-1)*.02,1.5-m*.1+j*.2+.012+k*.011,.0,.17,k*.022,.2,[0xefe7d2,0xe3d8bd,0xf4efe2][k%3]);}a(0,.82,.2,W+.1,.05,.72,wd);[-1,1].forEach(q=>[-.05,.48].forEach(e=>a(q*(W/2-.05),.4,e,.07,.8,.07,dk)));};
 rack(-1.2,-d/2+.2,0,14,6);rack(-w/2+.2,.9,PI/2,11,6);
 /* mesa de triagem, malas postais de lona e carrinho */stab(g,1.2,.4,2.4,1,0x9a7447);for(let i=0;i<9;i++)L.push([fnB(.2,.02+.02*(i%3),.13),[0xefe7d2,0xdfd3b4,0xf4efe2][i%3],.3+i*.21,.79,.2+(i%3)*.2,0,i*.5]);
 [[3.6,-2.6,0],[3.1,-2.9,.6],[3.9,-1.9,1.2],[3.7,2.6,.3],[3.1,2.9,1],[2.4,2.8,.2],[3.8,1.8,.8],[2.9,2.2,.5]].forEach((p,i)=>{const H=.62+.12*(i%3);L.push([new T.LatheGeometry([[0,0],[.22,.01],[.27,.12],[.28,H*.55],[.2,H*.86],[.07,H*.93],[.11,H],[0,H]].map(q=>new T.Vector2(q[0],q[1])),12),i%3?sk:0x9c8b64,p[0],0,p[1],0,p[2]],[fnC(.075,.075,.03,10),0x5a4326,p[0],H*.93,p[1]]);});
 for(let x=-4;x<4.5;x+=1)L.push([fnB(.09,.12,d),0xdcd8cc,x,h-.06,0]);/* balança de latão */L.push([fnB(.3,.05,.16),0x2a1a10,2.1,.81,.6],[fnC(.012,.012,.28,8),0xc9a24a,2.1,.96,.6]);
 rfAdd(g,L,p3Mat());lampCage(-2,h-.12,0,g,.85,10);lampCage(2.2,h-.12,0,g,.85,10);SETS.correio.surf.blk=[[-3.2,.8,-3.5,-2.2],[-4.5,-3.2,-.8,2.6],[2.6,4.5,-3.5,-1.5],[2.1,4.5,1.5,3.5]];},[],'Titanic mail room postal clerks');SETS.correio.spawn=[3.4,0,0,PI/2];
/* ---- câmaras frigoríficas (orlop, ré) ---- */
mkRoom('frig','Câmaras frigoríficas (porão, ré)',9,2.3,6,bhSteelT,p3Til,(g,w,d,h)=>{const L=[],wh=0xdfe6e6,wd=0xa98a5e;/* serpentinas de salmoura no teto e nas paredes */for(let i=0;i<9;i++)L.push([new T.CylinderGeometry(.026,.026,w-.2,8),wh,0,h-.14,-d/2+.5+i*.62,0,0,PI/2]);for(let i=0;i<6;i++)L.push([new T.CylinderGeometry(.026,.026,w-.2,8),wh,0,.5+i*.24,-d/2+.08,0,0,PI/2]);
 /* trilho com ganchos e quartos de carne embalados em musselina */[-.6,.6].forEach(z=>{L.push([fnB(5.4,.05,.04),0x5a5e60,-1.4,h-.26,z]);for(let i=0;i<8;i++){const x=-3.8+i*.68;L.push([fnC(.008,.008,.16,6),0x8d9296,x,h-.36,z],[new T.LatheGeometry([[0,0],[.09,.03],[.15,.22],[.14,.5],[.08,.78],[.03,.9],[0,.92]].map(q=>new T.Vector2(q[0],q[1])),10),i%3?0xd8c9b4:0xb98a78,x,h-1.36,z]);}});
 /* prateleiras com caixotes de fruta e engradados */[.35,1.05,1.7].forEach(y=>L.push([fnB(.7,.05,4.6),wd,w/2-.4,y,0]));for(let j=0;j<3;j++)for(let i=0;i<6;i++){const y=[.375,1.075,1.725][j],z=-1.95+i*.78;L.push([fnB(.5,.24,.6),fnDark(wd,.8+.1*((i+j)%3)),w/2-.4,y+.12,z]);if(j<2)for(let k=0;k<6;k++)L.push([new T.SphereGeometry(.05,8,6),[0xc98a2a,0x8fae3f,0xb03a2a][(i+j)%3],w/2-.55+(k%3)*.13,y+.26,z-.12+((k/3)|0)*.2]);}
 [[2.2,-2.3],[1.4,-2.4],[2.1,2.3]].forEach((p,i)=>L.push([fnC(.26,.26,.7,16),0x8a6238,p[0],.35,p[1]],[fnC(.275,.275,.04,16),0x3a3d40,p[0],.18,p[1]],[fnC(.275,.275,.04,16),0x3a3d40,p[0],.54,p[1]]));rfAdd(g,L,p3Mat());lampCage(-1.5,h-.2,0,g,.75,9);lampCage(2.6,h-.2,0,g,.7,8);SETS.frig.surf.blk=[[3.6,4.5,-2.5,2.5],[1,2.6,-3,-1.9],[1.7,2.5,1.9,3]];},[],'Titanic refrigerated stores');SETS.frig.spawn=[2.6,0,0,PI/2];
/* ---- dínamos principais: quatro conjuntos de 400 kW, máquina vertical de três cilindros acoplada direto ao dínamo ---- */
mkRoom('dinamos','Sala dos dínamos principais (a ré da turbina)',15,6.2,12,bhSteelT,plateT,(g,w,d,h)=>{const L=[],gr=0x4d5b4e,st=0xa9adae,ir=0x2b2d30,br=0xb8924a,cu=0xa85a32,wt=0xd9d8d0;
 [[-3.6,-2.9],[3.6,-2.9],[-3.6,2.9],[3.6,2.9]].forEach(p=>{const [x,z]=p,B=(W,H,D,c,dx,y,dz,...r)=>L.push([fnB(W,H,D),c,x+dx,y,z+dz,...r]),C=(r0,r1,H,c,dx,y,dz,...r)=>L.push([new T.CylinderGeometry(r0,r1,H,24),c,x+dx,y,z+dz,...r]);
  B(5.2,.28,1.7,ir,0,.14,0);/* máquina: cárter, colunas, cilindros, válvulas */B(2.5,.75,1.2,gr,-1.15,.65,0);[-.8,0,.8].forEach((k,i)=>{const r=[.27,.36,.36][i];C(r,r,.75,gr,-1.15+k,2.35,0);C(r+.03,r+.03,.06,st,-1.15+k,2.74,0);C(r+.03,r+.03,.06,st,-1.15+k,1.98,0);C(.035,.035,.55,st,-1.15+k,1.68,0);[-1,1].forEach(q=>B(.12,1.05,.1,gr,-1.15+k,1.5,q*.38,q*-.12));C(.11,.11,.6,gr,-1.15+k,2.38,.42);for(let b=0;b<8;b++)C(.018,.018,.04,ir,-1.15+k+Math.cos(b*PI/4)*(r-.05),2.79,Math.sin(b*PI/4)*(r-.05));});
  B(2.7,.05,.03,br,-1.15,1.9,.82);[-2.45,-1.15,.15].forEach(k=>C(.02,.02,1.6,br,k,1.1,.82));C(.09,.09,2.3,wt,-1.15,3.0,-.3,0,0,PI/2);C(.09,.09,3.2,wt,-2.25,4.6,-.3);
  /* volante e dínamo de campo circular, com comutador e escovas */C(.72,.72,.16,st,.42,1.12,0,0,0,PI/2);L.push([new T.TorusGeometry(.82,.16,12,36),gr,x+1.35,1.12,z,0,PI/2,0]);C(.98,.98,.36,gr,1.35,1.12,0,0,0,PI/2);C(.5,.5,.6,cu,1.5,1.12,0,0,0,PI/2);C(.3,.3,.42,cu,1.98,1.12,0,0,0,PI/2);C(.07,.07,3.2,st,1,1.12,0,0,0,PI/2);for(let b=0;b<8;b++)B(.1,.07,.05,ir,2.0,1.12+Math.sin(b*PI/4)*.35,Math.cos(b*PI/4)*.35);B(.4,.9,.6,gr,2.35,.6,0);B(.7,.3,1.1,gr,1.35,.36,0);});
 /* quadro de distribuição de ardósia preta com medidores, chaves de faca e barramentos */const X=-w/2+.42;L.push([fnB(.06,2,5.6),0x1c1d21,X,1.55,0],[fnB(.08,.08,5.7),ir,X,.52,0],[fnB(.08,.08,5.7),ir,X,2.58,0]);for(let i=0;i<8;i++){const z=-2.45+i*.7;L.push([new T.CylinderGeometry(.13,.13,.05,22),br,X+.05,2.2,z,0,0,PI/2],[new T.CylinderGeometry(.112,.112,.056,22),0xf4f1e6,X+.05,2.2,z,0,0,PI/2]);[-.12,.12].forEach(e=>L.push([fnB(.05,.32,.03),cu,X+.06,1.45,z+e],[fnB(.05,.03,.06),cu,X+.05,1.26,z+e]));}[1.0,1.08].forEach(y=>L.push([fnB(.03,.04,5.4),cu,X+.05,y,0]));
 for(let x=-7;x<7.4;x+=1.4)L.push([fnB(.12,.2,d),0xc9c6ba,x,h-.1,0]);rfAdd(g,L,p3Mat());[[-3.6,0],[3.6,0]].forEach(p=>lampCage(p[0],h-1.24,p[1],g,1.25,17));lampCage(-6.45,2.84,0,g,.7,8);
 SETS.dinamos.surf.blk=[[-3.6,-2.9],[3.6,-2.9],[-3.6,2.9],[3.6,2.9]].map(p=>[p[0]-2.8,p[0]+2.8,p[1]-1.05,p[1]+1.05,-.7,1.6]).concat([[-7.5,-6.7,-3,3,-.7,1.6]]);SETS.dinamos.surf.push([-7.3,-6.5,-5.5,5.5,3.06]);},[],'Titanic electric engine room dynamo');SETS.dinamos.spawn=[5.4,0,0,PI/2];
enrich('dinamos',(g,s)=>{const L=[];/* passarela de ferro e escada de mão que sobe pela saída de emergência citada no relatório */L.push([fnB(.05,6.1,.05),0x8d9296,7.2,3.05,-.28],[fnB(.05,6.1,.05),0x8d9296,7.2,3.05,.28]);for(let i=0;i<19;i++)L.push([fnC(.014,.014,.56,8),0x8d9296,7.2,.3+i*.31,0,PI/2]);rfAdd(g,L,p3Mat());});
['corr2','corr3','corr3v','escAr2','fumar2','palm','suite','cozinha','aberto3','oficial','correio','frig','dinamos'].forEach((id,i)=>{SETS[id].O=V(-400+(i%7)*160,-2200-((i/7)|0)*200,0);});
Object.assign(DLBL,{corr2:'Corredor da 2ª classe',corr3:'Corredor da 3ª classe',corr3v:'Corredor da 3ª classe',escAr2:'Escadaria de ré da 2ª classe',fumar2:'Sala de fumar da 2ª classe',palm:'Verandah Café',suite:'Suíte com passeio privativo',cozinha:'Cozinha',aberto3:'Espaço aberto da 3ª classe',oficial:'Cabine de oficial',jantar_2:'Salão de jantar da 2ª classe','w:ponte:ofic':'Corredor dos oficiais','w:ponte:ofc':'Corredor dos oficiais'});
/* ---- porão postal e de bagagens (orlop) ---- */
mkRoom('malas','Porão postal e de bagagens',10,2.5,7,bhSteelT,plateT,(g,w,d,h)=>{const L=[],C=[0x5a4028,0x3d4a3a,0x7a5230,0x4a2a22,0x2f3a4a,0x6b4426];/* baús empilhados nas duas laterais, presos por ripas */
 [-1,1].forEach(q=>{let n=q>0?3:0;for(let i=0;i<7;i++){const x=-4.1+i*1.15,W=.95-.12*(n%3),D=.55,H1=.5+.05*(n%2);p3Bag(L,x,q*(d/2-.45),0,W,H1,D,C[n%6]);p3Bag(L,x+.04*(n%3-1),q*(d/2-.45),.06*(n%3-1),W*.85,.4,D*.9,C[(n+2)%6],H1);if(n%2)p3Bag(L,x,q*(d/2-.45),-.08,W*.7,.22,D*.75,C[(n+4)%6],H1+.4);n++;}
  [.45,1.1].forEach(y=>L.push([fnB(8.2,.09,.03),0x9a7447,-.65,y,q*(d/2-.86)]));for(let i=0;i<5;i++)L.push([fnB(.07,1.35,.07),0x7a5a36,-4.7+i*2.03,.67,q*(d/2-.82)]);});
 for(let i=0;i<9;i++){const x=3.7+(i%2)*.65,z=-1.6+((i/2)|0)*.8,H=.66+.1*(i%3);L.push([new T.LatheGeometry([[0,0],[.24,.01],[.29,.12],[.3,H*.55],[.2,H*.86],[.07,H*.93],[.11,H],[0,H]].map(q=>new T.Vector2(q[0],q[1])),12),i%3?0xb7a47c:0x9c8b64,x,0,z,.08*(i%3-1),i,0],[fnC(.075,.075,.03,10),0x5a4326,x,H*.93,z]);}
 for(let x=-4.5;x<5;x+=1)L.push([fnB(.1,.14,d),0xdcd8cc,x,h-.07,0]);[-1.6,1.6].forEach(x=>L.push([fnC(.08,.08,h,14),0xe6e2d6,x,h/2,0]));rfAdd(g,L,p3Mat());lampCage(-2.6,h-.14,0,g,.8,10);lampCage(2.2,h-.14,0,g,.8,10);SETS.malas.surf.blk=[[-5,3.4,-3.5,-2.55],[-5,3.4,2.55,3.5],[3.3,5,-2,2],[-1.75,-1.45,-.15,.15],[1.45,1.75,-.15,.15]];},[],'Titanic baggage mail hold');SETS.malas.spawn=[2.7,0,.8,PI/2];SETS.malas.O=V(-400,-2600,0);
/* aposentos do comandante e Marconi: visitados no próprio lugar, na casa dos oficiais, com as portas e o corredor de lá */
if(GL)SETS.capitao.ship=SETS.radio.ship=true;
