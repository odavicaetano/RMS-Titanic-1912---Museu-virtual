/* ================= SALAS E O INTERIOR DO CASCO, NOS DOIS SENTIDOS =================
   Casa de máquinas, salas de caldeiras, proa e popa são um trecho só, montado dentro do casco. As portas entre ele e as salas do museu também são costuras:
   com a folha aberta, o outro lado aparece de verdade, na mesma perspectiva, e atravessa-se andando. */
const CW={L:[],n:0};
const cwAs=t=>/^w:caldeiras:/.test(t||'');
/* porta da sala -> porta do casco que é a mesma */
function cwDeck(id,d){if(d.cwn!==undefined)return d.cwn;const s=SETS[id];if(!s.g||!WALK.caldeiras||!WALK.caldeiras.doors)return null;const q=WALK.caldeiras.doors.find(q=>q.as===d.t&&q.t===classBase(id))||WALK.caldeiras.doors.find(q=>q.as===d.t);return d.cwn=q?cwPose(id,d,q):null;}
function cwPose(id,d,q){let y=q.p[1],D=[q.p[0],y,q.p[2]];if(q.pp&&q.pp.g){root.updateMatrixWorld(true);const v=new T.Vector3().setFromMatrixPosition(q.pp.g.matrixWorld).applyMatrix4(new T.Matrix4().copy(root.matrixWorld).invert());D=[v.x,y,v.z];}
 const v=ctVao(SETS[id],d)||{w:.88,h:2.06,t:[]},n=q.n,th=ctRot([-n[0],-n[1]])-ctRot(d.n),P=new T.Matrix4().makeRotationY(th),p=new T.Vector3(...d.p).applyMatrix4(P);P.setPosition(D[0]-n[0]*CV_TH-p.x,D[1]-p.y,D[2]-n[1]*CV_TH-p.z);return{nav:1,cw:1,ok:true,id,d,q,D,n,th,P,Pi:P.clone().invert(),w:Math.min(v.w,q.pp?q.pp.w+.04:9),h2:Math.min(v.h,q.pp?q.pp.h+.02:9),t:v.t};}
const cwAberta=q=>!q.leaf||q.a>.004;
/* o interior do casco como o visitante o encontra em p: mesmos grupos, peças e luz da caminhada. Tudo volta ao que era em seguida */
const CW_G=['cald','maq','popa','wind','mess','aloj','hold','fog'];
function cwCena(p,fn){const zk=calKey(p.x,p.y,p.z),V_=n=>calVis(zk,n,p.x),ch=scene.children,sv=[],st=(o,v)=>{if(o){sv.push([o,o.visible]);o.visible=v;}},e=ctEstado(),fc=fillL.color.clone(),b2=RMB.b[2],b3=RMB.b[3],fg=scene.fog,A=CMD.acc,U=CMD.fog,fo=U&&U.on.value,W=S.walk,Vv=S.visit,P0=F.p.clone(),z0=CMD.zk,li=[],kp=zk==='mess'?'mastro':zk==='wind'?'ancora':'',cg=V_('cg'),mq=V_('maq');
 try{ch.forEach(o=>{if(!o.isLight&&!o.target)st(o,o===root);});st(setsG,false);items.forEach(it=>{const d=zk==='out'?!it.shell&&it.layer!=='zone'&&it.layer!=='flood':cg&&(it.id==='caldeira'||it.id==='salaCald'||it.id==='bombasC'||it.id==='guinchos')||mq&&MAQV.has(it.id)||!!kp&&it.id===kp;st(it.o,d);});
  CW_G.forEach(k=>{if(CMD[k]&&CMD[k].g)st(CMD[k].g,V_(k==='cald'?'cg':k));});if(A){st(A.g,true);st(A.v,zk==='mess');st(A.vi,false);st(A.vo,false);st(A.ve,false);}if(CMD.lpG)st(CMD.lpG,true);if(U)U.on.value=1;
  /* as quatro luzes mais próximas de onde a pessoa vai estar */S.walk='caldeiras';S.visit=null;F.p.set(p.x,p.y,p.z);CMD.zk=zk;(CMD.poolL||[]).forEach(l=>li.push([l,l.visible,l.intensity]));caldLights();if(CMD.lpG)CMD.lpG.visible=true;
  const d=zk==='br'||zk==='tun'?1:zk==='maq'?.8:zk==='esc'?.75:zk==='hold'?.6:zk==='out'?0:.7,nf=S.nf||0,q=Math.min(1,d*1.6),w=_cWarm?_cWarm.w:new T.Color(0xffd6a6);hemi.color.copy(cHem).lerp(w,q);hemi.groundColor.setHex(0x2a3440).lerp(w,q*.6);fillL.color.lerp(w,q);hemi.intensity=(.95-.65*nf)*(1-.8*d);sun.intensity=(1-.86*nf)*(1-.94*d);fillL.intensity=(.35-.19*nf)*(1-.8*d);RMB.b[2]=0;RMB.b[3]=0;scene.fog=null;mtvRaiz();COSTURA.nav=1;luzFix.cam=COSTURA.cam;return fn();}
 finally{COSTURA.nav=0;luzFix.cam=null;S.walk=W;S.visit=Vv;F.p.copy(P0);CMD.zk=z0;li.forEach(q=>{q[0].visible=q[1];q[0].intensity=q[2];});for(let i=sv.length-1;i>=0;i--)sv[i][0].visible=sv[i][1];if(U)U.on.value=fo;fillL.color.copy(fc);RMB.b[2]=b2;RMB.b[3]=b3;scene.fog=fg;ctVolta(e);}}
