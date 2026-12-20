
/* ===== MÓDULO 3i — prática ao piano: Livre, Acompanhado por ritmo e Acompanhado pelas teclas =====
   Livre: as 88 teclas como sempre, sem marcadores. Ritmo: uma pista com uma linha fixa e uma bolinha por vez; ela chega à linha no momento do
   ataque e qualquer toque na cena (ou Espaço) toca o acorde inteiro. Teclas: marcadores descem até as teclas reais (projeção das teclas 3D na
   câmera, inclusive as pretas, mais altas e recuadas); a tecla certa no momento certo vale. Em ambos, o resto da música toca sozinho, nos tempos
   originais, e uma entrada perdida não fica na fila. Uma única linha do tempo (relógio de áudio) para alvos, acompanhamento e desenho. */
const PRAC={mode:'livre',run:false,speed:1,t0:0,song:null,tg:[],au:[],ai:0,next:0,end:0,hits:0,raf:0};
function pracTime(){return AC?(AC.currentTime-PRAC.t0)*1000*PRAC.speed:-1e9;}
/* ataques simultâneos (até 35 ms) viram um grupo; em passagens densas só os ataques principais são alvos */
function pracBuild(ev,mode){const g=[];ev.slice().sort((a,b)=>a[0]-b[0]).forEach(e=>{const L=g[g.length-1];if(L&&e[0]-L.t<=35)L.n.push(e[1]);else g.push({t:e[0],n:[e[1]]});});
 const tg=[],au=[],minGap=mode==='teclas'?170:130;let last=-1e9;
 g.forEach(q=>{if(q.t-last<minGap){q.n.forEach(m=>au.push([q.t,m]));return;}
  if(mode==='teclas'){const top=Math.max(...q.n);tg.push({t:q.t,n:[top],st:0});q.n.filter(m=>m!==top).forEach(m=>au.push([q.t,m]));}
  else tg.push({t:q.t,n:q.n.slice(),st:0});last=q.t;});
 tg.forEach((q,i)=>{const pv=tg[i-1],nx=tg[i+1];q.w=Math.min(180,(nx?nx.t-q.t:400)*.45,(pv?q.t-pv.t:400)*.45);});return {tg,au};}
async function pracStart(){if(!S.pianoLock||!PNO.cur||PRAC.mode==='livre')return;const a=ac();if(!a)return;if(a.state!=='running')a.resume().catch(()=>{});pianoSongStop();
 const id=PNO.songId,ev=await trkEvents(id);if(!ev||!S.pianoLock)return;const B=pracBuild(ev,PRAC.mode);Object.assign(PRAC,{song:id,tg:B.tg,au:B.au,ai:0,next:0,hits:0});
 PRAC.end=Math.max(...ev.map(e=>e[0]))+1500;const lead=2.4/PRAC.speed;PRAC.t0=a.currentTime+lead;PRAC.run=true;
 for(let k=0;k<3;k++){try{tone(k===2?1320:990,.08,'sine',.05,.15+k*(lead-.3)/3);}catch(_){}}pracOverlay(true);pianoUI('lock');cancelAnimationFrame(PRAC.raf);PRAC.raf=requestAnimationFrame(pracLoop);}
function pracStop(){if(!PRAC.run)return;PRAC.run=false;cancelAnimationFrame(PRAC.raf);pracOverlay(false);if(S.pianoLock)pianoUI('lock');}
function pracLoop(){if(!PRAC.run)return;PRAC.raf=requestAnimationFrame(pracLoop);const ts=pracTime();if(ts>PRAC.end){pracStop();return;}
 /* acompanhamento: agenda no relógio de áudio com antecedência e afunda as teclas no tempo */
 while(PRAC.ai<PRAC.au.length&&PRAC.au[PRAC.ai][0]<=ts+300*PRAC.speed){const e=PRAC.au[PRAC.ai++];if(e[0]<ts-60)continue;pianoNote(e[1],PRAC.t0+e[0]/1000/PRAC.speed);
  setTimeout(()=>{if(!PRAC.run)return;const r=pianoFind(PNO.cur,e[1]);if(r)pianoHit(r[0],r[1],true,true);},Math.max(0,(e[0]-ts)/PRAC.speed));}
 /* entrada perdida não fica na fila */
 while(PRAC.next<PRAC.tg.length&&PRAC.tg[PRAC.next].t+PRAC.tg[PRAC.next].w<ts){const q=PRAC.tg[PRAC.next];if(!q.st)q.st=-1;PRAC.next++;}
 pracDraw(ts);}
