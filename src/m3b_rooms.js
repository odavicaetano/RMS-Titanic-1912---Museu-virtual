/* ===== MÓDULO 3b - salões e instalações (reconstruções), portas de passagem, elevadores ===== */
const walnutT=panelTex('#a8753f','#6a4420','#e0c070'),sycT=panelTex('#c9b182','#8f7a4f','#e6d6ae');
const carpet2=(a,b)=>ctex(64,64,(c,w,h)=>{c.fillStyle=a;c.fillRect(0,0,w,h);c.strokeStyle=b;c.lineWidth=2;c.strokeRect(6,6,52,52);c.beginPath();c.arc(32,32,10,0,7);c.stroke();});
const carpetG=carpet2('#2f5a44','#c9a85a'),carpetP=carpet2('#a8566a','#e9c9a0'),carpetB=carpet2('#6a4a2e','#c9a85a');
const trellisT=ctex(64,64,(c,w,h)=>{c.fillStyle='#efe9d6';c.fillRect(0,0,w,h);c.strokeStyle='#6f8f5a';c.lineWidth=2;for(let i=-64;i<128;i+=16){c.beginPath();c.moveTo(i,0);c.lineTo(i+64,64);c.stroke();c.beginPath();c.moveTo(i+64,0);c.lineTo(i,64);c.stroke();}c.fillStyle='#3f7a3a';for(let i=0;i<14;i++){c.beginPath();c.ellipse(Math.random()*64,Math.random()*64,4,2,Math.random()*3,0,7);c.fill();}});
const moorT=ctex(64,64,(c,w,h)=>{c.fillStyle='#1f6f78';c.fillRect(0,0,w,h);c.fillStyle='#e9dfb8';c.beginPath();c.moveTo(32,4);c.lineTo(60,32);c.lineTo(32,60);c.lineTo(4,32);c.fill();c.fillStyle='#b8452e';c.beginPath();c.arc(32,32,10,0,7);c.fill();c.fillStyle='#1f4f8a';c.fillRect(28,28,8,8);});
const wtileT=ctex(32,32,(c,w,h)=>{c.fillStyle='#eef1f0';c.fillRect(0,0,w,h);c.strokeStyle='#b9c4c6';c.strokeRect(0,0,w,h);});
const rbtileT=ctex(64,64,(c,w,h)=>{c.fillStyle='#8a2f2a';c.fillRect(0,0,w,h);c.fillStyle='#2c4f7a';c.fillRect(0,0,32,32);c.fillRect(32,32,32,32);c.fillStyle='#d9c9a0';c.fillRect(28,28,8,8);});
const bookT=ctex(128,32,(c,w,h)=>{for(let x=0;x<w;){const bw=4+Math.random()*6;c.fillStyle=['#6a2a22','#2a4a3a','#3a3a5a','#7a5a2a','#4a2a3a'][Math.random()*5|0];c.fillRect(x,2,bw-1,h-2);x+=bw;}},3,1);
/* evocação de uma marinha de porto, no lugar de "Plymouth Harbour" de Norman Wilkinson (1878-1971), que ficava sobre a lareira do
   salão de fumar; a obra original se perdeu com o navio e a reprodução está protegida por direito autoral: isto não é uma cópia */
let _harbT=null;function harbourT(){if(_harbT)return _harbT;return _harbT=ctex(512,288,(c,w,h)=>{const sk=c.createLinearGradient(0,0,0,h*.55);sk.addColorStop(0,'#8ea6b4');sk.addColorStop(1,'#d8cfb4');c.fillStyle=sk;c.fillRect(0,0,w,h);
 for(let i=0;i<40;i++){c.fillStyle='rgba(250,240,220,'+(Math.random()*.25)+')';c.beginPath();c.ellipse(Math.random()*w,Math.random()*h*.4,30+Math.random()*60,6+Math.random()*10,0,0,7);c.fill();}
 c.fillStyle='#6f7a62';c.beginPath();c.moveTo(0,h*.52);c.quadraticCurveTo(w*.25,h*.4,w*.48,h*.5);c.quadraticCurveTo(w*.7,h*.44,w,h*.53);c.lineTo(w,h*.58);c.lineTo(0,h*.58);c.fill();
 const sea=c.createLinearGradient(0,h*.55,0,h);sea.addColorStop(0,'#5d7d86');sea.addColorStop(1,'#2e4a52');c.fillStyle=sea;c.fillRect(0,h*.56,w,h*.44);
 for(let i=0;i<220;i++){const y=h*.58+Math.random()*h*.42;c.strokeStyle='rgba(230,235,225,'+(Math.random()*.22)+')';c.lineWidth=1+Math.random()*1.5;c.beginPath();const x=Math.random()*w;c.moveTo(x,y);c.lineTo(x+8+Math.random()*24,y);c.stroke();}
 c.fillStyle='#4a4038';c.fillRect(w*.6,h*.54,w*.4,h*.05);for(let i=0;i<6;i++)c.fillRect(w*.62+i*28,h*.47,14,h*.08);
 [[w*.22,h*.66,1],[w*.42,h*.6,.6]].forEach(q=>{const[x,y,k]=q;c.fillStyle='#2a2420';c.beginPath();c.moveTo(x-60*k,y);c.lineTo(x+60*k,y);c.lineTo(x+48*k,y+14*k);c.lineTo(x-52*k,y+14*k);c.fill();c.fillRect(x-6*k,y-60*k,4*k,60*k);c.fillRect(x+20*k,y-50*k,4*k,50*k);
  c.fillStyle='rgba(240,232,210,.85)';c.beginPath();c.moveTo(x-4*k,y-58*k);c.lineTo(x-4*k,y-12*k);c.lineTo(x+16*k,y-16*k);c.fill();});
 c.fillStyle='rgba(40,30,20,.25)';c.fillRect(0,0,w,h);const v=c.createRadialGradient(w/2,h/2,h*.3,w/2,h/2,w*.6);v.addColorStop(0,'rgba(0,0,0,0)');v.addColorStop(1,'rgba(30,20,10,.45)');c.fillStyle=v;c.fillRect(0,0,w,h);});}
const paintT=ctex(128,64,(c,w,h)=>{c.fillStyle='#6f8fa8';c.fillRect(0,0,w,h);c.fillStyle='#3a5a6a';c.fillRect(0,40,w,24);c.fillStyle='#d9c9a0';c.fillRect(20,30,30,12);c.fillRect(70,26,14,16);c.strokeStyle='#caa25a';c.lineWidth=5;c.strokeRect(2,2,w-4,h-4);});
const doorT=ctex(64,128,(c,w,h)=>{c.fillStyle='#e9e4d6';c.fillRect(0,0,w,h);c.strokeStyle='#a9a28f';c.lineWidth=2;[[11,9,42,47],[11,72,42,46]].forEach(q=>{c.fillStyle='#ddd7c6';c.fillRect(...q);c.strokeRect(...q);c.strokeStyle='#f6f3ea';c.lineWidth=1;c.strokeRect(q[0]+2,q[1]+2,q[2]-4,q[3]-4);c.strokeStyle='#a9a28f';c.lineWidth=2;});c.strokeStyle='#c4bca8';c.lineWidth=1;c.strokeRect(.5,.5,w-1,h-1);});
const gT=ctex(64,128,(c,w,h)=>{c.clearRect(0,0,w,h);c.strokeStyle='#caa25a';c.lineWidth=1.5;for(let x=4;x<w;x+=7){c.beginPath();c.moveTo(x,4);c.lineTo(x,h-4);c.stroke();}for(let y=10;y<h;y+=30){c.beginPath();c.moveTo(2,y);c.lineTo(w-2,y);c.stroke();}c.lineWidth=4;c.strokeRect(2,2,w-4,h-4);});
const KG={},bx=(w,h,d)=>KG[w+'_'+h+'_'+d]||(KG[w+'_'+h+'_'+d]=new T.BoxGeometry(w,h,d));
function pc(g,geo,m,x,y,z,ry){const o=new T.Mesh(geo,m);o.position.set(x,y,z);if(ry)o.rotation.y=ry;g.add(o);return o;}
const KM={},km=c=>KM[c]||(KM[c]=M(c,{roughness:.75}));
function grp(g,x,z,n,cc,ct,R){rtab(g,x,z,.45,ct);for(let i=0;i<n;i++){const a=i*PI*2/n+.4;armch(g,x+(R||1)*Math.sin(a),z+(R||1)*Math.cos(a),a+PI,cc);}}
function dine(g,x,z,cc,ct){stab(g,x,z,.95,.95,ct);[[.72,0,-PI/2],[-.72,0,PI/2],[0,.72,PI],[0,-.72,0]].forEach(p=>chair(g,x+p[0],z+p[1],p[2],cc));tqTableLamp(g,x,.78,z);}
/* lareira: consolo de mármore, quadro acima e, na boca, o fogo.
   kind 'carvao': fogo de carvão aceso, com chamas animadas (salão de fumar da 1ª classe: a única lareira a carvão de verdade a bordo).
   kind 'eletrica': aquecedor elétrico de efeito carvão, com barras incandescentes e brilho suave, sem chamas (lounge e sala de leitura). */
let _fireU=null;const _fireMats=[];
function fireMat(seed){if(!_fireU)_fireU={t:{value:0}};const m=new T.ShaderMaterial({uniforms:{t:_fireU.t,sd:{value:seed},heat:{value:0}},transparent:true,depthWrite:false,blending:T.AdditiveBlending,side:DS,
 vertexShader:'varying vec2 vU;void main(){vU=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
 fragmentShader:'uniform float t;uniform float sd;uniform float heat;varying vec2 vU;'+
  'float h(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}'+
  'float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y);}'+
  'float fb(vec2 p){float v=0.,a=.5;for(int k=0;k<4;k++){v+=a*n(p);p*=2.03;a*=.5;}return v;}'+
  'void main(){vec2 u=vU;float y=u.y;float q=fb(vec2(u.x*3.+sd*7.,y*2.6-t*2.2+sd*3.));'+
  'float w=.46*(1.-y)*(1.-y*.35)+.03;float d=abs(u.x-.5+(q-.5)*.22*y)/w;'+
  'float i=clamp(1.-d-(q-.45)*1.1*y-y*.55,0.,1.);i*=smoothstep(0.,.08,y);i=pow(i,1.4);'+
  'vec3 c=mix(vec3(.75,.12,.02),vec3(1.,.55,.12),smoothstep(.05,.45,i));c=mix(c,vec3(1.,.92,.6),smoothstep(.55,.95,i));'+
  'gl_FragColor=vec4(c*i*1.6,i*heat);}'});_fireMats.push(m);return m;}
