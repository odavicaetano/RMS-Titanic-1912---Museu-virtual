/* ================= ELEVADORES SOB CHAMADA =================
   As cabines ficam paradas. O botão da placa (ou um toque na grade) chama: a cabine vem ao nível, a grade abre, o visitante entra,
   escolhe o convés no painel, viaja, e a grade abre na chegada. Vão sem cabine nunca fica aberto: a grade fechada barra a passagem. */
const EL_Z=[-2.4,0,2.4],EL_H=3.2,_elV=new T.Vector3();
const elGates=()=>{const s=S.visit&&SETS[S.visit];if(!s||!s.meshes)return[];return s.gts||(s.gts=s.meshes.filter(m=>m.userData.door==='lift'&&m.geometry.type==='PlaneGeometry'));};
function elNear(x,y,z){let b=null,bd=3.2;elGates().forEach(m=>{const q=GATES.find(o=>o.m===m);if(q)m.parent.localToWorld(_elV.copy(q.p));else m.getWorldPosition(_elV);const r=Math.hypot(_elV.x-x,_elV.z-z)+Math.abs(_elV.y-y)*.9;if(r<bd){bd=r;b=m;}});return b;}
function elBay(m){if(S.visit!=='escadaria')return null;m.getWorldPosition(_elV);const O=SETS.escadaria.O,z=_elV.z-O.z;let i=0;EL_Z.forEach((v,k)=>{if(Math.abs(v-z)<Math.abs(EL_Z[i]-z))i=k;});return{i,lv:_elV.y-O.y>EL_H?1:0};}
const elIsOpen=(m,k)=>{const q=m&&GATES.find(o=>o.m===m);return!!q&&q.t>performance.now()&&(q.v||0)>(k||.7);};
function elOpen(m){let q=GATES.find(o=>o.m===m);if(!q)GATES.push(q={m,a:0,p:m.position.clone(),w:m.geometry.parameters.width/2,t:0});q.t=performance.now()+7000;tqSnd([['t',1318,.5,'sine',.05],['n',.5,900,.07,.12],['t',210,.16,'triangle',.03,.15]]);}
function elCall(m){if(!m)return;if(elIsOpen(m,0)){GATES.find(o=>o.m===m).t=performance.now()+7000;return;}const b=elBay(m),id='elv'+(b?b.i:m.id);if(TQ.an.some(a=>a.id===id))return;
 tqSnd([['t',1760,.18,'sine',.05],['n',.03,2600,.1]]);
 if(!b){tqRun(id,1.3,()=>{},()=>elOpen(m));tqSnd([['t',72,1.2,'sawtooth',.018]]);return;}
 /* fecha a outra grade do mesmo poço antes de a cabine sair */
 const car=SETS.escadaria.g.userData.cars[b.i].o,y0=car.position.y,y1=b.lv*EL_H,D=Math.abs(y1-y0);let wait=.35;GATES.forEach(q=>{const c=elBay(q.m);if(c&&c.i===b.i&&c.lv!==b.lv&&q.v>0){q.t=0;wait=1.1;}});
 const run=D/1.05+(D?.5:0);if(D)tqSnd([['t',72,run+wait,'sawtooth',.02],['t',108,run+wait,'triangle',.016]]);
 const lamp=SETS.escadaria.g.userData.elLamp;if(lamp)lamp[b.i+b.lv*3].visible=true;
 tqRun(id,wait+run,t=>{const u=run?Math.max(0,Math.min(1,(t-wait)/run)):1;car.position.y=y0+(y1-y0)*tqE(u);},()=>{car.position.y=y1;if(lamp)lamp[b.i+b.lv*3].visible=false;if(S.visit==='escadaria')elOpen(m);});}
/* toque na grade: fechada, chama; aberta, entra na cabine e mostra os conveses */
function elTap(p){const m=elNear(p.x,p.y,p.z);if(!m)return;if(elIsOpen(m,.4))elEnter(m);else elCall(m);}
function elEnter(m){const from=S.visit;S.liftFrom=from;pLock=true;const b=elBay(m),q=GATES.find(o=>o.m===m);if(q)q.t=performance.now()+7000;
 if(b){const O=SETS.escadaria.O,y=O.y+b.lv*EL_H,z=O.z+EL_Z[b.i];if(Math.abs(F.p.y-y)<1&&Math.hypot(F.p.x-O.x-7.15,F.p.z-z)>.35){strGlide({p:V(O.x+7.15,y,z),yaw:PI/2,pitch:0},900);setTimeout(()=>{if(S.visit===from)openTab('lift');},940);return;}}
 openTab('lift');}
