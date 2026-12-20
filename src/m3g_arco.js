
/* ===== MÓDULO 3g — tocar com o arco (violino 1, violino 2 e violoncelo da sala de recepção) =====
   No player do conjunto, "Tocar com o arco" escolhe um instrumento: a câmera se aproxima, o arco sai da estante numa curva suave e pousa
   sobre as cordas, entre o cavalete e o espelho. Arrastar na tela para os lados passa o arco (a velocidade dá o volume; parado, não soa);
   para cima e para baixo troca de corda (o arco inclina até ela). Dois modos: "Melodia guiada" (cada arcada toca a próxima nota da música
   escolhida, na parte daquele instrumento) e "Livre" (corda solta e quatro dedos, em primeira posição). Ao devolver, o arco volta à estante.
   Som: as mesmas amostras gravadas das cordas, sustentadas em laço enquanto o arco se move; sem amostra, a síntese de corda do museu. */
const ARCO={on:false,busy:false,role:null,v:null,bow:null,home:null,u:.5,uT:.5,str:2,fing:0,guide:true,seq:null,ix:0,songId:null,
 voice:null,spd:0,spdT:0,drag:false,pid:null,px:0,py:0,pt:0,dir:0,run:0,raf:0,anim:0,keyBow:false,kdir:1,kt:0,prev:null,L:.75,acc:{v1:false,v2:false,vc:false},parts:null,seqT:null,accPlay:false};
const ARCO_OPEN={violin:[55,62,69,76],cello:[36,43,50,57]},ARCO_FING=[0,2,4,5,7];
const ARCO_NM={v1:'Violino 1',v2:'Violino 2',vc:'Violoncelo'},ARCO_SN={violin:['Sol','Ré','Lá','Mi'],cello:['Dó','Sol','Ré','Lá']};
function arcoInst(){return ARCO.role==='vc'?'cello':'violin';}
/* pose do arco no referencial do instrumento: crina sobre a corda escolhida, perpendicular às cordas, inclinado para tocar só nela */
const _aT=new T.Vector3();
function arcoPose(m4){const br=ARCO.v.userData.br,q=[-1.5,-.5,.5,1.5][ARCO.str],yc=br.y+(br.fbEnd-br.y)*.32,t=(yc-br.y)/(br.yNut-br.y);
 const zc=br.z+(br.zNut-br.z)*t,xs=q*(br.dxb+(br.dxn-br.dxb)*t),th=-q*.17,d=new T.Vector3(Math.cos(th),0,Math.sin(th)),up=new T.Vector3(-Math.sin(th),0,Math.cos(th));
 const b3=new T.Vector3().crossVectors(d,up),xh=(.08+.84*ARCO.u)*ARCO.L,O=new T.Vector3(xs,yc,zc+.0012).addScaledVector(d,-xh).addScaledVector(up,.022);
 return m4.makeBasis(d,up,b3).setPosition(O);}
function arcoApply(){const m=arcoPose(new T.Matrix4());m.decompose(ARCO.bow.position,ARCO.bow.quaternion,_aT);}
function arcoInGrp(world){return new T.Matrix4().copy(STR.grp.matrixWorld).invert().multiply(world);}
function arcoTween(from,to,ms,lift,done){const p0=new T.Vector3(),q0=new T.Quaternion(),p1=new T.Vector3(),q1=new T.Quaternion(),s=new T.Vector3();from.decompose(p0,q0,s);to.decompose(p1,q1,s);
 const t0=performance.now();cancelAnimationFrame(ARCO.anim);const step=()=>{const k=Math.min(1,(performance.now()-t0)/ms),e=k<.5?2*k*k:1-Math.pow(-2*k+2,2)/2;
  ARCO.bow.position.lerpVectors(p0,p1,e);ARCO.bow.position.y+=Math.sin(Math.PI*e)*lift;ARCO.bow.quaternion.copy(q0).slerp(q1,e);if(k<1)ARCO.anim=requestAnimationFrame(step);else if(done)done();};step();}
