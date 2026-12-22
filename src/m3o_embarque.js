/* ================= PORTAS DE EMBARQUE NO CASCO (só por dentro) =================
   Só entram portas citadas em fonte:
   - convés D, 1ª classe: vestíbulos de bombordo e de boreste junto à sala de recepção, com portas duplas no casco e grade de ferro forjado à frente;
   - convés E, ré: passagem transversal de cerca de 2,7 m de largura que terminava em portas de embarque nos dois bordos; o lado de bombordo servia à
     3ª classe e o de boreste à 2ª, com uma porta entre as partes; a escadaria da 2ª classe ficava nessa passagem (relatório britânico de 1912);
   - convés E, vante: passagem transversal de 2,7 m nas pontas e 4,6 m no centro, também com portas no casco, na área de vante da 3ª classe (idem).
   O relatório cita ainda portas de saída no convés C, na altura da entrada de vante; esse trecho não existe no museu, por isso ficaram de fora.
   Desenho das folhas, sentido de abertura, ferragens e grade são reconstrução. O visitante fica sempre do lado de dentro. */
const EMB={k:0,all:[]};
const embSeaM=o=>new T.ShaderMaterial({uniforms:{uT:EMB.uT,uN:EMB.uN,uV:EMB.uV,uB:{value:new T.Vector2(o.bow[0],o.bow[1])},uO:{value:new T.Vector3()},uH:{value:o.hw},uX:{value:new T.Vector2(o.n[0],o.n[1])}},
 vertexShader:'varying vec3 vW;void main(){vec4 w=modelMatrix*vec4(position,1.);vW=w.xyz;gl_Position=projectionMatrix*viewMatrix*w;}',
 fragmentShader:`precision highp float;varying vec3 vW;uniform float uT,uN,uV,uH;uniform vec2 uB,uX;uniform vec3 uO;
float h2(vec2 p){p=fract(p*vec2(123.34,345.45));p+=dot(p,p+34.345);return fract(p.x*p.y);}
float ns(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h2(i),h2(i+vec2(1.,0.)),f.x),mix(h2(i+vec2(0.,1.)),h2(i+vec2(1.,1.)),f.x),f.y);}
vec3 sky(vec3 d){float t=pow(max(d.y,0.),.55);vec3 c=mix(vec3(.80,.86,.88),vec3(.30,.50,.70),t);vec2 q=d.xz/(max(d.y,0.)+.16);float k=ns(q*.9+uT*.004)*.6+ns(q*2.3)*.4;c=mix(c,vec3(.95,.95,.93),smoothstep(.5,.85,k)*.5*smoothstep(0.,.12,d.y));
 vec3 n=mix(vec3(.030,.042,.070),vec3(.008,.012,.028),t);float s=step(.9965,h2(floor(d.xy*vec2(210.,210.)+d.z*90.)));n+=s*.55*smoothstep(.02,.2,d.y);return mix(c,n,uN);}
void main(){vec3 d=normalize(vW-cameraPosition),c;if(d.y>-.0008)c=sky(d);else{
 float t=(cameraPosition.y-(uO.y-uH))/-d.y;vec2 p=(cameraPosition-uO).xz+d.xz*t,a=vec2(dot(p,uB),dot(p,uX));vec2 q=vec2(a.x+uT*uV,a.y);float f=1./(1.+t*.03);
 vec2 g=vec2(0.);g+=vec2(.8,.6)*cos(dot(q,vec2(.8,.6))*.55+uT*1.1)*.10;g+=vec2(-.5,.86)*cos(dot(q,vec2(-.5,.86))*1.15+uT*1.6)*.09;g+=vec2(.97,-.24)*cos(dot(q,vec2(.97,-.24))*2.3+uT*2.2)*.07;
 float n1=ns(q*1.7+uT*.35),n2=ns(q*4.3-uT*.5);g+=(vec2(n1,n2)-.5)*.34;g*=f;
 vec2 w=uB*g.x+uX*g.y;vec3 n=normalize(vec3(-w.x,1.,-w.y)),r=reflect(d,n);r.y=abs(r.y)+.02;float fr=.03+.97*pow(1.-max(dot(-d,n),0.),5.);
 vec3 dp=mix(vec3(.030,.135,.165),vec3(.004,.010,.018),uN);c=mix(dp,sky(normalize(r)),fr*.9);
 float s=ns(vec2(q.x*.45,a.y*2.4+ns(q*.8)*1.6)),fo=smoothstep(.56,.86,s)*exp(-max(a.y,0.)*.42)*clamp(uV*.12,0.,1.);fo+=smoothstep(.80,.93,ns(q*.33+n1*.4))*.22*f;c+=fo*mix(vec3(.62,.68,.68),vec3(.045,.055,.065),uN);
 vec3 hz=mix(vec3(.72,.79,.82),vec3(.028,.040,.064),uN);c=mix(c,hz,1.-exp(-t*.0011));}
 gl_FragColor=vec4(c,1.);}`});