function firep(g,x,z,ry,kind,over,cor){kind=kind||'eletrica';const a=G();a.position.set(x,0,z);a.rotation.y=ry;const mm=km(cor||0xe9e6de);pc(a,bx(1.9,1.25,.3),mm,0,.62,0);pc(a,bx(2.1,.1,.42),mm,0,1.3,0);
 /* boca da lareira: fundo de ferro escuro, laterais e lareira (soleira) de mármore escuro */
 pc(a,bx(1,.8,.1),km(0x1a1512),0,.42,.12);pc(a,bx(.08,.8,.22),km(0x2a2420),-.52,.42,.22);pc(a,bx(.08,.8,.22),km(0x2a2420),.52,.42,.22);pc(a,bx(1.3,.04,.5),km(0x3a3430),0,.02,.36);
 const iron=M(0x1c1a18,{metalness:.6,roughness:.5});
 /* grelha de ferro */
 pc(a,bx(.78,.03,.03),iron,0,.08,.33);pc(a,bx(.78,.03,.03),iron,0,.26,.33);for(let i=-3;i<=3;i++)pc(a,bx(.025,.2,.025),iron,i*.11,.17,.335);
 /* brasas: pedaços de carvão com brilho que pulsa */
 const coalM=new T.MeshStandardMaterial({color:0x221812,emissive:0xff5a14,emissiveIntensity:.8,roughness:.9,transparent:true});
 const r=(i)=>{const v=Math.sin(i*91.7+x*13.1+z*7.3)*43758.5;return v-Math.floor(v);};
 for(let i=0;i<14;i++){const c=new T.Mesh(new T.IcosahedronGeometry(.045+r(i)*.03,0),coalM);c.position.set((r(i+20)-.5)*.62,.12+r(i+40)*.1,.24+r(i+60)*.08);c.rotation.set(r(i+1)*3,r(i+2)*3,0);a.add(c);}
 const L=new T.PointLight(0xff8a3a,0,kind==='carvao'?6:4,2);L.position.set(0,.45,.7);a.add(L);
 let flames=null;
 if(kind==='carvao'){flames=G();[[0,.42,.62,0],[-.18,.34,.46,.6],[.2,.36,.5,-.5],[.02,.3,.4,1.2]].forEach((q,k)=>{const fl=new T.Mesh(new T.PlaneGeometry(q[2],q[1]+.15),fireMat(k*1.37+x*.1));fl.position.set(q[0],.16+(q[1]+.15)/2,.27);fl.rotation.y=q[3];fl.renderOrder=3;flames.add(fl);});a.add(flames);}
 else{/* aquecedor elétrico: três barras incandescentes atrás de uma grade de latão */
  const barM=new T.MeshStandardMaterial({color:0x5a2010,emissive:0xff6a20,emissiveIntensity:1.1,transparent:true});[.36,.5,.64].forEach(y=>{const b=new T.Mesh(new T.CylinderGeometry(.022,.022,.7,10),barM);b.rotation.z=PI/2;b.position.set(0,y,.2);a.add(b);});
  const br=M(0xb8924a,{metalness:.8,roughness:.35});pc(a,bx(.82,.03,.02),br,0,.74,.24);for(let i=-4;i<=4;i++)pc(a,bx(.012,.46,.012),br,i*.09,.5,.245);a.userData.bars=barM;}
 /* interação discreta: estado independente por lareira/aquecedor, inicialmente desligado. */
 let lit=false,heat=0,fromHeat=0,changedAt=0;
 const coldBar=new T.Color(0x292421),hotBar=new T.Color(0x5a2010);
 const updateHeat=tt=>{const p=Math.max(0,Math.min(1,(tt-changedAt)/(lit?1.15:.85))),ease=p*p*(3-2*p);heat=fromHeat+((lit?1:0)-fromHeat)*ease;
  if(_fireU&&heat>0)_fireU.t.value=tt;const fl=kind==='carvao'?(.83+.10*Math.sin(tt*7.3+x)+.06*Math.sin(tt*17.1)+.04*Math.sin(tt*4.7)):(.92+.05*Math.sin(tt*1.3+x));
  L.intensity=(kind==='carvao'?.75:.35)*fl*heat;coalM.emissiveIntensity=(kind==='carvao'?.9:.55)*(.82+.15*Math.sin(tt*2.1+x)+.07*Math.sin(tt*7.7))*heat;
  if(a.userData.bars){a.userData.bars.color.copy(coldBar).lerp(hotBar,heat);a.userData.bars.emissiveIntensity=(1.05+.08*Math.sin(tt*.9))*heat;}
  if(flames){flames.visible=lit||heat>.001;flames.children.forEach(f=>{f.material.uniforms.heat.value=heat;});}};
 const setHeat=on=>{const tt=performance.now()/1000;updateHeat(tt);fromHeat=heat;changedAt=tt;lit=on;if(flames&&on)flames.visible=true;};
 const toggleHeat=()=>setHeat(!lit);
 /* marca somente as peças do aparelho, não o quadro nem objetos próximos; sem pistas na interface */
 a.traverse(o=>{if(o.isMesh){o.userData.heatToggle=toggleHeat;o.userData.heatSet=on=>{if(on!==lit)setHeat(on);};}});
 setHeat(false);
 const hook=new T.Mesh(new T.PlaneGeometry(.01,.01),new T.MeshBasicMaterial({transparent:true,opacity:0,depthWrite:false}));hook.position.set(0,.5,.3);hook.frustumCulled=false;a.add(hook);
 hook.onBeforeRender=()=>{if(lit||heat>0)updateHeat(performance.now()/1000);};
 /* acima do consolo, conforme cada salão: 'quadro' (salão de fumar), 'espelho' (lounge, atrás da estatueta) ou nada (painéis lisos) */
 const gilt=M(0xb8924a,{metalness:.7,roughness:.38}),frame=(w,h,y,t)=>{[[0,h/2+t/2,w+2*t,t],[0,-h/2-t/2,w+2*t,t],[-w/2-t/2,0,t,h],[w/2+t/2,0,t,h]].forEach(q=>pc(a,bx(q[2],q[3],.07),gilt,q[0],y+q[1],-.16));
  const sh=new T.Mesh(new T.PlaneGeometry(w+2*t+.08,h+2*t+.08),new T.MeshBasicMaterial({color:0,transparent:true,opacity:.22,depthWrite:false}));sh.position.set(.02,y-.03,-.197);a.add(sh);};
 if(over==='quadro'){const W=1.5,H=W*288/512,y=1.36+.18+H/2+.08;const p=new T.Mesh(new T.PlaneGeometry(W,H),new T.MeshStandardMaterial({map:harbourT(),roughness:.7}));p.position.set(0,y,-.13);a.add(p);frame(W,H,y,.09);}
 else if(over==='espelho'){const W=1.3,H=1.4,y=1.36+H/2+.1;cafMirror(a,W,H,y);}
 g.add(a);}
/* estante: caixa de mogno com prateleiras e livros em volume (alturas, larguras e cores variadas, tiras douradas na lombada) */
const spineT=ctex(32,128,(c,w,h)=>{c.fillStyle='#ffffff';c.fillRect(0,0,w,h);const g=c.createLinearGradient(0,0,w,0);g.addColorStop(0,'rgba(0,0,0,.35)');g.addColorStop(.25,'rgba(0,0,0,0)');g.addColorStop(.8,'rgba(0,0,0,.05)');g.addColorStop(1,'rgba(0,0,0,.4)');c.fillStyle=g;c.fillRect(0,0,w,h);c.fillStyle='rgba(255,226,140,.9)';[12,18,h-20,h-14].forEach(y=>c.fillRect(2,y,w-4,2));c.fillRect(5,34,w-10,10);});
const _bkG=new T.BoxGeometry(1,1,1),_bkM=new T.MeshStandardMaterial({map:spineT,roughness:.75});
function shelf(g,x,z,ry,w){const a=G();a.position.set(x,0,z);a.rotation.y=ry;const wd=km(0x4a2a16);
 pc(a,bx(w,2.1,.04),wd,0,1.05,-.155);pc(a,bx(.04,2.1,.35),wd,-w/2+.02,1.05,0);pc(a,bx(.04,2.1,.35),wd,w/2-.02,1.05,0);pc(a,bx(w,.05,.36),wd,0,2.08,0);for(let i=0;i<6;i++)pc(a,bx(w-.06,.024,.33),wd,0,.06+i*.335,0);
 const P=[];/* volumes de tamanho real (19 a 27 cm), em séries da mesma encadernação */for(let i=0;i<6;i++){let xx=-w/2+.05,n=0,bh=0,bw=0,c=0;while(xx<w/2-.075){if(n<1){if(Math.random()<.12){xx+=.05;continue;}n=1+Math.random()*6|0;bh=.19+Math.random()*.08;bw=.02+Math.random()*.02;c=Math.random()*9|0;}n--;P.push([xx+bw/2,.073+i*.335+bh/2,bw,bh,c]);xx+=bw+.0015;}}
 const im=new T.InstancedMesh(_bkG,_bkM,P.length),m4=new T.Matrix4(),q=new T.Quaternion(),c=new T.Color(),pal=[0x6a2a22,0x24402f,0x2d2f4c,0x6a4c22,0x4a2433,0x5a1f19,0x1f3a2e,0x3c2a18,0x7a6a4a];
 P.forEach((p,k)=>{m4.compose(V(p[0],p[1],.045),q,V(p[2],p[3],.18));im.setMatrixAt(k,m4);im.setColorAt(k,c.setHex(pal[p[4]]).convertSRGBToLinear());});a.add(im);g.add(a);}
/* vista para o mar nas vigias e janelas que davam para fora: um único panorama de céu e mar calculado pela direção do olhar
   (horizonte infinitamente distante), compartilhado por todos os vidros. Ao andar de lado, a moldura próxima se desloca e o horizonte
   fica parado, como numa janela de verdade; mar com ondulação lenta, reflexo leve no vidro, noite escura com estrelas. */
let _seaV=null;
function seaViewMat(){if(_seaV)return _seaV;const u={t:{value:0},nt:{value:0}};
 _seaV=new T.ShaderMaterial({uniforms:u,
  vertexShader:'varying vec3 vW;varying vec3 vN;void main(){vec4 w=modelMatrix*vec4(position,1.);vW=w.xyz;vN=normalize(mat3(modelMatrix)*normal);gl_Position=projectionMatrix*viewMatrix*w;}',
  fragmentShader:'uniform float t;uniform float nt;varying vec3 vW;varying vec3 vN;'+
   'float h(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}'+
   'float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y);}'+
   'float fb(vec2 p){float v=0.,a=.5;for(int k=0;k<4;k++){v+=a*n(p);p*=2.1;a*=.5;}return v;}'+
   'void main(){vec3 d=normalize(vW-cameraPosition);vec3 hz=mix(vec3(.80,.84,.86),vec3(.10,.13,.20),nt);vec3 col;'+
   'if(d.y>=0.){vec3 zen=mix(vec3(.42,.60,.78),vec3(.02,.03,.07),nt);col=mix(hz,zen,pow(clamp(d.y*2.,0.,1.),.6));'+
   ' vec2 q=d.xz/(d.y+.12)*1.4+vec2(t*.004,0.);float cl=smoothstep(.55,.85,fb(q));col=mix(col,mix(vec3(.97,.97,.95),vec3(.16,.17,.22),nt),cl*.6*(1.-nt*.5));'+
   ' float st=step(.9985,h(floor(d.xz/(d.y+.05)*260.)))*nt*smoothstep(.02,.15,d.y);col+=vec3(st);}'+
   'else{float k=-1./min(d.y,-.004);vec2 p=d.xz*k;float w=fb(p*.35+vec2(t*.05,t*.03))*.6+fb(p*1.3-vec2(t*.09,0.))*.4;'+
   ' vec3 deep=mix(vec3(.08,.20,.27),vec3(.01,.02,.04),nt);vec3 sh=mix(vec3(.30,.44,.50),vec3(.05,.07,.11),nt);'+
   ' float fr=pow(1.+d.y,10.);col=mix(deep,sh,w*.55);col=mix(col,hz,fr);col+=vec3(smoothstep(.78,.95,w)*.15*(1.-nt));}'+
   'float g=pow(1.-abs(dot(d,vN)),3.);col=mix(col,vec3(1.),g*.18+.03);gl_FragColor=vec4(col,1.);}'});
 _seaV.userData.tick=k=>{u.t.value=performance.now()/1000;u.nt.value=k===undefined?S.nf:k;};/* toda cópia do vidro divide as mesmas variáveis: a noite chega junto em todas as janelas */const cl=function(){const m=T.ShaderMaterial.prototype.clone.call(this);m.uniforms=u;m.clone=cl;return m;};_seaV.clone=cl;return _seaV;}
/* vidro com vista para o mar: o tempo e a noite vêm de lzStep, uma vez por quadro, para todos os vidros */
function seaGlass(geo){return new T.Mesh(geo,seaViewMat());}
/* janela retangular com vista para o mar: vidro, caixilho e travessas em volume */
/* janela de topo em arco (as do ginásio no convés dos Botes), mesma divisão de caixilhos vista por fora no modelo */
function winArch(g,x,y,z,ry,w,h){const a=G();a.position.set(x,y,z);a.rotation.y=ry;const R=w/2,yb=-h/2,ya=h/2-R,sh=new T.Shape();sh.moveTo(-R,yb);sh.lineTo(R,yb);sh.lineTo(R,ya);sh.absarc(0,ya,R,0,PI,false);sh.lineTo(-R,yb);
 a.add(seaGlass(new T.ShapeGeometry(sh,16)));const fm=km(0xf1ece0);
 [[-R,(yb+ya)/2,.06,ya-yb],[R,(yb+ya)/2,.06,ya-yb],[0,yb,w+.12,.08],[-R/3,(yb+ya)/2,.025,ya-yb],[R/3,(yb+ya)/2,.025,ya-yb],[0,yb+(ya-yb)/3,w,.025],[0,yb+2*(ya-yb)/3,w,.025],[0,ya,w,.03]].forEach(q=>pc(a,bx(q[2],q[3],.05),fm,q[0],q[1],.02));
 [[R,.03],[R*.55,.018]].forEach(q=>{const t=new T.Mesh(new T.TorusGeometry(q[0],q[1],6,20,PI),fm);t.position.set(0,ya,.02);a.add(t);});
 [PI/4,PI*3/4].forEach(t=>rod(V(R*.55*Math.cos(t),ya+R*.55*Math.sin(t),.02),V(R*Math.cos(t),ya+R*Math.sin(t),.02),.012,.012,fm,a,4));pc(a,bx(.025,R*.55,.04),fm,0,ya+R*.55+R*.45/2,.02);
 pc(a,bx(w+.2,.04,.14),fm,0,yb-.06,.05);g.add(a);}