/* ---- da sala para o casco: chamado por ctFundo ---- */
function cwSai(id,O){const L=[];for(const d of SETS[id].doors){if(!cwAs(d.t))continue;const x=cam.position.x-O.x-d.p[0],z=cam.position.z-O.z-d.p[2],a=x*d.n[0]+z*d.n[1],D=Math.hypot(x,z);if(D<24&&(D<9||!(keys.w||keys.s)))CMD.needMg=1;if(d.leaf&&!(d.a>.004)||a<-1.4||D>26||!CMD._mg||Math.abs(cam.position.y-O.y-d.p[1]-1.6)>4)continue;const c=cwDeck(id,d);if(!c)continue;if(a<.3&&Math.abs(cam.position.y-O.y-d.p[1]-1.6)>1.2)continue;const r=a<.3&&D<1.5?[-1,-1,1,1]:ctTela(cvCaixa(d.p,d.n,c.w,c.h2,.16),O);if(r)L.push({d,c,r,D});}return L;}
function cwDesenha(j,O){const c=j.c,q=c.q,X=new T.Matrix4().copy(root.matrixWorld).multiply(c.P).multiply(_ct.m.makeTranslation(-O.x,-O.y,-O.z)),l=q.pp&&q.pp.g,v=l&&l.visible;if(l)l.visible=false;try{return cwCena({x:c.D[0]+c.n[0]*.8,y:c.D[1],z:c.D[2]+c.n[1]*.8},()=>ctVista(X,j.r,new T.Plane().setFromNormalAndCoplanarPoint(new T.Vector3(c.n[0],0,c.n[1]),new T.Vector3(c.D[0]+c.n[0]*.06,0,c.D[2]+c.n[1]*.06)).applyMatrix4(root.matrixWorld)));}finally{if(l)l.visible=v;}}
/* ---- do casco para a sala ---- */
function cwFundo(){CW.L.forEach(q=>q.o.visible=false);CW.L.length=0;if(!COSTURA.on||COSTURA.off||S.visit||S.walk!=='caldeiras'||!S.fp||S.bp||S.lad)return false;cam.updateMatrixWorld(true);const p=F.p,L=CW.L;
 for(const q of WALK.caldeiras.doors||[]){if(!q.t||!SETS[q.t]||SETS[q.t].ship)continue;const D=Math.hypot(p.x-q.p[0],p.z-q.p[2]);if(D>22||Math.abs(p.y-q.p[1])>4)continue;const s=SETS[q.t];if(!s.g||!s.ctq||!cwAberta(q))continue;const d=(s.doors||[]).find(z=>z.t===q.as),c=d&&cwDeck(q.t,d);if(!c||c.q!==q)continue;const a=(p.x-c.D[0])*c.n[0]+(p.z-c.D[2])*c.n[1];if(a<-.4)continue;
  if(!q.cwo){const o=q.cwo=new T.Mesh(new T.PlaneGeometry(c.w,c.h2),JN.furo||(JN.furo=new T.MeshBasicMaterial({colorWrite:false,side:DS})));o.rotation.y=ctRot(c.n);o.position.set(c.D[0]-c.n[0]*.02,c.D[1]+c.h2/2,c.D[2]-c.n[1]*.02);o.renderOrder=-1000;o.raycast=()=>{};o.visible=false;root.add(o);}
  const r=a<.4&&D<1.2?[-1,-1,1,1]:cvTela(cvCaixa(c.D,c.n,c.w,c.h2,.2));if(r)L.push({q,c,d,r,D,o:q.cwo});}
 if(!L.length)return false;L.sort((a,b)=>a.D-b.D);L.length=Math.min(L.length,SHD.mob?1:3);const ac=R.autoClear;R.autoClear=false;R.setRenderTarget(null);R.setScissorTest(false);R.clear();
 try{for(let i=L.length-1;i>=0;i--){const {c,d,r,o}=L[i];cvSala(c.id,c.Pi,r,[d.p[0]-d.n[0]*.12,0,d.p[2]-d.n[1]*.12],d.n,d.leaf,c.t);o.visible=true;CW.n++;}}
 catch(x){COSTURA.err=x;COSTURA.off=1;console.warn('sala vista do casco',x);}finally{const sz=R.getSize(_ct.s);R.setViewport(0,0,sz.x,sz.y);R.setScissorTest(false);R.autoClear=ac;}return !COSTURA.off;}
