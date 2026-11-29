
/* ===== MÓDULO 3e — música: motor compartilhado (piano e cordas), síntese de cordas, arranjo e mini player =====
   O tempo da música é o relógio do próprio áudio (AudioContext.currentTime): quando a página vai para segundo plano e o áudio é
   suspenso, a música congela no ponto exato e continua dali ao voltar, sem notas acumuladas. Pausa manual nunca é retomada sozinha.
   Uma faixa por vez; ao terminar, para e libera os recursos (sem repetir, sem tocar a próxima). */
const MUS={state:'idle',song:null,inst:'piano',ev:[],ix:0,t0:0,pos:0,dur:0,token:0,tm:0,vol:.8,bus:null,voices:[],grp:null,name:'',
 INST:{piano:'Piano',violino:'Violino solo',violoncelo:'Violoncelo solo',cordas:'Conjunto de cordas'}};
function trkBus(){if(!ac())return null;if(!MUS.bus){MUS.bus=AC.createGain();MUS.bus.gain.value=MUS.vol;MUS.bus.connect(bus());}return MUS.bus;}
function trkSetVol(v){MUS.vol=Math.max(0,Math.min(1,v));if(MUS.bus&&AC)MUS.bus.gain.setTargetAtTime(MUS.vol,AC.currentTime,.05);}
function trkNow(){return AC&&MUS.state==='playing'?Math.max(0,AC.currentTime-MUS.t0):MUS.pos;}
function trkSongName(id){const s=PSONGS.find(q=>q.id===id);return s?s.name:'';}
/* eventos da partitura: [ms, nota MIDI] — os mesmos dados do piano (arquivos MIDI e excertos), sem duplicar o repertório */
async function trkEvents(id){const s=PSONGS.find(q=>q.id===id)||PSONGS[0];const ev=s.midi?await pianoMidiNotes(s.id):pianoTimedNotes(s);return ev&&ev.length?ev:null;}
/* ---- arranjo para cordas ----
   Agrupa notas simultâneas (até 35 ms). Melodia = nota mais aguda de cada grupo (acima do dó central); baixo = nota mais grave quando
   abaixo do dó central; harmonia = nota intermediária, sustentada e rarefeita. Cada linha vai para a tessitura do instrumento por
   oitavas e cada nota dura até a próxima da mesma linha (legato), com limites. */
function trkArrange(ev,inst){const g=[];for(const e of ev){const last=g[g.length-1];if(last&&e[0]-last.t<=35)last.n.push(e[1]);else g.push({t:e[0],n:[e[1]]});}
 const fit=(m,lo,hi)=>{while(m<lo)m+=12;while(m>hi)m-=12;return m;};
 const line=(pick,lo,hi,minGap,maxDur)=>{const out=[];for(const q of g){const m=pick(q);if(m==null)continue;const p=out[out.length-1];if(p&&q.t-p[0]<minGap)continue;out.push([q.t,fit(m,lo,hi),0]);}
  for(let i=0;i<out.length;i++){const nx=out[i+1];out[i][2]=Math.max(120,Math.min(maxDur,(nx?nx[0]:out[i][0]+900)-out[i][0]));}return out;};
 const top=q=>{const m=Math.max(...q.n);return m>=58?m:null;},low=q=>{const m=Math.min(...q.n);return q.n.length>1||m<60?(m<60?m:null):null;},
  mid=q=>{if(q.n.length<3)return null;const s=[...new Set(q.n)].sort((a,b)=>b-a);return s[1];};
 if(inst==='violino')return [['v1',line(top,55,91,70,2400)]];
 if(inst==='violoncelo')return [['vc',line(q=>{const m=top(q);return m==null?null:m-12;},36,72,70,2600)]];
 return [['v1',line(top,55,91,70,2400)],['v2',line(mid,55,79,260,2600)],['vc',line(low,36,62,140,2800)]];}
/* ---- síntese de cordas (Web Audio, sem amostras). Para soar como um naipe e não como um oscilador:
   onda com espectro de corda friccionada (harmônicos decrescentes, mais suave que o dente-de-serra), três vozes por nota levemente
   desafinadas e defasadas no tempo, cada uma com seu vibrato; ressonâncias de corpo, agudos amaciados, ataque de arco lento,
   crescendo nas notas longas, soltura longa e reverberação de sala. Ruído de crina discreto no ataque. ---- */
