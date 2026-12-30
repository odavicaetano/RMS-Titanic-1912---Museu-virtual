/* ================= PINTURA BRANCA E EQUIPAMENTOS =================
   Superestrutura: chapa de aço leve, pintada a pincel de branco. A marcação é discreta e reage à luz do sol, em vez de ser desenhada: juntas verticais desencontradas de uma
   fileira para outra e sempre no meio do pano cheio ENTRE as janelas, juntas horizontais entre as fileiras (acompanham o tosamento), leve ondulação da chapa entre os reforços,
   rebites que só surgem a poucos metros e um grão de tinta. Nada disso entra no costado preto. O sistema (chapas sobrepostas, topos desencontrados, superestrutura mais leve que o
   casco) é documentado; o lugar exato de cada junta é reconstrução. */
const PT={st:{}};
/* geometria em coordenadas do navio → peça presa ao mesmo grupo da peça de referência; longe: distância em metros a partir da qual não é desenhada */
function ptSolto(b,mt,nome,ref,longe){const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(b.P,3));g.setAttribute('normal',new T.Float32BufferAttribute(b.N,3));if(b.S)g.setAttribute('aBs',new T.Float32BufferAttribute(b.S,3));if(b.C)g.setAttribute('color',new T.Float32BufferAttribute(b.C,3));g.setIndex(b.I);g.applyMatrix4(new T.Matrix4().copy(ref.parent.matrixWorld).invert().multiply(root.matrixWorld));{const q=g.attributes.aBs;if(q)q.applyMatrix4(new T.Matrix4().copy(ref.parent.matrixWorld).invert().multiply(root.matrixWorld));}g.normalizeNormals();g.computeBoundingSphere();
 const o=new T.Mesh(g,mt);o.name=nome;o.userData=Object.assign({},ref.userData,{edge:null,real:mt,noEdge:true,longe});o.castShadow=false;o.receiveShadow=true;ref.parent.add(o);o.updateMatrixWorld(true);meshes.push(o);const id=o.userData.pid;if(id&&byPart[id])byPart[id].push(o);return o;}
const PT_RE=/^M_(super_76|hull[PS]_7|hdeck_11)(_corte)?(_liso)?$/;
/* o modelo guardava metade dos triângulos de várias caixas de ventilação dentro da malha da chaminé: cada chapa curva ficava partida em duas peças e, no naufrágio, metade ia embora com a
   chaminé. Voltam à superestrutura os triângulos cujos três vértices já são dela */
