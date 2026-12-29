/* ===== NAUFRÁGIO: câmera contínua, ruptura do casco, estais das chaminés e gelo do iceberg =====
   Tudo aqui é função só do instante t da linha do tempo: voltar, avançar ou pausar dá sempre a mesma cena.
   Documentado: o gelo caiu no poço de vante, a boreste (inquéritos de 1912); a primeira chaminé caiu perto do fim (Lightoller); o navio se partiu e a popa
   voltou a assentar antes de se erguer. Hipótese: a rasgadura começando por baixo, com os conveses altos servindo de dobradiça por instantes e boreste cedendo
   primeiro (Woytowich). Reconstrução: a ordem em que cada estai arrebenta, as faíscas, os destroços no ar, a forma da marca no gelo. */
const RUP={pq:Math.min(innerWidth,innerHeight)<620,g:null,on:false,ini:155.9,fim:161.5},rupH=(i,k)=>{const v=Math.sin(i*127.1+k*311.7)*43758.5453;return v-Math.floor(v);};
/* segundos de tela desde o começo da cena: serve às quedas, que precisam de tempo de verdade */
const RUPS=(()=>{const a=155,b=170,st=.005,n=Math.round((b-a)/st),A=new Float32Array(n+1);for(let i=1;i<=n;i++)A[i]=A[i-1]+st/skRate(a+(i-.5)*st);return t=>{const k=Math.max(0,Math.min(n-1e-3,(t-a)/st)),i=k|0;return A[i]+(A[i+1]-A[i])*(k-i);};})();
/* ---- câmera: uma pose para cada instante, sem cortes entre os capítulos ---- */
const rupHm=(A,t,c)=>{const n=A.length;if(t<=A[0][0])return A[0][c];if(t>=A[n-1][0])return A[n-1][c];let k=0;while(k<n-2&&t>A[k+1][0])k++;const a=A[k],b=A[k+1],h=b[0]-a[0],f=(t-a[0])/h,m=i=>{if(i<=0||i>=n-1)return 0;const p=(A[i][c]-A[i-1][c])/(A[i][0]-A[i-1][0]),q=(A[i+1][c]-A[i][c])/(A[i+1][0]-A[i][0]);return p*q<=0?0:2/(1/p+1/q);},f2=f*f,f3=f2*f;return(2*f3-3*f2+1)*a[c]+(f3-2*f2+f)*h*m(k)+(-2*f3+3*f2)*b[c]+(f3-f2)*h*m(k+1);};
/* instante, ponto do navio (x), altura do alvo, metade seguida (0 proa, 1 popa), giro, inclinação, largura do quadro em metros */
const SKCAM=[[.6,25,10,0,.42,1.36,380],[60,25,10,0,.46,1.35,372],[110,20,11,0,.52,1.37,335],[130,17,12,0,.56,1.395,290],[145,13,14,0,.61,1.425,245],[152,14,17,0,.64,1.45,212],[155.6,17,20,0,.64,1.47,182],[156.7,20,23,0,.62,1.485,152],[157.3,-8,22,0,.52,1.5,124],[157.8,-20,21,.3,.45,1.51,116],[158.25,-28,20,.7,.4,1.515,134],[158.75,-55,20,1,.35,1.52,172],[159.5,-78,23,1,.31,1.525,196],[160.2,-84,20,1,.33,1.53,192],[160.6,-86,15,1,.35,1.535,190],[161.05,-86,10,1,.37,1.535,196]];
const _rcA=new T.Vector3(),_rcB=new T.Vector3();
function skUnder(t,bow0,st0){/* no começo enquadra o meio de cada metade; no fundo, os pontos de antes */const kc=1-smo(t,163,168),meio=(P,x)=>{const q=poseW(V(x,14,0),P,V(0,0,0));return{x:P.x+(q.x-P.x)*kc,y:P.y+(q.y-P.y)*kc};},bow=meio(bow0,45),st=meio(st0,-80),dv=Math.abs(bow.y-st.y);const mx=(bow.x+st.x)/2,my=(bow.y+st.y)/2,hx=(bow.x-st.x)/2,w=.5*smo(t,162.6,165.8)-.95*smo(t,167.5,169.9)+.45*smo(t,171.8,174),pk=smo(t,164.6,166.9)*(1-smo(t,171.6,174));
 const fy=w>0?bow.y-my:st.y-my,y=Math.max(BED+20,my+25*(1-kc)*(1-smo(t,166,170))+fy*Math.abs(w)*1.7);
 return skUnderCamera({t:V(mx+hx*w,y,0),th:.3+.3*smo(t,162.5,168.5)-.28*smo(t,169.6,173),ph:1.42-.2*smo(t,166,172),r:rFor(Math.max(400,Math.max(Math.abs(bow.x-st.x),dv*1.5)*(1.1-.18*(1-smo(t,171.6,174)))+190+110*smo(t,171.6,174))*(1-.24*pk))});}