let _bowNoise=null;const _strWave={};
function strWave(vc){const k=vc?'vc':'vn';if(_strWave[k])return _strWave[k];const n=40,re=new Float32Array(n),im=new Float32Array(n);
 for(let h=1;h<n;h++){/* corda friccionada ~1/h, com leve reforço nas parciais 2–5 (corpo) e queda acima da 12ª */const body=h>=2&&h<=5?1.25:1,roll=h>12?Math.pow(12/h,1.6):1;im[h]=body*roll/Math.pow(h,vc?1.05:.95)*(h%2?1:.92);}
 return _strWave[k]=AC.createPeriodicWave(re,im,{disableNormalization:false});}
function strNote(role,m,at,dur,dest){const a=AC;if(!a||!dest)return;const f=440*Math.pow(2,(m-69)/12),vc=role==='vc',v2=role==='v2';
 const t=Math.max(a.currentTime+.01,at),d=Math.max(.18,dur),slow=d>.6,att=vc?(slow?.2:.11):(slow?.16:.08),rel=vc?.45:.38,lvl=vc?.07:v2?.032:.055;
 const g=a.createGain();g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(lvl*.8,t+att);g.gain.setTargetAtTime(lvl,t+att,.18);
 if(d>1.1)g.gain.setTargetAtTime(lvl*1.12,t+d*.5,.35);g.gain.setTargetAtTime(0,t+d,rel/3);
 const lp=a.createBiquadFilter();lp.type='lowpass';lp.Q.value=.5;lp.frequency.setValueAtTime(Math.min(vc?2400:4200,f*(vc?5:5.5)),t);
 const b1=a.createBiquadFilter();b1.type='peaking';b1.frequency.value=vc?200:420;b1.Q.value=.9;b1.gain.value=vc?4:3;
 const b2=a.createBiquadFilter();b2.type='peaking';b2.frequency.value=vc?900:2600;b2.Q.value=1.1;b2.gain.value=vc?2:3;
 const hs=a.createBiquadFilter();hs.type='highshelf';hs.frequency.value=vc?2500:4500;hs.gain.value=-10;
 lp.connect(b1);b1.connect(b2);b2.connect(hs);hs.connect(g);g.connect(dest);
 try{const rv=a.createGain();rv.gain.value=.32;g.connect(rv);rv.connect(rev());}catch(_){}
 const end=t+d+rel+.08,wave=strWave(vc);
 /* três vozes do naipe: −6, 0 e +5 centésimos, entradas defasadas e vibratos com fase e velocidade próprias */
 [[-6,0,5.1],[0,.012,5.6],[5,.022,5.9]].forEach(([ct,dt,vr],i)=>{const o=a.createOscillator();o.setPeriodicWave(wave);o.frequency.value=f*Math.pow(2,ct/1200);
  const vib=a.createOscillator(),vg=a.createGain();vib.frequency.value=vc?vr*.85:vr;vg.gain.setValueAtTime(0,t);vg.gain.linearRampToValueAtTime(f*(vc?.0028:.0038),t+Math.min(.55,d*.55));vib.connect(vg);vg.connect(o.frequency);
  const og=a.createGain();og.gain.value=i===1?.42:.29;o.connect(og);og.connect(lp);o.start(t+dt);vib.start(t);o.stop(end);vib.stop(end);});
 /* ruído de crina, bem discreto */
 try{if(!_bowNoise){const L=a.sampleRate*.25|0,b=a.createBuffer(1,L,a.sampleRate),q=b.getChannelData(0);for(let i=0;i<L;i++)q[i]=Math.random()*2-1;_bowNoise=b;}
  const ns=a.createBufferSource(),nf=a.createBiquadFilter(),ng=a.createGain();ns.buffer=_bowNoise;nf.type='bandpass';nf.frequency.value=Math.min(5000,f*2.5);nf.Q.value=.9;
  ng.gain.setValueAtTime(0,t);ng.gain.linearRampToValueAtTime(lvl*.05,t+.03);ng.gain.exponentialRampToValueAtTime(.0001,t+.22);ns.connect(nf);nf.connect(ng);ng.connect(dest);ns.start(t);ns.stop(t+.24);}catch(_){}
 MUS.voices.push({g:g,end:end});}
