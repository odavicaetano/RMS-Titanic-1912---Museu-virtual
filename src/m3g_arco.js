
/* ===== MÓDULO 3g — tocar com o arco (violino 1, violino 2 e violoncelo da sala de recepção) =====
   No player do conjunto, escolher um instrumento aproxima a câmera; o arco sai da estante numa curva suave e pousa sobre as cordas.
   Arrastar na tela para os lados passa o arco (a velocidade dá o volume; parado, não soa). Três jeitos de tocar:
   · Livre: o eixo vertical troca de corda e os botões escolhem a nota (primeira posição); os outros instrumentos podem tocar a música junto.
   · Acompanhado, no seu tempo: cada arcada toca a próxima nota da sua parte; os instrumentos ligados tocam o trecho correspondente.
   · Acompanhado, no ritmo: a música segue o andamento (50, 75 ou 100%); um ponto dourado numa trilha perto das cordas mostra onde o arco
     deve estar e um anel mostra o seu arco. O ritmo decide a nota que vale; o seu gesto produz o som.
   Com o conjunto tocando (Play no primeiro painel), os três arcos saem das estantes e executam as suas partes com as mesmas trajetórias.
   Som: as mesmas amostras gravadas das cordas, sustentadas em laço enquanto o arco se move; sem amostra, a síntese de corda do museu. */
const ARCO={on:false,busy:false,role:null,v:null,bow:null,home:null,u:.5,uT:.5,str:2,fing:0,mode:'tempo',guide:true,seq:null,ix:0,songId:null,
 voice:null,spd:0,spdT:0,drag:false,pid:null,px:0,py:0,pt:0,dir:0,run:0,raf:0,anim:0,keyBow:false,kdir:1,kt:0,prev:null,L:.75,acc:{v1:false,v2:false,vc:false},parts:null,seqT:null,accPlay:false};
const ARCO_OPEN={violin:[55,62,69,76],cello:[36,43,50,57]},ARCO_FING=[0,2,4,5,7];
const ARCO_NM={v1:'Violino 1',v2:'Violino 2',vc:'Violoncelo'},ARCO_SN={violin:['Sol','Ré','Lá','Mi'],cello:['Dó','Sol','Ré','Lá']};
function arcoInst(r){return (r||ARCO.role)==='vc'?'cello':'violin';}
/* pose do arco no referencial do instrumento v: crina sobre a corda s, perpendicular às cordas, inclinado para tocar só nela; u = ponto do arco em contato */
const _aT=new T.Vector3();
function arcoPoseOf(v,s,u,L,m4){const br=v.userData.br,q=[-1.5,-.5,.5,1.5][s],yc=br.y+(br.fbEnd-br.y)*.32,t=(yc-br.y)/(br.yNut-br.y);
 const zc=br.z+(br.zNut-br.z)*t,xs=q*(br.dxb+(br.dxn-br.dxb)*t),th=-q*.17,d=new T.Vector3(Math.cos(th),0,Math.sin(th)),up=new T.Vector3(-Math.sin(th),0,Math.cos(th));
 const b3=new T.Vector3().crossVectors(d,up),xh=(.08+.84*u)*L,O=new T.Vector3(xs,yc,zc+.0012).addScaledVector(d,-xh).addScaledVector(up,.022);
 return m4.makeBasis(d,up,b3).setPosition(O);}
function arcoPose(m4){return arcoPoseOf(ARCO.v,ARCO.str,ARCO.u,ARCO.L,m4);}
function arcoApply(){const m=arcoPose(new T.Matrix4());m.decompose(ARCO.bow.position,ARCO.bow.quaternion,_aT);}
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
 if(t<g.t1){const k=(t-g.t0)/(g.t1-g.t0);return {u:g.u0+(g.u1-g.u0)*k,s:g.s,m:g.m,on:true,i:lo,dir:Math.sign(g.u1-g.u0)};}
 const n=segs[lo+1];return {u:g.u1,s:n?n.s:g.s,m:null,on:false,i:lo,next:n};}
/* câmera do instrumento: inteiro, acima do painel */
function arcoView(){const v=ARCO.v;v.updateMatrixWorld(true);const br=v.userData.br,yc=br.y+(br.fbEnd-br.y)*.32,vc=ARCO.role==='vc';
 const P=v.localToWorld(new T.Vector3(0,yc,br.z)),n=new T.Vector3(0,0,1).transformDirection(v.matrixWorld),a=new T.Vector3(0,1,0).transformDirection(v.matrixWorld);
 const mob=cam.aspect<.85,eye=P.clone().addScaledVector(n,vc?(mob?1.9:1.5):(mob?1.15:.8)).addScaledVector(a,vc?.12:.06);eye.y+=vc?.35:.16;const d=P.clone().addScaledVector(a,vc?.1:.04).sub(eye);
 {const yw=Math.atan2(-d.x,-d.z),rt=new T.Vector3(Math.cos(yw),0,-Math.sin(yw)),dw=new T.Vector3(1,0,0).transformDirection(v.matrixWorld);ARCO.sx=dw.dot(rt)>0?-1:1;}
 F.fovT=mob?64:50;strGlide({p:new T.Vector3(eye.x,eye.y-1.62,eye.z),yaw:Math.atan2(-d.x,-d.z),pitch:Math.max(-1.35,Math.atan2(d.y,Math.hypot(d.x,d.z))-(mob?.12:.2))},900);}
function arcoLoad(role){if(!ac())return;const inst=arcoInst(role),lo=inst==='cello'?36:55;for(let r=lo;r<=lo+36;r+=3){const k=inst+':'+r;if(!STRREADY.has(k))strSample(inst,r).then(s=>STRREADY.set(k,s)).catch(()=>{});}}
/* partes do arranjo da música (as mesmas do conjunto) */
const ARCO_ARR={};
async function arcoParts(id){if(ARCO_ARR[id])return ARCO_ARR[id];const ev=await trkEvents(id);if(!ev)return null;const P={};trkArrange(ev,'cordas').forEach(p=>P[p[0]]=p[1]);
 try{strPrepare(Object.keys(P).flatMap(r=>P[r].map(e=>[e[0],e[1],e[2],r])));}catch(_){}return ARCO_ARR[id]=P;}