function skPose(t,bow,st){
 if(t>=161.5)return skUnder(t,bow,st);
 const q=[1,2,3,4,5,6].map(c=>rupHm(SKCAM,t,c)),L=_rcA.set(q[0],16,0),P=poseW(L,bow,_rcB).clone();if(q[2]>0)P.lerp(poseW(_rcA.set(q[0],16,0),st,_rcB),q[2]);
 let o={t:V(P.x,q[1],(bow.z||0)*(1-q[2])),th:q[3],ph:q[4],r:rFor(q[5])};
 /* enquanto o mundo é realinhado (giroMundo), a câmera vai junto: o navio parado não parece girar */if(t<62)o.th+=giroMundo(t)+GVOLTA;
 if(t<3.4){const k=smo(t,.6,3.4),a=colCamera(Math.min(t,.9)),m0=colShift(Math.min(t,.9)),m1=colShift(t);a.t.x+=m1.x-m0.x;a.t.z+=m1.z-m0.z;o={t:a.t.lerp(o.t,k),th:a.th+(o.th-a.th)*k,ph:a.ph+(o.ph-a.ph)*k,r:a.r+(o.r-a.r)*k};}
 /* tremor curto na ruptura e quando a popa bate de volta na água */
 [[SPL,.75],[158.42,.55]].forEach(z=>{const s=RUPS(t)-RUPS(z[0]);if(s>0&&s<4){const e=z[1]*Math.exp(-s*1.3);o.t.y+=e*Math.sin(s*31);o.t.x+=e*.7*Math.sin(s*23+1);}});
 if(t>SK_DIVE_START){/* a altura do olho cruza a água de verdade, aos poucos */const u=(RUPS(t)-RUPS(SK_DIVE_START))/(RUPS(161.5)-RUPS(SK_DIVE_START)),f=u*u*(3-2*u),p=uwPose(161.5),g=skUnder(161.5,p.bow,p.st),e0=o.t.y+o.r*Math.cos(o.ph),e1=g.t.y+g.r*Math.cos(g.ph),r=o.r+(g.r-o.r)*f;o.t.lerp(g.t,f);const e=e0+(e1-e0)*f;o={t:o.t,th:o.th+(g.th-o.th)*f,ph:Math.acos(Math.max(-.98,Math.min(.98,(e-o.t.y)/r))),r};}
 return o;}
/* a câmera sempre acompanha o movimento do navio; o que o visitante girou ou aproximou fica guardado como diferença e só se desfaz, devagar, 5 s depois do último toque */
function skFollow(t,bow,st,corte){const P=skPose(t,bow,st),q=sk.cp,now=performance.now(),dt=Math.min(.1,(now-(sk.cpT||now))/1000);sk.cp=P;sk.cpT=now;
 if(corte){skSetCamera({t:P.t.clone(),th:P.th,ph:P.ph,r:P.r});return;}if(!q)return;
 const dx=P.t.x-q.t.x,dy=P.t.y-q.t.y,dz=P.t.z-q.t.z,k=P.r/q.r;C.t.x+=dx;C.t.y+=dy;C.t.z+=dz;
 if(tween){[tween.f,tween.to].forEach(w=>{w.t.x+=dx;w.t.y+=dy;w.t.z+=dz;});return;}
 C.th+=P.th-q.th;C.ph=Math.max(.05,Math.min(3.05,C.ph+P.ph-q.ph));C.r*=k;if(!sk.play)return;
 let v=now-(window.__usr||-1e9)>5000?1-Math.exp(-dt*.38):0;
 /* quem está olhando de outro lugar também desce com o navio: do instante em que a popa se ergue até a câmera cruzar a água, a diferença de altura e distância se desfaz devagar; o lado para onde se olha fica */
 let b=0;if(t>158.8&&t<161.62){const falta=Math.max(dt,RUPS(161.62)-RUPS(t));b=Math.min(1,1.7*dt/falta)*smo(t,158.8,159.5);}
 if(b>0){const k=b*(1-v);C.t.x+=(P.t.x-C.t.x)*k;C.t.y+=(P.t.y-C.t.y)*k;C.t.z+=(P.t.z-C.t.z)*k;C.r+=(P.r-C.r)*k;C.ph+=(P.ph-C.ph)*k;}if(!v)return;
 let da=P.th-C.th;while(da>PI)da-=2*PI;while(da<-PI)da+=2*PI;C.t.lerp(P.t,v);C.th+=da*v;C.ph+=(P.ph-C.ph)*v;C.r+=(P.r-C.r)*v;}