/* ---- reprodução ---- */
function trkSilence(){if(!AC)return;const now=AC.currentTime;MUS.voices.forEach(v=>{if(v.end<=now)return;try{v.g.gain.cancelScheduledValues(now);v.g.gain.setTargetAtTime(0,now,.04);}catch(_){}});MUS.voices=[];
 PNO.voices.forEach(v=>{if(v.end<=now||!v.mus)return;try{v.g.gain.cancelScheduledValues(now);v.g.gain.setTargetAtTime(0,now,.02);}catch(_){}});}
function trkStop(){MUS.token++;clearTimeout(MUS.tm);MUS.tm=0;if(MUS.state!=='idle')trkSilence();MUS.state='idle';MUS.pos=0;MUS.ix=0;MUS.ev=[];MUS.song=null;trkUI();}
function trkPause(){if(MUS.state!=='playing')return;MUS.pos=trkNow();MUS.state='paused';MUS.token++;clearTimeout(MUS.tm);MUS.tm=0;trkSilence();trkUI();}
function trkResume(){if(MUS.state!=='paused'||!trkBus())return;MUS.state='playing';MUS.t0=AC.currentTime-MUS.pos+.06;MUS.ix=MUS.ev.findIndex(e=>e[0]/1000>=MUS.pos);if(MUS.ix<0)MUS.ix=MUS.ev.length;trkTick(++MUS.token);trkUI();}
async function trkPlay(id,inst,opt){opt=opt||{};if(!S.snd)return;const busN=trkBus();if(!busN)return;trkStop();const tok=MUS.token;MUS.state='loading';MUS.song=id;MUS.inst=inst;MUS.grp=opt.grp||null;MUS.name=trkSongName(id);trkUI();
 let ev=null;try{ev=await trkEvents(id);}catch(e){console.warn('Partitura indisponível',e);}if(tok!==MUS.token)return;if(!ev){MUS.state='idle';trkUI();return;}
 /* piano: eventos como estão; cordas: notas com duração por linha, juntas numa lista [s, nota, duração, papel] */
 let list;if(inst==='piano')list=ev.map(e=>[e[0],e[1],0,'p']);else{list=[];trkArrange(ev,inst).forEach(([role,l])=>l.forEach(n=>list.push([n[0],n[1],n[2],role])));list.sort((a,b)=>a[0]-b[0]);}
 MUS.ev=list;MUS.dur=(list.length?list[list.length-1][0]+(list[list.length-1][2]||1200):0)/1000;MUS.ix=0;MUS.pos=0;MUS.state='playing';MUS.t0=AC.currentTime+.12;trkTick(++MUS.token);trkUI();}
/* agenda as notas dos próximos 0,3 s; com o áudio suspenso o relógio não anda, então nada se acumula */
function trkTick(tok){if(tok!==MUS.token||MUS.state!=='playing'||!AC)return;const now=AC.currentTime,pos=now-MUS.t0,ahead=pos+.3,b=MUS.bus;let n=0;
 while(MUS.ix<MUS.ev.length&&MUS.ev[MUS.ix][0]/1000<=ahead&&n<24){const e=MUS.ev[MUS.ix++];const at=MUS.t0+e[0]/1000;if(at<now-.08)continue;n++;
  if(e[3]==='p'){pianoNote(e[1],at,b,1);const g=MUS.grp;if(g&&g.parent&&trkVisible(g)){const k=pianoFind(g,e[1]);if(k)setTimeout(()=>{if(tok===MUS.token)pianoHit(k[0],k[1],true,true);},Math.max(0,(at-now)*1000));}}
  else{strNote(e[3],e[1],at,e[2]/1000,b);if(typeof strPulse==='function')setTimeout(()=>{if(tok===MUS.token)strPulse(e[3]);},Math.max(0,(at-now)*1000));}}
 MUS.voices=MUS.voices.filter(v=>v.end>now);
 if(MUS.ix>=MUS.ev.length&&pos>MUS.dur+.3){MUS.state='idle';MUS.token++;MUS.pos=0;MUS.ix=0;MUS.ev=[];MUS.song=null;trkUI();return;}
 MUS.tm=setTimeout(()=>trkTick(tok),60);if(MUS.prog)MUS.prog();}
