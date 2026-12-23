
/* ================= PIANOS DE ARMÁRIO =================
   Um construtor para os dois pianos encomendados à Steinway que o museu mostra em pé, cada um com o seu móvel. O blog Titanic Piano dá modelo e altura:
   Modelo R (54 pol.) no alto da Grande Escadaria, "art case", com banqueta no tecido das cadeiras; Modelo K (52 pol.) na 2ª classe, mais contido.
   Desenho dos entalhes, madeira e pernas não têm foto conhecida: são reconstrução no gosto do começo do século XX, sem letreiro de fabricante.
   O teclado fica no lugar que o modo de tocar já usa (teclas em y .735), então clique, modo livre, músicas e animação são os mesmos. */
let _pnM=null;const pnMat=()=>_pnM||(_pnM=new T.MeshStandardMaterial({vertexColors:true,roughness:.4,metalness:.04,side:DS}));
/* almofada emoldurada: folha rebaixada, moldura de quatro réguas e um cordão boleado por dentro */
function pnFrame(L,x,y,z,w,h,c,m,l){const a=.026;L.push([fnB(w,h,.008),c,x,y,z],[fnB(w+a*2,a,.02),m,x,y+h/2+a/2,z+.006],[fnB(w+a*2,a,.02),m,x,y-h/2-a/2,z+.006],[fnB(a,h,.02),m,x-w/2-a/2,y,z+.006],[fnB(a,h,.02),m,x+w/2+a/2,y,z+.006]);
 [-1,1].forEach(s=>L.push([fnC(.005,.005,w,8),l,x,y+s*(h/2-.003),z+.009,0,0,PI/2],[fnC(.005,.005,h,8),l,x+s*(w/2-.003),y,z+.009]));
 /* filete embutido, com cantos cortados */const i=.026,k=.018,W=w/2-i,H=h/2-i,P=[[-W+k,H],[W-k,H],[W,H-k],[W,-H+k],[W-k,-H],[-W+k,-H],[-W,-H+k],[-W,H-k]];P.forEach((p,j)=>{const q=P[(j+1)%8],dx=q[0]-p[0],dy=q[1]-p[1];L.push([fnB(Math.hypot(dx,dy)+.001,.0022,.001),l,x+(p[0]+q[0])/2,y+(p[1]+q[1])/2,z+.0046,0,0,Math.atan2(dy,dx)]);});}
