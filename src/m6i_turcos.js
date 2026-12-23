
/* ===== MÓDULO 6i - manivelas dos turcos Welin =====
   No turco Welin a manivela gira um fuso, que empurra o quadrante dentado sobre a cremalheira. O modelo traz, em 14 dos 20 postos, a manivela dupla
   (eixo de dentro para fora do navio) e duas rodas raiadas. Um toque dá algumas voltas: a manivela gira no próprio eixo e as rodas acompanham, mais devagar.
   O turco não avança, porque o bote continua peado nos calços. Relação de engrenagem e giro das rodas são interpretação. */
const DVT={S:[],M:[],on:false};
(function(){if(!GL)return;root.updateMatrixWorld(true);let par=null;const src=[];root.traverse(o=>{if(o.geometry&&/^M_super_(5|76)$/.test(o.name||'')&&(o.isMesh||o.isLineSegments)&&o.geometry.index){src.push(o);if(o.parent&&o.parent.name==='G_super')par=o.parent;}});if(!par)return;
 const c_=(c,a)=>(c.b.min[a]+c.b.max[a])/2,d_=(c,a)=>c.b.max[a]-c.b.min[a],side=c=>Math.abs(c_(c,'z'))>11&&Math.abs(c_(c,'z'))<12&&c_(c,'y')>29&&c_(c,'y')<31,isH=c=>c.n===150&&side(c)&&d_(c,'y')>.45&&d_(c,'y')<.6&&d_(c,'z')<.4,isW=c=>c.n===216&&side(c)&&d_(c,'x')<.05&&d_(c,'y')>.28&&d_(c,'y')<.33;
 src.forEach(m=>{if(!m.isMesh)return;compInfo(m).C.forEach(c=>{if(c.gone||!isH(c))return;const x=c_(c,'x'),s=Math.sign(c_(c,'z'));if(!DVT.S.some(q=>Math.abs(q.x-x)<.3&&q.s===s))DVT.S.push({x,s,y:c_(c,'y'),z:c_(c,'z'),wy:0,wz:0,a:0,w:0,n:0,tk:0});});});if(!DVT.S.length)return;
 /* grupo cujo referencial é o do navio, preso à superestrutura */const H=G();par.add(H);new T.Matrix4().copy(par.matrixWorld).invert().multiply(root.matrixWorld).decompose(H.position,H.quaternion,H.scale);
 const at=c=>DVT.S.find(q=>Math.abs(q.x-c_(c,'x'))<.3&&q.s===Math.sign(c_(c,'z')));
 src.forEach(m=>{if(!m.isMesh)return;[[isH,0],[isW,1]].forEach(([f,k])=>{const pick=c=>{if(!f(c))return false;const q=at(c);if(!q)return false;if(k){q.wy=c_(c,'y');q.wz=c_(c,'z');}return true;};const o=takeComps(m,pick,H);if(!o)return;root.updateMatrixWorld(true);
   /* posições do modelo são inteiros comprimidos: passam a ponto flutuante, no referencial do navio, para o giro sair liso */
   const a=rootPos(o),n=a.length/3,ps=new Float32Array(a.length),st=new Int8Array(n),v=new T.Vector3();for(let i=0;i<n;i++){v.set(a[i*3],a[i*3+1],a[i*3+2]);let b=0,bd=9e9;DVT.S.forEach((q,j)=>{const e=Math.abs(q.x-v.x)+(Math.sign(v.z)===q.s?0:99);if(e<bd){bd=e;b=j;}});st[i]=b;ps[i*3]=v.x;ps[i*3+1]=v.y;ps[i*3+2]=v.z;}
   const g=o.geometry;g.setAttribute('position',new T.BufferAttribute(ps,3));if(g.attributes.normal){g.deleteAttribute('normal');g.computeVertexNormals();}g.computeBoundingBox();g.computeBoundingSphere();o.position.set(0,0,0);o.quaternion.set(0,0,0,1);o.scale.set(1,1,1);o.updateMatrix();o.userData.noEdge=true;o.name='M_turcos';DVT.M.push({o,k,st,p:ps.slice(),nr:g.attributes.normal?g.attributes.normal.array.slice():null});});});
 DVT.S.forEach(q=>{q.c=v3(q.x,q.y,q.z);q.wc=v3(q.x,q.wy,q.wz);tqSpot(H,q.x,q.y+.08,q.z+q.s*.06,.6,.8,.62,()=>dvtGo(q),()=>S.walk==='ponte'&&!S.visit&&Math.hypot(F.p.x-q.x,F.p.z-q.z)<4.6&&Math.abs(F.p.y-q.y)<2);});
 function v3(x,y,z){return new T.Vector3(x,y,z);}})();
/* cada toque soma duas voltas, até seis pendentes */
function dvtGo(q){if(!q.n)tqSnd([['n',.08,900,.07],['t',240,.12,'triangle',.03]]);q.n=Math.min(6,q.n+2);DVT.on=true;}
function dvtStep(dt){if(!DVT.on)return;dt=Math.min(dt,.05);let any=false;DVT.S.forEach((q,j)=>{if(!q.n&&!q.w)return;any=true;const L=q.n*2*PI,tg=Math.min(4.6,Math.sqrt(2*3.2*Math.max(0,L))+.12);q.w+=(tg-q.w)*Math.min(1,dt*3.2);let d=Math.min(L,q.w*dt);q.a+=d;q.n=Math.max(0,q.n-d/(2*PI));if(q.n<.0004){q.a+=q.n*2*PI;q.n=0;q.w=0;}
  const k=Math.floor(q.a/(PI/5));if(k!==q.tk){q.tk=k;tqSnd([['n',.022,2100+k%2*500,.03],['t',k%2?330:290,.03,'triangle',.012]]);}
  DVT.M.forEach(M=>{const p=M.o.geometry.attributes.position,nr=M.o.geometry.attributes.normal,A=M.k?q.a*.4*q.s:q.a*q.s,c=Math.cos(A),s=Math.sin(A),C=M.k?q.wc:q.c;for(let i=0;i<M.st.length;i++){if(M.st[i]!==j)continue;const x=M.p[i*3]-C.x,y=M.p[i*3+1]-C.y,z=M.p[i*3+2]-C.z;if(M.k){p.setXYZ(i,C.x+x,C.y+y*c-z*s,C.z+y*s+z*c);if(nr)nr.setXYZ(i,M.nr[i*3],M.nr[i*3+1]*c-M.nr[i*3+2]*s,M.nr[i*3+1]*s+M.nr[i*3+2]*c);}else{p.setXYZ(i,C.x+x*c-y*s,C.y+x*s+y*c,C.z+z);if(nr)nr.setXYZ(i,M.nr[i*3]*c-M.nr[i*3+1]*s,M.nr[i*3]*s+M.nr[i*3+1]*c,M.nr[i*3+2]);}}p.needsUpdate=true;if(nr)nr.needsUpdate=true;});});if(!any)DVT.on=false;}
