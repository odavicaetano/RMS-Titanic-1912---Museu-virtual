
/* ===== MÓDULO 3g - tocar com o arco (violino 1, violino 2, violoncelo e trio da sala de recepção) =====
   No reprodutor do conjunto, “Tocar canções com o arco” abre a escolha: Violino 1, Violino 2, Violoncelo ou Trio. A câmera fica
   travada e arrastar na tela para os lados passa o arco (a velocidade dá o volume; parado, não soa).
   · Com uma canção, cada arcada nova toca a próxima nota da parte, no tempo do visitante; os outros instrumentos ligados tocam o
     trecho correspondente. No Trio, o mesmo gesto conduz as três partes, respeitando as entradas e as pausas de cada uma.
   · No “Modo livre” (primeiro item da lista), o eixo vertical troca de corda e os botões escolhem a nota (primeira posição).
   “Sair e escutar” passa a canção ao automático a partir da próxima nota e libera a caminhada; os arcos seguem as suas partes.
   Som: as mesmas amostras gravadas das cordas, sustentadas em laço enquanto o arco se move; sem amostra, a síntese de corda do museu. */
const ARCO={on:false,busy:false,role:null,v:null,bow:null,home:null,u:.5,uT:.5,str:2,fing:0,seq:null,ix:0,songId:null,
 voice:null,tv:{},tl:{},tm:{},ts:{},tsf:{},th:{},trio:null,spd:0,spdT:0,drag:false,pid:null,px:0,py:0,pt:0,dir:0,run:0,raf:0,anim:0,keyBow:false,kdir:1,kt:0,prev:null,L:.75,acc:{v1:true,v2:true,vc:true},parts:null,seqT:null};
const ARCO_OPEN={violin:[55,62,69,76],cello:[36,43,50,57]},ARCO_FING=[0,2,4,5,7];
const ARCO_NM={v1:'Violino 1',v2:'Violino 2',vc:'Violoncelo',trio:'Trio'},ARCO_SN={violin:['Sol','Ré','Lá','Mi'],cello:['Dó','Sol','Ré','Lá']};
function arcoInst(r){return (r||ARCO.role)==='vc'?'cello':'violin';}
/* corda de uma nota (oitavas trazidas para a extensão da primeira posição) */
function arcoStrOf(m,inst){const op=ARCO_OPEN[inst];while(m<op[0])m+=12;while(m>op[3]+14)m-=12;let s=0;for(let i=0;i<4;i++)if(op[i]<=m)s=i;return s;}
/* pose do arco no referencial do instrumento v: crina sobre a corda s, perpendicular às cordas, inclinado para tocar só nela; u = ponto do arco em contato */
const _aT=new T.Vector3();
function arcoPoseOf(v,s,u,L,m4,lift){const br=v.userData.br,q=s-1.5,yc=br.y+(br.fbEnd-br.y)*.32,t=(yc-br.y)/(br.yNut-br.y);
 const zc=br.z+(br.zNut-br.z)*t,xs=q*(br.dxb+(br.dxn-br.dxb)*t),th=-q*.17,d=new T.Vector3(Math.cos(th),0,Math.sin(th)),up=new T.Vector3(-Math.sin(th),0,Math.cos(th));
 const b3=new T.Vector3().crossVectors(d,up),xh=(.08+.84*u)*L,O=new T.Vector3(xs,yc,zc+.0012).addScaledVector(d,-xh).addScaledVector(up,.022+(lift||0));
 return m4.makeBasis(d,up,b3).setPosition(O);}
function arcoPose(m4){return arcoPoseOf(ARCO.v,ARCO.str,ARCO.u,ARCO.L,m4);}
const _aM=new T.Matrix4();
/* no Trio os três arcos seguem o mesmo gesto, cada um na corda da sua nota; a parte em pausa ergue o arco das cordas */
function arcoApply(){if(ARCO.role==='trio'){['v1','v2','vc'].forEach(r=>{const b=STR.bows[r],v=STR.items[r];if(!b||!v||b.parent!==v)return;arcoPoseOf(v,ARCO.tsf[r],ARCO.u,b.userData.L||.75,_aM,ARCO.tlf?.[r]||0).decompose(b.position,b.quaternion,_aT);});return;}
 arcoPose(_aM).decompose(ARCO.bow.position,ARCO.bow.quaternion,_aT);}
function arcoInGrp(world){return new T.Matrix4().copy(STR.grp.matrixWorld).invert().multiply(world);}
/* animação de um objeto (arco) entre duas matrizes no grupo do conjunto, com um arco de subida; h guarda o identificador da animação */
function arcoTweenObj(obj,h,from,to,ms,lift,done){const p0=new T.Vector3(),q0=new T.Quaternion(),p1=new T.Vector3(),q1=new T.Quaternion(),s=new T.Vector3();from.decompose(p0,q0,s);to.decompose(p1,q1,s);
 const t0=performance.now();cancelAnimationFrame(h.anim);const step=()=>{const k=Math.min(1,(performance.now()-t0)/ms),e=k<.5?2*k*k:1-Math.pow(-2*k+2,2)/2;
  obj.position.lerpVectors(p0,p1,e);obj.position.y+=Math.sin(Math.PI*e)*lift;obj.quaternion.copy(q0).slerp(q1,e);if(k<1)h.anim=requestAnimationFrame(step);else{h.anim=0;if(done)done();}};step();}
function arcoTween(from,to,ms,lift,done){arcoTweenObj(ARCO.bow,ARCO,from,to,ms,lift,done);}
function arcoHomeMat(role){const h=STR.bowHome[role];h.parent.updateMatrixWorld(true);return arcoInGrp(new T.Matrix4().multiplyMatrices(h.parent.matrixWorld,new T.Matrix4().compose(h.p,h.q,new T.Vector3(1,1,1))));}
/* trajetória do arco para uma parte (eventos [t ms, nota, duração ms]): arcadas alternadas, deslocamento proporcional à duração; notas muito
   rápidas e ligadas seguem na mesma arcada; nas pausas o arco repousa. A mesma trajetória guia o visitante e anima os arcos automáticos. */
