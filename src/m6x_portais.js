/* ================= PORTAIS 2.5D ENTRE AS SALAS =================
   A prévia usa a sala real, vista pela porta recíproca, numa textura de pequenas dimensões.
   Uma única captura por vez; o quadro do outro lado fica congelado até o visitante se mover de modo significativo.
   Nenhuma sala distante é desenhada no loop, nenhuma textura é gerada para passagens sem destino comprovado. */
const PPX={cache:new Map(),spec:new Set(),candidate:null,since:0,job:null,lastDraw:0,sc:null,cam:null,lastDoor:null,pending:null,cross:null,failed:new WeakSet()};
const ppMobile=()=>matchMedia('(any-pointer:coarse)').matches||innerWidth<800;
const ppOwner=()=>S.visit||S.walk||null;
const ppUsable=()=>S.fp&&!S.mq&&!S.lad&&!S.gavea&&!S.tk&&!S.pianoLock&&!S.strLock&&!S.desLock&&!LCAB.on&&!KELVIN.dialog?.open&&!CENA.in;
function ppDestination(d,from){
 let t=d&&d.t;if(typeof t!=='string'||t==='lift'||t.startsWith('w:')||t==='leme')return null;
 if(/^cabines_/.test(S.visit||'')&&/^corr/.test(t)&&S.cabFrom&&classNumber(null,null,S.cabFrom)===+S.visit.slice(-1))t=S.cabFrom;
 t=classRoom(t,null,from);const s=SETS[t];return s&&!s.ship&&s.build&&t!==S.visit?{id:t,s}:null;
}
function ppReturnDoor(s,id,from,num){const all=s.doors||[],ex=all.filter(q=>q.t===from),ds=ex.length?ex:/^cabines_/.test(id)?all.filter(q=>q.t===classBase(from)):[];return ds[num]||ds[0]||null;}
function ppAnchor(d){
 if(d.pp)return d.pp;
 /* As portas de convés já registradas têm um centro físico (fd), separado do ponto de travessia.
    Só aceitar a ligação se a folha, sua direção e a ficha do trajeto forem compatíveis. */
 if(S.visit||!d.as||!d.as.startsWith('w:')||!S.walk)return null;
 const f=dkFrente(d);if(!f||!f.h||!f.n||Math.abs(d.n[0]*f.n[0]+d.n[1]*f.n[1])<.9||Math.abs(f.c.y-d.p[1])>.5)return null;
 return {fd:f,w:.78,h:1.88,z:-.09};
}
function ppDoorOpen(d,a){if(d.rev)return true;if(d.leaf)return (d.a||0)>.035;if(a.fd)return Math.abs(a.fd.a/a.fd.open)>.035;return true;}
function ppRemove(e){if(!e)return;e.mesh?.parent?.remove(e.mesh);e.mesh?.geometry?.dispose();e.mesh?.material?.dispose();e.rt?.dispose();if(e.own)e.g?.parent?.remove(e.g);PPX.cache.delete(e.d);}
function ppLimit(){const max=ppMobile()?2:3;while(PPX.cache.size>max){let first=null;for(const v of PPX.cache.values())if(!first||v.used<first.used)first=v;ppRemove(first);}}
function ppEntry(q,dst){
 const old=PPX.cache.get(q.d);if(old&&old.id===q.dest.id&&old.dst===dst){old.used=performance.now();return old;}if(old)ppRemove(old);
 let a=q.a,g=a.g,own=false;
 if(!g&&a.fd){g=G();g.position.copy(a.fd.c);g.rotation.y=Math.atan2(q.d.n[0],q.d.n[1]);root.add(g);own=true;}
 if(!g)return null;
 const h=a.h,w=a.w,lim=ppMobile()?360:560,mx=Math.max(h,w),rt=new T.WebGLRenderTarget(Math.max(96,Math.round(lim*w/mx)),Math.max(96,Math.round(lim*h/mx)),{minFilter:T.LinearFilter,magFilter:T.LinearFilter,depthBuffer:true,stencilBuffer:false});
 rt.texture.generateMipmaps=false;rt.texture.encoding=R.outputEncoding;
 const mesh=new T.Mesh(new T.PlaneGeometry(w,h),new T.MeshBasicMaterial({map:rt.texture,side:T.FrontSide,fog:false,toneMapped:false}));
 mesh.position.set(0,h/2,a.z??-.155);mesh.visible=false;mesh.userData.mv=1;mesh.userData.ppPreview=1;mesh.raycast=()=>{};g.add(mesh);
 const e={d:q.d,a,g,own,mesh,rt,id:q.dest.id,dst,s:q.dest.s,src:q.src,used:performance.now(),last:null,ready:false};PPX.cache.set(q.d,e);ppLimit();return e;
}
function ppChoose(){
 const src=ppOwner(),s=S.visit?SETS[S.visit]:WALK[S.walk];if(!s||!s.doors)return null;const O=S.visit?s.O:Z0,fx=-Math.sin(F.yaw),fz=-Math.cos(F.yaw);let best=null;
 for(const d of s.doors){if(!d.p||!d.n)continue;const from=d.k?'leme':d.as||src,dest=ppDestination(d,from);if(!dest||PPX.failed.has(d))continue;
  const dx=O.x+d.p[0]-F.p.x,dz=O.z+d.p[2]-F.p.z,r=Math.hypot(dx,dz);if(r>3.8||Math.abs(O.y+d.p[1]-F.p.y)>1.1||r>.5&&(dx*fx+dz*fz)/Math.max(.01,r)<.25)continue;
  const a=ppAnchor(d);if(!a)continue;const num=/^cabines_/.test(S.visit||'')&&/^corr/.test(d.t)&&S.cabFrom&&dest.id===S.cabFrom?(S.cabDm||0):Math.max(0,s.doors.filter(q=>q.t===d.t).indexOf(d)),score=r+(ppDoorOpen(d,a)?0:.45);
  if(!best||score<best.score)best={d,a,src,from,dest,num,score};
 }return best;
}
function ppPrepare(q){
 if(PPX.job||q.dest.s.g||PPX.spec.size>=(ppMobile()?2:3))return;
 const job={q};PPX.job=job;
 const run=()=>{if(PPX.job!==job)return;PPX.job=null;
  if(!ppUsable()||document.hidden||PPX.pending||PPX.cross||ppOwner()!==q.src||PPX.candidate?.d!==q.d||q.dest.s.g)return;
  /* buildSet é o mesmo de uma visita; só a próxima sala é criada, e fica invisível. Não descartar grupos que o museu já usa. */
  try{const s=buildSet(q.dest.id);s.g.visible=S.visit===q.dest.id;PPX.spec.add(q.dest.id);}
  catch(err){PPX.failed.add(q.d);console.warn('Prévia de porta indisponível',err);}
 };
 if(window.requestIdleCallback)window.requestIdleCallback(run,{timeout:850});else setTimeout(run,120);
}
function ppView(e){
 const p=e.g.worldToLocal(cam.position.clone()),z=e.a.z??-.155,dist=p.z-z;if(dist<.10)return null;
 const d=e.dst,a=d.pp||{w:e.a.w,h:e.a.h},w=a.w,h=a.h,nx=d.n[0],nz=d.n[1],n=Math.hypot(nx,nz);if(n<.5)return null;
 const W=w||e.a.w,H=h||e.a.h,sx=W/e.a.w,sy=H/e.a.h,ex=Math.max(-W*1.8,Math.min(W*1.8,p.x*sx)),ey=Math.max(.22,Math.min(H+.4,p.y*sy)),D=Math.max(.12,dist*Math.min(sx,sy)),N=D+.055,k=N/D;
 const ox=e.s.O.x+d.p[0],oy=e.s.O.y+d.p[1],oz=e.s.O.z+d.p[2],fx=nx/n,fz=nz/n;
 return {x:ox-fx*D-fz*ex,y:oy+ey,z:oz-fz*D+fx*ex,fx,fz,left:(-W/2-ex)*k,right:(W/2-ex)*k,bottom:-ey*k,top:(H-ey)*k,near:N,far:N+45,at:[p.x,p.y,p.z]};
}
function ppScene(){if(PPX.sc)return;
 PPX.sc=new T.Scene();PPX.sc.background=new T.Color(0x544638);PPX.cam=new T.PerspectiveCamera();PPX.hemi=new T.HemisphereLight(0xffe1b6,0x4a3420,.34);PPX.sun=new T.DirectionalLight(0xffecd4,.045);PPX.sun.position.copy(sun.position);PPX.fill=new T.DirectionalLight(0x88aaff,.04);PPX.fill.position.copy(fillL.position);PPX.sc.add(PPX.hemi,PPX.sun,PPX.fill);PPX.pad=Array.from({length:7},()=>{const l=new T.PointLight(0,0,1);l.userData.pad=1;l.position.set(0,-9e3,0);PPX.sc.add(l);return l;});
}
function ppRender(e,v){ppScene();const c=PPX.cam,g=e.s.g,sc=PPX.sc,oldParent=g.parent,oldVis=g.visible,oldTarget=R.getRenderTarget(),oldAuto=R.autoClear,oldShadow=R.shadowMap.autoUpdate,oldNeed=R.shadowMap.needsUpdate,oldA=RMB.a.slice(),oldB=RMB.b.slice(),changed=[],lights=[];
 c.position.set(v.x,v.y,v.z);c.up.set(0,1,0);c.lookAt(v.x+v.fx,v.y,v.z+v.fz);c.near=v.near;c.far=v.far;c.projectionMatrix.makePerspective(v.left,v.right,v.top,v.bottom,v.near,v.far);c.projectionMatrixInverse.copy(c.projectionMatrix).invert();c.updateMatrixWorld(true);
 try{
  /* Cena auxiliar temporária, não altera S.visit nem executa a simulação do destino. Restaura sempre os objetos/luzes/estado do renderer. */
  sc.add(g);g.visible=true;g.updateMatrixWorld(true);
  const dst=e.dst,hide=[dst.leaf,dst.leaf?.userData.par].filter(Boolean);for(const q of hide){changed.push([q,q.visible]);q.visible=false;}
  g.traverse(o=>{if(o.userData.ppPreview){changed.push([o,o.visible]);o.visible=false;}if(o.isPointLight){const p=V().setFromMatrixPosition(o.matrixWorld);lights.push({o,mask:o.layers.mask,dist:p.distanceTo(c.position)-(o.distance||100)});}});
  lights.sort((a,b)=>a.dist-b.dist);let num=0;for(const l of lights){let enabled=l.o.visible&&l.o.intensity>.002&&num<7;if(enabled)num++;l.o.layers.mask=enabled?1:0;}PPX.pad.forEach((l,i)=>l.layers.mask=i<7-num?1:0);
  const nf=S.nf||0,dia=typeof LZ_DIA!=='undefined'&&LZ_DIA.test(e.id)?1-nf:0;PPX.hemi.intensity=(e.id==='escadaria'?.27:/^(cabines_3|jantar_3|geral3|fumar3|aberto3|travE|travF)$/.test(e.id)?.35:.25)*(1-.2*nf)+.07*dia;PPX.sun.intensity=.035+.055*dia;PPX.fill.intensity=.03+.03*dia;
  rmSet(e.s);RMB.b[3]=1;R.autoClear=true;R.shadowMap.autoUpdate=false;R.shadowMap.needsUpdate=false;R.setRenderTarget(e.rt);R.render(sc,c);e.ready=true;e.last=v.at;e.used=performance.now();
 }catch(err){console.warn('Captura de porta indisponível',err);if(!e.ready)PPX.failed.add(e.d);}
 finally{R.setRenderTarget(oldTarget);R.autoClear=oldAuto;R.shadowMap.autoUpdate=oldShadow;R.shadowMap.needsUpdate=oldNeed;RMB.a.set(oldA);RMB.b.set(oldB);for(const [o,vis]of changed)o.visible=vis;for(const l of lights)l.o.layers.mask=l.mask;if(oldParent)oldParent.add(g);else sc.remove(g);g.visible=oldVis;g.updateMatrixWorld(true);}
}
function ppFrame(now,dt){
 if(PPX.disabled)return;
 if(S.visit)PPX.spec.delete(S.visit);
 const active=ppUsable()&&!document.hidden,src=ppOwner();
 for(const e of PPX.cache.values()){e.mesh.visible=active&&e.ready&&e.src===src&&ppDoorOpen(e.d,e.a);if(e.mesh.visible)e.used=now;}
 if(!active||PPX.pending||PPX.cross||V360.on||WAIT.hold||WAIT.need||performance.now()<WAIT.holdT||PRE.on){PPX.candidate=null;return;}
 const q=ppChoose();if(!q){PPX.candidate=null;return;}if(PPX.candidate?.d!==q.d){PPX.candidate=q;PPX.since=now;return;}PPX.candidate=q;
 if(now-PPX.since<170)return;if(!q.dest.s.g){ppPrepare(q);return;}
 const dst=ppReturnDoor(q.dest.s,q.dest.id,q.from,q.num);if(!dst||!dst.n||!dst.p){PPX.failed.add(q.d);return;}
 /* refresco no máximo uma vez por 0,65s no celular, e somente se a posição do observador mudar. */
 const e=ppEntry(q,dst);if(!e)return;const v=ppView(e);if(!v){e.mesh.visible=false;return;}
 const elapsed=now-PPX.lastDraw;if(elapsed<(ppMobile()?650:420))return;
 if(e.ready&&!ppDoorOpen(e.d,e.a))return;
 if(e.ready&&(dt>.055||Math.hypot(...v.at.map((x,i)=>x-e.last[i]))<(ppMobile()?.32:.2)))return;
 PPX.lastDraw=now;ppRender(e,v);e.mesh.visible=e.ready&&ppDoorOpen(e.d,e.a);
}
/* Uma falha isolada de GPU/geometria nunca interrompe a renderização do museu. */
function ppFrameSafe(now,dt){try{ppFrame(now,dt);}catch(err){const d=PPX.candidate?.d;if(d){PPX.failed.add(d);ppRemove(PPX.cache.get(d));}else PPX.disabled=true;PPX.candidate=null;console.warn('Prévia de porta desativada',err);}}
/* Travessia: conserva uma cópia leve do último quadro real, enquanto o próximo é preparado.
   O velho quadro desaparece somente DEPOIS de o primeiro quadro do destino ter sido desenhado. */
