
/* ===== MÓDULO 3g — tocar com o arco (violino 1, violino 2 e violoncelo da sala de recepção) =====
   No player do conjunto, "Tocar com o arco" escolhe um instrumento: a câmera se aproxima, o arco sai da estante numa curva suave e pousa
   sobre as cordas, entre o cavalete e o espelho. Arrastar na tela para os lados passa o arco (a velocidade dá o volume; parado, não soa);
   para cima e para baixo troca de corda (o arco inclina até ela). Dois modos: "Melodia guiada" (cada arcada toca a próxima nota da música
   escolhida, na parte daquele instrumento) e "Livre" (corda solta e quatro dedos, em primeira posição). Ao devolver, o arco volta à estante.
   Som: as mesmas amostras gravadas das cordas, sustentadas em laço enquanto o arco se move; sem amostra, a síntese de corda do museu. */
const ARCO={on:false,busy:false,role:null,v:null,bow:null,home:null,u:.5,uT:.5,str:2,fing:0,guide:true,seq:null,ix:0,songId:null,
 voice:null,spd:0,spdT:0,drag:false,pid:null,px:0,py:0,pt:0,dir:0,run:0,raf:0,anim:0,keyBow:false,kdir:1,kt:0,prev:null,L:.75};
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
 const eye=P.clone().addScaledVector(n,vc?.72:.42).addScaledVector(a,vc?-.08:.34);if(vc)eye.y+=.22;const tg=P.clone().addScaledVector(a,vc?(cam.aspect<.85?-.1:-.3):.06),d=tg.clone().sub(eye);
 F.fovT=cam.aspect<.85?64:50;strGlide({p:new T.Vector3(eye.x,eye.y-1.62,eye.z),yaw:Math.atan2(-d.x,-d.z),pitch:Math.max(-1.35,Math.atan2(d.y,Math.hypot(d.x,d.z)))},900);}
function arcoLoad(){if(!ac())return;const inst=arcoInst(),lo=inst==='cello'?36:55;for(let r=lo;r<=lo+36;r+=3){const k=inst+':'+r;if(!STRREADY.has(k))strSample(inst,r).then(s=>STRREADY.set(k,s)).catch(()=>{});}}
/* melodia guiada: a parte do instrumento no arranjo do conjunto, uma nota por arcada */
async function arcoSeq(){const id=ARCO.songId||STR.songId,role=ARCO.role;ARCO.songId=id;ARCO.seq=null;ARCO.ix=0;arcoUIupd();
 try{const ev=await trkEvents(id);if(!ev||!ARCO.on||ARCO.role!==role||ARCO.songId!==id)return;const part=trkArrange(ev,'cordas').find(p=>p[0]===role);if(!part)return;
  const op=ARCO_OPEN[arcoInst()];ARCO.seq=part[1].map(e=>{let m=e[1];while(m<op[0])m+=12;while(m>op[3]+14)m-=12;return m;});}catch(_){}arcoUIupd();}