function elPortal(d,O){return elIsOpen(elNear(O.x+d.p[0]-(S.visit==='escadaria'?.54:0),O.y+d.p[1]+1.15,O.z+d.p[2]));}
/* chegada: a cabine já está no nível e a grade abre quando a viagem termina de sair da tela */
function elArrive(){GATES.length&&GATES.forEach(q=>{q.t=0;});let n=0;const go=()=>{if(LCAB.on&&n++<60){setTimeout(go,120);return;}const m=elNear(F.p.x,F.p.y+1.15,F.p.z);if(!m)return;const b=elBay(m);if(b)SETS.escadaria.g.userData.cars[b.i].o.position.y=b.lv*EL_H;elOpen(m);};setTimeout(go,300);}
/* mantém aberta enquanto há alguém no vão e libera ou barra a passagem */
let _elN=0;function gateNear(){const n=performance.now();if(n<_elN||!S.visit)return;_elN=n+120;const G_=elGates();if(!G_.length)return;
 GATES.forEach(q=>{if(!G_.includes(q.m)||q.t<n)return;q.m.parent.localToWorld(_elV.copy(q.p));if(S.fp&&Math.hypot(_elV.x-F.p.x,_elV.z-F.p.z)<1.9&&Math.abs(_elV.y-F.p.y-1.2)<1.3)q.t=Math.max(q.t,n+2200);});
 const bl=S.visit==='escadaria'&&SETS.escadaria.surf.elv;if(bl)bl.forEach(b=>{const m=G_.find(o=>{const c=elBay(o);return c.i===b.i&&c.lv===b.lv;}),O=SETS.escadaria.O,y=b.lv*EL_H,inn=F.p.x-O.x>6.5&&Math.abs(F.p.y-O.y-y)<1&&Math.abs(F.p.z-O.z-EL_Z[b.i])<.9;b.r[4]=elIsOpen(m)||inn?1e9:y-.6;});}
/* placas com botão ao lado de cada arco: áreas de toque e luz de chamada; pontos de entrada dentro das cabines */
enrich('escadaria',(g,s)=>{if(DOOR_PLAIN)return;const cars=g.userData.cars;cars.forEach((c,i)=>c.o.position.y=i===1?EL_H:0);
 const bl=s.surf.blk,k=bl.findIndex(b=>b[0]===6.45&&b[2]===-3.4);if(k>=0)bl.splice(k,1);if(!s.surf.elv){bl.push([6.45,8.1,-3.4,-2.98],[6.45,8.1,-1.82,-.58],[6.45,8.1,.58,1.82],[6.45,8.1,2.98,3.4],[7.5,8.1,-3.4,3.4]);s.surf.elv=[];[0,1].forEach(lv=>EL_Z.forEach((z,i)=>{const r=[6.42,8.1,z-.62,z+.62,lv*EL_H-.6,lv*EL_H+1.5];bl.push(r);s.surf.elv.push({i,lv,r});}));}
 s.doors.forEach(d=>{if(d.t==='lift')d.p[0]=7.1;});const M_=new T.MeshBasicMaterial({color:0xffd27a}),Lm=[];
 [0,1].forEach(lv=>[-3.4,-1.2,1.2].forEach((z,i)=>{/* o botão fica entre dois arcos: chama o que está mais perto do visitante */const at=()=>{const u=F.p.z-s.O.z,j=i&&Math.abs(EL_Z[i-1]-u)<Math.abs(EL_Z[i]-u)?i-1:i;elCall(elGates().find(o=>{const c=elBay(o);return c.i===j&&c.lv===lv;}));};tqSpot(g,6.45,lv*EL_H+1.32,z,.16,.85,.34,at);const o=new T.Mesh(new T.SphereGeometry(.017,14,8),M_);o.position.set(6.43,lv*EL_H+1.05,z);o.visible=false;o.userData.mv=1;g.add(o);Lm.push(o);}));g.userData.elLamp=Lm;});
DLBL.lift='Elevador: toque no botão para chamar';