/* câmera: de cima para os violinos (deitados no assento), de frente para o violoncelo (apoiado na cadeira) */
function arcoView(){const v=ARCO.v;v.updateMatrixWorld(true);const br=v.userData.br,yc=br.y+(br.fbEnd-br.y)*.32,vc=ARCO.role==='vc';
 const P=v.localToWorld(new T.Vector3(0,yc,br.z)),n=new T.Vector3(0,0,1).transformDirection(v.matrixWorld),a=new T.Vector3(0,1,0).transformDirection(v.matrixWorld);
 const mob=cam.aspect<.85,eye=P.clone().addScaledVector(n,vc?(mob?1.9:1.5):(mob?1.15:.8)).addScaledVector(a,vc?.12:.06);eye.y+=vc?.35:.16;const d=P.clone().addScaledVector(a,vc?.1:.04).sub(eye);
 {const yw=Math.atan2(-d.x,-d.z),rt=new T.Vector3(Math.cos(yw),0,-Math.sin(yw)),dw=new T.Vector3(1,0,0).transformDirection(v.matrixWorld);ARCO.sx=dw.dot(rt)>0?-1:1;}
 F.fovT=mob?64:50;/* olha um pouco abaixo do instrumento, para ele ficar acima do painel */strGlide({p:new T.Vector3(eye.x,eye.y-1.62,eye.z),yaw:Math.atan2(-d.x,-d.z),pitch:Math.max(-1.35,Math.atan2(d.y,Math.hypot(d.x,d.z))-(mob?.12:.2))},900);}
function arcoLoad(){if(!ac())return;const inst=arcoInst(),lo=inst==='cello'?36:55;for(let r=lo;r<=lo+36;r+=3){const k=inst+':'+r;if(!STRREADY.has(k))strSample(inst,r).then(s=>STRREADY.set(k,s)).catch(()=>{});}}
/* melodia guiada: a parte do instrumento no arranjo do conjunto, uma nota por arcada */
async function arcoSeq(){const id=ARCO.songId||STR.songId,role=ARCO.role;ARCO.songId=id;ARCO.seq=null;ARCO.ix=0;arcoUIupd();
 try{const ev=await trkEvents(id);if(!ev||!ARCO.on||ARCO.role!==role||ARCO.songId!==id)return;const arr=trkArrange(ev,'cordas'),part=arr.find(p=>p[0]===role);if(!part)return;ARCO.parts={};arr.forEach(p=>ARCO.parts[p[0]]=p[1]);ARCO.seqT=part[1].map(e=>e[0]);
  try{strPrepare(arr.flatMap(p=>p[1].map(e=>[e[0],e[1],e[2],p[0]])));}catch(_){}
  const op=ARCO_OPEN[arcoInst()];ARCO.seq=part[1].map(e=>{let m=e[1];while(m<op[0])m+=12;while(m>op[3]+14)m-=12;return m;});}catch(_){}arcoUIupd();}
/* melodia guiada: a cada arcada, os instrumentos ativados tocam o trecho do arranjo entre esta nota e a próxima, no andamento original */
function arcoAcc(i){const P=ARCO.parts,T0=ARCO.seqT;if(!P||!T0||!AC)return;const on=['v1','v2','vc'].filter(r=>r!==ARCO.role&&ARCO.acc[r]);if(!on.length)return;const dest=trkBus();if(!dest)return;
 const t0=T0[i],t1=i+1<T0.length?T0[i+1]:t0+1600,now=AC.currentTime+.02;
 on.forEach(r=>(P[r]||[]).forEach(e=>{if(e[0]>=t0-20&&e[0]<t1-20)strNote(r,e[1],now+Math.max(0,e[0]-t0)/1000,e[2]/1000,dest,e[3]);}));}
/* modo livre: os instrumentos ativados tocam a música escolhida no andamento normal; a sua parte e as desligadas ficam mudas */
/* música escolhida no seletor (o mesmo do player): vale para o arco e para o conjunto */
function arcoSong(id){if(!ARCO.on)return;ARCO.songId=id;STR.songId=id;arcoRelease();if(ARCO.accPlay&&MUS.inst!=='piano'){trkStop();ARCO.accPlay=false;}arcoUI();arcoSeq();}
function arcoAccFree(){const on=['v1','v2','vc'].filter(r=>r!==ARCO.role&&ARCO.acc[r]);
 if(!ARCO.guide&&on.length){MUS.mute=new Set(['v1','v2','vc'].filter(r=>!on.includes(r)));const id=ARCO.songId||STR.songId;if(!(MUS.state==='playing'||MUS.state==='loading')||MUS.song!==id||MUS.inst!=='cordas'){ARCO.accPlay=true;trkPlay(id,'cordas',{});}}
 else{if(ARCO.accPlay&&MUS.inst!=='piano')trkStop();ARCO.accPlay=false;MUS.mute=null;}}