function ptDevolve(){const Q_=[],V_=new Map(),k0=(x,y,z)=>Math.round(x*100)+','+Math.round(y*100)+','+Math.round(z*100),k=(x,y,z)=>{const q=k0(x,y,z),v=V_.get(q);return v===undefined?q:v;},/* vértices a menos de 4 mm contam como o mesmo, mesmo em casas vizinhas do arredondamento */poeV=(x,y,z)=>{const K=[];for(let i=0;i<8;i++)K.push(k0(x+(i&1?.004:-.004),y+(i&2?.004:-.004),z+(i&4?.004:-.004)));let v;K.forEach(q=>{if(v===undefined)v=V_.get(q);});if(v===undefined)v=K[0];K.forEach(q=>{if(!V_.has(q))V_.set(q,v);});},F=[],mn=o=>((o.userData.real||o.material).name)||'';let ref=null,n=0;root.traverse(o=>{if(!o.isMesh||o.isInstancedMesh||!o.geometry.attributes.position)return;if(/^M_fun\d/.test(o.name))F.push(o);});if(!F.length)return 0;const cx=F.map(o=>{const b=new T.Box3().setFromObject(o).applyMatrix4(new T.Matrix4().copy(root.matrixWorld).invert());return b;});
 root.traverse(o=>{if(!o.isMesh||o.isInstancedMesh||!/^M_super_\d/.test(o.name)||!/edge_color215175120255/.test(mn(o)))return;if(!ref||o.name==='M_super_76')ref=o;const a=rootPos(o);for(let i=0;i<a.length;i+=3){let d=false;for(const b of cx)if(a[i]>b.min.x-.1&&a[i]<b.max.x+.1&&a[i+1]>b.min.y-.1&&a[i+1]<b.max.y+.1){d=true;break;}if(d)poeV(a[i],a[i+1],a[i+2]);}});if(!ref)return 0;
 const pega=(o,min)=>{const q=splitMesh(o,(P,st)=>{let c=0;for(let e=0;e<st;e++)if(V_.has(k0(P[e].x,P[e].y,P[e].z)))c++;return c>=min;},ref.parent);if(!q)return null;_CI.delete(o);n+=q.geometry.index.count/3;q.name=ref.name;Q_.push(q);q.material=ref.material;q.userData=Object.assign({},ref.userData,{edge:null});if(meshes.indexOf(q)<0)meshes.push(q);const id=q.userData.pid;if(id&&byPart[id]&&byPart[id].indexOf(q)<0)byPart[id].push(q);return q;};
 /* primeiro os que têm os três cantos na superestrutura; depois os que continuam a mesma chapa a partir deles */
 F.forEach(o=>{if(mn(o)!==mn(ref))return;if(!pega(o,3))return;for(let r=0;r<6;r++){const q=pega(o,2);if(!q)break;const a=rootPos(q);for(let i=0;i<a.length;i+=3)poeV(a[i],a[i+1],a[i+2]);}});
 /* normais contínuas em toda a chapa curva, dos dois lados da antiga divisa: cada triângulo com os seus vértices, porque frente e avesso dividiam os mesmos */
 if(Q_.length){const S_=new Set(),A_=new Map(),E_=Q_.slice(),faces=(o,f)=>{const a=rootPos(o),ix=o.geometry.index?o.geometry.index.array:null,c=ix?ix.length:a.length/3;for(let t=0;t<c;t+=3){const p=[0,1,2].map(e=>{const j=(ix?ix[t+e]:t+e)*3;return[a[j],a[j+1],a[j+2]];}),u=[0,1,2].map(j=>p[1][j]-p[0][j]),v=[0,1,2].map(j=>p[2][j]-p[0][j]),m=[u[1]*v[2]-u[2]*v[1],u[2]*v[0]-u[0]*v[2],u[0]*v[1]-u[1]*v[0]],l=Math.hypot(...m)||1e-9;f(t,p.map(q=>k(...q)),m.map(z=>z/l),l);}};
  Q_.forEach(o=>faces(o,(t,K)=>K.forEach(z=>S_.add(z))));const T_=[];root.traverse(o=>{if(o.isMesh&&!o.isInstancedMesh&&o.name===ref.name&&Q_.indexOf(o)<0&&mn(o)===mn(ref))T_.push(o);});for(let r=0;r<3;r++)T_.forEach(o=>{const q=splitMesh(o,(P,st)=>{let c=0;for(let e=0;e<st;e++)if(S_.has(k(P[e].x,P[e].y,P[e].z)))c++;return c>1;},o.parent);if(q){_CI.delete(o);q.name=ref.name;q.material=o.material;E_.push(q);if(r<2)faces(q,(t,K)=>K.forEach(z=>S_.add(z)));}});
  E_.forEach(o=>faces(o,(t,K,m,l)=>K.forEach(z=>{const q=A_.get(z);if(q)q.push([m,l]);else A_.set(z,[[m,l]]);})));const w=new T.Vector3(),hv=new T.Vector3();
  E_.forEach(o=>{const g=o.geometry,ix=g.index,z=new T.BufferGeometry(),c=ix.count,N=new Float32Array(c*3);Object.keys(g.attributes).forEach(nm=>{if(nm==='normal')return;const at=g.attributes[nm],b=at.array,sz=at.itemSize,r=new b.constructor(c*sz);for(let i=0;i<c;i++){const j=ix.getX(i);for(let e=0;e<sz;e++)r[i*sz+e]=b[j*sz+e];}z.setAttribute(nm,new T.BufferAttribute(r,sz,at.normalized));});
   const Mn=new T.Matrix3().getNormalMatrix(new T.Matrix4().copy(root.matrixWorld).invert().multiply(o.matrixWorld).invert());faces(o,(t,K,m)=>{for(let e=0;e<3;e++){w.set(0,0,0);A_.get(K[e]).forEach(([h,l])=>{const d=h[0]*m[0]+h[1]*m[1]+h[2]*m[2];if(Math.abs(d)>.8)w.addScaledVector(hv.set(h[0],h[1],h[2]),Math.sign(d)*l);});w.applyMatrix3(Mn).normalize().toArray(N,(t+e)*3);}});
   z.setAttribute('normal',new T.BufferAttribute(N,3));z.setIndex([...Array(c).keys()]);z.computeBoundingSphere();z.computeBoundingBox();o.geometry=z;_CI.delete(o);});}
 return n;}