async function arcoSeq(){const id=ARCO.songId||STR.songId,role=ARCO.role;ARCO.songId=id;ARCO.seq=null;ARCO.ix=0;arcoUIupd();
 try{const P=await arcoParts(id);if(!P||!ARCO.on||ARCO.role!==role||ARCO.songId!==id)return;ARCO.parts=P;const part=P[role]||[];ARCO.seqT=part.map(e=>e[0]);
  const op=ARCO_OPEN[arcoInst()];ARCO.seq=part.map(e=>{let m=e[1];while(m<op[0])m+=12;while(m>op[3]+14)m-=12;return m;});}catch(_){}arcoUIupd();}
/* no seu tempo: a cada arcada, os instrumentos ligados tocam o trecho do arranjo entre esta nota e a próxima, no andamento original */
function arcoAcc(i){const P=ARCO.parts,T0=ARCO.seqT;if(!P||!T0||!AC)return;const on=['v1','v2','vc'].filter(r=>r!==ARCO.role&&ARCO.acc[r]);if(!on.length)return;const dest=trkBus();if(!dest)return;
 const t0=T0[i],t1=i+1<T0.length?T0[i+1]:t0+1600,now=AC.currentTime+.02;
 on.forEach(r=>(P[r]||[]).forEach(e=>{if(e[0]>=t0-20&&e[0]<t1-20)strNote(r,e[1],now+Math.max(0,e[0]-t0)/1000,e[2]/1000,dest,e[3]);}));}
/* música escolhida no seletor (o mesmo do player): vale para o arco e para o conjunto */
function arcoSong(id){if(!ARCO.on)return;ARCO.songId=id;STR.songId=id;arcoRelease();ritStop();if(ARCO.accPlay&&MUS.inst!=='piano'){trkStop();ARCO.accPlay=false;}arcoUI();arcoSeq();arcoAccFree();}
/* livre: os instrumentos ligados tocam a música escolhida no andamento normal; a sua parte e as desligadas ficam mudas */
function arcoAccFree(){const on=['v1','v2','vc'].filter(r=>r!==ARCO.role&&ARCO.acc[r]);
 if(ARCO.mode==='livre'&&on.length){MUS.mute=new Set(['v1','v2','vc'].filter(r=>!on.includes(r)));const id=ARCO.songId||STR.songId;if(!(MUS.state==='playing'||MUS.state==='loading')||MUS.song!==id||MUS.inst!=='cordas'){ARCO.accPlay=true;trkPlay(id,'cordas',{});}}
 else{if(ARCO.accPlay&&MUS.inst!=='piano')trkStop();ARCO.accPlay=false;MUS.mute=null;}}
function arcoNote(){const op=ARCO_OPEN[arcoInst()];if(ARCO.mode==='tempo'){if(!ARCO.seq||!ARCO.seq.length)return null;const i0=ARCO.ix%ARCO.seq.length,m=ARCO.seq[i0];ARCO.ix++;arcoAcc(i0);let s=0;for(let i=0;i<4;i++)if(op[i]<=m)s=i;ARCO.str=s;arcoUIupd();return m;}
 return op[ARCO.str]+ARCO_FING[ARCO.fing];}
/* voz: amostra em laço (ou síntese) com volume e brilho guiados pela velocidade do arco, e vibrato que entra devagar */
function arcoVoice(m){const a=ac();if(!a||m==null)return;if(a.state!=='running')a.resume().catch(()=>{});const dest=trkBus();if(!dest)return;arcoRelease();
 const inst=arcoInst(),vc=inst==='cello',root=strRoot(inst,m),smp=STRREADY.get(inst+':'+root),now=a.currentTime;
 const g=a.createGain();g.gain.value=0;const lp=a.createBiquadFilter();lp.type='lowpass';lp.Q.value=.4;lp.frequency.value=vc?1800:2800;lp.connect(g);g.connect(dest);
 try{const sd=a.createGain();sd.gain.value=vc?.34:.28;g.connect(sd);sd.connect(strRoom(dest));}catch(_){}
 let src,level;if(smp){src=a.createBufferSource();src.buffer=smp.buf;const D=smp.buf.duration;src.loop=true;src.loopStart=Math.min(.45,D*.35);src.loopEnd=Math.max(src.loopStart+.25,D-.15);
  src.playbackRate.value=Math.pow(2,(m-root)/12);level=Math.min(.7,(vc?.06:.052)/smp.rms);}
 else{src=a.createOscillator();src.setPeriodicWave(strWave(vc));src.frequency.value=440*Math.pow(2,(m-69)/12);level=vc?.09:.07;}
 const vib=a.createOscillator(),vg=a.createGain();vib.frequency.value=vc?4.8:5.6;vg.gain.setValueAtTime(0,now);vg.gain.linearRampToValueAtTime(vc?6:8,now+.5);vib.connect(vg);
 try{vg.connect(src.detune);}catch(_){}vib.start(now);src.connect(lp);src.start(now,smp?Math.min(.06,smp.buf.duration*.05):0);ARCO.voice={src,g,lp,vib,level,vc,m};}
function arcoRelease(fast){const v=ARCO.voice;if(!v||!AC)return;ARCO.voice=null;const now=AC.currentTime;try{v.g.gain.cancelScheduledValues(now);v.g.gain.setTargetAtTime(0,now,fast?.02:.09);v.src.stop(now+.7);v.vib.stop(now+.7);}catch(_){}}
function arcoStroke(){if(ARCO.mode==='ritmo')return;arcoVoice(arcoNote());}
/* movimento do arco: deslocamento horizontal em frações do comprimento do arco; inversão de sentido começa nova arcada */
function arcoMove(du,dt){let nu=Math.max(0,Math.min(1,ARCO.uT+du));const real=nu-ARCO.uT,dir=Math.sign(du);
 if(dir&&ARCO.dir&&dir!==ARCO.dir&&ARCO.run>.05){ARCO.run=0;arcoStroke();}if(dir)ARCO.dir=dir;if(!ARCO.voice&&Math.abs(real)>.002)arcoStroke();
 ARCO.run+=Math.abs(real);ARCO.uT=nu;ARCO.spdT=Math.max(ARCO.spdT*.5,Math.abs(real)/Math.max(.008,dt));}
