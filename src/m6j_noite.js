/* ================= NOITE A BORDO: JANELAS E VIGIAS ACESAS =================
   O modelo pinta com o mesmo cinza escuro os vidros, os visores dos guindastes, as bocas dos ventiladores e o anteparo da luz de navegação. Aqui cada peça solta da malha é
   medida uma vez, na carga: só as chapas planas do tamanho de um vidro viram janela. A luz é o brilho próprio do vidro (nenhuma luz a mais na cena) e um ponto difuso que
   mantém a janela visível de longe. A lista antiga de luzes era montada antes de vários materiais serem copiados, e as cópias ficavam apagadas; este módulo roda por último e
   prende o efeito também às cópias futuras.
   aLz: brilho, posição no vidro (u, v), sorteio (tom e momento de acender). */
const LVN=/^M_(hull[PS]_10|super_79|hdeck_14)(_corte)?$/;
function lvzHook(m){if(m.userData.lvz)return m;m.userData.lvz=1;const pv=m.onBeforeCompile,pk=m.customProgramCacheKey?m.customProgramCacheKey():'';
 m.onBeforeCompile=(s,r)=>{if(pv)pv.call(m,s,r);s.uniforms.uLzK=LVZ.k;s.uniforms.uLzR=LVZ.r;
  s.vertexShader='attribute vec4 aLz;varying vec4 vLz;\n'+s.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\nvLz=aLz;');
  s.fragmentShader='uniform float uLzK,uLzR;varying vec4 vLz;\n'+s.fragmentShader.replace('#include <emissivemap_fragment>','#include <emissivemap_fragment>\nif(vLz.x>.01&&uLzK>.001){vec2 lq=vLz.yz*2.-1.;float lo=vLz.x*smoothstep(vLz.w*.5,vLz.w*.5+.45,uLzK);vec3 lc=mix(vec3(1.,.50,.17),vec3(1.,.64,.29),vLz.w);lc*=mix(vec3(1.),vec3(1.,.5,.25),uLzR);totalEmissiveRadiance+=lc*lo*(1.08-.34*dot(lq,lq)+.16*lq.y);}');};
 m.customProgramCacheKey=()=>pk+'lvz';m.emissive.setRGB(0,0,0);m.emissiveIntensity=0;
 const cl=m.clone;m.clone=function(){const c=cl.call(this);c.userData=Object.assign({},c.userData);delete c.userData.lvz;c.onBeforeCompile=pv||c.onBeforeCompile;return lvzHook(c);};return m;}
