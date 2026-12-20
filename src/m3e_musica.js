
/* ===== MÓDULO 3e — música: motor compartilhado (piano e cordas), síntese de cordas, arranjo e mini player =====
   O tempo da música é o relógio do próprio áudio (AudioContext.currentTime): quando a página vai para segundo plano e o áudio é
   suspenso, a música congela no ponto exato e continua dali ao voltar, sem notas acumuladas. Pausa manual nunca é retomada sozinha.
   Uma faixa por vez; ao terminar, para e libera os recursos (sem repetir, sem tocar a próxima). */
const MUS={state:'idle',song:null,inst:'piano',ev:[],ix:0,t0:0,pos:0,dur:0,token:0,tm:0,vol:.8,bus:null,voices:[],grp:null,name:'',
 INST:{piano:'Piano',violino:'Violino solo',violoncelo:'Violoncelo solo',cordas:'Conjunto de cordas'}};
function trkBus(){if(!ac())return null;if(!MUS.bus){MUS.bus=AC.createGain();MUS.bus.gain.value=MUS.vol;MUS.bus.connect(bus());}return MUS.bus;}
function trkSetVol(v){MUS.vol=Math.max(0,Math.min(1,v));if(MUS.bus&&AC&&!MUS.dismissed)MUS.bus.gain.setTargetAtTime(MUS.vol,AC.currentTime,.05);}
function trkRestoreGain(){if(!MUS.dismissed)return;clearTimeout(MUS.dismissTimer);MUS.dismissTimer=0;trkSilence();MUS.dismissed=false;if(MUS.bus&&AC){const p=MUS.bus.gain,t=AC.currentTime;p.cancelScheduledValues(t);p.setValueAtTime(0,t);p.linearRampToValueAtTime(MUS.vol,t+.09);}}
/* Pausa com fade de 380 ms, mantendo a posição; só a saída explícita permite música em segundo plano. */
function trkDismiss(){const active=MUS.state!=='idle'&&(S.pianoLock?MUS.inst==='piano':S.strLock&&MUS.inst!=='piano');
 if(active){if(MUS.state==='loading'){trkStop();}else{
  if(MUS.state==='playing'){MUS.pos=trkNow();MUS.state='paused';MUS.token++;clearTimeout(MUS.tm);MUS.tm=0;}
  MUS.dismissed=true;clearTimeout(MUS.dismissTimer);
  if(AC&&MUS.bus){const p=MUS.bus.gain,t=AC.currentTime;if(typeof p.cancelAndHoldAtTime==='function')p.cancelAndHoldAtTime(t);else{const v=p.value;p.cancelScheduledValues(t);p.setValueAtTime(v,t);}p.linearRampToValueAtTime(0,t+.38);}
  const tok=MUS.token;MUS.dismissTimer=setTimeout(()=>{if(MUS.dismissed&&tok===MUS.token)trkSilence();},420);
 }}
 if(S.pianoLock)pianoExit(false,true);else if(S.strLock)strExit(false,true);musOpen(false);}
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
  const gaps=out.slice(1).map((n,i)=>n[0]-out[i][0]).filter(n=>n>=80&&n<=1100).sort((a,b)=>a-b),beat=gaps.length?gaps[Math.floor(gaps.length*.6)]:420;
  for(let i=0;i<out.length;i++){const q=out[i],p=out[i-1],nx=out[i+1],gap=nx?nx[0]-q[0]:Math.min(maxDur,Math.max(650,beat*1.6)),prevGap=p?q[0]-p[0]:Infinity;
   const phraseStart=!p||prevGap>Math.max(650,beat*2.1),phraseEnd=!nx||gap>Math.max(650,beat*2.1),repeat=!!p&&p[1]===q[1],leap=p?Math.abs(q[1]-p[1]):0,legato=!phraseStart&&!repeat&&leap<=7,connect=!!nx&&!phraseEnd&&nx[1]!==q[1]&&Math.abs(nx[1]-q[1])<=7;
   const breath=phraseEnd?Math.min(190,gap*.14):connect?-Math.min(35,gap*.08):Math.min(55,gap*.14);
   q[2]=Math.max(55,Math.min(maxDur,gap-breath,phraseEnd?Math.max(beat*2.2,900):maxDur));
   q[3]={legato,connect,repeat,phraseStart,phraseEnd,prev:p?p[1]:q[1],expression:Math.max(.55,Math.min(1.14,.83+.09*Math.sin(i*.76)+.065*Math.sin(i*.21)+(phraseStart?.08:0)+(q[2]>beat*1.5?.09:0)-(phraseEnd?.04:0)))};
  }return out;};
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
function strSynthNote(role,m,at,dur,dest){const a=AC;if(!a||!dest)return;const f=440*Math.pow(2,(m-69)/12),vc=role==='vc',v2=role==='v2';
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
/* ---- sampled strings: selected FluidR3 single-note MP3s + bow-like phrasing.
   Loaded only for string tracks; the piano's synthesis and events remain unchanged.
   Attribution: assets/audio/strings/LICENSE.md. */
const STRBANK={violin:null,cello:null},STRLOAD={},STRDECODE=new Map();
let STRROOM=null;
function strInst(role){return role==='vc'?'cello':'violin';}
function strRoot(inst,m){const lo=inst==='cello'?36:55;return Math.max(lo,Math.min(lo+36,lo+3*Math.round((m-lo)/3)));}
async function strBank(inst){if(STRBANK[inst])return STRBANK[inst];if(!STRLOAD[inst]){
 STRLOAD[inst]=fetch('assets/audio/strings/'+inst+'.json').then(r=>{if(!r.ok)throw Error('sample bank '+r.status);return r.json();}).then(data=>{STRBANK[inst]=data;return data;}).catch(e=>{delete STRLOAD[inst];throw e;});}return STRLOAD[inst];}
async function strSample(inst,m){const key=inst+':'+m;if(STRDECODE.has(key))return STRDECODE.get(key);
 const promise=(async()=>{const data=await strBank(inst),raw=data[m];if(!raw)throw Error('missing string sample '+key);
 const bytes=Uint8Array.from(atob(raw),c=>c.charCodeAt(0));const buf=await AC.decodeAudioData(bytes.buffer);
 // Measure the sustained body instead of the MP3 peak or silent padding.
 const pcm=buf.getChannelData(0),a=Math.min(pcm.length-1,Math.floor(buf.sampleRate*.26)),b=Math.min(pcm.length,Math.floor(buf.sampleRate*.95));let sum=0;
 for(let i=a;i<b;i+=4)sum+=pcm[i]*pcm[i];const rms=Math.sqrt(sum/Math.max(1,Math.ceil((b-a)/4)));
 if(!Number.isFinite(rms)||rms<.001)throw Error('silent string sample '+key);
 return {buf,rms};})();STRDECODE.set(key,promise);
 try{return await promise;}catch(e){STRDECODE.delete(key);throw e;}}
const STRREADY=new Map();
async function strPrepare(list){const keys=new Map();for(const e of list){const inst=strInst(e[3]),root=strRoot(inst,e[1]);keys.set(inst+':'+root,[inst,root]);}
 // Small batches keep decoding from blocking mobile rendering.
 const entries=[...keys.entries()];for(let i=0;i<entries.length;i+=4)await Promise.allSettled(entries.slice(i,i+4).map(async([k,[inst,n]])=>{STRREADY.set(k,await strSample(inst,n));}));}
function strRoom(dest){if(STRROOM&&STRROOM.dest===dest)return STRROOM.input;
 const a=AC,input=a.createGain(),cv=a.createConvolver(),wet=a.createGain(),lp=a.createBiquadFilter(),len=Math.floor(a.sampleRate*.82),ir=a.createBuffer(2,len,a.sampleRate);
 for(let ch=0;ch<2;ch++){const x=ir.getChannelData(ch);let prev=0;for(let i=0;i<len;i++){const t=i/a.sampleRate;prev=prev*.63+(Math.random()*2-1)*.37;x[i]=(t<.014?0:prev*Math.exp(-t*7.3))*.45;}for(const [t,g] of [[.023,.19],[.041,.12],[.067,.085]]){const k=Math.floor((t+ch*.004)*a.sampleRate);if(k<len)x[k]+=g;}}
 cv.buffer=ir;lp.type='lowpass';lp.frequency.value=5400;wet.gain.value=.25;input.connect(cv);cv.connect(lp);lp.connect(wet);wet.connect(dest);STRROOM={dest,input};return input;}
function strNote(role,m,at,dur,dest,phr){const a=AC;if(!a||!dest)return;const inst=strInst(role),root=strRoot(inst,m),sample=STRREADY.get(inst+':'+root);
 if(!sample){strSynthNote(role,m,at,dur,dest);return;}phr=phr||{};
 const vc=role==='vc',v2=role==='v2',t=Math.max(a.currentTime+.006,at),d=Math.max(.055,dur),leg=!!phr.legato,expr=phr.expression||.85;
 const src=a.createBufferSource(),g=a.createGain(),eq=a.createBiquadFilter(),lp=a.createBiquadFilter(),send=a.createGain();
 src.buffer=sample.buf;const rate=Math.pow(2,(m-root)/12),drift=(Math.random()-.5)*3.6+(v2?1.7:0);src.playbackRate.setValueAtTime(rate,t);
 src.detune.setValueAtTime(drift,t);if(leg&&phr.prev!==m){const bend=Math.max(-22,Math.min(22,(phr.prev-m)*4));src.detune.setValueAtTime(drift+bend,t);src.detune.linearRampToValueAtTime(drift,t+Math.min(.075,d*.35));}
 // Preserve the recorded instrument's tone; only gentle warmth and dynamic brightness.
 eq.type='peaking';eq.frequency.value=vc?220:520;eq.Q.value=.85;eq.gain.value=vc?1.7:.7;
 lp.type='lowpass';lp.Q.value=.35;const cutoff=(vc?4400:6800)*(.76+.24*expr);lp.frequency.setValueAtTime(cutoff*.8,t);lp.frequency.linearRampToValueAtTime(cutoff,t+Math.min(.13,d*.6));
 src.connect(eq);eq.connect(lp);lp.connect(g);
 const rms=vc?(MUS.inst==='cordas'?.033:.045):v2?.022:(MUS.inst==='cordas'?.037:.046);
 const level=Math.min(.68,rms/sample.rms)*expr,attack=Math.min(d*.42,leg?(vc?.032:.025):(vc?.095:.065)),rel=Math.min(phr.connect?.085:.19,Math.max(.045,d*.35));
 const offset=leg?Math.min(.10,sample.buf.duration*.045):0;
 const available=(sample.buf.duration-offset)/rate;const hold=Math.min(d,Math.max(.025,available-.035)),release=Math.max(.015,Math.min(rel,available-hold-.012)),end=t+hold+release;
 g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(level*.92,t+Math.min(attack,hold*.5));
 if(hold>.15){const rise=t+Math.min(hold*.58,.55);g.gain.linearRampToValueAtTime(level*(phr.phraseEnd?.96:1.05),rise);}
 g.gain.linearRampToValueAtTime(level*(phr.phraseEnd?.66:.88),t+hold);g.gain.linearRampToValueAtTime(0,end);
 // A single sampled voice per instrument, not a synthetic chorus. Subtle, delayed vibrato only on longer notes.
 let vib=null;if(hold>.26){vib=a.createOscillator();const depth=a.createGain();vib.frequency.value=(vc?4.7:5.45)+(Math.random()-.5)*.55;depth.gain.setValueAtTime(0,t);
 const onset=t+Math.min(hold*.3,leg?.11:.19),full=t+Math.min(hold*.73,.48);depth.gain.setValueAtTime(0,onset);depth.gain.linearRampToValueAtTime((vc?4.8:6.7)*(0.8+expr*.2),Math.max(onset+.01,full));vib.connect(depth);depth.connect(src.detune);vib.start(t);vib.stop(end+.015);}
 // Position the two violinists apart without widening either solo unnaturally.
 if(a.createStereoPanner){const pan=a.createStereoPanner();pan.pan.value=MUS.inst==='cordas'?(vc?.18:v2?.26:-.26):0;g.connect(pan);pan.connect(dest);}else g.connect(dest);
 try{send.gain.value=vc?.38:.32;g.connect(send);send.connect(strRoom(dest));}catch(_){}
 src.start(t,offset);src.stop(end+.01);MUS.voices.push({g,end:end+.01});}
/* ---- reprodução ---- */
function trkSilence(){if(!AC)return;const now=AC.currentTime;MUS.voices.forEach(v=>{if(v.end<=now)return;try{v.g.gain.cancelScheduledValues(now);v.g.gain.setTargetAtTime(0,now,.04);}catch(_){}});MUS.voices=[];
 PNO.voices.forEach(v=>{if(v.end<=now||!v.mus)return;try{v.g.gain.cancelScheduledValues(now);v.g.gain.setTargetAtTime(0,now,.02);}catch(_){}});}
function trkStop(){trkRestoreGain();MUS.token++;clearTimeout(MUS.tm);MUS.tm=0;if(MUS.state!=='idle')trkSilence();MUS.state='idle';MUS.pos=0;MUS.ix=0;MUS.ev=[];MUS.song=null;trkUI();}
function trkPause(){if(MUS.state!=='playing')return;MUS.pos=trkNow();MUS.state='paused';MUS.token++;clearTimeout(MUS.tm);MUS.tm=0;trkSilence();trkUI();}
function trkResume(){if(MUS.state!=='paused'||!trkBus())return;trkRestoreGain();MUS.state='playing';MUS.t0=AC.currentTime-MUS.pos+.06;MUS.ix=MUS.ev.findIndex(e=>e[0]/1000>=MUS.pos);if(MUS.ix<0)MUS.ix=MUS.ev.length;trkTick(++MUS.token);trkUI();}
async function trkPlay(id,inst,opt){opt=opt||{};if(!S.snd){trkMusicError('sound');return;}const busN=trkBus();if(!busN){trkMusicError('audio');return;}const unlock=AC.state==='running'?Promise.resolve():AC.resume().catch(()=>{});trkStop();const tok=MUS.token;MUS.state='loading';MUS.song=id;MUS.inst=inst;MUS.grp=opt.grp||null;MUS.name=trkSongName(id);trkUI();
 let ev=null;try{ev=await trkEvents(id);}catch(e){console.warn('Partitura indisponível',e);}if(tok!==MUS.token)return;if(!ev){trkStop();trkMusicError('score');return;}await unlock;if(tok!==MUS.token)return;if(AC.state!=='running'){trkStop();trkMusicError('audio');return;}
 /* piano: eventos como estão; cordas: notas com duração por linha, juntas numa lista [s, nota, duração, papel] */
 let list;if(inst==='piano')list=ev.map(e=>[e[0],e[1],0,'p']);else{list=[];trkArrange(ev,inst).forEach(([role,l])=>l.forEach(n=>list.push([n[0],n[1],n[2],role,n[3]])));list.sort((a,b)=>a[0]-b[0]);}
 if(inst!=='piano'){try{await strPrepare(list);}catch(e){console.warn('Amostras de cordas indisponíveis',e);}if(tok!==MUS.token)return;}
 if(!list.length){trkStop();trkMusicError('score');return;}MUS.ev=list;MUS.dur=(list.length?(inst==='piano'?list[list.length-1][0]+1200:Math.max(...list.map(e=>e[0]+e[2]))):0)/1000;MUS.ix=0;MUS.pos=0;MUS.state='playing';MUS.t0=AC.currentTime+.12;trkTick(++MUS.token);trkUI();}
/* agenda as notas dos próximos 0,3 s; com o áudio suspenso o relógio não anda, então nada se acumula */
function trkTick(tok){if(tok!==MUS.token||MUS.state!=='playing'||!AC)return;const now=AC.currentTime,pos=now-MUS.t0,ahead=pos+.3,b=MUS.bus;let n=0;
 while(MUS.ix<MUS.ev.length&&MUS.ev[MUS.ix][0]/1000<=ahead&&n<24){const e=MUS.ev[MUS.ix++];const at=MUS.t0+e[0]/1000;if(at<now-.08)continue;n++;
  if(e[3]==='p'){pianoNote(e[1],at,b,1);const g=MUS.grp;if(g&&g.parent&&trkVisible(g)){const k=pianoFind(g,e[1]);if(k)setTimeout(()=>{if(tok===MUS.token)pianoHit(k[0],k[1],true,true);},Math.max(0,(at-now)*1000));}}
  else if(!(MUS.mute&&MUS.mute.has(e[3]))){strNote(e[3],e[1],at,e[2]/1000,b,e[4]);if(typeof strPulse==='function')setTimeout(()=>{if(tok===MUS.token)strPulse(e[3]);},Math.max(0,(at-now)*1000));}}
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
 #musPanel{position:fixed;z-index:60;left:50%;bottom:calc(118px + env(safe-area-inset-bottom,0px));width:min(94vw,420px);padding:10px 14px 11px;border-radius:28px;display:grid;grid-template-columns:minmax(0,1fr);grid-template-areas:'hd' 'bar' 'row';
  background:rgba(10,17,32,.95);border:1px solid rgba(201,162,74,.55);box-shadow:0 6px 24px rgba(0,0,0,.45);color:#efe6cc;font-family:Barlow,system-ui,sans-serif;
  opacity:0;transform:translate(-50%,14px) scale(.97);transform-origin:center bottom;pointer-events:none;transition:opacity .2s ease,transform .25s cubic-bezier(.2,.9,.25,1.2)}
 #musPanel.open{opacity:1;transform:translate(-50%,0);pointer-events:auto}
 #musPanel .hd{grid-area:hd}#musPanel .row{grid-area:row}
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
 #musPanel .prog{grid-area:bar;display:flex;align-items:center;gap:8px;margin:6px 4px 8px;font:500 11px "IBM Plex Mono",monospace;color:#9fb0c3}#musPanel .prog .bar{flex:1;margin:0}
 body.zen #musPanel{display:none}body.zen #musMini{opacity:0!important;pointer-events:none!important}`;document.head.appendChild(st);
 const el=document.createElement('div');el.id='musMini';el.innerHTML=`<button type="button" class="mb" data-m="tog" title="Música tocando" aria-label="Música tocando: abrir controles"><svg class="ring" viewBox="0 0 48 48"><circle cx="24" cy="24" r="22.5"/></svg><svg viewBox="0 0 24 24"><path d="M9 18V5l11-2v13"/><circle cx="6.5" cy="18" r="2.5"/><circle cx="17.5" cy="16" r="2.5"/></svg></button>
 <div class="mp" role="dialog" aria-label="Música em reprodução"><div class="hd"><div class="mt"></div><div class="mi"></div></div><div class="prog"><span class="t0">0:00</span><div class="bar"><i></i></div><span class="t1">--:--</span></div>
 <div class="row"><button type="button" class="pp" data-m="pp" aria-label="Pausar ou continuar"></button><button type="button" class="st" data-m="stop" title="Parar" aria-label="Parar a música"><svg viewBox="0 0 24 24"><rect x="6" y="6" width="12" height="12" rx="2"/></svg></button>
 <button type="button" class="back" data-m="back" title="Voltar ao instrumento" aria-label="Voltar ao instrumento"><svg viewBox="0 0 24 24"><path d="M9 14L4 9l5-5"/><path d="M4 9h10a6 6 0 0 1 0 12h-3"/></svg></button>
 <label class="vol" title="Volume da música"><svg viewBox="0 0 24 24"><path d="M11 5L6 9H3v6h3l5 4z"/><path d="M15.5 8.5a5 5 0 0 1 0 7"/><path d="M18.5 5.5a9 9 0 0 1 0 13"/></svg><input type="range" min="0" max="100" data-m="vol" aria-label="Volume da música"></label></div></div>`;
 const side=document.getElementById('side'),tk=document.getElementById('tkW');if(side){if(tk&&tk.parentNode===side)tk.after(el);else side.prepend(el);}else document.body.appendChild(el);
 const pn=el.querySelector('.mp');pn.id='musPanel';document.body.appendChild(pn);MUS.pn=pn;MUS.el=el;const ring=el.querySelector('.ring circle'),C=2*Math.PI*22.5;ring.style.strokeDasharray=C;
 [el,pn].forEach(n=>n.addEventListener('pointerdown',e=>e.stopPropagation()));
 window.addEventListener('pointerdown',()=>musOpen(false));
 
 const clk=e=>{const b=e.target.closest('[data-m]');if(!b)return;e.stopPropagation();const k=b.dataset.m;
  if(k==='tog')musOpen(!el.classList.contains('open'));else if(k==='pp'){if(MUS.state==='playing')trkPause();else if(MUS.state==='paused')trkResume();}
  else if(k==='stop'){trkStop();}else if(k==='back'){musOpen(false);trkBack();}};el.addEventListener('click',clk);pn.addEventListener('click',clk);
 pn.querySelector('[data-m="vol"]').addEventListener('input',e=>trkSetVol(e.target.value/100));
 MUS.prog=()=>{trkPlayerProg();const p=MUS.dur?Math.min(1,trkNow()/MUS.dur):0;ring.style.strokeDashoffset=C*(1-p);pn.querySelector('.bar i').style.width=(p*100).toFixed(1)+'%';pn.querySelector('.t0').textContent=plTime(MUS.state!=='idle'?trkNow():0);pn.querySelector('.t1').textContent=MUS.dur?plTime(MUS.dur):'--:--';};}
