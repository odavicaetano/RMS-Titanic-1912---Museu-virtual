
/* ================= TOQUES: pequenas reações físicas e sonoras dos objetos =================
   Um clique num objeto que na vida real se mexeria: saco de pancada, bicicleta, remo, cavalo elétrico, pesos, bola de squash, guarda-roupa, cortina,
   torneira, abajur, panela, louça, malas. Nada roda parado: a animação só existe enquanto dura o toque, o som é sintetizado na hora e nenhuma luz nova
   entra em cena. Móvel que já foi unido aos vizinhos (uma chamada de desenho por sala) é destacado só durante o movimento e volta ao conjunto depois.
   As reações são interpretação do museu; a presença de cada objeto segue as fontes citadas em CREDITOS.md. */
const TQ={an:[],ship:[],busy:new Set(),on:{},dial:null,dk:new Map()};
function tqTap(o,fn,ok){o.userData.tap=fn;if(ok)TQ.ship.push({o,ok});return o;}
function tqRun(id,dur,f,end){if(TQ.an.some(a=>a.id===id))return false;TQ.an.push({id,dur,f,end,t:0});return true;}
function tqStep(dt){dt=Math.min(dt,.05);for(let i=TQ.an.length-1;i>=0;i--){const a=TQ.an[i];a.t+=dt;const e=a.t>=a.dur;a.f(e?a.dur:a.t,e?1:a.t/a.dur);if(e){TQ.an.splice(i,1);if(a.end)a.end();}}tqPoolStep(dt);}
const tqE=u=>u*u*(3-2*u),tqSwing=(t,w,k)=>Math.exp(-t*k)*Math.sin(t*w);
/* sobe, fica e volta: 0 → 1 → 0 */
const tqUpDn=(t,a,b,c)=>t<a?tqE(t/a):t<a+b?1:t<a+b+c?1-tqE((t-a-b)/c):0;
/* sons curtos: [tipo, ...] n = ruído (duração, frequência, volume, atraso); t = tom (frequência, duração, onda, volume, atraso) */
function tqSnd(L){if(!S.snd||!ac())return;L.forEach(q=>q[0]==='n'?rkNoise(q[1],q[2],q[3],q[4]||0):tone(q[1],q[2],q[3],q[4],q[5]||0));}
const TQS={thud:[['t',74,.2,'sine',.22],['n',.13,240,.3]],wood:[['n',.1,820,.2],['t',190,.09,'triangle',.07]],creak:[['n',.22,520,.09],['n',.16,760,.06,.12]],cloth:[['n',.3,2300,.05],['n',.2,1500,.04,.09]],metal:[['t',1480,.22,'triangle',.045],['t',2310,.16,'sine',.03],['n',.05,3000,.09]],
 clink:[['t',2950,.28,'sine',.04],['t',4410,.2,'sine',.022]],glass:[['t',2090,1.1,'sine',.035],['t',4260,.7,'sine',.014]],drip:[['n',.32,900,.09],['t',520,.09,'sine',.04],['t',760,.08,'sine',.03,.1]],click:[['n',.03,2600,.12]],leather:[['n',.14,480,.16],['t',120,.09,'sine',.07]]};
/* área de toque sem desenho, para peças já unidas às vizinhas */
let _tqM=null;function tqSpot(g,x,y,z,w,h,d,fn,ok){const o=new T.Mesh(new T.BoxGeometry(w,h,d),_tqM||(_tqM=new T.MeshBasicMaterial({visible:false})));o.position.set(x,y,z);o.userData.noEdge=true;g.add(o);return tqTap(o,fn,ok);}
/* água de torneira ou chuveiro: fios translúcidos por alguns segundos */
let _tqW=null;const tqWaterM=()=>_tqW||(_tqW=new T.MeshStandardMaterial({color:0xa9cfdc,transparent:true,opacity:.72,roughness:.08,metalness:.1,depthWrite:false}));
function tqWater(g,L,id,dur){if(TQ.an.some(a=>a.id===id))return;const o=G();L.forEach(q=>{const m=new T.Mesh(new T.CylinderGeometry(q[4],q[4]*.8,q[1]-q[2],6),tqWaterM());m.position.set(q[0],(q[1]+q[2])/2,q[3]);o.add(m);});g.add(o);tqSnd([['n',dur,2100,.05],['n',dur*.9,900,.04]]);
 tqRun(id,dur,(t,u)=>{o.children.forEach((m,i)=>{const k=1+.25*Math.sin(t*31+i*2.1);m.scale.set(k,1,k);m.visible=u<.94||i%2>0;});},()=>{g.remove(o);o.children.forEach(m=>m.geometry.dispose());});}
/* vapor: poucos sprites que sobem e somem */
let _tqV=null;function tqSteam(g,x,y,z,id,o){o=Object.assign({n:7,d:1.6,h:.7,s:.34},o||{});if(!_tqV)_tqV=ctex(64,64,(c,w)=>{c.clearRect(0,0,w,w);const r=c.createRadialGradient(32,32,2,32,32,31);r.addColorStop(0,'rgba(255,255,255,.75)');r.addColorStop(1,'rgba(255,255,255,0)');c.fillStyle=r;c.fillRect(0,0,w,w);});
 const L=[];for(let i=0;i<o.n;i++){const s=new T.Sprite(new T.SpriteMaterial({map:_tqV,transparent:true,opacity:0,depthWrite:false}));s.position.set(x,y,z);s.raycast=()=>{};g.add(s);L.push(s);}
 if(!tqRun(id,o.d,(t,u)=>L.forEach((s,i)=>{const k=Math.max(0,Math.min(1,u*1.6-i*.6/o.n)),v=i*2.4;s.position.set(x+Math.sin(v)*.07*k*2+(o.dx||0)*k,y+k*o.h,z+Math.cos(v)*.07*k*2);const q=o.s*(.25+k);s.scale.set(q,q,1);s.material.opacity=.4*Math.sin(PI*k);}),()=>L.forEach(s=>{g.remove(s);s.material.dispose();})))L.forEach(s=>g.remove(s));}