/* ---- atravessar ---- */
function cwPassaFora(d){const id=S.visit,c=cwDeck(id,d);if(!c||!CMD._mg||d.leaf&&d.a<=.6)return false;const O=SETS[id].O,X=F.p.x-O.x-d.p[0],Z=F.p.z-O.z-d.p[2],a=X*d.n[0]+Z*d.n[1],l=Math.abs(X*d.n[1]-Z*d.n[0]);if(a>-.05){d.den=0;return false;}if(l>c.w/2)return false;/* acabou de entrar e ainda está na espessura da parede: só volta se der meia-volta */if(d.den&&(-Math.sin(F.yaw)*d.n[0]-Math.cos(F.yaw)*d.n[1])*(keys.s?-1:1)>-.3)return false;d.den=0;const v=new T.Vector3(F.p.x-O.x,F.p.y-O.y,F.p.z-O.z).applyMatrix4(c.P),h=surfY(WALK.caldeiras.surf,Z0,v.x,v.z,v.y+.1),ha=h!==null&&h===h&&Math.abs(h-v.y)<.5;if(!ha&&a>-1.15)return false;
 const yaw=F.yaw+c.th,pt=F.pitch,fov=F.fov,ys=F.ys===undefined?0:F.ys-F.p.y,k={...keys},q=c.q;COSTURA.sw=1;S.swap=1;try{walk(d.t.slice(2));}finally{COSTURA.sw=0;S.swap=0;}if(ha)F.p.set(v.x,h,v.z);F.ys=v.y+ys;F.yaw=yaw;F.pitch=pt;F.fov=fov;Object.assign(keys,k);NEY.x=NEY.z=0;pLock=true;if(q.leaf){dkMove(q,1);q.want=1;q.wr=3;q.fecha=performance.now()+6000;}pzParou();COSTURA.n.passa++;return true;}
