/* ================= O QUE SE VÊ PELAS JANELAS =================
   As vigias e as janelas abertas no casco mostram o mar. As que ficam nas casarias dos conveses A e dos Botes davam para o passeio, com grades, botes e turcos:
   por isso o próprio modelo do navio é fotografado do lado de fora de cada uma delas, no lugar que a sala ocupa, e a foto entra na frente do mar e do céu.
   Uma foto por parede, em seis faces, uma face por quadro; é refeita quando o dia vira noite. Nenhuma janela para corredor, sala ou antepara usa este vidro.
   VD_L[sala]: [x, y, z do lado de fora, no navio; direção de fora, na sala; giro da sala em relação ao navio] */
const VD_L=(()=>{const Q=PI/2;return{escadaria:[[36,30.35,8.95,[0,1],0],[36,30.35,-8.95,[0,-1],0]],ginasio:[[24.5,30.5,8.75,[0,1],0]],palm:[[-62,27.2,-10.7,[0,-1],0],[-67.35,27.2,-6,[-1,0],0]],palmB:[[-62,27.2,10.75,[0,1],0],[-67.35,27.2,6.2,[-1,0],0]],
 camA1:[[56,27.2,10,[0,1],0]],camA3:[[43.9,27.2,9.75,[0,1],0]],copaL:[[-21,27.2,6.25,[0,1],0]],oficial:[[58.6,31.15,-7.4,[-1,0],-Q]]};})();
const VD={c:new Map(),fila:[],cc:null,n:0};
function vdMat(q,k){const b=seaViewMat(),m=new T.ShaderMaterial({uniforms:{t:b.uniforms.t,nt:b.uniforms.nt,uF:{value:null},uM:{value:0},uR:{value:new T.Vector2(Math.cos(q[4]),Math.sin(q[4]))}},vertexShader:b.vertexShader,
  fragmentShader:'uniform samplerCube uF;uniform float uM;uniform vec2 uR;\n'+b.fragmentShader.replace('float g=pow(1.-abs(dot(d,vN))','vec4 fo=textureCube(uF,vec3(uR.x*d.x+uR.y*d.z,d.y,uR.x*d.z-uR.y*d.x))*uM;col=col*(1.-fo.a)+fo.rgb;float g=pow(1.-abs(dot(d,vN))')});m.name='vidro_navio';return m;}
/* troca o vidro comum pelo da parede certa; a direção vem da face que olha para dentro */
function vdPrepara(id){let v=VD.c.get(id);if(v)return v;const s=SETS[id],L=VD_L[id];if(!s||!s.g)return null;v={id,w:L.map((q,i)=>({q,m:vdMat(q,i),rt:null,nf:-9,f:0})),u:0};const sm=seaViewMat(),n=new T.Vector3(),M=new T.Matrix3();s.g.updateMatrixWorld(true);
 s.g.traverse(o=>{if(!o.isMesh||o.material!==sm)return;const N=o.geometry.attributes.normal;if(!N)return;M.getNormalMatrix(o.matrixWorld);n.fromBufferAttribute(N,0).applyMatrix3(M);let b=0,bv=-9;L.forEach((q,i)=>{const d=-n.x*q[3][0]-n.z*q[3][1];if(d>bv){bv=d;b=i;}});if(bv>.6)o.material=v.w[b].m;});VD.c.set(id,v);return v;}
function vdCam(){if(VD.cc)return VD.cc;VD.lado=window.matchMedia&&matchMedia('(pointer:coarse)').matches?256:512;const o={format:T.RGBAFormat,encoding:R.outputEncoding,generateMipmaps:false,minFilter:T.LinearFilter,magFilter:T.LinearFilter};VD.op=o;VD.cc=new T.CubeCamera(.05,95,new T.WebGLCubeRenderTarget(1,o));return VD.cc;}
/* uma face: só o navio, com a luz de fora, e tudo devolvido como estava */
function vdFace(w,i){const cc=vdCam(),nf=S.nf||0;if(!w.rt){w.rt=new T.WebGLCubeRenderTarget(VD.lado,VD.op);w.m.uniforms.uF.value=w.rt.texture;}
 const vis=scene.children.map(o=>o.visible),iv=items.map(it=>it.o.visible),li=[hemi,sun,fillL].map(l=>l.intensity),hc=hemi.color.clone(),hg=hemi.groundColor.clone(),b3=RMB.b[3],cw=CMD.win?CMD.win.on.value:0,au=R.shadowMap.autoUpdate,c0=R.getClearColor(new T.Color()).clone(),a0=R.getClearAlpha(),t0=R.getRenderTarget(),fg=scene.fog,ex=NAV.d;
 try{scene.children.forEach(o=>{if(o!==root&&!o.isLight&&!(o.target))o.visible=false;});root.visible=true;items.forEach(it=>{it.o.visible=it.layer!=='zone'&&it.layer!=='flood'&&!it.inner;});hemi.color.copy(cHem);hemi.groundColor.setHex(0x2a3440);hemi.intensity=(.76-.56*nf)*(SHD.on?1-.32*(1-nf):1);sun.intensity=(.84-.7*nf)*(SHD.on?1+.34*(1-nf):1);fillL.intensity=.35-.19*nf;RMB.b[3]=0;if(CMD.win)CMD.win.on.value=0;
  R.shadowMap.autoUpdate=false;scene.fog=null;cc.position.set(w.q[0],w.q[1],w.q[2]);root.add(cc);root.updateMatrixWorld(true);R.setClearColor(0x000000,0);R.setRenderTarget(w.rt,i);R.clear();R.render(scene,cc.children[i]);}
 catch(e){console.warn('vista da janela',e);}
 finally{root.remove(cc);R.setRenderTarget(t0);R.setClearColor(c0,a0);R.shadowMap.autoUpdate=au;scene.fog=fg;scene.children.forEach((o,k)=>o.visible=vis[k]);items.forEach((it,k)=>it.o.visible=iv[k]);[hemi,sun,fillL].forEach((l,k)=>l.intensity=li[k]);hemi.color.copy(hc);hemi.groundColor.copy(hg);RMB.b[3]=b3;if(CMD.win)CMD.win.on.value=cw;}}
/* chamada uma vez por quadro. Guarda as fotos das três últimas salas */
function vdPasso(dt){const id=S.visit;if(!id||!VD_L[id]||!SETS[id].g||S.ghost||S.exT>.01||LCAB.on){VD.n=0;return;}const v=vdPrepara(id);if(!v)return;if(VD.n===0)v.u=performance.now();if(++VD.n<3)return;
 const nf=S.nf||0;for(const w of v.w){if(w.f===0&&Math.abs(w.nf-nf)>.12)w.f=1,w.nf=nf;if(w.f){vdFace(w,w.f-1);w.f=w.f>=6?0:w.f+1;if(!w.f)w.ok=1;break;}}
 v.w.forEach(w=>{const u=w.m.uniforms.uM;if(w.ok&&u.value<1)u.value=Math.min(1,u.value+dt*4);});
 if(VD.c.size>3){let a=null;VD.c.forEach(q=>{if(q!==v&&q.w[0].rt&&(!a||q.u<a.u))a=q;});let n=0;VD.c.forEach(q=>{if(q.w[0].rt)n++;});if(a&&n>3)a.w.forEach(w=>{if(w.rt)w.rt.dispose();w.rt=null;w.ok=0;w.f=0;w.nf=-9;w.m.uniforms.uM.value=0;w.m.uniforms.uF.value=null;});}}
