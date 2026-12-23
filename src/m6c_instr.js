/* ================= INSTRUMENTOS DE MANOBRA =================
   Bitáculas com rosa que gira de verdade (ponte, casa do leme e ponte de atracação da popa), roda e telégrafos da ponte de atracação
   e um painel pequeno com os comandos do instrumento tocado. As peças são as do próprio modelo, separadas para poder girar.
   A agulha mostra o rumo magnético com a mesma declinação usada na bússola padrão (KELVIN.variation), sem desvio do casco. */
const INS={card:[],tel:[],dock:0,at:null,k:''};
/* ordens usuais de telégrafos de atracação; o texto exato do mostrador do Titanic não foi confirmado */
const DOCK_PT=['Sem ordem','Folgar cabos','Aguentar cabos','Virar cabos','Dar volta aos cabos','Largar cabos'];
function insMag(){return bearing(shipHeading()-KELVIN.variation);}
function insInit(){const sup=items.find(i=>i.id==='superestrutura');if(!GL||!sup)return;root.updateMatrixWorld(true);const inv=new T.Matrix4().copy(root.matrixWorld).invert(),ms=[],pts=items.filter(i=>i.id==='superestrutura').pop(),gr=x=>(x<-79.6||x>77.2?pts:sup).o;
 [sup,pts].forEach((q,i)=>{if(i&&q===sup)return;q.o.traverse(m=>{if((m.isMesh||m.isLineSegments)&&m.geometry&&m.geometry.attributes.position&&m.geometry.attributes.position.count<400000)ms.push(m);});});
 const at=(x,y,z)=>{const g=G(),q=gr(x);q.add(g);g.position.copy(q.worldToLocal(root.localToWorld(V(x,y,z))));g.updateMatrixWorld(true);return g;};
 const cut=(g,bs)=>{let n=0;ms.forEach(m=>{if(!m.geometry.boundingBox)m.geometry.computeBoundingBox();const b=m.geometry.boundingBox.clone().applyMatrix4(new T.Matrix4().multiplyMatrices(inv,m.matrixWorld));if(!bs.some(q=>b.intersectsBox(q)))return;if(takeComps(m,c=>bs.some(q=>q.containsBox(c.b)),g))n++;});return n;};
 const w=at(-118.2,27.37,.01);if(cut(w,[new T.Box3(V(-118.27,26.75,-.64),V(-118.13,27.99,.66))]))INS.wheel=w;
 [-1,1].forEach(s=>{const g=at(-117.56,27.565,s*1.57),z=(a,b)=>s>0?[a,b]:[-b,-a],a=z(1.33,1.44),b=z(1.69,1.81);if(cut(g,[new T.Box3(V(-117.7,27.5,a[0]),V(-117.42,28,a[1])),new T.Box3(V(-117.7,27.5,b[0]),V(-117.42,28,b[1]))]))INS.tel.push({o:g,s});});
 /* rosa dos ventos: 32 pontos e graus, desenhada uma vez para as três bitáculas */
 const tx=ctex(256,256,(c,W)=>{c.fillStyle='#f4efdf';c.fillRect(0,0,W,W);c.translate(W/2,W/2);for(let d=0;d<360;d+=5){c.save();c.rotate(d*PI/180);c.fillStyle='#1b1a18';c.fillRect(-.8,-124,1.6,d%10?6:11);c.restore();}
  for(let i=0;i<32;i++){const L=i%8===0?100:i%4===0?84:i%2===0?62:44,b=i%4===0?13:7;c.save();c.rotate(i*PI/16);c.fillStyle='#1b1a18';c.beginPath();c.moveTo(0,-L);c.lineTo(b,-18);c.lineTo(0,-8);c.fill();c.strokeStyle='#1b1a18';c.lineWidth=1;c.beginPath();c.moveTo(0,-L);c.lineTo(-b,-18);c.lineTo(0,-8);c.stroke();c.restore();}
  c.font='700 21px Georgia,serif';c.textAlign='center';[['N',0],['E',90],['S',180],['W',270]].forEach(q=>{c.save();c.rotate(q[1]*PI/180);c.fillStyle='#f4efdf';c.fillRect(-13,-112,26,21);c.fillStyle=q[1]?'#1b1a18':'#a3231b';c.fillText(q[0],0,-94);c.restore();});
  c.beginPath();c.arc(0,0,7,0,7);c.fillStyle='#b08a3c';c.fill();}),mat=new T.MeshStandardMaterial({map:tx,roughness:.55,metalness:0,color:0xd9cfb8,emissive:0xffffff,emissiveMap:tx,emissiveIntensity:.08});
 const n=V(-.5,.866,0).normalize(),up=V(.866,.5,0).normalize(),rt=new T.Vector3().crossVectors(up,n),bas=new T.Matrix4().makeBasis(rt,up,n);
 [[76.313,30.763,.008],[71.509,30.769,.02],[-117.601,27.712,.008]].forEach(q=>{const g=at(q[0]+n.x*.012,q[1]+n.y*.012,q[2]);g.quaternion.setFromRotationMatrix(bas);const c=new T.Mesh(new T.CircleGeometry(.118,40),mat);c.userData.noEdge=true;g.add(c);
  const l=new T.Mesh(new T.PlaneGeometry(.006,.026),new T.MeshBasicMaterial({color:0xa3231b}));l.position.set(0,.112,.003);l.userData.noEdge=true;g.add(l);INS.card.push(c);insDome(g);});}