function winSea(g,x,y,z,ry,w,h){const a=G();a.position.set(x,y,z);a.rotation.y=ry;a.add(seaGlass(new T.PlaneGeometry(w,h)));const fm=km(0xf1ece0);
 [[0,h/2,w+.1,.06],[0,-h/2,w+.1,.08],[-w/2,0,.06,h],[w/2,0,.06,h],[0,h*.18,w,.03],[0,0,.03,h]].forEach(q=>pc(a,bx(q[2],q[3],.06),fm,q[0],q[1],.02));g.add(a);}
function win(g,x,y,z,ry,w,h,c){const m=new T.Mesh(new T.PlaneGeometry(w,h),leadMat());m.position.set(x,y,z);m.rotation.y=ry;g.add(m);
 /* moldura, montante, travessa e peitoril em volume, numa malha só */const f=new T.Mesh(fnGet('cx'+[w,h,c],()=>{const k=c||0x6b4423,L=[[fnB(w+.16,.09,.06),k,0,h/2+.03,.02],[fnB(w+.22,.05,.13),k,0,-h/2-.02,.045],[fnB(w+.12,.08,.04),k,0,-h/2-.08,.012],[fnB(.04,h,.035),k,0,0,.015],[fnB(w,.035,.035),k,0,h*.2,.015]];[-1,1].forEach(s=>L.push([fnB(.08,h,.06),k,s*(w/2+.02),0,.02]));return L;}),fnMat());f.position.copy(m.position);f.rotation.y=ry;g.add(f);}
/* palmeira de salão em vaso (como as kentias dos interiores eduardianos): cachepô de latão sobre pé e folhas arqueadas com folíolos
   estreitos; todas as folhas de uma palmeira formam uma única malha (uma chamada de desenho) */
const _palmM={};
function palm(g,x,z){if(!_palmM.leaf){_palmM.leaf=new T.MeshStandardMaterial({color:0x3f6a34,roughness:.7,side:DS});_palmM.stem=M(0x5a6b34,{roughness:.8});
  _palmM.pot=M(0xb58b45,{metalness:.65,roughness:.35});_palmM.soil=M(0x2b1d12,{roughness:1});}
 const a=G();a.position.set(x,0,z);g.add(a);
 lathe([[.0,0],[.13,0],[.14,.04],[.1,.09],[.12,.12],[.2,.18],[.23,.34],[.25,.46],[.27,.5],[.24,.5],[0,.5]],_palmM.pot,0,0,0,a,22);
 cyl(.22,.22,.02,_palmM.soil,0,.48,0,a,null,18);
 const pos=[],idx=[],col=[],rnd=(i)=>{const v=Math.sin(i*12.9898+x*78.233+z*37.719)*43758.5453;return v-Math.floor(v);};
 const quad=(p0,p1,p2,p3,c)=>{const k=pos.length/3;pos.push(...p0,...p1,...p2,...p3);for(let i=0;i<4;i++)col.push(c[0],c[1],c[2]);idx.push(k,k+1,k+2,k,k+2,k+3);};
 const nF=9+Math.floor(rnd(1)*3);
 for(let f=0;f<nF;f++){const ang=f/nF*Math.PI*2+rnd(f+3)*.5,up=.75+rnd(f+7)*.6,L=1.0+rnd(f+11)*.55,dx=Math.cos(ang),dz=Math.sin(ang);
  const P=t=>{const hz=t*L*(.4+.35*(1.3-up)),y=.5+Math.sin(t*Math.PI*.6)*L*up*.9-t*t*L*.42;return [dx*hz,y,dz*hz];};
  /* haste da folha */
  const N=14;for(let i=0;i<N;i++){const t0=i/N,t1=(i+1)/N,p0=P(t0),p1=P(t1),w=.012*(1-t0*.7);quad([p0[0]-dz*w,p0[1],p0[2]+dx*w],[p1[0]-dz*w*.8,p1[1],p1[2]+dx*w*.8],[p1[0]+dz*w*.8,p1[1],p1[2]-dx*w*.8],[p0[0]+dz*w,p0[1],p0[2]-dx*w],[.12,.16,.06]);}
  /* folíolos: pares ao longo da haste, mais longos no meio, inclinados para a frente e caindo nas pontas */
  for(let i=3;i<=26;i++){const t=i/28,p=P(t),q=P(Math.min(1,t+.02)),len=(.08+.22*Math.sin(t*Math.PI))*(.85+rnd(f*40+i)*.3),w=.018*(1-t*.4);
   const tx=q[0]-p[0],ty=q[1]-p[1],tz=q[2]-p[2],tl=Math.hypot(tx,ty,tz)||1;
   [-1,1].forEach(sd=>{const ox=-dz*sd,oz=dx*sd,droop=len*(.35+.4*t),fw=.35;
    const tip=[p[0]+ox*len+tx/tl*len*fw,p[1]-droop+ty/tl*len*fw,p[2]+oz*len+tz/tl*len*fw],mid=[p[0]+ox*len*.5+tx/tl*len*fw*.5,p[1]-droop*.35,p[2]+oz*len*.5+tz/tl*len*fw*.5];
    const g1=rnd(f*9+i*3+sd)*.08;const c=[.07+g1,.17+g1*1.6+(1-t)*.05,.05+g1*.5];
    quad([p[0]-tx/tl*w,p[1],p[2]-tz/tl*w],[mid[0]-tx/tl*w*.8,mid[1],mid[2]-tz/tl*w*.8],[mid[0]+tx/tl*w*.8,mid[1],mid[2]+tz/tl*w*.8],[p[0]+tx/tl*w,p[1],p[2]+tz/tl*w],c);
    quad([mid[0]-tx/tl*w*.8,mid[1],mid[2]-tz/tl*w*.8],[tip[0],tip[1],tip[2]],[tip[0],tip[1],tip[2]],[mid[0]+tx/tl*w*.8,mid[1],mid[2]+tz/tl*w*.8],c);});}}
 const ge=new T.BufferGeometry();ge.setAttribute('position',new T.Float32BufferAttribute(pos,3));ge.setAttribute('color',new T.Float32BufferAttribute(col,3));ge.setIndex(idx);ge.computeVertexNormals();
 const m=new T.Mesh(ge,new T.MeshStandardMaterial({vertexColors:true,roughness:.68,side:DS}));a.add(m);return a;}
function colm(g,x,z,h,c){/* mesma altura e mesmo diâmetro; base com plinto e toros, fuste em leve êntase e capitel com colarinho e ábaco */lathe([[.205,0],[.205,.2],[.19,.215],[.19,.25],[.2,.265],[.2,.29],[.172,.315],[.165,.34],[.172,.362],[.15,.385],[.138,.43],[.139,h*.35],[.13,h*.72],[.122,h-.42],[.14,h-.41],[.142,h-.385],[.124,h-.37],[.126,h-.31],[.15,h-.24],[.182,h-.17],[.19,h-.15],[.19,h-.125],[.205,h-.115],[.205,h]],km(c),x,0,z,g,26);}
/* cama de mogno: cabeceira e pés almofadados, colchão, lençol dobrado, colcha e travesseiro */
function bed(g,x,z,ry,c){const w=0x6e3a20,cv=c||0xf2efe6;fnPut(g,fnGet('bed'+cv,()=>{const L=[[fnB(1.9,.2,1.04),w,0,.3,0],...npAt([],leiSet({l:1.86,W:1.0,h:.18,mc:0xefebe0,cc:cv,fc:0xfaf8f2,xb:-.34,drop:.2,g:.03,fl:.008,fd:.2,pc:0xfaf8f2,ph:.15,pl:.42}),0,.4,0)];
 [[-.98,1.05],[.98,.72]].forEach(([u,h])=>{L.push([fnB(.045,h-.2,1.0),w,u,h/2+.05,0],[fnB(.07,.05,1.14),fnDark(w,1.15),u,h,0],[fnB(.06,h*.4,.36),fnDark(w,1.25),u,h*.62,-.24],[fnB(.06,h*.4,.36),fnDark(w,1.25),u,h*.62,.24]);[-1,1].forEach(s=>L.push([fnC(.035,.028,h+.03,10),w,u,h/2,s*.53],[new T.SphereGeometry(.042,10,8),w,u,h+.05,s*.53]));});return L;}),x,z,ry);}
/* portas de passagem: registram-se em set.doors e levam a outro ambiente */
const DLBL={escadaria:'Grande Escadaria',lounge:'Lounge',leitura:'Sala de leitura',fumar:'Salão de fumar',cafe:'Café Parisien',restaurante:'Restaurante',ginasio:'Ginásio',piscina:'Piscina',turco:'Banhos turcos',squash:'Squash',biblioteca:'Biblioteca 2ª',geral3:'Sala geral 3ª',fumar3:'Fumar 3ª',capitao:'Comandante',cartas:'Sala de cartas',navega:'Sala de navegação',leme:'Casa do leme',corredor:'Corredor B',cabines:'Camarotes',jantar:'Salão de jantar',ponte:'Convés dos Botes',radio:'Rádio Marconi',lift:'Elevador',tripulacao:'Scotland Road'};
/* maçaneta: roseta de latão rente à folha e bola sobre a mesma linha (nx,nz = normal da porta; u = distância do centro da folha) */
let _knobM=null;function knob(g,x,y,z,nx,nz,u,off){if(!_knobM)_knobM=new T.MeshStandardMaterial({color:0xc9a35a,metalness:.8,roughness:.3});const ry=Math.atan2(nx,nz),cx=x+Math.cos(ry)*u,cz=z-Math.sin(ry)*u,a=G();a.position.set(cx+nx*off,y,cz+nz*off);a.rotation.y=ry;g.add(a);
 const r=new T.Mesh(new T.CylinderGeometry(.04,.045,.012,20),_knobM);r.rotation.x=PI/2;r.position.z=.006;a.add(r);const st=new T.Mesh(new T.CylinderGeometry(.012,.012,.05,10),_knobM);st.rotation.x=PI/2;st.position.z=.035;a.add(st);
 const b=new T.Mesh(new T.SphereGeometry(.032,14,10),_knobM);b.position.z=.068;a.add(b);return a;}
/* porta de passagem com folha de verdade: vão aberto na parede, batente com espessura, guarnição, três dobradiças,
   maçaneta dos dois lados e plaquinha de latão; a folha abre com toque, clique ou meio segundo de insistência (regra em m3zc_portas.js e m3zm_passagem.js) e a travessia só acontece com ela aberta.
   Atrás do vão, um trecho curto e escuro de corredor, para a porta não abrir para o vazio. Estilo por área: 1ª/2ª classe folha almofadada
   creme e guarnição de mogno; 3ª classe pinho pintado de branco; tripulação chapa de aço pintada. */