function ptBrancas(){const L=[];root.traverse(o=>{if(o.isMesh&&!o.isInstancedMesh&&PT_RE.test(o.name)&&o.geometry.index!==undefined&&o.userData.real&&!Array.isArray(o.userData.real)&&o.userData.real.isMeshStandardMaterial&&!o.userData.real.map)L.push(o);});return L;}
/* juntas verticais: varre as chapas de fora na altura das janelas de cada fileira e marca o meio dos panos cheios, a cada 5 a 6 m */
function ptJuntas(L){const NX=1024,X0=-132,DX=268/NX,ALT=[1.02,3.78,6.6],D=new Float32Array(NX*2*4).fill(-999),info=[];
 const cob=ALT.map(()=>[new Uint8Array(2700),new Uint8Array(2700)]);
 L.forEach(o=>{if(!/^M_(super_76|hull)/.test(o.name))return;const a=rootPos(o),ix=o.geometry.index?o.geometry.index.array:null,n=ix?ix.length:a.length/3;for(let t=0;t<n;t+=3){const q=[0,1,2].map(e=>(ix?ix[t+e]:t+e)*3),z=a[q[0]+2];if(Math.abs(z)<11||Math.sign(a[q[1]+2])!==Math.sign(z))continue;
   const h=q.map(k=>a[k+1]-ptTosa(a[k])),u=[a[q[1]]-a[q[0]],a[q[1]+1]-a[q[0]+1]],v=[a[q[2]]-a[q[0]],a[q[2]+1]-a[q[0]+1]];if(Math.abs(u[0]*v[1]-u[1]*v[0])<1e-6)continue;
   for(let r=0;r<3;r++){const H=ALT[r],xs=[];for(let e=0;e<3;e++){const f=(e+1)%3;if((h[e]<H)!==(h[f]<H)){const k=(H-h[e])/(h[f]-h[e]);xs.push(a[q[e]]+(a[q[f]]-a[q[e]])*k);}}if(xs.length===2){const c=cob[r][z>0?1:0],i0=Math.max(0,Math.ceil((Math.min(...xs)+135)*10)),i1=Math.min(2699,Math.floor((Math.max(...xs)+135)*10));for(let i=i0;i<=i1;i++)c[i]=1;}}}});
 for(let r=0;r<3;r++)for(let s=0;s<2;s++){const c=cob[r][s],P=[];let i=0;while(i<2700){if(!c[i]){i++;continue;}let j=i;while(j<2700&&c[j])j++;const a=i/10-135,b=j/10-135;if(b-a>=.55){if(b-a<7)P.push((a+b)/2);else for(let k=0,m=Math.round((b-a)/5.6);k<m;k++)P.push(a+(k+.5)*(b-a)/m);}i=j;}
   const J=[];let u=-999;P.forEach((x,k)=>{if(x-u>=(r===1?5:5.4)+(r%2?.6:0)){J.push(x);u=x;}});info.push(J.length);let k=0;for(let q=0;q<NX;q++){const x=X0+(q+.5)*DX;while(k<J.length-1&&Math.abs(J[k+1]-x)<Math.abs(J[k]-x))k++;if(J.length)D[(s*NX+q)*4+r]=J[k];}}
 const t=new T.DataTexture(D,NX,2,T.RGBAFormat,T.FloatType);t.minFilter=t.magFilter=T.NearestFilter;t.generateMipmaps=false;t.needsUpdate=true;PT.st.juntas=info;return t;}