function arcoStrFromY(y){if(ARCO.mode!=='livre')return;const r=cv.getBoundingClientRect(),s=Math.max(0,Math.min(3,3-Math.floor((y-r.top)/Math.max(1,r.height)*4)));ARCO.py=y;
 if(s!==ARCO.str){ARCO.str=s;arcoUIupd();if(ARCO.voice)arcoStroke();}}
function arcoLoop(){if(!ARCO.on)return;ARCO.raf=requestAnimationFrame(arcoLoop);const now=performance.now();
 if(ARCO.keyBow&&!ARCO.busy){const dt=Math.min(.05,(now-(ARCO.kt||now))/1000);ARCO.kt=now;let du=ARCO.kdir*dt*.7;if(ARCO.uT+du>.97||ARCO.uT+du<.03){ARCO.kdir*=-1;du=-du;ARCO.run=0;arcoStroke();}
  if(!ARCO.voice)arcoStroke();ARCO.uT+=du;ARCO.spdT=.7;}
 ARCO.spd+=(ARCO.spdT-ARCO.spd)*.3;ARCO.spdT*=ARCO.keyBow?1:.82;ARCO.u+=(ARCO.uT-ARCO.u)*.45;if(ARCO.mode==='ritmo')ritFrame();if(!ARCO.busy)arcoApply();
 const v=ARCO.voice;if(v&&AC){const k=Math.min(1,ARCO.spd/.8),t=AC.currentTime;v.g.gain.setTargetAtTime(v.level*Math.pow(k,.7),t,.035);v.lp.frequency.setTargetAtTime((v.vc?1300:2000)+(v.vc?2400:4000)*k,t,.05);}}
function arcoEnter(role,mode){if(ARCO.on||ARCO.busy||!S.strLock||!STR.items[role])return;const bow=STR.bows&&STR.bows[role];if(!bow||!STR.items[role].userData.br)return;
 /* do automático para o manual: o arco que está tocando passa ao visitante; os outros voltam às estantes */
 autoHand(role);if(MUS.inst!=='piano'&&MUS.state==='playing')trkPause();
 Object.assign(ARCO,{on:true,busy:true,role,mode:mode||ARCO.mode||'tempo',songId:STR.songId,v:STR.items[role],bow,L:bow.userData.L||.75,u:.5,uT:.5,str:role==='vc'?1:2,fing:0,ix:0,seq:null,seqT:null,parts:null,spd:0,spdT:0,drag:false,keyBow:false,
  home:STR.bowHome[role],prev:{p:F.p.clone(),yaw:F.yaw,pitch:F.pitch,fov:F.fovT}});ARCO.guide=ARCO.mode==='tempo';STR.bow=true;
 arcoLoad(role);arcoView();arcoUI();arcoSeq();
 STR.grp.updateMatrixWorld(true);STR.grp.attach(bow);bow.updateMatrix();const from=bow.matrix.clone();ARCO.v.updateMatrixWorld(true);
 const to=arcoInGrp(new T.Matrix4().multiplyMatrices(ARCO.v.matrixWorld,arcoPose(new T.Matrix4())));
 arcoTween(from,to,950,.28,()=>{if(!ARCO.on)return;ARCO.v.attach(bow);ARCO.busy=false;arcoApply();/* a estante do violoncelo fica entre a câmera e o instrumento: some enquanto ele é tocado */if(role==='vc'&&ARCO.home.parent.parent){ARCO.stand=ARCO.home.parent.parent;ARCO.stand.visible=false;}});cancelAnimationFrame(ARCO.raf);ARCO.raf=requestAnimationFrame(arcoLoop);}
function arcoExit(now){if(!ARCO.on)return;arcoRelease(true);ritStop(true);autoRelease(['v1','v2','vc'].filter(r=>r!==ARCO.role),!!now);if(ARCO.accPlay&&MUS.inst!=='piano')trkStop();ARCO.accPlay=false;MUS.mute=null;const bow=ARCO.bow,h=ARCO.home,p=ARCO.prev;ARCO.on=false;ARCO.drag=false;ARCO.keyBow=false;STR.bow=false;cancelAnimationFrame(ARCO.raf);cancelAnimationFrame(ARCO.anim);
 if(ARCO.stand){ARCO.stand.visible=true;ARCO.stand=null;}const fin=()=>{h.parent.attach(bow);bow.position.copy(h.p);bow.quaternion.copy(h.q);ARCO.busy=false;};
 if(now)fin();else{ARCO.busy=true;STR.grp.updateMatrixWorld(true);STR.grp.attach(bow);bow.updateMatrix();arcoTween(bow.matrix.clone(),arcoHomeMat(ARCO.role),850,.22,fin);
  if(p){strGlide({p:p.p,yaw:p.yaw,pitch:p.pitch},800);F.fovT=p.fov;}}
 if(S.strLock&&!now)strUI();}
function arcoMode(m){if(!ARCO.on||ARCO.mode===m)return;arcoRelease();ritStop();ARCO.mode=m;ARCO.guide=m==='tempo';ARCO.ix=0;arcoAccFree();arcoUI();}
/* ---- arcos automáticos: com o conjunto tocando (ou no ritmo, para as partes ligadas), cada arco segue a trajetória da sua parte ---- */
const AUTO={r:{},song:null,raf:0,segs:null,loading:false};
function autoState(r){return AUTO.r[r]||(AUTO.r[r]={st:'home',anim:0});}
function autoEngage(r){const a=autoState(r);if(a.st==='on'||a.st==='going')return;const bow=STR.bows[r],v=STR.items[r];if(!bow||!v)return;a.st='going';arcoLoad(r);
 STR.grp.updateMatrixWorld(true);STR.grp.attach(bow);bow.updateMatrix();v.updateMatrixWorld(true);const to=arcoInGrp(new T.Matrix4().multiplyMatrices(v.matrixWorld,arcoPoseOf(v,r==='vc'?1:2,.5,bow.userData.L||.75,new T.Matrix4())));
 arcoTweenObj(bow,a,bow.matrix.clone(),to,900,.25,()=>{if(a.st!=='going')return;v.attach(bow);a.st='on';});}
