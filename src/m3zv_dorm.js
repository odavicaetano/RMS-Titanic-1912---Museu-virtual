/* ================= ALOJAMENTOS DA SCOTLAND ROAD =================
   Planta do convés E da revista The Shipbuilder, 1911 (Plate 4d): entre a passagem e o casco de bombordo ficavam dormitórios de garçons, camareiros, cozinheiros e lavadores de pratos,
   com uma porta cada um para a passagem. SCO.f (m3b_rooms.js) guarda as posições lidas nela, na escala entre as duas passagens transversais. A imagem tem cerca de 0,3 m por ponto:
   as posições são aproximadas, e só entraram as portas legíveis. Do lado de dentro, a mesma planta marca as portas para as caixas das caldeiras.
   Um dormitório é visitável, o de 38 garçons do salão. O tamanho, o número de leitos e o lugar da porta vêm da planta; beliches, mesa, armários, roupas e cores são reconstrução. */
Object.assign(DLBL,{dormG:'Dormitório dos garçons'});
DOORS['dormG|tripulacao']=['aco',DKG,DKGF,'dormG',.35];
/* portas dos poços das escadas de fuga (m2e_fuga.js) */
FUG.forEach(q=>{const t='w:caldeiras:'+q.k;DOORS['tripulacao|'+t]=['aco',DKG,DKGF,t,.35];DLBL[t]='Escada de fuga (sala de caldeiras nº '+q.no+')';});
enrich('tripulacao',(g,s)=>FUG.forEach(q=>addDoor(g,s,SCO.p[q.k].x,0,-1.26,0,1,'w:caldeiras:'+q.k,true)));
/* portas fechadas nas duas paredes da passagem */
function scFechadas(g){const L=[],D=[];[[SCO.f.casco,1.26,PI],[SCO.f.dentro,-1.26,0]].forEach(([X,z,ry])=>X.forEach(x=>{D.push([x,0,z,ry]);const n=ry?-1:1,p=(w,h,d,u,y,v)=>L.push([fnB(w,h,d),DKGF,x+u,y,z+n*v]);[-1,1].forEach(k=>p(.07,2.12,.05,k*.485,1.06,.015));p(1.04,.07,.05,0,2.15,.015);
 L.push([fnC(.03,.03,.012,14),0xb8924a,x+n*.36,1.045,z+n*.036,PI/2],[fnC(.01,.01,.05,8),0xb8924a,x+n*.36,1.045,z+n*.06,PI/2],[new T.SphereGeometry(.026,12,8),0xb8924a,x+n*.36,1.045,z+n*.09]);}));dkSerie(g,'aco',DKG,D);rfAdd(g,L,p3Mat());}
