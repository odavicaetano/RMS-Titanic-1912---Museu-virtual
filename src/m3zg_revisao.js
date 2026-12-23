
/* ================= REVISÃO DOS SALÕES (v128) ================= */
/* ---- caixa dos elevadores da Grande Escadaria: laterais e testeira de carvalho até o forro, nos dois níveis (antes o poço ficava aberto dos lados) ---- */
enrich('escadaria',(g,s)=>{if(DOOR_PLAIN)return;const O=[];[[0,2.93],[3.2,6.29]].forEach(([y0,y1])=>{const H=y1-y0,cy=(y0+y1)/2;O.push([mqB(.05,.5,7.4),6.645,y1-.25,0],[mqB(.09,.07,7.52),6.5,y1-.035,0]);
  [-1,1].forEach(k=>{const z=k*3.735,o=k*.03,X=7.28,W=1.4;O.push([mqB(W+.06,H,.06),X,cy,z],[mqB(W+.06,.18,.05),X,y0+.09,z+k*.05],[mqB(W+.06,.07,.06),X,y0+.98,z+k*.055],[mqB(W+.06,.16,.1),X,y1-.08,z+k*.07],[mqB(.12,H,.12),6.6,cy,z+k*.005]);
   [[y0+.24,y0+.9],[y0+1.1,y1-.24]].forEach(([a,b])=>{const h=b-a,m=(a+b)/2;O.push([mqB(1.06,.04,.03),X+.03,a+.02,z+o+k*.012],[mqB(1.06,.04,.03),X+.03,b-.02,z+o+k*.012],[mqB(.04,h,.03),X-.48,m,z+o+k*.012],[mqB(.04,h,.03),X+.54,m,z+o+k*.012],[mqB(.86,h-.2,.02),X+.03,m,z+o+k*.008]);});});});
 acM(g,O,stOak());s.surf.blk.push([6.45,8.1,-3.9,-3.35],[6.45,8.1,3.35,3.9]);});

/* ---- piano de armário do salão de jantar da 2ª classe: caixa, tampa do teclado, teclas, estante, pedais e banco (antes era só um volume liso) ---- */
function pnoPut(g,x,z,ry){const w=0x4a2612,d=0x341808,e=0x5c3018,br=0xb8924a,L=[],P=(q,X,Y,Z,rx)=>L.push([q,e,X,Y,Z,rx||0]);
 L.push([fnB(1.4,1.16,.3),w,0,.6,-.13],[fnB(1.52,.035,.42),d,0,1.205,-.07],[fnB(1.48,.02,.38),w,0,1.18,-.07]);[-1,1].forEach(s=>{L.push([fnB(.05,1.18,.4),d,s*.715,.59,-.08],[fnB(.06,.15,.33),d,s*.71,.735,.17],[fnB(.075,.075,.5),d,s*.7,.04,.06]);
  [[.034,.034,.05,.1],[.024,.03,.42,.34],[.036,.026,.05,.58],[.044,.044,.05,.635]].forEach(q=>L.push([fnC(q[0],q[1],q[2],16),d,s*.7,q[3],.28]));});
 L.push([fnB(1.46,.055,.36),d,0,.655,.17],[fnB(1.36,.022,.15),0xf0e9d6,0,.694,.255],[fnB(1.36,.012,.022),0x7a1f1c,0,.698,.17],[fnB(1.38,.03,.02),d,0,.695,.342]);for(let i=1;i<52;i++)L.push([fnB(.0016,.0232,.15),0x6a6252,-.68+i*1.36/52,.694,.255]);
 for(let i=0;i<51;i++)if(![1,4].includes((i+5)%7))L.push([fnB(.012,.016,.09),0x15110f,-.68+(i+1)*1.36/52,.712,.222]);
 P(fnB(1.37,.15,.02),0,.785,.125,-.18);L.push([fnB(1.2,.022,.07),d,0,.885,.055]);[[.55,.27,1.02,.035],[1.3,.44,.36,.03]].forEach(([a,b,y,q],i)=>{(i?[0]:[-.36,.36]).forEach(X=>{L.push([fnB(a,b,.016),e,X,y,q]);[[a,.018,0,b/2],[a,.018,0,-b/2],[.018,b,a/2,0],[.018,b,-a/2,0]].forEach(k=>L.push([fnB(k[0],k[1],.028),d,X+k[2],y+k[3],q+.006]));});});
 L.push([fnB(.42,.24,.012),d,0,1.0,.075,-.22],[fnB(.24,.17,.004),0xece4cd,0,1.0,.088,-.22]);[-.07,.07].forEach(X=>L.push([fnB(.035,.012,.11),br,X,.07,.13],[fnC(.018,.018,.012,12),br,X,.07,.19]));
 const o=rfAdd(g,L,fnMat());o.position.set(x,0,z);o.rotation.y=ry;const n=rfAdd(g,[[fnC(.17,.175,.05,30),0x24472f,0,.5,0],[fnC(.18,.18,.03,30),d,0,.465,0],[fnC(.03,.036,.34,16),d,0,.29,0],[fnC(.06,.05,.06,16),d,0,.14,0],...[0,1,2].map(i=>[fnB(.05,.05,.24),d,Math.sin(i*PI*2/3)*.12,.07,Math.cos(i*PI*2/3)*.12,.32,i*PI*2/3,0])],fnMat());
 n.position.set(x+Math.sin(ry)*.72,0,z+Math.cos(ry)*.72);tqTap(o,()=>{const c=[[262,330,392,523],[220,262,330,440],[175,262,349,440],[196,247,349,392]][pnoPut.n=((pnoPut.n||0)+1)%4];tqSnd(c.flatMap((f,i)=>[['t',f,1.5,'triangle',.05,i*.19],['t',f*2,.7,'sine',.018,i*.19]]));});return o;}

