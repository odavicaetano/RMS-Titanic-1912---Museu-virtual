/* ---- proa: sala das lanternas (convés C, bombordo) ----
   Documentado: relatório britânico de 1912, "On the port side, at the extreme after-end and opening on to the deck, was the lamp room"; depoimento de Samuel Hemming
   no inquérito americano: as lanternas dos botes ficavam todas aqui, num compartimento só para elas, eram quadradas, com cerca de 10 polegadas de altura e 6 de lado, e queimavam óleo de colza.
   Reconstrução: medidas da sala, ponto exato da porta na antepara, estante, bancada e o resto do equipamento. Casca, porta e piso ficam em m6b_acessos.js. */
/* vidro: um só material para todas; a cor vem dos vértices */
let _lnV=null;const lnVidro=()=>_lnV||(_lnV=new T.MeshStandardMaterial({vertexColors:true,transparent:true,opacity:.34,roughness:.12,metalness:.05,side:DS,depthWrite:false}));
const lnAqui=()=>S.walk==='caldeiras'&&!S.visit&&!S.lad&&F.p.x>95.9&&F.p.x<99.3&&F.p.z<-7.74&&F.p.y>20.5;
/* acender e apagar: chama (uma malha para todas) e três manchas de luz por lanterna (halo na frente do vidro, claridade atrás e no apoio), com brilho somado.
   O estado vale até o fim da sessão, saindo da sala ou não */