/* abre/fecha o painel da música embaixo, no mesmo lugar do player dos instrumentos */
function musOpen(v){const el=MUS.el,pn=MUS.pn;if(!el||!pn)return;el.classList.toggle('open',!!v);pn.classList.toggle('open',!!v);}
function trkLocked(){return S.pianoLock||S.strLock;}
/* o botão agora mora no menu lateral; nada a posicionar */
function trkPlace(){const el=MUS.el;if(el)el.classList.toggle('playing',MUS.state==='playing');}
function trkUI(){const el=MUS.el;if(!el)return;const on=MUS.state!=='idle'&&!MUS.dismissed&&!trkLocked();el.classList.toggle('show',on);el.classList.toggle('paused',MUS.state==='paused');if(!on)musOpen(false);
 const play='<svg viewBox="0 0 24 24"><path d="M8 4v16l12-8z"/></svg>',pause='<svg viewBox="0 0 24 24"><rect x="5" y="4" width="4" height="16" rx="1"/><rect x="15" y="4" width="4" height="16" rx="1"/></svg>';
 MUS.pn.querySelector('.mt').textContent=MUS.name||'';MUS.pn.querySelector('.mi').textContent=(MUS.INST[MUS.inst]||'')+(MUS.state==='paused'?' · pausado':MUS.state==='loading'?' · carregando':'');
 MUS.pn.querySelector('[data-m="pp"]').innerHTML=MUS.state==='playing'?pause:play;MUS.pn.querySelector('[data-m="vol"]').value=Math.round(MUS.vol*100);
 trkPlace();MUS.prog&&MUS.prog();if(S.pianoLock&&typeof pianoUI==='function')pianoUI('lock');if(S.strLock&&typeof strUI==='function')strUI();}
