/* ================= GRADES, GUARDA-CORPOS E CORRIMÃOS EXTERNOS =================
   O modelo desenha cada barra e cada montante como uma fita chata de dois triângulos. Aqui o traçado, a altura, o número de barras, o espaçamento, a cor e a largura são os
   mesmos, lidos da própria malha; o que muda é o perfil, que passa a ser redondo, com esfera em cada cruzamento, sapata no convés e curva contínua onde a borda do navio faz
   curva (proa, popa e asas). Montante com esferas é um tipo comum de balaustrada de navio, já usado pelo museu nos portões do convés dos Botes; as esferas, as sapatas e o
   diâmetro delas são aproximação. Esferas e sapatas somem de longe, onde não chegam a um pixel. */
const GRD={n:[0,0,0]};
(function(){if(!GL||typeof rootPos!=='function')return;root.updateMatrixWorld(true);const src=[],seen=new Set();root.traverse(o=>{if(o.isMesh&&!o.isInstancedMesh&&o.geometry&&/^M_(super_76|hdeck_11)(_corte)?$/.test(o.name||'')&&!seen.has(o.geometry)){seen.add(o.geometry);src.push(o);}});
 const ds=(p,q)=>Math.hypot(p[0]-q[0],p[1]-q[1],p[2]-q[2]),kk=p=>Math.round(p[0]*250)+','+Math.round(p[1]*250)+','+Math.round(p[2]*250),md=(p,q)=>[(p[0]+q[0])/2,(p[1]+q[1])/2,(p[2]+q[2])/2],Q=new Map(),H=new Map();
 /* as duas metades de uma barra podem estar em malhas diferentes: o par é procurado em todas juntas */
 src.forEach(o=>{o._p=rootPos(o);const a=o._p,ix=o.geometry.index,n=ix?ix.count:a.length/3,P=i=>[a[i*3],a[i*3+1],a[i*3+2]];
  for(let i=0;i<n;i+=3){const q=[0,1,2].map(j=>P(ix?ix.getX(i+j):i+j));if(q[0][1]<20.5)continue;const e=[ds(q[1],q[2]),ds(q[2],q[0]),ds(q[0],q[1])],w=Math.min(...e),L=Math.max(...e);if(w<.03||w>.078||L<.2||L/w<4)continue;/* a diagonal da fita é um dos dois lados longos (na barra inclinada, de pontas a prumo, nem sempre é o maior) */const m=e.indexOf(w);for(let h=0;h<3;h++){if(h===m)continue;const b=q[(h+1)%3],c=q[(h+2)%3],k=[kk(b),kk(c)].sort().join('|');let t=H.get(k);if(!t)H.set(k,t=[]);t.push([q[h],b,c,i,o]);}}});
  H.forEach(t=>{for(let i=0;i<t.length;i++)for(let j=i+1;j<t.length;j++){const A=t[i],B=t[j];if(kk(A[0])===kk(B[0])||Math.hypot(...[0,1,2].map(k=>A[0][k]+B[0][k]-A[1][k]-A[2][k]))>.08)continue;const s=ds(A[1],A[0])<ds(A[2],A[0]),e1=s?[A[1],A[0]]:[A[1],B[0]],e2=s?[A[2],B[0]]:[A[2],A[0]],w1=ds(...e1),w2=ds(...e2);if(Math.abs(w1-w2)>.02||w1<.03||w1>.078)continue;
    const u=md(...e1),z=md(...e2),k=[kk(u),kk(z)].sort().join('|');let r=Q.get(k);if(!r){const L=ds(u,z),dy=Math.abs(u[1]-z[1])/L;Q.set(k,r={a:u,b:z,w:(w1+w2)/2*Math.sqrt(Math.max(.1,1-Math.pow([0,1,2].reduce((s,k)=>s+(z[k]-u[k])*(e1[0][k]-e1[1][k]),0)/(L*w1),2))),L,t:dy>.93?2:dy<.15?0:1,vt:Math.abs(e1[0][1]-e1[1][1])/w1,T:[]});}r.T.push([A[4],A[3]],[B[4],B[3]]);}});
 let M=[],B=[];Q.forEach(q=>{if(q.t===2){if(q.a[1]>q.b[1])[q.a,q.b]=[q.b,q.a];if(q.L<2.4)M.push(q);}else if((q.t||q.vt>.85)&&q.L>.35)B.push(q);});
 /* montante partido em dois pelo corte do casco: as partes voltam a ser uma peça */
 M.sort((p,q)=>p.a[1]-q.a[1]);M.forEach(m=>{if(m.fora)return;for(let k=0;k<3;k++){const n=M.find(n=>n!==m&&!n.fora&&Math.abs(n.a[1]-m.b[1])<.04&&Math.hypot(n.a[0]-m.b[0],n.a[2]-m.b[2])<.03&&Math.abs(n.w-m.w)<.02);if(!n)break;n.fora=true;m.b=n.b;m.T=m.T.concat(n.T);m.L=ds(m.a,m.b);}});M=M.filter(m=>!m.fora&&m.L>.3&&m.L<2.4);
 /* cruzamento de um montante com uma barra: devolve a altura */
 const cz=(m,b)=>{const dx=b.b[0]-b.a[0],dz=b.b[2]-b.a[2],l=dx*dx+dz*dz;if(l<.02)return null;const x=(m.a[0]+m.b[0])/2,z=(m.a[2]+m.b[2])/2,u=((x-b.a[0])*dx+(z-b.a[2])*dz)/l,s=.09/Math.sqrt(l);if(u<-s||u>1+s||Math.hypot(b.a[0]+dx*u-x,b.a[2]+dz*u-z)>.075)return null;const y=b.a[1]+(b.b[1]-b.a[1])*Math.max(0,Math.min(1,u));return y>m.a[1]-.06&&y<m.b[1]+.09?y:null;};
 for(let k=0;k<4;k++){M.forEach(m=>{m.c=[];});B.forEach(b=>{b.c=0;});M.forEach(m=>B.forEach(b=>{if(Math.abs(b.a[0]-m.a[0])>b.L+.2)return;const y=cz(m,b);if(y!==null){m.c.push([y,b]);b.c++;}}));/* trechos curtos entre dois postes: valem se continuam uma barra já aceita, na mesma altura e largura */for(let v=0;v<4;v++)B.forEach(b=>{if(b.c)return;const t=B.find(q=>q.c&&Math.abs(q.w-b.w)<.012&&[q.a,q.b].some(p=>ds(p,b.a)<.06||ds(p,b.b)<.06));if(t)b.c=1;});
  const m2=M.filter(m=>m.c.length>1||(m.c.length&&Math.abs(m.c[0][0]-m.b[1])<.1)),b2=B.filter(b=>b.c>0);const fim=m2.length===M.length&&b2.length===B.length;M=m2;B=b2;if(fim)break;}
 /* fitas curtas que completam um montante (o corte do casco parte alguns em dois) */
 const cel=new Map(),ck=(x,z)=>Math.round(x*2)+','+Math.round(z*2);M.forEach(m=>{const x=m.a[0],z=m.a[2];for(let i=-1;i<2;i++)for(let j=-1;j<2;j++){const k=Math.round(x*2)+i+','+(Math.round(z*2)+j);(cel.get(k)||cel.set(k,[]).get(k)).push(m);}});
 const kill=new Map(),mata=(o,i)=>{(kill.get(o)||kill.set(o,new Set()).get(o)).add(i);};M.concat(B).forEach(q=>q.T.forEach(t=>mata(t[0],t[1])));
 src.forEach(o=>{const a=o._p,ix=o.geometry.index,n=ix?ix.count:a.length/3;for(let i=0;i<n;i+=3){const k=[0,1,2].map(j=>(ix?ix.getX(i+j):i+j)*3),y=a[k[0]+1];if(y<20.5)continue;const L=cel.get(ck(a[k[0]],a[k[0]+2]));if(!L)continue;for(const m of L){if(k.every(q=>Math.abs(a[q]-m.a[0])<.04&&Math.abs(a[q+2]-m.a[2])<.04&&a[q+1]>m.a[1]-.5&&a[q+1]<m.b[1]+.06)){mata(o,i);k.forEach(q=>{m.y0=Math.min(m.y0===undefined?m.a[1]:m.y0,a[q+1]);});break;}}}});
 kill.forEach((s,o)=>{const ix=o.geometry.index,p=o.geometry.attributes.position;s.forEach(i=>{if(ix){const v=ix.getX(i);ix.setX(i+1,v);ix.setX(i+2,v);}else [1,2].forEach(j=>p.setXYZ(i+j,p.getX(i),p.getY(i),p.getZ(i)));});(ix||p).needsUpdate=true;});
 /* barras que se seguem na mesma altura formam uma linha só */
 const ends=new Map(),no=p=>{for(const [k,v] of ends)if(ds(v.p,p)<.075)return v;const v={p:p.slice(),L:[]};ends.set(ends.size,v);return v;};B.forEach(b=>{b.n=[no(b.a),no(b.b)];b.n.forEach(v=>v.L.push(b));});
 const usa=new Set(),LN=[],ang=(p,q,r)=>{const a=[q[0]-p[0],q[2]-p[2]],b=[r[0]-q[0],r[2]-q[2]];return Math.abs(Math.atan2(a[0]*b[1]-a[1]*b[0],a[0]*b[0]+a[1]*b[1]));};
 B.forEach(b0=>{if(usa.has(b0))return;usa.add(b0);const L=[b0.n[0],b0.n[1]];let w=b0.w,o=b0.T[0][0];for(const lado of [1,0]){for(;;){const e=lado?L[L.length-1]:L[0],pr=lado?L[L.length-2]:L[1];let bst=null,ba=1.05;e.L.forEach(b=>{if(usa.has(b)||Math.abs(b.w-w)>.014)return;const q=b.n[0]===e?b.n[1]:b.n[0],g=ang(pr.p,e.p,q.p);if(g<ba){ba=g;bst=[b,q];}});if(!bst||L.includes(bst[1]))break;usa.add(bst[0]);lado?L.push(bst[1]):L.unshift(bst[1]);}}LN.push({N:L,w,o});});
 /* curva suave: o canto vira um arco curto, e o montante do canto acompanha o arco em todas as alturas */
 const des=new Map(),dk=p=>Math.round(p[0]*8)+','+Math.round(p[2]*8);
 LN.forEach(l=>{const N=l.N.map(v=>v.p),O=[N[0]];for(let i=1;i<N.length-1;i++){const p=N[i-1],q=N[i],r=N[i+1],g=ang(p,q,r);if(g<.012){O.push(q);continue;}const d=Math.min(g<.65?.55:.16,ds(p,q)*.42,ds(q,r)*.42),A=q.map((e,j)=>e+(p[j]-e)*d/ds(p,q)),C=q.map((e,j)=>e+(r[j]-e)*d/ds(q,r)),k=g<.2?4:7;for(let t=0;t<=k;t++){const u=t/k,v=1-u;O.push(q.map((e,j)=>v*v*A[j]+2*u*v*e+u*u*C[j]));}const m=q.map((e,j)=>.25*A[j]+.5*e+.25*C[j]);if(!des.has(dk(q)))des.set(dk(q),[m[0]-q[0],m[2]-q[2],q]);}O.push(N[N.length-1]);l.P=O;});
 const acha=m=>{const x=m.a[0],z=m.a[2];for(let i=-1;i<2;i++)for(let j=-1;j<2;j++){const d=des.get(Math.round(x*8)+i+','+(Math.round(z*8)+j));if(d&&Math.hypot(d[2][0]-x,d[2][2]-z)<.09)return d;}return null;};
 /* malhas: uma de barras e montantes por grupo do navio; esferas e sapatas em fatias que só aparecem de perto */
 const Gp=new Map(),gp=o=>{let g=Gp.get(o.parent);if(!g)Gp.set(o.parent,g={o,P:[],N:[],I:[],F:new Map()});return g;};
 const tubo=(g,L,r,ld,cap)=>{const b=g.P.length/3,n=L.length;for(let i=0;i<n;i++){const p=L[Math.max(0,i-1)],q=L[Math.min(n-1,i+1)],d=V(q[0]-p[0],q[1]-p[1],q[2]-p[2]).normalize(),u=Math.abs(d.y)>.9?V(1,0,0):V(0,1,0),v=new T.Vector3().crossVectors(d,u).normalize();u.crossVectors(v,d).normalize();for(let j=0;j<ld;j++){const w=j/ld*2*PI,x=Math.cos(w),y=Math.sin(w),k=[u.x*x+v.x*y,u.y*x+v.y*y,u.z*x+v.z*y];g.P.push(L[i][0]+k[0]*r,L[i][1]+k[1]*r,L[i][2]+k[2]*r);g.N.push(...k);}}
  for(let i=0;i<n-1;i++)for(let j=0;j<ld;j++){const A=b+i*ld+j,C=b+i*ld+(j+1)%ld;g.I.push(A,C,A+ld,C,C+ld,A+ld);}if(cap)[0,n-1].forEach((i,s)=>{const c=b+i*ld;for(let j=1;j<ld-1;j++)s?g.I.push(c,c+j,c+j+1):g.I.push(c,c+j+1,c+j);});};
 const ft=(g,x)=>{const k=Math.floor(x/9);return g.F.get(k)||g.F.set(k,[]).get(k);};let nb=0;
 LN.forEach(l=>tubo(gp(l.o),l.P,l.w/2,8,true));
 M.forEach(m=>{const g=gp(m.T[0][0]),d=acha(m),x=(m.a[0]+m.b[0])/2+(d?d[0]:0),z=(m.a[2]+m.b[2])/2+(d?d[1]:0),y0=m.y0===undefined?m.a[1]:m.y0,Y=m.c.map(c=>c[0]).sort((a,b)=>a-b),yt=Y.length&&m.b[1]-Y[Y.length-1]<.12?Y[Y.length-1]:m.b[1],r=Math.min(.026,m.w/2);tubo(g,[[x,y0,z],[x,yt,z]],r,8,true);const F=ft(g,x);let ul=-9;Y.forEach(y=>{if(y-ul<.05)return;ul=y;F.push([x,y,z,0]);nb++;});F.push([x,y0,z,1]);});
 const SP=new T.SphereGeometry(.036,9,6),SB=new T.CylinderGeometry(.046,.052,.02,12);SB.translate(0,.01,0);
 Gp.forEach((g,par)=>{const s=g.o,gm=new T.BufferGeometry();gm.setAttribute('position',new T.Float32BufferAttribute(g.P,3));gm.setAttribute('normal',new T.Float32BufferAttribute(g.N,3));gm.setIndex(g.I);const mt=s.material.clone();mt.side=T.FrontSide;mt.vertexColors=false;
  const o=new T.Mesh(gm,mt);o.userData=Object.assign({},s.userData);o.userData.edge=null;o.userData.real=mt;o.userData.noEdge=true;o.name='GRADES';o.castShadow=s.castShadow;o.receiveShadow=true;root.add(o);o.updateMatrixWorld(true);par.attach(o);meshes.push(o);const id=o.userData.pid;if(id&&byPart[id])byPart[id].push(o);
  const mi=mt.clone();g.F.forEach((L,k)=>{const cx=(k+.5)*9,cy=L.reduce((t,q)=>t+q[1],0)/L.length;[-1,1].forEach(sd=>{const K=L.filter(q=>(q[2]<0?-1:1)===sd);if(!K.length)return;const cc=K.reduce((t,q)=>t+q[2],0)/K.length,lod=new T.LOD(),gg=G();lod.position.set(cx,cy,cc);[0,1].forEach(t=>{const A=K.filter(q=>q[3]===t);if(!A.length)return;const im=new T.InstancedMesh(t?SB:SP,mi,A.length),m4=new T.Matrix4();A.forEach((q,i)=>im.setMatrixAt(i,m4.makeTranslation(q[0]-cx,q[1]-cy,q[2]-cc)));im.frustumCulled=false;im.raycast=()=>{};im.userData.noPick=true;gg.add(im);});
   lod.addLevel(gg,0);lod.addLevel(G(),34);root.add(lod);lod.updateMatrixWorld(true);par.attach(lod);/* fora da vista normal (Blueprint, corte transparente, explodido) os detalhes não entram */const up=lod.update;lod.update=function(c){up.call(this,c);if(S.bp||S.ghost)gg.visible=false;};});});});
 src.forEach(o=>{delete o._p;});GRD.n=[B.length,M.length,nb];
 /* guarda-corpo do posto do operador, na parte giratória dos guindastes (GDX_D): o aro era uma fita alta e os montantes, fitas; o novo gira junto */
 GRD.g=0;root.traverse(o=>{if(!o.isMesh||o.isInstancedMesh||!/^M_(super_76|hdeck_11)(_corte)?$/.test(o.name)||!o.parent||/^G_/.test(o.parent.name)||o.geometry.attributes.position.count>30000)return;GRD.t=(GRD.t||[]);GRD.t.push(o);});
 (GRD.t||[]).forEach(o=>{o._p=rootPos(o);});GDX_D.forEach(D=>{const T_=[],yb=D[2]+2.46,yr=D[2]+3.35;(GRD.t||[]).forEach(o=>{const a=o._p,ix=o.geometry.index,n=ix?ix.count:a.length/3;for(let i=0;i<n;i+=3){const k=[0,1,2].map(j=>ix?ix.getX(i+j):i+j),q=k.map(v=>[a[v*3],a[v*3+1],a[v*3+2]]);if(kk(q[0])===kk(q[1])||!q.every(p=>{const r=Math.hypot(p[0]-D[0],p[2]-D[1]);return r>1.2&&r<1.62&&p[1]>yb-.05&&p[1]<yr+.13;}))continue;T_.push([i,q,o]);}});
  const alto=T_.filter(t=>t[1].every(p=>p[1]>yr-.02)),pe=T_.filter(t=>t[1].some(p=>p[1]<yr-.1)&&t[1].some(p=>p[1]>yb+.1));if(alto.length<12||!pe.length)return;const o=alto[0][2];
  /* linha do aro: as colunas de vértices em ordem de rumo, a partir da maior abertura */const C=new Map();alto.forEach(t=>t[1].forEach(p=>C.set(Math.round(p[0]*200)+','+Math.round(p[2]*200),[p[0],yr+.045,p[2]])));let A=[...C.values()].map(p=>[Math.atan2(p[2]-D[1],p[0]-D[0]),p]).sort((p,q)=>p[0]-q[0]),mg=0,mi=0;A.forEach((e,i)=>{const f=A[(i+1)%A.length],d=(f[0]-e[0]+2*PI)%(2*PI);if(d>mg){mg=d;mi=i+1;}});A=A.slice(mi).concat(A.slice(0,mi));const P=[];A.forEach(e=>{if(!P.length||ds(e[1],P[P.length-1])>.06)P.push(e[1]);});
  const X=[];pe.forEach(t=>t[1].forEach(p=>{let e=X.find(e=>Math.hypot(e[0]/e[2]-p[0],e[1]/e[2]-p[2])<.16);if(!e)X.push(e=[0,0,0]);e[0]+=p[0];e[1]+=p[2];e[2]++;}));
  T_.filter(t=>alto.includes(t)||pe.includes(t)).forEach(t=>{const g0=t[2].geometry,ix=g0.index,p=g0.attributes.position;if(ix){const v=ix.getX(t[0]);ix.setX(t[0]+1,v);ix.setX(t[0]+2,v);ix.needsUpdate=true;}else{[1,2].forEach(j=>p.setXYZ(t[0]+j,p.getX(t[0]),p.getY(t[0]),p.getZ(t[0])));p.needsUpdate=true;}});
  const g={P:[],N:[],I:[]};tubo(g,P,.03,10,true);X.forEach(e=>{const x=e[0]/e[2],z=e[1]/e[2];tubo(g,[[x,yb-.02,z],[x,yr+.045,z]],.026,10,true);});const gm=new T.BufferGeometry();gm.setAttribute('position',new T.Float32BufferAttribute(g.P,3));gm.setAttribute('normal',new T.Float32BufferAttribute(g.N,3));gm.setIndex(g.I);const mt=o.material.clone();mt.side=T.FrontSide;mt.vertexColors=false;const m=new T.Mesh(gm,mt);m.userData=Object.assign({},o.userData);m.userData.edge=null;m.userData.real=mt;m.userData.noEdge=true;m.name='GRADES_g';m.castShadow=o.castShadow;m.receiveShadow=true;root.add(m);m.updateMatrixWorld(true);o.parent.attach(m);meshes.push(m);const id=m.userData.pid;if(id&&byPart[id])byPart[id].push(m);GRD.g++;});(GRD.t||[]).forEach(o=>{delete o._p;});delete GRD.t;})();