function arcoNote(){const op=ARCO_OPEN[arcoInst()];if(ARCO.guide){if(!ARCO.seq||!ARCO.seq.length)return null;const i0=ARCO.ix%ARCO.seq.length,m=ARCO.seq[i0];ARCO.ix++;arcoAcc(i0);let s=0;for(let i=0;i<4;i++)if(op[i]<=m)s=i;ARCO.str=s;arcoUIupd();return m;}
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
 try{vg.connect(src.detune);}catch(_){}vib.start(now);src.connect(lp);src.start(now,smp?Math.min(.06,smp.buf.duration*.05):0);ARCO.voice={src,g,lp,vib,level,vc};}
function arcoRelease(fast){const v=ARCO.voice;if(!v||!AC)return;ARCO.voice=null;const now=AC.currentTime;try{v.g.gain.cancelScheduledValues(now);v.g.gain.setTargetAtTime(0,now,fast?.02:.09);v.src.stop(now+.7);v.vib.stop(now+.7);}catch(_){}}
function arcoStroke(){arcoVoice(arcoNote());}
/* movimento do arco: deslocamento horizontal em frações do comprimento do arco; inversão de sentido começa nova arcada */
function arcoMove(du,dt){let nu=Math.max(0,Math.min(1,ARCO.uT+du));const real=nu-ARCO.uT,dir=Math.sign(du);
 if(dir&&ARCO.dir&&dir!==ARCO.dir&&ARCO.run>.05){ARCO.run=0;arcoStroke();}if(dir)ARCO.dir=dir;if(!ARCO.voice&&Math.abs(real)>.002)arcoStroke();
 ARCO.run+=Math.abs(real);ARCO.uT=nu;ARCO.spdT=Math.max(ARCO.spdT*.5,Math.abs(real)/Math.max(.008,dt));}
function arcoStrFromY(y){if(ARCO.guide)return;const r=cv.getBoundingClientRect(),s=Math.max(0,Math.min(3,3-Math.floor((y-r.top)/Math.max(1,r.height)*4)));ARCO.py=y;
 if(s!==ARCO.str){ARCO.str=s;arcoUIupd();if(ARCO.voice)arcoStroke();}}
function arcoLoop(){if(!ARCO.on)return;ARCO.raf=requestAnimationFrame(arcoLoop);const now=performance.now();
 if(ARCO.keyBow&&!ARCO.busy){const dt=Math.min(.05,(now-(ARCO.kt||now))/1000);ARCO.kt=now;let du=ARCO.kdir*dt*.7;if(ARCO.uT+du>.97||ARCO.uT+du<.03){ARCO.kdir*=-1;du=-du;ARCO.run=0;arcoStroke();}
  if(!ARCO.voice)arcoStroke();ARCO.uT+=du;ARCO.spdT=.7;}
 ARCO.spd+=(ARCO.spdT-ARCO.spd)*.3;ARCO.spdT*=ARCO.keyBow?1:.82;ARCO.u+=(ARCO.uT-ARCO.u)*.45;if(!ARCO.busy)arcoApply();
 const v=ARCO.voice;if(v&&AC){const k=Math.min(1,ARCO.spd/.8),t=AC.currentTime;v.g.gain.setTargetAtTime(v.level*Math.pow(k,.7),t,.035);v.lp.frequency.setTargetAtTime((v.vc?1300:2000)+(v.vc?2400:4000)*k,t,.05);}}
