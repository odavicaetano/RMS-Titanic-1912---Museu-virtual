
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
/* ---- síntese de cordas (Web Audio, sem amostras): dente-de-serra filtrado, ressonâncias de corpo, vibrato tardio e sutil,
   ataque de arco suave com um pouco de ruído de crina e soltura curta; sem efeitos além de um pouco de sala ---- */
let _bowNoise=null;
function strNote(role,m,at,dur,dest){const a=AC;if(!a||!dest)return;const f=440*Math.pow(2,(m-69)/12),vc=role==='vc',v2=role==='v2';
 const t=Math.max(a.currentTime+.01,at),d=Math.max(.14,dur),att=vc?.1:.075,rel=vc?.22:.17,lvl=vc?.105:v2?.05:.085;
 const o=a.createOscillator(),o2=a.createOscillator();o.type='sawtooth';o2.type='sawtooth';o.frequency.value=f;o2.frequency.value=f*1.0018;
 const vib=a.createOscillator(),vg=a.createGain();vib.frequency.value=vc?5:5.6;vg.gain.setValueAtTime(0,t);vg.gain.linearRampToValueAtTime(f*(vc?.0035:.0045),t+Math.min(.45,d*.5));vib.connect(vg);vg.connect(o.frequency);vg.connect(o2.frequency);
 const mix=a.createGain();mix.gain.value=.5;const lp=a.createBiquadFilter();lp.type='lowpass';lp.Q.value=.6;lp.frequency.setValueAtTime(Math.min(vc?2600:5200,f*(vc?6:7)),t);
 const b1=a.createBiquadFilter();b1.type='peaking';b1.frequency.value=vc?210:440;b1.Q.value=1.1;b1.gain.value=vc?5:4;
 const b2=a.createBiquadFilter();b2.type='peaking';b2.frequency.value=vc?1100:2800;b2.Q.value=1.3;b2.gain.value=vc?3:5;
 const hs=a.createBiquadFilter();hs.type='highshelf';hs.frequency.value=vc?3000:6000;hs.gain.value=-8;
 const g=a.createGain();g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(lvl,t+att);g.gain.setTargetAtTime(lvl*.86,t+att,.25);
 if(d>.9)g.gain.setTargetAtTime(lvl*.96,t+d*.45,.3);g.gain.setTargetAtTime(0,t+d,rel/3);
 o.connect(mix);o2.connect(mix);mix.connect(lp);lp.connect(b1);b1.connect(b2);b2.connect(hs);hs.connect(g);g.connect(dest);
 try{const rv=a.createGain();rv.gain.value=.16;g.connect(rv);rv.connect(rev());}catch(_){}
 /* ruído de crina no ataque */
 try{if(!_bowNoise){const L=a.sampleRate*.25|0,b=a.createBuffer(1,L,a.sampleRate),q=b.getChannelData(0);for(let i=0;i<L;i++)q[i]=Math.random()*2-1;_bowNoise=b;}
  const ns=a.createBufferSource(),nf=a.createBiquadFilter(),ng=a.createGain();ns.buffer=_bowNoise;nf.type='bandpass';nf.frequency.value=Math.min(6000,f*3);nf.Q.value=.8;
  ng.gain.setValueAtTime(0,t);ng.gain.linearRampToValueAtTime(lvl*.12,t+.02);ng.gain.exponentialRampToValueAtTime(.0001,t+.18);ns.connect(nf);nf.connect(ng);ng.connect(dest);ns.start(t);ns.stop(t+.2);}catch(_){}
 const end=t+d+rel+.05;[o,o2,vib].forEach(x=>{x.start(t);x.stop(end);});MUS.voices.push({g:g,end:end});}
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
/* ---- mini player: botão redondo discreto com uma nota; ao tocar, abre um pequeno painel ---- */
{const st=document.createElement('style');st.textContent=`
 #musMini{position:fixed;z-index:45;display:none;align-items:flex-end;gap:8px;font-family:Barlow,system-ui,sans-serif;color:#efe6cc}
 #musMini.show{display:flex}
 #musMini .mb{position:relative;width:42px;height:42px;border-radius:50%;border:1px solid rgba(170,205,240,.5);color:#eaf3ff;cursor:pointer;display:flex;align-items:center;justify-content:center;padding:0;
  background:radial-gradient(circle at 35% 28%,#46597a 0%,#1f2e49 48%,#0a1220 100%);box-shadow:inset 0 1px 0 rgba(200,225,255,.35),inset 0 -2px 4px rgba(0,0,0,.45),0 2px 6px rgba(0,0,0,.35)}
 #musMini .mb svg{width:20px;height:20px;fill:none;stroke:currentColor;stroke-width:1.9;stroke-linecap:round;stroke-linejoin:round}
 #musMini .mb .ring{position:absolute;inset:-3px;width:48px;height:48px;transform:rotate(-90deg)}#musMini .mb .ring circle{fill:none;stroke:#d9b36a;stroke-width:2.2}
 #musMini.paused .mb{opacity:.75}
 #musMini .mp{display:none;width:250px;padding:10px 12px;border-radius:12px;background:rgba(10,17,32,.94);border:1px solid rgba(201,162,74,.55);box-shadow:0 6px 24px rgba(0,0,0,.45)}
 #musMini.open .mp{display:block}
 #musMini .mt{font:600 14px Barlow,system-ui,sans-serif;line-height:1.2;color:#f4ecd6}#musMini .mi{font-size:12px;color:#b9c3d0;margin-top:2px}
 #musMini .bar{height:4px;border-radius:2px;background:rgba(255,255,255,.14);margin:9px 0;overflow:hidden}#musMini .bar i{display:block;height:100%;width:0;background:#d9b36a}
 #musMini .row{display:flex;gap:6px;align-items:center}
 #musMini .row button{flex:none;min-width:36px;height:34px;border-radius:8px;border:1px solid rgba(255,255,255,.18);background:rgba(255,255,255,.08);color:#efe6cc;cursor:pointer;display:flex;align-items:center;justify-content:center;gap:5px;font:600 12px Barlow,system-ui,sans-serif;padding:0 8px}
 #musMini .row button svg{width:15px;height:15px;fill:currentColor}#musMini .row button.st svg{fill:none;stroke:currentColor;stroke-width:2}
 #musMini .row button.back{flex:1;background:#c9a24a;color:#0a1120;border:0}
 #musMini input[type=range]{width:100%;margin:8px 0 2px;accent-color:#d9b36a}
 body.zen #musMini{opacity:0!important;pointer-events:none!important}`;document.head.appendChild(st);
 const el=document.createElement('div');el.id='musMini';el.innerHTML=`<div class="mp" role="dialog" aria-label="Música em reprodução"><div class="mt"></div><div class="mi"></div><div class="bar"><i></i></div>
  <div class="row"><button type="button" data-m="pp" aria-label="Pausar ou continuar"></button><button type="button" class="st" data-m="stop" aria-label="Encerrar reprodução"><svg viewBox="0 0 24 24"><rect x="6" y="6" width="12" height="12" rx="1.5"/></svg></button><button type="button" class="back" data-m="back">Voltar ao instrumento</button></div>
  <input type="range" min="0" max="100" data-m="vol" aria-label="Volume da música"></div>
  <button type="button" class="mb" data-m="tog" aria-label="Música tocando: abrir controles"><svg class="ring" viewBox="0 0 48 48"><circle cx="24" cy="24" r="22.5"/></svg><svg viewBox="0 0 24 24"><path d="M9 18V5l11-2v13"/><circle cx="6.5" cy="18" r="2.5"/><circle cx="17.5" cy="16" r="2.5"/></svg></button>`;
 document.body.appendChild(el);MUS.el=el;const ring=el.querySelector('.ring circle'),C=2*Math.PI*22.5;ring.style.strokeDasharray=C;
 el.addEventListener('pointerdown',e=>e.stopPropagation());
 el.addEventListener('click',e=>{const b=e.target.closest('[data-m]');if(!b)return;const k=b.dataset.m;
  if(k==='tog')el.classList.toggle('open');else if(k==='pp'){if(MUS.state==='playing')trkPause();else if(MUS.state==='paused')trkResume();}
  else if(k==='stop'){trkStop();}else if(k==='back'){el.classList.remove('open');trkBack();}});
 el.querySelector('[data-m="vol"]').addEventListener('input',e=>trkSetVol(e.target.value/100));
 MUS.prog=()=>{const p=MUS.dur?Math.min(1,trkNow()/MUS.dur):0;ring.style.strokeDashoffset=C*(1-p);el.querySelector('.bar i').style.width=(p*100).toFixed(1)+'%';};
 window.addEventListener('resize',()=>trkPlace());}