/* domo de latão dourado sobre a rosa, com a janela de leitura voltada para o timoneiro: a rosa continua girando e o toque funciona por cima dele.
   Referencial local: +z é o eixo do capitel inclinado e -y o lado do timoneiro */
let _insD=null;function insDome(g){if(!_insD){const w=V(0,-Math.sin(.42),Math.cos(.42)),e1=V(0,-Math.cos(.42),-Math.sin(.42)),e2=V(1,0,0),A=.62,nu=48,nt=12,P=[],I=[],S3=V(.138,.174,.16),rim=[],dir=(t,u)=>w.clone().multiplyScalar(Math.cos(t)).addScaledVector(e1,Math.sin(t)*Math.cos(u)).addScaledVector(e2,Math.sin(t)*Math.sin(u)).multiply(S3);
  for(let i=0;i<=nu;i++){const u=i/nu*PI*2,te=Math.max(A+.01,Math.atan2(w.z,-e1.z*Math.cos(u)));rim.push(dir(A,u).multiplyScalar(1.004));for(let j=0;j<=nt;j++){const p=dir(A+(te-A)*j/nt,u);P.push(p.x,p.y,Math.max(0,p.z));}}
  for(let i=0;i<nu;i++)for(let j=0;j<nt;j++){const a=i*(nt+1)+j,b=a+nt+1;I.push(a,a+1,b,b,a+1,b+1);}const d=new T.BufferGeometry();d.setAttribute('position',new T.Float32BufferAttribute(P,3));d.setIndex(I);d.computeVertexNormals();
  const el=[];for(let i=0;i<48;i++){const a=i/48*PI*2;el.push(V(Math.cos(a)*S3.x,Math.sin(a)*S3.y,-.01));}rim.pop();
  const br=new T.MeshStandardMaterial({color:0xd29a1e,metalness:.3,roughness:.34,side:DS}),dk=new T.MeshStandardMaterial({color:0x9a7222,metalness:.45,roughness:.35});[br,dk].forEach(m=>{m.clippingPlanes=CLIP;});
  _insD=[[d,br],[new T.TubeGeometry(new T.CatmullRomCurve3(rim,true),64,.0065,6,true),dk],[new T.TubeGeometry(new T.CatmullRomCurve3(el,true),64,.015,8,true),br]];}
 _insD.forEach(q=>{const m=new T.Mesh(q[0],q[1]);m.position.y=.026;m.userData.noEdge=true;g.add(m);});}