/* volta ao instrumento da faixa em reprodução, sem interromper a música */
function trkBack(){if(MUS.inst==='piano'){const g=MUS.grp;let set=null;Object.keys(SETS).forEach(k=>{const s=SETS[k];if(s.g&&g&&s.g===g.parent)set=k;});
  const go=()=>{if(g)pianoEnter(g);};if(set&&S.visit!==set){fadeDo(()=>{visit(set);setTimeout(go,60);});}else go();}
 else{const go=()=>{if(typeof strEnter==='function')strEnter();};if(S.visit!=='recepcao'){fadeDo(()=>{visit('recepcao');setTimeout(go,80);});}else go();}}
/* lista de músicas: repertório anterior a 1912 separado das trilhas do filme de 1997 (interpretações modernas, não música de bordo) */
function trkMusicError(k){const lang=window.TitanicI18n?.lang||'pt';const msg={sound:{pt:'Ative o som para tocar a música.',en:'Enable sound to play music.',es:'Activa el sonido para reproducir música.',ga:'Cumasaigh an fhuaim chun ceol a sheinm.'},audio:{pt:'O áudio não iniciou. Toque em reproduzir novamente.',en:'Audio could not start. Tap play again.',es:'No se inició el audio. Pulsa reproducir otra vez.',ga:'Níor thosaigh an fhuaim. Brúigh seinn arís.'},score:{pt:'Não foi possível carregar a música. Tente novamente.',en:'Could not load the song. Try again.',es:'No se pudo cargar la música. Inténtalo de nuevo.',ga:'Níorbh fhéidir an ceol a lódáil. Bain triail eile as.'}};const u=PNO.ui;if(!u)return;const hint=u.querySelector('small');if(hint){hint.textContent=msg[k][lang]||msg[k].pt;hint.setAttribute('role','status');}}
function trkMenuText(k){const lang=window.TitanicI18n?.lang||'pt';const d={history:{pt:'Repertório anterior a 1912',en:'Repertoire before 1912',es:'Repertorio anterior a 1912',ga:'Stór ceoil roimh 1912'},film:{pt:'Filme Titanic (1997) — interpretação moderna',en:'Titanic film (1997) — modern interpretation',es:'Película Titanic (1997) — interpretación moderna',ga:'Scannán Titanic (1997) — léiriú nua-aimseartha'},choose:{pt:'Escolher música',en:'Choose a song',es:'Elegir música',ga:'Roghnaigh ceol'}};return d[k][lang]||d[k].pt;}
function trkOptions(sel){const s=PSONGS.find(q=>q.id===sel)||PSONGS[0];
 const o=q=>'<button type="button" class="pl-song-opt'+(q.id===sel?' selected':'')+'" data-pl="pick-song" data-song="'+q.id+'" aria-pressed="'+(q.id===sel?'true':'false')+'"><span>'+q.name+'</span><span class="pl-year">'+q.year+'</span></button>';
 const g=(key,songs)=>'<div class="pl-song-group"><div class="pl-group-title" data-lang>'+trkMenuText(key)+'</div>'+songs.map(o).join('')+'</div>';
 return '<div class="pl-song-picker"><button type="button" class="pl-song-toggle" data-pl="menu-song" aria-expanded="false" aria-controls="pl-song-list" aria-label="'+trkMenuText('choose')+'"><span class="pl-song-current">'+s.name+' ('+s.year+')</span><svg viewBox="0 0 24 24" aria-hidden="true"><path d="m6 9 6 6 6-6"/></svg></button><div id="pl-song-list" class="pl-song-list" hidden>'+g('history',PSONGS.filter(q=>q.year<1912).sort((a,b)=>a.year-b.year))+g('film',PSONGS.filter(q=>q.year>=1912))+'</div></div>';}