function trkVisible(o){for(let p=o;p;p=p.parent)if(!p.visible)return false;return true;}
/* ---- botão de música no menu lateral (entre o ingresso e o apito): aparece com uma animação suave enquanto uma música toca
   fora do instrumento; o menu abaixo desce para abrir espaço. Ao tocar, abre um painel horizontal com a música, progresso,
   tocar/pausar, parar, voltar ao instrumento e volume da música. Some quando a música para. ---- */
{const st=document.createElement('style');st.textContent=`
 #musMini{position:relative;width:40px;height:0;margin-top:-7px;opacity:0;transform:scale(.3);pointer-events:none;flex:none;
  transition:height .38s cubic-bezier(.3,.7,.3,1),margin-top .38s cubic-bezier(.3,.7,.3,1),opacity .28s ease .08s,transform .42s cubic-bezier(.2,.9,.25,1.35) .06s}
 #musMini.show{height:40px;margin-top:0;opacity:1;transform:none;pointer-events:auto}
 #musMini .mb{position:relative;width:40px;height:40px;border-radius:50%;padding:0;cursor:pointer;display:flex;align-items:center;justify-content:center;
  background:radial-gradient(circle at 35% 30%,#f3d58e 0%,#c99a45 55%,#8e6526 100%);color:#2a1806;border:1px solid #f0d08a;
  box-shadow:inset 0 1px 0 rgba(255,240,200,.35),0 2px 6px rgba(0,0,0,.3);transition:transform .2s cubic-bezier(.2,.9,.25,1.3)}
 #musMini .mb:hover{transform:scale(1.07)}#musMini .mb:active{transform:scale(.94)}
 #musMini .mb>svg:not(.ring){width:19px;height:19px;fill:none;stroke:currentColor;stroke-width:1.9;stroke-linecap:round;stroke-linejoin:round}
 #musMini .mb .ring{position:absolute;inset:-4px;width:48px;height:48px;transform:rotate(-90deg);pointer-events:none}
 #musMini .mb .ring circle{fill:none;stroke:#f6e2a8;stroke-width:2.4;filter:drop-shadow(0 0 2px rgba(0,0,0,.5))}
 #musMini.playing .mb>svg:not(.ring){animation:musBob 1.6s ease-in-out infinite}
 @keyframes musBob{0%,100%{transform:translateY(0)}50%{transform:translateY(-1.5px) rotate(-4deg)}}
 #musMini.paused .mb{filter:saturate(.6) brightness(.9)}
 #musPanel{position:fixed;z-index:60;top:0;left:0;width:min(236px,calc(100vw - 120px));padding:9px 12px 10px;border-radius:26px;
  background:rgba(10,17,32,.95);border:1px solid rgba(201,162,74,.55);box-shadow:0 6px 24px rgba(0,0,0,.45);color:#efe6cc;font-family:Barlow,system-ui,sans-serif;
  opacity:0;transform:translateX(10px) scale(.96);transform-origin:right center;pointer-events:none;transition:opacity .2s ease,transform .25s cubic-bezier(.2,.9,.25,1.2)}
 #musPanel.open{opacity:1;transform:none;pointer-events:auto}
 #musPanel .hd{display:flex;align-items:baseline;gap:8px;min-width:0;padding:0 4px}
 #musPanel .mt{flex:1;min-width:0;font:600 13.5px Barlow,system-ui,sans-serif;color:#f4ecd6;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
 #musPanel .mi{flex:none;font-size:11.5px;color:#b9c3d0}
 #musPanel .bar{height:3px;border-radius:2px;background:rgba(255,255,255,.14);margin:6px 4px 8px;overflow:hidden}#musPanel .bar i{display:block;height:100%;width:0;background:linear-gradient(90deg,#b88a3e,#e8c77e)}
 #musPanel .row{display:flex;gap:7px;align-items:center}
 #musPanel .row button{flex:none;width:34px;height:34px;border-radius:50%;border:1px solid rgba(255,255,255,.18);background:rgba(255,255,255,.08);color:#efe6cc;cursor:pointer;display:flex;align-items:center;justify-content:center;padding:0}
 #musPanel .row button svg{width:14px;height:14px;fill:currentColor}
 #musPanel .row button.st svg{fill:currentColor}
 #musPanel .row button.pp{width:38px;height:38px;border:0;color:#1a1206;background:radial-gradient(circle at 35% 28%,#f6dfa0 0%,#d9b36a 52%,#9c7432 100%)}
 #musPanel .row button.pp svg{width:16px;height:16px}
 #musPanel .row button.back svg{fill:none;stroke:currentColor;stroke-width:2;stroke-linecap:round;stroke-linejoin:round;width:16px;height:16px}
 #musPanel .vol{flex:1;display:flex;align-items:center;gap:5px;min-width:60px;color:#b9c3d0}
 #musPanel .vol svg{flex:none;width:15px;height:15px;fill:none;stroke:currentColor;stroke-width:1.9;stroke-linecap:round;stroke-linejoin:round}
 #musPanel input[type=range]{flex:1;min-width:0;width:100%;margin:0;accent-color:#d9b36a}
 @media (min-width:900px){#musPanel{width:300px;transform-origin:left center;transform:translateX(-10px) scale(.96)}}
 body.zen #musPanel{display:none}body.zen #musMini{opacity:0!important;pointer-events:none!important}`;document.head.appendChild(st);
 const el=document.createElement('div');el.id='musMini';el.innerHTML=`<button type="button" class="mb" data-m="tog" title="Música tocando" aria-label="Música tocando: abrir controles"><svg class="ring" viewBox="0 0 48 48"><circle cx="24" cy="24" r="22.5"/></svg><svg viewBox="0 0 24 24"><path d="M9 18V5l11-2v13"/><circle cx="6.5" cy="18" r="2.5"/><circle cx="17.5" cy="16" r="2.5"/></svg></button>
 <div class="mp" role="dialog" aria-label="Música em reprodução"><div class="hd"><div class="mt"></div><div class="mi"></div></div><div class="bar"><i></i></div>
 <div class="row"><button type="button" class="pp" data-m="pp" aria-label="Pausar ou continuar"></button><button type="button" class="st" data-m="stop" title="Parar" aria-label="Parar a música"><svg viewBox="0 0 24 24"><rect x="6" y="6" width="12" height="12" rx="2"/></svg></button>
 <button type="button" class="back" data-m="back" title="Voltar ao instrumento" aria-label="Voltar ao instrumento"><svg viewBox="0 0 24 24"><path d="M9 14L4 9l5-5"/><path d="M4 9h10a6 6 0 0 1 0 12h-3"/></svg></button>
 <label class="vol" title="Volume da música"><svg viewBox="0 0 24 24"><path d="M11 5L6 9H3v6h3l5 4z"/><path d="M15.5 8.5a5 5 0 0 1 0 7"/><path d="M18.5 5.5a9 9 0 0 1 0 13"/></svg><input type="range" min="0" max="100" data-m="vol" aria-label="Volume da música"></label></div></div>`;
 const side=document.getElementById('side'),tk=document.getElementById('tkW');if(side){if(tk&&tk.parentNode===side)tk.after(el);else side.prepend(el);}else document.body.appendChild(el);
 const pn=el.querySelector('.mp');pn.id='musPanel';document.body.appendChild(pn);MUS.pn=pn;MUS.el=el;const ring=el.querySelector('.ring circle'),C=2*Math.PI*22.5;ring.style.strokeDasharray=C;
 [el,pn].forEach(n=>n.addEventListener('pointerdown',e=>e.stopPropagation()));
 window.addEventListener('pointerdown',()=>musOpen(false));window.addEventListener('resize',()=>musOpen(false));
 const sd=document.getElementById('side');if(sd)sd.addEventListener('scroll',()=>musOpen(false),{passive:true});
 const clk=e=>{const b=e.target.closest('[data-m]');if(!b)return;e.stopPropagation();const k=b.dataset.m;
  if(k==='tog')musOpen(!el.classList.contains('open'));else if(k==='pp'){if(MUS.state==='playing')trkPause();else if(MUS.state==='paused')trkResume();}
  else if(k==='stop'){trkStop();}else if(k==='back'){musOpen(false);trkBack();}};el.addEventListener('click',clk);pn.addEventListener('click',clk);
 pn.querySelector('[data-m="vol"]').addEventListener('input',e=>trkSetVol(e.target.value/100));
 MUS.prog=()=>{trkPlayerProg();const p=MUS.dur?Math.min(1,trkNow()/MUS.dur):0;ring.style.strokeDashoffset=C*(1-p);pn.querySelector('.bar i').style.width=(p*100).toFixed(1)+'%';};}