/* ---- clique: sobe pelos pais atrás de uma reação; depois tenta móveis e luminárias ---- */
function tqHit(h){let o=h.object;while(o){if(o.userData.tap){o.userData.tap(h);return true;}if(LAMPS.indexOf(o)>=0){tqLamp(o);return true;}o=o.parent;}return tqFurn(h)||tqPane(h);}
/* o vidro ou a moldura da janela também movem a cortina dela */
function tqPane(h){const l=new T.Vector3(),m=new T.Matrix4();for(const o of SETS[S.visit]?SETS[S.visit].meshes:[]){if(!o.visible)continue;const L=o.userData.src?o.userData.src.map(s=>({o:s.o,v:s.v})):o.geometry.name?[{o}]:[];for(const s of L){const nm=s.o.geometry.name;if(!/^cort/.test(nm))continue;const a=nm.slice(4).split(',');s.o.updateMatrix();m.copy(o.parent.matrixWorld).multiply(s.o.matrix).invert();l.copy(h.point).applyMatrix4(m);if(Math.abs(l.x)<+a[0]/2+ +a[3]&&Math.abs(l.y)<+a[4]/2&&Math.abs(l.z)<.3){const R=tqGrab({object:o,face:{a:s.v||0}});return !!R&&tqCurtain(R);}}}return false;}
/* a pé no navio: só o que está no mesmo compartimento e ao alcance */
function tqShip(){for(let i=TQ.ship.length-1;i>=0;i--)if(!TQ.ship[i].o)TQ.ship.splice(i,1);let b=null;TQ.ship.forEach(q=>{if(!q.ok())return;ray.intersectObject(q.o,true).forEach(h=>{if(h.distance<5&&(!b||h.distance<b.distance))b=h;});});return b?tqHit(b):false;}
const tqInGym=()=>S.walk==='ponte'&&F.p.x>17.9&&F.p.x<31&&F.p.z>2.7&&F.p.z<8.5&&F.p.y>28&&F.p.y<30,tqZone=k=>()=>S.walk==='caldeiras'&&CMD.zk===k;

/* ---- ginásio ---- */
function tqBag(b){const lp=new T.Vector3();tqTap(b,()=>{lp.copy(cam.position);b.parent.worldToLocal(lp);const dx=b.position.x-lp.x,dz=b.position.z-lp.z,r=Math.hypot(dx,dz)||1,A=.95;if(tqRun('saco',3.4,t=>{const a=A*tqSwing(t,7.6,1.05);b.rotation.z=a*dx/r;b.rotation.x=-a*dz/r;b.scale.y=1-.06*Math.exp(-t*14);},()=>{b.rotation.set(0,0,0);b.scale.y=1;}))tqSnd(TQS.thud.concat([['n',.09,1100,.09,.38],['n',.08,1000,.05,.8]]));},tqInGym);}
function tqDial(g,L){TQ.dial=L;}
function tqBike(b,fw,ck,x){tqTap(b,()=>{const k=x<-3?0:1,h=TQ.dial&&TQ.dial[k],a0=fw.rotation.x,c0=ck.rotation.x,z0=h?h.rotation.z:0,D=5;if(!tqRun('bici'+k,D,t=>{const s=D*(1-Math.pow(1-t/D,2.4))/2.4;fw.rotation.x=a0+s*11;ck.rotation.x=c0+s*5;if(h)hdTurn(h,z0-s*.42);}))return;for(let i=0;i<13;i++)tqSnd([['n',.05,1500+i%2*300,.05*(1-i/15),i*.16+i*i*.012]]);tqSnd([['n',3.2,420,.05]]);},tqInGym);}
/* ponteiro do mostrador: gira em volta do centro (a peça tem a origem no meio da haste) */
function hdTurn(h,z){const c=h.userData.c||(h.userData.c={x:h.position.x+.19*Math.sin(h.rotation.z),y:h.position.y-.19*Math.cos(h.rotation.z)});h.rotation.z=z;h.position.x=c.x-.19*Math.sin(z);h.position.y=c.y+.19*Math.cos(z);}
function tqRow(rw,seat,oars){tqTap(rw,()=>{if(tqRun('remo',4.8,t=>{const e=Math.min(1,(4.8-t)*2),p=(1-Math.cos(t*PI*2/1.6))/2*e;seat.position.x=-.38*p;oars.forEach((o,i)=>{const s=i?1:-1;o.rotation.y=s*.34*p;o.rotation.z=.1*Math.sin(t*PI*2/1.6)*e;});},()=>{seat.position.x=0;oars.forEach(o=>o.rotation.set(0,0,0));}))[0,1.6,3.2].forEach(a=>tqSnd([['n',.55,620,.07,a],['n',.4,900,.05,a+.85],['t',150,.07,'triangle',.05,a+.78]]));},tqInGym);}
function tqMount(a,bd,cm){tqTap(a,()=>{if(!tqRun(cm?'camelo':'cavalo',5,t=>{const e=Math.min(1,t*2,(5-t)*1.4),w=cm?5.2:8.6;bd.rotation.x=(cm?.11:.085)*Math.sin(t*w)*e;bd.rotation.z=(cm?.07:.02)*Math.sin(t*w*.5)*e;bd.position.y=bd.userData.y0+.018*Math.cos(t*w)*e;},()=>{bd.rotation.set(0,0,0);bd.position.y=bd.userData.y0;}))return;tqSnd([['n',4.6,170,.16],['t',58,4.6,'sawtooth',.02],['t',116,4.4,'triangle',.018]]);},tqInGym);bd.userData.y0=bd.position.y;}
function tqWeights(a,L){L.forEach((q,i)=>q.forEach(o=>tqTap(o,()=>{if(tqRun('peso'+i,1.9,t=>{const k=tqUpDn(t,.55,.5,.7);q[0].position.y=.42*k;q[1].position.y=-.42*k;q[1].position.z=.1*k;},()=>{q[0].position.y=0;q[1].position.set(0,0,0);}))tqSnd([['n',.5,1300,.04],['t',880,.2,'triangle',.05,1.74],['t',1390,.16,'triangle',.035,1.74],['n',.09,520,.22,1.74]]);},tqInGym)));}

