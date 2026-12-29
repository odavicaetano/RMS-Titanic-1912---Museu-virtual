/* ================= O QUE SE VÊ PELAS JANELAS =================
   Toda janela ou vigia que dá para fora mostra o próprio navio do museu, o mar e o céu, desenhados na hora pela mesma câmera, no lugar que a sala ocupa no casco.
   Substitui o recurso anterior (seis fotos do modelo coladas no vidro), que não tinha paralaxe e mostrava um passeio parado.
   JN_L: uma linha por parede com janelas.
     casco: [z da chapa por fora, no navio] medido por raio no modelo; x e altura vêm de MAPA_POS e o sentido, de MQ_Z, os mesmos da maquete;
     casa: [x, y, z do lado de fora, direção de fora na sala, giro da sala] para as paredes das casarias, que dão para o passeio.
   Só se desenha o pedaço da tela que as janelas ocupam, e nada do que está do lado de cá da chapa. */
const JN_C={cafe:[13.8],tripulacao:[-13.84],piscina:[13.88],suite:[-13.83],dormG:[-13.86],pasD:[-13.63],acoug:[-13.67],padD:[-13.74],refMaq:[-13.75],copa1:[-13.81,13.83],hosp2:[13.75],hosp3:[13.7],hosp4:[13.81],hospI:[13.64],cirurg:[13.6],cam3:[-13.74],cam4:[-13.86],roupa:[-13.86],suiteq1:[-13.83],suiteq2:[-13.83],cabines_1:[-13.86],cabines_2:[13.62]};
const JN_H=(()=>{const Q=PI/2;return{escadaria:[[38.6,30.35,8.75,[0,-1],PI],[38.6,30.35,-8.75,[0,1],PI]],palm:[[-62,27.2,-10.7,[0,-1],0],[-66.95,27.4,-5.99,[-1,0],0]],palmB:[[-62,27.2,10.75,[0,1],0],[-66.95,27.4,6.19,[-1,0],0]],
 camA1:[[56,27.2,9.6,[0,1],0]],camA3:[[43.9,27.2,9.6,[0,1],0]],copaL:[[-21,27.2,6.05,[0,1],0]],oficial:[[58.6,31.15,-7.4,[-1,0],-Q]]};})();
/* convés B: a altura vem das janelas do próprio casco (centro a 24,6 m), porque o pé-direito das salas é maior que o do modelo */
const JN_Y={cafe:24.6,suite:24.6,suiteq1:24.6,suiteq2:24.6,cabines_1:24.6};
const JN={g:new Map(),vid:null,n:0,off:0};
function jnVidro(){if(JN.vid)return JN.vid;const u=seaViewMat().uniforms;const m=JN.vid=new T.ShaderMaterial({uniforms:u,transparent:true,vertexShader:'varying vec3 vW;varying vec3 vN;void main(){vec4 w=modelMatrix*vec4(position,1.);vW=w.xyz;vN=normalize(mat3(modelMatrix)*normal);gl_Position=projectionMatrix*viewMatrix*w;}',
 fragmentShader:'uniform float nt;varying vec3 vW;varying vec3 vN;void main(){float g=pow(1.-abs(dot(normalize(vW-cameraPosition),vN)),3.);gl_FragColor=vec4(mix(vec3(1.),vec3(1.,.86,.62),nt),(g*.18+.03)*(1.-.35*nt));}'});m.name='vidro_vivo';return m;}
/* piso real do convés no modelo, a partir da cota de planta (mesma conta de mapaPos) */
const jnPiso=p=>p[1]+(mapaEnd(p[0])?2.75:p[1]>20?2:p[1]>17?1.5:0);
/* separa as janelas da sala por parede e calcula, para cada parede, onde a sala está no navio */
function jnMonta(id){let v=JN.g.get(id);if(v!==undefined)return v;const s=SETS[id],C=JN_C[id],H=JN_H[id];if(!C&&!H||!s||!s.g){if(s&&s.g)JN.g.set(id,null);return null;}const b=seaViewMat().uniforms,W=new Map(),M=[],a=new T.Vector3(),q=new T.Vector3(),n=new T.Vector3(),iv=new T.Matrix4(),m4=new T.Matrix4(),n3=new T.Matrix3();s.g.updateMatrixWorld(true);iv.copy(s.g.matrixWorld).invert();
 s.g.traverse(o=>{if(!o.isMesh||!o.material||!o.material.uniforms||o.material.uniforms!==b)return;const g=o.geometry,P=g.attributes.position,N=g.attributes.normal,I=g.index,c=I?I.count:P.count;if(!N)return;m4.multiplyMatrices(iv,o.matrixWorld);n3.getNormalMatrix(m4);g.computeBoundingBox();const fundo=g.boundingBox.max.y-g.boundingBox.min.y>3.5;M.push({o,m:o.material,fundo});
  for(let i=0;i<c;i+=3){n.fromBufferAttribute(N,I?I.getX(i):i).applyMatrix3(n3).normalize();if(Math.abs(n.y)>.7)continue;const k=Math.abs(n.x)>Math.abs(n.z)?(n.x>0?'-1,0':'1,0'):(n.z>0?'0,-1':'0,1');let w=W.get(k);if(!w)W.set(k,w={d:k.split(',').map(Number),L:[],p:[]});
   const T3=[0,1,2].map(j=>{a.fromBufferAttribute(P,I?I.getX(i+j):i+j).applyMatrix4(m4);return[a.x,a.y,a.z];});const pl=T3[0][0]*w.d[0]+T3[0][2]*w.d[1];if(!fundo)w.p.push(pl);w.L.push(...T3);}});
 const V=[];W.forEach(w=>{if(!w.p.length)return;const d=w.d,pl=Math.min(...w.p),L=w.L.filter(p=>p[0]*d[0]+p[2]*d[1]<pl+.6),f=i=>[Math.min(...L.map(p=>p[i])),Math.max(...L.map(p=>p[i]))],X=f(0),Y=f(1),Z=f(2),cx=(X[0]+X[1])/2,cy=(Y[0]+Y[1])/2,cz=(Z[0]+Z[1])/2,box=[];X.forEach(x=>Y.forEach(y=>Z.forEach(z=>box.push([x,y,z]))));
  let Mx=null,no=null,pt=null;if(H){const h=H.find(h=>h[3][0]===d[0]&&h[3][1]===d[1]);if(!h)return;Mx=new T.Matrix4().makeRotationY(h[4]);no=new T.Vector3(d[0],0,d[1]).applyMatrix4(Mx);const c=new T.Vector3(d[0]?pl*d[0]:cx,cy,d[1]?pl*d[1]:cz).applyMatrix4(Mx);pt=new T.Vector3(h[0],h[1],h[2]);Mx.setPosition(pt.x-no.x*.3-c.x,pt.y-c.y,pt.z-no.z*.3-c.z);}
  else{if(!d[1])return;const p=MAPA_POS[id]||MAPA_POS[classBase(id)],k=(MQ_Z[id]||[0,1])[1],sg=k*d[1],z=C.find(z=>Math.sign(z)===sg);if(z===undefined)return;Mx=new T.Matrix4().makeRotationY(k>0?0:PI);no=new T.Vector3(0,0,sg);Mx.setPosition(p[0],JN_Y[id]?JN_Y[id]-cy:jnPiso(p),z-sg*.12-sg*pl);pt=new T.Vector3(0,0,z+sg*.05);}
  V.push({id,d,box,pl,M:Mx,n:no,pt});});
 v={M,V};JN.g.set(id,v.V.length?v:null);return JN.g.get(id);}