function trkLocked(){return S.pianoLock||S.strLock;}
function trkPlace(){const el=MUS.el;if(!el)return;const t=$('#tools'),top=t?t.getBoundingClientRect().top:window.innerHeight-90,b=Math.max(12,window.innerHeight-top+12);
 if(window.innerWidth>=900){el.style.left='70px';el.style.right='auto';el.style.flexDirection='row-reverse';}else{el.style.left='auto';el.style.right='62px';el.style.flexDirection='row';}el.style.bottom=b+'px';}
function trkUI(){const el=MUS.el;if(!el)return;const on=MUS.state!=='idle'&&!trkLocked();el.classList.toggle('show',on);el.classList.toggle('paused',MUS.state==='paused');if(!on)el.classList.remove('open');
 const play='<svg viewBox="0 0 24 24"><path d="M8 4v16l12-8z"/></svg>',pause='<svg viewBox="0 0 24 24"><rect x="5" y="4" width="4" height="16" rx="1"/><rect x="15" y="4" width="4" height="16" rx="1"/></svg>';
 el.querySelector('.mt').textContent=MUS.name||'';el.querySelector('.mi').textContent=(MUS.INST[MUS.inst]||'')+(MUS.state==='paused'?' · pausado':MUS.state==='loading'?' · carregando':'');
 el.querySelector('[data-m="pp"]').innerHTML=MUS.state==='playing'?pause:play;el.querySelector('[data-m="vol"]').value=Math.round(MUS.vol*100);
 trkPlace();MUS.prog&&MUS.prog();if(S.pianoLock&&typeof pianoUI==='function')pianoUI('lock');if(S.strLock&&typeof strUI==='function')strUI();}
