/* pá de carvão (as figuras humanas saíram das salas de caldeiras): peça rígida em escala real, cerca de 1,4 m - lâmina côncava de aço,
   soquete, cabo de madeira e empunhadura em D. Referencial: origem no centro da lâmina, +y ao longo do cabo (rumo à empunhadura), face
   côncava para +z. As peças de cada material são unidas numa geometria só; todas as pás são desenhadas com duas malhas instanciadas. */
const SHV=(()=>{const ss=(x,a,b)=>{const u=Math.max(0,Math.min(1,(x-a)/(b-a)));return u*u*(3-2*u);};
 const merge=list=>{const P=[],N=[];list.forEach(([g,m])=>{const q=g.index?g.toNonIndexed():g.clone();q.applyMatrix4(m);const p=q.attributes.position,n=q.attributes.normal;for(let i=0;i<p.count;i++){P.push(p.getX(i),p.getY(i),p.getZ(i));N.push(n.getX(i),n.getY(i),n.getZ(i));}});
  const o=new T.BufferGeometry();o.setAttribute('position',new T.Float32BufferAttribute(P,3));o.setAttribute('normal',new T.Float32BufferAttribute(N,3));o.computeBoundingSphere();return o;};
 const mt=(x,y,z,rz)=>new T.Matrix4().compose(V(x,y,z),new T.Quaternion().setFromEuler(new T.Euler(0,0,rz||0)),V(1,1,1));
 const bl=new T.PlaneGeometry(.29,.37,8,6),bp=bl.attributes.position;
 for(let i=0;i<bp.count;i++){const x=bp.getX(i),y=bp.getY(i),u=x/.145,v=(.185-y)/.37,tp=1-.28*ss(v,.6,1)*u*u;bp.setXYZ(i,x*tp,y,.05*u*u*(1-.35*v)+.04*(1-ss(v,0,.2)));}
 bl.computeVertexNormals();
 const steel=merge([[bl,mt(0,0,0)],[new T.CylinderGeometry(.021,.034,.16,10),mt(0,.24,.036)],[new T.CylinderGeometry(.007,.007,.13,6),mt(-.03,1.13,.03,.42)],[new T.CylinderGeometry(.007,.007,.13,6),mt(.03,1.13,.03,-.42)]]);
 const wood=merge([[new T.CylinderGeometry(.016,.019,.8,10),mt(0,.7,.03)],[new T.CylinderGeometry(.016,.016,.13,8),mt(0,1.19,.03,PI/2)]]);
 return{steel,wood,mS:new T.MeshStandardMaterial({color:0x4a4d52,metalness:.7,roughness:.4,side:T.DoubleSide}),mW:M(0x6e4d2c,{roughness:.78,metalness:0})};})();
/* carvão: pedras irregulares (icosaedros deformados, 5 formas), material escuro com leve brilho; montes com base achatada */
const COAL=(()=>{const g=[];for(let k=0;k<5;k++){const ge=new T.IcosahedronGeometry(.13,1),p=ge.attributes.position,sx=.8+((k*37)%7)*.08,sy=.55+((k*53)%5)*.09,sz=.75+((k*29)%6)*.07;
  for(let i=0;i<p.count;i++){const x=p.getX(i),y=p.getY(i),z=p.getZ(i),f=1+.28*Math.sin(x*31+k*7)*Math.sin(y*27+k*3)+.16*Math.sin(z*43+x*11+k);p.setXYZ(i,x*sx*f,y*sy*f,z*sz*f);}ge.computeVertexNormals();g.push(ge);}
 return{g:g,m:new T.MeshStandardMaterial({color:0x111214,roughness:.58,metalness:.12,flatShading:true})};})();
/* pedras de poucas faces para a superfície dos montes (milhares de instâncias) e fragmentos pequenos para o carvão esparso no chão */
COAL.h=[0,1,2,3].map(k=>{const ge=new T.IcosahedronGeometry(.13,0),p=ge.attributes.position;for(let i=0;i<p.count;i++){const x=p.getX(i),y=p.getY(i),z=p.getZ(i),f=1+.25*Math.sin(x*31+k*7)*Math.sin(y*23+k*3)+.12*Math.cos(z*17+k);p.setXYZ(i,x*f,y*f*.78,z*f);}ge.computeVertexNormals();return ge;});
COAL.s=[0,1,2].map(k=>{const ge=new T.IcosahedronGeometry(.13,0),p=ge.attributes.position;for(let i=0;i<p.count;i++){const x=p.getX(i),y=p.getY(i),z=p.getZ(i),f=1+.22*Math.sin(x*29+k*5)*Math.sin(y*23+k);p.setXYZ(i,x*f,y*f*.6,z*f*.85);}ge.computeVertexNormals();return ge;});
/* sombra de contato: mancha escura e macia no piso (textura radial compartilhada) */
const SHDT=ctex(64,64,(c,w,h)=>{const g=c.createRadialGradient(32,32,2,32,32,32);g.addColorStop(0,'rgba(255,255,255,1)');g.addColorStop(.55,'rgba(255,255,255,.55)');g.addColorStop(1,'rgba(255,255,255,0)');c.fillStyle=g;c.fillRect(0,0,w,h);});
const SHDM=new T.MeshBasicMaterial({color:0x000000,map:SHDT,transparent:true,opacity:.6,depthWrite:false,polygonOffset:true,polygonOffsetFactor:-2,polygonOffsetUnits:-2});
/* montes de carvão: base larga e irregular, pedras na superfície em cinzas levemente variados, fragmentos esparsos no chão ao redor e
   sombra de contato. Tudo instanciado: as mesmas formas servem para todos os montes. list: [x, z, raio, altura] */