function autoRelease(list,now){list.forEach(r=>{const a=autoState(r);if(a.st==='home'||a.st==='back')return;const bow=STR.bows[r],h=STR.bowHome[r];cancelAnimationFrame(a.anim);
 const fin=()=>{h.parent.attach(bow);bow.position.copy(h.p);bow.quaternion.copy(h.q);a.st='home';};if(now){fin();return;}a.st='back';STR.grp.updateMatrixWorld(true);STR.grp.attach(bow);bow.updateMatrix();arcoTweenObj(bow,a,bow.matrix.clone(),arcoHomeMat(r),850,.22,fin);});}
function autoHand(role){const a=autoState(role);cancelAnimationFrame(a.anim);a.st='home';autoRelease(['v1','v2','vc'].filter(r=>r!==role));}
function autoPose(r,t){const a=AUTO.r[r];if(!a||a.st!=='on'||!AUTO.segs||!AUTO.segs[r])return;const bow=STR.bows[r],v=STR.items[r],p=arcoAt(AUTO.segs[r],t);
 /* um pequeno balanço próprio de cada músico evita movimentos idênticos */const w=Math.sin(t/1000*(r==='v1'?.7:r==='v2'?.9:.55))*.02;arcoPoseOf(v,p.s,Math.max(.03,Math.min(.97,p.u+w)),bow.userData.L||.75,new T.Matrix4()).decompose(bow.position,bow.quaternion,_aT);}
async function autoSong(id){if(AUTO.song===id&&AUTO.segs)return;AUTO.song=id;AUTO.segs=null;const P=await arcoParts(id);if(!P||AUTO.song!==id)return;const S2={};['v1','v2','vc'].forEach(r=>{if(P[r]&&P[r].length)S2[r]=arcoPath(P[r],arcoInst(r));});AUTO.segs=S2;}
function autoLoop(){AUTO.raf=requestAnimationFrame(autoLoop);if(!S.strLock){autoRelease(['v1','v2','vc'],true);return;}
 if(ARCO.on){if(RIT.on&&AUTO.song===RIT.song){const t=ritTime();RIT.others.forEach(r=>autoPose(r,t));}return;}
 const play=MUS.inst==='cordas'&&(MUS.state==='playing'||MUS.state==='paused'||MUS.state==='loading');
 if(!play){autoRelease(['v1','v2','vc']);return;}
 if(AUTO.song!==MUS.song)autoSong(MUS.song);if(!AUTO.segs)return;
 const on=['v1','v2','vc'].filter(r=>AUTO.segs[r]&&!(MUS.mute&&MUS.mute.has(r)));on.forEach(autoEngage);autoRelease(['v1','v2','vc'].filter(r=>!on.includes(r)));
 /* pausado: congela a pose */if(MUS.state!=='playing')return;const t=trkNow()*1000;on.forEach(r=>autoPose(r,t));}
AUTO.raf=requestAnimationFrame(autoLoop);
/* ---- no ritmo: uma única linha do tempo (relógio de áudio) para guia, som, acompanhamento e arcos ---- */
const RIT={on:false,run:false,speed:1,t0:0,segs:null,song:null,others:[],idx:{},end:0,lastI:-1,hit:0};
function ritTime(){return AC?(AC.currentTime-RIT.t0)*1000*RIT.speed:-1e9;}
async function ritStart(){if(!ARCO.on||ARCO.mode!=='ritmo')return;const a=ac();if(!a)return;if(a.state!=='running')a.resume().catch(()=>{});const id=ARCO.songId||STR.songId;const P=await arcoParts(id);if(!P||!ARCO.on)return;
 const part=P[ARCO.role]||[];if(!part.length){RIT.on=false;arcoUIupd();return;}
 RIT.song=id;RIT.segs=arcoPath(part,arcoInst());RIT.others=['v1','v2','vc'].filter(r=>r!==ARCO.role&&ARCO.acc[r]&&P[r]&&P[r].length);RIT.idx={};RIT.others.forEach(r=>RIT.idx[r]=0);
 await autoSong(id);if(!ARCO.on)return;RIT.others.forEach(autoEngage);
 const last=Math.max(...Object.values(P).flat().map(e=>e[0]+(e[2]||300)));RIT.end=last+1200;
 /* contagem antes da primeira nota, mesmo que ela comece em zero */const lead=2.4/RIT.speed;RIT.t0=a.currentTime+lead;RIT.on=true;RIT.run=true;RIT.lastI=-1;ritBeats(a.currentTime,lead);ritGuide(true);arcoUIupd();}
function ritBeats(t,lead){const dest=trkBus();if(!dest)return;for(let k=0;k<3;k++){const at=t+.15+k*(lead-.3)/3;try{tone(k===2?1320:990,.08,'sine',.05,at-AC.currentTime);}catch(_){}}}
function ritStop(now){if(!RIT.on&&!RIT.run)return;RIT.on=false;RIT.run=false;arcoRelease();autoRelease(RIT.others||[],!!now);RIT.others=[];ritGuide(false);arcoUIupd();}
/* a cada quadro: posição do guia pelo relógio de áudio; a nota que vale é a do ritmo; o som sai do gesto do visitante */
function ritFrame(){if(!RIT.on)return;const ts=ritTime(),p=arcoAt(RIT.segs,ts);
 if(ts>RIT.end){ritStop();return;}
 /* acompanhamento das partes ligadas, agendado no relógio de áudio com um pouco de antecedência */
 const dest=trkBus();if(dest)RIT.others.forEach(r=>{const ev=ARCO_ARR[RIT.song][r];let i=RIT.idx[r];while(i<ev.length&&ev[i][0]<=ts+350*RIT.speed){const e=ev[i];if(e[0]>=ts-60)strNote(r,e[1],RIT.t0+e[0]/1000/RIT.speed,e[2]/1000/RIT.speed,dest,e[3]);i++;}RIT.idx[r]=i;});
 if(p.on){ARCO.str=p.s;if(ARCO.spd>.12){if(!ARCO.voice||ARCO.voice.m!==p.m)arcoVoice(p.m);}}else if(ARCO.voice&&!(p.next&&p.next.t0-ts<60))arcoRelease();
 if(p.i!==RIT.lastI){RIT.lastI=p.i;arcoUIupd();}
 ritDraw(ts,p);}