/* ---- quadra: a bola vai à parede da frente, quica no piso e volta ---- */
function tqSquash(g,R,w,d){const bl=new T.Mesh(new T.SphereGeometry(.024,12,10),km(0x1c1a18)),B=V(w/2-.7,.024,-1.7);bl.position.copy(B);g.add(bl);const P=[[B,V(-w/2+.06,1.55,-.5),.62,1.1],[V(-w/2+.06,1.55,-.5),V(-.6,.024,.4),.5,.18],[V(-.6,.024,.4),V(1.6,.024,-.7),.52,.95],[V(1.6,.024,-.7),V(2.9,.024,-1.35),.38,.36],[V(2.9,.024,-1.35),B,.7,0]],T_=P.reduce((s,p)=>s+p[2],0);
 const go=()=>{if(!tqRun('bola',T_,t=>{let u=t;for(const p of P){if(u<=p[2]||p===P[P.length-1]){const k=Math.min(1,u/p[2]);bl.position.lerpVectors(p[0],p[1],k);bl.position.y+=4*p[3]*k*(1-k)*(p===P[0]?.35:1);break;}u-=p[2];}},()=>bl.position.copy(B)))return;tqSnd([['n',.05,1900,.22],['t',420,.05,'triangle',.1]]);let a=0;P.slice(0,4).forEach((p,i)=>{a+=p[2];tqSnd([['n',.045,i?900:1500,i?.12/i:.3,a],['t',i?230:340,.05,'triangle',i?.07/i:.13,a]]);});};
 tqTap(bl,go);tqSpot(g,B.x,.06,B.z,.3,.14,.3,go);[0,2].forEach((i,n)=>{const q=[R[i],R[i+1]],c=q[1],r=G();r.position.set(c[2],.09,c[4]);const m=new T.Mesh(fnMerge(q.map(p=>[p[0],p[1],p[2]-c[2],p[3]-.09,p[4]-c[4],p[5]||0,p[6]||0,p[7]||0])),fnMat());r.add(m);g.add(r);tqTap(r,()=>{tqRun('raq'+n,1.2,t=>{r.rotation.x=.16*tqSwing(t,13,3.4);},()=>r.rotation.set(0,0,0));go();});});}

/* ---- piscina: a única entrada na água é a escada de mármore ---- */
const TQP={O:null,in:0,v:0,st:0};
function tqPool(g,o){const W=o.w;tqTap(W,h=>tqRipple(g,g.worldToLocal(h.point.clone())));
 tqSpot(g,o.X1-1.0,-.35,o.Z0+.42,2.1,1.7,.9,()=>{const s=SETS.piscina,O=s.O,A=[[o.X1+.42,0,o.Z0+.44],[o.X1-.05,0,o.Z0+.44],[o.X1-2.1,-1.88,o.Z0+.44],[o.X1-2.9,o.YB,o.Z0+1.0]],inn=F.p.y-O.y<-.9,L=inn?A.slice().reverse():A;if(!S.fp||Math.hypot(F.p.x-O.x-L[0][0],F.p.z-O.z-L[0][2])>5)return;
  const p0=[F.p.x-O.x,F.p.y-O.y,F.p.z-O.z],Q=[p0].concat(L),D=[0];if(!inn&&(p0[0]<o.X1+.25||Math.abs(p0[1])>.3))return;for(let i=1;i<Q.length;i++)D.push(D[i-1]+Math.hypot(Q[i][0]-Q[i-1][0],(Q[i][1]-Q[i-1][1])*.8,Q[i][2]-Q[i-1][2]));const T1=D[D.length-1]/1.15,y1=inn?-PI/2:PI/2;let y0=F.yaw;while(y0-y1>PI)y0-=2*PI;while(y0-y1<-PI)y0+=2*PI;
  tqRun('descer',T1,(t,u)=>{if(S.visit!=='piscina')return;const s=u*D[D.length-1];let i=1;while(i<Q.length-1&&s>D[i])i++;const k=(s-D[i-1])/Math.max(1e-4,D[i]-D[i-1]);F.p.set(O.x+Q[i-1][0]+(Q[i][0]-Q[i-1][0])*k,O.y+Q[i-1][1]+(Q[i][1]-Q[i-1][1])*k,O.z+Q[i-1][2]+(Q[i][2]-Q[i-1][2])*k);F.yaw=y0+(y1-y0)*tqE(Math.min(1,u*2));});});
 [[5.9,3.32],[6.55,3.32]].forEach((q,i)=>tqSpot(g,q[0],1.5,q[1]+.14,.34,1.5,.4,()=>{const L=[];for(let k=0;k<9;k++){const a=k*2.4,r=.02+.007*k;L.push([q[0]+Math.sin(a)*r,2.08,.02,q[1]+Math.cos(a)*r,.0055]);}tqWater(g,L,'ducha'+i,4.5);}));}
