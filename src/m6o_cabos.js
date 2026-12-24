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
 const P=[],N=[],C=[],I=[],cor=h=>{const c=new T.Color(h);return ['r','g','b'].map(j=>Math.pow(c[j],1.75));};
 const em=(s,t)=>{const u=s.g*4*t*(1-t);return [s.a[0]+(s.b[0]-s.a[0])*t,s.a[1]+(s.b[1]-s.a[1])*t-u,s.a[2]+(s.b[2]-s.a[2])*t];};
 const tubo=(s,r,h,ns,ld,t0)=>{const b=P.length/3,c=cor(h),d=V(s.b[0]-s.a[0],s.b[1]-s.a[1],s.b[2]-s.a[2]).normalize(),u=V(0,1,0);if(Math.abs(d.y)>.98)u.set(1,0,0);const v=new T.Vector3().crossVectors(d,u).normalize();u.crossVectors(v,d).normalize();
  for(let i=0;i<=ns;i++){const p=em(s,t0+(1-t0)*i/ns);for(let j=0;j<ld;j++){const w=j/ld*PI*2,x=Math.cos(w),y=Math.sin(w),q=[u.x*x+v.x*y,u.y*x+v.y*y,u.z*x+v.z*y];P.push(p[0]+q[0]*r,p[1]+q[1]*r,p[2]+q[2]*r);N.push(...q);C.push(...c);}}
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
  if(s.L<2.9&&Math.abs(az)>12.3){tubo(s,.0125,CAN,1,5,0);return;}                              /* talhas dos botes: manilha */
  if(s.L<2.9){tubo(s,.012,ACO,1,5,0);return;}
  if(ax>42&&ax<44){s.g=s.L*.008;tubo(s,.009,ACO,10,5,0);return;}                               /* descidas da antena */
  /* adriças: a ponta de cima acompanha a barriga do estai em que prende */
  if(!mast(bx_)&&by>46.5&&Math.abs(az)<12||!mast(bx_)&&by>40&&by<46.5&&Math.abs(bz)<.2){let m=null;est.forEach(e=>{const t=(bx_-e.a[0])/(e.b[0]-e.a[0]);if(t<0||t>1)return;const y=em(e,t)[1],d=Math.abs(y-by);if(d<1.2&&(!m||d<m.d))m={d,y,e,t};});
   if(m){s.b=[bx_,m.y,0];s.g=s.L*.006;const d=V(m.e.b[0]-m.e.a[0],m.e.b[1]-m.e.a[1],0).normalize();giro([[fnC(.034,.034,.13,10),ESC,0,0,0],[new T.TorusGeometry(.036,.01,6,14),FER,0,-.04,0,PI/2]],[bx_,m.y,0],d);
    tubo(s,.0125,CAN,14,6,.16/s.L);const D=dir();F.push([fnC(.05,.055,.016,14),FER,ax,ay+.006,az],[new T.TorusGeometry(.036,.0095,6,16),FER,ax,ay+.045,az]);
    /* volta de fiel: duas voltas no olhal, dois cotes e o chicote */const v=[];[0,1].forEach(i=>v.push([new T.TorusGeometry(.026,.012,6,14),CAN,.012-.024*i,.078,0,0,PI/2]));for(let i=0;i<4;i++)v.push([new T.TorusGeometry(.02,.0115,6,14),CAN,0,.125+i*.023+(i>1?.02:0),0,PI/2+(i%2?.16:-.16)]);giro(v,[ax,ay,az],D);
    const sz=az>0?-1:az<0?1:1,cx=ax-.06,cz=az+sz*.42;F.push([npTube([[ax+D.x*.2,ay+.2,az+D.z*.2],[ax-.02,ay+.12,az+sz*.08],[ax-.05,ay+.02,az+sz*.16],[cx,ay+.014,cz-sz*.19]],.0115,14,6),CAN]);
    for(let k=0;k<5;k++)F.push([new T.TorusGeometry(.19-.026*k,.0125,6,30),CAN,cx,ay+.014,cz,PI/2]);for(let k=0;k<2;k++)F.push([new T.TorusGeometry(.18-.03*k,.0125,6,30),CAN,cx+.008,ay+.036,cz-.006,PI/2]);return;}}
  const fio=bx_>-52&&bx_<62&&!mast(bx_),r=s.L>40&&est.includes(s)?.021:fio?.018:.024;if(fio)s.g=s.L*.003;
  /* na roda de proa, os dois estais prendem num pino que atravessa a peça de topo, uma chapa de cada lado */
  if(ax>134&&ay>26){s.a=[RODA[0],RODA[1],0];const z=by>62?.088:-.088,D=dir();s.a[2]=z;giro([[fnPad(.07,.44,.016,.004),FER,0,.17,0,0,PI/2]].concat(estic(r,.34)),[RODA[0],RODA[1],z],D);tubo(s,r,ACO,24,12,(.34+.78*r/.024)/s.L);return;}
  chapa(s.a,r);giro(estic(r,.045),s.a,dir());tubo(s,r,ACO,est.includes(s)?22:fio?6:s.g?12:2,s.L>40?7:5,(.045+.78*r/.024)/s.L);});
 /* pino e anéis de reforço do furo na roda de proa */
 F.push([fnC(.026,.026,.25,14),FER,RODA[0],RODA[1],0,PI/2]);[-1,1].forEach(z=>F.push([new T.TorusGeometry(.045,.012,8,20),0xc9c9c4,RODA[0],RODA[1],z*.066],[fnC(.04,.04,.016,6),FER,RODA[0],RODA[1],z*.118,PI/2]));
 const f=fnMerge(F),b=P.length/3,fp=f.attributes.position,fi=f.index.array;for(let i=0;i<fp.array.length;i++){P.push(fp.array[i]);N.push(f.attributes.normal.array[i]);C.push(f.attributes.color.array[i]);}for(let i=0;i<fi.length;i++)I.push(b+fi[i]);
 const g=new T.BufferGeometry();[['position',P],['normal',N],['color',C]].forEach(q=>g.setAttribute(q[0],new T.Float32BufferAttribute(q[1],3)));g.setIndex(I);g.applyMatrix4(new T.Matrix4().copy(M0.parent.matrixWorld).invert().multiply(root.matrixWorld));g.computeBoundingSphere();
 const o=new T.Mesh(g,new T.MeshStandardMaterial({vertexColors:true,roughness:.62,metalness:.05,clippingPlanes:CLIP}));o.name='M_cabos';o.userData=Object.assign({},M0.userData);o.userData.edge=null;o.userData.real=o.material;o.userData.noEdge=true;M0.parent.add(o);meshes.push(o);const id=o.userData.pid;if(id&&byPart[id])byPart[id].push(o);
 M0.geometry=M0.geometry.clone();M0.geometry.setIndex([].concat(...fica));CBO.n=seg.length;CBO.tri=I.length/3;CBO.o=o;})();