function arcoEnter(role,free){if(ARCO.on||ARCO.busy||!S.strLock||!STR.items[role])return;const bow=STR.bows&&STR.bows[role];if(!bow||!STR.items[role].userData.br)return;
 if(MUS.inst!=='piano'&&MUS.state==='playing')trkPause();
 Object.assign(ARCO,{on:true,busy:true,role,guide:!free,songId:STR.songId,v:STR.items[role],bow,L:bow.userData.L||.75,u:.5,uT:.5,str:role==='vc'?1:2,fing:0,ix:0,seq:null,seqT:null,parts:null,spd:0,spdT:0,drag:false,keyBow:false,
  home:{parent:bow.parent,p:bow.position.clone(),q:bow.quaternion.clone()},prev:{p:F.p.clone(),yaw:F.yaw,pitch:F.pitch,fov:F.fovT}});STR.bow=true;
 arcoLoad();arcoView();arcoUI();arcoSeq();
 STR.grp.updateMatrixWorld(true);STR.grp.attach(bow);bow.updateMatrix();const from=bow.matrix.clone();ARCO.v.updateMatrixWorld(true);
 const to=arcoInGrp(new T.Matrix4().multiplyMatrices(ARCO.v.matrixWorld,arcoPose(new T.Matrix4())));
 arcoTween(from,to,950,.28,()=>{if(!ARCO.on)return;ARCO.v.attach(bow);ARCO.busy=false;arcoApply();/* a estante do violoncelo fica entre a câmera e o instrumento: some enquanto ele é tocado */if(role==='vc'&&ARCO.home.parent.parent){ARCO.stand=ARCO.home.parent.parent;ARCO.stand.visible=false;}});cancelAnimationFrame(ARCO.raf);ARCO.raf=requestAnimationFrame(arcoLoop);}
function arcoExit(now){if(!ARCO.on)return;arcoRelease(true);if(ARCO.accPlay&&MUS.inst!=='piano')trkStop();ARCO.accPlay=false;MUS.mute=null;const bow=ARCO.bow,h=ARCO.home,p=ARCO.prev;ARCO.on=false;ARCO.drag=false;ARCO.keyBow=false;STR.bow=false;cancelAnimationFrame(ARCO.raf);cancelAnimationFrame(ARCO.anim);
 if(ARCO.stand){ARCO.stand.visible=true;ARCO.stand=null;}const fin=()=>{h.parent.attach(bow);bow.position.copy(h.p);bow.quaternion.copy(h.q);ARCO.busy=false;};
 if(now)fin();else{ARCO.busy=true;STR.grp.updateMatrixWorld(true);STR.grp.attach(bow);bow.updateMatrix();const from=bow.matrix.clone();h.parent.updateMatrixWorld(true);
  const to=arcoInGrp(new T.Matrix4().multiplyMatrices(h.parent.matrixWorld,new T.Matrix4().compose(h.p,h.q,new T.Vector3(1,1,1))));arcoTween(from,to,850,.22,fin);
  if(p){strGlide({p:p.p,yaw:p.yaw,pitch:p.pitch},800);F.fovT=p.fov;}}
 if(S.strLock&&!now)strUI();}