function lvzPrep(){const dn=new Set(),P=[],inv=new T.Matrix4(),M=new T.Matrix4(),v=new T.Vector3(),a=new T.Vector3(),b=new T.Vector3(),c=new T.Vector3(),cel=new Map();root.updateMatrixWorld(true);inv.copy(root.matrixWorld).invert();
 meshes.forEach(m=>{const r=m.userData.real;if(!r||Array.isArray(r)||r.name!=='0134_DimGray')return;
  if(LVN.test(m.name||'')){const g=m.geometry;if(!dn.has(g)){dn.add(g);const p=g.attributes.position,n=p.count,ix=g.index?g.index.array:null,nt=(ix?ix.length:n)/3|0;M.multiplyMatrices(inv,m.matrixWorld);
   const X=new Float32Array(n*3);for(let i=0;i<n;i++){v.fromBufferAttribute(p,i).applyMatrix4(M);X[i*3]=v.x;X[i*3+1]=v.y;X[i*3+2]=v.z;}
   /* peças soltas: vértices na mesma posição (1 mm) contam como um só */
   const par=new Int32Array(n),H=new Map(),f=i=>{while(par[i]!==i)i=par[i]=par[par[i]];return i;};for(let i=0;i<n;i++){const q=((Math.round(X[i*3]*1000)+15e4)*6e4+Math.round(X[i*3+1]*1000)+1e3)*4e4+Math.round(X[i*3+2]*1000)+2e4;/* posição em milímetros num só número */const e=H.get(q);par[i]=e===undefined?(H.set(q,i),i):e;}
   const I=t=>ix?ix[t]:t;for(let t=0;t<nt;t++){const q=f(I(t*3)),r1=f(I(t*3+1)),r2=f(I(t*3+2));par[r1]=q;par[f(r2)]=q;}
   const C=new Map();for(let i=0;i<n;i++){const k=f(i);let o=C.get(k);if(!o)C.set(k,o={a:[1e9,1e9,1e9],b:[-1e9,-1e9,-1e9],s:0,n:null});for(let j=0;j<3;j++){const w=X[i*3+j];if(w<o.a[j])o.a[j]=w;if(w>o.b[j])o.b[j]=w;}}
   for(let t=0;t<nt;t++){const i=I(t*3),j=I(t*3+1),k=I(t*3+2),o=C.get(f(i));a.fromArray(X,i*3);b.fromArray(X,j*3).sub(a);c.fromArray(X,k*3).sub(a);b.cross(c);const s=b.length();if(s>o.s){o.s=s;o.n=b.clone().divideScalar(s);o.d=o.n.dot(a);}}
   for(let i=0;i<n;i++){const o=C.get(f(i));if(o.n){const e=Math.abs(o.n.x*X[i*3]+o.n.y*X[i*3+1]+o.n.z*X[i*3+2]-o.d);if(!(o.e>=e))o.e=e;}}
   C.forEach(o=>{const d=[0,1,2].map(j=>o.b[j]-o.a[j]),w=Math.max(d[0],d[2]),h=d[1],m0=[0,1,2].map(j=>(o.a[j]+o.b[j])/2);o.v=0;
    /* vidro: chapa plana, de 9 cm a 1,9 m. Fora: ventiladores (grades largas), cabines de guindaste, anteparo da luz de navegação */
    /* passeio do convés B: uma chapa comprida atrás dos vãos do costado */const lg=o.n&&w>8&&h<2&&h>1&&Math.abs(m0[2])>13&&Math.abs(m0[2])<14.05&&o.e<.4;
    if(lg){o.v=.8;o.r=.5;o.h=h;for(let x=o.a[0]+.8;x<o.b[0];x+=1.6)cel.set('L'+x+m0[2],{p:[x,m0[1],m0[2]],n:o.n.clone().multiplyScalar(Math.sign(o.n.z*m0[2])),k:1,s:.6,b:.7,r:.5});return;}
    if(!o.n||o.e>.09||Math.max(w,h)<.09||w>1.95||h>1.95||Math.hypot(w,h)<.13||Math.abs(m0[2])>14.05||Math.abs(o.n.y)>.8&&(m0[1]<30||Math.abs(m0[0]+61.59)<.4/* tampas dos dois respiros em cogumelo: são chapa, não vidro */))return;
    const sg=Math.sign(m0[2])||1,h0=Math.sin(Math.round(m0[0]/1.9)*12.9898+Math.round(m0[1]/2.7)*78.233+sg*37.7)*43758.5453,r0=h0-Math.floor(h0);
    /* passadiço às escuras: os oficiais precisavam enxergar o mar */const br=m0[0]>68.5&&m0[1]>30?.16:.62+.38*r0;o.v=br;o.r=r0;o.u=Math.max(w,h)>.42&&Math.min(Math.max(w,.01),h)>.42;o.w=w;o.h=h;
    const ck=Math.round(m0[0]/1.15)+'|'+Math.round(m0[1]/1.5)+'|'+Math.round(m0[2]/1.15);let q=cel.get(ck);if(!q)cel.set(ck,q={p:[0,0,0],n:o.n.clone(),k:0,s:0,b:br,r:r0});for(let j=0;j<3;j++)q.p[j]+=m0[j];q.k++;q.s+=Math.max(w,.05)*h;});
   const A=new Uint8Array(n*4);for(let i=0;i<n;i++){const o=C.get(f(i));if(!o.v)continue;const hz=o.b[0]-o.a[0]>o.b[2]-o.a[2]?0:2;A[i*4]=o.v*255;A[i*4+1]=o.u?(X[i*3+hz]-o.a[hz])/(o.b[hz]-o.a[hz]+1e-6)*255:128;A[i*4+2]=o.u?(X[i*3+1]-o.a[1])/(o.h+1e-6)*255:128;A[i*4+3]=o.r*255;}
   g.setAttribute('aLz',new T.BufferAttribute(A,4,true));}}
  lvzHook(r);});
 /* os vidros agora são daqui; o aço que o modelo chama de "material" (turcos, alavancas) nunca foi luz */
 for(let i=emMats.length-1;i>=0;i--){const m=emMats[i];if(m.userData.lvz||m.name==='material'){m.emissiveIntensity=0;emMats.splice(i,1);}}
 meshes.forEach(m=>{const r=m.userData.real;if(r&&!Array.isArray(r)&&r.name==='material'&&r.emissive)r.emissiveIntensity=0;});
 cel.forEach(q=>{if(q.k)P.push([q.p.map(e=>e/q.k),q.n,Math.min(1,Math.sqrt(q.s)*1.15)*q.b,q.r]);});
 const n=P.length,ps=new Float32Array(n*3),nr=new Float32Array(n*3),ab=new Float32Array(n*2);P.forEach((q,i)=>{for(let j=0;j<3;j++){const e=q[1].getComponent(j);nr[i*3+j]=e;ps[i*3+j]=q[0][j]+e*.14;}ab[i*2]=q[2];ab[i*2+1]=q[3];});
 const g=new T.BufferGeometry();g.setAttribute('position',new T.BufferAttribute(ps,3));g.setAttribute('nrm',new T.BufferAttribute(nr,3));g.setAttribute('ab',new T.BufferAttribute(ab,2));
 LVZ.g=new T.Points(g,new T.ShaderMaterial({uniforms:{k:LVZ.k,r:LVZ.r,h:LVZ.h},transparent:true,depthWrite:false,blending:T.AdditiveBlending,
  vertexShader:'attribute vec3 nrm;attribute vec2 ab;uniform float k,h;varying float vA,vR;void main(){vec4 w=modelMatrix*vec4(position,1.),q=viewMatrix*w;vec3 e=cameraPosition-w.xyz;float d=length(e),f=dot(normalize(mat3(modelMatrix)*nrm),e/d);gl_Position=projectionMatrix*q;float s=h*projectionMatrix[1][1]*1.5*(.45+.55*ab.x)/max(d,.1);gl_PointSize=clamp(s,2.2,h*.09);vA=ab.x*smoothstep(ab.y*.5,ab.y*.5+.45,k)*smoothstep(.02,.4,f)*mix(.2,.5,smoothstep(3.,10.,d)*0.+smoothstep(60.,220.,d))*smoothstep(1.5,9.,d);vR=ab.y;}',
  fragmentShader:'uniform float r;varying float vA,vR;void main(){float d=length(gl_PointCoord-.5)*2.;if(d>1.||vA<.004)discard;float a=pow(1.-d,2.2);vec3 c=mix(vec3(1.,.56,.2),vec3(1.,.68,.34),vR)*mix(vec3(1.),vec3(1.,.5,.25),r);gl_FragColor=vec4(c*a*vA,1.);}'}));
 LVZ.g.frustumCulled=false;LVZ.g.renderOrder=6;LVZ.g.userData.noPick=true;LVZ.g.visible=false;root.add(LVZ.g);}
