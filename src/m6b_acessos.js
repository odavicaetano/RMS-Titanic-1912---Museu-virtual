
/* ===== portas externas, passagem entre o convés e os ambientes internos e o mecanismo da âncora =====
   Vãos recortados no próprio modelo (sem mexer nos arquivos) e folhas de aço lisas, na mesma pintura branca das anteparas.
   Documentado (relatório britânico de 1912): refeitórios e máquinas da âncora no convés C, sob o castelo de proa; entrada da 3ª classe sob o
   tombadilho; entrada da 1ª classe e casa da entrada da 2ª classe no convés dos Botes. Reconstrução: a posição exata, a largura e o sentido de abertura de cada
   porta, o vestíbulo atrás das portas da proa e o caminho da amarra dentro da sala. */
(function(){if(!GL||!WALK.ponte||!WALK.caldeiras||!CMD.sLeaf)return;
 const A=CMD.acc={},ag=G();root.add(ag);A.g=ag;const Wp=WALK.ponte,Wc=WALK.caldeiras;Wp.spots=Wp.spots||{};
 /* x0,x1,y0,y1,z0,z1 */
 const BX=[];const cut=(...b)=>BX.push(b);
 const bow=[6.05,6.95],BF=21.66,PX=-98.4,PF=21.35;
 [-1,1].forEach(s=>{const o=(a,b)=>s>0?[a,b]:[-b,-a];cut(95.9,98.6,21.64,23.62,...o(...bow));cut(-98.75,-97.85,21.3,23.3,...o(3.3,4.2));});
 cut(37.0,37.86,28.93,30.93,7.9,8.6);cut(36.82,37.68,28.93,30.93,-8.8,-8.1);cut(-59,-58,28.63,30.53,-.43,.43);
 const V6=new T.Vector3(),lo=BX.map(b=>V(b[0],b[2],b[4])),hi=BX.map(b=>V(b[1],b[3],b[5]));while(lo.length<8){lo.push(V(0,-99,0));hi.push(V(0,-99,0));}
 const U=A.cut={inv:{value:new T.Matrix4()},on:{value:1}},bb=BX.map((b,i)=>new T.Box3(lo[i],hi[i]));
 root.updateMatrixWorld(true);const inv=new T.Matrix4().copy(root.matrixWorld).invert(),mats=new Map();
 items.filter(i=>i.id==='casco'||i.id==='superestrutura').forEach(it=>it.o.traverse(o=>{if(!o.isMesh||!o.geometry||Array.isArray(o.material))return;
  const b=new T.Box3().setFromObject(o).applyMatrix4(inv);if(!bb.some(q=>q.intersectsBox(b)))return;const old=o.material;let m=mats.get(old);
  if(!m){m=old.clone();const pv=old.onBeforeCompile,pk=old.customProgramCacheKey&&old.customProgramCacheKey();
   m.onBeforeCompile=(sh,r)=>{if(pv)pv.call(m,sh,r);sh.uniforms.uDbInv=U.inv;sh.uniforms.uDbOn=U.on;sh.uniforms.uDbLo={value:lo};sh.uniforms.uDbHi={value:hi};
    if(!/vCutW/.test(sh.vertexShader))sh.vertexShader='varying vec3 vCutW;\n'+sh.vertexShader.replace('#include <worldpos_vertex>','#include <worldpos_vertex>\nvCutW=(modelMatrix*vec4(transformed,1.)).xyz;');
    sh.fragmentShader=(/varying vec3 vCutW/.test(sh.fragmentShader)?'':'varying vec3 vCutW;\n')+'uniform mat4 uDbInv;uniform float uDbOn;uniform vec3 uDbLo[8];uniform vec3 uDbHi[8];\n'+
     sh.fragmentShader.replace('void main() {','void main() {\nif(uDbOn>.5){vec3 dq=(uDbInv*vec4(vCutW,1.)).xyz;for(int i=0;i<8;i++){if(all(greaterThan(dq,uDbLo[i]))&&all(lessThan(dq,uDbHi[i])))discard;}}');};
   m.customProgramCacheKey=()=>(pk||'')+'dbx';m.clippingPlanes=old.clippingPlanes;mats.set(old,m);}
  if(o.userData.real===old)o.userData.real=m;o.material=m;}));
 const wh=new T.MeshStandardMaterial({color:0xeeebe2,roughness:.6,metalness:.1,clippingPlanes:CLIP}),pnt=M(0xd8d2c2,{roughness:.86,side:DS}),flo=new T.MeshStandardMaterial({map:plateT,metalness:.4,roughness:.6,color:0xa6aaad}),blk=new T.MeshBasicMaterial({color:0x000000});
 const box=(p,x0,x1,y0,y1,z0,z1,m)=>{const b=new T.Mesh(new T.BoxGeometry(Math.abs(x1-x0),Math.abs(y1-y0),Math.abs(z1-z0)),m);b.position.set((x0+x1)/2,(y0+y1)/2,(z0+z1)/2);b.userData.noEdge=true;p.add(b);return b;};
 const door=(x,y,z,w,h,ry,open,n,lp,lm,o)=>{const hp=G();hp.position.set(x,y,z);ag.add(hp);CMD.sLeaf(hp,w,h,ry);const cx=x+Math.cos(ry)*w/2,cz=z-Math.sin(ry)*w/2,d=Object.assign({h:hp,a:0,open,c:V(cx,y,cz),lab:lp,n,lp,lm,lat:.9,ext:1},o||{});CMD.doors.push(d);return d;};
 /* ---- proa: uma porta de cada bordo na antepara do castelo, por fora da escada; vestíbulo até os refeitórios ---- */
 const vg=G();vg.visible=false;root.add(vg);A.v=vg;
 [-1,1].forEach(s=>{const z0=5.35,X0=96.2,X1=99.15,hw=x=>hb(x,22.4)-.16,o=(a,b)=>s>0?[a,b]:[-b,-a];
  door(96.13,BF,s*6.94,.88,1.94,s*PI/2,s*1.45,[-1,0],'Convés da proa','Castelo de proa · refeitórios',{int:1});
  [[bow[0]-.06,bow[0]],[bow[1],bow[1]+.06]].forEach(q=>box(ag,96.08,96.24,BF-.02,23.68,s*q[0],s*q[1],wh));box(ag,96.08,96.24,23.62,23.68,s*(bow[0]-.06),s*(bow[1]+.06),wh);box(ag,95.95,96.24,BF-.09,BF,s*bow[0],s*bow[1],wh);
  box(vg,X0,98.93,BF-.03,BF,s*z0,s*(hw(97)+.1),flo);box(vg,98.9,98.94,21.36,BF,s*z0,s*hw(99),wh);box(vg,98.93,99.55,21.33,21.37,s*z0,s*hw(99),flo);
  box(vg,X0,X1,21.4,24.42,s*(z0-.05),s*z0,pnt);box(vg,X0,X1,24.38,24.42,s*z0,s*hw(97),pnt);
  {const P=[],I=[];for(let i=0;i<=4;i++){const x=X0+(X1-X0)*i/4;P.push(x,21.3,s*hw(x),x,24.42,s*hw(x));}for(let i=0;i<4;i++){const a=i*2;I.push(a,a+2,a+1,a+1,a+2,a+3);}const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(P,3));g.setIndex(I);g.computeVertexNormals();vg.add(new T.Mesh(g,pnt));}
  box(vg,X0,X0+.04,21.4,24.42,s*z0,s*(bow[0]-.03),pnt);box(vg,X0,X0+.04,21.4,24.42,s*(bow[1]+.03),s*hw(96.3),pnt);box(vg,X0,X0+.04,23.62,24.42,s*bow[0],s*bow[1],pnt);
  const y=({x})=>x<98.93?BF:21.4,din=({x,z})=>{const a=Math.abs(z);if(a>hw(x)-.4)return NaN;return x<98.93?BF:21.4;};
  [Wp.surf,Wc.surf].forEach(q=>q.push([95.5,96.5,...o(6.17,6.83),y],[96.4,98.95,...o(z0+.3,9),din],[98.9,99.7,...o(6.13,6.87),y]));Wp.surf.push([99.6,101.2,...o(3.6,9),din]);});
 /* ---- popa: entrada da 3ª classe sob o tombadilho ---- */
 [-1,1].forEach(s=>{door(-98.36,21.33,s*4.19,.88,1.94,s*PI/2,-s*1.45,[1,0],'Convés da popa','Entrada da 3ª classe',{int:1});const o=(a,b)=>s>0?[a,b]:[-b,-a];
  [[3.24,3.3],[4.2,4.26]].forEach(q=>box(ag,-98.5,-98.33,21.3,23.36,s*q[0],s*q[1],wh));box(ag,-98.5,-98.33,23.3,23.36,s*3.24,s*4.26,wh);
  box(ag,-98.4,-97.98,20.8,21.12,s*3.28,s*4.22,wh);box(ag,-98.6,-98.33,21.28,21.33,s*3.3,s*4.2,wh);
  [Wp.surf,Wc.surf].forEach(q=>q.push([-98.32,-97.5,...o(3.4,4.1),({x})=>x>-97.98?20.88:21.12],[-98.75,-98.3,...o(3.4,4.1),PF+.05]));Wp.surf.push([-100.8,-98.65,...o(1.6,4.2),PF+.05]);});
 /* ---- vestíbulos curtos das casas do convés dos Botes: escuros, porque a sala é outro cenário ---- */
 const vest=(x0,x1,y,y1,z0,z1)=>{const g=new T.BoxGeometry(x1-x0,y1-y,z1-z0),m=new T.Mesh(g,new T.MeshBasicMaterial({color:0x0b0805,side:T.BackSide}));m.position.set((x0+x1)/2,(y+y1)/2,(z0+z1)/2);m.userData.noEdge=true;ag.add(m);};
 [[1,36.98,8.36,'esc_b','Entrada da 1ª classe'],[-1,36.8,-8.53,'esc_e','Entrada da 1ª classe']].forEach(q=>{const s=q[0],x=q[1],z=q[2],y=28.95;door(x+.02,y,z+s*.03,.86,1.96,0,-s*1.45,[0,s],'Convés dos Botes',q[4]);CMD.doors[CMD.doors.length-1].lp=q[4];CMD.doors[CMD.doors.length-1].lm='Convés dos Botes';
  vest(x,x+.9,y-.01,y+2,s>0?z-1.7:z+.02,s>0?z-.02:z+1.7);[[x-.05,x],[x+.88,x+.93]].forEach(b=>box(ag,b[0],b[1],y,y+2.04,z-.05,z+.05,wh));box(ag,x-.05,x+.93,y+1.98,y+2.04,z-.05,z+.05,wh);
  Wp.surf.push([x+.12,x+.78,s>0?z-1.3:z-.9,s>0?z+.9:z+1.3,y+.02]);Wp.doors.push({p:[x+.44,y,z-s*1.2],n:[0,s],t:'escadaria',as:'w:ponte:'+q[3]});Wp.spots[q[3]]=[[x+.44,y,z+s*1.7],s>0?PI:0];});
 {const x=-58.27,y=28.63;door(x+.03,y,.43,.86,1.86,PI/2,-1.45,[1,0],'Entrada da 2ª classe','Convés dos Botes');vest(x-1.7,x-.02,y-.01,y+1.9,-.44,.44);[[-.49,-.43],[.43,.49]].forEach(b=>box(ag,x-.05,x+.05,y,y+1.95,b[0],b[1],wh));box(ag,x-.05,x+.05,y+1.89,y+1.95,-.49,.49,wh);
  Wp.surf.push([x-1.3,x+.7,-.33,.33,y+.02]);Wp.doors.push({p:[x-1.2,y,0],n:[1,0],t:'escada2',as:'w:ponte:esc2'});Wp.spots.esc2=[[x+.65,y,-.2],PI];}
 /* ---- escadas de mão da popa (convés B ao A): sobe-se andando de frente para elas, devagar ---- */
 [-1,1].forEach(s=>{const r=[-78.5,-77.72,s>0?6.6:-7.4,s>0?7.4:-6.6,({x})=>23.17+2.65*Math.max(0,Math.min(1,(x+78.42)/.7))];r.up=1;r.slow=1;Wp.surf.push(r);});
 /* ---- mecanismo da âncora, visto da sala das máquinas do molinete ---- */
 if(CMD.wind&&GLX.anc){const wg=CMD.wind.g,CY=21.35,YT=24.4,link=new T.TorusGeometry(.11,.036,6,10);link.scale(1,1.6,1);const cm=M(0x4a4038,{metalness:.55,roughness:.55}),iron=M(0x2a2b2d,{metalness:.5,roughness:.5}),pip=M(0x3a3c3e,{metalness:.4,roughness:.5,side:DS});
  const N=26,runs=[];A.runs=runs;const run=(p0,p1,sg)=>{const m=new T.InstancedMesh(link,cm,N);m.frustumCulled=false;m.userData.chain=1;wg.add(m);const d=p1.clone().sub(p0),L=d.length();d.normalize();runs.push({m,p0,d,L,sg,q:new T.Quaternion().setFromUnitVectors(V(0,1,0),d)});};
  GLX.anc.forEach(a=>{const d=a.A0.clone().sub(a.H).normalize(),t1=(YT+.1-a.H.y)/d.y,t0=(CY-.1-a.H.y)/d.y,p0=a.H.clone().addScaledVector(d,t0),p1=a.H.clone().addScaledVector(d,t1);
   /* tubo do escovém em meia-cana (corte didático), com colares no piso e no teto */
   {const L=p0.distanceTo(p1),p=new T.Mesh(new T.CylinderGeometry(.5,.5,L,22,1,true,-PI*.02,PI*1.04),pip);p.position.copy(p0).add(p1).multiplyScalar(.5);p.quaternion.setFromUnitVectors(V(0,1,0),d);wg.add(p);
    [[CY+.04,.62],[YT-.05,.6]].forEach(q=>{const c=new T.Mesh(new T.TorusGeometry(q[1]-.06,.07,8,24),iron),t=(q[0]-a.H.y)/d.y;c.position.copy(a.H).addScaledVector(d,t);c.rotation.x=PI/2;wg.add(c);});}
   run(p0,p1,-1);runs[runs.length-1].off=t0;
   const x=y=>118.6+(y-(CY+YT)/2)*-.12;run(V(x(CY-.1),CY-.1,a.s*2.3),V(x(YT+.1),YT+.1,a.s*2.3),1);});
  A.sp={k:0,v:0};
  /* tocar na máquina ou na amarra aciona a âncora */
  A.hit=box(wg,113.9,118.1,CY,CY+1.5,-2.7,2.7,new T.MeshBasicMaterial({visible:false}));A.hit.userData.chain=1;}
 /* botão da âncora na própria sala */
 {const b=document.createElement('button');b.className='btn hot';b.id='ancIn';b.dataset.act='anc';b.style.cssText='position:absolute;left:50%;transform:translateX(-50%);bottom:calc(18px + env(safe-area-inset-bottom,0px));z-index:6;display:none;width:auto;white-space:nowrap';b.addEventListener('click',e=>{e.stopPropagation();ancToggle();});(document.getElementById('where')||document.body).parentNode.appendChild(b);A.btn=b;}
 A.fn=V6;})();