function tqRipple(g,p,q){const id='onda'+(TQP.n=((TQP.n||0)+1)%4);if(TQ.an.some(a=>a.id===id))return;const L=[0,1,2].map(()=>{const m=new T.Mesh(TQP.rg||(TQP.rg=new T.RingGeometry(.9,1,40)),new T.MeshBasicMaterial({color:0xe9fbff,transparent:true,opacity:0,depthWrite:false,side:DS}));m.rotation.x=-PI/2;m.position.set(p.x,-.612,p.z);m.raycast=()=>{};g.add(m);return m;});
 tqRun(id,1.9,t=>L.forEach((m,i)=>{const k=Math.max(0,Math.min(1,(t-i*.28)/1.3)),r=.04+.75*k*(q||1);m.scale.set(r,r,1);m.material.opacity=k>0?.42*(1-k):0;}),()=>L.forEach(m=>{g.remove(m);m.material.dispose();}));tqSnd(q?[['n',.45,650,.05]]:TQS.drip);}
/* dentro da água: balanço leve do olhar, ondas a cada passo e som abafado */
function tqPoolStep(dt){if(S.visit!=='piscina'||!S.fp){TQP.v=0;return;}const s=SETS.piscina,d=F.p.y-s.O.y,inn=d<-.55;TQP.v+=((inn?1:0)-TQP.v)*Math.min(1,dt*3);TQP.t=(TQP.t||0)+dt;if(inn!==!!TQP.in){TQP.in=inn;if(s.g)tqRipple(s.g,s.g.worldToLocal(F.p.clone()));tqSnd([['n',.8,520,.16],['n',.5,240,.14,.1]]);}
 if(inn){const m=TQP.p?Math.hypot(F.p.x-TQP.p.x,F.p.z-TQP.p.z):0;TQP.st+=m;if(TQP.st>.75){TQP.st=0;tqRipple(s.g,s.g.worldToLocal(F.p.clone()),1.5);}}TQP.p=(TQP.p||new T.Vector3()).copy(F.p);}
const tqSway=()=>TQP.v>.01?TQP.v*(.028*Math.sin(TQP.t*1.7)+.012*Math.sin(TQP.t*2.9)):0,tqDrag=()=>1-.45*TQP.v;

/* ---- luminárias: apagam e acendem; a luz só muda de intensidade, para não recompilar os materiais da sala ---- */
function tqOff(m){let d=TQ.dk.get(m);if(!d){d=m.clone();d.emissiveIntensity=.04;d.color.multiplyScalar(.72);TQ.dk.set(m,d);}return d;}
function tqLamp(f){const u=TQ.on[f.uuid]||(TQ.on[f.uuid]={off:false,ms:[],l:null});if(!u.ms.length){f.traverse(o=>{if(o.isMesh&&o.material.emissive&&o.material.emissive.getHex()&&o.material.emissiveIntensity>.1)u.ms.push([o,o.material]);});let bd=.9;f.parent.children.forEach(o=>{if(!o.isPointLight)return;const r=o.position.distanceTo(f.position);if(r<bd){bd=r;u.l=o;}});if(u.l)u.i=u.l.intensity;}
 u.off=!u.off;u.ms.forEach(q=>q[0].material=u.off?tqOff(q[1]):q[1]);if(u.l)u.l.intensity=u.off?0:u.i;tqSnd(TQS.click);}
/* abajur de mesa do restaurante à la carte: haste de cristal com cúpula rosada (citado em descrições de época; o desenho é reconstrução) */
function tqTableLamp(g,x,y,z){const st=fnGet('abj',()=>[[fnC(.045,.055,.016,18),0xc9a24a,0,.008,0],[fnC(.011,.016,.07,12),0xdfeaf0,0,.05,0],[new T.SphereGeometry(.019,12,8),0xdfeaf0,0,.095,0],[fnC(.008,.01,.08,10),0xdfeaf0,0,.14,0],[fnC(.014,.014,.012,10),0xc9a24a,0,.182,0]]),o=new T.Mesh(st,fnMat());o.position.set(x,y,z);g.add(o);
 const S_=TQ.shG||(TQ.shG=new T.CylinderGeometry(.036,.088,.085,24,1,true)),mt=TQ.shM||(TQ.shM=new T.MeshStandardMaterial({color:0xf0b0a4,emissive:0xff9f86,emissiveIntensity:.75,roughness:.7,side:DS})),s=new T.Mesh(S_,mt);s.position.set(x,y+.2,z);g.add(s);tqTap(s,()=>{s.material=s.material===mt?tqOff(mt):mt;tqSnd(TQS.click);});}

/* ---- móveis: identificados pelo nome da geometria ---- */
function tqGrab(h){const o=h.object;let geo=o.geometry,m=new T.Matrix4(),key=o.uuid,hide,show;o.updateMatrix();
 if(o.isInstancedMesh){const i=h.instanceId,M0=new T.Matrix4(),Z0_=new T.Matrix4().makeScale(0,0,0);o.getMatrixAt(i,M0);m.multiplyMatrices(o.matrix,M0);key+=i;const put=q=>{o.setMatrixAt(i,q);o.instanceMatrix.needsUpdate=true;};hide=()=>put(Z0_);show=()=>put(M0);}
 else if(o.userData.src){const s=o.userData.src.find(q=>h.face.a>=q.v&&h.face.a<q.v+q.n);if(!s)return null;geo=s.o.geometry;m.copy(s.o.matrix);key+=s.v;const a=o.geometry.attributes.position;let sv=null;hide=()=>{sv=a.array.slice(s.v*3,(s.v+s.n)*3);for(let k=0;k<s.n;k++)a.array.set(sv.subarray(0,3),(s.v+k)*3);a.needsUpdate=true;};show=()=>{a.array.set(sv,s.v*3);a.needsUpdate=true;};}
 else{m.copy(o.matrix);hide=()=>o.visible=false;show=()=>o.visible=true;}
 return {o,geo,m,key,hide,show};}
