/* ================= AMBIENTE MONTADO POR PLANTA =================
   Uma sala de vários conveses descrita por retângulos em metros do navio (x para a proa, z para boreste), já nas medidas dos vizinhos: cada porta nasce no ponto exato da porta do outro lado.
   As paredes, o piso e o forro saem do contorno da união dos retângulos; os poços das escadas ficam abertos nos dois conveses.
   P: o:[x,z] origem; N: andares {y, h, R:[[x0,x1,z0,z1]], fl, tx, D:[{x,z,n,t,p (opções de crPass) ou nada (porta)}], S:[retângulos em que se anda]};
      E: lances {de, para, x0 (embaixo), x1 (em cima), z0, z1}, sempre subindo para a proa; A: arestas sem parede [andar,x0,z0,x1,z1] */
function crPlanta(id,name,ph,P,o){const [ox,oz]=P.o,NV=P.N,EE=P.E,n=14,s=SETS[id]={n:name,ph,c:P.c,r:P.r,spawn:o.spawn,surf:[]},eq=(a,b)=>Math.abs(a-b)<.001,tc=o.tc||SCK;
 const malha=(k)=>{const N=NV[k],W=EE.filter(e=>e.para===k).map(e=>[e.x0,e.x1,e.z0,e.z1]),U=EE.filter(e=>e.de===k).map(e=>[e.x0,e.x1,e.z0,e.z1]),T_=N.R.concat(W),u=(i,j)=>[...new Set(T_.concat(U).flatMap(r=>[r[i],r[j]]))].sort((a,b)=>a-b),xs=u(0,1),zs=u(2,3),em=(L,x,z)=>L.some(r=>x>r[0]&&x<r[1]&&z>r[2]&&z<r[3]);
  const dentro=(i,j)=>{if(i<0||j<0||i>xs.length-2||j>zs.length-2)return 0;const x=(xs[i]+xs[i+1])/2,z=(zs[j]+zs[j+1])/2;return em(W,x,z)?2:em(N.R,x,z)?1:0;};return{xs,zs,dentro,W};};
 s.build=g=>{s.doors=[];const L=[],GR=[];
  NV.forEach((N,k)=>{const {xs,zs,dentro}=malha(k),pl=(m,y,up)=>{const V_=[],U_=[],I=[];for(let i=0;i<xs.length-1;i++)for(let j=0;j<zs.length-1;j++){if(dentro(i,j)!==1&&!(up<0&&dentro(i,j)===2))continue;const b=V_.length/3;[[xs[i],zs[j]],[xs[i+1],zs[j]],[xs[i+1],zs[j+1]],[xs[i],zs[j+1]]].forEach(q=>{V_.push(q[0]-ox,y,q[1]-oz);U_.push(q[0]/.8,-q[1]/.8);});up>0?I.push(b,b+2,b+1,b,b+3,b+2):I.push(b,b+1,b+2,b,b+2,b+3);}
    const G_=new T.BufferGeometry();G_.setAttribute('position',new T.Float32BufferAttribute(V_,3));G_.setAttribute('uv',new T.Float32BufferAttribute(U_,2));G_.setIndex(I);G_.computeVertexNormals();g.add(new T.Mesh(G_,m.isMaterial?m:mT(m,1,1)));};
   pl(N.fl,N.y,1);pl(crM().ceil,N.y+N.h,-1);
   /* contorno: arestas seguidas viram uma parede só */const ar=[];[0,1].forEach(ax=>{const A=ax?zs:xs,B=ax?xs:zs;for(let j=0;j<=B.length-1;j++)[1,-1].forEach(sn=>{let ini=null;for(let i=0;i<=A.length-1;i++){const c=i<A.length-1&&(ax?(dentro(sn>0?j:j-1,i)&&!dentro(sn>0?j-1:j,i)):(dentro(i,sn>0?j:j-1)&&!dentro(i,sn>0?j-1:j)));if(c&&ini===null)ini=A[i];if(!c&&ini!==null){ar.push(ax?{x0:B[j],x1:B[j],z0:ini,z1:A[i],n:[sn,0]}:{x0:ini,x1:A[i],z0:B[j],z1:B[j],n:[0,sn]});ini=null;}}});});
   const ab=(P.A||[]).filter(a=>a[0]===k);ar.forEach(a=>{const v=a.n[0]!==0;let T_=[[v?a.z0:a.x0,v?a.z1:a.x1]];/* trecho aberto para o lance */ab.forEach(q=>{if(v?!(eq(q[1],a.x0)&&eq(q[3],a.x0)):!(eq(q[2],a.z0)&&eq(q[4],a.z0)))return;const p=v?q[2]:q[1],r=v?q[4]:q[3];T_=T_.flatMap(t=>[[t[0],Math.min(t[1],p)],[Math.max(t[0],r),t[1]]]).filter(t=>t[1]-t[0]>.01);});
    T_.forEach(t=>{const x0=v?a.x0:t[0],z0=v?t[0]:a.z0,x1=v?a.x0:t[1],z1=v?t[1]:a.z0,dd=(N.D||[]).filter(d=>eq(d.n[0],a.n[0])&&eq(d.n[1],a.n[1])&&(v?eq(d.x,x0)&&d.z>z0&&d.z<z1:eq(d.z,z0)&&d.x>x0&&d.x<x1)).map(d=>[(v?d.z-z0:d.x-x0),d.p?(d.p.w||1.3)/2+.05:.6]),w=t[1]-t[0];
     crSide(g,L,N.tx,tc,x0-ox,z0-oz,x1-ox,z1-oz,N.y,N.h,a.n,dd);
     /* lambri baixo de carvalho com friso, interrompido nas portas */if(o.dado){const r=Math.atan2(a.n[0],a.n[1]),at=(u,off,y,ge,c)=>{const X=(v?x0:x0+u)-ox+a.n[0]*off,Z=(v?z0+u:z0)-oz+a.n[1]*off;L.push([ge,c,X,N.y+y,Z,0,r,0]);};let u=0;dd.slice().sort((p,q)=>p[0]-q[0]).concat([[w+.12,0]]).forEach(q=>{const b=Math.min(w,q[0]-q[1]-.1),l=b-u;if(l>.1)at(u+l/2,.025,1.02,fnB(l,.05,.05),SCK);if(l>.45){const m=Math.max(1,Math.round(l/.8)),e=l/m;for(let i=0;i<m;i++){at(u+e*(i+.5),.008,.53,fnB(e,.92,.012),SCD);at(u+e*(i+.5),.012,.54,fnB(e-.18,.76,.02),SCP);}}u=q[0]+q[1]+.1;});}});});
   (N.L||[]).forEach(q=>{stTulip(g,[[q[0]-ox,N.y+N.h-.02,q[1]-oz]]);if(q[2])crLight(g,q[0]-ox,N.y+N.h-.5,q[1]-oz,q[3]||.7,q[2]);});});
  EE.forEach(e=>{const A=NV[e.de],B=NV[e.para],xa=e.x0-ox,xb=e.x1-ox,z0=e.z0-oz,z1=e.z1-oz,H=B.y-A.y,m=e.gu==='N'?-1:1,zg=m>0?z1:z0;/* poço entre paredes no convés de baixo */
   [[z0,1],[z1,-1]].forEach(([z,q])=>crWall(g,A.tx,xa,z,xb,z,A.y,H,[0,q]));L.push([fnB(.05,H-A.h+.02,z1-z0),tc,xa-.02,A.y+A.h+(H-A.h)/2-.01,(z0+z1)/2]);
   crFlight(L,xa,A.y,xb,B.y,(z0+z1)/2,z1-z0-.06,n,{c:SCK,r:SCD,str:SCD,nose:0xb8924a});
   /* corrimão nas duas paredes do lance */[[z0+.075,z0+.035],[z1-.075,z1-.035]].forEach(([zr,zs])=>{L.push([hrGeo(V(xa,A.y+.93,zr),V(xb,B.y+.93,zr),'b'),SCK]);[.08,.36,.64,.92].forEach(t=>L.push([fnC(.009,.009,.07,8),0xb8924a,xa+(xb-xa)*t,A.y+H*t+.885,zs,PI/2-.5]));});
   /* parede de fora do lance, quando do lado há piso */if(e.pf)crWall(g,A.tx,xa,e.pf>0?z1:z0,xb,e.pf>0?z1:z0,A.y,A.h,[0,e.pf]);/* lance em cima de lance: o poço de baixo fica fechado pelas paredes do de cima */if(e.sg)return;/* guarda-corpo do poço no convés de cima: lado aberto e ponta de ré */const zc=zg+m*.05,zp=m>0?z0:z1,xc=xa-.05;L.push([hrGeo(V(xc,B.y+.955,zc),V(xb,B.y+.955,zc),'b'),SCK],[hrGeo(V(xc,B.y+.955,zp),V(xc,B.y+.955,zc),'b'),SCK]);GR.push([xc,B.y,zc,xb,B.y,zc],[xc,B.y,zp,xc,B.y,zc]);[[xc,zc],[xb,zc]].forEach(q=>newelL(L,q[0],B.y,q[1],SCK,1.08));
   /* espessura do piso em volta do poço */L.push([fnB(xb-xa,.135,.05),tc,(xa+xb)/2,B.y-.0725,zg+m*.03]);
  });
  NV.forEach(N=>(N.D||[]).forEach(d=>d.p?crPass(g,s,d.x-ox,N.y,d.z-oz,d.n[0],d.n[1],d.t,d.p):addDoor(g,s,d.x-ox,N.y,d.z-oz,d.n[0],d.n[1],d.t)));
  grilleRun(g,GR,grilleMat(),.05,.93);hrIron(g,GR,.05,.915,1);rfAdd(g,L,crM().ok);if(o.mais)o.mais(g,s,(x,z)=>[x-ox,z-oz]);};
 /* o piso em que se anda existe antes da montagem; os lances também */NV.forEach(N=>N.S.forEach(r=>s.surf.push([r[0]-ox,r[1]-ox,r[2]-oz,r[3]-oz,N.y])));EE.forEach(e=>{const A=NV[e.de],B=NV[e.para];s.surf.push(Object.assign([e.x0-ox,e.x1-ox,e.z0-oz+.27,e.z1-oz-.27,crStep(e.x0-ox,A.y,e.x1-ox,B.y,n)],{up:1}));});
 return s;}