/* ---- sala de fumar da 2ª classe: castelo de cartas ----
   Quinze cartas do próprio baralho do museu. O toque tira o apoio: as cartas caem de cima para baixo, batem e ficam espalhadas. Ele volta a ficar
   de pé sem aviso, quando ninguém está olhando ou quando o visitante retorna. */
const CAS={L:[],t:-1,d:0};
function casBuild(g,x,y,z){const th=.36,A=.09,b=A*Math.sin(th),h=A*Math.cos(th),pt=b+.007,face=i=>{const red=i%2,c=red?0x9c1f1c:0x1d1916,P=[[[0,0]],[[0,.022],[0,-.022]],[[0,.025],[0,0],[0,-.025]],[[-.011,.022],[.011,.022],[-.011,-.022],[.011,-.022]],[[-.011,.022],[.011,.022],[-.011,-.022],[.011,-.022],[0,0]]][i%5];
   return fnMerge([[fnB(.0009,.09,.06),0xf6f1e2,0,0,0],[fnB(.0004,.081,.051),0x8a2430,.0006,0,0],[fnB(.0004,.062,.032),0xb0555a,.0008,0,0],...P.map(p=>[fnC(.0044,.0044,.0004,red?4:12),c,-.0006,p[1],p[0],0,0,PI/2])]);};
 const G5=[0,1,2,3,4].map(face),R=G();R.position.set(x,y,z);R.rotation.y=.35;R.userData.mv=1;g.add(R);let n=0;
 const put=(X,Y,a,l)=>{const m=new T.Mesh(G5[n%5],fnMat());m.userData.rot=1;m.castShadow=true;m.position.set(X,Y,(n%3-1)*.0012);m.rotation.z=a;R.add(m);const u=((n*7919+13)%97)/97,v=((n*6271+5)%89)/89,fl=(n*5)%3?1:-1;
  CAS.L.push({m,p:m.position.clone(),q:m.quaternion.clone(),e:V(X*1.15+(u-.5)*.17,.0012+n*.00115,(v-.5)*.19),r:new T.Quaternion().setFromEuler(new T.Euler(0,(u*2-1)*2.4,fl*PI/2+(n?(.5-v)*.05:0),'YXZ')),t0:(2-l)*.07+u*.13,T:.2+.075*l+v*.09,l});n++;};
 for(let l=0;l<3;l++)for(let i=0;i<3-l;i++){const X=(i-(2-l)/2)*pt*1.0,Y=l*(h+.0016)+h/2+.0006;put(X-b/2,Y,-th,l);put(X+b/2,Y,th,l);if(i<2-l)put(X+pt/2,(l+1)*h+l*.0016+.0012,PI/2,l);}
 tqTap(R,casFall);tqSpot(g,x,y+.13,z,.3,.27,.16,casFall);CAS.o=R;}
function casFall(){if(CAS.t>=0)return;CAS.t=0;CAS.d=0;for(let i=0;i<11;i++)tqSnd([['n',.03+.02*(i%3),2300+i%4*500,.05-.002*i,.05+i*.045+(i%3)*.012]]);}
const casV=new T.Vector3();
function casStep(dt){if(CAS.t<0||!CAS.L.length)return;const home=()=>{CAS.L.forEach(c=>{c.m.position.copy(c.p);c.m.quaternion.copy(c.q);});CAS.t=-1;};if(S.visit!=='fumar2'){home();return;}CAS.t+=dt;
 if(CAS.t<1.6)CAS.L.forEach(c=>{const t=CAS.t-c.t0;if(t<=0)return;const k=Math.min(1,t/c.T),s=Math.min(1,t/(c.T+.16)),e=1-(1-s)*(1-s),j=t>c.T&&t<c.T+.12?.006*Math.sin((t-c.T)/.12*PI):0;c.m.position.set(c.p.x+(c.e.x-c.p.x)*e,c.p.y+(c.e.y-c.p.y)*k*k+j,c.p.z+(c.e.z-c.p.z)*e);c.m.quaternion.copy(c.q).slerp(c.r,Math.min(1,k*k*1.02));});
 else if(CAS.t>24){CAS.o.getWorldPosition(casV);const far=casV.distanceTo(cam.position)>6;casV.project(cam);if(far||casV.z>1||Math.abs(casV.x)>1.15||Math.abs(casV.y)>1.15)home();}}