/* abre/fecha o painel da música ao lado do botão (fora da coluna do menu, que tem máscara de degradê) */
function musOpen(v){const el=MUS.el,pn=MUS.pn;if(!el||!pn)return;el.classList.toggle('open',!!v);if(!v){pn.classList.remove('open');return;}
 const r=el.getBoundingClientRect(),W=pn.offsetWidth,H=pn.offsetHeight,left=window.innerWidth>=900?r.right+10:r.left-10-W;
 pn.style.left=Math.max(6,Math.min(window.innerWidth-W-6,left))+'px';pn.style.top=Math.max(6,Math.min(window.innerHeight-H-6,r.top-4))+'px';pn.classList.add('open');}
function trkLocked(){return S.pianoLock||S.strLock;}
/* o botão agora mora no menu lateral; nada a posicionar */
function trkPlace(){const el=MUS.el;if(el)el.classList.toggle('playing',MUS.state==='playing');}
function trkUI(){const el=MUS.el;if(!el)return;const on=MUS.state!=='idle'&&!trkLocked();el.classList.toggle('show',on);el.classList.toggle('paused',MUS.state==='paused');if(!on)musOpen(false);
 const play='<svg viewBox="0 0 24 24"><path d="M8 4v16l12-8z"/></svg>',pause='<svg viewBox="0 0 24 24"><rect x="5" y="4" width="4" height="16" rx="1"/><rect x="15" y="4" width="4" height="16" rx="1"/></svg>';
 MUS.pn.querySelector('.mt').textContent=MUS.name||'';MUS.pn.querySelector('.mi').textContent=(MUS.INST[MUS.inst]||'')+(MUS.state==='paused'?' · pausado':MUS.state==='loading'?' · carregando':'');
 MUS.pn.querySelector('[data-m="pp"]').innerHTML=MUS.state==='playing'?pause:play;MUS.pn.querySelector('[data-m="vol"]').value=Math.round(MUS.vol*100);
 trkPlace();MUS.prog&&MUS.prog();if(S.pianoLock&&typeof pianoUI==='function')pianoUI('lock');if(S.strLock&&typeof strUI==='function')strUI();}