/* trilha do guia: perto das cordas, acima do dedo; ponto dourado = onde o arco deve estar; anel = o arco do visitante */
let RG=null;function ritGuide(show){if(!RG){RG=document.createElement('div');RG.id='arcoGuide';RG.innerHTML='<div class="rg-t"><i class="rg-ok"></i></div><b class="rg-d"></b><b class="rg-r"></b><span class="rg-a"></span><span class="rg-m"></span>';document.body.appendChild(RG);}RG.classList.toggle('on',!!show);if(show)RG.querySelector('.rg-m').textContent='Siga o ponto dourado e inverta o arco quando ele voltar.';}
const _rgV=new T.Vector3();
function ritDraw(ts,p){if(!RG)return;const v=ARCO.v,br=v.userData.br,yc=br.y+(br.fbEnd-br.y)*.32;v.localToWorld(_rgV.set(0,yc,br.z));_rgV.project(cam);
 const W=innerWidth,H=innerHeight,cx=(_rgV.x*.5+.5)*W,cy=(-_rgV.y*.5+.5)*H,w=Math.min(W*.62,520),x0=cx-w/2,sx=ARCO.sx||1,X=u=>x0+(sx>0?u:1-u)*w;
 RG.style.left=x0+'px';RG.style.top=Math.max(70,cy-74)+'px';RG.style.width=w+'px';
 const d=RG.querySelector('.rg-d'),r=RG.querySelector('.rg-r'),a=RG.querySelector('.rg-a'),m=RG.querySelector('.rg-m'),ok=RG.querySelector('.rg-ok');
 d.style.transform='translateX('+(X(p.u)-x0)+'px)';r.style.transform='translateX('+(X(ARCO.u)-x0)+'px)';
 const near=Math.abs(p.u-ARCO.u)<.11&&ARCO.spd>.1&&p.on;RIT.hit+=((near?1:0)-RIT.hit)*.15;ok.style.opacity=(RIT.hit*.9).toFixed(2);d.classList.toggle('rest',!p.on);
 /* antes da entrada: ponta inicial e sentido; perto de uma entrada tardia, contagem */const g0=RIT.segs[0],wait=g0.t0-ts;
 if(!p.on&&p.next&&p.next.t0-ts<2200){const dir=Math.sign(p.next.u1-p.next.u0)*(sx>0?1:-1);a.textContent=dir>0?'→':'←';a.style.transform='translateX('+(X(p.next.u0)-x0+(dir>0?14:-28))+'px)';a.style.opacity=1;}else a.style.opacity=0;
 m.textContent=ts<0?'Siga o ponto dourado e inverta o arco quando ele voltar.':(wait>0&&wait<3200?'Sua entrada em '+Math.ceil(wait/1000):(wait>0?'Sua parte entra em '+Math.ceil(wait/1000)+' s':''));}
{const st=document.createElement('style');st.textContent=`
 #arcoGuide{position:fixed;z-index:44;height:44px;pointer-events:none;opacity:0;transition:opacity .3s}
 #arcoGuide.on{opacity:1}
 #arcoGuide .rg-t{position:absolute;left:0;right:0;top:20px;height:4px;border-radius:2px;background:rgba(239,230,204,.22);box-shadow:0 0 0 1px rgba(10,17,32,.35)}
 #arcoGuide .rg-ok{position:absolute;inset:-3px 0;border-radius:4px;background:linear-gradient(90deg,transparent,rgba(232,199,126,.7),transparent);opacity:0;transition:opacity .2s}
 #arcoGuide .rg-d{position:absolute;left:-9px;top:13px;width:18px;height:18px;border-radius:50%;background:radial-gradient(circle at 35% 28%,#fff1c2,#d9b36a 55%,#9c7432);box-shadow:0 0 12px rgba(232,199,126,.8)}
 #arcoGuide .rg-d.rest{opacity:.55;box-shadow:none}
 #arcoGuide .rg-r{position:absolute;left:-12px;top:10px;width:20px;height:20px;border-radius:50%;border:2px solid rgba(255,255,255,.85);background:transparent}
 #arcoGuide .rg-a{position:absolute;left:0;top:-6px;font:700 20px Barlow,system-ui,sans-serif;color:#f1d999;transition:opacity .2s;text-shadow:0 1px 3px rgba(0,0,0,.6)}
 #arcoGuide .rg-m{position:absolute;left:0;right:0;top:-24px;text-align:center;font:600 13px Barlow,system-ui,sans-serif;color:#efe6cc;text-shadow:0 1px 4px rgba(0,0,0,.8)}
 body.zen #arcoGuide{display:none}`;document.head.appendChild(st);}