/* interface */
{const st=document.createElement('style');st.textContent=`
 #pnoUI.arc.show{display:flex}
 #pnoUI.arc{flex-direction:column;align-items:stretch;gap:9px;width:min(94vw,420px);max-width:none;padding:12px 14px;border-radius:28px;background:rgba(10,17,32,.94);border:1px solid rgba(201,162,74,.5);color:#efe6cc;font-family:Barlow,system-ui,sans-serif}
 #pnoUI.arc .ar-top{display:flex;align-items:center;gap:10px;font:600 15px Barlow,system-ui,sans-serif}
 #pnoUI.arc .ar-ic{flex:none;width:32px;height:32px;border-radius:50%;display:flex;align-items:center;justify-content:center;background:rgba(217,179,106,.16);color:#d9b36a}
 #pnoUI.arc .ar-ic svg{width:17px;height:17px;fill:none;stroke:currentColor;stroke-width:1.8;stroke-linecap:round;stroke-linejoin:round}
 #pnoUI.arc .ar-mode{display:flex;gap:6px}
 #pnoUI.arc .ar-mode button,#pnoUI.arc .ar-out{flex:1;border-radius:999px;padding:7px 12px;min-height:36px;background:rgba(255,255,255,.07);border:1px solid rgba(255,255,255,.18);color:#efe6cc;font:600 13px Barlow,system-ui,sans-serif;cursor:pointer}
 #pnoUI.arc .ar-mode button.on,#pnoUI.arc .ar-f button.on{border-color:transparent;color:#1a1206;background:radial-gradient(circle at 35% 28%,#f6dfa0 0%,#d9b36a 52%,#9c7432 100%)}
 #pnoUI.arc .ar-row{display:flex;align-items:center;gap:8px}
 #pnoUI.arc select{flex:1;min-width:0;max-width:none;border-radius:999px;padding:6px 12px;min-height:36px;background:#16202e;border:1px solid rgba(201,162,74,.45);color:#efe6cc;font:600 13px Barlow,system-ui,sans-serif}
 #pnoUI.arc .ar-f{justify-content:center;gap:10px}
 #pnoUI.arc .ar-f button{width:44px;height:44px;border-radius:50%;padding:0;background:rgba(255,255,255,.07);border:1px solid rgba(255,255,255,.2);color:#efe6cc;font:600 16px Barlow,system-ui,sans-serif;cursor:pointer}
 #pnoUI.arc .ar-st{font:500 12px "IBM Plex Mono",monospace;color:#9fb0c3;text-align:center}
 #pnoUI.arc small{font-size:11.5px;line-height:1.35;color:#8fa1b5;text-align:center}
 #pnoUI.arc .ar-out{flex:none;align-self:center;display:inline-flex;align-items:center;gap:7px}
 #pnoUI.arc .ar-out svg{width:15px;height:15px;fill:none;stroke:currentColor;stroke-width:2;stroke-linecap:round}
 #pnoUI.plm .pl-bows{grid-column:1/-1;display:grid;grid-template-columns:repeat(3,1fr);gap:8px;padding-top:10px;margin-top:2px;border-top:1px solid rgba(255,255,255,.1)}
 #pnoUI.plm .pl-bt{grid-column:1/-1;display:flex;align-items:center;justify-content:center;gap:6px;font:600 11px Barlow,system-ui,sans-serif;letter-spacing:.08em;text-transform:uppercase;color:#9fb0c3}
 #pnoUI.plm .pl-bt svg{width:16px;height:16px;fill:none;stroke:#d9b36a;stroke-width:1.6;stroke-linecap:round}
 #pnoUI.plm .pl-bows button{display:flex;flex-direction:column;align-items:center;gap:4px;border-radius:16px;padding:8px 4px 7px;background:rgba(217,179,106,.1);border:1px solid rgba(217,179,106,.4);color:#f1d999;font:600 12px Barlow,system-ui,sans-serif;cursor:pointer;transition:background .15s}
 #pnoUI.plm .pl-bows button:hover{background:rgba(217,179,106,.2)}
 #pnoUI.plm .pl-bows button svg{width:24px;height:24px;fill:none;stroke:currentColor;stroke-width:1.5;stroke-linecap:round;stroke-linejoin:round}#pnoUI.plm .pl-bows button.vc svg{width:28px;height:28px;margin:-2px 0}
 #pnoUI.arc .ar-top{gap:9px}#pnoUI.arc .ar-nm{flex:1;min-width:0}#pnoUI.arc .ar-top .ar-st{flex:none}
 #pnoUI.arc .ar-x{flex:0 0 34px;width:34px;height:34px;min-width:34px;min-height:34px;max-height:34px;aspect-ratio:1/1;box-sizing:border-box;border-radius:50%;padding:0;display:flex;align-items:center;justify-content:center;background:rgba(255,255,255,.06);border:1px solid rgba(255,255,255,.16);color:#c9d3df;cursor:pointer}
 #pnoUI.arc .ar-x svg{width:15px;height:15px;fill:none;stroke:currentColor;stroke-width:2.2;stroke-linecap:round}
 #pnoUI.arc .ar-mode button{min-height:32px;padding:5px 10px}
 #pnoUI.arc .ar-notes{display:grid;grid-template-columns:repeat(5,1fr);gap:6px;align-items:center}
 #pnoUI.arc .ar-notes i{font:600 15px Barlow,system-ui,sans-serif;font-style:normal;text-align:center;color:#8fa1b5;padding:6px 0;border-radius:12px}
 #pnoUI.arc .ar-notes i.p{opacity:.45}#pnoUI.arc .ar-notes i.c{color:#1a1206;font-size:19px;background:radial-gradient(circle at 35% 28%,#f6dfa0 0%,#d9b36a 52%,#9c7432 100%)}
 #pnoUI.plm .pl-free{grid-column:1/-1;margin-top:4px;flex-direction:row!important;justify-content:center;gap:7px!important;padding:7px 10px!important;border-radius:999px!important;background:rgba(255,255,255,.05)!important;border-color:rgba(255,255,255,.16)!important;color:#c9d3df!important}
 #pnoUI.plm .pl-free svg{width:18px!important;height:18px!important}
 #pnoUI.arc .ar-acc{display:grid;grid-template-columns:1fr 1fr;gap:8px}
 #pnoUI.arc .ar-acc .spk{width:16px!important;height:16px!important;margin-left:auto}
 #pnoUI.arc .ar-acc button{display:flex;align-items:center;gap:6px;border-radius:999px;padding:6px 12px 6px 9px;text-align:left;min-height:36px;background:rgba(255,255,255,.06);border:1px solid rgba(255,255,255,.18);color:#9fb0c3;font:600 12.5px Barlow,system-ui,sans-serif;cursor:pointer}
 #pnoUI.arc .ar-acc svg{width:18px;height:18px;fill:none;stroke:currentColor;stroke-width:1.6;stroke-linecap:round;stroke-linejoin:round}#pnoUI.arc .ar-acc .vc svg{width:21px;height:21px}
 #pnoUI.arc .ar-acc button.on{color:#1a1206;border-color:transparent;background:radial-gradient(circle at 35% 28%,#f6dfa0 0%,#d9b36a 52%,#9c7432 100%)}
 #pnoUI.arc .ar-acc button.me{opacity:.9;color:#f1d999;border-color:rgba(217,179,106,.6);cursor:default}
 #pnoUI.arc .ar-f button{width:auto;min-width:46px;padding:0 8px;border-radius:999px;font-size:14px}
 body.zen #pnoUI.arc{opacity:0;pointer-events:none}`;document.head.appendChild(st);}
