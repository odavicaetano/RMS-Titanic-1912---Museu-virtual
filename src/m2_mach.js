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
 const cb=G();[66,47,29.6,12,-5.4,-22].forEach((x,i)=>{[-1,1].forEach(d=>{if(i===0&&d>0)return;[-1,1].forEach(s=>{/* o carvão deixa livre o recuo das bombas (m2d_doce.js) */const rc=d>0&&i>0&&s===(i===3?1:-1),ge=new T.BoxGeometry(1.5,6.4,rc?7.75:10.25,2,2,7),p=ge.attributes.position;for(let k=0;k<p.count;k++)if(p.getY(k)>2)p.setY(k,p.getY(k)-Math.random()*1.6);ge.computeVertexNormals();const m=new T.Mesh(ge,mCoal);m.position.set(x+d*1,5,s*(rc?7.125:5.875));cb.add(m);});});});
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

/* máquinas alternativas: 4 cilindros, tripla expansão; de vante para ré BP · AP · MP · BP (ordem, diâmetros e curso documentados).
   Manivelas na sequência do balanceamento Yarrow-Schlick-Tweedy: AP, MP 106° depois, BP de vante mais 100°, BP de ré mais 54°.
   Colunas bifurcadas na base, êmbolo-haste-cruzeta-biela e comando de válvulas Stephenson (dois excêntricos por cilindro, setor e haste).
   Perfis, espessuras e o desenho das peças menores são reconstrução. Cada conjunto móvel é uma malha por material. */
const engines=[],CR=.95,CL=4,EX=-43.5,EZ=6.4,SY=3.2;
const CX=[5.85,1.95,-1.95,-5.85],CD=[2.46,1.37,2.13,2.46],CN=['BP','AP','MP','BP'],CPH=[206,0,106,260];
const MQW={cov:[],plat:[]};/* tampas dos cortes (só na visita a pé) e plataforma da vista técnica (some na visita a pé) */
/* junta geometrias num grupo só: [geometria, x,y,z, rx,ry,rz] */
function mqMerge(L){let nv=0,ni=0;L=L.map(q=>{const g=q[0].index?q[0]:q[0];nv+=g.attributes.position.count;ni+=g.index?g.index.count:g.attributes.position.count;return q;});
 const P=new Float32Array(nv*3),N=new Float32Array(nv*3),I=nv>65535?new Uint32Array(ni):new Uint16Array(ni),m=new T.Matrix4(),q4=new T.Quaternion(),e=new T.Euler(),one=V(1,1,1);let vo=0,io=0;
 L.forEach(q=>{const g=q[0].clone();m.compose(V(q[1]||0,q[2]||0,q[3]||0),q4.setFromEuler(e.set(q[4]||0,q[5]||0,q[6]||0)),one);g.applyMatrix4(m);const k=g.attributes.position.count;P.set(g.attributes.position.array.subarray(0,k*3),vo*3);N.set(g.attributes.normal.array.subarray(0,k*3),vo*3);
  const ix=g.index?g.index.array:null,n=ix?ix.length:k;for(let i=0;i<n;i++)I[io++]=vo+(ix?ix[i]:i);vo+=k;g.dispose();});
 const o=new T.BufferGeometry();o.setAttribute('position',new T.BufferAttribute(P,3));o.setAttribute('normal',new T.BufferAttribute(N,3));o.setIndex(new T.BufferAttribute(I,1));return o;}
const mqB=(a,b,c)=>new T.BoxGeometry(a,b,c),mqC=(a,b,l,s)=>new T.CylinderGeometry(a,b,l,s||18);
/* cilindro ao longo de x */
const mqX=(r,l,x,y,z,s)=>[mqC(r,r,l,s||22),x,y,z,0,0,PI/2];
/* barra entre dois pontos */
function mqR(a,b,r,s){const d=b.clone().sub(a),g=mqC(r,r,d.length(),s||8);g.applyMatrix4(new T.Matrix4().makeRotationFromQuaternion(new T.Quaternion().setFromUnitVectors(V(0,1,0),d.clone().normalize())));return [g,(a.x+b.x)/2,(a.y+b.y)/2,(a.z+b.z)/2];}
/* viga de seção retangular entre dois pontos, com largura em x (w) e profundidade em z (d), afinando de (w0,d0) a (w1,d1) */
function mqBeam(a,b,w0,d0,w1,d1){const g=mqB(1,1,1),p=g.attributes.position;for(let i=0;i<p.count;i++){const t=p.getY(i)+.5,w=w0+(w1-w0)*t,d=d0+(d1-d0)*t;p.setXYZ(i,a.x+(b.x-a.x)*t+p.getX(i)*w,a.y+(b.y-a.y)*t,a.z+(b.z-a.z)*t+p.getZ(i)*d);}g.computeVertexNormals();return [g];}
/* braço de manivela: contorno que envolve o eixo (raio a) e o pino (raio b), espessura t em x, centrado em x=0; pino para cima */
function mqWeb(a,b,c,t){const k=Math.asin((a-b)/c),s=new T.Shape(),n=10;for(let i=0;i<=n;i++){const u=-k+PI+(PI+2*k)*i/n;s[i?'lineTo':'moveTo'](a*Math.cos(u),a*Math.sin(u));}for(let i=0;i<=n;i++){const u=k+(PI-2*k)*i/n;s.lineTo(b*Math.cos(u),c+b*Math.sin(u));}
 const g=new T.ExtrudeGeometry(s,{depth:t-.05,bevelEnabled:true,bevelThickness:.025,bevelSize:.025,bevelSegments:1,curveSegments:6});g.translate(0,0,-(t-.05)/2);g.rotateY(PI/2);return g;}
