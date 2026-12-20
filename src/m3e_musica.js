
/* ===== MÓDULO 3e — música: motor compartilhado (piano e cordas), síntese de cordas, arranjo e mini player =====
   O tempo da música é o relógio do próprio áudio (AudioContext.currentTime): quando a página vai para segundo plano e o áudio é
   suspenso, a música congela no ponto exato e continua dali ao voltar, sem notas acumuladas. Pausa manual nunca é retomada sozinha.
   Uma faixa por vez; ao terminar, para e libera os recursos (sem repetir, sem tocar a próxima). */
const MUS={state:'idle',song:null,inst:'piano',ev:[],ix:0,t0:0,pos:0,dur:0,token:0,tm:0,vol:.8,bus:null,voices:[],grp:null,name:'',assist:null,guide:null,
 INST:{piano:'Piano',violino:'Violino solo',violoncelo:'Violoncelo solo',cordas:'Conjunto de cordas'}};
function trkBus(){if(!ac())return null;if(!MUS.bus){MUS.bus=AC.createGain();MUS.bus.gain.value=MUS.vol;MUS.bus.connect(bus());}return MUS.bus;}
function trkSetVol(v){MUS.vol=Math.max(0,Math.min(1,v));if(MUS.bus&&AC&&!MUS.dismissed)MUS.bus.gain.setTargetAtTime(MUS.vol,AC.currentTime,.05);}
function trkRestoreGain(){if(!MUS.dismissed)return;clearTimeout(MUS.dismissTimer);MUS.dismissTimer=0;trkSilence();MUS.dismissed=false;if(MUS.bus&&AC){const p=MUS.bus.gain,t=AC.currentTime;p.cancelScheduledValues(t);p.setValueAtTime(0,t);p.linearRampToValueAtTime(MUS.vol,t+.09);}}
/* Pausa com fade de 380 ms, mantendo a posição; só a saída explícita permite música em segundo plano. */
function trkDismiss(){const active=MUS.state!=='idle'&&(S.pianoLock?MUS.inst==='piano':S.strLock&&MUS.inst!=='piano');
 if(active){if(MUS.state==='loading'){trkStop();}else{
  if(MUS.state==='playing'){MUS.hold=AC.currentTime-MUS.t0;MUS.pos=trkNow();MUS.state='paused';MUS.token++;clearTimeout(MUS.tm);MUS.tm=0;}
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
 MUS.voices.push({g,end,role});}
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
 src.start(t,offset);src.stop(end+.01);MUS.voices.push({g,end:end+.01,role});}
/* ---- reprodução ---- */
function trkMuteRole(role){
 if(!AC)return;
 const t=AC.currentTime;
 for(const v of MUS.voices)if(v.role===role&&v.end>t){
  v.g.gain.cancelScheduledValues(t);v.g.gain.setTargetAtTime(0,t,.025);
 }
}
function trkSilence(){if(!AC)return;const now=AC.currentTime;MUS.voices.forEach(v=>{if(v.end<=now)return;try{v.g.gain.cancelScheduledValues(now);v.g.gain.setTargetAtTime(0,now,.04);}catch(_){}});MUS.voices=[];
 PNO.voices.forEach(v=>{if(v.end<=now||!v.mus)return;try{v.g.gain.cancelScheduledValues(now);v.g.gain.setTargetAtTime(0,now,.02);}catch(_){}});}
function trkStop(){
 trkRestoreGain();MUS.token++;clearTimeout(MUS.tm);MUS.tm=0;
 if(MUS.state!=='idle')trkSilence();
 beatHide();MUS.guide=null;MUS.assist=null;
 MUS.state='idle';MUS.pos=0;MUS.hold=null;MUS.ix=0;MUS.ev=[];MUS.song=null;MUS.dur=0;trkUI();
}
function trkPause(){
 if(MUS.state!=='playing')return;
 // Conservar também a antecipação da primeira nota, antes do zero.
 MUS.hold=AC.currentTime-MUS.t0;MUS.pos=trkNow();MUS.state='paused';MUS.token++;
 clearTimeout(MUS.tm);MUS.tm=0;beatHide();trkSilence();trkUI();
}
function trkResume(){
 if(MUS.state!=='paused'||!trkBus())return;
 trkRestoreGain();MUS.state='playing';
 const pos=MUS.hold??MUS.pos;
 MUS.t0=AC.currentTime-pos+.06;
 MUS.ix=MUS.ev.findIndex(e=>e[0]/1000>=pos);if(MUS.ix<0)MUS.ix=MUS.ev.length;
 const token=++MUS.token;
 if(MUS.guide){
  const cue=MUS.guide.cues[MUS.guide.next];
  if(cue&&cue.played&&cue.time/1000>pos)beatSound(cue);
  beatStart();
 }
 trkTick(token);trkUI();
}
async function trkPlay(id,inst,opt){opt=opt||{};if(!S.snd){trkMusicError('sound');return;}const busN=trkBus();if(!busN){trkMusicError('audio');return;}const unlock=AC.state==='running'?Promise.resolve():AC.resume().catch(()=>{});trkStop();const tok=MUS.token;MUS.state='loading';MUS.song=id;MUS.inst=inst;MUS.grp=opt.grp||null;MUS.assist=opt.assist||null;MUS.name=trkSongName(id);trkUI();
 let ev=null;try{ev=await trkEvents(id);}catch(e){console.warn('Partitura indisponível',e);}if(tok!==MUS.token)return;if(!ev){trkStop();trkMusicError('score');return;}await unlock;if(tok!==MUS.token)return;if(AC.state!=='running'){trkStop();trkMusicError('audio');return;}
 /* piano: eventos como estão; cordas: notas com duração por linha, juntas numa lista [s, nota, duração, papel] */
 let list;if(inst==='piano')list=ev.map(e=>[e[0],e[1],0,'p']);else{list=[];trkArrange(ev,inst).forEach(([role,l])=>l.forEach(n=>list.push([n[0],n[1],n[2],role,n[3]])));list.sort((a,b)=>a[0]-b[0]);}
 if(inst!=='piano'){try{await strPrepare(list);}catch(e){console.warn('Amostras de cordas indisponíveis',e);}if(tok!==MUS.token)return;}
 if(!list.length){trkStop();trkMusicError('score');return;}MUS.dur=list.reduce((end,e)=>Math.max(end,e[0]+(inst==='piano'?1200:e[2])),0)/1000;
 if(MUS.assist){
  MUS.guide=beatPlan(list,MUS.assist);
  if(!MUS.guide.cues.length){trkStop();return;}
  list=MUS.guide.auto;
 }
 MUS.ev=list;MUS.ix=0;MUS.pos=0;MUS.state='playing';const lead=MUS.guide?1.1:(inst==='cordas'&&S.strLock ? .97 : .12);
 MUS.t0=AC.currentTime+lead;
 if(MUS.guide)beatStart();
 trkTick(++MUS.token);trkUI();
}
// A mesma saída de áudio e animação para as entradas do visitante e para as automáticas.
function trkSound(e,at,tok){
 const delay=Math.max(0,(at-AC.currentTime)*1000);
 if(e[3]==='p'){
  pianoNote(e[1],at,MUS.bus,1);
  const g=MUS.grp;
  if(g&&g.parent&&trkVisible(g)){
   const k=pianoFind(g,e[1]);
   if(k)setTimeout(()=>{if(tok===MUS.token)pianoHit(k[0],k[1],true,true);},delay);
  }
 }else if(!MUS.mute?.has(e[3])){
  const late=Math.max(0,at-MUS.t0-e[0]/1000);
  strNote(e[3],e[1],at,Math.max(.065,e[2]/1000-late),MUS.bus,e[4]);
  if(typeof strPulse==='function')setTimeout(()=>{if(tok===MUS.token)strPulse(e[3]);},delay);
 }
}
/* Agenda as notas dos próximos 0,3 s. O áudio suspenso congela o relógio. */
function trkTick(tok){
 if(tok!==MUS.token||MUS.state!=='playing'||!AC)return;
 const now=AC.currentTime,pos=now-MUS.t0,ahead=pos+.3;let n=0;
 while(MUS.ix<MUS.ev.length&&MUS.ev[MUS.ix][0]/1000<=ahead&&n<24){
  const e=MUS.ev[MUS.ix++],at=MUS.t0+e[0]/1000;
  if(at<now-.08)continue;
  n++;trkSound(e,at,tok);
 }
 MUS.voices=MUS.voices.filter(v=>v.end>now);
 if(MUS.ix>=MUS.ev.length&&pos>MUS.dur+.3){trkStop();return;}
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
  background:#e6c77e;color:#2a1806;border:1px solid #f0d08a;
  box-shadow:0 2px 6px rgba(0,0,0,.25);transition:transform .2s cubic-bezier(.2,.9,.25,1.3)}
 #musMini .mb:hover{transform:scale(1.07)}#musMini .mb:active{transform:scale(.94)}
 #musMini .mb>svg:not(.ring){width:19px;height:19px;fill:none;stroke:currentColor;stroke-width:1.9;stroke-linecap:round;stroke-linejoin:round}
 #musMini .mb .ring{position:absolute;inset:-4px;width:48px;height:48px;transform:rotate(-90deg);pointer-events:none}
 #musMini .mb .ring circle{fill:none;stroke:#f6e2a8;stroke-width:2.4;filter:drop-shadow(0 0 2px rgba(0,0,0,.5))}
 #musMini.playing .mb>svg:not(.ring){animation:musBob 1.6s ease-in-out infinite}
 @keyframes musBob{0%,100%{transform:translateY(0)}50%{transform:translateY(-1.5px) rotate(-4deg)}}
 #musMini.paused .mb{filter:saturate(.6) brightness(.9)}
 #musPanel{position:fixed;z-index:60;left:50%;bottom:calc(118px + env(safe-area-inset-bottom,0px));width:min(94vw,420px);padding:10px 14px 11px;border-radius:28px;display:grid;grid-template-columns:minmax(0,1fr);grid-template-areas:'hd' 'bar' 'row';
  background:rgba(10,17,32,.95);border:1px solid rgba(201,162,74,.55);box-shadow:0 6px 24px rgba(0,0,0,.45);color:#efe6cc;font-family:Barlow,Arial,sans-serif;
  opacity:0;transform:translate(-50%,14px) scale(.97);transform-origin:center bottom;pointer-events:none;transition:opacity .2s ease,transform .25s cubic-bezier(.2,.9,.25,1.2)}
 #musPanel.open{opacity:1;transform:translate(-50%,0);pointer-events:auto}
 #musPanel .hd{grid-area:hd}#musPanel .row{grid-area:row}
 #musPanel .hd{display:flex;align-items:baseline;gap:8px;min-width:0;padding:0 4px}
 #musPanel .mt{flex:1;min-width:0;font:600 13.5px Barlow,Arial,sans-serif;color:#f4ecd6;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
 #musPanel .mi{flex:none;font-size:11.5px;color:#b9c3d0}
 #musPanel .bar{height:3px;border-radius:2px;background:rgba(255,255,255,.14);margin:6px 4px 8px;overflow:hidden}#musPanel .bar i{display:block;height:100%;width:0;background:#e6c77e}
 #musPanel .row{display:flex;gap:7px;align-items:center}
 #musPanel .row button{flex:none;width:34px;height:34px;border-radius:50%;border:1px solid rgba(255,255,255,.18);background:rgba(255,255,255,.08);color:#efe6cc;cursor:pointer;display:flex;align-items:center;justify-content:center;padding:0}
 #musPanel .row button svg{width:14px;height:14px;fill:currentColor}
 #musPanel .row button.st svg{fill:currentColor}
 #musPanel .row button.pp{width:38px;height:38px;border:0;color:#1a1206;background:#e6c77e}
 #musPanel .row button.pp svg{width:16px;height:16px}
 #musPanel .row button.back svg{fill:none;stroke:currentColor;stroke-width:2;stroke-linecap:round;stroke-linejoin:round;width:16px;height:16px}
 #musPanel .vol{flex:1;display:flex;align-items:center;gap:5px;min-width:60px;color:#b9c3d0}
 #musPanel .vol svg{flex:none;width:15px;height:15px;fill:none;stroke:currentColor;stroke-width:1.9;stroke-linecap:round;stroke-linejoin:round}
 #musPanel input[type=range]{flex:1;min-width:0;width:100%;margin:0;accent-color:#e6c77e}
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
function trkMusicError(k){const lang=window.TitanicI18n?.lang||'pt';const msg={sound:{pt:'Ative o som para tocar a música.',en:'Enable sound to play music.',es:'Activa el sonido para reproducir música.',ga:'Cumasaigh an fhuaim chun ceol a sheinm.'},audio:{pt:'O áudio não iniciou. Toque em reproduzir novamente.',en:'Audio could not start. Tap play again.',es:'No se inició el audio. Pulsa reproducir otra vez.',ga:'Níor thosaigh an fhuaim. Brúigh seinn arís.'},score:{pt:'Não foi possível carregar a música. Tente novamente.',en:'Could not load the song. Try again.',es:'No se pudo cargar la música. Inténtalo de nuevo.',ga:'Níorbh fhéidir an ceol a lódáil. Bain triail eile as.'}};const u=PNO.ui;if(!u)return;const hint=u.querySelector('.music-error');if(hint){hint.hidden=false;hint.textContent=msg[k][lang]||msg[k].pt;hint.setAttribute('role','status');}}
function trkMenuText(k){const lang=window.TitanicI18n?.lang||'pt';const d={history:{pt:'Repertório anterior a 1912',en:'Repertoire before 1912',es:'Repertorio anterior a 1912',ga:'Stór ceoil roimh 1912'},film:{pt:'Filme Titanic (1997) — interpretação moderna',en:'Titanic film (1997) — modern interpretation',es:'Película Titanic (1997) — interpretación moderna',ga:'Scannán Titanic (1997) — léiriú nua-aimseartha'},choose:{pt:'Escolher música',en:'Choose a song',es:'Elegir música',ga:'Roghnaigh ceol'}};return d[k][lang]||d[k].pt;}
function trkOptions(sel){const s=PSONGS.find(q=>q.id===sel)||PSONGS[0];
 const o=q=>'<button type="button" class="pl-song-opt'+(q.id===sel?' selected':'')+'" data-pl="pick-song" data-song="'+q.id+'" aria-pressed="'+(q.id===sel?'true':'false')+'"><span>'+q.name+'</span><span class="pl-year">'+q.year+'</span></button>';
 const g=(key,songs)=>'<div class="pl-song-group"><div class="pl-group-title" data-lang>'+trkMenuText(key)+'</div>'+songs.map(o).join('')+'</div>';
 return '<div class="pl-song-picker"><button type="button" class="pl-song-toggle" data-pl="menu-song" aria-expanded="false" aria-controls="pl-song-list" aria-label="'+trkMenuText('choose')+'"><span class="pl-song-current">'+s.name+' ('+s.year+')</span><svg viewBox="0 0 24 24" aria-hidden="true"><path d="m6 9 6 6 6-6"/></svg></button><div id="pl-song-list" class="pl-song-list" hidden>'+g('history',PSONGS.filter(q=>q.year<1912).sort((a,b)=>a.year-b.year))+g('film',PSONGS.filter(q=>q.year>=1912))+'</div></div>';}