const ARCO_TOUCH=matchMedia('(pointer:coarse)').matches;
const ARCO_BOW='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 19L20 4"/><path d="M5 20.5L21.5 6" opacity=".55"/><path d="M3 19l2 1.5M20 4l1.5 2"/></svg>';
function arcoBowsRow(){return '<div class="pl-bows"><div class="pl-bt">'+ARCO_BOW+'Tocar com o arco</div>'+['v1','v2','vc'].map(r=>'<button type="button" data-ab="'+r+'" class="'+(r==='vc'?'vc':'')+'">'+ARCO_IC+'<span>'+ARCO_NM[r]+'</span></button>').join('')+'<button type="button" class="pl-free" data-af="1">'+ARCO_IC+'Improvisar livremente</button></div>';}
const ARCO_SPK='<svg class="spk" viewBox="0 0 24 24" aria-hidden="true"><path d="M11 5L6 9H3v6h3l5 4z"/><path d="M15.5 8.5a5 5 0 0 1 0 7"/><path d="M18.5 5.5a9 9 0 0 1 0 13"/></svg>',ARCO_MUTE='<svg class="spk" viewBox="0 0 24 24" aria-hidden="true"><path d="M11 5L6 9H3v6h3l5 4z"/><path d="M16 9.5l5 5M21 9.5l-5 5"/></svg>';
const ARCO_NN=['Dó','Dó♯','Ré','Ré♯','Mi','Fá','Fá♯','Sol','Sol♯','Lá','Lá♯','Si'];
const ARCO_IC='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2.5v5"/><path d="M9.3 9C7.4 9 6.4 10.5 6.4 12.2c0 1.2.8 1.9.8 2.5s-.9 1.2-.9 2.6c0 2.6 2.6 4.4 5.7 4.4s5.7-1.8 5.7-4.4c0-1.4-.9-2-.9-2.6s.8-1.3.8-2.5c0-1.7-1-3.2-2.9-3.2"/><path d="M12 7.5v11M10.4 16h3.2"/></svg>';
function arcoUI(){const u=PNO.ui;if(!u||!ARCO.on)return;clearTimeout(PNO.uiT);u.classList.remove('plm','inv');u.classList.add('arc','show');const sel=ARCO.songId||STR.songId;
 u.innerHTML='<div class="ar-top"><span class="ar-ic">'+ARCO_IC+'</span><span class="ar-nm">'+(ARCO.guide?'':'Improvisar · ')+ARCO_NM[ARCO.role]+'</span><span class="ar-st"></span><button type="button" class="ar-x" data-a="back" aria-label="Devolver o arco" title="Devolver o arco"><svg viewBox="0 0 24 24"><path d="M6 6l12 12M18 6L6 18"/></svg></button></div>'+
  (ARCO.guide?'<div class="ar-notes"></div>':'<div class="ar-mode">'+['v1','vc'].map(r=>'<button type="button" data-sw="'+r+'" class="'+((r==='vc')===(ARCO.role==='vc')?'on':'')+'">'+(r==='vc'?'Violoncelo':'Violino')+'</button>').join('')+'</div>')+
  (!ARCO.guide?'':'<div class="ar-row">'+trkOptions(sel)+'</div>'+
  '<div class="ar-acc">'+['v1','v2','vc'].filter(r=>r!==ARCO.role).map(r=>'<button type="button" data-acc="'+r+'" class="'+(ARCO.acc[r]?'on':'')+(r==='vc'?' vc':'')+'" aria-pressed="'+(ARCO.acc[r]?'true':'false')+'" title="'+(ARCO.acc[r]?'Desligar ':'Tocar junto: ')+ARCO_NM[r]+'">'+ARCO_IC+'<span>'+ARCO_NM[r]+'</span>'+(ARCO.acc[r]?ARCO_SPK:ARCO_MUTE)+'</button>').join('')+'</div>')+
  (ARCO.guide?'':'<div class="ar-row ar-f">'+ARCO_FING.map((x,i)=>'<button type="button" data-f="'+i+'" class="'+(i===ARCO.fing?'on':'')+'"></button>').join('')+'</div>')+
  '';arcoUIupd();}
