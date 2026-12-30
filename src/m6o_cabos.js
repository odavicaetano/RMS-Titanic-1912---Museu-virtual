/* ===== CABOS E AMARRAÇÕES DO EXTERIOR (estais, ovéns, enfrechates, brandais das chaminés, adriças e talhas dos botes) =====
   O modelo trazia cada cabo como uma fita chata de dois triângulos. Aqui o traçado é o mesmo, ponto a ponto, mas o cabo é redondo, com espessura de cabo
   de verdade e uma barriga leve onde há peso próprio. No pé, cada cabo de aço ganha olhal, manilha, esticador de rosca, sapatilho e costura, como no
   aparelho fixo dos navios da época; as adriças, de fibra, terminam em volta de fiel num olhal, com a sobra aduchada no convés.
   Medidas das ferragens e a barriga dos cabos são aproximação; as posições são as do modelo. */
const CBO={n:0};
(function(){if(!GL||typeof rootPos!=='function')return;root.updateMatrixWorld(true);let M0=null;root.traverse(o=>{if(o.isMesh&&o.name==='M_rig_1')M0=o;});if(!M0)return;
 const a=rootPos(M0),ix=M0.geometry.index?M0.geometry.index.array:null,n=ix?ix.length:a.length/3,seg=[],fica=[],pt=i=>[a[i*3],a[i*3+1],a[i*3+2]],ds=(p,q)=>Math.hypot(p[0]-q[0],p[1]-q[1],p[2]-q[2]);
 /* cada triângulo de fita tem um lado curto (a largura) e uma ponta do outro lado: daí saem as duas extremidades do cabo */
 for(let i=0;i<n;i+=3){const k=ix?[ix[i],ix[i+1],ix[i+2]]:[i,i+1,i+2],p=k.map(pt),e=[ds(p[1],p[2]),ds(p[2],p[0]),ds(p[0],p[1])],m=e.indexOf(Math.min(...e)),c=p[m],q=p[(m+1)%3],r=p[(m+2)%3],y0=Math.min(p[0][1],p[1][1],p[2][1]),L=ds(c,q);
  /* antenas, no alto, e as ferragens das âncoras continuam como estão */
  if(e[m]>.12||L<.24||y0>66||(p.some(v=>v[0]>119)&&L<3)){fica.push(k);continue;}
  const h=q.map((v,j)=>(v+r[j])/2),lo=c[1]<h[1]?[c,h]:[h,c];let s=seg.find(s=>ds(s.a,lo[0])<.075&&ds(s.b,lo[1])<.075||ds(s.a,lo[1])<.075&&ds(s.b,lo[0])<.075);
  if(!s)seg.push(s={a:lo[0],b:lo[1],A:[],B:[]});p.forEach(v=>(ds(v,s.a)<ds(v,s.b)?s.A:s.B).push(v));}
 const med=l=>{const u=[...new Map(l.map(v=>[v.map(e=>Math.round(e*500)).join(),v])).values()];return [0,1,2].map(j=>u.reduce((t,v)=>t+v[j],0)/u.length);};
 seg.forEach(s=>{s.a=med(s.A);s.b=med(s.B);s.L=ds(s.a,s.b);});
 const fioR=[];/* estais das chaminés: pontas e faixa de vértices, para poderem arrebentar no naufrágio */
 const P=[],N=[],C=[],I=[],K=[],cor=h=>{const c=new T.Color(h);return ['r','g','b'].map(j=>Math.pow(c[j],1.75));};
 const em=(s,t)=>{const u=s.g*4*t*(1-t);return [s.a[0]+(s.b[0]-s.a[0])*t,s.a[1]+(s.b[1]-s.a[1])*t-u,s.a[2]+(s.b[2]-s.a[2])*t];};
 const tubo=(s,r,h,ns,ld,t0)=>{const b=P.length/3,c=cor(h),d=V(s.b[0]-s.a[0],s.b[1]-s.a[1],s.b[2]-s.a[2]).normalize(),u=V(0,1,0);if(Math.abs(d.y)>.98)u.set(1,0,0);const v=new T.Vector3().crossVectors(d,u).normalize();u.crossVectors(v,d).normalize();
  for(let i=0;i<=ns;i++){const p=em(s,t0+(1-t0)*i/ns);for(let j=0;j<ld;j++){const w=j/ld*PI*2,x=Math.cos(w),y=Math.sin(w),q=[u.x*x+v.x*y,u.y*x+v.y*y,u.z*x+v.z*y];P.push(p[0]+q[0]*r,p[1]+q[1]*r,p[2]+q[2]*r);N.push(...q);C.push(...c);{const e=t0+(1-t0)*i/ns;K.push(4*e*(1-e)*(s.L>5?s.L:0),p[0]>-24?1:0);}}}
  for(let i=0;i<ns;i++)for(let j=0;j<ld;j++){const A=b+i*ld+j,B=b+i*ld+(j+1)%ld;I.push(A,A+ld,B,B,A+ld,B+ld);}};
 /* classes de cabo */
 const mast=x=>Math.abs(x-93.7)<3.6||Math.abs(x+83)<3.4||Math.abs(x+76.7)<.6;
 const est=seg.filter(s=>s.L>24&&Math.abs(s.a[2])<.2&&Math.abs(s.b[2])<.2&&mast(s.b[0]));
 est.forEach(s=>s.g=s.L*.005);
 const ACO=0x1d1e20,FER=0x55595b,ESC=0x0f1011,CAN=0x6d5c42,F=[],giro=(q,p,d)=>{const e=new T.Euler().setFromQuaternion(new T.Quaternion().setFromUnitVectors(V(0,1,0),d),'YXZ');npAt(F,q,p[0],p[1],p[2],e.y,e.x,e.z);};
 /* olhal no convés + manilha + esticador + sapatilho e costura, ao longo do cabo (y) */
 const estic=(r,s0)=>{const k=r/.024,y=v=>s0+v*k;return [[new T.TorusGeometry(.034*k,.011*k,5,10),FER,0,y(.045),0],[fnC(.009*k,.009*k,.1*k,5),FER,0,y(.02),0,PI/2],[fnC(.014*k,.014*k,.12*k,6),FER,0,y(.13),0],[fnC(.032*k,.032*k,.045*k,8),FER,0,y(.2),0],[fnB(.014*k,.3*k,.022*k),FER,.025*k,y(.35),0],[fnB(.014*k,.3*k,.022*k),FER,-.025*k,y(.35),0],[fnC(.032*k,.032*k,.045*k,8),FER,0,y(.5),0],[fnC(.012*k,.012*k,.2*k,5),0x7d8183,0,y(.28),0],[fnC(.012*k,.012*k,.2*k,5),0x7d8183,0,y(.52),0],[new T.TorusGeometry(.034*k,.012*k,5,10).scale(.85,1.3,1),FER,0,y(.655),0],[fnC(r*1.02,r*1.6,.42*k,s0>.1?14:7),ESC,0,y(.91),0]];};
 const chapa=(p,r)=>{const k=r/.024;F.push([fnC(.085*k,.095*k,.022,12),FER,p[0],p[1]+.008,p[2]],[fnB(.02,.06*k,.05*k),FER,p[0],p[1]+.035*k,p[2]]);for(let i=0;i<4;i++){const w=PI/4+i*PI/2;F.push([fnB(.018*k,.014,.018*k),0x7d8183,p[0]+Math.cos(w)*.065*k,p[1]+.024,p[2]+Math.sin(w)*.065*k]);}};
 const RODA=[134.4,26.3];
 seg.forEach(s=>{const [ax,ay,az]=s.a,[bx_,by,bz]=s.b,dir=()=>{const p=em(s,0),q=em(s,.02);return V(q[0]-p[0],q[1]-p[1],q[2]-p[2]).normalize();};if(s.g===undefined)s.g=0;
  if(s.L<1.9){s.g=s.L*.012;tubo(s,.0085,ACO,2,4,0);return;}                                   /* enfrechates */
  if(s.L<2.9&&Math.abs(az)>12.3&&BTS&&!/rawboats/.test(location.search))return;                /* talhas dos botes: refeitas com os moitões (m6zb_turcos) */
  if(s.L<2.9){tubo(s,.012,ACO,1,5,0);return;}
  if(ax>42&&ax<44){s.g=s.L*.008;const v0=P.length/3;tubo(s,.009,ACO,10,5,0);(CBO.des||(CBO.des=[])).push({a:s.a.slice(),b:s.b.slice(),v0,v1:P.length/3});return;}/* descidas da antena */
  /* adriças: a ponta de cima acompanha a barriga do estai em que prende */
  if(!mast(bx_)&&by>46.5&&Math.abs(az)<12||!mast(bx_)&&by>40&&by<46.5&&Math.abs(bz)<.2){let m=null;est.forEach(e=>{const t=(bx_-e.a[0])/(e.b[0]-e.a[0]);if(t<0||t>1)return;const y=em(e,t)[1],d=Math.abs(y-by);if(d<1.2&&(!m||d<m.d))m={d,y,e,t};});
   if(m){s.b=[bx_,m.y,0];s.g=s.L*.006;const d=V(m.e.b[0]-m.e.a[0],m.e.b[1]-m.e.a[1],0).normalize();giro([[fnC(.034,.034,.13,10),ESC,0,0,0],[new T.TorusGeometry(.036,.01,6,14),FER,0,-.04,0,PI/2]],[bx_,m.y,0],d);
    tubo(s,.0125,CAN,14,6,.16/s.L);const D=dir();F.push([fnC(.05,.055,.016,14),FER,ax,ay+.006,az],[new T.TorusGeometry(.036,.0095,6,16),FER,ax,ay+.045,az]);
    /* volta de fiel: duas voltas no olhal, dois cotes e o chicote */const v=[];[0,1].forEach(i=>v.push([new T.TorusGeometry(.026,.012,6,14),CAN,.012-.024*i,.078,0,0,PI/2]));for(let i=0;i<4;i++)v.push([new T.TorusGeometry(.02,.0115,6,14),CAN,0,.125+i*.023+(i>1?.02:0),0,PI/2+(i%2?.16:-.16)]);giro(v,[ax,ay,az],D);
    const sz=az>0?-1:az<0?1:1,cz=az+sz*.42;let cx=ax-.06;/* no tombadilho, a sobra fica ao lado da caixa de chapa, sem entrar nela */if(Math.abs(cx+100.63)<.72&&Math.abs(Math.abs(cz)-10.26)<1)cx=-100.63+(cx<-100.63?-.74:.74);F.push([npTube([[ax+D.x*.2,ay+.2,az+D.z*.2],[ax-.02,ay+.12,az+sz*.08],[ax-.05,ay+.02,az+sz*.16],[cx,ay+.014,cz-sz*.19]],.0115,14,6),CAN]);
    for(let k=0;k<5;k++)F.push([new T.TorusGeometry(.19-.026*k,.0125,6,30),CAN,cx,ay+.014,cz,PI/2]);for(let k=0;k<2;k++)F.push([new T.TorusGeometry(.18-.03*k,.0125,6,30),CAN,cx+.008,ay+.036,cz-.006,PI/2]);return;}}
  const fio=bx_>-52&&bx_<62&&!mast(bx_),r=s.L>40&&est.includes(s)?.021:fio?.018:.024;if(fio)s.g=s.L*.003;
  /* na roda de proa, os dois estais prendem num pino que atravessa a peça de topo, uma chapa de cada lado */
  if(ax>134&&ay>26){s.a=[RODA[0],RODA[1],0];const z=by>62?.088:-.088,D=dir();s.a[2]=z;giro([[fnPad(.07,.44,.016,.004),FER,0,.17,0,0,PI/2]].concat(estic(r,.34)),[RODA[0],RODA[1],z],D);tubo(s,r,ACO,24,12,(.34+.78*r/.024)/s.L);return;}
  chapa(s.a,r);giro(estic(r,.045),s.a,dir());{const v0=P.length/3;tubo(s,r,ACO,est.includes(s)?22:fio?6:s.g?12:2,s.L>40?7:5,(.045+.78*r/.024)/s.L);if(fio)fioR.push({a:s.a.slice(),b:s.b.slice(),v0,v1:P.length/3});}});
 /* pino e anéis de reforço do furo na roda de proa */
 F.push([fnC(.026,.026,.25,14),FER,RODA[0],RODA[1],0,PI/2]);[-1,1].forEach(z=>F.push([new T.TorusGeometry(.045,.012,8,20),0xc9c9c4,RODA[0],RODA[1],z*.066],[fnC(.04,.04,.016,6),FER,RODA[0],RODA[1],z*.118,PI/2]));
 const f=fnMerge(F),b=P.length/3,fp=f.attributes.position,fi=f.index.array;for(let i=0;i<fp.array.length;i++){P.push(fp.array[i]);N.push(f.attributes.normal.array[i]);C.push(f.attributes.color.array[i]);if(i%3===0)K.push(0,fp.array[i]>-24?1:0);}for(let i=0;i<fi.length;i++)I.push(b+fi[i]);
 const g=new T.BufferGeometry();[['position',P],['normal',N],['color',C]].forEach(q=>g.setAttribute(q[0],new T.Float32BufferAttribute(q[1],3)));g.setAttribute('aFr',new T.Float32BufferAttribute(K,2));g.setIndex(I);CBO.v={value:new T.Vector4(0,0,1,1)};
 /* cada estai pertence à chaminé mais próxima da ponta de cima e tem o seu instante: primeiro os do lado contrário ao da queda */
 {const tq=new Float32Array(P.length/3).fill(1e6);fioR.forEach((q,i)=>{if(q.a[1]>40){/* trechos da antena, no alto: somem com ela na ruptura */for(let v=q.v0;v<q.v1;v++)tq[v]=157.8;return;}let f=0;FX.forEach((x,j)=>{if(Math.abs(x-6.5-q.b[0])<Math.abs(FX[f]-6.5-q.b[0]))f=j;});const s=(f%2?-1:1),k=.5+.5*Math.max(-1,Math.min(1,(q.a[0]-q.b[0])/9)),z=q.a[2]*s>0?.35:0,h=Math.abs(Math.sin(i*12.9898)*43758.5453)%1;q.f=f;q.t=[156.62,157.36,157.96,158.3][f]-.3+.24*k+.09*z+.1*h;for(let v=q.v0;v<q.v1;v++)tq[v]=q.t;});g.setAttribute('aSt',new T.BufferAttribute(tq,1));CBO.fio=fioR.filter(q=>q.t);(CBO.des||[]).forEach(q=>{for(let v=q.v0;v<q.v1;v++)tq[v]=157.8;});CBO.alto=fioR.filter(q=>q.a[1]>40);CBO.u={value:-99};}
 g.applyMatrix4(new T.Matrix4().copy(M0.parent.matrixWorld).invert().multiply(root.matrixWorld));g.computeBoundingSphere();
 const o=new T.Mesh(g,new T.MeshStandardMaterial({vertexColors:true,roughness:.62,metalness:.05,clippingPlanes:CLIP}));o.name='M_cabos';o.material.onBeforeCompile=sh=>{sh.uniforms.uSt=CBO.u;sh.uniforms.uFr=CBO.v;/* uFr: folga (x proa, y popa) e quanto ainda se vê (z proa, w popa) */sh.vertexShader='attribute float aSt;attribute vec2 aFr;uniform float uSt;uniform vec4 uFr;varying float vFr;\n'+sh.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\nbool fB=aFr.y>.5;vFr=fB?uFr.z:uFr.w;transformed.y-=aFr.x*(fB?uFr.x:uFr.y);\nif(uSt>=aSt)transformed=vec3(0.,-9999.,0.);');sh.fragmentShader='varying float vFr;\n'+sh.fragmentShader.replace('#include <dithering_fragment>','#include <dithering_fragment>\ngl_FragColor.a*=vFr;if(vFr<.01)discard;');};o.userData=Object.assign({},M0.userData);o.userData.edge=null;o.userData.real=o.material;o.userData.noEdge=true;M0.parent.add(o);meshes.push(o);const id=o.userData.pid;if(id&&byPart[id])byPart[id].push(o);
 M0.geometry=M0.geometry.clone();M0.geometry.setIndex([].concat(...fica));CBO.n=seg.length;CBO.tri=I.length/3;CBO.o=o;})();
/* ===== abertura da roda de proa, por onde passava o cabo de aço da âncora central =====
   É a peça do modelo externo: moldura em losango na frente da roda, com um recuo raso de 19 cm. Forma, posição e medidas são as dos vértices originais. As arestas
   vivas dão lugar a cantos arredondados, a base se funde ao costado numa curva, e o recuo usa a pintura do casco, só mais sombreada para o fundo, com a luz da cena.
   Não é acesso. */
const ESV={};
(function(){if(!GL||typeof rootPos!=='function')return;root.updateMatrixWorld(true);const cas={};
 root.traverse(o=>{if(!o.isMesh||!/^M_(hull[PS]_9|super_78_corte)$/.test(o.name))return;const a=rootPos(o),ix=o.geometry.index;if(!ix)return;const L=[];let k=0;for(let i=0;i<ix.count;i+=3){const t=[ix.getX(i),ix.getX(i+1),ix.getX(i+2)];
   if(t.every(q=>a[q*3]>133&&a[q*3+1]>21.9&&a[q*3+1]<24.32&&Math.abs(a[q*3+2])<.5)){k++;continue;}L.push(...t);}
  if(k){o.geometry=o.geometry.clone();o.geometry.setIndex(L);ESV[o.name+(o.parent.name||'')]=k;}const m=/^M_hull([PS])_9$/.exec(o.name);if(m)cas[m[1]]=o;});
 if(!cas.P||!cas.S)return;
 /* costado junto à roda: os três planos das chapas do modelo, lidos dos próprios vértices de cada bordo (a = altura e afastamento, na ordem alto, canto, fora, baixo) */
 const NOM=[[134.22,24.31,.1],[133.48,23.28,.45],[130.61,23.41,1.96],[134.21,21.93,0]];let N=null,NG=null;
 const ES={s:1},costado=o=>{const a=rootPos(o),ix=o.geometry.index,na=o.geometry.attributes.normal,nm=new T.Matrix3().getNormalMatrix(new T.Matrix4().copy(root.matrixWorld).invert().multiply(o.matrixWorld)),nv=new T.Vector3(),V4=NOM.map(q=>{let b=null,d=.08;for(let i=0;i<ix.count;i++){const k=ix.getX(i)*3,e=Math.hypot(a[k]-q[0],a[k+1]-q[1],Math.abs(a[k+2])-q[2]);if(e<d+1e-4){nv.fromBufferAttribute(na,ix.getX(i)).applyMatrix3(nm).normalize();const zs=Math.sign(a[k+2])||1;/* só a face de fora */if(nv.x<=.1)continue;d=e;b=[a[k],a[k+1],Math.abs(a[k+2]),-nv.y/nv.x,-nv.z*(q[2]?zs:ES.s)/nv.x];}}return b||[...q,.0828,-1.871];}),[t,c,f,b]=V4;
  /* pesos do ponto no triângulo: o mesmo cálculo dá a posição (k 0) e a inclinação da luz (k 3 e 4) da chapa vizinha */
  const pl=(p,q,r)=>{const D=(q[1]-r[1])*(p[2]-r[2])+(r[2]-q[2])*(p[1]-r[1]);return(y,z,k)=>{const u=((q[1]-r[1])*(z-r[2])+(r[2]-q[2])*(y-r[1]))/D,v=((r[1]-p[1])*(z-r[2])+(p[2]-r[2])*(y-r[1]))/D;return u*p[k]+v*q[k]+(1-u-v)*r[k];};},P=[pl(t,c,b),pl(t,c,f),pl(b,c,f)];
  const F=(y,z,k)=>{const e=y>c[1]?t:b,zl=c[2]+(e[2]-c[2])*(y-c[1])/(e[1]-c[1]);return P[z<=zl?0:y>c[1]+(f[1]-c[1])*(z-c[2])/(f[2]-c[2])?1:2](y,z,k);};N=(y,z)=>F(y,z,0);NG=(y,z)=>[F(y,z,3),F(y,z,4)];};
 /* meio contorno [z, y], do alto (u 0) ao lado (1) e a baixo (2), com os cantos arredondados e a mesma largura e altura da peça */
 const xf=y=>134.378+(y-23.28)*.0775,FU=.187,rc=(p,q,r,f,u)=>{/* canto q entre p e r; u de -f a f */const k=(u+f)/(2*f),a=[q[0]+(p[0]-q[0])*f,q[1]+(p[1]-q[1])*f],b=[q[0]+(r[0]-q[0])*f,q[1]+(r[1]-q[1])*f];return[0,1].map(i=>(1-k)*(1-k)*a[i]+2*k*(1-k)*q[i]+k*k*b[i]);};
 const meio=(yt,w,yl,yb,ft,fl,fb)=>{/* compensa o que o arredondamento encurta */const h=yt-yl,g=yl-yb,T_=[0,yl+h/(1-ft/2)],L=[w/(1-fl/2),yl],B=[0,yl-g/(1-fb/2)],M=q=>[-q[0],q[1]],mx=(p,q,k)=>[p[0]+(q[0]-p[0])*k,p[1]+(q[1]-p[1])*k];
  return u=>u<ft?rc(M(L),T_,L,ft,u):u<1-fl?mx(T_,L,u):u<1+fl?rc(T_,L,B,fl,u-1):u<2-fb?mx(L,B,u-1):rc(L,B,M(L),fb,u-2);};
 const cC=meio(24.25,.322,23.28,22.35,.16,.24,.16),cD=meio(23.97,.237,23.294,22.63,.2,.26,.2),bB=meio(24.6,.447,23.28,21.95,.02,.22,.1),
  /* por fora, o alto é reto: encosta no friso dourado */cB=u=>{const q=u<.12?[.1*u/.12,24.312]:null;if(q)return q;if(u<.78){const e=bB(.78),k=(u-.12)/.66;return[.1+(e[0]-.1)*k,24.312+(e[1]-24.312)*k];}return bB(u);};
 const NU=48,U=[];for(let i=0;i<=NU;i++)U.push(2*i/NU);const PF=[];/* perfil de cada raio: costado, base em curva, lateral, borda, recuo e fundo */
 const v3=(q,x)=>V(x,q[1],q[0]),bz=(a,b,c,n,o)=>{for(let i=0;i<=n;i++){const k=i/n;o.push(a.clone().multiplyScalar((1-k)*(1-k)).addScaledVector(b,2*k*(1-k)).addScaledVector(c,k*k));}},em=(a,b,d,f)=>a.clone().lerp(b,Math.min(f,d/(a.distanceTo(b)||1)));
 const perfil=(u,i)=>{const q=cB(u),h=1e-3,p=cB(Math.max(0,u-h)),r=cB(Math.min(2,u+h));let nz=-(r[1]-p[1]),ny=r[0]-p[0];const l=Math.hypot(nz,ny)||1;nz/=l;ny/=l;if(i===0){nz=0;ny=1;}if(i===NU){nz=0;ny=-1;}
  const A=v3(q,N(q[1],q[0])),B=v3(q,xf(q[1])),ab=A.distanceTo(B),c=cC(u),d=cD(u),C=v3(c,xf(c[1])),D=v3(d,xf(d[1])-FU),Z=V(xf(23.29)-FU,23.29,0),fora=e=>{const y=Math.min(24.308,q[1]+ny*e),z=Math.max(0,q[0]+nz*e);return[z,y];},r0=.06+.3*ab,f0=fora(r0),f1=fora(r0+.03),o=[];
  o.push(v3(f1,N(f1[1],f1[0])-.008));bz(v3(f0,N(f0[1],f0[0])+.001),A,A.clone().lerp(B,.42),8,o);bz(em(B,A,.08,.45),B,em(B,C,.06,.42),6,o);bz(em(C,B,.06,.42),C,em(C,D,.07,.4),6,o);const nf=o.length-1;bz(em(D,C,.06,.4),D,em(D,Z,.06,.4),5,o);for(let k=1;k<=4;k++)o.push(em(D,Z,.06,.4).lerp(Z,k/4));return{o,nf,f0,f1};};
 ['P','S'].forEach(k=>{const s=k==='S'?1:-1,src=cas[k];ES.s=s;costado(src);const R_=U.map(perfil),n=R_[0].o.length,nf=R_[0].nf,m=NU+1;
  /* normais tiradas da própria superfície, com o outro bordo espelhado para a linha de centro não marcar */const pt=(j,i)=>{const e=i<0?-i:i>NU?2*NU-i:i,q=R_[e].o[Math.max(0,Math.min(n-1,j))];return e===i?q:V(q.x,q.y,-q.z);},nv=[];
  for(let j=0;j<n;j++)for(let i=0;i<m;i++){let w=null;if(j<2){const g=NG(R_[i].f0[1],R_[i].f0[0]);w=V(1,-g[0],-g[1]);}else{let j0=j-1,j1=j+1;while(j0>0&&pt(j0,i).distanceTo(pt(j,i))<1e-4)j0--;while(j1<n-1&&pt(j1,i).distanceTo(pt(j,i))<1e-4)j1++;const jt=Math.min(j,n-2);w=pt(j1,i).clone().sub(pt(j0,i)).cross(pt(jt,i+1).clone().sub(pt(jt,i-1)));if(w.lengthSq()<1e-14)w=V(1,-.0775,0);if(w.x<0&&(j<3||j>nf))w.negate();}w.normalize();nv.push(w);}
  /* sentido único das normais, para fora */{const w=nv[(nf-6)*m+(NU>>2)];if(w.x<0)for(let q=2*m;q<nv.length;q++)if(!(Math.floor(q/m)<3||Math.floor(q/m)>nf))nv[q].negate();}
  const faz=(j0,j1,cor)=>{const P=[],Q=[],C=[],I=[];for(let j=j0;j<=j1;j++)for(let i=0;i<m;i++){const p=R_[i].o[j],w=nv[j*m+i];P.push(p.x,p.y,s*p.z);Q.push(w.x,w.y,s*w.z);if(cor){const e=cor((j-j0)/(j1-j0),xf(p.y)-p.x);C.push(e,e,e);}}
   for(let j=0;j<j1-j0;j++)for(let i=0;i<NU;i++){const a=j*m+i,b=a+1,c=a+m,d=c+1;/* face para fora em cada bordo */s>0?I.push(a,b,c,b,d,c):I.push(a,c,b,b,c,d);}
   const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(P,3));g.setAttribute('normal',new T.Float32BufferAttribute(Q,3));if(cor)g.setAttribute('color',new T.Float32BufferAttribute(C,3));g.setIndex(I);/* no sistema da própria peça do casco: chapas e rebites do material continuam sem emenda */g.applyMatrix4(new T.Matrix4().copy(src.matrixWorld).invert().multiply(root.matrixWorld));g.computeBoundingSphere();return g;};
  const poe=(g,mt,nm)=>{const o=new T.Mesh(g,mt);o.position.copy(src.position);o.quaternion.copy(src.quaternion);o.scale.copy(src.scale);o.matrixAutoUpdate=src.matrixAutoUpdate;o.matrix.copy(src.matrix);o.name=nm+k;o.castShadow=src.castShadow;o.receiveShadow=src.receiveShadow;o.userData=Object.assign({},src.userData);o.userData.edge=null;o.userData.noEdge=true;src.parent.add(o);meshes.push(o);const id=o.userData.pid;if(id&&byPart[id])byPart[id].push(o);return o;};
  ESV[k]=poe(faz(0,nf),src.material,'M_escovem');
  /* recuo: a cor do casco, sombreada aos poucos para o fundo; continua recebendo a luz e o ambiente */const mi=src.material.clone();mi.vertexColors=true;mi.clippingPlanes=src.material.clippingPlanes;const o=poe(faz(nf,n-1,(t,d)=>1-.5*Math.min(1,Math.max(0,(d-.03)/(FU-.03)))),mi,'M_escovemF');o.userData.real=mi;ESV[k+'f']=o;});})();