/* toque no domo da bússola: distância até ele ao longo do raio, ou 0. O domo é montado depois da lista de peças tocáveis do navio */
function insDomeAt(r){if(S.walk!=='ponte')return 0;let b=0;const p=V();INS.card.forEach(c=>{c.getWorldPosition(p);const d=p.distanceTo(r.origin);if(d<4&&r.distanceSqToPoint(p)<.028&&(!b||d<b))b=d;});return b;}
/* qual instrumento foi tocado, pelo ponto no referencial do navio */
function insPick(p){if(S.walk!=='ponte')return null;/* entre os raios da roda também vale: o toque atravessa o vão e acertaria o convés atrás */{const c=root.worldToLocal(cam.position.clone());for(const w of [[75.711,30.42,.01],[70.91,30.425,.02],[-118.2,27.37,.01]]){const k=(w[0]-c.x)/(p.x-c.x);if(!(k>0&&k<=1.001)||Math.abs(w[0]-c.x)>3)continue;const y=c.y+(p.y-c.y)*k,z=c.z+(p.z-c.z)*k;if(Math.hypot(y-w[1],z-w[2])<.6){p.z=z;return 'helm';}}}const x=p.x,y=p.y,z=p.z,az=Math.abs(z);
 if(x<-116.9&&x>-119.1&&y>26.5&&y<28.4){if(az<.72)return x<-117.95?'helm':'comp';if(az>1.1&&az<2.1)return z>0?'dock':'tele';}
 if(az<.45&&y>29.7&&y<31.5&&((x>75.9&&x<76.75)||(x>71.25&&x<71.8)))return 'comp';if(az<.72&&y>29.7&&y<31.5&&x>70.6&&x<=71.25)return 'helm';return null;}