function arcoNote(){const op=ARCO_OPEN[arcoInst()];if(ARCO.guide){if(!ARCO.seq||!ARCO.seq.length)return null;const m=ARCO.seq[ARCO.ix%ARCO.seq.length];ARCO.ix++;let s=0;for(let i=0;i<4;i++)if(op[i]<=m)s=i;ARCO.str=s;arcoUIupd();return m;}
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
function arcoEnter(role){if(ARCO.on||ARCO.busy||!S.strLock||!STR.items[role])return;const bow=STR.bows&&STR.bows[role];if(!bow||!STR.items[role].userData.br)return;
 if(MUS.inst!=='piano'&&MUS.state==='playing')trkPause();
 Object.assign(ARCO,{on:true,busy:true,role,v:STR.items[role],bow,L:bow.userData.L||.75,u:.5,uT:.5,str:role==='vc'?1:2,fing:0,ix:0,seq:null,spd:0,spdT:0,drag:false,keyBow:false,
  home:{parent:bow.parent,p:bow.position.clone(),q:bow.quaternion.clone()},prev:{p:F.p.clone(),yaw:F.yaw,pitch:F.pitch,fov:F.fovT}});STR.bow=true;
 arcoLoad();arcoView();arcoUI();arcoSeq();
 STR.grp.updateMatrixWorld(true);STR.grp.attach(bow);bow.updateMatrix();const from=bow.matrix.clone();ARCO.v.updateMatrixWorld(true);
 const to=arcoInGrp(new T.Matrix4().multiplyMatrices(ARCO.v.matrixWorld,arcoPose(new T.Matrix4())));
 arcoTween(from,to,950,.28,()=>{if(!ARCO.on)return;ARCO.v.attach(bow);ARCO.busy=false;arcoApply();/* a estante do violoncelo fica entre a câmera e o instrumento: some enquanto ele é tocado */if(role==='vc'&&ARCO.home.parent.parent){ARCO.stand=ARCO.home.parent.parent;ARCO.stand.visible=false;}});cancelAnimationFrame(ARCO.raf);ARCO.raf=requestAnimationFrame(arcoLoop);}
function arcoExit(now){if(!ARCO.on)return;arcoRelease(true);const bow=ARCO.bow,h=ARCO.home,p=ARCO.prev;ARCO.on=false;ARCO.drag=false;ARCO.keyBow=false;STR.bow=false;cancelAnimationFrame(ARCO.raf);cancelAnimationFrame(ARCO.anim);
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
 #pnoUI.plm .pl-bows{grid-column:1/-1;display:flex;flex-wrap:wrap;gap:6px;align-items:center;justify-content:center;font:600 12px Barlow,system-ui,sans-serif;color:#b9c3d0}
 #pnoUI.plm .pl-bows button{border-radius:999px;padding:6px 12px;min-height:32px;background:rgba(217,179,106,.14);border:1px solid rgba(217,179,106,.5);color:#f1d999;font:600 12.5px Barlow,system-ui,sans-serif;cursor:pointer}
 body.zen #pnoUI.arc{opacity:0;pointer-events:none}`;document.head.appendChild(st);}
const ARCO_TOUCH=matchMedia('(pointer:coarse)').matches;
function arcoBowsRow(){return '<div class="pl-bows"><span>Tocar com o arco:</span><button type="button" data-ab="v1">Violino 1</button><button type="button" data-ab="v2">Violino 2</button><button type="button" data-ab="vc">Violoncelo</button></div>';}
function arcoUI(){const u=PNO.ui;if(!u||!ARCO.on)return;clearTimeout(PNO.uiT);u.classList.remove('plm','inv');u.classList.add('arc','show');const sel=ARCO.songId||STR.songId;
 u.innerHTML='<div class="ar-top"><span class="ar-ic"><svg viewBox="0 0 24 24"><path d="M9 18V5l11-2v13"/><circle cx="6.5" cy="18" r="2.5"/><circle cx="17.5" cy="16" r="2.5"/></svg></span>'+ARCO_NM[ARCO.role]+' · com arco</div>'+
  '<div class="ar-mode"><button type="button" data-a="guide" class="'+(ARCO.guide?'on':'')+'">Melodia guiada</button><button type="button" data-a="free" class="'+(ARCO.guide?'':'on')+'">Livre</button></div>'+
  (ARCO.guide?'<div class="ar-row"><select data-a="song" aria-label="Música">'+PSONGS.map(q=>'<option value="'+q.id+'"'+(q.id===sel?' selected':'')+'>'+q.name+' ('+q.year+')</option>').join('')+'</select></div>'
   :'<div class="ar-row ar-f">'+ARCO_FING.map((x,i)=>'<button type="button" data-f="'+i+'" class="'+(i===ARCO.fing?'on':'')+'" aria-label="'+(i?'Dedo '+i:'Corda solta')+'">'+i+'</button>').join('')+'</div>')+
  '<div class="ar-st"></div><small>'+(ARCO_TOUCH?'Arraste na tela para os lados para passar o arco':'Arraste na tela para os lados (ou segure Espaço) para passar o arco')+
  (ARCO.guide?'; cada arcada toca a próxima nota da sua parte.':'; mais para cima ou para baixo escolhe a corda'+(ARCO_TOUCH?'.':' (ou ↑ ↓). Dedos nas teclas 1 a 5.'))+'</small>'+
  '<button type="button" class="ar-out" data-a="back"><svg viewBox="0 0 24 24"><path d="M9 14L4 9l5-5"/><path d="M4 9h10a6 6 0 0 1 0 12h-3"/></svg>Devolver o arco</button>';arcoUIupd();}
function arcoUIupd(){const u=PNO.ui;if(!u||!ARCO.on)return;const e=u.querySelector('.ar-st');if(!e)return;const sn=ARCO_SN[arcoInst()][ARCO.str];
 if(ARCO.guide)e.textContent=ARCO.seq?'Nota '+Math.min(ARCO.ix,ARCO.seq.length)+' de '+ARCO.seq.length+' · corda '+sn:'Carregando a partitura…';
 else e.textContent='Corda '+sn+' · '+(ARCO.fing?'dedo '+ARCO.fing:'solta');u.querySelectorAll('[data-f]').forEach(b=>b.classList.toggle('on',+b.dataset.f===ARCO.fing));}
setTimeout(()=>{const u=PNO.ui;if(!u)return;
 u.addEventListener('click',e=>{const ab=e.target.closest('[data-ab]');if(ab&&S.strLock&&!ARCO.on){arcoEnter(ab.dataset.ab);return;}if(!ARCO.on)return;
  const b=e.target.closest('[data-a],[data-f]');if(!b||b.tagName==='SELECT')return;
  if(b.dataset.f!==undefined){ARCO.fing=+b.dataset.f;arcoUIupd();if(ARCO.voice)arcoStroke();return;}
  const k=b.dataset.a;if(k==='back')arcoExit();else if(k==='guide'||k==='free'){ARCO.guide=k==='guide';arcoRelease();arcoUI();if(ARCO.guide&&!ARCO.seq)arcoSeq();}});
 u.addEventListener('change',e=>{if(!ARCO.on||!e.target.dataset||e.target.dataset.a!=='song')return;ARCO.songId=e.target.value;arcoRelease();arcoSeq();});},0);
/* arraste na tela: captura antes do olhar em primeira pessoa e do toque fora do player */
window.addEventListener('pointerdown',e=>{if(!ARCO.on||e.target!==cv)return;e.preventDefault();e.stopImmediatePropagation();if(ARCO.busy)return;ac();
 ARCO.drag=true;ARCO.pid=e.pointerId;ARCO.px=e.clientX;ARCO.pt=performance.now();ARCO.dir=0;ARCO.run=0;arcoStrFromY(e.clientY);try{cv.setPointerCapture(e.pointerId);}catch(_){}},true);
window.addEventListener('pointermove',e=>{if(!ARCO.on||!ARCO.drag||e.pointerId!==ARCO.pid)return;e.preventDefault();e.stopImmediatePropagation();const now=performance.now(),r=cv.getBoundingClientRect();
 arcoMove((e.clientX-ARCO.px)/Math.max(240,r.width*.55),(now-ARCO.pt)/1000);ARCO.px=e.clientX;ARCO.pt=now;if(Math.abs(e.clientY-ARCO.py)>r.height/8)arcoStrFromY(e.clientY);},true);
{const up=e=>{if(!ARCO.on||!ARCO.drag||e.pointerId!==ARCO.pid)return;e.stopImmediatePropagation();ARCO.drag=false;arcoRelease();};window.addEventListener('pointerup',up,true);window.addEventListener('pointercancel',up,true);}
['click','wheel','dblclick'].forEach(t=>window.addEventListener(t,e=>{if(ARCO.on&&e.target===cv)e.stopImmediatePropagation();},{capture:true,passive:true}));
/* teclado: Espaço passa o arco, ↑ ↓ trocam de corda, 1–5 escolhem o dedo */
window.addEventListener('keydown',e=>{if(!ARCO.on||/INPUT|SELECT|TEXTAREA/.test((e.target&&e.target.tagName)||''))return;const k=e.key;
 if(k===' '){e.preventDefault();e.stopImmediatePropagation();if(!ARCO.keyBow&&!ARCO.busy){ac();ARCO.keyBow=true;ARCO.kt=performance.now();ARCO.run=0;arcoStroke();}return;}
 if((k==='ArrowUp'||k==='ArrowDown')&&!ARCO.guide){e.preventDefault();e.stopImmediatePropagation();ARCO.str=Math.max(0,Math.min(3,ARCO.str+(k==='ArrowUp'?1:-1)));arcoUIupd();if(ARCO.voice)arcoStroke();return;}
 if(/^[1-5]$/.test(k)&&!ARCO.guide){e.preventDefault();e.stopImmediatePropagation();ARCO.fing=+k-1;arcoUIupd();if(ARCO.voice)arcoStroke();return;}
 if(k.startsWith('Arrow')||/^[wasd]$/i.test(k)){e.stopImmediatePropagation();}},true);
window.addEventListener('keyup',e=>{if(ARCO.on&&e.key===' '){e.preventDefault();e.stopImmediatePropagation();ARCO.keyBow=false;arcoRelease();}},true);