/* volta ao instrumento da faixa em reprodução, sem interromper a música */
function trkBack(){if(MUS.inst==='piano'){const g=MUS.grp;let set=null;Object.keys(SETS).forEach(k=>{const s=SETS[k];if(s.g&&g&&s.g===g.parent)set=k;});
  const go=()=>{if(g)pianoEnter(g);};if(set&&S.visit!==set){fadeDo(()=>{visit(set);setTimeout(go,60);});}else go();}
 else{const go=()=>{if(typeof strEnter==='function')strEnter();};if(S.visit!=='recepcao'){fadeDo(()=>{visit('recepcao');setTimeout(go,80);});}else go();}}
/* lista de músicas: repertório anterior a 1912 separado das trilhas do filme de 1997 (interpretações modernas, não música de bordo) */
function trkOptions(sel){const o=s=>'<option value="'+s.id+'"'+(s.id===sel?' selected':'')+'>'+s.name+' ('+s.year+')</option>';
 return '<optgroup label="Repertório anterior a 1912">'+PSONGS.filter(s=>s.year<1912).map(o).join('')+'</optgroup><optgroup label="Filme Titanic (1997) — interpretação moderna">'+PSONGS.filter(s=>s.year>=1912).map(o).join('')+'</optgroup>';}

/* ---- player dos instrumentos (piano e cordas): cartão arredondado com a música, progresso e tempos, botão redondo grande de
   tocar/pausar, botão de parar e saídas em pílula com ícone (continuar ouvindo ao explorar, ou parar) ---- */
{const st=document.createElement('style');st.textContent=`
 #pnoUI.plm.show{display:grid}
 #pnoUI.plm{grid-template-columns:auto minmax(0,1fr);grid-template-areas:'ctl top' 'ctl prog' 'foot foot' 'hint hint';align-items:center;column-gap:14px;row-gap:8px;width:min(94vw,560px);max-width:none;padding:10px 16px 10px 12px;border-radius:999px;background:rgba(10,17,32,.94);border:1px solid rgba(201,162,74,.5)}
 #pnoUI.plm .pl-ctl{grid-area:ctl}#pnoUI.plm .pl-top{grid-area:top}#pnoUI.plm .pl-prog{grid-area:prog}#pnoUI.plm .pl-foot{grid-area:foot}#pnoUI.plm small{grid-area:hint}
 @media (max-width:640px){#pnoUI.plm{border-radius:28px;padding:10px 12px}}
 @media (min-width:900px){#pnoUI.plm{width:min(94vw,760px);grid-template-columns:auto minmax(0,1fr) auto;grid-template-areas:'ctl top foot' 'ctl prog foot' 'hint hint hint'}#pnoUI.plm .pl-foot{flex-direction:column;align-items:stretch}}
 #pnoUI.plm .pl-top{display:flex;align-items:center;gap:10px}
 #pnoUI.plm .pl-ic{flex:none;width:34px;height:34px;border-radius:50%;display:flex;align-items:center;justify-content:center;background:rgba(217,179,106,.16);color:#d9b36a}
 #pnoUI.plm .pl-ic svg{width:18px;height:18px;fill:none;stroke:currentColor;stroke-width:1.8;stroke-linecap:round;stroke-linejoin:round}
 #pnoUI.plm select{flex:1;min-width:0;max-width:none;border-radius:999px;padding:6px 12px;min-height:34px;background:#16202e;border:1px solid rgba(201,162,74,.45);font:600 14px Barlow,system-ui,sans-serif}
 #pnoUI.plm .pl-prog{display:flex;align-items:center;gap:8px;font:500 11px "IBM Plex Mono",monospace;color:#9fb0c3}
 #pnoUI.plm .pl-bar{flex:1;height:5px;border-radius:3px;background:rgba(255,255,255,.12);overflow:hidden}#pnoUI.plm .pl-bar i{display:block;height:100%;width:0;border-radius:3px;background:linear-gradient(90deg,#b88a3e,#e8c77e)}
 #pnoUI.plm .pl-ctl{display:flex;align-items:center;justify-content:center;gap:10px}
 #pnoUI.plm button.pl-rb{border-radius:50%;padding:0;display:flex;align-items:center;justify-content:center;min-height:0;border:1px solid rgba(255,255,255,.18);background:rgba(255,255,255,.07);color:#efe6cc;transition:transform .12s ease,filter .2s ease}
 #pnoUI.plm button.pl-rb:hover{filter:brightness(1.15)}#pnoUI.plm button.pl-rb:active{transform:scale(.93)}
 #pnoUI.plm button.pl-rb svg{fill:currentColor}
 #pnoUI.plm .pl-sm{width:38px;height:38px}#pnoUI.plm .pl-sm svg{width:16px;height:16px}
 #pnoUI.plm button.pl-main{width:54px;height:54px;border:0;color:#1a1206;background:radial-gradient(circle at 35% 28%,#f6dfa0 0%,#d9b36a 52%,#9c7432 100%);box-shadow:inset 0 1px 0 rgba(255,245,210,.6),inset 0 -3px 6px rgba(80,50,10,.35),0 3px 10px rgba(0,0,0,.4)}
 #pnoUI.plm button.pl-main svg{width:24px;height:24px}
 #pnoUI.plm .pl-foot{display:flex;gap:8px;justify-content:center;flex-wrap:wrap}
 #pnoUI.plm button.pl-pill{display:inline-flex;align-items:center;justify-content:center;gap:7px;border-radius:999px;padding:7px 13px;min-height:34px;font:600 13px Barlow,system-ui,sans-serif;background:rgba(255,255,255,.08);color:#efe6cc;border:1px solid rgba(255,255,255,.18)}
 #pnoUI.plm button.pl-pill.go{background:rgba(217,179,106,.18);border-color:rgba(217,179,106,.55);color:#f1d999}
 #pnoUI.plm button.pl-pill svg{width:15px;height:15px;fill:none;stroke:currentColor;stroke-width:2;stroke-linecap:round;stroke-linejoin:round}
 #pnoUI.plm small{flex-basis:auto;text-align:center;font-size:11.5px;color:#8fa1b5}`;document.head.appendChild(st);}