/* ---- escada da 1ª classe abaixo da recepção (conveses D, E e F) ----
   Plantas dos conveses D e E da revista The Shipbuilder, 1911 (Plates 4c e 4d), só consultadas. Delas vêm: no D, o espaço da recepção que continua por trás da escadaria até a passagem de vante;
   no E, os lances junto dos elevadores e a travessa que liga a Scotland Road ao corredor de boreste. Na planta o lance que vem do D fica a bombordo, por baixo da Grande Escadaria; aqui ele desce a boreste
   dos elevadores, porque a sala de recepção do museu encosta na parede do poço e não deixa altura livre por baixo do patamar. No F, a planta traz a passagem que sai do pé da escada; o traçado dela
   até os banhos turcos e a piscina, as medidas e o acabamento são reconstrução. */
const EFP={o:[37,4],c:[0,2.4,1.5],r:15,
 N:[{y:0,h:2.48,R:[[32.3,33.6,1.5,2.75],[32.3,33.9,2.75,12.8],[27.7,32.3,10.75,12.8],[33.9,34.9,10.75,12.8],[27.7,29.15,9.2,10.75]],
   D:[{x:32.95,z:1.5,n:[0,1],t:'banEl',p:{w:1.1,h:2.1}},{x:27.7,z:9.9,n:[1,0],t:'turco'},{x:34.9,z:12.1,n:[-1,0],t:'piscina'}],
   S:[[32.57,33.62,1.8,3.2],[32.57,33.63,2.9,12.5],[28,34.6,11.05,12.5],[28,28.88,9.5,11.5]],L:[[33.1,4.2,7,.55],[33.1,8.4,7,.55],[30.4,11.8,8,.6]]},
  {y:2.6,h:2.58,R:[[30.9,39.8,1.5,5],[39.8,42.5,3.55,4.85],[37.4,39.2,-3,1.5]],
   D:[{x:38.3,z:-3,n:[0,1],t:'tripulacao'},{x:32,z:5,n:[0,-1],t:'corrE1',p:{w:1.1,h:2.1}},{x:39.8,z:2.2,n:[-1,0],t:'elev1',p:{w:1.04,h:2.1}}],
   S:[[31.2,39.5,3.1,4.7],[37.15,39.5,1.8,4.7],[31.2,33.25,1.8,4.7],[37.7,38.9,-2.7,2.2],[39,42.55,3.85,4.55]],L:[[32.2,3.2,8],[36,3.9,9],[38.3,-.6,6,.55],[41,4.2,0]]},
  {y:5.3,h:2.5,R:[[41,47.7,3.55,6.9]],
   D:[{x:41,z:4.55,n:[1,0],t:'recepcao',p:{w:1.3}},{x:47.7,z:6.1,n:[-1,0],t:'corrD',p:{w:1.3}}],
   S:[[41.3,42.15,3.85,6.6],[41.3,47.4,5.2,6.6],[46.05,47.4,3.85,6.6]],L:[[42.6,5.9,9],[46.2,5.9,9]]}],
 E:[{de:0,para:1,x0:33.6,x1:37.2,z0:1.5,z1:2.75},{de:1,para:2,x0:42.5,x1:46.1,z0:3.55,z1:4.85}],
 A:[[0,33.6,1.5,33.6,2.75],[1,42.5,3.55,42.5,4.85]]};