/* julgamento: alvo pendente mais próximo dentro da janela */
function pracJudge(m){const ts=pracTime();for(let i=PRAC.next;i<PRAC.tg.length;i++){const q=PRAC.tg[i];if(q.t-q.w>ts)break;if(q.st)continue;if(m!=null&&q.n.indexOf(m)<0)continue;if(Math.abs(q.t-ts)<=q.w){q.st=1;q.hitAt=performance.now();PRAC.hits++;return q;}}return null;}
function pracTap(){if(!PRAC.run||PRAC.mode!=='ritmo')return;const q=pracJudge(null);if(!q)return;q.n.forEach(m=>{pianoNote(m);const r=pianoFind(PNO.cur,m);if(r)pianoHit(r[0],r[1],true,true);});}
function pracKey(r){if(!PRAC.run||PRAC.mode!=='teclas'||!r)return;pracJudge(r[0].userData.pkey[r[1]][0]);}
/* sobreposição: pista do ritmo ou marcadores sobre as teclas */
let PG=null;function pracOverlay(on){if(!PG){PG=document.createElement('div');PG.id='pracG';PG.innerHTML='<div class="pg-lane"><i class="pg-line"></i><b class="pg-ball"></b></div><div class="pg-keys"></div><span class="pg-m"></span>';document.body.appendChild(PG);}
 PG.className=on?'on '+PRAC.mode:'';PG.querySelector('.pg-keys').innerHTML='';PG.querySelector('.pg-m').textContent=on&&PRAC.mode==='ritmo'?'Toque quando a bolinha cruzar a linha.':'';}
const _pgV=new T.Vector3(),_pgM=new T.Matrix4();
function pracKeyScreen(m){const r=pianoFind(PNO.cur,m);if(!r)return null;const o=r[0];o.getMatrixAt(r[1],_pgM);_pgV.setFromMatrixPosition(_pgM);o.localToWorld(_pgV);_pgV.project(cam);return {x:(_pgV.x*.5+.5)*innerWidth,y:(-_pgV.y*.5+.5)*innerHeight,black:[1,3,6,8,10].indexOf(m%12)>=0};}
function pracDraw(ts){if(!PG)return;const look=1600*PRAC.speed;
 if(PRAC.mode==='ritmo'){const lane=PG.querySelector('.pg-lane'),ball=PG.querySelector('.pg-ball'),H=lane.clientHeight;let q=null;for(let i=PRAC.next;i<PRAC.tg.length;i++){if(!PRAC.tg[i].st){q=PRAC.tg[i];break;}}
  if(!q||q.t-ts>look){ball.style.opacity=0;return;}const k=(q.t-ts)/look;ball.style.opacity=1;ball.style.transform='translateY('+((1-k)*(H-22)).toFixed(1)+'px)';ball.classList.toggle('near',Math.abs(q.t-ts)<q.w);return;}
 /* teclas: um marcador por alvo a até 1,6 s, descendo até a tecla */const box=PG.querySelector('.pg-keys'),seen=new Set();
 for(let i=Math.max(0,PRAC.next-2);i<PRAC.tg.length;i++){const q=PRAC.tg[i];if(q.t-ts>look)break;const key='k'+i;seen.add(key);let el=box.querySelector('[data-k="'+key+'"]');
  const p=pracKeyScreen(q.n[0]);if(!p)continue;if(!el){el=document.createElement('b');el.dataset.k=key;el.textContent=ARCO_NN[q.n[0]%12];box.appendChild(el);}
  const k=Math.max(0,(q.t-ts)/look),y0=Math.max(60,p.y-Math.min(innerHeight*.5,320));el.style.left=p.x+'px';el.style.top=(y0+(1-k)*(p.y-y0)).toFixed(1)+'px';el.className=(p.black?'bk ':'')+(q.st===1?'ok':q.st===-1?'miss':'');}
 box.querySelectorAll('b').forEach(el=>{if(!seen.has(el.dataset.k))el.remove();});}
{const st=document.createElement('style');st.textContent=`
 #pracG{position:fixed;inset:0;z-index:43;pointer-events:none;opacity:0;transition:opacity .3s}#pracG.on{opacity:1}
 #pracG .pg-lane{display:none;position:absolute;left:50%;top:14%;width:44px;height:34%;margin-left:-22px;border-radius:22px;background:linear-gradient(180deg,rgba(10,17,32,0),rgba(10,17,32,.45));border:1px solid rgba(239,230,204,.18)}
 #pracG.ritmo .pg-lane{display:block}
 #pracG .pg-line{position:absolute;left:-14px;right:-14px;bottom:10px;height:3px;border-radius:2px;background:#efe6cc;opacity:.8}
 #pracG .pg-ball{position:absolute;left:11px;top:0;width:22px;height:22px;border-radius:50%;background:radial-gradient(circle at 35% 28%,#fff1c2,#d9b36a 55%,#9c7432);box-shadow:0 0 10px rgba(232,199,126,.7)}
 #pracG .pg-ball.near{box-shadow:0 0 18px rgba(255,236,170,1)}
 #pracG .pg-keys b{position:absolute;transform:translate(-50%,-100%);min-width:28px;padding:3px 6px;border-radius:10px;text-align:center;font:700 12px Barlow,system-ui,sans-serif;color:#1a1206;background:radial-gradient(circle at 35% 28%,#f6dfa0,#d9b36a 52%,#9c7432);box-shadow:0 2px 6px rgba(0,0,0,.45);transition:opacity .25s}
 #pracG .pg-keys b.bk{background:#1d2738;color:#f1d999;border:1px solid #d9b36a}
 #pracG .pg-keys b.ok{opacity:0;transform:translate(-50%,-140%) scale(1.25)}#pracG .pg-keys b.miss{opacity:.25}
 #pracG .pg-m{position:absolute;left:0;right:0;top:9%;text-align:center;font:600 14px Barlow,system-ui,sans-serif;color:#efe6cc;text-shadow:0 1px 4px rgba(0,0,0,.8)}
 #pnoUI.plm .pp-row{grid-column:1/-1;display:flex;flex-direction:column;gap:7px;padding-top:9px;border-top:1px solid rgba(255,255,255,.1)}
 #pnoUI.plm .pp-seg{display:flex;gap:4px;padding:3px;border-radius:999px;background:rgba(255,255,255,.05);border:1px solid rgba(255,255,255,.1)}
 #pnoUI.plm .pp-seg button{flex:1;border-radius:999px;padding:5px 10px;min-height:30px;background:transparent;border:0;color:#c9d3df;font:600 13px Barlow,system-ui,sans-serif;cursor:pointer}
 #pnoUI.plm .pp-seg.sm button{min-height:26px;font-size:12px}
 #pnoUI.plm .pp-seg button.on{color:#1a1206;background:radial-gradient(circle at 35% 28%,#f6dfa0 0%,#d9b36a 52%,#9c7432 100%)}
 #pnoUI.plm .pp-go{display:flex;align-items:center;gap:10px}#pnoUI.plm .pp-go .pp-seg{flex:1}
 #pnoUI.plm button.pp-b{flex:0 0 44px;width:44px;height:44px;border-radius:50%;border:0;padding:0;display:flex;align-items:center;justify-content:center;color:#1a1206;background:radial-gradient(circle at 35% 28%,#f6dfa0 0%,#d9b36a 52%,#9c7432 100%);cursor:pointer}
 #pnoUI.plm button.pp-b svg{width:18px;height:18px;fill:currentColor}
 /* durante a prática o painel sobe e fica só com parar e velocidade: as teclas ficam à vista */
 #pnoUI.plm.pr-run{bottom:auto;top:calc(64px + env(safe-area-inset-top,0px))}
 #pnoUI.plm.pr-run .pl-top,#pnoUI.plm.pr-run .pl-prog,#pnoUI.plm.pr-run .pl-ctl,#pnoUI.plm.pr-run .pp-row>.pp-seg{display:none}
 #pnoUI.plm.pr-run .pp-row{border-top:0;padding-top:0}
 body.zen #pracG{display:none}`;document.head.appendChild(st);}