/* ===== ACABAMENTO DAS ESCADAS EXTERNAS ORIGINAIS =====
   O modelo tem chapas sem volume. Reconhecemos somente lances com degraus
   retangulares repetidos na mesma direção, elevação e largura. Nenhuma
   escada, piso caminhável ou ligação nova: a altura e posição dos pisos
   continuam as do modelo. Acabamento metálico é uma aproximação visual. */
const ESC_EXT={lances:0,degraus:0,banzos:0,corrimaos:0};
const eeAdd=(a,b)=>a.map((x,i)=>x+b[i]),eeSub=(a,b)=>a.map((x,i)=>x-b[i]),eeMul=(a,k)=>a.map(x=>x*k),eeDot=(a,b)=>a.reduce((s,x,i)=>s+x*b[i],0),eeLen=a=>Math.hypot(...a),eeDist=(a,b)=>eeLen(eeSub(a,b)),eeMid=(a,b)=>eeMul(eeAdd(a,b),.5);
const eeNorm=a=>{const d=eeLen(a);return d>1e-6?eeMul(a,1/d):[0,0,0];};
const eeCanon=a=>{const i=a.findIndex(x=>Math.abs(x)>.0001);return i>=0&&a[i]<0?eeMul(a,-1):a;};
/* Dois triângulos complementares são exigidos para cada retângulo.
   Não aproxima placas grandes, pisos antigos, polígonos curvos ou degraus maciços. */