/* ---- peças da cena ---- */
function rupInit(){if(RUP.g)return;const g=RUP.g=new T.Group();g.visible=false;scene.add(g);
 const N=RUP.nF=RUP.pq?260:460,pg=new T.BufferGeometry();pg.setAttribute('position',new T.BufferAttribute(new Float32Array(N*3),3));pg.setAttribute('color',new T.BufferAttribute(new Float32Array(N*3),3));
 RUP.fa=new T.Points(pg,new T.PointsMaterial({size:2.6,map:dotT,vertexColors:true,transparent:true,depthWrite:false,blending:T.AdditiveBlending}));RUP.fa.frustumCulled=false;g.add(RUP.fa);
 /* cada faísca: instante, ponto da rasgadura e velocidade */
 RUP.F=[...Array(N)].map((_,i)=>{const u=rupH(i,1),y=2+u*30,e=i<N*.55?SPH+.06+.5*u+.05*rupH(i,2):SPL-.02+.42*Math.pow(rupH(i,2),1.6),s=rupH(i,3)<.72?1:-1;return{e,p:V(XS+(rupH(i,4)-.5)*3,y,s*(y<21?hb(XS,y):13.6)+s*.2),v:V((rupH(i,5)-.5)*13,2+9*rupH(i,6),s*(2+10*rupH(i,7))),d:.6+1.5*rupH(i,8),h:i%2};});
 const M_=RUP.nD=RUP.pq?90:150,im=RUP.de=new T.InstancedMesh(new T.BoxGeometry(1,1,1),new T.MeshStandardMaterial({color:0xffffff,roughness:.85}),M_),c=new T.Color();im.frustumCulled=false;g.add(im);
 RUP.D=[...Array(M_)].map((_,i)=>{const k=i%5,sc=k===0?V(1.6+2.6*rupH(i,1),.07,1+1.8*rupH(i,2)):k===1?V(2+3.4*rupH(i,1),.06,.22):k===2?V(.5,.45,.5):k===3?V(.16,.16,1.4+2.4*rupH(i,1)):V(.7+rupH(i,1),.1,.6);im.setColorAt(i,c.setHex([0x2b2b2d,0x8a6a42,0x6b4a2c,0xb9b4a6,0xd8d4c8][k]));const s=rupH(i,3)<.6?1:-1,y=12+17*rupH(i,4);return{e:SPL-.05+.55*Math.pow(rupH(i,5),1.4),p:V(XS+(rupH(i,6)-.5)*9,y,s*13.5*rupH(i,7)),v:V((rupH(i,8)-.5)*9,2+8*rupH(i,9),s*(1+7*rupH(i,10))),sc,h:i%2,w:V(rupH(i,11)-.5,rupH(i,12)-.5,rupH(i,13)-.5).multiplyScalar(9)};});
 /* vapor, fuligem e espirros: [instante, metade, x, y, z, subida, tamanho, duração em s, cor] */
 const Q=RUP.S=[],push=(e,h,x,y,z,v,s,d,c,o)=>Q.push({e,h,p:V(x,y,z),v,s,d,c,o});
 for(let i=0;i<14;i++)push(SPL-.12+.05*i,i%2,XS+(rupH(i,21)-.5)*5,17+12*rupH(i,22),(rupH(i,23)-.5)*20,V((rupH(i,24)-.5)*3,2.4+2*rupH(i,25),(rupH(i,26)-.5)*4),7+6*rupH(i,27),5+3*rupH(i,28),0xaeb4b8,.42);
 for(let i=0;i<30;i++){const s=i%3?1:-1;push(158.36+.2*rupH(i,31),2,-34-84*rupH(i,30),0,s*(14+4*rupH(i,32)),V((rupH(i,33)-.5)*5,4+7*rupH(i,34),s*(4+5*rupH(i,35))),13+9*rupH(i,36),2.4+1.4*rupH(i,37),0xe4eef4,.3);}
 FT.forEach((t0,j)=>{for(let i=0;i<4;i++)push(t0+.02+.07*i,j>2?1:0,FX[j]+(rupH(i+j*9,41)-.5)*5,35+3*rupH(i+j*9,42),(rupH(i+j*9,43)-.5)*4,V((rupH(i+j*9,44)-.3)*4,3+2*rupH(i+j*9,45),(rupH(i+j*9,46)-.5)*4),6+4*rupH(i+j*9,47),4.5,0x3a3734,.6);
  for(let i=0;i<4;i++)push(t0+.5+.05*i,j>2?3:4,FX[j]+20+(i-1.5)*5,0,(j%2?-1:1)*(8+4*rupH(i+j*9,48)),V((rupH(i+j*9,49)-.5)*4,8+5*rupH(i+j*9,50),(rupH(i+j*9,51)-.5)*6),7+4*rupH(i+j*9,52),2.6,0xe4eef4,.5);});
 Q.forEach((q,i)=>{const m=new T.Sprite(new T.SpriteMaterial({map:smokeT,color:q.c,transparent:true,opacity:0,depthWrite:false}));m.material.rotation=rupH(i,60)*6.28;m.visible=false;q.m=m;g.add(m);});
 rupCabosInit();}