function coalHeaps(list,parent,FY){FY=FY||1.8;let sd=11;const rnd=()=>{sd=(sd*16807)%2147483647;return sd/2147483647;};const m4=new T.Matrix4(),q=new T.Quaternion(),e=new T.Euler(),c=new T.Color(),q0=new T.Quaternion();
 const bg=new T.ConeGeometry(1,1,16,4,true),bp=bg.attributes.position;
 for(let i=0;i<bp.count;i++){const x=bp.getX(i),z=bp.getZ(i),t=bp.getY(i)+.5,a=Math.atan2(z,x),k=1+.13*Math.sin(a*3+.4)+.07*Math.sin(a*5+1.3)+(t>.1&&t<.9?.05*Math.sin(a*9):0),y=1-Math.pow(1-t,1.6);
  bp.setXYZ(i,x*k,y*(1+.08*Math.sin(a*4)*Math.min(1,t*4)),z*k);}
 bg.computeVertexNormals();
 const base=new T.InstancedMesh(bg,new T.MeshStandardMaterial({color:0x060607,roughness:.93,metalness:.04,flatShading:true}),list.length);
 const sh=new T.InstancedMesh(new T.PlaneGeometry(1,1).rotateX(-PI/2),SHDM,list.length);
 const nL=list.map(L=>Math.round(12+28*L[2])),nF=list.map(L=>Math.round(4+8*L[2])),sum=a=>a.reduce((u,v)=>u+v,0);
 const ims=COAL.h.map(ge=>{const im=new T.InstancedMesh(ge,COAL.m,sum(nL));im.count=0;return im;}),fms=COAL.s.map(ge=>{const im=new T.InstancedMesh(ge,COAL.m,sum(nF));im.count=0;return im;});
 const put=(im,p,s,v)=>{e.set(rnd()*6,rnd()*6,rnd()*6);q.setFromEuler(e);m4.compose(p,q,V(s,s*(.8+rnd()*.3),s));im.setMatrixAt(im.count,m4);c.setRGB(v,v,v*1.04);im.setColorAt(im.count,c);im.count++;};
 list.forEach((L,i)=>{const [x,z,R,H]=L;e.set(0,rnd()*6.28,0);q.setFromEuler(e);m4.compose(V(x,FY-.01,z),q,V(R,H,R*(.82+rnd()*.3)));base.setMatrixAt(i,m4);
  m4.compose(V(x,FY+.004,z),q0,V(R*2.9,1,R*2.9));sh.setMatrixAt(i,m4);
  for(let k=0;k<nL[i];k++){const r=Math.sqrt(rnd())*R*.93,a=rnd()*6.283,y=FY+H*(1-Math.pow(r/R,1.6))+.012,s=.36+rnd()*.46;put(ims[(k+i)%ims.length],V(x+Math.cos(a)*r,y,z+Math.sin(a)*r),s,.55+rnd()*.45);}
  for(let k=0;k<nF[i];k++){const r=R*(1.02+rnd()*.85),a=rnd()*6.283,s=.22+rnd()*.22;put(fms[k%fms.length],V(x+Math.cos(a)*r,FY+.012,z+Math.sin(a)*r),s,.5+rnd()*.4);}});
 [base,sh].concat(ims,fms).forEach(im=>{im.instanceMatrix.needsUpdate=true;if(im.instanceColor)im.instanceColor.needsUpdate=true;im.frustumCulled=false;parent.add(im);});}