/* passeio coberto do convés A: luminárias de teto a cada 6 m. Havia luz elétrica nos passeios; o modelo e a posição exata destas peças são reconstrução. O teto acompanha o tosamento
   do convés (medido no modelo). A poça de luz de cada lâmpada é calculada no próprio material das anteparas, do piso e das cadeiras: nenhuma luz a mais na cena */
const lvzTeto=x=>28.2+(x+24)*(x+24)*.000115;
function lvzPiso(m){if(m.userData.lvp)return;m.userData.lvp=1;const pv=m.onBeforeCompile,pk=m.customProgramCacheKey?m.customProgramCacheKey():'';
 m.onBeforeCompile=(s,r)=>{if(pv)pv.call(m,s,r);s.uniforms.uLzK=LVZ.k;s.uniforms.uLzI=LVZ.inv;s.uniforms.uLzR=LVZ.r;
  s.vertexShader='uniform mat4 uLzI;varying vec3 vLp;\n'+s.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\nvLp=(uLzI*modelMatrix*vec4(transformed,1.)).xyz;');
  s.fragmentShader='uniform float uLzK,uLzR;uniform mat4 uLzI;varying vec3 vLp;\n'+s.fragmentShader.replace('#include <aomap_fragment>',`#include <aomap_fragment>
if(uLzK>.003&&vLp.y>25.2&&vLp.y<29.36&&vLp.x>-68.&&vLp.x<75.&&abs(vLp.z)>6.4&&abs(vLp.z)<14.2){float lt=28.2+(vLp.x+24.)*(vLp.x+24.)*.000115;if(vLp.y<lt+.1){
 vec3 ln=normalize(mat3(uLzI)*(vec4(normal,0.)*viewMatrix).xyz);float ls=0.,l0=floor(vLp.x/6.+.5)*6.;for(int i=-1;i<2;i++){vec3 L=vec3(l0+float(i)*6.,lt-.16,sign(vLp.z)*10.7)-vLp;float d2=dot(L,L);ls+=(max(dot(ln,L)/sqrt(d2),0.)+.12)/(.55+d2);}
 reflectedLight.directDiffuse*=1.-.5*uLzK;reflectedLight.indirectDiffuse*=1.-.25*uLzK;
 reflectedLight.indirectDiffuse+=diffuseColor.rgb*mix(vec3(1.,.63,.31),vec3(1.,.3,.08),uLzR)*uLzK*(ls*1.25+.035);}}`);};
 m.customProgramCacheKey=()=>pk+'lvp';}
{const it=items.find(i=>i.id==='superestrutura');if(GL&&it){const nm=/^(edge_color215175120255|wood104|material_34|material_34_5|material_13|distortfin1|Wood_Cherry_Original_\d+|Color_00[123](_1)?)$/;meshes.forEach(m=>{const r=m.userData.real;if(m.userData.it===it&&r&&!Array.isArray(r)&&r.isMeshStandardMaterial&&nm.test(r.name||''))lvzPiso(r);});
 const b=fnMerge([[fnC(.12,.135,.03,22),0x9a7a44,0,-.015,0],[new T.TorusGeometry(.098,.011,8,28),0xb08d4a,0,-.036,0,PI/2],[npTube([[-.1,-.036,0],[-.085,-.085,0],[-.045,-.118,0],[0,-.126,0],[.045,-.118,0],[.085,-.085,0],[.1,-.036,0]],.0042,16,5),0xb08d4a],[npTube([[0,-.036,-.1],[0,-.085,-.085],[0,-.118,-.045],[0,-.126,0],[0,-.118,.045],[0,-.085,.085],[0,-.036,.1]],.0042,16,5),0xb08d4a]]),
  v=new T.LatheGeometry([[.09,-.03],[.086,-.062],[.066,-.094],[.034,-.112],[0,-.116]].map(q=>new T.Vector2(q[0],q[1])),22),mb=fnMat().clone(),mv=new T.MeshStandardMaterial({color:0xe6dcc4,emissive:0xffc070,emissiveIntensity:0,roughness:.4,side:DS});mb.clippingPlanes=mv.clippingPlanes=CLIP;
 const N=[];for(let x=-66;x<=72;x+=6)[-1,1].forEach(s=>N.push([x,s*10.7]));const g=G(),A=[mb,mv].map((mm,i)=>{const o=new T.InstancedMesh(i?v:b,mm,N.length);o.userData.noPick=true;g.add(o);return o;}),m4=new T.Matrix4(),iv=new T.Matrix4().copy(it.o.matrixWorld).invert().multiply(root.matrixWorld);
 N.forEach((q,i)=>{/* no meio do vão entre dois vaus (m6zk_passeio.js) */const x=71.8864-.9144*(Math.floor((71.8864-q[0])/.9144)+.5),y=lvzTeto(x);m4.makeTranslation(x,y-.03,q[1]).premultiply(iv);A.forEach(o=>o.setMatrixAt(i,m4));});g.traverse(o=>{o.frustumCulled=false;});it.o.add(g);LVZ.lp=g;LVZ.mv=mv;}}