const PL_I={note:'<path d="M9 18V5l11-2v13"/><circle cx="6.5" cy="18" r="2.5"/><circle cx="17.5" cy="16" r="2.5"/>',
 play:'<path d="M8 4.5v15l12-7.5z"/>',pause:'<rect x="6" y="4.5" width="4.2" height="15" rx="1.2"/><rect x="13.8" y="4.5" width="4.2" height="15" rx="1.2"/>',stop:'<rect x="6" y="6" width="12" height="12" rx="2.2"/>',
 out:'<path d="M14 4h5v5"/><path d="M19 4l-8 8"/><path d="M18 14v4a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h4"/>',x:'<path d="M6 6l12 12M18 6L6 18"/>'};
const plSvg=k=>'<svg viewBox="0 0 24 24" aria-hidden="true">'+PL_I[k]+'</svg>';
function plTime(s){s=Math.max(0,Math.round(s||0));return Math.floor(s/60)+':'+String(s%60).padStart(2,'0');}
/* kind: 'piano' ou 'cordas'; sel = música escolhida */
function trkPlayer(kind,sel,hint){const mine=kind==='piano'?MUS.inst==='piano':MUS.inst!=='piano',act=mine&&MUS.state!=='idle'&&MUS.song===sel,pl=act&&(MUS.state==='playing'||MUS.state==='loading');
 return '<div class="pl-top"><span class="pl-ic">'+'<svg viewBox="0 0 24 24" aria-hidden="true">'+PL_I.note+'</svg></span><select data-pl="song" aria-label="Escolher música">'+trkOptions(sel)+'</select></div>'+
  '<div class="pl-prog"><span class="pl-t0">'+plTime(act?trkNow():0)+'</span><div class="pl-bar"><i style="width:'+(act&&MUS.dur?Math.min(100,trkNow()/MUS.dur*100):0).toFixed(1)+'%"></i></div><span class="pl-t1">'+(act&&MUS.dur?plTime(MUS.dur):'--:--')+'</span></div>'+
  '<div class="pl-ctl"><button class="pl-rb pl-main" data-pl="toggle" aria-label="'+(pl?'Pausar':'Tocar')+'" title="'+(pl?'Pausar':'Tocar')+'">'+plSvg(pl?'pause':'play')+'</button>'+
  '<button class="pl-rb pl-sm" data-pl="stop" aria-label="Parar" title="Parar"'+(act?'':' disabled')+'>'+plSvg('stop')+'</button></div>'+
  '<div class="pl-foot">'+(act?'<button class="pl-pill go" data-pl="exitk">'+plSvg('out')+'Continuar ouvindo e sair</button><button class="pl-pill" data-pl="exit">'+plSvg('x')+'Parar e sair</button>':'<button class="pl-pill" data-pl="exit">'+plSvg('x')+'Sair</button>')+'</div>'+
  (hint?'<small>'+hint+'</small>':'');}
