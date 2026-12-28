/* ================= PERSPECTIVAS E MODO 360° =================
   Um botão só na coluna lateral (moldura de câmera). O toque abre uma pílula para baixo com as vistas que existem naquele lugar; escolher uma fecha a pílula.
   Ao ar livre: andar, maquete dos interiores e visão geral. Dentro das salas, também a isométrica. No celular, também o modo 360°.
   O modo 360° usa o esconder da interface do modo contemplação (zenOn/zenOff) e a leitura de giro do painel de manobra (GIR): muda só a direção do olhar,
   nunca a posição. Um toque, ou o voltar do aparelho, devolve tudo como estava. A câmera física do celular não é usada. */
const PV={ab:false,b:$('#pvB'),w:$('#bWalk'),p:$('#pvP')},V360={on:0,el:null,tip:null,t:0,a:null};
{const i=(v,p)=>'<svg viewBox="0 0 '+v+' '+v+'" aria-hidden="true">'+p+'</svg>';
 PV.b.innerHTML=i(28,'<path d="M4 10V5h5M19 5h5v5M24 18v5h-5M9 23H4v-5"/><circle cx="14" cy="14" r="4.5"/>');
 PV.p.innerHTML=[['andar','Andar',i(28,'<path d="M2 14s4.6-7 12-7 12 7 12 7-4.6 7-12 7S2 14 2 14Z"/><circle cx="14" cy="14" r="3.2"/>')],
  ['iso','Isométrica',i(28,'<path d="m14 3 10 5.5v11L14 25 4 19.5v-11L14 3ZM4 8.5l10 5.7 10-5.7M14 14.2V25"/>')],
  ['maquete','Maquete dos interiores',i(28,'<path d="m14 3 11 5-11 5L3 8l11-5Z"/><path d="m3 14 11 5 11-5M3 20l11 5 11-5"/>')],
  ['geral','Visão geral',i(28,'<path d="M4 15h22l-4 6H7l-3-6ZM7 15V9h12v6M10 9V5h3v4M15 9V5h3v4M3 24c2 1 4 1 6 0s4-1 6 0 4 1 6 0 4-1 5 0"/>')],
  ['360','Modo 360°',i(32,'<rect x="10" y="2" width="12" height="20" rx="2.5"/><path d="M14 19h4M5 8a10 10 0 0 0 1 9m-4-3 4 3 2-5M27 16a10 10 0 0 0-1-9m4 3-4-3-2 5"/>')+'<i>360°</i>']]
  .map(q=>'<button type="button" class="pvo" data-pv="'+q[0]+'" title="'+q[1]+'" aria-label="'+q[1]+'" aria-pressed="false">'+q[2]+'</button>').join('');}
const pvMob=()=>matchMedia('(hover:none) and (pointer:coarse)').matches;
/* vista em uso agora */
function pvAtual(){return S.mq?'maquete':S.visit?(S.fp?'andar':'iso'):S.walk||S.gavea||S.fp?'andar':'geral';}
function pvSync(){if(!PV.p.children.length)return;const a=pvAtual(),v={andar:1,iso:!!S.visit,maquete:1,geral:1,360:pvMob()};[...PV.p.children].forEach(b=>{const k=b.dataset.pv;b.hidden=!v[k];b.setAttribute('aria-pressed',String(k===a));b.tabIndex=PV.ab?0:-1;});if(PV.ab)PV.p.style.height=pvAlt()+'px';}
const pvAlt=()=>[...PV.p.children].filter(b=>!b.hidden).length*42+8;
function pvAbre(v){if(PV.ab===v)return;if(v&&!S.mq)setTimeout(()=>mqCarga(()=>{}),300);PV.ab=v;PV.w.classList.toggle('open',v);PV.b.setAttribute('aria-expanded',String(v));PV.p.style.height='0px';pvSync();
 /* em tela baixa a coluna rola: a pílula aberta não pode ficar com o fim escondido */
 let n=0;const seg=()=>{dispatchEvent(new Event('resize'));if(v&&PV.ab){const s=$('#side'),r=PV.w.getBoundingClientRect(),q=s.getBoundingClientRect();if(r.bottom>q.bottom-10)s.scrollTop+=Math.min(r.bottom-q.bottom+14,r.top-q.top-8);}};setTimeout(seg,120);setTimeout(seg,330);}