function eeRect(p){
 const E=[[0,1],[1,2],[2,0]].map(([a,b])=>({a,b,d:eeDist(p[a],p[b])})).sort((a,b)=>b.d-a.d),A=p[E[0].a],B=p[E[0].b],C=p[3-E[0].a-E[0].b],a=eeSub(A,C),b=eeSub(B,C),la=eeLen(a),lb=eeLen(b);
 if(Math.min(la,lb)<.022||Math.max(la,lb)>7.5||Math.abs(eeDot(a,b))>la*lb*.065)return null;
 const u=eeCanon(eeNorm(la>=lb?a:b)),v=eeCanon(eeNorm(la>=lb?b:a)),c=eeMid(A,B);
 return {c,u,v,l:Math.max(la,lb),s:Math.min(la,lb),corner:eeSub(C,c)};
}
function eePair(rows){
 const map=new Map(),out=[],K=(a,k)=>a.map(x=>Math.round(x*k)).join(',');
 for(const r of rows){const q=r.r,k=K(q.c,80)+'|'+Math.round(q.l*80)+'|'+Math.round(q.s*80),L=map.get(k)||[];
  let e=L.find(t=>Math.abs(eeDot(t.u,q.u))>.995&&eeDist(t.c,q.c)<.015&&Math.abs(t.l-q.l)<.018&&Math.abs(t.s-q.s)<.018);
  if(!e){e={...q,rows:[],complete:false};L.push(e);map.set(k,L);}
  if(e.rows.some(t=>eeDist(t.r.corner,eeMul(q.corner,-1))<.032))e.complete=true;e.rows.push(r);
 }
 for(const L of map.values())for(const e of L)if(e.complete)out.push(e);
 return out;
}
/* A sequência precisa de quatro degraus, todos com a subida e a passada
   constantes. Placas já espessas (dois planos paralelos muito próximos) ficam de fora. */