function trkPlayerProg(){const u=PNO.ui;if(!u||!u.classList.contains('plm'))return;const b=u.querySelector('.pl-bar i');if(!b)return;const act=MUS.state!=='idle';
 b.style.width=(act&&MUS.dur?Math.min(100,trkNow()/MUS.dur*100):0).toFixed(1)+'%';const t0=u.querySelector('.pl-t0');if(t0)t0.textContent=plTime(act?trkNow():0);}
setTimeout(()=>{const u=PNO.ui;if(!u)return;
 u.addEventListener('click',e=>{const b=e.target.closest('[data-pl]');if(!b||b.tagName==='SELECT'||b.disabled)return;const k=b.dataset.pl;
  if(S.pianoLock){if(k==='toggle'){if(MUS.inst==='piano'&&MUS.state==='playing')pianoSongPause();else pianoSongPlay();}else if(k==='stop'){pianoSongStop();pianoUI('lock');}else if(k==='exit')pianoExit();else if(k==='exitk'){pianoExit(false,true);trkUI();}}
  else if(S.strLock){if(k==='toggle'){if(MUS.inst!=='piano'&&MUS.state==='playing')trkPause();else strPlay();}else if(k==='stop'){if(MUS.inst!=='piano')trkStop();strUI();}else if(k==='exit')strExit();else if(k==='exitk')strExit(false,true);}});
 u.addEventListener('change',e=>{const t=e.target;if(!t.dataset||t.dataset.pl!=='song')return;
  if(S.pianoLock){const was=PNO.songPlaying;pianoSongStop();PNO.songId=t.value;pianoUI('lock');if(was)pianoSongPlay();}
  else if(S.strLock){const was=MUS.state==='playing'&&MUS.inst!=='piano';if(MUS.inst!=='piano')trkStop();STR.songId=t.value;strUI();if(was)strPlay();}});},0);