function arcoUIupd(){const u=PNO.ui;if(!u||!ARCO.on)return;const e=u.querySelector('.ar-st');if(!e)return;const inst=arcoInst(),sn=ARCO_SN[inst][ARCO.str],op=ARCO_OPEN[inst][ARCO.str];
 u.querySelectorAll('[data-f]').forEach(b=>{const i=+b.dataset.f;b.textContent=ARCO_NN[(op+ARCO_FING[i])%12];b.classList.toggle('on',i===ARCO.fing);b.setAttribute('aria-label',ARCO_NN[(op+ARCO_FING[i])%12]+(i?'':' (corda solta)'));});
 e.textContent=ARCO.guide?(ARCO.seq?Math.min(ARCO.ix,ARCO.seq.length)+' / '+ARCO.seq.length:'…'):'Corda '+sn;
 const nt=u.querySelector('.ar-notes');if(nt){const q=ARCO.seq;if(!q){nt.innerHTML='<i>…</i>';return;}const n=q.length,i=ARCO.ix%n,h=[];
  for(let k=-1;k<=3;k++){const j=i+k;if(j<0||j>=n){h.push('<i class="e"></i>');continue;}h.push('<i class="'+(k<0?'p':k===0?'c':'')+'">'+ARCO_NN[q[j]%12]+'</i>');}nt.innerHTML=h.join('');}}
