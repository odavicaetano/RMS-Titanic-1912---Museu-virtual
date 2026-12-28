/* ================= CAMINHADA E MODO 360° =================
   O atalho só existe na primeira pessoa: toque no boneco, depois X ou 360° (celular).
   No panorama não há tela cheia nativa nem instruções sobrepostas. A direção da lente virtual é independente da rolagem do aparelho. */
const PV={w:$('#walkW'),b:$('#bWalk'),menu:$('#walkMenu'),x:$('#bWalkExit'),m:$('#b360'),open:false};
const V360={on:0,el:null,x:null,pd:0,a:null,hold:0,seq:0,last:null,rollLast:null,angle:null,shape:null,ty:0,tp:0,shortTan:0,fov:0};
function pvMob(){/* dispositivos móveis reais, inclusive iPadOS com UA de desktop; touch em PC não basta */const ua=navigator.userAgent||'',p=navigator.platform||'';return navigator.userAgentData?.mobile===true||/Android|iPhone|iPad|iPod|Windows Phone/i.test(ua)||(/Mac/i.test(p)&&navigator.maxTouchPoints>1);}
function pvAndando(){return !!S.fp&&!S.mq;}
function pvAtual(){return pvAndando()?'andar':S.visit?'iso':'geral';}
function pvMenu(open){PV.open=!!open&&pvAndando();if(!PV.open&&PV.menu.contains(document.activeElement)&&pvAndando())PV.b.focus({preventScroll:true});PV.menu.classList.toggle('open',PV.open);PV.menu.inert=!PV.open;PV.menu.setAttribute('aria-hidden',String(!PV.open));PV.b.setAttribute('aria-expanded',String(PV.open));}
function pvSync(){const active=pvAndando();PV.w.hidden=!active;const mobile=pvMob();PV.m.hidden=!mobile;PV.menu.classList.toggle('mobile',mobile);if(!active){pvMenu(false);if(V360.on)v360Sai();else if(V360.pd){V360.pd=0;++V360.seq;}}}
function pvVai(k){if(k==='360'){if(pvAndando()&&pvMob())v360Entra();return;}if(k==='andar'){if(S.visit&&!pvAndando())startFP();return;}
 if(!pvAndando())return;pvMenu(false);/* visita começada na maquete dos interiores: o X volta a ela */if(S.mqR)cenaDo(mqVolta);else if(S.visit)$('#bHome').click();else cenaDo(exitAll);syncWalkButtons();}
function pvReady(){return pvAndando()&&!CENA.in&&!$('#fade').classList.contains('on');}
PV.b.addEventListener('click',e=>{e.stopPropagation();if(pvReady())pvMenu(!PV.open);});
PV.x.addEventListener('click',e=>{e.stopPropagation();if(pvReady())pvVai('iso');});
PV.m.addEventListener('click',e=>{e.stopPropagation();if(pvReady()&&pvMob()){pvMenu(false);v360Entra();}});
document.addEventListener('pointerdown',e=>{if(PV.open&&!PV.w.contains(e.target))pvMenu(false);});
/* No panorama: apenas a cena e um X sempre visível. Arraste como alternativa ao sensor. */
{const l=document.createElement('div');l.id='v360';l.hidden=true;l.setAttribute('aria-hidden','true');document.body.appendChild(l);V360.el=l;
 const b=document.createElement('button');b.id='v360X';b.type='button';b.hidden=true;b.innerHTML=ic('x');b.setAttribute('aria-label','Sair do modo 360°');document.body.appendChild(b);V360.x=b;
 b.addEventListener('pointerdown',e=>e.stopPropagation());b.addEventListener('click',e=>{e.stopPropagation();v360Sai();});
 l.addEventListener('pointerdown',e=>{e.preventDefault();e.stopPropagation();if(V360.a)return;V360.a={id:e.pointerId,x:e.clientX,y:e.clientY,d:0};v360Reset(0);try{l.setPointerCapture(e.pointerId);}catch(_){}});
 l.addEventListener('pointermove',e=>{const a=V360.a;if(!a||a.id!==e.pointerId)return;e.stopPropagation();const dx=e.clientX-a.x,dy=e.clientY-a.y;a.d+=Math.hypot(dx,dy);a.x=e.clientX;a.y=e.clientY;if(a.d<5)return;const k=.0042;F.yaw+=dx*k;F.pitch=v360Clamp(F.pitch+dy*k);V360.ty=F.yaw;V360.tp=F.pitch;});
 const fim=e=>{const a=V360.a;if(!a||a.id!==e.pointerId)return;V360.a=null;v360Reset(120);e.stopPropagation();};['pointerup','pointercancel','lostpointercapture'].forEach(k=>l.addEventListener(k,fim));
 l.addEventListener('click',e=>{e.preventDefault();e.stopPropagation();});l.addEventListener('contextmenu',e=>e.preventDefault());}
function v360Clamp(p){return Math.max(-1.45,Math.min(1.45,p));}
function v360Wrap(a){return Math.atan2(Math.sin(a),Math.cos(a));}
function v360Angle(){return screen.orientation?.angle??window.orientation??null;}
/* Norma do fundo do aparelho em coordenadas do mundo (Rz Rx Ry). Ao rodar só em torno dessa normal, ela não muda.
   Não aplicar o ângulo retrato/paisagem à direção do olhar. Isso conserva o horizonte como no panorama fotográfico. */
function v360View(q){if(![q.alpha,q.beta,q.gamma].every(Number.isFinite))return null;const a=q.alpha*PI/180,b=q.beta*PI/180,c=q.gamma*PI/180,ca=Math.cos(a),sa=Math.sin(a),cb=Math.cos(b),sb=Math.sin(b),cg=Math.cos(c),sg=Math.sin(c);
 const x=-ca*sg-sa*sb*cg,y=-sa*sg+ca*sb*cg,z=-cb*cg;return {h:Math.atan2(x,y),e:Math.asin(Math.max(-1,Math.min(1,z))),safe:x*x+y*y>.018,roll:Math.atan2(-cb*sg,sb)};}