function lnLiga(g,LT){const n=LT.length,m=new T.Matrix4(),u=new T.Quaternion(),e=new T.Euler(0,0,0,'YXZ'),p=V(0,0,0),s=V(1,1,1),c=new T.Color(),nada=new T.Matrix4().makeScale(0,0,0),lnP=V(0,0,0);
 const tx_=ctex(64,64,(x,w)=>{x.fillStyle='#000';x.fillRect(0,0,w,w);const r=x.createRadialGradient(32,32,0,32,32,32);[[0,1],[.12,.72],[.3,.32],[.55,.1],[.8,.02],[1,0]].forEach(q=>{const v=Math.round(255*q[1]);r.addColorStop(q[0],'rgb('+v+','+v+','+v+')');});x.fillStyle=r;x.fillRect(0,0,w,w);}),ad={blending:T.AdditiveBlending,transparent:true,depthWrite:false,fog:false};
 const fl=new T.InstancedMesh(new T.LatheGeometry([[0,0],[.0048,.004],[.0066,.011],[.0052,.021],[.0022,.032],[0,.04]].map(q=>new T.Vector2(q[0],q[1])),14),new T.MeshBasicMaterial(ad),n),hl=new T.InstancedMesh(new T.PlaneGeometry(1,1),new T.MeshBasicMaterial(Object.assign({map:tx_,side:DS},ad)),n*3);
 [fl,hl].forEach((o,i)=>{o.frustumCulled=false;o.renderOrder=3+i;o.raycast=()=>{};o.userData.noEdge=true;for(let j=0;j<o.count;j++){o.setMatrixAt(j,nada);o.setColorAt(j,c.setRGB(0,0,0));}o.visible=false;g.add(o);});
 const pos=(q,x,y,z)=>{const a=Math.cos(q.ry),b=Math.sin(q.ry);return p.set(q.p[0]+x*a+z*b,q.p[1]+y,q.p[2]+z*a-x*b);};
 const poe=(i,t)=>{const q=LT[i],k=tqE(q.k),ox=q.t==='bote'||q.t==='mao'||q.t==='branca',tr=PLT.rm?0:1,f=1+tr*(.035*Math.sin(t*7.1+i*1.9)+.025*Math.sin(t*12.7+i*4.3));
  if(k<.001){fl.setMatrixAt(i,nada);for(let j=0;j<3;j++)hl.setMatrixAt(i*3+j,nada);return;}
  fl.setMatrixAt(i,m.compose(pos(q,0,q.fy-.012,0),u.setFromEuler(e.set(0,q.ry,tr*.03*Math.sin(t*5.3+i))),s.set(k,k*f*1.05,k)));c.setHex(ox?0xffd890:q.c);fl.setColorAt(i,c.multiplyScalar(k));
  const H=ox?[.4,.5,.42]:[.46,.55,.5],B=ox?[.62,.34,.4]:[.7,.4,.42];c.setHex(q.c).convertSRGBToLinear();const cr=c.r,cg=c.g,cb=c.b,pm_=(j,w,h,b)=>{hl.setMatrixAt(i*3+j,m.compose(p,u,s.set(w,h,1)));hl.setColorAt(i*3+j,c.setRGB(cr*b*k*f,cg*b*k*f,cb*b*k*f));};
  /* o halo fica entre a chama e quem olha; nas luzes de navegação, as costas de cobre são cegas */{pos(q,0,q.fy+.008,0);let dx=lnP.x-p.x,dz=lnP.z-p.z;const l=Math.hypot(dx,dz)||1,nv=q.t!=='bote'&&q.t!=='mao',fr=(dx*Math.sin(q.ry)+dz*Math.cos(q.ry))/l,v=nv?Math.max(0,Math.min(1,(fr+.1)/.5)):1;p.x+=dx/l*q.fr;p.z+=dz/l*q.fr;u.setFromEuler(e.set(0,Math.atan2(dx,dz),0));pm_(0,H[0],H[0],B[0]*v);u.setFromEuler(e.set(0,q.ry,0));}pos(q,0,q.fy+.02,-q.bk);pm_(1,H[1],H[1],B[1]);if(q.ch){pos(q,0,.003,.03);u.setFromEuler(e.set(-PI/2,q.ry,0,'YXZ'));pm_(2,H[2],H[2]*.8,B[2]);}else hl.setMatrixAt(i*3+2,nada);};
 /* anima só enquanto há lanterna acesa ou apagando, e só com alguém na sala */
 const roda=()=>{fl.visible=hl.visible=true;tqRun('lanternas',1e9,t=>{const a=lnAqui(),d=performance.now(),dt=Math.min(.05,(d-(LT.t||d))/1000);LT.t=d;lnP.set(F.p.x,0,F.p.z);let viva=false,mv=false;LT.forEach(q=>{if(q.k!==q.on){q.k=q.on>q.k?Math.min(1,q.k+dt/.24):Math.max(0,q.k-dt/.24);mv=true;}if(q.k>0)viva=true;});if(mv||a&&viva){LT.forEach((q,i)=>poe(i,t));[fl,hl].forEach(o=>{o.instanceMatrix.needsUpdate=o.instanceColor.needsUpdate=true;});}if(!viva&&!mv){fl.visible=hl.visible=false;const w=TQ.an.find(x=>x.id==='lanternas');if(w)w.dur=0;}});};
 const vira=i=>{const q=LT[i];q.on=q.on?0:1;ac();tqSnd(q.on?[['n',.05,3400,.07],['n',.22,900,.03,.04]]:[['n',.16,1300,.05]]);LT.t=0;roda();if(q.bt)q.bt.setAttribute('aria-pressed',String(!!q.on));};LT.vira=vira;
 LT.forEach((q,i)=>{const o=tqSpot(g,q.p[0],q.p[1]+q.b[1]/2-.02,q.p[2],q.b[0],q.b[1],q.b[2],()=>vira(i),lnAqui);o.rotation.y=q.ry;q.o=o;});
 /* mouse: o cursor vira mão sobre a lanterna ao alcance */
 let tm=0,on=false;cv.addEventListener('pointermove',ev=>{if(ev.pointerType!=='mouse'||tm)return;if(!lnAqui()){if(on){on=false;cv.style.cursor='';}return;}const X=ev.clientX,Y=ev.clientY,bt=ev.buttons;tm=setTimeout(()=>{tm=0;let h=false;if(!bt&&lnAqui()){const r=cv.getBoundingClientRect();ndc.set((X-r.left)/r.width*2-1,-(Y-r.top)/r.height*2+1);ray.setFromCamera(ndc,cam);h=LT.some(q=>{const a=ray.intersectObject(q.o,false)[0];return a&&a.distance<5;});}if(h!==on){on=h;cv.style.cursor=h?'pointer':'';}},70);});
 /* teclado: Tab passa de lanterna em lanterna (contorno na própria lanterna), Enter ou espaço acende e apaga. Só existe dentro da sala; não aparece na tela */
 const bx_=new T.LineSegments(new T.EdgesGeometry(new T.BoxGeometry(1,1,1)),new T.LineBasicMaterial({color:0xf2cf7a}));bx_.visible=false;bx_.raycast=()=>{};bx_.userData.noEdge=true;g.add(bx_);
 const D=document.createElement('div');D.id='lntK';D.setAttribute('role','group');D.setAttribute('aria-label','Sala das lanternas');D.style.cssText='position:absolute;width:1px;height:1px;overflow:hidden;clip-path:inset(50%);left:0;top:0';D.hidden=true;document.body.appendChild(D);
 const NM={bote:'Lanterna de bote',branca:'Luz de navegação branca',encarnada:'Luz de navegação encarnada',verde:'Luz de navegação verde',mao:'Lanterna de globo'};
 LT.forEach((q,i)=>{const b=document.createElement('button');b.type='button';b.innerHTML='<span>'+NM[q.t]+'</span>'+(q.n?' <span>'+q.n+'</span>':'');b.setAttribute('aria-pressed','false');q.bt=b;b.addEventListener('click',()=>vira(i));b.addEventListener('keydown',ev=>{if(ev.key==='Enter'||ev.key===' ')ev.stopPropagation();});b.addEventListener('focus',()=>{bx_.position.copy(q.o.position);bx_.rotation.y=q.ry;bx_.scale.set(q.b[0],q.b[1],q.b[2]);bx_.visible=true;});b.addEventListener('blur',()=>{bx_.visible=false;});D.appendChild(b);});
 setInterval(()=>{const a=lnAqui();if(D.hidden===a){if(!a&&D.contains(document.activeElement))document.activeElement.blur();D.hidden=!a;}},400);}
/* sombras de contato pintadas numa malha só (nenhuma luz nova): cantos, vão da estante, debaixo da bancada e das prateleiras, em volta de cada objeto.
   A claridade cai com a distância da lâmpada do teto. Cada retalho: origem, dois lados, função de sombra e divisões */