/* no casco, o piso termina rente à folha: a passagem acontece ali, com a pessoa andando para o vão */
function cwPassaDentro(q){const L=CW.L.find(z=>z.q===q);if(!L||q.leaf&&q.a<.6)return false;const c=L.c,X=F.p.x-c.D[0],Z=F.p.z-c.D[2],a=X*c.n[0]+Z*c.n[1],l=Math.abs(X*c.n[1]-Z*c.n[0]),olha=Math.sin(F.yaw)*c.n[0]+Math.cos(F.yaw)*c.n[1];if(l>c.w/2||a<-1.2||a>(keys.w&&olha>.5?.62:-.05))return false;
 const v=new T.Vector3(F.p.x,F.p.y,F.p.z).applyMatrix4(c.Pi),B=SETS[c.id],b=L.d,yaw=F.yaw-c.th,pt=F.pitch,fov=F.fov,k={...keys},ys=F.ys===undefined?0:F.ys-F.p.y;COSTURA.sw=1;S.swap=1;try{visit(c.id);}finally{COSTURA.sw=0;S.swap=0;}S.fp=true;F.p.set(B.O.x+v.x,B.O.y+b.p[1],B.O.z+v.z);F.ys=F.p.y+ys;F.yaw=yaw;F.pitch=pt;F.fov=fov;F.fovT=fpFov('in');Object.assign(keys,k);S.lastArrivalDoor=b;pLock=false;b.den=1;if(b.leaf&&!b.rev){dkMove(b,1);b.want=1;b.wr=3.2;b.fecha=0;b.tg0=1;}pzParou();COSTURA.n.passa++;return true;}
/* preparo das salas que dão para o casco */
function cwPrepara(now){if(!COSTURA.on||S.visit||S.walk!=='caldeiras'||!S.fp||now<(CW.prep||0)||document.hidden)return;CW.prep=now+220;let m=null,md=SHD.mob?4.5:6.5;for(const q of WALK.caldeiras.doors||[]){const s=q.t&&SETS[q.t];if(!s||s.ship||s.ctq)continue;const r=Math.hypot(F.p.x-q.p[0],F.p.z-q.p[2])+3*Math.abs(F.p.y-q.p[1]);if(r<md){md=r;m=q.t;}}if(m)znPede(m,md);}
/* ================= PROA E POPA: AS PORTAS DE AÇO DO CONVÉS =================
   Convés e interior já estão nas mesmas medidas. Com a folha aberta, o outro lado é desenhado com a luz de lá, e a pessoa atravessa andando, sem sair do lugar. */
const CWX={L:[],f:new Map()};
const cxAberta=d=>d.int&&d.h&&Math.abs(d.a)>.004;
function cwVive(d){return CWX.L.some(q=>q.d===d);}
/* As entradas do convés e o patamar estão em coordenadas diferentes.
   Leva a câmera até o lado correspondente, preservando o ângulo de visão.
   A máscara escreve só profundidade, sem cobrir a folha ou o batente. */