/* interface */
{const st=document.createElement('style');st.textContent=`
 #pnoUI.arc.show{display:flex}
 #pnoUI.arc{flex-direction:column;align-items:stretch;gap:9px;width:min(94vw,420px);max-width:none;padding:12px 14px;border-radius:28px;background:rgba(10,17,32,.94);border:1px solid rgba(201,162,74,.5);color:#efe6cc;font-family:Barlow,system-ui,sans-serif}
 #pnoUI.arc .ar-top{display:flex;align-items:center;gap:9px;font:600 15px Barlow,system-ui,sans-serif}
 #pnoUI.arc .ar-ic{flex:none;width:32px;height:32px;border-radius:50%;display:flex;align-items:center;justify-content:center;background:rgba(217,179,106,.16);color:#d9b36a}
 #pnoUI.arc .ar-ic svg{width:17px;height:17px;fill:none;stroke:currentColor;stroke-width:1.8;stroke-linecap:round;stroke-linejoin:round}
 #pnoUI.arc .ar-nm{flex:1;min-width:0}#pnoUI.arc .ar-top .ar-st{flex:none}
 #pnoUI.arc .ar-x,#pnoUI.arc .ar-go{flex:0 0 34px;width:34px;height:34px;min-width:34px;min-height:34px;max-height:34px;aspect-ratio:1/1;box-sizing:border-box;border-radius:50%;padding:0;display:flex;align-items:center;justify-content:center;background:rgba(255,255,255,.06);border:1px solid rgba(255,255,255,.16);color:#c9d3df;cursor:pointer}
 #pnoUI.arc .ar-x svg{width:15px;height:15px;fill:none;stroke:currentColor;stroke-width:2.2;stroke-linecap:round}
 #pnoUI.arc .ar-go{flex-basis:44px;width:44px;height:44px;min-width:44px;max-height:44px;border:0;color:#1a1206;background:radial-gradient(circle at 35% 28%,#f6dfa0 0%,#d9b36a 52%,#9c7432 100%)}
 #pnoUI.arc .ar-go svg{width:18px;height:18px;fill:currentColor}
 #pnoUI.arc .ar-seg{display:flex;gap:4px;padding:3px;border-radius:999px;background:rgba(255,255,255,.05);border:1px solid rgba(255,255,255,.1)}
 #pnoUI.arc .ar-seg button{flex:1;border-radius:999px;padding:5px 10px;min-height:30px;background:transparent;border:0;color:#c9d3df;font:600 13px Barlow,system-ui,sans-serif;cursor:pointer}
 #pnoUI.arc .ar-seg.sm button{min-height:26px;font-size:12px}
 #pnoUI.arc .ar-seg button.on,#pnoUI.arc .ar-f button.on{color:#1a1206;background:radial-gradient(circle at 35% 28%,#f6dfa0 0%,#d9b36a 52%,#9c7432 100%)}
 #pnoUI.arc .ar-row{display:flex;align-items:center;gap:8px}
 #pnoUI.arc .ar-f{justify-content:center;gap:8px}
 #pnoUI.arc .ar-f button{min-width:46px;height:42px;border-radius:999px;padding:0 8px;background:rgba(255,255,255,.07);border:1px solid rgba(255,255,255,.2);color:#efe6cc;font:600 14px Barlow,system-ui,sans-serif;cursor:pointer}
 #pnoUI.arc .ar-st{font:500 12px "IBM Plex Mono",monospace;color:#9fb0c3;text-align:center}
 #pnoUI.arc .ar-notes{display:grid;grid-template-columns:repeat(5,1fr);gap:6px;align-items:center}
 #pnoUI.arc .ar-notes i{font:600 15px Barlow,system-ui,sans-serif;font-style:normal;text-align:center;color:#8fa1b5;padding:6px 0;border-radius:12px}
 #pnoUI.arc .ar-notes i.p{opacity:.45}#pnoUI.arc .ar-notes i.c{color:#1a1206;font-size:19px;background:radial-gradient(circle at 35% 28%,#f6dfa0 0%,#d9b36a 52%,#9c7432 100%)}
 #pnoUI.arc .ar-acc{display:grid;grid-template-columns:1fr 1fr;gap:8px}
 #pnoUI.arc .ar-acc button{display:flex;align-items:center;gap:6px;border-radius:999px;padding:6px 12px 6px 9px;text-align:left;min-height:36px;background:rgba(255,255,255,.06);border:1px solid rgba(255,255,255,.18);color:#9fb0c3;font:600 12.5px Barlow,system-ui,sans-serif;cursor:pointer}
 #pnoUI.arc .ar-acc svg{width:18px;height:18px;fill:none;stroke:currentColor;stroke-width:1.6;stroke-linecap:round;stroke-linejoin:round}#pnoUI.arc .ar-acc .vc svg{width:21px;height:21px}
 #pnoUI.arc .ar-acc .spk{width:16px!important;height:16px!important;margin-left:auto}
 #pnoUI.arc .ar-acc button.on{color:#1a1206;border-color:transparent;background:radial-gradient(circle at 35% 28%,#f6dfa0 0%,#d9b36a 52%,#9c7432 100%)}
 #pnoUI.arc .ar-rit{display:flex;align-items:center;gap:10px}#pnoUI.arc .ar-rit .ar-seg{flex:1}
 #pnoUI.arc .ar-alt{display:flex;gap:6px;justify-content:center;flex-wrap:wrap}#pnoUI.arc .ar-alt button{border-radius:999px;padding:5px 12px;background:rgba(217,179,106,.12);border:1px solid rgba(217,179,106,.45);color:#f1d999;font:600 12.5px Barlow,system-ui,sans-serif;cursor:pointer}
 #pnoUI.plm .pl-bows{grid-column:1/-1;display:grid;grid-template-columns:repeat(3,1fr);gap:8px;padding-top:10px;margin-top:2px;border-top:1px solid rgba(255,255,255,.1)}
 #pnoUI.plm .pl-bt{grid-column:1/-1;display:flex;align-items:center;justify-content:center;gap:6px;font:600 11px Barlow,system-ui,sans-serif;letter-spacing:.08em;text-transform:uppercase;color:#9fb0c3}
 #pnoUI.plm .pl-bt svg{width:16px;height:16px;fill:none;stroke:#d9b36a;stroke-width:1.6;stroke-linecap:round}
 #pnoUI.plm .pl-bows button{display:flex;flex-direction:column;align-items:center;gap:4px;border-radius:16px;padding:8px 4px 7px;background:rgba(217,179,106,.1);border:1px solid rgba(217,179,106,.4);color:#f1d999;font:600 12px Barlow,system-ui,sans-serif;cursor:pointer;transition:background .15s}
 #pnoUI.plm .pl-bows button:hover{background:rgba(217,179,106,.2)}
 #pnoUI.plm .pl-bows button svg{width:24px;height:24px;fill:none;stroke:currentColor;stroke-width:1.5;stroke-linecap:round;stroke-linejoin:round}#pnoUI.plm .pl-bows button.vc svg{width:28px;height:28px;margin:-2px 0}
 body.zen #pnoUI.arc{opacity:0;pointer-events:none}`;document.head.appendChild(st);}