/* ---- estais das chaminés: cada um arrebenta perto do esticador e chicoteia preso à chaminé que cai ---- */
function rupCabosInit(){const L=(CBO.fio||[]);if(!L.length)return;const inv=[];RUP.fun=funIt.map(it=>{const m=new T.Matrix4().compose(it.base,new T.Quaternion().setFromEuler(new T.Euler(0,0,it.r0)),V(1,1,1)).invert();return{it,m};});
 const NP=15,ld=5,n=L.length,P=new Float32Array(n*NP*ld*3),I=[];for(let s=0;s<n;s++)for(let i=0;i<NP-1;i++)for(let j=0;j<ld;j++){const b=s*NP*ld,A=b+i*ld+j,B=b+i*ld+(j+1)%ld;I.push(A,B,A+ld,B,B+ld,A+ld);}
 const g=new T.BufferGeometry();g.setAttribute('position',new T.BufferAttribute(P,3));g.setIndex(I);RUP.cb=new T.Mesh(g,new T.MeshBasicMaterial({color:0x1a1b1d,side:DS}));RUP.cb.frustumCulled=false;RUP.g.add(RUP.cb);RUP.L=L;RUP.NP=NP;RUP.ld=ld;}
function rupCabos(t,bow,st){const L=RUP.L;if(!L)return;const NP=RUP.NP,ld=RUP.ld,A=RUP.cb.geometry.attributes.position.array,fm=RUP.fun.map(f=>new T.Matrix4().compose(f.it.o.position,f.it.o.quaternion,V(1,1,1)).multiply(f.m)),PB=poseMat(bow).clone(),PS=poseMat(st).clone(),a=new T.Vector3(),b=new T.Vector3(),d=new T.Vector3(),u=new T.Vector3(),v=new T.Vector3(),some=1-smo(t,160.7,161.45),pt=[...Array(NP)].map(()=>new T.Vector3());let viu=false;
 L.forEach((q,s)=>{const o=s*NP*ld*3,sec=RUPS(t)-RUPS(q.t),f=RUP.fun[q.f],vis=t>=q.t&&f.it.o.visible,solta=f.it.o.parent===scene;if(!vis){A.fill(0,o,o+NP*ld*3);return;}viu=true;const M=q.f>1&&FX[q.f]<XS?PS:PB;
  /* ponta de cima: anda com a chaminé. A de baixo recua num estalo, passa do prumo e balança até pender */
  a.set(...q.b).applyMatrix4(fm[q.f]);if(!solta)a.applyMatrix4(M);b.set(...q.a).applyMatrix4(M);/* afina até sumir enquanto a chaminé que o leva afunda */const fino=.042*some*(1-smo(WL-a.y,3,26));d.copy(b).sub(a);const len=d.length()*.94;d.normalize();
  const k=1-Math.exp(-sec*1.5)*Math.cos(sec*3.4),rec=Math.exp(-sec*2.2),gx=d.x*(1-k),gz=d.z*(1-k),g=V(gx,-Math.max(.25,Math.abs(d.y)*(1-k)+k),gz).normalize();
  u.set(-d.z,0,d.x).normalize();v.crossVectors(d,u).normalize();
  for(let i=0;i<NP;i++){const w=i/(NP-1),e=w*w,am=len*.17*rec*w,ph=w*9-sec*17+s;pt[i].copy(a).addScaledVector(d,len*w*(1-Math.min(1,sec*2.6)*(.35+.65*e))).addScaledVector(g,len*w*Math.min(1,sec*2.6)*(.35+.65*e)).addScaledVector(v,am*Math.sin(ph)+len*.1*rec*e).addScaledVector(u,am*.7*Math.cos(ph*.8));if(pt[i].y<WL-.2)pt[i].y=WL-.2;}
  for(let i=0;i<NP;i++){d.copy(pt[Math.min(NP-1,i+1)]).sub(pt[Math.max(0,i-1)]).normalize();u.set(0,1,0);if(Math.abs(d.y)>.95)u.set(1,0,0);v.crossVectors(d,u).normalize();u.crossVectors(v,d);for(let j=0;j<ld;j++){const w=j/ld*6.2832,c=Math.cos(w)*fino,z=Math.sin(w)*fino,h=o+(i*ld+j)*3;A[h]=pt[i].x+u.x*c+v.x*z;A[h+1]=pt[i].y+u.y*c+v.y*z;A[h+2]=pt[i].z+u.z*c+v.z*z;}}});
 RUP.cb.visible=viu;if(viu)RUP.cb.geometry.attributes.position.needsUpdate=true;}