function tqHold(R,parts){if(TQ.busy.has(R.key))return null;TQ.busy.add(R.key);R.hide();const n=G();n.matrixAutoUpdate=false;n.matrix.copy(R.m);R.o.parent.add(n);const L=parts||[new T.Mesh(R.geo,R.o.material)];L.forEach(p=>n.add(p));n.updateMatrixWorld(true);const ms=S.visit&&SETS[S.visit].meshes,add=[];n.traverse(o=>{if(o.isMesh){add.push(o);if(ms)ms.push(o);}});
 return {n,b:L[0],free(){n.parent.remove(n);if(ms)add.forEach(o=>{const i=ms.indexOf(o);if(i>=0)ms.splice(i,1);});R.show();TQ.busy.delete(R.key);}};}
function tqFurn(h){const nm0=h.object.geometry.name;if(!nm0&&!h.object.userData.src)return false;const R=tqGrab(h);if(!R||!R.geo.name)return false;const nm=R.geo.name,go=(dur,snd,f)=>{const q=tqHold(R);if(q){tqRun(R.key,dur,t=>f(q.b,t),q.free);tqSnd(snd);}return true;};
 if(/^(chair|ad)/.test(nm))return go(3.4,TQS.creak.concat([['n',.3,480,.07,2.75]]),(b,t)=>{b.position.z=-.2*tqUpDn(t,.5,2.1,.8);});
 if(/^sw/.test(nm))return go(2.6,[['n',.9,1100,.05],['n',.5,800,.03,.8]],(b,t)=>{b.rotation.y=PI*2*(1-Math.pow(1-t/2.6,3));});
 if(/^(arm|sofa)/.test(nm))return go(1.3,TQS.cloth.concat([['n',.2,240,.09]]),(b,t)=>{b.scale.y=1-.07*Math.exp(-t*4.2)*Math.cos(t*11)*(t<1.29?1:0);});
 if(/^bench/.test(nm))return go(.8,TQS.wood,(b,t)=>{b.rotation.x=.014*tqSwing(t,22,5);});
 if(/^mala/.test(nm))return go(1.3,TQS.leather.concat([['n',.08,700,.09,.27]]),(b,t)=>{const a=.13*Math.exp(-t*3)*Math.abs(Math.sin(t*8));b.rotation.z=a;b.position.y=.25*Math.sin(a);});
 if(/^(louca|copo)/.test(nm)){const gl=nm==='copo',pal=h.object.userData.pal,q=tqHold(R);if(!q)return true;let q2=null;if(pal){const R2=tqGrab({object:pal,instanceId:h.instanceId});q2=tqHold(R2);}tqRun(R.key,1,t=>{const a=(gl?.09:.035)*tqSwing(t,24,4.5);q.b.rotation.z=a;q.b.position.y=Math.abs(a)*.05;if(q2)q2.n.position.y=0;},()=>{q.free();if(q2)q2.free();});tqSnd(gl?TQS.glass:TQS.clink);return true;}
 if(/^gr/.test(nm))return tqWardrobe(R);if(/^cort/.test(nm))return tqCurtain(R);
 if(/^lav/.test(nm)){const [w,dp]=nm.slice(3).split(',').map(Number),n=G();n.matrixAutoUpdate=false;n.matrix.copy(R.m);if(TQ.an.some(a=>a.id===R.key))return true;R.o.parent.add(n);n.updateMatrixWorld(true);const p=n.worldToLocal(h.point.clone());if(p.y<.8||p.y>1.12){n.parent.remove(n);return false;}tqWater(n,[[-.09,.935,.862,-dp/2+.145,.006],[.09,.935,.862,-dp/2+.145,.006]],R.key,3.6);setTimeout(()=>n.parent&&n.parent.remove(n),4200);return true;}
 if(/^escr/.test(nm)){const inv=new T.Matrix4().copy(R.o.parent.matrixWorld).multiply(R.m).invert(),p=h.point.clone().applyMatrix4(inv);if(p.y<.95)return false;const u=TQ.on[R.key];if(u){u.visible=!u.visible;}else{const n=G();n.matrixAutoUpdate=false;n.matrix.copy(R.m);const s=new T.Mesh(new T.CylinderGeometry(.047,.122,.101,18,1,true),new T.MeshStandardMaterial({color:0x5f9a68,emissive:0x8fd08a,emissiveIntensity:.6,side:DS}));s.position.set(-.42,1.12,-.15);s.raycast=()=>{};const b=new T.Mesh(new T.CircleGeometry(.1,18),new T.MeshBasicMaterial({color:0xfff0c8}));b.rotation.x=PI/2;b.position.set(-.42,1.08,-.15);b.raycast=()=>{};n.add(s);n.add(b);R.o.parent.add(n);n.updateMatrixWorld(true);TQ.on[R.key]=n;}tqSnd(TQS.click);return true;}
 return false;}