const mqBolts=(n,R,y,r,h,x,z)=>Array.from({length:n},(_,i)=>[mqC(r,r,h,6),(x||0)+R*Math.cos(i/n*2*PI),y,(z||0)+R*Math.sin(i/n*2*PI)]);
[-1,1].forEach(s=>{const g=G();g.position.set(EX,SY,s*EZ);const cyls=[],GR=[],DK=[],BT=[],BS=[];
 /* base: longarinas com poço aberto sob cada manivela, travessas e mancais principais (dois por manivela), com capa e parafusos */
 [-1,1].forEach(k=>{GR.push([mqB(17.5,.62,.5),0,-1.09,k*1.78],[mqB(17.6,.08,.7),0,-.76,k*1.78],[mqB(17.6,.08,.8),0,-1.37,k*1.8]);for(let x=-8.4;x<=8.5;x+=1.05)GR.push([mqB(.06,.56,.2),x,-1.09,k*2.08]);});
 DK.push([mqB(17.4,.04,3.2),0,-1.385,0]);
 CX.forEach(cx=>[-1,1].forEach(k=>{const x=cx+k*1.0;GR.push([mqB(.56,.75,3.1),x,-1.0,0],[mqB(.56,.62,1.1),x,-.35,0],[mqC(.52,.52,.5,20),x,.04,0,0,0,PI/2],[mqB(.5,.12,1.3),x,.02,0]);[-1,1].forEach(z=>{BT.push([mqC(.045,.045,.5,8),x-.14,.16,z*.56],[mqC(.045,.045,.5,8),x+.14,.16,z*.56]);BS.push([mqC(.05,.03,.12,8),x,.6,z*.12]);});}));
 /* colunas de ferro fundido: uma de cada lado de cada cilindro, inteiras em cima e bifurcadas embaixo, com a guia da cruzeta na face interna */
 CX.forEach(cx=>[-1,1].forEach(k=>{GR.push(mqBeam(V(cx,2.75,k*1.02),V(cx,5.62,k*1.12),1.0,.62,1.3,.8));[-1,1].forEach(q=>{GR.push(mqBeam(V(cx+q*1.02,-.74,k*1.82),V(cx+q*.27,2.85,k*1.03),.52,.6,.48,.6),[mqB(.72,.12,.86),cx+q*1.02,-.68,k*1.82]);[-.24,.24].forEach(u=>BT.push([mqC(.035,.035,.14,6),cx+q*1.02+u,-.58,k*2.18]));});
  GR.push([mqB(.16,.5,.62),cx,2.62,k*1.05]);BT.push([mqB(.62,2.75,.05),cx,4.08,k*.675]);GR.push([mqB(.72,2.85,.08),cx,4.08,k*.73]);[2.95,5.25].forEach(y=>[-.27,.27].forEach(u=>BT.push([mqC(.03,.03,.05,6),cx+u,y,k*.64,PI/2])));
  GR.push([mqB(1.5,.12,1.0),cx,5.62,k*1.14]);}));
 [-1,1].forEach(k=>{GR.push([mqB(13.1,.3,.2),0,5.4,k*1.44]);/* corrimão polido preso às pernas das colunas por suportes */BT.push(mqR(V(-6.6,1.55,k*1.98),V(6.6,1.55,k*1.98),.035,8));CX.forEach(cx=>[-.54,.54].forEach(o=>{BT.push([mqC(.024,.03,.42,8),cx+o,1.55,k*1.79,PI/2],[new T.SphereGeometry(.052,10,8),cx+o,1.55,k*1.98]);}));});
 /* cilindros: camisa com corte aberto na vista técnica, cintas de latão no revestimento, tampas com nervuras e parafusos */
 const CV=[],CBS=[];
 CX.forEach((cx,i)=>{const r=CD[i]/2+.16;GR.push([new T.CylinderGeometry(r,r,2.9,36,1,true,.9,PI*2-1.8),cx,7.3,0]);CV.push([new T.CylinderGeometry(r,r,2.9,16,1,true,-.9,1.8),cx,7.3,0]);
  [6.2,7.3,8.4].forEach(y=>{BS.push([new T.CylinderGeometry(r+.012,r+.012,.05,36,1,true,.9,PI*2-1.8),cx,y,0]);CBS.push([new T.CylinderGeometry(r+.012,r+.012,.05,16,1,true,-.9,1.8),cx,y,0]);});
  GR.push([mqC(r+.12,r+.12,.16,36),cx,8.83,0],[mqC(r-.1,r-.02,.12,36),cx,8.97,0],[mqC(r+.12,r+.12,.16,36),cx,5.79,0],[mqC(.3,.36,.16,18),cx,9.07,0]);for(let q=0;q<6;q++)GR.push([mqB(r*.62,.07,.06),cx+Math.cos(q*PI/3)*r*.55,9.05,Math.sin(q*PI/3)*r*.55,0,-q*PI/3]);
  BT.push(...mqBolts(CD[i]>2?24:16,r+.045,8.94,.035,.1,cx,0));DK.push([mqC(.24,.28,.26,18),cx,5.6,0]);BT.push(...mqBolts(6,.22,5.46,.025,.08,cx,0));
  /* válvulas de segurança do cilindro e torneira de purga */
  BS.push([mqC(.05,.06,.22,10),cx+.45,9.12,.35],[mqC(.03,.03,.16,8),cx,5.66,s*-(r-.05)]);});
 /* caixas de válvulas: gavetas nos BP (caixa retangular), um distribuidor cilíndrico no AP e dois no MP */
 const VX=[7.85,3.7,-3.8,-7.85];
 VX.forEach((x,i)=>{const cx=CX[i],d=Math.sign(x-cx),r=CD[i]/2+.1;
  if(i===0||i===3){GR.push([mqB(.85,2.75,2.3),x,7.3,0],[mqB(.95,.14,2.42),x,8.72,0],[mqB(.95,.14,2.42),x,5.88,0]);for(let y=6.25;y<8.5;y+=.55)GR.push([mqB(.93,.06,2.36),x,y,0]);for(let z=-1.05;z<=1.06;z+=.35)BT.push([mqC(.03,.03,.08,6),x+.4*d,8.82,z]);}
  else(i===1?[0]:[-.52,.52]).forEach(z=>{const q=i===1?.44:.42;GR.push([mqC(q,q,2.8,22),x,7.3,z],[mqC(q+.08,q+.08,.12,22),x,8.74,z],[mqC(q+.08,q+.08,.12,22),x,5.88,z]);BT.push(...mqBolts(8,q+.03,8.83,.028,.08,x,z));BS.push([mqC(q+.01,q+.01,.05,22),x,7.3,z]);});
  /* passagem entre a caixa e o cilindro */
  const a=cx+d*r*.8,l=Math.abs(x-a);[6.3,8.3].forEach(y=>GR.push([mqB(l,.42,i===1?.6:1.1),(a+x)/2,y,0]));});
 /* eixo de mudança de marcha, com alavancas, ao longo da máquina; servomotor (Brown) na ponta, junto ao posto de manobra */
 const wz=-s*1.2;BT.push(mqR(V(-7.9,3.05,wz),V(7.9,3.05,wz),.07,10));VX.forEach(x=>{BT.push(mqR(V(x,3.05,wz),V(x,2.72,wz+s*.52),.045,8));GR.push([mqB(.16,.2,.22),x+.5*Math.sign(x),3.05,wz]);});
 [GR,DK,BT,BS].forEach((L,i)=>g.add(new T.Mesh(mqMerge(L),[mIronG,mIron,mBright,mBrass][i])));
 const cv=G();cv.add(new T.Mesh(mqMerge(CV),mIronG),new T.Mesh(mqMerge(CBS),mBrass));cv.visible=false;g.add(cv);MQW.cov.push(cv);
 /* ---- peças móveis ---- */
 const mv=part(G(),'bielas');g.add(mv);
 /* virabrequim inteiro: trechos de eixo entre os braços, braços, pinos, flanges de união e excêntricos */
 const sh=G(),SB=[],SD=[],SR=[];mv.add(sh);let xp=8.75;CX.concat([null]).forEach(cx=>{const a=cx===null?-8.75:cx+.3;SB.push(mqX(.34,xp-a,(xp+a)/2,0,0,28));xp=cx-.3;});
 const EC=.15;
 CX.forEach((cx,i)=>{const ph=-s*CPH[i]*PI/180;[-1,1].forEach(k=>{const w=mqWeb(.56,.42,CR,.3);SD.push([w,cx+k*.42,0,0,ph]);SB.push([mqC(.09,.09,.32,12),cx+k*.42,Math.cos(ph)*CR,Math.sin(ph)*CR,0,0,PI/2]);});SB.push([mqC(.25,.25,.6,22),cx,Math.cos(ph)*CR,Math.sin(ph)*CR,0,0,PI/2]);
  /* excêntricos de marcha avante e a ré, adiantados em relação à manivela */
  [1,-1].forEach(k=>{const an=ph+k*s*(PI/2+.5);SD.push([mqC(.5,.5,.13,26),VX[i]+k*.11,Math.cos(an)*EC,Math.sin(an)*EC,0,0,PI/2]);});});
 [.08,-.08,3.05,2.89,-3.05,-2.89].forEach(x=>{if(Math.abs(x)<1)SD.push(mqX(.54,.14,x,0,0,28));});for(let q=0;q<8;q++){const u=q*PI/4;SB.push([mqC(.045,.045,.42,8),0,Math.cos(u)*.44,Math.sin(u)*.44,0,0,PI/2]);}
 SD.push(mqX(.54,.14,-8.68,0,0,28),mqX(.5,.12,8.7,0,0,28));
 sh.add(new T.Mesh(mqMerge(SB),mBright),new T.Mesh(mqMerge(SD),mIron));
 CX.forEach((cx,i)=>{const pr=CD[i]/2;
  /* êmbolo com anéis, haste, cruzeta com pino e sapatas que correm nas guias */
  const pg=G();pg.position.x=cx;mv.add(pg);const A=[[mqC(pr,pr,.1,36),0,3.42,0],[mqC(pr,pr,.1,36),0,3.24,0],[mqC(.1,.1,3.1,16),0,1.75,0],mqX(.13,.74,0,0,0,18)],D=[[mqC(pr-.03,pr-.03,.3,36),0,3.33,0],[mqC(.17,.2,.14,16),0,3.54,0],[mqB(.34,.5,.4),0,.08,0],[mqC(.16,.2,.22,16),0,.42,0]];[-1,1].forEach(k=>{D.push([mqB(.3,.34,.24),0,0,k*.3],[mqB(.56,.8,.12),0,0,k*.5]);A.push([mqB(.54,.76,.03),0,0,k*.575]);});
  pg.add(new T.Mesh(mqMerge(A),mBright),new T.Mesh(mqMerge(D),mIron));
  /* biela: garfo em cima (abraça o pino da cruzeta), corpo cônico e cabeça bipartida embaixo, com bronzes e dois parafusos */
  const rg=G();rg.position.x=cx;mv.add(rg);const B=[[mqC(.11,.155,CL-1.15,18),0,-CL/2-.02,0],[mqB(.62,.16,.26),0,-.46,0]],E=[];[-1,1].forEach(k=>B.push([mqB(.11,.5,.26),k*.27,-.24,0],[mqC(.2,.2,.12,20),k*.27,0,0,0,0,PI/2]));
  B.push([mqB(.44,.3,.74),0,-CL+.35,0],[mqB(.44,.24,.74),0,-CL-.32,0],[mqC(.17,.24,.2,18),0,-CL+.58,0]);[-1,1].forEach(k=>B.push([mqC(.05,.05,.98,10),0,-CL+.02,k*.31],[mqC(.08,.08,.09,6),0,-CL+.54,k*.31],[mqC(.08,.08,.09,6),0,-CL-.48,k*.31]));
  E.push([mqB(.42,.46,.56),0,-CL+.01,0]);rg.add(new T.Mesh(mqMerge(B),mBright),new T.Mesh(mqMerge(E),mBrass));
  /* comando Stephenson: hastes dos excêntricos, setor e haste da válvula */
  const ex=[1,-1].map(k=>{const o=G();o.position.x=VX[i]+k*.11;const L=2.32;o.add(new T.Mesh(mqMerge([[mqC(.055,.075,L-.5,10),0,L/2+.25,0],[mqB(.1,.16,.3),0,.6,0],[mqC(.09,.09,.12,12),0,L,0,0,0,PI/2]]),mBright),new T.Mesh(mqMerge([[new T.TorusGeometry(.535,.05,8,28),0,0,0,0,PI/2]]),mBrass));mv.add(o);return {o,an:-s*CPH[i]*PI/180+k*s*(PI/2+.5),L};});
  const lk=G();lk.position.x=VX[i];lk.add(new T.Mesh(mqMerge([[mqB(.05,.12,.86),-.045,0,0],[mqB(.05,.12,.86),.045,0,0],[mqB(.16,.16,.06),0,0,.42],[mqB(.16,.16,.06),0,0,-.42]]),mIron));mv.add(lk);
  const vz=i===2?[-.52,.52]:[0],sp=G();sp.position.x=VX[i];const VS=[[mqB(.12,.2,.16),0,0,0]];if(vz.length>1)VS.push([mqB(.12,.12,1.2),0,1.55,0],[mqC(.045,.045,1.5,10),0,.75,0]);vz.forEach(z=>VS.push(vz.length>1?[mqC(.045,.045,2,10),0,2.5,z]:[mqC(.045,.045,3.5,10),0,1.75,0]));sp.add(new T.Mesh(mqMerge(VS),mBright));mv.add(sp);
  cyls.push({pg,rg,ph:-s*CPH[i]*PI/180,ex,lk,sp});});
 engines.push({g:g,s:s,c:cyls,sh:sh,
  /* posição de todas as peças para o ângulo th do virabrequim */
  pose(th0){this.sh.rotation.x=th0;for(const c of this.c){const th=th0+c.ph,sn=Math.sin(th),y=CR*Math.cos(th)+Math.sqrt(CL*CL-CR*CR*sn*sn);c.pg.position.y=y;c.rg.position.y=y;c.rg.rotation.x=-Math.asin(CR*sn/CL);
   const h=[0,0];for(let k=0;k<2;k++){const e=c.ex[k],a=th0+e.an,ey=Math.cos(a)*EC,ez=Math.sin(a)*EC,tz=(k?-1:1)*.3,q=Math.asin((tz-ez)/e.L);e.o.position.y=ey;e.o.position.z=ez;e.o.rotation.x=q;h[k]=ey+e.L*Math.cos(q);}
   c.lk.position.y=(h[0]+h[1])/2;c.lk.rotation.x=-Math.atan2(h[0]-h[1],.6);c.sp.position.y=c.lk.position.y+(h[0]-h[1])*.3;}}});
 engines[engines.length-1].pose(0);add('maquina',g,{ex:V(0,-28,0),layer:'maq',clip:false});});