/* ---- quadro da ruptura ---- */
const _rcO=new T.Object3D(),_rcP=new T.Vector3();
function rupStep(t,bow,st){const L0=obsL[0],on=t>=RUP.ini&&t<RUP.fim;CBO.u&&(CBO.u.value=t);if(!on){if(RUP.on){RUP.on=false;RUP.g.visible=false;}if(RUP.lz){RUP.lz=false;L0.l.position.copy(L0.h.position);L0.l.color.setHex(0xffb45a);L0.l.distance=210;if(t<161.5)L0.l.intensity=0;}return;}
 rupInit();RUP.on=true;RUP.g.visible=true;const now=RUPS(t),PX={},pose=(e)=>{const k=Math.round(e*50);return PX[k]||(PX[k]=surfPose(k/50));};
 /* faíscas: nascem no rasgo, caem com o peso e apagam */
 {const p=RUP.fa.geometry.attributes.position.array,c=RUP.fa.geometry.attributes.color.array;let viu=false;RUP.F.forEach((q,i)=>{const s=now-RUPS(q.e),k=1-s/q.d;if(s<0||k<=0){c[i*3]=c[i*3+1]=c[i*3+2]=0;p[i*3+1]=-9999;return;}const P=pose(q.e);poseW(q.p,q.h?P.st:P.bow,_rcP).addScaledVector(q.v,s);_rcP.y-=4.9*s*s;if(_rcP.y<WL){c[i*3]=c[i*3+1]=c[i*3+2]=0;p[i*3+1]=-9999;return;}viu=true;_rcP.toArray(p,i*3);c[i*3]=1.6*k;c[i*3+1]=1.05*k*k;c[i*3+2]=.5*k*k*k;});RUP.fa.visible=viu;if(viu){RUP.fa.geometry.attributes.position.needsUpdate=true;RUP.fa.geometry.attributes.color.needsUpdate=true;}}
 /* chapas, tábuas e móveis lançados pela quebra: caem, as chapas de aço afundam de lado, a madeira fica boiando */
 {RUP.D.forEach((q,i)=>{const s=now-RUPS(q.e);_rcO.scale.setScalar(0);if(s>=0){const P=pose(q.e);poseW(q.p,q.h?P.st:P.bow,_rcP).addScaledVector(q.v,s);_rcP.y-=4.9*s*s;const h=_rcP.y-WL;if(h<0){/* instante em que tocou a água */const y0=_rcP.y+4.9*s*s-q.v.y*s-WL,ts=(q.v.y+Math.sqrt(q.v.y*q.v.y+19.6*Math.max(0,y0)))/9.8,w=s-ts,aco=i%5===0,fr=1-Math.exp(-w*1.6),de=Math.exp(-w*1.2);_rcP.x+=q.v.x*(fr/1.6-w);_rcP.z+=q.v.z*(fr/1.6-w);/* mergulha com o embalo, volta e se acomoda; o aço escorrega para o fundo */_rcP.y=WL-.05-1.5*de*Math.sin(Math.min(PI,w*2.4))-(aco?1.3*Math.pow(Math.max(0,w-.5),1.4):0)+aguOnda(_rcP.x,_rcP.z);_rcO.rotation.set(q.w.x*ts*de+.12*Math.sin(w*2+i)+(aco?Math.min(1.1,w*.5):0),q.w.y*ts+w*.1,q.w.z*ts*de+.12*Math.cos(w*1.7+i));_rcO.scale.copy(q.sc);}else{_rcO.rotation.set(q.w.x*s,q.w.y*s,q.w.z*s);_rcO.scale.copy(q.sc);}_rcO.position.copy(_rcP);_rcO.scale.multiplyScalar(1-smo(t,161,161.48));}_rcO.updateMatrix();RUP.de.setMatrixAt(i,_rcO.matrix);});RUP.de.instanceMatrix.needsUpdate=true;RUP.de.visible=t>SPL-.06;}
 RUP.S.forEach(q=>{const s=now-RUPS(q.e),m=q.m;if(s<0||s>q.d){m.visible=false;return;}const P=pose(q.e),H=q.h===1||q.h===2||q.h===3?P.st:P.bow;poseW(q.p,H,_rcP);if(q.h>=2)_rcP.y=WL+.3;const agua=q.c===0xe4eef4,f=s/q.d;_rcP.addScaledVector(q.v,s);if(agua)_rcP.y-=3.1*s*s;m.position.copy(_rcP);m.scale.setScalar(q.s*(agua?.5+.9*f:.45+1.7*f));{/* pousa na superfície em vez de ser cortada por ela numa linha reta */const b=WL+.44*m.scale.x;if(m.position.y<b)m.position.y=b;}m.material.opacity=q.o*Math.min(1,s*4)*(1-f)*(agua?1:1-f*.4);m.visible=_rcP.y>WL-2;});
 /* clarão dos cabos elétricos cortados, só até o apagão acabar */
 {const k=t>SPH+.05&&t<158.35?1-smo(t,SPL+.1,158.35):0,p=Math.sin(now*41)*Math.sin(now*17.3+1)*Math.sin(now*7.1);if(k>0){RUP.lz=true;poseW(_rcA.set(XS,16+8*Math.sin(now*3),17),bow,L0.l.position);L0.l.color.setHex(p>.25?0xcfe2ff:0xff9a45);L0.l.distance=85;L0.l.intensity=k*Math.max(0,p>.08?1.1+p*1.6:.18);}else if(RUP.lz)L0.l.intensity=0;}
 rupCabos(t,bow,st);}