/* ===== MÓDULO 2 - caldeiras, carvão, máquinas alternativas, turbina, eixos, dínamos ===== */
const BRX=CALNAV.BRX;           // salas 6…1 (centro x, nº de caldeiras); a nº 1, de face simples, fica junto à antepara de ré, com a praça de fornalhas a vante
const fireMats=[],xrayMats=[],flows={live:[],exp:[],lp:[],flue:[]},E0=new T.Quaternion();
/* frentes das caldeiras: [x da face, z, sentido (+1 vante, −1 ré)]; fornalhas: [x da face, z, sentido, sala, caldeira, posição −1/0/+1] */
const CALD={fronts:[],fd:[],rigs:[],door:null,doorM:null,shell:[]};
const dialT=ctex(64,64,(c,w,h)=>{c.fillStyle='#efe8d6';c.beginPath();c.arc(32,32,31,0,7);c.fill();c.strokeStyle='#2a2a2a';c.lineWidth=2;for(let i=0;i<=10;i++){const a=PI*.75+i*PI*.15;c.beginPath();c.moveTo(32+Math.cos(a)*23,32+Math.sin(a)*23);c.lineTo(32+Math.cos(a)*29,32+Math.sin(a)*29);c.stroke();}
 c.strokeStyle='#111';c.lineWidth=3;c.beginPath();c.moveTo(32,32);const a=PI*.75+7.2*PI*.15;c.lineTo(32+Math.cos(a)*21,32+Math.sin(a)*21);c.stroke();});
{const g=G(),dbl=[],sgl=[],fd=CALD.fd,fr=CALD.fronts;
 CALNAV.boilers.forEach(b=>{const single=b.room===5;(single?sgl:dbl).push([b.x,b.z]);(single?[1]:[1,-1]).forEach(d=>{const x=b.x+d*b.hl;fr.push([x,b.z,d]);[-1,0,1].forEach(o=>fd.push([x,b.z+o*1.35,d,b.room,b.k,o]));});});
 const sm=M(0x5b3a2e,{metalness:.35,roughness:.6,transparent:true,opacity:1}),m4=new T.Matrix4(),Q=new T.Quaternion().setFromAxisAngle(V(0,0,1),PI/2),E=new T.Quaternion();
 const mk=(arr,len)=>{const im=new T.InstancedMesh(new T.CylinderGeometry(2.4,2.4,len,26),sm,arr.length);arr.forEach((p,i)=>{m4.compose(V(p[0],4.6,p[1]),Q,V(1,1,1));im.setMatrixAt(i,m4);});im.userData.xr=true;g.add(im);CALD.shell.push(im);
  const sd=new T.InstancedMesh(new T.BoxGeometry(len*.7,.7,3.6),mIron,arr.length);arr.forEach((p,i)=>{m4.compose(V(p[0],2,p[1]),E,V(1,1,1));sd.setMatrixAt(i,m4);});g.add(sd);};
 mk(dbl,6.1);mk(sgl,3.6);
 /* frentes: tampo escuro, caixa de fumaça com duas portas e fechos, manômetro e colunas de nível; em cada fornalha, a frente redonda com
    aro, a porta (dobradiça de um lado, fecho do outro, respiros por onde se vê o brilho) e a porta do cinzeiro embaixo. O brilho do fogo
    fica atrás da porta: aparece inteiro quando ela se abre. */
 const QF=new T.Quaternion().setFromAxisAngle(V(0,1,0),PI/2),QB=new T.Quaternion().setFromAxisAngle(V(0,1,0),-PI/2),qf=d=>d>0?QF:QB,one=V(1,1,1);
 const inst=(geo,mat,n,f)=>{const im=new T.InstancedMesh(geo,mat,n);for(let i=0;i<n;i++){f(i,m4);im.setMatrixAt(i,m4);}im.instanceMatrix.needsUpdate=true;g.add(im);return im;};
 const front=M(0x2a2927,{metalness:.42,roughness:.55}),ironD=M(0x242628,{metalness:.5,roughness:.48}),sbd=M(0x33363a,{metalness:.45,roughness:.45});
 inst(new T.CircleGeometry(2.38,40),front,fr.length,(i,m)=>{const f=fr[i];m.compose(V(f[0]+f[2]*.004,4.6,f[1]),qf(f[2]),one);});
 inst(new T.BoxGeometry(.34,1.4,3.7),ironD,fr.length,(i,m)=>{const f=fr[i];m.compose(V(f[0]+f[2]*.17,5.6,f[1]),E,one);});
 inst(new T.BoxGeometry(.03,1.12,1.68),sbd,fr.length*2,(i,m)=>{const f=fr[i>>1];m.compose(V(f[0]+f[2]*.355,5.6,f[1]+(i&1?.9:-.9)),E,one);});
 inst(new T.BoxGeometry(.045,.05,.2),mIron,fr.length*4,(i,m)=>{const f=fr[i>>2],s=(i>>1)&1?1:-1;m.compose(V(f[0]+f[2]*.38,(i&1)?6:5.2,f[1]+s*.12),E,one);});
 inst(new T.CylinderGeometry(.13,.13,.06,20),mBrass,fr.length,(i,m)=>{const f=fr[i];m.compose(V(f[0]+f[2]*.03,6.62,f[1]+.6),Q,one);});
 inst(new T.CircleGeometry(.11,20),new T.MeshStandardMaterial({map:dialT,roughness:.45}),fr.length,(i,m)=>{const f=fr[i];m.compose(V(f[0]+f[2]*.062,6.62,f[1]+.6),qf(f[2]),one);});
 inst(new T.CylinderGeometry(.028,.028,.62,8),mBrass,fr.length*2,(i,m)=>{const f=fr[i>>1];m.compose(V(f[0]+f[2]*.09,4.55,f[1]+(i&1?1.62:-1.62)),E,one);});
 const nF=fd.length,fx=(p,o)=>p[0]+p[2]*o;
 inst(new T.CircleGeometry(.56,24),ironD,nF,(i,m)=>{const p=fd[i];m.compose(V(fx(p,.008),3.3,p[1]),qf(p[2]),one);});
 inst(new T.TorusGeometry(.56,.03,4,24),mIron,nF,(i,m)=>{const p=fd[i];m.compose(V(fx(p,.012),3.3,p[1]),qf(p[2]),one);});
 const fireT=ctex(64,48,(c,w,h)=>{let sd=7;const rn=()=>{sd=(sd*16807)%2147483647;return sd/2147483647;};const g=c.createRadialGradient(32,30,2,32,26,36);g.addColorStop(0,'#fff6c8');g.addColorStop(.35,'#ffc552');g.addColorStop(.7,'#e8641c');g.addColorStop(1,'#5a1606');c.fillStyle=g;c.fillRect(0,0,w,h);
  for(let i=0;i<26;i++){const x=rn()*w,y=h*.45+rn()*h*.55,r=1.5+rn()*4;c.fillStyle='rgba(40,8,0,'+(.25+rn()*.45)+')';c.beginPath();c.ellipse(x,y,r*1.4,r,rn()*3,0,7);c.fill();}});
 const fm=new T.MeshStandardMaterial({color:0x331100,emissive:0xffffff,emissiveMap:fireT,emissiveIntensity:1,side:DS}),fi=inst(new T.PlaneGeometry(.4,.3),fm,nF,(i,m)=>{const p=fd[i];m.compose(V(fx(p,.016),3.42,p[1]),qf(p[2]),one);});
 fi.userData.keep=true;fi.userData.fire=true;part(fi,'fornalha');
 inst(new T.BoxGeometry(.035,.2,.46),ironD,nF,(i,m)=>{const p=fd[i];m.compose(V(fx(p,.026),2.8,p[1]),E,one);});
 /* porta da fornalha com fecho e respiros: as três peças acompanham o giro na dobradiça (lado de fora da fileira); abre para a praça */
 const _dq=new T.Quaternion(),_dv=new T.Vector3(),_dh=new T.Vector3(),_dy=V(0,1,0),_ov=new T.Vector3();
 CALD.doorM=(i,a,m,off)=>{const p=fd[i],d=p[2],hs=p[5]>=0?1:-1;_dq.setFromAxisAngle(_dy,-d*hs*a);_dh.set(fx(p,.0425),3.42,p[1]+hs*.23);_dv.set(0,0,-hs*.23);if(off)_dv.add(off(d,hs));_dv.applyQuaternion(_dq).add(_dh);return m.compose(_dv,_dq,one);};
 const OL=(d,hs)=>_ov.set(d*.032,-.03,-hs*.16),OV=(d,hs)=>_ov.set(d*.025,.1,0);
 const dr=inst(new T.BoxGeometry(.045,.34,.46),M(0x2f3134,{metalness:.55,roughness:.42}),nF,(i,m)=>CALD.doorM(i,0,m));
 const lat=inst(new T.BoxGeometry(.03,.04,.11),mBrass,nF,(i,m)=>CALD.doorM(i,0,m,OL));
 const vent=inst(new T.BoxGeometry(.008,.045,.32),new T.MeshStandardMaterial({color:0x331100,emissive:0xff6a1a,emissiveIntensity:1}),nF,(i,m)=>CALD.doorM(i,0,m,OV));vent.userData.fire=true;
 [dr,lat,vent].forEach(o=>part(o,'fornalha'));CALD.door={dr,lat,vent,OL,OV};
 add('caldeira',g,{ex:V(0,-28,0),layer:'maq',clip:false});
 /* carvoeiras transversais junto às anteparas: uma de cada bordo, com a passagem da porta estanque entre elas (depoimento de Barrett) */
 const cb=G();[66,47,29.6,12,-5.4,-22].forEach((x,i)=>{[-1,1].forEach(d=>{if(i===0&&d>0)return;[-1,1].forEach(s=>{const ge=new T.BoxGeometry(1.5,6.4,10.25,2,2,7),p=ge.attributes.position;for(let k=0;k<p.count;k++)if(p.getY(k)>2)p.setY(k,p.getY(k)-Math.random()*1.6);ge.computeVertexNormals();const m=new T.Mesh(ge,mCoal);m.position.set(x+d*1,5,s*5.875);cb.add(m);});});});
 add('carvao',cb,{shell:true,layer:'int'});
 const up=G(),mu=M(0x2b2e31,{transparent:true,opacity:.5,side:DS,depthWrite:false});
 BRX.forEach((b,bi)=>{const fx=FX[bi>>1];[-6,0,6].forEach(z=>rod(V(b[0],7.2,z),V(fx+(b[0]>fx?1.2:-1.2),20,z*.25),1.1,1,mu,up,10));flows.flue.push([V(b[0],7.2,0),V(fx,20,0),V(fx-.3,DY.BT+3,0),funnelTops[bi>>1]]);});
 FX.slice(0,3).forEach(x=>cyl(3,3.2,10,mu,x-.9,25,0,up,null,20).scale.z=.8);
 add('dutos',up,{ex:V(0,-14,0),layer:'maq',clip:false});
 const fl=G();const f=new T.Mesh(new T.BoxGeometry(99,.1,25),M(0x8f8c86,{map:plateT,roughness:.62,metalness:.3}));f.position.set(16.5,1.75,0);f.userData.clipMe=true;fl.add(f);
 /* demonstração do abastecimento, sem figuras humanas: em oito fornalhas a pá (peça rígida) desce ao monte, recolhe uma porção, sobe com
    peso; a porta se abre, a pá avança até a boca, inclina e descarrega; volta vazia e há uma pausa curta. Cada pá tem o seu ritmo. */
 const nR=CALNAV.rigs.length,shS=new T.InstancedMesh(SHV.steel,SHV.mS,nR),shW=new T.InstancedMesh(SHV.wood,SHV.mW,nR),ld=new T.InstancedMesh(COAL.g[1],COAL.m,nR*6);
 [shS,shW,ld].forEach(o=>{o.frustumCulled=false;fl.add(o);});
 CALNAV.rigs.forEach((r,ri)=>{const i=fd.findIndex(p=>p[3]===r.room&&p[2]===r.d&&p[4]===r.k&&p[5]===r.o),fly=[];
  for(let j=0;j<4;j++){const mt=COAL.m.clone();mt.transparent=true;const c=new T.Mesh(COAL.g[(j+ri)%5],mt);c.scale.setScalar(.36+.05*j);c.rotation.set(j*1.3+ri,j*2.1,j*.7);c.visible=false;fl.add(c);fly.push(c);}
  CALD.rigs.push(Object.assign({i,ri,fly,ph:(ri*.37)%1,k:.82+((ri*7)%5)*.08,a:-1,shS,shW,ld},r));});
 coalHeaps(CALNAV.piles,fl);
 /* sombras de contato sob as caldeiras */
 {const sh=new T.InstancedMesh(new T.PlaneGeometry(1,1).rotateX(-PI/2),SHDM,CALNAV.boilers.length);CALNAV.boilers.forEach((b,i)=>{m4.compose(V(b.x,1.806,b.z),E0,V(b.hl*2+1.2,1,5.6));sh.setMatrixAt(i,m4);});sh.instanceMatrix.needsUpdate=true;sh.frustumCulled=false;fl.add(sh);}
 add('salaCald',fl,{ex:V(0,-33,0),layer:'maq',clip:false});}