const ARCO_BOW='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 19L20 4"/><path d="M5 20.5L21.5 6" opacity=".55"/><path d="M3 19l2 1.5M20 4l1.5 2"/></svg>';
const ARCO_IC='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2.5v5"/><path d="M9.3 9C7.4 9 6.4 10.5 6.4 12.2c0 1.2.8 1.9.8 2.5s-.9 1.2-.9 2.6c0 2.6 2.6 4.4 5.7 4.4s5.7-1.8 5.7-4.4c0-1.4-.9-2-.9-2.6s.8-1.3.8-2.5c0-1.7-1-3.2-2.9-3.2"/><path d="M12 7.5v11M10.4 16h3.2"/></svg>';
const ARCO_SPK='<svg class="spk" viewBox="0 0 24 24" aria-hidden="true"><path d="M11 5L6 9H3v6h3l5 4z"/><path d="M15.5 8.5a5 5 0 0 1 0 7"/><path d="M18.5 5.5a9 9 0 0 1 0 13"/></svg>',ARCO_MUTE='<svg class="spk" viewBox="0 0 24 24" aria-hidden="true"><path d="M11 5L6 9H3v6h3l5 4z"/><path d="M16 9.5l5 5M21 9.5l-5 5"/></svg>';
const ARCO_NN=['Dó','Dó♯','Ré','Ré♯','Mi','Fá','Fá♯','Sol','Sol♯','Lá','Lá♯','Si'];
function arcoBowsRow(){return '<div class="pl-bows"><div class="pl-bt">'+ARCO_BOW+'Tocar com o arco</div>'+['v1','v2','vc'].map(r=>'<button type="button" data-ab="'+r+'" class="'+(r==='vc'?'vc':'')+'">'+ARCO_IC+'<span>'+ARCO_NM[r]+'</span></button>').join('')+'</div>';}
function arcoUI(){const u=PNO.ui;if(!u||!ARCO.on)return;clearTimeout(PNO.uiT);u.classList.remove('plm','inv');u.classList.add('arc','show');const sel=ARCO.songId||STR.songId,M=ARCO.mode,acc=M!=='livre';
 u.innerHTML='<div class="ar-top"><span class="ar-ic">'+ARCO_IC+'</span><span class="ar-nm">'+ARCO_NM[ARCO.role]+'</span><span class="ar-st"></span><button type="button" class="ar-x" data-a="back" aria-label="Devolver o arco" title="Devolver o arco"><svg viewBox="0 0 24 24"><path d="M6 6l12 12M18 6L6 18"/></svg></button></div>'+
  '<div class="ar-seg" role="group"><button type="button" data-m="livre" class="'+(M==='livre'?'on':'')+'" aria-pressed="'+(M==='livre')+'">Livre</button><button type="button" data-m="tempo" class="'+(acc?'on':'')+'" aria-pressed="'+acc+'">Acompanhado</button></div>'+
  (acc?'<div class="ar-seg sm" role="group"><button type="button" data-m="tempo" class="'+(M==='tempo'?'on':'')+'" aria-pressed="'+(M==='tempo')+'">No seu tempo</button><button type="button" data-m="ritmo" class="'+(M==='ritmo'?'on':'')+'" aria-pressed="'+(M==='ritmo')+'">No ritmo</button></div>':'')+
  '<div class="ar-row">'+trkOptions(sel)+'</div>'+
  (M==='tempo'?'<div class="ar-notes"></div>':'')+
  (M==='ritmo'?'<div class="ar-rit"><button type="button" class="ar-go" data-a="rit" aria-label="Começar">'+(RIT.on?'<svg viewBox="0 0 24 24"><rect x="6" y="6" width="12" height="12" rx="2"/></svg>':'<svg viewBox="0 0 24 24"><path d="M8 5v14l11-7z"/></svg>')+'</button><div class="ar-seg sm" role="group">'+[.5,.75,1].map(s=>'<button type="button" data-sp="'+s+'" class="'+(RIT.speed===s?'on':'')+'">'+Math.round(s*100)+'%</button>').join('')+'</div></div><div class="ar-alt"></div>':'')+
  (M==='livre'?'<div class="ar-row ar-f">'+ARCO_FING.map((x,i)=>'<button type="button" data-f="'+i+'" class="'+(i===ARCO.fing?'on':'')+'"></button>').join('')+'</div>':'')+
  '<div class="ar-acc">'+['v1','v2','vc'].filter(r=>r!==ARCO.role).map(r=>'<button type="button" data-acc="'+r+'" class="'+(ARCO.acc[r]?'on':'')+(r==='vc'?' vc':'')+'" aria-pressed="'+(ARCO.acc[r]?'true':'false')+'" title="'+(ARCO.acc[r]?'Desligar ':'Tocar junto: ')+ARCO_NM[r]+'">'+ARCO_IC+'<span>'+ARCO_NM[r]+'</span>'+(ARCO.acc[r]?ARCO_SPK:ARCO_MUTE)+'</button>').join('')+'</div>';arcoUIupd();}
