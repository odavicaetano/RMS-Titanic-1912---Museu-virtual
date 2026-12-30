/* ================= ACABAMENTO DOS POSTOS DE GOVERNO =================
   Refino das bitáculas e dos timões da ponte, da casa do leme e da ponte de atracação da popa. As peças do modelo continuam no lugar e no tamanho; o que estava
   facetado (esferas de compensação, suportes, aro da roda, cubo) ganha a mesma forma com curva de verdade, e o latão e o mogno passam a refletir o ambiente.
   Confirmado por fotografia da ponte do Olympic e por bitáculas Kelvin & White de museu: capuz de latão com abertura oval de leitura, vigias pequenas no colarinho,
   duas esferas em suportes laterais, coluna de madeira com portinhola dos ímãs e borboletas, base com moldura em corda. Aproximado: medidas miúdas, número de
   parafusos. Na popa não há fotografia que mostre a bitácula de perto: ali ficam só as peças comuns ao tipo, sem a moldura em corda, e a rosa é a leve, de papel e
   seda, porque The Shipbuilder cita uma bússola de rosa leve naquele posto. Nenhuma tampa se abre: não foi achada fonte que descreva uma tampa articulada.
   Uma geometria e dois materiais servem aos três postos; tudo é montado quando alguém chega perto pela primeira vez. */
const AIN={B:[],X:[],ok:0,P:[[76.352,29.643,.0185,1],[71.5455,29.647,.0405,1],[-117.562,26.588,.0185,0]]};
/* separa, na carga, as peças do modelo que serão polidas ou trocadas; nada muda de aparência aqui */
function ainSepara(at,cut){AIN.P.forEach((p,i)=>{const [x,y,z]=p,b=(a,c,d,e,f,g)=>new T.Box3(V(x+a,y+c,z+d),V(x+e,y+f,z+g)),col=at(x,y,z),vel=at(x,y,z);
  cut(vel,[b(-.08,.80,.14,.08,1.03,.30),b(-.08,.80,-.30,.08,1.03,-.14)]);cut(col,[b(-.30,-.02,-.36,.31,1.26,.36),b(-.80,.02,-.2,-.05,1.05,.2)]);
  AIN.B.push({col,vel,p});});}
function ainMat(){if(AIN.m)return AIN.m;const lt=czMet().clone();lt.clippingPlanes=CLIP;lt.roughness=.26;const md=fnMat().clone();md.onBeforeCompile=fnMat().onBeforeCompile;md.customProgramCacheKey=fnMat().customProgramCacheKey;md.clippingPlanes=CLIP;md.roughness=.42;return AIN.m={lt,md,env:lt.envMap,tr:new Map()};}
/* o mesmo material do modelo, com a mesma textura, agora com brilho de latão polido ou de mogno envernizado */
function ainPole(g){const M=ainMat();g.traverse(o=>{if(!o.isMesh||Array.isArray(o.material))return;const r=o.userData.real||o.material;if(!r.isMeshStandardMaterial)return;const lat=/Anodized_12/.test(r.name),mad=/Cherry_Original/.test(r.name);if(!lat&&!mad)return;let n=M.tr.get(r);
  if(!n){n=r.clone();n.onBeforeCompile=r.onBeforeCompile;n.customProgramCacheKey=r.customProgramCacheKey;n.envMap=M.env;if(lat){n.metalness=.62;n.roughness=.3;n.envMapIntensity=1.15;n.color.setHex(0xf2d9a4);}else{n.metalness=0;n.roughness=.36;n.envMapIntensity=.42;}n.needsUpdate=true;M.tr.set(r,n);}
  if(o.material===r)o.material=n;o.userData.real=n;});}