const doorPineT=ctex(64,128,(c,w,h)=>{c.fillStyle='#efede6';c.fillRect(0,0,w,h);c.strokeStyle='#c9c5b8';c.lineWidth=2;[[11,9,42,47],[11,72,42,46]].forEach(q=>{c.fillStyle='#e4e1d6';c.fillRect(...q);c.strokeRect(...q);});});
const doorSteelT=ctex(64,128,(c,w,h)=>{c.fillStyle='#c9c6b8';c.fillRect(0,0,w,h);c.strokeStyle='#a19d8e';c.lineWidth=3;c.strokeRect(3,3,w-6,h-6);c.fillStyle='#8f8b7c';for(let y=8;y<h;y+=10){c.beginPath();c.arc(6,y,1.3,0,7);c.fill();c.beginPath();c.arc(w-6,y,1.3,0,7);c.fill();}});
const DSTY={tripulacao:{t:doorSteelT,f:0x7c7a70,m:.35},geral3:{t:doorPineT,f:0xd8d4c6,m:0},fumar3:{t:doorPineT,f:0x8a5a2e,m:0},cafe:{t:doorT,f:0xe9e4d2,m:0}};
/* troca a parede plana por pedaços com os vãos recortados (mesmas coordenadas de textura da parede inteira) */
let DOOR_PLAIN=false;
function holeWall(g,x,y,z,ry,hw,h0,h1){const p=new T.Vector3(),im=new T.Matrix4();
 for(const m of g.children){if(!m.isMesh||!(m.userData.wall||m.geometry.type==='PlaneGeometry'))continue;let da=((m.rotation.y-ry)%(2*PI)+3*PI)%(2*PI)-PI;if(Math.abs(da)>.01||Math.abs(m.rotation.x)>.01||Math.abs(m.rotation.z)>.01)continue;
  m.updateMatrix();im.copy(m.matrix).invert();p.set(x,y,z).applyMatrix4(im);const W=m.userData.wall?m.userData.wall.W:m.geometry.parameters.width,H=m.userData.wall?m.userData.wall.H:m.geometry.parameters.height;
  if(Math.abs(p.z)>.12||p.x-hw<-W/2+.02||p.x+hw>W/2-.02||p.y+h0<-H/2-.02||p.y+h0>H/2-.3)continue;
  const wd=m.userData.wall||(m.userData.wall={W:W,H:H,holes:[]});wd.holes.push([p.x-hw,p.x+hw,Math.max(-H/2,p.y+h0),Math.min(H/2,p.y+h1)]);
  /* faixas verticais entre as bordas de todos os vãos: dois vãos na mesma vertical (um em cada convés) não cobrem um ao outro */const R=[],xs=[...new Set([-W/2,W/2,...wd.holes.flatMap(q=>[q[0],q[1]])])].sort((a,b)=>a-b);for(let i=0;i<xs.length-1;i++){const a=xs[i],b=xs[i+1],m=(a+b)/2;if(b-a<1e-4)continue;let y0=-H/2;wd.holes.filter(q=>q[0]<m&&q[1]>m).sort((p,q)=>p[2]-q[2]).forEach(q=>{if(q[2]>y0)R.push([a,b,y0,q[2]]);y0=Math.max(y0,q[3]);});if(y0<H/2)R.push([a,b,y0,H/2]);}
  const P=[],U=[],N=[],I=[];R.forEach(r=>{const b=P.length/3;[[r[0],r[2]],[r[1],r[2]],[r[1],r[3]],[r[0],r[3]]].forEach(v=>{P.push(v[0],v[1],0);N.push(0,0,1);U.push((v[0]+W/2)/W,(v[1]+H/2)/H);});I.push(b,b+1,b+2,b,b+2,b+3);});
  const ge=new T.BufferGeometry();ge.setAttribute('position',new T.Float32BufferAttribute(P,3));ge.setAttribute('normal',new T.Float32BufferAttribute(N,3));ge.setAttribute('uv',new T.Float32BufferAttribute(U,2));ge.setIndex(I);m.geometry.dispose();m.geometry=ge;return true;}
 return false;}
/* portas que dão para o navio de verdade: a folha, as medidas, a vigia, as dobradiças e a maçaneta vêm do mesmo componente usado do lado de fora
   (CMD.acc.mk para as portas de madeira do convés, CMD.dLeaf para as dos oficiais); por dentro só muda o acabamento da madeira.
   d: 'w' porta do convés, 'c' porta de cabine; sg -1: dobradiça à direita de quem está na sala e folha que abre para dentro dela */
const XDOOR={'w:ponte:esc_b':{d:'w'},'w:ponte:esc_e':{d:'w'},'w:ponte:esc2':{d:'w'},'w:ponte:re_b':{d:'w'},'w:ponte:ofc':{d:'c'},'w:ponte:ofic':{d:'c',sg:-1}};
function addDoor(g,s,x,y,z,nx,nz,target,cut){const xd=!DOOR_PLAIN&&GL&&XDOOR[target],mk=xd&&(xd.d==='w'?CMD.acc&&CMD.acc.mk:CMD.dLeaf)||null,sid=(k=>k==='jantar'&&z>8&&z<20?'jantar_2':k)(Object.keys(SETS).find(k=>SETS[k]===s)),fk=dkFicha(sid,target),dbl=!mk&&fk.du,tow=!mk&&fk.ca,liso=!mk&&fk.k==='lisa',hw=mk?(xd.d==='w'?.46:.42):dbl?.72:.48,hh=mk?(xd.d==='w'?1.92:2.06):2.13,sg=mk&&xd.sg||1;
 const ry=Math.atan2(nx,nz),/* tudo o que se vê da porta vem da ficha do par de ambientes, igual dos dois lados */st={f:mk?(DSTY[sid]||{f:0x6e4a2a}).f:fk.f1,m:mk?0:fk.m},open=!DOOR_PLAIN&&(cut||holeWall(g,x,y,z,ry,hw,0,hh));
 const dg=G();dg.position.set(x,y,z);dg.rotation.y=ry;dg.userData.door=target;g.add(dg);const fr=new T.MeshStandardMaterial({color:st.f,roughness:.5,metalness:st.m});
 const tag=o=>{o.userData.door=target;return o;};
 /* guarnição (moldura) do lado da sala */
 (liso?[[-hw-.018,hh/2+.01,.045,hh+.02],[hw+.018,hh/2+.01,.045,hh+.02],[0,hh+.035,hw*2+.081,.045]]:[[-hw-.05,hh/2+.01,.1,hh+.02],[hw+.05,hh/2+.01,.1,hh+.02],[0,hh+.07,hw*2+.2,.1]]).forEach(q=>{const b=tag(new T.Mesh(bx(q[2],q[3],liso?.01:.035),fr));b.position.set(q[0],q[1],liso?.005:.017);dg.add(b);});
 /* folha com dobradiças à esquerda (vista da sala); abre para fora */
 const hp=G();if(mk&&xd.d==='w'){hp.position.set(-mk.EW/2,mk.ES,-.05);dg.add(hp);const mm=mk.mats();[[mk.wood,mm[0]],[mk.brass,mm[1]]].forEach(q=>hp.add(new T.Mesh(q[0],q[1])));const f1=new T.Mesh(mk.fr,fr);f1.position.set(0,mk.ES,-.055);f1.rotation.y=PI;dg.add(f1);}
 else if(mk){hp.position.set(-.39*sg,0,sg<0?-.02:-.03);dg.add(hp);mk(hp,.78,2.03,sg<0?PI:0);if(sid==='escadaria')/* a mesma folha pintada do corredor, sem estourar sob os lustres */hp.traverse(o=>{if(o.isMesh&&o.material.map){o.material=o.material.clone();o.material.color.multiplyScalar(.62);}});}else if(dbl){/* duas folhas estreitas de vaivém, que se encontram no meio e abrem juntas; sem maçaneta: chapa de empurrar */hp.position.set(-.695,0,open?(tow?-.026:-.03):.026);dg.add(hp);const h2=G();h2.position.set(.695,0,hp.position.z);dg.add(h2);hp.userData.par=h2;const hm=new T.MeshStandardMaterial({color:0xb08d4a,metalness:.7,roughness:.35});[[hp,1],[h2,-1]].forEach(q=>{const lf=dkLeaf(sid,target,.688);lf.position.set(q[1]*.349,.005,0);lf.scale.x=q[1];lf.traverse(o=>{if(o.isMesh)tag(o);});q[0].add(lf);[.22,1.04,1.86].forEach(hy=>{const c=new T.Mesh(new T.CylinderGeometry(.011,.011,.1,8),hm);c.position.set(-q[1]*.002,hy,.024);q[0].add(c);});});}
 else{/* um lado vê a folha se afastar, com as dobradiças à esquerda; o outro a vê vir para dentro, com as dobradiças à direita: é a mesma porta */const u=(tow?-1:1)*fk.esp;hp.position.set(-.455*u,0,open?(tow?-.026:-.03):.026);/* sem vão recortado, a folha fica rente à parede, nunca dentro dela */dg.add(hp);
 const lf=dkLeaf(sid,target);lf.position.set(.455*u,.005,0);lf.scale.x=u;lf.traverse(o=>{if(o.isMesh)tag(o);});hp.add(lf);
 /* maçaneta no meio da travessa da fechadura, sobre o montante; a de vaivém só tem a chapa de empurrar, e a lisa e as do café já trazem a sua ferragem */const vv=/^(vigia|lisa|cafe|ent3|esta|corr|frio)$/.test(fk.k);if(/^(esta|corr|frio)$/.test(fk.k))svPrep(fk.k,hp,lf,dg,u,tow,target==='tunel'?4.6:4.2);if(!vv)knob(hp,.455*u,1.045,0,0,1,.37*u,.0225);if(open&&!vv)knob(hp,.455*u,1.045,0,0,-1,-.37*u,.0225);
 const hm=new T.MeshStandardMaterial({color:st.m||liso?0x5c5a52:0xb08d4a,metalness:.7,roughness:.35});/* o eixo da dobradiça aparece do lado para onde a folha abre */if(tow&&!hp.userData.sv)[.22,1.04,1.86].forEach(hy=>{const c=new T.Mesh(new T.CylinderGeometry(.011,.011,.1,8),hm);c.position.set(-.005*u,hy,.024);hp.add(c);});}
 
 if(open){/* rebaixo do batente: fecha a folga em volta da folha, que antes mostrava o fundo preto */if(!mk||xd.d==='c'){const z=sg<0||tow?-.058:.002;[[-hw+.018,hh/2,.05,hh],[hw-.018,hh/2,.05,hh],[0,hh-.02,hw*2,.09]/* sobe até por trás da guarnição e vai de canto a canto: não sobra fresta de parede no alto */].forEach((q,i)=>{const b=tag(new T.Mesh(bx(q[2],q[3],.018),fr));b.position.set(q[0],q[1],i>1?z-.002:z);dg.add(b);});}const sl=new T.Mesh(bx(hw*2,.014,.17),fr);sl.position.set(0,.007,-.08);dg.add(sl);}
 let rec={p:[x,y,z],n:[nx,nz],t:target};
 if(open){/* batentes na espessura da parede e trecho curto de corredor, pouco iluminado */
  [[-hw-.01,hh/2,.02,hh],[hw+.01,hh/2,.02,hh]].forEach(q=>{const b=new T.Mesh(bx(q[2],q[3],.156),fr);b.position.set(q[0],q[1],-.082);dg.add(b);});{const b=new T.Mesh(bx(hw*2+.04,.02,.156),fr);b.position.set(0,hh+.01,-.082);dg.add(b);}
  /* Vão com profundidade: penumbra quente contínua, sem preto absoluto nem frestas. O fundo tem exatamente as dimensões do túnel; nenhuma face extrapola o batente. */
  const D=1.7,z0=-.16,fundo=.045,gr=u=>{const t=Math.max(0,1-u/D);return fundo+.145*t*t;},vm=new T.MeshBasicMaterial({vertexColors:true,side:T.DoubleSide,fog:false}),
   strip=f=>{const P=[],C=[],I=[],N=14;for(let k=0;k<=N;k++){const u=Math.pow(k/N,1.6)*D,v=gr(u);f(z0-u).forEach(p=>{P.push(p[0],p[1],p[2]);C.push(v,v*.82,v*.62);});}for(let k=0;k<N;k++){const a=k*2;I.push(a,a+2,a+1,a+1,a+2,a+3);}
    const ge=new T.BufferGeometry();ge.setAttribute('position',new T.Float32BufferAttribute(P,3));ge.setAttribute('color',new T.Float32BufferAttribute(C,3));ge.setIndex(I);dg.add(new T.Mesh(ge,vm));};
  const hs=hw+.02,ht=hh+.02;strip(z=>[[-hs,.002,z],[-hs,ht,z]]);strip(z=>[[hs,ht,z],[hs,.002,z]]);strip(z=>[[-hs,.002,z],[hs,.002,z]]);strip(z=>[[hs,ht,z],[-hs,ht,z]]);
  {const w=new T.Mesh(new T.PlaneGeometry(2*hs+.002,ht),new T.MeshBasicMaterial({color:new T.Color(fundo,fundo*.82,fundo*.62),side:T.DoubleSide,fog:false}));w.position.set(0,ht/2,z0-D+.001);dg.add(w);}
  rec.leaf=hp;rec.a=0;rec.pp={g:dg,w:hw*2-.012,h:hh-.008,z:-.157};if(!mk)rec.dk=[fk.k,fk.du?2:1,fk.c,fk.f,fk.m,fk.vai?2:tow?1:0];if(sg<0)rec.sg=-1;else if(tow&&dbl)rec.sg=-1;if(!mk&&!dbl&&fk.esp<0)rec.sg=-1;dg.traverse(o=>{if(o.isMesh)o.userData.door=target;});}
 if(target)(s.doors=s.doors||[]).push(rec);}