/* Durante a transição de orientação, descarte as amostras e qualquer interpolação pendente. Na primeira amostra estável, reancore sem mover a imagem. */
function v360Reset(ms){V360.hold=performance.now()+ms;V360.last=null;V360.ty=F.yaw;V360.tp=F.pitch;}
function v360Rebase(){if(!V360.on)return;V360.a=null;V360.angle=v360Angle();V360.rollLast=null;v360Reset(650);}
window.addEventListener('orientationchange',v360Rebase);
screen.orientation?.addEventListener?.('change',v360Rebase);
matchMedia('(orientation:portrait)').addEventListener?.('change',v360Rebase);
function v360Read(q){if(!V360.on)return;const angle=v360Angle();if(angle!==V360.angle)v360Rebase();
 const v=v360View(q);if(!v)return;const r=V360.rollLast;V360.rollLast=v;
 /* O sistema pode emitir amostras da rolagem ANTES de notificar a troca retrato/paisagem.
    A gravidade projetada nos eixos da tela distingue esse gesto de apontar a lente para outro lugar.
    Enquanto predomina a rolagem, mantenha a vista atual e descarte as leituras; não acumule giros. */
 if(!V360.a&&r&&r.safe&&v.safe){const dr=Math.abs(v360Wrap(v.roll-r.roll)),dh=v360Wrap(v.h-r.h),de=v.e-r.e,look=Math.hypot(dh*Math.cos(v.e),de);
  if(dr>.0035&&dr>1.25*look){const hold=V360.hold;v360Reset(220);V360.hold=Math.max(hold,V360.hold);return;}}
 if(V360.a||performance.now()<V360.hold)return;
 const prev=V360.last;V360.last=v;if(!prev){V360.ty=F.yaw;V360.tp=F.pitch;return;}
 const dh=v.safe&&prev.safe?v360Wrap(v.h-prev.h):0,de=v.e-prev.e;
 /* Descontinuidades do sensor não viram giros da câmera; junto dos polos o azimute é indefinido. */
 if(Math.abs(dh)>1.1||Math.abs(de)>.85){v360Reset(180);return;}V360.ty-=dh;V360.tp=v360Clamp(V360.tp+de);}
function v360Frame(dt){if(!V360.on)return;if(v360Angle()!==V360.angle)v360Rebase();if(V360.a||performance.now()<V360.hold)return;const k=1-Math.exp(-Math.min(.1,dt)*12),cap=v=>Math.max(-3.5*dt,Math.min(3.5*dt,v));const dy=v360Wrap(V360.ty-F.yaw),dp=V360.tp-F.pitch;
 if(Math.abs(dy)>.002)F.yaw+=cap(dy*k);if(Math.abs(dp)>.002)F.pitch=v360Clamp(F.pitch+cap(dp*k));}
/* O menor eixo da tela conserva o mesmo ângulo de visão e a mesma escala. Ao trocar retrato por paisagem, o centro fica no lugar e os lados novos aparecem. */
function v360Resize(w,h){if(!V360.on||!w||!h)return;const shape=w>=h?'landscape':'portrait';if(V360.shape&&V360.shape!==shape)v360Rebase();V360.shape=shape;
 const f=2*Math.atan(V360.shortTan/Math.min(1,w/h))*180/PI;V360.fov=f;F.fovT=F.fov=cam.fov=f;}
/* Pedido de permissão de movimento sempre dentro do gesto do visitante. Sem permissão, o arraste continua funcionando sem avisos do museu. */
async function v360Entra(){if(!pvMob()||!pvAndando()||V360.on||V360.pd)return;const seq=++V360.seq;V360.pd=1;let ok=!!window.DeviceOrientationEvent;
 try{const D=window.DeviceOrientationEvent;if(ok&&typeof D.requestPermission==='function'){try{ok=await D.requestPermission()==='granted';}catch(_){ok=false;}}}catch(_){ok=false;}
 if(seq!==V360.seq)return;V360.pd=0;if(!pvAndando())return;
 pvMenu(false);V360.on=1;Object.keys(keys).forEach(k=>keys[k]=false);ptr.clear();F.followLadder=false;if(INS.at)insClose();if(GIR.on)girOff();
 /* A entrada deve manter exatamente a lente atual, inclusive se não houver evento resize. */
 V360.fov=cam.fov;F.fovT=F.fov=cam.fov;V360.shortTan=Math.tan(cam.fov*PI/360)*Math.min(1,cam.aspect);V360.shape=cam.aspect>=1?'landscape':'portrait';V360.angle=v360Angle();V360.a=null;V360.rollLast=null;v360Reset(160);
 document.body.classList.add('v360');zenOn(false);V360.el.hidden=false;V360.x.hidden=false;
 if(ok)window.addEventListener('deviceorientation',v360Read);V360.x.setAttribute('aria-label',window.TitanicI18n?.tr('Sair do modo 360°')||'Sair do modo 360°');
 V360.x.focus({preventScroll:true});}
function v360Sai(){if(!V360.on)return;V360.on=0;V360.pd=0;++V360.seq;window.removeEventListener('deviceorientation',v360Read);V360.el.hidden=true;V360.x.hidden=true;V360.a=null;V360.last=null;V360.rollLast=null;Object.keys(keys).forEach(k=>keys[k]=false);ptr.clear();document.body.classList.remove('v360');zenOff();syncWalkButtons();if(pvAndando())PV.b.focus({preventScroll:true});}
S.pvOk=1;syncWalkButtons();