/* passo da demonstração. Quadros do ciclo: fase, lâmina (u para a porta, v para o lado do monte, altura) e mãos no cabo (u, v, altura),
   giro da lâmina ao descarregar. A pá só se move quando a sala está à vista; a fase segue o ritmo das caldeiras (sim.sph). */
const RIGK=[[0,-.62,.5,.18,.05,.12,.92,0],[.1,-.86,.56,.07,-.1,.22,.78,0],[.2,-.7,.5,.42,.02,.12,.98,0],[.32,.05,.85,.8,-.05,-.08,1.02,0],[.42,.92,.12,1.5,-.28,-.06,1.12,0],[.48,1.3,.02,1.6,.08,0,1.2,.15],[.54,.95,.06,1.45,-.25,-.04,1.08,.35],[.66,-.05,.8,.62,0,-.06,.98,.1],[.78,-.62,.5,.18,.05,.12,.92,0],[1,-.62,.5,.18,.05,.12,.92,0]];
const LOAD=[[0,-.02,.075,.52],[-.075,.05,.065,.42],[.075,.04,.065,.44],[.035,-.1,.06,.4],[-.045,-.09,.062,.38],[0,.09,.07,.36]];
const _rB=new T.Vector3(),_rH=new T.Vector3(),_rX=new T.Vector3(),_rY=new T.Vector3(),_rZ=new T.Vector3(),_rM=new T.Matrix4(),_rL=new T.Matrix4(),_rQ=new T.Quaternion(),_rU=V(0,1,0),_rO=new T.Vector3();
const _rF=new T.Frustum(),_rPM=new T.Matrix4(),_rS=new T.Sphere();
/* só anima as pás que a câmera vê (e a até 45 m dela); as outras ficam paradas onde estavam */
function rigStep(){const R=CALD.rigs;if(!R.length)return;const par=R[0].shS.parent,on=!!(par&&par.visible&&S.ex<.02);
 const ss=(x,a,b)=>{const u=Math.max(0,Math.min(1,(x-a)/(b-a)));return u*u*(3-2*u);};
 if(!on){R.forEach(g=>g.fly.forEach(c=>{if(c.visible)c.visible=false;}));return;}
 root.updateMatrixWorld();const cp=root.worldToLocal(_rO.copy(cam.position)),D=CALD.door;let moved=false,dm=false;
 cam.updateMatrixWorld();_rPM.multiplyMatrices(cam.projectionMatrix,cam.matrixWorldInverse);_rF.setFromProjectionMatrix(_rPM);const rs=2.2*root.matrixWorld.getMaxScaleOnAxis();
 R.forEach(g=>{if(Math.hypot(cp.x-g.sx,cp.z-g.z)>45)return;_rS.center.set(g.sx,2.6,g.z).applyMatrix4(root.matrixWorld);_rS.radius=rs;if(!_rF.intersectsSphere(_rS)){g.fly.forEach(c=>{if(c.visible)c.visible=false;});return;}moved=true;const p=(sim.sph*g.k*.85+g.ph)%1;
  let k=0;while(k<RIGK.length-2&&p>RIGK[k+1][0])k++;const A=RIGK[k],B=RIGK[k+1],f=ss(p,A[0],B[0]),L=j=>A[j]+(B[j]-A[j])*f,ux=-g.d;
  _rB.set(g.sx+ux*L(1),1.8+L(3),g.z+g.side*L(2));_rH.set(g.sx+ux*L(4),1.8+L(6),g.z+g.side*L(5));
  _rY.subVectors(_rH,_rB).normalize();_rZ.copy(_rU).addScaledVector(_rY,-_rU.dot(_rY)).normalize();const rl=L(7);if(rl){_rQ.setFromAxisAngle(_rY,rl*g.side*g.d);_rZ.applyQuaternion(_rQ);}
  _rX.crossVectors(_rY,_rZ);_rM.makeBasis(_rX,_rY,_rZ).setPosition(_rB);g.shS.setMatrixAt(g.ri,_rM);g.shW.setMatrixAt(g.ri,_rM);
  const ld=p>.1&&p<.47;for(let j=0;j<6;j++){if(ld){const q=LOAD[j];_rL.makeScale(q[3],q[3]*.8,q[3]).setPosition(q[0],q[1],q[2]).premultiply(_rM);}else _rL.makeScale(0,0,0);g.ld.setMatrixAt(g.ri*6+j,_rL);}
  /* porta: abre antes da pá chegar e fecha depois que ela sai */
  const a=ss(p,.33,.41)*(1-ss(p,.57,.65))*1.85;g.open=a/1.85;if(Math.abs(a-g.a)>1e-4){g.a=a;D.dr.setMatrixAt(g.i,CALD.doorM(g.i,a,_rL));D.lat.setMatrixAt(g.i,CALD.doorM(g.i,a,_rL,D.OL));D.vent.setMatrixAt(g.i,CALD.doorM(g.i,a,_rL,D.OV));dm=true;}
  /* carvão lançado: sai da lâmina, cruza a boca da fornalha em trajetória curta, com orientação fixa, e some num fade já dentro dela */
  const u=(p-.465)/.07;g.fly.forEach((c,j)=>{const t=u-j*.12,mt=c.material;if(t<=0||t>=1){if(c.visible){c.visible=false;mt.opacity=1;}return;}
   const lu=1.18+t*.48,inside=lu-1.29;c.position.set(g.sx+ux*lu,1.8+1.62+.05*Math.sin(t*PI)-.06*t+(j%2?.02:-.02),g.z+g.side*(j-1.5)*.05*(1-t*.3));
   mt.opacity=1-ss(inside,0,.16);c.visible=mt.opacity>.01;});});
 if(moved){R[0].shS.instanceMatrix.needsUpdate=true;R[0].shW.instanceMatrix.needsUpdate=true;R[0].ld.instanceMatrix.needsUpdate=true;}
 if(dm){D.dr.instanceMatrix.needsUpdate=true;D.lat.instanceMatrix.needsUpdate=true;D.vent.instanceMatrix.needsUpdate=true;}}