/* guarda-roupa: as duas folhas abrem, mostram cabides e prateleira, e fecham sozinhas */
function tqWardrobe(R){const [w,h,dp]=R.geo.name.slice(2).split(',').map(Number),m=0x6e3a20,k=0x4a2612,body=fnGet('GR'+[w,h,dp],()=>{const H=h-.12,L=[[fnB(w,.04,dp),m,0,.08,0],[fnB(w,H,.02),k,0,h/2,-dp/2+.01],[fnB(w+.06,.05,dp+.05),k,0,h-.035,0],[fnB(w+.02,.09,dp+.02),k,0,.045,0],[fnB(w-.05,.02,dp-.04),m,0,h-.36,0],[fnB(w-.03,.12,.02),m,0,h-.11,dp/2-.012],[fnB(w-.03,.1,.02),m,0,.12,dp/2-.012],[fnC(.012,.012,w-.05,8),0xc9a24a,0,h-.44,0,0,0,PI/2]];[-1,1].forEach(s=>L.push([fnB(.025,H,dp),m,s*(w/2-.0125),h/2,0]));
   [[0x2c3140,.92],[0x5a4a3a,.8],[0x23262b,.98],[0x7a6a58,.72],[0x8c2f38,.86]].forEach((q,i)=>{const x=-w/2+w*(i+.9)/5.8;L.push([fnPad(.07,q[1],dp*.62,.02),q[0],x,h-.5-q[1]/2,0],[fnC(.004,.004,.08,5),0x9a9c9e,x,h-.47,0]);});return L;});
 const leaf=s=>{const n=G(),x0=s*(w/2-.015),L=[[fnB(w/2-.03,h-.3,.02),fnDark(m,1.12),-s*(w/4-.015),h/2+.01,.0]];[[.27,h*.42],[-.24,h*.3]].forEach(q=>L.push([fnB(w/2-.16,q[1],.014),k,-s*(w/4-.015),h/2+q[0]*h,.012],[fnB(w/2-.2,q[1]-.04,.014),fnDark(m,1.2),-s*(w/4-.015),h/2+q[0]*h,.016]));L.push([new T.SphereGeometry(.017,8,6),0xc9a24a,s*.05-x0,h*.5,.027]);n.position.set(x0,0,dp/2+.008);n.add(new T.Mesh(fnMerge(L),fnMat()));return n;};
 const A=leaf(-1),B=leaf(1),q=tqHold(R,[new T.Mesh(body,fnMat()),A,B]);if(!q)return true;tqRun(R.key,5.6,t=>{const e=tqUpDn(t,1.1,3.2,1.1)*1.75;A.rotation.y=-e;B.rotation.y=e;},()=>{q.free();[A,B].forEach(l=>l.children[0].geometry.dispose());});tqSnd([['n',.05,1600,.12],['n',.8,460,.05,.08],['t',210,.5,'triangle',.014,.2],['n',.6,440,.04,4.4],['n',.1,300,.22,5.4]]);return true;}
/* cortinas: soltam da braçadeira e fecham; um novo clique abre */
function tqCurtain(R){if(TQ.busy.has(R.key)){if(TQ.on[R.key])TQ.on[R.key]();return true;}const a=R.geo.name.slice(4).split(','),w=+a[0],col=+a[2],pw=+a[3],ch=+a[4],top=ch/2,br=0xc9a24a,W=w/2+pw-.1,L=[[fnC(.013,.013,w+pw*2+.02,8),br,0,top+.02,.075,0,0,PI/2]];[-1,1].forEach(s=>L.push([new T.SphereGeometry(.026,8,6),br,s*(w/2+pw+.02),top+.02,.075]));if(!a[5])L.push([rfCloth(w+pw*2-.2,.24,1,0),fnDark(col,.9),0,top-.1,.15]);
 const st=new T.Mesh(fnMerge(L),fnMat()),P=[-1,1].map(s=>{const n=G(),m=new T.Mesh(fnMerge([[rfCloth(+W.toFixed(3),ch,s,0),col,-s*W/2,0,.075]]),fnMat());n.position.x=s*W;n.add(m);return n;}),q=tqHold(R,[st,...P]);if(!q)return true;const k0=Math.min(.8,pw/W),set=k=>P.forEach(n=>{n.scale.x=k0+(1.03-k0)*k;n.scale.z=1.7-1.1*k;n.position.z=.055*k;});set(0);const snd=()=>tqSnd([['n',.8,2500,.05],['n',.7,3900,.025]]);
 const op=()=>{if(tqRun(R.key+'c',1.1,t=>set(1-tqE(t/1.1)),()=>{delete TQ.on[R.key];q.free();}))snd();};TQ.on[R.key]=op;tqTap(q.n,op);tqRun(R.key+'c',1.2,t=>set(tqE(t/1.2)));snd();return true;}
/* travesseiros: afundam e voltam */
function tqPillow(o){tqTap(o,()=>{if(tqRun(o.uuid,1.6,t=>{o.scale.y=1-.38*tqUpDn(t,.14,.25,1.2);},()=>{o.scale.y=1;}))tqSnd(TQS.cloth);});}
/* relógios: tique-taque e uma batida */
function tqClock(){if(TQ.an.some(a=>a.id==='relogio'))return;tqRun('relogio',4,()=>{});const L=[];for(let i=0;i<5;i++)L.push(['n',.018,i%2?2100:2700,.12,i*.5]);[[523,.07],[1318,.03],[2093,.012]].forEach(q=>L.push(['t',q[0],2.2,'sine',q[1],2.5]));tqSnd(L);}