function mkRoom(id,name,w,h,d,wt,ft,fn,doors,ph){SETS[id]={n:name,ph:ph,c:[0,h*.35,0],r:Math.max(w,d)*1.5,spawn:[w/2-1.3,0,0,PI/2],surf:[[-w/2+.35,w/2-.35,-d/2+.35,d/2-.35,0]],build(g){room(w,h,d,wt,ft,g,0,0,true);fn(g,w,d,h);const s=SETS[id];doors.forEach(q=>{const o=q[1];if(q[0]==='E')addDoor(g,s,w/2,0,o,-1,0,q[2]);else if(q[0]==='W')addDoor(g,s,-w/2,0,o,1,0,q[2]);else if(q[0]==='N')addDoor(g,s,o,0,-d/2,0,1,q[2]);else addDoor(g,s,o,0,d/2,0,-1,q[2]);});}};}
const GRN=0x2f5a3a,RED=0x7a2a2a,WICK=0xc9b182,MAHc=0x6e2f1c;
mkRoom('lounge','Lounge da 1ª classe (convés A)',18,3.7,14,oakT,carpetG,(g,w,d,h)=>{firep(g,-w/2+.2,0,PI/2,'eletrica','espelho');[[-4,-3.5],[-4,3.5],[1,-4],[1,4],[1,0],[5.5,-3.5],[5.5,3.5],[-4.5,0]].forEach((p,i)=>grp(g,p[0],p[1],i%2?3:4,i%3?GRN:0x8a5a3a,MAHc));/* Estante no canto da parede leste: mantém livre a porta da sala de leitura (z=3). */shelf(g,w/2-.2,d/2-1.45,-PI/2,2.4);
 [-5,-1,3,7].forEach(x=>{win(g,x,2,-d/2+.03,0,1.6,2.2);win(g,x,2,d/2-.03,PI,1.6,2.2);});const tr=new T.Mesh(new T.TorusGeometry(.8,.05,8,24),mBrass);tr.rotation.x=PI/2;tr.position.set(0,h-.5,0);g.add(tr);for(let i=0;i<10;i++)sph(.07,glow(0xffe9b0),.8*Math.cos(i*.628),h-.58,.8*Math.sin(i*.628),g);
 [[-7,-5],[-7,5],[7,-5],[7,5]].forEach(p=>colm(g,p[0],p[1],h,0x8a5a2e));lamp(-6,2.6,0,g,.5,12);lamp(6,2.6,0,g,.5,12);crLounge(g);},[],'Titanic first class lounge');
mkRoom('leitura','Sala de leitura e escrita (convés A)',12,3.4,9,whiteT,carpetP,(g,w,d,h)=>{firep(g,0,-d/2+.2,0);[-4,-1.5,1.5,4].forEach(x=>{stab(g,x,d/2-.8,1,.6,MAHc);chair(g,x,d/2-1.5,0,0xa8566a);win(g,x,2,d/2-.03,PI,1.2,2,0xf0ede4);});
 sofa(g,-3,-1,0,0xa8566a,2);sofa(g,3,-1,0,0xa8566a,2);grp(g,0,1,4,0xc9a0a0,MAHc);win(g,-w/2+.03,2,0,PI/2,3.2,2.4,0xf0ede4);palm(g,-5,3.6);palm(g,5,-3.6);lamp(0,h-.5,0,g,1.1,20);},[['N',3.4,'corrA']],'Titanic reading and writing room');
mkRoom('fumar','Salão de fumar da 1ª classe (convés A)',14,3.5,12,mahT,rbtileT,(g,w,d,h)=>{firep(g,-w/2+.2,0,PI/2,'carvao','quadro');for(let x=-4;x<=4;x+=4)for(let z=-3.6;z<=3.6;z+=3.6){stab(g,x,z,.8,.8,MAHc);[[.85,0,-PI/2],[-.85,0,PI/2],[0,.85,PI],[0,-.85,0]].forEach(p=>armch(g,x+p[0],z+p[1],p[2],GRN));}
 [-4.5,-1.5,1.5,4.5].forEach(x=>{win(g,x,2,-d/2+.03,0,1.2,1.9);win(g,x,2,d/2-.03,PI,1.2,1.9);});lamp(0,h-.5,0,g,1,22);lamp(-5,2.5,0,g,.4,10);},[['E',-4.2,'escRe'],['E',4.2,'escRe']],'Titanic first class smoking room');
/* Café Parisien: a montagem fica em m3zb_cafe.js, a partir da fotografia do Titanic */
const cafWT=ctex(16,16,(c,w,h)=>{c.fillStyle='#d9d3c0';c.fillRect(0,0,w,h);}),cafFT=ctex(256,256,(c,w,h)=>{c.fillStyle='#5b4a3a';c.fillRect(0,0,w,h);for(let i=0;i<900;i++){c.fillStyle=Math.random()<.5?'rgba(255,225,180,.04)':'rgba(0,0,0,.05)';c.fillRect(Math.random()*w,Math.random()*h,2+Math.random()*5,2);}c.strokeStyle='rgba(28,20,14,.6)';c.lineWidth=1.6;for(let i=-256;i<512;i+=64){c.beginPath();c.moveTo(i,0);c.lineTo(i+256,256);c.stroke();c.beginPath();c.moveTo(i+256,0);c.lineTo(i,256);c.stroke();}});
mkRoom('cafe','Café Parisien (convés B, boreste)',13,2.9,5,cafWT,cafFT,(g,w,d,h)=>cafRoom(g,w,d,h),[['N',-3,'restaurante'],['E',0,'escRe']],'Titanic Cafe Parisien');
mkRoom('restaurante','Restaurante à la carte (convés B)',14,3.2,12,walnutT,carpetP,(g,w,d,h)=>{for(let x=-5;x<=5;x+=2.5)for(let z=-4.4;z<=4.4;z+=2.2)dine(g,x,z,0xa8566a,0xfaf8f2);[[-3.7,-2.2],[-3.7,2.2],[3.7,-2.2],[3.7,2.2]].forEach(p=>cafCol(g,p[0],p[1],h));
 [-4,0,4].forEach(x=>win(g,x,1.9,-d/2+.03,0,1.5,2));lamp(0,h-.4,0,g,1,22);},[['S',-3,'cafe'],['E',0,'escRe'],['E',-4.6,'copaR']],'Titanic a la carte restaurant');
/* ginásio: painéis brancos em cima, rodapé alto de carvalho, pilastras com mísulas entre as janelas e teto claro com vaus, como na ilustração do
   folheto da White Star Line (1912) */
const gymFloT=ctex(128,128,(c,w,h)=>{c.fillStyle='#8a6a48';c.fillRect(0,0,w,h);c.fillStyle='#6f4f35';c.fillRect(0,0,64,64);c.fillRect(64,64,64,64);c.strokeStyle='rgba(40,26,16,.5)';c.lineWidth=2;[0,64].forEach(p=>{c.strokeRect(p,0,64,64);c.strokeRect(p,64,64,64);});});
let _gymPl=null;
function gymDecor(g,w,d,h){const wh=M(0xf3efe4,{roughness:.55,metalness:.02}),oak=M(0x6b4526,{roughness:.5}),oakD=M(0x4c2f18,{roughness:.55}),k=G(),H=.56;
 g.children.forEach(o=>{if(o.isMesh&&Math.abs(o.rotation.x-PI/2)<.01&&Math.abs(o.position.y-h)<.01){o.material=new T.MeshStandardMaterial({color:0xf0ece0,roughness:.9,emissive:0xf0ece0,emissiveIntensity:.2});}});
 /* rodapé: na antepara externa (z +) para no vão da porta (x -5,72 a -4,62) */
 const run=(a,b,z,s)=>{pc(k,bx(b-a,H,.03),oak,(a+b)/2,H/2,z-s*.015);pc(k,bx(b-a,.05,.06),oakD,(a+b)/2,H,z-s*.03);pc(k,bx(b-a,.09,.045),oakD,(a+b)/2,.045,z-s*.022);const n=Math.max(1,Math.round((b-a)/.98)),u=(b-a)/n;for(let i=0;i<n;i++)pc(k,bx(u-.16,H-.24,.012),oakD,a+u*(i+.5),H/2+.02,z-s*.034);};
 run(-w/2,w/2,-d/2,-1);run(-w/2,-5.72,d/2-.03,1);run(-4.62,w/2,d/2-.03,1);
 [-1,1].forEach(s=>{pc(k,bx(.03,H,d),oak,s*(w/2-.015),H/2,0);pc(k,bx(.06,.05,d),oakD,s*(w/2-.03),H,0);for(let i=0;i<5;i++)pc(k,bx(.012,H-.24,.92),oakD,s*(w/2-.034),H/2+.02,-2.2+i*1.1);});
 /* pilastras e mísulas */
 const pil=(x,z,s)=>{pc(k,bx(.16,h-H-.2,.05),wh,x,H+(h-H-.2)/2,z-s*.025);[-.045,0,.045].forEach(o=>pc(k,bx(.018,h-H-.75,.012),wh,x+o,H+(h-H-.75)/2+.1,z-s*.054));pc(k,bx(.2,.1,.08),wh,x,H+.06,z-s*.04);pc(k,bx(.19,.12,.17),wh,x,h-.28,z-s*.085);pc(k,bx(.17,.16,.11),wh,x,h-.42,z-s*.055);pc(k,bx(.15,.1,.07),wh,x,h-.55,z-s*.035);};
 [6.38,5.0,3.03,1.08,-.9,-2.88,-4.5].forEach(x=>pil(x,d/2-.03,1));for(let x=-6.38;x<6.5;x+=1.82)if(Math.abs(x-.9)>1.0&&Math.abs(x+3.2)>.75)pil(x,-d/2,-1);
 [-1,1].forEach(s=>pc(k,bx(w,.16,.12),wh,0,h-.09,s*(d/2-.07)));[-1,1].forEach(s=>pc(k,bx(.12,.16,d),wh,s*(w/2-.06),h-.09,0));
 /* vaus do teto e longarina */
 for(let x=-5.2;x<=5.3;x+=1.3)pc(k,bx(.09,.1,d),wh,x,h-.05,0);pc(k,bx(w,.15,.13),wh,0,h-.075,.2);
 /* corte de um navio da classe Olympic em moldura entalhada, que ficava no ginásio; a imagem é o perfil do acervo do museu */
 {const f=G();f.position.set(.9,1.68,-d/2+.03);k.add(f);[[0,.5,1.9,.09],[0,-.5,1.9,.09],[-.95,0,.09,1.09],[.95,0,.09,1.09]].forEach(q=>pc(f,bx(q[2],q[3],.07),oak,q[0],q[1],.02));pc(f,bx(1.3,.12,.05),oakD,0,.6,.02);if(!_gymPl){/* a imagem do acervo é um negativo azul: aqui vira traço escuro sobre papel */const q=document.createElement('canvas');q.width=1024;q.height=518;const c=q.getContext('2d');c.fillStyle='#e6d9b8';c.fillRect(0,0,1024,518);const t=new T.CanvasTexture(q);t.encoding=T.sRGBEncoding;_gymPl=new T.MeshStandardMaterial({map:t,roughness:.6});const mt=_gymPl,im=new Image();im.onload=()=>{try{c.drawImage(im,0,0,1024,518);const D=c.getImageData(0,0,1024,518),a=D.data;for(let i=0;i<a.length;i+=4){const v=Math.min(1,Math.max(0,(a[i]*.6+a[i+1]*.4-26)/150));a[i]=230-190*v;a[i+1]=217-185*v;a[i+2]=184-160*v;}c.putImageData(D,0,0);t.needsUpdate=true;}catch(_){}};im.src='assets/images/historical/blueprints/titanic-perfil-planos-1911.jpg';}const p=new T.Mesh(new T.PlaneGeometry(1.82,.92),_gymPl);p.position.z=.02;f.add(p);}
 /* aparelho de pesos com polias, na parede de vante */
 {const a=G();a.position.set(-w/2+.05,0,-1.4);a.rotation.y=PI/2;k.add(a);const ir=M(0x2a2d33,{metalness:.5,roughness:.45});pc(a,bx(1.0,.1,.06),oakD,0,2.15,.03);pc(a,bx(1.0,.08,.12),oakD,0,.6,.05);pc(a,bx(.09,1.6,.04),oak,0,1.38,.02);const sides=[-.36,.36].map(x=>{[-.07,.07].forEach(o=>cyl(.009,.009,1.5,ir,x+o,1.38,.07,a,null,6));pc(a,bx(.2,.05,.13),oakD,x,2.12,.08);const pu=G();pu.userData.rot=1;pu.position.set(x,2.05,.112);a.add(pu);[-.012,.012].forEach(o=>cyl(.056,.056,.004,mBrass,o,0,0,pu,'x',22));cyl(.041,.041,.022,mBrass,0,0,0,pu,'x',18);[0,1,2].forEach(k=>{const b=pc(pu,bx(.031,.09,.01),oakD,0,0,0);b.rotation.x=k*PI/3;});
   /* pesos e puxador ficam à parte, porque se movem ao toque */const st=G(),hd=G();st.userData.rot=hd.userData.rot=1;a.add(st);a.add(hd);for(let i=0;i<5;i++)pc(st,bx(.17,.055,.09),ir,x,.7+i*.062,.075);cyl(.016,.016,.012,mBrass,x,.978,.068,st,null,10);cyl(.016,.016,.14,oak,x,1.33,.17,hd,'x',14);[-1,1].forEach(o=>cyl(.019,.019,.012,mBrass,x+o*.07,1.33,.17,hd,'x',14));return [x,st,hd,pu];});gyWeights(a,sides);}
 fuseMeshes(k);g.add(k);}