EMB.uT={value:0};EMB.uN={value:0};EMB.uV={value:0};
/* medidas: a porta do convés D recuperada do fundo do mar tem 73 1/2 por 56 1/8 polegadas (1,87 x 1,43 m), oito travas de latão e duas janelas com
   aro de latão (evergreene.com). As folhas somam essa medida; nas portas do convés E ela é usada por analogia. As folhas são parte do costado e
   levam o preto do casco; por dentro, a cor original não foi confirmada. */
/* x, y, z: centro do vão no piso; n: normal para dentro; o: largura, altura, profundidade do vão, altura do piso sobre a água (hw), proa em planta (bow), grade (gr) */
function embDoor(g,s,x,y,z,nx,nz,o){o=Object.assign({w:1.63,h:1.99,p:.7,hw:3,bow:[1,0],gr:0,wc:0xe9e4d6,k:CRW},o||{});const ry=Math.atan2(nx,nz),hw=o.w/2,zs=-o.p;holeWall(g,x,y,z,ry,hw,0,o.h);
 const d=G();d.position.set(x,y,z);d.rotation.y=ry;d.userData.rot=1;g.add(d);const st=0x3d3e42,ir=0x0f0f10,hc=0x1f2023,hs=0x3e3f44,br=0xb48e48,L=[],R={a:0,b:0,want:0,s,x,y,z,n:[nx,nz],lv:[],gl:[]};
 const tag=m=>{m.userData.heatToggle=()=>embTap(R);return m;};
 /* vão entre o forro da sala e o casco: laterais, teto e soleira de aço */
 [-1,1].forEach(q=>L.push([fnB(.05,o.h+.05,o.p),o.wc,q*(hw+.025),o.h/2,zs/2],[fnB(.1,o.h,.07),st,q*(hw-.05),o.h/2,zs+.03],[fnB(.13,o.h+.06,.045),o.k,q*(hw+.055),(o.h+.06)/2,.018]));
 L.push([fnB(o.w+.1,.05,o.p),o.wc,0,o.h+.02,zs/2],[fnB(o.w,.1,.07),st,0,o.h-.05,zs+.03],[fnB(o.w+.24,.13,.05),o.k,0,o.h+.1,.02],[fnB(o.w,.03,o.p),0x6d6b63,0,-.004,zs/2],[fnB(o.w,.07,.09),st,0,.035,zs+.02]);
 for(let i=0;i<9;i++)L.push([fnB(.02,.006,o.p-.1),0x85837a,-hw+.12+i*(o.w-.24)/8,.014,zs/2]);
 tag(rfAdd(d,L,p3Mat()));
 /* folhas do casco: chapa com reforços, dobradiças e grampos de aperto na borda */
 const lw=hw-.1,lh=o.h-.12;[-1,1].forEach(q=>{const p=G();p.userData.rot=1;p.position.set(q*(hw-.1),.07,zs+.075);d.add(p);const F=[],X=u=>-q*u;
  F.push([fnB(lw-.004,lh,.022),hc,X(lw/2),lh/2,0]);[.12,.5,.88].forEach(t=>F.push([fnB(lw-.08,.055,.04),hs,X(lw/2),lh*t,.03]));/* vedação de borracha na borda; por fora, emendas e rebites do costado */F.push([fnB(.016,lh-.02,.012),0x0a0a0a,X(.012),lh/2,.016],[fnB(.016,lh-.02,.012),0x0a0a0a,X(lw-.012),lh/2,.016],[fnB(lw-.02,.016,.012),0x0a0a0a,X(lw/2),.012,.016],[fnB(lw-.02,.016,.012),0x0a0a0a,X(lw/2),lh-.012,.016]);[.05,lw-.05].forEach(u=>F.push([fnB(.06,lh-.01,.006),hs,X(u),lh/2,-.013]));for(let i=0;i<14;i++)[.035,.065,lw-.065,lw-.035].forEach(u=>F.push([new T.SphereGeometry(.0085,6,4),0x5a5b60,X(u),.06+i*(lh-.12)/13,-.016]));
  if(o.gr){/* janela de vidro grosso com aro de latão */const wx=X(lw*.5),wy=lh*.7;[-1,1].forEach(k=>{F.push([fnB(.24,.3,.012),0x8fa9b4,wx,wy,k*.014],[fnB(.3,.035,.02),br,wx,wy+.165,k*.018],[fnB(.3,.035,.02),br,wx,wy-.165,k*.018],[fnB(.035,.36,.02),br,wx-.132,wy,k*.018],[fnB(.035,.36,.02),br,wx+.132,wy,k*.018]);for(let i=0;i<4;i++)F.push([new T.SphereGeometry(.007,6,4),0xe0c078,wx+(i%2?.132:-.132),wy+(i<2?.165:-.165),k*.03]);});}else F.push([fnB(.05,lh-.08,.035),hs,X(lw*.5),lh/2,.028]);
  [.06,.31,.69,.94].forEach(t=>F.push([fnC(.02,.024,.04,12),br,X(lw-.04),lh*t,.036,PI/2],[fnB(.14,.028,.016),br,X(lw-.075),lh*t,.062],[new T.SphereGeometry(.014,8,6),br,X(lw-.145),lh*t,.066]));[.18,.82].forEach(t=>F.push([fnC(.018,.018,.16,10),ir,0,lh*t,.012],[fnB(.2,.045,.014),ir,X(.1),lh*t,.02]));
  F.push([fnB(.03,.2,.03),br,X(lw-.16),lh*.53,.07],[fnB(.03,.03,.05),ir,X(lw-.16),lh*.53+.09,.045],[fnB(.03,.03,.05),ir,X(lw-.16),lh*.53-.09,.045]);
  for(let i=0;i<11;i++)[.03,lw-.012].forEach(u=>F.push([new T.SphereGeometry(.009,6,4),0x5a5b60,X(u),.06+i*(lh-.12)/10,.012]));
  tag(rfAdd(p,F,p3Mat()));R.lv.push([p,q]);});
 /* 1ª classe: grade dupla de ferro forjado do lado da sala */
 if(o.gr)[-1,1].forEach(q=>{const p=G();p.userData.rot=1;p.position.set(q*(hw-.01),.02,-.03);d.add(p);const F=[],w=hw-.02,h=o.h-.05,X=u=>-q*u,c=0x0e0c0a,br=0x7a5a22;
  [[.02,h],[w-.02,h]].forEach(k=>F.push([fnB(.03,h,.03),c,X(k[0]),h/2,0]));[.02,.42,h-.42,h-.02].forEach(yy=>F.push([fnB(w,.03,.03),c,X(w/2),yy,0]));
  for(let i=1;i<6;i++)F.push([fnC(.008,.008,h-.84,8),c,X(w*i/6),h/2,0]);[.22,h-.22].forEach(yy=>{[-1,1].forEach(k=>F.push([new T.TorusGeometry(.085,.009,6,20),c,X(w/2+k*.15),yy,0],[new T.TorusGeometry(.045,.008,6,16),br,X(w/2+k*.15),yy,0]));F.push([new T.TorusGeometry(.06,.009,6,18),c,X(w/2),yy,0]);});
  [.33,.67].forEach(t=>[1.6,3,4.4].forEach(i=>F.push([new T.TorusGeometry(.05,.007,6,16),c,X(w*i/6),.42+(h-.84)*t,0])));F.push([new T.SphereGeometry(.026,10,8),br,X(w-.05),h*.5,.035]);
  tag(rfAdd(p,F,crM().wd));/* área de toque: a grade é vazada */const t=new T.Mesh(new T.PlaneGeometry(w,h),EMB.hit||(EMB.hit=new T.MeshBasicMaterial({transparent:true,opacity:0,depthWrite:false})));t.position.set(X(w/2),h/2,.02);p.add(tag(t));R.gl.push([p,q]);});
 /* mar e céu: um só plano no vão, calculado pela direção do olhar */
 const m=embSeaM({hw:o.hw,bow:o.bow,n:[-nx,-nz]}),sea=new T.Mesh(new T.PlaneGeometry(o.w+.02,o.h+.02),m);sea.position.set(0,o.h/2,zs-.02);sea.visible=false;d.add(tag(sea));R.sea=sea;R.m=m;
 /* claridade que entra no piso */
 {const t=EMB.gl||(EMB.gl=ctex(64,64,(c,w,h)=>{const a=c.createLinearGradient(0,0,0,h);a.addColorStop(0,'#aebfc6');a.addColorStop(1,'#000');c.fillStyle=a;c.fillRect(0,0,w,h);const b=c.createLinearGradient(0,0,w,0);b.addColorStop(0,'rgba(0,0,0,1)');b.addColorStop(.3,'rgba(0,0,0,0)');b.addColorStop(.7,'rgba(0,0,0,0)');b.addColorStop(1,'rgba(0,0,0,1)');c.fillStyle=b;c.fillRect(0,0,w,h);})),
  q=new T.Mesh(new T.PlaneGeometry(o.w*1.5,2.6),new T.MeshBasicMaterial({map:t,transparent:true,opacity:0,blending:T.AdditiveBlending,depthWrite:false}));q.rotation.x=-PI/2;q.position.set(0,.02,.95);q.visible=false;q.userData.noPick=1;d.add(q);R.lum=q;}
 (s.emb=s.emb||[]).push(R);return R;}
