/* ================= BÚSSOLA KELVIN: O INSTRUMENTO DA JANELA DE OBSERVAÇÃO =================
   Peças fixas ao navio: aro da bitácula, suspensão cardan, caixa de latão, linha de fé. Peça que o ímã governa: a rosa. Peça que a mão governa: a alidade.
   A rosa segue o tipo seco de Kelvin: papel numa coroa externa, aro leve de alumínio, fios de seda até o centro e oito agulhas curtas penduradas por baixo.
   Medidas e formato da alidade são aproximados: as fontes citam "azimuth mirror" na bússola padrão, sem desenho cotado.
   Desenho próprio, num visor à parte criado ao abrir e liberado ao fechar; a cena do navio fica parada enquanto isso. */
function kv3Lathe(pts,mat,seg){const m=new T.Mesh(new T.LatheGeometry(pts.map(p=>new T.Vector2(p[0],p[1])),seg||96),mat);m.castShadow=m.receiveShadow=true;return m;}
/* reflexos: um céu simples com horizonte e uma faixa clara, só para o latão e o vidro terem o que refletir */
function kv3Env(r){const s=new T.Scene(),c=document.createElement('canvas');c.width=512;c.height=256;const x=c.getContext('2d'),g=x.createLinearGradient(0,0,0,256);[[0,'#f4f8fb'],[.3,'#b9cbd8'],[.49,'#e9e2d2'],[.52,'#3c4a57'],[1,'#12181f']].forEach(q=>g.addColorStop(q[0],q[1]));x.fillStyle=g;x.fillRect(0,0,512,256);
 x.fillStyle='rgba(255,250,235,.95)';x.fillRect(60,34,70,46);x.fillStyle='rgba(30,38,46,.75)';x.fillRect(250,60,34,70);x.fillRect(400,20,16,110);const t=new T.CanvasTexture(c);t.encoding=T.sRGBEncoding;
 const m=new T.Mesh(new T.SphereGeometry(10,32,16),new T.MeshBasicMaterial({map:t,side:T.BackSide}));s.add(m);const p=new T.PMREMGenerator(r),e=p.fromScene(s,.02);p.dispose();t.dispose();m.geometry.dispose();m.material.dispose();return e;}
/* graduação gravada no aro de latão: marcações a partir da proa */
function kv3Aro(){const c=document.createElement('canvas');c.width=c.height=1024;const x=c.getContext('2d');x.translate(512,512);const g=x.createRadialGradient(-160,-200,60,0,0,520);g.addColorStop(0,'#e6c986');g.addColorStop(.6,'#c49a4e');g.addColorStop(1,'#94692c');x.fillStyle=g;x.fillRect(-512,-512,1024,1024);x.strokeStyle=x.fillStyle='#2a1a08';x.textAlign='center';x.textBaseline='middle';x.font='600 21px Georgia,serif';
 for(let i=0;i<360;i++){x.save();x.rotate(i*PI/180);x.lineWidth=i%10?1.3:2.4;x.beginPath();x.moveTo(0,-506);x.lineTo(0,i%10?i%5?-494:-489:-484);x.stroke();if(i%30===0)x.fillText(String(i),0,-468);x.restore();}return c;}