/* fogo das fornalhas: na caminhada pelas salas, as três luzes do fogo vão para as frentes mais próximas do visitante, com alcance
   curto (iluminam o piso e a pá); ficam mais fortes enquanto a porta de uma fornalha está aberta. Fora dela, voltam ao lugar. */
const _fw=[];function fireWalk(){const w=S.walk==='caldeiras'&&!S.visit&&typeof CMD!=='undefined'&&CMD.zk==='br';
 if(!w){if(fireL._w){fireL._w=0;fireL.forEach((l,i)=>{l.position.set([38,3,-14][i],3.6,0);l.distance=30;});}return;}
 fireL._w=1;const p=F.p,fr=CALD.fronts;_fw.length=0;for(let i=0;i<fr.length;i++){const f=fr[i],dx=f[0]+f[2]*1.2-p.x,dz=f[1]-p.z;_fw.push(dx*dx+dz*dz,i);}
 const idx=[];for(let i=0;i<_fw.length;i+=2)idx.push(i);idx.sort((a,b)=>_fw[a]-_fw[b]);
 for(let j=0;j<3;j++){const f=fr[_fw[idx[j]+1]],l=fireL[j];l.position.set(f[0]+f[2]*.9,3.1,f[1]);l.distance=7.5;let bo=0;
  for(const g of CALD.rigs)if(g.open&&Math.abs(g.face-f[0])<.01&&Math.abs(g.z-f[1])<2)bo=Math.max(bo,g.open);l.intensity*=.55+1.6*bo;}}
const fireL=[38,3,-14].map(x=>{const l=new T.PointLight(0xff7a2a,1,30,1.6);l.position.set(x,3.6,0);root.add(l);return l;});

/* máquinas alternativas: 4 cilindros, tripla expansão (BP · AP · MP · BP) */
const engines=[],CR=.95,CL=4,EX=-43.5,EZ=6.4,SY=3.2;
const CX=[5.85,1.95,-1.95,-5.85],CD=[2.46,1.37,2.13,2.46],CN=['BP','AP','MP','BP'];
[-1,1].forEach(s=>{const g=G();g.position.set(EX,SY,s*EZ);const cyls=[];
 box(17.5,1.2,4.4,mIron,0,-1.7,0,g);cyl(.36,.36,17.5,mBright,0,0,0,g,'x');
 [7.8,3.9,0,-3.9,-7.8].forEach(x=>{const c=box(.6,7,.9,mIronG,x,2.4,-1.6,g);c.rotation.x=-.1;cyl(.16,.16,7,mBright,x,2.4,1.7,g);box(.9,.8,3,mIron,x,-.8,0,g);});
 const mv=part(G(),'bielas');g.add(mv);
 CX.forEach((cx,i)=>{const r=CD[i]/2+.16;const c=new T.Mesh(new T.CylinderGeometry(r,r,2.9,26,1,true,.9,PI*2-1.8),mIronG);c.position.set(cx,7.3,0);g.add(c);cyl(r+.1,r+.1,.22,mIronG,cx,8.86,0,g,null,26);cyl(r+.1,r+.1,.18,mIronG,cx,5.78,0,g,null,26);
  cyl(.42,.42,2.4,mIronG,cx,7.3,-(r+.46),g);
  const pg=G();pg.position.x=cx;cyl(CD[i]/2,CD[i]/2,.32,mBright,0,3.3,0,pg,null,22);cyl(.1,.1,3.3,mBright,0,1.65,0,pg);box(.56,.4,.66,mIron,0,0,0,pg);mv.add(pg);
  box(.16,2.6,.66,mIron,cx,4,-.66,g);
  const rg=G();rg.position.x=cx;box(.26,CL,.3,mBright,0,-CL/2,0,rg);mv.add(rg);
  const cr=G();cr.position.x=cx;[-.42,.42].forEach(o=>box(.22,1.45,.7,mIron,o,.42,0,cr));cyl(.2,.2,.84,mBright,0,CR,0,cr,'x');mv.add(cr);
  cyls.push({pg:pg,rg:rg,cr:cr,ph:i*PI/2});});
 engines.push({g:g,s:s,c:cyls});add('maquina',g,{ex:V(0,-28,0),layer:'maq',clip:false});});
