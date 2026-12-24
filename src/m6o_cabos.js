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
/* ===== abertura fundida da roda de proa, por onde passava o cabo da âncora central =====
   A moldura em losango é do modelo, mas o fundo dela era uma chapa a 20 cm. O fundo sai e a abertura segue para dentro da proa, estreitando e escurecendo
   até o preto. Não era porta, janela nem acesso. O comprimento do túnel e o lábio arredondado são reconstrução. */
(function(){if(!GL||typeof rootPos!=='function')return;root.updateMatrixWorld(true);
 root.traverse(o=>{if(!o.isMesh||!/^M_(hull[PS]_9|super_78_corte)$/.test(o.name))return;const a=rootPos(o),g=o.geometry,ix=g.index;if(!ix)return;const L=[];let k=0;for(let i=0;i<ix.count;i+=3){const t=[0,1,2].map(j=>ix.getX(i+j)),p=t.map(q=>[a[q*3],a[q*3+1],a[q*3+2]]);
   /* só a chapa do fundo e a sua espessura */if(p.every(q=>q[0]>134.1&&q[0]<134.265&&Math.abs(q[2])<.34&&q[1]>22.3&&q[1]<24.27)){k++;continue;}L.push(...t);}if(k){o.geometry=g.clone();o.geometry.setIndex(L);}});
 const q=G();root.add(q);
 /* losango de cantos redondos: y0, y1, meia largura e x de cada anel, da borda para dentro */
 const anel=(x0,x1,ym,yb,yt,w)=>{const R=[];for(let i=0;i<40;i++){const t=i/40*PI*2,c=Math.cos(t),s=Math.sin(t),e=1.32,z=Math.sign(c)*Math.pow(Math.abs(c),e)*w,v=Math.sign(s)*Math.pow(Math.abs(s),e),y=ym+(v>0?v*(yt-ym):v*(ym-yb));R.push([x0+(x1-x0)*(y-yb)/(yt-yb),y,z]);}return R;};
 const E=[[134.325,134.46,23.29,22.36,24.2,.318],[134.15,134.262,23.29,22.6,24.0,.236],[133.95,134.0,23.29,22.74,23.86,.215],[133.6,133.6,23.28,22.86,23.7,.185],[133.1,133.1,23.26,22.98,23.54,.14]],K=[.055,.02,.006,0,0],P=[],C=[],I=[];
 E.forEach((e,i)=>anel(...e).forEach(p=>{P.push(...p);C.push(K[i],K[i],K[i]*1.02);}));for(let i=0;i<E.length-1;i++)for(let j=0;j<40;j++){const A=i*40+j,B=i*40+(j+1)%40;I.push(A,B,A+40,B,B+40,A+40);}const c=P.length/3;P.push(133.1,23.26,0);C.push(0,0,0);for(let j=0;j<40;j++)I.push((E.length-1)*40+j,(E.length-1)*40+(j+1)%40,c);
 const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(P,3));g.setAttribute('color',new T.Float32BufferAttribute(C,3));g.setIndex(I);const t=new T.Mesh(g,new T.MeshBasicMaterial({vertexColors:true,side:DS,fog:false}));t.userData.noEdge=true;q.add(t);
 const lb=new T.Mesh(new T.TubeGeometry(new T.CatmullRomCurve3(anel(134.345,134.475,23.29,22.34,24.22,.325).map(p=>V(p[0],p[1],p[2])),true),80,.026,8,true),M(0x0c0c0d,{roughness:.6,metalness:.1}));lb.userData.noEdge=true;q.add(lb);CBO.furo=q;})();