/* ===== escovém da roda de proa, por onde passava o cabo de aço da âncora central =====
   O modelo trazia aqui uma caixa em losango, de arestas vivas, colada na frente do casco. Ela sai e o costado continua até a roda no mesmo plano das chapas
   vizinhas. A abertura é um furo oval recortado nesse plano, com a chapa só um pouco cheia em volta, como peça fundida, e o interior some no escuro.
   Referência visual: fotografia da proa em doca seca, vista de frente. Tamanho, altura exata e profundidade são reconstrução. */
const ESV={};
(function(){if(!GL||typeof rootPos!=='function')return;root.updateMatrixWorld(true);const cas={};
 root.traverse(o=>{if(!o.isMesh||!/^M_(hull[PS]_9|super_78_corte)$/.test(o.name))return;const a=rootPos(o),ix=o.geometry.index;if(!ix)return;const L=[];let k=0;for(let i=0;i<ix.count;i+=3){const t=[ix.getX(i),ix.getX(i+1),ix.getX(i+2)];
   if(t.every(q=>a[q*3]>133&&a[q*3+1]>21.9&&a[q*3+1]<24.32&&Math.abs(a[q*3+2])<.5)){k++;continue;}L.push(...t);}
  if(k){o.geometry=o.geometry.clone();o.geometry.setIndex(L);ESV[o.name+(o.parent.name||'')]=k;}const m=/^M_hull([PS])_9$/.exec(o.name);if(m)cas[m[1]]=o;});
 if(!cas.P||!cas.S)return;
 /* costado junto à roda: os três planos das chapas do modelo, lidos dos próprios vértices de cada bordo (a = altura e afastamento, na ordem alto, canto, fora, baixo) */
 const yc=23.27,W=.3,HU=.44,HD=.56,CH=.13,NOM=[[134.22,24.31,.1],[133.48,23.28,.45],[130.61,23.41,1.96],[134.21,21.93,0]];let N=null,NG=null;
 const ES={s:1},costado=o=>{const a=rootPos(o),ix=o.geometry.index,na=o.geometry.attributes.normal,nm=new T.Matrix3().getNormalMatrix(new T.Matrix4().copy(root.matrixWorld).invert().multiply(o.matrixWorld)),nv=new T.Vector3(),V4=NOM.map(q=>{let b=null,d=.08;for(let i=0;i<ix.count;i++){const k=ix.getX(i)*3,e=Math.hypot(a[k]-q[0],a[k+1]-q[1],Math.abs(a[k+2])-q[2]);if(e<d+1e-4){nv.fromBufferAttribute(na,ix.getX(i)).applyMatrix3(nm).normalize();const zs=Math.sign(a[k+2])||1;/* só a face de fora */if(nv.x<=.1)continue;d=e;b=[a[k],a[k+1],Math.abs(a[k+2]),-nv.y/nv.x,-nv.z*(q[2]?zs:ES.s)/nv.x];}}return b||[...q,.0828,-1.871];}),[t,c,f,b]=V4;
  /* pesos do ponto no triângulo: o mesmo cálculo dá a posição (k 0) e a inclinação da luz (k 3 e 4) da chapa vizinha */
  const pl=(p,q,r)=>{const D=(q[1]-r[1])*(p[2]-r[2])+(r[2]-q[2])*(p[1]-r[1]);return(y,z,k)=>{const u=((q[1]-r[1])*(z-r[2])+(r[2]-q[2])*(y-r[1]))/D,v=((r[1]-p[1])*(z-r[2])+(p[2]-r[2])*(y-r[1]))/D;return u*p[k]+v*q[k]+(1-u-v)*r[k];};},P=[pl(t,c,b),pl(t,c,f),pl(b,c,f)];
  const F=(y,z,k)=>{const e=y>c[1]?t:b,zl=c[2]+(e[2]-c[2])*(y-c[1])/(e[1]-c[1]);return P[z<=zl?0:y>c[1]+(f[1]-c[1])*(z-c[2])/(f[2]-c[2])?1:2](y,z,k);};N=(y,z)=>F(y,z,0);NG=(y,z)=>[F(y,z,3),F(y,z,4)];};
 /* furo oval, um pouco mais afilado embaixo */const furo=f=>{const c=Math.max(0,Math.cos(f)),v=Math.sin(f);return v>=0?[W*c,HU*v]:[W*Math.pow(c,1.12),HD*v];};
 /* contorno de fora: cobre um pouco das chapas vizinhas, para a curva morrer longe do furo */
 const B=[[0,24.31],[.1,24.31],[.55,24.2],[1.02,23.6],[1.02,23],[.85,22.45],[.5,22.05],[0,21.92]].map(p=>[p[0],p[1]-yc]),sai=(z,y)=>{for(let i=0;i<B.length-1;i++){const a=B[i],b=B[i+1],ex=b[0]-a[0],ey=b[1]-a[1],D=z*ey-y*ex;if(Math.abs(D)<1e-9)continue;const t=(a[0]*ey-a[1]*ex)/D,u=(a[0]*y-a[1]*z)/D;if(t>0&&u>-1e-6&&u<1+1e-6)return t;}return 1;};
 /* a chapa cheia é maior nos lados do furo, nula na linha de centro, e morre sem quina antes do contorno */
 const sup=(z,y)=>{const f=Math.atan2(y,Math.max(z,1e-6)),q=furo(ang(z,y)),r=Math.hypot(z,y),r0=Math.hypot(...q),/* a cheia acaba numa elipse */r1=1/Math.hypot(z/r,y/r/(y>0?.95:1.15)),d=Math.max(0,Math.min(1,(r-r0)/(r1-r0))),e=Math.min(1,z/(W*.85));return N(yc+y,z)+CH*e*e*(3-2*e)*Math.pow(1-d,4)*(1+4*d);};
 function ang(z,y){/* ângulo do furo na direção (z,y) */let a=-PI/2,b=PI/2;const al=Math.atan2(y,z);for(let i=0;i<30;i++){const m=(a+b)/2,q=furo(m);if(Math.atan2(q[1],q[0])<al)a=m;else b=m;}return(a+b)/2;}
 const dir=[];for(let i=0;i<=36;i++){const q=furo(-PI/2+i*PI/36);dir.push(i===0?-PI/2:i===36?PI/2:Math.atan2(q[1],q[0]));}B.slice(1,-1).forEach(p=>dir.push(Math.atan2(p[1],p[0])));dir.sort((a,b)=>a-b);
 const RN=9,h=.004,che=(z,y)=>sup(z,y)-N(yc+y,z),nrm=(z,y)=>{const zz=Math.max(z,h),g=NG(yc+y,z);return V(1,-g[0]-(che(zz,y+h)-che(zz,y-h))/(2*h),-g[1]-(che(zz+h,y)-che(zz-h,y))/(2*h)).normalize();},tun=[];
 ['P','S'].forEach(k=>{const s=k==='S'?1:-1,src=cas[k],P=[],Q=[],I=[],n=dir.length;ES.s=s;costado(src);const quad=(a,b)=>{for(let j=0;j<n-1;j++){const p=a+j,q=a+j+1,r=b+j,t=b+j+1;s>0?I.push(p,q,r,q,t,r):I.push(p,r,q,q,r,t);}};
  const add=(x,y,z,m)=>{P.push(x,y,s*z);Q.push(m.x,m.y,s*m.z);},bor=dir.map(f=>{const z=Math.max(0,Math.cos(f)),y=Math.sin(f),q=furo(ang(z,y)),r0=Math.hypot(...q);return{z,y,r0,r1:sai(z,y)};});
  /* borda arredondada de 3 cm, para dentro */[[.9,.06],[.955,.022],[1,0]].forEach((e,i)=>bor.forEach(b=>{const z=b.z*b.r0,y=b.y*b.r0,m=nrm(z,y),c=V(0,-b.y,-b.z);m.lerp(c,[.95,.6,.12][i]).normalize();add(sup(z,y)-e[1],yc+y*e[0],z*e[0],m);}));
  for(let i=1;i<=RN;i++)bor.forEach(b=>{const r=b.r0+(b.r1-b.r0)*Math.pow(i/RN,1.25),z=b.z*r,y=b.y*r;add(sup(z,y),yc+y,z,nrm(z,y));});
  /* aba por baixo das chapas vizinhas, para não abrir fresta */bor.forEach(b=>{const z=b.z*(b.r1+.03),y=b.y*(b.r1+.03);add(N(yc+y,z)-.008,yc+y,z,nrm(b.z*b.r1,b.y*b.r1));});
  for(let i=0;i<RN+3;i++)quad(i*n,(i+1)*n);
  /* o talha-mar do friso dourado desce em cunha até a aresta da roda */{const Cx=N(23.86,0)+.002,A=[134.459,24.312,.1],D=[134.215,24.312,.105],E=[Cx,23.86,0],M=[134.459,24.312,0],tri=(a,b,c)=>{const v=P.length/3,p=[a,b,c].map(q=>V(q[0],q[1],s*q[2])),m=new T.Vector3().crossVectors(p[1].clone().sub(p[0]),p[2].clone().sub(p[0])).normalize();p.forEach(q=>{P.push(q.x,q.y,q.z);Q.push(m.x,m.y,m.z);});I.push(v,v+1,v+2);};s>0?(tri(A,E,D),tri(M,E,A)):(tri(A,D,E),tri(M,A,E));}
  const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(P,3));g.setAttribute('normal',new T.Float32BufferAttribute(Q,3));g.setIndex(I);/* no sistema da própria peça do casco: o desenho de chapas e rebites do material continua sem emenda */g.applyMatrix4(new T.Matrix4().copy(src.matrixWorld).invert().multiply(root.matrixWorld));g.computeBoundingSphere();
  const o=new T.Mesh(g,src.material);o.position.copy(src.position);o.quaternion.copy(src.quaternion);o.scale.copy(src.scale);o.matrixAutoUpdate=src.matrixAutoUpdate;o.matrix.copy(src.matrix);o.name='M_escovem'+k;o.castShadow=src.castShadow;o.receiveShadow=src.receiveShadow;o.userData=Object.assign({},src.userData);o.userData.edge=null;o.userData.noEdge=true;src.parent.add(o);meshes.push(o);const id=o.userData.pid;if(id&&byPart[id])byPart[id].push(o);
  /* tubo para dentro, do cinza do casco ao preto */{const TP=[],TC=[],TI=[],F=[[.9,.06,.012],[.88,.14,.005],[.84,.3,.001],[.7,.75,0],[0,.8,0]];F.forEach(e=>bor.forEach(b=>{const z=b.z*b.r0,y=b.y*b.r0;TP.push(e[1]>.5?133.25:sup(z,y)-e[1],yc+y*e[0],s*z*e[0]);TC.push(e[2],e[2],e[2]);}));for(let i=0;i<F.length-1;i++)for(let j=0;j<n-1;j++){const a=i*n+j,b=a+n;TI.push(a,a+1,b,a+1,b+1,b);}
   const tg=new T.BufferGeometry();tg.setAttribute('position',new T.Float32BufferAttribute(TP,3));tg.setAttribute('color',new T.Float32BufferAttribute(TC,3));tg.setIndex(TI);tg.applyMatrix4(new T.Matrix4().copy(src.parent.matrixWorld).invert().multiply(root.matrixWorld));const t=new T.Mesh(tg,new T.MeshBasicMaterial({vertexColors:true,side:DS,fog:false,clippingPlanes:CLIP}));t.userData.noEdge=true;t.raycast=()=>{};src.parent.add(t);tun.push(t);}
  ESV[k]=o;});ESV.tun=tun;})();