/* turbina Parsons de baixa pressão, condensadores, válvulas de mudança */
let rotor;const dynos=[];
{const g=G(),tx=-62.5;const cs=new T.Mesh(new T.CylinderGeometry(2.7,2.7,9.5,30,1,true,.9,PI*2-1.8),mIronG);cs.rotation.z=PI/2;cs.rotation.y=0;cs.position.set(tx,SY+.6,0);
 const cw=G();cw.position.set(tx,SY+.6,0);const c2=new T.Mesh(new T.CylinderGeometry(2.7,2.7,9.5,30,1,true,-.2,PI*1.25),mIronG);c2.rotation.z=PI/2;cw.add(c2);cw.rotation.x=-.5;g.add(cw);
 [-4.85,4.85].forEach(o=>cyl(2.8,2.8,.3,mIronG,tx+o,SY+.6,0,g,'x',30));box(11,1.4,6,mIron,tx,1.9,0,g);
 rotor=part(G(),'rotor');rotor.position.set(tx,SY+.6,0);cyl(1.7,1.7,8.6,mBright,0,0,0,rotor,'x',24);for(let i=0;i<9;i++)cyl(2.1+i*.05,2.1+i*.05,.18,M(0xd9b36a,{metalness:.8,roughness:.3}),-3.8+i*.95,0,0,rotor,'x',30);box(.3,.5,.5,mBrass,4.5,1.2,0,rotor);g.add(rotor);
 add('turbina',g,{ex:V(0,-28,0),layer:'maq',clip:false});
 const c=G();[-1,1].forEach(s=>{box(10,4.4,3.4,mIronG,tx,4,s*9.6,c);cyl(1.2,1.2,.3,mIron,tx-5.2,4,s*9.6,c,'x');});add('condensador',c,{ex:V(0,-28,0),layer:'maq',clip:false});
 const v=G();[-1,1].forEach(s=>{cyl(.9,.9,1.6,mIron,-54.6,11.6,s*EZ,v);const hw=new T.Mesh(new T.TorusGeometry(.6,.07,6,16),mBrass);hw.position.set(-54.6,12.7,s*EZ);hw.rotation.x=PI/2;v.add(hw);sph(.5,mIron,-33.6,11,s*EZ,v);const h2=new T.Mesh(new T.TorusGeometry(.5,.06,6,16),mBrass);h2.position.set(-33.6,11.8,s*EZ);h2.rotation.x=PI/2;v.add(h2);});
 add('valvulas',v,{ex:V(0,-28,0),layer:'maq',clip:false});
 /* piso, plataforma, repetidor do telégrafo, quadro de manômetros */
 const r=G();const fl=new T.Mesh(new T.BoxGeometry(55,.1,25),M(0xffffff,{map:plateT}));fl.position.set(-60.5,1.75,0);fl.userData.clipMe=true;r.add(fl);box(20,.08,3,M(0x30353a,{transparent:true,opacity:.6}),EX,7.6,0,r);
 const ra=[];rail(-53,-34,-1.5,7.64,ra);rail(-53,-34,1.5,7.64,ra);lines(ra,0xaab2b8,r);add('salaMaq',r,{ex:V(0,-33,0),layer:'maq',clip:false});
 /* telégrafos da casa de máquinas: mesma geometria e materiais do telégrafo da ponte, adaptados a receptor -
    um ponteiro repete a ordem vinda da ponte (e a campainha toca); a alavanca é a resposta do maquinista */
 const telSrc=(()=>{if(!GL||!GLX.telH||!GLX.telH[0])return null;const sup=items.find(i=>i.id==='superestrutura');if(!sup)return null;root.updateMatrixWorld(true);
  const inv=new T.Matrix4().copy(root.matrixWorld).invert(),B=new T.Box3(V(76.03,29.53,2.14),V(76.6,30.93,2.64)),O=V(76.311,29.55,2.3855),out=[],v=new T.Vector3();
  sup.o.traverse(m=>{if(!m.isMesh||!m.geometry||!m.geometry.attributes.position)return;const ge=m.geometry,p=ge.attributes.position;if(!ge.boundingBox)ge.computeBoundingBox();const Mx=new T.Matrix4().multiplyMatrices(inv,m.matrixWorld);if(!ge.boundingBox.clone().applyMatrix4(Mx).intersectsBox(B))return;
   const dp=!p.normalized?1:(p.array instanceof Int16Array?32767:p.array instanceof Uint16Array?65535:p.array instanceof Int8Array?127:255),ix=ge.index?ge.index.array:null,n=Math.floor((ix?ix.length:p.count)/3),P=new Float32Array(p.count*3),ok=new Uint8Array(p.count);
   for(let i=0;i<p.count;i++){v.set(p.getX(i)/dp,p.getY(i)/dp,p.getZ(i)/dp).applyMatrix4(Mx);ok[i]=B.containsPoint(v)?1:0;P[i*3]=v.x-O.x;P[i*3+1]=v.y-O.y;P[i*3+2]=v.z-O.z;}
   const take=[];for(let k=0;k<n;k++){const a=ix?ix[k*3]:k*3,b=ix?ix[k*3+1]:k*3+1,c=ix?ix[k*3+2]:k*3+2;if(ok[a]&&ok[b]&&ok[c])take.push(a,b,c);}if(!take.length)return;
   const mp=new Map(),ni=take.map(q=>{let w=mp.get(q);if(w===undefined){w=mp.size;mp.set(q,w);}return w;}),g=new T.BufferGeometry(),np=new Float32Array(mp.size*3);mp.forEach((w,q)=>{np[w*3]=P[q*3];np[w*3+1]=P[q*3+1];np[w*3+2]=P[q*3+2];});g.setAttribute('position',new T.BufferAttribute(np,3));
   const uv=ge.attributes.uv;if(uv){const base=uv.isInterleavedBufferAttribute?uv.data.array:uv.array,ua=new base.constructor(mp.size*2);mp.forEach((w,q)=>{ua[w*2]=uv.getX(q);ua[w*2+1]=uv.getY(q);});g.setAttribute('uv',new T.BufferAttribute(ua,2,uv.normalized));}
   g.setIndex(ni);g.computeVertexNormals();out.push([g,m.userData.real||m.material]);});
  return out.length>3?out:null;})();
 const t=G(),tHs=[],tNs=[];
 [-1.2,1.2].forEach(z=>{const u=G();u.position.set(-36,1.8,z);t.add(u);
  if(telSrc){u.rotation.y=PI/2;u.scale.setScalar(1.3);telSrc.forEach(q=>u.add(new T.Mesh(q[0],q[1])));
   const hs=GLX.telH[0],ud=[];hs.traverse(o=>{ud.push([o,o.userData]);o.userData={};});const h=hs.clone(true);ud.forEach(q=>{q[0].userData=q[1];});h.position.set(0,1.07,0);h.rotation.set(0,0,0);u.add(h);tHs.push(h);
   [-1,1].forEach(sd=>{const nd=G();nd.position.set(0,1.075,sd*.172);box(.013,.15,.004,mDark,0,.08,0,nd);box(.022,.04,.004,M(0xb3261a),0,.17,0,nd);cyl(.016,.016,.007,mBrass,0,0,0,nd,'z',10);u.add(nd);tNs.push(nd);});
   const gg=sph(.065,mBrass,-.16,.7,0,u);gg.scale.set(.45,1,1);cyl(.012,.012,.1,mBrass,-.11,.7,0,u,'x',8);}
  else{lathe([[.3,0],[.14,.15],[.1,1.1],[.2,1.2],[0,1.2]],mBrass,0,0,0,u,12);const dm=M(0xffffff,{map:dialTex()}),d=new T.Mesh(new T.CylinderGeometry(.42,.42,.2,24),[mBrass,dm,dm]);d.rotation.z=PI/2;d.position.y=1.45;u.add(d);const hd=G();hd.position.set(0,1.45,0);box(.05,.6,.05,mDark,-.15,.3,0,hd);u.add(hd);tHs.push(hd);}});
 t.userData.hs=tHs;t.userData.ns=tNs;t.userData.k=telSrc?.36:.5;
 /* manômetros junto ao posto de manobra de cada máquina: vapor, receptor e vácuo, num quadro pequeno preso às colunas */[-1,1].forEach(s=>{box(1.5,.56,.05,mIron,EX,3.55,s*4.38,t);box(1.56,.04,.07,mBrass,EX,3.85,s*4.38,t);box(1.56,.04,.07,mBrass,EX,3.25,s*4.38,t);});/* manômetros com escala em libras por polegada quadrada e ponteiro (valores de leitura ilustrativos) */
 const gT=(v,lab)=>ctex(128,128,(c,w,h)=>{c.fillStyle='#f3efe2';c.fillRect(0,0,w,h);c.strokeStyle='#222';c.fillStyle='#222';c.lineWidth=2;c.textAlign='center';c.font='9px Georgia';
  for(let k=0;k<=10;k++){const an=PI*.75+k/10*PI*1.5;c.beginPath();c.moveTo(64+Math.cos(an)*44,64+Math.sin(an)*44);c.lineTo(64+Math.cos(an)*(k%5?50:54),64+Math.sin(an)*(k%5?50:54));c.stroke();if(k%2===0)c.fillText(String(k*25),64+Math.cos(an)*34,67+Math.sin(an)*34);}
  c.font='bold 9px Georgia';c.fillText(lab,64,108);c.font='8px Georgia';c.fillText('LBS',64,118);const an=PI*.75+v*PI*1.5;c.strokeStyle='#8a1a12';c.lineWidth=3;c.beginPath();c.moveTo(64,64);c.lineTo(64+Math.cos(an)*42,64+Math.sin(an)*42);c.stroke();c.beginPath();c.arc(64,64,4,0,PI*2);c.fill();});
 [['STEAM',.85],['STEAM',.83],['RECEIVER',.3],['RECEIVER',.12],['VACUUM',.55],['VACUUM',.56]].forEach((q,i)=>{const gm=new T.MeshStandardMaterial({map:gT(q[1],q[0]),roughness:.3});const s=i<3?-1:1,k=i%3,ord=[0,2,4,1,3,5][i];const q2=[['STEAM',.85],['RECEIVER',.3],['VACUUM',.55]][k],fm=new T.MeshStandardMaterial({map:gT(q2[1],q2[0]),roughness:.35}),o=G();o.position.set(EX+(k-1)*.47,3.55,s*4.35);o.rotation.y=s>0?PI:0;const rm=new T.Mesh(new T.TorusGeometry(.19,.022,8,24),mBrass);rm.position.z=.02;o.add(rm);const fc=new T.Mesh(new T.CircleGeometry(.185,24),fm);fc.position.z=.018;o.add(fc);t.add(o);});
 add('telegrafoM',t,{ex:V(0,-28,0),layer:'maq',clip:false});
 /* sala dos dínamos: 4 grupos de 400 kW */
 const d=G();[[-76,-4.5],[-76,4.5],[-83,-4.5],[-83,4.5]].forEach(p=>{box(2.4,2.6,1.6,mIronG,p[0]+1.6,3.2,p[1],d);cyl(1.25,1.25,1.8,M(0x2c4a3a),p[0]-.9,3.2,p[1],d,'x',20);const fw=G();fw.position.set(p[0]+.25,3.2,p[1]);cyl(1.1,1.1,.22,mIron,0,0,0,fw,'x',20);box(.24,.3,.3,mBrass,0,.9,0,fw);d.add(fw);dynos.push(fw);cyl(.25,.25,.5,mBrass,p[0]-2,3.2,p[1],d,'x');});
 const sb=new T.Mesh(new T.BoxGeometry(.2,3,9),M(0x2a2620));sb.position.set(-87.4,4,0);d.add(sb);for(let i=0;i<12;i++)cyl(.2,.2,.06,mBrass,-87.25,3.4+(i/6|0)*1.2,-3.8+(i%6)*1.5,d,'x',12);
 const f2=new T.Mesh(new T.BoxGeometry(16,.1,22),M(0xffffff,{map:plateT}));f2.position.set(-79.7,1.75,0);f2.userData.clipMe=true;d.add(f2);
 add('dinamo',d,{ex:V(0,-28,0),layer:'maq',clip:false});}