enrich('fumar2',g=>casBuild(g,3.2,.782,-2.2));

/* ---- ginásio: a bicicleta da ponta ----
   O toque leva a câmera a uma vista de lado da bicicleta inteira e do mostrador. Um pedal pulsa; cada toque empurra a pedivela, e o ritmo dos toques faz a velocidade.
   Andar, Esc ou tocar fora da bicicleta devolvem a câmera. */
const BIK={on:false,k:0,o:null,g:0,h:0,p:new T.Vector3(),q:new T.Quaternion(),m:new T.Matrix4(),a:new T.Vector3(),b:new T.Vector3()};
function bikInit(o){const m=new T.Mesh(fnB(.125,.036,.115),new T.MeshBasicMaterial({color:0xffcf6a,transparent:true,opacity:0,depthWrite:false,blending:T.AdditiveBlending}));m.visible=false;m.userData.noEdge=true;m.userData.mv=1;o.pd[0].add(m);o.gl=m;tqSpot(o.b,.1,.42,-.1,.18,.62,.66,()=>bikTap(o),tqInGym);BIK.o=o;}
function bikTap(o){BIK.h=performance.now();if(BIK.on){gyPedal(o,.27);return;}if(LUN.o||NG.g||S.strLock||S.pianoLock||!S.fp)return;if(F.sit)sitOff(true);BIK.on=true;BIK.p0=F.p.clone();keys.w=keys.a=keys.s=keys.d=false;
 if(!BIK.ev){BIK.ev=1;let x=0,y=0;cv.addEventListener('pointerdown',e=>{x=e.clientX;y=e.clientY;});cv.addEventListener('pointerup',e=>{if(BIK.on&&Math.hypot(e.clientX-x,e.clientY-y)<9)setTimeout(()=>{if(performance.now()-BIK.h>260)bikOff();},120);});addEventListener('keydown',e=>{if(e.key==='Escape'&&BIK.on){bikOff();e.preventDefault();e.stopImmediatePropagation();}},true);}}
function bikOff(){BIK.on=false;}
function bikStep(dt){const o=BIK.o;if(!o||!BIK.on&&BIK.k<=0&&BIK.g<=0)return;if(BIK.on&&(!tqInGym()||S.visit||!S.fp||keys.w||keys.a||keys.s||keys.d||Math.hypot(F.p.x-BIK.p0.x,F.p.z-BIK.p0.z)>.05))BIK.on=false;if(!tqInGym())BIK.k=0;BIK.k=Math.max(0,Math.min(1,BIK.k+(BIK.on?dt/1.15:-dt/.9)));
 /* o pedal só chama atenção enquanto a bicicleta está parada */const w=BIK.on&&BIK.k>.6&&o.v<.1?1:0;BIK.g+=(w-BIK.g)*Math.min(1,dt*(w?1.6:7));if(!w&&BIK.g<.01)BIK.g=0;o.gl.visible=BIK.g>0;o.gl.material.opacity=BIK.g*(.3+.28*Math.sin(performance.now()/330));
 if(BIK.k<=0&&cam.fov!==F.fov&&S.fp&&!LUN.o){cam.fov=F.fov;cam.updateProjectionMatrix();}}
function bikCam(){if(BIK.k<=0||!BIK.o)return;const e=tqE(BIK.k),b=BIK.o.b,a=cam.aspect||1;b.updateWorldMatrix(true,false);BIK.a.set(a<1?2.3:2.15,1.36,a<1?-1.5:-1.05);b.localToWorld(BIK.a);BIK.b.set(-.3,a<1?.95:.84,.36);b.localToWorld(BIK.b);BIK.m.lookAt(BIK.a,BIK.b,cam.up);BIK.q.setFromRotationMatrix(BIK.m);cam.position.lerp(BIK.a,e);cam.quaternion.slerp(BIK.q,e);
 const fv=a<1?Math.min(78,2*Math.atan(Math.tan(27*PI/180)/Math.max(.45,a)*.9)*180/PI):57,q=F.fov+(fv-F.fov)*e;if(Math.abs(cam.fov-q)>.004){cam.fov=q;cam.updateProjectionMatrix();}}
