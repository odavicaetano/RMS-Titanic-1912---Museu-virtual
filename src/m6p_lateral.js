/* ================= COLUNA LATERAL CONFORME O AMBIENTE (v155) =================
   Os botões que só fazem sentido ao ar livre (apito, sino e foguete) somem nos ambientes fechados e voltam nos conveses abertos, na gávea,
   na varanda da suíte e na vista externa. O Blueprint, que não age dentro das salas montadas à parte, some nelas também.
   Uma função só decide (sbQuer), a partir do lugar do visitante; a troca é sempre a mesma animação, com os vizinhos deslizando até o novo lugar. */
function sbEst(){return sbEst.o||(sbEst.o={v:null,pede:null,t:0,an:[],sai:[]});}
/* ao ar livre? */
function sbFora(){
 if(S.visit)return S.visit==='suite'&&S.fp&&F.p.z-SETS.suite.O.z>2.6;/* passeio privativo da suíte: a varanda */
 if(S.gavea)return true;if(S.lad)return false;/* a escada fica dentro do mastro */
 if(S.walk==='ponte'){const p=F.p,z=navZone(p.x,p.y,p.z);return z!=='Base do guindaste'&&!NAV_ROOMS.some(r=>r[4]===z);}
 return !S.walk;}/* máquinas, caldeiras e áreas da tripulação: fechadas */
function sbQuer(){const f=sbFora();return{bExit:!!(S.visit||S.walk||S.gavea),bWalk:!!S.visit,bHorn:f,bBell:f,bRocket:f,bBP:!S.visit,rcV:S.visit==='recepcao'};}
/* o botão da recepção usa a classe ao contrário dos outros */
function sbVe(b){return b.id==='rcV'?b.classList.contains('show'):!b.classList.contains('hide');}
function sbPoe(b,v){if(b.id==='rcV')b.classList.toggle('show',v);else b.classList.toggle('hide',!v);}
function sbChave(q){return Object.keys(q).map(k=>+q[k]).join('');}
/* mudança de cena: troca assim que o véu abrir */
function sbPede(){const e=sbEst();if(!e.v){sbTroca(sbQuer(),true);return;}e.pede=null;e.t=0;}
/* a cada quadro: andando, espera um instante na soleira para não piscar */
function sbPasso(){const e=sbEst();if(!e.v)return;const q=sbQuer(),k=sbChave(q);if(k===sbChave(e.v)){e.pede=null;return;}
 const n=performance.now();if(e.pede!==k){e.pede=k;e.t=n;return;}
 if(n-e.t<220||$('#fade').classList.contains('on'))return;e.pede=null;sbTroca(q);}
/* mola amortecida em quadros-chave */
function sbMola(f){const K=[];for(let i=0;i<=24;i++){const t=i/24;K.push(f(i===24?1:1-Math.exp(-5.6*t)*Math.cos(13.5*t),Math.exp(-5.2*t)*Math.sin(13.5*t)*(1-t)));}return K;}
function sbTroca(q,seco){const e=sbEst(),sd=$('#side'),B=[...sd.children],mede=()=>new Map(B.filter(b=>b.offsetParent).map(b=>{const r=b.getBoundingClientRect();return[b,{x:r.left+r.width/2,y:r.top+r.height/2}];}));
 seco=seco||!sd.animate||matchMedia('(prefers-reduced-motion:reduce)').matches||getComputedStyle(sd).visibility==='hidden';
 const de=mede();/* onde cada um aparece agora, mesmo no meio de outra troca */
 e.an.forEach(a=>a.cancel());e.an=[];e.sai.forEach(f=>f());e.sai=[];
 const some=[],vem=[];Object.keys(q).forEach(k=>{const b=document.getElementById(k);if(!b||q[k]===sbVe(b))return;(q[k]?vem:some).push(b);sbPoe(b,q[k]);if(!q[k]&&b.contains(document.activeElement))b.blur();});
 e.v=q;if(seco||(!some.length&&!vem.length))return;
 const para=mede(),anda=(b,K,o)=>{const a=b.animate(K,Object.assign({fill:'backwards',easing:'linear'},o));e.an.push(a);return a;};
 /* quem sai: fora do fluxo, no lugar em que estava, incha um pouco e murcha */
 const sr=sd.getBoundingClientRect();some.forEach((b,i)=>{const p=de.get(b);if(!p)return;sbPoe(b,true);b.style.cssText='position:absolute;pointer-events:none;margin:0;z-index:0;left:'+(p.x-sr.left+sd.scrollLeft-b.offsetWidth/2)+'px;top:'+(p.y-sr.top+sd.scrollTop-b.offsetHeight/2)+'px';
  const fim=()=>{b.style.cssText='';sbPoe(b,!!sbEst().v[b.id]);};e.sai.push(fim);
  anda(b,[{transform:'scale(1)',opacity:1},{transform:'scale(1.14,.9)',opacity:1,offset:.28},{transform:'scale(.86,1.1)',opacity:.85,offset:.5},{transform:'scale(.1)',opacity:0}],{duration:300,delay:i*35,easing:'ease-in-out',fill:'both'}).onfinish=()=>{const j=e.sai.indexOf(fim);if(j>=0){e.sai.splice(j,1);fim();}};});
 /* quem fica: desliza com mola e gelatina até o novo lugar */
 let i=0;B.forEach(b=>{const p=para.get(b);if(!p||some.includes(b))return;const o=vem.includes(b)?null:de.get(b);
  if(!o){anda(b,sbMola((x,w)=>({transform:'scale('+Math.max(.02,x+w*.1).toFixed(3)+','+Math.max(.02,x-w*.1).toFixed(3)+')',opacity:Math.min(1,Math.max(0,x*1.6)).toFixed(3)})),{duration:820,delay:90+vem.indexOf(b)*55});return;}
  const d=o.y-p.y;if(Math.abs(d)<.5)return;const g=Math.min(.16,Math.abs(d)/700+.05);
  anda(b,sbMola((x,w)=>({transform:'translateY('+(d*(1-x)).toFixed(2)+'px) scale('+(1-w*g).toFixed(3)+','+(1+w*g).toFixed(3)+')'})),{duration:900,delay:(some.length?70:0)+(i++)*14});});}