/* raio do toque contra o plano de cada roda do leme, até 3 m: o timão responde sozinho */
function insHelmRay(){const a=root.worldToLocal(ray.ray.origin.clone()),b=root.worldToLocal(ray.ray.at(1,new T.Vector3())).sub(a);for(const w of [[75.711,30.42,.01],[70.91,30.425,.02],[-118.2,27.37,.01]]){const t=(w[0]-a.x)/b.x;if(!(t>0&&t<3))continue;const y=a.y+b.y*t,z=a.z+b.z*t;if(Math.hypot(y-w[1],z-w[2])<.6)return {x:w[0],y,z};}return null;}
function insTap(k,p){if(k==='helm'){insRud(p&&p.z<0?-5:5);}else if(k==='tele')insOrd(1);else if(k==='dock')insDock(1);else ac();insOpen(k);}
function insRud(d){ac();nav.rud=d===0?0:Math.max(-35,Math.min(35,nav.rud+d));rudUI();tone(210,.05,'triangle',.03);}
function insOrd(d){const o=Math.max(0,Math.min(8,tel.ord+d));if(o!==tel.ord)sendOrder(o);}
function insDock(d){INS.dock=(INS.dock+d+DOCK_PT.length)%DOCK_PT.length;ac();bell();}
/* painel dos timões e bitáculas: mostrador redondo que flutua sobre a vista. O alto do mostrador é para onde o visitante olha; a marca vermelha no aro é a proa
   do navio (a linha de fé) e a rosa mostra o rumo magnético, como a da bitácula. O desenho segue rosas náuticas de 1912; não é cópia de um exemplar do Titanic */
{const st=document.createElement('style');st.textContent=`
 #insHud{position:absolute;right:12px;top:150px;width:212px;z-index:14;display:none;color:#efe6d0;font:500 13px Barlow,system-ui,sans-serif;opacity:0;transform:translateY(8px) scale(.97);transition:opacity .28s,transform .28s cubic-bezier(.25,.8,.3,1);pointer-events:none}
 #insHud.on{display:block}#insHud.in{opacity:1;transform:none;pointer-events:auto}
 #insHud .dial{position:relative;width:204px;height:204px;margin:0 auto;border-radius:50%;background:conic-gradient(from 25deg,#7a5730,#e2c280 15%,#876334 26%,#c79b55 34%,#7a5a30 53%,#d1b06f 73%,#f3d99c 81%,#7a5730);box-shadow:0 14px 34px rgba(0,0,0,.5),inset 1px 2px 3px #ffe3a0,inset -2px -3px 6px rgba(40,24,6,.7)}
 #insHud canvas{position:absolute;left:12px;top:12px;width:180px;height:180px;border-radius:50%;will-change:transform}
 #insHud .vid{position:absolute;left:11px;top:11px;width:182px;height:182px;border-radius:50%;pointer-events:none;box-shadow:inset 0 3px 12px rgba(10,6,0,.75),inset 0 0 0 1.5px #3a2812;background:radial-gradient(ellipse 70% 42% at 38% 20%,rgba(255,255,255,.3),rgba(255,255,255,0) 72%)}
 #insHud .olh{position:absolute;left:50%;top:9px;width:2px;height:30px;margin-left:-1px;border-radius:1px;background:#1c1a17;box-shadow:0 0 0 1px rgba(255,248,221,.75);pointer-events:none}
 #insHud .proa{position:absolute;inset:0;will-change:transform;pointer-events:none}#insHud .proa:before{content:"";position:absolute;left:50%;top:-3px;width:16px;height:17px;margin-left:-8px;background:#a3231b;clip-path:polygon(50% 100%,0 0,100% 0);filter:drop-shadow(0 1px 1px rgba(0,0,0,.6))}
 #insHud button{box-sizing:border-box;flex:none;width:44px;height:44px;padding:0;border-radius:50%;border:1px solid rgba(201,162,74,.55);background:rgba(10,17,32,.6);color:#f0dfb2;cursor:pointer;display:flex;align-items:center;justify-content:center;font:600 13.5px Barlow,system-ui,sans-serif}#insHud button:focus-visible{outline:2px solid #f6e6b8;outline-offset:2px}#insHud button:active{background:rgba(201,162,74,.28)}
 #insHud button svg{width:18px;height:18px;fill:none;stroke:currentColor;stroke-width:1.9;stroke-linecap:round;stroke-linejoin:round}
 #insHud .cl,#insHud .sn{position:absolute;z-index:2;top:-18px;background:rgba(10,17,32,.88)}#insHud .cl{right:-12px}#insHud .sn{left:-12px;display:none}#insHud.tem .sn{display:flex}#insHud .sn[aria-pressed=true]{background:#e6c77e;color:#1a1206}
 #insHud .pn{margin-top:10px;padding:9px 9px 10px;border-radius:18px;background:#0a1120;border:1px solid rgba(201,162,74,.45);box-shadow:0 10px 26px rgba(0,0,0,.35)}/* fundo opaco e sem desfoque: nada do que está atrás aparece, e o navegador não refaz o desfoque sobre o 3D a cada quadro */
 #insHud .lt{display:flex;justify-content:space-around;text-align:center;font-size:11.5px;color:#b7c0cf}#insHud .lt b{display:block;font:600 19px/1.15 Barlow,system-ui,sans-serif;color:#f6ecd2;font-variant-numeric:tabular-nums}#insHud .lt div:first-child b{color:#f0a89c}
 #insHud .r{display:flex;gap:6px;align-items:center;margin-top:7px}#insHud .r>span{flex:1;text-align:center;line-height:1.2}#insHud .lm{display:block;position:relative;height:3px;margin:6px 6px 0;border-radius:2px;background:rgba(240,223,178,.25)}#insHud .lm i{position:absolute;left:50%;top:-3px;width:3px;height:9px;margin-left:-1.5px;border-radius:2px;background:#e6c77e;transition:left .35s cubic-bezier(.25,.8,.3,1)}
 #insHud .fi{width:100%;margin-top:8px;border-radius:22px}
 @media(max-width:899px){#insHud{right:62px;top:168px;width:196px}#insHud .dial{width:176px;height:176px}#insHud canvas{width:152px;height:152px}#insHud .vid{width:154px;height:154px}#insHud .pn{margin-top:8px}}
 @media(max-height:640px){#insHud{top:58px;width:auto;display:none;gap:12px;align-items:flex-start}#insHud.on{display:flex}#insHud .dial{width:164px;height:164px}#insHud canvas{width:140px;height:140px}#insHud .vid{width:142px;height:142px}#insHud .pn{margin-top:0;width:196px;order:-1}}
 @media(prefers-reduced-motion:reduce){#insHud,#insHud .lm i{transition:none}}`;document.head.appendChild(st);}