function arcoPath(ev,inst){const op=ARCO_OPEN[inst],segs=[];let u=.5,dir=-1,lastEnd=-1e9;
 for(const e of ev){const t0=e[0],d=Math.max(90,e[2]||300);let m=e[1];while(m<op[0])m+=12;while(m>op[3]+14)m-=12;let s=0;for(let i=0;i<4;i++)if(op[i]<=m)s=i;
  const slur=d<170&&t0-lastEnd<45&&segs.length&&segs[segs.length-1].t1-segs[segs.length-1].t0<170;if(!slur)dir=-dir;
  const du=Math.min(.78,.1+d/2000);if(u+dir*du>.94||u+dir*du<.06)dir=-dir;const u1=Math.max(.06,Math.min(.94,u+dir*du));
  segs.push({t0,t1:t0+d,u0:u,u1,m,s});u=u1;lastEnd=t0+d;}return segs;}
function arcoAt(segs,t){if(!segs||!segs.length)return {u:.5,s:2,m:null,on:false,i:-1};let lo=0,hi=segs.length-1;if(t<segs[0].t0){const g=segs[0];return {u:g.u0,s:g.s,m:null,on:false,i:-1,next:g};}
 while(lo<hi){const mid=(lo+hi+1)>>1;if(segs[mid].t0<=t)lo=mid;else hi=mid-1;}const g=segs[lo];
 if(t<g.t1){const k=(t-g.t0)/(g.t1-g.t0),e=.4*k+.6*(.5-.5*Math.cos(Math.PI*k));return {u:g.u0+(g.u1-g.u0)*e,s:g.s,m:g.m,on:true,i:lo,dir:Math.sign(g.u1-g.u0)};}
 const n=segs[lo+1];return {u:g.u1,s:n?n.s:g.s,m:null,on:false,i:lo,next:n};}
/* câmera do instrumento: inteiro, acima do painel */
function arcoFit(){
 // A altura livre pode mudar ao abrir a pauta ou girar o telefone.
 const frame=ARCO.frame,freeH=Math.max(.25,1-2*VO.ty/innerHeight),freeW=Math.max(.3,cam.aspect*(1-2*VO.tx/innerWidth));
 const span=Math.max(frame.length/(freeH*.86),ARCO.L/(freeW*.94));
 F.fovT=Math.max(43,Math.min(103,Math.atan(span/(2*frame.distance))*360/Math.PI));
}
function arcoView(){
 const v=ARCO.v;v.updateMatrixWorld(true);
 const {br,len,tipY}=v.userData,vc=ARCO.role==='vc',low=tipY??len[0];
 const P=v.localToWorld(new T.Vector3(0,(low+len[1])/2,br.z*.5));
 const n=new T.Vector3(0,0,1).transformDirection(v.matrixWorld);
 const eye=P.clone().addScaledVector(n,vc?1.8:1.0);eye.y+=vc?.27:.14;
 const d=P.clone().sub(eye),yaw=Math.atan2(-d.x,-d.z);
 const rt=new T.Vector3(Math.cos(yaw),0,-Math.sin(yaw));
 ARCO.sx=new T.Vector3(1,0,0).transformDirection(v.matrixWorld).dot(rt)>0?-1:1;
 ARCO.frame={length:len[1]-low,distance:d.length()};arcoFit();
 strGlide({p:new T.Vector3(eye.x,eye.y-1.62,eye.z),yaw,pitch:Math.max(-1.35,Math.atan2(d.y,Math.hypot(d.x,d.z)))},900);
}
function arcoLoad(role){if(!ac())return;const inst=arcoInst(role),lo=inst==='cello'?36:55;for(let r=lo;r<=lo+36;r+=3){const k=inst+':'+r;if(!STRREADY.has(k))strSample(inst,r).then(s=>STRREADY.set(k,s)).catch(()=>{});}}
/* partes do arranjo da música (as mesmas do conjunto) */
const ARCO_ARR={};
async function arcoParts(id){if(ARCO_ARR[id])return ARCO_ARR[id];const ev=await trkEvents(id);if(!ev)return null;const P={};trkArrange(ev,'cordas').forEach(p=>P[p[0]]=p[1]);
 try{strPrepare(Object.keys(P).flatMap(r=>P[r].map(e=>[e[0],e[1],e[2],r])));}catch(_){}return ARCO_ARR[id]=P;}
async function arcoSeq(){const id=ARCO.songId||STR.songId,role=ARCO.role;ARCO.songId=id;ARCO.parts=null;ARCO.seqT=null;ARCO.seq=null;ARCO.trio=null;ARCO.ix=0;arcoUIupd();
 if(id==='livre'){musicFrame();return;}
 try{const P=await arcoParts(id);if(!P||!ARCO.on||ARCO.role!==role||ARCO.songId!==id)return;ARCO.parts=P;const op=ARCO_OPEN[arcoInst()],fold=m=>{while(m<op[0])m+=12;while(m>op[3]+14)m-=12;return m;};
  if(role==='trio'){/* passos do trio: ataques das três partes juntos (até 35 ms); em cada passo, a nota e o fim de cada parte que entra */
   const ev=[];['v1','v2','vc'].forEach(r=>(P[r]||[]).forEach(e=>ev.push([e[0],e[1],e[2],r])));ev.sort((a,b)=>a[0]-b[0]);const st=[];
   for(const e of ev){let q=st[st.length-1];if(!q||e[0]-q.t>35){q={t:e[0],n:{}};st.push(q);}const c=q.n[e[3]];if(!c||e[1]>c[0])q.n[e[3]]=[e[1],e[0]+Math.max(90,e[2]||300)];}
   ARCO.trio=st;ARCO.seqT=st.map(q=>q.t);ARCO.seq=st.map(q=>fold(Math.max(...Object.values(q.n).map(n=>n[0]))));}
  else{const part=P[role]||[];ARCO.seqT=part.map(e=>e[0]);ARCO.seq=part.map(e=>fold(e[1]));}}catch(_){}arcoUIupd();musicFrame();}