const AIN_L=0xc9973f,AIN_L2=0x9a6f2b,AIN_M=()=>mtrC('madeira',0x5a2d16),AIN_M2=()=>mtrC('madeira',0x5f3018);
function ainLathe(p,n){return new T.LatheGeometry(p.map(q=>new T.Vector2(q[0],q[1])),n||48);}
/* moldura em corda: um aro com três cordões torcidos */
function ainCorda(R,r,n){const g=new T.TorusGeometry(R,r,9,n),a=g.attributes.position;for(let i=0;i<a.count;i++){const x=a.getX(i),y=a.getY(i),z=a.getZ(i),u=Math.atan2(y,x),q=Math.hypot(x,y)-R,v=Math.atan2(z,q),k=1+.26*Math.cos(3*(v+u*15));const rr=R+q*k;a.setXYZ(i,Math.cos(u)*rr,Math.sin(u)*rr,z*k);}g.computeVertexNormals();return g;}
/* raio da coluna de madeira a cada altura, medido no modelo */
const ainR=y=>.216+(.178-.216)*(y-.115)/(.92-.115);
/* faixa curva encostada na coluna, voltada para o timoneiro */
function ainFaixa(y0,y1,a0,a1,e,n){return new T.CylinderGeometry(ainR(y1)+e,ainR(y0)+e,y1-y0,n||14,1,true,-PI/2+a0,a1-a0);}
function ainBit(corda){const lt=[],md=[],M=AIN_M(),M2=AIN_M2(),pt=(a,y,e)=>{const r=ainR(y)+e;return[-Math.cos(a)*r,y,Math.sin(a)*r];};
 /* base */
 md.push([ainLathe([[.214,.112],[.25,.112],[.256,.122],[.25,.136],[.232,.142],[.226,.152],[.214,.156]],56),M,0,0,0]);
 if(corda)md.push([ainCorda(.222,.0165,150),M2,0,.171,0,PI/2],[ainLathe([[.208,.186],[.224,.188],[.226,.196],[.208,.202]],56),M,0,0,0]);
 [[-1,-1],[-1,1],[1,-1],[1,1]].forEach(s=>lt.push([fnC(.013,.015,.008,14),AIN_L,s[0]*.255,.119,s[1]*.265],[fnB(.017,.0016,.003),0x3a2812,s[0]*.255,.1236,s[1]*.265]));
 /* cintas de latão da coluna */
 [.885,.262].forEach(y=>lt.push([ainLathe([[ainR(y-.012)-.002,y-.012],[ainR(y)+.005,y-.01],[ainR(y)+.006,y],[ainR(y)+.005,y+.01],[ainR(y+.012)-.002,y+.012]],56),AIN_L,0,0,0]));
 /* portinhola do compartimento dos ímãs: moldura, almofada, duas dobradiças e duas borboletas */
 md.push([ainFaixa(.33,.77,-.46,.46,.003),M,0,.55,0],[ainFaixa(.33,.375,-.46,.46,.011),M2,0,.3525,0],[ainFaixa(.725,.77,-.46,.46,.011),M2,0,.7475,0],[ainFaixa(.33,.77,-.46,-.34,.0105,4),M2,0,.55,0],[ainFaixa(.33,.77,.34,.46,.0105,4),M2,0,.55,0],[ainFaixa(.40,.70,-.28,.28,.009),M2,0,.55,0]);
 [.43,.67].forEach(y=>{let q=pt(-.475,y,.009);lt.push([fnC(.0055,.0055,.05,12),AIN_L,...q]);[-.44,-.39].forEach(a=>{const w=pt(a,y,.0125);lt.push([fnB(.002,.03,.014),AIN_L,...w,0,-a,0],[fnC(.0028,.0028,.003,8),AIN_L2,w[0]-.0012,w[1],w[2],0,0,PI/2]);});
  q=pt(.40,y,.017);lt.push([fnC(.008,.008,.014,14),AIN_L,...q,0,-.4,PI/2]);q=pt(.40,y,.026);[-1,1].forEach(s=>lt.push([new T.SphereGeometry(.008,12,8),AIN_L,q[0],y+s*.0125,q[2]]));lt.push([fnB(.005,.024,.006),AIN_L,...q,0,-.4,0]);});
 /* flange do colarinho e parafusos */
 lt.push([ainLathe([[.12,1.012],[.163,1.012],[.167,1.017],[.166,1.026],[.156,1.03],[.152,1.036],[.148,1.036]],56),AIN_L,0,0,0]);for(let i=0;i<10;i++){const a=(i+.5)*PI/5;lt.push([fnC(.0042,.0046,.004,10),AIN_L2,Math.cos(a)*.1595,1.0295,Math.sin(a)*.1595]);}
 /* vigias do colarinho, no lado oposto ao da leitura */
 [0,1.0,-1.0].forEach(a=>{const x=Math.cos(a)*.142,z=Math.sin(a)*.142,y=1.082;lt.push([new T.TorusGeometry(.0205,.0045,8,26),AIN_L,x*1.06,y,z*1.06,0,PI/2-a,0],[fnC(.0245,.0245,.012,22),AIN_L2,x,y,z,PI/2,0,PI/2-a],[fnC(.0175,.0175,.013,20),0x14191c,x*1.012,y,z*1.012,PI/2,0,PI/2-a]);});
 /* suportes das esferas: prato, braço curvo e escora */
 [-1,1].forEach(s=>{lt.push([ainLathe([[0,.896],[.03,.896],[.046,.902],[.048,.908],[.044,.914],[.026,.916],[.018,.924],[0,.924]],28),AIN_L,0,0,s*.2175],[fnB(.036,.012,.075),AIN_L,0,.902,s*.188],[fnB(.05,.075,.009),AIN_L,0,.862,s*(ainR(.862)+.002)]);
  const c=new T.CatmullRomCurve3([V(0,.832,s*(ainR(.83)+.004)),V(0,.846,s*.196),V(0,.872,s*.212),V(0,.898,s*.2175)]);lt.push([new T.TubeGeometry(c,14,.0085,10),AIN_L,0,0,0]);[-1,1].forEach(k=>lt.push([fnC(.004,.004,.004,10),AIN_L2,k*.017,.842,s*(ainR(.842)+.008),PI/2],[fnC(.004,.004,.004,10),AIN_L2,k*.017,.884,s*(ainR(.884)+.008),PI/2]));
  lt.push([fnC(.006,.011,.008,14),AIN_L,0,1.0165,s*.2175]);});
 return{lt:fnMerge(lt),md:fnMerge(md)};}
