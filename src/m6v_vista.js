/* ================= CAMINHADA E MODO 360° =================
   Ingresso primeiro; o bonequinho é um interruptor de caminhada, dourado quando ativo. O 360° é independente no celular.
   No 360°, a câmera virtual mantém a posição, não gira com a rolagem do telefone e não usa a câmera física. */
const PV={b:$('#bWalk'),m:$('#b360')},V360={on:0,el:null,x:null,pd:0,a:null,hold:0,rebase:false,seq:0,full:false};
function pvMob(){return matchMedia('(pointer:coarse)').matches;}
function pvAndando(){return !!(S.fp||S.walk||S.gavea||S.lad);}
function pvAtual(){return pvAndando()?'andar':S.visit?'iso':'geral';}
function pvSync(){const active=pvAndando(),t=active?'Sair da caminhada':'Caminhar',tr=v=>window.TitanicI18n?.tr(v)||v;PV.b.setAttribute('aria-pressed',String(active));PV.b.title=tr(t);PV.b.setAttribute('aria-label',tr(t));}
function pvVai(k){if(k==='360'){v360Entra();return;}if(k==='andar'){if(!pvAndando()){if(S.visit)startFP();else cenaDo(()=>walk('ponte'));}}
 else if(k==='iso'){if(S.visit)$('#bHome').click();}
 else if(S.visit||S.walk||S.gavea||S.lad)cenaDo(exitAll);else fly(preset(S.mode));
 syncWalkButtons();}
PV.b.addEventListener('click',e=>{e.stopPropagation();if(CENA.in||$('#fade').classList.contains('on'))return;if(pvAndando())cenaDo(exitAll);else pvVai('andar');});
PV.m.addEventListener('click',e=>{e.stopPropagation();if(CENA.in||$('#fade').classList.contains('on'))return;v360Entra();});
/* 360°: um único botão X no canto inferior direito. Toques na cena não saem; o arraste funciona inclusive sem sensores. */
{const l=document.createElement('div');l.id='v360';l.hidden=true;l.setAttribute('aria-hidden','true');document.body.appendChild(l);V360.el=l;
 const b=document.createElement('button');b.id='v360X';b.type='button';b.hidden=true;b.innerHTML=ic('x');b.setAttribute('aria-label','Sair do modo 360°');document.body.appendChild(b);V360.x=b;
 b.addEventListener('pointerdown',e=>e.stopPropagation());b.addEventListener('click',e=>{e.stopPropagation();v360Sai();});
 l.addEventListener('pointerdown',e=>{e.preventDefault();e.stopPropagation();if(V360.a)return;V360.a={id:e.pointerId,x:e.clientX,y:e.clientY,d:0};try{l.setPointerCapture(e.pointerId);}catch(_){}});
 l.addEventListener('pointermove',e=>{const a=V360.a;if(!a||a.id!==e.pointerId)return;e.stopPropagation();const dx=e.clientX-a.x,dy=e.clientY-a.y;a.d+=Math.hypot(dx,dy);a.x=e.clientX;a.y=e.clientY;if(a.d<5)return;const k=.0042;F.yaw+=dx*k;F.pitch=Math.max(-1.45,Math.min(1.45,F.pitch+dy*k));});
 const fim=e=>{const a=V360.a;if(!a||a.id!==e.pointerId)return;V360.a=null;V360.rebase=true;e.stopPropagation();};['pointerup','pointercancel','lostpointercapture'].forEach(k=>l.addEventListener(k,fim));
 l.addEventListener('click',e=>{e.preventDefault();e.stopPropagation();});l.addEventListener('contextmenu',e=>e.preventDefault());}
/* A rotação da interface não deve alterar yaw, pitch ou campo de visão. Reancore os sensores após o breve ajuste de orientação. */
function v360Rebase(){if(!V360.on)return;V360.hold=performance.now()+350;V360.rebase=true;V360.a=null;GIR.s=GIR.h=null;}
window.addEventListener('orientationchange',v360Rebase);
screen.orientation?.addEventListener?.('change',v360Rebase);
matchMedia('(orientation:portrait)').addEventListener?.('change',v360Rebase);
/* Tela cheia nativa quando disponível, sem exigir bloqueio de orientação. Se negada, o modo contemplação ocupa toda a área útil. */
function v360Full(){const root=document.documentElement;if(document.fullscreenElement||!document.fullscreenEnabled||!root.requestFullscreen)return;
 const seq=V360.seq;try{Promise.resolve(root.requestFullscreen({navigationUI:'hide'})).then(()=>{if(V360.on&&seq===V360.seq)V360.full=document.fullscreenElement===root;else if(!V360.on&&document.fullscreenElement===root)document.exitFullscreen().catch(()=>{});}).catch(()=>{});}catch(_){}}
document.addEventListener('fullscreenchange',()=>{if(V360.full&&!document.fullscreenElement){V360.full=false;if(V360.on)v360Sai();}});
/* A permissão do iPhone precisa ser pedida no toque. Quando não houver acesso, o arraste permanece ativo, sem mensagens ou instruções. */
async function v360Entra(){if(V360.on||V360.pd)return;const seq=++V360.seq;V360.pd=1;let ok=!!window.DeviceOrientationEvent;
 try{const D=window.DeviceOrientationEvent;if(ok&&typeof D.requestPermission==='function'){try{ok=await D.requestPermission()==='granted';}catch(_){ok=false;}}}catch(_){ok=false;}
 const liga=()=>{if(seq!==V360.seq)return;V360.pd=0;if(!S.fp&&!S.gavea)return;V360.on=1;Object.keys(keys).forEach(k=>keys[k]=false);ptr.clear();if(INS.at)insClose();if(GIR.on)girOff();
  document.body.classList.add('v360');zenOn();V360.el.hidden=false;V360.x.hidden=false;V360.a=null;V360.hold=0;V360.rebase=true;
  if(ok){GIR.on=1;GIR.s=GIR.h=null;window.addEventListener('deviceorientation',girRead);}V360.x.setAttribute('aria-label',window.TitanicI18n?.tr('Sair do modo 360°')||'Sair do modo 360°');
  V360.x.focus({preventScroll:true});v360Full();};
 if(seq!==V360.seq)return;
 if(S.fp||S.gavea)liga();else if(S.visit){startFP();liga();}else{cenaDo(()=>{if(seq!==V360.seq)return;walk('ponte');liga();});setTimeout(()=>{if(seq===V360.seq&&!V360.on)V360.pd=0;},5000);}}
function v360Sai(){if(!V360.on)return;V360.on=0;V360.pd=0;++V360.seq;girOff();V360.el.hidden=true;V360.x.hidden=true;V360.a=null;V360.rebase=false;Object.keys(keys).forEach(k=>keys[k]=false);ptr.clear();document.body.classList.remove('v360');
 const owns=V360.full&&document.fullscreenElement===document.documentElement;V360.full=false;if(owns)document.exitFullscreen().catch(()=>{});zenOff();syncWalkButtons();if(pvMob())PV.m.focus({preventScroll:true});}
S.pvOk=1;syncWalkButtons();