/* vivo: vidro transparente sobre o navio desenhado por trás; senão, o céu e o mar calculados no vidro (vista de fora da sala e salas vistas de longe pela porta) */
function jnTroca(id,on){const v=JN.g.get(id);if(!v||v.on===on)return;v.on=on;v.M.forEach(q=>{const o=q.o;if(q.fundo){o.visible=!on;return;}/* a parede existe atrás da janela: o vidro entra primeiro só na profundidade e guarda o buraco por onde se vê o navio já desenhado; o reflexo vem depois, por cima */
 if(on){if(!JN.furo)JN.furo=new T.MeshBasicMaterial({colorWrite:false,side:DS});if(!q.v){q.v=new T.Mesh(o.geometry,jnVidro());q.v.renderOrder=1;q.v.raycast=()=>{};o.add(q.v);}q.r=o.renderOrder;o.renderOrder=-1000;o.material=JN.furo;q.v.visible=true;}else{o.material=q.m;o.renderOrder=q.r||0;if(q.v)q.v.visible=false;}});}
function jnVistas(id){if(JN.off){return[];}const v=jnMonta(id);if(!v)return[];jnTroca(id,true);const O=SETS[id].O,x=cam.position.x-O.x,z=cam.position.z-O.z,L=[];for(const w of v.V){if(x*w.d[0]+z*w.d[1]>w.pl-.02)continue;const r=ctTela(w.box,O);if(r)L.push({w,r,id});}return L;}
/* o navio por fora, com a luz de fora: prepara uma vez e desenha quantas paredes forem precisas */
function jnNavio(fn){const nf=S.nf||0,ch=scene.children,vis=ch.map(o=>o.visible),iv=items.map(it=>it.o.visible),cw=CMD.win?CMD.win.on.value:0,b2=RMB.b[2],b3=RMB.b[3],uc=seaMat.uniforms.uCam&&seaMat.uniforms.uCam.value.clone(),fg=scene.fog;
 try{ch.forEach(o=>{if(!o.isLight&&!o.target)o.visible=o===root||o===sea||o===sky||o===stars&&nf>.03;});setsG.visible=false;root.visible=sea.visible=sky.visible=true;items.forEach(it=>{it.o.visible=it.layer!=='zone'&&it.layer!=='flood'&&!it.inner;});
  hemi.color.copy(cHem);hemi.groundColor.setHex(0x2a3440);hemi.intensity=.95+(.3-.95)*nf;sun.intensity=1+(.14-1)*nf;fillL.intensity=.35+(.16-.35)*nf;RMB.b[2]=0;RMB.b[3]=0;if(CMD.win)CMD.win.on.value=0;root.updateMatrixWorld(true);COSTURA.nav=1;luzFix.cam=COSTURA.cam;return fn();}
 finally{COSTURA.nav=0;luzFix.cam=null;ch.forEach((o,k)=>o.visible=vis[k]);items.forEach((it,k)=>it.o.visible=iv[k]);RMB.b[2]=b2;RMB.b[3]=b3;if(CMD.win)CMD.win.on.value=cw;if(uc)seaMat.uniforms.uCam.value.copy(uc);scene.fog=fg;}}
const _jn={m:new T.Matrix4(),X:new T.Matrix4(),p:new T.Vector3(),pl:new T.Plane()};
function jnDesenha(j,O){const w=j.w;return jnNavio(()=>{const X=_jn.X.copy(root.matrixWorld).multiply(w.M).multiply(_jn.m.makeTranslation(-O.x,-O.y,-O.z));if(seaMat.uniforms.uCam)seaMat.uniforms.uCam.value.copy(_jn.p.copy(cam.position).applyMatrix4(X));_jn.pl.setFromNormalAndCoplanarPoint(w.n,w.pt).applyMatrix4(root.matrixWorld);JN.n++;return ctVista(X,j.r,_jn.pl);});}