function trkMenuOpen(p,open,focus){if(!p)return;const b=p.querySelector('.pl-song-toggle'),list=p.querySelector('.pl-song-list');if(!b||!list)return;list.hidden=!open;b.setAttribute('aria-expanded',String(open));if(open){
 // Uma linha em transformação vira o referencial da lista absoluta. Conclua a transição primeiro.
 const line=p.closest('.music-line');
 line?.moveAnimation?.cancel();
 const top=PNO.ui.offsetTop;
 list.style.bottom=top<208?'0':'calc(100% + 8px)';
 list.style.maxHeight=Math.min(330,top<208?top+PNO.ui.offsetHeight-12:top-18)+'px';
 const item=list.querySelector('.selected')||list.querySelector('button');if(item){list.scrollTop=Math.max(0,item.offsetTop-list.clientHeight/2);if(focus)item.focus({preventScroll:true});}}else if(focus)b.focus({preventScroll:true});}
function trkPickSong(id){if(!PSONGS.some(s=>s.id===id))return;
 if(S.pianoLock){if(PNO.songId===id)return;const was=PNO.songPlaying||(MUS.state==='loading'&&MUS.inst==='piano');pianoSongStop();PNO.songId=id;pianoUI('lock');if(was)pianoSongPlay();}
 else if(S.strLock&&STR.bow&&typeof arcoSong==='function'){arcoSong(id);}
 else if(S.strLock){if(STR.songId===id)return;const was=(MUS.state==='playing'||MUS.state==='loading')&&MUS.inst!=='piano';if(MUS.inst!=='piano')trkStop();STR.songId=id;strUI();if(was)strPlay();}}