function eeFlights(treads){
 const bins=new Map(),key=(x,z)=>Math.floor(x/.5)+','+Math.floor(z/.5),near=q=>{const i=Math.floor(q.c[0]/.5),j=Math.floor(q.c[2]/.5),L=[];for(let a=-1;a<=1;a++)for(let b=-1;b<=1;b++)L.push(...(bins.get((i+a)+','+(j+b))||[]));return L;};
 for(const q of treads){const k=key(q.c[0],q.c[2]);(bins.get(k)||bins.set(k,[]).get(k)).push(q);}
 for(const q of treads){q.solid=near(q).some(p=>p!==q&&Math.abs(p.c[1]-q.c[1])>.009&&Math.abs(p.c[1]-q.c[1])<.105&&Math.hypot(p.c[0]-q.c[0],p.c[2]-q.c[2])<.025&&Math.abs(p.l-q.l)<.035&&Math.abs(p.s-q.s)<.035);}
 const L=treads.filter(q=>!q.solid).sort((a,b)=>a.c[1]-b.c[1]),used=new Set(),runs=[];
 const next=(q,prev)=>{let best=null,b=1e9;for(const p of near(q)){if(p===q||p.solid||used.has(p)||Math.abs(p.l-q.l)>.075||Math.abs(p.s-q.s)>.09||Math.abs(eeDot(q.u,p.u))<.992)continue;
  const d=eeSub(p.c,q.c),h=d[1],along=eeDot(d,q.v),across=Math.abs(eeDot(d,q.u)),step=Math.abs(along);
  if(h<.115||h>.365||step<.10||step>.49||across>.045||step<q.s*.64||step>q.s*1.62)continue;
  if(prev&&(Math.sign(along)!==Math.sign(prev.along)||Math.abs(h-prev.h)>.038||Math.abs(along-prev.along)>.052))continue;
  const score=across*3+Math.abs(step-q.s)+Math.abs(p.l-q.l)+(prev?Math.abs(prev.h-h)+Math.abs(prev.along-along):0);if(score<b){b=score;best={p,h,along};}}
 return best;};
 for(const q of L){if(used.has(q))continue;let a=q,p=next(q,null);if(!p)continue;const seq=[q],prev={h:p.h,along:p.along};
  while(p&&seq.length<34&&!seq.includes(p.p)){seq.push(a=p.p);p=next(a,prev);}
  if(seq.length<4)continue;
  const n=seq.length-1,d=eeSub(seq[n].c,q.c),run=eeNorm([d[0],0,d[2]]),along=eeLen([d[0],0,d[2]]),h=d[1]/n;
  if(along<.33||eeDist(eeMul(run,along),[d[0],0,d[2]])>.03||Math.abs(eeDot(run,q.u))>.075)continue;
  // Uma mesma escada não pode ser modelada duas vezes.
  seq.forEach(t=>used.add(t));runs.push({seq,run,lat:q.u,base:q.c,len:along,rise:h,step:along/n,w:seq.reduce((s,t)=>s+t.l,0)/seq.length,depth:seq.reduce((s,t)=>s+t.s,0)/seq.length});
 }
 return runs;
}
function eeLocal(f,p){const d=eeSub(p,f.base),x=eeDot(d,f.run),z=eeDot(d,f.lat);return {x,z,y:d[1]-x*f.rise/f.step};}
function eeSide(f,p){const q=eeLocal(f,p);return q.x>=-f.depth*.5-.20&&q.x<=f.len+f.depth*.5+.20&&Math.abs(Math.abs(q.z)-f.w*.5)<.12?q:null;}
function eeModel(){
 if(!GL||typeof rootPos!=='function')return;root.updateMatrixWorld(true);
 const src=[],uses=new Map();root.traverse(o=>{if(o.isMesh&&o.geometry)uses.set(o.geometry,(uses.get(o.geometry)||0)+1);});root.traverse(o=>{if(!o.isMesh||o.isInstancedMesh||!o.geometry?.attributes?.position||Array.isArray(o.material)||!/^M_(super_76|hdeck_11)(_corte)?$/.test(o.name||'')||!/^G_/.test(o.parent?.name||'')||uses.get(o.geometry)!==1)return;
  const p=o.geometry.attributes.position,ix=o.geometry.index||{count:p.count,getX:i=>i};src.push({o,P:rootPos(o),ix});});
 const rows=[],bars=[],scan=(r,fn)=>{const {o,P,ix}=r;for(let i=0;i<ix.count;i+=3){const ids=[ix.getX(i),ix.getX(i+1),ix.getX(i+2)];if(ids[0]===ids[1]||ids[1]===ids[2]||ids[2]===ids[0])continue;
  const p=ids.map(j=>[P[j*3],P[j*3+1],P[j*3+2]]);if(p.some(q=>q[1]<20.5)||p.every(q=>q[0]>3.5&&q[0]<10.2&&Math.abs(q[2])<2.7&&q[1]>29.5))continue;fn({o,i,p});}};
 // A escada da bitácula Kelvin já tem reconstrução própria e não entra neste processo.
 for(const r of src)scan(r,t=>{const y=t.p.map(p=>p[1]),h=Math.max(...y)-Math.min(...y),flat=h<.012;if(!flat&&(h<.10||h>6.5))return;const q=eeRect(t.p);if(!q)return;
  if(flat&&q.l>=.42&&q.l<=2.25&&q.s>=.105&&q.s<=.52&&q.l/q.s>=1.65){t.r=q;rows.push(t);}
  else if(!flat&&q.s>=.025&&q.s<=.135&&q.l>=.40&&Math.abs(q.u[1])>.16&&Math.abs(q.u[1])<.88&&q.l/q.s>4){t.r=q;bars.push(t);}});
 const flights=eeFlights(eePair(rows));if(!flights.length)return;
 const groups=new Map(),kill=new Map(),remove=t=>{(kill.get(t.o)||kill.set(t.o,new Set()).get(t.o)).add(t.i);};
 const gp=o=>{let g=groups.get(o.parent);if(!g){g={o,paint:[],piso:[]};groups.set(o.parent,g);}return g;};
 const vec=q=>V(...q),up=V(0,1,0);
 function box(L,c,x,y,z,u){const g=new T.BoxGeometry(x,y,z),a=Math.atan2(-u[2],u[0]);g.rotateY(a);g.translate(...c);L.push(g);}
 function tube(L,a,b,r,n=10){const d=vec(eeSub(b,a)),g=new T.CylinderGeometry(r,r,d.length(),n);g.applyMatrix4(new T.Matrix4().makeRotationFromQuaternion(new T.Quaternion().setFromUnitVectors(up,d.normalize())));g.translate(...eeMid(a,b));L.push(g);}
 // Prisma fechado, a partir da chapa efetivamente presente no modelo.
 function prism(L,p,n){const A=p.map(v=>eeSub(v,n)),B=p.map(v=>eeAdd(v,n)),m=eeMul(p.reduce(eeAdd,[0,0,0]),1/3),P=[];
  const f=(a,b,c)=>{const h=vec(eeSub(b,a)).cross(vec(eeSub(c,a))),center=eeSub(eeMul(eeAdd(eeAdd(a,b),c),1/3),m);if(h.dot(vec(center))<0)[b,c]=[c,b];P.push(...a,...b,...c);};
  f(A[0],A[1],A[2]);f(B[0],B[1],B[2]);for(let i=0;i<3;i++){const j=(i+1)%3;f(A[i],A[j],B[j]);f(A[i],B[j],B[i]);}
  const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(P,3));g.computeVertexNormals();g.setAttribute('uv',new T.Float32BufferAttribute(new Float32Array(P.length/3*2),2));L.push(g);}
 for(const f of flights){for(const t of f.seq){const g=gp(t.rows[0].o),c=t.c.slice(),th=.032;c[1]-=th/2;box(g.piso,c,t.l,th,t.s,t.u);
   // focinho arredondado de metal no bordo inferior da pisada, sem mudar o piso superior
   const a=eeAdd(eeAdd(t.c,eeMul(f.run,-t.s*.5+.013)),[0,-.015,0]);tube(g.paint,eeAdd(a,eeMul(t.u,-t.l*.5)),eeAdd(a,eeMul(t.u,t.l*.5)),.014,8);t.rows.forEach(remove);ESC_EXT.degraus++;}
  ESC_EXT.lances++;}
 // Busca as chapas laterais ainda planas. Só engrossa a peça real quando
 // ocupa boa parte do lance e o desenho coincide com a inclinação dos degraus.
 const sides=flights.map(f=>[[],[]]),bounds=flights.map(f=>{const Q=f.seq.map(t=>t.c);return [Math.min(...Q.map(p=>p[0]))-f.w/2-.5,Math.max(...Q.map(p=>p[0]))+f.w/2+.5,Math.min(...Q.map(p=>p[2]))-f.w/2-.5,Math.max(...Q.map(p=>p[2]))+f.w/2+.5,f.base[1]-.65,f.base[1]+f.rise*(f.seq.length-1)+.5];});for(const r of src)scan(r,t=>{if(kill.get(t.o)?.has(t.i))return;const p=t.p[0];for(let i=0;i<flights.length;i++){const b=bounds[i];if(p[0]<b[0]||p[0]>b[1]||p[2]<b[2]||p[2]>b[3]||p[1]<b[4]||p[1]>b[5])continue;const f=flights[i],q=t.p.map(p=>eeSide(f,p));if(q.some(p=>!p))continue;
   const y=q.map(p=>p.y),x=q.map(p=>p.x),z=q.map(p=>p.z),dz=Math.max(...z)-Math.min(...z);if(dz>.022||Math.min(...y)<-.34||Math.max(...y)>.14||Math.max(...x)-Math.min(...x)<.38||Math.max(...y)-Math.min(...y)<.025)continue;
   if(z.some(v=>Math.sign(v)!==Math.sign(z[0])))continue;sides[i][z[0]>0?1:0].push({t,x,z});break;}});
 flights.forEach((f,i)=>sides[i].forEach(L=>{if(L.length<2)return;const x=L.flatMap(q=>q.x),z=L.flatMap(q=>q.z);if(Math.max(...x)-Math.min(...x)<f.len*.68||Math.max(...z)-Math.min(...z)>.037)return;
  for(const e of L){prism(gp(e.t.o).paint,e.t.p,eeMul(f.lat,.014));remove(e.t);}ESC_EXT.banzos++;}));
 // Os corrimãos arredondados existentes continuam intactos. Apenas as
 // fitas diagonais restantes, comprovadas pelos mesmos degraus, viram tubos.
 for(const b of eePair(bars)){if(b.rows.some(t=>kill.get(t.o)?.has(t.i)))continue;const a=eeAdd(b.c,eeMul(b.u,-b.l/2)),z=eeAdd(b.c,eeMul(b.u,b.l/2));
  const f=flights.find(f=>{const A=eeSide(f,a),B=eeSide(f,z);return A&&B&&Math.sign(A.z)===Math.sign(B.z)&&Math.abs(A.y-B.y)<.20&&Math.min(A.y,B.y)>.62&&Math.max(A.y,B.y)<1.35;});if(!f)continue;
  tube(gp(b.rows[0].o).paint,a,z,Math.max(.018,Math.min(.036,b.s*.45)),10);b.rows.forEach(remove);ESC_EXT.corrimaos++;}
 // Lotes por grupo original: poucas chamadas de desenho; nenhuma nova
 // lâmpada, sombra dinâmica dedicada, animação ou operação a cada quadro.
 const materials={paint:new T.MeshStandardMaterial({color:0xc7c6bb,roughness:.62,metalness:.08,clippingPlanes:CLIP}),piso:new T.MeshStandardMaterial({color:0xe4e1d6,map:plateT,roughness:.88,metalness:.06,clippingPlanes:CLIP})};
 function merge(L){const P=[],N=[],U=[];for(const ge of L){const g=ge.index?ge.toNonIndexed():ge;P.push(g.attributes.position.array);N.push(g.attributes.normal.array);U.push(g.attributes.uv.array);}
  const join=A=>{const out=new Float32Array(A.reduce((n,a)=>n+a.length,0));let k=0;for(const a of A){out.set(a,k);k+=a.length;}return out;};
  const ge=new T.BufferGeometry();ge.setAttribute('position',new T.BufferAttribute(join(P),3));ge.setAttribute('normal',new T.BufferAttribute(join(N),3));ge.setAttribute('uv',new T.BufferAttribute(join(U),2));ge.computeBoundingSphere();return ge;}
 // Monta todas as geometrias antes de alterar os triângulos de origem.
 const built=[];groups.forEach((g,par)=>{for(const k of ['paint','piso']){if(!g[k].length)continue;const m=new T.Mesh(merge(g[k]),materials[k]);m.name='ESC_EXT_'+k;m.userData=Object.assign({},g.o.userData,{edge:null,real:materials[k],noEdge:true});m.castShadow=g.o.castShadow;m.receiveShadow=true;built.push({m,par});}});
 if(!built.length)return;
 for(const {m,par} of built){root.add(m);m.updateMatrixWorld(true);par.attach(m);meshes.push(m);const id=m.userData.pid;if(id&&byPart[id])byPart[id].push(m);}
 for(const [o,L]of kill){const ix=o.geometry.index,p=o.geometry.attributes.position;for(const i of L){if(ix){const v=ix.getX(i);ix.setX(i+1,v);ix.setX(i+2,v);}else for(const j of [1,2])p.setXYZ(i+j,p.getX(i),p.getY(i),p.getZ(i));}(ix||p).needsUpdate=true;}
}
try{eeModel();}catch(err){console.warn('Acabamento das escadas externas indisponível',err);}