const LNDH=1.84;
function lnSombra(g,BF,hw,bp){const P=[],C=[],I=[],X0=96.25,X1=99.087,Zi=-7.773,Yt=24.375,LP=[97.65,24,-9.5],ex=(d,k)=>Math.exp(-Math.max(0,d)/k),cl=v=>Math.max(0,Math.min(1,v)),
  ret=(o,U,W,f,n,m)=>{const b=P.length/3;for(let j=0;j<=m;j++)for(let i=0;i<=n;i++){const s=i/n,t=j/m;P.push(o[0]+U[0]*s+W[0]*t,o[1]+U[1]*s+W[1]*t,o[2]+U[2]*s+W[2]*t);const k=P.length;C.push(.05,.035,.02,Math.min(.86,f(s,t,P[k-3],P[k-2],P[k-1])));}
   for(let j=0;j<m;j++)for(let i=0;i<n;i++){const a=b+j*(n+1)+i;I.push(a,a+1,a+n+2,a,a+n+2,a+n+1);}},
  longe=(x,y,z)=>.3*(1-1/(1+Math.pow(Math.hypot(x-LP[0],y-LP[1],z-LP[2])/2.3,2))),ca=Math.cos(bp.ry),sa=Math.sin(bp.ry),
  /* do quadro da bancada para a sala */B=(x,y,z)=>[bp.x+x*ca+z*sa,BF+y,bp.z+z*ca-x*sa],Bv=(x,y,z)=>[x*ca+z*sa,y,z*ca-x*sa],
  inv=(x,z)=>[(x-bp.x)*ca-(z-bp.z)*sa,(x-bp.x)*sa+(z-bp.z)*ca],fora=(v,a,b)=>Math.max(a-v,v-b,0),
  borda=(x,z)=>[x-X0,X1-x,Zi-z,z+hw(x)];
 /* paredes */
 const par=(x,z,X,Z,ya,yb,ex_)=>{const l=Math.hypot(X-x,Z-z),dx=97.7-(x+X)/2,dz=-9.2-(z+Z)/2,nx=-(Z-z)/l,nz=(X-x)/l,s=nx*dx+nz*dz>0?.003:-.003;ret([x+nx*s,ya,z+nz*s],[X-x,0,Z-z],[0,yb-ya,0],(a,b,px,py,pz)=>{const q=borda(px,pz).sort((c,d)=>c-d);return longe(px,py,pz)+.34*ex(Yt-py,.16)+.3*ex(py-BF,.14)+.3*ex(q[1],.13)+(ex_?ex_(px,py-BF,pz):0);},Math.max(3,Math.ceil(l/.09)),Math.max(3,Math.ceil((yb-ya)/.09)));},
  /* antepara das lanternas de globo: sombra da régua e de cada lanterna */glb=(x,y)=>{let s=.3*ex(fora(x,97.1,98.4),.03)*(y<1.67?ex(1.67-y,.07):0);[-.42,0,.42].forEach(e=>{const u=(x-97.75-e-.03)/.1,v=(y-1.41)/.17;s+=.3*Math.exp(-u*u-v*v);});return s;},
  est=(x,y,z)=>z>-9.97&&z<-8.13?0:.36*ex(fora(z,-9.89,-8.21),.09)*ex(fora(y,.0,2.04),.06),
  ban=(x,y,z)=>{const q=inv(x,z),dx=fora(q[0],-1.15,1.15);let s=.5*ex(dx,.07)*(y<.88?.55+.45*ex(.88-y,.35):0);s+=.42*ex(fora(q[0],-1.1,1.1),.05)*(y<1.645&&y>.93?ex(1.645-y,.16):0);[-.92,-.5].forEach(e=>{const u=(q[0]-e)/.2;s+=y>.92&&y<1.5?.34*Math.exp(-u*u):0;});[-.7,0,.7].forEach(e=>{const u=(q[0]-e)/.15,v=(y-1.86)/.2;s+=y>1.67?.26*Math.exp(-u*u-v*v):0;});return s;};
 par(X0,Zi,X1,Zi,BF+.012,Yt,(x,y)=>glb(x,y));par(X1,Zi,X1,-hw(X1)+.013,BF+.012,Yt,est);
 for(let j=0;j<4;j++){const a=96.2+2.95*j/4,b=96.2+2.95*(j+1)/4;par(a,-hw(a)+.014,b,-hw(b)+.014,BF+.012,Yt,ban);}
 par(X0,-hw(96.3)+.02,X0,-8.716,BF+.012,Yt);par(X0,-7.884,X0,Zi,BF+.012,Yt);par(X0,-8.715,X0,-7.885,BF+LNDH+.03,Yt);
 /* piso e forro, em faixas que seguem o costado */
 for(let i=0;i<14;i++){const a=X0+(98.93-X0)*i/14,b=X0+(98.93-X0)*(i+1)/14;[[BF+.012,1],[Yt-.002,0]].forEach(([y,chao])=>{const k=P.length/3,n=26;for(let j=0;j<=n;j++)[a,b].forEach(x=>{const z=Zi+(-hw(x)+.02-Zi)*j/n,d=borda(x,z),q=inv(x,z);P.push(x,y,z);let s=longe(x,y,z)*(chao?1:.5);d.forEach((v,w)=>{if(chao&&w===0&&z>-8.72&&z<-7.88)return;s+=.3*ex(v,.15);});
   if(chao){s+=.55*ex(fora(q[0],-1.12,1.12),.09)*ex(Math.max(0,q[1]-.5),.09);s+=.45*ex(fora(z,-9.89,-8.21),.08)*ex(Math.max(0,98.81-x),.08);}else[97.05,98.32].forEach(w=>s+=.26*ex(Math.abs(x-w)-.05,.05));C.push(.05,.035,.02,Math.min(.86,s));});
   for(let j=0;j<n;j++){const c=k+j*2;I.push(c,c+1,c+3,c,c+3,c+2);}});}
 /* estante: fundo, base, teto e lados de cada vão */
 {const X=99.09,Z=-9.05,w=1.68,h=1.72,cw=w/4,ch=h/4;for(let r=0;r<4;r++)for(let c=0;c<4;c++){const z0=Z-w/2+c*cw+.016,z1=z0+cw-.032,y0=BF+.32+r*ch+.0165,y1=y0+ch-.033,xb=X-.0215,xf=X-.28,lz=(z0+z1)/2,D=z1-z0,H=y1-y0,D_=X-.15;
   ret([xb,y0,z0],[0,0,D],[0,H,0],(s,t)=>{const u=(s-.5)*D/.12,v=(t*H-.12)/.15;return .3+.34*ex((1-t)*H,.09)+.2*(ex(s*D,.05)+ex((1-s)*D,.05))+.2*Math.exp(-u*u-v*v);},8,8);
   ret([xf,y0+.001,z0],[xb-xf,0,0],[0,0,D],(s,t,x,y,z)=>.08+.34*s*s+.5*ex(Math.max(Math.abs(x-D_),Math.abs(z-lz))-.07,.022)+.14*(ex(t*D,.04)+ex((1-t)*D,.04)),10,14);
   ret([xf,y1-.001,z0],[xb-xf,0,0],[0,0,D],s=>.3+.36*s,3,2);
   [z0+.001,z1-.001].forEach(z=>ret([xf,y0,z],[xb-xf,0,0],[0,H,0],(s,t)=>.06+.42*s+.22*ex((1-t)*H,.07),4,6));}}
 /* bancada: tampo, prateleira de baixo e prateleira das luzes */
 {const cx=(x,z,a,b,c,d,k)=>ex(Math.max(fora(x,a,b),fora(z,c,d)),k),rd=(x,z,a,b,r,k)=>ex(Math.hypot(x-a,z-b)-r,k),tp=(x,z)=>{let s=.3*ex(z,.07);s+=.5*(cx(x,z,-1.09,-.75,.05,.35,.03)+cx(x,z,-.67,-.33,.05,.35,.03));s+=.42*cx(x,z,-.23,.27,.12,.44,.022)+.3*cx(x,z,-1.08,-.34,.37,.5,.015);for(let i=0;i<5;i++)s+=.36*rd(x,z,.68+i*.095,.13,.022,.018);s+=.42*rd(x,z,1,.375,.09,.03);for(let i=0;i<3;i++)s+=.24*rd(x,z,.4+i*.1,.38-.02*i,.035,.014);return s;};
  const mesa=(x0,x1,z0,z1,y,f,n,m)=>ret(B(x0,y,z0),Bv(x1-x0,0,0),Bv(0,0,z1-z0),(s,t)=>f(x0+(x1-x0)*s,z0+(z1-z0)*t),n,m);
  mesa(-1.15,1.15,.004,.54,.9262,tp,92,22);mesa(-1.1,1.1,.02,.52,.2662,(x,z)=>.42+.2*ex(z,.15)+.3*(cx(x,z,-.98,-.72,.16,.38,.03)+cx(x,z,-.65,-.39,.16,.38,.03)+rd(x,z,.5,.27,.1,.03)),44,10);
  mesa(-1.1,1.1,.004,.324,1.6786,(x,z)=>.22*ex(z,.06)+[-.7,0,.7].reduce((s,e)=>s+.5*rd(x,z,e,.17,.12,.025),0),66,12);mesa(-1.1,1.1,.004,.34,1.6415,()=>.42,2,2);}
 const ge=new T.BufferGeometry();ge.setAttribute('position',new T.Float32BufferAttribute(P,3));ge.setAttribute('color',new T.Float32BufferAttribute(C,4));ge.setIndex(I);
 const o=new T.Mesh(ge,new T.MeshBasicMaterial({vertexColors:true,transparent:true,depthWrite:false,side:DS,fog:false,polygonOffset:true,polygonOffsetFactor:-1,polygonOffsetUnits:-2}));o.name='LANT_sombra';o.renderOrder=1;o.raycast=()=>{};o.userData.noEdge=true;g.add(o);return o;}