function trkMenuOpen(p,open,focus){if(!p)return;const b=p.querySelector('.pl-song-toggle'),list=p.querySelector('.pl-song-list');if(!b||!list)return;list.hidden=!open;b.setAttribute('aria-expanded',String(open));if(open){const item=list.querySelector('.selected')||list.querySelector('button');if(item){list.scrollTop=Math.max(0,item.offsetTop-list.clientHeight/2);if(focus)item.focus({preventScroll:true});}}else if(focus)b.focus({preventScroll:true});}
function trkPickSong(id){if(!PSONGS.some(s=>s.id===id))return;
 if(S.pianoLock){if(PNO.songId===id)return;const was=PNO.songPlaying||(MUS.state==='loading'&&MUS.inst==='piano');pianoSongStop();PNO.songId=id;pianoUI('lock');if(was)pianoSongPlay();}
 else if(S.strLock&&STR.bow&&typeof arcoSong==='function'){arcoSong(id);}
 else if(S.strLock){if(STR.songId===id)return;const was=(MUS.state==='playing'||MUS.state==='loading')&&MUS.inst!=='piano';if(MUS.inst!=='piano')trkStop();STR.songId=id;strUI();if(was)strPlay();}}


/* ---- player dos instrumentos (piano e cordas): cartão arredondado com a música, progresso e tempos, botão redondo grande de
   tocar/pausar, botão de parar e saídas em pílula com ícone (continuar ouvindo ao explorar, ou parar) ---- */
{const st=document.createElement('style');st.textContent=`
 #pnoUI.plm.show{display:grid}
 #pnoUI.plm{grid-template-columns:auto minmax(0,1fr);grid-template-areas:'top top' 'ctl prog';align-items:center;column-gap:14px;row-gap:8px;width:min(94vw,420px);max-width:none;padding:10px 12px;border-radius:28px;background:rgba(10,17,32,.94);border:1px solid rgba(201,162,74,.5)}
 #pnoUI.plm .pl-ctl{grid-area:ctl}#pnoUI.plm .pl-top{grid-area:top}#pnoUI.plm .pl-prog{grid-area:prog}#pnoUI.plm .pl-foot{grid-area:foot}#pnoUI.plm small{grid-area:hint}

 #pnoUI.plm .pl-top{display:flex;align-items:center;gap:10px}
 #pnoUI.plm .pl-ic{flex:none;width:34px;height:34px;border-radius:50%;display:flex;align-items:center;justify-content:center;background:rgba(217,179,106,.16);color:#d9b36a}
 #pnoUI.plm .pl-ic svg{width:18px;height:18px;fill:none;stroke:currentColor;stroke-width:1.8;stroke-linecap:round;stroke-linejoin:round}
 #pnoUI.plm select{flex:1;min-width:0;max-width:none;border-radius:999px;padding:6px 12px;min-height:34px;background:#16202e;border:1px solid rgba(201,162,74,.45);font:600 14px Barlow,system-ui,sans-serif}
 #pnoUI.plm .pl-song-picker,#pnoUI.arc .pl-song-picker{flex:1;min-width:0;position:static}
 #pnoUI.plm button.pl-song-toggle,#pnoUI.arc button.pl-song-toggle{display:flex;width:100%;align-items:center;justify-content:space-between;gap:7px;min-height:38px;padding:7px 10px;border:1px solid rgba(201,162,74,.45);border-radius:999px;background:#16202e;color:#efe6cc;font:600 14px Barlow,system-ui,sans-serif;text-align:left}
 #pnoUI.plm .pl-song-current,#pnoUI.arc .pl-song-current{min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
 #pnoUI.plm .pl-song-toggle svg,#pnoUI.arc .pl-song-toggle svg{width:16px;height:16px;flex:none;fill:none;stroke:#d9b36a;stroke-width:2;stroke-linecap:round;stroke-linejoin:round;transition:transform .15s}
 #pnoUI.plm .pl-song-toggle[aria-expanded="true"] svg,#pnoUI.arc .pl-song-toggle[aria-expanded="true"] svg{transform:rotate(180deg)}
 #pnoUI.plm .pl-song-list,#pnoUI.arc .pl-song-list{position:absolute;left:0;right:0;bottom:calc(100% + 8px);z-index:5;max-height:min(48vh,330px);max-height:min(48dvh,330px);overflow:auto;overscroll-behavior:contain;touch-action:pan-y;-webkit-overflow-scrolling:touch;background:#101a29;border:1px solid rgba(201,162,74,.6);border-radius:18px;padding:7px;box-shadow:0 12px 34px rgba(0,0,0,.55);scrollbar-width:thin;color:#efe6cc}
 #pnoUI.plm .pl-song-list[hidden],#pnoUI.arc .pl-song-list[hidden]{display:none}
 #pnoUI.plm .pl-group-title,#pnoUI.arc .pl-group-title{padding:9px 10px 6px;color:#e1bb72;font:700 12px Barlow,system-ui,sans-serif;letter-spacing:.045em;text-transform:uppercase;border-bottom:1px solid rgba(201,162,74,.22);margin:0 3px 3px;background:#101a29;position:sticky;top:-7px;z-index:1}
 #pnoUI.plm .pl-song-group+.pl-song-group,#pnoUI.arc .pl-song-group+.pl-song-group{margin-top:10px;padding-top:5px;border-top:1px solid rgba(201,162,74,.45)}
 #pnoUI.plm button.pl-song-opt,#pnoUI.arc button.pl-song-opt{display:flex;align-items:center;justify-content:space-between;gap:12px;width:100%;text-align:left;min-height:42px;padding:9px 10px;border:1px solid transparent;border-radius:9px;background:transparent;color:#efe6cc;font:500 14px Barlow,system-ui,sans-serif}
 #pnoUI.plm button.pl-song-opt:hover,#pnoUI.arc button.pl-song-opt:hover,#pnoUI.plm button.pl-song-opt:focus-visible,#pnoUI.arc button.pl-song-opt:focus-visible{background:rgba(217,179,106,.12);outline:1px solid #d9b36a}
 #pnoUI.plm button.pl-song-opt.selected,#pnoUI.arc button.pl-song-opt.selected{background:rgba(217,179,106,.16);border-color:rgba(217,179,106,.48);color:#f6dda2}
 #pnoUI.plm .pl-year,#pnoUI.arc .pl-year{flex:none;color:#b9a57f;font:500 11px "IBM Plex Mono",monospace}
 @media(max-height:460px){#pnoUI.plm .pl-song-list,#pnoUI.arc .pl-song-list{max-height:40vh;max-height:40dvh}}
 #pnoUI.plm .pl-prog{display:flex;align-items:center;gap:8px;font:500 11px "IBM Plex Mono",monospace;color:#9fb0c3}
 #pnoUI.plm .pl-bar{flex:1;height:5px;border-radius:3px;background:rgba(255,255,255,.12);overflow:hidden}#pnoUI.plm .pl-bar i{display:block;height:100%;width:0;border-radius:3px;background:linear-gradient(90deg,#b88a3e,#e8c77e)}
 #pnoUI.plm .pl-ctl{display:flex;align-items:center;justify-content:center;gap:10px}
 #pnoUI.plm button.pl-rb{border-radius:50%;padding:0;display:flex;align-items:center;justify-content:center;min-height:0;border:1px solid rgba(255,255,255,.18);background:rgba(255,255,255,.07);color:#efe6cc;transition:transform .12s ease,filter .2s ease}
 #pnoUI.plm button.pl-rb:hover{filter:brightness(1.15)}#pnoUI.plm button.pl-rb:active{transform:scale(.93)}
 #pnoUI.plm button.pl-rb svg{fill:currentColor}
 #pnoUI.plm .pl-sm{width:38px;height:38px;flex:0 0 38px;aspect-ratio:1/1}#pnoUI.plm .pl-sm svg{width:16px;height:16px}
 #pnoUI.plm button.pl-main{width:54px;height:54px;border:0;color:#1a1206;background:radial-gradient(circle at 35% 28%,#f6dfa0 0%,#d9b36a 52%,#9c7432 100%);box-shadow:inset 0 1px 0 rgba(255,245,210,.6),inset 0 -3px 6px rgba(80,50,10,.35),0 3px 10px rgba(0,0,0,.4)}
 #pnoUI.plm button.pl-main svg{width:24px;height:24px}
 #pnoUI.plm .pl-foot{display:none}
 #pnoUI.plm button.pl-x{flex:0 0 34px;width:34px;height:34px;min-width:34px;min-height:34px;max-height:34px;aspect-ratio:1/1;box-sizing:border-box;border-color:rgba(255,255,255,.16);background:rgba(255,255,255,.06);color:#c9d3df}
 #pnoUI.plm button.pl-x svg{width:15px;height:15px;fill:none;stroke:currentColor;stroke-width:2.2;stroke-linecap:round}
 #pnoUI.plm button.pl-x:hover{color:#fff;background:rgba(255,255,255,.12)}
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
 return '<div class="pl-top"><span class="pl-ic">'+'<svg viewBox="0 0 24 24" aria-hidden="true">'+PL_I.note+'</svg></span>'+trkOptions(sel)+
  /* fechar: com música tocando, sai e a música continua (o botão de música do menu controla); parada, só sai */
  '<button class="pl-rb pl-x" data-pl="'+(act?'exitk':'exit')+'" aria-label="'+(act?'Sair (a música continua)':'Sair')+'" title="'+(act?'Sair (a música continua)':'Sair')+'">'+plSvg('x')+'</button></div>'+
  '<div class="pl-prog"><span class="pl-t0">'+plTime(act?trkNow():0)+'</span><div class="pl-bar"><i style="width:'+(act&&MUS.dur?Math.min(100,trkNow()/MUS.dur*100):0).toFixed(1)+'%"></i></div><span class="pl-t1">'+(act&&MUS.dur?plTime(MUS.dur):'--:--')+'</span></div>'+
  '<div class="pl-ctl"><button class="pl-rb pl-main" data-pl="toggle" aria-label="'+(pl?'Pausar':'Tocar')+'" title="'+(pl?'Pausar':'Tocar')+'">'+plSvg(pl?'pause':'play')+'</button>'+
  '<button class="pl-rb pl-sm" data-pl="stop" aria-label="Parar" title="Parar"'+(act?'':' disabled')+'>'+plSvg('stop')+'</button></div>'+
  '';}
function trkPlayerProg(){const u=PNO.ui;if(!u||!u.classList.contains('plm'))return;const b=u.querySelector('.pl-bar i');if(!b)return;const act=MUS.state!=='idle';
 b.style.width=(act&&MUS.dur?Math.min(100,trkNow()/MUS.dur*100):0).toFixed(1)+'%';const t0=u.querySelector('.pl-t0');if(t0)t0.textContent=plTime(act?trkNow():0);}
setTimeout(()=>{const u=PNO.ui;if(!u)return;
 u.addEventListener('click',e=>{const b=e.target.closest('[data-pl]');if(!b||b.tagName==='SELECT'||b.disabled)return;const k=b.dataset.pl;
  if(k==='menu-song'){const p=b.closest('.pl-song-picker');trkMenuOpen(p,b.getAttribute('aria-expanded')!=='true',e.detail===0);return;}
  if(k==='pick-song'){const p=b.closest('.pl-song-picker');trkMenuOpen(p,false,false);trkPickSong(b.dataset.song);u.querySelector('.pl-song-toggle')?.focus({preventScroll:true});return;}
  trkMenuOpen(u.querySelector('.pl-song-picker'),false,false);
  if(S.pianoLock){if(k==='toggle'){if(MUS.inst==='piano'&&MUS.state==='loading'){trkStop();}else if(MUS.inst==='piano'&&MUS.state==='playing')pianoSongPause();else pianoSongPlay();}else if(k==='stop'){pianoSongStop();pianoUI('lock');}else if(k==='exit')pianoExit();else if(k==='exitk'){trkRestoreGain();pianoExit(false,true);trkUI();}}
  else if(S.strLock){if(k==='toggle'){if(MUS.inst!=='piano'&&MUS.state==='loading'){trkStop();}else if(MUS.inst!=='piano'&&MUS.state==='playing')trkPause();else strPlay();}else if(k==='stop'){if(MUS.inst!=='piano')trkStop();strUI();}else if(k==='exit')strExit();else if(k==='exitk'){trkRestoreGain();strExit(false,true);}}});
 u.addEventListener('keydown',e=>{const p=e.target.closest('.pl-song-picker');if(!p)return;const list=p.querySelector('.pl-song-list');if(e.key==='Escape'&&!list.hidden){e.preventDefault();e.stopPropagation();trkMenuOpen(p,false,true);return;}if(!['ArrowDown','ArrowUp','Home','End'].includes(e.key))return;e.preventDefault();if(list.hidden){trkMenuOpen(p,true,true);return;}const a=Array.from(list.querySelectorAll('button')),i=a.indexOf(document.activeElement);const n=e.key==='Home'?0:e.key==='End'?a.length-1:e.key==='ArrowDown'?Math.min(a.length-1,i+1):Math.max(0,i-1);a[n]?.focus();});
 document.addEventListener('pointerdown',e=>{const p=u.querySelector('.pl-song-picker');if(p&&!p.contains(e.target))trkMenuOpen(p,false,false);
  if(!e.isPrimary||e.button!==0||!u.classList.contains('show')||!u.classList.contains('plm')||!trkLocked()||u.contains(e.target))return;
  /* No piano, qualquer toque fora do player mantém o modo interativo; só as cordas fecham por toque externo. */
  /* toque fora só recolhe a lista: não fecha a experiência, não pausa a música nem ativa objetos da sala */return;
 },true);
 u.addEventListener('focusout',e=>{const p=e.target.closest('.pl-song-picker');if(p&&e.relatedTarget&&!p.contains(e.relatedTarget))trkMenuOpen(p,false,false);});
},0);