function cxClaraboia(d,dentro){
 const lado=d.n[1],z=lado*(EGC.zb-.07),a=CMD.acc.mk;
 const q=WALK.caldeiras.doors.find(v=>v.as==='w:caldeiras:'+d.claraboia);
 if(!q||!q.pp)return false;
 const porta=dentro?q:d;
 if(!(Math.abs(porta.a)>.004))return false;
 const x=dentro?EGC.XP:d.c.x,y=dentro?EGC.YT:d.c.y,pz=dentro?z:d.c.z;
 const normal=dentro?-lado:lado,D=Math.hypot(F.p.x-x,F.p.z-pz);
 if(D>18||Math.abs(F.p.y-y)>2||(F.p.z-pz)*normal< -1.5)return false;
 cam.updateMatrixWorld(true);
 // O vão metálico de m6_cmd mede 0,90 por 1,90 m. A caixa de interação é mais alta.
 const w=dentro ? .90 : a.EW,alt=dentro?1.90:a.EH;
 const r=D<1.5?[-1,-1,1,1]:cvTela(cvCaixa([x,y-.02,pz],[0,normal],w+.1,alt+.1,.14));
 if(!r)return false;
 const h=dentro?d.h:q.pp.g,vis=h.visible,ac=R.autoClear;
 const X=root.matrixWorld.clone().multiply(new T.Matrix4().makeTranslation(EGC.XP-d.c.x,EGC.YT-d.c.y,z-d.c.z)).multiply(root.matrixWorld.clone().invert());
 // Na volta, recorta a antepara de fora e conserva a folha interna animada.
 if(dentro)X.invert();
 const pl=new T.Plane(new T.Vector3(0,0,-normal),dentro?-lado*d.c.z-.04:EGC.zb-.11).applyMatrix4(root.matrixWorld);
 try{
  h.visible=false;R.autoClear=false;R.setRenderTarget(null);R.setScissorTest(false);R.clear();
  const ok=dentro?cxNavio(()=>ctVista(X,r,pl)):cwCena({x:EGC.XP,y:EGC.YT,z:z-lado*.8},()=>ctVista(X,r,pl));
  if(!ok)return false;
  let mask=CWX.f.get(porta);
  if(!mask){
   mask=new T.Mesh(new T.PlaneGeometry(w+.012,alt+.012),new T.MeshBasicMaterial({colorWrite:false,side:DS}));
   mask.position.set(x,y+alt/2,pz-normal*.012);
   mask.renderOrder=-1000;mask.raycast=()=>{};root.add(mask);CWX.f.set(porta,mask);
  }
  mask.visible=true;CW.n++;return true;
 }finally{
  h.visible=vis;R.setRenderTarget(null);const sz=R.getSize(_ct.s);
  R.setViewport(0,0,sz.x,sz.y);R.setScissorTest(false);R.autoClear=ac;
 }
}
function cxFundo(){CWX.f.forEach(o=>o.visible=false);CWX.L.length=0;const w=S.walk;if(!COSTURA.on||COSTURA.off||S.visit||!S.fp||S.bp||S.lad||S.gavea||S.tab==='sink'||w!=='ponte'&&w!=='caldeiras'||!CMD.doors||!CMD.acc||w==='ponte'&&S.mode!=='navio')return false;const p=F.p,g=w==='ponte'?1:-1,A=CMD.acc;
 if(Math.abs(p.y-EGC.YT)<2)for(const d of CMD.doors)if(d.claraboia&&cxClaraboia(d,g<0))return true;
 if(g>0&&!CMD._mg)return false;
 for(const d of CMD.doors){if(!cxAberta(d)||Math.abs(p.y-d.c.y)>3)continue;const D=Math.hypot(p.x-d.c.x,p.z-d.c.z),a=((p.x-d.c.x)*d.n[0]+(p.z-d.c.z)*d.n[1])*g;if(D>18||a<-.25)continue;cam.updateMatrixWorld(true);const r=a<.5&&D<1.3?[-1,-1,1,1]:cvTela(cvCaixa([d.c.x,d.c.y-.02,d.c.z],d.n,1.02,2.08,.12));if(r)CWX.L.push({d,r,D});}
 if(!CWX.L.length)return false;CWX.L.sort((a,b)=>a.D-b.D);CWX.L.length=1;const {d,r}=CWX.L[0],ac=R.autoClear,I=new T.Matrix4(),n=new T.Vector3(d.n[0]*g,0,d.n[1]*g),pl=new T.Plane().setFromNormalAndCoplanarPoint(n.clone().negate(),new T.Vector3(d.c.x-n.x*.06,0,d.c.z-n.z*.06)).applyMatrix4(root.matrixWorld),hv=d.h.visible;R.autoClear=false;R.setRenderTarget(null);R.setScissorTest(false);R.clear();
 try{d.h.visible=false;if(g>0)cwCena({x:d.c.x-d.n[0]*1.1,y:d.c.y+.05,z:d.c.z-d.n[1]*1.1},()=>ctVista(I,r,pl));else{const vi=A.vi.visible;A.vi.visible=false;try{cxNavio(()=>ctVista(I,r,pl));}finally{A.vi.visible=vi;}}
  let o=CWX.f.get(d);if(!o){o=new T.Mesh(new T.PlaneGeometry(1.0,2.04),JN.furo||(JN.furo=new T.MeshBasicMaterial({colorWrite:false,side:DS})));o.rotation.y=ctRot(d.n);o.renderOrder=-1000;o.raycast=()=>{};root.add(o);CWX.f.set(d,o);}o.position.set(d.c.x-n.x*.03,d.c.y+1.0,d.c.z-n.z*.03);o.visible=true;(g>0?A.ve:A.vi).visible=false;CW.n++;}
 catch(x){COSTURA.err=x;COSTURA.off=1;console.warn('porta de aço',x);}finally{d.h.visible=hv;const sz=R.getSize(_ct.s);R.setViewport(0,0,sz.x,sz.y);R.setScissorTest(false);R.autoClear=ac;}return !COSTURA.off;}