setTimeout(()=>{const u=PNO.ui;if(!u)return;
 u.addEventListener('click',e=>{const ab=e.target.closest('[data-ab]');if(ab&&S.strLock&&!ARCO.on){arcoEnter(ab.dataset.ab);return;}const af=e.target.closest('[data-af]');if(af&&S.strLock&&!ARCO.on){arcoEnter('v1',true);return;}if(!ARCO.on)return;
  const b=e.target.closest('[data-a],[data-f],[data-acc]');if(!b)return;if(!b||b.tagName==='SELECT')return;
  const ac_=e.target.closest('[data-acc]');if(ac_&&!ac_.disabled){const r=ac_.dataset.acc;ARCO.acc[r]=!ARCO.acc[r];arcoUI();if(!ARCO.guide)arcoAccFree();return;}
  if(b.dataset.f!==undefined){ARCO.fing=+b.dataset.f;arcoUIupd();if(ARCO.voice)arcoStroke();return;}
  const k=b.dataset.a;if(k==='back')arcoExit();});
 u.addEventListener('click',e=>{const w=e.target.closest('[data-sw]');if(!w||!ARCO.on||ARCO.busy||ARCO.guide)return;const r=w.dataset.sw;if((r==='vc')===(ARCO.role==='vc'))return;const p=ARCO.prev;arcoExit(true);arcoEnter(r,true);ARCO.prev=p;});
 u.addEventListener('change',e=>{if(!ARCO.on||!e.target.dataset||e.target.dataset.a!=='song')return;ARCO.songId=e.target.value;arcoRelease();arcoSeq();if(ARCO.accPlay){trkStop();ARCO.accPlay=false;}arcoAccFree();});},0);
/* arraste na tela: captura antes do olhar em primeira pessoa e do toque fora do player */
window.addEventListener('pointerdown',e=>{if(!ARCO.on||e.target!==cv)return;e.preventDefault();e.stopImmediatePropagation();if(ARCO.busy)return;ac();
 ARCO.drag=true;ARCO.pid=e.pointerId;ARCO.px=e.clientX;ARCO.pt=performance.now();ARCO.dir=0;ARCO.run=0;arcoStrFromY(e.clientY);try{cv.setPointerCapture(e.pointerId);}catch(_){}},true);
window.addEventListener('pointermove',e=>{if(!ARCO.on||!ARCO.drag||e.pointerId!==ARCO.pid)return;e.preventDefault();e.stopImmediatePropagation();const now=performance.now(),r=cv.getBoundingClientRect();
 arcoMove((ARCO.sx||1)*(e.clientX-ARCO.px)/Math.max(240,r.width*.55),(now-ARCO.pt)/1000);ARCO.px=e.clientX;ARCO.pt=now;if(Math.abs(e.clientY-ARCO.py)>r.height/8)arcoStrFromY(e.clientY);},true);
{const up=e=>{if(!ARCO.on||!ARCO.drag||e.pointerId!==ARCO.pid)return;e.stopImmediatePropagation();ARCO.drag=false;arcoRelease();};window.addEventListener('pointerup',up,true);window.addEventListener('pointercancel',up,true);}
['click','wheel','dblclick'].forEach(t=>window.addEventListener(t,e=>{if(ARCO.on&&e.target===cv)e.stopImmediatePropagation();},{capture:true,passive:true}));
/* teclado: Espaço passa o arco, ↑ ↓ trocam de corda, 1–5 escolhem o dedo */
window.addEventListener('keydown',e=>{if(!ARCO.on||/INPUT|SELECT|TEXTAREA/.test((e.target&&e.target.tagName)||''))return;const k=e.key;
 if(k===' '){e.preventDefault();e.stopImmediatePropagation();if(!ARCO.keyBow&&!ARCO.busy){ac();ARCO.keyBow=true;ARCO.kt=performance.now();ARCO.run=0;arcoStroke();}return;}
 if((k==='ArrowUp'||k==='ArrowDown')&&!ARCO.guide){e.preventDefault();e.stopImmediatePropagation();ARCO.str=Math.max(0,Math.min(3,ARCO.str+(k==='ArrowUp'?1:-1)));arcoUIupd();if(ARCO.voice)arcoStroke();return;}
 if(/^[1-5]$/.test(k)&&!ARCO.guide){e.preventDefault();e.stopImmediatePropagation();ARCO.fing=+k-1;arcoUIupd();if(ARCO.voice)arcoStroke();return;}
 if(k.startsWith('Arrow')||/^[wasd]$/i.test(k)){e.stopImmediatePropagation();}},true);
window.addEventListener('keyup',e=>{if(ARCO.on&&e.key===' '){e.preventDefault();e.stopImmediatePropagation();ARCO.keyBow=false;arcoRelease();}},true);