/* linhas de eixo */
const spin=[];
{const g=G();[[-1,-52.5,-100],[1,-52.5,-100]].forEach(q=>{const s=q[0],z=s*EZ;rod(V(-52.5,SY+.15,z),V(-109.3,3.16,s*6.45),.34,.34,mBright,g,16);const sp=G();sp.position.set(0,SY+.15,z);for(let x=-58;x>=-96;x-=9){cyl(.6,.6,.36,mIron,x,0,0,sp,'x');box(.4,.2,.2,mBrass,x,.62,0,sp);}g.add(sp);spin.push({o:sp,s:s,k:1});box(2.4,2.2,2.2,mIronG,-54.5,2.9,z,g);});
 rod(V(-67.5,SY,0),V(-117.3,3.63,0),.3,.3,mBright,g,16);const sc=G();sc.position.set(0,SY,0);for(let x=-72;x>=-110;x-=10){cyl(.52,.52,.3,mIron,x,0,0,sc,'x');box(.34,.18,.18,mBrass,x,.54,0,sc);}g.add(sc);spin.push({o:sc,s:1,k:2.2});box(2,1.9,1.9,mIronG,-69.5,2.8,0,g);
 add('eixo',g,{ex:V(0,-28,0),layer:'maq',clip:false});}
/* tubulação de vapor e percursos das partículas */
{const g=G(),mT=M(0xd8d2c0,{roughness:.9,transparent:true,opacity:.32,depthWrite:false});
 const Pp=(pts,r,k)=>{pipe(pts,r,mT,g);flows[k].push(pts);};
 [-3.2,3.2].forEach(z=>{Pp([V(60,9.2,z),V(-32,9.2,z)],.3,'live');});
 BRX.forEach(b=>[-1,1].forEach(s=>Pp([V(b[0],7.1,s*7.5),V(b[0],9.2,s*7.5),V(b[0],9.2,s*3.2)],.2,'live')));
 [-1,1].forEach(s=>{const z=s*EZ,x=i=>EX+CX[i];Pp([V(-32,9.2,s*3.2),V(-33.6,11,z),V(x(1)+1.2,12.4,z),V(x(1),12.2,z)],.28,'live');
  Pp([V(x(1),12.2,z),V(x(1)-.8,13,z),V(x(2)+.8,13,z),V(x(2),12.2,z)],.34,'exp');
  Pp([V(x(2),12.2,z),V(x(2)-.6,13.4,z),V(x(3)+.8,13.4,z),V(x(3),12.2,z)],.42,'exp');Pp([V(x(2),12.2,z),V(x(2),13.9,z),V(x(0)-.6,13.9,z),V(x(0),12.2,z)],.42,'exp');
  Pp([V(x(3),12.2,z),V(-54.6,11.6,z),V(-58,9.5,s*2),V(-60,6.9,s*.8)],.7,'lp');Pp([V(-62.5,6.4,s*1.5),V(-62.5,6.4,s*6),V(-62.5,5.6,s*8.4)],.8,'lp');});
 add('tubos',g,{ex:V(0,-18,0),layer:'maq',clip:false});}