function pracRow(){const M=PRAC.mode,acc=M!=='livre';return '<div class="pp-row"><div class="pp-seg"><button type="button" data-pm="livre" class="'+(M==='livre'?'on':'')+'">Livre</button><button type="button" data-pm="ritmo" class="'+(acc?'on':'')+'">Acompanhado</button></div>'+
 (acc?'<div class="pp-seg sm"><button type="button" data-pm="ritmo" class="'+(M==='ritmo'?'on':'')+'">Por ritmo</button><button type="button" data-pm="teclas" class="'+(M==='teclas'?'on':'')+'">Pelas teclas</button></div>'+
  '<div class="pp-go"><button type="button" class="pp-b" data-pp="go" aria-label="'+(PRAC.run?'Parar a prática':'Começar a prática')+'">'+(PRAC.run?'<svg viewBox="0 0 24 24"><rect x="6" y="6" width="12" height="12" rx="2"/></svg>':'<svg viewBox="0 0 24 24"><path d="M8 5v14l11-7z"/></svg>')+'</button><div class="pp-seg sm">'+[.5,.75,1].map(s=>'<button type="button" data-ps="'+s+'" class="'+(PRAC.speed===s?'on':'')+'">'+Math.round(s*100)+'%</button>').join('')+'</div></div>':'')+'</div>';}
setTimeout(()=>{const u=PNO.ui;if(!u)return;u.addEventListener('click',e=>{if(!S.pianoLock)return;const b=e.target.closest('[data-pm],[data-ps],[data-pp]');if(!b)return;
 if(b.dataset.pm){pracStop();PRAC.mode=b.dataset.pm;pianoUI('lock');return;}if(b.dataset.ps){pracStop();PRAC.speed=+b.dataset.ps;pianoUI('lock');return;}if(b.dataset.pp){if(PRAC.run)pracStop();else pracStart();}});},0);
/* no Ritmo, a área de toque é a cena inteira: o toque não toca a tecla sob o dedo, toca o alvo */
cv.addEventListener('pointerdown',e=>{if(S.pianoLock&&PRAC.run&&PRAC.mode==='ritmo'){e.stopImmediatePropagation();pracTap();}},true);
window.addEventListener('resize',()=>{if(PRAC.run&&PG)PG.querySelector('.pg-keys').innerHTML='';});
document.addEventListener('visibilitychange',()=>{if(document.hidden&&PRAC.run)pracStop();});