EFP.N.forEach((N,k)=>{N.fl=k===2?carpetP:linoT;N.tx=whiteT;N.D.forEach(d=>{if(d.p)d.p.fl=N.fl;});});
/* ---- ramo: trecho curto de corredor que sai de uma parede comprida e chega à porta do vizinho ----
   o: x (meio), w, z0 (parede de onde sai), z1 (fundo), y, h, tx, fl, c (moldura), D:[{q: -1 parede de ré, 1 de vante, z, t, p (opções de crPass) ou nada (porta)}], luz */
function crRamo(g,s,o){const {x,w,z0,z1,h}=o,y=o.y||0,q=Math.sign(z1-z0),a=x-w/2,b=x+w/2,za=Math.min(z0,z1),zb=Math.max(z0,z1),c=o.c||CRW,L=[];holeWall(g,x,y,z0,q>0?PI:0,w/2,0,h-.22);
 crFlat(g,a,b,za,zb,y,o.fl,1);crFlat(g,a,b,za,zb,y+h,crM().ceil,-1);[[a,1,-1],[b,-1,1]].forEach(([X,n,k])=>crSide(g,L,o.tx,c,X,za,X,zb,y,h,[n,0],o.D.filter(d=>d.q===k).map(d=>[d.z-za,d.p?(d.p.w||1.3)/2+.05:.6])));crSide(g,L,o.tx,c,a,z1,b,z1,y,h,[0,-q]);
 /* moldura do vão na parede comprida */L.push([fnB(w+.02,.12,.09),c,x,y+h-.2,z0-q*.01]);[-1,1].forEach(k=>L.push([fnB(.08,h-.24,.09),c,x+k*w/2,y+(h-.24)/2,z0-q*.01]));
 stTulip(g,[[x,y+h-.02,(z0+z1)/2]]);if(o.luz!==0)crLight(g,x,y+h-.5,(z0+z1)/2,.55,Math.abs(z1-z0)+3);rfAdd(g,L,crM().wd);
 o.D.forEach(d=>{const X=d.q<0?a:b;d.p?crPass(g,s,X,y,d.z,-d.q,0,d.t,d.p):addDoor(g,s,X,y,d.z,-d.q,0,d.t);});}