/* material: o mesmo de antes, com a marcação somada ao shader que já houver */
function ptMat(o,tx,Ri,usos){let old=o.userData.real;const mesmo=o.material===old;
 if(usos.get(old)>1){const n=old.clone(),q=old.onBeforeCompile,k=Object.prototype.hasOwnProperty.call(old,'customProgramCacheKey')?old.customProgramCacheKey():null;n.onBeforeCompile=q;if(k!==null)n.customProgramCacheKey=()=>k;n.clippingPlanes=old.clippingPlanes;usos.set(old,usos.get(old)-1);o.userData.real=n;if(mesmo)o.material=n;old=n;}
 const pv=old.onBeforeCompile,pk=old.customProgramCacheKey?old.customProgramCacheKey():'',M=new T.Matrix4().multiplyMatrices(Ri,o.matrixWorld),
  U={uPtM:{value:M},uPtN:{value:new T.Matrix3().getNormalMatrix(M)},uPtO:{value:new T.Matrix3().getNormalMatrix(new T.Matrix4().copy(M).invert())},uPtJ:{value:tx}};
 old.extensions=Object.assign({},old.extensions,{derivatives:true});old.userData.pt=1;old.roughness=.52;
 old.onBeforeCompile=function(sh,r){if(pv)pv.call(this,sh,r);Object.assign(sh.uniforms,U);
  sh.vertexShader='attribute float aPt;uniform mat4 uPtM;uniform mat3 uPtN;varying vec3 vPt,vPn;varying float vPq;\n'+sh.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\nvPt=(uPtM*vec4(transformed,1.)).xyz;vPn=uPtN*objectNormal;vPq=aPt;');
  sh.fragmentShader=`uniform sampler2D uPtJ;uniform mat3 uPtO;uniform mat3 normalMatrix;varying vec3 vPt,vPn;varying float vPq;vec3 ptG=vec3(0.);float ptR=0.;
float ptH(vec2 p){vec3 a=fract(vec3(p.xyx)*.1031);a+=dot(a,a.yzx+33.33);return fract((a.x+a.y)*a.z);}
float ptV(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(ptH(i),ptH(i+vec2(1,0)),f.x),mix(ptH(i+vec2(0,1)),ptH(i+vec2(1,1)),f.x),f.y);}
/* sobreposição de chapas: d distância à junta, p tamanho do pixel. x: sombra do ressalto; y: inclinação da borda */
vec2 ptS(float d,float p){float w=.018,c=w/(w+p*.6);return vec2((1.-smoothstep(w*.5,w+p*1.2,abs(d)))*c,(1.-smoothstep(.0,.045+p,abs(d-.02)))*c);}
/* fileira de rebites a uma distância q da junta, passo de 10 cm */
vec3 ptB(float along,float d,float q,float p){vec2 e=vec2((fract(along/.1)-.5)*.1,d-q);float r=length(e),k=(1.-smoothstep(.011,.0145,r))*(1.-smoothstep(.004,.012,p));return vec3(e/.0145*k,k);}
`+sh.fragmentShader.replace('#include <color_fragment>',`#include <color_fragment>
{vec3 n=normalize(vPn);float x=vPt.x,xc=x*.01,ys=(((${PT_C[0]}*xc+${PT_C[1]})*xc+${PT_C[2]})*xc+${PT_C[3]})*xc+${PT_C[4]},h=vPt.y-ys,vert=1.-smoothstep(.25,.5,abs(n.y));
 bool lat=abs(n.z)>=abs(n.x);float t=lat?x:vPt.z,px=max(max(fwidth(vPt.x),fwidth(vPt.y)),fwidth(vPt.z));vec3 T_=lat?normalize(vec3(n.z,0.,-n.x)*sign(n.z)):normalize(vec3(-n.z,0.,n.x)*sign(n.x));
 float gr=ptV(vec2(t*9.,vPt.y*2.2+vPt.z*3.))-.5,mo=ptV(vec2(t*.33+vPt.z*.2,vPt.y*.55))-.5,gf=1.-smoothstep(.03,.12,px);float k=1.+gr*.016*gf+mo*.02;
 if(vPq>.5&&vert>.01){
  float r=h<2.45?0.:h<5.15?1.:2.,cx;bool fora=lat&&abs(vPt.z)>11.&&h<8.05;
  if(fora){vec4 J=texture2D(uPtJ,vec2((x+132.)/268.,vPt.z>0.?.75:.25));cx=r<.5?J.x:r<1.5?J.y:J.z;}else{float ps=lat?3.66:3.05;cx=(floor(t/ps+.5*mod(r,2.))+.5-.5*mod(r,2.))*ps;}
  float dx=t-cx,dh=fora||!lat?(abs(h-2.45)<abs(h-5.15)?h-2.45:h-5.15):9.;
  vec2 a=ptS(dx,px),b=ptS(dh,px);float f=1.-smoothstep(.10,.34,px);
  vec3 r1=ptB(vPt.y,dx,.05,px)+ptB(vPt.y,dx,-.05,px),r2=ptB(t,dh,.045,px)+ptB(t,dh,-.045,px);
  /* ondulação da chapa entre os reforços, de 0,91 em 0,91 m */
  float on=cos(t*6.9046)*.012*(1.-smoothstep(.08,.3,px))*(.6+.8*ptV(vec2(t*.5,vPt.y*.6)));
  float id=ptH(vec2(floor(cx*3.),r+floor(vPt.z*.02)*7.))-.5;
  /* véu quase invisível de maresia e fuligem, que escorre abaixo da junta */
  float es=(ptV(vec2(t*3.1,vPt.y*.22))-.5)*smoothstep(-1.1,-.05,dh)*step(dh,0.);
  k+=(id*.022-(a.x*.15+b.x*.17)*f-es*.03)*vert;
  ptG+=(T_*(a.y*.16*f+on)+vec3(0.,1.,0.)*b.y*-.20*f+T_*(r1.y+r2.x)*.55+vec3(0.,1.,0.)*(r1.x+r2.y)*.55)*vert;ptR+=(id*.05+(a.x+b.x)*.08*f)*vert;}
 diffuseColor.rgb*=k*vec3(.90,.893,.875);ptR+=gr*.10*gf+mo*.05;}`).replace('#include <roughnessmap_fragment>','#include <roughnessmap_fragment>\nroughnessFactor=clamp(roughnessFactor+ptR,.3,1.);')
   .replace('#include <normal_fragment_maps>','#include <normal_fragment_maps>\nnormal=normalize(normal+normalize(normalMatrix*(uPtO*vec3(1.,0.,0.)))*ptG.x+normalize(normalMatrix*(uPtO*vec3(0.,1.,0.)))*ptG.y+normalize(normalMatrix*(uPtO*vec3(0.,0.,1.)))*ptG.z);');};
 old.customProgramCacheKey=()=>pk+'|pintura249';old.needsUpdate=true;}
/* parede ou equipamento? decide-se pela peça inteira */
function ptAtr(o){const g=o.geometry;if(g.attributes.aPt)return;const I=compInfo(o),A=new Float32Array(g.attributes.position.count),ix=g.index?g.index.array:null,s=new T.Vector3(),w=I.C.map(c=>{c.b.getSize(s);return /_liso$/.test(o.name)||Math.max(s.x,s.z)>6.5&&c.n>1?1:0;});for(let t=0;t<I.tc.length;t++)if(w[I.tc[t]])for(let e=0;e<3;e++)A[ix?ix[t*3+e]:t*3+e]=1;g.setAttribute('aPt',new T.BufferAttribute(A,1));}