/* rosa do painel: graus de 5 em 5 no aro, algarismos de 30 em 30, estrela de 32 pontas em claro e escuro e a flor de lis no norte */
function insRose(cv){const c=cv.getContext('2d'),ink='#1d1b18',red='#a3231b',R=256;cv.width=cv.height=512;c.translate(R,R);const p=c.createRadialGradient(-50,-70,10,0,0,R);p.addColorStop(0,'#fffaea');p.addColorStop(.8,'#f3e8cb');p.addColorStop(1,'#d8c79f');c.fillStyle=p;c.beginPath();c.arc(0,0,R,0,7);c.fill();
 const ring=(r,w)=>{c.beginPath();c.arc(0,0,r,0,7);c.lineWidth=w;c.strokeStyle=ink;c.stroke();},rot=(d,f)=>{c.save();c.rotate(d*PI/180);f();c.restore();};ring(248,2.5);ring(206,2);ring(200,1);
 for(let d=0;d<360;d+=5)rot(d,()=>{c.fillStyle=ink;const m=d%10===0;c.fillRect(m?-1.6:-1,-248,m?3.2:2,d%30===0?12:m?18:11);});c.textAlign='center';c.textBaseline='middle';
 for(let d=0;d<360;d+=30)rot(d,()=>{c.font='700 23px Georgia,serif';c.fillStyle=ink;c.fillText(String(d),0,-221);});
 for(const k of[3,2,1,0])for(let i=0;i<32;i++){const q=i%8===0?0:i%4===0?1:i%2===0?2:3;if(q!==k)continue;const L=[142,128,108,84][k],w=[27,22,14,8][k],b=[34,34,46,52][k],col=i===0?red:ink;rot(i*11.25,()=>{[[1,col],[-1,'#fbf4df']].forEach(e=>{c.beginPath();c.moveTo(0,-L);c.lineTo(e[0]*w,-b);c.lineTo(0,k<2?0:-b+8);c.closePath();c.fillStyle=e[1];c.fill();c.lineWidth=1.6;c.strokeStyle=col;c.stroke();});});}
 [['E',90],['S',180],['W',270]].forEach(q=>rot(q[1],()=>{c.font='700 46px Georgia,serif';c.fillStyle=ink;c.fillText(q[0],0,-170);}));[['NE',45],['SE',135],['SW',225],['NW',315]].forEach(q=>rot(q[1],()=>{c.font='700 27px Georgia,serif';c.fillStyle=ink;c.fillText(q[0],0,-160);}));
 /* norte: flor de lis, como nas rosas da época */c.fillStyle=red;c.beginPath();c.moveTo(0,-200);c.bezierCurveTo(15,-184,13,-172,5,-160);c.bezierCurveTo(11,-181,31,-181,28,-162);c.bezierCurveTo(24,-169,16,-166,14,-155);c.lineTo(-14,-155);c.bezierCurveTo(-16,-166,-24,-169,-28,-162);c.bezierCurveTo(-31,-181,-11,-181,-5,-160);c.bezierCurveTo(-13,-172,-15,-184,0,-200);c.fill();c.fillRect(-16,-153,32,4.5);
 c.beginPath();c.arc(0,0,15,0,7);c.fillStyle='#b08a3c';c.fill();c.lineWidth=2;c.strokeStyle='#4a3512';c.stroke();c.beginPath();c.arc(-3,-4,5,0,7);c.fillStyle='#f3dca0';c.fill();}
/* giro do aparelho: a direção para onde aponta o fundo do aparelho (ou o alto da tela, se ele estiver deitado) gira a vista. Só a variação é aplicada, sempre
   somada ao olhar atual, então arrastar com o dedo ou usar as teclas continua valendo e nada volta ao lugar de repente */