/* k: 0 dia, 1 noite; red: últimos instantes da energia no naufrágio */
function lvzStep(k,red){LVZ.k.value=k;LVZ.r.value=red?1:0;LVZ.inv.value.copy(root.matrixWorld).invert();const w=S.tab==='sink'?Math.max(0,1-Math.max(0,sk.t-20)/60):1,nm=!S.bp&&!S.ghost&&S.mode!=='conveses';seaMat.uniforms.uLz.value=k*w;LVZ.h.value=R.domElement.height;if(LVZ.mv)LVZ.mv.emissiveIntensity=1.25*k;if(LVZ.lp)LVZ.lp.visible=nm&&!(S.tab==='sink'&&sk.t>=156);
 LVZ.g.visible=nm&&k>.01&&!S.cut&&S.ex<.01&&S.exT===0&&!S.visit&&!(S.tab==='sink'&&sk.t>=SPL);}
lvzPrep();
/* salas: à noite as cúpulas e tulipas acesas ganham brilho (de dia a claridade de fora as apaga um pouco). Só entram os materiais que já são luz, uma vez por sala */
const LVS={};function lvzSala(nf){const v=S.visit;if(!v)return;const s=SETS[v];if(!s||!s.g)return;let L=LVS[v];if(!L||L.n!==s.g.children.length){L=LVS[v]={n:s.g.children.length,m:[]};s.g.traverse(o=>{if(!o.isMesh)return;/* forros e paredes claras têm brilho próprio, mas não são lâmpada */const g=o.geometry;if(!g.boundingBox)g.computeBoundingBox();const b=g.boundingBox;if(!o.isInstancedMesh&&Math.max((b.max.x-b.min.x)*o.scale.x,(b.max.y-b.min.y)*o.scale.y,(b.max.z-b.min.z)*o.scale.z)>1.7)return;(Array.isArray(o.material)?o.material:[o.material]).forEach(m=>{if(!m||!m.emissive||m.emissiveMap||m.userData.lz||m.userData.fogo)return;if(m.userData.lvB===undefined){const e=m.emissive;if(e.r<e.b*1.15||e.r*m.emissiveIntensity<.3||e.g<.25||m.emissiveIntensity>1.4)return;m.userData.lvB=m.emissiveIntensity;}if(L.m.indexOf(m)<0)L.m.push(m);});});L.k=-1;}
 if(L.k===nf)return;L.k=nf;L.m.forEach(m=>{m.emissiveIntensity=m.userData.lvB*(1+.7*nf);});}