/* no seu tempo: a cada arcada, os instrumentos ligados tocam o trecho do arranjo entre esta nota e a próxima, no andamento original */
function arcoAcc(i){const P=ARCO.parts,T0=ARCO.seqT;if(!P||!T0||!AC)return;MUS.voices=MUS.voices.filter(v=>v.end>AC.currentTime);const on=['v1','v2','vc'].filter(r=>r!==ARCO.role&&ARCO.acc[r]);if(!on.length)return;const dest=trkBus();if(!dest)return;
 const t0=T0[i],t1=i+1<T0.length?T0[i+1]:t0+1600,now=AC.currentTime+.02;
 on.forEach(r=>(P[r]||[]).forEach(e=>{if(e[0]>=t0-20&&e[0]<t1-20)strNote(r,e[1],now+Math.max(0,e[0]-t0)/1000,e[2]/1000,dest,e[3]);}));}
/* música escolhida no seletor (o mesmo do reprodutor): vale para o arco e para o conjunto */
function arcoStop(){ARCO.drag=false;ARCO.pid=null;ARCO.keyBow=false;ARCO.spdT=0;arcoRelease(true);if(MUS.state==='idle')trkSilence();MUS.mute=null;}
function arcoSong(id){if(!ARCO.on||id===ARCO.songId||(id==='livre'&&ARCO.role==='trio'))return;arcoStop();ARCO.songId=STR.songId=id;arcoSeq();arcoUI();}
function arcoNote(){const op=ARCO_OPEN[arcoInst()];if(ARCO.songId!=='livre'){if(!ARCO.seq||!ARCO.seq.length)return null;const i0=ARCO.ix%ARCO.seq.length,m=ARCO.seq[i0];ARCO.ix=i0+1;arcoAcc(i0);ARCO.str=arcoStrOf(m,arcoInst());arcoUIupd();return m;}
 return op[ARCO.str]+ARCO_FING[ARCO.fing];}
/* voz: amostra em laço (ou síntese) com volume e brilho guiados pela velocidade do arco, e vibrato que entra devagar */
function arcoMake(m,inst){const a=ac();if(!a||m==null)return null;if(a.state!=='running')a.resume().catch(()=>{});const dest=trkBus();if(!dest)return null;
 const vc=inst==='cello',root=strRoot(inst,m),smp=STRREADY.get(inst+':'+root),now=a.currentTime;
 const g=a.createGain();g.gain.value=0;const lp=a.createBiquadFilter();lp.type='lowpass';lp.Q.value=.4;lp.frequency.value=vc?1800:2800;lp.connect(g);g.connect(dest);
 try{const sd=a.createGain();sd.gain.value=vc?.34:.28;g.connect(sd);sd.connect(strRoom(dest));}catch(_){}
 let src,level;if(smp){src=a.createBufferSource();src.buffer=smp.buf;const D=smp.buf.duration;src.loop=true;src.loopStart=Math.min(.45,D*.35);src.loopEnd=Math.max(src.loopStart+.25,D-.15);
  src.playbackRate.value=Math.pow(2,(m-root)/12);level=Math.min(.7,(vc?.06:.052)/smp.rms);}
 else{src=a.createOscillator();src.setPeriodicWave(strWave(vc));src.frequency.value=440*Math.pow(2,(m-69)/12);level=vc?.09:.07;}
 const vib=a.createOscillator(),vg=a.createGain();vib.frequency.value=vc?4.8:5.6;vg.gain.setValueAtTime(0,now);vg.gain.linearRampToValueAtTime(vc?6:8,now+.5);vib.connect(vg);
 try{vg.connect(src.detune);}catch(_){}vib.start(now);src.connect(lp);src.start(now,smp?Math.min(.06,smp.buf.duration*.05):0);return {src,g,lp,vib,level,vc,m};}
function arcoVoice(m){arcoRelease();const v=arcoMake(m,arcoInst());if(v)ARCO.voice=v;}
function arcoDrop(v,fast){if(!v||!AC)return;const now=AC.currentTime;try{v.g.gain.cancelScheduledValues(now);v.g.gain.setTargetAtTime(0,now,fast?.02:.09);v.src.stop(now+.7);v.vib.stop(now+.7);}catch(_){}}
function arcoRelease(fast){arcoDrop(ARCO.voice,fast);ARCO.voice=null;Object.keys(ARCO.tv).forEach(r=>{arcoDrop(ARCO.tv[r],fast);ARCO.tv[r]=null;});}
function arcoSounding(){return !!ARCO.voice||Object.values(ARCO.tv).some(v=>v);}
/* Trio: cada arcada avança um passo; a parte que entra toca a sua nota; a que continua sustenta; a que termina cala */
function arcoTrioStroke(){const st=ARCO.trio;if(!st||!st.length)return;const i=ARCO.ix%st.length,q=st[i];if(i===0)ARCO.tl={};ARCO.ix=i+1;
 ['v1','v2','vc'].forEach(r=>{const n=q.n[r];
  if(n){arcoDrop(ARCO.tv[r]);ARCO.tv[r]=arcoMake(n[0],arcoInst(r));ARCO.tl[r]=n[1];ARCO.tm[r]=n[0];ARCO.ts[r]=arcoStrOf(n[0],arcoInst(r));}
  else if(ARCO.tl[r]>q.t+30){if(!ARCO.tv[r])ARCO.tv[r]=arcoMake(ARCO.tm[r],arcoInst(r));}
  else if(ARCO.tv[r]){arcoDrop(ARCO.tv[r]);ARCO.tv[r]=null;}});
 arcoUIupd();}