mkRoom('ginasio','Ginásio (convés dos Botes, boreste)',13,2.9,5.5,pineT,gymFloT,(g,w,d,h)=>{const ir=km(0x2a2d33);gymDecor(g,w,d,h);
 /* aparelhos (formas simplificadas a partir da foto de 1912 do folheto da White Star): bicicletas ergométricas ligadas ao mostrador de corrida da parede,
    máquina de remo, cavalo e camelo elétricos de sela sobre coluna */
 const lea=km(0x5a3420),nick=new T.MeshStandardMaterial({color:0xb9bdc2,metalness:.85,roughness:.3});
 [-4,-2.4].forEach(x=>{const b=G();b.position.set(x,0,-1.3);b.rotation.y=PI;
  const fw=G(),ck=G();fw.userData.rot=ck.userData.rot=1;fw.position.set(0,.36,.45);ck.position.set(0,.42,-.12);b.add(fw);b.add(ck);const wh=new T.Mesh(new T.TorusGeometry(.3,.028,10,36),ir);wh.rotation.y=PI/2;fw.add(wh);cyl(.045,.045,.09,nick,0,0,0,fw,'x',12);
  for(let i=0;i<8;i++){const t=i*PI/4;rod(V(0,0,0),V(0,.28*Math.sin(t),.28*Math.cos(t)),.005,.005,nick,fw,4);}
  /* corrente do pedal ao volante */[.075,-.075].forEach(o=>rod(V(.032,.42+o,-.12),V(.032,.36+o*.6,.45),.004,.004,nick,b,4));
  rod(V(0,.36,.45),V(0,1.0,.36),.02,.02,ir,b,8);rod(V(0,.36,.45),V(0,.42,-.12),.022,.022,ir,b,8);rod(V(0,.42,-.12),V(0,.86,-.22),.022,.022,ir,b,8);rod(V(0,.84,-.2),V(0,.96,.34),.018,.018,ir,b,8);
  rod(V(0,.03,-.5),V(0,.03,.62),.03,.03,ir,b,6);rod(V(-.24,.03,-.48),V(.24,.03,-.48),.03,.03,ir,b,6);rod(V(-.24,.03,.6),V(.24,.03,.6),.03,.03,ir,b,6);rod(V(0,.03,-.48),V(0,.42,-.12),.02,.02,ir,b,6);rod(V(0,.03,.6),V(0,.36,.45),.02,.02,ir,b,6);
  cyl(.08,.08,.03,ir,.025,0,0,ck,'x',18);[1,-1].forEach(sd=>{rod(V(sd*.05,0,0),V(sd*.07,-sd*.14,sd*.05),.011,.011,nick,ck,6);});
  rod(V(-.25,1.02,.4),V(.25,1.02,.4),.013,.013,nick,b,8);[1,-1].forEach(sd=>{rod(V(sd*.25,1.02,.4),V(sd*.27,1.0,.28),.013,.013,nick,b,8);cyl(.018,.018,.1,lea,sd*.27,1.0,.25,b,'z',8);});
  const sa=sph(.12,lea,0,.92,-.24,b);sa.scale.set(1,.32,1.25);{const no=sph(.045,lea,0,.922,-.07,b);no.scale.set(.8,.6,1.9);}[1,-1].forEach(sd=>cyl(.012,.012,.06,nick,sd*.05,.88,-.3,b,null,6));g.add(b);gyBike(b,fw,ck,x);});
 /* remo: dois trilhos sobre travessas, assento que corre, apoio dos pés com correias, braço transversal com os pivôs, remos curtos de cabo voltado
    para quem rema e um cilindro de resistência em cada remo */
 {const rw=G(),wo=km(0x5a3a1e),wl=km(0x9a6a3a);rw.position.set(.5,0,-1);[-1,1].forEach(s=>{pc(rw,bx(2.3,.09,.06),wo,0,.17,s*.14);pc(rw,bx(1.5,.012,.03),nick,-.3,.221,s*.14);});[-1.05,-.2,.62,1.08].forEach(x=>pc(rw,bx(.08,.05,.4),wo,x,.105,0));[-1.05,1.05].forEach(x=>pc(rw,bx(.09,.08,.56),ir,x,.04,0));
  {const fb=pc(rw,bx(.04,.34,.4),km(0x7a5230),.84,.36,0);fb.rotation.z=-.5;[-.09,.09].forEach(z=>{const c=pc(rw,bx(.02,.05,.13),lea,.79,.38,z);c.rotation.z=-.5;});rod(V(.98,.2,0),V(.93,.44,0),.016,.016,ir,rw,6);}
  const seat=G();seat.userData.rot=1;rw.add(seat);const pd=new T.Mesh(fnPad(.34,.07,.36,.03),lea);pd.position.set(-.35,.3,0);seat.add(pd);pc(seat,bx(.3,.03,.34),wo,-.35,.255,0);[-1,1].forEach(s=>[-.11,.11].forEach(o=>cyl(.018,.018,.03,ir,-.35+o,.238,s*.14,seat,'z',10)));
  cyl(.02,.02,1.12,ir,.42,.34,0,rw,'z',10);[-1,1].forEach(s=>rod(V(.42,.33,s*.3),V(.42,.2,s*.15),.014,.014,ir,rw,6));
  const oars=[-1,1].map(s=>{const o=G();o.userData.rot=1;o.position.set(.42,.42,s*.52);rw.add(o);cyl(.024,.024,.14,ir,.42,.38,s*.52,rw,null,10);cyl(.032,.032,.05,mBrass,0,0,0,o,null,12);rod(V(.14,-.02,s*.04),V(-.42,.13,-s*.3),.015,.018,wl,o,8);rod(V(-.42,.13,-s*.3),V(-.54,.162,-s*.373),.019,.019,lea,o,8);
   rod(V(.42,.33,s*.5),V(.96,.24,s*.17),.022,.022,nick,rw,8);rod(V(.5,.37,s*.49),V(.7,.3,s*.34),.011,.011,ir,rw,6);return o;});g.add(rw);gyRow(rw,seat,oars);}
 /* cavalo e camelo elétricos (Rossel, Schwarz & Co.): não tinham cabeça nem pescoço. Eram barris de couro com sela, sobre um cavalete de barras de
    ferro numa base de madeira, com motor e excêntrico por baixo, como na ilustração de 1912 */
 [[3,'cavalo'],[4.7,'camelo']].forEach(([x,k])=>{let a=G();const cm=k==='camelo',Y=cm?1.0:.88,oa=km(0x5a3a1e),sd=km(0x3a2416);a.position.set(x,0,-1.15);
  pc(a,bx(.72,.09,1.15),oa,0,.045,0);pc(a,bx(.6,.03,1.0),km(0x7a5230),0,.105,0);
  [-1,1].forEach(s=>[-1,1].forEach(t=>rod(V(s*.26,.1,t*.42),V(s*.1,Y-.2,t*.2),.017,.017,ir,a,7)));[-1,1].forEach(t=>{rod(V(-.26,.12,t*.42),V(.14,Y-.32,t*.24),.01,.01,ir,a,5);rod(V(.26,.12,t*.42),V(-.14,Y-.32,t*.24),.01,.01,ir,a,5);});
  cyl(.1,.1,.3,ir,0,.24,-.05,a,'z',18);const ec=G();ec.userData.rot=1;ec.position.set(0,.24,.13);a.add(ec);cyl(.13,.13,.05,nick,0,0,0,ec,'z',26);cyl(.018,.018,.03,ir,.07,0,.035,ec,'z',10);[0,1,2,3,4].forEach(i=>cyl(.022,.022,.054,ir,.08*Math.cos(1+i),.08*Math.sin(1+i),0,ec,'z',12));const rd=new T.Mesh(new T.CylinderGeometry(.014,.014,1,10),nick);rd.userData.rot=1;a.add(rd);const a0=a;{const bd=G();bd.userData.rot=1;bd.position.set(0,Y-.2,0);a0.add(bd);var bd_=bd;a=G();a.position.y=.2-Y;bd.add(a);}
  const R=cm?.25:.22,L=.86;cyl(R,R,L,lea,0,Y,0,a,'z',26);[-1,1].forEach(s=>{cyl(R+.012,R+.012,.05,sd,0,Y,s*(L/2-.03),a,'z',26);cyl(R*.8,R*.8,.02,km(0x1f1510),0,Y,s*(L/2+.002),a,'z',22);cyl(.03,.03,.03,nick,0,Y,s*(L/2+.015),a,'z',10);});
  if(cm){/* assento entre dois arções altos */const se=sph(.2,sd,0,Y+R+.02,0,a);se.scale.set(1.05,.34,1.2);[-1,1].forEach(s=>{const p=pc(a,bx(.3,.26,.06),sd,0,Y+R+.13,s*.29);p.rotation.x=s*.22;cyl(.018,.018,.32,nick,0,Y+R+.27,s*.32,a,'x',8);});}
  else{const se=sph(.19,sd,0,Y+R+.01,-.04,a);se.scale.set(1.05,.3,1.5);const po=sph(.05,sd,0,Y+R+.1,.22,a);po.scale.set(.8,1.4,.8);const ca=pc(a,bx(.26,.12,.05),sd,0,Y+R+.07,-.3);ca.rotation.x=-.35;}
  /* cabo de apoio e estribos */rod(V(0,Y+R-.03,.34),V(0,Y+R+.34,.46),.014,.014,nick,a,7);cyl(.015,.015,.34,oa,0,Y+R+.35,.46,a,'x',8);
  [-1,1].forEach(s=>{rod(V(s*(R-.02),Y+.12,0),V(s*(R+.03),Y-.36,.04),.008,.008,sd,a,4);const st=new T.Mesh(new T.TorusGeometry(.055,.009,6,14),nick);st.position.set(s*(R+.03),Y-.42,.04);st.rotation.y=PI/2;a.add(st);});g.add(a0);gyMountMachine(a0,bd_,cm,ec,rd,Y);});
 /* saco de pancada em forma de pera, sob um tablado preso ao vau do teto por quatro tirantes de ferro (o modo de fixação é reconstrução) */
 {const X=5.5,Z=1.4,wo=km(0x5a3a1e);cyl(.34,.34,.045,wo,X,2.2,Z,g,null,28);cyl(.35,.35,.02,ir,X,2.23,Z,g,null,28);[-1,1].forEach(s=>[-1,1].forEach(t=>rod(V(X+s*.2,2.22,Z+t*.2),V(X+s*.3,h-.02,Z+t*.3),.013,.013,ir,g,7)));[-1,1].forEach(s=>pc(g,bx(.76,.05,.07),wo,X,h-.03,Z+s*.3));
  cyl(.03,.045,.05,nick,X,2.155,Z,g,null,12);const bag=G();bag.userData.rot=1;bag.position.set(X,2.14,Z);g.add(bag);rod(V(0,0,0),V(0,-.09,0),.012,.012,nick,bag,6);lathe([[0,-.54],[.08,-.525],[.14,-.47],[.158,-.4],[.14,-.31],[.09,-.2],[.05,-.12],[.045,-.08],[0,-.075]].reverse(),lea,0,0,0,bag,22);for(let i=0;i<4;i++){const s=new T.Mesh(new T.TorusGeometry(.157,.003,4,16,PI*.75),km(0x2a170c));s.position.y=-.4;s.rotation.set(0,i*PI/2,-PI*.52);s.scale.set(1,.9,1);bag.add(s);}gyBag(bag);}
 /* bastões de ginástica no cabide da parede */
 {const xw=-w/2+.05;[.42,1.42].forEach(y=>pc(g,bx(.1,.07,1.05),km(0x4c2f18),xw+.02,y,1.35));for(let i=0;i<5;i++)cyl(.014,.014,1.45,km(0x9a6a3a),xw+.075,1.12,.97+i*.19,g,null,8);}
 /* seis janelas de topo em arco na antepara externa (boreste), nas mesmas posições das janelas do modelo do navio, com o mar ao fundo */[6.0,4.0,2.05,.1,-1.9,-3.85].forEach(x=>winArch(g,x,1.455,d/2-.04,PI,.72,1.73));lamp(-3,h-.4,0,g,.7,12);lamp(3,h-.4,0,g,.7,12);gyDial(g,-3.2,1.9,-d/2+.03);gyClock(g,-1.86,1.9,-d/2+.03);},[['S',-5.7,'ponte']],'Titanic gymnasium');