/* folha entalhada: gota abaulada com nervura */
const pnLeaf=()=>npMemo('pnleaf',()=>{const R=[];for(let i=0;i<=8;i++){const u=i/8,r=.5*Math.pow(Math.sin(PI*Math.min(.985,.06+u*.92)),.8);R.push(Array.from({length:10},(_,j)=>{const a=j/10*2*PI;return[Math.cos(a)*r*.42,u,Math.max(0,Math.sin(a))*r*.3*(1-.35*Math.abs(Math.cos(a)))+.02];}));}return npSkin(R);});
/* folha leve, para salas com centenas delas: mesma silhueta, um quinto dos triângulos. PNF.leve liga e desliga durante a montagem */
const PNF={leve:0},pnLeve=()=>npMemo('pnleve',()=>{const R=[];for(let i=0;i<=4;i++){const u=i/4,r=.5*Math.pow(Math.sin(PI*Math.min(.985,.06+u*.92)),.8);R.push([[1,0],[.5,.8],[-.5,.8],[-1,0]].map(q=>[q[0]*r*.42,u,q[1]*r*.3+.02]));}return npSkin(R);});
function pnLf(L,c,x,y,z,s,rz){const g=(PNF.leve?pnLeve():pnLeaf()).clone();g.scale(s,s,s);L.push([g,c,x,y,z,0,0,rz]);}
/* festão: ramo em arco com folhas dos dois lados e um botão no centro */
function pnSwag(L,c,x,y,z,w,d){const P=t=>[x+(t-.5)*w,y-d*Math.sin(PI*t)];L.push([npTube([0,.25,.5,.75,1].map(t=>[...P(t),z+.004]),.0032,18,6),c]);for(let i=1;i<12;i++){const t=i/12,p=P(t),an=Math.atan2(-d*PI*Math.cos(PI*t),w),q=t<.5?-1:1;[-1,1].forEach(s=>pnLf(L,c,p[0],p[1],z,.03,(q>0?an-PI/2:an+PI/2)+s*.62));}[0,1].forEach(t=>{const p=P(t);L.push([new T.SphereGeometry(.0095,12,8),c,p[0],p[1],z+.004]);for(let i=0;i<6;i++)pnLf(L,c,p[0],p[1],z,.02,i*PI/3);});}
/* perna em espiral ("barley twist"): seção trilobada que gira ao subir, entre bases torneadas */
const pnTwist=(h,r)=>npMemo('pntw'+h+r,()=>{const R=[],n=36;for(let i=0;i<=n;i++){const u=i/n,e=Math.min(1,Math.min(u,1-u)*7),f=.78+.22*e;R.push(Array.from({length:18},(_,j)=>{const a=j/18*2*PI,q=r*f*(1+.2*e*Math.cos(2*(a-u*PI*4)));return[Math.cos(a)*q,u*h,Math.sin(a)*q];}));}return npSkin(R);});
const pnLathe=(P,s)=>new T.LatheGeometry(P.map(p=>new T.Vector2(p[0],p[1])),s||20);
function pnCase(g0,x,y,z,ry,o){const g=G();g.position.set(x,y,z);g.rotation.y=ry;g0.add(g);const R=o.k==='R',W=1.5,H=R?1.372:1.321,KW=1.2,KY=.735,c=o.c,m=fnDark(c,.78),v=fnDark(c,1.22),l=fnDark(c,1.75),br=0xc9a24a,L=[],zf=.075,X=W/2;
 /* corpo: laterais com friso, fundo, rodapé moldado e tampo em três degraus, com a linha da dobradiça */
 L.push([fnB(W-.06,H-.09,.03),fnDark(c,.6),0,(H-.09)/2+.05,-.29],[fnB(W-.08,H-.14,.3),m,0,(H-.14)/2+.06,-.13]);
 [-1,1].forEach(s=>{L.push([fnB(.045,H-.06,.4),c,s*(X-.0225),(H-.06)/2+.03,-.11]);[[.2,.42],[.94,H-.2]].forEach(q=>L.push([fnB(.006,q[1]-q[0]>0?q[1]-q[0]:.2,.24),v,s*(X+.001),(q[0]+q[1])/2,-.12]));});
 L.push([fnB(W+.03,.075,.43),m,0,.0375,-.1],[fnB(W+.012,.02,.42),c,0,.085,-.1],[fnC(.007,.007,W+.03,10),l,0,.077,.113,0,0,PI/2]);
 L.push([fnB(W+.02,.022,.42),m,0,H-.062,-.1],[fnB(W+.05,.016,.45),c,0,H-.043,-.095],[fnB(W+.08,.024,.48),c,0,H-.012,-.09],[fnC(.012,.012,W+.08,12),c,0,H-.012,.15,0,0,PI/2],[fnB(W+.081,.0012,.002),0x120a05,0,H+.0004,-.2]);
 [-.5,0,.5].forEach(k=>L.push([fnB(.05,.0025,.026),br,k,H+.001,-.2],[fnC(.0032,.0032,.05,8),br,k,H+.003,-.2,0,0,PI/2]));
 /* frente de cima: almofada central com a estante, duas laterais; pilastras caneladas entre elas */
 const y0=.905,y1=H-.095,ym=(y0+y1)/2,ph=y1-y0-.05;pnFrame(L,0,ym,zf-.02,.56,ph,v,c,l);[-1,1].forEach(s=>pnFrame(L,s*.52,ym,zf-.02,.26,ph,v,c,l));
 [-1,1].forEach(s=>[.335,.705].forEach(k=>{if(k>.5)return;L.push([fnB(.044,ph+.06,.02),c,s*k,ym,zf-.006],[fnB(.056,.024,.028),m,s*k,y1-.004,zf-.004],[fnB(.056,.024,.028),m,s*k,y0+.004,zf-.004]);[-1,0,1].forEach(i=>L.push([fnC(.0045,.0045,ph,8),l,s*k+i*.0125,ym,zf+.004]));}));
 if(R){/* entalhes aplicados, na própria madeira */pnSwag(L,l,-.52,y1-.055,zf-.012,.17,.05);pnSwag(L,l,.52,y1-.055,zf-.012,.17,.05);[-1,1].forEach(s=>{for(let i=0;i<5;i++)pnLf(L,l,s*.52,ym-.06,zf-.012,.05-.004*Math.abs(i-2),(i-2)*.5);L.push([new T.SphereGeometry(.011,12,8),l,s*.52,ym-.06,zf-.008]);});
  for(let i=0;i<9;i++)pnLf(L,l,0,H-.066,.105,.034-.002*Math.abs(i-4),(i-4)*.38);L.push([new T.SphereGeometry(.013,14,10),l,0,H-.066,.112]);}
 else [-1,1].forEach(s=>{for(let i=0;i<4;i++)pnLf(L,l,s*.52,ym,zf-.012,.036,i*PI/2+PI/4);L.push([new T.SphereGeometry(.008,12,8),l,s*.52,ym,zf-.008]);});
 /* estante: régua com friso, encosto vazado em arco e os dois apoios de latão */
 L.push([fnB(.6,.016,.085),c,0,y0+.012,.1],[fnC(.006,.006,.6,10),l,0,y0+.024,.139,0,0,PI/2]);[-1,1].forEach(s=>L.push([fnC(.0035,.0035,.03,8),br,s*.12,y0+.034,.13],[new T.SphereGeometry(.0055,10,8),br,s*.12,y0+.05,.13]));
 /* castiçais de braço, em latão, com vela e arandela */
 [-1,1].forEach(s=>{const a=s*.63,b=ym+.03;L.push([fnC(.024,.024,.006,20),br,a,b,zf+.006,PI/2],[fnC(.014,.018,.008,16),br,a,b,zf+.012,PI/2],[npTube([[a,b,zf+.012],[a,b-.022,zf+.045],[a-s*.006,b-.012,zf+.085],[a-s*.008,b+.016,zf+.1]],.0042,16,8),br],[pnLathe([[0,0],[.012,.002],[.027,.008],[.03,.013],[.026,.012],[.01,.007]],20),br,a-s*.008,b+.016,zf+.1],[fnC(.0115,.009,.022,14),br,a-s*.008,b+.032,zf+.1],[fnC(.0088,.0092,.085,12),0xf6efdc,a-s*.008,b+.083,zf+.1],[fnC(.0008,.0008,.01,5),0x2a2018,a-s*.008,b+.13,zf+.1]);});
 /* tampa do teclado aberta, com dobradiça corrida e puxadores */
 L.push([fnB(KW+.03,.135,.014),c,0,KY+.095,.072,-.16],[fnC(.007,.007,KW+.03,10),l,0,KY+.162,.082,0,0,PI/2],[fnB(KW+.03,.004,.006),br,0,KY+.027,.084]);
 /* berço do teclado: fundo, régua da frente, feltro e blocos com voluta */
 L.push([fnB(W-.02,.05,.33),c,0,KY-.05,.2],[fnC(.012,.012,W-.02,12),l,0,KY-.05,.365,0,0,PI/2],[fnB(KW+.02,.03,.018),m,0,KY-.006,.352],[fnB(KW,.008,.012),0x7a1a1a,0,KY+.016,.158]);
 [-1,1].forEach(s=>{const k=s*(KW/2+.075);L.push([fnB(.14,.09,.2),c,k,KY+.012,.18],[fnC(.045,.045,.14,24),c,k,KY+.012,.28,0,0,PI/2],[fnB(.14,.014,.16),l,k,KY+.06,.17],[fnC(.016,.016,.143,16),l,k,KY+.012,.28,0,0,PI/2]);});
 /* frente de baixo: três almofadas */const b0=.12,b1=KY-.1,bm=(b0+b1)/2,bh=b1-b0-.06;pnFrame(L,0,bm,zf-.02,.5,bh,v,c,l);[-1,1].forEach(s=>pnFrame(L,s*.48,bm,zf-.02,.3,bh,v,c,l));if(R){pnSwag(L,l,0,b1-.075,zf-.012,.3,.055);}
 /* pernas sobre sapatas ligadas ao corpo, com rodízios de latão */
 [-1,1].forEach(s=>{const k=s*(X-.06),zz=.3,B=.065,Tp=KY-.075;L.push([fnB(.085,.05,.34),c,k,B,.2],[fnC(.025,.025,.085,16),c,k,B,.37,0,0,PI/2],[fnB(.088,.012,.33),l,k,B+.028,.2],[fnC(.022,.022,.018,16),br,k,.022,.33,0,0,PI/2],[fnB(.026,.02,.03),br,k,.036,.33]);
  if(R)L.push([fnB(.072,.06,.072),c,k,B+.06,zz],[fnB(.072,.075,.072),c,k,Tp-.037,zz],[pnLathe([[.03,0],[.034,.008],[.026,.018],[.03,.026]]),l,k,B+.09,zz],[pnTwist(+(Tp-B-.075-.116-.052).toFixed(3),.027),c,k,B+.116,zz],[pnLathe([[.03,0],[.026,.008],[.034,.018],[.03,.026]]),l,k,Tp-.101,zz]);
  else L.push([pnLathe([[0,0],[.034,0],[.036,.016],[.024,.03],[.021,.06],[.03,.14],[.04,.24],[.041,.3],[.03,.4],[.022,.47],[.021,.49],[.034,.505],[.034,.52],[.026,.53],[.038,.545],[.038,Tp-B-.028]],24),c,k,B+.026,zz]);});
 /* pedais: chapa, hastes e pás de latão */
 L.push([fnB(.3,.07,.012),m,0,.12,.09],[fnB(.26,.045,.004),0x120a05,0,.12,.097]);[-.075,0,.075].forEach(k=>L.push([npTube([[k,.112,.08],[k,.11,.13],[k,.098,.165],[k,.094,.19]],.0065,10,8),br],[new T.SphereGeometry(.02,16,10),br,k,.094,.2]));
 const bd=new T.Mesh(fnMerge(L),pnMat());bd.castShadow=bd.receiveShadow=true;g.add(bd);
 const sm=scorePages(.19,.256);sm.position.set(0,y0+.151,.118);sm.rotation.x=-.13;g.add(sm);
 /* 52 teclas brancas e 36 pretas, de lá a dó */{const ww=KW/52,wk=[],bk=[];let wi=0;for(let n=21;n<=108;n++){if([1,3,6,8,10].includes(n%12))bk.push([n,-KW/2+wi*ww]);else{wk.push([n,-KW/2+(wi+.5)*ww]);wi++;}}
  const km_=(w_,h_,d_,cc,r,K,by,bz)=>{const i=new T.InstancedMesh(new T.BoxGeometry(w_,h_,d_),new T.MeshStandardMaterial({color:cc,roughness:r}),K.length),m4=new T.Matrix4();K.forEach((k,j)=>i.setMatrixAt(j,m4.makeTranslation(k[1],by,bz)));i.userData.pkey=K;i.userData.base=[by,bz];i.userData.pgrp=g;g.add(i);return i;};
  g.userData.keys=[km_(ww*.94,.022,.15,0xf4efe0,.3,wk,KY,.262),km_(ww*.56,.018,.094,0x17120e,.25,bk,KY+.018,.236)];}
 g.userData.mv=1;tqTap(g,()=>pianoEnter(g));return g;}