/* Controles do piano, do conjunto e do arco */
{const st=document.createElement('style');st.textContent=`
 body.pnoOn #bottom,body.pnoOn #side,body.pnoOn #where,body.pnoOn #top,body.pnoOn #deckbar,body.pnoOn #labels{visibility:hidden}
 #pnoUI.inv button[data-p="go"]{background:#e6c77e}
 #pnoUI.music{
  --yellow:#e6c77e;--paper:#f1eee6;--sub:#a8b2c1;--ink:#101827;--rule:rgba(207,219,235,.15);
  bottom:calc(16px + env(safe-area-inset-bottom,0px));width:min(94vw,410px);max-width:none;
  padding:13px;gap:9px;align-items:stretch;justify-content:flex-start;
  background:none;border:0;box-shadow:none;color:var(--paper);font:600 14px Barlow,Arial,sans-serif;
  isolation:isolate;box-sizing:border-box;touch-action:manipulation}
 #pnoUI.music.show{display:grid;grid-template-columns:minmax(0,1fr)}
 #pnoUI.music[data-view="arco"]{width:min(94vw,432px)}
 #pnoUI.music [hidden]{display:none!important}
 #pnoUI .music-bg{position:absolute;top:0;bottom:0;left:0;right:0;z-index:-1;transform-origin:50% 100%;background:rgba(16,24,39,.97);border:1px solid var(--rule);box-shadow:0 9px 26px #060c1640;border-radius:25px;pointer-events:none}
 #pnoUI.music button{display:inline-flex;align-items:center;justify-content:center;flex:none;gap:6px;border:1px solid var(--rule);border-radius:999px;background:#ffffff09;color:var(--paper);font:inherit;padding:0 12px;min-height:40px;transition:background .2s,color .2s,transform .2s}
 #pnoUI.music button:focus:not(:focus-visible){outline:none}
 #pnoUI.music button:focus-visible{outline:2px solid var(--yellow);outline-offset:2px}
 #pnoUI.music button:not(:disabled):active{transform:scale(.95)}
 #pnoUI.music button:disabled{opacity:.36}
 #pnoUI.music svg{flex:none;width:18px;height:18px;fill:none;stroke:currentColor;stroke-linecap:round;stroke-linejoin:round;stroke-width:1.8}
 #pnoUI .music-line,#pnoUI .pl-prog,#pnoUI .ar-head,#pnoUI .ar-acc,#pnoUI .ar-f{display:grid;gap:8px;align-items:center;min-width:0}
 #pnoUI.music button.pl-play,#pnoUI.music button.pl-stop,#pnoUI.music button.pl-x{width:40px;height:40px;padding:0}
 #pnoUI.music button.pl-play{background:var(--yellow);color:var(--ink);border:0;width:44px;height:44px}
 #pnoUI.music button.pl-play[aria-busy="true"]{opacity:.7}
 #pnoUI.music button.pl-play svg,#pnoUI.music button.pl-stop svg{fill:currentColor;stroke:none}
 #pnoUI.music button.pl-play svg{width:23px;height:23px}
 #pnoUI.music .music-line{grid-auto-flow:column;grid-template-columns:auto minmax(0,1fr) auto}
 #pnoUI.music[data-view="arco"] .music-line.solo{grid-template-columns:minmax(0,1fr)}
 #pnoUI.music .pl-prog{grid-template-columns:auto auto minmax(0,1fr) auto}
 #pnoUI.music .ar-head{grid-template-columns:minmax(0,1fr) auto auto auto}
 #pnoUI.music .ar-acc,#pnoUI.music .ar-f{grid-auto-flow:column;grid-auto-columns:1fr}
 #pnoUI .pl-prog{font:500 12px "IBM Plex Mono",monospace;color:var(--sub);margin-top:-4px}
 #pnoUI .pl-prog button.pl-stop{width:38px;height:38px;min-height:38px;margin:0 3px}
 #pnoUI .pl-bar{height:5px;flex:1;background:#ffffff1a;border-radius:4px;overflow:hidden}
 #pnoUI .pl-bar i{display:block;height:100%;background:var(--yellow);border-radius:4px}
 #pnoUI .pl-song-picker{flex:1;min-width:0}
 #pnoUI.music button.pl-song-toggle{width:100%;justify-content:space-between;text-align:left}
 #pnoUI .pl-song-current{white-space:nowrap;overflow:hidden;text-overflow:ellipsis;min-width:0}
 #pnoUI .pl-song-toggle svg{color:var(--yellow);transition:transform .2s}
 #pnoUI .pl-song-toggle[aria-expanded="true"] svg{transform:rotate(180deg)}
 #pnoUI .pl-song-list{position:absolute;left:0;right:0;bottom:calc(100% + 8px);z-index:5;max-height:min(47vh,330px);
  overflow:auto;overscroll-behavior:contain;touch-action:pan-y;background:var(--ink);border:1px solid var(--rule);border-radius:19px;padding:7px;box-shadow:0 10px 30px #0006;scrollbar-width:thin}
 #pnoUI .pl-group-title{position:sticky;top:-7px;z-index:1;background:var(--ink);font-size:12px;line-height:1.3;color:var(--yellow);padding:10px;border-bottom:1px solid var(--rule)}
 #pnoUI.music button.pl-song-opt{width:100%;justify-content:space-between;padding:8px 10px;min-height:44px;background:transparent;border-color:transparent;border-radius:12px;text-align:left;font-weight:500}
 #pnoUI.music button.pl-song-opt.selected{color:var(--yellow);background:#e6c77e19}
 #pnoUI .pl-year{color:var(--sub);font:500 11px "IBM Plex Mono",monospace}
 #pnoUI .music-modes{display:flex;position:relative;isolation:isolate;background:#ffffff0b;border:1px solid var(--rule);padding:3px;border-radius:24px}
 #pnoUI .music-modes .music-pill{pointer-events:none;position:absolute;top:3px;bottom:3px;left:3px;width:calc(50% - 3px);border-radius:22px;background:var(--yellow);z-index:-1}
 #pnoUI .music-modes.right .music-pill:not([style]){transform:translateX(100%)}
 #pnoUI.music .music-modes button{background:none;border:0;color:#c1cad5;font-size:13px;min-height:36px;flex:1;padding:4px;line-height:1.12}
 #pnoUI.music .music-modes button[aria-pressed="true"]{color:var(--ink)}
 #pnoUI .pl-bows{display:grid;grid-template-columns:repeat(3,1fr);gap:7px;border-top:1px solid var(--rule);padding-top:9px}
 #pnoUI .pl-bt{display:flex;align-items:center;justify-content:center;gap:7px;grid-column:1/-1;font-size:12px;color:var(--sub)}
 #pnoUI.music .pl-bows button{flex-direction:column;gap:3px;border-radius:15px;padding:9px 2px;font-size:13px}
 #pnoUI.music .pl-bows button svg{width:24px;height:24px;color:var(--yellow)}
 #pnoUI.music .ar-head{gap:6px}
 #pnoUI .ar-nm{flex:1;white-space:nowrap;font-size:15px}
 #pnoUI .ar-st{font:500 11px "IBM Plex Mono",monospace;color:var(--sub);padding:7px 9px;border-radius:18px;background:#ffffff0b;white-space:nowrap}
 #pnoUI.music button.ar-back{padding:0 10px;font-size:12px}
 #pnoUI.music .ar-back svg{color:var(--yellow);width:16px}
 #pnoUI .ar-notes{height:83px;cursor:default;pointer-events:none;user-select:none;overflow:hidden}
 #pnoUI.music .ar-notes svg{width:100%;height:83px;display:block;stroke:none;font:600 14px Barlow,Arial,sans-serif}
 #pnoUI .ar-f,#pnoUI .ar-acc{gap:6px}
 #pnoUI.music .ar-acc button,#pnoUI.music .ar-f button{flex:1;padding:0 3px;min-width:0;font-size:13px}
 #pnoUI.music .ar-acc button{font-size:12px;color:var(--sub);gap:4px}
 #pnoUI.music .ar-acc button[aria-pressed="true"]{background:#e6c77e15;border-color:#e6c77e70;color:var(--yellow)}
 #pnoUI.music .ar-f button[aria-pressed="true"]{background:var(--yellow);color:var(--ink)}
 #pnoUI .ar-alt{display:flex;gap:6px;align-items:center;justify-content:center;flex-wrap:wrap;font-size:12px;color:var(--sub)}
 #pnoUI .ar-alt:empty{display:none}
 #pnoUI.music .ar-alt button{font-size:12px;min-height:36px}
 #pnoUI .ar-steps .music-modes button{font-size:12px;min-height:32px}
 @media(hover:hover){#pnoUI.music button:not(:disabled):not([aria-pressed="true"]):not(.pl-play):hover{background-color:#ffffff14}}
 @media(max-width:390px),(max-height:540px){
  #pnoUI.music{padding:10px;gap:6px;bottom:calc(8px + env(safe-area-inset-bottom,0px))}
  #pnoUI.music .ar-st{padding:6px;font-size:10px}
  #pnoUI.music .ar-nm{font-size:13px}
  #pnoUI.music .ar-acc button>svg:first-child{display:none}
  #pnoUI.music .music-modes button{font-size:12px}
 }
 @media(max-width:359px),(min-width:620px) and (max-width:749px) and (max-height:660px){#pnoUI.music .ar-back span{display:none}#pnoUI.music button.ar-back{width:40px}}
 @media(max-height:625px){
  #pnoUI.music .ar-notes,#pnoUI.music .ar-notes svg{height:66px}
  #pnoUI.music .pl-song-list{bottom:0;max-height:min(85vh,330px)}
 }
 #pnoUI.music.music-side{width:min(47vw,364px);left:auto;right:calc(12px + env(safe-area-inset-right,0px));margin:0}
 #pnoUI.music.music-side .pl-song-list{left:auto;right:calc(100% + 10px);width:100%;bottom:0!important}
 #pnoUI.music.music-side .music-bg{transform-origin:100% 100%}
 @media(max-height:540px) and (min-width:620px){
  #pnoUI.music[data-view="piano"]{width:min(95vw,680px);display:none;grid-template-columns:minmax(0,1fr) 44%;align-items:center;column-gap:15px}
  #pnoUI.music.show[data-view="piano"]{display:grid}
  #pnoUI.music .pl-prog{grid-row:2;grid-column:1/-1;margin:0}
  #pnoUI.music .ar-steps .music-modes button{min-height:28px}
  #pnoUI.music .ar-notes,#pnoUI.music .ar-notes svg{height:60px}
 }
 @media(max-height:340px){
  #pnoUI.music .ar-notes,#pnoUI.music .ar-notes svg{height:50px}
  #pnoUI.music .ar-nm{font-size:12px}
  #pnoUI.music .ar-head{gap:4px}
  #pnoUI.music .ar-back span{display:none}
 }
 @media(max-height:425px) and (max-width:619px){
  #pnoUI.music{gap:4px;max-width:99vw;padding:7px}
  #pnoUI.music .ar-steps .music-modes button{min-height:26px}
  #pnoUI.music .ar-notes,#pnoUI.music .ar-notes svg{height:51px}
 }
 @media(prefers-reduced-motion:reduce){#pnoUI.music *,#pnoUI.music *:before{transition:none!important}}
 body.zen #pnoUI.music{opacity:0;pointer-events:none}
 `;document.head.appendChild(st);}