function Flow(paths,color,size,dens){this.t=[];const self=this;paths.forEach(p=>{let Ls=0;const seg=[];for(let i=0;i<p.length-1;i++){const d=p[i].distanceTo(p[i+1]);seg.push(d);Ls+=d;}const n=Math.max(2,Math.round(Ls*dens));for(let i=0;i<n;i++)self.t.push({p:p,seg:seg,L:Ls,o:i/n+Math.random()*.03});});
 const g=new T.BufferGeometry();this.a=new Float32Array(this.t.length*3);g.setAttribute('position',new T.BufferAttribute(this.a,3));this.o=new T.Points(g,new T.PointsMaterial({size:size,map:dotT,color:color,transparent:true,opacity:.95,depthWrite:false}));this.o.frustumCulled=false;this.s=0;root.add(this.o);}
Flow.prototype.step=function(d){this.s+=d;const a=this.a;for(let i=0;i<this.t.length;i++){const q=this.t[i];let dist=((q.o+this.s/q.L)%1)*q.L,k=0;while(k<q.seg.length-1&&dist>q.seg[k]){dist-=q.seg[k];k++;}const f=dist/q.seg[k],A=q.p[k],B=q.p[k+1];a[i*3]=A.x+(B.x-A.x)*f;a[i*3+1]=A.y+(B.y-A.y)*f;a[i*3+2]=A.z+(B.z-A.z)*f;}this.o.geometry.attributes.position.needsUpdate=true;};
const fLive=new Flow(flows.live,0xffffff,.75,.7),fExp=new Flow(flows.exp,0xbfe6ff,.8,1.2),fLp=new Flow(flows.lp,0x7fc4ff,.9,1.2),fFlue=new Flow(flows.flue,0x8c8c8c,1.4,.5);
const smokeT=ctex(128,128,(c,w,h)=>{c.clearRect(0,0,w,h);for(let i=0;i<16;i++){const a=Math.random()*6.283,d=Math.random()*26,x=64+Math.cos(a)*d,y=64+Math.sin(a)*d,r=22+Math.random()*22,g=c.createRadialGradient(x,y,0,x,y,r);g.addColorStop(0,'rgba(255,255,255,.2)');g.addColorStop(.6,'rgba(255,255,255,.08)');g.addColorStop(1,'rgba(255,255,255,0)');c.fillStyle=g;c.fillRect(0,0,w,h);}});smokeT.wrapS=smokeT.wrapT=T.ClampToEdgeWrapping;
const smoke=[];{const sm=new T.SpriteMaterial({map:smokeT,color:0x555555,transparent:true,opacity:0,depthWrite:false});for(let i=0;i<60;i++){const s=new T.Sprite(sm.clone());s.userData={life:Math.random(),v:V(0,0,0),f:i%3};s.visible=false;root.add(s);smoke.push(s);}}
/* volumes de água da simulação de alagamento (um por compartimento) */
const CB=[134.5].concat(BH).concat([-134.5]),floodM=[];
{const g=G();for(let i=0;i<16;i++){const x0=CB[i+1],x1=CB[i],xm=(x0+x1)/2,w=Math.max(hb(xm,8),hb(x0,9),hb(x1,9))-.15;const m=new T.Mesh(new T.BoxGeometry(x1-x0-.3,1,w*2),new T.MeshStandardMaterial({color:0x2f8fe0,transparent:true,opacity:.55,roughness:.2,depthWrite:false}));m.position.set(xm,0,0);m.visible=false;m.userData.noPick=true;m.userData.keep=true;g.add(m);floodM.push(m);}
 add('agua',g,{layer:'flood'});}