/* roda: aro torneado sobre o facetado, anel de latão nas duas faces com parafusos, e cubo com calota e porcas */
function ainRoda(){const lt=[],md=[],M=AIN_M2(),e=[0,0,PI/2],f=(r,x)=>[r,x];
 md.push([ainLathe([f(.386,-.016),f(.39,-.022),f(.4,-.024),f(.446,-.0315),f(.459,-.0315),f(.4645,-.027),f(.467,-.012),f(.467,.012),f(.4645,.027),f(.459,.0315),f(.446,.0315),f(.4,.024),f(.39,.022),f(.386,.016),f(.386,-.016)],96),M,0,0,0,...e]);
 [-1,1].forEach(s=>{lt.push([ainLathe([f(.406,s*.0245),f(.409,s*.0285),f(.438,s*.0325),f(.441,s*.0305)],96),AIN_L,0,0,0,...e]);for(let i=0;i<20;i++){const a=(i+.5)*PI/10;lt.push([fnC(.0042,.0042,.003,10),AIN_L2,s*.0312,Math.cos(a)*.4235,Math.sin(a)*.4235,...e]);}});
 lt.push([ainLathe([f(.074,.012),f(.076,.018),f(.073,.024),f(.05,.027),f(.044,.034),f(.036,.043),f(.02,.05),f(0,.052)],40),AIN_L,0,0,0,...e]);for(let i=0;i<8;i++){const a=i*PI/4;lt.push([fnC(.0065,.0065,.007,6),AIN_L2,-.028,Math.cos(a)*.062,Math.sin(a)*.062,...e]);}
 return{lt:fnMerge(lt),md:fnMerge(md)};}
function ainPoe(g,q,sx){const M=ainMat(),s=new T.Vector3();g.updateWorldMatrix(true,false);g.getWorldScale(s);const k=new T.Vector3();root.getWorldScale(k);[[q.lt,M.lt],[q.md,M.md]].forEach(e=>{const o=new T.Mesh(e[0],e[1]);o.scale.setScalar(k.x/s.x);if(sx)o.rotation.y=PI;o.userData.noEdge=o.userData.noPick=true;g.add(o);});}
/* esferas de ferro doce, pintadas: vermelha a bombordo e verde a boreste, como no modelo; tinta acetinada */
function ainEsfM(){const M=ainMat();{AIN.eg=new T.SphereGeometry(.0475,32,22);AIN.em=[0x7a0c08,0x12380f].map(c=>new T.MeshStandardMaterial({color:c,roughness:.36,metalness:0,envMap:M.env,envMapIntensity:.2,clippingPlanes:CLIP}));}}
function ainEsf(g){const s=new T.Vector3(),k=new T.Vector3();g.getWorldScale(s);root.getWorldScale(k);ainEsfG();
 [-1,1].forEach((d,i)=>{const o=new T.Mesh(AIN.eg,AIN.em[i]);o.position.set(0,.967,d*.2175).multiplyScalar(k.x/s.x);o.scale.setScalar(k.x/s.x);o.userData.noEdge=o.userData.noPick=true;g.add(o);});}