const PL_I={note:'<path d="M9 18V5l11-2v13"/><circle cx="6.5" cy="18" r="2.5"/><circle cx="17.5" cy="16" r="2.5"/>',
 play:'<path d="M8 4.5v15l12-7.5z"/>',pause:'<rect x="6" y="4.5" width="4.2" height="15" rx="1.2"/><rect x="13.8" y="4.5" width="4.2" height="15" rx="1.2"/>',stop:'<rect x="6" y="6" width="12" height="12" rx="2.2"/>',
 out:'<path d="M14 4h5v5"/><path d="M19 4l-8 8"/><path d="M18 14v4a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h4"/>',x:'<path d="M6 6l12 12M18 6L6 18"/>'};
const plSvg=k=>'<svg viewBox="0 0 24 24" aria-hidden="true">'+PL_I[k]+'</svg>';
function plTime(s){s=Math.max(0,Math.round(s||0));return Math.floor(s/60)+':'+String(s%60).padStart(2,'0');}
/* Reprodutor único. Mantemos os controles montados ao mudar o modo, a faixa ou o andamento. */
function musicReduced(){return window.matchMedia('(prefers-reduced-motion: reduce)').matches;}
function musicModes(attr,a,b,x,y){
 return '<div class="music-modes" role="group"><i class="music-pill" aria-hidden="true"></i><button type="button" data-'+attr+'="'+a+'">'+x+'</button><button type="button" data-'+attr+'="'+b+'">'+y+'</button></div>';
}
/* indicador do seletor: mola física (posição e velocidade guardadas), então uma troca no meio do movimento continua de onde o
   indicador está; estica na direção do movimento e comprime na altura conforme a velocidade, passa um pouco do destino e assenta.
   Só o fundo amarelo se deforma: textos e ícones ficam intactos. */