function arcoStroke(){if(ARCO.role==='trio'){arcoTrioStroke();return;}arcoVoice(arcoNote());}
/* movimento do arco: deslocamento horizontal em frações do comprimento do arco; inversão de sentido começa nova arcada */
/* tremores não contam: uma arcada nova pede inversão depois de um trecho de arco, ou um começo decidido */
function arcoMove(du,dt){let nu=Math.max(0,Math.min(1,ARCO.uT+du));const real=nu-ARCO.uT,dir=Math.sign(du);
 if(dir&&ARCO.dir&&dir!==ARCO.dir&&ARCO.run>.06){ARCO.run=0;arcoStroke();}if(dir)ARCO.dir=dir;
 ARCO.run+=Math.abs(real);if(!arcoSounding()&&ARCO.run>.025)arcoStroke();ARCO.uT=nu;ARCO.spdT=Math.max(ARCO.spdT*.5,Math.abs(real)/Math.max(.008,dt));}
function arcoStrFromY(y){if(ARCO.songId!=='livre'||ARCO.role==='trio')return;const r=cv.getBoundingClientRect(),s=Math.max(0,Math.min(3,3-Math.floor((y-r.top)/Math.max(1,r.height)*4)));ARCO.py=y;
 if(s!==ARCO.str){ARCO.str=s;arcoUIupd();if(ARCO.voice)arcoStroke();}}
function arcoLoop(){if(!ARCO.on)return;ARCO.raf=requestAnimationFrame(arcoLoop);const now=performance.now();
 if(ARCO.keyBow&&!ARCO.busy){const dt=Math.min(.05,(now-(ARCO.kt||now))/1000);ARCO.kt=now;let du=ARCO.kdir*dt*.7;
  /* com a barra de espaço presa, o arco vai e volta: no Modo livre a nota é rearticulada; numa canção, só a próxima tecla avança */
  if(ARCO.uT+du>.97||ARCO.uT+du<.03){ARCO.kdir*=-1;du=-du;ARCO.run=0;if(ARCO.songId==='livre')arcoStroke();}
  ARCO.uT+=du;ARCO.spdT=.7;}
 ARCO.spd+=(ARCO.spdT-ARCO.spd)*.3;ARCO.spdT*=ARCO.keyBow?1:.82;ARCO.u+=(ARCO.uT-ARCO.u)*.45;
 if(ARCO.role==='trio'){ARCO.tlf=ARCO.tlf||{};['v1','v2','vc'].forEach(r=>{const s0=ARCO.ts[r]??(r==='vc'?1:2);ARCO.tsf[r]=(ARCO.tsf[r]??s0)+(s0-(ARCO.tsf[r]??s0))*.25;ARCO.tlf[r]=(ARCO.tlf[r]||0)+((ARCO.tv[r]?0:.018)-(ARCO.tlf[r]||0))*.2;});}
 if(!ARCO.busy)arcoApply();
 if(AC){const k=Math.min(1,ARCO.spd/.8),t=AC.currentTime;[ARCO.voice,...Object.values(ARCO.tv)].forEach(v=>{if(!v)return;v.g.gain.setTargetAtTime(v.level*Math.pow(k,.7),t,.035);v.lp.frequency.setTargetAtTime((v.vc?1300:2000)+(v.vc?2400:4000)*k,t,.05);});}}
function arcoEnter(role){if(ARCO.on||ARCO.busy||!S.strLock)return;const trio=role==='trio',roles=trio?['v1','v2','vc']:[role];
 if(trio&&STR.songId==='livre')return;if(!roles.every(r=>STR.items[r]&&STR.items[r].userData.br&&STR.bows&&STR.bows[r]))return;
 /* do automático para o manual: os arcos que estão tocando passam ao visitante; os outros voltam às estantes */
 const view=STR.glideTo||F;roles.forEach(r=>{const a=autoState(r);cancelAnimationFrame(a.anim);a.st='home';});autoRelease(['v1','v2','vc'].filter(r=>!roles.includes(r)));
 if(MUS.state!=='idle'&&MUS.inst!=='piano')trkStop();STR.pick=false;
 Object.assign(ARCO,{on:true,busy:true,role,songId:STR.songId,v:trio?null:STR.items[role],bow:trio?null:STR.bows[role],L:trio?.75:(STR.bows[role].userData.L||.75),u:.5,uT:.5,str:role==='vc'?1:2,fing:0,ix:0,seq:null,seqT:null,parts:null,trio:null,spd:0,spdT:0,drag:false,keyBow:false,
  tv:{},tl:{},tm:{},ts:{v1:2,v2:2,vc:1},tsf:{v1:2,v2:2,vc:1},tlf:{v1:.018,v2:.018,vc:.018},sx:1,home:trio?null:STR.bowHome[role],prev:{p:view.p.clone(),yaw:view.yaw,pitch:view.pitch,fov:F.fovT}});STR.bow=true;
 roles.forEach(r=>arcoLoad(r));arcoUI();
 if(trio){const v=STR.view;ARCO.frame=null;F.fovT=v.fov;strGlide({p:strEye(v.yaw,v.pitch),yaw:v.yaw,pitch:v.pitch},700);}else arcoView();
 arcoSeq();let n=roles.length;STR.grp.updateMatrixWorld(true);
 roles.forEach(r=>{const b=STR.bows[r],v=STR.items[r],h=trio?(ARCO.th[r]||(ARCO.th[r]={anim:0})):ARCO;STR.grp.attach(b);b.updateMatrix();const from=b.matrix.clone();v.updateMatrixWorld(true);
  const to=arcoInGrp(new T.Matrix4().multiplyMatrices(v.matrixWorld,arcoPoseOf(v,trio?ARCO.ts[r]:ARCO.str,.5,b.userData.L||.75,new T.Matrix4(),trio?.018:0)));
  arcoTweenObj(b,h,from,to,950,.28,()=>{if(!ARCO.on)return;v.attach(b);if(--n===0){ARCO.busy=false;arcoApply();}});});
 cancelAnimationFrame(ARCO.raf);ARCO.raf=requestAnimationFrame(arcoLoop);}
