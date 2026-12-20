
/* ===== MÓDULO 3i: guia rítmico do piano e das cordas =====
   Há um único relógio, o do reprodutor. Cada ataque pertence ao acompanhamento
   automático ou ao visitante. Notas muito próximas continuam na partitura. */
const BEAT_GAP=640, BEAT_EARLY=285, BEAT_LATE=280;
function beatPlan(list,role){
 const part=[],auto=[],cues=[];
 let groupTime=-Infinity,groupCue=null;
 for(const e of list){
  if(e[3]!==role){auto.push(e);continue;}
  part.push(e);
  if(role==='p'&&e[0]-groupTime<=35){
   if(groupCue)groupCue.notes.push(e);else auto.push(e);
   continue;
  }
  groupTime=e[0];groupCue=null;
  const last=cues[cues.length-1];
  if(!last||e[0]-last.time>=BEAT_GAP){
   groupCue={time:e[0],notes:[e],played:false,index:part.length-1};
   cues.push(groupCue);
  }else auto.push(e);
 }
 const bows=role==='p'?null:arcoPath(part,arcoInst(role));
 if(bows)for(const q of cues)bows[q.index].cue=q;
 return {auto,cues,bows,role,next:0,frame:0};
}
function beatTime(){return 1000*(AC.currentTime-MUS.t0);}
function beatNext(plan,ms){
 const cues=plan.cues;
 while(plan.next<cues.length&&ms>cues[plan.next].time+BEAT_LATE)plan.next++;
 return cues[plan.next];
}
function beatSound(q){
 const at=MUS.t0+q.time/1000;
 for(const e of q.notes)trkSound(e,Math.max(at,AC.currentTime+.005),MUS.token);
}
function beatTap(){
 const plan=MUS.guide;
 if(!plan||MUS.state!=='playing')return false;
 const ms=beatTime(),q=beatNext(plan,ms);
 if(!q||q.played||ms<q.time-BEAT_EARLY)return false;
 q.played=true;
 beatSound(q);
 beatPulse();
 return true;
}
let beatEl;
function beatStart(){
 const plan=MUS.guide;
 if(!plan)return;
 if(!beatEl){
  beatEl=document.createElement('div');beatEl.id='musicBeat';beatEl.setAttribute('aria-hidden','true');
  beatEl.innerHTML='<i class="beat-ring"></i><i class="beat-core"></i><i class="beat-wave"></i>';
  document.body.appendChild(beatEl);
 }
 beatEl.hidden=false;
 const ring=beatEl.firstChild;
 function frame(){
  if(MUS.guide!==plan||MUS.state!=='playing')return;
  const ms=beatTime(),q=beatNext(plan,ms);
  const left=q?q.time-ms:Infinity;
  const ready=q&&!q.played&&left<=BEAT_EARLY;
  beatEl.classList.toggle('ready',!!ready);
  beatEl.style.opacity=left<1150?'1':'.35';
  ring.style.opacity=!q||q.played?'0':String(Math.max(0,Math.min(1,(1150-left)/200)));
  const k=Math.max(0,Math.min(1,left/950));
  ring.style.transform='scale('+(1+2.85*k)+')';
  plan.frame=requestAnimationFrame(frame);
 }
 frame();
}
function beatPulse(){
 if(!beatEl||!beatEl.animate||musicReduced())return;
 const [ring,dot,wave]=beatEl.children;
 ring.style.opacity='0';
 dot.animate([{transform:'scale(1)',backgroundColor:'#e6c77e'},
  {transform:'scale(1.45)',backgroundColor:'#fff7da',offset:.28},
  {transform:'scale(.94)',backgroundColor:'#e6c77e',offset:.74},
  {transform:'scale(1)',backgroundColor:'#e6c77e'}],{duration:290,easing:'ease-out'});
 wave.animate([{transform:'scale(.9)',opacity:.95},{transform:'scale(3.4)',opacity:0}],{duration:410,easing:'ease-out'});
}
function beatHide(){
 if(MUS.guide)cancelAnimationFrame(MUS.guide.frame);
 if(beatEl)beatEl.hidden=true;
}
// O arco segue a frase gravada. Sem gesto, deixa passar só o ataque em destaque.
function beatBow(){
 const plan=MUS.guide;
 if(!plan||!plan.bows||MUS.state!=='playing')return;
 const p=arcoAt(plan.bows,beatTime()),seg=plan.bows[p.i];
 if(p.on&&(!seg.cue||seg.cue.played)){
  ARCO.str=p.s;ARCO.uT=p.u;
 }
 if(ARCO.ix!==p.i+1){ARCO.ix=p.i+1;arcoUIupd();}
}
function pianoMode(assisted){
 if(!!PNO.assisted===assisted)return;
 pianoSongStop();PNO.acts.clear();PNO.assisted=assisted;pianoUI('lock');
}
PNO.ui.addEventListener('click',e=>{
 const b=e.target.closest('[data-pm]');
 if(S.pianoLock&&b)pianoMode(b.dataset.pm==='assist');
});
/* Toda a cena participa. O painel e a lista de músicas mantêm seus próprios gestos. */
cv.addEventListener('pointerdown',e=>{
 if(!S.pianoLock||!PNO.assisted)return;
 e.preventDefault();e.stopImmediatePropagation();
 if(e.button===0)beatTap();
},true);
document.addEventListener('visibilitychange',()=>{
 if(document.hidden&&MUS.assist&&MUS.state==='playing')trkPause();
});
{const style=document.createElement('style');style.textContent=`
 #musicBeat{position:fixed;z-index:36;left:var(--beat-x,50%);top:var(--beat-y,34%);pointer-events:none;color:#e6c77e;transition:opacity .18s}
 #musicBeat i{position:absolute;top:-14px;left:-14px;width:28px;height:28px;box-sizing:border-box;border-radius:50%}
 #musicBeat .beat-core{background:currentColor;border:2px solid #fff3cd;box-shadow:0 0 0 4px #10182775,0 3px 12px #0007;transition:box-shadow .12s}
 #musicBeat .beat-ring,#musicBeat .beat-wave{border:1.5px solid #fff5d8;box-shadow:0 0 0 .6px #10182790, inset 0 0 0 .6px #10182770}
 #musicBeat .beat-wave{opacity:0}
 #musicBeat.ready .beat-core{box-shadow:0 0 0 5px #10182770,0 0 22px 8px #ffdf8aaa}
 body.zen #musicBeat{display:none}
 `;document.head.appendChild(style);}
