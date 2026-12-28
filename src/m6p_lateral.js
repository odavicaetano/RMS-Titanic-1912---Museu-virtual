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
function sbQuer(){if(S.mq)return{bExit:true,bWalk:true,bHorn:false,bBell:false,bRocket:false,bBP:false,rcV:false};const f=sbFora();return{bExit:!!(S.visit||S.walk||S.gavea),bWalk:!S.lad,bHorn:f,bBell:f,bRocket:f,bBP:!S.visit,rcV:S.visit==='recepcao'};}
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
/* mola macia: parte do repouso, passa uns 4% do ponto e assenta. Devolve a posição (0 a 1) e a velocidade, que dá a leve elasticidade da forma */
function sbCurva(t){if(t>=1)return[1,0];const a=6.6,w=6.6,e=Math.exp(-a*t);return[1-e*(Math.cos(w*t)+a/w*Math.sin(w*t)),e*Math.sin(w*t)*3.1];}
function sbMola(f){const K=[];for(let i=0;i<=32;i++){const q=sbCurva(i/32);K.push(f(q[0],q[1]));}return K;}
function sbTroca(q,seco){const e=sbEst(),sd=$('#side'),B=[...sd.children],mede=()=>new Map(B.filter(b=>b.offsetParent).map(b=>{const r=b.getBoundingClientRect();return[b,{x:r.left+r.width/2,y:r.top+r.height/2}];}));
 seco=seco||!sd.animate||matchMedia('(prefers-reduced-motion:reduce)').matches||getComputedStyle(sd).visibility==='hidden';
 const de=mede();/* onde cada um aparece agora, mesmo no meio de outra troca */
 e.an.forEach(a=>a.cancel());e.an=[];e.sai.forEach(f=>f());e.sai=[];
 const some=[],vem=[];Object.keys(q).forEach(k=>{const b=document.getElementById(k);if(!b||q[k]===sbVe(b))return;(q[k]?vem:some).push(b);sbPoe(b,q[k]);if(!q[k]&&b.contains(document.activeElement))b.blur();});
 e.v=q;if(seco||(!some.length&&!vem.length))return;
 const para=mede(),anda=(b,K,o)=>{const a=b.animate(K,Object.assign({fill:'backwards',easing:'linear'},o));e.an.push(a);return a;};
 /* quem sai: fora do fluxo, no lugar em que estava, encolhe e some */
 const sr=sd.getBoundingClientRect();some.forEach((b,i)=>{const p=de.get(b);if(!p)return;sbPoe(b,true);b.style.cssText='position:absolute;pointer-events:none;margin:0;z-index:0;left:'+(p.x-sr.left+sd.scrollLeft-b.offsetWidth/2)+'px;top:'+(p.y-sr.top+sd.scrollTop-b.offsetHeight/2)+'px';
  const fim=()=>{b.style.cssText='';sbPoe(b,!!sbEst().v[b.id]);};e.sai.push(fim);
  anda(b,[{transform:'scale(1)',opacity:1},{transform:'scale(.72)',opacity:0}],{duration:240,delay:i*28,easing:'cubic-bezier(.4,0,.2,1)',fill:'both'}).onfinish=()=>{const j=e.sai.indexOf(fim);if(j>=0){e.sai.splice(j,1);fim();}};});
 /* quem fica: desliza até o novo lugar, esticando de leve com a velocidade */
 let i=0;B.forEach(b=>{const p=para.get(b);if(!p||some.includes(b))return;const o=vem.includes(b)?null:de.get(b);
  if(!o){anda(b,sbMola((x,w)=>({transform:'scale('+(.6+.4*x).toFixed(4)+')',opacity:Math.min(1,Math.max(0,x*1.3)).toFixed(3)})),{duration:720,delay:110+vem.indexOf(b)*45});return;}
  const d=o.y-p.y;if(Math.abs(d)<.5)return;const g=Math.min(.045,Math.abs(d)/3200);
  anda(b,sbMola((x,w)=>({transform:'translateY('+(d*(1-x)).toFixed(2)+'px) scale('+(1-w*g).toFixed(3)+','+(1+w*g).toFixed(3)+')'})),{duration:860,delay:(some.length?50:0)+(i++)*10});});}