const GIR={on:0,h:null,e:0,s:null,t:0,n:0};
function girRead(q){if(q.alpha==null||q.beta==null||q.gamma==null)return;const A=q.alpha*PI/180,B=q.beta*PI/180,C=q.gamma*PI/180,ca=Math.cos(A),sa=Math.sin(A),cb=Math.cos(B),sb=Math.sin(B),cg=Math.cos(C),sg=Math.sin(C),o=((screen.orientation&&screen.orientation.angle)||window.orientation||0)*PI/180,co=Math.cos(o),so=Math.sin(o);
 const x=-ca*sg-sa*sb*cg+co*-sa*cb+so*(ca*cg-sa*sb*sg),y=-sa*sg+ca*sb*cg+co*ca*cb+so*(sa*cg+ca*sb*sg);if(x*x+y*y<.05)return;GIR.h=Math.atan2(x,y);GIR.e=Math.asin(Math.max(-1,Math.min(1,-cb*cg)));GIR.o=o;GIR.n++;if(INS.el)INS.el.classList.add('tem');}
const girTem=()=>!!window.DeviceOrientationEvent&&matchMedia('(pointer:coarse)').matches;
async function girGo(tap){if(GIR.on||!girTem())return;const D=window.DeviceOrientationEvent;if(typeof D.requestPermission==='function'){if(INS.el)INS.el.classList.add('tem');/* o iOS só pergunta dentro de um toque no botão: fora dele o pedido falha em silêncio e o botão continua à mão */try{if(await D.requestPermission()!=='granted')return;GIR.ok=1;}catch(_){return;}if(!INS.at)return;}
 GIR.on=1;GIR.s=GIR.h=null;window.addEventListener('deviceorientation',girRead);girBt();}
function girOff(){if(!GIR.on)return;GIR.on=0;GIR.s=GIR.h=null;window.removeEventListener('deviceorientation',girRead);girBt();}
function girBt(){const b=INS.el&&INS.el.querySelector('.sn');if(b)b.setAttribute('aria-pressed',GIR.on?'true':'false');}
function girStep(dt){if(!GIR.on||GIR.h===null)return;const w=a=>Math.atan2(Math.sin(a),Math.cos(a));if(GIR.s===null||GIR.so!==GIR.o||ptr.size||S.tab){GIR.s=GIR.h;GIR.p=GIR.e;GIR.so=GIR.o;return;}
 /* filtro: tremor da mão abaixo de 0,2 grau não move a vista; o resto chega em curva suave */const k=1-Math.exp(-dt*11),dh=w(GIR.h-GIR.s),de=GIR.e-GIR.p;if(Math.abs(dh)>.0035){const v=dh*k;GIR.s=w(GIR.s+v);F.yaw-=v;}if(Math.abs(de)>.0035){const v=de*k;GIR.p+=v;F.pitch=Math.max(-1.2,Math.min(1.2,F.pitch+v));}}