function musicSelect(row,right){
 const pill=row.firstElementChild;
 if(row.querySelector('[aria-pressed]')&&row.classList.contains('right')===right)return;
 const first=!row.querySelector('[aria-pressed]'),wasRight=row.classList.contains('right');
 row.classList.toggle('right',right);
 row.querySelectorAll('button').forEach((b,i)=>b.setAttribute('aria-pressed',String(i===Number(right))));
 const W=pill.offsetWidth,sp=pill.spring||(pill.spring={x:right?W:0,v:0,raf:0,t:0});
 pill.slide?.cancel();
 const goal=right?W:0;if(!sp.raf){sp.x=wasRight?W:0;sp.v=0;}if(!sp.raf&&!first&&W&&!musicReduced()){pill.style.transformOrigin='50% 50%';pill.style.transform='translateX('+sp.x.toFixed(2)+'px)';}
 if(first||!W||musicReduced()){cancelAnimationFrame(sp.raf);sp.raf=0;sp.x=goal;sp.v=0;pill.removeAttribute('style');return;}
 sp.goal=goal;if(sp.raf)return;sp.t=performance.now();
 const K=560,C=33,step=now=>{const dt=Math.min(.032,(now-sp.t)/1000);sp.t=now;
  const w=pill.offsetWidth||W,g=row.classList.contains('right')?w:0;sp.goal=g;
  for(let i=0;i<2;i++){const h=dt/2,a=-K*(sp.x-g)-C*sp.v;sp.v+=a*h;sp.x+=sp.v*h;}
  const q=Math.abs(sp.v)/Math.max(40,w),sx=1+Math.min(.2,q*.018),sy=1-Math.min(.12,q*.011),org=sp.v>0?'0% 50%':'100% 50%';
  pill.style.transformOrigin=org;pill.style.transform='translateX('+sp.x.toFixed(2)+'px) scale('+sx.toFixed(4)+','+sy.toFixed(4)+')';
  if(Math.abs(sp.x-g)<.25&&Math.abs(sp.v)<4){sp.x=g;sp.v=0;sp.raf=0;pill.removeAttribute('style');return;}
  sp.raf=requestAnimationFrame(step);};
 sp.raf=requestAnimationFrame(step);
}
function musicButton(action,icon,label){
 return '<button type="button" class="pl-'+icon+'" data-pl="'+action+'" aria-label="'+label+'" title="'+label+'">'+plSvg(icon)+'</button>';
}
function musicPlayer(kind,sel){
 return '<div class="music-line">'+musicButton('toggle','play','Tocar')+trkOptions(sel)+musicButton('exit','x','Sair')+'</div>'+
 '<div class="pl-prog">'+musicButton('stop','stop','Parar')+'<span class="pl-t0"></span><div class="pl-bar"><i></i></div><span class="pl-t1"></span></div>'+
 (kind==='piano'?musicModes('pm','listen','assist','Reproduzir músicas','Acompanhado'):arcoBowsRow());
}
function musicSide(){return matchMedia('(max-height:660px) and (min-width:620px)').matches;}
function musicFrame(){
 if(!trkLocked()||S.zen)return;
 const u=PNO.ui,side=u.dataset.view!=='piano'&&musicSide();
 u.classList.toggle('music-side',side);
 VO.tx=side?(innerWidth-u.offsetLeft)/2:0;
 VO.ty=side?0:(innerHeight-u.offsetTop)/2;
 if(STR.bow&&ARCO.frame)arcoFit();
 document.body.style.setProperty('--beat-x',(innerWidth/2-VO.tx)+'px');
 document.body.style.setProperty('--beat-y',Math.max(62,(innerHeight-2*VO.ty)*.33)+'px');
}
function musicPanel(kind,sel){
 const u=PNO.ui,bow=kind==='arco',fresh=u.dataset.view!==kind||!u.classList.contains('music');
 clearTimeout(PNO.uiT);
 const shown=u.classList.contains('show')&&u.classList.contains('music');
 const from=shown?u.firstElementChild.getBoundingClientRect():null;
 const before=from?Array.from(u.children,el=>[el,el.getBoundingClientRect().top]):[];
 u.classList.remove('inv');u.classList.add('music','show');u.dataset.view=kind;
 if(fresh){
  u.innerHTML='<div class="music-bg"></div>'+(bow?arcoPanel(sel):musicPlayer(kind,sel))+'<small class="music-error" role="status" hidden></small>';
 }else if(u.dataset.song!==sel){
  u.querySelector('.pl-song-picker').outerHTML=trkOptions(sel);
 }
 u.dataset.song=sel;
 u.querySelector('.music-error').hidden=true;
 if(bow)arcoControls();
 if(kind==='piano')musicSelect(u.querySelector('.music-modes'),!!PNO.assisted);
 const mine=MUS.song===sel&&(kind==='piano'?MUS.inst==='piano':MUS.inst!=='piano');
 const active=mine&&MUS.state!=='idle',play=u.querySelector('[data-pl="toggle"]');
 if(play){
  const loading=active&&MUS.state==='loading',playing=active&&MUS.state==='playing';
  const name=loading?'Parar':playing?'Pausar':'Tocar',icon=loading?'stop':playing?'pause':'play';
  if(play.dataset.icon!==icon){
   play.dataset.icon=icon;play.innerHTML=plSvg(icon);
   play.setAttribute('aria-label',name);play.title=name;
  }
  play.setAttribute('aria-busy',String(loading));
  u.querySelector('[data-pl="stop"]').disabled=!active;
 }
 if(!bow){
  const keep=active&&!MUS.assist;
  const x=u.querySelector('.pl-x');
  x.dataset.pl=keep?'exitk':'exit';
  x.setAttribute('aria-label',keep?'Sair (a música continua)':'Sair');x.title=x.getAttribute('aria-label');
 }
 trkPlayerProg();musicFrame();
 // A moldura muda de tamanho sem distorcer o texto ou deslocar a área de toque.
 if(!u.animate||musicReduced())return;
 const to=u.getBoundingClientRect();
 if(!from){
  u.animate([{opacity:0,transform:'translateY(10px)'},{opacity:1,transform:'none'}],{duration:240,easing:'ease-out'});
 }else if(fresh||from.height!==to.height||from.width!==to.width){
  const ease={duration:410,easing:'cubic-bezier(.23,.95,.32,1.13)'};
  const bg=u.firstElementChild;
  bg.resizeMotion?.cancel();
  const sx=from.width/to.width,sy=from.height/to.height;
  const scale=(x,y)=>'scale('+x+','+y+')';
  const bounce=Math.max(-.035,Math.min(.035,(1-sy)*.11));
  bg.resizeMotion=bg.animate([
   {transform:scale(sx,sy),easing:'cubic-bezier(.25,.68,.3,1)'},
   {offset:.59,transform:scale(.991,1+bounce),easing:'ease-in-out'},
   {offset:.83,transform:scale(1.004,1-bounce*.32),easing:'ease-out'},
   {transform:scale(1,1)}
  ],{duration:445});
  for(const el of Array.from(u.children).slice(1)){
   if(!el.offsetHeight)continue;
   const prev=before.find(([node])=>node===el);
   const dy=prev&&prev[1]?prev[1]-el.getBoundingClientRect().top:7;
   el.moveAnimation?.cancel();
   if(dy&&!el.querySelector('[aria-expanded="true"]')){
    el.moveAnimation=el.animate([{transform:'translateY('+dy+'px)',opacity:prev&&prev[1]?1:0},{transform:'none',opacity:1}],ease);
   }
  }
 }
}
function trkPlayerProg(){
 const u=PNO.ui;
 if(!u||!trkLocked()||!u.classList.contains('music'))return;
 const b=u.querySelector('.pl-bar i');if(!b)return;
 const active=MUS.song===u.dataset.song&&(S.pianoLock?MUS.inst==='piano':MUS.inst!=='piano')&&MUS.dur;
 const time=active?Math.min(MUS.dur,trkNow()):0;
 b.style.width=(active?100*time/MUS.dur:0).toFixed(2)+'%';
 const t0=u.querySelector('.pl-t0'),t1=u.querySelector('.pl-t1');
 const elapsed=plTime(time),total=active?plTime(MUS.dur):'–:––';
 if(t0.textContent!==elapsed)t0.textContent=elapsed;
 if(t1.textContent!==total)t1.textContent=total;
}
setTimeout(()=>{const u=PNO.ui;if(!u)return;
 u.addEventListener('click',e=>{const b=e.target.closest('[data-pl]');if(!b||b.tagName==='SELECT'||b.disabled)return;const k=b.dataset.pl;
  if(k==='menu-song'){const p=b.closest('.pl-song-picker');trkMenuOpen(p,b.getAttribute('aria-expanded')!=='true',e.detail===0);return;}
  if(k==='pick-song'){const p=b.closest('.pl-song-picker');trkMenuOpen(p,false,false);trkPickSong(b.dataset.song);if(e.detail===0)u.querySelector('.pl-song-toggle')?.focus({preventScroll:true});return;}
  trkMenuOpen(u.querySelector('.pl-song-picker'),false,false);
  if(S.pianoLock){if(k==='toggle'){if(MUS.inst==='piano'&&MUS.state==='loading'){trkStop();}else if(MUS.inst==='piano'&&MUS.state==='playing')pianoSongPause();else pianoSongPlay();}else if(k==='stop'){pianoSongStop();pianoUI('lock');}else if(k==='exit')pianoExit();else if(k==='exitk'){trkRestoreGain();pianoExit(false,true);trkUI();}}
  else if(S.strLock&&STR.bow){
   if(k==='exit')strExit();
   else if(k==='toggle'&&ARCO.mode==='ritmo')arcoPlay();
   else if(k==='stop'){trkStop();ARCO.ix=0;arcoUIupd();}
  }else if(S.strLock){if(k==='toggle'){if(MUS.inst!=='piano'&&MUS.state==='loading'){trkStop();}else if(MUS.inst!=='piano'&&MUS.state==='playing')trkPause();else strPlay();}else if(k==='stop'){if(MUS.inst!=='piano')trkStop();strUI();}else if(k==='exit')strExit();else if(k==='exitk'){trkRestoreGain();strExit(false,true);}}});
 u.addEventListener('keydown',e=>{const p=e.target.closest('.pl-song-picker');if(!p)return;const list=p.querySelector('.pl-song-list');if(e.key==='Escape'&&!list.hidden){e.preventDefault();e.stopPropagation();trkMenuOpen(p,false,true);return;}if(!['ArrowDown','ArrowUp','Home','End'].includes(e.key))return;e.preventDefault();if(list.hidden){trkMenuOpen(p,true,true);return;}const a=Array.from(list.querySelectorAll('button')),i=a.indexOf(document.activeElement);const n=e.key==='Home'?0:e.key==='End'?a.length-1:e.key==='ArrowDown'?Math.min(a.length-1,i+1):Math.max(0,i-1);a[n]?.focus();});
 document.addEventListener('pointerdown',e=>{
  const p=u.querySelector('.pl-song-picker');
  if(!p||p.contains(e.target)||!p.querySelector('[aria-expanded="true"]'))return;
  trkMenuOpen(p,false,false);
  if(e.target===cv&&S.pianoLock)e.stopPropagation();
 },true);
 u.addEventListener('focusout',e=>{const p=e.target.closest('.pl-song-picker');if(p&&e.relatedTarget&&!p.contains(e.relatedTarget))trkMenuOpen(p,false,false);});
},0);