enrich('tripulacao',(g,s)=>{scFechadas(g);addDoor(g,s,SCO.f.dormG,0,1.26,0,-1,'dormG',true);});
mkRoom('dormG','Dormitório de 38 garçons do salão',8.2,2.45,8.5,bhSteelT,redFlT,(g,w,d,h)=>{const L=[],st=0x8d918e,ir=0x3a3d40,wd=0x8a5a32,dk=0x5f3c20,br=0xb08a45,B=[],bl=SETS.dormG.surf.blk=[];
 /* 19 beliches de dois leitos: seis fileiras de três, do casco para dentro, e um junto à antepara de vante */
 [-3.66,-1.86,-1,1,1.86,3.66].forEach(x=>{[-3.24,-1.24,.76].forEach(z=>B.push([x,z]));bl.push([x-.52,x+.52,-4.3,1.86]);});B.push([3.66,2.78]);bl.push([3.14,4.2,1.7,3.8]);
 [0,1,2].forEach(k=>{const P=B.filter((q,i)=>i%3===k),im=new T.InstancedMesh(leiCrew(k),p3Mat(),P.length),m=new T.Matrix4();P.forEach((p,i)=>im.setMatrixAt(i,m.makeRotationY(PI/2).setPosition(p[0],0,p[1])));im.frustumCulled=false;g.add(im);});
 /* cavernas do casco, vaus e canos */
 for(let x=-3.9;x<4;x+=.78)L.push([fnB(.07,h,.12),st,x,h/2,-d/2+.06]);for(let z=-3.8;z<4.2;z+=.95)L.push([fnB(w,.14,.07),st,0,h-.07,z]);[[.3,.045,0x7a3a2a],[.5,.03,st]].forEach(q=>L.push([fnC(q[1],q[1],w,12),q[2],0,h-.2,d/2-q[0],0,0,PI/2]));
 /* duto de ar com bocas de tela sobre o corredor do meio */
 L.push([fnB(.26,.18,6.4),0xb9b19c,0,h-.24,-.9]);for(let z=-3.4;z<2;z+=1.3){L.push([fnB(.2,.01,.3),st,0,h-.335,z]);for(let k=0;k<5;k++)L.push([fnB(.18,.006,.02),0x33363a,0,h-.342,z-.11+k*.055]);}
 /* armários junto à antepara de ré */
 for(let i=0;i<4;i++){const z=2.2+i*.42;L.push([fnB(.46,1.8,.4),0x6b7a6a,-w/2+.25,.9,z],[fnB(.012,1.62,.35),0x74836f,-w/2+.487,.95,z],[fnB(.014,.07,.03),br,-w/2+.5,1,z+.12]);[1.52,1.58,1.64,.32,.38].forEach(y=>L.push([fnB(.008,.012,.2),0x2c332b,-w/2+.495,y,z]));}bl.push([-4.2,-3.32,1.8,3.9]);
 /* mesa com dois bancos, canecas e um livro de bolso */
 npAt(L,[[fnB(1.7,.03,.62),0xa87c4c,0,.74,0],[fnB(1.6,.07,.52),dk,0,.69,0],...[[-1,-1],[1,-1],[-1,1],[1,1]].map(q=>[fnB(.055,.7,.055),dk,q[0]*.75,.35,q[1]*.22]),...[-.6,.6].flatMap(z=>[[fnB(1.6,.035,.26),wd,0,.44,z],...[-.6,.6].map(x=>[fnB(.05,.42,.22),dk,x,.21,z])])],1.55,0,2.85,0);[[1.1,2.75],[1.7,3.0],[2.1,2.72]].forEach((q,i)=>fkMug(L,q[0],.755,q[1],0xf1eee4,i));L.push([fnB(.13,.025,.19),0x5a1f22,1.4,.768,2.95,0,.4]);bl.push([.55,2.55,2.0,3.7]);
 /* casacos do serviço no cabide, ao lado da porta */
 npRack(L,2.1,1.74,d/2-.05,PI,1.5,[{coat:{t:'paleto',c:0xe9e6dc,s:1}},{coat:{t:'paleto',c:0x24272e,s:2}},{coat:{t:'paleto',c:0xe4e0d4,s:3}},{hat:'boina',c:0x2f2c28,tilt:.1},{coat:{t:'paleto',c:0x33383f,s:2}}]);
 rfAdd(g,L,p3Mat());
 /* vigias nos corredores entre os beliches */
 [-2.76,0,2.76].forEach(x=>{const r=new T.Mesh(new T.TorusGeometry(.18,.03,8,24),mBrass);r.position.set(x,1.62,-d/2+.03);g.add(r);const gl=seaGlass(new T.CircleGeometry(.175,24));gl.position.set(x,1.62,-d/2+.025);g.add(gl);});
 lampCage(0,h-.14,2.9,g,.8,10);lampCage(-2.76,h-.14,-1.4,g,.55,7);lampCage(2.76,h-.14,-1.4,g,.55,7);},[['S',-.8,'tripulacao']],'Titanic crew quarters E deck stewards dormitory');
SETS.dormG.spawn=[-.8,0,3.1,.12];SETS.dormG.O=V(880,-3200,0);
