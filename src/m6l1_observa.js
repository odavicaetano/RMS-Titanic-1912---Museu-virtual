
/* ===== CÂMERA DE OBSERVAÇÃO =====
   Uma só câmera para olhar um equipamento de perto e voltar: guindastes, bitáculas e bússola padrão. O visitante continua parado onde estava (F não muda); só a lente vai e volta, sem escurecer
   nem carregar nada. alvo(o) escreve em o.p e o.q a pose no referencial do navio e em o.f o ângulo de visão; via(a,b,u,o) escolhe o caminho, quando a reta passaria por dentro de alguma peça. */
const OBS={m:null,t:0,T:1.2,de:null,fim:0,a:{p:new T.Vector3(),q:new T.Quaternion(),f:60},b:{p:new T.Vector3(),q:new T.Quaternion(),f:60},n:{p:new T.Vector3(),q:new T.Quaternion(),f:60},iq:new T.Quaternion(),mt:new T.Matrix4(),up:new T.Vector3(0,1,0)};
const obsE=u=>u*u*u*(u*(u*6-15)+10);
function obsOlha(o,p,t){o.p.copy(p);OBS.mt.lookAt(p,t,OBS.up);o.q.setFromRotationMatrix(OBS.mt);}
const obsCalmo=()=>matchMedia('(prefers-reduced-motion: reduce)').matches;
/* o ponto de partida é sempre a imagem que está na tela: trocar no meio do caminho não dá salto */
function obsVai(m,T_){if(!OBS.m)obsBase(OBS.n);OBS.de={p:OBS.n.p.clone(),q:OBS.n.q.clone(),f:OBS.n.f};OBS.m=m;OBS.fim=0;OBS.t=0;OBS.T=obsCalmo()?.01:T_||1.3;}
function obsVolta(T_){if(!OBS.m||OBS.fim)return;OBS.de={p:OBS.n.p.clone(),q:OBS.n.q.clone(),f:OBS.n.f};OBS.fim=1;OBS.t=0;OBS.T=obsCalmo()?.01:T_||1.2;}
function obsLarga(){const m=OBS.m;OBS.m=null;OBS.fim=0;if(m&&m.solta)m.solta();}
function obsBase(o){root.updateMatrixWorld(true);OBS.iq.setFromRotationMatrix(root.matrixWorld).invert();o.p.copy(cam.position);root.worldToLocal(o.p);o.q.copy(OBS.iq).multiply(cam.quaternion);o.f=F.fov;}
function obsCam(dt){if(!OBS.m)return;if(!S.fp||S.visit||S.walk!=='ponte'){obsLarga();return;}const n=OBS.n,a=OBS.a,b=OBS.b,m=OBS.m;obsBase(a);OBS.t+=Math.min(.05,dt);const u=Math.min(1,OBS.t/OBS.T),e=obsE(u);if(OBS.fim){b.p.copy(a.p);b.q.copy(a.q);b.f=a.f;}else m.alvo(b,dt);
 if(u>=1){if(OBS.fim){obsLarga();return;}n.p.copy(b.p);n.q.copy(b.q);n.f=b.f;}else{const d=OBS.de;if(!(m.via&&m.via(d,b,e,n)))n.p.lerpVectors(d.p,b.p,e);n.q.slerpQuaternions(d.q,b.q,e);n.f=d.f+(b.f-d.f)*e;}
 cam.position.copy(n.p).applyMatrix4(root.matrixWorld);cam.quaternion.setFromRotationMatrix(root.matrixWorld).multiply(n.q);const nr=m.near&&(OBS.fim?u<.35:u>.55)?m.near:0;if(nr)cam.near=nr;if(nr||Math.abs(cam.fov-n.f)>.005){cam.fov=n.f;cam.updateProjectionMatrix();}}
/* camada transparente que recebe o arraste, a pinça e a roda enquanto a câmera de observação está em uso: nada disso chega aos botões nem à caminhada */
function obsCamada(id,gira,zoom){const l=document.createElement('div');l.id=id;l.hidden=true;l.setAttribute('aria-hidden','true');l.style.cssText='position:fixed;inset:0;z-index:12;touch-action:none;cursor:grab';document.body.appendChild(l);const P=new Map();let pin=0;
 l.addEventListener('pointerdown',e=>{e.preventDefault();e.stopPropagation();P.set(e.pointerId,[e.clientX,e.clientY]);pin=0;l.style.cursor='grabbing';try{l.setPointerCapture(e.pointerId);}catch(_){}});
 l.addEventListener('pointermove',e=>{const q=P.get(e.pointerId);if(!q)return;const dx=e.clientX-q[0],dy=e.clientY-q[1];q[0]=e.clientX;q[1]=e.clientY;if(P.size===1)gira(dx,dy);else{const v=[...P.values()],d=Math.hypot(v[0][0]-v[1][0],v[0][1]-v[1][1]);if(pin&&d>4)zoom(pin/d);pin=d;}});
 ['pointerup','pointercancel','lostpointercapture'].forEach(k=>l.addEventListener(k,e=>{P.delete(e.pointerId);pin=0;if(!P.size)l.style.cursor='grab';}));
 l.addEventListener('wheel',e=>{e.preventDefault();e.stopPropagation();zoom(Math.exp(Math.max(-240,Math.min(240,e.deltaY*(e.deltaMode===1?33:e.deltaMode===2?400:1)))*.0012));},{passive:false});l.addEventListener('contextmenu',e=>e.preventDefault());l.solta=()=>{P.clear();pin=0;};return l;}
{const st=document.createElement('style');st.textContent='body.obs #app>:not(canvas):not(#fade):not(#wait):not(#cenaT):not(#toast),body.obs #musMini,body.obs #zenB,body.obs #kbHint,body:has(#elP:not([hidden])) #kbHint{visibility:hidden!important;pointer-events:none!important}';document.head.appendChild(st);}
function obsTela(on){document.body.classList.toggle('obs',on);if(on){for(const k in keys)keys[k]=false;ptr.clear();window.__joyEnd?.();if(V360.on)v360Sai();if(INS.at)insClose();if(S.tab)closeSheet();}}