/* preparo nos momentos parados, um passo por vez; os programas novos entram na mesma fila do resto do navio */
function ainOcio(){if(AIN.fim)return false;const n=AIN.n=(AIN.n||0)+1,t=performance.now();try{if(n===1)ainMat();else if(n===2)ainG();else if(n===3)ainRosa();else if(n===4)insBacia();else if(n===5)ainKelvin();else{AIN.fim=1;ZN.ff=0;ZN.fo=null;}}catch(e){AIN.fim=1;}(AIN.t=AIN.t||[]).push(Math.round(performance.now()-t));return true;}
function ainG(){return AIN.g||(AIN.g=[ainBit(true),ainBit(false),ainRoda()]);}
/* longe dos postos, as peças miúdas não são desenhadas */
function ainPerto(){const p=S.walk==='ponte'&&!S.visit&&S.fp;for(const x of AIN.X){const v=p&&Math.hypot(F.p.x-x[1],F.p.z)<26;for(const o of x[0])if(o.visible!==v)o.visible=v;for(const o of x[2])if(o.visible===v)o.visible=!v;}}
function ainMonta(){if(AIN.ok)return;AIN.ok=1;try{const [G1,G0,W]=ainG();AIN.B.forEach(b=>{const n=b.col.children.length;ainPole(b.col);ainPoe(b.col,b.p[3]?G1:G0);ainEsf(b.col);AIN.X.push([b.col.children.slice(n),b.p[0],[b.vel]]);});
  [GLX.wheel,GLX.wheel2,INS.wheel].forEach(w=>{if(w){const n=w.children.length;ainPole(w);ainPoe(w,W);AIN.X.push([w.children.slice(n),w===INS.wheel?-118:73,[]]);}});{const c=INS.card[2];if(c){const s=c.scale.x;ainRosaEm(c);c.scale.setScalar(s*1.05);}}(GLX.telH||[]).forEach(ainPole);INS.tel.forEach(t=>ainPole(t.o));
  /* capuz: o mesmo desenho, com latão polido */const M=ainMat();_insD.forEach((q,i)=>{const n=q[0].attributes.position.count,c=new T.Color(i===1?AIN_L2:AIN_L),a=new Float32Array(n*3);for(let j=0;j<n;j++){a[j*3]=Math.pow(c.r,1.75);a[j*3+1]=Math.pow(c.g,1.75);a[j*3+2]=Math.pow(c.b,1.75);}q[0].setAttribute('color',new T.BufferAttribute(a,3));});
  INS.card.forEach(c=>c.parent.children.forEach(o=>{if(_insD.some(q=>q[0]===o.geometry))o.material=M.lt;}));}catch(e){console.warn('acabamento dos instrumentos',e);}}
/* ---- bússola padrão Kelvin, na plataforma entre a 2ª e a 3ª chaminés ----
   O capuz do modelo já tem a fresta de leitura, do lado do observador; a leitura é feita por ela, sem abrir nada. A rosa que vinha dentro trazia o nome "Kelvin Hughes",
   empresa de 1947: saiu, e entrou a rosa seca de Kelvin que o museu já desenha (papel vazado, aro de alumínio, fios de seda e oito agulhas), que gira com o rumo.
   A luz da noite é quente e fraca porque as fontes falam em lampiões a óleo nesta bússola */