/* volta ao reprodutor (ou sai): os arcos do visitante voltam às estantes; noCam deixa a câmera com quem chamou */
function arcoExit(now,noCam){if(!ARCO.on)return;arcoStop();const trio=ARCO.role==='trio',roles=trio?['v1','v2','vc']:[ARCO.role],p=ARCO.prev;
 autoRelease(['v1','v2','vc'].filter(r=>!roles.includes(r)),!!now);ARCO.on=false;ARCO.frame=null;ARCO.drag=false;ARCO.keyBow=false;STR.bow=false;cancelAnimationFrame(ARCO.raf);
 let n=roles.length;ARCO.busy=!now;
 roles.forEach(r=>{const bow=STR.bows[r],h=STR.bowHome[r],hd=trio?(ARCO.th[r]||(ARCO.th[r]={anim:0})):ARCO;cancelAnimationFrame(hd.anim);
  const fin=()=>{h.parent.attach(bow);bow.position.copy(h.p);bow.quaternion.copy(h.q);if(--n===0)ARCO.busy=false;};
  if(now)fin();else{STR.grp.updateMatrixWorld(true);STR.grp.attach(bow);bow.updateMatrix();arcoTweenObj(bow,hd,bow.matrix.clone(),arcoHomeMat(r),850,.22,fin);}});
 if(!now&&!noCam&&p){strGlide({p:p.p,yaw:p.yaw,pitch:p.pitch},800);F.fovT=p.fov;}
 if(S.strLock&&!now)strUI();}
/* “Sair e escutar” com uma canção no arco: o automático continua da próxima nota (sem repetir a última), com as mesmas partes
   ligadas e o mesmo volume; os arcos do visitante passam direto ao automático, sem voltar à estante */
function arcoListen(){if(!ARCO.on||ARCO.busy||ARCO.songId==='livre'||!ARCO.seqT)return;const id=ARCO.songId,trio=ARCO.role==='trio',T0=ARCO.seqT,i=ARCO.ix;
 const from=i>0&&i<T0.length?T0[i]:0,mute=trio?[]:['v1','v2','vc'].filter(r=>r!==ARCO.role&&!ARCO.acc[r]);
 arcoRelease(false);if(MUS.state==='idle')trkSilence();ARCO.on=false;ARCO.frame=null;ARCO.drag=false;ARCO.keyBow=false;STR.bow=false;cancelAnimationFrame(ARCO.raf);
 MUS.mute=mute.length?new Set(mute):null;trkRestoreGain();trkPlay(id,'cordas',{from});strExit(false,true);}
/* ---- arcos automáticos: com o conjunto tocando (com o painel aberto ou depois de “Sair e escutar”), cada arco segue a trajetória da sua
   parte pelo relógio do áudio; pausado, congela; ao parar ou terminar, ergue-se das cordas e volta à estante ---- */
const AUTO={r:{},song:null,raf:0,segs:null,loading:false};
function autoState(r){return AUTO.r[r]||(AUTO.r[r]={st:'home',anim:0});}
function autoEngage(r){if(ARCO.busy&&(ARCO.role===r||ARCO.role==='trio'))return;const a=autoState(r);if(a.st==='on'||a.st==='going')return;a.sf=r==='vc'?1:2;a.uf=.5;a.lf=0;a.lt=0;const bow=STR.bows[r],v=STR.items[r];if(!bow||!v)return;a.st='going';arcoLoad(r);
 STR.grp.updateMatrixWorld(true);STR.grp.attach(bow);bow.updateMatrix();v.updateMatrixWorld(true);const to=arcoInGrp(new T.Matrix4().multiplyMatrices(v.matrixWorld,arcoPoseOf(v,r==='vc'?1:2,.5,bow.userData.L||.75,new T.Matrix4())));
 arcoTweenObj(bow,a,bow.matrix.clone(),to,900,.25,()=>{if(a.st!=='going')return;v.attach(bow);a.st='on';});}
function autoRelease(list,now){list.forEach(r=>{const a=autoState(r);if(a.st==='home'||a.st==='back')return;const bow=STR.bows[r],h=STR.bowHome[r];cancelAnimationFrame(a.anim);
 const fin=()=>{h.parent.attach(bow);bow.position.copy(h.p);bow.quaternion.copy(h.q);a.st='home';};if(now){fin();return;}a.st='back';STR.grp.updateMatrixWorld(true);STR.grp.attach(bow);bow.updateMatrix();arcoTweenObj(bow,a,bow.matrix.clone(),arcoHomeMat(r),850,.22,fin);});}
function autoHand(role){const a=autoState(role);cancelAnimationFrame(a.anim);a.st='home';autoRelease(['v1','v2','vc'].filter(r=>r!==role));}
/* pose automática: velocidade do arco com aceleração e desaceleração (arcoAt), troca de corda suave pelo ângulo do arco (sem saltos),
   e o arco se ergue um pouco das cordas nas pausas longas; tudo amortecido no tempo real para não tremer */