function kv3Monta(cv){const r=new T.WebGLRenderer({canvas:cv,antialias:true,alpha:true,powerPreference:'low-power'});r.setPixelRatio(Math.min(2,devicePixelRatio||1));r.outputEncoding=T.sRGBEncoding;r.toneMapping=T.ACESFilmicToneMapping;r.toneMappingExposure=.74;r.shadowMap.enabled=true;r.shadowMap.type=T.PCFSoftShadowMap;
 const s=new T.Scene(),cam=new T.PerspectiveCamera(26,1,.5,14),env=kv3Env(r),an=r.capabilities.getMaxAnisotropy(),tx=c=>{const t=new T.CanvasTexture(c);t.encoding=T.sRGBEncoding;t.anisotropy=an;return t;},
  M=(c,o)=>new T.MeshStandardMaterial(Object.assign({color:c,metalness:1,roughness:.3,envMap:env.texture,envMapIntensity:1},o)),
  latao=M(0xc89a48),latao2=M(0x9c7230,{roughness:.42}),claro=M(0xe2c078,{roughness:.2}),escuro=M(0x1d1a16,{metalness:.25,roughness:.6}),alum=M(0xd5d9da,{roughness:.36}),aco=M(0x4b5a66,{roughness:.28});
 const g=new T.Group();s.add(g);
 /* aro da bitácula (madeira por fora, latão por dentro) e cardan */
 g.add(kv3Lathe([[1.17,-.62],[1.2,-.1],[1.2,-.02],[1.16,.02],[1.1,.02],[1.08,-.02],[1.08,-.62]],M(0x3a1509,{metalness:0,roughness:.5,envMapIntensity:.35})),kv3Lathe([[1.1,.015],[1.12,.04],[1.1,.055],[1.07,.045],[1.06,-.3]],latao));
 const cd=kv3Lathe([[.975,-.05],[1.015,-.05],[1.015,.02],[.975,.02],[.975,-.05]],latao2);g.add(cd);
 [[1.04,0,1],[-1.04,0,1],[0,.955,0],[0,-.955,0]].forEach(p=>{const e=new T.Mesh(new T.CylinderGeometry(.022,.022,.1,20),claro);e.position.set(p[0],-.012,p[1]);e.rotation[p[2]?'z':'x']=PI/2;e.castShadow=true;g.add(e);});
 /* caixa: fundo claro, parede e aro graduado */
 const cx=new T.Group();g.add(cx);cx.add(kv3Lathe([[.93,.0],[.93,-.06],[.9,-.42],[.78,-.62],[.4,-.7],[0,-.7]],latao2),kv3Lathe([[0,-.46],[.62,-.46],[.78,-.4],[.83,-.2],[.835,.0]],M(0xe4dfd0,{metalness:0,roughness:.62,side:T.DoubleSide,envMapIntensity:.35})));
 const ar=new T.Mesh(new T.RingGeometry(.835,.94,160,1),M(0xffffff,{map:tx(kv3Aro()),metalness:.72,roughness:.34}));{const u=ar.geometry.attributes.uv,p=ar.geometry.attributes.position;for(let i=0;i<u.count;i++)u.setXY(i,.5+p.getX(i)/1.88,.5+p.getY(i)/1.88);}ar.rotation.x=-PI/2;ar.position.y=.018;ar.receiveShadow=true;cx.add(ar,kv3Lathe([[.94,.018],[.948,.0],[.945,-.05]],claro),kv3Lathe([[.826,-.05],[.826,.02],[.836,.024],[.84,.018]],claro));
 [45,135,225,315].forEach(a=>{const q=a*PI/180,p=new T.Mesh(new T.CylinderGeometry(.013,.013,.008,18),claro);p.position.set(Math.sin(q)*.86,.021,-Math.cos(q)*.86);cx.add(p);const f=new T.Mesh(new T.BoxGeometry(.021,.003,.003),escuro);f.position.set(p.position.x,.026,p.position.z);f.rotation.y=a;cx.add(f);});
 /* linha de fé: traço preto vertical na parede da caixa, no lado da proa, com a marca no aro */
 const lf=new T.Mesh(new T.BoxGeometry(.011,.3,.006),escuro);lf.position.set(0,-.13,-.826);cx.add(lf);const lm=new T.Mesh(new T.ConeGeometry(.026,.06,3),M(0x9b2a1d,{metalness:.1,roughness:.5}));lm.rotation.set(PI/2,PI,0);lm.scale.set(1,1,.25);lm.position.set(0,.024,-.9);cx.add(lm);
 /* rosa */
 const ro=new T.Group();ro.position.y=-.13;cx.add(ro);const cc=document.createElement('canvas');kelvinCard(cc,true);
 const pa=new T.Mesh(new T.RingGeometry(.345,.775,160,1),new T.MeshStandardMaterial({map:tx(cc),transparent:true,alphaTest:.05,roughness:.88,metalness:0,side:T.DoubleSide,envMap:env.texture,envMapIntensity:.3}));{const u=pa.geometry.attributes.uv,p=pa.geometry.attributes.position;for(let i=0;i<u.count;i++)u.setXY(i,.5+p.getX(i)/1.55,.5+p.getY(i)/1.55);}pa.rotation.x=-PI/2;pa.castShadow=pa.receiveShadow=true;ro.add(pa);
 const al=new T.Mesh(new T.TorusGeometry(.778,.0085,10,140),alum);al.rotation.x=PI/2;al.position.y=-.004;al.castShadow=true;ro.add(al);
 {const p=[],q=[];for(let i=0;i<32;i++){const a=i*PI/16;p.push(Math.sin(a)*.36,-.002,Math.cos(a)*.36,Math.sin(a)*.05,.018,Math.cos(a)*.05);}const l=new T.LineSegments(new T.BufferGeometry().setAttribute('position',new T.Float32BufferAttribute(p,3)),new T.LineBasicMaterial({color:0x6b1f18}));ro.add(l);
  [[.05,.27],[.115,.245],[.18,.21],[.245,.165]].forEach(n=>[-1,1].forEach(k=>{const e=new T.Mesh(new T.CylinderGeometry(.0065,.0065,n[1]*2,8),aco);e.rotation.x=PI/2;e.position.set(n[0]*k,-.085,0);e.castShadow=true;ro.add(e);[-1,1].forEach(z=>q.push(n[0]*k,-.085,z*n[1]*.85,n[0]*k*1.1,-.002,z*Math.sqrt(.36*.36-n[0]*n[0]*1.21)));}));
  ro.add(new T.LineSegments(new T.BufferGeometry().setAttribute('position',new T.Float32BufferAttribute(q,3)),new T.LineBasicMaterial({color:0xb9b09a})));}
 ro.add(kv3Lathe([[.052,-.006],[.055,.004],[.052,.016],[.03,.024],[.022,.045],[0,.05]],alum,40));const saf=new T.Mesh(new T.SphereGeometry(.014,16,10),M(0x35608f,{metalness:.1,roughness:.08}));saf.position.y=.05;ro.add(saf);
 /* pino que sustenta a rosa */
 const pn=new T.Mesh(new T.CylinderGeometry(.008,.02,.3,16),latao);pn.position.y=-.31;cx.add(pn);
 /* vidro */
 const vi=new T.Mesh(new T.CircleGeometry(.83,96),new T.MeshStandardMaterial({color:0xdfeaf0,metalness:0,roughness:.04,transparent:true,opacity:.1,envMap:env.texture,envMapIntensity:1.6,depthWrite:false}));vi.rotation.x=-PI/2;vi.position.y=.006;vi.renderOrder=3;cx.add(vi);
 /* alidade: gira sobre o centro do vidro, apoiada no aro */
 const ad=new T.Group();ad.position.y=.03;cx.add(ad);const bx=(w,h,d,m,x,y,z,k)=>{const e=new T.Mesh(new T.BoxGeometry(w,h,d),m);e.position.set(x,y,z);e.castShadow=true;(k||ad).add(e);return e;};
 [-1,1].forEach(k=>bx(.016,.016,1.76,claro,k*.052,.008,0));[.8,.3,-.3].forEach(z=>bx(.12,.014,.02,latao,0,.008,z));ad.add(kv3Lathe([[.0,.05],[.03,.05],[.045,.036],[.05,.018],[.075,.014],[.078,0],[0,0]],latao,48));
 /* apoios curvos sobre o aro */
 [0,PI].forEach(a=>{const e=new T.Mesh(new T.TorusGeometry(.888,.014,10,28,.62),latao);e.rotation.set(PI/2,0,-PI/2-.31+a);e.position.y=.004;e.castShadow=true;ad.add(e);});
 /* pínula de fio, do lado do objeto */
 bx(.012,.27,.012,claro,-.062,.145,-.89);bx(.012,.27,.012,claro,.062,.145,-.89);bx(.136,.014,.014,claro,0,.28,-.89);bx(.136,.018,.02,latao,0,.014,-.89);bx(.0035,.26,.0035,escuro,0,.145,-.89);
 /* tubo da lente com o prisma, do lado do observador */
 const tb=new T.Group();tb.position.set(0,.1,.68);tb.rotation.x=.5;ad.add(tb);tb.add(kv3Lathe([[.066,-.09],[.07,-.08],[.07,.09],[.078,.095],[.078,.115],[.06,.115],[.058,-.085]],latao,48));{const l=new T.Mesh(new T.SphereGeometry(.09,32,10,0,PI*2,0,.74),new T.MeshStandardMaterial({color:0xbfd8e2,roughness:.02,metalness:.1,transparent:true,opacity:.45,envMap:env.texture,envMapIntensity:2}));l.position.y=.04;l.renderOrder=4;tb.add(l);}
 {const p=new T.Mesh(new T.CylinderGeometry(.058,.058,.11,3),new T.MeshStandardMaterial({color:0x9fc0cd,roughness:.03,metalness:.2,transparent:true,opacity:.7,envMap:env.texture,envMapIntensity:2.2}));p.rotation.z=PI/2;p.position.set(0,.165,-.02);p.renderOrder=4;tb.add(p);[-1,1].forEach(k=>{const e=new T.Mesh(new T.CylinderGeometry(.028,.028,.012,20),claro);e.rotation.z=PI/2;e.position.set(k*.066,.165,-.02);tb.add(e);bx(.01,.08,.03,latao,k*.068,.13,-.02,tb);});}
 bx(.02,.09,.02,latao,-.05,.05,.78);bx(.02,.09,.02,latao,.05,.05,.78);
 /* luz do dia pela amurada de bombordo; à noite, o lampião sob o fundo fosco */
 s.add(new T.HemisphereLight(0xdfeaf2,0x3a3026,.55));const sol=new T.DirectionalLight(0xfff1d8,1.9);sol.position.set(-2.6,4.2,-2);sol.castShadow=true;sol.shadow.mapSize.set(1024,1024);Object.assign(sol.shadow.camera,{left:-1.4,right:1.4,top:1.4,bottom:-1.4,near:1,far:9});sol.shadow.bias=-.0006;sol.shadow.normalBias=.012;s.add(sol);
 const lamp=new T.PointLight(0xffb45e,0,3);lamp.position.set(0,-.4,0);cx.add(lamp);
 return{r,s,cam,env,g,cx,cd,ro,ad,sol,lamp,px:0,py:0,vx:0,vy:0};}