const KV0=[7.855,33.454,.0085],KVF=[7.682,33.608,.0075];
function ainSeparaK(at,cut){const b=(a,c,d,e,f,g)=>new T.Box3(V(a,c,d),V(e,f,g)),vel=at(...KV0),col=at(...KV0),n=cut(vel,[b(7.72,33.4525,-.13,7.99,33.4585,.147),b(7.78,33.33,-.43,7.96,33.55,-.25),b(7.78,33.33,.26,7.96,33.55,.44)]);if(n)cut(col,[b(7.40,32.40,-.52,8.36,33.85,.54)]);const gs=root.getObjectByName('G_super');/* continuam dentro da superestrutura: a medição da plataforma procura as peças ali */if(gs)[vel,col].forEach(o=>gs.attach(o));AIN.K={vel,col};}
/* rosa seca: folha de papel com o meio vazado, aro, fios e agulhas; uma textura e uma geometria para a Kelvin e para a bitácula da popa */
function ainRosa(){if(AIN.r)return AIN.r;const cv=document.createElement('canvas');kelvinCard(cv,true);const tx=new T.CanvasTexture(cv);tx.encoding=T.sRGBEncoding;tx.anisotropy=8;
 const g=new T.RingGeometry(.0505,.1121,72,1),p=g.attributes.position,u=g.attributes.uv;for(let i=0;i<u.count;i++)u.setXY(i,.5+p.getX(i)/.2252,.5+p.getY(i)/.2252);
 const m=new T.MeshStandardMaterial({map:tx,emissiveMap:tx,emissive:0xffffff,emissiveIntensity:.1,color:0xe9dfca,roughness:.85,side:DS,clippingPlanes:CLIP}),L=[[new T.TorusGeometry(.1125,.0016,8,72),0xc9cdd0,0,0,-.0004],[fnC(.0075,.0085,.0045,18),0xc9cdd0,0,0,.001,PI/2],[fnC(.002,.002,.0075,10),0x2f5a86,0,0,.003,PI/2]];
 [[.0075,.039],[.0165,.0355],[.026,.0305],[.0355,.024]].forEach(n=>[-1,1].forEach(k=>L.push([fnC(.0011,.0011,n[1]*2,6),0x35404a,k*n[0],0,-.0125])));
 const q=[];for(let i=0;i<32;i++){const a=i*PI/16;q.push(Math.sin(a)*.052,Math.cos(a)*.052,-.0003,Math.sin(a)*.008,Math.cos(a)*.008,.001);}
 return AIN.r={g,m,mg:fnMerge(L),lg:new T.BufferGeometry().setAttribute('position',new T.Float32BufferAttribute(q,3)),lm:new T.LineBasicMaterial({color:0x8a4a3a,clippingPlanes:CLIP})};}
