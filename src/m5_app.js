/* ===== MÓDULO 5 - estado, modos, câmera, interface, simuladores ===== */
/* zonas (ambientes) por convés */
{const byDeck={};ZD.forEach(z=>{(byDeck[z[1]]=byDeck[z[1]]||[]).push(z);});
 DECKS.forEach(d=>{const zs=byDeck[d[0]];if(!zs)return;const g=G();zs.forEach(z=>{const m=box(z[3]-z[2],2.3,z[5]-z[4],new T.MeshBasicMaterial({color:ZCOL[z[6]],transparent:true,opacity:.62,depthWrite:false,depthTest:false}),(z[2]+z[3])/2,DY[z[1]]+1.2,(z[4]+z[5])/2,g);csZona(m,z);part(m,z[0]);});add('zonas',g,{ex:V(0,d[2],0),layer:'zone',deck:d[0],clip:false});});}
const ICP={note:'<path d="M9 18V5l11-2v13"/><circle cx="6.5" cy="18" r="2.5"/><circle cx="17.5" cy="16" r="2.5"/>',zen:'<path d="M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5"/>',sun:'<circle cx="12" cy="12" r="4.2"/><path d="M12 2.5v2.4M12 19.1v2.4M2.5 12h2.4M19.1 12h2.4M5.3 5.3L7 7M17 17l1.7 1.7M18.7 5.3L17 7M7 17l-1.7 1.7"/>',telegraph:'<path d="M4.5 15a7.5 7.5 0 0115 0"/><path d="M4 15h16v2.2H4z"/><path d="M12 15l3.6-5.4"/><circle cx="12" cy="15" r="1.1"/><path d="M10 17.2V21h4v-3.8"/>',eye:'<path d="M2.5 12S6 5.8 12 5.8 21.5 12 21.5 12 18 18.2 12 18.2 2.5 12 2.5 12z"/><circle cx="12" cy="12" r="2.8"/>',eyeT:'<g class="eyO"><path d="M2.5 12S6 5.8 12 5.8 21.5 12 21.5 12 18 18.2 12 18.2 2.5 12 2.5 12z"/><circle class="eyP" cx="12" cy="12" r="2.8"/></g><g class="eyC"><path d="M2.5 11.5S6 16.6 12 16.6s9.5-5.1 9.5-5.1"/><path d="M6.4 15.1l-1.3 1.9M12 16.6v2.3M17.6 15.1l1.3 1.9"/></g>',target:'<circle cx="12" cy="12" r="7"/><circle cx="12" cy="12" r="2"/><path d="M12 2.5v3M12 18.5v3M2.5 12h3M18.5 12h3"/>',drop:'<path d="M12 3.2s6 6.6 6 10.8a6 6 0 01-12 0c0-4.2 6-10.8 6-10.8z"/><path d="M9.2 14.5a2.9 2.9 0 002.6 2.6"/>',morse:'<circle cx="5" cy="12" r="1.4"/><path d="M9 12h5"/><circle cx="18" cy="12" r="1.4"/><path d="M4 7h3M10 7h7M4 17h9M16 17h3"/>',lift:'<rect x="5" y="3" width="14" height="18" rx="1.5"/><path d="M9 9.5l3-3 3 3M9 14.5l3 3 3-3"/>',columns:'<rect x="3.5" y="5" width="4.5" height="14" rx="1"/><rect x="9.75" y="5" width="4.5" height="14" rx="1"/><rect x="16" y="5" width="4.5" height="14" rx="1"/>',ship:'<path d="M2.5 14.5h19l-2.6 4.5H5.4z"/><path d="M6 14.5V11h12v3.5"/><path d="M9 11V7.5h2V11M13 11V7.5h2V11"/>',cut:'<path d="M3 12h18" stroke-dasharray="2.2 2"/><path d="M5 8V5h14v3M5 16v3h14v-3"/>',layers:'<path d="M12 3.5l9 4.5-9 4.5L3 8z"/><path d="M3 12.2l9 4.5 9-4.5M3 16.2l9 4.5 9-4.5"/>',explode:'<rect x="8.5" y="8.5" width="7" height="7" rx="1"/><path d="M5 5l2 2M19 5l-2 2M5 19l2-2M19 19l-2-2M12 2.5v3M12 18.5v3"/>',grid:'<rect x="3.5" y="3.5" width="17" height="17" rx="1.5"/><path d="M3.5 9.2h17M3.5 14.8h17M9.2 3.5v17M14.8 3.5v17"/>',gear:'<circle cx="12" cy="12" r="3"/><path d="M12 3v2.6M12 18.4V21M3 12h2.6M18.4 12H21M5.6 5.6l1.9 1.9M16.5 16.5l1.9 1.9M18.4 5.6l-1.9 1.9M7.5 16.5l-1.9 1.9"/><circle cx="12" cy="12" r="6.4"/>',prop:'<circle cx="12" cy="12" r="1.8"/><path d="M12 10.2C10 6 11 3 13.6 3.4c1.6.3 1.3 3.6-1.6 6.8M13.6 12.9c4.6.4 6.6 2.8 4.9 4.8-1 1.2-3.9-.3-4.9-4.8M10.4 13c-2.6 3.8-5.6 4.5-6.3 2-.5-1.6 2.5-3.1 6.3-2"/>',anchor:'<circle cx="12" cy="4.6" r="1.9"/><path d="M12 6.5V20M8.2 10h7.6M5 13.5c.4 3.9 3.2 6.5 7 6.5s6.6-2.6 7-6.5M5 13.5l-1.6 2.2M5 13.5l2.4 1.2M19 13.5l1.6 2.2M19 13.5l-2.4 1.2"/>',vol:'<path d="M4 9.5v5h3.2L12 18.5v-13L7.2 9.5z"/><path d="M15.4 9.2a4 4 0 010 5.6"/><path d="M17.9 6.6a7.6 7.6 0 010 10.8"/>',volOff:'<path d="M4 9.5v5h3.2L12 18.5v-13L7.2 9.5z"/><path d="M16 9.5l5 5M21 9.5l-5 5"/>',compass:'<circle cx="12" cy="12" r="9"/><path d="M15.6 8.4l-2.1 5.1-5.1 2.1 2.1-5.1z"/>',search:'<circle cx="10.5" cy="10.5" r="6"/><path d="M15 15l5.5 5.5"/>',helm:'<circle cx="12" cy="12" r="5.6"/><circle cx="12" cy="12" r="1.4"/><path d="M12 2.2v4.2M12 17.6v4.2M2.2 12h4.2M17.6 12h4.2M5.1 5.1l3 3M15.9 15.9l3 3M18.9 5.1l-3 3M8.1 15.9l-3 3"/>',pin:'<path d="M12 21s-6.5-6.3-6.5-11a6.5 6.5 0 0113 0c0 4.7-6.5 11-6.5 11z"/><circle cx="12" cy="10" r="2.3"/>',info:'<circle cx="12" cy="12" r="9"/><path d="M12 11v6"/><path d="M12 7.4v.4"/>',horn:'<path d="M3 10v4l3 .6L7.5 19H10l-1.2-3.8L19 18V6L6 9.4z"/><path d="M21.5 10v4"/>',waves:'<path d="M3 7.5c2-2 4-2 6 0s4 2 6 0 4-2 6 0"/><path d="M3 12.5c2-2 4-2 6 0s4 2 6 0 4-2 6 0"/><path d="M3 17.5c2-2 4-2 6 0s4 2 6 0 4-2 6 0"/>',moon:'<path class="mn" d="M18.5 15A7.5 7.5 0 1 1 9.6 5.2a6.2 6.2 0 0 0 8.9 9.8z"/><path class="st" d="M17 4.2l.5 1.3 1.3.5-1.3.5-.5 1.3-.5-1.3-1.3-.5 1.3-.5zM20.6 9.4l.3.8.8.3-.8.3-.3.8-.3-.8-.8-.3.8-.3zM13.4 8.6l.25.65.65.25-.65.25-.25.65-.25-.65-.65-.25.65-.25z"/>',reset:'<path d="M4.5 12a7.5 7.5 0 1 0 2.4-5.5"/><path d="M4 4.5V9h4.5"/>',pause:'<path d="M8 5v14M16 5v14"/>',play:'<path d="M7 5l12 7-12 7z"/>',x:'<path d="M6 6l12 12M18 6L6 18"/>',walk:'<g class="walkingIcon"><g class="walkBody" fill="currentColor" stroke="none"><circle cx="12.36" cy="2.55" r="2.15"/><path d="M11.17 5.4L6.41 8.63L6 9.78L5.19 12.64L5.39 13.32L6.14 13.66L6.89 13.29L7.12 12.98L7.98 9.78L9.5 8.72L7.12 17.7L4.37 21.62L4.17 22.43L4.51 23.25L5.46 23.59L6.28 23.38L6.75 23.04L10.08 18.22L10.97 15.2L14.16 18.15L15.18 22.7L15.8 23.38L16.61 23.59L17.5 23.32L18.04 22.57L18.08 22.16L16.95 17.26L12.94 13.05L13.92 9.38L14.84 10.87L18.38 12.91L19.2 13.02L19.74 12.5L19.88 11.96L19.6 11.66L16.41 9.78L14.16 5.98L12.8 5.16L11.92 5.13Z"/></g></g>',start:'<path d="M6 5v14"/><path d="M19 5L9 12l10 7z"/>',stop:'<path d="M6 6h12v12H6z"/>',back:'<path d="M9 14L4 9l5-5"/><path d="M4 9h10a6 6 0 0 1 0 12h-3"/>',up:'<path d="M5.5 14.5L12 8l6.5 6.5"/>',down:'<path d="M5.5 9.5L12 16l6.5-6.5"/>',left:'<path d="M14.5 5.5L8 12l6.5 6.5"/>',right:'<path d="M9.5 5.5L16 12l-6.5 6.5"/>'};
ICP.violin='<path d="M10.5 2.2v7"/><circle cx="10.5" cy="2.6" r=".9"/><path d="M10.5 9c-2.2 0-3.6 1.2-3.6 2.8 0 1 .6 1.6 1.2 2-.9.4-1.8 1.3-1.8 2.8 0 2.2 1.9 3.9 4.2 3.9s4.2-1.7 4.2-3.9c0-1.5-.9-2.4-1.8-2.8.6-.4 1.2-1 1.2-2C14.1 10.2 12.7 9 10.5 9z"/><path d="M8.9 14v2.2M12.1 14v2.2M10.5 19.5v-1.3"/><path d="M19.5 3v17.5M19.5 3l-1.2 1.6"/>';ICP.violinOff=ICP.violin+'<path d="M3.5 21L21 3.5"/>';ICP.bell='<path d="M6 16.5V11a6 6 0 0 1 12 0v5.5l1.6 2H4.4z"/><path d="M10 20.5a2 2 0 0 0 4 0"/><path d="M12 3v2"/>';ICP.ticket='<path d="M3.5 6.5h17v3.2a2.3 2.3 0 0 0 0 4.6v3.2h-17v-3.2a2.3 2.3 0 0 0 0-4.6z"/><path d="M14.5 7v10" stroke-dasharray="1.6 1.8"/>';ICP.rocket='<g fill="currentColor" stroke="none" transform="rotate(45 12 12)"><path d="M11.2.5a1 1 0 0 1 1.6 0l4.1 6.1a.95.95 0 0 1-.8 1.5H7.9a.95.95 0 0 1-.8-1.5z"/><path d="M8.5 9.3h7v1.5l-7 2.7zM8.5 14.8l7-2.7v2.6l-7 2.7zM8.5 18.7l7-2.7v1.2a1.6 1.6 0 0 1-1.6 1.6h-5.4z"/><rect x="11.25" y="18.2" width="1.5" height="7" rx=".75"/></g><path d="M7.2 16.6c-1.5 1-2.6-.7-4.6-.1" stroke-width="1.5"/>';ICP.anchorDn=ICP.anchor;ICP.exit='<path d="M10 4H5.5v16H10"/><path d="M14 8l4 4-4 4M18 12H9.5"/>';ICP.compass='<circle cx="12" cy="12" r="8.5"/><path d="M15.5 8.5l-2 5-5 2 2-5z"/>';ICP.wavesOff=ICP.waves+'<path d="M4 20L20 4"/>';
/* reproduzir e pausar são a mesma figura: duas peças que se transformam uma na outra. O desenho interpola os cantos, sem trocar o ícone nem mudar o tamanho do botão */
const PPA=[[7,5,12.2,8.1,12.2,15.9,7,19],[12.2,8.1,18.8,12,18.8,12,12.2,15.9]],PPB=[[7,5,10.2,5,10.2,19,7,19],[13.8,5,17,5,17,19,13.8,19]];
const ppD=k=>PPA.map((a,i)=>{const p=a.map((v,j)=>+(v+(PPB[i][j]-v)*k).toFixed(2));return 'M'+p[0]+' '+p[1]+'L'+p[2]+' '+p[3]+'L'+p[4]+' '+p[5]+'L'+p[6]+' '+p[7]+'z';}).join('');
const icPP=on=>'<svg class="ic pp" viewBox="0 0 24 24" aria-hidden="true" data-k="'+(on?1:0)+'"><path d="'+ppD(on?1:0)+'"/></svg>';
const calmo=()=>window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches;
function ppSet(el,on){const v=el&&el.querySelector('svg.pp');if(!v)return;const to=on?1:0,k0=+v.dataset.k;if(v.__to===to||(v.__to===undefined&&k0===to))return;v.__to=to;cancelAnimationFrame(v.__r||0);const pt=v.firstChild;if(calmo()){v.dataset.k=to;pt.setAttribute('d',ppD(to));return;}const t0=performance.now(),f=n=>{const u=Math.min(1,(n-t0)/280),e=u*u*(3-2*u),k=k0+(to-k0)*e;v.dataset.k=k;pt.setAttribute('d',ppD(k));if(u<1&&v.isConnected)v.__r=requestAnimationFrame(f);else{v.dataset.k=to;pt.setAttribute('d',ppD(to));}};v.__r=requestAnimationFrame(f);}
const ic=n=>'<svg class="ic" viewBox="0 0 24 24" aria-hidden="true">'+ICP[n]+'</svg>';
$$('[data-ic]').forEach(e=>{e.innerHTML=ic(e.dataset.ic);});
{const TI={explorar:'compass',busca:'search',tele:'helm',rota:'pin',sink:'waves',sobre:'info'};$$('#tools .chip').forEach(b=>{if(TI[b.dataset.tab])b.insertAdjacentHTML('afterbegin',ic(TI[b.dataset.tab]));});}
const meshes=[],byPart={},lineObjs=[];
const mkF=(c,h)=>new T.MeshBasicMaterial({color:h?0xffe08a:0x4da3ff,transparent:true,opacity:h?.3:.06,depthWrite:false,side:DS,clippingPlanes:c});
const mkL=(c,h)=>new T.LineBasicMaterial({color:h?0xffe08a:0x9bd8ff,transparent:true,opacity:h?1:.65,clippingPlanes:c});
const BPF={c:mkF(CLIP),n:mkF(NOCLIP),ch:mkF(CLIP,1),nh:mkF(NOCLIP,1)},BPL={c:mkL(CLIP),n:mkL(NOCLIP),ch:mkL(CLIP,1),nh:mkL(NOCLIP,1)};
items.forEach(it=>{it.o.traverse(o=>{
 if(o.isMesh){const cl=m=>{const c=m.clone();if(it.clip||o.userData.clipMe){c.clippingPlanes=CLIP;if(c.side===T.FrontSide&&!o.userData.noEdge&&it.id!=='casco'&&it.id!=='chamine'&&it.id!=='chamine4')c.side=DS;}return c;};o.material=Array.isArray(o.material)?o.material.map(cl):cl(o.material);
  o.userData.real=o.material;o.userData.it=it;let p=o,id=null;while(p){if(p.userData.part){id=p.userData.part;break;}p=p.parent;}o.userData.pid=id;(byPart[id]=byPart[id]||[]).push(o);meshes.push(o);}
 else if(o.isLineSegments){if(it.clip)o.material.clippingPlanes=CLIP;o.userData.it=it;lineObjs.push(o);}});});
if(GL){const A={chamine:[25,44,0],chamine4:[-45,46,0],mastro:[-86,50,0],gavea:[97.9,38.3,0],antena:[0,68,0],bote:[48,32,13.6],leme:[-124,5,0],helice:[-110.1,3.8,6.5],ponte:[74,32.4,0],superestrutura:[-30,28,13.2],sino:[97.3,39.5,.42],apito:[62.6,44,0]};Object.keys(A).forEach(k=>{if(P[k])P[k].a=A[k];});}
ORDER.forEach(id=>{const p=P[id];p.it=byPart[id]?byPart[id][0].userData.it:null;p.av=V(p.a[0],p.a[1],p.a[2]);});
P.bussolaPadrao.it=P.superestrutura.it;P.proa.it=P.popa.it=P.casco.it;ORDER.forEach(id=>{if(!P[id].it&&P[id].g==='e')P[id].it=P.casco.it;});
if(GL){GLX.nav=[];root.updateMatrixWorld(true);const iv=new T.Matrix4().copy(root.matrixWorld).invert(),bx={};meshes.forEach(m=>{const r=m.userData.real;if(Array.isArray(r)||(r.name!=='Color_A06'&&r.name!=='0076_Green'))return;if(GLX.nav.indexOf(r)<0){GLX.nav.push(r);r.emissive=r.color.clone();r.emissiveIntensity=.06;}m.geometry.computeBoundingBox();const b=m.geometry.boundingBox.clone().applyMatrix4(new T.Matrix4().multiplyMatrices(iv,m.matrixWorld));(bx[r.name]=bx[r.name]||new T.Box3()).union(b);});
 [['0076_Green',2],['Color_A06',3]].forEach(q=>{const b=bx[q[0]];if(!b)return;const c=b.getCenter(V(0,0,0)),sd=Math.sign(c.z);GLX.navS[q[1]].position.set(c.x+.15,c.y,c.z+sd*.12);GLX.navL[q[1]-2].position.set(c.x+.3,c.y+.2,c.z+sd*1.2);});}
const winMats=[];meshes.forEach(m=>{const r=m.userData.real;if(!Array.isArray(r)&&r.userData&&r.userData.win&&winMats.indexOf(r)<0)winMats.push(r);});
items.forEach(it=>{it.inner=GL&&(it.layer==='estr'||it.layer==='conves'||it.layer==='int'||it.layer==='maq');});
if(GL){const BT=[[23.2,30,30,30],[6.98,17.6,18.4,18.7],[.58,3.77,9.58,9.6],[.42,1.18,3.34,3.4],[.37,.76,1.7,2.21],[.31,.54,.89,1.49],[.29,.42,.56,.85],[.28,.34,.42,.55],[.28,.34,.42,.5],[.28,.34,.42,.49],[.28,.33,.41,.49],[.28,.33,.4,.48],[.28,.33,.4,.47],[.28,.33,.4,.47],[.28,.33,.4,.46],[.28,.33,.4,.46],[.28,.33,.4,.46],[.28,.33,.4,.46],[.28,.33,.4,.47],[.28,.33,.4,.47],[.28,.34,.41,.49],[.29,.41,.54,.88],[.32,.6,1.03,1.63],[.39,.99,1.82,4.11],[.43,1.56,5.28,12.6],[2.09,6.55,16.2,21],[6.41,20.4,30,30]],ZC=[.3,2,4,6];
 const bot=(x,az)=>{const k=Math.max(0,Math.min(25.999,(x+130)/10)),i=k|0,f=k-i,col=c=>BT[i][c]+(BT[i+1][c]-BT[i][c])*f;if(az<=.3)return col(0);if(az>=6)return col(3)+(az-6)*Math.max(.04,(col(3)-col(2))/2);let c=0;while(c<2&&az>ZC[c+1])c++;return col(c)+(col(c+1)-col(c))*(az-ZC[c])/(ZC[c+1]-ZC[c]);};
 root.updateMatrixWorld(true);const inv=new T.Matrix4().copy(root.matrixWorld).invert(),Mw=new T.Matrix4(),Mi=new T.Matrix4(),v=new T.Vector3();
 /* popa: a meia-boca real é medida nos vértices do casco 3D (a tabela analítica é larga demais no painel de popa) */
 const STN=new Float32Array(30*30);{const hv=new T.Vector3();meshes.forEach(m=>{if(m.userData.it.id!=='casco'||!m.userData.noEdge||m.isSkinnedMesh)return;const p=m.geometry.attributes.position;if(!p)return;Mw.multiplyMatrices(inv,m.matrixWorld);for(let i=0;i<p.count;i++){hv.fromBufferAttribute(p,i).applyMatrix4(Mw);if(hv.x>-112||hv.x<-139.9||hv.y<0||hv.y>=29)continue;const k=(hv.x+140|0)*30+(hv.y|0);STN[k]=Math.max(STN[k],Math.abs(hv.z));}});
  for(let ix=0;ix<29;ix++)for(let iy=1;iy<28;iy++){const k=ix*30+iy;if(STN[k]===0&&STN[k-1]>0&&STN[k+1]>0)STN[k]=Math.min(STN[k-1],STN[k+1]);}}
 const stn=(x,y)=>{const ix=Math.max(1,Math.min(28,x+140|0)),iy=Math.max(1,Math.min(28,y|0));return Math.min(STN[ix*30+iy],STN[(ix-1)*30+iy],STN[ix*30+iy-1]);};
 meshes.forEach(m=>{const it=m.userData.it;if(!it.inner||it.id==='eixo'||m.isInstancedMesh||m.isSkinnedMesh||m.userData.noEdge)return;let sk=false,q=m.parent;while(q){if(q.isSkinnedMesh||q.isBone){sk=true;break;}q=q.parent;}if(sk)return;
  const p=m.geometry.attributes.position;if(!p||p.isInterleavedBufferAttribute)return;Mw.multiplyMatrices(inv,m.matrixWorld);let ch=null;
  for(let i=0;i<p.count;i++){v.fromBufferAttribute(p,i).applyMatrix4(Mw);if(v.y>22)continue;let mod=false;const az=Math.abs(v.z),fy=bot(v.x,az)+.1;if(v.y<fy&&(fy-v.y<6||v.x<-112)){v.y=Math.min(fy,21.9);mod=true;}
   let lim=hb(v.x,v.y)-.22;if(v.y<.8)lim=Math.min(lim,(v.y-.27)/.037);if(v.x<-113)lim=Math.min(lim,stn(v.x,v.y)-.3);if(az>lim+.001){v.z=Math.sign(v.z)*Math.max(0,lim);mod=true;}
   if(mod){if(!ch){m.geometry=m.geometry.clone();ch=m.geometry.attributes.position;Mi.copy(Mw).invert();}v.applyMatrix4(Mi);ch.setXYZ(i,v.x,v.y,v.z);}}
  if(ch){ch.needsUpdate=true;m.geometry.computeBoundingSphere();m.geometry.computeBoundingBox();}});}
const mkS=c=>new T.MeshBasicMaterial({color:0x2a6fc0,transparent:true,opacity:.11,depthWrite:false,side:DS,clippingPlanes:c,polygonOffset:true,polygonOffsetFactor:1.5,polygonOffsetUnits:2});const BPS={c:mkS(CLIP),n:mkS(NOCLIP)};
/* blueprint: das arestas do modelo ficam só as de pelo menos 0,6 m (contornos, chapas, conveses); o miúdo sai */
let bpLines=false;function bpPrep(){bpLines=true;const a=new T.Vector3(),b=new T.Vector3(),wa=new T.Vector3(),wb=new T.Vector3();root.updateMatrixWorld(true);lineObjs.forEach(l=>{if(!l.userData.bpOnly||l.userData.flt)return;l.userData.flt=1;const g=l.geometry,p=g.attributes.position,ix=g.index,n=ix?ix.count:p.count,sc=l.matrixWorld.getMaxScaleOnAxis(),out=[],hull=l.userData.it&&l.userData.it.id==='casco',isProp=l.userData.it&&l.userData.it.id==='helice',inProp=v=>(v.x>-111.7&&v.x<-108.6&&(Math.hypot(v.y-3.16,v.z-6.46)<3.8||Math.hypot(v.y-3.16,v.z+6.45)<3.8))||(v.x>-119.8&&v.x<-117.3&&Math.hypot(v.y-3.63,v.z)<2.8);
  for(let i=0;i+1<n;i+=2){const i0=ix?ix.getX(i):i,i1=ix?ix.getX(i+1):i+1;a.fromBufferAttribute(p,i0);b.fromBufferAttribute(p,i1);const len=a.distanceTo(b)*sc;if(len<(hull?.6:.32))continue;if(GL){wa.copy(a).applyMatrix4(l.matrixWorld);root.worldToLocal(wa);if(GLX.flagBB&&GLX.flagBB.some(q=>q.containsPoint(wa)))continue;if(!isProp){wb.copy(b).applyMatrix4(l.matrixWorld);root.worldToLocal(wb);if(inProp(wa)&&inProp(wb))continue;}}if(hull){wa.copy(a).applyMatrix4(l.matrixWorld);wb.copy(b).applyMatrix4(l.matrixWorld);root.worldToLocal(wa);root.worldToLocal(wb);const dx=Math.abs(wa.x-wb.x)/len,dy=Math.abs(wa.y-wb.y)/len;if(len>2.5&&dy>.2&&dx>.25)continue;}out.push(a.x,a.y,a.z,b.x,b.y,b.z);}
  const ng=new T.BufferGeometry();ng.setAttribute('position',new T.Float32BufferAttribute(out,3));l.geometry=ng;g.dispose();});}
let edgesBuilt=false;const edgeCache=new Map();
function buildEdges(){meshes.forEach(m=>{if(m.isInstancedMesh||m.isSkinnedMesh||m.userData.keep||m.userData.noEdge)return;let e=edgeCache.get(m.geometry.uuid);if(!e){e=new T.EdgesGeometry(m.geometry,32);edgeCache.set(m.geometry.uuid,e);}const l=new T.LineSegments(e,BPL.n);l.visible=false;m.add(l);m.userData.edge=l;});edgesBuilt=true;}
/* bandeiras: malha subdividida e ondulação no shader; a tralha (lado do mastro) fica presa */
let flagU=null;if(GL){flagU={uT:{value:0},uA:{value:1}};root.updateMatrixWorld(true);const inv=new T.Matrix4().copy(root.matrixWorld).invert(),FL={BlueEnsign:1,'1024px-White_Star_flag_NEW_svg':1,untitled:1};
 const sub=(g,it)=>{g=g.index?g.toNonIndexed():g;const A={};Object.keys(g.attributes).forEach(n=>{const at=g.attributes[n],ar=at.array,kk=at.normalized?(ar instanceof Int16Array?1/32767:ar instanceof Int8Array?1/127:ar instanceof Uint16Array?1/65535:ar instanceof Uint8Array?1/255:1):1,o=[];for(let i=0;i<at.count;i++)for(let c=0;c<at.itemSize;c++)o.push((c===0?at.getX(i):c===1?at.getY(i):c===2?at.getZ(i):at.getW(i))*kk);A[n]={s:at.itemSize,d:o};});
  for(let k=0;k<it;k++)Object.keys(A).forEach(n=>{const s=A[n].s,d=A[n].d,o=[],v=i=>d.slice(i*s,i*s+s),md=(a,b)=>a.map((x,q)=>(x+b[q])/2);for(let t=0;t<d.length/s;t+=3){const a=v(t),b=v(t+1),c=v(t+2),ab=md(a,b),bc=md(b,c),ca=md(c,a);[a,ab,ca,ab,b,bc,ca,bc,c,ab,bc,ca].forEach(q=>o.push.apply(o,q));}A[n].d=o;});
  const ng=new T.BufferGeometry();Object.keys(A).forEach(n=>ng.setAttribute(n,new T.Float32BufferAttribute(A[n].d,A[n].s)));return ng;};
 meshes.forEach(m=>{const mm=m.userData.real;if(Array.isArray(mm)||!FL[mm.name]||!m.userData.noEdge)return;m.geometry=sub(m.geometry,4);m.geometry.computeBoundingBox();const M=new T.Matrix4().multiplyMatrices(inv,m.matrixWorld),bb=m.geometry.boundingBox.clone().applyMatrix4(M),iM=new T.Matrix4().copy(M).invert(),dir=V(0,0,1).transformDirection(iM).multiplyScalar(1/M.getMaxScaleOnAxis());
  const U={uShip:{value:M},uT:flagU.uT,uA:flagU.uA,uHx:{value:bb.max.x},uW:{value:Math.max(.3,bb.max.x-bb.min.x)},uDir:{value:dir}};mm.side=DS;if(mm.transparent){mm.depthWrite=true;mm.alphaTest=.1;}mm.customProgramCacheKey=()=>'flag'+mm.name;
  const obc=sh=>{Object.assign(sh.uniforms,U);sh.vertexShader='uniform mat4 uShip;uniform float uT,uA,uHx,uW;uniform vec3 uDir;\n'+sh.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\nvec3 fS=(uShip*vec4(transformed,1.)).xyz;float fd=clamp((uHx-fS.x)/uW,0.,1.);transformed+=uDir*uA*(uW*.16*fd*sin(fd*7.-uT*6.+fS.y*1.3)+uW*.05*fd*sin(fd*15.-uT*9.7));');};mm.onBeforeCompile=obc;mm.needsUpdate=true;
  const bm=BPS[m.userData.it.clip?'c':'n'].clone();bm.opacity=.3;bm.customProgramCacheKey=()=>'flagbp'+mm.name;bm.onBeforeCompile=obc;m.userData.bpMat=bm;
  const lmt=new T.LineBasicMaterial({color:0xe6f2ff,transparent:true,opacity:.9});lmt.customProgramCacheKey=()=>'flagln'+mm.name;lmt.onBeforeCompile=obc;const ln=new T.LineSegments(new T.EdgesGeometry(m.geometry,1),lmt);ln.userData={bpOnly:true,flt:1,it:m.userData.it,rc:0x9bd8ff};ln.visible=false;m.add(ln);lineObjs.push(ln);(GLX.flagBB=GLX.flagBB||[]).push(bb.clone().expandByScalar(.3));});}
if(GLX.puff){const sm=new T.SpriteMaterial({map:smokeT,color:0xf4f6f8,transparent:true,opacity:0,depthWrite:false});for(let i=GLX.puff.length;i<30;i++){const sp=new T.Sprite(sm.clone());sp.visible=false;sp.userData={l:1,f:i%2};root.add(sp);GLX.puff.push(sp);}GLX.puff.forEach(sp=>{sp.material.map=smokeT;sp.material.color.setHex(0xf4f6f8);sp.material.needsUpdate=true;sp.userData.l=1;sp.userData.d=1.5;sp.userData.v=new T.Vector3();});}
const fireMesh=meshes.filter(m=>m.userData.fire),xr=meshes.filter(m=>m.userData.xr),glowM=meshes.filter(m=>m.userData.glow);
const telM=items.find(i=>i.id==='telegrafoM').o;

/* ================= ESTADO ================= */
const S={mode:'navio',bp:false,cut:false,ax:'z',cutV:50,ex:0,exT:0,ghost:false,labels:false,sel:[],run:true,tab:null,cat:null,deck:'BT',night:false,visit:null,fp:false,walk:null,gavea:false,q:''};
const sim={rpm:75,trpm:165,kn:21.5,ang:0,tang:0,sph:0,burn:1};const nav={h:0,rud:0,rate:0};S.nf=0;S.berg=true;S.snd=true;S.ambV=50;S.ambPrev=50;S.ambMute=false;S.fxV=50;S.fxPrev=50;S.fxMute=false;
const tel={ord:8,eng:8,ack:8,stage:0,t:0};
const F={p:V(0,0,0),yaw:0,pitch:0};
const sk={t:0,play:false,np:false};let pLock=false;
const fl={on:new Set(),sp:new Set(),lvl:new Array(16).fill(0),sink:0,trim:0,over:false,msg:'',H:null};
/* iceberg da gávea: transição suave de opacidade ao ocultar/exibir (sem recompilar o material) */
/* o gelo nunca aparece dentro/através do casco: some tudo o que estaria do lado do navio da linha do costado (tabela da meia-boca por posição) */
const BU={uHT:{value:null},uCS:{value:new T.Vector2(1,0)},uHn:{value:0},uY:{value:new T.Vector2(0,0)}};
{const HT=new Uint8Array(64*4);for(let k=0;k<64;k++){const x=-135+270*(k+.5)/64;let w=0;if(Math.abs(x)<131){w=Math.max(hb(x,WL),hb(x,WL+3),hb(x,WL+7));}HT[k*4]=Math.min(255,Math.round(w/16*255));HT[k*4+3]=255;}
 const tx=new T.DataTexture(HT,64,1,T.RGBAFormat);tx.magFilter=tx.minFilter=T.LinearFilter;tx.wrapS=tx.wrapT=T.ClampToEdgeWrapping;tx.needsUpdate=true;BU.uHT.value=tx;
 berg.material.onBeforeCompile=sh=>{Object.assign(sh.uniforms,BU);sh.vertexShader='varying vec3 vBw;\n'+sh.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\nvBw=(modelMatrix*vec4(transformed,1.)).xyz;');
  sh.fragmentShader='uniform sampler2D uHT;uniform vec2 uCS;uniform float uHn;uniform vec2 uY;varying vec3 vBw;\n'+sh.fragmentShader.replace('void main() {','void main() {\nif(uHn>.5){float sx=vBw.x*uCS.x-vBw.z*uCS.y,sz=vBw.x*uCS.y+vBw.z*uCS.x-uY.x-uY.y*(vBw.x*uCS.x-vBw.z*uCS.y);if(abs(sx)<132.&&sz>0.){float hw=texture2D(uHT,vec2((sx+135.)/270.,.5)).r*16.;if(sz<hw+.15)discard;}}');};
 berg.material.customProgramCacheKey=()=>'bergHull';}
function bergFade(a){const m=berg.material;if(!m)return;m.opacity=a;m.transparent=a<.999;}
function bergFadeStep(dt){if(!S.gavea)return;const u=berg.userData,tg=S.berg?1:0;if(u.fa===undefined)u.fa=tg;if(u.fa===tg)return;
 u.fa=tg>u.fa?Math.min(1,u.fa+dt/.75):Math.max(0,u.fa-dt/.75);const e=u.fa*u.fa*(3-2*u.fa);bergFade(e);berg.visible=S.berg||u.fa>.001;}
/* iceberg visto da gávea: escurece junto com o céu */
function bergNoite(){const k=S.gavea?S.nf:0;berg.material.color.setScalar(1-.73*k);berg.material.emissiveIntensity=1-.7*k;}
/* peças repetidas com cor própria não podem dividir o material do blueprint com as sem cor: a three r128 não troca o programa entre elas e o quadro inteiro para de ser desenhado */
const bpCorM=new Map();function bpCor(m,x){if(!m.isInstancedMesh||!m.instanceColor)return x;let c=bpCorM.get(x);if(!c){c=x.clone();c.clippingPlanes=x.clippingPlanes;bpCorM.set(x,c);}return c;}
function applyLook(){const bp=S.bp,conv=S.mode==='conveses';S.closed=GL&&!bp&&!S.cut&&!S.ghost&&!conv&&!S.walk&&S.exT===0&&S.ex<.02&&S.tab!=='flood';if(bp&&GL&&!bpLines)bpPrep();if(bp&&!edgesBuilt)buildEdges();
 meshes.forEach(m=>{const it=m.userData.it,hi=!S.pick&&S.sel.indexOf(m.userData.pid)>=0,k=(it.clip?'c':'n')+(hi?'h':''),r=m.userData.real;
  m.material=(bp&&!m.userData.keep&&it.layer!=='zone')?(m.isSkinnedMesh?(m.userData.bpSk||(m.userData.bpSk=(()=>{const c=new T.MeshBasicMaterial({color:0xbfe4ff,wireframe:true,transparent:true,opacity:.55,skinning:true,depthWrite:false});return c;})())):bpCor(m,(m.userData.noEdge&&!hi)?(m.userData.bpMat||BPS[it.clip?'c':'n']):BPF[k])):r;if(m.userData.edge){m.userData.edge.visible=bp;m.userData.edge.material=BPL[k];}
  const gh=(S.ghost||conv)&&it.shell&&!bp&&!(conv&&it.deck===S.deck);
  (Array.isArray(r)?r:[r]).forEach(mm=>{if(m.userData.keep)return;if(mm.userData.o0===undefined)mm.userData.o0=[mm.transparent,mm.opacity,mm.depthWrite,mm.emissive?mm.emissive.getHex():0,mm.emissiveIntensity];const o=mm.userData.o0;
   if(gh){mm.transparent=true;mm.opacity=.03;mm.depthWrite=false;}else{mm.transparent=o[0];mm.opacity=o[1];mm.depthWrite=o[2];}
   if(mm.emissiveMap||(mm.userData&&mm.userData.win)){}
   else if(mm.emissive){mm.emissive.setHex(o[3]);mm.emissiveIntensity=o[4];}});});
 xr.forEach(m=>{const r=m.userData.real;r.opacity=(S.ghost&&!bp&&!S.walk)?.35:1;r.depthWrite=!(S.ghost&&!bp&&!S.walk);});
 
 {const hi=S.sel.indexOf('tanques')>=0;TQF.o.forEach((m,k)=>{m.visible=bp;m.material.opacity=hi?(k?.5:.26):k?.42:.2;m.material.depthTest=!hi;m.renderOrder=hi?5:0;const l=TQF.l[k];l.material.depthTest=!hi;l.material.color.setHex(hi?0x0a2a55:k?0x9ff6ff:0xffc27a);l.material.opacity=hi?1:.75;l.renderOrder=hi?6:0;});}lineObjs.forEach(l=>{if(l.userData.bpOnly){l.visible=bp;return;}l.material.color.setHex(bp?0x9bd8ff:l.userData.rc);l.material.opacity=((S.ghost||conv)&&l.userData.it.shell&&!bp)?.08:.8;});
 items.forEach(it=>{let v=true;if(it.layer==='zone')v=conv&&it.deck===S.deck;else if(it.layer==='flood')v=S.tab==='flood';else if(conv)v=it.deck===S.deck||it.id==='casco'||(S.deck==='T'&&it.layer==='maq');else if(S.ghost&&!bp&&it.shell&&(S.walk||it.id!=='casco'))v=false;else if(S.closed&&it.inner)v=false;if(bp&&GL&&(it.id==='cavername'||it.id==='camarotes'))v=false;it.o.visible=v;});
 /* a pé pelos conveses vale só o piso do modelo. Os pisos e divisórias do museu servem aos cortes: ficam na altura da planta, até 1 m acima do convés real, e cortavam portas e janelas ao meio */
 if(S.walk==='ponte')items.forEach(it=>{if(it.inner)it.o.visible=false;});
 const inS=!!S.visit;root.visible=!inS;setsG.visible=inS;vlAplica();
 sea.visible=!bp&&!S.ghost&&!conv&&S.exT===0&&!inS&&!S.dry;grid.visible=bp&&!inS;dimL.visible=bp&&S.exT===0&&!inS;if(!S.gavea){berg.userData.fa=S.berg?1:0;bergFade(1);}berg.visible=S.gavea&&(S.berg||(berg.userData.fa||0)>.001);bergNoite();
 const app=$('#app');app.classList.toggle('bp',bp&&!inS);app.classList.toggle('night',S.night&&!bp&&!inS);app.classList.toggle('in',inS);$('#bBP').classList.toggle('on',bp);$('#bNight').classList.toggle('on',S.night);
 sky.visible=sea.visible;shdSet();
 clipSet();
 {const bpm=S.mode==='blueprint'&&bp;$('#cutbar').classList.toggle('show',(S.cut||bpm)&&!inS);$('#cutbar').classList.toggle('bpm',bpm);$('#cut').style.display=S.cut?'':'none';}$('#deckbar').classList.toggle('show',conv&&!inS);
 $$('#cutbar [data-ax]').forEach(b=>b.classList.toggle('on',S.cut?b.dataset.ax===S.ax:b.dataset.ax==='none'));$$('#deckbar .chip').forEach(b=>b.classList.toggle('on',b.dataset.d===S.deck));
 $$('.lbl').forEach(b=>b.classList.toggle('on',S.sel.indexOf(b.dataset.id)>=0));
 sbPede();syncWalkButtons();
 {const on=S.fp&&!S.gavea&&!S.lad;if(!on&&!S.swap&&window.__joyEnd)window.__joyEnd();$('#dpad').classList.toggle('show',on);if(on)kbHint();else if(kbHint.d&&!S.swap)kbHint.end(false);}
 
 const w=$('#where');if(inS){/* só o nome do ambiente e a natureza do cenário; as ações são intuitivas (tutorial inicial e Sobre explicam o resto) */w.innerHTML=SETS[S.visit].n+'<small>Reconstrução visual</small>';w.classList.add('show');}
 else if(S.lad&&!S.walk){w.innerHTML='Escada do mastro de proa';w.classList.add('show');}
 else if(S.gavea){w.innerHTML='Gávea do mastro de proa';w.classList.add('show');}
 else if(S.walk){S.where=S.walk==='ponte'?navZone(F.p.x,F.p.y,F.p.z):null;w.innerHTML=(S.walk==='ponte'?S.where:S.walk==='maquinas'?'Casa de máquinas':(typeof calZone==='function'?calZone():'Salas de caldeiras'));w.classList.add('show');}else w.classList.remove('show');
 if(kelvinHere())kelvinButton(w);
 if(S.fp){/* ao ar livre a vista alcança centenas de metros: plano próximo um pouco mais longe, para sobrar precisão de profundidade */cam.near=S.pianoLock&&PNO.corte?PNO.corte:S.walk==='ponte'&&!S.visit?.12:.07;cam.updateProjectionMatrix();}if(S.tab==='sink'&&sk.bow)sinkApply();}

/* ================= CÂMERA ================= */
const C={t:V(45,24,0),th:1.27,ph:1.47,r:400};let tween=null;
function hTan(){return Math.tan(cam.fov*PI/360)*Math.min(cam.aspect,1.9);}
function rFor(span){return Math.max(span*.5/hTan(),span*.9);}
function fly(o,ms){zoomCancel();tween={f:{t:C.t.clone(),th:C.th,ph:C.ph,r:C.r},to:{t:o.t||C.t.clone(),th:o.th===undefined?C.th:o.th,ph:o.ph===undefined?C.ph:o.ph,r:o.r||C.r},k:0,ms:ms||900};
 let d=tween.to.th-tween.f.th;while(d>PI)d-=2*PI;while(d<-PI)d+=2*PI;tween.to.th=tween.f.th+d;}
/* dentro dos ambientes (caminhada), a roda e a pinça mudam a lente: aproxima objetos sem precisar andar até eles */
F.fovT=40;F.fov=40;function fpZoom(k){F.fovT=Math.max(9,Math.min(S.strLock?90:S.gavea?62:116,F.fovT*k));}
function camUpdate(dt){
 if(S.pvOk&&V360.on)F.fovT=V360.fov;
 {const tf=S.fp?F.fovT:40;F.fov+=(tf-F.fov)*(1-Math.exp(-Math.min(dt,.1)*8));if(Math.abs(cam.fov-F.fov)>.005){cam.fov=F.fov;cam.updateProjectionMatrix();}}

 if(S.fp){const ne=navEye(dt);if(F.ys===undefined||Math.abs(F.p.y-F.ys)>1.6||(!S.visit&&S.walk!=='ponte'))F.ys=F.p.y;else F.ys+=(F.p.y-F.ys)*Math.min(1,dt*12);const ey=F.ys+tqSway();cam.position.set(F.p.x+ne.x,ey+(F.eye||1.62),F.p.z+ne.z);const cp=Math.cos(F.pitch),tg=V(F.p.x+ne.x-Math.sin(F.yaw)*cp,ey+(F.eye||1.62)+Math.sin(F.pitch),F.p.z+ne.z-Math.cos(F.yaw)*cp);if(!S.visit){root.updateMatrixWorld(true);cam.position.applyMatrix4(root.matrixWorld);tg.applyMatrix4(root.matrixWorld);}cam.lookAt(tg);ngCam();bikCam();sqhCam();lunCam();pnoCam(dt);return;}
 if(tween){zoomCancel();tween.k=Math.min(1,tween.k+dt*1000/tween.ms);const e=tween.k<.5?2*tween.k*tween.k:1-Math.pow(-2*tween.k+2,2)/2,f=tween.f,o=tween.to;C.t.lerpVectors(f.t,o.t,e);C.th=f.th+(o.th-f.th)*e;C.ph=f.ph+(o.ph-f.ph)*e;C.r=f.r+(o.r-f.r)*e;if(tween.k>=1)tween=null;}
 else zoomStep(dt);const sp=Math.sin(C.ph);cam.position.set(C.t.x+C.r*sp*Math.sin(C.th),C.t.y+C.r*Math.cos(C.ph),C.t.z+C.r*sp*Math.cos(C.th));cam.lookAt(C.t);if(S.closed||S.tab==='sink'){if(camPush(cam.position)){cam.lookAt(C.t);/* encostou no casco: não acumula mais aproximação, para o afastamento responder na hora */if(ZM.lr<0){ZM.lr=0;const dd=cam.position.distanceTo(C.t);if(dd>.3&&dd<C.r)C.r=dd;}}}if(S.tab==='sink'&&sk.t>=161.5){const fl=BED+bedH(cam.position.x,cam.position.z)+3;if(cam.position.y<fl){cam.position.y=fl;cam.lookAt(C.t);}}let nr=Math.max(.5,Math.min(30,C.r*.03));if(S.closed){cq.copy(cam.position);root.worldToLocal(cq);nr=Math.min(nr,Math.max(.12,hullGap(cq.x,cq.y,Math.abs(cq.z))*.5));}if(S.tab==='sink'&&sk.t>=161.5)nr=Math.max(.5,Math.min(nr,(cam.position.y-BED-bedH(cam.position.x,cam.position.z))*.45));if(Math.abs(cam.near-nr)>nr*.15){cam.near=nr;cam.updateProjectionMatrix();}}
const cq=new T.Vector3(),CM=.45;/* altura do topo do casco: 24,5 m no meio; na proa acompanha a subida do castelo e da borda-falsa */function hullTop(x){return x>95?24.7+.00165*(x-95)*(x-95)+.5:24.5;}
/* meia-boca de fora do casco: hb é a face interna (0,5 m para dentro, para as salas); com ela a câmera parava dentro do chapeamento e via o interior.
   Medido no modelo: chapeamento, cintas e bordas ficam até 1,2 m para fora dela */
function hullW(x,y){return hb(x,Math.max(1.2,Math.min(21.5,y)))+1.2;}
/* distância aproximada da câmera ao casco e às casas: o plano de corte próximo nunca passa dela (antes ele fatiava o costado e mostrava o interior) */
function hullGap(x,y,az){const f=(a,b,c)=>Math.hypot(Math.max(0,a),Math.max(0,b),Math.max(0,c));return Math.min(f(az-hullW(x,y),y-hullTop(x),Math.abs(x)-135),f(az-15.2,y-34.5,Math.abs(x)-81));}
function inHull(x,y,az){if(x<-137||x>137||y<-2.5)return false;if(y<hullTop(x))return az<hullW(x,y)+CM;return Math.abs(x)<82&&y<36&&az<16.5;}
/* menor deslocamento para fora do casco (lateral, para cima, para baixo, à vante/à ré) num referencial local */
function hullOut(L){const x=L.x,y=L.y,az=Math.abs(L.z),sg=L.z<0?-1:1;if(!inHull(x,y,az))return false;let best=null,bd=1e9;const tr=(d,f)=>{if(d<bd){bd=d;best=f;}};
 if(y<hullTop(x)){const HT_=hullTop(x),lim=hullW(x,y)+CM;tr(lim-az,()=>{L.z=sg*(lim+.02);});tr(HT_+CM-y,()=>{if(!(Math.abs(x)<82&&az<16.5))L.y=HT_+CM;else L.y=36.02;});tr(y+2.5+.02,()=>{L.y=-2.52;});}
 else{tr(16.5-az,()=>{L.z=sg*16.52;});tr(36-y,()=>{L.y=36.02;});tr(82-Math.abs(x),()=>{L.x=Math.sign(x||1)*82.02;});}
 tr(137-Math.abs(x),()=>{L.x=Math.sign(x||1)*137.02;});best();return true;}
function poseL(w,P,o){const dx=w.x-P.x,dy=w.y-P.y,dz=w.z-(P.z||0),ry=P.ry||0,rx=P.rx||0,c=Math.cos(ry),s=Math.sin(ry),x1=dx*c-dz*s,z1=dx*s+dz*c,cr=Math.cos(rx),sr=Math.sin(rx),y2=dy*cr+z1*sr,z2=-dy*sr+z1*cr,ca=Math.cos(P.a),sa=Math.sin(P.a);o.set(x1*ca+y2*sa,(-x1*sa+y2*ca)/(P.sy||1),z2);return o;}
function poseW(L,P,w){const ry=P.ry||0,rx=P.rx||0,c=Math.cos(ry),s=Math.sin(ry),ca=Math.cos(P.a),sa=Math.sin(P.a),cr=Math.cos(rx),sr=Math.sin(rx),ly=L.y*(P.sy||1),x1=L.x*ca-ly*sa,dy=L.x*sa+ly*ca,y1=dy*cr-L.z*sr,z1=dy*sr+L.z*cr;w.set(x1*c+z1*s+P.x,y1+P.y,-x1*s+z1*c+(P.z||0));return w;}
const _cl=new T.Vector3();
function camPush(w){let moved=false;
 if(S.tab==='sink'&&sk.bow){const brk=sk.t>=SPL,hs=brk?[[sk.bow,1],[sk.st,-1]]:[[sk.bow,0]];hs.forEach(q=>{poseL(w,q[0],_cl);if(q[1]>0&&_cl.x<XS-1)return;if(q[1]<0&&_cl.x>XS+1)return;if(hullOut(_cl)){poseW(_cl,q[0],w);moved=true;}});}
 else if(S.closed){root.updateMatrixWorld();cq.copy(w);root.worldToLocal(cq);if(hullOut(cq)){root.localToWorld(cq);w.copy(cq);moved=true;}}
 if(berg.visible&&bergOut(w))moved=true;return moved;}
/* iceberg: tabela polar (48 direções × 24 alturas) do raio do modelo, medida nos vértices; a câmera é empurrada para fora do formato real */
const _bl=new T.Vector3();
function bergOut(w){const C2=berg.userData.col;if(!C2)return false;const s=berg.scale.x,m=.5/s;_bl.copy(w).sub(berg.position).applyAxisAngle(V(0,1,0),-berg.rotation.y).multiplyScalar(1/s);
 const y=_bl.y;if(y<C2.y0||y>C2.y1+m)return false;const r=Math.hypot(_bl.x,_bl.z),a=Math.atan2(_bl.z,_bl.x),ia=((a/6.2832+.5)*48|0)%48,R=(yy)=>{const k=Math.max(0,Math.min(23,(yy-C2.y0)/(C2.y1-C2.y0)*24|0));return C2.R[ia*24+k];};
 const Rl=R(y)+m;if(r>=Rl)return false;let up=1e9;for(let k=0;k<=24;k++){const yy=C2.y0+(C2.y1-C2.y0)*k/24;if(yy<y)continue;if(k===24||r>=C2.R[ia*24+k]+m){up=yy-y+m;break;}}
 if(up<Rl-r)_bl.y=y+up;else{const f=Rl/Math.max(r,1e-4);if(r<1e-4){_bl.x=Rl;}else{_bl.x*=f;_bl.z*=f;}}
 w.copy(_bl.multiplyScalar(s).applyAxisAngle(V(0,1,0),berg.rotation.y).add(berg.position));return true;}
function inPose(w,P,h){const dx=w.x-P.x,dy=w.y-P.y,ry=P.ry||0,c=Math.cos(ry),s=Math.sin(ry),x1=dx*c-w.z*s,z1=dx*s+w.z*c,ca=Math.cos(P.a),sa=Math.sin(P.a),lx=x1*ca+dy*sa,ly=(-x1*sa+dy*ca)/(P.sy||1);if(h>0&&lx<XS-1)return false;if(h<0&&lx>XS+1)return false;return inHull(lx,ly,Math.abs(z1));}
function inShip(w){if(S.tab==='sink'&&sk.bow){const brk=sk.t>=SPL;return inPose(w,sk.bow,brk?1:0)||(brk&&inPose(w,sk.st,-1));}cq.copy(w);root.worldToLocal(cq);return inHull(cq.x,cq.y,Math.abs(cq.z));}
const cpN=new T.Vector3(),cpP=new T.Vector3();
function clipSet(){if(!S.cut||S.visit||S.tab==='sink'){clip.normal.set(0,0,-1);clip.constant=1e4;return;}const a=S.ax,c=a==='z'?(S.cutV-50)*.29:a==='x'?(S.cutV-50)*2.7:S.cutV/100*56;cpN.set(a==='x'?-1:0,a==='y'?-1:0,a==='z'?-1:0);cpP.set(a==='x'?c:0,a==='y'?c:0,a==='z'?c:0);root.updateMatrixWorld(true);cpN.transformDirection(root.matrixWorld);cpP.applyMatrix4(root.matrixWorld);clip.setFromNormalAndCoplanarPoint(cpN,cpP);}
function preset(m){const full=rFor(225);
 if(m==='blueprint')return{t:V(0,15,0),th:root.rotation.y,ph:1.5,r:rFor(318)};
 if(m==='corte')return S.ax==='y'?{t:V(0,16,0),th:.6,ph:.75,r:rFor(290)}:S.ax==='z'?{t:V(0,12,0),th:.25,ph:1.3,r:rFor(290)}:{t:V(0,14,0),th:1.25,ph:1.25,r:rFor(90)};
 if(m==='explodido')return{t:V(0,16,0),th:.75,ph:1.2,r:full*1.35};
 if(m==='conveses')return cam.aspect<1?{t:V(0,DY[S.deck],0),th:-PI/2,ph:.42,r:300/Math.tan(cam.fov*PI/360)*.5}:{t:V(0,DY[S.deck],0),th:.001,ph:.5,r:rFor(240)*.92};
 if(m==='maq')return{t:V(-52,6,2),th:.5,ph:1.1,r:rFor(60)};
 if(m==='cald')return{t:V(12,6,2),th:.45,ph:1.05,r:rFor(80)};
 return{t:V(45,24,0),th:1.27,ph:1.47,r:Math.max(185,rFor(105))};}
let walkRequest=0;
function leave(){if(S.mq)mqFecha();S.aqui=null;walkRequest++;pzAguas();F.sit=null;F.eye=1.62;if(S.lad){S.lad=null;S.nestOpen=false;}F.followLadder=false;if(KELVIN.dialog?.open){KELVIN.vista=null;KELVIN.dialog.close();}if(S.pianoLock)pianoExit(true,true);if(S.strLock)strExit(true,true);if(S.desLock)duLarga();S.visit=null;S.fp=false;S.walk=null;S.gavea=false;morseStop();}
function setMode(m,noFly){S.mqR=0;if(S.tab==='sink'||S.tab==='flood'||S.tab==='gavea')closeSheet();leave();S.dry=false;S.pick=null;S.mode=m;S.bp=m==='blueprint';S.cut=m==='corte';S.exT=m==='explodido'?1:0;S.ghost=m==='maq'||m==='cald';S.labels=m!=='navio';
 $$('#modes button').forEach(b=>b.classList.toggle('on',b.dataset.m===m));applyLook();if(!noFly)fly(preset(m));if(m==='conveses'&&!MQ.ab){if(cam.aspect>=1&&S.tab!=='ficha')openTab('deck');else if(cam.aspect<1&&S.tab&&S.tab!=='ficha')closeSheet();}else if(S.tab==='deck')closeSheet();}
/* junta, num só objeto por material, as peças fixas de um cenário (menos chamadas de desenho). Ficam de fora peças clicáveis,
   animadas, portas, luminárias, transparentes, instanciadas e tudo o que o cenário guarda em userData. */
function mergeStatic(g){const keep=new Set();Object.values(g.userData).forEach(v=>{(Array.isArray(v)?v:[v]).forEach(o=>{if(o&&o.isObject3D)keep.add(o);else if(o&&o.o&&o.o.isObject3D)keep.add(o.o);});});
 const by=new Map();g.children.forEach(o=>{if(!o.isMesh||o.isInstancedMesh||keep.has(o)||LAMPS.indexOf(o)>=0||Object.keys(o.userData).length||o.children.length)return;const m=o.material,ge=o.geometry;
  if(Array.isArray(m)||m.transparent||!ge.attributes.position||!ge.attributes.normal)return;const k=m.uuid+(ge.attributes.uv?'u':'')+(ge.index?'i':'')+(ge.attributes.color?'c':'');(by.get(k)||by.set(k,[]).get(k)).push(o);});
 let n0=0,n1=0;by.forEach(list=>{if(list.length<3)return;const uv=!!list[0].geometry.attributes.uv,vc=!!list[0].geometry.attributes.color;let nv=0,ni=0;list.forEach(o=>{const ge=o.geometry;nv+=ge.attributes.position.count;ni+=ge.index?ge.index.count:ge.attributes.position.count;});
  const P=new Float32Array(nv*3),N=new Float32Array(nv*3),U=uv?new Float32Array(nv*2):null,K=vc?new Float32Array(nv*3):null,X=list.some(o=>o.geometry.attributes.mtr)?new Float32Array(nv*4):null,I=new Uint32Array(ni),v=new T.Vector3(),nm=new T.Matrix3();let ov=0,oi=0;const src=[];
  list.forEach(o=>{o.updateMatrix();if(o.geometry.name)src.push({o,v:ov,n:o.geometry.attributes.position.count});nm.getNormalMatrix(o.matrix);const ge=o.geometry,p=ge.attributes.position,q=ge.attributes.normal,u=ge.attributes.uv;
   for(let i=0;i<p.count;i++){v.fromBufferAttribute(p,i).applyMatrix4(o.matrix);P.set([v.x,v.y,v.z],(ov+i)*3);v.fromBufferAttribute(q,i).applyMatrix3(nm).normalize();N.set([v.x,v.y,v.z],(ov+i)*3);if(U)U.set([u.getX(i),u.getY(i)],(ov+i)*2);}
   if(X&&ge.attributes.mtr)X.set(ge.attributes.mtr.array.subarray(0,p.count*4),ov*4);if(K)K.set(ge.attributes.color.array.subarray(0,p.count*3),ov*3);if(ge.index)for(let i=0;i<ge.index.count;i++)I[oi++]=ge.index.getX(i)+ov;else for(let i=0;i<p.count;i++)I[oi++]=i+ov;ov+=p.count;g.remove(o);n0++;});
  const mg=new T.BufferGeometry();mg.setAttribute('position',new T.BufferAttribute(P,3));mg.setAttribute('normal',new T.BufferAttribute(N,3));if(U)mg.setAttribute('uv',new T.BufferAttribute(U,2));if(K)mg.setAttribute('color',new T.BufferAttribute(K,3));if(X)mg.setAttribute('mtr',new T.BufferAttribute(X,4));mg.setIndex(new T.BufferAttribute(I,1));mg.computeBoundingSphere();
  const mm=new T.Mesh(mg,list[0].material);mm.castShadow=list[0].castShadow;mm.receiveShadow=list[0].receiveShadow;if(src.length)mm.userData.src=src;g.add(mm);n1++;});return [n0,n1];}
/* Visitas individuais: reutiliza os modelos originais, mas separa a geometria antes da fusão. */
const CLASS_ROOM={cabines:{z:[0,7,12.5],sp:[[1.6,0,0,PI/2],[.65,0,7,PI/2],[.62,0,13.1,.89]]},jantar:{z:[0,13,24],sp:[[5.5,0,0,PI/2],[5,0,13,PI/2],[5,0,24,PI/2]]}};
function classBase(id){return id&&id.replace(/_(?:1|2|3|compare)$/,'');}
function classNumber(id,focus,from){const item=P[focus];if(item&&[1,2,3].includes(item.cls))return item.cls;const m=String(focus||'').match(/(?:cab|jan)([123])$/)||String(focus||'').match(/(?:cab[A-Z]|jan)([123])$/);if(m)return +m[1];if(['biblioteca','escada2','corr2','escAr2','fumar2'].includes(from))return 2;if(['geral3','fumar3','tripulacao','esc3','travE','travF','corr3','corr3v','corr3f','corr3g','aberto3','esc3F','esc3P'].includes(from))return 3;const f=String(from||'').match(/_([123])$/);return f?+f[1]:1;}
function classRoom(id,focus,from){return CLASS_ROOM[id]?id+'_'+classNumber(id,focus,from):id;}
Object.keys(CLASS_ROOM).forEach((id,bi)=>{const base=SETS[id],cfg=CLASS_ROOM[id];for(let k=0;k<3;k++){const key=id+'_'+(k+1),z=cfg.z[k];SETS[key]={n:(id==='cabines'?'Cabine':'Salão de jantar')+' da '+(k+1)+'ª classe',ph:base.ph,c:[0,1.2,z],r:id==='cabines'?7:17,spawn:cfg.sp[k],surf:[base.surf[k]],O:V(700+bi*500+k*140,-1400,0),build(g){
 const temp=G(),old=base.doors,l0=LAMPS.length;let doors;try{base.doors=[];base.build(temp);doors=base.doors.slice();}finally{base.doors=old;}
 temp.updateMatrixWorld(true);const b=new T.Box3(),v=new T.Vector3(),mat=new T.Matrix4();const groupFor=o=>{let p;if(o.isInstancedMesh){v.set(0,0,0);const sum=new T.Vector3();for(let j=0;j<o.count;j++){o.getMatrixAt(j,mat);sum.add(v.setFromMatrixPosition(mat));}p=sum.divideScalar(Math.max(1,o.count)).applyMatrix4(o.matrixWorld).z;}else{b.setFromObject(o);p=b.isEmpty()?o.getWorldPosition(v).z:b.getCenter(v).z;}return cfg.z.reduce((best,q,j)=>Math.abs(q-p)<Math.abs(cfg.z[best]-p)?j:best,0);};
 const keep=new Set(temp.children.filter(o=>groupFor(o)===k));temp.children.slice().forEach(o=>{if(keep.has(o))g.add(o);});for(let j=LAMPS.length-1;j>=l0;j--){let o=LAMPS[j];while(o.parent&&o.parent!==g&&o.parent!==temp)o=o.parent;if(o.parent!==g)LAMPS.splice(j,1);}
 if(id==='cabines'||k!==0){const dims=id==='cabines'?[[5,2.6,4.2],[3,2.4,2.6],[2.8,2.3,2.2]]:[[14,3.1,10],[12,2.8,8],[12,2.5,8]],d=dims[k],roof=new T.Mesh(new T.PlaneGeometry(d[0],d[2]),new T.MeshStandardMaterial({color:0xf2eee2,roughness:.85,emissive:0xfff0d8,emissiveIntensity:id==='jantar'?.26:.1}));roof.rotation.x=PI/2;roof.position.set(0,d[1],z);g.add(roof);}
 this.doors=doors.filter(d=>cfg.z.reduce((best,q,j)=>Math.abs(q-d.p[2])<Math.abs(cfg.z[best]-d.p[2])?j:best,0)===k);
 }};}});
/* toda montagem de sala termina abrindo no rodapé os vãos de todas as portas, inclusive nas salas remontadas dentro do navio */
Object.values(SETS).forEach(s=>{if(!s.build)return;const b=s.build;s.build=g=>{b.call(s,g);rfTrimFim(g);};});
function buildSet(id){const s=SETS[id];if(s.g)return s;const g=G(),cmp=!!CLASS_ROOM[id];g.position.copy(s.O);/* as salas-base só aparecem na comparação lado a lado, vista de cima: portas fechadas rentes à parede (sem o fundo escuro atrás do vão) e sem forro */if(cmp)DOOR_PLAIN=true;try{s.build(g);}finally{DOOR_PLAIN=false;}if(cmp)g.children.slice().forEach(o=>{if(o.isMesh&&o.geometry.type==='PlaneGeometry'&&Math.abs(o.rotation.x-PI/2)<.01&&o.position.y>1.9)g.remove(o);});lampFit(g,id);const hadDT=!!g.userData.dtF;dtSombras(g);tqBlocks(id,s,g);sitScan(g);if(!cmp){try{curCabCeil(g,id,s.surf);curShade(g,s.surf,{hadDT,native:id==='aberto3'});}catch(e){console.warn('Curadoria visual: '+id,e);}}s.merged=mergeStatic(g);setsG.add(g);s.g=g;s.meshes=[];g.traverse(o=>{if(o.isMesh)s.meshes.push(o);});return s;}
function visit(id,focus){const id0=id,explicit=/_compare$/.test(id);/* aberta pelo menu, a cabine não guarda o corredor de uma visita anterior */if(!S.swap){S.cabFrom=null;S.cabB=null;}id=explicit?classBase(id):classRoom(id,focus,S.visit||S.walk);if(SETS[id].ship){const sp=WALK.ponte&&WALK.ponte.spots||{};walk(sp[focus]?'ponte:'+focus:sp[id]?'ponte:'+id:'ponte');return;}waitArm(()=>visit(id0,focus),exitAll);let s;try{s=buildSet(id);}catch(e){console.error(e);waitFail(()=>visit(id0,focus),exitAll);return;}leave();if(S.tab==='deck'||S.tab==='flood'||S.tab==='sink'||(window.innerWidth<900&&S.tab&&S.tab!=='ficha'&&!focus))closeSheet();S.visit=id;S.bp=false;S.cut=false;if(S.ex||S.exT)exSet(0);Object.keys(SETS).forEach(k=>{if(SETS[k].g)SETS[k].g.visible=k===id;});dkZera(SETS[id].doors);if(SETS[id].spB)SETS[id].spawn=SETS[id].spB[focus]||SETS[id].spB._;rmSet(SETS[id]);applyLook();
 /* uma zona da planta (aberta pela busca) tem coordenadas do navio, não da sala: nesse caso enquadra a sala inteira */
 const fk=focus&&P[focus]&&P[focus].g!=='z'?focus:null;const c=fk?V(P[fk].a[0],P[fk].a[1],P[fk].a[2]):V(s.c[0],s.c[1],s.c[2]);zoomCancel();C.t.copy(s.O).add(c);C.r=fk?Math.max(6,rFor(5)):Math.max(s.r,rFor(s.r)*.8);C.th=focus==='cab2'||focus==='cab3'||focus==='cab1'?1.57:.9;C.ph=1.0;tween=null;if(!explicit)startFP();}
/* campo de visão em primeira pessoa pela proporção da tela: busca um ângulo horizontal confortável (interiores ~92°, conveses ~84°)
   sem passar de 80° na vertical (evita efeito olho de peixe no celular em pé) */
/* cômodos pequenos (cabines, rádio, suíte, comandante, oficial) usam uma lente mais aberta, para caberem mais na tela em pé do celular */
function smallHere(){return !!(S.visit?/^(cabines_[123]|suite([qb][12])?|camA[13])$/.test(S.visit):0);}
/* salas e corredor da região de comando: a mesma lente das outras salas, sem grande-angular */
function cmdIn(){return S.walk==='ponte'&&!S.visit&&!S.gavea&&!S.lad&&/^(Estação Marconi|Corredor dos oficiais|Sala de cartas|Sala de navegação|Aposentos do comandante|Casa do leme)$/.test(navZone(F.p.x,F.p.y,F.p.z));}
function fpFov(k){const sm=smallHere();const cm=cmdIn();if(cm)k='deck';if(tightHere())k='tight';if(sm){const c3=S.visit==='cabines_3',q=S.visit&&SETS[S.visit].surf[0],big=!q||(q[1]-q[0])*(q[3]-q[2])>9,A=Math.max(.3,cam.aspect||1),v=2*Math.atan(Math.tan((c3?120:big?112:118)*PI/360)/A)*180/PI;return Math.max(c3?79:big?72:80,Math.min(c3?(A>.75?96:107):big?102:112,v));}const a=Math.max(.3,cam.aspect||1),hz=(k==='tight'?106:cm?80:k==='deck'?84:92)*PI/360,v=2*Math.atan(Math.tan(hz)/a)*180/PI;return Math.max(k==='tight'?70:k==='deck'?50:58,Math.min(k==='tight'?100:cm&&k==='deck'?76:k==='deck'?80:84,v));}
function startFP(from){S.lastArrivalDoor=null;F.sit=null;F.eye=1.62;F.fovT=fpFov('in');if(window.innerWidth<900&&S.tab&&S.tab!=='lift')closeSheet();if(S.visit){const s=SETS[S.visit],sp=s.spawn,ex=from&&s.doors?s.doors.filter(q=>q.t===from):[],ds=ex.length?ex:from&&s.doors?(/^cabines_/.test(S.visit)?s.doors:s.doors.filter(q=>q.t===classBase(from))):[],d=ds[S.dm||0]||ds[0];S.lastArrivalDoor=d||null;
 if(d){let x=d.p[0]+d.n[0]*1.3,z=d.p[2]+d.n[1]*1.3;if(/_(1|2|3)$/.test(S.visit)){const a=s.surf[0];x=Math.max(a[0]+.03,Math.min(a[1]-.03,x));z=Math.max(a[2]+.03,Math.min(a[3]-.03,z));}F.p.set(s.O.x+x,s.O.y+d.p[1],s.O.z+z);F.yaw=Math.atan2(-d.n[0],-d.n[1]);/* porta lateral de corredor estreito: chega olhando ao longo dele, não para a parede em frente */if(/^(corr|tripulacao|escEF)/.test(S.visit)&&Math.abs(d.n[1])>.7)F.yaw=x>0?PI/2:-PI/2;pzPouso(s,d);pLock=true;}else{F.p.set(s.O.x+sp[0],s.O.y+sp[1],s.O.z+sp[2]);F.yaw=sp[3];}F.pitch=0;F.ys=undefined;S.fp=true;applyLook();if(S.visit==='cabines_3')F.fov=F.fovT-20;}}
/* espera de transição (visitas, caminhadas, instrumentos): a última cena fica na tela; se o novo ambiente demorar mais de 200 ms,
   surge o véu com o timão. O CSS anima o véu e o timão no compositor do navegador, que segue girando enquanto o primeiro quadro
   do destino é montado (compilação de materiais). WAIT.hold segura a renderização por dois quadros, para o véu entrar na tela
   antes da etapa pesada; ele sai quando o primeiro quadro do destino já foi desenhado. Uma transição nova substitui a anterior. */
const WAIT={tok:0,hold:0,need:0,frame:0,t:0,retry:null,back:null};
function waitArm(retry,back){const w=$('#wait');if(!w)return;const tok=++WAIT.tok;clearTimeout(WAIT.t);w.classList.remove('out','err');w.classList.toggle('porta',!!(S.visit||S.walk));void w.offsetWidth;w.classList.add('arm');
 WAIT.hold=2;WAIT.holdT=performance.now()+170;WAIT.need=WAIT.frame+2;WAIT.retry=retry||null;WAIT.back=back||null;WAIT.late=0;
 /* prazo de segurança de 20 s, contado só com a página visível: em segundo plano o navegador não desenha quadros */
 let left=20;const tick=()=>{if(tok!==WAIT.tok||!w.classList.contains('arm'))return;if(!document.hidden)left--;if(left>0){WAIT.t=setTimeout(tick,1000);return;}waitFail(WAIT.retry,WAIT.back,null,true);};WAIT.t=setTimeout(tick,1000);}
function waitDone(){const w=$('#wait');if(!w||!w.classList.contains('arm'))return;clearTimeout(WAIT.t);const o=+getComputedStyle(w).opacity||0;w.classList.remove('arm');
 if(o>.02&&!musicReduced()){w.style.setProperty('--o',o.toFixed(3));w.classList.add('out');WAIT.t=setTimeout(()=>w.classList.remove('out'),260);}}
/* falha: o véu fica, com “Tentar de novo” e “Voltar” */
function waitFail(retry,back,msg,late){const w=$('#wait');if(!w)return;++WAIT.tok;clearTimeout(WAIT.t);WAIT.hold=0;WAIT.holdT=0;WAIT.late=late?1:0;if(!late)WAIT.need=0;WAIT.retry=retry||null;WAIT.back=back||null;const t=msg||'Este ambiente não abriu.';
 w.querySelector('.wErr p').textContent=window.TitanicI18n?.tr(t)||t;w.querySelector('[data-w="retry"]').hidden=!retry;w.classList.remove('arm','out');w.classList.add('err');w.setAttribute('aria-hidden','false');
 setTimeout(()=>w.querySelector(retry?'[data-w="retry"]':'[data-w="back"]')?.focus({preventScroll:true}),30);}
function waitFrame(){WAIT.frame++;if(WAIT.need&&WAIT.frame>=WAIT.need){WAIT.need=0;const w=$('#wait');
 /* o prazo venceu, mas o ambiente acabou abrindo: o aviso sai sozinho */
 if(WAIT.late&&w&&w.classList.contains('err')){WAIT.late=0;w.classList.remove('err');w.setAttribute('aria-hidden','true');WAIT.retry=WAIT.back=null;return;}waitDone();}}
$('#wait')?.addEventListener('click',e=>{const b=e.target.closest('[data-w]');if(!b)return;const w=$('#wait'),f=b.dataset.w==='retry'?WAIT.retry:WAIT.back;w.classList.remove('err');w.setAttribute('aria-hidden','true');WAIT.retry=WAIT.back=null;if(f)f();else exitAll();});
/* portas e escadas: preto e rápido. O azul fica só para as grandes mudanças (cenaDo) */
function fadeDo(fn){const f=$('#fade');if(!f.classList.contains('on'))f.classList.remove('cena');f.classList.add('on');setTimeout(()=>{fn();setTimeout(()=>f.classList.remove('on'),160);},260);}
/* portas repetidas para o mesmo destino: sai pela que tem o mesmo número de ordem do outro lado */
function doorNo(d){S.dvia=!!(d&&(d.leaf&&!d.rev||d.fd));const l=(S.visit?SETS[S.visit]:WALK[S.walk]).doors;S.dm=d?Math.max(0,l.filter(q=>q.t===d.t).indexOf(d)):0;}
/* cada classe tem um só modelo de cabine, atrás de todas as portas do corredor: na saída, volta-se ao corredor e à porta por onde se entrou */
function travel(t,from){/* dois toques seguidos na mesma porta valem um */{const n=performance.now();if(n<(S.tvT||0))return;S.tvT=n+300;}const via=S.dvia;S.dvia=false;from=from||S.walk;
 /* Cabines B: a porta lógica é uma instância; conserva índice e posição, inclusive no mapa. */
 if(from==='corredor'&&CBA_CAB[t]){const ds=SETS.corredor.doors.filter(d=>d.t===t),d=ds[S.dm||0]||ds[0];if(d){S.cabB={id:t,dm:ds.indexOf(d),x:d.p[0],z:d.p[2]+CBA_CAB[t].q*2.1};MAPA_POS[t]=[S.cabB.x,DY.B,1];if(typeof PLT!=='undefined')PLT.tr.delete(t);}}
 else if(CBA_CAB[from]&&t==='corredor'&&S.cabB?.id===from){S.dm=S.cabB.dm;S.cabB=null;}
 if(/^cabines_/.test(S.visit||'')&&/^corr/.test(t)&&S.cabFrom&&classNumber(null,null,S.cabFrom)===+S.visit.slice(-1)){t=S.cabFrom;S.dm=S.cabDm;}if(/^cabines/.test(t)){S.cabFrom=/^(corr|esc3[FP]$)/.test(from)?from:null;S.cabDm=S.dm||0;}if(t==='lift'){pLock=true;S.liftFrom=from;const m=elNear(F.p.x,F.p.y+1.15,F.p.z);if(elIsOpen(m,.4))elEnter(m);else elCall(m);return;}/* entrada da 2ª classe: volta para o mesmo bordo por onde entrou */if(from==='w:ponte:esc2')S.e2p=F.p.z<0;else if(from==='escada2'&&t==='w:ponte:esc2'&&S.e2p)t='w:ponte:esc2b';if(t.slice(0,2)==='w:'){fadeDo(()=>{S.swap=1;try{walk(t.slice(2));}finally{S.swap=0;}pLock=true;if(via)dkChega();});return;}const fp=S.fp,lm=t==='leme';if(lm)t='ponte';t=classRoom(t,null,from);fadeDo(()=>{/* quem está andando continua andando do outro lado da porta */S.swap=1;try{visit(t);if(fp)startFP(from);}finally{S.swap=0;}if(SETS[t]&&SETS[t].ship&&S.walk&&WALK[S.walk].doors){const d=WALK[S.walk].doors.find(q=>q.t===from&&(!!q.k===lm));if(d){F.p.set(d.p[0]+d.n[0]*1.3,d.p[1],d.p[2]+d.n[1]*1.3);F.yaw=Math.atan2(-d.n[0],-d.n[1]);pLock=true;F.ys=undefined;applyLook();}}if(via)dkChega();if(S.tab==='lift')closeSheet();});}
/* grades pantográficas dos elevadores: recolhem sozinhas quando alguém chega perto e fecham devagar quando se afasta */
let _pT=0;function portals(){const s=S.visit?SETS[S.visit]:WALK[S.walk],O=S.visit?s.O:Z0;if(!s||!s.doors)return;const now=performance.now(),dt=Math.min(.1,(now-(_pT||now))/1000);_pT=now;let near=false;const fx_=-Math.sin(F.yaw),fz_=-Math.cos(F.yaw);for(let i=0;i<s.doors.length;i++){const d=s.doors[i],dx=F.p.x-(O.x+d.p[0]),dz=F.p.z-(O.z+d.p[2]),dy=Math.abs(F.p.y-(O.y+d.p[1])),r=Math.hypot(dx,dz),reach=.8;if(d.leaf){/* abre por toque ou insistência; fecha quando o visitante se afasta */const tg=dkAlvo(d,r,dy,now);if(d.rev){/* porta giratória: cada passagem empurra a folha um quarto de volta, no sentido de quem entra; o atrito a faz parar */if(tg&&!d.on){d.on=1;d.dir=(dx*d.n[1]-dz*d.n[0])<-.02?-1:1;d.from=d.to;d.to+=d.dir*PI/2;tqSnd([['n',.9,240,.035],['n',.5,520,.018,.05],['t',92,.16,'sine',.03,.78],['n',.06,900,.03,.8]]);}else if(!tg&&d.on&&r>1.5){d.on=0;d.want=0;}const q=d.to-d.w;d.w+=q*Math.min(1,dt*3.4);if(Math.abs(q)<.002)d.w=d.to;d.leaf.rotation.y=d.w;d.a=d.on?1-Math.min(1,Math.abs(d.to-d.w)/(PI/2)):0;}else{const a0=d.a,sv=d.leaf.userData.sv;if(sv&&tg!==(d.tg0||0)){if(d.tg0!==undefined||tg)svSom(sv,tg);d.tg0=tg;}dkMove(d,a0+(tg-a0)*Math.min(1,dt*(sv?SVV[sv]:tg?4.5:3)));}}if(dy>1)continue;if(r<1.05)near=true;/* folha aberta e o visitante andando de frente para o vão: atravessa, sem precisar de outro clique */if(d.leaf&&d.a>.82&&keys.w&&Math.abs(dx*d.n[0]+dz*d.n[1])<(d.rr||.78)&&Math.abs(dx*d.n[1]-dz*d.n[0])<.6&&-(fx_*d.n[0]+fz_*d.n[1])>.6&&now-(portals.t||0)>900){portals.t=now;d.want=0;d.on=0;doorNo(d);travel(d.t,d.k?'leme':(d.as||S.visit||S.walk));return;}if(r<reach&&!pLock&&!d.leaf&&(S.visit||S.walk!=='ponte'||!dkFrente(d)||dkLivre(d.fd))&&(d.t!=='lift'||(r<.62&&elPortal(d,O)))){doorNo(d);travel(d.t,d.k?'leme':(d.as||S.visit||S.walk));return;}}if(!near)pLock=false;}
function walk(id){const id0=id,q=(id||'').split(':');id=q[0];if(id==='maquinas'){id='caldeiras';q[1]=q[1]||'maq';}/* a casa de máquinas e as salas de caldeiras são um passeio só, ligadas pela porta estanque */
 if(!WALK[id]){if(S.tab)closeSheet();waitFail(()=>location.reload(),exitAll,'O modelo 3D do navio não carregou. Recarregue a página para caminhar no convés.');return;}
 waitArm(()=>walk(id0),exitAll);
 F.fovT=fpFov('deck');if(window.innerWidth<900&&S.tab)closeSheet();setMode(id==='ponte'?'navio':'maq',true);S.walk=id;dkZera(WALK[id].doors);dkZeraNavio();const sp=WALK[id].spawn;F.p.set(sp[0],sp[1],sp[2]);F.yaw=sp[3];F.pitch=0;F.ys=undefined;S.fp=true;
 if(q[1]&&WALK[id].spots&&WALK[id].spots[q[1]]){const p2=WALK[id].spots[q[1]];F.p.fromArray(p2[0]);F.yaw=p2[1];}
 if(id==='ponte'){
  const request=walkRequest,spot=NAV_SPOTS[q[1]];
  if(spot){F.p.fromArray(spot[0]);F.yaw=spot[1];if(q[1]==='bussolaPadrao')F.pitch=.38;}
  navLoad(()=>{
   if(request!==walkRequest||S.walk!=='ponte')return;
   if(!NAV.d){waitFail(()=>walk(id0),exitAll,'O convés não carregou. Tente de novo.');return;}
   navMarkers();kelvinInit();if(spot)navSpawn(q[1]);applyLook();
  });
 }applyLook();}
function gavea(){setMode('navio',true);S.gavea=true;S.fp=true;F.p.set(NEST.x,NEST.y-.4,0);F.yaw=-PI/2;F.pitch=-.12;applyLook();openTab('gavea');}
function exitAll(){const was=S.visit||S.walk||S.gavea;if(S.tab==='gavea')closeSheet();leave();if(was){S.mode='navio';setMode('navio');}}
const Z0=V(0,0,0);
/* caminhada: escolhe, entre as superfícies sob o ponto, a mais próxima da altura atual */
function surfY(list,O,x,z,y){/* áreas bloqueadas por móveis (ex.: conjunto de cordas) */if(list.blk)for(const b of list.blk)if(x>O.x+b[0]&&x<O.x+b[1]&&z>O.z+b[2]&&z<O.z+b[3]&&(b.length<6||(y>O.y+b[4]&&y<O.y+b[5])))return null;if(list.solid){let b=null,blk=false;for(let i=0;i<list.length;i++){const s=list[i];if(x<s[0]+O.x||x>s[1]+O.x||z<s[2]+O.z||z>s[3]+O.z)continue;const sy=O.y+(typeof s[4]==='function'?s[4]({x:x-O.x,z:z-O.z}):s[4]);if(isNaN(sy))continue;const d=sy-y;if(d>.4&&d<2)blk=true;else if(d<=.4&&d>=-.75&&(b===null||sy>b))b=sy;}return blk?null:b;}let best=null;for(let i=0;i<list.length;i++){const s=list[i];if(x<s[0]+O.x||x>s[1]+O.x||z<s[2]+O.z||z>s[3]+O.z)continue;const sy=O.y+(typeof s[4]==='function'?s[4]({x:x-O.x,z:z-O.z}):s[4]);/* escada inclinada sobre um piso: o degrau vale mais que o piso embaixo dele */if(s.up&&Math.abs(sy-y)<=.75)return sy;if(Math.abs(sy-y)<=.75&&(best===null||Math.abs(sy-y)<Math.abs(best-y)))best=sy;}return best;}
const keys={};
function fpMove(dt){if(document.body.classList.contains('v360'))return;if(NG.g||KELVIN.dialog?.open||S.gavea||S.lad||S.pianoLock||S.strLock||S.desLock||sitStep(dt)||adrStep(dt))return;let f=(keys.w?1:0)-(keys.s?1:0),r=(keys.d?1:0)-(keys.a?1:0);if(!f&&!r){pzParou();if(S.visit||S.walk==='caldeiras')portals();return;}let sp=(S.walk==='ponte'&&kelvinClimbing(F.p.x,F.p.y,F.p.z)?1.35:S.walk==='ponte'&&WALK.ponte.surf.some(q=>q.slow&&F.p.x>q[0]&&F.p.x<q[1]&&F.p.z>q[2]&&F.p.z<q[3]&&F.p.y>22.9&&F.p.y<25.9)?.7:S.walk?5:2.6*tqDrag())*dt,sx=-Math.sin(F.yaw),sz=-Math.cos(F.yaw),dx=(sx*f-sz*r)*sp,dz=(sz*f+sx*r)*sp;
 const list=S.visit?SETS[S.visit].surf:WALK[S.walk].surf,O=S.visit?SETS[S.visit].O:Z0;pzEmpurra(dx,dz,f);if(pzGuia(dx,dz,f)||pzBarra(F.p.x,F.p.z,F.p.x+dx,F.p.z+dz)){portals();return;}const pzY=(x,z)=>{if(pzBarra(F.p.x,F.p.z,x,z))return null;const y=surfY(list,O,x,z,F.p.y);return y!==null&&pzCega(x,z,y)?null:y;};
 if(S.walk==='ponte'&&NAV.d){const nS=Math.max(1,Math.ceil(Math.hypot(dx,dz)/.1)),ex=dx/nS,ez=dz/nS;const at=(x,z)=>{/* porta fechada barra antes de qualquer piso: a grade do convés e os pisos internos são dois caminhos */if(dkBarra(F.p.x,F.p.z,x,z,F.p.y)||pzBarra(F.p.x,F.p.z,x,z))return null;for(const q of list)if(q.up&&x>q[0]&&x<q[1]&&z>q[2]&&z<q[3]){const h=q[4]({x,z});if(Math.abs(h-F.p.y)<=.45)return h;}const a=navMove(F.p.x,F.p.z,F.p.y,x,z);if(a!==null)return a;return surfY(list,O,x,z,F.p.y);};
  for(let i=0;i<nS;i++){let y=at(F.p.x+ex,F.p.z+ez);if(y!==null){F.p.x+=ex;F.p.z+=ez;F.p.y=y;continue;}/* insistindo de frente contra uma porta fechada: firme até ela abrir, sem escorregar pela parede (a base dos guindastes é redonda) */if(PZ.d)break;
   /* vestíbulo da proa: a passagem interna fica ao lado das portas; quem segue em frente escorrega rente à parede até ela. Vem antes dos outros desvios
      porque, andando exatamente de frente, um passo lateral de tamanho zero contaria como passo dado */
   if(F.p.x>96.4&&F.p.x<99.6&&Math.abs(F.p.z)>5&&F.p.y<23){const L=Math.hypot(ex,ez)||1,t=Math.sign(6.5*Math.sign(F.p.z)-F.p.z),z=F.p.z+t*L*.85;let v=null;if(ex/L>.6&&Math.abs(Math.abs(F.p.z)-6.5)>.25)for(const k of [0,.08,.16]){v=at(F.p.x-k,z);if(v!==null){F.p.x-=k;F.p.z=z;F.p.y=v;break;}}if(v!==null)continue;}
   y=at(F.p.x+ex,F.p.z);if(y!==null){F.p.x+=ex;F.p.y=y;continue;}y=at(F.p.x,F.p.z+ez);if(y!==null){F.p.z+=ez;F.p.y=y;continue;}
   /* quina: um passo curto para o lado em que o passo seguinte fica livre */
   let ok=false;for(const sg of [1,-1]){const px=-ez*sg,pz=ex*sg,y1=at(F.p.x+px,F.p.z+pz);if(y1!==null&&navMove(F.p.x+px,F.p.z+pz,y1,F.p.x+px+ex,F.p.z+pz+ez)!==null){F.p.x+=px;F.p.z+=pz;F.p.y=y1;ok=true;break;}}
   /* desvio: gira o passo aos poucos (até ~70°) para o lado livre, preferindo o lado para onde o visitante já vinha escorregando;
      assim ele contorna cabeços, correntes e quinas e se alinha sozinho com a escada, em vez de parar seco */
   if(!ok){const pref=F.dev||1;for(const a of [.3,.6,.9,1.2]){for(const sg of [pref,-pref]){const c=Math.cos(a*sg),sn=Math.sin(a*sg),qx=(ex*c-ez*sn)*.9,qz=(ex*sn+ez*c)*.9,y2=at(F.p.x+qx,F.p.z+qz);if(y2!==null){F.p.x+=qx;F.p.z+=qz;F.p.y=y2;F.dev=sg;ok=true;break;}}if(ok)break;}}
   /* de frente para uma antepara: se houver passagem (escada, porta, vão) a até 1,5 m para um dos lados, escorrega rente à parede
      até ela, como quem procura o corrimão; sem passagem por perto, para */
   if(!ok){const L=Math.hypot(ex,ez)||1,ux=ex/L,uz=ez/L;let best=0;
    for(let k=1;k<=6&&!best;k++)for(const sg of [1,-1]){let x=F.p.x,z=F.p.z,y=F.p.y,okk=true;for(let q=1;q<=k;q++){const nx=x-uz*sg*.25,nz=z+ux*sg*.25,ny=navMove(x,z,y,nx,nz);if(ny===null){okk=false;break;}x=nx;z=nz;y=ny;}if(okk&&navMove(x,z,y,x+ux*.3,z+uz*.3)!==null){best=sg;break;}}
    if(best){const qx=-uz*best*L*.85,qz=ux*best*L*.85,y3=at(F.p.x+qx,F.p.z+qz);if(y3!==null){F.p.x+=qx;F.p.z+=qz;F.p.y=y3;F.dev=best;ok=true;}}}
   if(!ok)break;}
  if(F.followLadder&&KELVIN.floor){
   if(F.p.x<3||Math.abs(F.p.z)>.5)F.followLadder=false;
   else F.pitch=.38-.79*Math.min(1,Math.max(0,(F.p.x-4)/(KELVIN.floor.end-4)));
  }
  portals();navLinks();if(S.where!==navZone(F.p.x,F.p.y,F.p.z))applyLook();return;}
 if(fogAssist(dx,dz,dt,f)){portals();return;}
 /* passos de até 10 cm: nenhuma parede fina (porta estanque fechada, monte de carvão) é atravessada num quadro lento */
 const nS=S.walk?Math.max(1,Math.ceil(Math.hypot(dx,dz)/.1)):1;dx/=nS;dz/=nS;
 for(let i=0;i<nS;i++){if(S.walk&&dkBarra(F.p.x,F.p.z,F.p.x+dx,F.p.z+dz,F.p.y))break;let y=pzY(F.p.x+dx,F.p.z+dz);if(y!==null){F.p.x+=dx;F.p.z+=dz;F.p.y=y;continue;}
  y=pzY(F.p.x+dx,F.p.z);if(y!==null){F.p.x+=dx;F.p.y=y;continue;}y=pzY(F.p.x,F.p.z+dz);if(y!==null){F.p.z+=dz;F.p.y=y;continue;}
  /* de frente para uma caldeira ou um monte: escorrega para o vão livre mais próximo (até 0,6 m para um dos lados) */
  if(S.walk==='caldeiras'){const L=Math.hypot(dx,dz)||1,ux=dx/L,uz=dz/L;let best=0;
   for(let k=1;k<=6&&!best;k++)for(const sg of [1,-1]){let ok=true;for(let q=1;q<=k;q++)if(surfY(list,O,F.p.x-uz*sg*.1*q,F.p.z+ux*sg*.1*q,F.p.y)===null){ok=false;break;}if(ok&&surfY(list,O,F.p.x-uz*sg*.1*k+dx,F.p.z+ux*sg*.1*k+dz,F.p.y)!==null){best=sg;break;}}
   if(best){const qx=-uz*best*L*.8,qz=ux*best*L*.8,y3=pzY(F.p.x+qx,F.p.z+qz);if(y3!==null){F.p.x+=qx;F.p.z+=qz;F.p.y=y3;continue;}}}
  break;}
 if(S.visit||S.walk)portals();}
window.addEventListener('keydown',e=>{if(KELVIN.dialog?.open||e.target.tagName==='INPUT')return;if(!S.fp&&!S.visit&&S.tab!=='sink'&&S.tab!=='flood'){const q=e.key;if(q==='ArrowLeft'||q==='ArrowRight'){nav.rud=Math.max(-35,Math.min(35,nav.rud+(q==='ArrowRight'?5:-5)));rudUI();e.preventDefault();return;}if(q==='ArrowUp'||q==='ArrowDown'){sendOrder(Math.max(0,Math.min(8,tel.ord+(q==='ArrowUp'?1:-1))));e.preventDefault();return;}if(q==='h'||q==='H'){if(!e.repeat)blowWhistle();return;}}const k={ArrowUp:'w',ArrowDown:'s',ArrowLeft:'a',ArrowRight:'d'}[e.key]||e.key.toLowerCase();if('wasd'.indexOf(k)>=0&&k.length===1){keys[k]=true;if(S.fp)e.preventDefault();}});
window.addEventListener('keyup',e=>{const k={ArrowUp:'w',ArrowDown:'s',ArrowLeft:'a',ArrowRight:'d'}[e.key]||e.key.toLowerCase();keys[k]=false;});
{const jb=$('#joyB'),jk=$('#joyK');let jid=null;const set=(x,y)=>{const r=jb.getBoundingClientRect(),R=r.width/2;let dx=(x-r.left-R)/R,dy=(y-r.top-R)/R;const m=Math.hypot(dx,dy);if(m>1){dx/=m;dy/=m;}jk.style.transform='translate('+(dx*R*.55).toFixed(1)+'px,'+(dy*R*.55).toFixed(1)+'px)';keys.w=dy<-.32;keys.s=dy>.32;keys.a=dx<-.32;keys.d=dx>.32;},end=()=>{jid=null;jk.style.transform='';keys.w=keys.s=keys.a=keys.d=false;};
 jb.addEventListener('pointerdown',e=>{e.preventDefault();jid=e.pointerId;try{jb.setPointerCapture(jid);}catch(_){}set(e.clientX,e.clientY);});jb.addEventListener('pointermove',e=>{if(e.pointerId===jid)set(e.clientX,e.clientY);});['pointerup','pointercancel','lostpointercapture'].forEach(v=>jb.addEventListener(v,e=>{if(e.pointerId===jid)end();}));window.__joyEnd=end;}

/* ================= ENTRADA ================= */
const ptr=new Map();let moved=0,downT=0,pd=0,pcx=0,pcy=0;
function pan(dx,dy){const k=C.r*.0016,right=V(Math.cos(C.th),0,-Math.sin(C.th));C.t.addScaledVector(right,-dx*k);C.t.y+=dy*k;}
cv.addEventListener('pointerdown',e=>{window.__usr=performance.now();try{cv.setPointerCapture(e.pointerId);}catch(_){}if(S.tab!=='sink'&&!S.visit&&GLX.wb&&ptr.size===0&&(S.walk==='ponte'||cam.position.distanceTo(root.localToWorld(_zt.set(76.8,30.2,0)))<30)){const r=cv.getBoundingClientRect();ndc.set((e.clientX-r.left)/r.width*2-1,-(e.clientY-r.top)/r.height*2+1);ray.setFromCamera(ndc,cam);const hs=ray.intersectObjects(meshes,false).filter(q=>q.object.visible&&q.object.userData.pid==='apito'&&!q.object.userData.wbAuto);const hh=ray.intersectObjects(meshes,false).find(q=>q.object.visible&&!q.object.userData.noPick&&q.object.material&&(q.object.material.opacity>.05||q.object.userData.pid==='apito'));if(hs.length&&hh&&hh.object===hs[0].object){WB.pid=e.pointerId;wbDown();}}ptr.set(e.pointerId,{x:e.clientX,y:e.clientY});if(ptr.size===1){moved=0;downT=performance.now();}tween=null;$('#hint').style.opacity=0;
 if(ptr.size===2){moved=Math.max(moved,9);const a=[...ptr.values()];pd=Math.hypot(a[0].x-a[1].x,a[0].y-a[1].y);pcx=(a[0].x+a[1].x)/2;pcy=(a[0].y+a[1].y)/2;}});
cv.addEventListener('pointermove',e=>{if(S.pianoLock||(S.strLock&&(STR.bow||!STR.view)))return;const p=ptr.get(e.pointerId);if(!p||WB.pid===e.pointerId)return;const dx=e.clientX-p.x,dy=e.clientY-p.y;p.x=e.clientX;p.y=e.clientY;moved+=Math.abs(dx)+Math.abs(dy);
 if(S.fp){const ks=cam.fov/40;if(ptr.size===1){if(CMD.fog&&CMD.fog.in)return;F.followLadder=false;F.yaw+=dx*.005*ks;F.pitch=Math.max(-1.2,Math.min(1.2,F.pitch+dy*.004*ks));}else if(ptr.size===2){const a=[...ptr.values()],d=Math.hypot(a[0].x-a[1].x,a[0].y-a[1].y);if(pd>0&&d>0)fpZoom(pd/d);pd=d;}if(S.strLock&&typeof strClamp==='function')strClamp();return;}
 if(ptr.size===1){if((e.buttons&2)||e.shiftKey)pan(dx,dy);else{C.th-=dx*.006;C.ph=Math.max(.08,Math.min(1.95,C.ph-dy*.005));}}
 else if(ptr.size===2){const a=[...ptr.values()],d=Math.hypot(a[0].x-a[1].x,a[0].y-a[1].y),cx=(a[0].x+a[1].x)/2,cy=(a[0].y+a[1].y)/2;if(pd>0)zoomAt(pd/d,cx,cy);pan(cx-pcx,cy-pcy);pd=d;pcx=cx;pcy=cy;}});
function pUp(e){if(S.pianoLock||S.strLock){if(S.strLock&&typeof strTap==='function'&&ptr.has(e.pointerId)&&moved<9)strTap(e.clientX,e.clientY);ptr.delete(e.pointerId);return;}if(WB.pid===e.pointerId){WB.pid=null;wbUp();ptr.delete(e.pointerId);S.sel=['apito'];if(window.innerWidth>=900&&S.tab!=='ficha')openTab('ficha');return;}if(!ptr.has(e.pointerId))return;const one=ptr.size===1;ptr.delete(e.pointerId);if(one&&moved<9&&performance.now()-downT<600)pick(e.clientX,e.clientY,e.button===0&&!e.shiftKey);}
cv.addEventListener('pointerup',pUp);cv.addEventListener('pointercancel',e=>{if(WB.pid===e.pointerId){WB.pid=null;wbUp();}ptr.delete(e.pointerId);});
/* zoom: aproxima em direção ao ponto sob o cursor (o centro da órbita migra para o detalhe); passo proporcional à distância */
const zr=new T.Raycaster(),zn=new T.Vector2();
/* zoom suave: a roda e a pinça só acumulam o quanto falta (raio em escala logarítmica e deslocamento do centro);
   camUpdate consome esse resto com amortecimento exponencial dependente de dt. O raio continua sendo o mesmo C.r usado por
   órbita, colisões e naufrágio, então nada disso precisa saber do zoom. O ponto sob o cursor é medido no máximo a cada
   350 ms (ou quando o cursor anda), porque o raio contra o navio inteiro é caro e travava o evento da roda. */
const ZM={lr:0,d:new T.Vector3(),on:false,hx:-1e4,hy:-1e4,ht:0,hit:null};
function zoomCancel(){ZM.lr=0;ZM.d.set(0,0,0);ZM.on=false;if(typeof ZV!=='undefined'){ZV.r=0;ZV.d.set(0,0,0);}}
/* ponto sob o cursor lido do buffer de profundidade: o navio inteiro é desenhado num alvo de 1×1 pixel com o material de
   profundidade (custo de uma renderização mínima), em vez de testar cada triângulo do modelo como o raio fazia (centenas de ms) */
const _zRT=new T.WebGLRenderTarget(1,1),_zDM=new T.MeshDepthMaterial({depthPacking:T.RGBADepthPacking}),_zPx=new Uint8Array(4),_zC=new T.Color();
function zoomHit(x,y){const now=performance.now();if(Math.abs(x-ZM.hx)<10&&Math.abs(y-ZM.hy)<10&&now-ZM.ht<350)return ZM.hit;ZM.hx=x;ZM.hy=y;ZM.ht=now;ZM.hit=null;
 const rc=cv.getBoundingClientRect(),W=Math.max(1,rc.width|0),H=Math.max(1,rc.height|0),px=Math.max(0,Math.min(W-1,(x-rc.left)|0)),py=Math.max(0,Math.min(H-1,(y-rc.top)|0));
 const sv=[sky.visible,stars.visible],au=R.shadowMap.autoUpdate,ca=R.getClearAlpha();R.getClearColor(_zC);
 try{/* com um painel aberto a imagem está deslocada (VO) */cam.setViewOffset(W,H,px+VO.x,py+VO.y,1,1);sky.visible=false;stars.visible=false;scene.overrideMaterial=_zDM;R.shadowMap.autoUpdate=false;R.setClearColor(0xffffff,1);R.setRenderTarget(_zRT);R.clear();R.render(scene,cam);R.readRenderTargetPixels(_zRT,0,0,1,1,_zPx);}
 catch(e){}finally{R.setRenderTarget(null);scene.overrideMaterial=null;R.shadowMap.autoUpdate=au;R.setClearColor(_zC,ca);sky.visible=sv[0];stars.visible=sv[1];cam.clearViewOffset();voApply();}
 const d=.99609375*(_zPx[0]/255/16777216+_zPx[1]/255/65536+_zPx[2]/255/256+_zPx[3]/255);if(d>.99999)return null;
 ZM.hit=new T.Vector3((px+.5)/W*2-1,-((py+.5)/H*2-1),d*2-1).unproject(cam);return ZM.hit;}
function zoomAt(k,x,y){if(S.fp)return;tween=null;const r0=C.r*Math.exp(ZM.lr),r1=Math.max(.35,Math.min(2500,r0*k));ZM.lr+=Math.log(r1/r0);ZM.on=true;
 if(k<1&&x!==undefined){const H=zoomHit(x,y);if(H){const tg=_zt.copy(C.t).add(ZM.d),d=cam.position.distanceTo(H),f=1-r1/r0;tg.lerp(H,Math.min(1,f*Math.min(1,r0/Math.max(d,.01))));ZM.d.copy(tg).sub(C.t);}}}
/* mola criticamente amortecida (SmoothDamp): a velocidade começa em zero e é contínua entre um clique e o seguinte, então o
   movimento acelera e freia suavemente em vez de saltar no primeiro quadro */
function sDamp(p,v,st,dt){const w=2/st,x=w*dt,e=1/(1+x+.48*x*x+.235*x*x*x),t=(v+w*p)*dt;return[(p+t)*e,(v-w*t)*e];}
const ZV={r:0,d:new T.Vector3()};
function zoomStep(dt){if(!ZM.on)return;dt=Math.min(dt,.05);const st=.17;let q=sDamp(-ZM.lr,ZV.r,st,dt);const used=-ZM.lr-q[0];C.r*=Math.exp(-used);ZM.lr=-q[0];ZV.r=q[1];
 for(const k of ['x','y','z']){const r=sDamp(-ZM.d[k],ZV.d[k],st,dt),u=-ZM.d[k]-r[0];C.t[k]-=u;ZM.d[k]=-r[0];ZV.d[k]=r[1];}
 if(Math.abs(ZM.lr)<.0008&&ZM.d.lengthSq()<1e-7&&Math.abs(ZV.r)<.01){C.r*=Math.exp(ZM.lr);C.t.add(ZM.d);zoomCancel();}}
const _zt=new T.Vector3();
/* compila o material de profundidade logo após a carga, para o primeiro giro da roda não pagar essa compilação */
function zoomWarm(so){const au=R.shadowMap.autoUpdate,sv=[sky.visible,stars.visible];try{sky.visible=stars.visible=false;scene.overrideMaterial=_zDM;R.shadowMap.autoUpdate=false;R.setRenderTarget(_zRT);if(so)preLiga(_zDM);else R.render(scene,cam);}catch(e){}finally{R.setRenderTarget(null);scene.overrideMaterial=null;R.shadowMap.autoUpdate=au;sky.visible=sv[0];stars.visible=sv[1];}}

cv.addEventListener('wheel',e=>{e.preventDefault();if(S.pianoLock||(S.strLock&&(STR.bow||!STR.view)))return;window.__usr=performance.now();let dy=e.deltaY*(e.deltaMode===1?33:e.deltaMode===2?400:1);dy=Math.max(-240,Math.min(240,dy));if(S.fp){fpZoom(Math.exp(dy*.0012));if(S.strLock&&typeof strClamp==='function')strClamp();}else zoomAt(Math.exp(dy*.0013),e.clientX,e.clientY);},{passive:false});
cv.addEventListener('contextmenu',e=>e.preventDefault());
const ray=new T.Raycaster(),ndc=new T.Vector2();
/* grades de elevador: recolhem para o lado e voltam a fechar sozinhas */
const GATES=[];function gateTap(m){let q=GATES.find(o=>o.m===m);if(!q)GATES.push(q={m,a:0,p:m.position.clone(),w:m.geometry.parameters.width/2,t:0});q.t=q.t>performance.now()?0:performance.now()+5000;ac();tone(320,.1,'triangle',.03);tone(210,.16,'triangle',.03,.09);return q;}
function gateOpen(p){const s=S.visit&&SETS[S.visit];if(!s||!s.meshes)return null;let b=null,bd=2.2;const v=new T.Vector3();s.meshes.forEach(m=>{if(m.userData.door!=='lift'||m.geometry.type!=='PlaneGeometry')return;m.getWorldPosition(v);const r=Math.hypot(v.x-p.x,v.z-p.z)+Math.abs(v.y-p.y-1.2)*.8;if(r<bd){bd=r;b=m;}});if(!b)return null;const q=GATES.find(o=>o.m===b);return q&&q.t>performance.now()?q:gateTap(b);}
function gateStep(dt){gateNear();const n=performance.now();for(let i=GATES.length-1;i>=0;i--){const q=GATES[i],tg=n<q.t?1:0;q.v=Math.max(0,Math.min(1,(q.v||0)+(tg?dt/.75:-dt/.95)));q.a=q.v*q.v*(3-2*q.v);if(q.m.userData.leaves){q.m.userData.leaves(q.a);if(!tg&&q.v<=0)GATES.splice(i,1);continue;}const k=1-.82*q.a,d=q.w*(1-k),r=q.m.rotation.y;q.m.scale.x=k;q.m.position.set(q.p.x-Math.cos(r)*d,q.p.y,q.p.z+Math.sin(r)*d);if(!tg&&q.v<=0){q.m.scale.x=1;q.m.position.copy(q.p);GATES.splice(i,1);}}}
function hits_chain(r){return CMD.acc.runs.some(q=>{const a=root.localToWorld(q.p0.clone()),b=root.localToWorld(q.p0.clone().addScaledVector(q.d,q.L));return r.ray.distanceSqToSegment(a,b)<.09;});}
/* o que foi tocado a pé está aqui mesmo: a ficha não oferece "Enquadrar" nem "Ir até lá" para o próprio lugar */
function pick(x,y,allowHeat){S.toque=!!S.fp;try{pickIn(x,y,allowHeat);}finally{S.toque=false;}}
const _aqB=new T.Box3();
function aqui(id){if(!S.fp)return false;if(S.toque)S.aqui=id;if(S.aqui===id)return true;const p=P[id],w=FOCR[id];if(w&&(S.visit===w[0]||(w[0]==='maquinas'?cmdInMaq():S.walk===w[0]&&!cmdInMaq())))return true;if(p&&p.walk&&S.walk&&!S.visit&&p.walk.startsWith(S.walk)&&p.a&&Math.hypot(p.a[0]-F.p.x,p.a[1]-F.p.y-1,p.a[2]-F.p.z)<8)return true;if(S.visit){const b=classBase(S.visit);return !!p&&(p.set===S.visit||p.set===b);}const it=items.find(i=>i.id===id);if(!it||!it.o.visible||it.shell)return false;root.updateMatrixWorld(true);_aqB.setFromObject(it.o);return _aqB.distanceToPoint(root.localToWorld(V(F.p.x,F.p.y+1,F.p.z)))<8;}
/* no naufrágio o toque só move a câmera: nada no navio reage, nem com a cena pausada */
const cena_=()=>S.tab==='sink'||document.body.classList.contains('naufragio');
function pickIn(x,y,allowHeat=true){if(S.zen||cena_())return;if(S.lad)return;histNav();const r=cv.getBoundingClientRect();ndc.set((x-r.left)/r.width*2-1,-(y-r.top)/r.height*2+1);ray.setFromCamera(ndc,cam);if(CMD.lant&&CMD.lant.toca())return;
 if(S.walk==='caldeiras'&&CMD.zk==='wind'&&CMD.acc&&CMD.acc.hit){CMD.acc.hit.updateMatrixWorld();if(ray.intersectObject(CMD.acc.hit,false).length){ancPanel(true);return;}}
 if(S.walk==='caldeiras'&&!S.visit&&CMD.dkN){/* portas de aço da entrada, vistas de dentro */{const q=CMD.doors.find(q=>{const h=q.int&&q.h&&ray.intersectObject(q.h,true)[0];return h&&h.distance<4.5&&!(CMD.lant&&CMD.lant.fora(h.point));});if(q&&cmdDoorClick(q.c))return;}/* portas de folha do lado do navio: o toque abre; com a folha aberta, atravessa */const hd=[CMD.holdDoor,CMD.aloj].find(q=>{const h=q&&ray.intersectObject(q.h,true)[0];return h&&h.distance<4.5;});if(hd){hd.want=hd.want?0:1;ac();tone(180,.12,'triangle',.04);return;}const d=(WALK.caldeiras.doors||[]).filter(q=>q.leaf&&Math.hypot(F.p.x-q.p[0],F.p.z-q.p[2])<4&&Math.abs(F.p.y-q.p[1])<1.2).find(q=>{const h=ray.intersectObject(q.leaf.parent,true)[0];return h&&h.distance<4.5||q.a>.6&&ray.ray.distanceToPoint(V(q.p[0],q.p[1]+1.05,q.p[2]))<.5;});if(d){if(d.a<.6){dkToca(d);ac();tone(180,.12,'triangle',.04);}else{portals.t=performance.now();d.want=0;doorNo(d);travel(d.t,d.as);}return;}}
 if(S.visit){const hs=ray.intersectObjects(SETS[S.visit].meshes,false);for(let i=0;i<hs.length;i++){const hit=hs[i].object;let shown=true;for(let o=hit;o;o=o.parent){if(!o.visible){shown=false;break;}}if(!shown)continue;if(hit.userData.heatToggle){if(allowHeat)hit.userData.heatToggle();return;}if(hs[i].object.userData.pkey&&pianoHit(hs[i].object,hs[i].instanceId))return;{let q=hs[i].object;while(q&&!q.userData.cordas)q=q.parent;if(q&&S.visit==='recepcao'){strEnter(q.userData.cordas);return;}}if(hs[i].object.userData.door){const tg=hs[i].object.userData.door;if(tg==='lift'){elTap(hs[i].point);return;}const ds=SETS[S.visit].doors||[],O=SETS[S.visit].O,hp=hs[i].point;let rec=null,bd=1e9;ds.forEach(d=>{if(d.t!==tg)return;const r=Math.hypot(hp.x-(O.x+d.p[0]),hp.z-(O.z+d.p[2]));if(r<bd){bd=r;rec=d;}});
   /* porta com folha: o primeiro clique abre; com ela aberta, clicar no vão escuro (ou na folha) entra na sala */
   if(rec&&rec.leaf&&rec.a<.6){dkToca(rec,Math.hypot(F.p.x-O.x-rec.p[0],F.p.z-O.z-rec.p[2]));ac();if(!rec.rev)tone(180,.12,'triangle',.04);return;}portals.t=performance.now();if(rec)rec.want=rec.on=0;doorNo(rec);travel(tg,S.visit);return;}if(hs[i].object.userData.gate!==undefined){gateTap(hs[i].object);return;}if(allowHeat){const tf=tqFirst(hs,i);if(tqOwn(tf.object)?tqHit(tf):sitAt(hs[i].point,.04)||tqHit(hs[i]))return;}let p=hs[i].object,id=null;while(p){if(p.userData.part){id=p.userData.part;break;}p=p.parent;}if(id==='relogio'||id==='relogioN')tqClock();if(id&&P[id]){S.sel=[id];openTab('ficha');return;}if(hs[i].object.material.opacity>.5)break;}return;}
 const hs=ray.intersectObjects(meshes,false),conv=S.mode==='conveses';
 /* a peça nomeada mais próxima (timão, telégrafo, bússola...) fica na frente: o que está atrás dela, ou na sala ao lado, não reage */
 const nm=S.walk?hs.find(h=>h.object.visible&&h.object.userData.it&&h.object.userData.it.o.visible&&!/^(casco|superestrutura|conves|camarotes|anteparas|cavername)$/.test(h.object.userData.pid||'casco')):null,hl=S.walk==='ponte'&&insHelmRay();
 if(allowHeat&&S.walk&&!hl&&(tqShip(nm?nm.distance+.3:5)||sitShip()))return;
 if(hl){insTap('helm',hl);return;}
 if(S.walk==='ponte'&&typeof tetTap==='function'&&tetTap(ray.ray,hs))return;
 /* lâmpada de sinais: peça fina, com folga em volta da cabeça e do pedestal; o toque abre o transmissor óptico */
 if(S.walk==='ponte'&&S.fp&&CMD.lampTap){const a=root.localToWorld(V(73.62,30.2,11.2)),b=root.localToWorld(V(73.62,31.5,11.2)),c=V();if(ray.ray.distanceSqToSegment(a,b,c)<.055){const D=c.distanceTo(ray.ray.origin);if(D<9&&!hs.some(h=>h.distance<D-.5&&h.object.visible&&!h.object.userData.noPick&&h.object.userData.it&&h.object.userData.it.o.visible)){CMD.lampTap();return;}}}
 {const dd=insDomeAt(ray.ray);if(dd&&!hs.some(h=>h.distance<dd-.17&&h.object.visible&&h.object.userData.it&&h.object.userData.it.o.visible)){insTap('comp');return;}}
 for(let i=0;i<hs.length;i++){const h=hs[i],m=h.object,it=m.userData.it;if(m.userData.noPick||!m.visible||(!it.o.visible&&!it.hg))continue;if((S.ghost||conv)&&it.shell&&!S.bp&&!(conv&&it.deck===S.deck))continue;if(conv&&it.layer!=='zone'&&it.layer!=='maq')continue;
  if(it.clip&&S.cut&&clip.distanceToPoint(h.point)<0)continue;if(m.userData.door){travel(m.userData.door,m.userData.dfrom||S.walk);return;}let id=m.userData.pid;const lp=root.worldToLocal(h.point.clone());/* andando pelo navio: clicar numa porta do modelo abre (ou fecha) a folha, sem selecionar nada */if((S.walk==='ponte'||(!S.walk&&S.mode==='navio'))&&typeof cmdDoorClick==='function'&&cmdDoorClick(lp))return;
  if(kelvinTarget(lp)){
   if(kelvinNear())kelvinOpen();
   else{S.sel=['bussolaPadrao'];openTab('ficha');}
   return;
  }
  if(id==='renault'&&typeof carHorn==='function')carHorn();if(id==='apito'){if(m.userData.wbAuto)wbAuto();else blowWhistle();S.sel=['apito'];if(window.innerWidth>=900)openTab('ficha');return;}if(id==='sino'){ringBell(1);S.sel=['sino'];if(window.innerWidth>=900)openTab('ficha');return;}if(id==='portaGavea'){if(S.gavea&&ladGo(1))return;S.nestOpen=!S.nestOpen;ac();tone(140,.18,'triangle',.06);return;}if(id==='escadaMastro'){if(!ladGo(-1)){S.sel=['portaGavea'];openTab('ficha');}return;}if(S.gavea)continue;
  if(S.walk==='ponte'&&id==='lampadaMorse'&&CMD.lampTap){CMD.lampTap();return;}if(S.walk==='ponte'&&id==='foguetes'){S.sel=[id];S.pick=null;openTab('ficha');return;}
   if(id==='telefones'){if(!phoneAnswer()){S.sel=['telefones'];openTab('ficha');}return;}if(id==='wtd'){wtdToggle();S.sel=['wtd'];if(window.innerWidth>=900)openTab('ficha');return;}
  {const ik=insPick(lp);if(ik){insTap(ik,lp);return;}}
  if(S.walk==='ponte'&&id==='timao'){insOpen('helm');nav.rud=Math.max(-35,Math.min(35,nav.rud+(lp.z>0?5:-5)));rudUI();flash('Leme: '+(nav.rud===0?'a meio':Math.abs(nav.rud)+'° a '+(nav.rud>0?'boreste':'bombordo')));return;}
  if(S.walk==='ponte'&&id==='telegrafoP'){insOpen('tele');ac();sendOrder(Math.max(0,Math.min(8,tel.ord+(lp.x>(lp.x<76.14?75.979:76.31)?1:-1))));flash('Telégrafo: '+ORDERS[tel.ord]+' - '+ORD_PT[tel.ord]);return;}
  if((gvaEm(lp)||/^(casco|superestrutura|conves|camarotes|conves_eq|proa|popa)$/.test(id))&&adrTap(x,y))return;
  if(GL&&(id==='casco'||id==='superestrutura')){const x=lp.x,y=lp.y,az=Math.abs(lp.z);if(S.walk==='ponte'&&x>68.05&&x<68.7&&y>30.0&&y<32.0&&lp.z>-2.95&&lp.z<2.9){id=(lp.z>1.95&&lp.z<2.32&&y>30.84&&y<31.1)?'wtd':lp.z>1.5?'quadroWTD':'telefones';if(id==='wtd'){wtdToggle();S.sel=['wtd'];if(window.innerWidth>=900)openTab('ficha');return;}if(id==='telefones'&&phoneAnswer())return;}else if(S.walk==='ponte'){id=(x>70.6&&x<71.75&&az<.75&&y<31.2)?(x>71.25?'bussola':'timao'):(x>73.6&&x<76.8&&y<31.45)?(az<1.25?(x>75.75?'bussola':'timao'):'telegrafoP'):'ponte';}else if(x>66.5&&x<77.3&&y>29.3&&y<33.2)id='ponte';else if(y>29.6&&y<33.4&&az>10.2&&((x>36&&x<66)||(x>-72&&x<-28)))id='bote';else if(x>95)id='proa';else if(x<-104)id='popa';}
  else if(id==='casco'){if(lp.x>95)id='proa';else if(lp.x<-104)id='popa';}
  if(S.fp&&P[id]&&P[id].g==='s'){S.sel=[id];openTab('ficha');return;}
  if(!P[id])continue;/* a pé, clicar no casco ou na superestrutura não pinta a peça de azul */if(S.walk&&!S.visit)return;/* por fora: nome exato no ponto tocado, sem tingir a peça de azul */if(['casco','superestrutura','conves','proa','popa','ponte','cavername'].includes(id)){S.pick=pickOut(lp,m.userData.pid);S.pickKeep=1;try{select([id]);}finally{S.pickKeep=0;}return;}select([id]);return;}
 select([]);}
let flT=0;function flash(t){/* a pé, o letreiro do canto é refeito a cada quadro: o aviso entra por ele */HUDD.fl=t;HUDD.flt=performance.now()+3500;const w=$('#where small');if(!w)return;w.textContent=t;clearTimeout(flT);flT=setTimeout(()=>{if(S.walk==='ponte')applyLook();},3500);}
/* ângulo próprio de cada peça para "Enquadrar": [rumo a partir de boreste (positivo para a proa), inclinação, distância, modo, sem mar]. Antes a câmera guardava o
   ângulo que estava e a peça ficava atrás do casco, debaixo da água ou fora do quadro */
const FOC={casco:[.5,1.3,190],proa:[.85,1.22,62],popa:[-.85,1.22,62],quilha:[.55,1.72,120,0,1],cavername:[.9,1.3,80,0,1],anteparas:[.35,1.2,150,0,1],portas:[.3,1.2,60,0,1],conves:[.6,.85,110],fundo:[.7,1.15,90,0,1],superestrutura:[.45,1.15,120],chamine:[.7,1.2,95],chamine4:[-.6,1.2,95],
 mastro:[-.7,1.25,95],gavea:[1.0,1.2,26],antena:[.35,1.25,170],bote:[.25,1.2,34],ancora:[.9,1.25,34],corrente:[.8,.8,34],conves_eq:[-.5,1.0,60],apito:[1.1,1.2,46],lampadaMorse:[.5,1.15,16],cadeiras:[.05,1.2,11],foguetes:[.3,1.1,9],portaGavea:[1.35,1.25,9],sino:[1.35,1.2,9],leme:[-.65,1.42,46,0,1],helice:[-.55,1.42,36,0,1],ponte:[1.2,1.15,40],camarotes:[.2,1.2,60,0,1],ponteAtrac:[-.6,1.05,22],
 caldeira:[.5,1.15,46],fornalha:[1.25,1.35,20],carvao:[.5,1.15,60],dutos:[.35,1.2,70],salaCald:[.5,1.05,70],maquina:[.5,1.2,42],bielas:[.35,1.3,24],turbina:[.35,1.15,34],rotor:[.4,1.2,26],condensador:[.5,1.2,34],valvulas:[.5,1.1,28],salaMaq:[.5,1.1,66],telegrafoM:[.15,.95,15],dinamo:[.5,1.15,28],refrig:[-.6,1.2,20],bombas:[.5,1.1,46],bombasC:[.5,1.1,46],evapor:[.5,1.1,30],fugas:[.5,1.1,46],guinchos:[.5,1.1,16],dinamoE:[.5,1.1,24],saidasRe:[.5,1.1,34],escClar:[.5,1.1,40],tanques:[.3,1.93,300],eixo:[-.4,1.2,52],tubos:[.4,1.15,70]};
/* peças dentro da casa do leme: por fora só se vê o teto; o botão leva o visitante até elas */
const FOCW={telefones:'Ver de perto na casa do leme',quadroWTD:'Ver de perto na casa do leme',wtd:'Ver de perto na casa do leme',interiorComando:'Entrar na casa do leme',cadeiras:'Ver de perto no convés'};
/* peças de máquinas com ambiente que se percorre a pé: além do enquadramento, a entrada */
const FOCR={dinamo:['dinamos','Entrar na sala dos dínamos',1],caldeira:['caldeiras','Caminhar pelas caldeiras'],fornalha:['caldeiras','Caminhar até as fornalhas'],carvao:['caldeiras','Caminhar pelas caldeiras'],maquina:['maquinas','Caminhar pela casa de máquinas'],bielas:['maquinas','Caminhar pela casa de máquinas'],valvulas:['maquinas','Caminhar pela casa de máquinas'],telegrafoM:['maquinas','Caminhar pela casa de máquinas']};
/* clique por fora do navio: em vez de marcar o casco inteiro, diz o que foi tocado (convés, bordo e, pela planta do museu, o ambiente que fica por trás) */
function pickOut(lp,id){const x=lp.x,y=lp.y,az=Math.abs(lp.z),s=lp.z<0?-1:1,bd=az<1.2?'':s>0?'boreste':'bombordo',dk=['BT','A','B','C','D','E','F','G'],N=[];let d=null;
 if(y<WL-.2)N.push('Obras vivas do casco',bd);
 else{/* alturas dos conveses medidas no modelo, por fora */const YO=[28.6,25.4,22.6,19.9,17.3,14.7,12.2,0];d=dk[YO.findIndex(v=>y>=v)]||'G';if(id!=='casco'&&y>32.2&&x>-75&&x<70)N.push('Teto das casas do convés dos Botes');else if(x>129)N.push('Roda de proa');else{N.push(d==='BT'?'Convés dos Botes':'Convés '+d,bd);if(x>95&&y>20)N.push('castelo de proa');else if(x<-104&&y>20)N.push('tombadilho da popa');}}
 let z=null,bz=-1;if(d)ZD.forEach(q=>{if(q[1]!==d||x<q[2]-.5||x>q[3]+.5)return;const a=s>0?q[5]:-q[4];if(a<=0)return;const v=Math.min(a,az+.5)*10-(q[3]-q[2])*.02;if(v>bz){bz=v;z=q[0];}});
 return{p:lp.clone(),n:N.filter(Boolean),z,t:performance.now()+7000};}
let _pk=null;function pickTag(w,h){if(!_pk){_pk=document.createElement('div');_pk.className='pkTag';lblBox.appendChild(_pk);}adrTick();const q=S.pick||ADR.mk;if(!q||S.visit||S.fp||S.tab==='sink'||S.tab==='flood'||(q.t&&performance.now()>q.t)){_pk.style.display='none';return;}if(_pk.q!==q){_pk.q=q;_pk.innerHTML=q.n.map(t=>'<span>'+esc(t)+'</span>').join('<i>·</i>');}const s=scr(q.p,w,h);if(!s){_pk.style.display='none';return;}_pk.style.display='';_pk.style.transform='translate(-50%,-130%) translate('+s[0].toFixed(1)+'px,'+s[1].toFixed(1)+'px)';}
function select(ids,focus){S.sel=ids;if(!S.pickKeep)S.pick=null;if(focus&&ids.length)S.dry=!!(FOC[ids[0]]||[])[4];applyLook();if(ids.length){openTab('ficha');if(focus){const p=P[ids[0]],q=FOC[ids[0]]||(FOCW[ids[0]]?FOC.ponte:null),o={t:root.localToWorld(anchor(p)),r:Math.max(p.r,rFor(p.r*.5)*.55)};if(q&&(S.mode!=='blueprint'||ids[0]==='tanques')){o.th=root.rotation.y+q[0];o.ph=q[1];o.r=Math.max(q[2],rFor(q[2]*.5)*.62);}fly(o,800);}}else if(S.tab==='ficha'){hist.length=0;closeSheet();}}
/* explodido: o modelo divide o casco em duas metades e o convés superior; pedaços da amurada branca e lascas do casco na roda de proa
   ficaram nas peças erradas e, separados, aparecem como recortes serrilhados. Somem enquanto o navio está explodido. */
let _exFr=null;function exFrag(){if(!_exFr){_exFr=[];items.forEach(it=>{if(it.id!=='casco')return;it.o.traverse(m=>{if(!m.isMesh)return;const n=(m.material&&m.material.name)||'',hd=/hdeck/.test(m.name);if(hd&&/^distortfin/.test(n))_exFr.push(m);});});items.forEach(it=>{if(it.id==='conves')it.o.traverse(m=>{if(m.userData.exOff)_exFr.push(m);});});}const v=S.ex<.04;_exFr.forEach(m=>m.visible=v);/* cordame (estais e cabos das chaminés): liga peças que se afastam em alturas diferentes e atravessaria os conveses */const rg=root.getObjectByName('G_rig');if(rg)rg.visible=v;}
function anchor(p){const v=p.av.clone();if(p.it)v.addScaledVector(p.it.ex,S.ex);return v;}
function goto(id,room){S.pick=null;const p=P[id];if(!p)return;
 if(FOCW[id]&&GL&&(WALK.ponte.spots&&WALK.ponte.spots[id]||NAV_SPOTS[id])){S.sel=[id];walk('ponte:'+id);if(window.innerWidth>=900)openTab('ficha');return;}
 if(p.walk||(room&&p.walkLabel)){S.sel=[id];if(S.tab)closeSheet();walk(p.walk||'ponte:'+id);return;}
 /* instalações técnicas já navegáveis: busca direta, sem abrir o corte como destino. */
 if(room&&(id==='salaMaq'||id==='salaCald')){walk(id==='salaMaq'?'maquinas':'caldeiras');S.sel=[id];if(window.innerWidth>=900)openTab('ficha');return;}
 /* na maquete dos conveses, a lista de ambientes aponta a sala no lugar dela; a visita sai do Andar aqui */
 if(S.mq&&!room&&p.g==='z'&&mqFoco(id))return;
 /* na busca, um ambiente que tem cenário 3D abre direto o cenário (a planta continua acessível pela ficha) */
 if((room||S.tab==='deck'||S.mode==='conveses')&&p.set&&SETS[p.set]){visit(p.set,id);S.sel=[id];if(!S.fp||window.innerWidth>=900)openTab('ficha');return;}
 if(p.g==='s'){visit(p.set,id);S.sel=[id];if(!S.fp||window.innerWidth>=900)openTab('ficha');return;}
 if(p.g==='z'&&!MQ.off){mqAbre(0,id);return;}
 if(p.g==='z'){S.deck=p.deck;setMode('conveses',true);S.sel=[id];applyLook();openTab('ficha');fly({t:anchor(p),th:cam.aspect<1?-PI/2:.001,ph:.45,r:Math.max(p.r*1.7,rFor(p.r)*.9)},800);return;}
 if(S.visit||S.walk||S.gavea||S.mode==='conveses')setMode(p.g==='m'?'maq':'navio',true);
 if(p.g==='m'&&S.mode==='navio'&&!S.bp)setMode('maq',true);else if(id==='tanques'&&!S.bp)setMode('blueprint',true);else if(p.g==='i'&&S.mode==='navio'&&!S.bp){S.ax='z';S.cutV=50;setMode('corte',true);}
 select([id],true);}

/* ================= LEGENDAS ================= */
const LG={navio:'',blueprint:'e',corte:'im',explodido:'em',conveses:'z',maq:'m',cald:'m'},lblBox=$('#labels'),lbls=[];
ORDER.forEach(id=>{const p=P[id];if(p.g==='s')return;const b=document.createElement('button');b.className='lbl'+(p.g==='z'?' z':'');b.dataset.id=id;b.innerHTML='<i>'+p.i+'</i><span>'+p.n+'</span>';b.addEventListener('click',()=>{histNav();goto(id);});lblBox.appendChild(b);lbls.push({b:b,p:p,id:id});});
const dimEls=DIMS.map(d=>{const e=document.createElement('div');e.className='dim';e.textContent=d[1];lblBox.appendChild(e);return{e:e,v:d[0]};});
const tv=new T.Vector3();
function scr(v,w,h){tv.copy(v);root.localToWorld(tv);tv.project(cam);if(tv.z>1||tv.z<-1||Math.abs(tv.x)>1.05||Math.abs(tv.y)>1.05)return null;return[(tv.x*.5+.5)*w,(-tv.y*.5+.5)*h];}
function labelsUpdate(){const w=cv.clientWidth,h=cv.clientHeight;pickTag(w,h);const g=LG[S.mode]||'',wide=w>=900,placed=[],off=S.visit||S.fp||S.tab==='flood'||S.tab==='sink';
 const cand=[];lbls.forEach(l=>{const p=l.p,sel=!S.pick&&S.sel.indexOf(l.id)>=0;let on=!off&&((S.labels&&g.indexOf(p.g)>=0)||sel);if(on&&p.g==='z'&&(S.mode!=='conveses'||p.deck!==S.deck))on=false;
  if(on&&!sel&&p.it&&p.it.inner&&!p.it.o.visible)on=false;if(on&&!sel&&S.cut&&p.it&&clip.distanceToPoint(p.av)<-.5)on=false;const s=on?scr(anchor(p),w,h):null;if(!s){l.b.style.display='none';return;}cand.push({l:l,s:s,sel:sel,z:p.g==='z'});});
 /* lb: escadas que só existem na visita a pé; cedem a etiqueta às peças que aparecem nesta vista */cand.sort((a,b)=>(b.sel-a.sel)||((a.l.p.lb||0)-(b.l.p.lb||0)));
 cand.forEach(c=>{const s=c.s;if(!c.sel)for(let i=0;i<placed.length;i++){const q=placed[i],dx=Math.abs(q[0]-s[0]),dy=Math.abs(q[1]-s[1]);if((wide||c.z)?(dx<(c.z&&!wide?64:110)&&dy<18):(dx<26&&dy<26)){c.l.b.style.display='none';return;}}
  placed.push(s);c.l.b.style.display='';c.l.b.style.transform='translate(-50%,-50%) translate('+s[0].toFixed(1)+'px,'+s[1].toFixed(1)+'px)';});
 wlab.forEach(l=>{if(!l.on||S.tab!=='sink'){l.e.style.display='none';return;}tv.copy(l.v).project(cam);if(tv.z>1||Math.abs(tv.x)>1.05||Math.abs(tv.y)>1.05){l.e.style.display='none';return;}l.e.style.display='';l.e.style.transform='translate(-50%,-50%) translate('+((tv.x*.5+.5)*w).toFixed(1)+'px,'+((-tv.y*.5+.5)*h).toFixed(1)+'px)';});
 dimEls.forEach(d=>{const s=(S.bp&&S.exT===0&&!S.visit)?scr(d.v,w,h):null;if(!s){d.e.style.display='none';return;}d.e.style.display='';d.e.style.transform='translate(-50%,-50%) translate('+s[0].toFixed(1)+'px,'+s[1].toFixed(1)+'px)';});}

/* ================= ÁUDIO (só após um toque do usuário) ================= */
let AC=null,audioAway=document.hidden,audioWasRunning=false;function ac(){if(audioAway||document.hidden)return null;try{if(!AC)AC=new (window.AudioContext||window.webkitAudioContext)();if(AC.state==='suspended')AC.resume().catch(()=>{});}catch(e){AC=null;}return AC;}
function audioHide(){if(audioAway)return;audioAway=true;audioWasRunning=!!AC&&AC.state==='running';if(AC&&AC.suspend)AC.suspend().catch(()=>{});if(typeof mus!=='undefined'&&mus.a){clearInterval(mus.tm);mus.a.pause();}}
function audioShow(){if(document.hidden||!audioAway)return;audioAway=false;if(audioWasRunning&&AC)AC.resume().catch(()=>{});audioWasRunning=false;if(typeof mus!=='undefined'&&mus.on&&mus.a){musPoe(musGain());mus.a.play().catch(()=>{mus.on=false;musUI();});}}
document.addEventListener('visibilitychange',()=>{if(document.hidden)audioHide();else audioShow();});window.addEventListener('pagehide',audioHide);window.addEventListener('pageshow',audioShow);document.addEventListener('freeze',audioHide);document.addEventListener('resume',audioShow);
function tone(f,dur,type,vol,at){const a=AC;if(!a)return;try{const o=a.createOscillator(),g=a.createGain(),t=a.currentTime+(at||0);o.type=type||'sine';o.frequency.value=f;g.gain.setValueAtTime(vol||.12,t);g.gain.exponentialRampToValueAtTime(.0008,t+dur);o.connect(g);g.connect(out());o.start(t);o.stop(t+dur+.02);}catch(e){}}
let BUS=null;function bus(){if(!BUS){BUS=AC.createBiquadFilter();BUS.type='lowpass';BUS.frequency.value=20000;BUS.Q.value=.4;const c=AC.createDynamicsCompressor();c.threshold.value=-12;c.knee.value=8;c.ratio.value=4;BUS.connect(c);c.connect(AC.destination);}return BUS;}
/* curvas de volume: a metade do controle já é um nível suave */
const ambG=v=>.42*Math.pow(v/100,2.6),fxG=v=>v<=0?0:.95*Math.pow(v/100,3.4);
/* muda o nível de um canal. Tira antes o que estava agendado: uma subida já marcada (ao ligar o som, ao fechar o ingresso) vencia o mudo e o canal continuava soando */
function auNivel(p,v,k){const t=AC.currentTime,a=p.value;p.cancelScheduledValues(t);p.setValueAtTime(a,t);p.setTargetAtTime(v,t,k);if(v<=0)p.setValueAtTime(0,t+k*9);}
/* mudo geral, no alto-falante: cala os quatro canais (efeitos, som ambiente, músicas e hino) e guarda como cada um estava. O que começar depois já nasce calado, porque todo
   som passa por um desses canais. Ao desligar, cada canal volta ao estado e ao volume de antes */
function auCala(){S.geral={a:S.ambMute,h:mus.mute,m:MUS.calado};S.fxMute=S.ambMute=mus.mute=true;MUS.calado=MUS.calado||true;auPoe();}
function auVolta(){const g=S.geral;S.geral=null;S.fxMute=false;if(g){if(S.ambMute)S.ambMute=g.a;if(mus.mute)mus.mute=g.h;if(MUS.calado)MUS.calado=g.m;}auPoe();}
function auPoe(){fxApply();ambApply();if(mus.on)musFade(musGain(),120);musUI();auMusica();}
let MG=null;function out(){if(!MG){MG=AC.createGain();MG.gain.value=fxG(S.fxMute?0:S.fxV);MG.connect(bus());}return MG;}
const bell=()=>{tone(1400,.5,'sine',.1);tone(2100,.35,'sine',.05);};
/* sino náutico e apito a vapor de três notas - sons sintetizados (Web Audio), não gravações */
const fx={bell:0,wh:0};
/* sino da gávea: cada toque move o badalo até o bojo (0,16 s), o som sai no impacto e o badalo volta oscilando;
   uma série de toques em andamento bloqueia outra (botão repetido ou o toque automático do naufrágio) */
const BELL={hit:-1e9,until:0,SW:.16};
function bellStrike(vol){BELL.hit=performance.now();fx.bell=1;setTimeout(()=>{if(!sndPlay('bell',vol,6))bellSynth();},BELL.SW*1000);}
function ringN(n,vol){const now=performance.now();if(now<BELL.until)return false;BELL.until=now+n*1000+350;for(let k=0;k<n;k++)setTimeout(()=>bellStrike(vol),k*1000);return true;}
function ringBell(n){ac();return ringN(n||1,.42);}
function bellStep(dt){if(!GLX.bellCl)return;const u=(performance.now()-BELL.hit)/1000,S0=BELL.SW;let a=0,v=0;
 if(u<S0){const x=u/S0;a=.43*x*x*(3-2*x)*(.6+.4*x);}else if(u<3){const w=u-S0;a=.43*Math.exp(-w*6.5)*Math.cos(w*11);v=.014*Math.exp(-w*4.5)*Math.sin(w*70);}
 GLX.bellCl.rotation.z=a;GLX.bellBody.rotation.x=v;
 /* cabo do badalo: corda flexível (pontos com gravidade e comprimento fixo). Puxada para vante antes de cada toque, ela balança e assenta depois */
 const R=GLX.bellRope;if(!R||!R.on||!dt)return;const P=R.P,O=R.O,N=P.length,h=1/120,n=Math.min(8,Math.ceil(Math.min(dt,.07)/h)),pull=u<S0*1.15?16:0,t=performance.now()/1000;
 for(let s=0;s<n;s++){P[0].set(Math.sin(a)*.3,-.075-Math.cos(a)*.3,0);
  for(let i=1;i<N;i++){const p=P[i],o=O[i],vx=(p.x-o.x)*.986,vy=(p.y-o.y)*.986,vz=(p.z-o.z)*.986;o.copy(p);const fx=(i>N*.55?pull:0)+.06*Math.sin(t*.7+i*.4),fz=.05*Math.sin(t*.53+i*.3);p.x+=vx+fx*h*h;p.y+=vy-9.8*h*h;p.z+=vz+fz*h*h;}
  for(let it=0;it<6;it++)for(let i=1;i<N;i++){const A=P[i-1],B=P[i],dx=B.x-A.x,dy=B.y-A.y,dz=B.z-A.z,d=Math.hypot(dx,dy,dz)||1e-6,f=(d-R.seg)/d;if(i===1){B.x-=dx*f;B.y-=dy*f;B.z-=dz*f;}else{A.x+=dx*f*.5;A.y+=dy*f*.5;A.z+=dz*f*.5;B.x-=dx*f*.5;B.y-=dy*f*.5;B.z-=dz*f*.5;}}}
 for(let i=0;i<N-1;i++){const A=P[i],B=P[i+1],m=R.M[i];m.position.set((A.x+B.x)/2,(A.y+B.y)/2,(A.z+B.z)/2);_rv.set(B.x-A.x,B.y-A.y,B.z-A.z);const L=_rv.length();m.scale.set(1,L,1);m.quaternion.setFromUnitVectors(_ry,_rv.multiplyScalar(-1/L));}
 R.knot.position.copy(P[N-1]);}
const _rv=new T.Vector3(),_ry=new T.Vector3(0,1,0);
let wh=null;
function whStart(){const a=ac();if(wh)return;const w=wh={t0:performance.now(),nodes:[],out:null,end:false};fx.wh=99;setTimeout(()=>{if(wh===w)whStop();},12000);if(!a)return;
 try{const t=a.currentTime,out=a.createGain(),lp=a.createBiquadFilter();lp.type='lowpass';lp.frequency.value=900;lp.connect(out);out.connect(window.__out());out.gain.setValueAtTime(.0001,t);out.gain.exponentialRampToValueAtTime(.22,t+.35);
  [98,123.5,147,196.5].forEach((f,i)=>{const o=a.createOscillator(),g=a.createGain();o.type=i<3?'sawtooth':'triangle';o.frequency.setValueAtTime(f*.93,t);o.frequency.linearRampToValueAtTime(f,t+.5);g.gain.value=i<3?.5:.25;o.connect(g);g.connect(lp);o.start(t);w.nodes.push(o);});
  const n=a.createBufferSource(),b=a.createBuffer(1,a.sampleRate*2|0,a.sampleRate),d=b.getChannelData(0);for(let i=0;i<d.length;i++)d[i]=Math.random()*2-1;n.buffer=b;n.loop=true;const bp=a.createBiquadFilter();bp.type='bandpass';bp.frequency.value=2600;bp.Q.value=.6;const ng=a.createGain();ng.gain.value=.16;n.connect(bp);bp.connect(ng);ng.connect(out);n.start(t);w.nodes.push(n);w.out=out;}catch(e){}}
function whStop(){const w=wh;if(!w||w.end)return;w.end=true;const wait=Math.max(0,.9-(performance.now()-w.t0)/1000);
 setTimeout(()=>{fx.wh=.5;const a=AC;try{if(a&&w.out){const t=a.currentTime,g=w.out.gain;g.cancelScheduledValues(t);g.setValueAtTime(Math.max(.0002,g.value),t);g.exponentialRampToValueAtTime(.0001,t+.5);w.nodes.forEach(n=>{if(n.frequency)n.frequency.linearRampToValueAtTime(n.frequency.value*.95,t+.5);n.stop(t+.56);});}}catch(e){}setTimeout(()=>{if(wh===w)wh=null;},570);},wait*1000);}
function blowWhistle(d){if(hornOnce())return;whStart();const w=wh;setTimeout(()=>{if(wh===w)whStop();},(d||2.6)*1000);}
const SND={};function sndLoad(k,u){if(SND[k])return;try{if(!AC)AC=new (window.AudioContext||window.webkitAudioContext)();}catch(e){return;}const o=SND[k]={b:null,v:[],q:[]};fetch(u).then(r=>{if(!r.ok)throw 0;return r.arrayBuffer();}).then(ab=>new Promise((res,rej)=>AC.decodeAudioData(ab,res,rej))).then(b=>{o.b=b;const q=o.q.splice(0);q.forEach(x=>{if(performance.now()-x[2]<1800)sndPlay(k,x[0],x[1]);});}).catch(()=>{o.bad=1;const q=o.q.splice(0);if(q.length&&o.fb)o.fb();});}
function sndPlay(k,vol,max){const o=SND[k];if(!o||o.bad||!AC)return 0;if(!o.b){if(o.q.length<3)o.q.push([vol,max,performance.now()]);return -1;}o.v=o.v.filter(x=>!x.done);while(o.v.length>=max){const x=o.v.shift();try{const t=AC.currentTime;x.g.gain.cancelScheduledValues(t);x.g.gain.setValueAtTime(x.g.gain.value,t);x.g.gain.linearRampToValueAtTime(0,t+.45);x.n.stop(t+.5);}catch(e){}}const n=AC.createBufferSource(),g=AC.createGain();n.buffer=o.b;g.gain.value=vol;n.connect(g);g.connect(out());const x={n:n,g:g,done:false};n.onended=()=>{x.done=true;};n.start();o.v.push(x);return o.b.duration;}
function sndInit(){sndLoad('bell','assets/audio/ship/sino-titanic.mp3');sndLoad('horn','assets/audio/ship/apito-titanic.mp3');sndLoad('carro','assets/audio/ship/buzina-renault.mp3');}
sndInit();window.addEventListener('pointerdown',function f2(){window.removeEventListener('pointerdown',f2);ac();sndInit();});
function bellSynth(){[[1,.2,2.6],[2.76,.11,1.7],[5.4,.06,1.1],[8.93,.03,.6]].forEach(q=>tone(590*q[0],q[2],'sine',q[1]));}
function bellOnce(){ac();press('#bBell');ringN(1,.42);}
/* âncoras: u = 0 recolhida no escovém … 1 a ~22 m abaixo da linha d'água; a corrente sai do escovém até a manilha */
const ANC={u:0,dir:0,lk:0,spl:0,ctrl:null};const _am=new T.Matrix4(),_aq=new T.Quaternion(),_aq2=new T.Quaternion(),_av=new T.Vector3(),_ad=new T.Vector3(),_ay=V(0,1,0),_as=V(1,1,1);
/* comando do molinete: 1 = arriar, -1 = içar, 0 = parar. O painel só abre ao tocar na máquina */
function ancGo(d){if(!GLX.anc||(d>0&&ANC.u>=1)||(d<0&&ANC.u<=0)||d===ANC.dir)return;ac();const was=ANC.dir;ANC.dir=d;ancSnd(!d&&was?'stop':'start');ancUI();}
function ancPanel(on,out){let p=$('#ancP');if(!on){if(p)p.classList.remove('show');ANC.pan=0;dpadUp();return;}
 if(!p){p=document.createElement('div');p.id='ancP';p.setAttribute('role','group');p.setAttribute('aria-label','Comando do molinete');
  p.innerHTML='<b>'+ic('anchor')+' Molinete</b><button data-an="1">Baixar</button><button data-an="0">Parar</button><button data-an="-1">Recolher</button><button data-an="v" aria-label="Ver por fora" title="Ver por fora">'+ic('eye')+'</button><button class="x" data-an="x" title="Fechar" aria-label="Fechar">'+ic('x')+'</button>';
  p.addEventListener('click',e=>{e.stopPropagation();const b=e.target.closest('button');if(!b)return;const k=b.dataset.an;if(k==='x')ancPanel(false);else if(k==='v'){setMode('navio',true);ancPanel(true,1);fly({t:V(129,16,3),th:.62,ph:1.42,r:30},1600);}else ancGo(+k);});
  $('#bottom').parentNode.appendChild(p);}
 ANC.pan=out?2:1;p.querySelector('[data-an="v"]').style.display=out?'none':'';p.classList.add('show');p.style.bottom=($('#bottom').offsetHeight+14)+'px';ancUI();dpadUp();}
function actIc(a,v,lbl){if(a==='visit'||a==='walk')return'walk';if(a==='whistle')return'horn';if(a==='night')return'moon';if(a==='gavea')return'eye';if(a==='go')return'target';if(a==='cam')return'gear';if(a==='fundo')return'layers';
 if(a==='mode')return{navio:'ship',corte:'cut',explodido:'explode',blueprint:'grid',conveses:'layers'}[v]||'eye';
 if(a==='tab')return{tele:/^Leme/.test(lbl||'')?'helm':'telegraph',flood:'drop',rota:'pin',sink:'waves',morse:'morse',lift:'lift',comp:'columns'}[v]||'info';return null;}
function ancUI(){$$('#ancP [data-an],#navAnc [data-an]').forEach(b=>{const d=+b.dataset.an;if(isNaN(d))return;b.classList.toggle('on',d!==0&&d===ANC.dir);b.disabled=(d>0&&ANC.u>=1)||(d<0&&ANC.u<=0)||(!d&&!ANC.dir);});}
function ancSnd(k){const a=AC;if(!a||!S.snd)return;try{const t=a.currentTime,o=k==='splash'?agua().s:out(),n=(D,f,ty,q,v,at)=>{const s=a.createBufferSource();s.buffer=crBuf(a,4.6);const fl=a.createBiquadFilter();fl.type=ty;fl.frequency.value=f;fl.Q.value=q;const g=a.createGain();g.gain.setValueAtTime(.0001,t+at);g.gain.linearRampToValueAtTime(v,t+at+.004);g.gain.exponentialRampToValueAtTime(.0001,t+at+D);s.connect(fl);fl.connect(g);g.connect(o);s.start(t+at,Math.random()*3,D+.05);};
 if(k==='link'){n(.05,1500+Math.random()*1800,'bandpass',7,.11,0);n(.08,420+Math.random()*160,'bandpass',4,.06,.005);}
 else if(k==='start'){n(.35,260,'lowpass',.7,.26,0);n(.12,1100,'bandpass',5,.12,.02);n(.5,140,'lowpass',.7,.12,.06);}
 else if(k==='stop'){n(.5,180,'lowpass',.7,.3,0);n(.16,900,'bandpass',6,.14,.01);n(.2,2300,'bandpass',9,.06,.03);}
 else if(k==='splash'){n(1.4,700,'lowpass',.6,.2,0);n(.7,2400,'bandpass',.8,.07,.02);}}catch(e){}}
/* caminho da âncora: o anete corre pelo eixo do tubo, passa pela boca do escovém, contorna o lábio de baixo e segue a prumo. A cruz vai à frente pelo mesmo
   caminho, então a haste faz a curva sozinha, sem girar solta no ar. A amarra sai do centro da boca (medida no modelo) e dobra sobre o mesmo lábio */
const _ac=new T.Vector3(),_ab=new T.Vector3();
function ancPath(A){const s=A.s,qx=129.2,qy=19.82,Q=V(qx,qy,s*(hb(qx,qy)+.3)),M_=V(129.27,20.86,s*(hb(129.27,20.86)-.34));
 A.Q=Q;A.c=new T.CatmullRomCurve3([A.A0,A.A0.clone().lerp(A.H,.5),A.H,Q,V(Q.x,Q.y-1.1,Q.z),V(Q.x,Q.y-2.4,Q.z)],false,'centripetal');A.c.arcLengthDivisions=240;A.cL=A.c.getLength();A.hL=A.A0.distanceTo(A.H);A.X=A.cL+(Q.y-2.4)+22;
 A.k=new T.CatmullRomCurve3([M_,V(129.25,20.35,s*(hb(129.25,20.35)-.02)),V(Q.x+.02,Q.y+.22,Q.z-s*.05),Q,V(Q.x,Q.y-.7,Q.z)],false,'centripetal');A.kL=A.k.getLength();
 A.e=ancAt(A,A.len,new T.Vector3()).sub(A.A0).normalize();
 /* fundo da boca do escovém: escurece do lábio para dentro */
 const w=ctex(128,128,(c,w,h)=>{const g=c.createRadialGradient(64,64,6,64,64,63);g.addColorStop(0,'rgba(0,0,0,1)');g.addColorStop(.55,'rgba(0,0,0,.96)');g.addColorStop(.82,'rgba(0,0,0,.6)');g.addColorStop(1,'rgba(0,0,0,0)');c.clearRect(0,0,w,h);c.fillStyle=g;c.fillRect(0,0,w,h);});
 const d=new T.Mesh(new T.CircleGeometry(1,36),new T.MeshBasicMaterial({map:w,transparent:true,depthWrite:false,polygonOffset:true,polygonOffsetFactor:-2,polygonOffsetUnits:-2}));d.scale.set(.5,.98,1);d.position.copy(M_);
 const n=V(.42,-.3,s).normalize(),up=V(-.24,1,0).normalize(),X=up.clone().cross(n).normalize(),Y=n.clone().cross(X);d.quaternion.setFromRotationMatrix(new T.Matrix4().makeBasis(X,Y,n));d.userData.noEdge=true;A.g.add(d);}
function ancAt(A,x,o){return x>=A.cL?o.set(A.Q.x,A.Q.y-2.4-(x-A.cL),A.Q.z):A.c.getPointAt(Math.max(0,x)/A.cL,o);}
function ancK(A,x,o){return x>=A.kL?o.set(A.Q.x,A.Q.y-.7-(x-A.kL),A.Q.z):A.k.getPointAt(Math.max(0,x)/A.kL,o);}
/* respingo: gotas que sobem do ponto em que a cruz fura a água e caem de volta, mais a espuma do próprio mar */
const ASP={n:170,p:null,t:9};
function ancSpray(dt){const L=GLX.anc;if(!ASP.p){if(ASP.t>3)return;const g=new T.BufferGeometry();g.setAttribute('position',new T.BufferAttribute(new Float32Array(ASP.n*6),3));ASP.v=new Float32Array(ASP.n*6);
  const m=new T.PointsMaterial({size:.62,map:ctex(32,32,c=>{const q=c.createRadialGradient(16,16,1,16,16,15);q.addColorStop(0,'rgba(255,255,255,.95)');q.addColorStop(.5,'rgba(235,246,255,.5)');q.addColorStop(1,'rgba(235,246,255,0)');c.fillStyle=q;c.fillRect(0,0,32,32);}),transparent:true,depthWrite:false});ASP.p=new T.Points(g,m);ASP.p.frustumCulled=false;root.add(ASP.p);}
 if(ASP.t>2.6){ASP.p.visible=false;return;}const a=ASP.p.geometry.attributes.position.array,v=ASP.v;
 if(ASP.t===0)L.slice(0,2).forEach((A,j)=>{for(let i=0;i<ASP.n;i++){const k=(j*ASP.n+i)*3,q=Math.random()*6.283,r=.25+Math.random()*.7,u=Math.random();a[k]=A.Q.x+Math.cos(q)*r;a[k+1]=WL;a[k+2]=A.Q.z+Math.sin(q)*r;v[k]=Math.cos(q)*(.5+1.9*u);v[k+1]=3+6*Math.random()*(1-.5*u);v[k+2]=Math.sin(q)*(.5+1.9*u);}});
 ASP.t+=dt;for(let k=0;k<a.length;k+=3){v[k+1]-=9.8*dt;a[k]+=v[k]*dt;a[k+1]=Math.max(WL-.6,a[k+1]+v[k+1]*dt);a[k+2]+=v[k+2]*dt;}
 ASP.p.geometry.attributes.position.needsUpdate=true;ASP.p.visible=!S.bp;ASP.p.material.opacity=Math.max(0,1-ASP.t/2.4);}
function ancStep(dt){const L=GLX.anc;if(!L)return;if(!L[0].c)L.forEach(ancPath);
 /* a velocidade cresce e morre aos poucos: a máquina embala e o freio segura */
 ANC.v=ANC.v||0;ANC.v+=((ANC.dir>0?2.6:ANC.dir<0?-1.9:0)-ANC.v)*Math.min(1,dt*(ANC.dir?1.1:3.2));if(!ANC.dir&&Math.abs(ANC.v)<.01)ANC.v=0;
 if(ANC.v){ANC.u=Math.max(0,Math.min(1,ANC.u+ANC.v/L[0].X*dt));if((ANC.dir>0&&ANC.u>=1)||(ANC.dir<0&&ANC.u<=0)){ANC.dir=0;ANC.v=0;ancSnd('stop');ancUI();}}
 const u=ANC.u;let len=0;
 L.forEach(A=>{const x=u*A.X,P=A.a.position;ancAt(A,x,P);ancAt(A,x+A.len,_ac).sub(P).normalize();A.a.quaternion.setFromUnitVectors(A.e,_ac);
  /* pendurada, balança de leve */
  if(x>A.cL)A.a.quaternion.multiply(_aq.setFromAxisAngle(_ay,.05*Math.sin(performance.now()/1300+A.s)*Math.min(1,(x-A.cL)*.4)));
  len=x;ANC.out=x-A.hL;const kr=A.kL-.7+(A.Q.y-P.y),nL=x>A.hL&&P.y<A.Q.y?Math.max(0,Math.min(A.ch.instanceMatrix.count,Math.floor((kr-.1)/.31)+1)):0;
  for(let i=0;i<nL;i++){const q=kr-.1-i*.31;ancK(A,q,_av);ancK(A,q+.12,_ab);ancK(A,q-.12,_ad).sub(_ab).normalize();_aq.setFromUnitVectors(_ay,_ad);_aq2.setFromAxisAngle(_ad,i%2?PI/2:0).multiply(_aq);_am.compose(_av,_aq2,_as);A.ch.setMatrixAt(i,_am);}A.ch.count=nL;A.ch.instanceMatrix.needsUpdate=true;});
 const lk=Math.floor(len/.31);if(lk!==ANC.lk&&ANC.v&&u>.02)ancSnd('link');ANC.lk=lk;
 const cy=L[0].a.position.y-L[0].len;if(ANC.v>0&&cy<WL&&!ANC.spl){ANC.spl=1;ancSnd('splash');ANC.sT=performance.now();ASP.t=0;}if(cy>WL+.5)ANC.spl=0;
 if(S.tab==='sink'){if(ASP.p)ASP.p.visible=false;ASP.t=9;}else ancSpray(dt);
 if(ANC.sT&&S.tab!=='sink'){const k=1-(performance.now()-ANC.sT)/3600;const U=seaMat.uniforms;if(k>0)U.uC2.value.set(L[1].Q.x,L[1].Q.z,.85*k);else{U.uC2.value.set(0,0,0);ANC.sT=0;}}}
function bell3(){ac();if(ringN(3,.26))setTimeout(()=>phoneRing(true),3300);}
function sndFade(k,ft){const o=SND[k];if(!o||!AC)return;o.q.length=0;const t=AC.currentTime;(o.v||[]).forEach(x=>{if(x.done)return;try{x.g.gain.cancelScheduledValues(t);x.g.gain.setValueAtTime(x.g.gain.value,t);x.g.gain.linearRampToValueAtTime(0,t+ft);x.n.stop(t+ft+.05);}catch(e){}x.done=true;});}
function hornOnce(){ac();press('#bHorn');const d=sndPlay('horn',.4,3);if(d>0){fx.wh=Math.min(d,8);return true;}if(d<0){fx.wh=3.8;return true;}return false;}
function press(q){const b=$(q);if(!b)return;b.classList.remove('hit');void b.offsetWidth;b.classList.add('hit');clearTimeout(b._ht);b._ht=setTimeout(()=>b.classList.remove('hit'),520);}
/* chaves Willett-Bruce da ponte: segurar a alavanca mantém o apito (a gravação é repetida enquanto estiver segura); a chave automática toca 8–10 s a cada minuto */
const WB={hold:false,t0:0,ac:0,pid:null};
function wbDown(){ac();WB.hold=true;WB.t0=performance.now();if(!hornOnce())whStart();}
function wbUp(){if(!WB.hold)return;WB.hold=false;if(wh)whStop();const hd=(performance.now()-WB.t0)/1000;setTimeout(()=>{if(WB.hold)return;sndFade('horn',.4);fx.wh=Math.min(fx.wh,.4);},Math.max(0,700-hd*1000));}
function wbBlast(){if(!hornOnce())blowWhistle(8);setTimeout(()=>{if(S.wbAuto)hornOnce();},3500);}
function wbAuto(){S.wbAuto=!S.wbAuto;WB.ac=0;if(S.wbAuto)wbBlast();flash(S.wbAuto?'Temporizador do apito ligado: um sinal de 8 a 10 s a cada minuto, como em cerração':'Temporizador do apito desligado');}
function holdWh(el){if(!el)return;el.addEventListener('pointerdown',e=>{e.preventDefault();if(hornOnce()){el.dataset.f='1';return;}el.dataset.f='';whStart();});['pointerup','pointerleave','pointercancel'].forEach(v=>el.addEventListener(v,()=>{if(!el.dataset.f)whStop();}));el.addEventListener('keydown',e=>{if(e.key===' '||e.key==='Enter')blowWhistle();});}
window.__out=()=>out();
/* ambientação: mar, água no casco e máquinas - sintetizados (ruído filtrado), sem arquivos de áudio */
const amb={sea:null,wash:null,eng:null};let AG=null;function aout(){if(!AG){AG=AC.createGain();AG.gain.value=0;AG.gain.setTargetAtTime(S.tk?0:ambG(S.ambMute?0:S.ambV),AC.currentTime+.05,.9);AG.connect(ambDuck());}return AG;}
/* segunda torneira do som ambiente, só para a cena do desenho; o volume escolhido pelo visitante continua em AG */
let AMBD=null;function ambDuck(){if(!AMBD){AMBD=AC.createGain();AMBD.gain.value=1;AMBD.connect(bus());}return AMBD;}
function ambStart(){const a=ac();if(!a||amb.sea)return;try{const n=a.createBufferSource(),b=a.createBuffer(1,a.sampleRate*3|0,a.sampleRate),d=b.getChannelData(0);let l=0;for(let i=0;i<d.length;i++){l=.97*l+.03*(Math.random()*2-1);d[i]=l*6;}n.buffer=b;n.loop=true;
  const lp=a.createBiquadFilter();lp.type='lowpass';lp.frequency.value=520;amb.sea=a.createGain();amb.sea.gain.value=0;n.connect(lp);lp.connect(amb.sea);const seaMod=a.createGain();seaMod.gain.value=1;amb.sea.connect(seaMod);seaMod.connect(aout());
  [[.09,.28],[.143,.18]].forEach(q=>{const o=a.createOscillator(),g=a.createGain();o.frequency.value=q[0];g.gain.value=q[1];o.connect(g);g.connect(seaMod.gain);o.start();});
  const bp=a.createBiquadFilter();bp.type='bandpass';bp.frequency.value=1500;bp.Q.value=.6;amb.wash=a.createGain();amb.wash.gain.value=0;n.connect(bp);bp.connect(amb.wash);amb.wash.connect(aout());
  amb.eng=a.createGain();amb.eng.gain.value=0;amb.eo=[[41,'sine',1],[61.5,'triangle',.5]].map(q=>{const o=a.createOscillator(),g=a.createGain();o.type=q[1];o.frequency.value=q[0];g.gain.value=q[2];o.connect(g);g.connect(amb.eng);o.start();return o;});
  {const cb=a.createBiquadFilter();cb.type='bandpass';cb.frequency.value=240;cb.Q.value=1.4;const cg=a.createGain();cg.gain.value=.5;amb.lfo=a.createOscillator();amb.lfo.frequency.value=5;const lg=a.createGain();lg.gain.value=.5;amb.lfo.connect(lg);lg.connect(cg.gain);amb.lfo.start();const cv2=a.createGain();cv2.gain.value=2.2;n.connect(cb);cb.connect(cg);cg.connect(cv2);cv2.connect(amb.eng);
   const hp=a.createBiquadFilter();hp.type='highpass';hp.frequency.value=3200;amb.hiss=a.createGain();amb.hiss.gain.value=0;n.connect(hp);hp.connect(amb.hiss);amb.hiss.connect(aout());}
  /* som da máquina: tudo passa por um passa-baixas, e as batidas surdas de cada manivela vêm de um laço de duas voltas a 75 rpm, no ritmo desigual dos
     ângulos reais das manivelas (0°, 106°, 206° e 260°). Sintetizado; não há gravação das máquinas do Titanic */
  amb.elp=a.createBiquadFilter();amb.elp.type='lowpass';amb.elp.frequency.value=420;amb.elp.Q.value=.4;amb.eng.connect(amb.elp);amb.elp.connect(aout());
  {const o=a.createBufferSource(),b=engLoop(a),l1=a.createBiquadFilter(),l2=a.createBiquadFilter();[l1,l2].forEach(f=>{f.type='lowpass';f.frequency.value=230;f.Q.value=.5;});amb.thud=a.createGain();amb.thud.gain.value=0;o.buffer=b;o.loop=true;o.connect(l1);l1.connect(l2);l2.connect(amb.thud);amb.thud.connect(aout());o.start();amb.tsrc=o;}
  n.start();}catch(e){}}
function engLoop(a){const sr=a.sampleRate,R=60/75,N=Math.round(sr*R*2),b=a.createBuffer(1,N,sr),d=b.getChannelData(0);let l=0,m=0;
 for(let q=0;q<2;q++)[[0,.8,58],[106,.9,50],[206,1,43],[260,.95,46]].forEach(([g,v,f],i)=>{const t0=(q+g/360)*R,k0=Math.round(t0*sr),L=Math.round(.62*sr);
  for(let k=0;k<L;k++){const t=k/sr,at=Math.min(1,t/.03),e=at*Math.exp(-t*7.5);l+=.02*(Math.random()*2-1-l);/* harmônicos graves: sem eles a batida some em alto-falante pequeno */const u=2*PI*(f*t+3.2*(1-Math.exp(-t*9))/9*4);d[(k0+k)%N]+=v*e*(Math.sin(u)*.5+Math.sin(2*u)*.42+Math.sin(3*u)*.4*Math.exp(-t*4)+Math.sin(4*u)*.3*Math.exp(-t*8)+l*2.6);}});
 /* chiado grave do vapor e ronco contínuo, sem emenda no laço */
 for(let k=0;k<N;k++){const t=k/N;m+=.012*(Math.random()*2-1-m);d[k]+=.16*Math.sin(2*PI*t*Math.round(37*R*2))+.1*Math.sin(2*PI*t*Math.round(74*R*2)+1)+m*1.4*(.6+.4*Math.sin(2*PI*t*4));}
 let p=0;for(let k=0;k<N;k++)p=Math.max(p,Math.abs(d[k]));for(let k=0;k<N;k++)d[k]*=.9/p;return b;}
let camUW=false;function ambStep(){if(AC&&BUS){const y=cam.position.y,sink=S.tab==='sink'&&sk.t>=161.5,un=sink||((sea.visible||S.fp)&&!S.visit&&(camUW?y<WL+.35:y<WL-.6));if(un!==camUW){camUW=un;BUS.frequency.setTargetAtTime(un?380:20000,AC.currentTime,un?.25:.45);}}
 if(!amb.sea||!AC)return;const t=AC.currentTime,inS=!!S.visit||S.walk==='maquinas'||S.walk==='caldeiras'||(S.walk==='ponte'&&F.p.x>68.7&&F.p.x<77.3&&F.p.y>29.3&&Math.abs(F.p.z)<2.9),uw=camUW,v=Math.min(1,Math.abs(sim.kn)/22),r=Math.min(1,Math.abs(sim.rpm)/75);
 amb.sea.gain.setTargetAtTime(inS?.012+.15*EMB.k:uw?.03:.2,t,.45);amb.wash.gain.setTargetAtTime(inS?.003*v:uw?0:.03+.2*v,t,.45);const mq=S.walk==='caldeiras'&&cmdInMaq(),dead=S.tab==='sink'&&sk.t>=161.5;amb.eng.gain.setTargetAtTime(dead?0:r*(mq?.07:S.ghost?.12:inS?.04:uw?.05:.035),t,.6);if(amb.thud){/* mais forte ao lado das máquinas; nas salas de caldeiras chega de longe */const dm=mq?Math.max(0,-54-F.p.x):0,far=S.walk==='caldeiras'&&!mq?Math.max(0,1-(F.p.x+33)/60):0;amb.thud.gain.setTargetAtTime(dead?0:Math.min(1,r*1.6)*(mq?.42/(1+dm*.12):far*.14),t,.5);amb.elp.frequency.setTargetAtTime(mq?200:420,t,.4);amb.tsrc.playbackRate.setTargetAtTime(Math.max(.25,Math.min(1.15,Math.abs(sim.rpm)/75)),t,.5);}if(amb.lfo){const ar=Math.abs(sim.rpm);amb.lfo.frequency.setTargetAtTime(Math.max(.3,ar/60*4),t,.4);amb.eo[0].frequency.setTargetAtTime(30+ar*.15,t,.5);amb.eo[1].frequency.setTargetAtTime(45+ar*.22,t,.5);amb.hiss.gain.setTargetAtTime(inS||uw?0:.008+.012*sim.burn,t,.8);}}
function ambApply(){const v=S.ambMute?0:S.ambV,w=$('#ambW');w.classList.toggle('mut',v<=0);w.style.setProperty('--v',S.ambV/100);$('#bAmb').classList.toggle('on',v>0);$('#ambM').classList.toggle('on',S.ambMute);$('#ambM').title=S.ambMute?'Reativar o som ambiente':'Silenciar o som ambiente';$('#bAmb').title='Som ambiente (mar, água no casco, máquinas) - '+(v>0?'volume '+S.ambV+'%':'silenciado');if(v>0){ac();ambStart();}if(AG&&AC&&!S.tk)auNivel(AG.gain,ambG(v),.12);if(AGUA&&AC)[AGUA.s,AGUA.r].forEach(q=>auNivel(q.gain,v>0?1:0,.08));}
function ambVol(v){v=Math.max(0,Math.min(100,Math.round(v)));S.ambV=v;if(v>0){S.ambMute=false;S.ambPrev=v;}ambApply();}
$('#bAmb').addEventListener('click',e=>{e.stopPropagation();$('#fxW').classList.remove('open');$('#ambW').classList.toggle('open');volIdle();if(!S.ambMute&&S.ambV>0){ac();ambStart();}});
{const tr=$('#ambS');let did=null;const mv=e=>{const r=tr.getBoundingClientRect(),hz=r.width>r.height,q=hz?(e.clientX-r.left-9)/(r.width-18):1-(e.clientY-r.top-9)/(r.height-18);ambVol(q*100);};
 tr.addEventListener('pointerdown',e=>{e.preventDefault();e.stopPropagation();did=e.pointerId;/* de onde o arraste partiu: é para lá que o som volta depois de ir até o zero */if(S.ambV>0)S.ambAnt=S.ambV;try{tr.setPointerCapture(did);}catch(_){}mv(e);});tr.addEventListener('pointermove',e=>{if(e.pointerId===did)mv(e);});['pointerup','pointercancel','lostpointercapture'].forEach(v=>tr.addEventListener(v,e=>{if(e.pointerId===did)did=null;}));
 tr.addEventListener('keydown',e=>{const d={ArrowUp:5,ArrowRight:5,ArrowDown:-5,ArrowLeft:-5}[e.key];if(d){ambVol(S.ambV+d);e.preventDefault();e.stopPropagation();}});
 $('#ambM').addEventListener('click',e=>{e.stopPropagation();if(did!==null)return;if(S.ambMute||S.ambV<=0){S.ambMute=false;if(S.ambV<=0)S.ambV=S.ambAnt||S.ambPrev||50;}else S.ambMute=true;ambApply();});}
$('#ambW').addEventListener('pointerdown',e=>{e.stopPropagation();volIdle();});
window.addEventListener('pointerdown',()=>{$('#ambW').classList.remove('open');$('#fxW').classList.remove('open');});
/* os painéis de volume se recolhem sozinhos depois de alguns segundos sem uso */
let volT=0;function volIdle(){clearTimeout(volT);volT=setTimeout(()=>{$('#ambW').classList.remove('open');$('#fxW').classList.remove('open');},4500);}
/* efeitos sonoros (apito, sino, telégrafo, foguetes, colisão, ruídos do naufrágio): volume próprio, independente da ambientação */
function fxApply(){const v=S.fxMute?0:S.fxV,w=$('#fxW');w.classList.toggle('mut',v<=0);w.style.setProperty('--v',S.fxV/100);$('#fxM').classList.toggle('on',S.fxMute);$('#fxM').title=S.fxMute?'Reativar todos os sons':'Silenciar todos os sons';$('#bFx').innerHTML=ic(v>0?'vol':'volOff');$('#bFx').title='Efeitos sonoros (apito, sino, telégrafo, foguetes) - '+(v>0?'volume '+S.fxV+'%':'silenciados');if(MG&&AC)auNivel(MG.gain,fxG(v),.08);}
function fxVol(v){v=Math.max(0,Math.min(100,Math.round(v)));S.fxV=v;if(v>0){S.fxPrev=v;if(S.fxMute){auVolta();return;}}fxApply();}
$('#bFx').addEventListener('click',e=>{e.stopPropagation();$('#ambW').classList.remove('open');$('#fxW').classList.toggle('open');volIdle();});
{const tr=$('#fxS');let did=null;const mv=e=>{const r=tr.getBoundingClientRect(),hz=r.width>r.height,q=hz?(e.clientX-r.left-9)/(r.width-18):1-(e.clientY-r.top-9)/(r.height-18);fxVol(q*100);};
 tr.addEventListener('pointerdown',e=>{e.preventDefault();e.stopPropagation();did=e.pointerId;if(S.fxV>0)S.fxAnt=S.fxV;try{tr.setPointerCapture(did);}catch(_){}mv(e);volIdle();});tr.addEventListener('pointermove',e=>{if(e.pointerId===did){mv(e);volIdle();}});['pointerup','pointercancel','lostpointercapture'].forEach(v=>tr.addEventListener(v,e=>{if(e.pointerId===did){did=null;ac();tone(880,.12,'sine',.08);}}));
 tr.addEventListener('keydown',e=>{const d={ArrowUp:5,ArrowRight:5,ArrowDown:-5,ArrowLeft:-5}[e.key];if(d){fxVol(S.fxV+d);e.preventDefault();e.stopPropagation();}});
 $('#fxM').addEventListener('click',e=>{e.stopPropagation();if(did!==null)return;if(S.fxMute||S.fxV<=0){if(S.fxV<=0)S.fxV=S.fxAnt||S.fxPrev||50;auVolta();}else auCala();volIdle();});}
$('#fxW').addEventListener('pointerdown',e=>{e.stopPropagation();volIdle();});fxApply();ambApply0();
function ambApply0(){const w=$('#ambW');w.style.setProperty('--v',S.ambV/100);$('#bAmb').title='Som ambiente (mar, água no casco, máquinas) - volume '+S.ambV+'%';}
/* celular: a coluna de botões rola na vertical entre o topo e o painel aberto; as pontas somem em degradê */
{const sd=$('#side'),fade=()=>{const mx=sd.scrollHeight-sd.clientHeight;sd.style.setProperty('--mt',sd.scrollTop>2?'26px':'0px');sd.style.setProperty('--mb',mx>2&&sd.scrollTop<mx-2?'26px':'0px');},
 /* a coluna fica sempre numa fileira só, no tamanho normal. Quando a tela é baixa (celular ou janela reduzida), ela se limita ao espaço
    até a barra de baixo (ou até o painel aberto, no celular) e passa a deslizar com o dedo ou a roda do mouse, com esmaecimento nas pontas */
 fit=()=>{const dk=window.innerWidth>=900,sh=$('#sheet'),on=!dk&&sh.classList.contains('show');
  /* mede pelos próprios botões (offsetTop), sem limpar a altura: assim a posição da rolagem é preservada */
  const padded=!dk||sd.classList.contains('scr'),r=sd.getBoundingClientRect(),lim=(on?sh.getBoundingClientRect().top:$(document.body.classList.contains('naufragio')?'#nfX':'#tools').getBoundingClientRect().top)-8,av=Math.max(96,lim-r.top-(padded?8:0));
  const kids=[...sd.children].filter(e=>e.offsetParent),nat=kids.length?Math.max(...kids.map(e=>e.offsetTop+e.offsetHeight))+4-(padded?(dk?10:8):0):0;
  if(!dk&&sd.classList.contains('scr'))sd.classList.remove('scr');if(dk){const need=nat>av;if(sd.classList.contains('scr')!==need)sd.classList.toggle('scr',need);if(!need){if(sd.style.maxHeight)sd.style.maxHeight='';sd.style.setProperty('--mt','0px');sd.style.setProperty('--mb','0px');return;}}
  /* A folga de pintura não desloca os botões nem reduz o espaço útil de rolagem. */
  const mh=(av+16)+'px';if(sd.style.maxHeight!==mh)sd.style.maxHeight=mh;fade();};
 sd.addEventListener('scroll',fade,{passive:true});window.addEventListener('resize',()=>setTimeout(fit,60));new MutationObserver(()=>{fit();setTimeout(fit,320);}).observe($('#sheet'),{attributes:true,attributeFilter:['class']});new MutationObserver(()=>setTimeout(fit,260)).observe(sd,{attributes:true,attributeFilter:['class'],subtree:true});setTimeout(fit,400);window.__sideFit=fit;}
window.addEventListener('pointerdown',function f1(){window.removeEventListener('pointerdown',f1);if(!S.ambMute&&S.ambV>0){ac();ambStart();}});
function rudUI(){const ir=$('#iRud'),l=$('#lRud');if(ir){ir.value=nav.rud;ir.style.setProperty('--r',(nav.rud*6)+'deg');}if(l)l.textContent=nav.rud===0?'a meio':Math.abs(nav.rud)+'° a '+(nav.rud>0?'boreste':'bombordo');}

/* imagens históricas (Wikimedia Commons, domínio público): arquivo local em assets/images/historical, com reserva on-line */
/* ================= REFERÊNCIAS =================
   Uma lista só, em sete categorias. Cada item: título, autor, endereço e licença. O que não foi confirmado leva “a verificar”; nada é presumido. */
const REF_V='a verificar',REFS=[
['Referências históricas',[
 ['Encyclopedia Titanica','Artigos, planos e biografias','https://www.encyclopedia-titanica.org/'],
 ['Titanic Inquiry Project','Inquéritos britânico e americano de 1912','https://www.titanicinquiry.org/'],
 ['The Shipbuilder, número especial de 1911','Reprodução em GG Archives','https://www.ggarchives.com/OT/Titanic/25-ImageLibrary/TheShipbuilder-06-PassengerAccommodation.html'],
 ['Relatório britânico de 1912, acomodações','Cozinha e refeitórios da tripulação, máquinas das amarras e saídas de emergência','https://www.titanicinquiry.org/BOTInq/BOTReport/botRepAccomo.php'],
 ['Relatório britânico de 1912, eletricidade','Sala dos dínamos principais','https://www.titanicinquiry.org/BOTInq/BOTReport/botRepElec.php'],
 ['The Shipbuilder, 1911, equipamento elétrico','Oito guindastes elétricos Stothert & Pitt','https://www.ggarchives.com/OT/Titanic/25-ImageLibrary/TheShipbuilder-07-ElectricalEquipment.html'],
 ['Royal Museums Greenwich, Aquitania (1914)','Guindastes de convés em navio equivalente','https://www.rmg.co.uk/collections/objects/rmgc-object-20657'],
 ['Rivet Counter','Guia de modelistas: bancos dos conveses','https://rivet-counter.com/Tutorial/Alteration_Pages/10Benches.html'],
 ['','O interior das bases dos guindastes e a mobília e o equipamento da cozinha, dos refeitórios, da sala do molinete e das áreas da tripulação são aproximações históricas: não foi achado inventário nem fotografia deles.'],
 ['Proa em construção, Harland & Wolff, outubro de 1910','Fotografia da proa. Data informada pelo autor do museu; o catálogo da Getty a data só como 1910','https://www.gettyimages.ca/detail/news-photo/the-prow-of-the-titanic-under-construction-at-harland-and-news-photo/527962488','Direitos da fotografia'],
 ['Fotografia de Francis Browne, 10 de abril de 1912','Álbum do padre Browne, que embarcou em Southampton nesse dia · reprodução em GG Archives','https://www.ggarchives.com/OT/Titanic/25-ImageLibrary/FatherBrowne.html','Direitos da fotografia'],
 ['The Shipbuilder, 1911, âncoras e escovéns','Âncora central de 15 1/2 toneladas no poço acima da roda de proa; âncoras laterais nos escovéns','https://www.ggarchives.com/OT/Titanic/25-ImageLibrary/TheShipbuilder-08-WorkingArrangements.html'],
 ['','A forma, o tamanho e o interior da abertura da roda de proa são os do modelo 3D, com acabamento do museu: não foi achado desenho cotado.'],
 ['Norway Heritage','Descrição técnica de época','https://www.norwayheritage.com/p_ship.asp?sh=titan'],
 ['Royal Museums Greenwich','Coleção de bússolas e instrumentos','https://www.rmg.co.uk/collections/objects/rmgc-object-7120'],
 ['Science Museum Group','Aparelhos Marconi','https://collection.sciencemuseumgroup.org.uk/objects/co8405154/marconi-magnetic-detector-or-the-maggie'],
 ['Estudos de Bob Read','Escotilhas e grades da classe Olympic','https://rms-titanic.fr/otb/glossaire/titanic_hatches.pdf'],
 ['Bob Read, D.M.D.','Paint Color and Application to Titanic’s Winches (fotografias e reconstrução, figs. 7 e 18)','https://titanic-cad-plans.website/wp-content/uploads/2024/11/Winch-article.pdf'],
 ['The Shipbuilder, 1911','Building of the Hulls (chapas do casco e superestrutura)','https://www.encyclopedia-titanica.org/building-of-the-hulls.html'],
 ['Bob Read, D.M.D.','The External Appearance of Titanic’s Expansion Joints (planta Harland & Wolff nº 401)','https://titanic-cad-plans.website/wp-content/uploads/2023/06/Expansion-joints-revised.pdf'],
 ['Titanic Piano Blog','Os cinco pianos Steinway de bordo','https://titanicpiano.blog/2012/03/23/titanics-first-class-pianos/'],
 ['Wikipedia - Titanic','Visão geral','https://en.wikipedia.org/wiki/Titanic','CC BY-SA 4.0']]],
['Referências cinematográficas',[
 ['Titanic (1997)','Direção de James Cameron · desenho de produção de Peter Lamont','https://www.imdb.com/title/tt0120338/','Obra protegida'],
 ['American Film Institute','Titanic (1997) no AFI Catalog · contextualização cinematográfica','https://catalog.afi.com/Catalog/MovieDetails/55202'],
 ['Entertainment Weekly','Autoria do desenho de Rose','https://ew.com/movies/james-cameron-drew-rose-sketch-titanic/'],
 ['Roteiro de Titanic (1997)','Referências narrativas do colar e da cena do desenho','https://www.titanicnorden.com/filmen/manus.html'],
 ['','A sala e o primeiro quarto da suíte, a pasta, o colar e a cena The Portrait são homenagens ao filme, não registros históricos do navio. Os ambientes e os móveis foram modelados pelo museu.']]],
['Trilhas sonoras',[
 ['The Portrait · Rose','James Horner, 1997','','Obras protegidas; arranjo MIDI e autorização'],
 ['My Heart Will Go On','James Horner e Will Jennings, 1997','','Obra protegida; arranjo MIDI e autorização'],
 ['Nearer, My God, to Thee','Letra de Sarah Flower Adams, 1841 · regência de Randy Miller, Varèse Sarabande, 1998','','Autorização da gravação'],
 ['An Irish Party in Third Class','Arranjo MIDI identificado como Corgeous Studios','','Licença'],
 ['Für Elise','Ludwig van Beethoven','','Domínio público; arranjo MIDI'],
 ['Barcarolle, Op. 60','Frédéric Chopin','','Domínio público; arranjo MIDI'],
 ['The Blue Danube','Johann Strauss II','','Domínio público; arranjo MIDI'],
 ['The Entertainer · Maple Leaf Rag','Scott Joplin','','Domínio público'],
 ['Valse Septembre · Wedding Dance','Autoria','','Licença']]],
['Efeitos sonoros',[
 ['Apito e sino do navio','Gravações fornecidas pelo autor do museu','','Origem e licença'],
 ['Violino e violoncelo: FluidR3_GM','Frank Wen · notas da coleção MIDI.js Soundfonts','https://github.com/gleitz/midi-js-soundfonts','MIT · CC BY 3.0'],
 ['Mar, máquinas, portas, lápis, jogos e demais sons','Síntese do próprio museu']]],
['Imagens e ilustrações',[
 ['Fotografias e desenhos históricos','Wikimedia Commons · autoria indicada em cada ficha','https://commons.wikimedia.org/wiki/Category:RMS_Titanic','Domínio público ou sem restrições conhecidas'],
 ['Plano de perfil e fotografia da popa','Arquivos fornecidos pelo autor do museu','','Origem e licença'],
 ['Baralho do vinte e um','Vecteezy.com','https://www.vecteezy.com','Licença gratuita com crédito; tipo de licença'],
 ['Pasta de desenho, quadros, tapetes e estampas','Desenhos do próprio museu']]],
['Recursos tridimensionais',[
 ['RMS Titanic 1912','Renan_1912 · dividido em partes e adaptado pelo museu','https://sketchfab.com/3d-models/rms-titanic-1912-fe1019b8f4bf46eea28cdb7a866f05e0','CC BY 4.0|http://creativecommons.org/licenses/by/4.0/'],
 ['Heart of the Ocean','Martin Wörister · só o formato do arquivo foi convertido','https://skfb.ly/CQtR','CC BY-NC-ND 4.0|http://creativecommons.org/licenses/by-nc-nd/4.0/'],
 ['Querubim da Grande Escadaria','Modelo do autor do museu, feito com ajuda de IA'],
 ['Iceberg','Arquivo fornecido pelo autor do museu','','Origem e licença'],
 ['Interiores, móveis e máquinas','Modelagem do próprio museu, por código']]],
['Bibliotecas e tecnologias',[
 ['three.js r128 e GLTFLoader','Autores do three.js','https://threejs.org/','MIT'],
 ['meshoptimizer','Arseny Kapoulkine','https://github.com/zeux/meshoptimizer','MIT'],
 ['Barlow e Barlow Condensed','Jeremy Tribby','https://fonts.google.com/specimen/Barlow','SIL OFL 1.1'],
 ['IBM Plex Mono','IBM','https://fonts.google.com/specimen/IBM+Plex+Mono','SIL OFL 1.1'],
 ['Contornos de países para o idioma','Natural Earth','https://www.naturalearthdata.com/','Domínio público']]]];
function refHTML(){const A=(u,t)=>'<a href="'+u+'" target="_blank" rel="noopener">'+esc(t)+'</a>';
 const V=/^(Origem|Licença$|Autorização)|arranjo MIDI|tipo de licença/;
 return '<h4>Referências</h4><div class="refs">'+REFS.map(c=>'<details class="moreInfo"><summary><span>'+esc(c[0])+'</span></summary><ul>'+c[1].map(r=>{const l=r[3]?r[3].split('|'):null,q=l&&V.test(l[0]),au=r[1]==='Autoria';
  return '<li>'+(r[0]?(r[2]?A(r[2],r[0]):'<b>'+esc(r[0])+'</b>'):'')+'<span>'+esc(r[1])+'</span>'+(au?'<em>'+REF_V+'</em>':'')+(l?'<i>'+(l[1]?A(l[1],l[0]):esc(l[0]))+'</i>'+(q?'<em>'+REF_V+'</em>':''):'')+'</li>';}).join('')+'</ul></details>').join('')+'</div>';}
const HIMG={dep:{f:'RMS Titanic 3.jpg',l:'exterior/titanic-partida-southampton-1912.jpg',t:'Fotografia de 1912.',c:'O Titanic deixa Southampton em 10 de abril de 1912.',a:'F. G. O. Stuart · domínio público'},
 launch:{f:'RMS Titanic ready for launch, 1911.jpg',l:'construction/titanic-pronto-para-lancamento-1911.jpg',t:'Fotografia de 1911.',c:'O casco na carreira do estaleiro Harland & Wolff, pronto para o lançamento.',a:'Robert John Welch, fotógrafo da Harland & Wolff · domínio público'},
 stern:{f:'View of the stern and rudder of the Olympic in drydock.png',l:'engineering/olympic-popa-leme-helices-1911.png',t:'Fotografia de 1911 - navio gêmeo.',c:'Popa, leme e hélices do Olympic em dique seco. Não se conhecem fotografias das hélices do Titanic.',a:'Coleção George Grantham Bain, Biblioteca do Congresso dos EUA · sem restrições conhecidas'},
 gym:{f:'Titanic gymnasium.jpg',l:'interiors/titanic-ginasio-1912.jpg',t:'Imagem de 1912.',c:'O ginásio, em folheto da White Star Line.',a:'White Star Line, “White Star Line Triple Screw Steamers” · domínio público'},
 stair:{f:'Drawing of the Grand Staircase onboard the RMS Titanic from the 1912 promotional booklet.jpg',l:'interiors/grande-escadaria-desenho-1912.jpg',t:'Desenho de época, não fotografia.',c:'A Grande Escadaria num folheto promocional de 1912. Não se conhecem fotografias da escadaria do Titanic.',a:'White Star Line · domínio público'},
 berg:{f:'Titanic iceberg.jpg',l:'documents/iceberg-prinz-adalbert-1912.jpg',t:'Fotografia de abril de 1912.',c:'Iceberg fotografado do vapor Prinz Adalbert, apontado como o provável iceberg da colisão.',a:'Comissário-chefe do Prinz Adalbert · domínio público'},
 trials:{f:'RMS Titanic sea trials April 2, 1912.jpg',l:'exterior/titanic-provas-de-mar-1912.jpg',t:'Fotografia de 1912.',c:'O Titanic no início das provas de mar, em 2 de abril de 1912.',a:'Autor desconhecido, via Arquivos Nacionais dos EUA · domínio público'}};
HIMG.ninho={f:"Titanic Bridge and Crow's Nest.jpg",l:'exterior/titanic-gavea-ponte-1912.jpg',t:'Fotografia de 10 de abril de 1912.',c:'O cesto do vigia no mastro de proa, à frente da ponte, na saída de Southampton.',a:'F. G. O. Stuart · domínio público'};
HIMG.ninhoD={f:"Titanic Bridge and Crow's Nest.jpg",l:'exterior/titanic-gavea-detalhe-1912.jpg',t:'Ampliação da mesma fotografia.',c:'O cesto de chapa clara, com dois homens dentro, a borda do piso sob ele e o traço de um tirante até o mastro. O grão é do original.',a:'F. G. O. Stuart · domínio público · recorte do museu'};
HIMG.naufP={f:'Titanic wreck bow.jpg',l:'documents/naufragio-proa-2004.jpg',t:'Fotografia de junho de 2004.',c:'A proa no fundo do mar. O mastro caiu para trás e o cesto do vigia não existe mais. Não encontramos foto do cesto no naufrágio com uso livre; esta mostra a área do navio à frente dele.',a:'Cortesia de NOAA, Institute for Exploration e University of Rhode Island · domínio público'};
HIMG.stairO={f:"Olympic's 1st Class Grand Staircase Boat Deck Level.jpg",l:'interiors/olympic-escadaria-conves-botes.jpg',t:'Fotografia de época - navio gêmeo.',c:'A Grande Escadaria do Olympic, no nível do convés dos Botes. Não se conhecem fotografias da escadaria do Titanic.',a:'William H. Rau · domínio público'};
HIMG.poolO={f:'Swimming pool of the RMS Olympic.jpg',l:'interiors/olympic-piscina.jpg',t:'Fotografia de época - navio gêmeo.',c:'A piscina do Olympic. A do Titanic era muito parecida.',a:'Publicada por John Bernard Walker · domínio público'};
HIMG.poolT={f:'Titanic Swimming pool.png',l:'interiors/titanic-piscina.png',t:'Fotografia de época.',c:'Imagem catalogada no Wikimedia Commons como a piscina do Titanic.',a:'Atribuída a Francis Browne · domínio público'};
HIMG.bathO={f:'RMS Olympic Turkish bath cooling-room.jpg',l:'interiors/olympic-banho-turco.jpg',t:'Fotografia de época - navio gêmeo.',c:'A sala de repouso dos banhos turcos do Olympic. A do Titanic tinha a mesma decoração, com arranjo próprio.',a:'Autor desconhecido · domínio público'};
HIMG.plan={f:'',l:'blueprints/titanic-perfil-planos-1911.jpg',t:'Desenho técnico de época.',c:'Perfil longitudinal do Titanic com conveses, caldeiras e máquinas, no estilo dos planos publicados em 1911.',a:'Arquivo fornecido pelo autor do museu (“Titanic Original Plans”); origem exata não verificada'};HIMG.sternU={f:'',l:'engineering/popa-leme-dique-seco.jpg',t:'Fotografia de época.',c:'Popa, leme e hélices de um navio da classe Olympic em dique seco. Não foi confirmado se é o Titanic ou o Olympic.',a:'Arquivo fornecido pelo autor do museu; autoria não verificada'};
const HMAP={querubim:['stairO','stair'],z_pisc:['poolT','poolO'],z_turco:'bathO',conves:'plan',anteparas:'plan',portas:'plan',fundo:'plan',casco:['dep','plan'],proa:'dep',superestrutura:'dep',chamine:'trials',chamine4:'trials',mastro:'trials',quilha:'launch',cavername:'launch',helice:'stern',leme:['sternU','stern'],popa:'stern',z_gin:'gym',z_esc:'stair',z_esc_b:'stair',gavea:['berg','ninho','ninhoD','naufP'],sino:'berg'},HSET={ginasio:'gym',escadaria:'stair',piscina:'poolT',turco:'bathO'};
function lbOpen(src,cap){const l=$('#lb');l.querySelector('img').src=src;l.querySelector('p').textContent=cap||'';l.classList.add('on');}
/* ampliação: com várias fotos na ficha, deslizar para o lado (ou as setas do teclado) passa de uma para a outra; o toque simples fecha */
const LBS={x:0,y:0,mv:0};
function lbPasso(d){const l=$('#lb'),im=l.querySelector('img'),F=[...document.querySelectorAll('figure.hist')].filter(f=>f.querySelector('img')),i=F.findIndex(f=>f.querySelector('img').src===im.src),f=F[i+d];if(i<0||!f)return false;
 const q=(x,o)=>{im.style.transform='translateX('+x+'px)';im.style.opacity=o;};im.style.transition='transform .16s ease-in,opacity .16s';q(-46*d,0);
 setTimeout(()=>{im.style.transition='none';lbOpen(f.querySelector('img').src,f.dataset.cap);q(46*d,0);im.offsetWidth;im.style.transition='transform .34s cubic-bezier(.2,1.1,.36,1),opacity .24s';q(0,1);},160);return true;}
{const l=$('#lb');l.style.touchAction='pan-y pinch-zoom';l.addEventListener('pointerdown',e=>{LBS.x=e.clientX;LBS.y=e.clientY;LBS.mv=0;});l.addEventListener('pointerup',e=>{const dx=e.clientX-LBS.x;if(Math.abs(dx)>42&&Math.abs(dx)>1.4*Math.abs(e.clientY-LBS.y)){LBS.mv=performance.now();lbPasso(dx<0?1:-1);}});l.querySelector('img').draggable=false;
 window.addEventListener('keydown',e=>{if(!l.classList.contains('on')||!/^Arrow(Left|Right)$/.test(e.key))return;e.preventDefault();e.stopImmediatePropagation();lbPasso(e.key==='ArrowRight'?1:-1);},true);}
$('#lb').addEventListener('click',()=>{if(LBS.mv&&performance.now()-LBS.mv<400)return;$('#lb').classList.remove('on');});
/* ================= PAINEL / ABAS ================= */
const sheet=$('#sheet'),pDyn=$('#pDyn'),hist=[];let histLock=false;
const snap=()=>({tab:S.tab,cat:S.cat,sel:S.sel.slice()});
function histNav(){if(S.tab&&sheet.classList.contains('show'))hist.push(snap());else hist.length=0;}
function goBack(){const h=hist.pop();if(!h){if(S.tab==='cat')openTab('explorar');return;}histLock=true;S.cat=h.cat;S.sel=h.sel;openTab(h.tab);histLock=false;}
const TITLES={ficha:'Ficha',explorar:'Explorar o navio',cat:'Explorar',busca:'Buscar',tele:'Navegar',morse:'Telegrafia Marconi',lamp:'Lâmpada de sinais Morse',flood:'Simulação de alagamento',rota:'Viagem inaugural',comp:'As três classes',deck:'Planta do convés',gavea:'Gávea',sobre:'Sobre o modelo',lift:'Elevador',sink:'Naufrágio · 14–15 de abril de 1912'};
/* entrada no naufrágio sem corte nem tela preta: o último quadro fica por cima e se dissolve (só quando se vem de dentro de um ambiente ou
   da caminhada, em que a câmera muda de lugar), o dia escurece aos poucos enquanto a câmera voa até a posição e um aviso pequeno
   acompanha o preparo. O preparo pesado (sombras e materiais) acontece com o aviso já na tela */
/* troca de cena (modelo, ângulo ou estado do navio): escurece em azul, prepara tudo com a tela coberta, já com a câmera no lugar,
   e só clareia depois que o primeiro quadro pronto foi desenhado */
const CENA={tok:0,in:false};
function cenaDo(fn,msg){const f=$('#fade'),c=$('#cenaT'),tok=++CENA.tok;f.classList.add('cena');void f.offsetWidth;f.classList.add('on');c.textContent=msg||'';c.classList.toggle('on',!!msg);
 /* demora: o timão gira sobre o véu */const lt=setTimeout(()=>{if(tok!==CENA.tok)return;if(!c.querySelector('.helm')){const h=document.querySelector('#wait .helm');if(h)c.appendChild(h.cloneNode(true));}c.classList.add('lento');},1100);
 const end=()=>{clearTimeout(lt);c.classList.remove('lento');f.classList.remove('on');c.classList.remove('on');setTimeout(()=>{if(tok===CENA.tok)f.classList.remove('cena');},620);};
 const go=()=>{if(tok!==CENA.tok)return;CENA.in=true;try{fn();}catch(e){console.error(e);}finally{CENA.in=false;}
  if(tween){const o=tween.to;C.t.copy(o.t);C.th=o.th;C.ph=o.ph;C.r=o.r;tween=null;}if(S.mode!=='explodido'&&S.ex!==S.exT){/* as peças voltam junto com o número: antes ficavam separadas */exSet(S.exT);applyLook();}
  /* clareia quando já houver três quadros prontos e dois seguidos sem engasgo (limite de 1,6 s além deles) */
  const n=WAIT.frame+3,t0=performance.now();let ok=0,tp=t0,t3=0;const out=t=>{if(tok!==CENA.tok)return;const now=performance.now();ok=now-tp<90?ok+1:0;tp=now;if(WAIT.frame>=n&&!t3)t3=now;if(now-t0<8000&&(!t3||(ok<2&&now-t3<1600))){requestAnimationFrame(out);return;}end();};requestAnimationFrame(out);};
 /* só mexe na cena depois que o véu cobriu mesmo a tela, por mais lento que seja o aparelho */
 const t1=performance.now(),cov=()=>{if(tok!==CENA.tok)return;if(+getComputedStyle(f).opacity>.995||performance.now()-t1>2000)requestAnimationFrame(()=>setTimeout(go,0));else requestAnimationFrame(cov);};requestAnimationFrame(cov);}
/* abrir a vista explodida é a própria animação e dispensa o véu; sair dela passa sempre pela tela azul, com o navio já remontado por trás */
function modeGo(m){if(m==='conveses'){mqAbre();return;}const plain=!S.visit&&!S.walk&&!S.gavea&&S.tab!=='flood'&&S.tab!=='sink';if(plain&&!S.bp&&(m===S.mode||(m==='explodido'&&S.mode==='navio'))){setMode(m);return;}cenaDo(()=>{if(S.tab==='flood'||S.tab==='sink')closeSheet();setMode(m);});}
function sheetEnd(){if(S.tab==='sink'||S.tab==='flood'){const k=S.tab;cenaDo(()=>{closeSheet();if(k==='sink')fly(preset('navio'));});}else closeSheet();}
/* Na própria reconstituição, a troca de capítulos é direta (sem véu azul). */
const skCap=t=>t<.6?0:t<161.5?1:t<171?2:3;
function skGo(t){skSeek(t);}
function openTab(t){if(!CENA.in&&t!==S.tab&&(t==='sink'||t==='flood'||S.tab==='sink'||S.tab==='flood')){/* a tela azul entra na hora e sem texto; por trás dela o navio volta inteiro ao estado original (sem vista explodida, corte ou blueprint) e a cena é montada */const from=S.tab;CENA.nav=performance.now();cenaDo(()=>{openTab(t);if(from==='sink'&&t!=='flood'&&!S.visit&&!S.walk)fly(preset('navio'));});return;}if(S.tab==='flood'&&t!=='flood')floodReset();if(S.tab==='sink'&&t!=='sink')sinkReset();if(S.tab==='morse'&&t!=='morse')morseStop();if(S.tab==='lamp'&&t!=='lamp')CMD.lampStop?.();S.tab=t;{const h=hist[hist.length-1];if(h&&h.tab===t&&h.cat===S.cat&&h.sel[0]===S.sel[0])hist.pop();}sheet.classList.add('show');sheet.classList.toggle('tall',t==='sink');sheet.classList.remove('big','mini');{const u=$('#sheetU'),d=$('#sheetD');if(u&&d){u.style.display=d.style.display='';u.innerHTML=ic('up');d.innerHTML=ic('down');u.disabled=false;d.disabled=false;}}$('#sheetT').textContent=t==='cat'&&S.cat?S.cat[1]:TITLES[t];renderTab();$('#sheetBody').scrollTop=0;
 $$('#tools .chip').forEach(b=>b.classList.toggle('on',b.dataset.tab===t||(b.dataset.tab==='explorar'&&t==='cat')));if(t==='flood')floodInit();if(t==='sink')sinkInit();applyLook();resize();if(t==='sink')sinkApply();}
function closeSheet(){if(S.tab==='flood')floodReset();if(S.tab==='sink')sinkReset();if(S.tab==='lamp')CMD.lampStop?.();morseStop();S.tab=null;sheet.classList.remove('show');$$('#tools .chip').forEach(b=>b.classList.remove('on'));applyLook();resize();}
/* no celular, o controle de andar sobe e fica acima do painel aberto; ao fechar, volta ao lugar */
function dpadUp(){const d=$('#dpad');if(!d)return;const up=innerWidth<900&&sheet.offsetLeft<140&&S.tab&&sheet.classList.contains('show')&&d.classList.contains('show');if(!up){d.style.visibility='';/* painel do molinete aberto: o controle de andar sobe para não ficar embaixo dele */const a=$('#ancP');d.style.bottom=a&&a.classList.contains('show')&&a.offsetLeft-a.offsetWidth/2<140?((d.offsetParent||document.body).clientHeight-a.offsetTop+12)+'px':'';return;}const H=(d.offsetParent||document.body).clientHeight,y=sheet.offsetTop,room=y-116>=60;/* painel aberto por inteiro: não sobra lugar para o controle */d.style.visibility=room?'':'hidden';if(!room){window.__joyEnd&&window.__joyEnd();return;}d.style.bottom=Math.max(96,H-y+12).toFixed(0)+'px';}
if(window.ResizeObserver)new ResizeObserver(dpadUp).observe(sheet);new MutationObserver(dpadUp).observe(sheet,{attributes:true,attributeFilter:['class']});new MutationObserver(dpadUp).observe($('#dpad'),{attributes:true,attributeFilter:['class']});window.addEventListener('resize',dpadUp);
$('#sheetX').addEventListener('click',()=>{hist.length=0;sheetEnd();});{const x=$('#nfX');if(x)x.addEventListener('click',()=>{hist.length=0;sheetEnd();});}
$$('#tools .chip').forEach(b=>b.addEventListener('click',()=>{hist.length=0;ac();if(S.tab===b.dataset.tab)sheetEnd();else openTab(b.dataset.tab);}));
$$('#modes button').forEach(b=>b.addEventListener('click',()=>{hist.length=0;modeGo(b.dataset.m);}));
$('#bBP').addEventListener('click',()=>{if(S.visit)return;cenaDo(()=>{S.bp=!S.bp;applyLook();if(S.bp&&!S.fp&&(S.mode==='navio'||S.mode==='blueprint'))fly(preset('blueprint'),1100);});});
$('#bNight').addEventListener('click',()=>{S.night=!S.night;applyLook();});
holdWh($('#bHorn'));
/* painel do naufrágio (celular): três alturas - mínimo, normal e ampliado - com botões redondos de subir e descer */
{const lv=()=>sheet.classList.contains('big')?2:sheet.classList.contains('mini')?0:1,set=n=>{n=Math.max(0,Math.min(2,n));sheet.classList.toggle('big',n===2);sheet.classList.toggle('mini',n===0);$('#sheetU').disabled=n===2;$('#sheetD').disabled=n===0;setTimeout(()=>window.dispatchEvent(new Event('resize')),30);};
 $('#sheetU').addEventListener('click',()=>set(lv()+1));$('#sheetD').addEventListener('click',()=>set(lv()-1));}
$('#bHome').addEventListener('click',()=>{if(S.mq){MQ.az0=undefined;mqEnquadra();return;}if(S.visit){const s=SETS[S.visit];S.fp=false;applyLook();fly({t:s.O.clone().add(V(s.c[0],s.c[1],s.c[2])),r:Math.max(s.r,rFor(s.r)*.8),th:.9,ph:1});}else if(!S.fp)fly(preset(S.mode));});
$('#bPlay').addEventListener('click',()=>{S.run=!S.run;ppSet($('#bPlay'),S.run);$('#bPlay').title=S.run?'Pausar animação':'Retomar animação';});$('#bPlay').innerHTML=icPP(true);
/* Uma ação compartilhada para o atalho dourado e as fichas. */
function walkMotion(b){if(!b)return;b.classList.remove('walkMotion');void b.offsetWidth;b.classList.add('walkMotion');}
function walkRoomTarget(set,id){return SETS[set]&&SETS[set].ship?set:classRoom(set,id,S.visit||S.walk);}
function walkRoomActive(set,id){return !!(S.fp&&(S.visit===walkRoomTarget(set,id)||(SETS[set]&&SETS[set].ship&&S.walk===set)));}
function cmdInMaq(){return S.walk==='caldeiras'&&F.p.x<-33.2&&F.p.y<14;}
function syncWalkButtons(){if(typeof pvSync==='function'&&S.pvOk)pvSync();
 $$('[data-walk-room]').forEach(b=>{const [set,id]=b.dataset.walkRoom.split(':');const active=walkRoomActive(set,id);b.setAttribute('aria-pressed',String(active));const t=b.querySelector('.walkText');if(t)t.textContent=active&&!(SETS[set]&&SETS[set].ship)?'Sair da caminhada':active?'Explorando a pé':S.visit===walkRoomTarget(set,id)?'Explorar a pé':'Ir até lá';});}
function toggleRoomWalk(){if(!S.visit)return;if(S.fp){S.fp=false;applyLook();}else startFP();syncWalkButtons();$$('[data-walk-room][aria-pressed="true"]').forEach(walkMotion);}
function panelRoomWalk(b){if(b.dataset.walkPending)return;const [set,id]=b.dataset.walkRoom.split(':');if(!SETS[set])return;walkMotion(b);
 const run=()=>{if(!b.isConnected||S.tab!=='ficha'||S.sel[0]!==id)return;const target=walkRoomTarget(set,id),was=S.visit;
  if(SETS[set].ship){if(!walkRoomActive(set,id))visit(set,id);}
  else if(S.visit===target&&S.fp){S.fp=false;applyLook();}
  else{if(S.visit!==target)visit(set,id);if(!S.fp&&S.visit)startFP();}
  if(S.tab==='ficha'&&was!==S.visit){renderTab();}
  syncWalkButtons();const current=Array.from($('[data-walk-room]')).find(q=>q.dataset.walkRoom===set+':'+id);if(current&&current!==b)walkMotion(current);
 };
 /* No celular o painel é recolhido ao começar a andar: deixa a passada terminar antes disso. */
 if(window.innerWidth<900&&!walkRoomActive(set,id)&&!window.matchMedia('(prefers-reduced-motion: reduce)').matches){b.dataset.walkPending='1';setTimeout(()=>{delete b.dataset.walkPending;run();},640);}else run();
}
$$('#cutbar [data-ax]').forEach(b=>b.addEventListener('click',()=>{const a=b.dataset.ax;if(a==='none'){S.cut=false;applyLook();fly(preset(S.mode));return;}S.ax=a;S.cut=true;S.cutV=50;$('#cut').value=50;applyLook();fly(preset('corte'));}));
$('#cut').addEventListener('input',e=>{S.cutV=+e.target.value;applyLook();});
$('#deckbar').innerHTML=DECKS.slice().reverse().map(d=>'<button class="chip" data-d="'+d[0]+'">'+(d[0]==='BT'?'Botes':d[0]==='T'?'Fundo':d[0]==='O'?'Orlop':d[0])+'</button>').join('');
/* Escolha de convés: mostra só aquela camada do navio, sem levar o visitante a uma sala. O modo Conveses é a maquete (m6w_maquete.js), que trata os botões por conta própria;
   daqui sai a planta simples, usada quando a maquete não pôde ser carregada. */
function selectDeck(d){S.deck=d;S.sel=[];
 applyLook();fly(preset('conveses'));if(cam.aspect>=1)openTab('deck');else if(S.tab)closeSheet();}
$$('#deckbar .chip').forEach(b=>b.addEventListener('click',()=>selectDeck(b.dataset.d)));
/* textos longos em tópicos curtos: uma ideia por linha; “Assunto: frase” ganha destaque no assunto. A tradução é feita antes de separar */
function frases(t){const o=[];let a=0;for(let i=1;i<t.length-1;i++){if(t[i]!==' ')continue;const w=t.slice(a,i);if(w.length<24||!/[.!?][”")’]*$/.test(w)||!/[A-ZÀ-Ý“"¿¡0-9]/.test(t[i+1])||(/(^|[\s(])([A-Z]|St|Dr|Sr|Mr|Mrs|Cap|No|c|aprox|approx)\.$/.test(w)&&!/(convés|Deck|cubierta|d?h?eic) [A-G]\.$/i.test(w)))continue;o.push(w);a=i+1;}o.push(t.slice(a));return o;}
function topicos(t,sm){const q=window.TitanicI18n?.tr(t)||t,s=frases(q);if(s.length<2||q.length<150)return '<p class="'+(sm?'note':'txt')+'">'+esc(t)+'</p>';
 return '<ul class="tpc'+(sm?' sm':'')+'" data-i18n-skip="1">'+s.map(x=>{const m=x.match(/^([^:.,;]{3,30}): (.+)$/);return '<li>'+(m?'<b>'+esc(m[1])+':</b> '+esc(m[2]):esc(x.charAt(0).toUpperCase()+x.slice(1)))+'</li>';}).join('')+'</ul>';}
const esc=s=>String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;');
const norm=s=>s.toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g,'');
/* objetos do BUSCA_OBJ (m4b_busca.js): v = 1 palavra igual ou no plural; menos para começo de palavra e erro de digitação. Só os destinos do melhor grupo */
function objBusca(Q){const q=Q.join(' '),R=[];let v=0;Object.values(BUSCA_OBJ).forEach(o=>{let b=0;o.w.forEach(w=>{const t=toks(w),k=t.join(' ');let s=0;if(k===q)s=1;else if(t.length===Q.length&&t.every((x,i)=>semS(x)===semS(Q[i])))s=.98;else if(q.length>3&&k.startsWith(q))s=.8;else if(q.length>4&&k.length>4&&lev(q,k,1)<=1)s=.76;else if(q.length>7&&k.length>7&&lev(q,k,2)<=2)s=.7;if(s>b)b=s;});if(b>=.7){R.push([b,o.em]);v=Math.max(v,b);}});
 const L=[];R.filter(r=>r[0]>=(v>.9?.98:v)).forEach(r=>r[1].forEach(k=>{if(!L.includes(k))L.push(k);}));return{v,L};}
/* destino escrito como '@sala' ou '>Nome|ação|argumento' vira uma linha de percurso, com o nome oficial do ambiente */
const _bxD={};const destino=k=>_bxD[k]||(_bxD[k]=k[0]==='@'?{a:[SETS[k.slice(1)].n,'visit',k.slice(1)]}:k[0]==='>'?{a:k.slice(1).split('|')}:{id:k});
function dial(id,cap){let s='<figure'+(id==='dp'?' class="tint"':'')+'><svg viewBox="0 0 120 120"'+(id==='dp'?' id="dpSvg" role="slider" aria-label="Alavanca do telégrafo da ponte" aria-valuemin="0" aria-valuemax="8" tabindex="0"':'')+'><circle cx="60" cy="60" r="56" fill="#caa25a"/><circle cx="60" cy="60" r="50" fill="#f4f0e2"/>';
 for(let i=0;i<9;i++){const a=(-90+(i-4)*32)*PI/180,a0=a-16*PI/180;s+='<line x1="'+(60+22*Math.cos(a0)).toFixed(1)+'" y1="'+(60+22*Math.sin(a0)).toFixed(1)+'" x2="'+(60+50*Math.cos(a0)).toFixed(1)+'" y2="'+(60+50*Math.sin(a0)).toFixed(1)+'" stroke="#333" stroke-width=".7"/><text x="'+(60+38*Math.cos(a)).toFixed(1)+'" y="'+(62+38*Math.sin(a)).toFixed(1)+'" font-size="5.2" font-weight="700" text-anchor="middle" fill="'+(i<4?'#8a1a12':i>4?'#123a5a':'#111')+'" font-family="Arial">'+['TODA','MEIA','DEV.','M.DEV','PARAR','M.DEV','DEV.','MEIA','TODA'][i]+'</text>';}
 s+='<text x="30" y="92" font-size="5.5" fill="#8a1a12" font-family="Arial" font-weight="700" text-anchor="middle">À RÉ</text><text x="90" y="92" font-size="5.5" fill="#123a5a" font-family="Arial" font-weight="700" text-anchor="middle">AVANTE</text><g id="'+id+'b" style="transition:transform .5s;transform-origin:60px 60px"><rect x="58.6" y="14" width="2.8" height="46" fill="#b0301c"/></g><g id="'+id+'a" style="transition:transform .5s;transform-origin:60px 60px"><rect x="59.2" y="20" width="1.6" height="40" fill="#111"/><circle cx="60" cy="18" r="3.4" fill="#3a2414"/></g><circle cx="60" cy="60" r="5" fill="#caa25a"/></svg><figcaption>'+cap+'</figcaption></figure>';return s;}
/* padrão único de lista (busca e categorias): a linha abre a ficha; o bonequinho à direita, só onde há caminhada que funciona, inicia a visita em primeira pessoa */
function canWalk(id){const p=P[id];return !!(p&&(p.walkLabel||(p.set&&SETS[p.set])||id==='salaMaq'||id==='salaCald'));}
/* linha única de menu e busca: o nome leva direto ao lugar (bonequinho no círculo) ou abre a peça; a luzinha à direita abre a ficha com as curiosidades */
const luz=(id,nm)=>'<button class="qz" data-ficha="'+id+'" aria-label="'+(window.TitanicI18n?.tr('Curiosidades')||'Curiosidades')+': '+nm+'" title="Curiosidades"><i></i></button>',tr_=s=>esc(window.TitanicI18n?.tr(s)||s);
function qRow(id){const p=P[id],nm=tr_(p.n),w=canWalk(id);return '<div class="qrow"><button class="qn" '+(w?'data-go="'+id+'" data-room="1"':'data-ficha="'+id+'"')+'><b class="qi'+(w?' w':'')+'">'+ic(w?'walk':'target')+'</b><span>'+nm+'</span></button>'+(w?luz(id,nm):'')+'</div>';}
function aRow(a){const nm=tr_(a[0]),k=actIc(a[1],a[2],a[0])||'target',w=k==='walk';return '<div class="qrow"><button class="qn" data-a="'+a[1]+'" data-v="'+(a[2]||'')+'"><b class="qi'+(w?' w':'')+'">'+ic(k)+'</b><span>'+nm+'</span></button>'+(a[3]&&P[a[3]]?luz(a[3],nm):'')+'</div>';}
/* ---- busca: aceita erro de digitação, plural, palavras do dia a dia e outros idiomas ---- */
const STOPW=new Set('de da do das dos a o as os e em no na nos nas um uma ao com para pra por que the of in to an and el la los las del y un una an na ar navio titanic ship barco onde fica ficam ficava esta estao quero queria ver ir ate chegar tem tinha havia qual quais lugar local where is are how find donde esta estan'.split(' '));
const toks=s=>{const a=norm(s).replace(/(\d)(?:ª|a|st|nd|rd)\b/g,'$1').replace(/\b(primeira|segunda|terceira) classe/g,(m,o)=>({primeira:1,segunda:2,terceira:3})[o]+' classe').replace(/[^a-z0-9]+/g,' ').split(' ').filter(Boolean),b=a.filter(w=>!STOPW.has(w));return b.length?b:a;};
/* distância de edição com troca de letras vizinhas; para cedo quando passa do limite */
function lev(a,b,mx){const n=a.length,m=b.length;if(Math.abs(n-m)>mx)return 9;let p2=null,p=[...Array(m+1).keys()];for(let i=1;i<=n;i++){const c=[i];let lo=i;for(let j=1;j<=m;j++){let v=Math.min(p[j]+1,c[j-1]+1,p[j-1]+(a[i-1]===b[j-1]?0:1));if(p2&&i>1&&j>1&&a[i-1]===b[j-2]&&a[i-2]===b[j-1])v=Math.min(v,p2[j-2]+1);c[j]=v;if(v<lo)lo=v;}if(lo>mx)return 9;p2=p;p=c;}return p[m];}
const semS=w=>w.length>3?w.replace(/(oes|aes)$/,'ao').replace(/s$/,''):w;
/* 1 = palavra igual; menos para começo de palavra, plural, trecho e erro de digitação */
function wScore(q,w){if(q===w)return 1;if(semS(q)===semS(w))return .96;if(q.length>1&&w.startsWith(q))return .88;if(q.length>4&&w.includes(q))return .6;if(q.length<4||w.length<4||(q.length<6&&q[0]!==w[0]))return 0;/* em palavra curta, uma letra trocada no começo já é outra palavra */const mx=q.length>8?2:1,d=Math.min(lev(q,w,mx),lev(semS(q),semS(w),mx));if(d<=mx)return (d===1?.78:.62)-.03*Math.abs(q.length-w.length);
 if(w.length>q.length&&q.length>4&&lev(q,w.slice(0,q.length),1)<=1)return .55;return 0;}
let BIX=null;function buscaIdx(){const loc=window.TitanicI18n?.locale||document.documentElement.lang;if(BIX&&BIX.loc===loc)return BIX;const dst=[],tr=s=>window.TitanicI18n?.tr(s)||s,syn={};SINON.forEach(([t,ids])=>ids.forEach((id,k)=>t.forEach(x=>(syn[id]=syn[id]||[]).push([toks(x),k]))));
 SINON.forEach(([t,ids])=>ids.forEach(id=>{if(/^[@>]/.test(id)&&!dst.includes(id))dst.push(id);}));const L=ORDER.filter(id=>id!=='piano3').map(id=>{const p=P[id];return{id,nome:toks(tr(p.n)+' '+p.n+' '+(p.en||'')),alias:toks(p.alias||''),syn:syn[id]||[],desc:toks(p.t||''),tit:norm(tr(p.n)),w:canWalk(id)};});
 BUSCA_X.forEach(a=>L.push({a,nome:toks(tr(a[0])+' '+a[0]),alias:toks(a[3]),syn:[],desc:[],tit:norm(tr(a[0])),w:false}));CATS.forEach(c=>c[3].forEach(a=>{if(!a[3]&&a[1]!=='tab')L.push({a,nome:toks(tr(a[0])+' '+a[0]),alias:[],syn:[],desc:[],tit:norm(tr(a[0])),w:true});}));
 dst.forEach(k=>{const a=destino(k).a,e=L.find(q=>q.a&&q.a[1]===a[1]&&q.a[2]===a[2]);if(e)e.syn=syn[k];else L.push({a,nome:toks(tr(a[0])+' '+a[0]),alias:[],syn:syn[k],desc:[],tit:norm(tr(a[0])),w:true});});BIX=L;BIX.loc=loc;return L;}
function buscar(txt,solto){const Q=toks(txt),full=norm(txt).trim();if(!Q.length||full.length<2)return[];const ob=objBusca(Q);if(ob.v>.9)return ob.L.map(destino);
 const best=(q,L,k)=>{let b=0;for(const w of L){const s=wScore(q,w);if(solto&&s<.85)continue;if(s>b){b=s;if(b===1)break;}}return b*k;};
 const R=buscaIdx().map(e=>{let sum=0,hit=0,ex=Q.every(q=>Math.max(best(q,e.nome,1),best(q,e.alias,1))>=.85);Q.forEach(q=>{let s=Math.max(best(q,e.nome,1),best(q,e.alias,e.a?1:.86));if(s<.3&&q.length>3&&e.desc.some(w=>w===q||semS(w)===semS(q)))s=.3;if(s>0)hit++;sum+=s;});let sc=hit===Q.length?sum/Q.length*100:hit&&(solto||Q.length>2)?sum/Q.length*55:0;if(e.a&&e.alias.length&&hit===Q.length&&sum===Q.length)sc=106;if(Q.length>1&&sc<60&&Q.some(q=>q.length>2&&e.nome[0]===q))sc=60;
  /* expressão popular: todas as palavras digitadas precisam caber no mesmo sinônimo; a ordem dos ids na lista diz qual é o melhor destino */
  for(const [t,k] of e.syn){let s=0,n=0;Q.forEach(q=>{const b=best(q,t,1);if(b){n++;s+=b;}});if(n===Q.length&&s/n>=.85&&t.length<=Q.length+2)ex=true;if(solto&&n)s*=.6;if((n===Q.length||(solto&&n))&&t.length<=Q.length+2){const v=s/Q.length*(t.length===Q.length?104:78)-k*6;if(v>sc)sc=v;}}
  if(e.tit===full)sc+=18;else if(e.tit.startsWith(full))sc+=6;if(sc&&e.w)sc+=3;return{e,sc,ex};}).filter(r=>r.sc>18).concat(ob.L.map((k,i)=>({e:destino(k),sc:ob.v*110-i,ex:ob.v>=.8}))).sort((a,b)=>b.sc-a.sc);
 if(!solto&&Q.length>1&&(!R.length||R[0].sc<70)){for(let n=Q.length-1;n>0;n--)for(let i=0;i+n<=Q.length;i++){const o=objBusca(Q.slice(i,i+n));if(o.v>.9)return o.L.map(destino);}if(!R.length)return buscar(txt,true);}/* com um acerto de verdade na lista, as palavras só parecidas saem */const cx=R.some(r=>r.ex&&r.sc>=80),top=R.length?R[0].sc:0,ja=new Set();return R.filter(r=>{const k=r.e.id?norm(P[r.e.id].n):norm(r.e.a[0]);if((cx&&!r.ex)||r.sc<(top>90?top*.7:top>70?top*.5:0)||ja.has(k))return false;ja.add(k);return true;}).slice(0,14).map(r=>r.e);}
function renderTab(){const t=S.tab;let h='';
 if(t==='ficha'){const id=S.sel[0],p=P[id];if(!p){pDyn.innerHTML='<p class="note">Toque numa peça ou escolha um item em Explorar.</p>';return;}
  h='<div class="ficha"><div class="hd">'+(p.i?'<div class="num">'+p.i+'</div>':'')+'<div><h3>'+(S.pick?S.pick.n.map(t=>'<span>'+esc(t)+'</span>').join(' · '):esc(p.n))+'</h3>'+(S.pick?'<div class="en"><span>'+esc(p.n)+'</span></div>':p.en?'<div class="en">'+esc(p.en)+'</div>':'')+'</div></div><div class="tags"><span class="tg '+p.tag+'">'+TAGN[p.tag]+'</span>'+(p.cls?'<span class="tg c'+p.cls+'">'+CLSN[p.cls]+'</span>':'')+(p.deck?'<span class="tg">'+DECKS.find(d=>d[0]===p.deck)[1]+'</span>':'')+(p.g==='s'?'<span class="tg R">Cenário reconstruído</span>':'')+'</div>'+(S.pick&&S.pick.z&&P[S.pick.z]?'<p class="txt"><span>Por trás deste trecho, pela planta do museu:</span> <b>'+esc(P[S.pick.z].n)+'</b></p>':'')+(p.t?topicos(p.t):'')+(p.filme?'<h4>'+esc(p.filme[0])+'</h4><div class="tags"><span class="tg F">'+TAGN.F+'</span></div>'+topicos(p.filme[1]):'')+'<div class="row">';if(S.pick&&S.pick.z&&P[S.pick.z]&&P[S.pick.z].set)h+='<button class="btn walkAction" data-go="'+S.pick.z+'" data-room="1">'+ic('walk')+'<span>Ir até lá</span></button>';
  const jaA=aqui(id);if(!jaA&&p.g!=='f'&&(p.g!=='s'||adrZone(id)))h+='<button class="btn" data-act="focus">'+ic('target')+' Enquadrar</button>';if(FOCW[id]&&!jaA&&!(S.walk==='ponte'))h+='<button class="btn walkAction" data-go="'+id+'" data-room="1">'+ic('walk')+'<span>Ir até lá</span></button>';{const w=FOCR[id];if(w&&!jaA&&!(S.fp&&(S.visit===w[0]||(w[0]==='maquinas'?cmdInMaq():S.walk===w[0]&&!cmdInMaq()))))h+='<button class="btn walkAction" data-'+(w[2]?'a="visit" data-v="'+w[0]+'"':'mwalk="'+w[0]+'"')+'>'+ic('walk')+'<span>Ir até lá</span></button>';}if(p.set&&!SETS[p.set]&&!jaA&&classBase(S.visit)!==p.set)h+='<button class="btn on" data-visit="'+p.set+(p.g==='s'||CLASS_ROOM[p.set]?':'+id:'')+'">'+ic('walk')+' Ir até lá</button>';
  if(id==='bussolaPadrao')h+='<button class="btn walkAction" data-act="kelvin">'+ic('compass')+'<span>Visualizar bússola</span></button>';if(!jaA&&((p.walkLabel&&!(id==='bussolaPadrao'&&kelvinNear()))||(id==='salaMaq'&&!(S.fp&&cmdInMaq()))||(id==='salaCald'&&!(S.fp&&S.walk==='caldeiras'&&!cmdInMaq()))))h+='<button class="btn walkAction" data-go="'+id+'" data-room="1">'+ic('walk')+'<span>Ir até lá</span></button>';
  if(p.set&&SETS[p.set]&&!walkRoomActive(p.set,id)){const active=false;h+='<button class="btn walkAction" data-walk-room="'+p.set+':'+id+'" aria-pressed="'+active+'">'+ic('walk')+'<span class="walkText">'+(active&&!(SETS[p.set].ship)?'Sair da caminhada':active?'Explorando a pé':S.visit===walkRoomTarget(p.set,id)?'Explorar a pé':'Ir até lá')+'</span></button>';}
  if(id==='telegrafoP'||id==='telegrafoM')h+='<button class="btn on" data-tab="tele">'+ic('telegraph')+' Operar o telégrafo</button>';if(id==='chaveMorse'||id==='transmissor'||id==='z_radio')h+='<button class="btn" data-tab="morse">'+ic('morse')+' Simulador Morse</button>';if(id==='piano3')h+='<button class="btn on" data-piano="1">'+ic('note')+' Tocar o piano</button>';if(id==='lampadaMorse')h+='<button class="btn on" data-tab="lamp">'+ic('morse')+' Enviar mensagem luminosa</button>';
  if(id==='gavea')h+='<button class="btn on" data-act="gavea">'+ic('eye')+' Subir à gávea</button>';if(id==='apito')h+='<button class="btn hot" data-a="whistle">'+ic('horn')+' Acionar o apito</button>';if(id==='sino')h+='<button class="btn hot" data-act="sino">'+ic('bell')+' Tocar o sino</button><button class="btn" data-act="gavea">'+ic('eye')+' Subir à gávea</button>';if(id==='leme'||id==='helice'||id==='timao')h+='<button class="btn on" data-tab="tele">'+ic('helm')+' Leme e telégrafo</button>';if(id==='anteparas'||id==='portas')h+='<button class="btn on" data-tab="flood">'+ic('drop')+' Simular alagamento</button>';if(id==='cartas')h+='<button class="btn" data-tab="rota">'+ic('pin')+' Ver a rota</button>';
  if(/^cab|^jan1/.test(id))h+='<button class="btn" data-tab="comp">'+ic('columns')+' Comparar classes</button>';h+='</div>';[].concat(HMAP[id]||(p.set&&HSET[p.set])||[]).forEach(hk=>{const k=HIMG[hk];if(k){const src=k.f?'https://commons.wikimedia.org/wiki/File:'+encodeURIComponent(k.f.replace(/ /g,'_')):'';h+='<figure class="hist" data-k="'+hk+'" data-cap="'+esc(k.c+' - '+k.a)+'"><img alt="" loading="lazy" src="assets/images/historical/'+k.l+'"><figcaption><b>'+k.t+'</b> '+esc(k.c)+'<br>'+esc(k.a)+(k.f?' · <a href="'+src+'" target="_blank" rel="noopener">fonte: Wikimedia Commons</a>':'')+'</figcaption></figure>';}});if(p.set&&SETS[p.set].ph)h+='<p class="note"><a href="https://commons.wikimedia.org/w/index.php?search='+encodeURIComponent(SETS[p.set].ph)+'" target="_blank" rel="noopener">Fotografias de época no Wikimedia Commons ↗</a> (abre fora do museu)</p>';h+='</div>';}
 else if(t==='explorar'){h='<div class="catl">'+CATS.map((c,i)=>'<button data-cat="'+i+'">'+c[1]+'</button>').join('')+'<button data-tab="comp">Comparar as classes</button></div>';}
 else if(t==='cat'){const c=S.cat;h='<div class="cLz"><button class="qz" data-cur="1" aria-expanded="false" title="Curiosidades"><i></i><span>Curiosidades</span></button></div><div class="curT" hidden>'+topicos(c[2])+'</div><div class="qlist">'+c[3].map(aRow).join('')+'</div>'+(c[4].length?'<h4>Peças e detalhes</h4><div class="qlist two">'+c[4].map(qRow).join('')+'</div>':'');}
 else if(t==='busca'){h='<input class="minp" id="q" style="text-transform:none" placeholder="Buscar peça ou ambiente…" value="'+esc(S.q)+'"><div class="qlist" id="qr"></div>';}
 else if(t==='tele'){h='<div class="tele">'+dial('dp','Ponte')+dial('dm','Casa de máquinas')+'</div><div id="tst" class="note" style="color:var(--ok);min-height:32px"></div><div class="tslide"><div class="tsv"><b id="tsN"></b><small id="tsE"></small></div><div class="tsTrack" id="tsTrack"><div class="tsRail"><span class="tsKnob"></span></div><input type="range" id="tsR" min="0" max="8" step="0.01" aria-label="Ordem do telégrafo"></div><div class="tsk">'+ORDERS.map((o,i)=>'<i class="'+(i===4?'z':i<4?'r':'a')+'"></i>').join('')+'</div><div class="tsl"><span>À ré</span><span>Parar</span><span>Avante</span></div></div>'+
  '<div class="ctl"><label>Leme <b id="lRud">a meio</b></label><input id="iRud" type="range" min="-35" max="35" step="1" value="'+nav.rud+'"></div><div class="row"><button class="btn" id="bMid">'+ic('helm')+' Leme a meio</button><button class="btn" data-a="visit" data-v="ponte">'+ic('walk')+' Ir à ponte</button></div>'+(GLX.anc?'<div class="ctl"><label class="lbIc">'+ic('anchor')+' Âncoras</label></div><div class="row" id="navAnc" role="group" aria-label="Comando das âncoras"><button class="btn" data-an="1">'+ic('down')+' Baixar</button><button class="btn" data-an="0">'+ic('stop')+' Parar</button><button class="btn" data-an="-1">'+ic('up')+' Recolher</button><button class="btn" data-an="v">'+ic('eye')+' Ver por fora</button></div>':'')+'<div class="kv"><div><span id="kH">266°</span><small>rumo</small></div><div><span id="kA">0</span><small>rpm alternativas</small></div><div><span id="kT">0</span><small>rpm turbina</small></div><div><span id="kK">0</span><small>nós · <i id="kKm">0</i> km/h</small></div></div>'+
  '<details class="moreInfo"><summary>Leme e telégrafo</summary>'+topicos('o telégrafo só transmite a ordem. Na ponte o oficial move a alavanca (ponteiro preto); na casa de máquinas toca uma campainha e o ponteiro repete a ordem. O maquinista confirma levando a sua alavanca à mesma posição (ponteiro vermelho) e só então manobra as válvulas à mão. A turbina central só trabalha avante e a partir de meia força; em manobras e a ré, apenas os hélices laterais giram. Rotações e velocidades são estimativas da simulação.',1)+'<p class="note"><b>Leme:</b> com o navio em marcha, o rumo muda e a esteira se curva. A velocidade de giro é estimada.<br><b>Teclado:</b> ← → leme · ↑ ↓ telégrafo · H apito (fora dos passeios a pé).</p></details>';}
 else if(t==='morse'){h='<input class="minp" id="mi" aria-label="Mensagem em Morse" maxlength="40" value="CQD MGY"><div class="mout" id="mo"></div><div class="row" style="align-items:center"><div id="mlamp"></div><button class="btn on" id="mplay">'+ic('play')+' Transmitir</button><button class="btn" data-m="CQD CQD SOS DE MGY">CQD · SOS</button><button class="btn" data-a="visit" data-v="radio">'+ic('walk')+' Ver a sala</button></div>'+
  '<details class="moreInfo"><summary>Telegrafia a bordo</summary>'+topicos('O telégrafo de ordens liga a ponte à casa de máquinas por cabos e correntes, dentro do navio. A telegrafia sem fio Marconi envia ondas de rádio pela antena a outros navios e a estações em terra. “CQD” era o pedido de socorro da Marconi; “SOS” era o sinal internacional mais recente. Na noite de 14 para 15 de abril Phillips usou os dois. “MGY” era o indicativo do Titanic. Phillips morreu no naufrágio; Bride sobreviveu.',1)+'</details>';}
 else if(t==='lamp'){h='<label for="lampMessage" class="note">Mensagem</label><input class="minp" id="lampMessage" aria-label="Mensagem para a lâmpada de sinais" maxlength="40" autocomplete="off" placeholder="Digite sua mensagem" value="'+esc(CMD.lampText||'')+'"><div class="mout" id="lampCode" aria-label="Código Morse"></div><div class="row" style="align-items:center"><div id="lampIndicator" aria-hidden="true"></div><button class="btn on" id="lampPlay">'+ic('play')+' Transmitir</button></div><div class="row">'+[['COME AT ONCE WE ARE SINKING','Come at once, we are sinking'],['COME AT ONCE WE HAVE STRUCK A BERG','Come at once, we have struck a berg'],['CQD DE MGY','CQD · MGY'],['SOS DE MGY','SOS · MGY'],['SOS','SOS'],['AA AA AA','AA AA AA']].map(m=>'<button class="btn" data-lamp-message="'+m[0]+'" translate="no">'+m[1]+'</button>').join('')+'</div><p class="note" id="lampStatus" role="status"></p><details class="moreInfo"><summary>Sobre a lâmpada de sinais</summary>'+topicos('A lâmpada envia pontos e traços pela luz, não por rádio. O quarto oficial Joseph Boxhall relatou que tentou chamar outro navio com a lâmpada de sinais. “Come at once, we are sinking” (venham já, estamos afundando) é a mensagem que ele contou ter enviado; o relatório britânico de 1912 registra “Come at once, we have struck a berg” (venham já, batemos num iceberg). “AA AA AA” era a chamada para um navio ainda não identificado. “CQD”, “SOS” e “MGY” foram usados no rádio, e estão aqui só para experimentar na luz. A forma, o suporte e a operação neste museu são uma reconstrução interpretativa.',1)+'</details>';}
 else if(t==='flood'){h='<p class="txt" style="margin-top:0">Escolha onde a água entra e veja se o navio aguenta.</p><div class="fsil">'+fsilSvg()+'</div><div class="cgE" style="margin-top:2px"><span>Popa</span><span class="fcn"><b id="fcN">Toque num compartimento</b><small id="fcS"></small></span><span>Proa</span></div><div class="row" style="margin-top:8px">'+[['1 na proa','0'],['2 na proa','1,2'],['4 na proa','0,1,2,3'],['5 na proa','0,1,2,3,4'],['2 no meio','7,8']].map(s=>'<button class="btn" data-fs="'+s[1]+'">'+s[0]+'</button>').join('')+'<button class="btn hot" data-fs="">Tirar a água</button></div><div id="fst" class="note" style="font-size:13.5px;min-height:38px"></div><div class="kv"><div><span id="fB">–</span><small>água na proa (m)</small></div><div><span id="fS">–</span><small>água na popa (m)</small></div><div><span id="fT">–</span><small>inclinação</small></div><div><span id="fN">0</span><small>com água</small></div></div>'+
  '<details class="moreInfo"><summary>Sobre a simulação</summary>'+topicos('Anteparas: são as paredes que dividem o casco em 16 compartimentos. Água na proa e na popa: é o calado, a parte do casco que fica debaixo da água; o normal era 10,5 m.',1)+topicos('hidrostática linear (afundamento e inclinação proporcionais ao peso da água), sem adernamento lateral. A fração de cada compartimento que a água pode ocupar foi ajustada (40% nos porões, 70% nas praças de máquinas). A água passa por cima de uma antepara quando ultrapassa o seu topo (convés E a meio-navio, D nas extremidades). O modelo foi calibrado para reproduzir o critério de projeto documentado: o navio flutua com dois compartimentos quaisquer alagados, ou com os quatro primeiros - não com cinco.',1)+'</details>';}
 else if(t==='rota'){const X=l=>((l+80)/85*340).toFixed(1),Y=l=>((57-l)/22*130).toFixed(1),pl=a=>a.map(p=>X(p[0])+','+Y(p[1])).join(' ');
  h='<svg class="map" viewBox="0 0 340 130">';for(let l=-70;l<=0;l+=10)h+='<line x1="'+X(l)+'" y1="0" x2="'+X(l)+'" y2="130" stroke="rgba(140,200,255,.15)" stroke-width=".5"/>';for(let l=40;l<=55;l+=5)h+='<line x1="0" y1="'+Y(l)+'" x2="340" y2="'+Y(l)+'" stroke="rgba(140,200,255,.15)" stroke-width=".5"/>';
  LAND.forEach(a=>{h+='<polygon points="'+pl(a)+'" fill="#1d4a7e" stroke="#7fd1ff" stroke-width=".6"/>';});h+='<polyline points="'+pl(ROUTE)+'" fill="none" stroke="#ffd98a" stroke-width="1.4"/><polyline points="'+pl(ROUTE2)+'" fill="none" stroke="#ffd98a" stroke-width="1" stroke-dasharray="3 3" opacity=".6"/>';
  PORTS.forEach(p=>{h+='<circle cx="'+X(p[0])+'" cy="'+Y(p[1])+'" r="2.2" fill="#fff"/><text x="'+(+X(p[0])+p[3])+'" y="'+(+Y(p[1])+p[4])+'" font-size="6" fill="#e6eef8" text-anchor="'+p[5]+'" font-family="Arial">'+p[2]+'</text>';});
  h+='<circle id="evd" cx="0" cy="0" r="4" fill="none" stroke="#ff6b5e" stroke-width="1.5"/><text x="170" y="124" font-size="5.5" fill="#93a7bf" text-anchor="middle" font-family="Arial">mapa esquemático · tracejado: trecho não percorrido</text></svg>';
  EVENTS.forEach((e,i)=>{h+='<div class="ev'+(i===0?' on':'')+'" data-ev="'+i+'"><b>'+e[0]+'</b><strong>'+e[1]+'</strong><p>'+esc(e[2])+'</p></div>';});}
 else if(t==='comp'){h='<table class="cmp"><tr><th></th><th style="color:#d9b36a">1ª classe</th><th style="color:#6fa8dc">2ª classe</th><th style="color:#7fc98f">3ª classe</th></tr>'+COMP_T.map(r=>'<tr>'+r.map(c=>'<td>'+esc(c)+'</td>').join('')+'</tr>').join('')+'</table><div class="row"><button class="btn on" data-a="visit" data-v="cabines_compare">'+ic('walk')+' Cabines lado a lado</button><button class="btn on" data-a="visit" data-v="jantar_compare">'+ic('walk')+' Salões de jantar lado a lado</button></div><div class="row">'+[['cabines:cab1','Cabine 1ª'],['cabines:cab2','Cabine 2ª'],['cabines:cab3','Cabine 3ª'],['jantar:jan1','Salão 1ª'],['jantar:jan2','Salão 2ª'],['jantar:jan3','Salão 3ª']].map(q=>'<button class="btn" data-a="visit" data-v="'+q[0]+'">'+ic('walk')+' '+q[1]+'</button>').join('')+'</div><p class="note">Nos cenários 3D, da esquerda para a direita: 1ª, 2ª e 3ª classes, na mesma escala. São reconstruções visuais a partir de descrições e fotografias da época (em boa parte, do gêmeo Olympic).</p>';}
 else if(t==='deck'){const d=DECKS.find(x=>x[0]===S.deck),zs=ZD.filter(z=>z[1]===S.deck);h='<h4>'+d[1]+'</h4>';if(S.deck==='T')h+='<p class="txt">'+(S.mq?'Sobre o teto do fundo duplo ficam as seis salas de caldeiras, a casa de máquinas, a sala da turbina e a dos dínamos.':'Sobre o teto do fundo duplo ficam as seis salas de caldeiras, a casa de máquinas, a sala da turbina e a dos dínamos. Toque nas máquinas para abrir as fichas.')+'</p>';
  h+='<div class="rooms">'+zs.map(z=>'<button data-go="'+z[0]+'"><i style="background:#'+ZCOL[z[6]].toString(16)+'"></i>'+esc(z[7])+'</button>').join('')+'</div><div class="tags"><span class="tg c1">■ 1ª classe</span><span class="tg c2">■ 2ª classe</span><span class="tg c3">■ 3ª classe</span><span class="tg">■ tripulação/serviço</span></div><p class="note">Planta esquemática: mostra os ambientes principais nas posições aproximadas, não cada camarote.</p>';}
 else if(t==='gavea'){h=''+topicos('Dois vigias ficavam aqui, a cerca de 29 m acima da água, em turnos de duas horas, atentos a luzes, navios, destroços e gelo. Ao avistar algo, tocavam o sino - um toque para objeto a bombordo, dois a boreste, três bem à frente - e telefonavam à ponte, onde o oficial de quarto decidia a manobra.')+'<div class="row"><button class="btn hot" data-act="aviso">'+ic('bell')+' Tocar sino 3 vezes</button>'+(CMD.lad?'<button class="btn" data-act="ladDown">'+ic('down')+' Descer pela escada do mastro</button>':'')+'<button class="btn dn'+(S.night?' nite':'')+'" data-act="night" title="Alternar dia e noite"><span class="dnI">'+ic('sun')+ic('moon')+'</span><span class="dnL sw'+(S.night?' b':'')+'"><span>Dia</span><span>Noite</span></span></button><button class="btn eyT'+(S.berg?'':' shut')+'" data-act="berg" aria-pressed="'+(S.berg?'true':'false')+'">'+ic('eyeT')+'<span class="sw'+(S.berg?' b':'')+'"><span>Exibir iceberg</span><span>Ocultar iceberg</span></span></button></div><div id="gst" class="note" style="color:var(--brass);min-height:40px"></div>'+
  '<details class="moreInfo"><summary>Binóculos e visibilidade</summary>'+topicos('Os binóculos da gávea não estavam disponíveis na travessia: ficaram trancados num armário depois de uma troca de oficiais em Southampton. Seu efeito é discutido - binóculos ajudam a identificar o que já foi visto, mas estreitam o campo de busca. Pesaram mais as condições da noite: sem lua e com mar parado, não havia espuma quebrando na base do gelo, e o iceberg só se destacou do horizonte a poucas centenas de metros.')+'</details>';}
 else if(t==='lift'&&(S.visit||S.liftFrom)==='escada2'){h='<p class="txt" style="margin-top:0">A escadaria de vante da 2ª classe tinha um elevador que descia do convés dos Botes ao convés F.</p><div class="rooms">'+E2.D.map((l,i)=>'<button data-lift2="'+i+'"><i style="background:#c9b182"></i>'+(i===E2.N-1?'Convés dos Botes':'Convés '+l)+'</button>').reverse().join('')+'</div><p class="note">A viagem é uma transição do museu, com indicador de andar. O patamar do convés F não foi montado.</p>';}
 else if(t==='lift'){h='<p class="txt" style="margin-top:0">Os três elevadores da 1ª classe ligavam os conveses A a E.</p><div class="rooms">'+LIFT.map(l=>'<button data-lift="'+l[2]+'"><i style="background:#d9b36a"></i>'+l[1]+'</button>').join('')+'<button data-lift="tripulacao"><i style="background:#8d918e"></i>Convés E - Scotland Road, pela porta de emergência</button></div><p class="note">As cabines ficam paradas até a chamada pelo botão ao lado da grade. A viagem é uma transição do museu, com indicador de andar, até um ambiente daquele convés.</p>';}
 else if(t==='sink'){h='<div class="skTop"><div class="skrow"><div><div id="skc">23h38</div><div class="note" style="margin:0" id="skd">14 de abril</div></div><button class="btn on" id="skp">'+icPP(sk.play)+' <span class="sw'+(sk.play?' b':'')+'"><span>Reproduzir</span><span>Pausar</span></span></button><button class="btn" id="sk0" title="Voltar ao início">'+ic('start')+'</button><div class="musw" id="musW"><div class="musp"><div id="musS" tabindex="0" role="slider" aria-label="Volume da música"><b></b><u></u></div><button id="musPP" title="Pausar a música">'+icPP(false)+'</button><button id="musMt" title="Silenciar a música">'+ic('violinOff')+'</button></div><button id="skM" aria-label="Música do naufrágio">'+ic('violin')+'</button></div></div><div class="skch"><button class="btn" data-ch="0">Colisão</button><button class="btn" data-ch="1">Naufrágio</button><button class="btn" data-ch="2">Descida</button><button class="btn" data-ch="3">Destroços</button></div><input id="skr" type="range" min="-2" max="176" step="0.5" value="-2"><div class="kv"><div><span id="skA">0°</span><small>inclinação</small></div><div><span id="skB">intacto</span><small>casco</small></div><div><span id="skL">acesas</span><small>luzes</small></div><div><span id="skN">0 / 20</span><small>botes na água</small></div></div></div><div id="skev">'+SK.map((e,i)=>'<div class="ev" data-sk="'+e[0]+'"><b>'+e[1]+'</b><p style="display:block">'+esc(e[2])+'</p></div>').join('')+'<details class="moreInfo"><summary>Como foi reconstituído</summary>'+topicos('os horários são os de bordo e seguem os inquéritos de 1912 e estudos posteriores; alguns são aproximados e discutidos. Os últimos cinco minutos passam em câmera lenta. Ângulos, a ordem exata da queda das chaminés e o movimento das duas metades são aproximações: a ruptura é mostrada como um corte limpo entre a 3ª e a 4ª chaminés. Os botes deixam os turcos no horário aproximado de cada um; os 16 botes dos turcos somem do convés nesse momento e suas posições na água são ilustrativas; os quatro desmontáveis não têm peça própria no modelo. Na colisão, o navio avança e guina para bombordo antes de raspar o gelo por boreste, a vante. O tamanho e a forma do iceberg, a trajetória exata, a contraguinada e a duração da raspagem são aproximações ilustrativas. Na descida, a altura da coluna d’água está comprimida (400 m no modelo para 3.800 m reais); no fundo, a distância entre proa e popa está em escala, e a popa aparece apenas achatada, sem o detalhe real dos danos. Das cerca de 2.200 pessoas a bordo, perto de 710 sobreviveram.',1)+'</details><details class="moreInfo"><summary>A música do violino</summary>'+topicos('Os oito músicos do Titanic, liderados pelo violinista Wallace Hartley, tocaram no convés para acalmar os passageiros enquanto os botes eram arriados, e nenhum deles sobreviveu. Vários sobreviventes contaram que o último hino foi este, um hino religioso do século XIX sobre buscar consolo em Deus na hora da provação; Hartley teria dito antes que o tocaria se estivesse num naufrágio. Outros relatos, como o do operador Harold Bride, apontam a valsa “Songe d’Automne”, e não se sabe qual versão da melodia teria sido tocada. A escolha aqui segue a tradição mais conhecida, não um fato comprovado. A gravação foi fornecida pelo autor do museu; a música toca separada do som ambiente. Toque no violino para abrir o volume (a música começa ao abrir); o botão no fim da barra silencia e restaura.',1)+'</details><details class="moreInfo"><summary>A descida ao fundo</summary>'+topicos('a proa, afilada, teria descido num ângulo raso e planado à frente, chegando a uns 600 m da popa; a popa, cheia de ar e rompida, teria girado e caído quase na vertical. Isso é o que os destroços e as reconstruções indicam - não há registro do trajeto real, e a animação é uma representação plausível. Os tempos da descida (cerca de 5 a 10 minutos) estão comprimidos.',1)+'</details></div>';}
 else if(t==='sobre'){h=(window.TitanicI18n?.picker()||'')+'<h4>Como ler as fichas</h4><div class="tags"><span class="tg D">Documentado</span><span class="tg R">Reconstrução visual</span><span class="tg S">Simplificação</span></div><p class="note" style="color:var(--ink)">Dimensões, máquinas, caldeiras, botes e organização dos conveses seguem os registros do Titanic em abril de 1912. Toda a geometria 3D é reconstrução feita por código: o casco é gerado por fórmulas e os interiores foram montados a partir de descrições e fotografias de época, muitas do gêmeo Olympic.</p>'+
  '<h4>Implementado nesta versão</h4><p class="note">Exterior completo · 10 conveses com planta e 45 ambientes localizados · 26 cenários internos em 3D com caminhada: Grande Escadaria com elevadores em movimento, ponte, aposentos do comandante, sala Marconi, lounge, sala de leitura, salão de fumar, restaurante, Café Parisien, corredor, ginásio, piscina, banhos turcos, squash, biblioteca, escadaria da 2ª classe, salas da 3ª classe, cabines e salões de jantar · passagem a pé entre ambientes pelas portas e pelo elevador · gávea · caldeiras, máquinas, turbina, dínamos e hélices animados · telégrafo · Morse · alagamento · reconstituição do naufrágio · rota · dia/noite · blueprint, corte e vista explodida · busca.</p><p class="note">Toques: clique (ou toque) nos objetos para vê-los reagir. No ginásio, o saco de pancada, as bicicletas, o remo, o cavalo e o camelo elétricos e os pesos; na quadra, a bola e as raquetes; nos quartos e salões, cortinas, guarda-roupas, travesseiros, cadeiras, malas, louça, copos e abajures; na cozinha da proa, panelas, chaleira e pia; na piscina, a água, as duchas e a escada de mármore, única entrada na água. As reações e os sons são interpretação do museu.</p>'+
  '<h4>Limites desta versão</h4><p class="note"><b>Passagens:</b> os corredores dos conveses A e C, a escadaria de ré e as escadas até a piscina, a quadra e o salão da 3ª classe são percorridos a pé. Medidas e posições são aproximadas; o caminho segue o relatório britânico de 1912 e as plantas consultadas.<br><b>Imagens históricas:</b> sete imagens em domínio público do Wikimedia Commons aparecem nas fichas correspondentes, com legenda, autoria e fonte; a ficha diz quando se trata de desenho ou do navio gêmeo. O museu procura primeiro o arquivo na pasta assets/images/historical e, se não o achar, busca a imagem no Commons; onde imagens externas são bloqueadas, fica o atalho para a fonte.<br><b>Modelo do navio:</b> há um único Titanic na cena - o modelo “RMS Titanic 1912”, de Renan_1912 (<a href=\"https://sketchfab.com/3d-models/rms-titanic-1912-fe1019b8f4bf46eea28cdb7a866f05e0\" target=\"_blank\" rel=\"noopener\">Sketchfab</a>, licença <a href=\"http://creativecommons.org/licenses/by/4.0/\" target=\"_blank\" rel=\"noopener\">CC BY 4.0</a>). É exibido com a geometria completa (sem simplificação), as texturas originais e as faces com a orientação definida pelo autor; o arquivo foi apenas comprimido e dividido pelo museu em partes articuladas: duas metades do casco, superestrutura, quatro chaminés, dois mastros, cordame, 16 botes, três hélices e leme; o casco foi escurecido, as janelas ganharam luz noturna e 18 molduras triangulares soltas nas laterais do convés A, sem correspondência identificada no navio real, foram retiradas. Conveses internos, anteparas, caldeiras e máquinas são gerados por código e ajustados à forma desse casco. Se o modelo não puder ser carregado, o museu usa um casco gerado por código no lugar (nunca os dois).<br><b>Sons:</b> o mar, a água no casco, as máquinas (com batida ligada às rotações), os ruídos do naufrágio e a colisão são sintetizados no navegador. O apito e o sino usam as gravações do autor do museu quando presentes em assets/audio/ship; na falta delas, sons sintetizados. Abaixo da superfície, o som ambiente e os efeitos ficam abafados (filtro passa-baixas). O botão das ondas abre o volume do som ambiente (mar, água no casco, máquinas), que começa em 10% e tem um botão de mudo próprio; apito, sinos, telégrafo e Morse não dependem dele.<br>O mudo do alto-falante silencia todos os sons do museu; ao desligá-lo, cada volume volta ao que era.<br><b>Ponte:</b> o timão gira com o leme e as alavancas dos cinco telégrafos acompanham a ordem dada; todas se movem juntas, o que é uma simplificação.<br><b>Oceano:</b> ondulação, ondas de proa e de esteira (padrão de Kelvin, com comprimento de onda ligado à velocidade) e espuma são calculados por shader; é uma aproximação visual, não uma simulação de fluidos.<br><b>Naufrágio:</b> ruptura, queda das chaminés, posição dos botes, ondas e espuma da ruptura e a descida das duas metades são representações esquemáticas, não reconstituições exatas. No fundo, as luzes âmbar são de observação (como as dos submersíveis que visitam os destroços), um recurso visual.<br><b>Ingressos:</b> o gerador de ingressos é uma ferramenta à parte, aberta num painel sobre o museu; o ingresso desenhado segue o modelo original do gerador.<br><b>Ainda sem cenário:</b> Verandah Café, sala de fumar da 2ª classe.</p>'+
  refHTML()+
  '<h4>Autoria</h4><p class="note" style="color:var(--ink)"><b style="color:var(--brass);font-size:14px">Desenvolvido por Davi Caetano</b><br>Projeto independente de museu virtual e simulação tridimensional do RMS Titanic, dedicado à exploração interativa, à história naval e à visualização de estruturas e acontecimentos relacionados à embarcação.</p><p class="note"><a class="lnk" href="https://www.linkedin.com/in/davicaetanosilva/" target="_blank" rel="noopener"><svg class="ic" viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="3" width="18" height="18" rx="3.5"/><path d="M8 10.5V17M8 7.4v.1M11.5 17v-6.5M11.5 13.2c0-1.6 1-2.7 2.4-2.7s2.1 1 2.1 2.6V17"/></svg>Contato profissional: LinkedIn</a></p>';}
 backUI();
 pDyn.innerHTML=h;
 pDyn.querySelectorAll('figure.hist img').forEach(im=>im.addEventListener('error',()=>{const f=im.closest('figure'),k=HIMG[f.dataset.k]||{};if(!im.dataset.r&&k.f){im.dataset.r='1';im.src='https://commons.wikimedia.org/wiki/Special:FilePath/'+encodeURIComponent(k.f)+'?width=800';}else{im.remove();f.classList.add('off');}}));
 if(t==='busca'){const q=$('#q'),run=()=>{S.q=q.value;const L=buscar(S.q);$('#qr').innerHTML=norm(S.q).trim().length<2?'':L.map(e=>e.id?qRow(e.id):aRow(e.a)).join('')||'<p class="note">Nada encontrado.</p>';};q.addEventListener('input',run);run();}
 if(t==='morse'){const mi=$('#mi'),up=()=>{$('#mo').textContent=toMorse(mi.value);};mi.addEventListener('input',up);up();$('#mplay').addEventListener('click',()=>{ac();if(mor.on)morseStop();else morsePlay(mi.value);});}
 if(t==='lamp'){const mi=$('#lampMessage'),up=()=>{CMD.lampText=mi.value;$('#lampCode').textContent=lampGroups(mi.value).map(w=>w.join(' ')).join(' / ');lampUI();};mi.addEventListener('input',up);mi.addEventListener('keydown',e=>{if(e.key==='Enter'){e.preventDefault();if(!CMD.lampActive?.())CMD.lampPlay?.(lampGroups(mi.value));}});$('#lampPlay').addEventListener('click',()=>{if(CMD.lampActive?.())CMD.lampStop?.();else CMD.lampPlay?.(lampGroups(mi.value));});$$('[data-lamp-message]').forEach(b=>b.addEventListener('click',()=>{CMD.lampStop?.();mi.value=b.dataset.lampMessage;up();}));up();}
 if(t==='tele'){teleUI();teleBind();const na=$('#navAnc');if(na){na.addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;if(b.dataset.an==='v'){if(S.mode!=='navio'||S.visit||S.fp)setMode('navio',true);fly({t:V(129,16,3),th:.62,ph:1.42,r:30},1600);}else ancGo(+b.dataset.an);});ancUI();}$('#iRud').addEventListener('input',e=>{nav.rud=+e.target.value;rudUI();});$('#bMid').addEventListener('click',()=>{nav.rud=0;rudUI();});holdWh($('#bWh'));rudUI();}if(t==='flood')floodUI();if(t==='rota')evSel(0);
 if(t==='sink'){musBind();$('#skr').addEventListener('input',e=>skSeek(+e.target.value));$$('[data-ch]').forEach(b=>b.addEventListener('click',()=>skGo([-2,.6,161.5,173][+b.dataset.ch])));$('#skp').addEventListener('click',()=>{if(sk.t>=176){sk.play=false;skSeek(-2);}sk.play=!sk.play;sinkApply();});$('#sk0').addEventListener('click',()=>{sk.play=false;skSeek(-2);});}}
function act(a,v){ac();if(a==='whistle'){blowWhistle();return;}if(a==='mode')modeGo(v);else if(a==='go')goto(v);else if(a==='visit'){const q=v.split(':');visit(q[0],q[1]);if(q[1]&&P[q[1]]){S.sel=[q[1]];}}else if(a==='tab')openTab(v);else if(a==='cam'){modeGo(v);}else if(a==='walk')walk(v);else if(a==='gavea')gavea();else if(a==='night'){S.night=!S.night;applyLook();}}
pDyn.addEventListener('click',e=>{const pre=S.tab?snap():null;if(pre)hist.push(pre);pClick(e);if(pre&&hist[hist.length-1]===pre&&!(performance.now()-(CENA.nav||-1e9)<300&&!histLock2)&&(histLock2||!S.tab||(S.tab===pre.tab&&S.cat===pre.cat&&S.sel[0]===pre.sel[0]))){hist.pop();}histLock2=false;if(hist.length>14)hist.shift();backUI();});
pDyn.addEventListener('keydown',e=>{const g=e.target.closest&&e.target.closest('g[data-fc]');if(g&&(e.key==='Enter'||e.key===' ')){e.preventDefault();fcTap(+g.dataset.fc);}});
let histLock2=false;
/* voltar: botão redondo ao lado do X, só quando há de onde voltar */
function backUI(){const b=$('#sheetB');if(!b.firstChild)b.innerHTML=ic('back');b.hidden=!(hist.length||S.tab==='cat');}
$('#sheetB').addEventListener('click',()=>{goBack();backUI();});
function fcTap(i){fl.sel=i;if(fl.on.has(i))floodReset(true,i);else fl.on.add(i);fl.over=false;floodUI();}
function pClick(e){const fcG=e.target.closest('g[data-fc]');if(fcG){fcTap(+fcG.dataset.fc);return;}const fg=e.target.closest('figure.hist');if(fg&&e.target.tagName==='IMG'){lbOpen(e.target.src,fg.dataset.cap);return;}const ev=e.target.closest('.ev');if(ev){if(ev.dataset.sk!==undefined){skGo(+ev.dataset.sk);}else evSel(+ev.dataset.ev);return;}const b=e.target.closest('button');if(!b)return;const d=b.dataset;if(d.walkRoom){panelRoomWalk(b);return;}if(d.back){hist.pop();histLock2=true;goBack();return;}if(d.home){hist.length=0;histLock2=true;S.sel=[];openTab('explorar');return;}
 if(d.mwalk){walk(d.mwalk);return;}
 if(d.lift2){ac();const k=+d.lift2,y0=SETS.escada2.O.y,cur=Math.max(0,Math.min(E2.N-1,Math.round((F.p.y-y0)/E2.H)));liftRide(null,()=>{F.p.set(SETS.escada2.O.x-1.6,y0+k*E2.H,SETS.escada2.O.z+1.15);F.yaw=-PI/2;F.pitch=0;F.ys=undefined;pLock=true;S.fp=true;closeSheet();S.liftFrom=null;applyLook();elArrive();},{L:E2.D.map(q=>[q==='Botes'?'BT':q,'']).reverse(),to:E2.N-1-k,cur:E2.N-1-cur,t:'Elevador da 2ª classe'});return;}
 if(d.lift){ac();const fp=S.fp||!!S.liftFrom;liftRide(d.lift,()=>{S.dm=0;visit(d.lift.split(':')[0]);if(fp)startFP('lift');closeSheet();S.liftFrom=null;elArrive();});return;}
 if(d.ficha){S.sel=[d.ficha];openTab('ficha');}else if(d.go)goto(d.go,d.room);else if(d.cat!==undefined){S.cat=CATS[+d.cat];openTab('cat');}else if(d.cur){const c=b.parentNode.nextElementSibling;c.hidden=!c.hidden;b.setAttribute('aria-expanded',String(!c.hidden));}else if(d.a)act(d.a,d.v);else if(d.tab)openTab(d.tab);else if(d.visit){const q=d.visit.split(':');visit(q[0],q[1]);renderTab();}
 else if(d.ord!==undefined)sendOrder(+d.ord);else if(d.m!==undefined){$('#mi').value=d.m;$('#mo').textContent=toMorse(d.m);ac();morsePlay(d.m);}
 else if(d.fs!==undefined){floodReset(true);fl.sel=-1;d.fs.split(',').filter(x=>x!=='').forEach(x=>fl.on.add(+x));floodUI();}
 else if(d.act==='focus')adrFrame(S.sel[0]);else if(d.act==='kelvin')kelvinGo();else if(d.act==='gavea')gavea();else if(d.act==='night'){S.night=!S.night;applyLook();if(b.classList.contains('dn')){b.classList.toggle('nite',S.night);b.querySelector('.dnL').classList.toggle('b',S.night);}}else if(d.act==='berg'){S.berg=!S.berg;applyLook();const w=b.querySelector('.sw');if(w)w.classList.toggle('b',S.berg);b.classList.toggle('shut',!S.berg);b.setAttribute('aria-pressed',S.berg?'true':'false');}else if(d.act==='aviso')aviso();else if(d.act==='ladDown')ladGo(1);else if(d.act==='sino'){ac();ringBell(1);}}
function evSel(i){$$('.ev').forEach((e,k)=>e.classList.toggle('on',k===i));const e=EVENTS[i],d=$('#evd');if(d){d.setAttribute('cx',((e[3]+80)/85*340).toFixed(1));d.setAttribute('cy',((57-e[4])/22*130).toFixed(1));}}
function aviso(){ac();if(!ringBell(3))return;setTimeout(()=>phoneRing(false),3300);const g=$('#gst'),L=['Sino: três toques - objeto bem à frente.','Telefone para a ponte: “Há alguém aí?” - “Sim. O que você viu?”','“Iceberg, bem à frente!” - “Obrigado.”','Daqui em diante a decisão é do oficial de quarto: leme e telégrafo.'];L.forEach((s,i)=>setTimeout(()=>{if($('#gst'))$('#gst').textContent=s;},i*2600));}

/* ---- telégrafo ---- */
function sendOrder(i){ac();tel.ord=i;tel.stage=1;tel.t=1.3;bell();teleUI();}
/* telégrafo interativo: a alavanca do mostrador da ponte responde a toque e arraste, e o controle deslizante
   mostra a ordem por extenso; ao soltar, a ordem é enviada (campainha, resposta da casa de máquinas) */
const TD={drag:false,last:-1,tick:0};
function tsPosition(v){const tr=$('#tsTrack');if(tr)tr.style.setProperty('--pos',(v/8*100)+'%');}
function tsShow(i,v=i){const n=$('#tsN'),e=$('#tsE'),r=$('#tsR'),a=document.getElementById('dpa');if(n)n.textContent=ORD_PT[i];if(e)e.textContent=ORDERS[i];if(r)r.setAttribute('aria-valuetext',ORD_PT[i]);tsPosition(v);if(a&&TD.drag)a.style.transform='rotate('+((v-4)*32)+'deg)';}
function teleTick(i){if(i===TD.last)return;TD.last=i;const now=performance.now();if(now-TD.tick<55)return;TD.tick=now;if(ac()){tone(920,.032,'triangle',.032);tone(1550,.022,'sine',.013);}}
function teleBind(){const r=$('#tsR'),sv=$('#dpSvg'),tr=$('#tsTrack');TD.drag=false;TD.last=tel.ord;if(r){r.value=tel.ord;tsShow(tel.ord);
 const preview=()=>{const v=+r.value,i=Math.max(0,Math.min(8,Math.round(v)));TD.drag=true;tr.classList.add('drag');tsShow(i,v);teleTick(i);};
 const commit=()=>{const i=Math.max(0,Math.min(8,Math.round(+r.value)));TD.drag=false;tr.classList.remove('drag');r.value=i;tsPosition(i);if(i!==tel.ord)sendOrder(i);else teleUI();};
 const cancel=()=>{TD.drag=false;tr.classList.remove('drag');teleUI();};
 r.addEventListener('pointerdown',()=>{ac();TD.last=tel.ord;});
 r.addEventListener('input',preview);r.addEventListener('change',commit);r.addEventListener('pointercancel',cancel);r.addEventListener('pointerup',()=>{if(TD.drag)commit();});
 r.addEventListener('keydown',e=>{let i=tel.ord;if(e.key==='ArrowRight'||e.key==='ArrowUp')i++;else if(e.key==='ArrowLeft'||e.key==='ArrowDown')i--;else if(e.key==='Home')i=0;else if(e.key==='End')i=8;else return;e.preventDefault();e.stopPropagation();i=Math.max(0,Math.min(8,i));r.value=i;teleTick(i);commit();});}
 if(!sv)return;const idx=e=>{const b=sv.getBoundingClientRect(),dx=e.clientX-(b.left+b.width/2),dy=e.clientY-(b.top+b.height/2),a=Math.atan2(dx,-dy)*180/PI;return Math.max(0,Math.min(8,Math.round(a/32)+4));};
 let cur=tel.ord;const mv=e=>{cur=idx(e);TD.drag=true;tsShow(cur);teleTick(cur);if(r)r.value=cur;};
 sv.addEventListener('pointerdown',e=>{e.preventDefault();e.stopPropagation();try{sv.setPointerCapture(e.pointerId);}catch(_){}sv.classList.add('grab');TD.last=tel.ord;ac();mv(e);});
 sv.addEventListener('pointermove',e=>{if(sv.classList.contains('grab'))mv(e);});
 const up=()=>{if(!sv.classList.contains('grab'))return;sv.classList.remove('grab');TD.drag=false;if(cur!==tel.ord)sendOrder(cur);else teleUI();};sv.addEventListener('pointerup',up);sv.addEventListener('pointercancel',up);
 sv.addEventListener('keydown',e=>{const k=e.key;let i=tel.ord;if(k==='ArrowRight'||k==='ArrowUp')i++;else if(k==='ArrowLeft'||k==='ArrowDown')i--;else return;e.preventDefault();e.stopPropagation();i=Math.max(0,Math.min(8,i));if(i!==tel.ord)sendOrder(i);});}
function teleUI(){const set=(id,i)=>{const e=document.getElementById(id);if(e)e.style.transform='rotate('+((i-4)*32)+'deg)';};if(!TD.drag)set('dpa',tel.ord);set('dpb',tel.ack);set('dma',tel.ack);set('dmb',tel.eng);
 if(!TD.drag){const r=$('#tsR');if(r)r.value=tel.ord;tsShow(tel.ord);}const s=$('#tst');if(s)s.textContent=tel.stage===1?'Ponte: ordem “'+ORD_PT[tel.ord]+'” enviada. Aguardando a casa de máquinas…':tel.stage===2?'Casa de máquinas: campainha - ordem recebida. O maquinista responde…':'Ordem confirmada: “'+ORD_PT[tel.ack]+'” ('+ORDERS[tel.ack]+'). Os maquinistas ajustam as válvulas.'+(tel.ack>=7?' Turbina em carga.':tel.ack>4?' Turbina isolada: vapor direto aos condensadores.':tel.ack<4?' Máquinas invertidas; turbina parada.':'');}
function teleStep(dt){if(tel.stage===1||tel.stage===2){tel.t-=dt;if(tel.t<=0){if(tel.stage===1){tel.eng=tel.ord;tel.stage=2;tel.t=1.5;bell();}else{tel.ack=tel.eng;tel.stage=3;bell();}if(S.tab==='tele')teleUI();}}}
/* ---- morse ---- */
const mor={on:false,tm:null};
function toMorse(s){return s.toUpperCase().split('').map(c=>c===' '?'/':(MORSE[c]||'')).filter(x=>x).join(' ');}
/* Morse óptico usa a mesma tabela, sem ligar o transmissor Marconi. SOS e a chamada AA são sinais unidos. */
function lampGroups(s){return s.normalize('NFD').replace(/[\u0300-\u036f]/g,'').toUpperCase().trim().split(/\s+/).map(w=>w==='SOS'?['...---...']:w==='AA'?['.-.-']:Array.from(w).map(c=>MORSE[c]).filter(Boolean)).filter(w=>w.length);}
function lampUI(){const b=$('#lampPlay'),mi=$('#lampMessage'),st=$('#lampStatus');if(!b||!mi||!st)return;const active=!!CMD.lampActive?.();b.innerHTML=ic(active?'stop':'play')+(active?' Parar':' Transmitir');b.disabled=!active&&(!CMD.lampPlay||!lampGroups(mi.value).length);st.textContent=active?'Transmitindo pela luz…':'';if(!active)$('#lampIndicator')?.classList.remove('on');}
/* mecanismos da estação: o conjunto motor-alternador embala e para aos poucos; os ponteiros sobem com ele; a fita do detector magnético corre sempre, a corda;
   a alavanca do manipulador baixa a cada ponto e traço */
function radioStep(dt){(SETS.radio.all||[]).forEach(r=>{const u=r.userData;if(!u.disc||!r.parent||!(r===SETS.radio.g?r.visible:S.walk==='ponte'))return;const e=Math.min(1,dt*14);
 u.sp=(u.sp||0)+((mor.on?1:0)-(u.sp||0))*Math.min(1,dt*(mor.on?2.2:.8));u.disc.rotation.z+=dt*26*u.sp;u.needles.forEach(n=>{const t=PI*.62-PI*1.24*n.v*u.sp*(u.on?1:.9);n.o.rotation.z+=(t-n.o.rotation.z)*Math.min(1,dt*6);});u.pil.forEach(m=>{m.emissiveIntensity=.25+1.6*u.sp;});
 u.mag.forEach(d=>{d.rotation.y-=dt*.95;});u.wind.rotation.z-=dt*.05;u.key.rotation.x+=((u.on?.045:0)-u.key.rotation.x)*Math.min(1,dt*30);
 const D=new Date(),mi=D.getMinutes()+D.getSeconds()/60;u.clock[1].rotation.z=-mi/60*PI*2;u.clock[0].rotation.z=-((D.getHours()%12)+mi/60)/12*PI*2;});}
function sparkSet(on){const l=$('#mlamp');if(l)l.classList.toggle('on',on);(SETS.radio.all||[]).forEach(r=>{const u=r.userData;u.spark.visible=!!on;u.sparkL.intensity=on?.55:0;u.on=!!on;});}
function morsePlay(s){morseStop();const m=toMorse(s);if(!m)return;mor.on=true;const b=$('#mplay');if(b)b.innerHTML=ic('stop')+' Parar';const U=.085;let i=0;
 const next=()=>{if(!mor.on)return;if(i>=m.length){morseStop();return;}const c=m[i++];const mo=$('#mo');if(mo)mo.innerHTML=esc(m.slice(0,i-1))+'<b>'+esc(c)+'</b>'+esc(m.slice(i));
  if(c==='.'||c==='-'){const d=(c==='.'?1:3)*U;sparkSet(true);tone(540,d,'sawtooth',.07);mor.tm=setTimeout(()=>{sparkSet(false);mor.tm=setTimeout(next,U*1000);},d*1000);}else mor.tm=setTimeout(next,(c==='/'?4:2)*U*1000);};next();}
function morseStop(){if(mor.tm)clearTimeout(mor.tm);mor.on=false;mor.tm=null;sparkSet(false);const b=$('#mplay');if(b)b.innerHTML=ic('play')+' Transmitir';}
/* ---- alagamento: hidrostática linear ---- */
const PERM=i=>(i<4||i>12)?.4:.7;   // calibrado: ver nota da aba
function floodInit(){if(!fl.H){let A=0,Mx=0;for(let x=-134;x<=134;x++){const b=2*hb(x,WL);A+=b;Mx+=b*x;}const xf=Mx/A;let I=0;for(let x=-134;x<=134;x++)I+=2*hb(x,WL)*(x-xf)*(x-xf);
  const vol=[];for(let i=0;i<16;i++){const x0=Math.ceil(CB[i+1]),x1=Math.floor(CB[i]),t=[0];let v=0;for(let k=1;k<=46;k++){let a=0;for(let x=x0;x<x1;x++)a+=2*hb(x+.5,k*.5-.25);v+=a*.5*PERM(i);t.push(v);}vol.push(t);}fl.H={A:A,xf:xf,I:I,vol:vol};}
 leave();S.mode='corte';S.bp=false;S.cut=true;S.ax='z';S.cutV=50;S.exT=0;S.ghost=false;S.labels=false;$$('#modes button').forEach(b=>b.classList.toggle('on',b.dataset.m==='corte'));fly({t:V(10,10,0),th:.1,ph:1.4,r:rFor(330)});}
function floodReset(keep,only){if(only!==undefined){fl.on.delete(only);fl.sp.clear();for(let i=0;i<16;i++)if(!fl.on.has(i))fl.lvl[i]=0;}else{fl.on.clear();fl.sp.clear();fl.lvl.fill(0);}fl.over=false;fl.msg='';if(!keep){fl.sink=0;fl.trim=0;root.position.y=0;root.rotation.z=0;floodM.forEach(m=>m.visible=false);}}
function floodStep(dt){const H=fl.H;if(!H||S.tab!=='flood')return;let W=0,Mo=0,moving=false,n=0;
 for(let i=0;i<16;i++){const xm=(CB[i]+CB[i+1])/2,act=fl.on.has(i)||fl.sp.has(i);if(act){n++;const tg=Math.min(22.5,WL+fl.sink+fl.trim*(xm-H.xf));if(!fl.over&&tg>fl.lvl[i]+.01){fl.lvl[i]+=Math.min(tg-fl.lvl[i],dt*(.6+ (tg-fl.lvl[i])*.5));moving=true;}}
  const k=Math.min(45.999,fl.lvl[i]*2),k0=k|0,v=H.vol[i][k0]+(H.vol[i][k0+1]-H.vol[i][k0])*(k-k0);W+=v;Mo+=v*(xm-H.xf);const m=floodM[i];m.visible=fl.lvl[i]>.05;if(m.visible){m.scale.y=fl.lvl[i];m.position.y=fl.lvl[i]/2;}}
 if(!fl.over)for(let j=0;j<15;j++){if(fl.lvl[j]>BHTOP[j]+.03&&!fl.on.has(j+1)&&!fl.sp.has(j+1)){fl.sp.add(j+1);}if(fl.lvl[j+1]>BHTOP[j]+.03&&!fl.on.has(j)&&!fl.sp.has(j)){fl.sp.add(j);}}
 fl.sink=W/H.A;fl.trim=Mo/H.I;const bow=WL+fl.sink+fl.trim*(134.5-H.xf),st=WL+fl.sink+fl.trim*(-134.5-H.xf);
 if(!fl.over&&(fl.sp.size>0&&(bow>18.3||fl.sp.size>=2))){fl.over=true;}
 root.rotation.z=-fl.trim;root.position.y=-(fl.sink-fl.trim*H.xf);
 const e=(id,v)=>{const x=document.getElementById(id);if(x)x.textContent=v;};e('fB',nf(bow,1));e('fS',nf(st,1));e('fT',nf(fl.trim*180/PI,1)+'°');e('fN',n);
 const s=$('#fst');if(s){let m,c='var(--ok)';if(fl.over){m='O navio afunda. A água passa de um compartimento para o outro e não para mais.';c='var(--bad)';}
  else if(fl.sp.size){m='A água está passando para o compartimento vizinho.';c='var(--warn)';}else if(!n){m='Navio intacto. Escolha onde a água entra.';}else if(moving){m='A água está entrando. O navio baixa e inclina.';c='var(--warn)';}
  else m='O navio aguenta. A água parou de subir e ele continua flutuando.';s.textContent=m;s.style.color=c;}floodSil();}
function floodUI(){$$('.fsil g[data-fc]').forEach(b=>{const i=+b.dataset.fc,on=fl.on.has(i);b.classList.toggle('on',on);b.classList.toggle('sel',fl.sel===i);b.setAttribute('aria-pressed',on);});const n=$('#fcN');if(n){const k=fl.sel>=0;n.textContent=k?COMP[fl.sel]:'Toque num compartimento';$('#fcS').textContent=k?(fl.on.has(fl.sel)?'aberto ao mar':'seco'):'';}}
function floodSil(){const L=$$('.fsil .agu');for(let i=0;i<L.length;i++){const v=Math.round(fl.lvl[i]*12.5)/10;if(L[i]._v!==v){L[i]._v=v;L[i].setAttribute('y',(87.5-v).toFixed(1));L[i].setAttribute('height',v.toFixed(1));}}}
const nf=(v,d)=>v.toFixed(d).replace('.',',');

/* ---- reconstituição do naufrágio (cinemática, por quadros-chave) ---- */
/* salto na linha do tempo: mantém o estado de reprodução (tocando continua tocando; pausado continua pausado) e ressincroniza o que dependia de eventos já passados */
function skSeek(t){
 const target=Math.max(-2,Math.min(176,t)),jump=skCap(target)!==skCap(sk.t)||target>=161.5&&Math.abs(target-sk.t)>1;
 if(target<.6&&Math.abs(target-sk.t)>.2||jump)skCh=-1;
 sk.t=target;sk.seeking=true;
 try{try{if(typeof wtdToggle==='function')wtdToggle(sk.t>=COL_HIT+.07);}catch(e){}sinkApply();
  if(jump&&tween){const o=tween.to;skSetCamera(o);}
 }finally{sk.seeking=false;}
}
/* põe as peças do navio no lugar de uma vez: antes só o número voltava a zero e elas ficavam afastadas */
function exSet(v){S.ex=S.exT=v;items.forEach(it=>{it.o.position.copy(it.base).addScaledVector(it.ex,v);});grid.position.y=-2-36*v;exFrag();}
function sinkInit(){_met=null;document.body.classList.add('naufragio');setTimeout(resize,30);S.wbAuto=false;ANC.u=0;ANC.dir=0;ANC.v=0;ANC.sT=0;ancPanel(false);if(GLX.anc)ancStep(0);skCh=-1;sk.shift=null;sk.cp=null;sk.seeking=false;{const a=ac();if(a)crBuf(a,4.6);}leave();S.mode='navio';S.bp=false;S.cut=false;exSet(0);S.ghost=false;S.labels=false;S.sel=[];sk.np=S.night;sk.nk=1;sk.nd=false;sk.nv={kn:sim.kn,rpm:sim.rpm,trpm:sim.trpm,burn:sim.burn,ord:tel.ord,eng:tel.eng,ack:tel.ack,stage:tel.stage};S.night=true;sk.t=-2;sk.play=false;tel.ord=tel.eng=tel.ack=4;tel.stage=3;$$('#modes button').forEach(b=>b.classList.toggle('on',b.dataset.m==='navio'));fly(colCamera(-2),1800);}
/* peças usadas na reconstituição: luzes, botes, chaminés, metades do casco */
const XS=GL?-24:-39,SPL=157.8,/* a rasgadura começa um pouco antes de o casco se separar */SPH=157.22,emMats=[];meshes.forEach(m=>{(Array.isArray(m.userData.real)?m.userData.real:[m.userData.real]).forEach(mm=>{if(mm.emissiveMap&&emMats.indexOf(mm)<0){if(/^(BlueEnsign|1024px_White_Star_flag_NEW_svg|untitled)$/.test(mm.name||'')||/White_Star_flag|Ensign/.test(mm.name||'')){mm.emissiveIntensity=.4;return;}emMats.push(mm);}});});winMats.forEach(m=>emMats.push(m));
const boatIt=items.find(i=>i.id==='bote'),boatG=boatIt?boatIt.o:null,boatIM=(boatG&&!GL)?boatG.children[0]:null,boatM0=[];if(boatIM){const m=new T.Matrix4();for(let i=0;i<16;i++){boatIM.getMatrixAt(i,m);boatM0.push(m.clone());}}
const BL=[130,80,90,75,80,65,130,110,110,115,105,120,100,121,125,85,145,155,140,155],BX=[55,55,48,48,41,41,-36,-36,-45,-45,-54,-54,-63,-63,62,62,61.5,52,61.5,52],M0=new T.Matrix4().makeScale(0,0,0);
const _po=new T.Object3D();function poseMat(P){_po.rotation.order=root.rotation.order;_po.rotation.set(P.rx||0,P.ry||0,P.a);_po.position.set(P.x,P.y,P.z||0);_po.scale.set(1,1,1);_po.updateMatrix();return _po.matrix;}
/* recorte de malha: move os triângulos (ou segmentos) de 'src' que passam no teste para um novo objeto, com o mesmo material, sob 'parent';
   o restante continua no objeto original. Coordenadas do teste no referencial do navio. */
const _xv=new T.Vector3(),_xP=[new T.Vector3(),new T.Vector3(),new T.Vector3()];
const _CI=new Map();let _ciKeep=false;
function splitMesh(src,test,parent){const ge=src.geometry,p=ge&&ge.attributes.position;if(!p)return null;root.updateMatrixWorld(true);const rinv=new T.Matrix4().copy(root.matrixWorld).invert(),Mx=new T.Matrix4().multiplyMatrices(rinv,src.matrixWorld),st=src.isLineSegments?2:3,ix=ge.index?ge.index.array:null,n=(ix?ix.length:p.count)/st,rem=new Uint32Array(n*st),take=[];let rn=0;
 /* o teste por peça inteira (takeComps) só usa o número do triângulo: dispensa as posições */const so=test.soT,il=p.isInterleavedBufferAttribute,A=il?p.data.array:p.array,sd=il?p.data.stride:p.itemSize,o0=il?p.offset:0,M=Mx.elements;
 for(let t=0;t<n;t++){if(!so)for(let e=0;e<st;e++){const k=(ix?ix[t*st+e]:t*st+e)*sd+o0,x=A[k],y=A[k+1],z=A[k+2],w=1/(M[3]*x+M[7]*y+M[11]*z+M[15]),P=_xP[e];P.x=(M[0]*x+M[4]*y+M[8]*z+M[12])*w;P.y=(M[1]*x+M[5]*y+M[9]*z+M[13])*w;P.z=(M[2]*x+M[6]*y+M[10]*z+M[14])*w;}if(test(_xP,st,t))for(let e=0;e<st;e++)take.push(ix?ix[t*st+e]:t*st+e);else for(let e=0;e<st;e++)rem[rn++]=ix?ix[t*st+e]:t*st+e;}
 if(!take.length)return null;const mp=new Map(),ni=take.map(k=>{let v=mp.get(k);if(v===undefined){v=mp.size;mp.set(k,v);}return v;}),ng=new T.BufferGeometry();
 Object.keys(ge.attributes).forEach(nm=>{const at=ge.attributes[nm],sz=at.itemSize,base=at.isInterleavedBufferAttribute?at.data.array:at.array,arr=new base.constructor(mp.size*sz);mp.forEach((nw,od)=>{arr[nw*sz]=at.getX(od);if(sz>1)arr[nw*sz+1]=at.getY(od);if(sz>2)arr[nw*sz+2]=at.getZ(od);if(sz>3)arr[nw*sz+3]=at.getW(od);});ng.setAttribute(nm,new T.BufferAttribute(arr,sz,at.normalized));});
 ng.setIndex(ni);ng.computeBoundingSphere();const big=p.count>65535;ge.setIndex(new T.BufferAttribute(big?rem.slice(0,rn):new Uint16Array(rem.subarray(0,rn)),1));/* os vértices não mudam no recorte, só a lista de triângulos: os limites já calculados continuam valendo */if(!ge.boundingSphere)ge.computeBoundingSphere();if(!ge.boundingBox)ge.computeBoundingBox();
 const o=src.isLineSegments?new T.LineSegments(ng,src.material):new T.Mesh(ng,src.material);o.userData=Object.assign({},src.userData);o.userData.edge=null;
 parent.updateMatrixWorld(true);const Mp=new T.Matrix4().multiplyMatrices(rinv,parent.matrixWorld).invert();new T.Matrix4().multiplyMatrices(Mp,Mx).decompose(o.position,o.quaternion,o.scale);parent.add(o);
 if(o.isMesh&&meshes.indexOf(src)>=0){meshes.push(o);const id=o.userData.pid;if(id&&byPart[id])byPart[id].push(o);}else if(o.isLineSegments&&lineObjs.indexOf(src)>=0)lineObjs.push(o);if(!_ciKeep)_CI.delete(src);return o;}
/* posições em ponto flutuante no referencial do navio (desfaz a quantização da malha) */
function rootPos(m){const p=m.geometry.attributes.position,rinv=new T.Matrix4().copy(root.matrixWorld).invert(),Mx=new T.Matrix4().multiplyMatrices(rinv,m.matrixWorld),a=new Float32Array(p.count*3),dv=!p.normalized?1:(p.array instanceof Int16Array?32767:p.array instanceof Uint16Array?65535:p.array instanceof Int8Array?127:255);
 const il=p.isInterleavedBufferAttribute,A=il?p.data.array:p.array,sd=il?p.data.stride:p.itemSize,o0=il?p.offset:0,e=Mx.elements;
 for(let i=0,n=p.count;i<n;i++){const k=i*sd+o0,x=A[k]/dv,y=A[k+1]/dv,z=A[k+2]/dv,w=1/(e[3]*x+e[7]*y+e[11]*z+e[15]);a[i*3]=(e[0]*x+e[4]*y+e[8]*z+e[12])*w;a[i*3+1]=(e[1]*x+e[5]*y+e[9]*z+e[13])*w;a[i*3+2]=(e[2]*x+e[6]*y+e[10]*z+e[14])*w;}return a;}
/* componentes conexos de uma malha (vértices soldados a 5 mm, no referencial do navio): separa peças inteiras, sem cortar triângulos por caixa */
function compInfo(m){let I=_CI.get(m);if(I)return I;const a=rootPos(m),ix=m.geometry.index?m.geometry.index.array:null,st=m.isLineSegments?2:3,n=Math.floor((ix?ix.length:a.length/3)/st),par=[],nv=a.length/3,vi=new Int32Array(nv).fill(-1);let hs=16;while(hs<nv*2)hs*=2;const HK=new Float64Array(hs),HV=new Int32Array(hs).fill(-1),hm=hs-1;
 /* tabela própria de vértices iguais, e cada vértice é procurado uma vez só */
 const vid=k=>{if(vi[k]>=0)return vi[k];const s=(Math.round((a[k*3]+300)*200)*16384+Math.round((a[k*3+1]+10)*200))*16384+Math.round((a[k*3+2]+40)*200);let h=(Math.imul((s/1048576)|0,73856093)^Math.imul((s%1048576)|0,19349663));h=(h^(h>>>15))&hm;while(HV[h]>=0&&HK[h]!==s)h=(h+1)&hm;let v=HV[h];if(v<0){v=par.length;HK[h]=s;HV[h]=v;par.push(v);}return vi[k]=v;},f=x=>{while(par[x]!==x){par[x]=par[par[x]];x=par[x];}return x;};
 const tv=new Int32Array(n);for(let t=0;t<n;t++){const v0=vid(ix?ix[t*st]:t*st);tv[t]=v0;for(let e=1;e<st;e++){const A=f(v0),B=f(vid(ix?ix[t*st+e]:t*st+e));if(A!==B)par[A]=B;}}
 const id=new Map(),C=[],tc=new Int32Array(n);for(let t=0;t<n;t++){const r=f(tv[t]);let c=id.get(r);if(c===undefined){c=C.length;id.set(r,c);C.push({n:0,b:new T.Box3()});}tc[t]=c;const cc=C[c];cc.n++;for(let e=0;e<st;e++){const q=ix?ix[t*st+e]:t*st+e;const x=a[q*3],y=a[q*3+1],z=a[q*3+2],mn=cc.b.min,mx=cc.b.max;if(x<mn.x)mn.x=x;if(x>mx.x)mx.x=x;if(y<mn.y)mn.y=y;if(y>mx.y)mx.y=y;if(z<mn.z)mn.z=z;if(z>mx.z)mx.z=z;}}
 const cur=new Int32Array(n);for(let t=0;t<n;t++)cur[t]=t;I={tc:tc,C:C,cur:cur};_CI.set(m,I);return I;}
function takeComps(m,pick,parent){const I=compInfo(m),sel=new Set();I.C.forEach((c,k)=>{if(!c.gone&&pick(c))sel.add(k);});if(!sel.size)return null;const cur=I.cur;_ciKeep=true;const fl=new Uint8Array(I.C.length),tc=I.tc;sel.forEach(k=>{fl[k]=1;});const ts=(P,st,t)=>fl[tc[cur[t]]]===1;ts.soT=1;const o=splitMesh(m,ts,parent);_ciKeep=false;if(!o)return null;{const c2=new Int32Array(cur.length);let k=0;for(let i=0;i<cur.length;i++)if(!fl[tc[cur[i]]])c2[k++]=cur[i];I.cur=c2.slice(0,k);}sel.forEach(k=>{I.C[k].gone=true;});return o;}
const allIn=(B)=>(P,st)=>{for(let e=0;e<st;e++)if(!B.containsPoint(P[e]))return false;return true;};
await mntVez();
/* timão principal, na casa do leme: separado da superestrutura para girar junto com o da ponte (os dois eram ligados por um eixo sob o teto) */
if(GL){const sup=items.find(i=>i.id==='superestrutura');if(sup){root.updateMatrixWorld(true);const B=new T.Box3(V(70.86,29.8,-.62),V(70.965,31.06,.64)),g=G();sup.o.add(g);g.position.copy(sup.o.worldToLocal(root.localToWorld(V(70.91,30.425,.02))));g.updateMatrixWorld(true);let n=0;const ms=[];sup.o.traverse(m=>{if((m.isMesh||m.isLineSegments)&&m.geometry&&m.geometry.attributes.position&&m.geometry.attributes.position.count<200000)ms.push(m);});
  ms.forEach(m=>{if(!m.geometry.boundingBox)m.geometry.computeBoundingBox();const bb=m.geometry.boundingBox.clone().applyMatrix4(m.matrixWorld).applyMatrix4(new T.Matrix4().copy(root.matrixWorld).invert());if(!bb.intersectsBox(B))return;const o=takeComps(m,c=>B.containsBox(c.b),g);if(o)n++;});if(n)GLX.wheel2=g;}}
await mntVez();
/* mastros de bandeira da proa e da popa (e a bandeira da popa): somem quando o casco vai ao fundo; o mastro de proa tomba sobre a ponte */
const STAFF=[];{const sup=items.find(i=>i.id==='superestrutura');if(sup&&GL){const tB=(P,st)=>{for(let e=0;e<st;e++){const v=P[e];if(!(v.x>123&&v.x<131.5&&Math.abs(v.z)<.5&&v.y>26.4))return false;}return true;},tS=(P,st)=>{for(let e=0;e<st;e++){const v=P[e];if(!(v.x<-124&&Math.abs(v.z)<.6&&v.y>25.6))return false;}return true;};
 const list=[];items.filter(i=>i.id==='superestrutura').forEach(q=>q.o.traverse(m=>{if((m.isMesh||m.isLineSegments)&&m.geometry&&m.geometry.attributes.position)list.push(m);}));list.forEach(m=>{if(m.isMesh&&m.material&&m.material.name==='BlueEnsign'){STAFF.push(m);return;}[tB,tS].forEach(tf=>{const o=splitMesh(m,tf,m.parent);if(o){STAFF.push(o);if(o.isLineSegments)o.userData.bpOnly=true;}});});}}
await mntVez();
/* botes: os 16 botes do modelo + os 4 desmontáveis do próprio modelo (A e B no teto dos alojamentos dos oficiais, junto à 1ª chaminé; C e D sob os botes de emergência).
   Cada bote é recortado com precisão: só fica no bote o que está dentro do seu casco; a capa sai num esmaecimento antes da descida e aparece o interior de madeira */
const BTS=await(async()=>{if(!GLX.boats||!GLX.boats.some(b=>b)||/rawboats/.test(location.search))return null;root.updateMatrixWorld(true);const inv=new T.Matrix4().copy(root.matrixWorld).invert(),L=[],bg0=GLX.boats.find(b=>b).parent,sup=items.find(i=>i.id==='superestrutura');
 const supM=[];if(sup)sup.o.traverse(m=>{if((m.isMesh||m.isLineSegments)&&m.geometry&&m.geometry.attributes.position&&/^M_super/.test(m.name||(m.parent&&m.parent.name)||'M_super'))supM.push(m);});
 const capM=supM.filter(m=>m.isMesh&&m.material&&/Color_D05/.test(m.material.name));
 /* madeira de referência: o bote de emergência de bombordo */
 let wood=null;{const e=GLX.boats[14];if(e)e.traverse(m=>{if(m.isMesh&&m.material&&m.material.name==='Wood_Cherry_Original_3'&&m.geometry.attributes.position.count>500)wood=m;});}
 let wGeo=null,wBB=null;if(wood){const a=rootPos(wood);wGeo=new T.BufferGeometry();wGeo.setAttribute('position',new T.BufferAttribute(a,3));if(wood.geometry.index)wGeo.setIndex(wood.geometry.index.clone());const uv=wood.geometry.attributes.uv;if(uv){const u=new Float32Array(uv.count*2),dv=uv.normalized?(uv.array instanceof Uint16Array?65535:uv.array instanceof Int16Array?32767:255):1;for(let i=0;i<uv.count;i++){u[i*2]=uv.getX(i)/dv;u[i*2+1]=uv.getY(i)/dv;}wGeo.setAttribute('uv',new T.BufferAttribute(u,2));}wGeo.computeBoundingBox();wBB=wGeo.boundingBox.clone();}
 const xl=b=>b.max.x-b.min.x,isGeo=m=>(m.isMesh||m.isLineSegments)&&m.geometry&&m.geometry.attributes.position,
  boatM=supM.filter(m=>m.isLineSegments||(m.material&&/^(material$|edge_color|Color_D05)/.test(m.material.name||'')));
 const mkCov=(cov)=>cov.forEach(m=>{const c=m.material.clone();c.transparent=true;c.opacity=1;m.material=c;m.userData.real=c;});
 /* interior de madeira: a madeira do bote de emergência ajustada ao casco deste bote */
 const mkWood=(n,HB)=>{if(!wGeo)return null;const sz=HB.getSize(new T.Vector3()),ws=wBB.getSize(new T.Vector3()),k=V(sz.x*.955/ws.x,sz.y*.93/ws.y,sz.z*.93/ws.z),cw=wBB.getCenter(new T.Vector3()),ch=HB.getCenter(new T.Vector3());ch.y=HB.min.y+sz.y*.535;
   const Mt=new T.Matrix4().makeTranslation(ch.x,ch.y,ch.z).multiply(new T.Matrix4().makeScale(k.x,k.y,k.z)).multiply(new T.Matrix4().makeTranslation(-cw.x,-cw.y,-cw.z));n.updateMatrixWorld(true);const Mb=new T.Matrix4().multiplyMatrices(inv,n.matrixWorld).invert();
   const w=new T.Mesh(wGeo,wood.material);w.geometry=wGeo.clone();w.geometry.applyMatrix4(new T.Matrix4().multiplyMatrices(Mb,Mt));w.geometry.computeVertexNormals();w.visible=false;n.add(w);return w;};
 /* bote do grupo G_boatN: fica só o que é bote (peças inteiras com o comprimento do casco); calços e pedaços de convés voltam ao navio.
    Nos botes comuns as duas pontas do casco e os arremates da capa estavam soltos na malha da superestrutura: são trazidos para o bote. */
 const prep=(n,isStd)=>{const parts=[];n.traverse(m=>{if(isGeo(m))parts.push(m);});let HB=null,hn=0;
   parts.forEach(m=>{if(m.isMesh&&m.material&&m.material.name==='material')compInfo(m).C.forEach(c=>{if(c.n>300&&c.n>hn){hn=c.n;HB=c.b.clone();}});});
   if(!HB)return{cov:[],cg:null,wood:null};
   const R=HB.clone();R.min.x-=.9;R.max.x+=.9;R.min.y-=.12;R.max.y+=.5;R.min.z-=.3;R.max.z+=.3;
   parts.forEach(m=>takeComps(m,c=>!(R.containsBox(c.b)&&xl(c.b)>6),bg0));
   const cov=[],cg=G();n.add(cg);if(!isStd)return{cov:cov,cg:cg,wood:null};
   const zc=(HB.min.z+HB.max.z)/2,x0=HB.min.x,x1=HB.max.x,endOK=c=>{const b=c.b,dx=xl(b),dy=b.max.y-b.min.y,dz=b.max.z-b.min.z;if(dx<.6||dx>1.45||dz<.7||dz>1.45||dy<.12||dy>1.35)return false;if(Math.abs((b.min.z+b.max.z)/2-zc)>.45||b.min.y<HB.min.y-.2||b.max.y>HB.max.y+.3)return false;return(b.min.x<x0+.15&&b.max.x>x0-.15)||(b.min.x<x1+.15&&b.max.x>x1-.15);};
   const HF=HB.clone();boatM.forEach(m=>{const nm=m.material.name||'',isC=m.isMesh&&/Color_D05/.test(nm),hull=m.isMesh&&nm==='material';const o=takeComps(m,c=>{if(!endOK(c))return false;if(hull)HF.union(c.b);return true;},m.isLineSegments?cg:n);if(o&&isC)cov.push(o);});
   n.traverse(m=>{if(m.isMesh&&m.material&&/Color_D05/.test(m.material.name)&&cov.indexOf(m)<0)cov.push(m);});
   parts.forEach(m=>{if(m.isLineSegments)takeComps(m,c=>c.b.min.y>HB.min.y+.45,cg);});
   mkCov(cov);return{cov:cov,cg:cg,wood:mkWood(n,HF)};};
 /* desmontáveis do modelo (A/B no teto dos oficiais, C/D junto aos botes de emergência): casco, capa e arestas inteiros, sem calços nem turcos */
 const colBox=[[54.9,64.1,-6.95,-3.85,32,33.65],[54.9,64.1,3.85,6.95,32,33.65],[59.85,69.95,-14.2,-10.8,29.4,31.3],[59.85,69.95,10.8,14.2,29.4,31.3]],COL=[];
 for(const q of colBox){await mntVez();const B=new T.Box3(V(q[0],q[4],q[2]),V(q[1],q[5],q[3])),g=G(),cg=G(),cov=[],ls=[];bg0.add(g);g.add(cg);let HB=null;
   boatM.forEach(m=>{const nm=m.material.name||'',hull=m.isMesh&&nm==='material';const o=takeComps(m,c=>{if(!(B.containsBox(c.b)&&xl(c.b)>7))return false;if(hull){if(!HB)HB=c.b.clone();else HB.union(c.b);}return true;},g);if(!o)return;if(m.isLineSegments)ls.push(o);else if(/Color_D05/.test(nm))cov.push(o);});
   if(!HB){COL.push(null);continue;}ls.forEach(o=>takeComps(o,c=>c.b.min.y>HB.min.y+.45,cg));mkCov(cov);COL.push({n:g,cov:cov,cg:cg,wood:mkWood(g,HB)});}
 const colFor=[COL[2],COL[0],COL[3],COL[1]];
 for(let i=0;i<20;i++){await mntVez();const si=i<16?i:[14,0,15,1][i-16];let n=i<16?GLX.boats[si]:(colFor[i-16]&&colFor[i-16].n),cl=false;if(!n&&i>=16&&GLX.boats[si]){n=GLX.boats[si];cl=true;}if(!n){L.push(null);continue;}
  let pr={cov:[],cg:null,wood:null};if(i<16)pr=prep(n,i<14);else if(!cl)pr=colFor[i-16];if(i<14){/* fios soltos da malha (cabos/arestas esticados por 30–50 m) vieram junto com o bote: ficam só os triângulos dentro do casco */
   n.updateMatrixWorld(true);const hb0=new T.Box3(),pp=[];n.traverse(m=>{if(isGeo(m))pp.push(m);});
   pp.forEach(m=>{if(m.isMesh&&m.material&&m.material.name==='material'&&m.geometry.attributes.position.count>300){const a=rootPos(m);for(let k=0;k<a.length;k+=3)hb0.expandByPoint(V(a[k],a[k+1],a[k+2]));}});
   if(!hb0.isEmpty()){hb0.min.x-=1.6;hb0.max.x+=1.6;hb0.min.y-=.5;hb0.max.y+=1.6;hb0.min.z-=1.2;hb0.max.z+=1.2;
    pp.forEach(m=>{const g=m.geometry,ix=g.index;if(!ix)return;const a=rootPos(m),st=m.isLineSegments?2:3,keep=[],ok=q=>hb0.containsPoint(_rv.set(a[q*3],a[q*3+1],a[q*3+2]));let cut=false;
     for(let k=0;k+st<=ix.count;k+=st){let all=true;for(let e=0;e<st;e++)if(!ok(ix.getX(k+e))){all=false;break;}if(all)for(let e=0;e<st;e++)keep.push(ix.getX(k+e));else cut=true;}
     if(cut)g.setIndex(keep);{const P=g.attributes.position,ib=new T.Box3(),ps=new T.Vector3();const ii=g.index;for(let q=0;q<ii.count;q++)ib.expandByPoint(ps.fromBufferAttribute(P,ii.getX(q)));g.boundingBox=ib;g.boundingSphere=ib.getBoundingSphere(new T.Sphere());}});}}
  if(cl){const ud=[];n.traverse(o=>{ud.push([o,o.userData]);o.userData={};});const c2=n.clone(true);ud.forEach(q=>{q[0].userData=q[1];});n=c2;n.visible=false;scene.add(n);}
  n.updateMatrixWorld(true);const bb=new T.Box3().setFromObject(n).applyMatrix4(inv),c=bb.getCenter(new T.Vector3()),sz=bb.getSize(new T.Vector3()),Mb=new T.Matrix4().multiplyMatrices(inv,n.matrixWorld);
  L.push({n:n,p0:n.parent,pos:n.position.clone(),q:n.quaternion.clone(),sc:n.scale.clone(),c:c,len:sz.x,hh:sz.y/2,s:c.z<0?-1:1,Mrel:new T.Matrix4().makeTranslation(-c.x,-c.y,-c.z).multiply(Mb),cl:cl,col:i>=16,cov:pr.cov,cg:pr.cg,wood:pr.wood});}
 const lg=new T.BufferGeometry();lg.setAttribute('position',new T.BufferAttribute(new Float32Array(20*4*3),3));const ln=new T.LineSegments(lg,new T.LineBasicMaterial({color:0x2d2822}));ln.frustumCulled=false;ln.visible=false;scene.add(ln);return{L:L,ln:ln};})();
const _bP=new T.Vector3(),_bQ=new T.Quaternion(),_bq1=new T.Quaternion(),_bq2=new T.Quaternion(),_bqy=new T.Quaternion(),_bv=new T.Vector3(),_bv2=new T.Vector3(),_bW=new T.Matrix4(),_b1=new T.Vector3(1,1,1),_bE=new T.Euler(),_bY=new T.Vector3(0,1,0);
/* fases (minutos do relógio do naufrágio): 2 min girando o turco para fora, 12 min descendo pela talha, toque na água em BL, depois afastamento a remo */
const bIni=(B,i)=>B.ab?bFlut(B):BL[i]-14,_bM=new T.Matrix4();
/* A e B não chegaram a ser arriados: o mar alcança o teto dos oficiais e os leva; o B vira de borco (inquéritos de 1912) */
function bFlut(B){if(B.tf===undefined){B.tf=160;for(let q=140;q<160;q+=.05){_bv.copy(B.c).applyMatrix4(poseMat(surfPose(q).bow));if(_bv.y<WL+.25){B.tf=q;break;}}}return B.tf;}
function bSolto(B,i,t){const u=t-bFlut(B);if(u<0)return false;const P=surfPose(B.tf).bow,M=poseMat(P);_bP.copy(B.c).applyMatrix4(M);_bP.y=WL+.25;_bv2.set(0,0,B.s).applyMatrix4(_bM.copy(M).setPosition(0,0,0));_bP.z+=B.s*(5*(1-Math.exp(-u/1.4))+1.6*u);_bP.x-=6*(1-Math.exp(-u/1.1))+1.1*u;
 _bq1.setFromRotationMatrix(M);_bqy.setFromAxisAngle(_bY,(P.ry||0)+B.s*.5*(1-Math.exp(-u/1.8)));_bQ.copy(_bq1).slerp(_bqy,smo(u,0,.8));if(i===17){_bE.set(-PI*smo(u,.15,1.1),0,0);_bQ.multiply(_bq2.setFromEuler(_bE));}return true;}
/* giro do braço do turco: para fora com o bote; nos de emergência, volta para dentro buscar o desmontável */
function turAng(h,t){if(h.al){const p=t-(BL[h.B+2]-14);return BTS.L[h.B+2]&&BTS.L[h.B+2].dep?-h.al*(smo(p,-6,-1.2)-smo(p,0,2)):0;}return TUR.A*smo(t-(BL[h.B]-14),0,2);}
function boatAt(B,i,t){if(B.ab)return bSolto(B,i,t);const ph=t-(BL[i]-14);if(ph<0)return false;const sm=x=>{x=Math.max(0,Math.min(1,x));return x*x*(3-2*x);},P=surfPose(Math.min(t,BL[i])).bow,M=poseMat(P);
 const sw=sm(ph/2),lo=sm((Math.min(ph,14)-2)/12);_bv.set(B.c.x,B.c.y+(B.out?0:.4*sw),B.c.z+(B.s*(B.out||Math.max(Math.abs(B.c.z)+2.8,15.3))-B.c.z)*sw).applyMatrix4(M);_bq1.setFromRotationMatrix(M);_bqy.setFromAxisAngle(_bY,P.ry||0);_bQ.copy(_bq1).slerp(_bqy,sw);
 const fy=WL+B.hh-.45;_bP.copy(_bv);/* com o navio adernado para o outro bordo, o bote desce encostado e o casco o empurra para fora */{const li=-B.s*(P.rx||0);if(li>0){_bv2.set(0,0,B.s).applyQuaternion(_bqy);_bP.addScaledVector(_bv2,Math.max(0,_bv.y-fy)*lo*Math.tan(li)*1.06);}}_bP.y=_bv.y-(_bv.y-fy)*lo;
 if(ph>14){const dm=ph-14;_bv2.set(0,0,B.s).applyQuaternion(_bqy);const r=remLugar(B,i,dm);_bP.addScaledVector(_bv2,r[0]);_bv2.set(1,0,0).applyQuaternion(_bqy);_bP.addScaledVector(_bv2,r[1]);_bP.y=fy;_bq2.setFromAxisAngle(_bY,-B.s*r[2]);_bQ.copy(_bqy).multiply(_bq2);}
 return true;}
/* cabos das talhas dos botes: corda com física (Verlet). Presa ao cabeço do turco e ao gancho do bote durante a descida; ao tocar a
   água o bote se solta e o cabo fica pendurado no turco, balançando com o navio, até ser recolhido (some encolhendo, não de repente) */
const RP=(()=>{if(!BTS)return null;const N=9,NR=40,m=new T.InstancedMesh(new T.CylinderGeometry(.03,.03,1,5,1,true),new T.MeshStandardMaterial({color:0x4a3f30,roughness:.95,metalness:0}),NR*(N-1));m.frustumCulled=false;m.visible=false;m.count=0;scene.add(m);
 const st=[];for(let r=0;r<NR;r++)st.push({on:false,P:new Float32Array(N*3),O:new Float32Array(N*3),len:1});return{N:N,m:m,st:st,last:-1e9,lastNow:0,acc:0,ns:0,k:0};})();
const _rt=new T.Vector3(),_rh=new T.Vector3(),_rq=new T.Quaternion(),_rm=new T.Matrix4(),_rs=new T.Vector3(),_rd=new T.Vector3(),_rp=new T.Vector3();
function fallTop(B,e,sw,M,o,t){if(B.hd){const h=B.hd[e<0?0:1],g=turAng(h,t),C=Math.cos(g),D=Math.sin(g),dy=h.y-h.py,dz=Math.abs(h.z)-h.pz;return o.set(h.x,h.py+dy*C-dz*D-(h.y-h.my),h.s*(h.pz+dz*C+dy*D+TUR.Q*g)).applyMatrix4(M);}return o.set(B.c.x+e*.38*B.len,B.c.y+4.2,B.c.z+(B.s*Math.max(Math.abs(B.c.z)+2.8,15.3)-B.c.z)*sw).applyMatrix4(M);}
/* onde o moitão de baixo engata no bote, no sistema do bote */
function bGato(B,e,o){if(B.lx){const l=B.lx[e<0?0:1];return o.set(l[0]-B.c.x,l[1]-B.c.y,l[2]-B.c.z);}return o.set(e*(B.hd?.44:.38)*B.len,B.hh*.6+(B.hd?.3:0),0);}
function fallLen(B,i){if(B.fl)return B.fl;const tt=BL[i];boatAt(B,i,tt);bGato(B,1,_rh).applyQuaternion(_bQ).add(_bP);fallTop(B,1,1,poseMat(surfPose(tt).bow),_rt,tt);B.fl=Math.max(3,_rt.distanceTo(_rh)*1.02);return B.fl;}
function ropeStep(R,top,hook){const N=RP.N,P=R.P,O=R.O,hh=1/90;
 if(!R.on){R.on=true;for(let i=0;i<N;i++){const f=i/(N-1),k=i*3;if(hook){P[k]=top.x+(hook.x-top.x)*f;P[k+1]=top.y+(hook.y-top.y)*f;P[k+2]=top.z+(hook.z-top.z)*f;}else{P[k]=top.x;P[k+1]=top.y-R.len*f;P[k+2]=top.z;}O[k]=P[k];O[k+1]=P[k+1];O[k+2]=P[k+2];}}
 if(hook)R.len=Math.max(.4,top.distanceTo(hook)*1.02);
 const seg=R.len/(N-1),last=hook?N-1:N,kl=(N-1)*3;
 for(let s=0;s<RP.ns;s++){
  P[0]=top.x;P[1]=top.y;P[2]=top.z;
  for(let i=1;i<last;i++){const k=i*3,vx=(P[k]-O[k])*.972,vy=(P[k+1]-O[k+1])*.972,vz=(P[k+2]-O[k+2])*.972;O[k]=P[k];O[k+1]=P[k+1];O[k+2]=P[k+2];P[k]+=vx;P[k+1]+=vy-9.8*hh*hh;P[k+2]+=vz;}
  if(hook){P[kl]=hook.x;P[kl+1]=hook.y;P[kl+2]=hook.z;}
  for(let it=0;it<7;it++){P[0]=top.x;P[1]=top.y;P[2]=top.z;if(hook){P[kl]=hook.x;P[kl+1]=hook.y;P[kl+2]=hook.z;}
   for(let i=0;i<N-1;i++){const a=i*3,b=a+3,dx=P[b]-P[a],dy=P[b+1]-P[a+1],dz=P[b+2]-P[a+2],d=Math.hypot(dx,dy,dz)||1e-6,f=(d-seg)/d,pa=i===0,pb=hook&&i===N-2,wa=pa?0:pb?1:.5,wb=pb?0:pa?1:.5;
    P[a]+=dx*f*wa;P[a+1]+=dy*f*wa;P[a+2]+=dz*f*wa;P[b]-=dx*f*wb;P[b+1]-=dy*f*wb;P[b+2]-=dz*f*wb;}}
  for(let i=1;i<last;i++){const k=i*3;if(P[k+1]<WL+.04){P[k+1]=WL+.04;O[k]+=(P[k]-O[k])*.5;O[k+2]+=(P[k+2]-O[k+2])*.5;O[k+1]=P[k+1];}}}
 P[0]=top.x;P[1]=top.y;P[2]=top.z;if(hook){P[kl]=hook.x;P[kl+1]=hook.y;P[kl+2]=hook.z;}}
function ropeDraw(R,g){const N=RP.N,P=R.P;for(let i=0;i<N-1;i++){const a=i*3,b=a+3;_rd.set(P[b]-P[a],P[b+1]-P[a+1],P[b+2]-P[a+2]);const L=_rd.length()||1e-4;_rp.set((P[a]+P[b])/2,(P[a+1]+P[b+1])/2,(P[a+2]+P[b+2])/2);_rq.setFromUnitVectors(_ry,_rd.multiplyScalar(1/L));_rs.set(g,L,g);_rm.compose(_rp,_rq,_rs);RP.m.setMatrixAt(RP.k++,_rm);}}
function ropeLine(R,top,end,g){const N=RP.N,P=R.P;for(let i=0;i<N;i++){const f=i/(N-1),k=i*3;P[k]=top.x+(end.x-top.x)*f;P[k+1]=top.y+(end.y-top.y)*f;P[k+2]=top.z+(end.z-top.z)*f;}R.on=true;ropeDraw(R,g);}
/* pernadas da talha entre os dois moitões e o tirador até a armação; g: 1 a 0, some encolhendo */
const _tx=new T.Vector3(),_tz=new T.Vector3(),_ta=new T.Vector3(),_tb=new T.Vector3();
function talhaLin(a,b,r){if(RP.k>=RP.m.instanceMatrix.count)return;_rd.subVectors(b,a);const L=_rd.length()||1e-4;_rp.addVectors(a,b).multiplyScalar(.5);_rq.setFromUnitVectors(_ry,_rd.multiplyScalar(1/L));_rs.set(r,L,r);_rm.compose(_rp,_rq,_rs);RP.m.setMatrixAt(RP.k++,_rm);}
function talhaDraw(h,M,top,bai,g){_tx.setFromMatrixColumn(M,0);_tz.setFromMatrixColumn(M,2);const r=.45*g;for(let k=0;k<h.n;k++){const z=-h.W+2*h.W*(k+.5)/h.n;for(let s=-1;s<2;s+=2)talhaLin(_ta.copy(top).addScaledVector(_tx,s*.081).addScaledVector(_tz,z),_tb.copy(bai).addScaledVector(_tx,s*.081).addScaledVector(_tz,z),r);}
 if(h.rl)talhaLin(_ta.copy(top).addScaledVector(_tx,h.e*.081).addScaledVector(_tz,-h.s*h.W*.67),_tb.set(h.rl[0],h.rl[1]+.07,h.rl[2]).applyMatrix4(M),r);}
function boatsApply(t,uw){if(!BTS)return;const now=performance.now()/1000,pos=BTS.ln.geometry.attributes.position;let nl=0;
 if(RP){RP.k=0;if(Math.abs(t-RP.last)>.8||t<RP.last-.02)RP.st.forEach(r=>r.on=false);RP.last=t;const dt=Math.min(.06,Math.max(0,now-RP.lastNow));RP.lastNow=now;RP.acc+=dt;RP.ns=0;while(RP.acc>=1/90&&RP.ns<5){RP.acc-=1/90;RP.ns++;}if(RP.acc>1/90)RP.acc=0;}
 if(typeof TUR==='object'&&TUR.G)TUR.H.forEach(h=>{TUR.G[h.i]=turAng(h,t);});
 remIni(t,now);BTS.L.forEach((B,i)=>{if(!B)return;if(RP&&!B.ab&&t>=BL[i]-14)fallLen(B,i);const n=B.n,ph0=t-bIni(B,i),co=ph0<0?1:Math.max(0,1-ph0/1.5);B.cov.forEach(m=>{m.material.opacity=co;m.visible=co>.01;m.material.depthWrite=co>.99;});if(B.cg)B.cg.visible=co>.5;if(B.wood)B.wood.visible=ph0>=0;if(B.rg)B.rg.visible=ph0<REM.T0&&(B.rv||ph0>=0);if(B.pea)B.pea.visible=ph0<0&&!uw;if(B.tal){B.tal.visible=ph0<0;B.tb.visible=ph0<14.05;}if(!boatAt(B,i,t)){if(RP){RP.st[i*2].on=false;RP.st[i*2+1].on=false;}if(B.cl)n.visible=false;else{if(n.parent!==B.p0){B.p0.add(n);n.position.copy(B.pos);n.quaternion.copy(B.q);n.scale.copy(B.sc);}n.visible=true;}return;}
  if(n.parent!==scene)scene.add(n);const ph=B.ab?14.05+ph0:t-(BL[i]-14);
  if(ph>13.4&&!uw){/* o bote sobe, arfa e balança com a onda que passa por ele, a mesma que o mar desenha */const k=Math.min(1,(ph-13.4)/.6),L=B.len*.42,W=1.2;_bv.set(1,0,0).applyQuaternion(_bQ);const dx=_bv.x,dz=_bv.z,h=(x,z)=>remMar(_bP.x+dx*x-dz*z,_bP.z+dz*x+dx*z),a=h(L,0),c=h(-L,0),l=h(0,W),r=h(0,-W);_bP.y+=k*(a+c+l+r)/4;_bE.set(-k*.8*Math.atan2(l-r,2*W)+k*.02*Math.sin(now*.7+i),0,k*.9*Math.atan2(a-c,2*L)+k*.015*Math.sin(now*.83+i*2.3));_bQ.multiply(_bq1.setFromEuler(_bE));}
  _bW.compose(_bP,_bQ,_b1).multiply(B.Mrel);_bW.decompose(n.position,n.quaternion,n.scale);n.visible=!uw;if(!B.ab)remBote(B,i,ph,uw);
  if(RP&&!uw&&!B.ab){const M=poseMat(surfPose(t).bow),sw=Math.min(1,ph/2),rel=ph>=14.05,g=smo(ph,0,.8)*(ph<16.4?1:0);[-1,1].forEach((e,j)=>{const Rr=RP.st[i*2+j];if(g<=.002){Rr.on=false;return;}
   fallTop(B,e,sw,M,_rt,t);let hk=null;if(!rel){bGato(B,e,_rh).applyQuaternion(_bQ).add(_bP);hk=_rh;}else{const r=smo(ph,14.05,16.2);_rh.set(_rt.x,_rt.y-B.fl,_rt.z);_rh.y=_rt.y+(_rh.y-_rt.y)*(1-r);hk=_rh;}if(B.hd){Rr.on=true;talhaDraw(B.hd[j],M,_rt,hk,g);}else ropeLine(Rr,_rt,hk,g);});}});
 remFim();if(RP){RP.m.count=RP.k;RP.m.visible=RP.k>0&&!uw;RP.m.instanceMatrix.needsUpdate=true;}
 BTS.ln.visible=false;}
function boatsReset(){if(!BTS)return;remZera();if(typeof TUR==='object'&&TUR.G)TUR.G.fill(0);BTS.L.forEach(B=>{if(!B)return;const n=B.n;B.cov.forEach(m=>{m.material.opacity=1;m.material.depthWrite=true;m.visible=true;});if(B.cg)B.cg.visible=true;if(B.pea)B.pea.visible=true;if(B.tal){B.tal.visible=true;B.tb.visible=true;}if(B.wood)B.wood.visible=false;if(B.rg)B.rg.visible=B.rv;if(B.cl){n.visible=false;return;}if(n.parent!==B.p0){B.p0.add(n);n.position.copy(B.pos);n.quaternion.copy(B.q);n.scale.copy(B.sc);}n.visible=true;});BTS.ln.visible=false;if(RP){RP.m.count=0;RP.m.visible=false;RP.st.forEach(r=>r.on=false);}}
const wb=new T.InstancedMesh(new T.SphereGeometry(1,10,8),new T.MeshStandardMaterial({color:0xe6e0d0,roughness:.7,emissive:0x2a2a26}),20);wb.visible=false;wb.frustumCulled=false;scene.add(wb);
const mastG=items.find(i=>i.id==='mastro').o,M1R=mastG.children[1]?mastG.children[1].rotation.z:0,antIt=items.find(i=>i.id==='antena'),funIt=items.filter(i=>i.id==='chamine'||i.id==='chamine4'),FT=[156.62,157.36,157.96,158.3],mR0=GL?0:.165;funIt.forEach(it=>{if(it.r0===undefined)it.r0=.165;});if(GLX.bell&&mastG.children[0])mastG.children[0].attach(GLX.bell);
items.forEach(it=>{if(!it.clip){const c=new T.Box3().setFromObject(it.o).getCenter(new T.Vector3());it.half=c.x<XS?'S':'B';}});
const kfm=(A,t)=>{const n=A.length;let k=0;while(k<n-2&&t>A[k+1][0])k++;const a=A[k],b=A[k+1],h=b[0]-a[0],f=Math.max(0,Math.min(1,(t-a[0])/h)),out=[];for(let c=1;c<=2;c++){const sl=(i)=>{if(i<=0||i>=n-1)return 0;const d0=(A[i][c]-A[i-1][c])/(A[i][0]-A[i-1][0]),d1=(A[i+1][c]-A[i][c])/(A[i+1][0]-A[i][0]);return d0*d1<=0?0:2/(1/d0+1/d1);},m0=sl(k)*h,m1=sl(k+1)*h,f2=f*f,f3=f2*f;out.push((2*f3-3*f2+1)*a[c]+(f3-2*f2+f)*m0+(-2*f3+3*f2)*b[c]+(f3-f2)*m1);}return out;};
/* a mesma curva, com a velocidade de entrada e de saída dadas (por minuto): nada para nem arranca de repente entre uma etapa e outra */
const kfv=(A,t,m0,m1)=>{const n=A.length;let k=0;while(k<n-2&&t>A[k+1][0])k++;const a=A[k],b=A[k+1],h=b[0]-a[0],f=Math.max(0,Math.min(1,(t-a[0])/h)),f2=f*f,f3=f2*f,out=[];for(let c=1;c<a.length;c++){const sl=i=>{if(i<=0)return m0?m0[c-1]:0;if(i>=n-1)return m1?m1[c-1]:0;const p=(A[i][c]-A[i-1][c])/(A[i][0]-A[i-1][0]),q=(A[i+1][c]-A[i][c])/(A[i+1][0]-A[i][0]);return p*q<=0?0:2/(1/p+1/q);};out.push((2*f3-3*f2+1)*a[c]+(f3-2*f2+f)*h*sl(k)+(3*f2-2*f3)*b[c]+(f3-f2)*h*sl(k+1));}return out;};
const kf=(A,t)=>{let k=0;while(k<A.length-2&&t>A[k+1][0])k++;const a=A[k],b=A[k+1],f=Math.max(0,Math.min(1,(t-a[0])/(b[0]-a[0])));return[a[1]+(b[1]-a[1])*f,a[2]+(b[2]-a[2])*f];};
const xfm=(px,a,wx,wy)=>({a:a,x:wx-(px*Math.cos(a)-WL*Math.sin(a)),y:wy-(px*Math.sin(a)+WL*Math.cos(a))});
/* fundo do oceano, destroços, neve marinha, faixa de dano e rótulos do local */
const BED=-900,bedG=new T.Group();bedG.visible=false;scene.add(bedG);
const bedH=(x,z)=>1.5*Math.sin(x*.011+1.3)*Math.sin(z*.013+.4)+.8*Math.sin(x*.027+z*.019)+.35*Math.sin(x*.07-z*.05+2);
const DEB=[],BOIL=[],MAST_T=162.5;let debIM=null,mound=null;
{const bt=ctex(512,512,(c,w,h)=>{c.fillStyle='#5a564c';c.fillRect(0,0,w,h);for(let i=0;i<26000;i++){const v=Math.random()<.5?30+Math.random()*40:110+Math.random()*60;c.fillStyle='rgba('+(v|0)+','+((v*.97)|0)+','+((v*.88)|0)+','+(.1+Math.random()*.16).toFixed(2)+')';c.fillRect(Math.random()*w,Math.random()*h,1,1);}
  for(let i=0;i<700;i++){const v=50+Math.random()*70|0;c.fillStyle='rgba('+v+','+v+','+(v-8)+',.22)';c.fillRect(Math.random()*w,Math.random()*h,2,1+(Math.random()*2|0));}
  c.lineWidth=1;for(let i=0;i<46;i++){const y0=Math.random()*h,ph=Math.random()*6;c.strokeStyle=i%2?'rgba(20,18,14,.05)':'rgba(190,184,165,.045)';c.beginPath();for(let x=0;x<=w;x+=8)c.lineTo(x,y0+5*Math.sin(x*6.2832/w*2+ph));c.stroke();}},1,1);
 bt.anisotropy=Math.min(8,R.capabilities.getMaxAnisotropy());
 const N=150,pos=[],uv=[],col=[],idx=[],wr=c=>Math.sign(c)*Math.pow(Math.abs(c),2.4)*12000;for(let i=0;i<=N;i++)for(let j=0;j<=N;j++){const x=wr(i/N*2-1),z=wr(j/N*2-1),v=1+.1*Math.sin(x*.021+z*.017)*Math.sin(z*.009-x*.004)+.06*Math.sin(x*.13+1)*Math.sin(z*.11)+.03*Math.sin(x*.47)*Math.sin(z*.39+2);pos.push(x,bedH(x,z),z);uv.push(x/46,z/46);col.push(v,v,v);}
 for(let i=0;i<N;i++)for(let j=0;j<N;j++){const a=i*(N+1)+j,b=a+N+1;idx.push(a,a+1,b,a+1,b+1,b);}
 const bg=new T.BufferGeometry();bg.setAttribute('position',new T.Float32BufferAttribute(pos,3));bg.setAttribute('uv',new T.Float32BufferAttribute(uv,2));bg.setAttribute('color',new T.Float32BufferAttribute(col,3));bg.setIndex(idx);bg.computeVertexNormals();
 const pl=new T.Mesh(bg,new T.MeshStandardMaterial({map:bt,vertexColors:true,roughness:1,metalness:0}));pl.position.y=BED;pl.frustumCulled=false;bedG.add(pl);
 /* destroços: caem junto com o navio; cada peça tem instante de soltura, duração de queda e pouso próprios */
 const n=170,im=new T.InstancedMesh(new T.BoxGeometry(1,1,1),new T.MeshStandardMaterial({color:0x5a4a3a,roughness:.9}),n),e=new T.Euler();im.frustumCulled=false;debIM=im;
 for(let i=0;i<n;i++){const u=Math.random(),x=-330+u*430,z=(Math.random()-.5)*(140+200*Math.sin(u*PI)),s=V(1+Math.random()*7,.6+Math.random()*2,1+Math.random()*5),big=(s.x*s.y*s.z)/70;e.set(Math.random(),Math.random()*6,Math.random());
  DEB.push({p:V(x,BED+bedH(x,z)+s.y*.35,z),q:new T.Quaternion().setFromEuler(e),s:s,tr:161.6+Math.random()*3.1,du:6.4+Math.random()*3.6-1.6*Math.min(1,big),ax:V(Math.random()-.5,Math.random()-.5,Math.random()-.5).normalize(),sp:2+Math.random()*7,fl:(3+Math.random()*9)*(1-.6*Math.min(1,big)),ph:Math.random()*6,k:1.5+Math.random()*3,src:Math.random()<.6?-1:1,o:V((Math.random()-.5)*14,(Math.random()-.5)*12,(Math.random()-.5)*18),st:null});}
 bedG.add(im);
 const bm=new T.MeshStandardMaterial({color:0x6a4636,roughness:.8});[[-215,40],[-232,-25],[-196,-60],[-250,70],[-180,15]].forEach((p,i)=>{const b=new T.Mesh(new T.CylinderGeometry(2.4,2.4,3.6,18),bm);e.set(i*.5,i,PI/2);BOIL.push({o:b,p:V(p[0],BED+bedH(p[0],p[1])+2.1,p[1]),q:new T.Quaternion().setFromEuler(e),tr:161.7+i*.25,du:5.6+i*.3,ax:V(.3,.1+i*.2,1).normalize(),sp:1.5+i*.4,fl:2,ph:i,k:1.5,src:i%2?1:-1,o2:V(i*3-6,0,i*4-8),st:null});bedG.add(b);});
 {const NR=14,NT=44,mp=[],mu=[],mi=[];for(let r=0;r<=NR;r++)for(let k=0;k<=NT;k++){const rr=r/NR,th=k/NT*PI*2,nz=1+.22*Math.sin(th*3+1.3)+.12*Math.sin(th*7+.4)+.08*Math.sin(th*13+rr*9),x=Math.cos(th)*rr*nz,z=Math.sin(th)*rr*nz,hh=Math.pow(Math.max(0,1-rr*rr),1.6)*(1+.18*Math.sin(th*5+rr*6)*rr);mp.push(x,hh,z);mu.push((x*44+447)/46,(z*25)/46);}
  for(let r=0;r<NR;r++)for(let k=0;k<NT;k++){const a0=r*(NT+1)+k,b0=a0+NT+1;mi.push(a0,b0,a0+1,a0+1,b0,b0+1);}
  const mg=new T.BufferGeometry();mg.setAttribute('position',new T.Float32BufferAttribute(mp,3));mg.setAttribute('uv',new T.Float32BufferAttribute(mu,2));mg.setIndex(mi);mg.computeVertexNormals();
  mound=new T.Mesh(mg,new T.MeshStandardMaterial({map:bt,roughness:1,metalness:0,side:T.DoubleSide}));mound.position.set(447,BED+bedH(447,0)-.15,0);mound.visible=false;bedG.add(mound);}}
const _dq=new T.Quaternion(),_dm=new T.Matrix4(),_dv=new T.Vector3(),_d0=new T.Vector3(0,0,0);
function debStart(d,o){const P=uwPose(d.tr),h=d.src<0?P.st:P.bow,lx=XS+d.src*7,ly=13,ca=Math.cos(h.a),sa=Math.sin(h.a);return V(h.x+lx*ca-ly*sa+o.x,h.y+lx*sa+ly*ca+o.y,o.z);}
/* mastro de popa: nos destroços não foi achado - aqui ele se solta da popa já no fundo, gira e cai longe do casco */
const MD=(()=>{const src=mastG.children[1];if(!src)return null;const sv=[];src.traverse(n=>{sv.push([n,n.userData]);n.userData={};});const o=src.clone(true);sv.forEach(s=>s[0].userData=s[1]);o.visible=false;o.rotation.set(0,0,0);o.position.set(0,0,0);bedG.add(o);
 const dir=V(-.8,.05,.6).normalize(),qE=new T.Quaternion().setFromUnitVectors(V(0,1,0),dir),p=V(-268,BED+bedH(-268,52)+.55,52);return{o:o,qE:qE,p:p,st:null,q0:null,du:11};})();
const _mq=new T.Quaternion(),_mq2=new T.Quaternion(),_me=new T.Euler(),_mv=new T.Vector3();
function mastDeb(t){if(!MD)return;if(true){MD.o.visible=false;return;}
 if(!MD.st){const P=uwPose(MAST_T).st;MD.st=poseW(V(-78.4,24.3,0),P,V(0,0,0));MD.q0=new T.Quaternion().setFromEuler(_me.set(0,P.ry||0,P.a,'YXZ'));MD.sc=P.sy||1;}
 const u=Math.max(0,Math.min(1,(t-MAST_T)/MD.du)),e=u*u*(3-2*u),hx=1-Math.pow(1-u,1.6),w=(1-u)*Math.sin(Math.min(1,u*4)*PI/2);
 MD.o.visible=true;MD.o.position.set(MD.st.x+(MD.p.x-MD.st.x)*hx+9*w*Math.sin(u*7),MD.st.y+(MD.p.y-MD.st.y)*u*(.8+.2*u),MD.st.z+(MD.p.z-MD.st.z)*hx+6*w*Math.cos(u*5));
 _mq.copy(MD.q0).slerp(MD.qE,e);_mq2.setFromAxisAngle(_mv.set(0,1,0),(1-u)*(1-u)*5);_mq.multiply(_mq2);MD.o.quaternion.copy(_mq);}
function debApply(t){const one=(d,o)=>{if(!d.st)d.st=debStart(d,o);const u=Math.max(0,Math.min(1,(t-d.tr)/d.du));if(t<d.tr)return null;const w=(1-u)*Math.sin(Math.min(1,u*5)*PI/2),hx=1-Math.pow(1-u,1.5);
   _dv.set(d.st.x+(d.p.x-d.st.x)*hx+d.fl*w*Math.sin(u*d.k*6+d.ph),d.st.y+(d.p.y-d.st.y)*u*(.8+.2*u),d.st.z+(d.p.z-d.st.z)*hx+d.fl*w*Math.cos(u*d.k*5+d.ph));_dq.setFromAxisAngle(d.ax,(1-u)*(1-u)*d.sp).premultiply(d.q);return u;};
 DEB.forEach((d,i)=>{if(one(d,d.o)===null)_dm.compose(_d0,d.q,_d0);else _dm.compose(_dv,_dq,d.s);debIM.setMatrixAt(i,_dm);});debIM.instanceMatrix.needsUpdate=true;
 BOIL.forEach(d=>{const u=one(d,d.o2);d.o.visible=u!==null;if(u!==null){d.o.position.copy(_dv);d.o.quaternion.copy(_dq);}});
 const k=smo(t,TBL,TBL+1.5);mound.visible=k>.01;mound.scale.set(34+16*k,4.6*k,20+9*k);mastDeb(t);}
/* micropartículas em suspensão: malha periódica presa ao mundo e recentrada na câmera (camada próxima e camada distante). A posição é calculada na placa de vídeo;
   cada grão é macio, tem o seu tamanho e se alonga no sentido em que a água passa */
const snow=(()=>{const mb=!!(window.matchMedia&&matchMedia('(pointer:coarse)').matches),grp=new T.Group();grp.visible=false;scene.add(grp);grp.userData.L=[];
 [[mb?420:700,42,.045,.8],[mb?380:760,150,.10,.6],[420,950,.9,.35]].forEach(q=>{const n=q[0],L=q[1],b=new Float32Array(n*3),s=new Float32Array(n*2);for(let i=0;i<n*3;i++)b[i]=Math.random()*2*L;for(let i=0;i<n*2;i++)s[i]=Math.random();
  const g=new T.BufferGeometry();g.setAttribute('position',new T.BufferAttribute(b,3));g.setAttribute('aR',new T.BufferAttribute(s,2));
  const U={uO:{value:new T.Vector3()},uC:{value:new T.Vector3()},uV:{value:new T.Vector3()},uL:{value:L},uLo:{value:-1e5},uHi:{value:1e5},uS:{value:q[2]},uA:{value:q[3]},uPx:{value:600},uT:{value:0}},
  m=new T.ShaderMaterial({uniforms:U,transparent:true,depthWrite:false,vertexShader:`attribute vec2 aR;uniform vec3 uO,uC,uV;uniform float uL,uLo,uHi,uS,uA,uPx,uT;varying vec4 vD;varying float vR;
void main(){float L2=uL*2.;vec3 p=mod(position+uO-uC,L2)-uL;float f=length(p)/uL;p+=uC;if(p.y<uLo)p.y+=uL;if(p.y>uHi)p.y-=uL;p+=vec3(sin(uT*.5+aR.x*40.),sin(uT*.37+aR.y*40.),sin(uT*.43+aR.x*70.))*.12*min(1.,uL*.02);
 vec4 mv=viewMatrix*vec4(p,1.);float d=-mv.z;if(d<.4||p.y>uHi||p.y<uLo){gl_Position=vec4(2.,2.,2.,1.);gl_PointSize=0.;vD=vec4(0.);vR=1.;return;}
 float px=uS*(.45+1.3*aR.x*aR.x)*uPx/d,al=uA*(.35+.65*aR.y)*smoothstep(1.,.72,f)*smoothstep(.4,2.5,d);al*=min(1.,px/1.3);px=clamp(px,1.3,14.);
 vec4 m2=viewMatrix*vec4(p+uV*.028,1.);vec2 dv=(m2.xy/max(.3,-m2.z)-mv.xy/d)*uPx;float l=min(length(dv),px*3.+3.);
 gl_Position=projectionMatrix*mv;gl_PointSize=px+l;vD=vec4(length(dv)>.01?normalize(dv):vec2(1.,0.),(px+l)/px,al/(1.+.4*l/px));vR=aR.y;}`,
  fragmentShader:`varying vec4 vD;varying float vR;void main(){vec2 q=(gl_PointCoord-.5)*2.;q.y=-q.y;float r=length(vec2(dot(q,vD.xy),dot(q,vec2(-vD.y,vD.x))*vD.z));if(r>1.)discard;gl_FragColor=vec4(mix(vec3(.50,.66,.70),vec3(.70,.80,.78),vR),vD.w*(1.-r)*(1.-r*.5));}`});
  const p=new T.Points(g,m);p.frustumCulled=false;grp.add(p);grp.userData.L.push({p,U,L,o:q[3]});});return grp;})();
const dustOff=new T.Vector3();
function dustStep(dt,vx,vy,vz,lo,hi,op){dustOff.x+=vx*dt;dustOff.y+=vy*dt;dustOff.z+=vz*dt;const px=R.domElement.height/(2*Math.tan(cam.fov*PI/360)),w=(a,b)=>((a%b)+b)%b;
 snow.userData.L.forEach(l=>{const U=l.U,D=2*l.L;U.uO.value.set(w(dustOff.x,D),w(dustOff.y,D),w(dustOff.z,D));U.uC.value.copy(cam.position);U.uV.value.set(vx,vy,vz);U.uLo.value=lo;U.uHi.value=hi;U.uA.value=l.o*(op===undefined?1:op)*(1-.55*S.nf);U.uPx.value=px;U.uT.value=(U.uT.value+dt)%6283.185;});}
/* nuvens de sedimento no impacto com o fundo, luzes âmbar de observação e névoa submarina */
const sedi=[];{const sm=new T.SpriteMaterial({map:smokeT,color:0x3f3b34,transparent:true,opacity:0,depthWrite:false});[[395,0],[-300,0]].forEach((c,g)=>{for(let i=0;i<15;i++){const ox=(Math.random()-.5)*(g?90:130),sp=new T.Sprite(sm.clone());sp.material.rotation=Math.random()*6.28;sp.userData={c:c,o:V(ox,5+Math.random()*13,(Math.random()-.5)*46),g:g,k:.6+Math.random()*.7,dl:g?Math.random()*.35:Math.max(0,(40-ox)/130)*.9+Math.random()*.15};sp.visible=false;scene.add(sp);sedi.push(sp);}});}
const obsL=[[325,BED+58,40],[-300,BED+54,-36]].map(q=>{const l=new T.PointLight(0xffb45a,0,210,1.2);l.position.set(q[0],q[1],q[2]);scene.add(l);const h=new T.Sprite(new T.SpriteMaterial({map:dotT,color:0xffc070,transparent:true,opacity:0,depthWrite:false,blending:T.AdditiveBlending}));h.position.copy(l.position);h.scale.setScalar(26);h.visible=false;scene.add(h);return{l:l,h:h};});
/* névoa sempre presente (densidade 0 na superfície): os shaders já nascem com a névoa submarina e mergulhar não força recompilar todos os materiais */
const fog0=new T.FogExp2(0x000000,0);scene.fog=fog0;
const uwF=new T.FogExp2(0x04192a,.001),cA=new T.Color(0x0e4562),cB=new T.Color(0x031422),cT=new T.Color(),hA=new T.Color(0x6aa6cc),hB=new T.Color(0x24557c);let uwD=-1;
function uwEnv(d,t){uwD=d;const app=$('#app');if(d<0){scene.fog=fog0;R.setClearColor(0x000000,0);app.style.background='';sedi.forEach(s=>s.visible=false);obsL.forEach(o=>{o.l.intensity=0;o.h.visible=false;});return;}
 scene.fog=uwF;cT.copy(cA).lerp(cB,Math.min(1,d*1.15));uwF.color.copy(cT);const top='#'+cT.clone().lerp(new T.Color(0x2a6d90),.35*(1-d)).getHexString(),mid='#'+cT.getHexString(),bot='#'+cT.clone().multiplyScalar(.45).getHexString();
 hemi.color.copy(hA).lerp(hB,d);hemi.intensity=.62-.36*d;sun.intensity=.25-.2*d;
 const ob=smo(t,170.2,172.4);obsL.forEach(o=>{o.l.intensity=1.25*ob;o.h.visible=false;});
 sedi.forEach(sp=>{const u=sp.userData,a=(t-(u.g?TSL:TBL)-u.dl)*3.2;if(a<=0){sp.visible=false;return;}sp.visible=true;const f=Math.min(1,a/2.4)*Math.exp(-a/(5*u.k));sp.position.set(u.c[0]+u.o.x*(1+a*.09),BED+u.o.y*(.2+.12*a),u.c[1]+u.o.z*(1+a*.1));sp.scale.setScalar((7+12*a)*u.k);sp.material.opacity=.9*f;});}

const gash=(()=>{const pos=[],idx=[];let k=0;for(let x=125;x>=38;x-=3){if(((x/3|0)%4)===0)continue;const z=hb(x,4.2)+.12,z2=hb(x-2.2,4.2)+.12;pos.push(x,3.7,z,x,4.7,hb(x,4.7)+.12,x-2.2,3.7,z2,x-2.2,4.7,hb(x-2.2,4.7)+.12);idx.push(k,k+1,k+2,k+1,k+3,k+2);k+=4;}const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(pos,3));g.setIndex(idx);const m=new T.Mesh(g,new T.MeshBasicMaterial({color:0xff4a3a,side:DS,clippingPlanes:CLIP}));m.visible=false;root.add(m);return m;})();
const wlab=[[V(300,BED+60,0),'PROA · roda de proa enterrada ≈ 18 m'],[V(-300,BED+55,0),'POPA · conveses desabados'],[V(-60,BED+12,0),'CAMPO DE DESTROÇOS · ≈ 600 m entre as seções'],[V(-215,BED+14,40),'caldeiras']].map(q=>{const e=document.createElement('div');e.className='dim';e.textContent=q[1];e.style.display='none';lblBox.appendChild(e);return{e:e,v:q[0]};});
const smo=(t,a,b)=>{const u=Math.max(0,Math.min(1,(t-a)/(b-a)));return u*u*(3-2*u);};
let skCh=-1;
/* ritmo da reprodução (minutos de bordo por segundo): lento perto da colisão, rápido nas duas horas de inundação, lento de novo no fim */
function skRate(t){if(t<0)return .22+(.031-.22)*smo(t,-1.3,-.66)+.019*smo(t,-.16,0);if(t<6)return .05+(2.6-.05)*smo(t,1.3,6);if(t<140)return 2.6;if(t<155)return 2.6-1.55*smo(t,140,149);if(t<SPH)return 1.05-.8*smo(t,155,156.5);if(t<171)return .25-.11*smo(t,SPH-.1,SPH+.15)-.062*smo(t,158.6,159.4)-.022*smo(t,160.4,160.62)+.05*smo(t,160.95,161.3)+.174*smo(t,161.45,162.8)+.04*smo(t,163,166);return .5;}
/* distância percorrida depois da colisão: as máquinas param e o navio perde velocidade aos poucos (≈680 m por minuto a 22 nós) */
const CT=3.2,vSh=t=>t<0?1:Math.exp(-t/CT);
/* distância navio–iceberg: função só do instante t (igual em qualquer velocidade de reprodução). Perto da colisão acompanha a água que passa em tempo real; depois soma a deriva lenta do navio */
const DSK=(()=>{const st=.01,N0=200,N1=6000,A=new Float32Array(N0+N1+2);let d=0;for(let i=1;i<=N1+1;i++){const t=(i-.5)*st;d+=11.3*vSh(t)/skRate(t)*st;A[N0+i]=d;}d=0;for(let i=1;i<=N0;i++){const t=-(i-.5)*st;d-=11.3/skRate(t)*st;A[N0-i]=d;}
 return t=>{const k=Math.max(0,Math.min(N0+N1,t/st+N0)),i=Math.min(N0+N1,k|0);return A[i]+(A[i+1]-A[i])*(k-i)+520*smo(t,1.5,50);};})();
const TBL=169.2,TSL=170.4;
function uwPose(t){if(!PE)PE=surfPose(161.5);const B0=PE.bow,S0=PE.st,sn=Math.sin,D2R=PI/180,fb=Math.max(0,Math.min(1,(t-161.5)/(TBL-161.5))),fs=Math.max(0,Math.min(1,(t-161.5)/(TSL-161.5)));
 const bb=BED+bedH(436,0),bs=BED+bedH(-300,0),aL=-9*D2R,aF=-2.5*D2R,yL=bb-134.5*sn(aL),yF=bb-2.5;let bow,st;
 {const w=sn(PI*fb),e=smo(fb,0,.78);bow={a:B0.a+(aL-B0.a)*e+D2R*(3.4*sn(fb*9.5)+1.5*sn(fb*15.7+.6)-.85)*w*fb,ry:(B0.ry||0)*(1-fb)+(.07*sn(fb*7)+.03*sn(fb*12.3+1))*w*fb,rx:(B0.rx||0)*(1-smo(fb,0,.5))+.05*sn(fb*8.3)*w*fb,x:B0.x+(300-B0.x)*fb*fb*(2.4-1.4*fb),z:(B0.z||0)*(1-smo(fb,0,.7)),y:B0.y+(yL-B0.y)*fb*(.72+.28*fb),sy:1};
  if(t>TBL){const g=Math.min(1,(t-TBL)/1.4),e2=1-Math.pow(1-g,2.4);bow.a=aL+(aF-aL)*e2+.012*sn(g*PI*2)*(1-g);bow.y=yL+(yF-yL)*e2;bow.x=300+14*e2;bow.ry=0;}}
 const sL=-16*D2R,sF=-.8*D2R,syL=bs-XS*sn(sL),syF=bs-XS*sn(sF)-1.8;
 {const w=sn(PI*fs),e=smo(fs,0,.86);st={a:S0.a+(sL-S0.a)*e+D2R*(6*sn(fs*11)+3.2*sn(fs*17.3+1.1)-2.8)*w*fs,ry:(S0.ry||0)+(PI*1.25-(S0.ry||0))*smo(fs,0,.96)+(.1*sn(fs*8)+.05*sn(fs*14+.5))*w*fs,rx:(S0.rx||0)*(1-smo(fs,0,.45))+.09*sn(fs*9.1)*w*fs,x:S0.x+(-300-S0.x)*fs*fs*(3-2*fs),z:(S0.z||0)*(1-smo(fs,0,.7)),y:S0.y+(syL-S0.y)*fs*(.68+.32*fs),sy:1-.28*smo(fs,.05,.55)};
  if(t>TSL){const g=Math.min(1,(t-TSL)/1.3),e2=g*g*(3-2*g);st.a=sL+(sF-sL)*e2+.02*sn(g*PI*2.5)*(1-g)*(1-g);st.y=syL+(syF-syL)*e2;st.ry=PI*1.25;}}
 return{bow:bow,st:st};}
/* Rumo em relação ao curso inicial. O iceberg estava adiante; a proa já havia caído cerca de dois pontos para bombordo antes do contato por boreste.
   O centro avança ao longo de uma curva contínua, com o ponto de giro a vante. A contraguinada é uma hipótese visual, não uma medição histórica. */
const COL_HIT=.06,COL_TURN=-.62,COL_X=91,COL_Z=-8.75;
/* o leme age devagar num casco de 52 mil toneladas: a guinada entra aos poucos, segue num ritmo quase constante (cerca de 1,5 grau por segundo de tela) e se desfaz antes do contato.
   Depois da batida o navio volta ao rumo ao longo de uma hora de história; antes isso acontecia em quatro segundos e parecia uma virada brusca */
const YWT=[COL_TURN-.06,.03,.14,.9],PVX=65,smq=(t,a,b)=>{const u=Math.max(0,Math.min(1,(t-a)/(b-a)));return u*u*u*(u*(u*6-15)+10);},guin=u=>{const a=.3,f=x=>a*(x*x*x-x*x*x*x/2);if(u<=0)return 0;if(u>=1)return 1;return(u<a?f(u/a):u>1-a?1-a-f((1-u)/a):u-a/2)/(1-a);};let YAW=t=>PI/8*guin((t-YWT[0])/(YWT[1]-YWT[0]))-.13*smq(t,YWT[2],YWT[3])-(PI/8-.13)*smo(t,3,62);
/* o casco aderna para fora da curva (menos de um grau e meio) e estremece ao raspar o gelo */
function colRoll(t){if(t>2.5)return 0;const r=(YAW(t-.02)-YAW(t-.06))/.04;return .019*Math.max(-1,Math.min(1,r))-.009*smo(t,COL_HIT,.12)*(1-smo(t,.15,.6));}
/* banda: cerca de 5 graus para boreste nos primeiros minutos (Hichens), quase nenhuma por volta de 1h15 e depois para bombordo, perto de 10 graus às 2h05
   (Halpern; Joughin fala da última guinada para bombordo). Aqui os valores ficam um pouco abaixo. Os minutos exatos entre um ponto e outro são interpolação. */
const SKL=[[.6,0],[14,.07],[40,.05],[80,.014],[97,-.004],[118,-.045],[145,-.135],[153,-.125],[157.8,-.075]],LISB=[[157.8,-.075],[159,-.045],[161.5,-.03]],LISS=[[157.8,-.075],[158.42,-.03],[159.2,-.09],[160.1,-.16],[161.5,-.12]];
/* pequenas oscilações do navio alagado: três períodos que nunca se repetem juntos */
const skSeg=(()=>{const a=60,b=162,st=.02,n=Math.round((b-a)/st),A=new Float32Array(n+1);for(let i=1;i<=n;i++)A[i]=A[i-1]+st/skRate(a+(i-.5)*st);return t=>{const k=Math.max(0,Math.min(n-1e-3,(t-a)/st)),i=k|0;return A[i]+(A[i+1]-A[i])*(k-i);};})();
function skOsc(t,f){if(t<62||t>161.4)return 0;const s=skSeg(t),k=(.25+.75*smo(t,110,156))*smo(t,62,90)*(1-smo(t,160.4,161.4));return k*(.5*Math.sin(s*.83+f)+.33*Math.sin(s*.47+f*2.3+1)+.17*Math.sin(s*1.61+f*.7+2));}
/* inclina para o bordo em torno da linha d'água, e não da quilha */
function rolaP(P,rx){const h=WL-P.y,s=Math.sin(rx),ry=P.ry||0;P.rx=rx;P.y+=h*(1-Math.cos(rx));P.x-=h*s*Math.sin(ry);P.z=(P.z||0)-h*s*Math.cos(ry);return P;}
/* proa numa curva só, do primeiro alagamento ao mergulho; a popa herda a velocidade que tinha no instante em que se solta */
const SKB2=SKF.concat([[158.25,22.6,13.4],[158.7,27,19.6],[159.6,34.5,46],[160.6,39.5,92],[161.5,42,142]]),SKS2=[[157.8,19.5,0],[158.12,14.6,3.4],[158.42,7.2,9.6],[158.62,8.7,8.9],[158.86,10.6,10],[159.3,22,12.5],[159.8,47,16.5],[160.15,66,22],[160.4,76,34],[160.6,81,52],[160.9,85,79],[161.5,88,118]];
const skNav=t=>{const v=kfv(SKB2,Math.max(0,t),null,[0,68]);v[0]+=.16*skOsc(t,0);return v;};let SEP=null;
function skSep(){if(SEP)return SEP;const f=t=>{const v=skNav(t),p=xfm(-15,-v[0]*PI/180,-15,WL-v[1]);return[v[0],-85*Math.cos(p.a)-WL*Math.sin(p.a)+p.x,-85*Math.sin(p.a)+WL*Math.cos(p.a)+p.y];},a=f(SPL),b=f(SPL-.01);return SEP={x:a[1],y:a[2],d:(a[0]-b[0])/.01,vx:(a[1]-b[1])/.01,vy:(a[2]-b[2])/.01};}
function surfPose(t){let bow,st,deg;const yaw=YAW(t),v=skNav(t);deg=v[0];bow=xfm(-15,-deg*PI/180,-15,WL-v[1]);bow.ry=yaw;
 if(t<SPL){const mv=colShift(t);bow.x+=mv.x;bow.z=mv.z;rolaP(bow,colRoll(t)+(t>.6?kfv(SKL,t)[0]:0)+.006*skOsc(t,4));st=bow;}
 else{const e=skSep(),s=t-SPL,vs=kfv(SKS2,t,[e.d,-e.vy],[0,60]);deg=vs[0];st=xfm(-85,-vs[0]*PI/180,e.x+e.vx*.35*(1-Math.exp(-s/.35)),e.y-vs[1]);
  /* a popa, solta, gira um pouco sobre si mesma antes de ir a pique */const g=.3*smq(t,158.9,161.5),px=st.x+(-85*Math.cos(st.a)-WL*Math.sin(st.a)),dx=st.x-px;st.ry=g;st.x=px+dx*Math.cos(g);st.z=-dx*Math.sin(g);
  const o=.006*skOsc(t,4);rolaP(bow,kfv(LISB,t)[0]+o);rolaP(st,kfv(LISS,t)[0]+o*(1+smo(t,158.3,158.6)));}
 return{bow,st,deg};}
const lerpP=(a,b,f)=>({a:a.a+(b.a-a.a)*f,ry:(a.ry||0)+((b.ry||0)-(a.ry||0))*f,x:a.x+(b.x-a.x)*f,y:a.y+(b.y-a.y)*f,sy:(a.sy||1)+((b.sy||1)-(a.sy||1))*f});
let PE=null;
/* Mergulho contínuo da câmera: a altura do olho cruza a água de verdade.
   As poses das duas metades continuam no mesmo mundo; não há tela colorida. */
const SK_DIVE_START=160.4,SK_DIVE_END=162.45;
function skSetCamera(p){tween=null;zoomCancel();C.t.copy(p.t);C.th=p.th;C.ph=p.ph;C.r=p.r;}
function skUnderCamera(p){/* passagem suave de esperar rente à superfície para acompanhar a descida */const q=(p.t.y+p.r*Math.cos(p.ph)-WL+15)/26,y=WL-15-26*(q>30?0:Math.log(1+Math.exp(-q)));p.ph=Math.acos(Math.max(-.98,Math.min(.98,(y-p.t.y)/p.r)));return p;}
function sinkApply(){const t=sk.t;let bow,st,deg;const uw=t>=161.5;
 if(uw){deg=0;const q=uwPose(t);bow=q.bow;st=q.st;}
 else{const q=surfPose(t);bow=q.bow;st=q.st;deg=q.deg;}
 sk.bow=bow;sk.st=st;const move=colShift(t);sk.shift=move;root.rotation.order='YXZ';root.rotation.set(bow.rx||0,bow.ry||0,bow.a);root.position.set(bow.x,bow.y,bow.z||0);root.scale.set(1,1,1);root.visible=true;sea.rotation.y=uw?0:(bow.ry||0);sea.position.set(move.x,WL,move.z);
 /* ambiente: superfície ou fundo */
 {const U=seaMat.uniforms,cr=(P,ly,str)=>{const sa=Math.sin(P.a),ca=Math.cos(P.a);if(Math.abs(sa)<.02)return null;const lx=(WL-P.y-ly*ca)/sa;if(lx<-134||lx>134)return null;return[lx*ca-ly*sa+P.x,str];},cs=x=>Math.max(0,Math.min(1,x));
  const K1=sk.k1||(sk.k1={}),K2=sk.k2||(sk.k2={}),c1=t>=-.1&&!uw?keepC(cr(bow,9,cs(Math.abs(bow.a)*180/PI/8)*.9),K1,t):null,c2=t>=SPL&&!uw?keepC(cr(st,9,cs(Math.abs(st.a)*180/PI/8)*1.1),K2,t):null;U.uC1.value.set(c1?c1[0]:0,0,c1?c1[1]:0);U.uC2.value.set(c2?c2[0]:0,0,c2?c2[1]:0);
}
 sea.visible=!uw||t<SK_DIVE_END;sky.visible=!uw;stars.visible=!uw;wb.visible=!uw&&!BTS;bedG.visible=uw;snow.visible=uw;if(uw)debApply(t);uwEnv(uw?Math.min(1,(t-161.5)/9.5):-1,t);$('#app').classList.toggle('deep',uw);{const n=uw||sk.nk===undefined?1:sk.nk;lightApply(n);if(!uw){hemi.intensity=.24*n+hemi.intensity*(1-n);hemi.color.setHex(0xd6e6ff);sun.intensity=.1*n+sun.intensity*(1-n);}}if(uw&&GLX.deckL)GLX.deckL.forEach(l=>l.intensity=0);gash.visible=t>=COL_HIT;
 wlab.forEach(l=>{l.on=t>=171.8;});
 /* O iceberg conserva posição e orientação no mundo durante a aproximação e o contato.
    O mar usa a origem do navio para conservar as ondas de proa e a esteira. */
 berg.visible=!uw;{const U=seaMat.uniforms;if(!uw){berg.scale.setScalar(38);const bp=bergPos(t),bx=bp.bx,lz=bp.lz,ry=YAW(t),c=Math.cos(ry),s=Math.sin(ry);berg.position.set(move.x+bx*c+lz*s,WL,move.z-bx*s+lz*c);berg.rotation.y=0;BU.uHn.value=0;U.uB.value.set(bx,lz,38,1);U.uBA.value=ry;bergFragStep(t);
    const k=smo(t,COL_HIT-.015,COL_HIT+.045)*(1-smo(t,.25,.43)),cx=colContactX(t);if(k>0)U.uC1.value.set(cx,hb(cx,WL)+.7,.72*k);}else{U.uB.value.w=0;U.uBA.value=0;}}
 colChips(t);geloStep(t);
 /* A rotação começa antes do contato; a velocidade não cai instantaneamente. */
 if(t<COL_TURN){tel.ord=tel.eng=tel.ack=8;}else{tel.ord=tel.eng=tel.ack=4;}
 if(t<12){sim.kn=22.5*vSh(t);sim.rpm=75*(1-smo(t,COL_TURN,.55));sim.trpm=165*(1-smo(t,COL_TURN,.23));}else{sim.kn=0;sim.rpm=0;sim.trpm=0;}
 /* luzes */
 let k=1,red=false;if(t>=156.5&&t<SPL){red=true;k=.55+.2*Math.sin(t*37);if(t>157.45)k*=Math.sin(t*95)>0?1:.12;}else if(t>=SPL)k=0;if(LVZ.g)lvzStep(k,red);emMats.forEach(mm=>{const e=mm.userData.ec||[1,1,1];mm.emissiveIntensity=k;mm.emissive.setRGB(e[0],e[1]*(red?.5:1),e[2]*(red?.25:1));});glowM.forEach(m=>{m.userData.real.emissiveIntensity=k*.8;});if(GLX.deckL)GLX.deckL.forEach(l=>l.intensity=k*.9);if(GLX.navS){GLX.navS.forEach(sp=>{sp.material.opacity=.3*k;sp.visible=k>.02;});GLX.navL.forEach(l=>l.intensity=.25*k);GLX.nav.forEach(m=>m.emissiveIntensity=.06+1.5*k);}
 antIt.o.visible=t<SPL;items.forEach(it=>{if(it.inner)it.o.visible=false;});if(typeof wrkShow==='function')wrkShow(t);
 /* mastros: o de proa tomba para ré sobre a ponte durante a descida; o principal se perde */
 mastG.children[0].rotation.z=mR0+.965*smo(t,161.5,164.5);{const c1=mastG.children[1];if(c1){c1.visible=true;/* o mastro principal cede na descida da popa e termina deitado para ré, sobre o tombadilho */c1.rotation.z=M1R+1.47*smo(t,164,TSL+.6);}}STAFF.forEach(o=>o.visible=(!o.userData.bpOnly||S.bp));for(let i=2;i<mastG.children.length;i++)mastG.children[i].visible=t<161.5;/* os estais dos mastros continuam com a sua metade; só a antena, que ligava as duas, vira cabo solto (m6zh_antena) */
 chmStep(t);aguStep(t);
 pcoStep(t);antStep(t);rupStep(t,bow,st);/* depois de as chaminés estarem no lugar deste instante */
 if(BTS)boatsApply(t,uw);else{const m4=new T.Matrix4(),Q=new T.Quaternion(),sc=V(4.2,.7,1.3);for(let i=0;i<20;i++){const on=t>=BL[i];if(boatIM){if(i<16)boatIM.setMatrixAt(i,on?M0:boatM0[i]);else boatG.children[i-13].visible=!on;}
  if(on){const dm=t-BL[i],s=i%2?1:-1;m4.compose(V(BX[i]+(i%3-1)*Math.min(dm,60)*.7,WL+.25,s*(19+Math.min(dm,70)*2.4+(i%4)*7)),Q,sc);wb.setMatrixAt(i,m4);}else wb.setMatrixAt(i,M0);}
 if(boatIM)boatIM.instanceMatrix.needsUpdate=true;wb.instanceMatrix.needsUpdate=true;}
 const ch=t<0?0:t<161.5?1:t<171?2:3,cc=t<.6?0:ch;$$('[data-ch]').forEach(b=>b.classList.toggle('on',+b.dataset.ch===ch));const corte=skCh<0;skCh=cc;
 if(cc===0){/* aproximação e batida: a câmera enquadra navio e gelo juntos */sk.cp=null;const P=colCamera(t);if(corte)fly(P,1200);else if(sk.play&&performance.now()-(window.__usr||-1e9)>4500){if(tween){tween.to.t.copy(P.t);tween.to.r=P.r;}else{C.t.lerp(P.t,.09);C.r+=(P.r-C.r)*.07;}}}
 else skFollow(t,bow,st,corte);/* daí em diante é um movimento só, até o fundo (m6zc_ruptura) */
 const tc=Math.max(-2,Math.min(t,160.6)),ms=Math.floor(tc)+23*60+40,hh=Math.floor(ms/60)%24,mi=ms%60,e=(id,v)=>{const x=document.getElementById(id);v=''+v;if(x&&x.__v!==v){x.__v=v;x.textContent=v;}};
 e('skc',uw?'−'+(Math.round(3800*Math.min(1,(t-161.5)/(TSL+.4-161.5))/50)*50).toLocaleString('pt-BR')+' m':(hh<10?'0':'')+hh+'h'+(mi<10?'0':'')+mi);e('skd',uw?(t>=171?'no fundo do Atlântico':'profundidade'):ms>=1440?'15 de abril':'14 de abril');
 e('skA',uw?'-':t>=161.2?'-':nf(deg,0)+'°');e('skB',t>=SPL?'partido':t>=125?'proa submersa':t>=COL_HIT?'avariado':'intacto');e('skL',k===0?'apagadas':red?'piscando':'acesas');e('skN',BL.filter(x=>t>=x).length+' / 20');
 const r=$('#skr');if(r&&Math.abs(+r.value-t)>.5)r.value=t;const p=$('#skp');if(p&&p.__v!==sk.play){p.__v=sk.play;ppSet(p,sk.play);const w=p.querySelector('.sw');if(w){w.classList.toggle('b',sk.play);/* o botão não muda de largura, mas o conjunto ícone + palavra continua no centro dele */const q=w.children;p.style.setProperty('--dx',sk.play&&q.length>1?((q[0].offsetWidth-q[1].offsetWidth)/2).toFixed(1)+'px':'0px');}p.setAttribute('aria-label',sk.play?'Pausar':'Reproduzir');}let cur=0;SK.forEach((s,i)=>{if(s[0]<=t)cur=i;});$$('.ev[data-sk]').forEach((x,i)=>{const on=i===cur;if(on&&!x.classList.contains('on')){const bd=$('#sheetBody'),tp=$('.skTop');if(bd&&tp)bd.scrollTop+=x.getBoundingClientRect().top-tp.getBoundingClientRect().bottom-6;}x.classList.toggle('on',on);});}
/* cada peça do navio pertence à metade onde está: medida uma vez, no referencial do navio. A que cruza a quebra é cortada pelo plano; a que fica inteira de um lado não aparece na passada do outro.
   Antes, peças sem o plano de corte (as janelas do ginásio, por exemplo) eram desenhadas também na posição que teriam na outra metade e ficavam soltas no ar */
let _met=null;function metades(){if(_met)return _met;const q=root.matrixWorld.clone(),B=[],S_=[],bx=new T.Box3(),m4=new T.Matrix4(),v=new T.Vector3();root.updateMatrixWorld(true);const iv=new T.Matrix4().copy(root.matrixWorld).invert(),cl=new Set(items.filter(i=>i.half).map(i=>i.o)),w=(o,dyn)=>{if(cl.has(o))return;if((o.isMesh||o.isLine||o.isPoints||o.isSprite)&&o.geometry&&o.geometry.attributes.position&&!(WRK.g.B===o||WRK.g.S===o)){let a=1e9,b=-1e9;const M=m4.multiplyMatrices(iv,o.matrixWorld);
  if(o.isInstancedMesh){const I=new T.Matrix4();for(let i=0;i<o.count;i++){o.getMatrixAt(i,I);v.setFromMatrixPosition(I).applyMatrix4(M);a=Math.min(a,v.x);b=Math.max(b,v.x);}}else{if(!o.geometry.boundingBox)o.geometry.computeBoundingBox();if(!o.geometry.boundingBox.isEmpty()){bx.copy(o.geometry.boundingBox).applyMatrix4(M);a=bx.min.x;b=bx.max.x;}}
  if(b<XS)S_.push(o);else if(a>XS)B.push(o);else if(b>=a)(Array.isArray(o.material)?o.material:[o.material]).concat(o.userData.real||[]).forEach(m=>{if(m&&!m.isShaderMaterial&&!(m.clippingPlanes&&m.clippingPlanes.length)){m.clippingPlanes=CLIP;m.needsUpdate=true;}});}
  o.children.forEach(c=>w(c));};w(root);return _met={B,S:S_};}
/* depois da ruptura o navio é desenhado em duas passadas, cada metade com seu movimento */
function sinkRender(){const t=sk.t;R.autoClear=false;R.clear();
 const hid=[];scene.children.forEach(c=>{if(c!==root&&!c.isLight&&c.visible){hid.push(c);c.visible=false;}});root.visible=true;const mt=metades();
 [['B',sk.bow,1,999],['S',sk.st,-1,999]].forEach(h=>{if(t>=h[3]&&t<161.5)return;items.forEach(it=>{if(it.half){it.o.userData.pv=it.o.visible;if(it.half!==h[0])it.o.visible=false;}});
  root.rotation.set(h[1].rx||0,h[1].ry||0,h[1].a);root.position.set(h[1].x,h[1].y,h[1].z||0);root.scale.set(1,h[1].sy||1,1);root.updateMatrixWorld(true);clip.setFromNormalAndCoplanarPoint(V(h[2],0,0).transformDirection(root.matrixWorld),V(XS,0,0).applyMatrix4(root.matrixWorld));wrkHalf(h[2],t);const lz=LVZ.g&&LVZ.g.visible&&h[2]<0;if(lz)LVZ.g.visible=false;const fora=mt[h[0]==='B'?'S':'B'],esc=[];fora.forEach(o=>{if(o.visible){o.visible=false;esc.push(o);}});R.render(scene,cam);esc.forEach(o=>o.visible=true);if(lz)LVZ.g.visible=true;
  items.forEach(it=>{if(it.half)it.o.visible=it.o.userData.pv;});});
 wrkEnd();hid.forEach(c=>c.visible=true);clip.normal.set(0,0,-1);clip.constant=1e4;root.visible=false;R.render(scene,cam);root.visible=true;R.autoClear=true;}
/* posição lateral do iceberg: tangente ao casco. Para cada ponto da malha do gelo (na faixa de altura do casco) exige-se que fique
   fora da meia-boca do casco naquela posição (já com a guinada do navio); o ponto mais saliente define o contato e o gelo desliza rente ao costado */
let _bgG=null;function bgInit(){if(_bgG)return _bgG;const P=berg.geometry.attributes.position,n0=P.count,x=[],y=[],z=[];for(let i=0;i<n0;i++){const yy=WL+38*P.getY(i);if(yy<-2.5||yy>70)continue;x.push(38*P.getX(i));y.push(yy);z.push(38*P.getZ(i));}_bgG={n:x.length,x,y,z};return _bgG;}
/* meia-boca do casco (com folga) à altura y e posição x do navio; acima do convés vale a amurada/superestrutura */
/* iceberg parado no mundo: só o navio se move. A posição do gelo em relação ao navio vem do avanço (DSK) e do rumo (YAW). */
let _BT=null;const BT0=-4,BTNN=2400,BSTP=.01;
function bergTab(){if(_BT)return _BT;const X=new Float32Array(BTNN+1),Y=new Float32Array(BTNN+1);let x=DSK(BT0),y=0,dp=x,pa=YAW(BT0);X[0]=x;for(let i=1;i<=BTNN;i++){const t=BT0+i*BSTP,d=DSK(t),dd=d-dp,ps=YAW(t-BSTP/2);dp=d;const pn=YAW(t),w=(pn-pa)*PVX;pa=pn;x+=dd*Math.cos(ps)+w*Math.sin(ps);y+=dd*Math.sin(ps)-w*Math.cos(ps);X[i]=x;Y[i]=y;}return _BT={X,Y};}
/* Colocação calibrada offline usando os vértices do iceberg e a tabela de seções do casco; nenhuma busca pesada durante a reprodução. */let _L0=COL_Z;
function bergXY(t){if(t<=BT0)return{x:DSK(t),y:0};const B=bergTab(),k=(t-BT0)/BSTP;if(k>=BTNN)return{x:B.X[BTNN]+DSK(t)-DSK(BT0+BTNN*BSTP),y:B.Y[BTNN]};const i=k|0,f=k-i;return{x:B.X[i]+(B.X[i+1]-B.X[i])*f,y:B.Y[i]+(B.Y[i+1]-B.Y[i])*f};}
/* posição do gelo no referencial do navio: mundo fixo, rumo YAW; Z0 = afastamento lateral inicial */
function bergRel(t,Z0){const q=bergXY(t),ps=YAW(t),rx=COL_X-q.x,rz=Z0+q.y,c=Math.cos(ps),sn=Math.sin(ps);return{bx:rx*c-rz*sn,lz:rx*sn+rz*c};}
/* A origem só retorna ao centro do navio depois da passagem. Até lá, o mundo é fixo e a embarcação tem avanço real.
   A translação comum do gelo, mar e câmera na recenterização não altera a distância relativa. */
function colShift(t){if(t>=2.4)return{x:0,z:0};const q=bergXY(t),f=1-smo(t,.85,2.4);return{x:q.x*f,z:-q.y*f};}
function colCamera(t){const mv=colShift(t),q=bergXY(t),ix=mv.x+COL_X-q.x,iz=mv.z+COL_Z+q.y,lo=Math.min(mv.x-137,ix-38),hi=Math.max(mv.x+137,ix+38);
 return{t:V((lo+hi)/2,12,(mv.z+iz)*.5),th:.74+.66*smq(t,-1.2,-.2)-.74*smq(t,.14,.9),ph:1.08+.17*smq(t,-1.2,-.3),r:rFor(Math.max(300,hi-lo+24)*(1-.06*smq(t,-1.1,-.2)*(1-smq(t,.15,.9))))};}
/* Gelo arrancado pelo casco. Tudo nasce no ponto em que a chapa encosta no iceberg, a poucos metros da água, e só enquanto há contato: lascas que o atrito arrasta para vante, cinco placas
   que trincam, soltam-se da face e escorregam para a água, e o pó do gelo moído. Nada cai do alto. O iceberg está parado no mundo, então cada pedaço guarda o lugar em relação a ele.
   Tamanho e quantidade são reconstrução; o que os depoimentos contam é o gelo no poço de vante (m6zc_ruptura) */
function colContactX(t){return Math.max(28,Math.min(108,92.2-212*t));}
const COLCH={g:null,n:0,fim:.27};
function bergMundo(t,o){const mv=colShift(t),q=bergXY(t);return o.set(mv.x+COL_X-q.x,WL,mv.z+bergL0()+q.y);}
function colInit(){const h=(i,k)=>{const v=Math.sin(i*91.7+k*47.3)*43758.5453;return v-Math.floor(v);},g=G(),geo=new T.IcosahedronGeometry(1,1),q=geo.attributes.position,N=SHD.mob?90:170,np=SHD.mob?110:220;
 for(let i=0;i<q.count;i++){const x=q.getX(i),y=q.getY(i),z=q.getZ(i),k=.55+.65*h(Math.round(x*9)+Math.round(y*9)*7+Math.round(z*9)*31,3);q.setXYZ(i,x*k,y*k,z*k);}geo.computeVertexNormals();
 const im=new T.InstancedMesh(geo,new T.MeshStandardMaterial({color:0xdcebf3,roughness:.42,flatShading:true}),N);im.frustumCulled=false;g.add(im);
 const w=V(),b=V();COLCH.L=[...Array(N+np)].map((_,i)=>{const pl=i<5,po=i>=N,u=pl?(i+.4)/5.4:h(i,1),e=COL_HIT+(COLCH.fim-COL_HIT)*(pl?u*.8:u),yaw=YAW(e),x=colContactX(e)+(h(i,2)-.5)*(pl?3:7),y=pl?12.6+3*h(i,3):WL+.6+(po?6.5:6.2)*Math.pow(h(i,3),.8);
  w.set(x,y,hb(x,y)+(pl?.75:.12+.35*h(i,4))).applyMatrix4(poseMat(surfPose(e).bow));bergMundo(e,b);const a=pl?.25:.3+2.9*h(i,5),n=pl?.45:.25+1.1*h(i,6),c=Math.cos(yaw),s=Math.sin(yaw);
  return{e,R:skRate(e),o:w.clone().sub(b),v:V(a*c+n*s,pl?0:1.5*h(i,7),-a*s+n*c),r:pl?.95+.55*h(i,8):po?0:.09+.42*Math.pow(h(i,8),2.6),w:h(i,9)*6,pl,k:h(i,10)};});
 const pg=new T.BufferGeometry();pg.setAttribute('position',new T.BufferAttribute(new Float32Array(np*3),3));pg.setAttribute('color',new T.BufferAttribute(new Float32Array(np*3),3));const pt=new T.Points(pg,new T.PointsMaterial({size:3.2,map:dotT,vertexColors:true,transparent:true,depthWrite:false,blending:T.AdditiveBlending}));pt.frustumCulled=false;g.add(pt);
 Object.assign(COLCH,{g,im,pt,n:N,np,O:new T.Object3D(),b:V()});g.visible=false;scene.add(g);}
function colChips(t){if(t<COL_HIT||t>1.1){if(COLCH.g)COLCH.g.visible=false;return;}if(!COLCH.g)colInit();
 const {L,im,pt,n,np,O,b}=COLCH,some=1-smo(t,.8,1.1);COLCH.g.visible=true;bergMundo(t,b);
 for(let i=0;i<n;i++){const q=L[i],s0=(t-q.e)/q.R;O.scale.setScalar(0);if(s0>0){/* a placa trinca e se inclina antes de ceder; daí escorrega, sem despencar */const s=q.pl?Math.max(0,s0-.7):s0,g=q.pl?5.2:9.8,h=q.o.y,vy=q.v.y,ts=(vy+Math.sqrt(vy*vy+2*g*Math.max(0,h)))/g,u=Math.min(s,ts),w=s-ts,tr=q.pl?Math.min(1,s0/.7):1;
   let y=h+vy*u-g*u*u/2,ex=0;if(w>0){/* mergulha, volta à tona e fica boiando com a maior parte submersa */y=-q.r*.35-q.r*2.4*Math.exp(-w*1.5)*Math.sin(Math.min(PI,w*2.2))+.05*Math.sin(w*1.7+q.w);ex=.6*(1-Math.exp(-w*.9));}
   const d=u+ex;O.position.set(b.x+q.o.x+q.v.x*d+(q.pl?.12*tr*q.v.x:0),b.y+y,b.z+q.o.z+q.v.z*d);const a=(q.pl?.10*tr+.5*u:2.6*u)+.3*(w>0?1-Math.exp(-w):0);O.rotation.set(q.w+a,q.w*1.7+a*.6,q.w*.4+a*.8);O.scale.set(q.r*(.8+.5*q.k),q.r*.62,q.r*(q.pl?1.35:.9)).multiplyScalar(some);}
  O.updateMatrix();im.setMatrixAt(i,O.matrix);}
 im.instanceMatrix.needsUpdate=true;const P=pt.geometry.attributes.position,C=pt.geometry.attributes.color;
 for(let i=0;i<np;i++){const q=L[n+i],s=(t-q.e)/q.R,f=s>0&&s<1.5?Math.sin(PI*Math.min(1,.12+s/1.7))*.075:0,m=(1-Math.exp(-s*1.6))/1.6;P.setXYZ(i,b.x+q.o.x+q.v.x*m*1.5,b.y+Math.max(.1,q.o.y+(q.v.y+.8)*m-1.3*s*s),b.z+q.o.z+q.v.z*m*1.5);C.setXYZ(i,f*.86,f*.95,f);}
 P.needsUpdate=C.needsUpdate=true;pt.visible=t<.4;}
/* envelope do casco medido na própria malha renderizada (maior |z| por faixa de x e y, em coordenadas do navio) */
let _HT=null;const HX0=-150,HNX=150,HY0=-6,HNY=50;
function hullBuild(){const nT=[0];let tri=0;root.updateMatrixWorld(true);const iv=new T.Matrix4().copy(root.matrixWorld).invert(),a=new T.Vector3(),b=new T.Vector3(),c=new T.Vector3(),M=new T.Matrix4(),G=new Float32Array(HNX*HNY);
 root.traverse(m=>{if(!m.isMesh||!m.visible||m.userData.noHull)return;const g=m.geometry,P=g&&g.attributes.position;if(!P)return;M.multiplyMatrices(iv,m.matrixWorld);const ix=g.index,nt=ix?ix.count/3:P.count/3,A=P.array,dv=!P.normalized?1:A instanceof Int16Array?32767:A instanceof Int8Array?127:A instanceof Uint16Array?65535:A instanceof Uint8Array?255:1;
  const get=(i,o)=>{o.fromBufferAttribute(P,i);if(dv!==1)o.multiplyScalar(1/dv);o.applyMatrix4(M);};
  for(let t=0;t<nt;t++){get(ix?ix.getX(t*3):t*3,a);get(ix?ix.getX(t*3+1):t*3+1,b);get(ix?ix.getX(t*3+2):t*3+2,c);tri++;const L=Math.max(a.distanceTo(b),b.distanceTo(c),c.distanceTo(a)),n=Math.min(16,Math.max(1,Math.ceil(L/1)));
   for(let i=0;i<=n;i++)for(let j=0;j<=n-i;j++){const u=i/n,w=j/n,x=a.x*(1-u-w)+b.x*u+c.x*w,y=a.y*(1-u-w)+b.y*u+c.y*w,z=Math.abs(a.z*(1-u-w)+b.z*u+c.z*w),kx=Math.round(x/2)-HX0/2,ky=Math.round(y/2)-HY0/2;if(kx<0||kx>=HNX||ky<0||ky>=HNY)continue;const k=kx*HNY+ky;if(z>G[k])G[k]=z;}}});
 const D=new Float32Array(HNX*HNY);for(let kx=0;kx<HNX;kx++)for(let ky=0;ky<HNY;ky++){let m=0;for(let dx=-1;dx<=1;dx++)for(let dy=-1;dy<=1;dy++){const x=kx+dx,y=ky+dy;if(x<0||x>=HNX||y<0||y>=HNY)continue;const v=G[x*HNY+y];if(v>m)m=v;}D[kx*HNY+ky]=m>0?m+.3:0;}
 return{D,tri};}
let _HTt=-1e9;function hullHalf(x,y){if(!_HT){if(performance.now()-_HTt>2500){_HTt=performance.now();const h=hullBuild();if(h.tri>=800000){_HT=h.D;}}if(!_HT)return hullHalfOld(x,y);}const kx=Math.round(x/2)-HX0/2,ky=Math.round(y/2)-HY0/2;if(kx<0||kx>=HNX||ky<0||ky>=HNY)return -1;const v=_HT[kx*HNY+ky];return v>0?v:-1;}
function hullHalfOld(x,y){if(x<-137||x>137)return -1;if(y<24.5)return hb(x,Math.max(1.2,Math.min(21.5,y)))+CM;return Math.abs(x)<82?16.5:hb(x,21.5)+CM+.5;}
const _bIv=new T.Matrix4(),_bPv=new T.Vector3();
function bergClearAt(t,Z0){const mv=colShift(t),q=bergXY(t),G=bgInit();_bIv.copy(poseMat(surfPose(t).bow)).invert();let m=1e9;for(let i=0;i<G.n;i++){_bPv.set(mv.x+COL_X-q.x+G.x[i],G.y[i],mv.z+Z0+q.y+G.z[i]).applyMatrix4(_bIv);const h=hullHalf(_bPv.x,_bPv.y);if(h<0)continue;const d=_bPv.z-h;if(d<m)m=d;}return m;}
function bergMin(L0){let m=1e9;for(let t=-3.5;t<=4;t+=.05){const c=bergClearAt(t,L0);if(c<m)m=c;}return m;}
function bergL0(){if(_L0!==null)return _L0;let hi=90,lo=90;for(let L=90;L>-90;L-=2){if(bergMin(L)<.4){lo=L;break;}hi=L;}for(let k=0;k<20;k++){const mid=(lo+hi)/2;if(bergMin(mid)<.4)lo=mid;else hi=mid;}return _L0=hi;}
function bergPos(t){return bergRel(t,bergL0());}
function bergLZ(t){return bergPos(t).lz;}
function bergClearTrue(){berg.updateMatrixWorld(true);root.updateMatrixWorld(true);const iv=new T.Matrix4().copy(root.matrixWorld).invert(),M=new T.Matrix4().multiplyMatrices(iv,berg.matrixWorld),P=berg.geometry.attributes.position,v=new T.Vector3();let m=1e9,wx=0;for(let i=0;i<P.count;i++){v.fromBufferAttribute(P,i).applyMatrix4(M);const h=hullHalf(v.x,v.y);if(h<0||v.y<-2.5)continue;const d=v.z-h;if(d<m){m=d;wx=v.x;}}return[m,wx];}
function bergClear(t){return bergClearAt(t,bergL0());}
let _bgz=null;function BGZ(){if(_bgz===null){const p=berg.geometry.attributes.position;let m=0;for(let i=0;i<p.count;i++){const y=p.getY(i);if(y>-.2&&y<.06&&Math.abs(p.getX(i))<.55)m=Math.min(m,p.getZ(i));}_bgz=-m*38-1.2;}return _bgz;}
/* lasca do iceberg: os triângulos que o casco atravessaria na aproximação viram um pedaço à parte, que se solta no
   instante do primeiro contato, cai na água e flutua à deriva - o iceberg que resta não atravessa a proa */
const BF={fp:false,c:new T.Vector3(),t0:0,sgn:1,drop:0};
function bergFragInit(){if(BF.fp!==null)return;BF.fp=false;return;const ge=berg.geometry;if(!ge||!ge.index||!ge.attributes.position)return;
 const P=ge.attributes.position.array,ix=ge.index.array,n=P.length/3,mark=new Uint8Array(n);let tHit=1e9,zs=0;
 for(let t=-1.7;t<=.5;t+=.004){const bx=35-DSK(t),lz=bergLZ(t);if(bx-38*1.2>137)continue;let any=false;
  for(let i=0;i<n;i++){const x=bx+38*P[i*3];if(x<-137||x>137)continue;const y=WL+38*P[i*3+1],z=lz+38*P[i*3+2];if(!mark[i]&&inHull(x,y,Math.abs(z))){mark[i]=1;any=true;zs+=z-lz;}}if(any&&t<tHit)tHit=t;}
 const keep=[],fr=[];for(let k=0;k<ix.length;k+=3){const a=ix[k],b=ix[k+1],c=ix[k+2];(mark[a]||mark[b]||mark[c]?fr:keep).push(a,b,c);}
 if(!fr.length||tHit>1)return;const big=n>65535;ge.setIndex(new T.BufferAttribute(big?new Uint32Array(keep):new Uint16Array(keep),1));
 const fg=new T.BufferGeometry();Object.keys(ge.attributes).forEach(k=>fg.setAttribute(k,ge.attributes[k]));fg.setIndex(new T.BufferAttribute(big?new Uint32Array(fr):new Uint16Array(fr),1));
 let cx=0,cy=0,cz=0,m=0;for(let k=0;k<fr.length;k++){const q=fr[k];cx+=P[q*3];cy+=P[q*3+1];cz+=P[q*3+2];m++;}BF.c.set(cx/m,cy/m,cz/m);
 berg.material.side=T.DoubleSide;const fp=G();fp.position.copy(BF.c);const fm=new T.Mesh(fg,berg.material);fm.position.copy(BF.c).multiplyScalar(-1);fp.add(fm);berg.add(fp);
 BF.fp=fp;BF.t0=tHit;BF.sgn=zs>=0?1:-1;BF.drop=Math.max(0,BF.c.y*38*.9+.8);BF.n=fr.length/3;BF.tot=ix.length/3;}
function bergFragStep(t){if(BF.fp===null)bergFragInit();const fp=BF.fp;if(!fp)return;const sc=1/(berg.scale.x||38);
 if(t<BF.t0||t>900){fp.visible=true;fp.scale.setScalar(1);fp.position.copy(BF.c);fp.rotation.set(0,0,0);return;}
 /* a ponta se solta no contato, vira de lado, afunda abaixo da linha d'água e encolhe até sumir */
 const d=t-BF.t0,u=Math.min(1,d/.22),e=u*u*(3-2*u),sk1=smo(d,.12,3.4),vz=smo(d,2.3,3.8);
 if(vz>=1){fp.visible=false;return;}fp.visible=true;
 const bob=.25*e*Math.sin(t*9)*(1-sk1);
 fp.position.set(BF.c.x+(-4*e-1.5*sk1)*sc,BF.c.y+(-BF.drop*e-(10+BF.c.y*38)*sk1+bob)*sc,BF.c.z-BF.sgn*(2.5*e+3*sk1)*sc);
 fp.rotation.set((.55*e+.9*sk1)*BF.sgn,.35*e+.4*sk1,-.8*e-.5*sk1);fp.scale.setScalar(1-.85*vz);}
function keepC(r,K,t){if(r){if(K.t!==undefined&&t>K.t&&t-K.t<.6&&K.s>r[1])r[1]=K.s+(r[1]-K.s)*Math.min(1,(t-K.t)*4);K.x=r[0];K.s=r[1];K.t=t;return r;}if(K.t!==undefined&&t>=K.t&&t-K.t<4){const d=t-K.t;return[K.x,K.s*Math.exp(-d/1.3)*(.86+.14*Math.sin(t*29+1.7))];}return null;}
function sinkReset(){_met=null;if(POC2.g)POC2.g.visible=false;document.body.classList.remove('naufragio');setTimeout(resize,30);if(typeof ANT==='object')antReset();rupReset();S.nf=1;cmdReset();sk.k1={};sk.k2={};musStop();sk.play=false;sk.t=0;skCh=-1;sk.shift=null;sk.seeking=false;nuwOn=false;nuw=0;seaMat.uniforms.uUW.value=0;sea.position.set(0,WL,0);if(COLCH.g)COLCH.g.visible=false;root.position.set(0,0,0);root.rotation.set(0,0,0);root.scale.set(1,1,1);root.visible=true;bedG.visible=false;snow.visible=false;gash.visible=false;PE=null;uwEnv(-1,0);{const U=seaMat.uniforms;aguReset();U.uE1.value.set(0,0,0,0);U.uE2.value.set(0,0,0,0);U.uC1.value.set(0,0,0);U.uC2.value.set(0,0,0);}wlab.forEach(l=>{l.on=false;l.e.style.display='none';});$('#app').classList.remove('deep');hemi.color.setHex(0xd6e6ff);berg.scale.setScalar(45);berg.position.set(640,WL,-20);bergFragStep(1e9);seaMat.uniforms.uB.value.w=0;seaMat.uniforms.uBA.value=0;root.updateMatrixWorld(true);S.dark=false;S.night=sk.np;{const v=sk.nv||{kn:21.5,rpm:75,trpm:165,burn:1,ord:8,eng:8,ack:8,stage:3};sim.kn=v.kn;sim.rpm=v.rpm;sim.trpm=v.trpm;sim.burn=v.burn;tel.ord=v.ord;tel.eng=v.eng;tel.ack=v.ack;tel.stage=v.stage;const u=seaMat.uniforms;u.uV.value=sim.kn*.5144;u.uR.value=sim.rpm;u.uRc.value=sim.trpm;sea.rotation.y=-nav.h;if(typeof teleUI==='function')try{teleUI();}catch(e){}}wb.visible=false;antIt.o.visible=true;mastG.children[0].rotation.z=mR0;if(mastG.children[1]){mastG.children[1].rotation.z=M1R;mastG.children[1].rotation.x=0;mastG.children[1].position.y=24.3;}mastG.children.forEach(c=>c.visible=true);STAFF.forEach(o=>o.visible=!o.userData.bpOnly||S.bp);
 boatsReset();if(GLX.boats&&!BTS)GLX.boats.forEach(b=>{if(b)b.visible=true;});if(boatIM){for(let i=0;i<16;i++)boatIM.setMatrixAt(i,boatM0[i]);boatIM.instanceMatrix.needsUpdate=true;for(let i=3;i<=6;i++)boatG.children[i].visible=true;}funIt.forEach(it=>{it.o.rotation.set(0,0,it.r0);it.o.position.copy(it.base);it.o.visible=true;});emMats.forEach(mm=>{const e=mm.userData.ec||[1,1,1];mm.emissive.setRGB(e[0],e[1],e[2]);});}
/* foguetes de sinalização: brancos, um conjunto fixo de partículas reaproveitado (4 foguetes × 64) */
const RK={n:4,m:64,cd:0,sl:[],T:[65,71,78,86,95,105,116,127]};
{const N=RK.n*RK.m,g=new T.BufferGeometry();RK.p=new Float32Array(N*3);RK.c=new Float32Array(N*3);g.setAttribute('position',new T.BufferAttribute(RK.p,3));g.setAttribute('color',new T.BufferAttribute(RK.c,3));
 RK.pts=new T.Points(g,new T.PointsMaterial({size:2.6,map:dotT,alphaTest:.01,sizeAttenuation:false,vertexColors:true,transparent:true,blending:T.AdditiveBlending,depthWrite:false}));RK.pts.frustumCulled=false;RK.pts.visible=false;scene.add(RK.pts);
 for(let i=0;i<RK.n;i++){const hd=new T.Sprite(new T.SpriteMaterial({map:dotT,color:0xfff6e0,transparent:true,blending:T.AdditiveBlending,depthWrite:false}));hd.visible=false;scene.add(hd);RK.sl.push({on:0,t:0,p:new T.Vector3(),v:new T.Vector3(),hd:hd,vel:new Float32Array(RK.m*3)});}}
function rkNoise(dur,f,vol,at){const a=AC;if(!a)return;try{const n=a.createBufferSource(),b=a.createBuffer(1,a.sampleRate*dur|0,a.sampleRate),d=b.getChannelData(0);for(let i=0;i<d.length;i++)d[i]=(Math.random()*2-1)*(1-i/d.length);n.buffer=b;const bp=a.createBiquadFilter();bp.type='bandpass';bp.frequency.value=f;bp.Q.value=.7;const g=a.createGain();g.gain.value=vol;n.connect(bp);bp.connect(g);g.connect(out());n.start(a.currentTime+(at||0));}catch(e){}}
function rocket(){const s=RK.sl.find(q=>!q.on);if(!s)return false;ac();root.updateMatrixWorld(true);const side=Math.random()<.5?-1:1;s.p.set(70+Math.random()*3,33.2,side*12.6);root.localToWorld(s.p);s.v.set((Math.random()-.5)*5,58+Math.random()*8,(Math.random()-.5)*5+side*2);s.on=1;s.t=0;s.hd.visible=true;RK.pts.visible=true;rkLaunch();return true;}
function rkStep(dt){let any=false;RK.sl.forEach((s,i)=>{if(!s.on)return;any=true;s.t+=dt;const o=i*RK.m;
  if(s.on===1){s.v.y-=17*dt;s.p.addScaledVector(s.v,dt);s.hd.position.copy(s.p);s.hd.scale.setScalar(1.7);s.hd.material.opacity=.9;
   const k=o+((s.t*40|0)%24);RK.p[k*3]=s.p.x+(Math.random()-.5);RK.p[k*3+1]=s.p.y-1;RK.p[k*3+2]=s.p.z+(Math.random()-.5);RK.c[k*3]=1;RK.c[k*3+1]=.85;RK.c[k*3+2]=.6;
   for(let q=o;q<o+24;q++){RK.c[q*3]*=.93;RK.c[q*3+1]*=.9;RK.c[q*3+2]*=.86;}
   if(s.v.y<9||s.t>3.2){s.on=2;s.t=0;rkBoom();for(let q=0;q<RK.m;q++){if(q===0){s.ax=.75+Math.random()*.5;s.ay=.7+Math.random()*.45;s.az=.75+Math.random()*.5;}const u=Math.random()*2-1,a=Math.random()*6.283,r=Math.sqrt(1-u*u),sp=(7+Math.random()*19)*(Math.random()<.22?.45:1);s.vel[q*3]=r*Math.cos(a)*sp*s.ax;s.vel[q*3+1]=u*sp*s.ay+3;s.vel[q*3+2]=r*Math.sin(a)*sp*s.az;const k2=(o+q)*3;RK.p[k2]=s.p.x;RK.p[k2+1]=s.p.y;RK.p[k2+2]=s.p.z;RK.c[k2]=RK.c[k2+1]=RK.c[k2+2]=1;}}}
  else{const f=Math.max(0,1-s.t/3.2),dr=Math.exp(-dt*1.1);for(let q=0;q<RK.m;q++){const k2=(o+q)*3;s.vel[q*3]*=dr;s.vel[q*3+1]=s.vel[q*3+1]*dr-7*dt;s.vel[q*3+2]*=dr;RK.p[k2]+=s.vel[q*3]*dt;RK.p[k2+1]+=s.vel[q*3+1]*dt;RK.p[k2+2]+=s.vel[q*3+2]*dt;const b=f*f*(.45+.55*((q*37%11)/10))*(.75+.25*Math.sin(s.t*30+q));RK.c[k2]=b;RK.c[k2+1]=b*.97;RK.c[k2+2]=b*.9;}
   s.hd.visible=false;if(s.t>3.2){s.on=0;s.hd.visible=false;for(let q=o;q<o+RK.m;q++)RK.c[q*3]=RK.c[q*3+1]=RK.c[q*3+2]=0;}}});
 if(any){RK.pts.geometry.attributes.position.needsUpdate=true;RK.pts.geometry.attributes.color.needsUpdate=true;}else if(RK.pts.visible)RK.pts.visible=false;RK.cd=Math.max(0,RK.cd-dt);}
$('#bBell').addEventListener('click',()=>bellOnce());
$('#bRocket').addEventListener('click',()=>{if(RK.cd>0||!sbFora()||(S.tab==='sink'&&sk.t>=157))return;if(rocket())RK.cd=1.4;});
/* gerador de ingressos: página própria (ingresso/index.html) num painel sobre o museu; a cena fica parada e intacta por baixo */
S.tk=false;
$('#bTk').addEventListener('click',e=>{e.stopPropagation();$('#tkW').classList.toggle('open');});$('#tkW').addEventListener('pointerdown',e=>e.stopPropagation());window.addEventListener('pointerdown',()=>$('#tkW').classList.remove('open'));
function tkOpen(){const o=$('#tkO'),f=$('#tkF');$('#tkW').classList.remove('open');if(!f.getAttribute('src')){o.classList.add('ld');f.addEventListener('load',()=>setTimeout(()=>o.classList.remove('ld'),250),{once:true});f.setAttribute('src','ingresso/index.html?lang='+encodeURIComponent(window.TitanicI18n?.lang||'pt'));}o.classList.add('on');setTimeout(()=>{if(o.classList.contains('on'))S.tk=true;},450);if(AG&&AC){AG.gain.cancelScheduledValues(AC.currentTime);AG.gain.setValueAtTime(AG.gain.value,AC.currentTime);AG.gain.linearRampToValueAtTime(0,AC.currentTime+1.5);}}
function tkClose(){$('#tkO').classList.remove('on');S.tk=false;last=performance.now();if(AG&&AC){const v=ambG(S.ambMute?0:S.ambV);AG.gain.cancelScheduledValues(AC.currentTime);AG.gain.setValueAtTime(AG.gain.value,AC.currentTime);AG.gain.linearRampToValueAtTime(v,AC.currentTime+1.5);}}
$('#tkGo').addEventListener('click',e=>{e.stopPropagation();ac();tkOpen();});$('#tkX').addEventListener('click',tkClose);window.addEventListener('keydown',e=>{if(e.key==='Escape'&&S.tk)tkClose();});
/* efeitos do naufrágio: tudo é ruído filtrado com envelopes e instantes aleatórios (nada de padrões rítmicos nem tons puros);
   uma reverberação longa e escura dá o tamanho do casco e do mar aberto */
let RV=null;function rev(){if(!RV){const a=AC,L=a.sampleRate*3|0,b=a.createBuffer(2,L,a.sampleRate);for(let c=0;c<2;c++){const d=b.getChannelData(c);let l=0;for(let i=0;i<L;i++){l=.8*l+.2*(Math.random()*2-1);d[i]=l*Math.pow(1-i/L,2.4)*2.2;}}const cv=a.createConvolver();cv.buffer=b;const g=a.createGain();g.gain.value=.55;RV=a.createGain();RV.irb=b;RV.connect(cv);cv.connect(g);g.connect(out());}return RV;}
/* água do naufrágio e da âncora: é efeito, mas também é som de água, então o mudo do som ambiente a silencia junto */
let AGUA=null,auA=0;function agua(){if(!AGUA){const v=S.ambMute||S.ambV<=0?0:1,f=d=>{const g=AC.createGain();g.gain.value=v;g.connect(d);return g;};AGUA={s:f(out()),r:f(rev())};}return AGUA;}
const auOut=()=>auA?agua().s:out(),auRev=()=>auA?agua().r:rev();
function rcv(n,lo,hi,k){const c=new Float32Array(n);let v=lo+Math.random()*(hi-lo);for(let i=0;i<n;i++){v+=(Math.random()-.5)*(hi-lo)*(k||.5);v=Math.max(lo,Math.min(hi,v));c[i]=v;}return c;}
/* camada: ruído → filtro (frequência fixa, varredura ou curva) → ganho (ataque/queda ou curva) → saída + reverberação */
function lay(o){const a=AC,t=a.currentTime+(o.at||0),D=o.D,n=a.createBufferSource();n.buffer=crBuf(a,4.6);n.loop=true;const f=a.createBiquadFilter();f.type=o.ty||'bandpass';f.Q.value=o.q||1;
 if(o.fc)f.frequency.setValueCurveAtTime(o.fc,t,D);else{f.frequency.setValueAtTime(o.f,t);if(o.f1)f.frequency.exponentialRampToValueAtTime(o.f1,t+D);}
 const LB=(o.ty==='lowpass'&&(o.f||999)<200)?4:1,g=a.createGain();if(o.gc){const c=o.gc,m=c.length;for(let i=0;i<m;i++)c[i]*=LB;for(let i=0;i<m;i++){const e=Math.min(1,i/(m*.12),(m-1-i)/(m*.2));c[i]*=Math.max(0,e);}c[0]=0;c[m-1]=0;g.gain.setValueCurveAtTime(c,t,D);}
 else{g.gain.setValueAtTime(.0001,t);g.gain.linearRampToValueAtTime(o.v*LB,t+(o.a||D*.25));g.gain.exponentialRampToValueAtTime(.0001,t+D);}
 n.connect(f);f.connect(g);g.connect(auOut());if(o.rv){const r=a.createGain();r.gain.value=o.rv;g.connect(r);r.connect(auRev());}n.start(t,Math.random()*4);n.stop(t+D+.1);}
/* gemido de aço: ressonância estreita que escorrega de frequência, com tremor irregular */
function groan(at,D,f0,f1,v,q){lay({at:at,D:D,fc:(()=>{const c=rcv(24,0,1,.5);for(let i=0;i<24;i++)c[i]=(f0+(f1-f0)*i/23)*(.94+.12*c[i]);return c;})(),q:q||16,gc:rcv(30,v*.25,v,.7),rv:.5});lay({at:at,D:D,f:f0*.5,f1:f1*.5,q:6,v:v*.5,rv:.3});}
function pop(at,f,v){lay({at:at,D:.09+Math.random()*.1,ty:'lowpass',f:f,v:v,a:.003,rv:.6});}
/* rangido por atrito (stick-slip): trem de microimpulsos de ritmo irregular que faz soar os modos inarmônicos de uma chapa de aço.
   Cada evento sorteia ritmo, modos e duração, então dois rangidos nunca são iguais */
function slipBuf(D,r0,r1,jit,sw){const a=AC,sr=a.sampleRate,N=sr*D|0,b=a.createBuffer(1,N,sr),d=b.getChannelData(0);let t=.01;
 while(t<D-.02){const u=t/D,r=Math.max(1,r0+(r1-r0)*u),env=Math.pow(Math.sin(Math.PI*Math.min(1,u*1.12)),.7),amp=env*(.35+.65*Math.random()),i=t*sr|0,L=sw||24;for(let k=0;k<L&&i+k<N;k++)d[i+k]+=amp*(Math.random()*2-1)*Math.exp(-k/(L/4));t+=(1/r)*(1+(Math.random()-.5)*jit);}return b;}
function steel(at,D,r0,r1,f0,v,o){o=o||{};const a=AC,t=a.currentTime+at,s=a.createBufferSource();s.buffer=slipBuf(D,r0,r1,o.j===undefined?.7:o.j,o.sw);const g=a.createGain();g.gain.value=v;const Q=o.q||28;
 [1,1.59,2.14,2.65,3.91,5.4].forEach((m,j)=>{const bp=a.createBiquadFilter();bp.type='bandpass';bp.frequency.value=f0*m*(.96+.08*Math.random());bp.Q.value=Q;if(o.gl)bp.frequency.setTargetAtTime(f0*m*o.gl,t+D*.25,D*.5);const gg=a.createGain();gg.gain.value=Math.sqrt(Q*300/f0)*3.7/(1+j*.55);s.connect(bp);bp.connect(gg);gg.connect(g);});
 if(o.lo){const lp=a.createBiquadFilter();lp.type='lowpass';lp.frequency.value=o.lo;const lg=a.createGain();lg.gain.value=o.lg||.6;s.connect(lp);lp.connect(lg);lg.connect(g);}
 g.connect(out());const rg=a.createGain();rg.gain.value=o.rv===undefined?.7:o.rv;g.connect(rg);rg.connect(rev());s.start(t);}
/* golpe metálico: um único impulso que deixa os modos soando */
function clank(at,f0,v,q){steel(at,.1,30,30,f0,v,{q:q||80,j:0,sw:70,rv:.9});}
/* bolhas: senoides curtíssimas de tom ascendente (ressonância de uma bolha), em instantes aleatórios */
function bubbles(at,D,n,fl,fh,v){const a=AC,o=auOut(),r=auRev();for(let i=0;i<n;i++){const t=a.currentTime+at+Math.random()*D,f=fl*Math.pow(fh/fl,Math.random()),d=.03+Math.random()*.08,os=a.createOscillator(),g=a.createGain();os.type='sine';os.frequency.setValueAtTime(f,t);os.frequency.exponentialRampToValueAtTime(f*(1.35+Math.random()*.6),t+d);g.gain.setValueAtTime(.0001,t);g.gain.linearRampToValueAtTime(v*(.35+.65*Math.random()),t+.005);g.gain.exponentialRampToValueAtTime(.0001,t+d);os.connect(g);g.connect(o);const rg=a.createGain();rg.gain.value=.35;g.connect(rg);rg.connect(r);os.start(t);os.stop(t+d+.02);}}
function sfx(k){const a=AC;if(!a||!S.snd)return;auA=/^(water|surge|deep)$/.test(k)?1:0;try{const R=Math.random;
 if(k==='groan'){/* casco sob tensão: rangido grave e longo, com o tom cedendo */steel(0,2.6+R()*1.8,5+R()*4,12+R()*10,55+R()*45,1,{q:20,lo:130,gl:.86});if(R()<.5)steel(.8+R(),1+R(),18,40,220+R()*150,.35,{q:30});lay({D:3.5,ty:'lowpass',f:60,v:.4,rv:.3});}
 else if(k==='creak'){/* chapas e rebites: rangidos curtos e mais agudos */const n=1+(R()*3|0);let tt=0;for(let i=0;i<n;i++){steel(tt,.5+R()*1.1,22+R()*20,45+R()*40,240+R()*320,.7,{q:34});tt+=.4+R()*1.2;}if(R()<.6)clank(R()*1.5,700+R()*600,.8);}
 else if(k==='water'){/* água entrando: jorro abafado e gorgolejo */lay({D:4,ty:'lowpass',f:420,f1:240,v:.26,a:.6,rv:.3});lay({D:3.5,f:900,q:.8,v:.08,a:.5});bubbles(.2,3.4,46,160,900,.07);}
 else if(k==='surge'){/* grandes volumes deslocados: ronco largo, borbulhar grave e espirros */lay({D:5.5,ty:'lowpass',f:320,f1:110,v:.6,a:.8,rv:.5});lay({D:4.5,f:1500,q:.6,v:.1,a:.6,rv:.3});bubbles(.3,4.8,90,90,600,.09);}
 else if(k==='flick'){/* chaves e relés dos quadros elétricos batendo enquanto a tensão oscila; arco curto e abafado */clank(0,1150+R()*300,.9,90);clank(.35+R()*.4,980+R()*250,.7,90);lay({at:.15+R()*.5,D:.09,f:2600,q:2,v:.05,a:.003});}
 else if(k==='lightsoff'){/* disjuntor principal cai; o zumbido dos dínamos perde rotação (camada contínua) */clank(0,620,1.5,60);clank(.05,930,.7,70);lay({D:1.6,ty:'lowpass',f:140,f1:40,v:.5,a:.02,rv:.5});}
 else if(k==='break'){/* ruptura: a tensão acelera até o rasgo, golpe grave, aço rasgando e partes cedendo em instantes irregulares */
  steel(0,2.6,4,60,62,1,{q:16,lo:150,lg:.8,gl:.8});steel(.6,2.2,15,90,180,.8,{q:22,gl:.75});
  lay({at:2.3,D:5,ty:'lowpass',f:110,f1:35,v:.7,a:.03,rv:.8});clank(2.3,140,1.6,40);clank(2.36,96,1.5,40);clank(2.5,230,1.2,50);
  lay({at:2.35,D:3,fc:(()=>{const c=rcv(36,0,1,.6);for(let i=0;i<36;i++)c[i]=(1500-1250*i/35)*(.8+.4*c[i]);return c;})(),q:1.3,gc:rcv(44,.04,.28,.9),rv:.6});
  for(let i=0;i<5;i++)steel(3+R()*5,1.5+R()*1.5,6,14,60+R()*80,.8,{q:20,lo:120,gl:.85});for(let i=0;i<9;i++)clank(2.6+R()*6,200+R()*900,.6+R()*.6,40+R()*40);
  bubbles(3,6,70,80,500,.05);}
 else if(k==='deep'){/* sob a água: ronco grave e bolhas subindo, tudo abafado */lay({D:5,ty:'lowpass',f:110,f1:45,v:.4,rv:.5});steel(.5,3,4,9,48,.8,{q:18,lo:90});bubbles(0,5,60,70,380,.08);}}catch(e){console.warn('som',e);}auA=0;}
/* sistemas elétricos: zumbido contínuo dos dínamos durante o naufrágio. Treme junto com as luzes, perde rotação e some no apagão */
const ELX={on:false};function lightK(t){return t<156.5?1:t<SPL?(.55+.2*Math.sin(t*37))*(t>157.45?(Math.sin(t*95)>0?1:.12):1):0;}
function elxStep(){const a=AC,want=!!a&&S.snd&&S.tab==='sink'&&sk.play&&sk.t>-1&&sk.t<SPL+1.2;
 if(want&&!ELX.on){try{const n=a.createBufferSource();n.buffer=crBuf(a,4.6);n.loop=true;const f1=a.createBiquadFilter();f1.type='bandpass';f1.frequency.value=100;f1.Q.value=7;const f2=a.createBiquadFilter();f2.type='bandpass';f2.frequency.value=200;f2.Q.value=11;const f3=a.createBiquadFilter();f3.type='bandpass';f3.frequency.value=1150;f3.Q.value=3;
  const g=a.createGain();g.gain.value=0;const g3=a.createGain();g3.gain.value=.12;n.connect(f1);n.connect(f2);n.connect(f3);f1.connect(g);f2.connect(g);f3.connect(g3);g3.connect(g);g.connect(out());n.start();Object.assign(ELX,{on:true,n:n,g:g,f:[f1,f2,f3]});}catch(e){}}
 if(!want&&ELX.on){const t=a.currentTime;ELX.on=false;try{ELX.g.gain.setTargetAtTime(0,t,.15);ELX.n.stop(t+.8);}catch(e){}}
 if(ELX.on){const t=sk.t,now=a.currentTime,run=t<SPL?1:Math.max(0,1-(t-SPL)/.7),lv=(t<SPL?lightK(t):run*run)*2.6;ELX.g.gain.setTargetAtTime(lv*Math.min(1,(t+1)/1),now,.03);const fk=t<SPL?1:Math.max(.25,run);ELX.f[0].frequency.setTargetAtTime(100*fk,now,.08);ELX.f[1].frequency.setTargetAtTime(200*fk,now,.08);ELX.f[2].frequency.setTargetAtTime(1150*fk,now,.08);}}
/* foguete de socorro: sopro da subida; no alto, estampido seco, corpo grave e eco, com chiado de estrelas caindo */
function rkLaunch(){if(!AC||!S.snd)return;try{lay({D:1.3,f:500,f1:2300,q:1.6,v:.07,a:.25});lay({D:.25,ty:'lowpass',f:160,v:.14,a:.01});}catch(e){console.warn('som',e);}}
function rkBoom(){if(!AC||!S.snd)return;try{const R=Math.random;lay({D:.16,ty:'lowpass',f:2600,f1:500,v:.4,a:.002,rv:.8});lay({D:1.5,ty:'lowpass',f:170,f1:45,v:.6,a:.006,rv:.8});lay({D:2.4,ty:'lowpass',f:320,f1:90,v:.1,a:.3,rv:.9});
 for(let i=0;i<22;i++){const tt=.15+R()*R()*1.9;lay({at:tt,D:.02+R()*.03,ty:'highpass',f:2500+R()*2500,v:.02+R()*.035,a:.002});}}catch(e){console.warn('som',e);}}
const SFX=[[20,'water'],[45,'groan'],[60,'groan'],[75,'water'],[100,'groan'],[118,'creak'],[125,'water'],[140,'groan'],[147,'creak'],[150,'surge'],[153.5,'groan'],[155,'creak'],[155.5,'surge'],[156.2,'groan'],[156.6,'flick'],[157,'groan'],[157.2,'creak'],[157.5,'flick'],[157.8,'lightsoff'],[157.1,'surge'],[157.5,'break'],[157.85,'surge'],[158.38,'surge'],[158.7,'creak'],[159.3,'groan'],[159.75,'surge'],[160.12,'groan'],[160.35,'surge'],[160.58,'surge'],[160.78,'water'],[161,'water'],[161.7,'deep'],[163.5,'deep'],[166,'deep']];
let crT=0,crB=null;function crBuf(a,D){if(crB)return crB;const b=a.createBuffer(1,a.sampleRate*D|0,a.sampleRate),d=b.getChannelData(0);let l=0;for(let i=0;i<d.length;i++){l=.6*l+.4*(Math.random()*2-1);d[i]=l*(.6+.4*Math.sin(i/a.sampleRate*37)*Math.sin(i/a.sampleRate*5.3));}crB=b;return b;}
/* colisão: cerca de 6 s de atrito contínuo - ronco grave do casco, raspagem de gelo contra aço que vagueia sem ritmo, gemidos das chapas e rebites cedendo em instantes aleatórios */
/* colisão: ~6 s de atrito - ronco do casco, gelo raspando chapas (rangido de ritmo irregular e alto), chapas gemendo e rebites estourando em instantes aleatórios */
function crashSnd(){const a=ac();if(!a||!S.snd||performance.now()-crT<6000)return;crT=performance.now();try{const R=Math.random,D=6;
 lay({D:D,ty:'lowpass',f:70,gc:rcv(60,.25,.5,.5),rv:.4});steel(0,D,35,70,120,.5,{q:10,lo:200,lg:.9,j:1});
 lay({D:D*.9,at:.3,fc:rcv(60,900,2600,.4),q:2.2,gc:rcv(80,0,.06,1),rv:.3});
 for(let i=0;i<4;i++)steel(.5+R()*(D-3),1.2+R()*1.5,5,12,60+R()*70,.5,{q:20,lo:120,gl:.85});for(let i=0;i<7;i++)clank(.6+R()*(D-2),500+R()*900,.35+R()*.35,50);}catch(e){console.warn('som',e);}}
/* teste de níveis (renderização silenciosa num contexto offline) */
window.__sndTest=async(k,D)=>{const A0=AC,M0=MG,R0=RV,B0=crB,U0=BUS,T0=crT,W0=AGUA;AGUA=null;const oc=new OfflineAudioContext(1,44100*(D||10),44100);AC=oc;MG=null;RV=null;crB=null;BUS=null;crT=0;const sn=S.snd;S.snd=true;
 try{if(typeof k==='function')k({steel:steel,clank:clank,lay:lay,bubbles:bubbles,groan:groan});else if(k==='crash')crashSnd();else if(k==='boom')rkBoom();else if(k==='launch')rkLaunch();else sfx(k);}finally{AC=A0;MG=M0;RV=R0;crB=B0;BUS=U0;crT=T0;AGUA=W0;S.snd=sn;}
 const b=await oc.startRendering(),d=b.getChannelData(0);let p=0,e=0;for(let i=0;i<d.length;i++){const v=Math.abs(d[i]);if(v>p)p=v;e+=v*v;}return[+p.toFixed(3),+Math.sqrt(e/d.length).toFixed(4)];};
/* hino do naufrágio (arquivo local), independente do som ambiente, com entrada e saída suaves */
const mus={a:null,on:false,tm:0,v:55,prev:55,mute:false};
function musGain(){return mus.mute?0:mus.v/100*.8;}
/* o iPhone não deixa a página mudar o volume de um <audio>: o hino passa por um ganho próprio, direto na saída, sem o filtro de debaixo d'água */
function musPoe(v){mus.lv=Math.max(0,Math.min(1,v));if(mus.g)mus.g.gain.value=mus.lv;else if(mus.a)mus.a.volume=mus.lv;}
function musFade(to,ms,done){const a=mus.a;if(!a)return;clearInterval(mus.tm);const v0=mus.lv||0,t0=performance.now();mus.tm=setInterval(()=>{const k=Math.min(1,(performance.now()-t0)/ms);musPoe(v0+(to-v0)*k);if(k>=1){clearInterval(mus.tm);if(done)done();}},40);}
function musUI(){const w=$('#musW');if(!w)return;w.classList.toggle('mut',mus.mute||mus.v<=0);w.style.setProperty('--m',mus.v/100);const m=$('#musMt');if(m){m.classList.toggle('on',mus.mute);m.title=mus.mute?'Reativar a música':'Silenciar a música';}$('#skM').title='Música: “Nearer, My God, to Thee” - '+(mus.mute||mus.v<=0?'silenciada':'volume '+mus.v+'%');$('#skM').classList.toggle('play',mus.on);const pp=$('#musPP');if(pp){ppSet(pp,mus.on);pp.title=mus.on?'Pausar a música':'Continuar a música';pp.classList.toggle('on',!mus.on);}}
function musPause(){if(!mus.on)return;mus.on=false;musUI();musFade(0,350,()=>{if(mus.a&&!mus.on)mus.a.pause();});}
function musStart(){if(audioAway||document.hidden)return;if(!mus.a){mus.a=new Audio('assets/audio/ship/nearer-my-god-to-thee.mp3');mus.a.addEventListener('ended',()=>{mus.on=false;musUI();});}if(!mus.g&&ac())try{const g=AC.createGain();g.gain.value=0;AC.createMediaElementSource(mus.a).connect(g);g.connect(AC.destination);mus.a.volume=1;mus.g=g;}catch(_){}if(mus.on)return;musPoe(0);const p=mus.a.play();if(p&&p.catch)p.catch(()=>{mus.on=false;musUI();});mus.on=true;musFade(musGain(),1500);musUI();}
function musStop(){$('#musW')&&$('#musW').classList.remove('open');if(!mus.on)return;mus.on=false;musUI();musFade(0,1200,()=>{if(mus.a)mus.a.pause();});}
function musVol(v){mus.v=Math.max(0,Math.min(100,Math.round(v)));if(mus.v>0){mus.mute=false;mus.prev=mus.v;}if(mus.on)musFade(musGain(),150);musUI();}
function musBind(){const w=$('#musW'),tr=$('#musS');let did=null;
 $('#skM').addEventListener('click',e=>{e.stopPropagation();w.classList.toggle('open');if(w.classList.contains('open'))musStart();});
 const mv=e=>{const r=tr.getBoundingClientRect();musVol((e.clientX-r.left-9)/(r.width-18)*100);};
 tr.addEventListener('pointerdown',e=>{e.preventDefault();e.stopPropagation();did=e.pointerId;try{tr.setPointerCapture(did);}catch(_){}mv(e);});tr.addEventListener('pointermove',e=>{if(e.pointerId===did)mv(e);});['pointerup','pointercancel','lostpointercapture'].forEach(v=>tr.addEventListener(v,e=>{if(e.pointerId===did)did=null;}));
 tr.addEventListener('keydown',e=>{const d={ArrowUp:5,ArrowRight:5,ArrowDown:-5,ArrowLeft:-5}[e.key];if(d){musVol(mus.v+d);e.preventDefault();}});
 $('#musMt').addEventListener('click',e=>{e.stopPropagation();if(did!==null)return;if(mus.mute||mus.v<=0){mus.mute=false;if(mus.v<=0)mus.v=mus.prev||55;}else mus.mute=true;if(mus.on)musFade(musGain(),250);else musStart();musUI();});
 $('#musPP').addEventListener('click',e=>{e.stopPropagation();if(mus.on)musPause();else musStart();});
 w.addEventListener('pointerdown',e=>e.stopPropagation());musUI();}
window.addEventListener('pointerdown',()=>{const w=$('#musW');if(w)w.classList.remove('open');});
/* ================= SIMULAÇÃO E ANIMAÇÃO ================= */
/* casa dos oficiais (comandante, corredor e estação Marconi): fica no modelo do navio, mas é interior; o sol não atravessa a antepara */
let _ofK=0,_nbK=0;/* passadiço e casa do leme: à noite ficavam às escuras, para a vista dos oficiais se acostumar ao mar */const nbIn=()=>{const p=F.p;return !S.visit&&S.walk==='ponte'&&p.y>29&&p.y<31.9&&p.x>68.2&&p.x<76&&(Math.abs(p.z)<3.35||p.x>71.4)?1:0;};const ofIn=()=>{const p=F.p;if(S.visit||S.walk!=='ponte'||p.y<29||p.y>31.7||p.x<41.4||p.x>71.4)return 0;const z=p.z;if(p.x<64.4)return z>-5.4&&z<-3.4||p.x<50&&z>-3.45&&z<-.4||p.x>56.4&&z>2.65&&z<6.85?1:0;return p.x<68.97&&Math.abs(z)>3.35&&Math.abs(z)<6.9||p.x>64.7&&p.x<68.1&&z>-1.55&&z<2.45?.9:p.x>68.2&&Math.abs(z)<3.35?.45:0;};
/* salas com janela ou claraboia para fora: de dia entra também a luz do céu; à noite sobram só as lâmpadas */
const LZ_DIA=/^(lounge|leitura|fumar|cafe|restaurante|palmB?|escadaria|escRe|escada2|biblioteca|fumar2|geral3|fumar3|suite|suiteq1|suiteq2|cabines_1|oficial|jantar|jantar_1|jantar_2|ginasio)$/,cHemD=new T.Color(0xfff3e2);
/* passagem do dia para a noite: um só relógio (S.nf, 0 a 1) para céu, sol, mar, sombras, janelas, portas, porões e lâmpadas. Começa e termina devagar, em cerca de 3,4 s */
let _ntK=0,_ntV=0;function noitePasso(dt){const a=S.night?1:0;if(Math.abs(S.nf-_ntV)>.002)_ntK=S.nf;if(_ntK!==a)_ntK=a>_ntK?Math.min(1,_ntK+Math.min(dt,.1)/3.4):Math.max(0,_ntK-Math.min(dt,.1)/3.4);S.nf=_ntV=_ntK*_ntK*(3-2*_ntK);}
function lightApply(nf){const _du=duLuz();if(_du)nf=Math.max(nf,_du);if(typeof lvzSala==='function')lvzSala(nf);lzStep(nf);const inS=!!S.visit,bp=S.bp;const dia=inS&&LZ_DIA.test(S.visit)?1-nf:0;RMB.b[3]=inS&&!bp?1:Math.max(_ofK,CMD.dim||0);if(!inS)RMB.b[2]=0;{const k=ofIn();_ofK+=(k-_ofK)*.08;if(_ofK<.004)_ofK=0;if(CMD.win){CMD.win.on.value=k>0?1:0;if(k>0)CMD.win.inv.value.copy(root.matrixWorld).invert();}}/* dentro do navio quem ilumina são as luminárias: luz geral baixa, com o chão mais escuro que o forro */hemi.groundColor.setHex(inS?0x4a3420:0x2a3440);hemi.intensity=inS?(S.visit==='escadaria'?.27:/^(cabines_3|jantar_3|geral3|fumar3|aberto3|travE|travF)$/.test(S.visit)?.35:.25)*(1-.2*nf)+.07*dia:.95+(.3-.95)*nf;sun.intensity=inS?.035+.055*dia:1+(.14-1)*nf;fillL.intensity=inS?.03+.03*dia:.35+(.16-.35)*nf;if(_ofK){const m=(l,v)=>{if(l.intensity>v)l.intensity+=(v-l.intensity)*_ofK;};m(hemi,.42);m(sun,.12);m(fillL,.1);}_nbK+=(nbIn()*nf-_nbK)*.05;if(_nbK<.004)_nbK=0;if(_du){hemi.intensity*=1-.4*_du;sun.intensity*=1-.5*_du;fillL.intensity*=1-.4*_du;}if(_nbK){hemi.intensity*=1-.45*_nbK;fillL.intensity*=1-.35*_nbK;}if(!nuwOn&&S.tab!=='sink'){if(inS)hemi.color.copy(cHemI).lerp(cHemD,dia*.6);else{hemi.color.copy(cHem);if(_ofK)hemi.color.lerp(cHemI,_ofK*.8);}};seaMat.uniforms.uN.value=sky.material.uniforms.uN.value=nf;
 stars.material.uniforms.uO.value=nf;stars.visible=nf>.03&&!bp&&!inS&&sea.visible;const k=S.dark?0:nf;if(LVZ.g)lvzStep(k);emMats.forEach(mm=>{mm.emissiveIntensity=k;});glowM.forEach(m=>{m.userData.real.emissiveIntensity=k*.8;});
 if(GLX.deckL)GLX.deckL.forEach(l=>l.intensity=k*.9*(l.position.x>50?1-.93*_nbK:1));if(GLX.nav)GLX.nav.forEach(m=>m.emissiveIntensity=.06+1.5*k);if(GLX.navS){GLX.navS.forEach(sp=>{sp.material.opacity=.3*k;sp.visible=k>.02&&!S.bp;});GLX.navL.forEach(l=>l.intensity=.25*k);}}
const sunW=V(160,220,180).normalize(),tq=new T.Vector3();
const colA=new T.Color(0x7a1c00),colB=new T.Color(0xffb040),tmpC=new T.Color();let hudT=0;
function animate(dt,time){const run=S.run;
 /* a noite cai aos poucos ao entrar no naufrágio */if(S.tab==='sink'&&sk.nk<1){sk.nk=Math.min(1,sk.nk+dt/1.8);if(sk.play||sk.nk<1||!sk.nd){sk.nd=sk.nk>=1;sinkApply();}}
 bergFadeStep(dt);
 if(S.tab!=='sink'){noitePasso(dt);lightApply(S.nf);if(S.gavea)bergNoite();CG.uN.value=S.nf;}
 const navOn=S.tab!=='sink'&&S.tab!=='flood';
 /* A linha d'água é fixa no mundo; manobras, cabos e restaurações não podem baixar o plano do mar. O calado muda apenas pela pose do casco. */
 if(S.tab!=='sink')sea.position.set(0,WL,0);
 if(run&&navOn){const v=sim.kn*.5144;nav.rate+=((nav.rud/35)*.012*Math.min(1,Math.abs(v)/6)*Math.sign(v)-nav.rate)*Math.min(1,dt*.5);nav.h+=nav.rate*dt;seaMat.uniforms.uK.value=Math.abs(v)>.6?nav.rate/v:0;}
 if(KELVIN.dialog?.open)kelvinRead();
 if(navOn){root.rotation.order='YXZ';root.rotation.y=-nav.h;root.rotation.x+=(-nav.rate*3.2-root.rotation.x)*Math.min(1,dt*1.2);root.rotation.z*=Math.max(0,1-dt*3);if(Math.abs(root.rotation.z)<1e-4)root.rotation.z=0;root.position.y*=Math.max(0,1-dt*3);if(Math.abs(root.position.y)<1e-3)root.position.y=0;root.position.x=0;root.position.z=0;if(rudder)rudder.rotation.y+=(nav.rud*PI/180-rudder.rotation.y)*Math.min(1,dt*1.4);}else if(S.tab==='flood'){root.rotation.y=0;root.rotation.x=0;root.rotation.z=0;root.position.y=0;root._rol=0;}sea.rotation.y=navOn?-nav.h:(S.tab==='sink'&&sk.bow&&sk.t<161.5?(sk.bow.ry||0):0);
 if(GLX.wheel)GLX.wheel.rotation.x+=(nav.rud/35*PI*1.5-GLX.wheel.rotation.x)*Math.min(1,dt*2.2);if(GLX.wheel2&&GLX.wheel)GLX.wheel2.rotation.x=GLX.wheel.rotation.x;
 if(GLX.telH){const ta=-(tel.ord-4)*.36;GLX.telH.forEach(g=>{g.rotation.z+=(ta-g.rotation.z)*Math.min(1,dt*5);});}
 if(fx.bell>0)fx.bell=Math.max(0,fx.bell-dt*.5);bellStep(dt);cmdStep(dt);if(typeof accStep==='function')accStep(dt);if(typeof fnvStep==='function')fnvStep();spirStep(dt);tightStep();instrStep(dt);volStep();gateStep(dt);embStep(dt,time);folkStep(dt);qtStep(dt);maqStep(dt);dvtStep(dt);tqStep(dt);ngStep(dt);
 if(GLX.wb){const on=fx.wh>0;if(on)fx.wh=Math.max(0,fx.wh-dt);if(GLX.wb){const h=Math.min(dt,.033);GLX.wb.forEach(W=>{const tg=(on||WB.hold||(W.auto&&S.wbAuto))?-2.15:-.7;W.v+=((tg-W.a)*160-W.v*17)*h;W.a+=W.v*h;W.lv.rotation.z=W.a;});
  if(WB.hold&&performance.now()-WB.t0>3300){WB.t0=performance.now();if(!hornOnce()&&!wh)whStart();}
  if(S.wbAuto&&S.tab!=='sink'){WB.ac+=dt;if(WB.ac>=60){WB.ac=0;wbBlast();}}}GLX.puff.forEach((sp,i)=>{const u=sp.userData;if(u.l<1)u.l+=dt/u.d;if(u.l>=1){if(on&&fx.wh>.25&&Math.random()<dt*22){u.l=0;u.d=1+Math.random()*.9;sp.position.set((u.f?FX[1]:FX[0])+1.45,45.3,(Math.random()-.5)*.25);u.v.set(2.2+Math.random()*3.2,9+Math.random()*5.5,(Math.random()-.5)*2.6);sp.material.rotation=Math.random()*6.283;}else{sp.visible=false;return;}}const q=u.l;sp.visible=!S.bp;u.v.x-=dt*(3+sim.kn*.5);u.v.y*=Math.exp(-dt*1.7);u.v.z*=Math.exp(-dt*.7);sp.position.addScaledVector(u.v,dt);const s=.45+6.8*Math.pow(q,.72);sp.scale.set(s*.82,s,1);sp.material.opacity=.9*Math.min(1,q*12)*Math.pow(1-q,1.5);});}
 if(run){teleStep(dt);const tg=ORD_RPM[tel.ack];sim.rpm+=(tg-sim.rpm)*Math.min(1,dt*(tg*sim.rpm<0?.15:.25));const tt=tel.ack>=7?165*Math.max(0,sim.rpm)/75:0;sim.trpm+=(tt-sim.trpm)*Math.min(1,dt*.25);
  const kt=sim.rpm>=0?sim.rpm/75*(18.5+3.5*Math.min(1,sim.trpm/165)):sim.rpm/60*6,ra=(kt*sim.kn<0&&Math.abs(sim.kn)>.2)?.022:Math.abs(kt)<Math.abs(sim.kn)?.03:kt<0?.016:.026;sim.kn+=(kt-sim.kn)*Math.min(1,dt*ra);if(ANC.u>.3)sim.kn*=Math.exp(-dt*.55*Math.min(1,(ANC.u-.3)*2.5));sim.burn+=((.18+.82*Math.abs(tg)/75)-sim.burn)*Math.min(1,dt*.3);
  sim.ang+=sim.rpm/60*2*PI*dt;sim.tang+=sim.trpm/60*2*PI*dt;sim.sph+=dt*(.12+.2*sim.burn);}
 engines.forEach(e=>e.pose(e.s*sim.ang));
 spin[0].o.rotation.x=-sim.ang;spin[1].o.rotation.x=sim.ang;spin[2].o.rotation.x=sim.tang;props.forEach(p=>{p.o.rotation.x=p.k>1.5?sim.tang:p.s*sim.ang;});rotor.rotation.x=sim.tang;
 if(run)dynos.forEach((d,i)=>d.rotation.x+=dt*(26+i));
 tmpC.copy(colA).lerp(colB,Math.min(1,sim.burn));fireMesh.forEach(m=>{const r=m.userData.real;r.emissive.copy(tmpC);r.emissiveIntensity=(.3+1.6*sim.burn)*(.86+.14*Math.sin(time*9));});
 const flk=.82+.18*Math.sin(time*11)*Math.sin(time*7.3);fireL.forEach(l=>l.intensity=1.6*sim.burn*flk);
 rigStep();fireWalk();
 const exOK=S.ex<.02&&!S.visit,fa=Math.abs(sim.rpm)/75;
 fLive.o.visible=fExp.o.visible=fLp.o.visible=fFlue.o.visible=exOK&&!S.closed&&S.mode!=='conveses'&&S.tab!=='sink'&&S.walk!=='caldeiras';
 if(run&&exOK){fLive.step(dt*(1+12*fa));fExp.step(dt*(.6+7*fa));fLp.step(dt*(.5+8*fa));fFlue.step(dt*(1+7*sim.burn));}
 const hz=-(tel.ord-4)*.5;{const u=telM.userData,q=Math.min(1,dt*5),ae=-(tel.eng-4)*u.k,ao=-(tel.ord-4)*u.k;u.hs.forEach(h=>{h.rotation.z+=(ae-h.rotation.z)*q;});u.ns.forEach(h=>{h.rotation.z+=(ao-h.rotation.z)*q;});}
 const ps=SETS.ponte.g;if(ps&&ps.visible){ps.userData.handles.forEach(h=>h.rotation.z=hz);}
 radioStep(dt);
 {const u=seaMat.uniforms;if(run){u.uT.value+=dt;u.uX.value+=u.uV.value*dt;}wakeStep(run?dt:0,u);u.uV.value=S.tab==='sink'?(sk.t<12?sim.kn*.5144:0):sim.kn*.5144;u.uR.value=sim.rpm;u.uRc.value=sim.trpm;sea.updateMatrixWorld(true);u.uCam.value.copy(sea.worldToLocal(tq.copy(cam.position)));u.uCam.value.y+=WL;u.uSun.value.copy(sunW).applyAxisAngle(V(0,1,0),-sea.rotation.y);}
 const smOn=!S.bp&&exOK&&S.mode!=='conveses'&&S.tab!=='flood'&&S.tab!=='sink';
 {const tw=-1.6-sim.kn*.55;sim.smX=(sim.smX===undefined?tw:sim.smX+(tw-sim.smX)*Math.min(1,dt*.3));}
 const _smv=new T.Vector3();smoke.forEach(sp=>{const u=sp.userData;if(run)u.life+=dt/6;if(u.life>=1){u.life=0;const f=funnelTops[u.f];sp.position.set(f.x+Math.random(),f.y+.5+Math.random(),(Math.random()-.5)*2);u.v.set(-Math.random(),3.6+Math.random(),(Math.random()-.5));u.on=Math.random()<.15+sim.burn;sp.material.color.setScalar(.26+Math.random()*.2);sp.material.rotation=Math.random()*6.28;u.rs=(Math.random()-.5)*.25;}
  if(run){sp.position.addScaledVector(u.v,dt);sp.position.x+=sim.smX*dt;}const k=u.life;sp.scale.setScalar(2.4+24*Math.pow(k,.75));if(run)sp.material.rotation+=(u.rs||0)*dt;sp.material.opacity=u.on?.42*Math.sin(PI*k)*Math.min(1,.2+sim.burn)*(1-.8*S.nf):0;sp.visible=smOn&&(!S.cut||clip.distanceToPoint(root.localToWorld(_smv.copy(funnelTops[u.f])))>=0);});
 if(Math.abs(S.exT-S.ex)>.001){S.ex+=(S.exT-S.ex)*Math.min(1,dt*3.2);if(Math.abs(S.exT-S.ex)<.002){S.ex=S.exT;if(S.ex===0)setTimeout(applyLook,0);}items.forEach(it=>{it.o.position.copy(it.base).addScaledVector(it.ex,S.ex);});grid.position.y=-2-36*S.ex;exFrag();}
 if(S.cut)clipSet();pzVeus(dt);if(S.fp){pzQuadro();fpMove(dt);}if(navG)navG.visible=S.walk==='ponte'&&S.fp;floodStep(dt);rkStep(dt);sbPasso();if(flagU){/* debaixo d'água o pano não tremula: para de vez, só com a dobra de repouso */const uw=S.tab==='sink'&&sk.t>=161.5;flagU.uA.value=uw?.45:1;if(!uw)flagU.uT.value=time;}

 if(scene.fog===uwF)uwF.density=(.42+.3*Math.max(0,uwD))/Math.max(110,cam.position.distanceTo(C.t));elxStep();if(S.tab==='sink'&&sk.play){const t=sk.t;sk.t=Math.min(176,t+dt*skRate(t));if(t<-.62&&sk.t>=-.62)bell3();if(t<COL_HIT&&sk.t>=COL_HIT)crashSnd();if(t<COL_HIT+.07&&sk.t>=COL_HIT+.07)wtdToggle(true);RK.T.forEach(q=>{if(t<q&&sk.t>=q)rocket();});SFX.forEach(q=>{if(t<q[0]&&sk.t>=q[0])sfx(q[1]);});if(sk.t>=176)sk.play=false;sinkApply();}

 hudT+=dt;if(hudT>.15){hudT=0;ambStep();$('#hO').textContent=ORDERS[tel.ack].replace(' Ahead',' ▲').replace(' Astern',' ▼');$('#hR').textContent=Math.round(sim.rpm);$('#hK').textContent=nf(Math.abs(sim.kn),1);$('#hKm').textContent=nf(Math.abs(sim.kn)*1.852,1);
  if(S.tab==='tele'){const e=(id,v)=>{const x=document.getElementById(id);if(x)x.textContent=v;};e('kA',Math.round(sim.rpm));e('kT',Math.round(sim.trpm));e('kK',nf(Math.abs(sim.kn),1));e('kKm',nf(Math.abs(sim.kn)*1.852,1));e('kH',fullDegrees(shipHeading()));}}}

/* ================= LAÇO ================= */
/* deslocamento suave da vista (painel lateral no computador, painel de baixo no celular) */
const VO={x:0,y:0,tx:0,ty:0,snap:true};
function voApply(){const w=window.innerWidth,h=window.innerHeight;if(Math.abs(VO.x)<.5&&Math.abs(VO.y)<.5)cam.clearViewOffset();else cam.setViewOffset(w,h,VO.x,VO.y,w,h);}
function voStep(dt){if(VO.x===VO.tx&&VO.y===VO.ty)return;const k=1-Math.exp(-Math.min(dt,.1)/.12);VO.x+=(VO.tx-VO.x)*k;VO.y+=(VO.ty-VO.y)*k;if(Math.abs(VO.tx-VO.x)<.5&&Math.abs(VO.ty-VO.y)<.5){VO.x=VO.tx;VO.y=VO.ty;}voApply();}
/* página aberta em segundo plano: a janela pode informar tamanho zero; a proporção da câmera seria 0/0 e nada mais seria desenhado */
/* esteira com memória: 129 amostras de 12 m, da popa para trás. Guardam a velocidade do navio ao passar por ali e se apagam com o tempo, então a esteira cresce ao arrancar, encurta ao reduzir e se desfaz depois de parar */
const WAK={a:new Float32Array(129),f:0,ok:false,d:new Uint8Array(516),tx:null};
function wakeStep(dt,u){const N=129,v=Math.max(0,u.uV.value),I=Math.min(1,Math.abs(sim.rpm)/75)*.45+.55*Math.min(1,v*v/120),tau=75;if(!WAK.tx){WAK.tx=new T.DataTexture(WAK.d,N,1,T.RGBAFormat);WAK.tx.magFilter=WAK.tx.minFilter=T.LinearFilter;u.uWk.value=WAK.tx;}
 if(!WAK.ok||S.tab==='sink'){WAK.f=0;const V=Math.max(v,.1);for(let i=0;i<N;i++)WAK.a[i]=v>.2?I*Math.exp(-i*12/V/tau):0;WAK.ok=v>.2&&S.tab!=='sink';}
 else if(dt>0){const k=Math.exp(-dt/tau);for(let i=0;i<N;i++)WAK.a[i]*=k;WAK.f+=v*dt/12;let n=Math.floor(WAK.f);WAK.f-=n;n=Math.min(n,N);if(n){WAK.a.copyWithin(n,0,N-n);WAK.a.fill(I,0,n);}WAK.a[0]=v>.2||sim.rpm>3?I:WAK.a[0];}
 const f=WAK.f;for(let i=0;i<N;i++){const a=WAK.a[Math.max(0,i-1)]*f+WAK.a[i]*(1-f);WAK.d[i*4]=WAK.d[i*4+1]=WAK.d[i*4+2]=Math.round(255*Math.min(1,a));WAK.d[i*4+3]=255;}WAK.tx.needsUpdate=true;}
function resize(){const w=window.innerWidth,h=window.innerHeight;if(!w||!h){S.semT=1;clearTimeout(resize.t);resize.t=setTimeout(resize,300);return;}if(S.semT){S.semT=0;cam.aspect=w/h;if(!S.fp&&!S.visit&&!S.walk)C.r=Math.max(185,rFor(105));}if(!document.body.classList.contains('v360')&&S.fp&&!S.pianoLock&&!S.strLock&&!S.gavea&&w&&h){cam.aspect=w/h;F.fovT=fpFov(S.visit?'in':'deck');}R.setSize(w,h,false);cam.aspect=w/h;if(S.pvOk&&V360.on)v360Resize(w,h);if(S.pianoLock)pianoCam();if(S.strLock&&STR.view)strResize();const bh=$('#bottom').offsetHeight;sheet.style.bottom=(w>=900?bh+12:bh)+'px';
 /* deslocamento da vista quando o painel abre: só define o alvo; voStep leva a câmera até lá aos poucos */
 if(!S.zen&&S.tab&&sheet.classList.contains('show')&&!S.fp){const r=sheet.getBoundingClientRect();if(r.width<w*.7){VO.tx=r.width/2;VO.ty=0;}else{VO.tx=0;VO.ty=Math.min(r.height,h*.5)/2;}}else{VO.tx=0;VO.ty=0;}
 if(trkLocked())musicFrame();
 if(S.fp||VO.snap){VO.x=VO.tx;VO.y=VO.ty;VO.snap=false;}voApply();
 cam.updateProjectionMatrix();}
window.addEventListener('resize',resize);
/* bolhas das hélices, do costado e do leme: ver m6z_submersa.js */
function propStep(dt,k){if(CMD.agua)CMD.agua(dt,k);}
/* câmera abaixo da superfície na navegação: névoa azul, luz atenuada com a profundidade e micropartículas */
const fogN=new T.FogExp2(0x0b3a55,.004),cUd=new T.Color(0x0d4a66),cUn=new T.Color(0x04131f),cHem=new T.Color(0xd6e6ff),cHemI=new T.Color(0xffd3a0),cHemU=new T.Color(0x4f9cc4);let nuw=0,nuwOn=false;
const _bw=new T.Vector3();
function fxStep(dt,time){if(S.tab!=='sink')ancStep(dt);stars.position.copy(cam.position);sky.material.uniforms.uT.value=time;const U=seaMat.uniforms;
 if(SHD.on&&S.tab!=='sink'&&!S.visit){const d=1-S.nf;hemi.intensity*=1-.32*d;sun.intensity*=1+.34*d;}
 if(S.tab!=='sink'){const can=sea.visible&&!S.visit&&!S.fp&&!S.bp,dp=WL-.25-cam.position.y;nuw=can?Math.max(0,Math.min(1,dp/2.4)):0;
  if(nuw>0){const dk=Math.min(1,Math.max(0,dp)/45);fogN.color.copy(cUd).lerp(cUn,Math.min(1,S.nf*.9+dk*.45));fogN.density=.0046*nuw;scene.fog=fogN;sky.visible=false;stars.visible=false;$('#app').style.background='#'+fogN.color.getHexString();U.uUW.value=1;U.uFog.value.copy(fogN.color);
   hemi.color.copy(cHem).lerp(cHemU,nuw);hemi.intensity*=1-.22*nuw-.3*dk;sun.intensity*=1-.5*nuw-.25*dk;fillL.intensity*=1-.4*nuw;
   const ry=root.rotation.y,v=sim.kn*.5144;snow.visible=true;dustStep(dt,-v*Math.cos(ry)+.25*Math.sin(time*.23),.12*Math.sin(time*.31),v*Math.sin(ry)+.2*Math.cos(time*.19),-1e5,WL-.7,nuw);nuwOn=true;}
  else if(nuwOn){nuwOn=false;scene.fog=fog0;sky.visible=sea.visible;$('#app').style.background='';U.uUW.value=0;hemi.color.copy(cHem);snow.visible=false;}
  propStep(dt,S.bp||S.visit||S.fp||S.ex>.02||S.cut||S.ghost?0:nuw);
  U.uBA.value=0;if(berg.visible){berg.scale.setScalar(45);const ry=sea.rotation.y,c=Math.cos(ry),s=Math.sin(ry),X=berg.position.x,Z=berg.position.z;berg.rotation.y=ry;U.uB.value.set(X*c-Z*s,X*s+Z*c,45,S.gavea?berg.material.opacity:1);}else U.uB.value.w=0;BU.uHn.value=0;}
 else{propStep(0,0);}
 if(SHD.want&&SHD.on&&!SHD.force&&SHD.n<170){SHD.n++;if(SHD.n>50)SHD.acc+=dt;if(SHD.n===170&&SHD.acc/120>(SHD.mob?.07:.045)){SHD.off=true;shdSet();}}}
/* O oceano existente aparece por baixo da superfície; névoa e luz acompanham a
   profundidade real da câmera. A última parte não depende de uma camada DOM. */
function skWaterView(dt,time){
 const t=sk.t,deep=t>=161.5,dp=WL-cam.position.y,sub=smo(dp,0,4),blend=deep?smo(t,161.5,SK_DIVE_END):0,d=deep?Math.max(0,Math.min(1,(t-161.5)/9.5)):0;
 const U=seaMat.uniforms,dist=Math.max(110,cam.position.distanceTo(C.t)),wet=Math.max(sub,blend);
 sea.visible=!deep||t<SK_DIVE_END&&dp<90;sky.visible=sea.visible&&dp<=.25;stars.visible=sky.visible;stars.position.copy(cam.position);
 U.uUW.value=dp>.25?1:0;
 if(wet>.0001){
  // Same FogExp2 type throughout. Near the camera dive use a long enough range
  // to keep the two sections visible, instead of opaque water filling the screen.
  const f=deep?uwF:fogN,near=t>=SK_DIVE_START?Math.min(.0042,.52/dist):.0042,far=(.42+.3*d)/dist;
  f.color.copy(cUd).lerp(cUn,Math.min(1,.78+Math.max(0,Math.min(1,dp/45))*.22));
  cT.copy(cA).lerp(cB,Math.min(1,d*1.15));f.color.lerp(cT,blend);
  f.density=wet*(near+(far-near)*blend);scene.fog=f;/* a cor da água vai na própria tela 3D: trocar o fundo da página a cada quadro fazia o navegador repintar todos os painéis e a descida andava aos trancos */R.setClearColor(f.color,1);U.uFog.value.copy(f.color);
  hemi.color.copy(cHem).lerp(cHemU,sub*(1-blend)).lerp(hA,blend).lerp(hB,d*blend);
  hemi.intensity=(.24*(1+.7*sub)*(1-.3*Math.min(1,Math.max(0,dp/45))))*(1-blend)+(.36-.10*d)*blend;
  sun.intensity=.1*(1-.5*sub)*(1-blend)+(.12-.07*d)*blend;
  snow.visible=true;dustStep(dt,.2*Math.sin(time*.23),.08*Math.sin(time*.31)-.35*blend,.16*Math.cos(time*.19),deep?BED+1:-1e5,WL-.7,wet);nuwOn=true;
 }else{scene.fog=fog0;R.setClearColor(0x000000,0);hemi.color.copy(cHem);hemi.intensity=.24;sun.intensity=.1;snow.visible=false;nuwOn=false;}
 nuw=wet;
}
/* sombras projetadas pelo sol (computador; no celular ficam desligadas) */
const SHD={want:true,mob:!!(window.matchMedia&&matchMedia('(pointer:coarse)').matches),force:/shadow=1/.test(location.search),off:false,n:0,acc:0};if(SHD.force)SHD.want=true;if(/shadow=0/.test(location.search))SHD.want=false;
if(SHD.want){R.shadowMap.enabled=true;R.shadowMap.type=SHD.mob?T.PCFShadowMap:T.PCFSoftShadowMap;sun.shadow.mapSize.set(Math.min(SHD.mob?2048:4096,R.capabilities.maxTextureSize),SHD.mob?1024:2048);const sc=sun.shadow.camera;sc.left=-142;sc.right=142;sc.top=96;sc.bottom=-96;sc.near=40;sc.far=640;sc.updateProjectionMatrix();sun.shadow.bias=-.0005;sun.shadow.normalBias=.28;
 meshes.forEach(m=>{if(m.userData.keep||m.userData.fire||m.userData.glow)return;m.castShadow=true;m.receiveShadow=true;});}
/* a luz do sol guarda sempre o seu mapa de sombra: ligar e desligar castShadow recompilava todos os materiais a cada entrada e saída de sala.
   O que muda é só se as peças do navio recebem a sombra */
function shdSet(){if(SHD.want&&GL&&!sun.castShadow)sun.castShadow=true;const on=!!(SHD.want&&!SHD.off&&GL&&!S.bp&&!S.ghost&&!S.cut&&S.mode!=='conveses'&&S.tab!=='sink'&&!S.visit&&!S.walk);if(on)R.shadowMap.needsUpdate=true;if(SHD.on===on)return;SHD.on=on;/* vale também para o que só recebe sombra (tintas, chapas, guindastes, portas): no naufrágio o mapa de sombra fica parado e essas peças piscavam entre claro e escuro */root.traverse(m=>{if(!m.isMesh)return;const u=m.userData;if(u._rs===undefined)u._rs=m.castShadow||m.receiveShadow;if(u._rs)m.receiveShadow=on;});}
/* DESEMPENHO. Sombra do sol: o mapa só é refeito quando algo muda (rumo, balanço, sol, modo) ou a cada 4 s, em vez de redesenhar o navio inteiro a cada quadro. */
const PERF={k:'',t:0,mt:0,cull:[],n:0,acc:0,r:{},base:R.getPixelRatio(),cx:'',cool:0};R.shadowMap.autoUpdate=false;
function shdKey(now){if(!SHD.on){PERF.k='';return;}const q=(v,s)=>Math.round(v*s),r=root.rotation,p=root.position,k=[q(r.x,250),q(r.y,400),q(r.z,250),q(p.x,2),q(p.y,4),q(p.z,2),q(sun.position.x,.5),q(sun.position.y,.5),q(sun.position.z,.5),q(S.ex,60),S.mode,S.bp,S.cut,S.gavea].join();if(k!==PERF.k||now-PERF.t>4000){PERF.k=k;PERF.t=now;R.shadowMap.needsUpdate=true;}}
/* Miudezas: peça que ocuparia menos de 2 pixels não é desenhada; com o navio fechado e visto de fora, o recheio da ponte e da sala Marconi (mais de mil peças atrás das
   paredes) só entra quando a câmera chega perto. Usa a camada, sem mexer na visibilidade de ninguém. */
const _pfC=new T.Vector3(),PF_IN=/^(interiorComando|transmissor|receptor|telegrafoP|timao|chaveMorse|fones|cadeiras|lampadaMorse|cartas)$/;
function miudo(now){if(now-PERF.mt<260)return;PERF.mt=now;/* no naufrágio também: a câmera fica longe e o navio inteiro, até o parafuso de um ponto, era desenhado a cada quadro. No fundo do mar as metades estão distantes uma da outra e a medida não vale */const off=S.visit||(S.tab==='sink'&&sk.t>=161.4)||S.bp,H=R.domElement.height,f=H/(2*Math.tan(cam.fov*PI/360)),out=S.closed&&!S.fp&&!S.gavea,/* a pé, do lado de fora e com as portas fechadas: o recheio atrás das paredes da casa dos oficiais e do ginásio também espera */fo=S.walk==='ponte'&&S.fp&&!S.visit&&!S.gavea&&NAV.d&&!NAV_ROOMS.some(r=>F.p.y>27.4&&F.p.x>r[0]-.6&&F.p.x<r[1]+.6&&F.p.z>r[2]-.6&&F.p.z<r[3]+.6)&&!CMD.doors.some(d=>d.h&&Math.abs(d.a)>.02&&d.c.y>27),c=cam.position,pr=R.getPixelRatio(),mn=(SHD.mob?2.2:1.6)*Math.min(1.5,pr);
 for(const m of meshes){if(m.isInstancedMesh||m.userData.keep)continue;let u=1;if(!off){const g=m.geometry;if(!g.boundingSphere)g.computeBoundingSphere();const b=g.boundingSphere;if(b&&b.radius>=0){_pfC.copy(b.center).applyMatrix4(m.matrixWorld);const d=_pfC.distanceTo(c),px=2*b.radius*m.matrixWorld.getMaxScaleOnAxis()*f/Math.max(.01,d);if(px<mn||(m.userData.longe&&(d-b.radius)*1.73205*Math.tan(cam.fov*PI/360)>m.userData.longe)||(out&&d>26&&PF_IN.test(m.userData.pid)))u=0;else if(fo&&d>1.5&&(m.userData.pid==='interiorComando'||PF_IN.test(m.userData.pid))){root.worldToLocal(_pfC);if(_pfC.x<66&&_pfC.x>17&&_pfC.y>28.2&&_pfC.y<33&&Math.abs(_pfC.z)<8.2)u=0;}}}
  if(u!==(m.userData._mi===0?0:1)){m.userData._mi=u;m.layers.mask=u?1:0;}}}
/* Resolução: se os quadros demoram, a imagem perde um pouco de definição até o movimento voltar a ser fluido. Cada tipo de lugar guarda a sua. */
function resAdapt(rdt){const cx=S.visit?'sala':S.walk?'passeio':S.tab==='sink'?'fundo':'navio';if(cx!==PERF.cx){PERF.cx=cx;PERF.n=-14;PERF.acc=0;const v=PERF.r[cx]||(SHD.mob&&cx==='passeio'?Math.min(PERF.base,1.5):PERF.base);/* no celular, a pé pelos conveses, a imagem já parte de uma definição um pouco menor */if(Math.abs(v-R.getPixelRatio())>.01)R.setPixelRatio(v);return;}
 if(document.hidden||rdt>.24||CENA.in||WAIT.need||WAIT.hold>0){PERF.n=Math.min(PERF.n,0);PERF.acc=0;return;}if(++PERF.n<=0)return;PERF.acc+=rdt;if(PERF.n<(PERF.r[cx]?40:20))return;const a=PERF.acc/PERF.n;PERF.n=0;PERF.acc=0;const v=R.getPixelRatio(),mn=Math.min(PERF.base,SHD.mob?.85:.75);
 if(a>.027&&v>mn+.01){const w=Math.max(mn,v*(a>.055?.72:.86));PERF.r[cx]=w;R.setPixelRatio(w);}}
/* Trechos: as malhas mais pesadas têm o navio inteiro numa peça só, e a placa de vídeo processava tudo, até o que está atrás da câmera.
   Aqui os triângulos são reordenados da popa à proa em faixas de poucos metros e só o intervalo de faixas à vista é desenhado. A forma não muda. */
const TRC={L:[],q:null,t:0,full:true,fr:new T.Frustum(),m:new T.Matrix4(),i:new T.Matrix4(),b:new T.Box3(),N:48};
function trcPrep(){if(!TRC.q){root.updateMatrixWorld(true);const seen=new Map();TRC.q=[];meshes.forEach(m=>{const g=m.geometry;if(m.isInstancedMesh||m.isSkinnedMesh||!g||!g.index||g.index.count<24000||(g.groups&&g.groups.length>1)||m.userData.keep)return;const o=seen.get(g);if(o){o.x=1;return;}const e={m,g};seen.set(g,e);TRC.q.push(e);});TRC.q=TRC.q.filter(e=>!e.x);}
 const e=TRC.q.shift();if(!e)return false;const g=e.g,ix=g.index,p=g.attributes.position,N=TRC.N,M=new T.Matrix4().copy(root.matrixWorld).invert().multiply(e.m.matrixWorld),E=M.elements,n=p.count,X=new Float32Array(n);let a=1e9,b=-1e9,y0=1e9,y1=-1e9,z0=1e9,z1=-1e9;
 for(let i=0;i<n;i++){const x=p.getX(i),y=p.getY(i),z=p.getZ(i),u=E[0]*x+E[4]*y+E[8]*z+E[12],v=E[1]*x+E[5]*y+E[9]*z+E[13],w=E[2]*x+E[6]*y+E[10]*z+E[14];X[i]=u;if(u<a)a=u;if(u>b)b=u;if(v<y0)y0=v;if(v>y1)y1=v;if(w<z0)z0=w;if(w>z1)z1=w;}
 if(b-a<60)return true;const A=ix.array,nt=A.length/3|0,k=N/(b-a+.001),bin=new Uint8Array(nt),cnt=new Uint32Array(N+1),lo=new Float32Array(N).fill(1e9),hi=new Float32Array(N).fill(-1e9);
 for(let t=0;t<nt;t++){const p0=X[A[t*3]],p1=X[A[t*3+1]],p2=X[A[t*3+2]],q=Math.min(N-1,((p0+p1+p2)/3-a)*k|0);bin[t]=q;cnt[q+1]++;lo[q]=Math.min(lo[q],p0,p1,p2);hi[q]=Math.max(hi[q],p0,p1,p2);}
 for(let q=0;q<N;q++)cnt[q+1]+=cnt[q];const pos=cnt.slice(0,N),B=new A.constructor(A.length);for(let t=0;t<nt;t++){const d=pos[bin[t]]++*3,s=t*3;B[d]=A[s];B[d+1]=A[s+1];B[d+2]=A[s+2];}
 A.set(B);ix.needsUpdate=true;TRC.L.push({g,cnt,lo,hi,y0:y0-1,y1:y1+1,z0:z0-1,z1:z1+1,a:0,n:A.length});return true;}
function trcCut(c){const L=TRC.L;if(!L.length)return;const on=c===cam&&root.visible&&!S.visit&&S.tab!=='sink'&&S.tab!=='flood'&&!S.bp&&S.ex<.02&&S.exT===0&&!(R.shadowMap.needsUpdate&&SHD.on);
 if(!on){if(!TRC.full){TRC.full=true;L.forEach(e=>e.g.setDrawRange(0,Infinity));if(TRC.sea){TRC.sea.g.setDrawRange(0,Infinity);sea.geometry=TRC.sea.g;}}return;}TRC.full=false;
 root.updateMatrixWorld();c.updateMatrixWorld();TRC.i.copy(c.matrixWorld).invert();TRC.fr.setFromProjectionMatrix(TRC.m.multiplyMatrices(c.projectionMatrix,TRC.i).multiply(root.matrixWorld));
 const cutL=e=>{let a=-1,b=-1;for(let q=0;q<(e.N||TRC.N);q++){if(e.cnt[q+1]===e.cnt[q])continue;TRC.b.min.set(e.lo[q]-.3,e.y0,e.z0);TRC.b.max.set(e.hi[q]+.3,e.y1,e.z1);if(TRC.fr.intersectsBox(TRC.b)){if(a<0)a=q;b=q;}}if(a<0)e.g.setDrawRange(0,0);else e.g.setDrawRange(e.cnt[a]*3,(e.cnt[b+1]-e.cnt[a])*3);};L.forEach(cutL);
 if(TRC.sea&&sea.visible){if(S.fp){sea.updateMatrixWorld();TRC.fr.setFromProjectionMatrix(TRC.m.multiplyMatrices(c.projectionMatrix,TRC.i).multiply(sea.matrixWorld));const e=TRC.seaLo||TRC.sea;if(sea.geometry!==e.g)sea.geometry=e.g;cutL(e);}else{TRC.sea.g.setDrawRange(0,Infinity);if(sea.geometry!==TRC.sea.g)sea.geometry=TRC.sea.g;}}}
/* o mar já nasce em faixas ordenadas: a pé, só as faixas à frente da câmera */
{const g=sea.geometry,ix=g.index,p=g.attributes.position,n=Math.round(Math.sqrt(p.count)),N=n-1;if(n*n===p.count&&ix.count===N*N*6){const cnt=new Uint32Array(N+1),lo=[],hi=[];for(let i=0;i<N;i++){cnt[i+1]=(i+1)*N*2;lo.push(p.getX(i*n)-25);hi.push(p.getX((i+1)*n)+25);}const m=-p.getX(0)+50;TRC.sea={g,cnt,lo,hi,y0:-30,y1:30,z0:-m,z1:m,N};
 /* a pé, o mar é visto do alto: metade das linhas da malha basta (mesmas ondas e cor, um quarto dos triângulos) */
 if(N%2===0){const K=N/2,I=new Uint32Array(K*K*6),c2=new Uint32Array(K+1),l2=[],h2=[];let q=0;for(let i=0;i<K;i++){for(let j=0;j<K;j++){const a=i*2*n+j*2,b=a+2*n;I[q++]=a;I[q++]=a+2;I[q++]=b;I[q++]=a+2;I[q++]=b+2;I[q++]=b;}c2[i+1]=(i+1)*K*2;l2.push(lo[i*2]);h2.push(hi[i*2+1]);}const g2=new T.BufferGeometry();g2.setAttribute('position',p);g2.setIndex(new T.BufferAttribute(I,1));TRC.seaLo={g:g2,cnt:c2,lo:l2,hi:h2,y0:-30,y1:30,z0:-m,z1:m,N:K};}}}
setTimeout(function f(){if(document.hidden||CENA.in||WAIT.need){setTimeout(f,400);return;}if(trcPrep())setTimeout(f,120);},2500);
{const rr=R.render.bind(R);R.render=(s,c)=>{if(s===scene){if(!scene.overrideMaterial)trcCut(c);luzFix();if(!scene.overrideMaterial&&c===cam){const n=performance.now();shdKey(n);miudo(n);if(PRE.on&&!R.getRenderTarget()){PRE.q=1;return;}}}rr(s,c);};}
/* recortes presos ao navio (forro do ginásio, portas, janelas): a matriz é tirada na hora do desenho. Tirada antes, valia a posição do quadro anterior; com o navio afundando e o celular
   perdendo quadros no zoom, o recorte subia alguns centímetros e abria o teto do ginásio por um quadro: era o clarão branco ao lado da segunda chaminé */
scene.onBeforeRender=()=>{for(const k of ['cut','ancCut','win'])if(CMD[k]&&CMD[k].inv)CMD[k].inv.value.copy(root.matrixWorld).invert();};
/* ABERTURA SEM TRAVAR: o three.js compila cada material no meio do desenho e espera um por um, com a página congelada (numa primeira visita, dezenas de segundos).
   preLiga entrega à placa de vídeo, de uma vez, todos os programas do quadro que vai ser desenhado e volta na hora: o renderizador é interrompido
   no ponto em que pararia para esperar, e o programa já criado fica guardado para o desenho de verdade. preEspera avisa quando a placa terminar. */
const PRE={on:1,q:0,ext:R.getContext().getExtension('KHR_parallel_shader_compile'),pede(o,m){R.renderBufferDirect(cam,scene,o.geometry,m,o,null);}};
function preLiga(mt){const gl=R.getContext(),g0=gl.getProgramParameter,X={},fr=new T.Frustum(),L=[];if(!PRE.ext)return;
 luzFix();scene.updateMatrixWorld();if(!cam.parent)cam.updateMatrixWorld();fr.setFromProjectionMatrix(new T.Matrix4().multiplyMatrices(cam.projectionMatrix,cam.matrixWorldInverse));
 scene.traverseVisible(o=>{if(!o.material||!o.geometry||!o.layers.test(cam.layers)||(!o.isSprite&&o.frustumCulled&&!fr.intersectsObject(o)))return;[].concat(mt||o.material).forEach(m=>{if(m&&m.visible)L.push([o,m]);});});
 /* a cena vazia liga os planos de corte dos materiais, que também mudam o programa; compile() com ela no lugar da travessia só monta as luzes */
 try{R.render(PRE.vz||(PRE.vz=new T.Scene()),cam);scene.traverse=()=>{};R.compile(scene,cam);delete scene.traverse;
  gl.getProgramParameter=function(p,q){if(q===gl.ACTIVE_UNIFORMS)throw X;return g0.call(gl,p,q);};
  for(const[o,m]of L){o.modelViewMatrix.multiplyMatrices(cam.matrixWorldInverse,o.matrixWorld);try{PRE.pede(o,m);}catch(e){if(e!==X)throw e;m.needsUpdate=true;}}
  /* e as variantes do desenho das sombras, iguais às que o renderizador cria por dentro */
  if(!mt&&SHD.on&&sun.castShadow&&!R.getRenderTarget()){PRE.som=PRE.som||[0,1,2].map(s=>new T.MeshDepthMaterial({depthPacking:T.RGBADepthPacking,side:s}));const rt=PRE.rs||(PRE.rs=new T.WebGLRenderTarget(4,4));R.setRenderTarget(rt);const LD=[1,0,2];
   scene.traverseVisible(o=>{if(!o.castShadow||!o.geometry||!(o.isMesh||o.isLine))return;[].concat(o.material).forEach(q=>{if(!q||!q.visible)return;const m=PRE.som[q.shadowSide!==null?q.shadowSide:LD[q.side]];try{R.renderBufferDirect(cam,null,o.geometry,m,o,null);}catch(e){if(e!==X)throw e;m.needsUpdate=true;}});});R.setRenderTarget(null);}}
 catch(e){console.warn('preparo dos materiais',e);}finally{delete scene.traverse;delete gl.getProgramParameter;}}
function preEspera(cb){const gl=R.getContext(),t0=performance.now();let L=PRE.ext?R.info.programs.slice():[];
 (function f(){L=L.filter(p=>p.program&&!gl.getProgramParameter(p.program,PRE.ext.COMPLETION_STATUS_KHR));if(!L.length||gl.isContextLost()||performance.now()-t0>60000)cb();else setTimeout(f,40);})();}
let last=performance.now();
function loop(now){requestAnimationFrame(loop);if(S.tk){last=now;return;}const rdt=Math.max(0,Math.min(.3,(now-last)/1000)),dt=Math.min(.05,rdt);last=now;if(S.mq){/* maquete aberta: o navio inteiro fica suspenso */mqPasso(rdt);waitFrame();return;}animate(dt,now/1000);fxStep(dt,now/1000);voStep(rdt);resAdapt(rdt);camUpdate(rdt);if(S.tab==='sink')skWaterView(dt,now/1000);root.updateWorldMatrix(true,false);vdPasso(rdt);/* etiquetas usam a pose atual do navio (sem atraso de um quadro nas curvas) */labelsUpdate();if(LCAB.on){/* a cabine do elevador é desenhada no lugar do navio; o destino só é desenhado por baixo enquanto se prepara */if(WAIT.hold>0)WAIT.hold--;else if(WAIT.need){R.render(scene,cam);waitFrame();}liftCabDraw(rdt);return;}if(WAIT.hold>0||performance.now()<(WAIT.holdT||0)){if(WAIT.hold>0)WAIT.hold--;return;}if(S.tab==='sink'&&sk.t>=SPH)sinkRender();else if(KELVIN.vista&&KELVIN.rr===innerWidth+'x'+innerHeight&&!WAIT.need){/* bússola aberta: a última imagem do navio fica parada ao fundo */}else if(!lunRender()){R.render(scene,cam);if(KELVIN.vista)KELVIN.rr=innerWidth+'x'+innerHeight;}waitFrame();}
resize();C.r=Math.max(185,rFor(105));applyLook();camUpdate(0);
/* pré-aquecimento do fundo do mar: compila os shaders e envia à GPU leito, destroços, partículas e sedimentos. so=1: só entrega os materiais à placa, sem desenhar */
function uwWarm(so){const L=[bedG,snow].concat(sedi,typeof AGS!=='undefined'&&AGS.p?AGS.p:[]),vis=L.map(o=>o.visible),fc=[],rt=new T.WebGLRenderTarget(64,64);rt.texture.encoding=R.outputEncoding;
 try{L.forEach(o=>{o.visible=true;o.traverse(c=>{fc.push([c,c.frustumCulled]);c.frustumCulled=false;});});scene.fog=uwF;R.setRenderTarget(rt);if(so)preLiga();else R.render(scene,cam);}
 catch(e){}finally{R.setRenderTarget(null);scene.fog=fog0;L.forEach((o,i)=>o.visible=vis[i]);fc.forEach(q=>q[0].frustumCulled=q[1]);rt.dispose();}}
/* a primeira sala paga a compilação de quase todos os materiais dos interiores: isso é feito aqui, e não na primeira porta */
function salaWarm(so){const rt=new T.WebGLRenderTarget(64,64),fc=[],rv=root.visible,sv=setsG.visible;rt.texture.encoding=R.outputEncoding;let g=null;
 try{const s=buildSet('escadaria');g=s.g;g.visible=setsG.visible=true;root.visible=false;g.traverse(c=>{fc.push([c,c.frustumCulled]);c.frustumCulled=false;});R.setRenderTarget(rt);if(so)preLiga();else R.render(scene,cam);}
 catch(e){}finally{R.setRenderTarget(null);root.visible=rv;setsG.visible=sv;if(g)g.visible=S.visit==='escadaria';fc.forEach(q=>q[0].frustumCulled=q[1]);rt.dispose();}}
/* primeiro o navio aparece; o fundo do mar e a primeira sala se preparam depois, sem segurar a abertura: os materiais compilam em segundo plano
   e o desenho de aquecimento só acontece com o navio à vista e a pessoa sem tocar na tela */
{let tq=0;const nota=()=>{tq=performance.now();};['pointerdown','pointermove','wheel','keydown'].forEach(k=>addEventListener(k,nota,{capture:true,passive:true}));
 const livre=()=>!document.hidden&&!S.visit&&!S.walk&&!S.fp&&!S.bp&&S.tab!=='sink'&&S.tab!=='flood'&&!CENA.in&&!S.tk&&performance.now()-tq>1500;
 const passo=(L,i)=>{if(i>=L.length)return;setTimeout(function f(){if(!livre()){setTimeout(f,500);return;}try{L[i](1);}catch(e){}preEspera(function g(){if(!livre()){setTimeout(g,500);return;}try{L[i]();}catch(e){}passo(L,i+1);});},i?600:1800);};
 (function a(){if(!PRE.q){setTimeout(a,30);return;}preLiga();preEspera(()=>{PRE.on=0;requestAnimationFrame(()=>requestAnimationFrame(()=>{$('#load').style.display='none';dispatchEvent(new Event('titanic-pronto'));passo([zoomWarm,salaWarm,uwWarm],0);}));});})();}
/* forma de entrada em uso: decide pelo que a pessoa usou por último (toque ou mouse/teclado), não só pelo tipo de aparelho */
{const mm=q=>window.matchMedia&&matchMedia(q).matches,t0=mm('(pointer:coarse)')||(!mm('(hover:hover)')&&navigator.maxTouchPoints>0),set=t=>document.body.classList.toggle('inpTouch',t);set(t0);
 addEventListener('pointerdown',e=>set(e.pointerType==='touch'||e.pointerType==='pen'),true);addEventListener('touchstart',()=>set(true),{capture:true,passive:true});
 addEventListener('keydown',e=>{if(/^(Arrow|[wasdWASD]$)/.test(e.key))set(false);},true);}
/* dicas de navegação: aparecem uma vez, no primeiro passeio, à esquerda e acima do menu de baixo. Fechar ou deixar passar 12 s grava a preferência; sair do passeio antes disso só recolhe */
function kbHint(){const K='titanic.dicas';if(kbHint.done||kbHint.d)return;try{if(localStorage.getItem(K)){kbHint.done=true;return;}}catch(e){}
 const tq=document.body.classList.contains('inpTouch'),sv=p=>'<svg viewBox="0 0 24 24" aria-hidden="true">'+p+'</svg>',d=kbHint.d=document.createElement('div');d.id='kbHint';d.setAttribute('role','status');
 const L=tq?[['<circle cx="12" cy="12" r="8.5"/><circle cx="12" cy="12" r="3"/>','Use o controle à esquerda para se mover.'],['<path d="M9 13V6a1.5 1.5 0 0 1 3 0v5M12 10V5a1.5 1.5 0 0 1 3 0v6M15 10a1.5 1.5 0 0 1 3 0v4a6 6 0 0 1-6 6h-1a6 6 0 0 1-4.4-2l-2.3-2.6a1.5 1.5 0 0 1 2.2-2L9 13"/>','Arraste o dedo para movimentar a câmera.']]
  :[['<rect x="2.5" y="5.5" width="19" height="13" rx="2.2"/><path d="M6.5 9.5h.1M10 9.5h.1M13.8 9.5h.1M17.4 9.5h.1M6.5 12.4h.1M10 12.4h.1M13.8 12.4h.1M17.4 12.4h.1M8 15.4h8"/>','Use as setas ou W A S D para se mover.'],['<rect x="6.5" y="2.8" width="11" height="18.4" rx="5.5"/><path d="M12 6.6v3.6"/>','Use o mouse para movimentar a câmera.']];
 d.innerHTML='<h4>'+sv('<circle cx="12" cy="12" r="9"/><path d="M12 11v5.4M12 7.6v.1"/>')+'<span>'+tr_('Dicas de navegação')+'</span><button type="button" aria-label="'+tr_('Fechar')+'">'+sv('<path d="M6 6l12 12M18 6L6 18"/>')+'</button></h4>'+L.map(q=>'<p>'+sv(q[0])+'<span>'+tr_(q[1]).replace('W A S D','<b>W A S D</b>')+'</span></p>').join('');
 document.body.appendChild(d);['pointerdown','wheel','click'].forEach(k=>d.addEventListener(k,e=>e.stopPropagation(),{passive:true}));
 const pos=()=>{const t=$('#tools .chip'),r=t&&t.getBoundingClientRect(),j=$('#dpad').getBoundingClientRect(),y=Math.min(r&&r.height?r.top:innerHeight-60,j.height?j.top:1e9);d.style.left=Math.max(12,Math.min(r&&r.height?r.left:12,innerWidth-d.offsetWidth-12))+'px';d.style.bottom=Math.max(12,innerHeight-y+12)+'px';};pos();addEventListener('resize',pos);
 const end=ok=>{if(kbHint.d!==d)return;kbHint.d=null;clearTimeout(t);removeEventListener('resize',pos);d.classList.remove('show');setTimeout(()=>d.remove(),520);if(ok){kbHint.done=true;try{localStorage.setItem(K,'1');}catch(e){}}},t=setTimeout(()=>end(true),12000);kbHint.end=end;
 d.querySelector('button').addEventListener('click',()=>end(true));d.offsetWidth;requestAnimationFrame(()=>d.classList.add('show'));}
{const mm=q=>window.matchMedia&&matchMedia(q).matches,touch=mm('(pointer:coarse)')||(!mm('(hover:hover)')&&navigator.maxTouchPoints>0),I=p=>'<svg viewBox="0 0 24 24" aria-hidden="true">'+p+'</svg>',
 MOUSE='<rect x="7" y="3" width="10" height="16" rx="5"/><path d="M12 3v5"/>',WHEEL='<rect x="7" y="3" width="10" height="16" rx="5"/><path d="M12 6v3"/><path d="M12 21v1M9.5 21.5L12 23l2.5-1.5"/>',RIGHT='<rect x="7" y="3" width="10" height="16" rx="5"/><path d="M12 3v5h5"/>',KEYS='<rect x="2.5" y="7" width="19" height="11" rx="2"/><path d="M6 11h1M9.5 11h1M13 11h1M16.5 11h1M7 14.5h10"/>',
 DRAG='<path d="M9 13V6a1.5 1.5 0 0 1 3 0v5M12 10V5a1.5 1.5 0 0 1 3 0v6M15 10a1.5 1.5 0 0 1 3 0v4a6 6 0 0 1-6 6h-1a6 6 0 0 1-4.4-2l-2.3-2.6a1.5 1.5 0 0 1 2.2-2L9 13"/><path d="M3 6h3M4.5 4.5L3 6l1.5 1.5"/>',PINCH='<circle cx="7" cy="17" r="2"/><circle cx="17" cy="7" r="2"/><path d="M9 15l2.5-2.5M15 9l-2.5 2.5M4 20l1.5-1.5M20 4l-1.5 1.5"/>',TAP='<path d="M9 13V6a1.5 1.5 0 0 1 3 0v5M12 10V5a1.5 1.5 0 0 1 3 0v6M15 10a1.5 1.5 0 0 1 3 0v4a6 6 0 0 1-6 6h-1a6 6 0 0 1-4.4-2l-2.3-2.6a1.5 1.5 0 0 1 2.2-2L9 13"/><circle cx="10.5" cy="3.5" r="2.5" stroke-dasharray="2 2"/>',JOY='<circle cx="12" cy="12" r="8.5"/><circle cx="12" cy="12" r="3"/>';
 const L=touch?[[DRAG,'Arraste o dedo para girar'],[PINCH,'Pinça para aproximar · dois dedos para deslocar'],[TAP,'Toque numa peça para abrir a ficha'],[JOY,'Ao caminhar, use o controle analógico']]:[[MOUSE,'Arraste para girar'],[WHEEL,'Roda do mouse para aproximar'],[RIGHT,'Botão direito ou Shift + arrastar para deslocar'],[KEYS,'← → leme · ↑ ↓ telégrafo · H apito · setas/WASD ao caminhar']];
 const h=$('#hint');h.innerHTML=L.map(q=>'<span>'+I(q[0])+q[1]+'</span>').join('');
 /* Ao abrir qualquer menu, tocar no cenário, pesquisar, usar o teclado ou rolar,
    remover imediatamente o tutorial, antes de ele se sobrepor ao painel acionado. */
 let hintVisible=true;
 const dismissHint=()=>{if(!hintVisible)return;hintVisible=false;h.style.display='none';h.style.opacity='0';try{localStorage.setItem('tt_hint','1');}catch(_){}};try{if(localStorage.getItem('tt_hint'))dismissHint();}catch(_){}
 document.addEventListener('pointerdown',dismissHint,{capture:true,passive:true});
 document.addEventListener('touchstart',dismissHint,{capture:true,passive:true});
 document.addEventListener('click',dismissHint,true);
 document.addEventListener('focusin',dismissHint,true);
 document.addEventListener('change',dismissHint,true);
 document.addEventListener('keydown',dismissHint,true);
 document.addEventListener('wheel',dismissHint,{capture:true,passive:true});
 setTimeout(()=>{if(hintVisible)h.style.opacity=0;},9000);}
await mntVez();
/*@@CMD@@*/
window.__ship={sinkRender,espTx,metades,ANT,WRK,REM,remLugar,boatAt:(i,t)=>boatAt(BTS.L[i],i,t)&&[_bP.clone(),_bQ.clone()],dkExame,VD,VD_L,_col:{YWT,z(){_BT=null;_L0=null;},YAW:t=>YAW(t),pos:t=>bergPos(t),L0:()=>bergL0(),mn:L=>bergMin(L),rate:skRate,cl:t=>bergClearAt(t,bergL0()),xy:t=>bergXY(t),D:t=>DSK(t)},KELVIN,kelvinOpen,kelvinGo,PV,V360,pvVai,v360Entra,v360Sai,GDX,gdxGo,gdPose,gdxPos,ancPanel,DOORS,INS,insOpen,insClose,GIR,girGo,SQH,sqhGo,sqhOff,DVT,LUN,BIK,CAS,PEN,POC,pocStart,ADR,adrAt,adrGo,adrFrame,adrTap,travel,doorNo,PTG:typeof PTG!=='undefined'?PTG:null,FNV:typeof FNV!=='undefined'?FNV:null,buscar,QT,HTC,CG,NG,ngOpen,ngTouch,damGen,damDo,domFit,qtLeave,qtPlay,qtPause,qtSeek,qtNow,qtOpen,htTap,htPose,folkEnter,folkPick,strPlay,GYM,DYN,CLKS,sitList,sitGo,TQ,WALK,items:items,P:P,ORDER:ORDER,CATS:CATS,STAFF:STAFF,mastG:mastG,berg:berg,bergLZ:bergLZ,bergClear:bergClear,hullHalf:hullHalf,bergL0:bergL0,hbF:hb,bergClearTrue:bergClearTrue,bergMin:bergMin,DSK:DSK,RP:RP,gavea:gavea,S:S,root:root,BF:BF,CMD:typeof CMD!=='undefined'?CMD:null,phoneRing:phoneRing,phoneAnswer:phoneAnswer,wtdToggle:wtdToggle,rootPos:rootPos,ZM:ZM,cam:cam,splitMesh:splitMesh,meshes:meshes,BTS:BTS,probe:(x,y,z,dx,dy,dz)=>{const r=new T.Raycaster(V(x,y,z),V(dx,dy,dz).normalize(),0,60),h=r.intersectObjects(meshes,false).filter(q=>q.object.userData.it.o.visible&&!q.object.userData.door);return h.length?[+h[0].distance.toFixed(2),h[0].object.userData.pid,h[0].object.userData.real.name||'']:null;},nav:nav,fx:fx,blowWhistle:blowWhistle,ringBell:ringBell,items:items,GLX:GLX,glbInfo:()=>({st:GL?'ok':'fallback',has:true}),seaMat:seaMat,SPL:SPL,sk:sk,sinkApply:sinkApply,SETS:SETS,travel:travel,S:S,sim:sim,tel:tel,fl:fl,setMode:setMode,goto:goto,openTab:openTab,visit:visit,walk:walk,MUS:MUS,trkPlay:trkPlay,trkPause:trkPause,trkResume:trkResume,trkStop:trkStop,strEnter:strEnter,strExit:strExit,KELVIN:KELVIN,WAIT:WAIT,waitArm:waitArm,waitFail:waitFail,STR:STR,ARCO:ARCO,AUTO:AUTO,PNO:PNO,arcoEnter:arcoEnter,arcoExit:arcoExit,arcoListen:arcoListen,strPlay:strPlay,pianoEnter:pianoEnter,getAC:()=>AC,NAV:NAV,navNear:navNear,navMove:navMove,act:act,gavea:gavea,startFP:startFP,sendOrder:sendOrder,C:C,F:F,keys:keys,hb:hb,CB:CB,BHTOP:BHTOP,BH:BH,WL:WL,root:root,cam:cam,sfx:sfx,crashSnd:crashSnd,rkBoom:rkBoom,rkLaunch:rkLaunch,ANC:ANC,ancGo:ancGo,ancStep:ancStep,fxG:fxG,sun:sun,hemi:hemi,fillL:fillL,R:R,scene:scene,SHD:SHD,uwPose:uwPose,BED:BED,CALD:CALD,CALNAV:CALNAV,berg:berg,SND:SND,fly:fly,preset:preset,sea:sea};
try{if(sessionStorage.getItem('titanic.locale.reopen')){sessionStorage.removeItem('titanic.locale.reopen');openTab('sobre');}}catch(_){}
mntFim();requestAnimationFrame(loop);
}catch(e){mntFim();console.error('montagem do navio',e);}});
})();
</script>
</body>
</html>