/* turbina Parsons de baixa pressão, condensadores, válvulas de mudança */
let rotor;const dynos=[];
{const g=G(),tx=-62.5;const cs=new T.Mesh(new T.CylinderGeometry(2.7,2.7,9.5,30,1,true,.9,PI*2-1.8),mIronG);cs.rotation.z=PI/2;cs.rotation.y=0;cs.position.set(tx,SY+.6,0);
 const cw=G();cw.position.set(tx,SY+.6,0);const c2=new T.Mesh(new T.CylinderGeometry(2.7,2.7,9.5,30,1,true,-.2,PI*1.25),mIronG);c2.rotation.z=PI/2;cw.add(c2);{const c3=new T.Mesh(new T.CylinderGeometry(2.7,2.7,9.5,30,1,true,PI*1.25-.2,PI*.75),mIronG);c3.rotation.z=PI/2;c3.visible=false;cw.add(c3);MQW.cov.push(c3);}cw.rotation.x=-.5;g.add(cw);
 /* flange horizontal da carcaça, com parafusos, reforços em arco, mancais das pontas e tubo de admissão */
 {const L=[],K=[];[-1,1].forEach(k=>{L.push([mqB(9.7,.26,.3),tx,SY+.6,k*2.78]);for(let x=-4.5;x<=4.6;x+=.6)K.push([mqC(.05,.05,.38,6),tx+x,SY+.6,k*2.82]);});[-3.1,-1,1.1,3.2].forEach(x=>L.push([new T.TorusGeometry(2.72,.07,6,36),tx+x,SY+.6,0,0,PI/2]));
  [-5.6,5.6].forEach(x=>{L.push([mqB(1.1,1.5,1.5),tx+x,SY-.35,0],mqX(.72,.9,tx+x,SY+.6,0,24));K.push([mqC(.06,.06,.3,8),tx+x,SY+1.4,.2],[mqC(.06,.06,.3,8),tx+x,SY+1.4,-.2]);});K.push(mqX(.42,1.6,tx-5.7,SY+.6,0,24));g.add(new T.Mesh(mqMerge(L),mIronG),new T.Mesh(mqMerge(K),mBright));}
 [-4.85,4.85].forEach(o=>cyl(2.8,2.8,.3,mIronG,tx+o,SY+.6,0,g,'x',30));box(11,1.4,6,mIron,tx,1.9,0,g);
 rotor=part(G(),'rotor');rotor.position.set(tx,SY+.6,0);cyl(1.7,1.7,8.6,mBright,0,0,0,rotor,'x',24);for(let i=0;i<9;i++)cyl(2.1+i*.05,2.1+i*.05,.18,M(0xd9b36a,{metalness:.8,roughness:.3}),-3.8+i*.95,0,0,rotor,'x',30);box(.3,.5,.5,mBrass,4.5,1.2,0,rotor);g.add(rotor);
 add('turbina',g,{ex:V(0,-28,0),layer:'maq',clip:false});
 const c=G();[-1,1].forEach(s=>{const sh=new T.Shape();[[0,2.5],[.75,2.35],[1.1,1.7],[1.3,.6],[1.65,-.5],[1.7,-1.2],[1.35,-1.9],[.7,-2.2],[0,-2.25],[-.7,-2.2],[-1.35,-1.9],[-1.7,-1.2],[-1.65,-.5],[-1.3,.6],[-1.1,1.7],[-.75,2.35]].forEach((p,i)=>sh[i?'lineTo':'moveTo'](p[0],p[1]));
  const pe=(l,k)=>{const q=new T.ExtrudeGeometry(sh,{depth:l,bevelEnabled:false});q.translate(0,0,-l/2);q.scale(k,k,1);q.rotateY(PI/2);return q;};const L=[[pe(9.4,1),tx,4.12,s*9.6]],K=[];[-4.7,-1.6,1.6,4.7].forEach(x=>L.push([pe(.16,1.06),tx+x,4.12,s*9.6]));[-3.4,3.4].forEach(x=>L.push([mqB(1.1,.5,2.6),tx+x,2.0,s*9.6]));
  [-1,1].forEach(e=>{K.push(mqX(.55,.7,tx+e*4.95,3.3,s*9.6,22),mqX(.7,.12,tx+e*5.25,3.3,s*9.6,22));});c.add(new T.Mesh(mqMerge(L),mIronG),new T.Mesh(mqMerge(K),mIron));});add('condensador',c,{ex:V(0,-28,0),layer:'maq',clip:false});
 const v=G();[-1,1].forEach(s=>{const z=s*EZ,D=[],K=[],Y=[],whl=(x,y,r)=>{Y.push([new T.TorusGeometry(r,r*.1,8,28),x,y,z,PI/2],[mqC(.09,.09,.1,12),x,y,z]);for(let i=0;i<3;i++)Y.push([mqC(r*.055,r*.055,r*1.95,6),x,y,z,PI/2,0,i*PI/3]);};
  D.push([mqC(.78,.78,1.3,24),-54.6,11.6,z],[mqC(.92,.92,.14,24),-54.6,12.28,z],[mqC(.92,.92,.14,24),-54.6,10.92,z],[mqC(.2,.3,.3,14),-54.6,12.5,z]);K.push(...mqBolts(10,.85,12.38,.04,.1,-54.6,z),[mqC(.05,.05,.7,10),-54.6,12.85,z]);whl(-54.6,13.15,.5);
  D.push([new T.SphereGeometry(.44,18,12),-33.75,11,z],mqX(.42,.12,-33.42,11,z,22),mqX(.32,.5,-33.4,11,z,20),[mqC(.17,.24,.3,14),-33.75,11.5,z],[mqC(.4,.4,.1,20),-33.75,11.42,z]);K.push([mqC(.04,.04,.6,10),-33.75,11.85,z]);whl(-33.75,12.12,.36);
  v.add(new T.Mesh(mqMerge(D),mIron),new T.Mesh(mqMerge(K),mBright),new T.Mesh(mqMerge(Y),mBrass));});
 add('valvulas',v,{ex:V(0,-28,0),layer:'maq',clip:false});
 /* piso, plataforma, repetidor do telégrafo, quadro de manômetros */
 const r=G();/* chapas em módulos: o ajuste ao casco (m5_app.js) levanta só a borda; numa peça única, ele inclinava o piso inteiro na direção da popa */const fl=new T.Mesh(new T.BoxGeometry(55,.1,25,28,1,25),M(0xffffff,{map:plateT}));fl.position.set(-60.5,1.75,0);fl.userData.clipMe=true;r.add(fl);{const pl=G();r.add(pl);MQW.plat.push(pl);box(20,.08,3,M(0x30353a,{transparent:true,opacity:.6}),EX,7.6,0,pl);
 const ra=[];rail(-53,-34,-1.5,7.64,ra);rail(-53,-34,1.5,7.64,ra);lines(ra,0xaab2b8,pl);}add('salaMaq',r,{ex:V(0,-33,0),layer:'maq',clip:false});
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
 /* quadro de manômetros do posto de manobra de cada máquina, sobre dois montantes, voltado para o maquinista (o desenho do quadro é reconstrução) */
 [-1,1].forEach(s=>{const z=s*4.06,L=[[mqB(2.75,.98,.05),EX,3.84,z]],K=[];[-1.2,1.2].forEach(o=>{L.push([mqC(.045,.045,2.5,10),EX+o,3.05,z+s*.06],[mqC(.12,.14,.06,12),EX+o,1.84,z+s*.06]);});[-.5,.5].forEach(o=>K.push([mqB(2.83,.045,.075),EX,3.84+o,z]));[-1.4,1.4].forEach(o=>K.push([mqB(.045,1.04,.075),EX+o,3.84,z]));
  /* tubos de cobre dos manômetros */[-2,-1,0,1,2].forEach(k=>K.push([mqC(.014,.014,1.5,6),EX+k*.5,2.65,z+s*.05]));K.push([mqC(.02,.02,2.2,6),EX,1.95,z+s*.05,0,0,PI/2]);t.add(new T.Mesh(mqMerge(L),mIronG),new T.Mesh(mqMerge(K),mBrass));});
 /* mostradores com escala e ponteiro (leituras ilustrativas) */
 const gT=(v,lab)=>ctex(128,128,(c,w,h)=>{c.fillStyle='#f3efe2';c.fillRect(0,0,w,h);c.strokeStyle='#222';c.fillStyle='#222';c.lineWidth=2;c.textAlign='center';c.font='9px Georgia';
  for(let k=0;k<=10;k++){const an=PI*.75+k/10*PI*1.5;c.beginPath();c.moveTo(64+Math.cos(an)*44,64+Math.sin(an)*44);c.lineTo(64+Math.cos(an)*(k%5?50:54),64+Math.sin(an)*(k%5?50:54));c.stroke();if(k%2===0)c.fillText(String(k*25),64+Math.cos(an)*34,67+Math.sin(an)*34);}
  c.font='bold 9px Georgia';c.fillText(lab,64,108);c.font='8px Georgia';c.fillText(lab==='REVS.'?'P. MIN.':lab==='VACUUM'?'INS.':'LBS',64,118);const an=PI*.75+v*PI*1.5;c.strokeStyle='#8a1a12';c.lineWidth=3;c.beginPath();c.moveTo(64,64);c.lineTo(64+Math.cos(an)*42,64+Math.sin(an)*42);c.stroke();c.beginPath();c.arc(64,64,4,0,PI*2);c.fill();});
 const gFm=[['STEAM',.85],['H.P. REC.',.42],['L.P. REC.',.2],['VACUUM',.72],['REVS.',.68]].map(q=>new T.MeshStandardMaterial({map:gT(q[1],q[0]),roughness:.35,emissive:0x2a2820}));
 [-1,1].forEach(s=>gFm.forEach((fm,k)=>{const o=G(),r=k===0||k===4?.22:.2;o.position.set(EX+(k-2)*.51*-s,3.9,s*4.03);o.rotation.y=s>0?PI:0;const rm=new T.Mesh(new T.TorusGeometry(r,.026,8,28),mBrass);rm.position.z=.03;o.add(rm);const fc=new T.Mesh(new T.CircleGeometry(r-.004,28),fm);fc.position.z=.028;o.add(fc);const pl=new T.Mesh(mqB(.3,.06,.012),mBrass);pl.position.set(0,-.32,.03);o.add(pl);t.add(o);}));
 add('telegrafoM',t,{ex:V(0,-28,0),layer:'maq',clip:false});
 /* sala dos dínamos: 4 grupos de 400 kW */
 const d=G();[[-76,-4.5],[-76,4.5],[-83,-4.5],[-83,4.5]].forEach(p=>{box(2.4,2.6,1.6,mIronG,p[0]+1.6,3.2,p[1],d);cyl(1.25,1.25,1.8,M(0x2c4a3a),p[0]-.9,3.2,p[1],d,'x',20);const fw=G();fw.position.set(p[0]+.25,3.2,p[1]);cyl(1.1,1.1,.22,mIron,0,0,0,fw,'x',20);box(.24,.3,.3,mBrass,0,.9,0,fw);d.add(fw);dynos.push(fw);cyl(.25,.25,.5,mBrass,p[0]-2,3.2,p[1],d,'x');});
 const sb=new T.Mesh(new T.BoxGeometry(.2,3,9),M(0x2a2620));sb.position.set(-87.4,4,0);d.add(sb);for(let i=0;i<12;i++)cyl(.2,.2,.06,mBrass,-87.25,3.4+(i/6|0)*1.2,-3.8+(i%6)*1.5,d,'x',12);
 const f2=new T.Mesh(new T.BoxGeometry(16,.1,22,8,1,22),M(0xffffff,{map:plateT}));f2.position.set(-79.7,1.75,0);f2.userData.clipMe=true;d.add(f2);
 add('dinamo',d,{ex:V(0,-28,0),layer:'maq',clip:false});}