/* troca entre o passeio do convés e o dos ambientes internos, no mesmo ponto do navio: um piscar curto cobre a mudança de luz */
function accSwap(to){const A=CMD.acc;if(A.sw)return;A.sw=1;fadeDo(()=>{A.sw=0;if((to==='ponte'?'caldeiras':'ponte')!==S.walk||S.visit)return;const p=F.p.clone(),y=F.yaw,pt=F.pitch;F.fovT=fpFov('deck');
 /* setMode encerra o passeio anterior; posição e olhar são repostos em seguida */
 S.swap=1;try{setMode(to==='ponte'?'navio':'maq',true);}finally{S.swap=0;}S.walk=to;S.fp=true;F.p.copy(p);F.yaw=y;F.pitch=pt;F.ys=undefined;if(to==='ponte'){const rq=walkRequest;navLoad(()=>{if(rq!==walkRequest||S.walk!=='ponte')return;navMarkers();kelvinInit();applyLook();});}else CMD.doors.forEach(d=>{if(d.int&&d.h){d.a=0;d.force=false;d.h.rotation.y=0;}});applyLook();});}
const _aq3=new T.Quaternion(),_ap3=new T.Vector3();
function accStep(dt){const A=CMD.acc;if(!A)return;A.cut.inv.value.copy(root.matrixWorld).invert();const ex=S.ex>.01;A.cut.on.value=ex?0:1;A.g.visible=!ex&&!S.bp;
 const w=!S.visit&&!S.gavea&&!S.lad?S.walk:null,p=F.p,nb=w==='ponte'&&p.x>90&&p.x<103&&p.y>20&&p.y<23.4,np=w==='ponte'&&p.x<-92&&p.x>-103&&p.y>20&&p.y<23.4;
 if(nb||np){CMD.needMg=1;if(nb&&CMD.mess)CMD.mess.g.visible=true;if(np&&CMD.popa)CMD.popa.g.visible=true;}A.v.visible=nb||(w==='caldeiras'&&(CMD.zk==='mess'));
 if(w==='ponte'){if(p.y>20.5&&p.y<23){if(p.x>99.9&&p.x<103&&Math.abs(p.z)>3.5)accSwap('caldeiras');else if(p.x<-99.15&&p.x>-103&&Math.abs(p.z)<4.4)accSwap('caldeiras');}}
 else if(w==='caldeiras'&&p.y>20.5){if(p.x>95&&p.x<99.3)accSwap('ponte');else if(p.x>-98.85&&p.x<-96)accSwap('ponte');}
 /* mecanismo: a amarra sobe do paiol e desce pelo escovém na velocidade da âncora; ao recolher, as máquinas e os eixos giram */
 const on=w==='caldeiras'&&CMD.zk==='wind';if(A.btn){const v=on&&GLX.anc?'block':'none';if(A.btn.style.display!==v){A.btn.style.display=v;if(on)ancUI();}}
 if(on&&A.runs){const o=ANC.out||0,do_=A.po===undefined?0:o-A.po;A.po=o;A.runs.forEach(r=>{let n=0;const P=.29,s0=r.sg<0?r.off:0;
   /* escovém: elos contados a partir do anete da âncora; paiol: mesmos elos, em sentido contrário */
   const a0=r.sg<0?o+s0:-o,k0=Math.ceil(a0/P);for(let k=k0;n<26;k++){const t=k*P-a0;if(t>r.L)break;if(r.sg<0&&k<0)continue;_aq3.setFromAxisAngle(r.d,k&1?PI/2:0).multiply(r.q);_am.compose(_ap3.copy(r.p0).addScaledVector(r.d,t),_aq3,_as);r.m.setMatrixAt(n++,_am);}
   r.m.count=n;r.m.instanceMatrix.needsUpdate=true;});
  if(ANC.dir<0)A.sp.k+=Math.abs(do_)*1.6;const R=CMD.wind.rot;if(R){R.forEach(q=>{if(q.y)q.o.rotation.y=A.sp.k*q.y;else if(q.z)q.o.rotation.z=A.sp.k*q.z;else q.o.position.x=.12*Math.sin(A.sp.k*2+q.p);});}}}