/* ---- equipamentos ----
   Ventiladores Sirocco, troncos de ventilação, tanques, colunas dos guindastes, tampas e caixas eram volumes lisos. As quinas vivas de cada peça são achadas na própria malha e
   recebem o que uma caixa de chapa rebitada tem: a cantoneira (uma tira fina em relevo dos dois lados da quina) e a sua fila de rebites. As faces verticais largas e livres ganham uma
   portinhola de inspeção com dobradiças e dois trincos. As peças originais não mudam de forma, lugar ou cor. */
function ptEquip(L){const B=new Map(),st={pecas:0,rebites:0,portas:0},s=new T.Vector3(),caixas=[];
 L.forEach(o=>compInfo(o).C.forEach(c=>caixas.push(c.b)));
 /* faces das outras peças da malha que encostam numa caixa: a mesma chapa pode estar dividida entre duas peças */
 const MF=new Map(),vizinhas=(cb,fora)=>{const R_=cb.clone().expandByScalar(.02),K=[];L.forEach(o=>{const I=compInfo(o),q=[];I.C.forEach((c,i)=>{if(c.b!==fora&&c.b.intersectsBox(R_))q.push(i);});if(!q.length)return;let m=MF.get(o);if(!m){m={a:rootPos(o),ix:o.geometry.index?o.geometry.index.array:null,by:new Map()};for(let t=0;t<I.tc.length;t++){const l=m.by.get(I.tc[t]);if(l)l.push(t);else m.by.set(I.tc[t],[t]);}MF.set(o,m);}
  q.forEach(i=>(m.by.get(i)||[]).forEach(t=>{const p=[0,1,2].map(e=>{const j=(m.ix?m.ix[t*3+e]:t*3+e)*3;return[m.a[j],m.a[j+1],m.a[j+2]];});for(let j=0;j<3;j++){const k=['x','y','z'][j];if(Math.min(p[0][j],p[1][j],p[2][j])>R_.max[k]||Math.max(p[0][j],p[1][j],p[2][j])<R_.min[k])return;}const u=[0,1,2].map(j=>p[1][j]-p[0][j]),v=[0,1,2].map(j=>p[2][j]-p[0][j]),n=[u[1]*v[2]-u[2]*v[1],u[2]*v[0]-u[0]*v[2],u[0]*v[1]-u[1]*v[0]],l=Math.hypot(...n);if(l<2e-5)return;K.push({p,n:n.map(k=>k/l)});}));});return K;};
 L.forEach(o=>{if(/^M_hull/.test(o.name))return;const I=compInfo(o),a=rootPos(o),ix=o.geometry.index?o.geometry.index.array:null,C=new Map();
  I.C.forEach((c,i)=>{c.b.getSize(s);const m=c.b.getCenter(new T.Vector3()),mn=Math.min(s.x,s.z);if(c.n<8||c.n>1000||mn<.3||s.y<.34||Math.max(s.x,s.z)>6.5||s.y>7||mn*s.y<.3)return;if(Math.abs(m.z)>11.1&&m.x<72&&m.x>-68&&m.y>27.5)return;/* turcos e picadeiros dos botes */if(Math.abs(m.z)>12.2&&(Math.max(s.x,s.z)<.62&&s.y>.8||m.x>70.5&&m.x<77&&m.y>24&&m.y<27.4))return;/* pilares dos passeios: lisos e pintados, como na fotografia do convés A, sem cantoneiras rebitadas */C.set(i,[]);});
  if(!C.size)return;for(let t=0;t<I.tc.length;t++){const l=C.get(I.tc[t]);if(l)l.push(t);}
  C.forEach((ts,ci)=>{const vk=new Map(),V=[],id=k=>{const q=Math.round(a[k*3]*250)+','+Math.round(a[k*3+1]*250)+','+Math.round(a[k*3+2]*250);let v=vk.get(q);if(v===undefined){v=V.length;vk.set(q,v);V.push([a[k*3],a[k*3+1],a[k*3+2]]);}return v;},cb=I.C[ci].b,cc=cb.getCenter(new T.Vector3());
   /* faces, uma por posição (o avesso repete a frente): fica a que olha para fora do centro da peça */
   const F=new Map();ts.forEach(t=>{const q=[0,1,2].map(e=>id(ix?ix[t*3+e]:t*3+e)),p=q.map(i=>V[i]),u=[0,1,2].map(j=>p[1][j]-p[0][j]),v=[0,1,2].map(j=>p[2][j]-p[0][j]),n=[u[1]*v[2]-u[2]*v[1],u[2]*v[0]-u[0]*v[2],u[0]*v[1]-u[1]*v[0]],l=Math.hypot(...n);if(l<2e-5)return;n[0]/=l;n[1]/=l;n[2]/=l;const ce=[0,1,2].map(j=>(p[0][j]+p[1][j]+p[2][j])/3),f={q,p,n,A:l/2,ce},k=q.slice().sort((x,y)=>x-y).join(),g=F.get(k);
     if(!g)F.set(k,f);else{const d=h=>(h.ce[0]-cc.x)*h.n[0]+(h.ce[1]-cc.y)*h.n[1]+(h.ce[2]-cc.z)*h.n[2];if(d(f)>d(g))F.set(k,f);}});
   const E=new Map();F.forEach(f=>{for(let e=0;e<3;e++){const x=f.q[e],y=f.q[(e+1)%3],k=x<y?x+'_'+y:y+'_'+x;(E.get(k)||E.set(k,[]).get(k)).push([f,e]);}});
   /* o ponto cai sobre a chapa? */
   const Fs=[...F.values()],dentro=(p,n,mc=.94,mh=.03,Q=Fs)=>Q.some(f=>{const c=f.n[0]*n[0]+f.n[1]*n[1]+f.n[2]*n[2];if((mc<.9?Math.abs(c):c)<mc)return false;const d=(p[0]-f.p[0][0])*f.n[0]+(p[1]-f.p[0][1])*f.n[1]+(p[2]-f.p[0][2])*f.n[2];if(Math.abs(d)>mh)return false;for(let e=0;e<3;e++){const A=f.p[e],D=f.p[(e+1)%3],ux=D[0]-A[0],uy=D[1]-A[1],uz=D[2]-A[2],vx=p[0]-A[0],vy=p[1]-A[1],vz=p[2]-A[2];if((uy*vz-uz*vy)*f.n[0]+(uz*vx-ux*vz)*f.n[1]+(ux*vy-uy*vx)*f.n[2]<-1e-4)return false;}return true;});
   const kb=o.parent.uuid+Math.floor((cc.x+140)/24);let b=B.get(kb);if(!b)B.set(kb,b={P:[],N:[],I:[],C:[],S:[],R:{P:[],N:[],I:[],S:[]},o});let fez=false;
   const quad=(p,n,k=1)=>{const i=b.P.length/3;p.forEach(q=>{b.P.push(...q);b.N.push(...n);b.C.push(k,k,k);b.S.push(q[0]-n[0]*.03,q[1]-n[1]*.03,q[2]-n[2]*.03);});b.I.push(i,i+1,i+2,i,i+2,i+3);},mais=(p,...r)=>{const q=p.slice();for(let i=0;i<r.length;i+=2)for(let j=0;j<3;j++)q[j]+=r[i][j]*r[i+1];return q;};
   /* cabeça de rebite: calota baixa de seis lados */
   const reb=(p,n,u,v,r)=>{const R=b.R,i=R.P.length/3,bs=mais(p,n,-.03);for(let e=0;e<7;e++)R.S.push(...bs);R.P.push(...mais(p,n,r*.62));R.N.push(...n);for(let e=0;e<6;e++){const c=Math.cos(e*PI/3),w=Math.sin(e*PI/3),d=[0,1,2].map(j=>u[j]*c+v[j]*w);R.P.push(...mais(p,d,r));R.N.push(d[0]*.85+n[0]*.5,d[1]*.85+n[1]*.5,d[2]*.85+n[2]*.5);R.I.push(i,i+1+e,i+1+(e+1)%6);}st.rebites++;};
   let Vz=null;const vivas=[];E.forEach(l=>{if(l.length>2)return;const [f,e]=l[0],g=l[1]&&l[1][0];if(g&&Math.abs(f.n[0]*g.n[0]+f.n[1]*g.n[1]+f.n[2]*g.n[2])>.82)return;
    /* emenda em T da malha: a chapa continua do outro lado, só que com outros vértices. Não é quina de verdade e não leva cantoneira */
    if(!g){const A=f.p[e],D=f.p[(e+1)%3],L_=Math.hypot(D[0]-A[0],D[1]-A[1],D[2]-A[2])||1,u=[0,1,2].map(j=>(D[j]-A[j])/L_),v=[f.n[1]*u[2]-f.n[2]*u[1],f.n[2]*u[0]-f.n[0]*u[2],f.n[0]*u[1]-f.n[1]*u[0]];let c=0;[.2,.5,.8].forEach(k=>{if(dentro([0,1,2].map(j=>A[j]+(D[j]-A[j])*k-v[j]*.012),f.n,.74,.035,Vz||(Vz=Fs.concat(vizinhas(cb,cb)))))c++;});if(c>1)return;}
    l.forEach(([h,k])=>vivas.push([h,h.p[k],h.p[(k+1)%3]]));});
   if(vivas.length>420)return;
   vivas.forEach(([f,A,D])=>{const L_=Math.hypot(D[0]-A[0],D[1]-A[1],D[2]-A[2]);if(L_<.05)return;const u=[0,1,2].map(j=>(D[j]-A[j])/L_),n=f.n,v=[n[1]*u[2]-n[2]*u[1],n[2]*u[0]-n[0]*u[2],n[0]*u[1]-n[1]*u[0]];if(A[1]<cb.min.y+.02&&D[1]<cb.min.y+.02&&n[1]<-.5)return;/* peças do teto da casa do comando: a base do modelo desce um pouco abaixo da chapa do teto. A cantoneira e os rebites só existem do teto para cima, senão ficam soltos dentro das salas */if(cb.min.y>31&&A[1]<32.1&&D[1]<32.1&&cb.min.x>41&&cb.max.x<69.2&&Math.abs(cc.z)<7.2)return;
     const W=.07,H=.007,M_=[0,1,2].map(j=>(A[j]+D[j])/2);if(!dentro(mais(M_,v,W+.05),n))return;fez=true;
     const a0=mais(A,n,H),d0=mais(D,n,H),d1=mais(D,v,W,n,H),a1=mais(A,v,W,n,H);quad([a0,d0,d1,a1],n);quad([a1,d1,mais(D,v,W+.016,n,.002),mais(A,v,W+.016,n,.002)],n,.6);
     const ps=.15,c=Math.max(L_<.1?0:1,Math.round(L_/ps));for(let i=0;i<c;i++){const k=(i+.5)*L_/c;reb(mais(A,u,k,v,W*.55,n,H),n,u,v,.0135);}});
   /* portinhola de inspeção: na maior face vertical plana, se couber e não houver nada na frente */
   {const G=new Map();Fs.forEach(f=>{if(Math.abs(f.n[1])>.05)return;const d=f.n[0]*f.p[0][0]+f.n[2]*f.p[0][2],k=Math.round(f.n[0]*20)+','+Math.round(f.n[2]*20)+','+Math.round(d*20),g=G.get(k)||G.set(k,{n:f.n,A:0,y0:9e9,y1:-9e9,f:[]}).get(k);g.A+=f.A;g.f.push(f);f.p.forEach(p=>{g.y0=Math.min(g.y0,p[1]);g.y1=Math.max(g.y1,p[1]);});});
    const g=[...G.values()].sort((x,y)=>y.A-x.A)[0];if(g&&g.A>1.15&&g.y1-g.y0>1.05){const n=g.n,u=[n[2],0,-n[0]],y=[0,1,0],w=.24,h=.34;let t0=9e9,t1=-9e9;g.f.forEach(f=>f.p.forEach(p=>{const t=p[0]*u[0]+p[2]*u[2];t0=Math.min(t0,t);t1=Math.max(t1,t);}));const d=n[0]*g.f[0].p[0][0]+n[2]*g.f[0].p[0][2],tm=(t0+t1)/2,ym=Math.min(g.y0+.95,(g.y0+g.y1)/2),c=[n[0]*d+u[0]*tm,ym,n[2]*d+u[2]*tm],
      cabe=[[-1,-1],[1,-1],[1,1],[-1,1],[0,0],[0,1],[0,-1]].every(q=>dentro(mais(c,u,q[0]*(w+.08),y,q[1]*(h+.08)),n)),q=new T.Box3().setFromPoints([mais(c,u,-w,y,-h,n,.015),mais(c,u,w,y,h,n,.25)].map(p=>new T.Vector3(...p)));
     if(cabe&&!caixas.some(k=>k!==cb&&k.intersectsBox(q))){st.portas++;const cx=(uc,yc,W,Hh,e0,e1)=>{const P=(i,j,e)=>mais(c,u,uc+i*W,y,yc+j*Hh,n,e);quad([P(-1,-1,e1),P(1,-1,e1),P(1,1,e1),P(-1,1,e1)],n);quad([P(1,-1,e0),P(1,1,e0),P(1,1,e1),P(1,-1,e1)].reverse(),u);quad([P(-1,1,e0),P(-1,-1,e0),P(-1,-1,e1),P(-1,1,e1)].reverse(),u.map(k=>-k));quad([P(1,1,e0),P(-1,1,e0),P(-1,1,e1),P(1,1,e1)].reverse(),y);quad([P(-1,-1,e0),P(1,-1,e0),P(1,-1,e1),P(-1,-1,e1)].reverse(),[0,-1,0]);};
      {const W=w+.058,Hh=h+.058,P=(i,j)=>mais(c,u,i*W,y,j*Hh,n,.004);quad([P(-1,-1),P(1,-1),P(1,1),P(-1,1)],n,.6);}cx(0,0,w+.045,h+.045,0,.008);{const W=w+.012,Hh=h+.012,P=(i,j)=>mais(c,u,i*W,y,j*Hh,n,.0105);quad([P(-1,-1),P(1,-1),P(1,1),P(-1,1)],n,.5);}cx(0,0,w,h,0,.02);[-.2,.2].forEach(k=>{cx(-w-.005,k,.05,.022,0,.032);cx(w-.03,k,.06,.018,0,.042);});
      for(let i=0;i<14;i++){const k=i/14*4,e=Math.floor(k),r=(k-e)*2-1,q=[[r,-1],[1,r],[-r,1],[-1,-r]][e];reb(mais(c,u,q[0]*(w+.024),y,q[1]*(h+.024),n,.008),n,u,y,.009);}fez=true;}}}
   if(fez)st.pecas++;});});
 const m1=new T.MeshStandardMaterial({color:0xb9b9b5,vertexColors:true,roughness:.5,side:DS,clippingPlanes:CLIP}),m2=new T.MeshStandardMaterial({color:0xa9a9a5,roughness:.42,clippingPlanes:CLIP});
 cstRecolhe(m1,30,95);cstRecolhe(m2,10,34);
 B.forEach(b=>{if(b.I.length)ptSolto(b,m1,'EQUIP_chapa',b.o,98);if(b.R.I.length)ptSolto(b.R,m2,'EQUIP_rebites',b.o,36);});PT.st.equip=st;}