function autoPose(r,t){const a=AUTO.r[r];if(!a||a.st!=='on'||!AUTO.segs||!AUTO.segs[r])return;const bow=STR.bows[r],v=STR.items[r],p=arcoAt(AUTO.segs[r],t);
 const now=performance.now(),dt=Math.min(.1,(now-(a.lt||now))/1000);a.lt=now;
 let ts=p.s;if(!p.on&&p.next&&p.next.t0-t<260)ts=p.next.s;
 const gap=!p.on&&p.next?p.next.t0-t:(p.on?0:999),tl=!p.on&&gap>380?.014:0;
 if(a.sf===undefined){a.sf=ts;a.lf=tl;a.uf=p.u;}else{a.sf+=(ts-a.sf)*(1-Math.exp(-dt*14));a.lf+=(tl-a.lf)*(1-Math.exp(-dt*9));a.uf+=(p.u-a.uf)*(1-Math.exp(-dt*30));}
 /* um pequeno balanço próprio de cada músico evita movimentos idênticos */const w=Math.sin(t/1000*(r==='v1'?.7:r==='v2'?.9:.55))*.015;arcoPoseOf(v,a.sf,Math.max(.03,Math.min(.97,a.uf+w)),bow.userData.L||.75,new T.Matrix4(),a.lf).decompose(bow.position,bow.quaternion,_aT);}
async function autoSong(id){if(AUTO.song===id&&AUTO.segs)return;AUTO.song=id;AUTO.segs=null;const P=await arcoParts(id);if(!P||AUTO.song!==id)return;const S2={};['v1','v2','vc'].forEach(r=>{if(P[r]&&P[r].length)S2[r]=arcoPath(P[r],arcoInst(r));});AUTO.segs=S2;}
function autoLoop(){AUTO.raf=requestAnimationFrame(autoLoop);if(!STR.grp||!STR.bows)return;
 const mine=ARCO.on?(ARCO.role==='trio'?['v1','v2','vc']:[ARCO.role]):[],roles=['v1','v2','vc'].filter(r=>!mine.includes(r));
 if(MUS.inst!=='cordas'||MUS.state==='idle'){autoRelease(roles);return;}
 if(AUTO.song!==MUS.song)autoSong(MUS.song);if(!AUTO.segs)return;
 const on=roles.filter(r=>AUTO.segs[r]&&!MUS.mute?.has(r));
 on.forEach(autoEngage);autoRelease(roles.filter(r=>!on.includes(r)));
 /* pausado: congela a pose */if(MUS.state!=='playing')return;const t=trkNow()*1000;on.forEach(r=>autoPose(r,t));}