/* banqueta retangular estofada, com vivo, botões e pernas torneadas ligadas por travessas */
function pnBench(g,z,c,f){const L=[[fnPad(.62,.075,.36,.03),f,0,.5,0],[fnB(.6,.05,.34),c,0,.44,0],[fnB(.61,.008,.35),fnDark(c,1.6),0,.418,0]];[[-1,0],[1,0]].forEach(q=>L.push([fnC(.006,.006,.36,8),fnDark(f,1.5),q[0]*.31,.475,0,PI/2]));[-1,1].forEach(q=>L.push([fnC(.006,.006,.62,8),fnDark(f,1.5),0,.475,q*.18,0,0,PI/2]));
 [-.18,0,.18].forEach(x=>[-.07,.07].forEach(q=>L.push([new T.SphereGeometry(.008,10,6),fnDark(f,.7),x,.545,q])));
 [-1,1].forEach(a=>[-1,1].forEach(b=>L.push([fnB(.045,.07,.045),c,a*.27,.39,b*.14],[pnTwist(.25,.016),c,a*.27,.105,b*.14],[pnLathe([[0,0],[.018,0],[.026,.014],[.022,.03],[.014,.04],[.02,.05],[.02,.056]]),c,a*.27,0,b*.14],[fnB(.04,.05,.04),c,a*.27,.08,b*.14])));
 [-1,1].forEach(b=>L.push([fnB(.5,.022,.02),c,0,.08,b*.14]));[-1,1].forEach(a=>L.push([fnB(.02,.022,.25),c,a*.27,.08,0]));const o=new T.Mesh(fnMerge(L),pnMat());o.position.set(0,0,z);o.castShadow=true;g.add(o);return o;}
