
/* ===== MÓDULO 3e - música: motor compartilhado (piano e cordas), síntese de cordas, arranjo e mini player =====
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
  if(MUS.state==='playing'){MUS.hold=AC.currentTime-MUS.t0;MUS.pos=trkNow();MUS.state='paused';MUS.token++;clearTimeout(MUS.tm);MUS.tm=0;}
  MUS.dismissed=true;clearTimeout(MUS.dismissTimer);
  if(AC&&MUS.bus){const p=MUS.bus.gain,t=AC.currentTime;if(typeof p.cancelAndHoldAtTime==='function')p.cancelAndHoldAtTime(t);else{const v=p.value;p.cancelScheduledValues(t);p.setValueAtTime(v,t);}p.linearRampToValueAtTime(0,t+.38);}
  const tok=MUS.token;MUS.dismissTimer=setTimeout(()=>{if(MUS.dismissed&&tok===MUS.token)trkSilence();},420);
 }}
 if(S.pianoLock)pianoExit(false,true);else if(S.strLock)strExit(false,true);musOpen(false);}
function trkNow(){return AC&&MUS.state==='playing'?Math.max(0,AC.currentTime-MUS.t0):MUS.pos;}
function trkSongName(id){const s=PSONGS.find(q=>q.id===id);return s?s.name:'';}
/* eventos da partitura: [ms, nota MIDI] - os mesmos dados do piano (arquivos MIDI e excertos), sem duplicar o repertório */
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
 if(inst==='violino'||inst==='rab3')return [['v1',line(top,55,91,70,2400)]];
 /* sanfona: melodia e baixo; junto do violino, a voz do meio (ou a melodia uma oitava abaixo, se a música for de uma voz só) */
 if(inst==='sf3'||inst==='duo3'){const lo=['sb',line(low,41,60,180,1500)];if(inst==='sf3')return [['sf',line(top,60,88,70,1800)],lo];const m=line(mid,57,76,170,1600);return [['v1',line(top,55,91,70,2400)],['sf',m.length>12?m:line(q=>{const t=top(q);return t==null?null:t-12;},55,74,170,1200)],lo];}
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
async function strPrepare(list){const keys=new Map();for(const e of list){if(e[3][0]==='s')continue;const inst=strInst(e[3]),root=strRoot(inst,e[1]);keys.set(inst+':'+root,[inst,root]);}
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
 MUS.state='idle';MUS.oculto=0;MUS.pos=0;MUS.hold=null;MUS.ix=0;MUS.ev=[];MUS.song=null;MUS.dur=0;trkUI();
}
function trkPause(){
 if(MUS.state!=='playing')return;
 // Conservar também a antecipação da primeira nota, antes do zero.
 MUS.hold=AC.currentTime-MUS.t0;MUS.pos=trkNow();MUS.state='paused';MUS.token++;
 clearTimeout(MUS.tm);MUS.tm=0;trkSilence();trkUI();
}
function trkResume(){
 if(MUS.state!=='paused'||!trkBus())return;QT.mini?qtStop():qtPause();
 trkRestoreGain();MUS.state='playing';
 const pos=MUS.hold??MUS.pos;
 MUS.t0=AC.currentTime-pos+.06;
 MUS.ix=MUS.ev.findIndex(e=>e[0]/1000>=pos);if(MUS.ix<0)MUS.ix=MUS.ev.length;
 const token=++MUS.token;
 trkTick(token);trkUI();
}
/* avança ou volta na faixa: o áudio, as teclas e os arcos leem o mesmo relógio (MUS.t0), então seguem juntos */
/* salto com fusão: o que soa vai sumindo na saída antiga enquanto a música entra, já no ponto s, por uma saída nova */
function trkFunde(s,d){if(MUS.state!=='playing'||!AC||!MUS.bus){trkSeek(s);return;}const a=MUS.bus,t=AC.currentTime,n=AC.createGain();a.gain.cancelScheduledValues(t);a.gain.setValueAtTime(a.gain.value,t);a.gain.linearRampToValueAtTime(0,t+d);setTimeout(()=>{try{a.disconnect();}catch(_){}},d*1000+400);n.gain.value=0;n.gain.setValueAtTime(0,t);n.gain.linearRampToValueAtTime(MUS.vol,t+d*.8);n.connect(bus());MUS.bus=n;MUS.voices=[];PNO.voices=PNO.voices.filter(v=>!v.mus);trkSeek(s);}
function trkSeek(s){if(MUS.state!=='playing'&&MUS.state!=='paused')return;s=Math.max(0,Math.min(MUS.dur-.05,s));MUS.token++;clearTimeout(MUS.tm);trkSilence();MUS.pos=s;MUS.hold=s;MUS.ix=MUS.ev.findIndex(e=>e[0]/1000>=s-.002);if(MUS.ix<0)MUS.ix=MUS.ev.length;if(MUS.state==='playing'){MUS.t0=AC.currentTime-s+.06;trkTick(MUS.token);}if(MUS.prog)MUS.prog();}
/* outra faixa do mesmo repertório, no mesmo instrumento. Voltar no meio da música recomeça a atual */
function trkStep(d){if(MUS.state==='idle'||MUS.state==='loading')return;if(d<0&&trkNow()>3){trkSeek(0);return;}const n=PSONGS.length,i=PSONGS.findIndex(s=>s.id===MUS.song),id=PSONGS[(i+d+n)%n].id,k=MUS.inst;if(k==='piano')PNO.songId=id;else if(FKI[k])FK.song=id;else STR.songId=id;trkPlay(id,k,{grp:MUS.grp});}
async function trkPlay(id,inst,opt){opt=opt||{};if(!S.snd){trkMusicError('sound');return;}const busN=trkBus();if(!busN){trkMusicError('audio');return;}if(!opt.cena)dpPara();QT.mini?qtStop():qtPause();const unlock=AC.state==='running'?Promise.resolve():AC.resume().catch(()=>{});trkStop();const tok=MUS.token;MUS.state='loading';MUS.song=id;MUS.inst=inst;MUS.grp=opt.grp||null;MUS.name=trkSongName(id);trkUI();
 let ev=null;try{ev=await trkEvents(id);}catch(e){console.warn('Partitura indisponível',e);}if(tok!==MUS.token)return;if(!ev){trkStop();trkMusicError('score');return;}await unlock;if(tok!==MUS.token)return;if(AC.state!=='running'){trkStop();trkMusicError('audio');return;}
 /* piano: eventos como estão; cordas: notas com duração por linha, juntas numa lista [s, nota, duração, papel] */
 let list;if(inst==='piano')list=ev.map(e=>[e[0],e[1],0,'p']);else{list=[];trkArrange(ev,inst).forEach(([role,l])=>l.forEach(n=>list.push([n[0],n[1],n[2],role,n[3]])));list.sort((a,b)=>a[0]-b[0]);}
 if(inst!=='piano'){try{await strPrepare(list);}catch(e){console.warn('Amostras de cordas indisponíveis',e);}if(tok!==MUS.token)return;}
 if(!list.length){trkStop();trkMusicError('score');return;}MUS.dur=list.reduce((end,e)=>Math.max(end,e[0]+(inst==='piano'?1200:e[2])),0)/1000;
 /* opt.from (ms): começa no meio da música, quando a execução com o arco passa para o automático */
 const from=Math.max(0,opt.from||0);MUS.ev=list;MUS.ix=0;if(from){MUS.ix=list.findIndex(e=>e[0]>=from-1);if(MUS.ix<0)MUS.ix=list.length;}
 MUS.pos=from/1000;MUS.state='playing';const lead=from?.3:(inst==='cordas'&&S.strLock?.97:.12);
 MUS.t0=AC.currentTime+lead-from/1000;
 trkTick(++MUS.token);trkUI();
}
// A mesma saída de áudio e animação para as entradas do visitante e para as automáticas.
function trkSound(e,at,tok){
 const delay=Math.max(0,(at-AC.currentTime)*1000);
 if(e[3]==='p'){
  pianoNote(e[1],at,MUS.bus,1);if(typeof mpnKey==='function')mpnKey(e[1],delay);
  const g=MUS.grp;
  if(g&&g.parent&&trkVisible(g)){
   const k=pianoFind(g,e[1]);
   if(k)setTimeout(()=>{if(tok===MUS.token)pianoHit(k[0],k[1],true,true);},delay);
  }
 }else if(!MUS.mute?.has(e[3])){
  const late=Math.max(0,at-MUS.t0-e[0]/1000);
  (e[3][0]==='s'?sfNote:strNote)(e[3],e[1],at,Math.max(.065,e[2]/1000-late),MUS.bus,e[4]);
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
  transition:height .38s cubic-bezier(.3,.7,.3,1),margin-top .38s cubic-bezier(.3,.7,.3,1),opacity .28s ease .08s,transform .42s cubic-bezier(.25,.8,.3,1) .06s}
 #musMini.show{height:40px;margin-top:0;opacity:1;transform:none;pointer-events:auto}
 #musMini .mb{position:relative;width:40px;height:40px;border-radius:50%;padding:0;cursor:pointer;display:flex;align-items:center;justify-content:center;
  background:radial-gradient(circle at 35% 30%,#6b4128 0%,#3d2214 62%,#26140b 100%);color:#f6e6cc;border:1px solid #c08a52;
  box-shadow:inset 0 1px 0 rgba(255,230,190,.25),0 2px 6px rgba(0,0,0,.35);transition:transform .2s cubic-bezier(.25,.8,.3,1)}
 #musMini .mb:hover{transform:scale(1.07)}#musMini .mb:active{transform:scale(.94)}
 #musMini .mb canvas{width:46px;height:46px;flex:none;margin:-4px;pointer-events:none}
 #musMini .ml{position:absolute;right:47px;top:4px;height:32px;box-sizing:border-box;display:flex;align-items:center;gap:2px;padding:0 1px 0 11px;border-radius:16px;overflow:hidden;background:rgba(10,17,32,.88);border:1px solid rgba(192,138,82,.65);color:#f0dfb2;font:500 12.5px "IBM Plex Mono",monospace;white-space:nowrap}
 #musMini .ml i{position:absolute;left:11px;right:11px;bottom:3px;height:2px;border-radius:1px;background:rgba(240,223,178,.2);overflow:hidden}#musMini .ml i b{display:block;height:100%;width:100%;background:#d9a95c;transform-origin:0 50%;transform:scaleX(0)}
 #musMini .ml button{position:relative;width:30px;height:30px;padding:0;border:0;background:none;color:inherit;cursor:pointer;display:flex;align-items:center;justify-content:center}#musMini .ml button::after{content:"";position:absolute;inset:-6px -6px -6px 0}#musMini .ml button svg{width:14px;height:14px;fill:none;stroke:currentColor;stroke-width:2;stroke-linecap:round}
 @media(min-width:900px){#musMini .ml{right:auto;left:47px}}
 #musPanel{position:fixed;z-index:60;left:50%;bottom:calc(118px + env(safe-area-inset-bottom,0px));width:min(94vw,420px);padding:10px 14px 11px;border-radius:28px;display:grid;grid-template-columns:minmax(0,1fr);grid-template-areas:'hd' 'bar' 'row';
  background:rgba(10,17,32,.95);border:1px solid rgba(201,162,74,.55);box-shadow:0 6px 24px rgba(0,0,0,.45);color:#efe6cc;font-family:Barlow,Arial,sans-serif;
  opacity:0;transform:translate(-50%,14px) scale(.97);transform-origin:center bottom;pointer-events:none;transition:opacity .2s ease,transform .25s cubic-bezier(.25,.8,.3,1)}
 #musPanel.open{opacity:1;transform:translate(-50%,0);pointer-events:auto}
 #musPanel .hd{grid-area:hd}#musPanel .row{grid-area:row}
 #musPanel .hd{display:flex;align-items:baseline;gap:8px;min-width:0;padding:0 4px}
 #musPanel .mt{flex:1;min-width:0;font:600 13.5px Barlow,Arial,sans-serif;color:#f4ecd6;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
 #musPanel .mi{flex:none;font-size:11.5px;color:#b9c3d0}
 #musPanel .bar,#pnoUI.music .pl-bar{position:relative;height:26px;margin:0;background:none;border-radius:6px;overflow:visible;cursor:pointer;touch-action:none}#musPanel .bar::before,#pnoUI.music .pl-bar::before{content:"";position:absolute;left:0;right:0;top:11px;height:4px;border-radius:2px;background:rgba(255,255,255,.16)}#musPanel .bar i,#pnoUI.music .pl-bar i{position:relative;display:block;top:11px;height:4px;width:0;border-radius:2px;background:#e6c77e}#musPanel .bar i::after,#pnoUI.music .pl-bar i::after{content:"";position:absolute;right:-6px;top:-4px;width:12px;height:12px;border-radius:50%;background:#f3dca0;box-shadow:0 1px 3px rgba(0,0,0,.5)}#musPanel .bar.dg i,#pnoUI.music .pl-bar.dg i{width:var(--d)!important}#musPanel .bar:focus-visible,#pnoUI.music .pl-bar:focus-visible{outline:2px solid #f6e6b8;outline-offset:1px}#musPanel [data-d],#pnoUI.music [data-d]{font-size:0!important}#musPanel [data-d]::after,#pnoUI.music [data-d]::after{content:attr(data-d);font-size:11px}#musPanel .qt{display:none!important}
 #musPanel .row{display:flex;gap:7px;align-items:center}
 #musPanel .row button{flex:none;width:34px;height:34px;border-radius:50%;border:1px solid rgba(255,255,255,.18);background:rgba(255,255,255,.08);color:#efe6cc;cursor:pointer;display:flex;align-items:center;justify-content:center;padding:0}
 #musPanel .row button svg{width:14px;height:14px;fill:currentColor}
 #musPanel .row button.st{order:5}#musPanel .row button.st svg{fill:none;stroke:currentColor;stroke-width:2.2;stroke-linecap:round}
 #musPanel .row button.pp{width:38px;height:38px;border:0;color:#1a1206;background:#e6c77e}
 #musPanel .row button.pp svg{width:16px;height:16px}
 #musPanel .row button.back svg{fill:none;stroke:currentColor;stroke-width:2;stroke-linecap:round;stroke-linejoin:round;width:16px;height:16px}
 #musPanel .vol{flex:1;display:flex;align-items:center;gap:5px;min-width:60px;color:#b9c3d0}
 #musPanel .vol svg{flex:none;width:15px;height:15px;fill:none;stroke:currentColor;stroke-width:1.9;stroke-linecap:round;stroke-linejoin:round}
 #musPanel input[type=range]{flex:1;min-width:0;width:100%;margin:0;accent-color:#e6c77e}
 #musPanel .prog{grid-area:bar;display:flex;align-items:center;gap:8px;margin:6px 4px 8px;font:500 11px "IBM Plex Mono",monospace;color:#9fb0c3}#musPanel .prog .bar{flex:1;margin:0}
 /* no celular a coluna de botões fica à direita: o painel usa só o espaço livre */@media(max-width:560px){#musPanel{left:12px;right:70px;width:auto;transform:translate(0,14px)}#musPanel.open{transform:none}#musPanel .row{gap:6px}#musPanel .vol{min-width:44px}}
 body.zen #musPanel{display:none}body.zen #musMini{opacity:0!important;pointer-events:none!important}`;document.head.appendChild(st);
 const el=document.createElement('div');el.id='musMini';el.innerHTML=`<button type="button" class="mb" data-m="tog" title="Música tocando" aria-label="Música tocando: abrir controles"><canvas width="138" height="138" aria-hidden="true"></canvas></button><div class="ml"><span class="mr">-0:00</span><button type="button" data-m="stop" title="Parar a música" aria-label="Parar a música"><svg viewBox="0 0 24 24"><path d="M6 6l12 12M18 6L6 18"/></svg></button><i><b></b></i></div>
 <div class="mp" role="dialog" aria-label="Música em reprodução"><div class="hd"><div class="mt"></div><div class="mi"></div></div><div class="prog"><span class="t0">0:00</span><div class="bar"><i></i></div><span class="t1">--:--</span></div>
 <div class="row"><button type="button" class="sk" data-m="prev" title="Música anterior" aria-label="Música anterior"><svg viewBox="0 0 24 24"><path d="M19 5v14L8.5 12zM5 5h2.4v14H5z"/></svg></button><button type="button" class="pp" data-m="pp" aria-label="Pausar ou continuar"></button><button type="button" class="sk" data-m="next" title="Próxima música" aria-label="Próxima música"><svg viewBox="0 0 24 24"><path d="M5 5v14l10.5-7zM16.6 5H19v14h-2.4z"/></svg></button><button type="button" class="st" data-m="stop" title="Encerrar a música" aria-label="Encerrar a música"><svg viewBox="0 0 24 24"><path d="M6 6l12 12M18 6L6 18"/></svg></button>
 <button type="button" class="back" data-m="back" title="Voltar ao instrumento" aria-label="Voltar ao instrumento"><svg viewBox="0 0 24 24"><path d="M9 14L4 9l5-5"/><path d="M4 9h10a6 6 0 0 1 0 12h-3"/></svg></button>
 <label class="vol" title="Volume da música"><svg viewBox="0 0 24 24"><path d="M11 5L6 9H3v6h3l5 4z"/><path d="M15.5 8.5a5 5 0 0 1 0 7"/><path d="M18.5 5.5a9 9 0 0 1 0 13"/></svg><input type="range" min="0" max="100" data-m="vol" aria-label="Volume da música"></label></div></div>`;
 const side=document.getElementById('side'),tk=document.getElementById('tkW');if(side){if(tk&&tk.parentNode===side)tk.after(el);else side.prepend(el);}else document.body.appendChild(el);
 const pn=el.querySelector('.mp');pn.id='musPanel';document.body.appendChild(pn);MUS.pn=pn;MUS.el=el;const ln=el.querySelector('.ml b'),rs=el.querySelector('.mr');/* tempo restante e linha de progresso */MUS.line=(p,left)=>{ln.style.transform='scaleX('+p.toFixed(4)+')';const s=left===null?'--:--':'-'+plTime(left);if(rs.textContent!==s)rs.textContent=s;musViolin();};
 [el,pn].forEach(n=>n.addEventListener('pointerdown',e=>e.stopPropagation()));
 window.addEventListener('pointerdown',()=>musOpen(false));
 
 const clk=e=>{const b=e.target.closest('[data-m]');if(!b)return;e.stopPropagation();const k=b.dataset.m;
  if(k==='tog')musOpen(!el.classList.contains('open'));else if(k==='pp'){if(qtMini()){if(QT.state==='pause')qtPlay();else qtPause();}else if(MUS.state==='playing')trkPause();else if(MUS.state==='paused')trkResume();}
  else if(k==='prev')trkStep(-1);else if(k==='next')trkStep(1);else if(k==='stop'){if(qtMini())qtStop();else trkStop();}else if(k==='back'){if(qtMini())qtBack();else{musOpen(false);trkBack();}}};el.addEventListener('click',clk);pn.addEventListener('click',clk);
 pn.querySelector('[data-m="vol"]').addEventListener('input',e=>trkSetVol(e.target.value/100));
 MUS.prog=()=>{trkPlayerProg();const p=MUS.dur?Math.min(1,trkNow()/MUS.dur):0;if(MUS.state!=='idle')MUS.line(p,MUS.dur?Math.max(0,MUS.dur-trkNow()):null);pn.querySelector('.bar i').style.width=(p*100).toFixed(1)+'%';pn.querySelector('.t0').textContent=plTime(MUS.state!=='idle'?trkNow():0);pn.querySelector('.t1').textContent=MUS.dur?'-'+plTime(Math.max(0,MUS.dur-(MUS.state!=='idle'?trkNow():0))):'--:--';};}
/* barra de progresso que se clica e se arrasta; durante o arraste só o desenho anda, e o som salta ao soltar. inf(): [posição, duração] */
function musBar(bar,inf,go,t0,t1){if(!bar||bar.dataset.sk)return;bar.dataset.sk='1';bar.tabIndex=0;bar.setAttribute('role','slider');bar.setAttribute('aria-label','Progresso da música');bar.setAttribute('aria-valuemin','0');bar.setAttribute('aria-valuemax','100');let on=false,p=0;
 const at=e=>{const r=bar.getBoundingClientRect(),d=inf()[1];p=Math.max(0,Math.min(1,(e.clientX-r.left)/r.width));bar.style.setProperty('--d',(p*100).toFixed(1)+'%');t0.dataset.d=plTime(p*d);if(t1)t1.dataset.d='-'+plTime(d-p*d);},end=()=>{on=false;bar.classList.remove('dg');delete t0.dataset.d;if(t1)delete t1.dataset.d;};
 bar.addEventListener('pointerdown',e=>{if(!inf()[1])return;e.preventDefault();e.stopPropagation();on=true;bar.classList.add('dg');try{bar.setPointerCapture(e.pointerId);}catch(_){}at(e);});bar.addEventListener('pointermove',e=>{if(on)at(e);});bar.addEventListener('pointerup',e=>{if(!on)return;at(e);end();go(p*inf()[1]);});bar.addEventListener('pointercancel',end);
 bar.addEventListener('keydown',e=>{const s={ArrowRight:5,ArrowUp:5,ArrowLeft:-5,ArrowDown:-5}[e.key],q=inf();if(!s||!q[1])return;e.preventDefault();e.stopPropagation();go(Math.max(0,q[0]+s));});}
/* piano do mostrador: um pianinho de armário 3D fotografado duas vezes, com as teclas soltas e com as teclas no fundo. A cada nota aparece, só naquela tecla, a foto de
   baixo. As 14 teclas brancas resumem as 88 do teclado, do grave ao agudo */
const MPN={n:14,up:null,dn:null,q:[],t:[],a:0,b:1};
function mpnKey(m,delay){if(!MUS.el||!MUS.el.classList.contains('show'))return;const i=Math.max(0,Math.min(MPN.n-1,Math.floor((m-36)/54*MPN.n)));setTimeout(()=>{MPN.t[i]=performance.now()+190;musViolin();},delay);}
function mpnShoot(){const z=MVI.s*2,sc=new T.Scene(),c=new T.OrthographicCamera(-.98,.98,.98,-.98,.01,12);c.position.set(1.15,2.35,3.6);c.lookAt(0,.62,.05);const W=1.5,K=MPN.n,kw=1.24/K,wd=0x6b3f22,lt=0x8a5630,br=0xd9ab57,L=[[fnB(W,1.24,.36),wd,0,.66,-.14],[fnB(W+.08,.05,.44),lt,0,1.3,-.13],[fnB(W+.03,.09,.4),lt,0,.045,-.13],[fnB(1.24,.36,.02),lt,0,1.04,.045],[fnB(1.1,.4,.02),lt,0,.36,.045],[fnB(1.3,.07,.36),wd,0,.66,.2],[fnB(1.3,.03,.03),lt,0,.7,.375],[fnB(.5,.3,.012),0xf6efdc,0,1.02,.1,-.16],[fnB(.012,.28,.016),0x8a7a5a,0,1.02,.106,-.16],[fnB(.6,.03,.07),lt,0,.865,.085]];
 [-1,1].forEach(s=>{L.push([fnB(.1,.2,.42),wd,s*.7,.72,.19],[fnC(.045,.03,.6,14),lt,s*.69,.32,.32],[fnC(.055,.055,.05,14),br,s*.69,.03,.32]);[0,1].forEach(i=>L.push([fnC(.014,.014,.09,10),br,s*.6,1.0+i*.0,.09,PI/2]));L.push([fnC(.022,.03,.11,12),0xfaf3df,s*.6,1.06,.13],[new T.SphereGeometry(.03,12,10),0xffd98a,s*.6,1.14,.13]);});[-.1,0,.1].forEach(x=>L.push([fnB(.045,.025,.13),br,x,.09,.13]));
 const bd=new T.Mesh(fnMerge(L),new T.MeshStandardMaterial({vertexColors:true,roughness:.5})),wh=[];sc.add(bd);for(let i=0;i<K;i++){const o=new T.Mesh(fnB(kw*.9,.05,.24),new T.MeshStandardMaterial({color:0xfdf8ea,roughness:.4}));o.position.set(-.62+(i+.5)*kw,.735,.25);wh.push(o);sc.add(o);}for(let i=0;i<K-1;i++)if(![2,6].includes(i%7)){const o=new T.Mesh(fnB(kw*.5,.055,.14),new T.MeshStandardMaterial({color:0x15110d,roughness:.35}));o.position.set(-.62+(i+1)*kw,.775,.2);sc.add(o);}
 sc.add(new T.HemisphereLight(0xfff0dc,0x6a4a34,1.1));const d=new T.DirectionalLight(0xffe6c4,1.4);d.position.set(-1.6,2.6,2.8);sc.add(d);c.updateMatrixWorld();c.updateProjectionMatrix();const S2=MVI.s,P=(x,y,z_)=>{const v=new T.Vector3(x,y,z_).project(c);return[(v.x+1)/2*S2,(1-v.y)/2*S2];};
 MPN.q=wh.map((o,i)=>{const a=o.position.x-kw/2,b=a+kw;return[P(a,.77,.125),P(b,.77,.125),P(b,.77,.375),P(b,.66,.375),P(a,.66,.375),P(a,.77,.375)];});
 const rt=new T.WebGLRenderTarget(z,z),px=new Uint8Array(z*z*4);rt.texture.encoding=R.outputEncoding;const ba=RMB.a.slice(),bb=RMB.b.slice(),t0=R.getRenderTarget(),cc=R.getClearColor(new T.Color()).clone(),ca=R.getClearAlpha(),sm=R.shadowMap.autoUpdate;RMB.b.fill(0);R.shadowMap.autoUpdate=false;R.setRenderTarget(rt);R.setClearColor(0,0);
 const ft=()=>{R.clear();R.render(sc,c);R.readRenderTargetPixels(rt,0,0,z,z,px);const a=document.createElement('canvas'),o=document.createElement('canvas');a.width=a.height=z;o.width=o.height=S2;const q=a.getContext('2d'),im=q.createImageData(z,z);for(let y=0;y<z;y++)im.data.set(px.subarray((z-1-y)*z*4,(z-y)*z*4),y*z*4);q.putImageData(im,0,0);const x=o.getContext('2d');x.imageSmoothingQuality='high';x.drawImage(a,0,0,S2,S2);return o;};
 MPN.up=ft();wh.forEach(o=>{o.position.y-=.045;o.material.color.set(0xe2cf9e);});MPN.dn=ft();R.setRenderTarget(t0);R.setClearColor(cc,ca);R.shadowMap.autoUpdate=sm;RMB.a.set(ba);RMB.b.set(bb);rt.dispose();sc.traverse(m=>{if(m.geometry)m.geometry.dispose();if(m.material)m.material.dispose();});}
function mpnDraw(x,s,t){if(!MPN.up){try{mpnShoot();}catch(e){console.warn(e);MPN.up=MPN.dn=document.createElement('canvas');}}let k='';for(let i=0;i<MPN.n;i++)k+=MPN.t[i]>t?1:0;if(k===MPN.k)return;MPN.k=k;x.globalAlpha=1;x.clearRect(0,0,s,s);if(!MPN.up.width)return;x.drawImage(MPN.up,0,0);for(let i=0;i<MPN.n;i++)if(MPN.t[i]>t){x.save();x.beginPath();MPN.q[i].forEach((p,j)=>j?x.lineTo(p[0],p[1]):x.moveTo(p[0],p[1]));x.clip();x.clearRect(0,0,s,s);x.drawImage(MPN.dn,0,0);x.restore();}}
/* violino da casa: o mesmo modelo 3D da sala de recepção, com o arco sobre as cordas, fotografado uma única vez em 24 posições de um vaivém.
   Tocando, o arco desliza e o instrumento balança; em pausa, o movimento desacelera até parar. Nenhum modelo extra é desenhado por quadro. */
const MVI={n:24,s:138,sh:null,u:0,v:0,on:false,t:0};
function musViolinShoot(){const n=MVI.n,z=MVI.s*2,sc=new T.Scene(),c=new T.OrthographicCamera(-.345,.345,.345,-.345,.01,4);c.position.set(0,0,2);
 const v=strInstrument({kL:1,kW:1,rib:.031,arch:.0155,neck:.13,fb:.27,chin:true,bridgeH:.033}),b=strBow(.75),br=v.userData.br,w=G(),h=G();v.position.y=-(v.userData.len[0]+v.userData.len[1])/2;const y0=v.position.y;h.add(v,b);w.add(h);sc.add(w);
 sc.add(new T.HemisphereLight(0xfff0dc,0x6a4a34,1.05));const d=new T.DirectionalLight(0xffe6c4,1.5);d.position.set(-1.2,1.6,2.2);sc.add(d);
 const rt=new T.WebGLRenderTarget(z,z),px=new Uint8Array(z*z*4),a=document.createElement('canvas'),o=document.createElement('canvas');rt.texture.encoding=R.outputEncoding;a.width=a.height=z;o.width=MVI.s*n;o.height=MVI.s;const q=a.getContext('2d'),O=o.getContext('2d'),im=q.createImageData(z,z);O.imageSmoothingQuality='high';
 const ba=RMB.a.slice(),bb=RMB.b.slice(),t0=R.getRenderTarget(),cc=R.getClearColor(new T.Color()).clone(),ca=R.getClearAlpha(),sm=R.shadowMap.autoUpdate;RMB.b.fill(0);R.shadowMap.autoUpdate=false;R.setRenderTarget(rt);R.setClearColor(0x000000,0);
 for(let i=0;i<n;i++){const s=Math.sin(i/n*2*PI),k=Math.cos(i/n*2*PI);w.rotation.set(-.12,.3+.13*s,-.62+.075*k);b.position.set(-.375-.2*s,y0+br.y+.035,br.z+.006);b.rotation.set(0,0,.05*k);R.clear();R.render(sc,c);R.readRenderTargetPixels(rt,0,0,z,z,px);
  for(let y=0;y<z;y++)im.data.set(px.subarray((z-1-y)*z*4,(z-y)*z*4),y*z*4);q.putImageData(im,0,0);O.drawImage(a,i*MVI.s,0,MVI.s,MVI.s);}
 R.setRenderTarget(t0);R.setClearColor(cc,ca);R.shadowMap.autoUpdate=sm;RMB.a.set(ba);RMB.b.set(bb);rt.dispose();v.traverse(m=>{if(m.geometry)m.geometry.dispose();});b.traverse(m=>{if(m.geometry)m.geometry.dispose();});MVI.sh=o;}
function musViolin(){if(MVI.on||!MUS.el)return;MVI.on=true;MVI.t=performance.now();const x=MUS.el.querySelector('canvas').getContext('2d'),s=MVI.s;let last=-1;
 const f=t=>{const vis=MUS.el.classList.contains('show');if(!vis&&MVI.v<.01){MVI.on=false;MVI.v=0;MPN.k='';return;}/* no piano, o pianinho toma o lugar do violino */if(MUS.inst==='piano'&&MUS.state!=='idle'){last=-1;MVI.t=t;MVI.v=0;mpnDraw(x,s,t);if(!vis||MUS.state==='paused'&&!MPN.t.some(q=>q>t)){MVI.on=false;return;}requestAnimationFrame(f);return;}MPN.k='';if(!MVI.sh){try{musViolinShoot();}catch(e){console.warn(e);MVI.sh=document.createElement('canvas');}}
  const dt=Math.min(.06,(t-MVI.t)/1000);MVI.t=t;const go=vis&&MUS.el.classList.contains('playing')&&!matchMedia('(prefers-reduced-motion: reduce)').matches?1:0;MVI.v+=(go-MVI.v)*(1-Math.exp(-dt*3.2));MVI.u=(MVI.u+dt*MVI.v*.62)%1;
  const k=MVI.u*MVI.n,i=Math.floor(k),q=k-i;if(MVI.sh.width>=s*MVI.n&&Math.abs(k-last)>.02){last=k;x.clearRect(0,0,s,s);x.globalAlpha=1;x.drawImage(MVI.sh,(i%MVI.n)*s,0,s,s,0,0,s,s);x.globalAlpha=q;x.drawImage(MVI.sh,((i+1)%MVI.n)*s,0,s,s,0,0,s,s);}
  if(!go&&MVI.v<.004&&last>=0){MVI.v=0;MVI.on=false;return;}requestAnimationFrame(f);};requestAnimationFrame(f);}
/* abre/fecha o painel da música embaixo, no mesmo lugar do player dos instrumentos */
function musOpen(v){const el=MUS.el,pn=MUS.pn;if(!el||!pn)return;el.classList.toggle('open',!!v);pn.classList.toggle('open',!!v);}
function trkLocked(){return S.pianoLock||S.strLock;}
setTimeout(()=>{const p=MUS.pn,q=()=>qtMini()?[qtNow(),QTEND]:[trkNow(),MUS.dur];musBar(p.querySelector('.bar'),q,s=>qtMini()?qtSeek(s):trkSeek(s),p.querySelector('.t0'),p.querySelector('.t1'));},0);
/* o botão agora mora no menu lateral; nada a posicionar */
function trkPlace(){const el=MUS.el;if(el){el.classList.toggle('playing',MUS.state==='playing');if(el.classList.contains('show'))musViolin();}}
function trkUI(){const el=MUS.el;if(!el)return;const on=MUS.state!=='idle'&&!MUS.dismissed&&!MUS.oculto&&!trkLocked();el.classList.toggle('show',on);el.classList.toggle('paused',MUS.state==='paused');if(!on)musOpen(false);
 const play='<svg viewBox="0 0 24 24"><path d="M8 4v16l12-8z"/></svg>',pause='<svg viewBox="0 0 24 24"><rect x="5" y="4" width="4" height="16" rx="1"/><rect x="15" y="4" width="4" height="16" rx="1"/></svg>';
 MUS.pn.querySelector('.mt').textContent=MUS.name||'';MUS.pn.querySelector('.mi').textContent=(MUS.INST[MUS.inst]||'')+(MUS.state==='paused'?' · pausado':MUS.state==='loading'?' · carregando':'');
 MUS.pn.querySelector('[data-m="pp"]').innerHTML=MUS.state==='playing'?pause:play;MUS.pn.querySelector('[data-m="vol"]').value=Math.round(MUS.vol*100);
 /* o quarteto tem uma música só */MUS.pn.querySelectorAll('.sk').forEach(b=>b.classList.toggle('qt',MUS.state==='idle'));trkPlace();MUS.prog&&MUS.prog();if(S.pianoLock&&typeof pianoUI==='function')pianoUI('lock');if(S.strLock&&typeof strUI==='function')strUI();}
/* volta ao instrumento da faixa em reprodução, sem interromper a música */
function trkBack(){if(MUS.inst==='piano'){const g=MUS.grp;let set=null;Object.keys(SETS).forEach(k=>{const s=SETS[k];if(s.g&&g&&s.g===g.parent)set=k;});
  const go=()=>{if(g)pianoEnter(g);};if(set&&S.visit!==set){fadeDo(()=>{visit(set);setTimeout(go,60);});}else go();}
 else{const room=FKI[MUS.inst]?'aberto3':'recepcao',go=()=>FKI[MUS.inst]?folkEnter():strEnter();if(S.visit!==room){fadeDo(()=>{visit(room);setTimeout(go,80);});}else go();}}
/* lista de músicas: repertório anterior a 1912 separado das trilhas do filme de 1997 (interpretações modernas, não música de bordo) */
function trkMusicError(k){const lang=window.TitanicI18n?.lang||'pt';const msg={sound:{pt:'Ative o som para tocar a música.',en:'Enable sound to play music.',es:'Activa el sonido para reproducir música.',ga:'Cumasaigh an fhuaim chun ceol a sheinm.'},audio:{pt:'O áudio não iniciou. Toque em reproduzir novamente.',en:'Audio could not start. Tap play again.',es:'No se inició el audio. Pulsa reproducir otra vez.',ga:'Níor thosaigh an fhuaim. Brúigh seinn arís.'},score:{pt:'Não foi possível carregar a música. Tente novamente.',en:'Could not load the song. Try again.',es:'No se pudo cargar la música. Inténtalo de nuevo.',ga:'Níorbh fhéidir an ceol a lódáil. Bain triail eile as.'}};const u=PNO.ui;if(!u)return;const hint=u.querySelector('.music-error');if(hint){hint.hidden=false;hint.textContent=msg[k][lang]||msg[k].pt;hint.setAttribute('role','status');}}
function trkMenuText(k){const lang=window.TitanicI18n?.lang||'pt';const d={history:{pt:'Repertório anterior a 1912',en:'Repertoire before 1912',es:'Repertorio anterior a 1912',ga:'Stór ceoil roimh 1912'},film:{pt:'Filme Titanic (1997) - interpretação moderna',en:'Titanic film (1997) - modern interpretation',es:'Película Titanic (1997) - interpretación moderna',ga:'Scannán Titanic (1997) - léiriú nua-aimseartha'},free:{pt:'Modo livre',en:'Free play',es:'Modo libre',ga:'Mód saor'},choose:{pt:'Escolher música',en:'Choose a song',es:'Elegir música',ga:'Roghnaigh ceol'}};return d[k][lang]||d[k].pt;}
/* free: “Modo livre” como primeiro item (só nas cordas; não tem ano nem gravação) */
function trkOptions(sel,free){const lv=sel==='livre',s=PSONGS.find(q=>q.id===sel)||PSONGS[0];
 const o=q=>'<button type="button" class="pl-song-opt'+(q.id===sel?' selected':'')+'" data-pl="pick-song" data-song="'+q.id+'" aria-pressed="'+(q.id===sel?'true':'false')+'"><span>'+q.name+'</span><span class="pl-year">'+(q.yl||q.year)+'</span></button>';
 const g=(key,songs)=>'<div class="pl-song-group"><div class="pl-group-title" data-lang>'+trkMenuText(key)+'</div>'+songs.map(o).join('')+'</div>';
 return '<div class="pl-song-picker"><button type="button" class="pl-song-toggle" data-pl="menu-song" aria-expanded="false" aria-controls="pl-song-list" aria-label="'+trkMenuText('choose')+'"><span class="pl-song-current">'+(lv?trkMenuText('free'):s.name+' ('+(s.yl||s.year)+')')+'</span><svg viewBox="0 0 24 24" aria-hidden="true"><path d="m6 9 6 6 6-6"/></svg></button><div id="pl-song-list" class="pl-song-list" hidden>'+(free?'<div class="pl-song-group"><button type="button" class="pl-song-opt pl-free'+(lv?' selected':'')+'" data-pl="pick-song" data-song="livre" aria-pressed="'+lv+'"><span>'+trkMenuText('free')+'</span></button></div>':'')+g('history',PSONGS.filter(q=>q.year<1912).sort((a,b)=>a.year-b.year))+g('film',PSONGS.filter(q=>q.year>=1912))+'</div></div>';}
function trkMenuOpen(p,open,focus){if(!p)return;const b=p.querySelector('.pl-song-toggle'),list=p.querySelector('.pl-song-list');if(!b||!list)return;list.hidden=!open;b.setAttribute('aria-expanded',String(open));if(open){
 // Uma linha em transformação vira o referencial da lista absoluta. Conclua a transição primeiro.
 const line=p.closest('.music-line');
 line?.moveAnimation?.cancel();
 const top=PNO.ui.offsetTop;
 list.style.bottom=top<208?'0':'calc(100% + 8px)';
 list.style.maxHeight=Math.min(330,top<208?top+PNO.ui.offsetHeight-12:top-18)+'px';
 const item=list.querySelector('.selected')||list.querySelector('button');if(item){list.scrollTop=Math.max(0,item.offsetTop-list.clientHeight/2);if(focus)item.focus({preventScroll:true});}}else if(focus)b.focus({preventScroll:true});}
function trkPickSong(id){if(id!=='livre'&&!PSONGS.some(s=>s.id===id))return;
 if(S.pianoLock){if(id==='livre'||PNO.songId===id)return;const was=PNO.songPlaying||(MUS.state==='loading'&&MUS.inst==='piano');pianoSongStop();PNO.songId=id;pianoUI('lock');if(was)pianoSongPlay();}
 else if(S.strLock&&STR.bow&&typeof arcoSong==='function'){arcoSong(id);}
 /* no conjunto: “Modo livre” abre a escolha do instrumento */
 else if(S.strLock){if(STR.songId===id&&id!=='livre')return;const was=(MUS.state==='playing'||MUS.state==='loading')&&MUS.inst!=='piano';if(MUS.inst!=='piano')trkStop();STR.songId=id;if(id==='livre')STR.pick=true;strUI();if(was&&id!=='livre')strPlay();}}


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
 #pnoUI .music-bg{position:absolute;top:0;bottom:0;left:0;right:0;z-index:-1;transform-origin:50% 100%;background:rgba(27,36,39,.95);border:1px solid var(--rule);box-shadow:0 9px 26px #060c1640;border-radius:25px;pointer-events:none}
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
 #pnoUI .pl-acts{display:flex;gap:8px;align-items:stretch;border-top:1px solid var(--rule);padding-top:9px}
 #pnoUI.music .pl-acts button{flex:1 1 auto;min-width:0;font-size:13px}
 #pnoUI.music .pl-acts button span{white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
 #pnoUI.music .pl-acts svg{color:var(--yellow)}
 #pnoUI.music button.pl-bowbtn[aria-expanded="true"],#pnoUI.music .ar-acc button[aria-pressed="true"]{background:#e6c77e15;border-color:#e6c77e70;color:var(--yellow)}
 #pnoUI .pl-roles{display:grid;grid-auto-flow:column;grid-auto-columns:1fr;gap:7px}
 #pnoUI.music .pl-roles button{flex-direction:column;gap:3px;border-radius:15px;padding:8px 2px;font-size:13px;min-width:0}
 #pnoUI.music .pl-roles button svg{width:24px;height:24px;color:var(--yellow)}
 #pnoUI.music .ar-acc .pl-listen{color:var(--paper);font-size:12px}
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
 #pnoUI.music .ar-f button[aria-pressed="true"]{background:var(--yellow);color:var(--ink)}
 #pnoUI .ar-alt{display:flex;gap:6px;align-items:center;justify-content:center;flex-wrap:wrap;font-size:12px;color:var(--sub)}
 #pnoUI .ar-alt:empty{display:none}
 #pnoUI.music .ar-alt button{font-size:12px;min-height:36px}
 @media(hover:hover){#pnoUI.music button:not(:disabled):not([aria-pressed="true"]):not(.pl-play):hover{background-color:#ffffff14}}
 @media(max-width:390px),(max-height:540px){
  #pnoUI.music{padding:10px;gap:6px;bottom:calc(8px + env(safe-area-inset-bottom,0px))}
  #pnoUI.music .ar-st{padding:6px;font-size:10px}
  #pnoUI.music .ar-nm{font-size:13px}
  #pnoUI.music .ar-acc button>svg:first-child{display:none}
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
function musicButton(action,icon,label){
 return '<button type="button" class="pl-'+icon+'" data-pl="'+action+'" aria-label="'+label+'" title="'+label+'">'+plSvg(icon)+'</button>';
}
/* “Sair e escutar”: o painel some, a câmera e a caminhada ficam livres e a música continua; só aparece com música tocando */
function musicListen(){return '<button type="button" class="pl-listen" data-pl="listen" hidden>'+plSvg('out')+'<span>Sair e escutar</span></button>';}
function musicPlayer(kind,sel){const str=kind==='cordas',fk=kind==='folk';
 return '<div class="music-line">'+musicButton('toggle','play','Tocar')+trkOptions(sel,str)+musicButton('exit','x','Sair')+'</div>'+
 '<div class="pl-prog">'+musicButton('stop','stop','Parar')+'<span class="pl-t0"></span><div class="pl-bar"><i></i></div><span class="pl-t1"></span></div>'+
 '<div class="pl-acts">'+(str?arcoBowsRow():'')+musicListen()+'</div>'+(str?arcoRoles():fk?folkRow():'');
}
function musicSide(){return matchMedia('(max-height:660px) and (min-width:620px)').matches;}
function musicFrame(){
 if(!trkLocked()||S.zen)return;
 const u=PNO.ui,side=u.dataset.view!=='piano'&&musicSide();
 u.classList.toggle('music-side',side);
 VO.tx=side?(innerWidth-u.offsetLeft)/2:0;
 VO.ty=side?0:(innerHeight-u.offsetTop)/2;
 if(STR.bow&&ARCO.frame)arcoFit();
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
  u.querySelector('.pl-song-picker').outerHTML=trkOptions(sel,kind==='cordas'||(bow&&ARCO.role!=='trio'));
 }
 u.dataset.song=sel;
 u.querySelector('.music-error').hidden=true;
 if(bow)arcoControls();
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
  const free=kind==='cordas'&&sel==='livre';
  u.querySelector('.pl-listen').hidden=!(active&&!free);
  if(play)play.disabled=free;
  if(kind==='cordas'&&typeof strPanelSync==='function')strPanelSync(u,free);if(kind==='folk')folkSync(u);
  const acts=u.querySelector('.pl-acts');acts.hidden=!Array.from(acts.children).some(c=>!c.hidden);
 }
 trkPlayerProg();musicFrame();
 // A moldura muda de tamanho sem distorcer o texto ou deslocar a área de toque.
 if(!u.animate||musicReduced())return;
 const to=u.getBoundingClientRect();
 if(!from){
  u.animate([{opacity:0,transform:'translateY(10px)'},{opacity:1,transform:'none'}],{duration:240,easing:'ease-out'});
 }else if(fresh||from.height!==to.height||from.width!==to.width){
  const ease={duration:410,easing:'cubic-bezier(.25,.8,.3,1)'};
  const bg=u.firstElementChild;
  bg.resizeMotion?.cancel();
  /* a moldura parte do tamanho visível (também no meio de outra animação), passa um pouco do novo tamanho, comprime de leve e
     assenta. Anima as bordas da moldura, não uma escala: cantos e contorno não se deformam e o conteúdo não estica. */
  const d={top:from.top-to.top,left:from.left-to.left,right:to.right-from.right,bottom:to.bottom-from.bottom};
  const at=f=>{const o={};for(const k in d)o[k]=(d[k]*f).toFixed(1)+'px';return o;};
  const big=Math.max(Math.abs(d.top),Math.abs(d.left),Math.abs(d.right),Math.abs(d.bottom))||1,over=-Math.min(.06,8/big);
  bg.resizeMotion=bg.animate([
   {...at(1),easing:'cubic-bezier(.25,.68,.3,1)'},
   {offset:.58,...at(over),easing:'ease-in-out'},
   {offset:.82,...at(-over*.35),easing:'ease-out'},
   {...at(0)}
  ],{duration:460});
  for(const el of Array.from(u.children).slice(1)){
   if(!el.offsetHeight)continue;
   const prev=before.find(([node])=>node===el);
   const dy=prev&&prev[1]?prev[1]-el.getBoundingClientRect().top:7;
   el.moveAnimation?.cancel();
   if(dy&&!el.querySelector('[aria-expanded="true"]')){
    /* linhas que já existiam deslizam no mesmo compasso da moldura (nenhum texto escapa da borda); as novas surgem com um leve fade */
    el.moveAnimation=prev&&prev[1]?el.animate([{transform:'translateY('+dy+'px)',easing:'cubic-bezier(.25,.68,.3,1)'},{offset:.58,transform:'translateY('+(dy*over).toFixed(1)+'px)',easing:'ease-in-out'},{offset:.82,transform:'translateY('+(-dy*over*.35).toFixed(1)+'px)',easing:'ease-out'},{transform:'none'}],{duration:460})
     :el.animate([{transform:'translateY('+dy+'px)',opacity:0},{transform:'none',opacity:1}],ease);
   }
  }
 }
}
/* instrumentos: a mesma cápsula dos minigames no centro do alto, sem placar: tempo, total, tocar ou pausar e sair. Os botões repetem os do painel de baixo,
   que guarda a escolha da música e os modos próprios de cada instrumento */
function insHud(){let e=MUS.hud;const u=PNO.ui,on=trkLocked()&&!S.zen&&u&&u.classList.contains('music')&&u.dataset.view!=='arco';if(!e){if(!on)return;gmStyle();const st=document.createElement('style');st.textContent='#insP{position:fixed;inset:0;z-index:41;pointer-events:none;visibility:hidden;transition:visibility 0s .4s}#insP.in{visibility:visible;transition:none}#insP .gmN{opacity:0;transition:opacity .3s}#insP.in .gmN{opacity:1}#insP .gmC b{font-size:22px;line-height:1.3}body.insOn #pnoUI.music .pl-play,body.insOn #pnoUI.music .pl-x,body.insOn #pnoUI.music .pl-t0,body.insOn #pnoUI.music .pl-t1{display:none}body.insOn #pnoUI.music .music-line{grid-template-columns:minmax(0,1fr)}body.insOn #pnoUI.music .pl-prog{grid-template-columns:auto minmax(0,1fr)}';document.head.appendChild(st);
  e=MUS.hud=document.createElement('div');e.id='insP';e.innerHTML=gmBar('',{pausa:1});document.body.appendChild(e);['pointerdown','pointerup'].forEach(k=>e.addEventListener(k,q=>q.stopPropagation()));e.addEventListener('click',q=>{const b=q.target.closest('button');if(!b)return;q.stopPropagation();const o=PNO.ui.querySelector(b.dataset.g==='x'?'.pl-x':'[data-pl="toggle"]');if(o)o.click();});}
 if(e.classList.contains('in')!==!!on){void e.offsetWidth;e.classList.toggle('in',!!on);document.body.classList.toggle('insOn',!!on);}if(!on)return;
 const v=u.dataset.view,a=u.querySelector('[data-pl="toggle"]'),mine=MUS.song===u.dataset.song&&(v==='piano'?MUS.inst==='piano':MUS.inst!=='piano')&&MUS.state!=='idle',d=mine&&MUS.dur||0,t=mine?trkNow():0,livre=a&&a.disabled;gmSet(e,{nome:v==='piano'?'Piano':v==='folk'?'Música da 3ª classe':'Violinos e violoncelo',me:livre?null:['Tempo',plTime(t)],op:livre?null:['Total',d?plTime(d):'-:--'],calmo:true,prog:d?t/d:0,toca:mine&&MUS.state!=='paused'});e.querySelector('[data-g="pp"]').hidden=!!livre;}
function trkPlayerProg(){insHud();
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
 const pb=b.parentNode;if(!pb.dataset.sk)musBar(pb,()=>[trkNow(),MUS.song===u.dataset.song?MUS.dur:0],trkSeek,t0);pb.setAttribute('aria-valuenow',active?Math.round(100*time/MUS.dur):0);
}
setTimeout(()=>{const u=PNO.ui;if(!u)return;
 u.addEventListener('click',e=>{const b=e.target.closest('[data-pl]');if(!b||b.tagName==='SELECT'||b.disabled)return;const k=b.dataset.pl;
  if(k==='menu-song'){const p=b.closest('.pl-song-picker');trkMenuOpen(p,b.getAttribute('aria-expanded')!=='true',e.detail===0);return;}
  if(k==='pick-song'){const p=b.closest('.pl-song-picker');trkMenuOpen(p,false,false);trkPickSong(b.dataset.song);if(e.detail===0)u.querySelector('.pl-song-toggle')?.focus({preventScroll:true});return;}
  trkMenuOpen(u.querySelector('.pl-song-picker'),false,false);
  if(S.pianoLock){if(k==='toggle'){if(MUS.inst==='piano'&&MUS.state==='loading'){trkStop();}else if(MUS.inst==='piano'&&MUS.state==='playing')pianoSongPause();else pianoSongPlay();}else if(k==='stop'){pianoSongStop();pianoUI('lock');}else if(k==='exit')pianoExit();else if(k==='exitk'||k==='listen'){trkRestoreGain();pianoExit(false,true);trkUI();}}
  else if(S.strLock&&STR.bow){
   if(k==='exit')strExit();
   else if(k==='listen'&&typeof arcoListen==='function')arcoListen();
  }else if(S.strLock){if(k==='toggle'){if(MUS.inst!=='piano'&&MUS.state==='loading'){trkStop();}else if(MUS.inst!=='piano'&&MUS.state==='playing')trkPause();else strPlay();}else if(k==='stop'){if(MUS.inst!=='piano')trkStop();strUI();}else if(k==='exit')strExit();else if(k==='exitk'||k==='listen'){trkRestoreGain();strExit(false,true);}else if(k==='bows'){STR.pick=!STR.pick;strUI();}}});
 u.addEventListener('keydown',e=>{const p=e.target.closest('.pl-song-picker');if(!p)return;const list=p.querySelector('.pl-song-list');if(e.key==='Escape'&&!list.hidden){e.preventDefault();e.stopPropagation();trkMenuOpen(p,false,true);return;}if(!['ArrowDown','ArrowUp','Home','End'].includes(e.key))return;e.preventDefault();if(list.hidden){trkMenuOpen(p,true,true);return;}const a=Array.from(list.querySelectorAll('button')),i=a.indexOf(document.activeElement);const n=e.key==='Home'?0:e.key==='End'?a.length-1:e.key==='ArrowDown'?Math.min(a.length-1,i+1):Math.max(0,i-1);a[n]?.focus();});
 document.addEventListener('pointerdown',e=>{
  const p=u.querySelector('.pl-song-picker');
  if(!p||p.contains(e.target)||!p.querySelector('[aria-expanded="true"]'))return;
  trkMenuOpen(p,false,false);
  if(e.target===cv&&S.pianoLock)e.stopPropagation();
 },true);
 u.addEventListener('focusout',e=>{const p=e.target.closest('.pl-song-picker');if(p&&e.relatedTarget&&!p.contains(e.relatedTarget))trkMenuOpen(p,false,false);});
},0);