const crRamoS=o=>{const q=Math.sign(o.z1-o.z0),a=o.z0-q*.5,b=o.z1-q*.32;return[o.x-o.w/2+.3,o.x+o.w/2-.3,Math.min(a,b),Math.max(a,b),o.y||0];};
/* ---- escada da quadra de squash (conveses E, F e G) ----
   Joseph Wheat (inquérito britânico, 10900 a 10916) desceu do convés E por esta escada, ao lado da quadra, e seguiu por ela até o convés G, aos correios e às bagagens; a escada ficava a boreste da quadra.
   Por isso os lances correm ao longo da parede de boreste da quadra, um por cima do outro, e a passagem do convés G fica debaixo da galeria. Medidas, sentido dos lances e lugar das portas são reconstrução.
   A sala é girada de meia volta no navio (os lances sobem para a popa): aqui x e z têm o sinal trocado. */
const EQP={o:[-76.6,-3],c:[0,2.4,-1],r:11,N:[
 {y:0,h:2.34,R:[[78.75,80.2,-2,4.2],[78.1,80.2,4.2,5.5]],D:[{x:78.75,z:-1.25,n:[1,0],t:'squash'},{x:80.2,z:3.3,n:[-1,0],t:'correio'},{x:80.2,z:1,n:[-1,0],t:'malas',p:{w:1,h:2.1,dn:1}}],S:[[79.05,79.9,-1.7,5.2],[77.9,79.9,4.5,5.2]],L:[[79.45,-.4,7,.55],[79.3,4.6,7,.5]]},
 {y:2.5,h:2.5,R:[[73.1,74.5,4.2,6.8],[74.5,78.1,5.5,6.8],[78.1,80.2,4.2,6.8]],D:[{x:79.45,z:4.2,n:[0,1],t:'squash'}],S:[[73.4,74.7,4.5,6.5],[73.4,79.9,5.8,6.5],[77.9,79.9,4.5,6.5]],L:[[73.8,5.6,7],[79.2,5.7,7],[76.3,6.2,0]]},
 {y:5.2,h:2.4,R:[[71.1,74.5,4.2,5.5]],D:[{x:71.9,z:5.5,n:[0,-1],t:'corrE',p:{w:1.1,h:2.1}}],S:[[71.4,74.7,4.5,5.2]],L:[[72.6,4.85,9]]}],
 E:[{de:0,para:1,x0:78.1,x1:74.5,z0:4.2,z1:5.5,sg:1},{de:1,para:2,x0:78.1,x1:74.5,z0:4.2,z1:5.5,pf:1,gu:'N'}],A:[[0,78.1,4.2,78.1,5.5]]};
{const r=([a,b,c,d])=>[-b,-a,-d,-c];EQP.N.forEach(N=>{N.fl=linoT;N.tx=whiteT;N.R=N.R.map(r);N.S=N.S.map(r);N.D.forEach(d=>{d.x=-d.x;d.z=-d.z;d.n=d.n.map(v=>v?-v:0);if(d.p)d.p.fl=linoT;});N.L=N.L.map(q=>[-q[0],-q[1],q[2],q[3]]);});
 EQP.E.forEach(e=>{e.x0=-e.x0;e.x1=-e.x1;[e.z0,e.z1]=[-e.z1,-e.z0];if(e.pf)e.pf=-e.pf;});EQP.A=EQP.A.map(a=>[a[0],-a[1],-a[4],-a[1],-a[2]]);}