/* linhas de eixo */
const spin=[];
/* cada linha é uma peça só, alinhada do flange da máquina (ou da turbina) ao hélice: eixo, flanges de união aos pares com parafusos, colares do
   mancal de escora (14, documentados) e mancais de apoio fixos no piso */
{const g=G(),line=(a,b,r,x0,dx,s,k,thr)=>{const d=b.clone().sub(a),L=d.length(),o=G(),sp=G(),B=[],D=[];o.position.copy(a);o.quaternion.setFromUnitVectors(V(-1,0,0),d.clone().normalize());g.add(o);o.add(sp);
  B.push(mqX(r,L,-L/2,0,0,24));D.push(mqX(r*1.6,.14,-.07,0,0,26));
  const F=[],T2=[];for(let x=x0;x<L-6;x+=dx){D.push(mqX(r*1.62,.13,-x-.07,0,0,26),mqX(r*1.62,.13,-x+.07,0,0,26));for(let q=0;q<8;q++){const u=q*PI/4;B.push([mqC(.04,.04,.36,6),-x,Math.cos(u)*r*1.36,Math.sin(u)*r*1.36,0,0,PI/2]);}
   /* mancal de apoio no meio de cada trecho */const xb=x+dx/2;if(xb<L-8){const h=a.y+d.y*xb/L-1.8;F.push([mqB(.5,h,1.1),-xb,-h/2,0],[mqC(r+.16,r+.16,.5,20),-xb,0,0,0,0,PI/2],[mqB(.62,.1,1.4),-xb,-h+.05,0]);T2.push([mqC(.05,.03,.12,8),-xb,r+.22,0]);}}
  if(thr){for(let i=0;i<14;i++)B.push(mqX(r+.17,.06,-thr-(i-6.5)*.15,0,0,26));const h=a.y-1.8;F.push([mqB(2.7,h-.12,1.7),-thr,-(h+.12)/2,0],[mqB(2.9,.14,2.1),-thr,-h+.07,0]);[-1,1].forEach(z=>F.push([mqB(2.6,.34,.34),-thr,.02,z*.72]));for(let i=0;i<7;i++)F.push([mqB(.1,.3,1.5),-thr-(i-3)*.33,.0,0]);for(const u of [-1.38,1.38])F.push([mqC(r+.2,r+.2,.3,20),-thr-u,0,0,0,0,PI/2]);[-1,1].forEach(z=>[-1.1,0,1.1].forEach(u=>T2.push([mqC(.05,.05,.3,8),-thr-u,.28,z*.72])));}
  sp.add(new T.Mesh(mqMerge(B),mBright),new T.Mesh(mqMerge(D),mIron));if(F.length)o.add(new T.Mesh(mqMerge(F),mIronG));if(T2.length)o.add(new T.Mesh(mqMerge(T2),mBrass));spin.push({o:sp,s:s,k:k});};
 [-1,1].forEach(s=>line(V(EX-8.75,SY,s*EZ),V(-109.3,3.16,s*6.45),.32,6,8.5,s,1,3.35));
 line(V(-68.9,SY+.6,0),V(-117.3,3.63,0),.28,5,9,1,2.2);
 add('eixo',g,{ex:V(0,-28,0),layer:'maq',clip:false});}