/* ---- cozinha: prateleiras de serviço nas paredes que estavam nuas (louça, potes e formas de cobre). Disposição e peças são interpretação ---- */
enrich('cozinha',g=>{const L=[],wd=0x9a7447,ir=0x2c2e31,wt=0xf0ece0,cu=0xb4653a,sh=(x,y,z,w,k)=>{L.push([fnB(w,.035,.3),wd,x,y,z-k*.15]);for(let i=0;i<Math.max(2,Math.round(w/.9)+1);i++){const X=x-w/2+.12+i*(w-.24)/(Math.max(2,Math.round(w/.9)+1)-1);L.push([fnB(.02,.03,.27),ir,X,y-.03,z-k*.15],[fnB(.02,.26,.02),ir,X,y-.14,z-k*.02],[fnB(.016,.3,.016),ir,X,y-.13,z-k*.13,k*.86]);}};
 /* parede de bombordo, à direita: pratos empilhados e escorredor de travessas */sh(4.9,1.42,-4.72,1.9,-1);sh(4.9,1.82,-4.72,1.9,-1);for(let i=0;i<5;i++)for(let j=0;j<7+i%3*2;j++)L.push([fnC(.115,.075,.011,22),j%2?0xe4dfd0:wt,4.15+i*.37,1.445+j*.013,-4.56]);
 for(let i=0;i<11;i++)L.push([fnC(.13,.13,.01,24),i%2?0xe8e3d4:wt,4.12+i*.115,1.975,-4.58,0,0,PI/2-.16]);[0,1].forEach(k=>L.push([fnC(.006,.006,1.4,6),ir,4.7,1.875+k*.12,-4.44,0,0,PI/2]));for(let i=0;i<4;i++)L.push([fnC(.06,.045,.1,18),wt,5.5+i*.001,1.89+i*.0,-4.6+i*.001]);
 /* parede de boreste: potes de louça com tampa e formas de pudim em cobre */sh(4.6,1.62,4.72,2.2,1);for(let i=0;i<9;i++){const x=3.65+i*.235,a=i%3===2;L.push([fnC(.062,.062,.15,20),a?0xcdbfa0:wt,x,1.713,4.57],[fnC(.066,.066,.014,20),a?0x7a5a34:0xded8c8,x,1.795,4.57],[new T.SphereGeometry(.013,10,8),a?0x7a5a34:0xded8c8,x,1.81,4.57]);}
 sh(-.0,1.62,4.72,2.4,1);for(let i=0;i<8;i++){const x=-1.05+i*.3,r=i%2?.085:.105;L.push([fnC(r*.62,r,.1,i%2?8:22),cu,x,1.688,4.57],[fnC(r*.3,r*.55,.045,i%2?8:22),cu,x,1.76,4.57]);}
 const o=rfAdd(g,L,fnMat());o.castShadow=o.receiveShadow=true;});
/* ---- escadaria de ré: molduras no painel do patamar e aro torneado em volta do relógio. O desenho das molduras é interpretação ---- */
enrich('escRe',g=>{const {H,xe}=CRE,L=[],k1=0x6e4626,k2=0x3c1f0c,k3=0x55331a;[0,1].forEach(k=>{const y=k*H+H/2+1.35,x=xe-.075,fr=(w,h,b,t,c,cy,q)=>{[-1,1].forEach(s=>L.push([fnPad(w+b,b,t,.01),c,x-(q||0),cy+s*h/2,0,0,-PI/2],[fnPad(b,h+b,t,.01),c,x-(q||0),cy,s*w/2,0,-PI/2]));};
 fr(2.12,1.72,.1,.05,k1,y);fr(1.96,1.56,.035,.03,k2,y);/* cornija e peanha */L.push([fnB(.1,.05,2.42),k1,x,y+.975,0],[fnB(.07,.045,2.34),k3,x+.01,y+.925,0],[fnB(.09,.05,2.4),k1,x,y-.965,0]);
 if(k){fr(.68,.68,.06,.05,k1,y+.15);[-1,1].forEach(s=>{fr(.42,1.22,.04,.03,k3,y,0);L.length-=4;[-1,1].forEach(q=>L.push([fnPad(.42,.04,.03,.008),k3,x,y+q*.6,s*.67,0,-PI/2],[fnPad(.04,1.24,.03,.008),k3,x,y,s*.67+q*.2,0,-PI/2]));});L.push([new T.TorusGeometry(.262,.024,10,48),0xa8833c,xe-.108,y+.15,0,0,-PI/2],[new T.TorusGeometry(.295,.014,8,48),k1,xe-.1,y+.15,0,0,-PI/2]);}
 else [-1,1].forEach(s=>[-1,1].forEach(q=>L.push([fnPad(.86,.045,.03,.008),k3,x,y+q*.62,s*.49,0,-PI/2],[fnPad(.045,1.28,.03,.008),k3,x,y,s*.49+q*.42,0,-PI/2])));});const o=rfAdd(g,L,fnMat());o.receiveShadow=true;});