function kv3Livre(){const k=KELVIN.v3;if(!k)return;KELVIN.v3=null;cancelAnimationFrame(k.raf);k.s.traverse(o=>{if(o.geometry)o.geometry.dispose();if(o.material){if(o.material.map)o.material.map.dispose();o.material.dispose();}});k.env.dispose();k.r.dispose();try{k.r.forceContextLoss();}catch(_){}
 /* o visor perdido não volta a desenhar: o próximo abre numa folha nova */const c=k.r.domElement,n=document.createElement('canvas');n.className=c.className;n.setAttribute('aria-hidden','true');c.replaceWith(n);}
function kv3Abre(){const c=KELVIN.dialog.querySelector('.kv3');if(KELVIN.v3||!c)return;let k;try{k=KELVIN.v3=kv3Monta(c);}catch(e){console.warn('kelvin 3d',e);KELVIN.v3=null;KELVIN.dialog.classList.remove('gl');return;}KELVIN.dialog.classList.add('gl');
 c.addEventListener('webglcontextlost',e=>{e.preventDefault();if(KELVIN.v3===k){cancelAnimationFrame(k.raf);KELVIN.dialog.classList.remove('gl');}});
 let last=performance.now(),w=0,b0=null;const calmo=matchMedia('(prefers-reduced-motion:reduce)').matches;
 const tick=now=>{if(KELVIN.v3!==k)return;k.raf=requestAnimationFrame(tick);const dt=Math.min(.05,(now-last)/1000);last=now;const n=Math.round(c.clientWidth);if(!n)return;if(n!==w){w=n;k.r.setSize(n,n,false);}
  const e=1-Math.exp(-dt*7);k.px+=(k.vx-k.px)*e;k.py+=(k.vy-k.py)*e;const ax=calmo?0:k.px*.11,ay=.36+(calmo?0:k.py*.1);k.cam.position.set(Math.sin(ax)*5.6,Math.cos(ay)*5.6,Math.sin(ay)*5.6);k.cam.lookAt(0,-.17,0);
  /* a rosa amortece o giro, como a de Kelvin; a leitura escrita é sempre a exata */
  const m=KELVIN.mag||0;if(b0===null)b0=m;b0+=(((m-b0)%360+540)%360-180)*Math.min(1,dt*4);k.ro.rotation.y=b0*PI/180;k.ad.rotation.y=-(KELVIN.shown||0)*PI/180;
  /* cardan: a caixa fica a prumo enquanto o aro acompanha o balanço do navio */k.g.rotation.z=(root._rol||0)*.4;k.cx.rotation.z=-k.g.rotation.z;
  const nf=S.nf||0;k.r.toneMappingExposure=.74-.3*nf;k.sol.intensity=1.9-1.5*nf;k.sol.color.setHex(nf>.5?0xaac4e6:0xfff1d8);k.lamp.intensity=1.5*nf;k.r.render(k.s,k.cam);};
 k.raf=requestAnimationFrame(tick);}
/* ângulo do ponto tocado em volta do centro, no plano do aro */
function kv3Ang(x,y,r){const k=KELVIN.v3;if(!k)return Math.atan2(x-r.left-r.width/2,-(y-r.top-r.height/2))*180/PI;const q=new T.Raycaster(),p=V();k.cam.updateMatrixWorld();q.setFromCamera(new T.Vector2((x-r.left)/r.width*2-1,1-(y-r.top)/r.height*2),k.cam);if(!q.ray.intersectPlane(new T.Plane(V(0,1,0),-.03),p))return null;return Math.hypot(p.x,p.z)<.09?null:Math.atan2(p.x,-p.z)*180/PI;}
