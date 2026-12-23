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
{const st=document.createElement('style');st.textContent=`
 #insHud{position:absolute;right:10px;top:150px;width:206px;z-index:14;display:none;background:var(--panel);border:1px solid var(--brass);color:#e9eef5;padding:8px 10px 10px;font:500 13px Barlow,system-ui,sans-serif;backdrop-filter:blur(8px);-webkit-backdrop-filter:blur(8px)}
 #insHud.on{display:block}#insHud header{display:flex;align-items:center;justify-content:space-between;color:var(--brass);font:600 12px "Barlow Condensed",sans-serif;letter-spacing:.08em;text-transform:uppercase}
 #insHud button{min-height:40px;min-width:40px;background:rgba(127,209,255,.08);border:1px solid var(--line2);color:inherit;font:600 14px Barlow,system-ui,sans-serif;cursor:pointer}
 #insHud header button{border:0;background:none;font-size:18px}#insHud svg{display:block;width:104px;height:104px;margin:2px auto}
 #insHud .r{display:flex;gap:6px;align-items:center;margin-top:6px}#insHud .r span{flex:1;text-align:center;line-height:1.2}#insHud p{margin:0;text-align:center}#insHud .fi{width:100%;margin-top:8px}
 @media (max-height:520px){#insHud{top:58px;width:190px}#insHud svg{width:72px;height:72px}}`;document.head.appendChild(st);}
function insOpen(k){let h=$('#insHud');if(!h){h=document.createElement('div');h.id='insHud';h.setAttribute('role','group');h.setAttribute('aria-label','Instrumentos de manobra');let t='';for(let d=0;d<360;d+=10)t+='<line x1="60" y1="6" x2="60" y2="'+(d%30?10:14)+'" stroke="#1b1a18" stroke-width="1.2" transform="rotate('+d+' 60 60)"/>';
  [['N',0],['E',90],['S',180],['W',270]].forEach(q=>t+='<text x="60" y="27" text-anchor="middle" font-family="Georgia,serif" font-weight="700" font-size="14" fill="'+(q[1]?'#1b1a18':'#a3231b')+'" transform="rotate('+q[1]+' 60 60)">'+q[0]+'</text>');
  h.innerHTML='<header><span>Instrumentos</span><button data-i="x" aria-label="Fechar">×</button></header><svg viewBox="0 0 120 120" aria-hidden="true"><circle cx="60" cy="60" r="58" fill="#b08a3c"/><circle cx="60" cy="60" r="54" fill="#f4efdf"/><g id="insC">'+t+'<path d="M60 32 L65 60 L60 88 L55 60Z" fill="#1b1a18"/><path d="M60 32 L65 60 L55 60Z" fill="#a3231b"/></g><path d="M60 1 L64 9 L56 9Z" fill="#a3231b"/></svg><p id="insH"></p>'+
  '<div class="r"><button data-i="rb" aria-label="Leme a bombordo">◀</button><span id="insR"></span><button data-i="re" aria-label="Leme a boreste">▶</button></div><div class="r"><button data-i="om" aria-label="Ordem anterior">−</button><span id="insO"></span><button data-i="op" aria-label="Próxima ordem">+</button></div>'+
  '<div class="r" id="insDk"><button data-i="dm" aria-label="Ordem de cabos anterior">‹</button><span id="insD"></span><button data-i="dp" aria-label="Próxima ordem de cabos">›</button></div><button class="fi" data-i="f">Ver a história</button>';
  h.addEventListener('click',e=>{const b=e.target.closest('[data-i]');if(!b)return;const i=b.dataset.i;if(i==='x')insClose();else if(i==='rb')insRud(-5);else if(i==='re')insRud(5);else if(i==='om')insOrd(-1);else if(i==='op')insOrd(1);else if(i==='dm')insDock(-1);else if(i==='dp')insDock(1);
   else if(i==='f'){const id=INS.k==='helm'?'timao':INS.k==='comp'?'bussola':INS.k==='dock'||INS.at.x<0?'ponteAtrac':'telegrafoP';insClose();S.sel=[id];openTab('ficha');}});$('#app').appendChild(h);}
 INS.k=k;INS.at=F.p.clone();$('#insDk').style.display=F.p.x<0?'':'none';h.classList.add('on');insUI();}
function insClose(){const h=$('#insHud');if(h)h.classList.remove('on');INS.at=null;}
function insUI(){const L=window.TitanicI18n?.tr||(v=>v),m=insMag(),s=(id,v)=>{const e=$(id);if(e&&e.textContent!==v)e.textContent=v;};$('#insC').setAttribute('transform','rotate('+(-m).toFixed(1)+' 60 60)');
 s('#insH',L('Agulha')+' '+fullDegrees(m)+' · '+L('verdadeiro')+' '+fullDegrees(shipHeading()));s('#insR',nav.rud===0?L('Leme a meio'):Math.abs(nav.rud)+'° '+L(nav.rud>0?'a boreste':'a bombordo'));s('#insO',L(ORD_PT[tel.ord]));s('#insD',L(DOCK_PT[INS.dock]));}
function instrStep(dt){if(S.walk==='ponte'||(!S.visit&&!S.walk)){const r=insMag()*PI/180;INS.card.forEach(c=>{c.rotation.z=r;});if(INS.wheel&&GLX.wheel)INS.wheel.rotation.x=GLX.wheel.rotation.x;
  INS.tel.forEach(q=>{const a=q.s>0?-(INS.dock/(DOCK_PT.length-1)*2-1)*1.1:-(tel.ord-4)*.36;q.o.rotation.z+=(a-q.o.rotation.z)*Math.min(1,dt*5);});}
 if(INS.at){if(S.walk!=='ponte'||S.tab||F.p.distanceTo(INS.at)>5)insClose();else insUI();}}
insInit();