/* altura que a rasgadura já alcançou, em metros acima da quilha: 0 = ainda inteiro ou já solto de todo */
function rupK(t){return t>=SPH&&t<SPL+.35?Math.max(.05,3+30*smo(t,SPH,SPL)+32*smo(t,SPL-.08,SPL+.35)):0;}
/* ---- gelo no poço de vante e marca no iceberg ---- */
const GEL={m:null,n:46,k:-1};
function geloStep(t){const on=t>=COL_HIT&&t<58;if(!on){if(GEL.m)GEL.m.visible=false;}else{
  if(!GEL.m){const ge=new T.IcosahedronGeometry(1,1),p=ge.attributes.position,v=new T.Vector3();for(let i=0;i<p.count;i++){v.fromBufferAttribute(p,i);const h=.72+.5*rupH(Math.round(v.x*9)+Math.round(v.y*9)*7+Math.round(v.z*9)*31,3);p.setXYZ(i,v.x*h,v.y*h,v.z*h);}ge.computeVertexNormals();
   GEL.m=new T.InstancedMesh(ge,new T.MeshStandardMaterial({color:0xdcebf2,roughness:.4,emissive:0x16242c,flatShading:true}),GEL.n);GEL.m.frustumCulled=false;GEL.m.userData.noHull=GEL.m.userData.noEdge=GEL.m.userData.noPick=true;GEL.m.name='GELO_poco';root.add(GEL.m);
   GEL.L=[...Array(GEL.n)].map((_,i)=>{const r=.09+.42*Math.pow(rupH(i,1),2.4);const e=COL_HIT+.002+.045*rupH(i,2);/* sai da face do iceberg rente à amurada, quebrado por ela, e tomba para dentro do poço */return{r,e,x:Math.max(79.5,Math.min(94,colContactX(e)+7+12*(rupH(i,3)-.4))),y0:22.9+2.1*rupH(i,4),z0:14.1+.9*rupH(i,5),z1:12.2-9*Math.pow(rupH(i,6),1.5),y1:21.32+r*.42,sx:.8+.6*rupH(i,7),sy:.55+.4*rupH(i,8),w:rupH(i,9)*6};});}
  /* simplificação visual, não tempo real de derretimento: cada pedaço murcha a seu tempo, assenta na própria água e escorrega um pouco para o embornal */GEL.L.forEach((q,i)=>{const m0=5+17*rupH(i,14)+9*q.r,m=1-smo(t,m0,m0+15+11*rupH(i,15)),s=(t-q.e)/skRate(q.e),T_=(1.6+Math.sqrt(2.56+19.6*(q.y0-q.y1)))/9.8,f=Math.min(1,s/T_),d=Math.max(0,s-T_),sl=1-Math.exp(-d*2.2),h=d>0?Math.abs(Math.sin(d*7))*.5*Math.exp(-d*3.4):0;_rcO.position.set(q.x+.8*sl*(rupH(i,10)-.5),d>0?q.y1+h-(1-m)*q.r*.42:q.y0+1.6*s-4.9*s*s,q.z0+(q.z1+1.2-q.z0)*f-1.2*sl+.55*(1-m)*(1-q.r));const a=Math.min(s,T_)*3+sl*1.6;_rcO.rotation.set(q.w+a*1.3,q.w*2+a*.5,a);_rcO.scale.set(q.r*q.sx,q.r*q.sy,q.r);_rcO.scale.multiplyScalar(s<0?0:m);_rcO.scale.y*=.55+.45*m;_rcO.updateMatrix();GEL.m.setMatrixAt(i,_rcO.matrix);});GEL.m.instanceMatrix.needsUpdate=true;GEL.m.visible=true;}
 geloMarca(t>900||t<COL_HIT?0:Math.ceil(smo(t,COL_HIT,.17)*8)/8);}