AUTO.raf=requestAnimationFrame(autoLoop);
/* Interface dos instrumentos de cordas */
const ARCO_BOW='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 19L20 4"/><path d="M5 20.5L21.5 6" opacity=".55"/><path d="M3 19l2 1.5M20 4l1.5 2"/></svg>';
const ARCO_IC='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M10 3.4v6"/><circle cx="10" cy="2.7" r=".8"/><path d="M10 9.2c-2.1 0-3.4 1.1-3.4 2.7 0 1 .6 1.6 1.1 2-.9.5-1.7 1.4-1.7 2.9 0 2.3 1.8 4 4 4s4-1.7 4-4c0-1.5-.8-2.4-1.7-2.9.5-.4 1.1-1 1.1-2 0-1.6-1.3-2.7-3.4-2.7z"/><path d="M8.7 16h2.6M10 16v3.1" stroke-width="1.3"/><path d="M18.6 3v18M18.6 3c1 .3 1.3 1 1.3 1.8V19c0 .8-.4 1.3-1.3 1.6" stroke-width="1.3"/></svg>';
const ARCO_VC='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2.9v3.6"/><circle cx="12" cy="2.2" r=".8"/><path d="M12 6.4c-2.6 0-4.1 1.3-4.1 3.2 0 1.2.7 1.9 1.3 2.4-1.1.6-2.1 1.7-2.1 3.5 0 2.7 2.2 4.5 4.9 4.5s4.9-1.8 4.9-4.5c0-1.8-1-2.9-2.1-3.5.6-.5 1.3-1.2 1.3-2.4 0-1.9-1.5-3.2-4.1-3.2z"/><path d="M12 20v2.6"/><path d="M10.4 14.6h3.2M12 14.6v3.2" stroke-width="1.3"/></svg>';
const ARCO_SPK='<svg class="spk" viewBox="0 0 24 24" aria-hidden="true"><path d="M11 5L6 9H3v6h3l5 4z"/><path d="M15.5 8.5a5 5 0 0 1 0 7"/><path d="M18.5 5.5a9 9 0 0 1 0 13"/></svg>',ARCO_MUTE='<svg class="spk" viewBox="0 0 24 24" aria-hidden="true"><path d="M11 5L6 9H3v6h3l5 4z"/><path d="M16 9.5l5 5M21 9.5l-5 5"/></svg>';
const ARCO_TRIO='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 4v5.2"/><circle cx="5" cy="11.1" r="1.9"/><circle cx="5" cy="14.8" r="2.4"/><path d="M12 2.5v5.2"/><circle cx="12" cy="9.9" r="2.2"/><circle cx="12" cy="14.4" r="2.9"/><path d="M19 4v5.2"/><circle cx="19" cy="11.1" r="1.9"/><circle cx="19" cy="14.8" r="2.4"/></svg>';
const ARCO_NN=['Dó','Dó♯','Ré','Ré♯','Mi','Fá','Fá♯','Sol','Sol♯','Lá','Lá♯','Si'];
function arcoBowsRow(){return '<button type="button" class="pl-bowbtn" data-pl="bows" aria-expanded="false">'+ARCO_BOW+'<span>Tocar canções com o arco</span></button>';}
function arcoRoles(){return '<div class="pl-roles" hidden>'+['v1','v2','vc','trio'].map(r=>'<button type="button" data-ab="'+r+'">'+(r==='trio'?ARCO_TRIO:r==='vc'?ARCO_VC:ARCO_IC)+'<span>'+ARCO_NM[r]+'</span></button>').join('')+'</div>';}
function arcoPanel(sel){const trio=ARCO.role==='trio';
 return '<div class="ar-head"><span class="ar-nm"></span><span class="ar-st"></span>'+
  '<button type="button" class="ar-back" data-a="back" aria-label="Reprodutor">'+plSvg('note')+'<span>Reprodutor</span></button>'+
  musicButton('exit','x','Sair')+'</div>'+
  '<div class="music-line solo">'+trkOptions(sel,!trio)+'</div>'+
  '<div class="ar-notes"></div><div class="ar-alt"></div>'+
  '<div class="ar-f">'+ARCO_FING.map((_,i)=>'<button type="button" data-f="'+i+'"></button>').join('')+'</div>'+
  '<div class="ar-acc">'+(trio?'':['v1','v2','vc'].filter(r=>r!==ARCO.role).map(r=>'<button type="button" data-acc="'+r+'">'+(r==='vc'?ARCO_VC:ARCO_IC)+'<span>'+ARCO_NM[r]+'</span></button>').join(''))+musicListen()+'</div>';
}
function arcoUI(){
 if(!PNO.ui||!ARCO.on)return;
 musicPanel('arco',ARCO.songId);
}
function arcoControls(){const u=PNO.ui,free=ARCO.songId==='livre';
 u.querySelector('.ar-nm').textContent=ARCO_NM[ARCO.role];
 u.querySelector('.ar-notes').hidden=free;u.querySelector('.ar-f').hidden=!free;u.querySelector('.pl-listen').hidden=free;
 u.querySelectorAll('[data-acc]').forEach(b=>{b.hidden=free;const on=ARCO.acc[b.dataset.acc];b.setAttribute('aria-pressed',String(on));b.querySelector('.spk')?.remove();b.insertAdjacentHTML('beforeend',on?ARCO_SPK:ARCO_MUTE);});
 const row=u.querySelector('.ar-acc');row.hidden=!Array.from(row.children).some(c=>!c.hidden);
 arcoUIupd();
}
// Diatônica: mi 4 na linha inferior da clave de sol e sol 2 na da clave de fá.
function arcoStaff(box,seq,idx){
 const key=[ARCO.role,ARCO.songId,idx].join('/');
 if(box.dataset.key===key)return;
 const move=box.dataset.key&&box.dataset.song===ARCO.songId;
 box.dataset.key=key;box.dataset.song=ARCO.songId;
 const notes=seq.slice(idx,idx+5),bottom=ARCO.role==='vc'?18:30;
 const names=notes.map(m=>ARCO_NN[m%12]);
 let staff='',marks='';
 for(let i=0;i<5;i++)staff+='<path d="M6 '+(20+6*i)+'h338" stroke="#8392a7" opacity=".48"/>';
 notes.forEach((m,i)=>{
  const step=(Math.floor(m/12)-1)*7+[0,0,1,1,2,3,3,4,4,5,5,6][m%12]-bottom;
  const x=35+i*70,y=44-step*3,up=step<4;
  const tint=i===0?'#e6c77e':'#bdc8d8';
  marks+='<g fill="'+tint+'">';
  for(let n=step<0?-2:10;step<0?n>=step:n<=step;n+=step<0?-2:2)
   marks+='<path d="M'+(x-11)+' '+(44-3*n)+'h22" stroke="'+tint+'"/>';
  if(names[i].endsWith('♯'))marks+='<text x="'+(x-17)+'" y="'+(y+5)+'">♯</text>';
  marks+='<ellipse cx="'+x+'" cy="'+y+'" rx="5.2" ry="3.7" transform="rotate(-18 '+x+' '+y+')"/>'+
   '<path d="M'+(x+(up?4.5:-4.5))+' '+y+'v'+(up?-17:17)+'" stroke="'+tint+'" stroke-width="1.6"/>'+
   '<text x="'+x+'" y="78" text-anchor="middle" font-size="'+(i===0?16:14)+'">'+names[i]+'</text></g>';
 });
 box.innerHTML='<svg viewBox="0 -7 350 91" role="img" aria-label="'+names.join(', ')+'">'+staff+'<g class="notes-moving">'+marks+'</g></svg>';
 const group=box.querySelector('.notes-moving');
 if(move&&group.animate&&!musicReduced())group.animate([{transform:'translateX(70px)'},{transform:'none'}],{duration:210,easing:'ease-out'});
}
function arcoUIupd(){
 const u=PNO.ui;if(!u||!ARCO.on)return;
 const e=u.querySelector('.ar-st');if(!e)return;
 const trio=ARCO.role==='trio',inst=arcoInst(),op=ARCO_OPEN[inst][ARCO.str],seq=ARCO.seq,free=ARCO.songId==='livre';
 e.textContent=free?ARCO_SN[inst][ARCO.str]:seq?Math.min(ARCO.ix,seq.length)+' / '+seq.length:'…';
 if(free)u.querySelectorAll('[data-f]').forEach(b=>{
  const i=+b.dataset.f,n=ARCO_NN[(op+ARCO_FING[i])%12];
  b.textContent=n;b.setAttribute('aria-label',n+(i?'':' (corda solta)'));b.setAttribute('aria-pressed',String(i===ARCO.fing));
 });
 const alt=u.querySelector('.ar-alt'),empty=!free&&!trio&&seq&&!seq.length;
 if(empty){
  alt.innerHTML='<span>Sem parte para este instrumento</span>'+['v1','v2','vc'].filter(r=>r!==ARCO.role&&ARCO.parts&&ARCO.parts[r]?.length)
   .map(r=>'<button type="button" data-to="'+r+'">'+ARCO_NM[r]+'</button>').join('');
 }else if(alt.firstChild)alt.textContent='';
 const L=u.querySelector('.pl-listen');if(L)L.disabled=!!empty||!seq;
 const nt=u.querySelector('.ar-notes');nt.hidden=!!empty||free;
 if(!nt.hidden){
  if(seq?.length)arcoStaff(nt,seq,ARCO.ix%seq.length);
  else{nt.textContent='';delete nt.dataset.key;}
 }
}
PNO.ui.addEventListener('click',e=>{
 const ab=e.target.closest('[data-ab]');
 if(ab&&S.strLock&&!ARCO.on){arcoEnter(ab.dataset.ab);return;}
 if(!ARCO.on)return;
 const t=e.target.closest('[data-a],[data-f],[data-acc],[data-to]');if(!t)return;
 const {to,acc,f,a}=t.dataset;
 if(to){const prev=ARCO.prev;arcoExit(true,true);PNO.ui.dataset.view='';arcoEnter(to);ARCO.prev=prev;return;}
 if(acc){ARCO.acc[acc]=!ARCO.acc[acc];if(!ARCO.acc[acc])trkMuteRole(acc);arcoUI();return;}
 if(f!==undefined){if(e.detail===0)arcoFinger(+f);return;}
 if(a==='back')arcoExit();
});
/* nota do Modo livre: vale já no toque, para um dedo segurar a nota enquanto o outro passa o arco */
function arcoFinger(i){ARCO.fing=i;arcoUIupd();if(ARCO.voice)arcoStroke();}
PNO.ui.addEventListener('pointerdown',e=>{const b=e.target.closest('[data-f]');if(!b||!ARCO.on)return;e.preventDefault();arcoFinger(+b.dataset.f);});
/* arraste na tela: captura antes do olhar em primeira pessoa e do toque fora do player; no ritmo, qualquer ponto da cena serve */
window.addEventListener('pointerdown',e=>{if(!ARCO.on||e.target!==cv)return;e.preventDefault();e.stopImmediatePropagation();const picker=PNO.ui.querySelector('.pl-song-picker');
 if(picker?.querySelector('[aria-expanded="true"]')){trkMenuOpen(picker,false,false);return;}
 if(ARCO.busy||e.button!==0||ARCO.drag)return;ac();
 ARCO.drag=true;ARCO.pid=e.pointerId;ARCO.px=e.clientX;ARCO.py=e.clientY;ARCO.pt=performance.now();ARCO.dir=0;ARCO.run=0;arcoStrFromY(e.clientY);try{cv.setPointerCapture(e.pointerId);}catch(_){}},true);