function ppKeeping(){return !!PPX.cross?.shot;}
function ppPrepared(){return !!(PPX.cross?.switching&&PPX.cross?.prepared);}
function ppSlide(fn,target,from){if(!S.fp||CENA.in||!S.ppOk){fadeDo(fn);return;}if(PPX.pending||PPX.cross?.switching)return;
 const d=PPX.lastDoor;PPX.lastDoor=null;const e=d?PPX.cache.get(d):null,prepared=!!(e?.ready&&SETS[e.id]?.g&&e.id===target&&e.src===ppOwner());
 PPX.pending={fn,src:ppOwner(),e:prepared?e:null,d,prepared,yaw:F.yaw,pitch:F.pitch};
}
function ppShot(){const shot=document.createElement('canvas'),src=R.domElement,s=Math.min(1,900/Math.max(1,src.width,src.height));shot.width=Math.max(1,Math.round(src.width*s));shot.height=Math.max(1,Math.round(src.height*s));
 const ctx=shot.getContext('2d');if(!ctx)return null;ctx.drawImage(src,0,0,shot.width,shot.height);
 shot.setAttribute('aria-hidden','true');shot.style.cssText='position:absolute;inset:0;width:100%;height:100%;z-index:0;pointer-events:none;opacity:1;transition:opacity .24s ease-out;';$('#app').insertBefore(shot,$('#fade'));return shot;
}
function ppEnd(){const t=PPX.cross;if(!t)return;PPX.cross=null;if(t.timer)clearTimeout(t.timer);if(!t.shot)return;
 if(matchMedia('(prefers-reduced-motion: reduce)').matches){t.shot.remove();return;}t.shot.style.opacity='0';setTimeout(()=>t.shot.remove(),280);
}
function ppAfterFrame(){
 if(PPX.pending){const p=PPX.pending;PPX.pending=null;if(ppOwner()!==p.src||!S.fp)return;
 if(PPX.cross)ppEnd();let shot=null;try{shot=ppShot();}catch(_){}
 PPX.cross={shot,switching:true,prepared:p.prepared,timer:0};
 try{p.fn();
  const e=p.e;if(e&&S.visit===e.id&&S.lastArrivalDoor===e.dst&&p.d?.n){const f=Math.atan2(-e.dst.n[0],-e.dst.n[1]),a=Math.atan2(p.d.n[0],p.d.n[1]),off=Math.atan2(Math.sin(p.yaw-a),Math.cos(p.yaw-a)),delta=Math.atan2(Math.sin(F.yaw-f),Math.cos(F.yaw-f));
   /* Em um corredor apertado, pzPouso conserva a escolha de direção que não encosta na antepara. */
   if(Math.abs(delta)<.55&&Math.abs(off)<.65)F.yaw=f+off;F.pitch=Math.max(-1.2,Math.min(1.2,p.pitch));}
 }catch(err){console.error('Travessia de porta',err);ppEnd();return;}
 if(PPX.cross){PPX.cross.switching=false;PPX.cross.timer=setTimeout(ppEnd,2200);}return;
 }
 if(PPX.cross&&!PPX.cross.switching)ppEnd();
}
{const style=document.createElement('style');style.textContent='#wait.ppKeep:not(.err){background:rgba(26,25,24,.28)!important}';document.head.appendChild(style);}
S.ppOk=1;