/* um ginásio só: a visita leva ao ginásio dentro do navio, no convés dos Botes; a porta interna para a Grande Escadaria não tem comprovação e foi retirada */
SETS.ginasio.ship=true;
/* quadra: 30 × 20 pés e no máximo 15 pés e 8 polegadas de altura (medidas citadas em textos sobre a quadra); paredes de aço pintadas de cinza e piso de
   composto Veitchi, liso. Tom exato, juntas e linhas são reconstrução; paredes lisas e claras, linhas largas no piso e galeria aberta na parede do
   fundo seguem a prancha da quadra publicada na The Shipbuilder e fotografias de quadras da época */
const sqWallT=ctex(256,256,(c,w,h)=>{c.fillStyle='#bfc7ca';c.fillRect(0,0,w,h);for(let i=0;i<500;i++){c.fillStyle=i%2?'rgba(255,255,255,.05)':'rgba(60,64,62,.05)';c.fillRect(Math.random()*w,Math.random()*h,2+Math.random()*16,1+Math.random()*2);}c.fillStyle='rgba(70,76,74,.13)';c.fillRect(0,0,w,2);c.fillRect(0,0,2,h);c.fillStyle='rgba(255,255,255,.12)';c.fillRect(2,2,w,1);c.fillRect(2,2,1,h);}),
 sqFlT=ctex(256,256,(c,w,h)=>{c.fillStyle='#a98d6a';c.fillRect(0,0,w,h);for(let i=0;i<1400;i++){c.fillStyle=['rgba(120,92,62,.16)','rgba(205,180,146,.16)','rgba(80,60,42,.1)'][i%3];c.fillRect(Math.random()*w,Math.random()*h,1+Math.random()*3,1+Math.random()*3);}});
/* a quadra ocupa os conveses G e F. A galeria fica atrás da parede do fundo, no convés F, e olha para a quadra por um vão fechado com tela de arame */
const SQG={y:2.5,a:3.38,b:4.5,z:2.72,x:6.3};
mkRoom('squash','Quadra de squash (conveses G e F)',9.2,4.78,6.1,sqWallT,sqFlT,(g,w,d,h)=>{const rd=km(0xa8301e),X=w/2,{y,a,b,z:Z,x:xb}=SQG;[.48,1.8,4.4].forEach(v=>pc(g,bx(.012,.05,d),rd,-X+.007,v,0));
 /* parede do fundo: pano inteiro embaixo (onde fica a porta), verga e ombreiras em volta do vão da galeria */
 const bk=g.children.find(o=>o.isMesh&&o.geometry.type==='PlaneGeometry'&&Math.abs(o.position.x-X)<.01&&Math.abs(o.rotation.x)<.01);if(bk)g.remove(bk);const m=(u,v)=>mT(sqWallT,u/1.2,v/1.6);
 wall(d,a,m(d,a),X,a/2,0,-PI/2,g);wall(d,h-b,m(d,h-b),X,(b+h)/2,0,-PI/2,g);[-1,1].forEach(q=>wall(d/2-Z,b-a,m(d/2-Z,b-a),X,(a+b)/2,q*(d/2+Z)/2,-PI/2,g));
 /* galeria: piso, forro, fundo e topos */const gw=xb-X,cx=(xb+X)/2;crFlat(g,X,xb,-d/2,d/2,y,linoT,1);const cl=new T.Mesh(new T.PlaneGeometry(gw,d),new T.MeshStandardMaterial({color:0xf2eee2,roughness:.85,emissive:0xfff0d8,emissiveIntensity:.2}));cl.rotation.x=PI/2;cl.position.set(cx,h,0);g.add(cl);
 const pm=()=>mT(sqWallT,2,1.2);wall(d,h-y,mT(sqWallT,d/1.2,1.4),xb,(y+h)/2,0,-PI/2,g);[-1,1].forEach(q=>wall(gw,h-y,pm(),cx,(y+h)/2,q*d/2,q<0?0:PI,g));wall(d,a-y,mT(sqWallT,d/1.2,.6),X+.12,(a+y)/2,0,PI/2,g);wall(d,h-b,mT(sqWallT,d/1.2,.3),X+.12,(b+h)/2,0,PI/2,g);[-1,1].forEach(q=>wall(d/2-Z,b-a,pm(),X+.12,(a+b)/2,q*(d/2+Z)/2,PI/2,g));
 lampCage(-2.6,h-.06,0,g,1.15,13);lampCage(1.5,h-.06,0,g,1.15,13);lampCage(cx,h,-1.1,g,.55,6);},[],'Titanic squash court');
mkRoom('biblioteca','Biblioteca da 2ª classe (convés C)',12,3,9,sycT,carpetB,(g,w,d,h)=>{shelf(g,-w/2+.2,0,PI/2,3.2);[-3.5,0,3.5].forEach(x=>{stab(g,x,d/2-.8,1,.6,MAHc);chair(g,x,d/2-1.5,0,GRN);win(g,x,1.8,d/2-.03,PI,1.2,1.7);win(g,x,1.8,-d/2+.03,0,1.2,1.7);});
 [[-2.5,-1],[2.5,-1],[0,1.2]].forEach(p=>{stab(g,p[0],p[1],1.4,.8,MAHc);[[.0,.75,PI],[0,-.75,0],[1,0,-PI/2],[-1,0,PI/2]].forEach(q=>chair(g,p[0]+q[0],p[1]+q[1],q[2],GRN));});[[-4,-3],[4,-3],[-4,3],[4,3]].forEach(p=>colm(g,p[0],p[1],h,0xefece2));lamp(0,h-.4,0,g,1,20);},[['E',0,'escada2']],'Titanic second class library');
mkRoom('geral3','Sala geral da 3ª classe (convés C, popa)',11,2.6,9,pine3T,redFlT,(g,w,d,h)=>{/* dois conjuntos de mesa e bancos de cada lado; livres a faixa do meio, a das portas de vante e a frente do piano */[-1.75,1.75].forEach(x=>[-2.15,2.15].forEach(z=>{stab(g,x,z,1.7,.7,0x9a6a3a);bench(g,x,z-.68,1.7,0);bench(g,x,z+.68,1.7,PI);}));[-3.6,0,3.6].forEach(x=>bench(g,x,-d/2+.35,3,0));[-3.6,0,3.6].forEach(x=>bench(g,x,d/2-.35,3,PI));
 pianoUp(g,-w/2+.4,2.5,PI/2);/* banqueta torneada de assento redondo */fnPut(g,fnGet('banq',()=>[[fnC(.165,.175,.045,32),0x5a2a1c,0,.5,0],[fnC(.155,.14,.03,32),0x2e1b10,0,.465,0],[new T.LatheGeometry([[0,.1],[.02,.105],[.034,.125],[.046,.15],[.046,.215],[.034,.24],[.024,.26],[.026,.3],[.034,.34],[.03,.37],[.018,.39],[.018,.46]].map(p=>new T.Vector2(p[0],p[1])),18),0x3a2113,0,0,0],...[0,1,2].map(i=>[new T.TubeGeometry(new T.CatmullRomCurve3([V(0,.19,.03),V(0,.2,.09),V(0,.13,.15),V(0,.05,.185),V(0,.022,.225)]),18,.0155,10,false),0x3a2113,0,0,0,0,i*2.094]),...[0,1,2].map(i=>[new T.SphereGeometry(.021,14,10),0x3a2113,Math.sin(i*2.094)*.228,.021,Math.cos(i*2.094)*.228])]),-w/2+1.02,2.5,0);[[-3,0],[3,0]].forEach(p=>cyl(.08,.08,h,km(0xdcdcd6),p[0],h/2,p[1],g,null,8));lampCage(-2.2,h-.173,.6,g,.8,12);lampCage(2.2,h-.173,.6,g,.8,12);},[['E',-3.55,'w:caldeiras:entG3']],'Titanic third class general room');
mkRoom('fumar3','Sala de fumar da 3ª classe (convés C, popa)',9,2.6,8,oak3T,redFlT,(g,w,d,h)=>{[-2.5,0,2.5].forEach(x=>{bench(g,x,-d/2+.35,2.2,0);bench(g,x,d/2-.35,2.2,PI);});[[-2,-1.2],[2,-1.2],[-2,1.2],[2,1.2]].forEach(p=>{stab(g,p[0],p[1],.9,.9,0x7a5a3a);[[.8,0,-PI/2],[-.8,0,PI/2]].forEach(q=>chair(g,p[0]+q[0],p[1]+q[1],q[2],0x7a5a3a));cyl(.1,.07,.12,mBrass,p[0]+.58,.06,p[1]+.58,g,null,10);});lampCage(-2.25,h-.173,.4,g,.8,12);lampCage(2.25,h-.173,.4,g,.8,12);},[['E',3.05,'w:caldeiras:entF3']],'Titanic third class smoking room');
mkRoom('capitao','Aposentos do comandante (convés dos Botes)',8,2.6,4.2,whiteT,carpetB,(g,w,d,h)=>{pc(g,bx(.1,2.6,2.6),mT(whiteT,2,2),.6,1.3,-.8);stab(g,-1.6,-1.3,1.5,.8,MAHc);chair(g,-1.6,-.5,PI,GRN);sofa(g,-2.6,1.4,PI,GRN,2);rtab(g,-.8,1.1,.35,MAHc);shelf(g,-w/2+.2,-.3,PI/2,1.4);
 bed(g,2.6,-1.4,PI,0xf2efe6);lamp(-2,h-.3,0,g,.7,10);lamp(2.6,h-.3,0,g,.5,8);},[['W',1,'ponte']],'Titanic captain Smith cabin');