window.addEventListener('pointermove',e=>{if(!ARCO.on||!ARCO.drag||e.pointerId!==ARCO.pid)return;e.preventDefault();e.stopImmediatePropagation();const now=performance.now(),r=cv.getBoundingClientRect();
 arcoMove((ARCO.sx||1)*(e.clientX-ARCO.px)/Math.max(240,r.width*.55),(now-ARCO.pt)/1000);ARCO.px=e.clientX;ARCO.pt=now;if(Math.abs(e.clientY-ARCO.py)>r.height/8)arcoStrFromY(e.clientY);},true);
{const up=e=>{if(!ARCO.on||!ARCO.drag||e.pointerId!==ARCO.pid)return;e.stopImmediatePropagation();ARCO.drag=false;arcoRelease();};window.addEventListener('pointerup',up,true);window.addEventListener('pointercancel',up,true);}
['click','wheel','dblclick'].forEach(t=>window.addEventListener(t,e=>{if(ARCO.on&&e.target===cv)e.stopImmediatePropagation();},{capture:true,passive:true}));
/* teclado: Espaço passa o arco (cada toque, uma arcada), ↑ ↓ trocam de corda e 1–5 escolhem a nota (Modo livre) */
window.addEventListener('keydown',e=>{if(!ARCO.on||e.target.closest?.('.pl-song-picker')?.querySelector('[aria-expanded="true"]')||/INPUT|SELECT|TEXTAREA/.test((e.target&&e.target.tagName)||''))return;const k=e.key,free=ARCO.songId==='livre'&&ARCO.role!=='trio';
 if(k===' '){if(e.target.closest?.('button'))return;e.preventDefault();e.stopImmediatePropagation();
  if(!ARCO.keyBow&&!ARCO.busy&&!e.repeat){ac();ARCO.keyBow=true;ARCO.kt=performance.now();ARCO.run=0;arcoStroke();}return;}
 if((k==='ArrowUp'||k==='ArrowDown')&&free){e.preventDefault();e.stopImmediatePropagation();ARCO.str=Math.max(0,Math.min(3,ARCO.str+(k==='ArrowUp'?1:-1)));arcoUIupd();if(ARCO.voice)arcoStroke();return;}
 if(/^[1-5]$/.test(k)&&free){e.preventDefault();e.stopImmediatePropagation();arcoFinger(+k-1);return;}
 if(k.startsWith('Arrow')||/^[wasd]$/i.test(k)){e.stopImmediatePropagation();}},true);
window.addEventListener('keyup',e=>{if(ARCO.on&&e.key===' '&&ARCO.keyBow){e.preventDefault();e.stopImmediatePropagation();ARCO.keyBow=false;arcoRelease();}},true);
/* perder o foco solta o arco com o fim natural do som */
window.addEventListener('blur',()=>{if(!ARCO.on)return;ARCO.drag=false;ARCO.keyBow=false;arcoRelease();});
document.addEventListener('visibilitychange',()=>{
 if(document.hidden){ARCO.drag=false;ARCO.keyBow=false;arcoRelease();}
});