function embTap(R){R.want=R.want?0:1;ac();[[92,.5,'sawtooth',.018],[61,.6,'triangle',.05],[240,.07,'square',.012]].forEach((q,i)=>tone(q[0],q[1],q[2],q[3],i*.06));}
/* portas da sala atual: a grade abre primeiro, as folhas do casco depois; ao fechar, a ordem se inverte */
function embStep(dt,time){const s=S.visit&&SETS[S.visit],L=s&&s.g&&s.emb;EMB.k=0;if(!L)return;EMB.uT.value=time%3600;EMB.uN.value=S.night?1:0;EMB.uV.value=Math.max(0,sim.kn)*.5144;
 for(const R of L){const go=(v,t,r)=>v<t?Math.min(t,v+dt*r):Math.max(t,v-dt*r),e=v=>v*v*(3-2*v);if(R.want){if(R.gl.length)R.b=go(R.b,1,1.3);if(!R.gl.length||R.b>.55)R.a=go(R.a,1,.75);}else{R.a=go(R.a,0,.9);if(R.a<.45)R.b=go(R.b,0,1.3);}
  R.lv.forEach(q=>q[0].rotation.y=q[1]*e(R.a)*1.5);R.gl.forEach(q=>q[0].rotation.y=q[1]*e(R.b)*1.75);const on=R.a>.004;if(R.sea.visible!==on)R.sea.visible=R.lum.visible=on;if(on){R.sea.getWorldPosition(R.m.uniforms.uO.value);R.m.uniforms.uO.value.y=s.O.y+R.y;R.lum.material.opacity=e(R.a)*(S.night?.03:.42);const r=Math.hypot(F.p.x-s.O.x-R.x,F.p.z-s.O.z-R.z);EMB.k=Math.max(EMB.k,e(R.a)/(1+r*.35));}}}