/* ---- cozinha da proa ---- */
function tqLid(g,o,id,x,y,z,s){tqTap(o,()=>{if(tqRun(id,2.6,t=>{const k=tqUpDn(t,.4,1.2,.5);o.position.y=.2*s*k;o.rotation.z=.32*k;o.position.x=-.12*s*k;},()=>{o.position.set(0,0,0);o.rotation.set(0,0,0);})){tqSnd(TQS.metal.concat([['n',1.5,480,.07,.2],['t',940,.2,'triangle',.05,2.12],['n',.05,2600,.1,2.12]]));tqSteam(g,x,y,z,id+'v',{n:8,d:2.6,h:.8,s:.4*s});}},tqZone('mess'));}
function tqKettle(g,o,x,y,z){tqTap(o,()=>{if(!tqRun('chaleira',2.8,t=>{o.position.y=.004*Math.abs(Math.sin(t*34))*Math.min(1,(2.8-t)*2);},()=>{o.position.y=0;}))return;tqSteam(g,x,y,z,'chaleirav',{n:9,d:2.8,h:.45,s:.26,dx:.22});tqSnd([['n',2.6,3600,.06],['n',2.4,420,.09],['t',1760,1.7,'sine',.022,.7],['t',1788,1.7,'sine',.016,.72]]);},tqZone('mess'));}
/* ---- volantes de vapor: dão uma volta e chiam ---- */
function tqValve(o,ax,k,id){tqTap(o,()=>{const a0=o.rotation[ax];if(tqRun('volante'+id,2,t=>{o.rotation[ax]=a0+PI*1.5*tqE(t/2);},()=>{o.rotation[ax]=a0;}))tqSnd([['n',.35,900,.05],['n',.3,820,.04,.5],['n',1.1,4300,.09,.9],['n',.9,2600,.05,1]]);},tqZone(k));}

/* ---- piso livre: colunas, divisórias e móveis grandes barram o passo (a câmera não entra neles) ----
   Calculado uma vez, quando a sala é montada. Cadeiras e poltronas ficam de fora: são baixas e fechariam a passagem entre as mesas.
   Nada é barrado junto às portas nem no ponto de chegada, para ninguém ficar preso. */
const TQ_BLK=/^(capitao|escadaria|lounge|leitura|fumar|cafe|restaurante|biblioteca|geral3|fumar3|recepcao|cabines_[123]|jantar_[123]|tripulacao|fumar2|palm|suite|oficial)$/;
function tqBlocks(id,s,g){if(!TQ_BLK.test(id))return;g.updateMatrixWorld(true);const B=s.surf.blk||(s.surf.blk=[]),b=new T.Box3(),z=new T.Vector3(),m=new T.Matrix4(),keep=[[s.spawn[0],s.spawn[2]]];(s.doors||[]).forEach(d=>[-1.1,-.55,0,.55,1.1].forEach(t=>keep.push([d.p[0]+d.n[0]*t,d.p[2]+d.n[d.n.length-1]*t])));
 const put=(ge,mx,f)=>{if(!ge.boundingBox)ge.computeBoundingBox();b.copy(ge.boundingBox).applyMatrix4(mx);b.min.sub(s.O);b.max.sub(s.O);b.getSize(z);const col=!f&&z.y>1.9&&z.x<.85&&z.z<.85&&Math.max(z.x,z.z)>.1,div=!f&&id==='capitao'&&z.y>1.9&&Math.min(z.x,z.z)<.3&&z.x<3&&z.z<3&&Math.abs((b.min.x+b.max.x)/2)<3;if(!f&&!col&&!div)return;
  const k=col||div?.16:/^gr/.test(ge.name)?.14:.05,q=[b.min.x-k,b.max.x+k,b.min.z-k,b.max.z+k,b.min.y-.7,b.max.y];if(keep.some(p=>p[0]>q[0]-.12&&p[0]<q[1]+.12&&p[1]>q[2]-.12&&p[1]<q[3]+.12))return;if(B.length<160)B.push(q);};
 g.traverse(o=>{if(!o.isMesh||o.userData.door||o.userData.gate!==undefined||!o.geometry.attributes.position||o.material.visible===false)return;const f=/^(gr\d|lav|tab|round|sofa|bed|bk|bench)/.test(o.geometry.name);if(o.isInstancedMesh){if(f)for(let i=0;i<o.count;i++){o.getMatrixAt(i,m);put(o.geometry,m.premultiply(o.matrixWorld),f);}return;}put(o.geometry,o.matrixWorld,f);});}

/* ---- sentar: um clique num banco, cadeira, poltrona ou sofá leva o olhar para a altura de quem está sentado ali; andar levanta ----
   Os assentos são anotados antes de as peças de cada sala serem unidas (depois disso elas deixam de existir em separado).
   m = posição do assento em relação ao grupo g; w = largura; s = altura do assento; a frente é +z. */
const SIT={raw:[],ctx:new Map(),tmp:new T.Matrix4()};
const SITK=[[/^bench([\d.]+)$/,m=>[+m[1],.455]],[/^sofa[^_]*_([\d.]+)$/,m=>[+m[1],.445]],[/^arm/,()=>[.62,.45]],[/^chair/,()=>[.46,.48]],[/^ad/,()=>[.54,.5]],[/^sw/,()=>[.46,.5]],[/^banq$/,()=>[.36,.52,-PI/2]],[/^dkbench$/,()=>[1.9,.455,0,.34]],[/^dkchair$/,()=>[.58,.36,0,.62]]];
function sitKind(n){if(n)for(const k of SITK){const m=n.match(k[0]);if(m)return k[1](m);}return null;}
function sitAdd(g,x,y,z,ry,w,s,dz){SIT.raw.push({g,m:new T.Matrix4().compose(V(x,y,z),new T.Quaternion().setFromAxisAngle(V(0,1,0),ry||0),V(1,1,1)),w,s,dz:dz||0});SIT.ctx.clear();}
function sitScan(g){g.updateMatrixWorld(true);const inv=new T.Matrix4().copy(g.matrixWorld).invert(),q=new T.Matrix4();g.traverse(o=>{if(!o.isMesh||o.userData.sitOk)return;const k=sitKind(o.geometry.name);if(!k)return;o.userData.sitOk||Object.defineProperty(o.userData,'sitOk',{value:1,enumerable:false});
 const put=m=>{if(k[2])m.multiply(q.makeRotationY(k[2]));SIT.raw.push({g,m,w:k[0],s:k[1],dz:k[3]||0});};const b=new T.Matrix4().multiplyMatrices(inv,o.matrixWorld);
 if(o.isInstancedMesh)for(let i=0;i<o.count;i++){o.getMatrixAt(i,q);put(new T.Matrix4().multiplyMatrices(b,q));}else put(b);});SIT.ctx.clear();}