/* baleeiras: o casco de cada bote também mostrava os triângulos; as normais passam a ser contínuas, com as quinas (borda, quilha) preservadas */
function ptBotes(){let n=0;(GLX.boats||[]).forEach(b=>{if(!b)return;b.traverse(o=>{if(!o.isMesh||o.isInstancedMesh||!o.geometry.attributes.normal||o.userData.suave)return;const g=o.geometry,p=g.attributes.position,ix=g.index?g.index.array:null,c=ix?ix.length:p.count;if(c<900||c>24000)return;o.userData.suave=1;
  const a=rootPos(o),M=new Map(),N=[],R_=[],k=i=>Math.round(a[i*3]*300)+','+Math.round(a[i*3+1]*300)+','+Math.round(a[i*3+2]*300),u=new T.Vector3(),v=new T.Vector3(),q=[new T.Vector3(),new T.Vector3(),new T.Vector3()];
  for(let t=0;t<c;t+=3){const id=[0,1,2].map(e=>ix?ix[t+e]:t+e);id.forEach((i,e)=>q[e].fromArray(a,i*3));const f=new T.Vector3().crossVectors(u.subVectors(q[1],q[0]),v.subVectors(q[2],q[0]));if(f.lengthSq()<1e-12)continue;f.normalize();N[t]=f;id.forEach((i,e)=>{u.subVectors(q[(e+1)%3],q[e]).normalize();v.subVectors(q[(e+2)%3],q[e]).normalize();const w=Math.acos(Math.max(-1,Math.min(1,u.dot(v)))),K=k(i);(M.get(K)||M.set(K,[]).get(K)).push([f,w]);});}
  const inv=new T.Matrix3().getNormalMatrix(new T.Matrix4().copy(root.matrixWorld).invert().multiply(o.matrixWorld).invert()),P=new Float32Array(c*3),Q=new Float32Array(c*3),dv=new T.Vector3();for(let t=0;t<c;t+=3)for(let e=0;e<3;e++){const i=ix?ix[t+e]:t+e,f=N[t];P[(t+e)*3]=p.getX(i);P[(t+e)*3+1]=p.getY(i);P[(t+e)*3+2]=p.getZ(i);if(!f)continue;dv.set(0,0,0);M.get(k(i)).forEach(([h,w])=>{if(h.dot(f)>.72)dv.addScaledVector(h,w);});dv.applyMatrix3(inv).normalize().toArray(Q,(t+e)*3);}
  if(p.normalized||Object.keys(g.attributes).some(z=>z!=='position'&&z!=='normal'))return;const z=new T.BufferGeometry();z.setAttribute('position',new T.BufferAttribute(P,3));z.setAttribute('normal',new T.BufferAttribute(Q,3));z.computeBoundingSphere();o.geometry=z;_CI.delete(o);n++;});});return n;}
if(GL)try{const t0=performance.now();root.updateMatrixWorld(true);try{PT.st.devolvidos=ptDevolve();root.updateMatrixWorld(true);}catch(e){console.warn('chapas da chaminé',e);}PT.st.vigias=cstVigias('P')+cstVigias('S');const L=ptBrancas();L.forEach(o=>_CI.delete(o));const Ri=new T.Matrix4().copy(root.matrixWorld).invert();
 try{PT.st.botes=ptBotes();}catch(e){console.warn('baleeiras',e);}
 try{ptEquip(L);}catch(e){console.warn('detalhes dos equipamentos',e);}
 const tx=ptJuntas(L),usos=new Map();meshes.forEach(m=>{const r=m.userData.real;if(r&&!Array.isArray(r))usos.set(r,(usos.get(r)||0)+1);});L.forEach(o=>{ptAtr(o);ptMat(o,tx,Ri,usos);_CI.delete(o);});PT.st.malhas=L.length;PT.st.ms=Math.round(performance.now()-t0);CMD.pintura=PT.st;}catch(e){console.warn('pintura branca',e);}