(function(){const A=CMD.acc;if(!GL||!A||!A.v||!WALK.caldeiras)return;const W=WALK.caldeiras,g=A.v,BF=21.66,hw=x=>hb(x,22.4)-.16,{st}=TRPK,ir=0x34373a,L=[],gl=0xd9cfa6,
  /* madeira com veio, latão, cobre e zinco com brilho de metal: as matérias que o museu já usa nos móveis (m3a_moveis.js) */
  wd=mtrC('madeira',0x7d5230),dk=mtrC('madeira',0x59381f),br=mtrC('latao',0xb08a45),zn=mtrC('latao',0x868c8e),cu=mtrC('latao',0xa8623a);
 /* Acabamento do compartimento de serviço: aço pintado, juntas discretas,
    pequenos rebites e rodapé mais escuro. Não há foto da sala do Titanic;
    é uma interpretação de construção naval da época, sem criar janelas.
    Uma textura repetida, uma malha e nenhuma fonte de luz adicional. */
 {const tx=ctex(192,384,(c,w,h)=>{c.fillStyle='#d8d2c2';c.fillRect(0,0,w,h);
  let r=1619;for(let y=0;y<h;y+=2)for(let x=0;x<w;x+=2){r=(r*1664525+1013904223)>>>0;c.fillStyle=(r>>>23)&1?'rgba(89,82,70,.023)':'rgba(255,255,255,.028)';c.fillRect(x,y,2,2);}
  c.fillStyle='#b9b3a6';c.fillRect(0,0,2,h);c.fillStyle='#eee8d9';c.fillRect(2,0,1,h);
  for(let y=15;y<h-10;y+=25){c.fillStyle='#b3ad9f';c.beginPath();c.arc(9,y,1.55,0,2*PI);c.fill();c.fillStyle='#e6dfd0';c.beginPath();c.arc(8.5,y-.55,.65,0,2*PI);c.fill();}
  c.fillStyle='#a09b91';c.fillRect(0,h-14,w,14);c.fillStyle='#c1bbac';c.fillRect(0,h-15,w,2);
 });const P=[],U=[],I=[],Y0=BF+.012,Y1=24.375,seg=(x,z,X,Z,ya=Y0,yb=Y1)=>{const j=P.length/3,l=Math.hypot(X-x,Z-z)/.92;if(l<.004||yb<=ya)return;P.push(x,ya,z,X,ya,Z,X,yb,Z,x,yb,z);U.push(0,(ya-Y0)/(Y1-Y0),l,(ya-Y0)/(Y1-Y0),l,(yb-Y0)/(Y1-Y0),0,(yb-Y0)/(Y1-Y0));I.push(j,j+1,j+2,j,j+2,j+3);};
  /* Faces voltadas só para dentro, sem cobrir a porta ou ultrapassar a curva do casco. */
  seg(96.25,-7.773,99.087,-7.773);seg(99.087,-7.773,99.087,-hw(99.087)+.013);
  for(let j=0;j<4;j++){const a=96.2+(99.15-96.2)*j/4,b=96.2+(99.15-96.2)*(j+1)/4;seg(a,-hw(a)+.014,b,-hw(b)+.014);}
  seg(96.25,-hw(96.3)+.02,96.25,-8.716);seg(96.25,-7.884,96.25,-7.773);
  /* Vão em x=96,2 e z=-8,3 intocado; acabamento apenas acima do lintel. */
  seg(96.25,-8.715,96.25,-7.885,BF+LNDH+.03,Y1);
  const ge=new T.BufferGeometry();ge.setAttribute('position',new T.Float32BufferAttribute(P,3));ge.setAttribute('uv',new T.Float32BufferAttribute(U,2));ge.setIndex(I);ge.computeVertexNormals();
  const o=new T.Mesh(ge,new T.MeshStandardMaterial({map:tx,side:DS,roughness:.87,metalness:.08}));o.userData.noEdge=true;o.raycast=()=>{};g.add(o);
 }
 /* Dois vaus discretos sob o forro, em uma malha já existente das peças da sala. */
 [97.05,98.32].forEach(x=>{const z0=-hw(x)+.05,z1=-7.79;L.push([fnB(.075,.09,z1-z0),0xbdb7a9,x,24.335,(z0+z1)/2],[fnB(.13,.025,z1-z0),0xc9c3b5,x,24.295,(z0+z1)/2]);});
 const cs=(x,d)=>{const k=(hw(x+.3)-hw(x-.3))/.6,n=Math.hypot(k,1),nx=k/n,nz=1/n;return{x:x+nx*d,z:-hw(x)+nz*d,ry:Math.atan2(nx,nz)};};
 /* ---- as lanternas que acendem: cada uma é um item próprio, com posição, frente e cor. O metal fica separado do vidro, e a chama, o halo e a claridade na madeira são desenhos somados:
    nenhuma luz nova entra na cena. Formas gerais por lanternas de óleo da época (Royal Museums Greenwich: lampião de fundeio EQA0274, luz de boreste do Discovery EQA0252); não há foto das do Titanic ---- */
 const LT=[],VD_={at:[],q:null},lnR=(x,z,ry)=>[x*Math.cos(ry)+z*Math.sin(ry),z*Math.cos(ry)-x*Math.sin(ry)];
 /* t: tipo; px,py,pz: base; ry: frente; c: cor da luz; fy: altura da chama; tr: distância da frente do vidro; bk: distância do que está atrás; ch: distância do apoio, abaixo da chama (0 = pendurada) */
 const lnAdd=(t,n,px,py,pz,ry,c,fy,fr,bk,ch,bx_)=>LT.push({t,n,p:[px,py,pz],ry,c,fy,fr,bk,ch,b:bx_,on:0,k:0});
 /* lanterna de bote, 15 x 15 x 25 cm: base com reservatório, quatro colunas, molduras, guardas de arame, telhado em pirâmide com respiros, chaminé com chapéu, trinco e alça de ferro */
 const lz=fnDark(zn,.82),lbM=[[fnB(.152,.014,.152),lz,0,.007,0],[fnB(.142,.034,.142),zn,0,.031,0],[fnB(.15,.008,.15),lz,0,.052,0],[fnC(.04,.043,.016,20),br,0,.064,0],[fnC(.013,.017,.02,14),br,0,.08,0],[fnB(.012,.008,.003),0xe6dcc0,0,.092,0],[fnC(.003,.003,.05,6),br,.03,.078,0,0,0,PI/2],[fnC(.009,.009,.005,12),br,.081,.078,0,0,0,PI/2],
   ...[[-1,-1],[1,-1],[-1,1],[1,1]].map(e=>[fnB(.013,.108,.013),zn,e[0]*.0655,.109,e[1]*.0655]),...[0,1,2,3].flatMap(i=>{const a=i*PI/2,s=Math.sin(a),c=Math.cos(a);return [[fnB(.12,.007,.006),lz,s*.068,.06,c*.068,0,a],[fnB(.12,.007,.006),lz,s*.068,.158,c*.068,0,a],...[-.022,.022].map(y=>[fnB(.13,.0025,.0025),st,s*.0735,.109+y,c*.0735,0,a])];}),
   [fnB(.156,.01,.156),lz,0,.168,0],[new T.CylinderGeometry(.044,.104,.038,4),zn,0,.192,0,0,PI/4],...[0,1,2,3].flatMap(i=>{const a=i*PI/2;return [-.018,0,.018].map(x=>[fnC(.0035,.0035,.004,8),0x1d1f21,x*Math.cos(a)+.0545*Math.sin(a),.19,.0545*Math.cos(a)-x*Math.sin(a),PI/2-.62,a]);}),
   [fnC(.03,.03,.022,18),lz,0,.221,0],[fnC(.022,.022,.012,16),0x1d1f21,0,.237,0],[fnTorn('lbchap',[[0,.012],[.012,.011],[.034,.003],[.041,0],[.036,-.001],[0,-.001]],20),zn,0,.243,0],
   [fnB(.006,.024,.012),br,.079,.118,.03],[fnC(.0045,.0045,.012,10),br,.084,.118,.03,0,0,PI/2],...[-1,1].map(e=>[fnC(.008,.008,.006,12),ir,e*.0785,.176,0,0,0,PI/2]),[new T.TorusGeometry(.08,.0032,7,24,PI),ir,0,.177,0,-1.25]],lb=fnMerge(lbM);
 const lbV=fnMerge([0,1,2,3].map(i=>{const a=i*PI/2;return [new T.PlaneGeometry(.122,.094),0xe9efec,Math.sin(a)*.064,.109,Math.cos(a)*.064,0,a];}));
 /* o compartimento das lanternas dos botes: 16 vãos, um por bote de madeira. Os quatro desmontáveis ficam de fora, porque não há relação deles nesta sala */
 {const X=99.09,Z=-9.05,w=1.68,h=1.72,y0=.32,dp=.28,q=[[fnB(w,h,.02),dk,0,y0+h/2,.01]],P=[];
  for(let i=0;i<=4;i++){q.push([fnB(.03,h,dp),wd,-w/2+i*w/4,y0+h/2,dp/2],[fnB(w+.03,.03,dp),wd,0,y0+i*h/4,dp/2]);if(i<4)q.push([fnB(w,.05,.014),wd,0,y0+i*h/4+.035,dp-.007]);}
  [-1,1].forEach(e=>q.push([fnB(.06,y0,dp),wd,e*(w/2-.03),y0/2,dp/2]));npAt(L,q,X,BF,Z,-PI/2);
  const im=new T.InstancedMesh(lb,fnMat(),16),m=new T.Matrix4(),u=new T.Quaternion(),o=V(1,1,1);for(let r=0;r<4;r++)for(let c=0;c<4;c++)im.setMatrixAt(r*4+c,m.compose(V(X-.15,BF+y0+r*h/4+.016,Z-w/2+(c+.5)*w/4),u.setFromAxisAngle(V(0,1,0),-PI/2+((r*5+c*3)%4-1.5)*.05),V(1,1,1)));im.frustumCulled=false;g.add(im);
  const iv=new T.InstancedMesh(lbV,lnVidro(),16);iv.frustumCulled=false;iv.renderOrder=2;g.add(iv);const e=new T.Euler(0,0,0,'YXZ'),s=V(1,1,1);for(let i=0;i<16;i++){im.getMatrixAt(i,m);iv.setMatrixAt(i,m);m.decompose(o,u,s);e.setFromQuaternion(u);lnAdd('bote',i+1,o.x,o.y,o.z,e.y,0xffb860,.106,.085,.11,.1,[.2,.3,.2]);}}
 /* bancada do lampareiro, junto ao costado: latões de óleo com torneira, funil, torcidas, tesoura, chaminés de reserva e estopa */
 {const p=cs(97.62,.03),q=[[fnB(2.3,.05,.56),wd,0,.9,.28],[fnB(2.2,.13,.03),dk,0,.81,.52],[fnB(2.2,.03,.5),dk,0,.25,.27]];[-1.08,0,1.08].forEach(x=>[.06,.5].forEach(z=>q.push([fnB(.07,.88,.07),dk,x,.44,z])));
  [-.92,-.5].forEach((x,i)=>q.push([fnB(.34,.1,.3),dk,x,.975,.2],[fnC(.15,.15,.36,26),i?cu:zn,x,1.205,.2],[fnC(.05,.15,.06,26),i?cu:zn,x,1.415,.2],[fnC(.045,.045,.035,16),br,x,1.46,.2],...[1.05,1.36].map(y=>[new T.TorusGeometry(.151,.005,6,28),fnDark(i?cu:zn,.8),x,y,.2,PI/2]),[fnC(.012,.012,.07,10),br,x,1.075,.38,PI/2],[fnC(.01,.012,.05,10),br,x,1.05,.405],[fnB(.05,.008,.012),br,x,1.1,.39]));
  q.push([fnB(.5,.012,.32),zn,.02,.931,.28],...[[0,-.16,.5,.012],[0,.16,.5,.012]].map(e=>[fnB(e[2],.03,e[3]),zn,.02,.945,.28+e[1]]),...[-.25,.25].map(x=>[fnB(.012,.03,.32),zn,.02+x,.945,.28]),
   /* funil e almotolia */[fnTorn('lfunil',[[.012,0],[.014,.07],[.075,.15],[.08,.155],[.07,.15],[.01,.075]],22),cu,-.12,.94,.28],[fnTorn('lalmo',[[0,0],[.06,0],[.06,.09],[.02,.14],[.02,.16],[0,.16]],20),br,.08,.94,.22],[fnC(.005,.009,.16,8),br,.15,1.06,.22,0,0,-.9],
   /* torcidas enroladas, tesoura e estopa */...[0,1,2].map(i=>[new T.TorusGeometry(.03+.012*(i%2),.012,7,18),0xe6dcc0,.4+i*.1,.938,.38-.02*i,PI/2]),[fnB(.13,.004,.012),st,.45,.93,.16,0,.35],[fnB(.13,.004,.012),st,.45,.934,.16,0,.12],...[0,1].map(i=>[new T.TorusGeometry(.017,.004,6,14),ir,.375,.932,.135+i*.036,PI/2]),
   ...[[0,0,.07],[.07,.02,.055],[.03,.06,.05],[-.05,.04,.05]].map(e=>[new T.SphereGeometry(e[2],10,7).scale(1.2,.6,1),0xcfc6ae,.98+e[0],.955,.36+e[1]]));
  for(let i=0;i<5;i++)q.push([fnTorn('lcham',[[.024,0],[.026,.05],[.036,.08],[.026,.13],[.022,.2],[.02,.2],[.024,.13]],16),0xc9d6d6,.68+i*.095,.925,.13]);
  /* embaixo: latas de óleo e balde de areia */[-.85,-.52].forEach((x,i)=>q.push([fnB(.26,.36,.22),i?0x5a6048:0x6a4a34,x,.45,.27],[fnC(.028,.028,.03,14),br,x+.07,.645,.27],[new T.TorusGeometry(.05,.007,6,16,PI),ir,x-.04,.63,.27]));
  q.push([fnTorn('lbalde',[[0,.02],[.1,.02],[.105,0],[.14,.27],[.146,.27],[.132,.26],[.1,.03]],22),0x8a2a22,.5,.265,.27],[fnC(.128,.128,.012,22),0xb59a68,.5,.49,.27]);
  /* prateleira alta com luzes de navegação de reserva: topo (branca), bombordo (encarnada) e boreste (verde) */
  q.push([fnB(2.2,.035,.34),wd,0,1.66,.17],[fnB(2.2,.03,.014),dk,0,1.69,.333]);[-1,0,1].forEach(e=>q.push([fnB(.03,.2,.26),dk,e*1.02,1.55,.14]));
  /* no mar tudo escorrega: friso na borda da bancada, cintas de ferro nos latões e bandeja sob as torneiras */
  q.push([fnB(2.3,.03,.018),dk,0,.94,.551],...[-1,1].map(e=>[fnB(.018,.03,.54),dk,e*1.141,.94,.28]),...[-.92,-.5].flatMap(x=>[[new T.TorusGeometry(.156,.005,6,28,PI),ir,x,1.27,.2,PI/2],...[-1,1].map(e=>[fnB(.01,.03,.2),ir,x+e*.156,1.27,.1]),...[-1,1].map(e=>[fnB(.034,.05,.006),ir,x+e*.156,1.27,.006])]),
   [fnB(.74,.004,.13),zn,-.71,.928,.435],...[.373,.497].map(z=>[fnB(.74,.016,.004),zn,-.71,.934,z]),...[-1.078,-.342].map(x=>[fnB(.004,.016,.128),zn,x,.934,.435]),
   ...[.075,.19,.3,.42,.51].flatMap(z=>[-1.08,0,1.08].map(x=>[fnC(.006,.006,.002,10),0x3a2c1e,x,.9255,z])));[[-.7,'branca',0xf1eee2,0xffc070],[0,'encarnada',0xd21a12,0xff2a16],[.7,'verde',0x12a060,0x2cff94]].forEach((e,n)=>{const x=e[0],z=.17,y=1.6775,cd=fnDark(cu,.8);
    /* corpo de cobre: costas cegas, base com reservatório, anel, cúpula em dois lances com respiros, chaminé, alça e trinco */
    q.push([fnC(.118,.124,.012,32),cd,x,y+.006,z],[fnC(.108,.112,.05,32),cu,x,y+.037,z],[fnC(.118,.118,.01,32),cd,x,y+.067,z],[new T.CylinderGeometry(.106,.106,.2,28,1,true,PI*.62,PI*.76),cu,x,y+.17,z],...[-1,1].map(s=>[fnB(.012,.2,.014),br,x+s*.101,y+.17,z-.035]),[fnC(.12,.12,.012,32),cd,x,y+.275,z],
     [fnTorn('lnavc',[[.112,0],[.108,.02],[.082,.046],[.05,.056],[.05,.074],[.062,.076],[.058,.09],[.03,.104],[0,.107]],30),cu,x,y+.281,z],...[...Array(12)].map((_,i)=>[fnC(.0045,.0045,.006,8),0x1d1f21,x+Math.sin(i*PI/6)*.0505,y+.346,z+Math.cos(i*PI/6)*.0505,PI/2,i*PI/6]),
     [new T.TorusGeometry(.118,.0045,8,30,PI),br,x,y+.282,z,-.5],...[-1,1].map(s=>[fnC(.011,.011,.01,14),br,x+s*.117,y+.281,z,0,0,PI/2]),[fnB(.03,.05,.006),br,x,y+.04,z+.111],[fnC(.005,.005,.014,10),br,x+.02,y+.24,z-.105],
     /* queimador e torcida, atrás da lente */[fnC(.05,.055,.02,20),br,x,y+.08,z],[fnC(.016,.02,.03,14),br,x,y+.104,z],[fnB(.016,.012,.004),0xe6dcc0,x,y+.122,z]);
    /* lente em degraus: tambor central e anéis prismáticos */
    const R_=.098,A0=-PI*.38,AL=PI*.76,G_=[[new T.CylinderGeometry(R_,R_,.05,30,1,true,A0,AL),0]];[-1,1].forEach(s=>[0,1,2].forEach(i=>G_.push([new T.CylinderGeometry(R_-(s>0?.008:0),R_-(s>0?0:.008),.021,30,1,true,A0,AL),s*(.037+i*.0225)])));
    const w=lnR(x,z,p.ry);G_.forEach(o=>VD_.at.push([o[0],e[2],p.x+w[0],BF+y+.17+o[1],p.z+w[1],0,p.ry]));lnAdd(e[1],0,p.x+w[0],BF+y,p.z+w[1],p.ry,e[3],.142,.125,.13,.13,[.28,.42,.28]);});
  npAt(L,q,p.x,BF,p.z,p.ry);}
 /* antepara de dentro: três lanternas de globo penduradas. Hemming negou que houvesse lanternas avulsas de mão a bordo ("Every lamp that we had was supplied for a certain purpose"); o uso destas três não está documentado */
 {const q=[[fnB(1.3,.1,.03),dk,0,1.72,.015],...[-.58,-.21,.21,.58].map(x=>[fnC(.011,.011,.004,12),br,x,1.72,.032,PI/2])];[-.42,0,.42].forEach((x,n)=>{const z=.115,y=1.33,bd=fnDark(br,.82);
   q.push([fnC(.009,.009,.13,10),st,x,1.72,.085,PI/2],[new T.SphereGeometry(.012,12,9),st,x,1.72,.152],
    [fnTorn('lmbase',[[0,0],[.058,0],[.062,.006],[.06,.034],[.05,.046],[.03,.05],[0,.05]],28),br,x,y,z],[fnC(.055,.055,.007,28),bd,x,y+.05,z],[fnC(.02,.026,.016,18),bd,x,y+.06,z],[fnC(.013,.015,.014,14),br,x,y+.074,z],[fnB(.013,.01,.003),0xe6dcc0,x,y+.085,z],[fnC(.003,.003,.05,6),br,x+.045,y+.062,z,0,0,PI/2],[fnC(.009,.009,.005,12),br,x+.071,y+.062,z,0,0,PI/2],
    [fnC(.05,.053,.008,28),bd,x,y+.186,z],[fnTorn('lmtopo',[[.052,0],[.05,.012],[.036,.026],[.03,.03],[.03,.046],[.044,.048],[.04,.056],[.018,.068],[0,.07]],28),br,x,y+.19,z],...[...Array(8)].map((_,i)=>[fnC(.0035,.0035,.004,8),0x1d1f21,x+Math.sin(i*PI/4)*.0302,y+.228,z+Math.cos(i*PI/4)*.0302,PI/2,i*PI/4]),
    ...[0,1,2,3].map(i=>[npTube([[x+Math.cos(i*PI/2+.78)*.056,y+.05,z+Math.sin(i*PI/2+.78)*.056],[x+Math.cos(i*PI/2+.78)*.079,y+.118,z+Math.sin(i*PI/2+.78)*.079],[x+Math.cos(i*PI/2+.78)*.054,y+.188,z+Math.sin(i*PI/2+.78)*.054]],.0024,14,6),st]),...[.09,.146].map(h=>[new T.TorusGeometry(.0765,.0022,6,28),st,x,y+h,z,PI/2]),
    [npTube([[x-.056,y+.19,z],[x-.086,y+.25,z],[x-.055,y+.34,z],[x,y+.378,z],[x+.055,y+.34,z],[x+.086,y+.25,z],[x+.056,y+.19,z]],.0034,30,8),ir],[new T.TorusGeometry(.014,.0032,7,18),ir,x,y+.378,z,0,PI/2]);
   const w=lnR(x,z,PI);VD_.at.push([fnTorn('lmvid',[[.044,0],[.06,.022],[.07,.055],[.068,.082],[.052,.118],[.046,.13]],28),0xe9efec,97.75+w[0],BF+y+.054,-7.765+w[1]]);lnAdd('mao',n+1,97.75+w[0],BF+y,-7.765+w[1],PI,0xffb860,.108,.085,.112,0,[.22,.5,.24]);});npAt(L,q,97.75,BF,-7.765,PI);}
 {const vm=new T.Mesh(fnMerge(VD_.at),lnVidro());vm.frustumCulled=false;vm.renderOrder=2;g.add(vm);}
 /* eletroduto da lâmpada até a antepara e esquadros dos vaus */
 L.push([fnC(.011,.011,1.7,10),0xa39d90,97.65,24.362,-8.64,PI/2],...[-8.05,-8.7,-9.3].map(z=>[fnB(.05,.006,.018),0x8d877b,97.65,24.352,z]),[fnC(.035,.035,.02,16),0xa39d90,97.65,24.365,-7.795,PI/2]);
 {const s=new T.Shape();s.moveTo(0,0);s.lineTo(.26,0);s.quadraticCurveTo(.05,-.05,0,-.26);s.lineTo(0,0);const ge=new T.ExtrudeGeometry(s,{depth:.012,bevelEnabled:false,curveSegments:8});[97.05,98.32].forEach(x=>L.push([ge,0xbdb7a9,x+.006,24.288,-7.782,0,PI/2],...[[.05,-.05],[.14,-.03],[.03,-.15]].map(e=>[fnC(.007,.007,.018,10),0xa9a395,x,24.288+e[1],-7.782-e[0],0,0,PI/2])));}
 lnLiga(g,LT);
 const o=new T.Mesh(fnMerge(L),fnMat());o.frustumCulled=false;g.add(o);
 lnSombra(g,BF,hw,cs(97.62,.03));
 cageLamp(g,97.65,24.1,-9.5,.3,new T.MeshStandardMaterial({color:0xfff4dc,emissive:0xffe2a8,emissiveIntensity:1.1,roughness:.3}),M(0x2a2b2d,{metalness:.5,roughness:.5}));
 const y0=BF-1.2,y1=BF+3;W.surf.blk.push([98.6,99.3,-10.05,-8.1,y0,y1],[96.2,99.2,-12,-hw(97.6)+.78,y0,y1],[96.2,99.3,-7.92,-7.55,y0,y1]);
 W.spots.lanternas=[[96.85,BF,-8.75],-PI/2-.25];/* na sala, a lanterna sob o toque responde antes de qualquer outra coisa, e as portas do outro lado da antepara não respondem */CMD.lant={o,L:LT,fora:p=>lnAqui()&&root.worldToLocal(p.clone()).z>-7.74,toca:()=>{if(!lnAqui())return false;let b=-1,d=5;LT.forEach((q,i)=>{const h=ray.intersectObject(q.o,false)[0];if(h&&h.distance<d){d=h.distance;b=i;}});if(b<0)return false;LT.vira(b);return true;}};})();