/* para onde a vista aponta, em graus a partir da proa, por boreste */
const insRel=()=>Math.atan2(-Math.cos(F.yaw),-Math.sin(F.yaw))*180/PI;
function insOpen(k){let h=INS.el;if(!h){h=INS.el=document.createElement('div');h.id='insHud';h.setAttribute('role','group');h.setAttribute('aria-label','Instrumentos de manobra');const I=p=>'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="'+p+'"/></svg>',e=I('M15 5l-7 7 7 7'),d=I('M9 5l7 7-7 7');
  h.innerHTML='<div class="dial"><canvas aria-hidden="true"></canvas><div class="proa"></div><div class="vid"></div><i class="olh"></i><button type="button" class="sn" data-i="g" aria-pressed="false" title="Girar com o aparelho" aria-label="Girar com o aparelho">'+I('M8 4h8a1 1 0 0 1 1 1v14a1 1 0 0 1-1 1H8a1 1 0 0 1-1-1V5a1 1 0 0 1 1-1zM3.5 9a6 6 0 0 0 0 6M20.5 9a6 6 0 0 1 0 6')+'</button><button type="button" class="cl" data-i="x" title="Fechar" aria-label="Fechar">'+I('M6 6l12 12M18 6L6 18')+'</button></div>'+
  '<div class="pn"><div class="lt"><div><b id="insP"></b><span>Proa</span></div><div><b id="insV"></b><span>Olhar</span></div></div>'+
  '<div class="r"><button type="button" data-i="rb" aria-label="Leme a bombordo">'+e+'</button><span><span id="insR"></span><span class="lm"><i></i></span></span><button type="button" data-i="re" aria-label="Leme a boreste">'+d+'</button></div><div class="r"><button type="button" data-i="om" aria-label="Ordem anterior">'+e+'</button><span id="insO"></span><button type="button" data-i="op" aria-label="Próxima ordem">'+d+'</button></div>'+
  '<div class="r" id="insDk"><button type="button" data-i="dm" aria-label="Ordem de cabos anterior">'+e+'</button><span id="insD"></span><button type="button" data-i="dp" aria-label="Próxima ordem de cabos">'+d+'</button></div><button type="button" class="fi" data-i="f">Ver a história</button></div>';
  h.addEventListener('click',e=>{const b=e.target.closest('[data-i]');if(!b)return;const i=b.dataset.i;if(i==='x')insClose();else if(i==='g'){if(GIR.on)girOff();else girGo(true);}else if(i==='rb')insRud(-5);else if(i==='re')insRud(5);else if(i==='om')insOrd(-1);else if(i==='op')insOrd(1);else if(i==='dm')insDock(-1);else if(i==='dp')insDock(1);
   else if(i==='f'){const id=INS.k==='helm'?'timao':INS.k==='comp'?'bussola':INS.k==='dock'||INS.at.x<0?'ponteAtrac':'telegrafoP';insClose();S.sel=[id];openTab('ficha');}});insRose(h.querySelector('canvas'));$('#app').appendChild(h);INS.cv=h.querySelector('canvas');INS.pr=h.querySelector('.proa');INS.lm=h.querySelector('.lm i');}
 const novo=!INS.at;INS.k=k;INS.at=F.p.clone();$('#insDk').style.display=F.p.x<0?'':'none';clearTimeout(INS.tm);h.classList.add('on');void h.offsetWidth;h.classList.add('in');if(novo){INS.a=undefined;girGo();}insUI(0);}
function insClose(){const h=INS.el;if(h){h.classList.remove('in');clearTimeout(INS.tm);INS.tm=setTimeout(()=>h.classList.remove('on'),300);}INS.at=null;girOff();}
function insUI(dt){const L=window.TitanicI18n?.tr||(v=>v),m=insMag(),rel=insRel(),s=(id,v)=>{const e=$(id);if(e&&e.textContent!==v)e.textContent=v;},v=bearing(m+rel);
 /* a rosa tem inércia, como a que flutua no álcool da bitácula: mola amortecida pelo caminho mais curto */if(INS.a===undefined||matchMedia('(prefers-reduced-motion: reduce)').matches){INS.a=v;INS.av=0;}else for(let i=0;i<3;i++){const q=Math.min(.05,dt||0)/3,d=((v-INS.a)%360+540)%360-180;INS.av+=(d*95-INS.av*17)*q;INS.a+=INS.av*q;}
 INS.cv.style.transform='rotate('+(-INS.a).toFixed(2)+'deg)';INS.pr.style.transform='rotate('+(-rel).toFixed(2)+'deg)';INS.lm.style.left=(50+nav.rud/35*50)+'%';
 s('#insP',fullDegrees(m));s('#insV',fullDegrees(v));s('#insR',nav.rud===0?L('Leme a meio'):Math.abs(nav.rud)+'° '+L(nav.rud>0?'a boreste':'a bombordo'));s('#insO',L(ORD_PT[tel.ord]));s('#insD',L(DOCK_PT[INS.dock]));}
function instrStep(dt){if(S.walk==='ponte'||(!S.visit&&!S.walk)){const r=insMag()*PI/180;INS.card.forEach(c=>{c.rotation.z=r;});if(INS.wheel&&GLX.wheel)INS.wheel.rotation.x=GLX.wheel.rotation.x;
  INS.tel.forEach(q=>{const a=q.s>0?-(INS.dock/(DOCK_PT.length-1)*2-1)*1.1:-(tel.ord-4)*.36;q.o.rotation.z+=(a-q.o.rotation.z)*Math.min(1,dt*5);});}
 if(INS.at){if(S.walk!=='ponte'||S.tab||F.p.distanceTo(INS.at)>5)insClose();else{girStep(dt);insUI(dt);}}}
insInit();