/* tubulação de vapor e percursos das partículas */
{const g=G(),mT=M(0xd8d2c0,{roughness:.9,transparent:true,opacity:.32,depthWrite:false});
 const Pp=(pts,r,k)=>{pipe(pts,r,mT,g);flows[k].push(pts);};
 [-3.2,3.2].forEach(z=>{Pp([V(60,9.2,z),V(-32,9.2,z)],.3,'live');});
 BRX.forEach(b=>[-1,1].forEach(s=>Pp([V(b[0],7.1,s*7.5),V(b[0],9.2,s*7.5),V(b[0],9.2,s*3.2)],.2,'live')));
 [-1,1].forEach(s=>{const z=s*EZ,x=i=>EX+CX[i];Pp([V(-32,9.2,s*3.2),V(-33.75,11,z),V(-34.5,13.05,z),V(EX+3.7,13.05,z),V(EX+3.7,11.95,z)],.24,'live');
  Pp([V(x(1),12.2,z),V(x(1)-.8,13,z),V(x(2)+.8,13,z),V(x(2),12.2,z)],.34,'exp');
  Pp([V(x(2),12.2,z),V(x(2)-.6,13.4,z),V(x(3)+.8,13.4,z),V(x(3),12.2,z)],.42,'exp');Pp([V(x(2),12.2,z),V(x(2),13.9,z),V(x(0)-.6,13.9,z),V(x(0),12.2,z)],.42,'exp');
  Pp([V(x(3),12.2,z),V(-54.6,11.6,z),V(-58,9.5,s*2),V(-60,6.9,s*.8)],.7,'lp');Pp([V(-62.5,6.4,s*1.5),V(-62.5,6.4,s*6),V(-62.5,5.4,s*9.3)],.8,'lp');});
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