/* passagem transversal do convés E: x para a proa, z para boreste */
const EMX={a:1.37,Z:13.1,h:2.5,c:3.2,cz:3.4};
function embPass(id){const v=id==='travF';return g=>{const s=SETS[id],{a,Z,h,c,cz}=EMX,L=[],D=[];s.doors=[];s.emb=[];
 crFlat(g,-a,a,-Z,Z,0,linoT,1);crFlat(g,-a,a,-Z,Z,h,crM().ceil,-1);if(v){crFlat(g,a,c,-cz,cz,0,linoT,1);crFlat(g,a,c,-cz,cz,h,crM().ceil,-1);}
 const W=(x0,z0,x1,z1,n,gp)=>crSide(g,L,whiteT,CRW,x0,z0,x1,z1,0,h,n,gp);
 W(-a,-Z,a,-Z,[0,1],[[a,.85]]);W(-a,Z,a,Z,[0,-1],[[a,.85]]);
 if(v){W(-a,-Z,-a,Z,[1,0],[[Z-8,.7]]);W(a,-Z,a,-cz,[-1,0]);W(a,cz,a,Z,[-1,0],[[8-cz,.58]]);W(c,-cz,c,cz,[-1,0],[[cz,.7]]);W(a,-cz,c,-cz,[0,1]);W(a,cz,c,cz,[0,-1]);[-1,1].forEach(q=>L.push([fnC(.075,.09,h,12),CRW,a,h/2,q*(cz-1.6)]));}
 else{W(-a,-Z,-a,Z,[1,0],[[Z+3.4,.7],[Z+8,.7]]);W(a,-Z,a,Z,[-1,0],[[Z-8,.7]]);
  /* divisória entre a 3ª classe (bombordo) e a 2ª (boreste), com a porta aberta */
  [-1,1].forEach(q=>L.push([fnB(a-.47,h,.07),0xe6e1d4,q*(a+.47)/2,h/2,-3],[fnB(.07,2.1,.13),CRW,q*.47,1.05,-3]));L.push([fnB(.94,h-2.05,.07),0xe6e1d4,0,(h+2.05)/2,-3],[fnB(1.08,.08,.13),CRW,0,2.1,-3],[fnB(.045,2.02,.88),0xe9e5da,.5,1.02,-2.5],[new T.SphereGeometry(.026,10,8),0xb08d4a,.455,1,-2.15]);}
 /* vaus, tubos junto ao forro e corrimão */
 for(let z=-Z+.6;z<Z;z+=1.2)L.push([fnB(a*2,.12,.09),0xe9e6db,0,h-.06,z]);[[-a+.14,.045,0xd8d2c2],[-a+.27,.03,0xb9b2a0]].forEach(q=>L.push([new T.CylinderGeometry(q[1],q[1],Z*2-.1,10),q[2],q[0],h-.2,0,PI/2]));
 const rl=(x,z0,z1,q)=>{L.push([new T.CylinderGeometry(.02,.02,z1-z0,10),CROD,x-q*.07,.95,(z0+z1)/2,PI/2]);for(let z=z0+.3;z<z1;z+=1.4)L.push([fnB(.07,.02,.02),0x8a7a55,x-q*.035,.94,z]);};
 if(v){rl(-a,-6.9,12,-1);rl(a,-12,-3.8,1);}else{rl(-a,4.5,7,-1);rl(-a,9,12,-1);rl(a,-6.9,-3.4,1);rl(a,-2,12,1);}
 rfAdd(g,L,crM().wd);[-10.4,-5.2,0,5.2,10.4].forEach(z=>lampCage(0,h,z,g,.62,8));
 const o={hw:v?3.8:2.7,bow:[1,0]};embDoor(g,s,0,0,-Z,0,1,o);embDoor(g,s,0,0,Z,0,-1,o);
 crPass(g,s,v?-a:a,0,-8,v?1:-1,0,'tripulacao',{w:1.3,h:2.1,tx:whiteT,fl:redFlT});if(v){addDoor(g,s,a,0,8,-1,0,'corr3v');crPass(g,s,c,0,0,-1,0,'aberto3',{w:1.3,h:2.1,fl:linoT,st:1});}else{crPass(g,s,-a,0,3.4,1,0,'escada2',{w:1.3,h:2.1,fl:linoT});crPass(g,s,-a,0,8,1,0,'corr2',{w:1.3,h:2.1,fl:linoT});}};}