/* volta ao instrumento da faixa em reprodução, sem interromper a música */
function trkBack(){if(MUS.inst==='piano'){const g=MUS.grp;let set=null;Object.keys(SETS).forEach(k=>{const s=SETS[k];if(s.g&&g&&s.g===g.parent)set=k;});
  const go=()=>{if(g)pianoEnter(g);};if(set&&S.visit!==set){fadeDo(()=>{visit(set);setTimeout(go,60);});}else go();}
 else{const go=()=>{if(typeof strEnter==='function')strEnter();};if(S.visit!=='recepcao'){fadeDo(()=>{visit('recepcao');setTimeout(go,80);});}else go();}}
setTimeout(trkPlace,500);
/* lista de músicas: repertório anterior a 1912 separado das trilhas do filme de 1997 (interpretações modernas, não música de bordo) */
function trkOptions(sel){const o=s=>'<option value="'+s.id+'"'+(s.id===sel?' selected':'')+'>'+s.name+' ('+s.year+')</option>';
 return '<optgroup label="Repertório anterior a 1912">'+PSONGS.filter(s=>s.year<1912).map(o).join('')+'</optgroup><optgroup label="Filme Titanic (1997) — interpretação moderna">'+PSONGS.filter(s=>s.year>=1912).map(o).join('')+'</optgroup>';}