function ainRosaEm(c){const r=ainRosa(),M=ainMat();c.geometry=r.g;c.material=r.m;[new T.Mesh(r.mg,M.md),new T.LineSegments(r.lg,r.lm)].forEach(o=>{o.userData.noEdge=o.userData.noPick=true;c.add(o);});return c;}
function ainKelvin(){const K=AIN.K;if(!K||K.ok||!KELVIN.alid)return;K.ok=1;try{const M=ainMat(),kk=new T.Vector3(),ks=new T.Vector3();root.getWorldScale(kk);K.col.getWorldScale(ks);const h=G();h.scale.setScalar(kk.x/ks.x);K.col.add(h);AIN.X.push([[h],KV0[0],[K.vel]]);
 K.col.traverse(o=>{if(!o.isMesh||Array.isArray(o.material))return;const r=o.userData.real||o.material;if(!r.isMeshStandardMaterial)return;const lat=/Corrogated/.test(r.name),mad=/Wood/.test(r.name);if(!lat&&!mad)return;let n=M.tr.get(r);if(!n){n=r.clone();n.onBeforeCompile=r.onBeforeCompile;n.customProgramCacheKey=r.customProgramCacheKey;n.envMap=M.env;if(lat){n.metalness=.72;n.roughness=.27;n.envMapIntensity=1.2;n.color.setHex(0xb07f35);}else{n.roughness=.36;n.envMapIntensity=.4;}n.needsUpdate=true;M.tr.set(r,n);}if(o.material===r)o.material=n;o.userData.real=n;});
 const lt=[],y0=y=>y-KV0[1];/* esferas de ferro doce, com prato e parafuso */
 [-1,1].forEach((d,i)=>{const o=new T.Mesh(ainEsfG(),AIN.em[i]);o.scale.setScalar(1.6);o.position.set(.013,.008,d*.343);o.userData.noEdge=o.userData.noPick=true;h.add(o);lt.push([ainLathe([[0,y0(33.338)],[.055,y0(33.338)],[.0615,y0(33.344)],[.06,y0(33.352)],[.036,y0(33.358)],[.027,y0(33.372)],[.03,y0(33.394)],[0,y0(33.396)]],36),AIN_L,.013,0,d*.343],[fnC(.008,.014,.01,16),AIN_L,.013,.086,d*.343]);});
 /* cuba, suspensão, linha de fé */
 lt.push([ainLathe([[.1205,-.05],[.1205,.012],[.1235,.0155],[.128,.0155],[.1305,.012],[.1305,-.05]],64),AIN_L,0,0,0],[fnC(.119,.1,.004,48),0xd8cfb8,0,-.052,0],[ainLathe([[.1,-.05],[.1195,-.04],[.12,.01]],64),0xd8cfb8,0,0,0],[fnB(.002,.05,.0032),0x15120e,.1185,-.016,0],[fnB(.012,.0015,.0032),0x15120e,.1255,.0165,0]);
 /* cinta lisa do colarinho, sobre as facetas do modelo */lt.push([ainLathe([[.2205,y0(33.418)],[.2262,y0(33.421)],[.2262,y0(33.485)],[.2205,y0(33.488)]],72),AIN_L,0,0,0]);
 /* moldura da fresta: bisel, chapa e parafusos, no plano inclinado do capuz */
 const U=V(.555,.832,0),N=V(-.832,.555,0),Z=V(0,0,1),fc=V(KVF[0]-KV0[0],KVF[1]-KV0[1],KVF[2]-KV0[2]),pt=(a,b,e)=>fc.clone().addScaledVector(Z,a).addScaledVector(U,b).addScaledVector(N,e),se=(w,k,e)=>{const P=[];for(let i=0;i<40;i++){const t=i/40*PI*2,c=Math.cos(t),s=Math.sin(t);P.push(pt(Math.sign(c)*Math.pow(Math.abs(c),.55)*w,Math.sign(s)*Math.pow(Math.abs(s),.55)*k,e));}return new T.CatmullRomCurve3(P,true);};
 lt.push([new T.TubeGeometry(se(.0268,.0452,.0025),80,.0042,10,true),AIN_L,0,0,0],[new T.TubeGeometry(se(.0365,.055,.001),80,.0022,8,true),AIN_L2,0,0,0]);
 for(let i=0;i<8;i++){const a=(i+.5)*PI/4,p=pt(Math.cos(a)*.098,Math.sin(a)*.098-.012,.002);lt.push([new T.SphereGeometry(.0042,12,8),AIN_L2,p.x,p.y,p.z]);}
 const o=new T.Mesh(fnMerge(lt),M.lt);o.userData.noEdge=o.userData.noPick=true;h.add(o);
 const q=G();q.quaternion.setFromRotationMatrix(new T.Matrix4().makeBasis(V(0,0,1),V(1,0,0),V(0,1,0)));h.add(q);K.card=ainRosaEm(new T.Mesh());K.card.userData.noEdge=K.card.userData.noPick=true;q.add(K.card);
 /* vidro da cuba */const vg=new T.Mesh(new T.CircleGeometry(.12,48),PST.gm||new T.MeshBasicMaterial({color:0xffffff,transparent:true,opacity:.05,depthWrite:false}));vg.position.z=.011;vg.userData.noEdge=vg.userData.noPick=true;q.add(vg);K.h=h;K.fc=fc;K.N=N;}catch(e){console.warn('bússola padrão',e);}}
function ainEsfG(){if(!AIN.eg)ainEsfM();return AIN.eg;}
/* a vista para na frente da fresta, na linha que vai dela ao centro da rosa */
function ainFresta(o){const K=AIN.K,w=GOP.w,t=GOP.t,as=cam.aspect,d=(as<1?.098:.088)*PST.z,y=PST.yw*.5,p=PST.pt*.5;w.set(-Math.sin(.844-p)*Math.cos(y),Math.cos(.844-p),Math.sin(y)).normalize().multiplyScalar(d).add(K.fc);t.set(.012,-.002,0);K.h.localToWorld(w);root.worldToLocal(w);K.h.localToWorld(t);root.worldToLocal(t);obsOlha(o,w,t);o.f=as<1?58:50;}
/* a mesma linguagem das outras: tocar aproxima a vista até a abertura e mostra os dois rumos; tocar de novo na bússola abre o aparelho de marcar azimutes, como antes */
function ainAbreK(){if(OBS.m||!S.fp||S.visit||S.walk!=='ponte'||!AIN.K||!AIN.K.card)return false;busAbre(3);return true;}