/* o casco raspa o gelo: a face que encosta perde uma camada fina e fica com o gelo novo, mais claro, à mostra */
function geloMarca(k){if(k===GEL.k)return;const g=berg.geometry,P=g.attributes.position,C_=g.attributes.color,N=g.attributes.normal;if(!C_){GEL.k=k;return;}
 if(!GEL.V){if(!k){GEL.k=0;return;}GEL.V=[];GEL.P0=P.array.slice();GEL.C0=C_.array.slice();GEL.N0=N.array.slice();for(let i=0;i<P.count;i++){const x=P.getX(i),y=P.getY(i),z=P.getZ(i),nz=N.getZ(i);if(nz>-.12||z>-.02||y<-.12||y>.62||Math.abs(x)>.5)continue;const w=(1-smo(Math.abs(x),.16,.5))*(1-smo(y,.26,.62))*Math.min(1,-nz*1.8);if(w>.03)GEL.V.push([i,w,rupH(Math.round(x*17),Math.round(y*21)+5)]);}}
 P.array.set(GEL.P0);C_.array.set(GEL.C0);if(k){GEL.V.forEach(([i,w,h])=>{const q=w*k,d=q*(.004+.013*h);P.array[i*3+2]+=d;P.array[i*3+1]-=d*.3*h;const c=Math.min(1,q*(.7+.5*h));C_.array[i*3]+=(.93-C_.array[i*3])*c;C_.array[i*3+1]+=(1-C_.array[i*3+1])*c;C_.array[i*3+2]+=(1.06-C_.array[i*3+2])*c;});g.computeVertexNormals();}else N.array.set(GEL.N0);
 P.needsUpdate=C_.needsUpdate=N.needsUpdate=true;GEL.k=k;}
function rupReset(){aguReset();sk.cp=null;rupStep(-99,null,null);geloStep(1e9);if(CBO.u)CBO.u.value=-99;}
CMD.ruptura={CBO,skRate,uwPose,RUP,GEL,skPose,skFollow,rupK,SKCAM};