/* o navio por fora visto de dentro do casco: os grupos do interior saem de cena */
function cxNavio(fn){const sv=[];CW_G.forEach(k=>{const g=CMD[k]&&CMD[k].g;if(g){sv.push([g,g.visible]);g.visible=false;}});const A=CMD.acc,av=A.v.visible,ve=A.ve.visible,lp=CMD.lpG&&CMD.lpG.visible,U=CMD.fog,fo=U&&U.on.value,fc=fillL.color.clone(),e=ctEstado();A.v.visible=false;A.ve.visible=true;if(U)U.on.value=0;if(_cWarm)fillL.color.copy(_cWarm.f);
 /* no passeio do casco as tintas de fora ficam translúcidas: voltam ao normal só neste desenho */const M=[];if(S.ghost)meshes.forEach(m=>[].concat(m.userData.real||[]).forEach(t=>{const o=t.userData.o0;if(!o||t.opacity===o[1]&&t.transparent===o[0])return;M.push([t,t.transparent,t.opacity,t.depthWrite]);t.transparent=o[0];t.opacity=o[1];t.depthWrite=o[2];}));
 try{return jnNavio(()=>{if(seaMat.uniforms.uCam)seaMat.uniforms.uCam.value.copy(cam.position);return fn();});}finally{M.forEach(q=>{q[0].transparent=q[1];q[0].opacity=q[2];q[0].depthWrite=q[3];});sv.forEach(q=>q[0].visible=q[1]);A.v.visible=av;A.ve.visible=ve;if(lp!==undefined)CMD.lpG.visible=lp;if(U)U.on.value=fo;fillL.color.copy(fc);ctVolta(e);}}
/* a soleira não tem piso em nenhum dos dois lados: a pessoa segue no passo em que vinha até o piso seguinte */
function cwDesliza(to,d){const A=CMD.acc,den=to==='caldeiras',k=den?-1.15:1.2,p1=F.p.clone();p1.x=d.c.x+d.n[0]*k;p1.z=d.c.z+d.n[1]*k;if(den){if(d.c.x>0)p1.z=d.pz||6.5*Math.sign(d.c.z);const h=surfY(WALK.caldeiras.surf,Z0,p1.x,p1.z,d.c.y+.1);p1.y=h===null?d.c.y+.1:h;}else{p1.y=d.c.x<0?A.py:d.c.y-.09;const q=NAV.d&&navNear(p1.x,p1.y,p1.z,.5);if(q)p1.set(q[0],q[1],q[2]);}
 A.gl={to,d,p0:F.p.clone(),p1,t:0,T:Math.max(.35,Math.hypot(p1.x-F.p.x,p1.z-F.p.z)/1.5)};return true;}
function cwGlide(dt){const A=CMD.acc,g=A.gl;if(!S.fp||S.visit||S.walk!==(g.to==='ponte'?'caldeiras':'ponte')&&S.walk!==g.to){A.gl=null;return;}g.t=Math.min(1,g.t+dt/g.T);F.p.lerpVectors(g.p0,g.p1,g.t);F.ys=undefined;const s=((F.p.x-g.d.c.x)*g.d.n[0]+(F.p.z-g.d.c.z)*g.d.n[1])*(g.to==='caldeiras'?1:-1);if(S.walk!==g.to&&s<0)accTroca(g.to,g.d,1);if(g.t>=1){A.gl=null;if(S.walk!==g.to)accTroca(g.to,g.d);}}