mkRoom('corredor','Corredor da 1ª classe (convés B)',26,2.5,1.9,whiteT,carpetP,(g,w,d,h)=>{const DD=[];for(let x=-11;x<=11;x+=2.75){[[-1,0],[1,PI]].forEach(q=>{if((Math.abs(x)<.1||Math.abs(x-5.5)<.1)&&q[0]<0)return;DD.push([x,0,q[0]*(d/2-.0),q[1]]);knob(g,x,1.045,q[0]*(d/2),Math.sin(q[1]),Math.cos(q[1]),.37,.026);});}dkSerie(g,'seis',DKW1,DD);
 for(let x=-10;x<=10;x+=5)lamp(x,h-.2,0,g,.5,8);crPass(g,SETS.corredor,-w/2,0,0,1,0,'escRe',{fl:carpetG});/* travessa que leva à escada dos camareiros (m3zq_copas.js) */crPass(g,SETS.corredor,-6.875,0,-d/2,0,1,'escCam',{fl:carpetP,w:1.1});},[['E',0,'escadaria'],['N',0,'cabines'],['N',5.5,'suite']],'Titanic first class corridor');
/* Áreas da tripulação: o corredor de serviço do convés E a bombordo (“working passage”, apelidado Scotland Road), um refeitório
   e um alojamento de foguistas. No navio real o refeitório dos foguistas ficava no convés C, sob o castelo, e os alojamentos nos
   conveses D a G, à vante; aqui estão reunidos ao longo do corredor para a visita. Disposição e medidas aproximadas. */
/* Scotland Road na extensão do navio: cadastro das portas; o corredor é montado em m3zp_scotland.js. a sala está girada em relação ao navio: x da sala = 4 - x do navio, e +z é o lado do casco de bombordo.
   Quem anda para a proa vai para -x e tem o casco à esquerda, como na planta de 1911. f: portas fechadas dos alojamentos (casco) e das caixas das caldeiras (dentro), lidas nela */
const SCO={x0:-74,x1:91.5,/* vãos das duas escadas dos camareiros da 3ª classe: m3zz_servf.js */cam3:30.6,cam4:-10.4,wt:[37,58,75.4],/* desvio ao lado da casa das máquinas: m3zx_maqref.js */dv:{a:37,b:58,d:3.6},p:{travE:{x:74,z:-1.26},maqE:{x:38.4,z:2.34},esc3:{x:0,z:-1.26},escEF:{x:-32,z:-1.26},escCam:{x:34,z:-1.26},/* portas dos poços das escadas de fuga: m2e_fuga.js */...Object.fromEntries(FUG.map(q=>[q.k,{x:4-q.xd,z:-1.26}]))},
 f:{casco:[-53.7,-50.75,-43.6,-34.95,-30.1,-24.9,-2.18,11.44,62.8],dentro:[-9],dormG:-15.1},luz:null};
SETS.tripulacao={n:'Áreas da tripulação - Scotland Road, refeitório e alojamento',ph:'Titanic Scotland Road crew',c:[0,1.2,1.5],r:20,spawn:[-10.5,0,0,-PI/2],build(g){
 const H=2.45,paint=km(0xcfc8b6),steel=M(0x8d918e,{metalness:.5,roughness:.5}),pipeR=M(0x7a3a2a,{metalness:.3,roughness:.6}),iron=km(0x3a3d40),wd=km(0x8a5a32);
 const fl=(w,d,ox,oz,t)=>{const f=new T.Mesh(new T.PlaneGeometry(w,d),mT(t,w/1.2,d/1.2));f.rotation.x=-PI/2;f.position.set(ox,0,oz);g.add(f);const c=new T.Mesh(new T.PlaneGeometry(w,d),km(0xbfb8a6));c.rotation.x=PI/2;c.position.set(ox,H,oz);g.add(c);};
 fl(6,5,-6,3.8,linoT);fl(6,5,6,3.8,linoT);
 /* paredes de aço pintado (caixas finas); vãos de porta de .9 m */
 const wz=(x0,x1,z,gaps)=>{let a=x0;(gaps||[]).concat([[x1+1,0]]).forEach(([c,w])=>{const b=Math.min(c-w/2,x1);if(b>a)pc(g,bx(b-a,H,.08),paint,(a+b)/2,H/2,z);if(c<=x1){pc(g,bx(w,H-2.05,.08),paint,c,(H+2.05)/2,z);[c-w/2,c+w/2].forEach(x=>pc(g,bx(.06,2.05,.14),steel,x,1.02,z));}a=c+w/2;});};
 const pv=(x,z,w,ax)=>pc(g,ax?bx(.08,H-2.13,w):bx(w,H-2.13,.08),paint,x,(H+2.13)/2,z);/* verga acima da porta */const wx=(z0,z1,x)=>pc(g,bx(.08,H,z1-z0),paint,x,H/2,(z0+z1)/2);
 scCorredor(g,H,paint,steel,pipeR,fl,wz,wx,pv);
 wz(-9,-3,6.3);wx(1.3,6.3,-9);wx(1.3,6.3,-3);wz(3,9,6.3);wx(1.3,6.3,3);wx(1.3,6.3,9);
 /* refeitório: mesas compridas com bancos fixos, bandejas e canecas esmaltadas, vigias */
 [3.3,5.2].forEach(z=>{stab(g,-6,z,4.2,.7,0xb08a5a);bench(g,-6,z-.62,4,0);bench(g,-6,z+.62,4,PI);for(let i=0;i<6;i++){const X=-7.8+i*.72,L=[];npAt(L,[[new T.LatheGeometry([[0,.002],[.072,.002],[.086,.008],[.112,.02],[.116,.02],[.112,.014],[.08,0],[0,0]].map(q=>new T.Vector2(q[0],q[1])),24),0xf1eee4],[new T.TorusGeometry(.115,.0028,5,26),0x2f4a78,0,.02,0,PI/2],[fnB(.012,.004,.17),0xb9bec2,.15,.003,.0],[fnB(.016,.003,.1),0xb9bec2,-.15,.003,.03],[new T.SphereGeometry(.016,10,6),0xb9bec2,-.15,.004,-.045]],X,.781,z+.15,.05*Math.sin(i*2.3));const k=new T.Mesh(FNG.canE||(FNG.canE=leiMug(1)),p3Mat());k.position.set(X+.13,.781,z-.06);k.rotation.y=.5+.5*Math.sin(i*1.7);g.add(k);rfAdd(g,L,p3Mat());}});
 /* no x das vigias do costado */[-7.8,-4.4].forEach(x=>{const r=new T.Mesh(new T.TorusGeometry(.18,.03,8,20),mBrass);r.position.set(x,1.6,6.245);g.add(r);const gl=seaGlass(new T.CircleGeometry(.175,24));gl.position.set(x,1.6,6.25);gl.rotation.y=PI;g.add(gl);});
 lampCage(-7.4,H,4.25,g,.4,7);lampCage(-4.6,H,4.25,g,.4,7);
 /* alojamento: beliches de ferro de dois leitos, colchões de palha, armários individuais, botas e roupa de trabalho */
 let nb=0;const bunk=(x,z,ry)=>{const o=new T.Mesh(leiCrew(nb++%3),p3Mat());o.position.set(x,0,z);o.rotation.y=ry;g.add(o);};
 bunk(4.3,2.3,0);bunk(4.3,5.6,0);bunk(7.8,2.3,0);bunk(7.8,5.6,0);
 for(let i=0;i<5;i++){pc(g,bx(.38,1.8,.45),km(0x6b7a6a),5.2+i*.4,.9,6.0);cyl(.02,.02,.02,mBrass,5.2+i*.4,1.2,5.77,g,'z');}
 [[4.9,3.4],[7.2,3.5]].forEach(p=>{const L=[];[-1,1].forEach(q=>npAt(L,npShoe(0x241c17,q),p[0]+.08+q*.066,0,p[1],PI+q*.06));rfAdd(g,L,p3Mat());});
 rfAdd(g,npRack([],3.02,1.72,3.8,PI/2,1.1,[{coat:{t:'paleto',c:0x2f343c,s:1}},{hat:'boina',c:0x33302c,tilt:-.1},{coat:{t:'camisa',c:0x5a6470,s:2}}]),p3Mat());lampCage(6,H,3.9,g,.5,8);},
 surf:[[SCO.x0+.4,SCO.x1-.4,-1.0,1.0,0],[-6.45,-5.55,.9,1.7,0],[5.55,6.45,.9,1.7,0],[-8.6,-3.4,1.6,6.0,0],[3.4,8.6,1.6,6.0,0]]};
/* portas nos cenários já existentes + banco de elevadores em movimento na Grande Escadaria */
{const wrap=(id,fn)=>{const b=SETS[id].build;SETS[id].build=g=>{b(g);fn(g,SETS[id]);};};
 wrap('escadaria',(g,s)=>{crPass(g,s,-6.5,0,9,0,-1,'corrA',{fl:carpetP,c:CROK,w:1.4,h:2.3,L:12});addDoor(g,s,5.5,0,9,0,-1,'corredor');addDoor(g,s,6.3,3.2,-9,0,1,'w:ponte:esc_b');addDoor(g,s,-8,3.2,6.5,1,0,'w:ponte:esc_e');addDoor(g,s,8,3.2,5.65,-1,0,'w:ponte:ofc');
  npStairLifts(g);(s.doors=s.doors||[]).push({p:[6.2,0,0],n:[-1,0],t:'lift'});(s.doors).push({p:[6.2,3.2,0],n:[-1,0],t:'lift'});});
 if(!GL)wrap('ponte',(g,s)=>{addDoor(g,s,-5.84,0,2.6,1,0,'capitao');addDoor(g,s,-5.95,0,-8,1,0,'radio');addDoor(g,s,-5.95,0,8,1,0,'escadaria');});
 wrap('radio',(g,s)=>{addDoor(g,s,-.9,0,1.5,0,-1,'ponte');
 });
 wrap('tripulacao',(g,s)=>{addDoor(g,s,SCO.p.esc3.x,0,-1.26,0,1,'esc3',true);addDoor(g,s,SCO.x0+.04,0,0,1,0,'travF',true);});
 wrap('cabines',(g,s)=>{addDoor(g,s,.35,0,13.6,0,-1,'corr3');addDoor(g,s,2.5,0,1,-1,0,'corredor');addDoor(g,s,1.5,0,7.6,-1,0,'corr2');});
 wrap('jantar',(g,s)=>{addDoor(g,s,-6,0,24,1,0,'esc3');addDoor(g,s,6,0,13,-1,0,'escada2');addDoor(g,s,-6,0,13,1,0,'escAr2');addDoor(g,s,6,0,15.9,-1,0,'pasD');addDoor(g,s,7,0,2.5,-1,0,'copa1');addDoor(g,s,7,0,-2.5,-1,0,'copa1');addDoor(g,s,6,0,24,-1,0,'copa3');});}
if(GL){SETS.ponte={n:'Ponte de comando',ship:true};
 /* pisos caminháveis: ponte de navegação e asas; os dois recantos ao lado da casa do leme; a casa do leme, atrás do timão principal */
 WALK.ponte={spawn:[73.3,29.62,0,-PI/2],surf:[[72.45,76.45,-11.8,11.8,29.62],[69.45,72.5,-6.75,-3.75,29.62],[69.45,72.5,3.75,6.75,29.62],[68.5,70.45,-2.9,2.9,29.62]],doors:[]};
 {
  /* estrado de teca do timoneiro, atrás do timão principal */
  {const e=G(),tk=M(0x8a5a2e,{roughness:.7});for(let i=0;i<7;i++)box(.085,.035,.9,tk,70.02+i*.11,29.6,.02,e);box(.76,.03,.06,tk,70.35,29.575,-.36,e);box(.76,.03,.06,tk,70.35,29.575,.4,e);add('estrado',e,{ex:V(0,34.5,0),layer:'ext',clip:false});}}}
SETS.escadaria.surf.solid=true;SETS.escadaria.ph='Titanic grand staircase';SETS.ponte.ph='Titanic bridge wheelhouse';SETS.radio.ph='Titanic Marconi wireless room';SETS.cabines.ph='Titanic stateroom';SETS.jantar.ph='Titanic dining saloon';
Object.keys(SETS).forEach((k,i)=>{SETS[k].O=V((i%6)*160-400,-600-Math.floor(i/6)*200,0);});
/* destinos do elevador (os elevadores da 1ª classe serviam dos conveses A ao E) */
const LIFT=[['A','Convés A - Grande Escadaria','escadaria'],['B','Convés B - corredor, camarotes, restaurante','corredor'],['C','Convés C - corredor dos camarotes','corredor:C'],['D','Convés D - recepção e salão de jantar','jantar'],['E','Convés E - escadaria, até a piscina e o banho turco (F)','escEF']];