SETS.travE={n:'Passagem de embarque da 2ª e da 3ª classe (convés E, ré)',ph:'Titanic E deck gangway door',c:[0,1.2,0],r:16,spawn:[0,0,7.2,PI],surf:[[-1.02,1.02,-2.72,12.55,0],[-1.02,1.02,-12.55,-3.28,0],[-.36,.36,-3.5,-2.5,0]],build:embPass('travE')};
SETS.travE.surf.blk=[[.4,.6,-3,-1.95]];
SETS.travF={n:'Passagem de embarque da 3ª classe (convés E, vante)',ph:'Titanic E deck gangway door',c:[0,1.2,0],r:16,spawn:[0,0,-6.6,0],surf:[[-1.02,1.02,-12.55,12.55,0],[.9,2.85,-3.05,3.05,0]],build:embPass('travF')};
SETS.travF.surf.blk=[-1,1].map(q=>[1.17,1.57,q*1.8-.2,q*1.8+.2]);
['travE','travF'].forEach((id,i)=>{SETS[id].O=V(-400+i*160,-2000,0);DSTY[id]={t:doorPineT,f:0xd8d4c6,m:0};});
Object.assign(DLBL,{travE:'Passagem de embarque (convés E, ré)',travF:'Passagem de embarque (convés E, vante)'});
/* 1ª classe: vestíbulos ao lado da escadaria, na sala de recepção (proa em −x) */
enrich('recepcao',(g,s)=>{s.emb=[];[-1,1].forEach(q=>embDoor(g,s,-7.6,0,q*6,0,-q,{hw:5.4,bow:[-1,0],gr:1}));});
/* a escadaria da 2ª classe e a Scotland Road passam a sair pelas passagens transversais, como no relatório */
enrich('escada2',(g,s)=>{s.doors.forEach(d=>{if(d.t==='tripulacao')embRetag(g,d,'travE');});});
enrich('tripulacao',(g,s)=>{s.doors.forEach(d=>{if(d.t==='escada2')embRetag(g,d,'travE');else if(d.t==='cabines')embRetag(g,d,'travF');});});
function embRetag(g,d,t){const o=d.t;d.t=t;const k=g.children.find(q=>q.userData.door===o&&Math.hypot(q.position.x-d.p[0],q.position.y-d.p[1],q.position.z-d.p[2])<.02);if(k)k.traverse(m=>{if(m.userData.door===o)m.userData.door=t;});}