/* assentos do lugar atual, em coordenadas do navio (a pé) ou do mundo (salas) */
function sitList(){const top=S.visit?SETS[S.visit].g:root;let L=SIT.ctx.get(top);if(L)return L;if(!S.visit)sitScan(root);L=[];top.updateMatrixWorld(true);const inv=S.visit?new T.Matrix4():new T.Matrix4().copy(root.matrixWorld).invert();
 SIT.raw.forEach(e=>{let p=e.g;while(p&&p!==top)p=p.parent;if(!p)return;const m=new T.Matrix4().multiplyMatrices(inv,e.g.matrixWorld).multiply(e.m);L.push({m,i:new T.Matrix4().copy(m).invert(),w:e.w,s:e.s,dz:e.dz});});SIT.ctx.set(top,L);return L;}
const _sv=new T.Vector3();
function sitAt(P,k){for(const e of sitList()){_sv.copy(P).applyMatrix4(e.i);if(Math.abs(_sv.x)<e.w/2+k&&_sv.y>-.02&&_sv.y<1.18&&_sv.z>-.42-k&&_sv.z<e.dz*1.6+.32+k){/* acima do assento e à frente do encosto é tampo de mesa ou louça, não a cadeira (salvo os braços da poltrona) */if(!e.dz&&_sv.y>e.s+.1&&_sv.z>.02&&!(e.w>.5&&_sv.y<.72&&Math.abs(_sv.x)>e.w/2-.17))continue;sitGo(e,_sv.x);return true;}}return false;}
/* a pé no navio: só procura a peça exata quando há um assento na direção do toque */
function sitShip(){const L=sitList();if(!L.length||S.gavea||S.lad)return false;const r=ray.ray.clone();if(!SIT.inv)SIT.inv=new T.Matrix4();root.updateMatrixWorld(true);r.applyMatrix4(SIT.inv.copy(root.matrixWorld).invert());const b=new T.Box3(),q=r.clone();
 if(!L.some(e=>{const c=_sv.setFromMatrixPosition(e.m);if(Math.abs(c.y-F.p.y)>1.6||Math.hypot(c.x-F.p.x,c.z-F.p.z)>6.5)return false;q.copy(r).applyMatrix4(e.i);b.min.set(-e.w/2,0,-.45);b.max.set(e.w/2,1.15,e.dz*1.6+.35);return q.intersectsBox(b);}))return false;
 for(const h of ray.intersectObject(root,true)){let v=h.object.isMesh&&h.object.material.visible!==false;for(let o=h.object;o&&v;o=o.parent)if(!o.visible)v=false;if(!v)continue;return sitAt(root.worldToLocal(h.point.clone()),.05);}return false;}
function sitGo(e,lx){const l=Math.max(0,e.w/2-.32),x=Math.max(-l,Math.min(l,lx)),p=V(x,0,e.dz?.0+e.dz*.75:.02).applyMatrix4(e.m),f=V(0,0,1).transformDirection(e.m);let yaw=Math.atan2(-f.x,-f.z);while(yaw-F.yaw>PI)yaw-=2*PI;while(yaw-F.yaw<-PI)yaw+=2*PI;
 if(S.fp===false&&S.visit){S.fp=true;applyLook();}const back=F.sit?F.sit.back:F.p.clone();keys.w=keys.a=keys.s=keys.d=false;F.sit={back,t:0,a:{p:F.p.clone(),y:F.yaw,h:F.pitch,e:F.eye||1.62},b:{p,y:yaw,h:e.dz>.5?.02:-.06,e:e.s+.76}};tqSnd(TQS.cloth.concat([['n',.18,420,.06,.35]]));}
function sitOff(now){if(!F.sit)return;if(now){F.p.copy(F.sit.back);F.ys=undefined;F.eye=1.62;F.sit=null;return;}const b=F.sit.back;F.sit={back:b,t:0,up:1,a:{p:F.p.clone(),y:F.yaw,h:F.pitch,e:F.eye},b:{p:b.clone(),y:F.yaw,h:F.pitch,e:1.62}};tqSnd([['n',.2,1700,.04]]);}
/* sentar e levantar levam pouco mais de meio segundo; sentado, qualquer passo levanta e devolve o visitante ao lugar de onde veio */
function sitStep(dt){const s=F.sit;if(!s)return false;if(s.t<1){s.t=Math.min(1,s.t+dt/(s.up?.45:.7));const k=tqE(s.t);F.p.lerpVectors(s.a.p,s.b.p,k);F.ys=F.p.y;F.eye=s.a.e+(s.b.e-s.a.e)*k;if(!s.up){F.yaw=s.a.y+(s.b.y-s.a.y)*k;F.pitch=s.a.h+(s.b.h-s.a.h)*k;}if(s.t>=1&&s.up){F.eye=1.62;F.sit=null;return false;}return true;}
 if(keys.w||keys.a||keys.s||keys.d)sitOff();return true;}