function arcoUIupd(){const u=PNO.ui;if(!u||!ARCO.on)return;const e=u.querySelector('.ar-st');if(!e)return;const inst=arcoInst(),sn=ARCO_SN[inst][ARCO.str],op=ARCO_OPEN[inst][ARCO.str];
 u.querySelectorAll('[data-f]').forEach(b=>{const i=+b.dataset.f;b.textContent=ARCO_NN[(op+ARCO_FING[i])%12];b.classList.toggle('on',i===ARCO.fing);b.setAttribute('aria-label',ARCO_NN[(op+ARCO_FING[i])%12]+(i?'':' (corda solta)'));});
 if(ARCO.mode==='livre')e.textContent='Corda '+sn;else if(ARCO.mode==='tempo')e.textContent=ARCO.seq?Math.min(ARCO.ix,ARCO.seq.length)+' / '+ARCO.seq.length:'…';
 else e.textContent=RIT.on&&RIT.segs?Math.max(0,RIT.lastI+1)+' / '+RIT.segs.length:(ARCO.seq?ARCO.seq.length+' notas':'…');
 const go=u.querySelector('.ar-go');if(go)go.innerHTML=RIT.on?'<svg viewBox="0 0 24 24"><rect x="6" y="6" width="12" height="12" rx="2"/></svg>':'<svg viewBox="0 0 24 24"><path d="M8 5v14l11-7z"/></svg>';
 /* parte sem notas nesta música: avisa e oferece as outras */const alt=u.querySelector('.ar-alt');if(alt){const P=ARCO.parts;if(P&&!(P[ARCO.role]||[]).length){alt.innerHTML='<span class="ar-st">Sem notas para o '+ARCO_NM[ARCO.role]+' nesta música.</span>'+['v1','v2','vc'].filter(r=>r!==ARCO.role&&P[r]&&P[r].length).map(r=>'<button type="button" data-to="'+r+'">'+ARCO_NM[r]+'</button>').join('');}else alt.innerHTML='';}
 const nt=u.querySelector('.ar-notes');if(nt){const q=ARCO.seq;if(!q){nt.innerHTML='<i>…</i>';return;}if(!q.length){nt.innerHTML='<i></i><i></i><i class="c">—</i><i></i><i></i>';return;}const n=q.length,i=ARCO.ix%n,h=[];
  for(let k=-1;k<=3;k++){const j=i+k;if(j<0||j>=n){h.push('<i class="e"></i>');continue;}h.push('<i class="'+(k<0?'p':k===0?'c':'')+'">'+ARCO_NN[q[j]%12]+'</i>');}nt.innerHTML=h.join('');}}
setTimeout(()=>{const u=PNO.ui;if(!u)return;
 u.addEventListener('click',e=>{const ab=e.target.closest('[data-ab]');if(ab&&S.strLock&&!ARCO.on){arcoEnter(ab.dataset.ab);return;}if(!ARCO.on)return;
  const t=e.target.closest('[data-a],[data-f],[data-acc],[data-m],[data-sp],[data-to]');if(!t)return;
  if(t.dataset.m){arcoMode(t.dataset.m);return;}
  if(t.dataset.sp){if(RIT.on)ritStop();RIT.speed=+t.dataset.sp;arcoUI();return;}
  if(t.dataset.to){const r=t.dataset.to,p=ARCO.prev,m=ARCO.mode;arcoExit(true);arcoEnter(r,m);ARCO.prev=p;return;}
  if(t.dataset.acc){const r=t.dataset.acc;ARCO.acc[r]=!ARCO.acc[r];if(RIT.on)ritStop();arcoUI();arcoAccFree();return;}
  if(t.dataset.f!==undefined){ARCO.fing=+t.dataset.f;arcoUIupd();if(ARCO.voice)arcoStroke();return;}
  const k=t.dataset.a;if(k==='back')arcoExit();else if(k==='rit'){if(RIT.on)ritStop();else ritStart();}});},0);
/* arraste na tela: captura antes do olhar em primeira pessoa e do toque fora do player; no ritmo, qualquer ponto da cena serve */
window.addEventListener('pointerdown',e=>{if(!ARCO.on||e.target!==cv)return;e.preventDefault();e.stopImmediatePropagation();if(ARCO.busy)return;ac();
 ARCO.drag=true;ARCO.pid=e.pointerId;ARCO.px=e.clientX;ARCO.pt=performance.now();ARCO.dir=0;ARCO.run=0;arcoStrFromY(e.clientY);try{cv.setPointerCapture(e.pointerId);}catch(_){}},true);
window.addEventListener('pointermove',e=>{if(!ARCO.on||!ARCO.drag||e.pointerId!==ARCO.pid)return;e.preventDefault();e.stopImmediatePropagation();const now=performance.now(),r=cv.getBoundingClientRect();
 arcoMove((ARCO.sx||1)*(e.clientX-ARCO.px)/Math.max(240,r.width*.55),(now-ARCO.pt)/1000);ARCO.px=e.clientX;ARCO.pt=now;if(Math.abs(e.clientY-ARCO.py)>r.height/8)arcoStrFromY(e.clientY);},true);
{const up=e=>{if(!ARCO.on||!ARCO.drag||e.pointerId!==ARCO.pid)return;e.stopImmediatePropagation();ARCO.drag=false;if(ARCO.mode!=='ritmo')arcoRelease();};window.addEventListener('pointerup',up,true);window.addEventListener('pointercancel',up,true);}
['click','wheel','dblclick'].forEach(t=>window.addEventListener(t,e=>{if(ARCO.on&&e.target===cv)e.stopImmediatePropagation();},{capture:true,passive:true}));
/* teclado: Espaço passa o arco, ↑ ↓ trocam de corda, 1–5 escolhem o dedo (livre) */
window.addEventListener('keydown',e=>{if(!ARCO.on||/INPUT|SELECT|TEXTAREA/.test((e.target&&e.target.tagName)||''))return;const k=e.key;
 if(k===' '){e.preventDefault();e.stopImmediatePropagation();if(!ARCO.keyBow&&!ARCO.busy){ac();ARCO.keyBow=true;ARCO.kt=performance.now();ARCO.run=0;arcoStroke();}return;}
 if((k==='ArrowUp'||k==='ArrowDown')&&ARCO.mode==='livre'){e.preventDefault();e.stopImmediatePropagation();ARCO.str=Math.max(0,Math.min(3,ARCO.str+(k==='ArrowUp'?1:-1)));arcoUIupd();if(ARCO.voice)arcoStroke();return;}
 if(/^[1-5]$/.test(k)&&ARCO.mode==='livre'){e.preventDefault();e.stopImmediatePropagation();ARCO.fing=+k-1;arcoUIupd();if(ARCO.voice)arcoStroke();return;}
 if(k.startsWith('Arrow')||/^[wasd]$/i.test(k)){e.stopImmediatePropagation();}},true);
window.addEventListener('keyup',e=>{if(ARCO.on&&e.key===' '){e.preventDefault();e.stopImmediatePropagation();ARCO.keyBow=false;if(ARCO.mode!=='ritmo')arcoRelease();}},true);
/* página oculta: solta o som do arco e interrompe o ritmo (o relógio de áudio para) */
document.addEventListener('visibilitychange',()=>{if(document.hidden){arcoRelease(true);if(RIT.on)ritStop(true);}});