function pvVai(k){const a=pvAtual();if(k==='maquete'){if(a!==k)mqAbre();return;}/* da maquete: Andar volta ao lugar de antes; as outras vistas a desfazem primeiro */if(S.mq){if(k==='andar'){if(S.visit||S.walk||S.gavea)cenaDo(()=>{mqFecha();if(S.visit&&!S.fp)startFP();});else cenaDo(()=>walk('ponte'));return;}if(k==='geral'){cenaDo(()=>{mqFecha();exitAll();fly(preset(S.mode));});return;}mqFecha();}if(k==='360'){v360Entra();return;}if(k===a&&k!=='iso'&&k!=='geral')return;
 if(k==='andar'){if(S.visit)startFP();else cenaDo(()=>walk('ponte'));}
 else if(k==='iso')$('#bHome').click();
 else if(S.visit||S.walk||S.gavea)cenaDo(()=>{exitAll();fly(preset(S.mode));});else fly(preset(S.mode));
 syncWalkButtons();}
PV.b.addEventListener('click',e=>{e.stopPropagation();pvAbre(!PV.ab);});
PV.p.addEventListener('click',e=>{const b=e.target.closest('[data-pv]');if(!b)return;e.stopPropagation();const k=b.dataset.pv;if(k!=='360')[...PV.p.children].forEach(q=>q.setAttribute('aria-pressed',String(q===b)));/* a escolha se acende antes de a pílula recolher */setTimeout(()=>pvAbre(false),k==='360'?0:220);pvVai(k);});
addEventListener('pointerdown',e=>{if(PV.ab&&!PV.w.contains(e.target))pvAbre(false);},true);
/* ---- modo 360° ---- */
{const l=document.createElement('div');l.id='v360';l.hidden=true;l.setAttribute('role','button');l.setAttribute('aria-label','Voltar à interface');l.innerHTML='<p role="status"></p>';document.body.appendChild(l);V360.el=l;V360.tip=l.firstChild;
 /* toque curto sai; arrastar continua virando o olhar, com ou sem sensores */
 l.addEventListener('pointerdown',e=>{e.preventDefault();if(V360.a)return;V360.a={id:e.pointerId,x:e.clientX,y:e.clientY,t:performance.now(),d:0};try{l.setPointerCapture(e.pointerId);}catch(_){}});
 l.addEventListener('pointermove',e=>{const a=V360.a;if(!a||a.id!==e.pointerId)return;const dx=e.clientX-a.x,dy=e.clientY-a.y;a.d+=Math.hypot(dx,dy);a.x=e.clientX;a.y=e.clientY;if(a.d<8)return;const k=.0042;F.yaw+=dx*k;F.pitch=Math.max(-1.45,Math.min(1.45,F.pitch+dy*k));});
 const fim=e=>{const a=V360.a;if(!a||a.id!==e.pointerId)return;V360.a=null;if(e.type==='pointerup'&&a.d<10&&performance.now()-a.t<600)setTimeout(v360Sai,0);};['pointerup','pointercancel'].forEach(k=>l.addEventListener(k,fim));
 l.addEventListener('click',e=>{e.preventDefault();e.stopPropagation();});l.addEventListener('contextmenu',e=>e.preventDefault());}
function v360Dica(t){V360.tip.textContent=window.TitanicI18n?.tr?window.TitanicI18n.tr(t):t;V360.tip.classList.add('on');clearTimeout(V360.t);V360.t=setTimeout(()=>V360.tip.classList.remove('on'),3400);}
/* a permissão do iPhone só pode ser pedida dentro do próprio toque; por isso vem antes de tudo */
async function v360Entra(){if(V360.on||V360.pd)return;V360.pd=1;let ok=!!window.DeviceOrientationEvent;try{const D=window.DeviceOrientationEvent;if(ok&&typeof D.requestPermission==='function'){try{ok=await D.requestPermission()==='granted';}catch(_){ok=false;}}}finally{V360.pd=0;}
 const liga=()=>{if(!S.fp&&!S.gavea)return;V360.on=1;Object.keys(keys).forEach(k=>keys[k]=0);if(INS.at)girOff();zenOn();document.body.classList.add('v360');V360.el.hidden=false;V360.a=null;const n0=GIR.n;if(ok){GIR.on=1;GIR.s=GIR.h=null;addEventListener('deviceorientation',girRead);}
  v360Dica(ok?'Mova o celular para olhar em volta. Toque na tela para voltar.':'Arraste para olhar em volta. Toque na tela para voltar.');
  /* aparelho sem sensor: o evento existe, mas nunca traz leitura */if(ok)setTimeout(()=>{if(V360.on&&GIR.n===n0){girOff();v360Dica('Arraste para olhar em volta. Toque na tela para voltar.');}},1600);};
 if(S.fp||S.gavea)liga();else if(S.visit){startFP();setTimeout(liga,60);}else cenaDo(()=>{walk('ponte');setTimeout(liga,700);});}
function v360Sai(){if(!V360.on)return;V360.on=0;girOff();clearTimeout(V360.t);V360.tip.classList.remove('on');V360.el.hidden=true;document.body.classList.remove('v360');zenOff();syncWalkButtons();}
S.pvOk=1;syncWalkButtons();
