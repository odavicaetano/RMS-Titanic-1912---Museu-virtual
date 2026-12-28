/* ================= COSTADO CONTÍNUO =================
   O costado do modelo é correto na forma, mas feito de triângulos longos: cada um recebia a luz por inteiro e, com o sol rasante, a proa virava um mosaico de cunhas.
   Fazer a média das normais dos vizinhos (v247) não resolve, porque herda o desenho dos triângulos. Aqui:
   1. uma superfície curva (quadrática local, por mínimos quadrados) é ajustada a amostras espalhadas por igual na chapa, e dá a normal de cada ponto;
   2. onde a chapa curva entre dois vértices, a aresta é dividida e o meio acompanha a curvatura (no máximo 8 cm; até 40 cm no bojo da popa, que era o trecho mais anguloso), só em chapa livre. TODOS os vértices originais ficam onde estavam:
      vigias, portas, nome, escovéns, friso dourado e linha d'água não saem do lugar;
   3. quinas verdadeiras (roda de proa, rebaixos, portas) conservam a normal original. A borda branca só ganha a normal: não se curva.
   As chapas e a tinta são tratadas depois, em cstChapas. */
/* altura do friso dourado ao longo do navio (curva do tosamento, medida na malha) */
const ptTosa=x=>{x/=100;return (((PT_C[0]*x+PT_C[1])*x+PT_C[2])*x+PT_C[3])*x+PT_C[4];},PT_C=[.3512,-.268,1.1206,.7327,21.0985];
const CST={L:3.5,DOBRA:Math.cos(28*PI/180),st:{}};
function cstPeca(src,g,nome,extra){const o=new T.Mesh(g,src.material);o.name=nome;o.userData=Object.assign({},src.userData,{edge:null,real:src.userData.real,noEdge:true},extra||{});o.castShadow=src.castShadow;o.receiveShadow=src.receiveShadow;o.layers.mask=src.layers.mask;
 o.position.copy(src.position);o.quaternion.copy(src.quaternion);o.scale.copy(src.scale);src.parent.add(o);o.updateMatrixWorld(true);meshes.push(o);const id=o.userData.pid;if(id&&byPart[id])byPart[id].push(o);return o;}
/* cópia da malha com outro índice; os atributos continuam os mesmos */
function cstIdx(g,ids){const z=new T.BufferGeometry();Object.keys(g.attributes).forEach(k=>z.setAttribute(k,g.attributes[k]));z.setIndex(new T.BufferAttribute(g.attributes.position.count>65535?new Uint32Array(ids):new Uint16Array(ids),1));z.computeBoundingSphere();return z;}
/* a faixa branca só é curva nas pontas; no resto as chapas planas do modelo já estão certas */
const cstPonta=x=>x>103.5||x<-106;
const campo_={d:0};/* distância do último ponto pedido à superfície */
/* normal da superfície ajustada às amostras (S: x,y,z,nx,ny,nz) em torno do ponto */
function cstCampo(S){const R=CST.L,C=R*1.6,H=new Map(),ck=(i,j,k)=>(i+200)*1048576+(j+200)*1024+(k+200);for(let s=0;s<S.length;s+=6){const k=ck(Math.floor(S[s]/C),Math.floor(S[s+1]/C),Math.floor(S[s+2]/C));let l=H.get(k);if(!l)H.set(k,l=[]);l.push(s);}
 const A=new Float64Array(42),nb=[],wt=[];
 return (x,y,z,o)=>{const ci=Math.floor(x/C),cj=Math.floor(y/C),cl=Math.floor(z/C);nb.length=wt.length=0;let nx=0,ny=0,nz=0;
  for(let i=ci-1;i<=ci+1;i++)for(let j=cj-1;j<=cj+1;j++)for(let k=cl-1;k<=cl+1;k++){const l=H.get(ck(i,j,k));if(!l)continue;for(const s of l){const a=S[s]-x,b=S[s+1]-y,c=S[s+2]-z,d=a*a+b*b+c*c;if(d>C*C)continue;const f=S[s+3]*o[0]+S[s+4]*o[1]+S[s+5]*o[2];if(f<.5)continue;const w=Math.exp(-2*d/(R*R));nb.push(s);wt.push(w);nx+=S[s+3]*w;ny+=S[s+4]*w;nz+=S[s+5]*w;}}
  if(nb.length<14)return null;let q=1/Math.hypot(nx,ny,nz);nx*=q;ny*=q;nz*=q;let tx=1-nx*nx,ty=-nx*ny,tz=-nx*nz;q=1/Math.max(1e-6,Math.hypot(tx,ty,tz));tx*=q;ty*=q;tz*=q;const bx=ny*tz-nz*ty,by=nz*tx-nx*tz,bz=nx*ty-ny*tx;
  A.fill(0);const m=[1,0,0,0,0,0];for(let e=0;e<nb.length;e++){const s=nb[e],w=wt[e],a=S[s]-x,b=S[s+1]-y,c=S[s+2]-z,u=a*tx+b*ty+c*tz,v=a*bx+b*by+c*bz,h=a*nx+b*ny+c*nz;m[1]=u;m[2]=v;m[3]=u*u;m[4]=u*v;m[5]=v*v;for(let i=0;i<6;i++){const wm=w*m[i];for(let j=i;j<6;j++)A[i*7+j]+=wm*m[j];A[i*7+6]+=wm*h;}}
  for(let i=0;i<6;i++){A[i*7+i]+=1e-5;for(let j=0;j<i;j++)A[i*7+j]=A[j*7+i];}
  for(let i=0;i<6;i++){const p=A[i*7+i];if(Math.abs(p)<1e-9)return null;for(let r=i+1;r<6;r++){const f=A[r*7+i]/p;for(let k=i;k<7;k++)A[r*7+k]-=f*A[i*7+k];}}
  const c=[0,0,0,0,0,0];for(let i=5;i>=0;i--){let v=A[i*7+6];for(let j=i+1;j<6;j++)v-=A[i*7+j]*c[j];c[i]=v/A[i*7+i];}
  campo_.d=c[0];const ax=nx-tx*c[1]-bx*c[2],ay=ny-ty*c[1]-by*c[2],az=nz-tz*c[1]-bz*c[2];q=1/Math.hypot(ax,ay,az);return[ax*q,ay*q,az*q];};}
/* faixa branca da popa: parede quase vertical, dobrada em planta. A normal é a média das chapas vizinhas em planta, sem olhar a altura */
const cstFx={S:null,L:[]};
function cstFaixa(S,x,z,o){if(cstFx.S!==S){cstFx.S=S;cstFx.L=[];for(let s=0;s<S.length;s+=6)if(S[s]<-98&&S[s+1]>ptTosa(S[s])+.06&&Math.abs(S[s+4])<.3)cstFx.L.push(S[s],S[s+2],S[s+3],S[s+4],S[s+5]);}
 const Q=cstFx.L;let a=0,b=0,c=0;for(let s=0;s<Q.length;s+=5){const dx=Q[s]-x,dz=Q[s+1]-z,d=dx*dx+dz*dz;if(d>16||Q[s+2]*o[0]+Q[s+4]*o[2]<.2)continue;const w=Math.exp(-d/3.2);a+=Q[s+2]*w;b+=Q[s+3]*w;c+=Q[s+4]*w;}const l=Math.hypot(a,b,c);return l>1e-4?[a/l,b/l,c/l]:null;}
function cstLado(L){const sg=L==='S'?1:-1,src=[];root.traverse(o=>{if(!o.isMesh||!o.geometry.attributes.position)return;const g=o.parent.name,mt=o.userData.real&&o.userData.real.name;
  if(g==='G_hull'+L&&(new RegExp('^M_hull'+L+'(_[789])?$').test(o.name)||/_corte$/.test(o.name)&&/^(material_22|distortfin1|edge_color215175120255|material_2)$/.test(mt))||g==='G_hdeck'&&(o.name==='M_hull'+L+'_9'||o.name==='M_hdeck_13'/* o miolo do bojo da popa está na malha dos cabeços */)){if(!o.geometry.index){const n=o.geometry.attributes.position.count,q=o.geometry.clone();q.setIndex(new T.BufferAttribute(n>65535?Uint32Array.from({length:n},(_,i)=>i):Uint16Array.from({length:n},(_,i)=>i),1));o.geometry=q;}src.push(o);}});if(!src.length)return;
 const V=[],VK=new Map(),vid=(x,y,z)=>{const k=(Math.round(x*200)+30000)*4294967296+(Math.round(y*200)+2000)*65536+Math.round(z*200)+4000;let v=VK.get(k);if(v===undefined){v=V.length/3;VK.set(k,v);V.push(x,y,z);}return v;};
 /* tudo o que está assentado na chapa (vigias, letras, portas, escovéns): perto disso ela não se curva */
 const obs=new Map();root.traverse(o=>{if(!o.isMesh||o.isInstancedMesh||!/^G_hull/.test(o.parent.name||'')||!o.name.startsWith('M_')||/^M_super_7[678]_corte$/.test(o.name))return;_CI.delete(o);const I=compInfo(o);I.C.forEach(c=>{const b=c.b;if(b.max.x-b.min.x>14||o.name==='M_hdeck_13'&&b.min.y<21&&b.max.x-b.min.x>1||/^M_hull[PS]_9$/.test(o.name)&&o.parent.name==='G_hdeck')return;for(let i=Math.floor((b.min.x-6)/4);i<=Math.floor((b.max.x+6)/4);i++)(obs.get(i)||obs.set(i,[]).get(i)).push(b);});_CI.delete(o);});
 const livre=(x,y,z,m)=>x<124&&(x>-121||y<23)&&!(obs.get(Math.floor(x/4))||[]).some(b=>x>b.min.x-m&&x<b.max.x+m&&y>b.min.y-m&&y<b.max.y+m&&z>b.min.z-m&&z<b.max.z+m);
 let TR=[];/* [vértices, malha, normal da face] */const plan=[];
 src.forEach((o,m)=>{_CI.delete(o);const a=rootPos(o),ix=o.geometry.index.array,I=compInfo(o),area=new Float64Array(I.C.length),nt=ix.length/3,F=new Float32Array(nt*4);
  for(let t=0;t<nt;t++){const i=ix[t*3]*3,j=ix[t*3+1]*3,k=ix[t*3+2]*3,ux=a[j]-a[i],uy=a[j+1]-a[i+1],uz=a[j+2]-a[i+2],vx=a[k]-a[i],vy=a[k+1]-a[i+1],vz=a[k+2]-a[i+2],nx=uy*vz-uz*vy,ny=uz*vx-ux*vz,nz=ux*vy-uy*vx,l=Math.hypot(nx,ny,nz);F[t*4+3]=l/2;if(l>1e-9){F[t*4]=nx/l;F[t*4+1]=ny/l;F[t*4+2]=nz/l;}area[I.tc[t]]+=l/2;}
  let best=0;area.forEach((q,i)=>{if(q>area[best])best=i;});const fora=[],dentro=[],resto=[],solto=/_corte$/.test(o.name)||o.parent.name==='G_hdeck',branco=/^edge_color/.test(o.userData.real.name||'');
  for(let t=0;t<nt;t++){const q=[ix[t*3],ix[t*3+1],ix[t*3+2]],nz=F[t*4+2]*sg,ny=F[t*4+1];const cb=I.C[I.tc[t]].b;if((o.name==='M_hdeck_13'?!(cb.min.y<21&&cb.max.x-cb.min.x>1)||(a[q[0]*3+2]+a[q[1]*3+2]+a[q[2]*3+2])*sg<0:solto?area[I.tc[t]]<(cb.max.x<-125?.008:.12):I.tc[t]!==best)||F[t*4+3]<1e-7){resto.push(...q);continue;}
   if(nz>.12||(Math.abs(nz)<=.12&&(ny<-.3||F[t*4]<-.5&&a[q[0]*3]<-121.3))){fora.push(t);const v=q.map(i=>vid(a[i*3],a[i*3+1],a[i*3+2]));if(v[0]===v[1]||v[1]===v[2]||v[0]===v[2]){resto.push(...q);continue;}const lm=Math.max(...[0,1,2].map(e=>{const p=q[e]*3,r=q[(e+1)%3]*3;return Math.hypot(a[p]-a[r],a[p+1]-a[r+1],a[p+2]-a[r+2]);}));TR.push([v[0],v[1],v[2],m,F[t*4],F[t*4+1],F[t*4+2],F[t*4+3],2*F[t*4+3]/lm<.04||a[q[0]*3]<-125&&q.every(k=>Math.abs(a[k*3+2])<.25)?0:branco&&!cstPonta(a[q[0]*3])?2:a[q[0]*3]<-112?.72:CST.DOBRA]);}
   else if(nz<-.12||(Math.abs(nz)<=.12&&(ny>.3&&o.name.length<8||F[t*4]>.5&&a[q[0]*3]<-121.3)))dentro.push(...q);else resto.push(...q);}
  plan.push({o,resto,dentro});});
 /* castelo e tombadilho: acima do plano do modo Explodido, o mesmo costado continua em outra malha */
 const alto=[];root.traverse(o=>{if(!o.isMesh||!/^M_(super_76|hdeck_11_corte|super_76_corte)$/.test(o.name)||o.parent.name!=='G_superPontas')return;const a=rootPos(o),ix=o.geometry.index?o.geometry.index.array:null,n=ix?ix.length:a.length/3,l=[];
  for(let t=0;t<n;t+=3){const q=[0,1,2].map(e=>(ix?ix[t+e]:t+e)*3),x=a[q[0]],y=a[q[0]+1],z=a[q[0]+2]*sg;if(y<24.2||y>26.6||(x<-121?q.reduce((k,i)=>k+a[i+2]*sg,0)<0:z<1)||!q.every(k=>cstPonta(a[k])))continue;const u=[0,1,2].map(j=>a[q[1]+j]-a[q[0]+j]),v=[0,1,2].map(j=>a[q[2]+j]-a[q[0]+j]),c=[u[1]*v[2]-u[2]*v[1],u[2]*v[0]-u[0]*v[2],u[0]*v[1]-u[1]*v[0]],A=Math.hypot(...c);if(A<1e-3||c[2]*sg/A<.15||Math.abs(c[1]/A)>.6)continue;l.push([q,c.map(k=>k/A),A/2]);}
  if(l.length)alto.push([o,a,l]);});
 /* amostras: por igual na área, com sorteio fixo */
 let S=[],sd=7,ac=0;const rnd=()=>{sd=(Math.imul(sd,1664525)+1013904223)>>>0;return sd/4294967296;};
 for(const t of TR){ac+=t[7]*1.5;while(ac>rnd()){ac-=1;const r=Math.sqrt(rnd()),u=rnd(),w=[1-r,r*(1-u),r*u];for(let c=0;c<3;c++)S.push(w[0]*V[t[0]*3+c]+w[1]*V[t[1]*3+c]+w[2]*V[t[2]*3+c]);S.push(t[4],t[5],t[6]);}}
 for(const [,a,l] of alto)for(const [q,n,A] of l){ac+=A*1.5;while(ac>rnd()){ac-=1;const r=Math.sqrt(rnd()),u=rnd(),w=[1-r,r*(1-u),r*u];for(let c=0;c<3;c++)S.push(w[0]*a[q[0]+c]+w[1]*a[q[1]+c]+w[2]*a[q[2]+c]);S.push(...n);}}
 /* a borda-falsa tem duas chapas a palmo uma da outra: só a de fora conta */
 {const C=.6,H=new Map(),K=(i,j,k)=>(i+600)*4194304+(j+200)*2048+k+200;for(let s=0;s<S.length;s+=6)if(S[s+1]>20){const k=K(Math.floor(S[s]/C),Math.floor(S[s+1]/C),Math.floor(S[s+2]/C));(H.get(k)||H.set(k,[]).get(k)).push(s);}
  const N=[];for(let s=0;s<S.length;s+=6){let ok=true;if(S[s+1]>20){const i=Math.floor(S[s]/C),j=Math.floor(S[s+1]/C),k=Math.floor(S[s+2]/C);for(let a=i-1;a<=i+1&&ok;a++)for(let b=j-1;b<=j+1&&ok;b++)for(let c=k-1;c<=k+1&&ok;c++)for(const r of H.get(K(a,b,c))||[]){const dx=S[r]-S[s],dy=S[r+1]-S[s+1],dz=S[r+2]-S[s+2],h=dx*S[s+3]+dy*S[s+4]+dz*S[s+5];if(h>.1&&h<.5&&dx*dx+dy*dy+dz*dz-h*h<.36){ok=false;break;}}}if(ok)for(let e=0;e<6;e++)N.push(S[s+e]);}S=N;}
 /* bojo da popa: a chapa passa de um bordo ao outro; as amostras são espelhadas para a emenda central não virar quina */
 for(let i=0,n=S.length;i<n;i+=6)if(S[i]<-121.2&&Math.abs(S[i+2])<6)S.push(S[i],S[i+1],-S[i+2],S[i+3],S[i+4],-S[i+5]);
 S=new Float32Array(S);const campo=cstCampo(S),NV=[];/* normal ajustada de cada vértice */
 const ori=[];TR.forEach(t=>{for(let e=0;e<3;e++){const o=ori[t[e]]||(ori[t[e]]=[0,0,0]);for(let c=0;c<3;c++)o[c]+=t[4+c]*t[7];}});
 const nov=(v,o)=>{const l=Math.hypot(o[0],o[1],o[2])||1;o=[o[0]/l,o[1]/l,o[2]/l];const X=V[v*3],Y=V[v*3+1],Z=V[v*3+2],r=X<-104&&Y>ptTosa(X)-.42&&o[2]*sg>-.3&&Math.abs(o[1])<.6?cstFaixa(S,X,Z,o):campo(X,Y,Z,o);if(r&&X<-121.2&&Math.abs(Z)<.02){r[2]=0;const q=1/Math.hypot(r[0],r[1]);r[0]*=q;r[1]*=q;}NV[v]=r||null;};
 for(let v=0;v<V.length/3;v++)if(ori[v])nov(v,ori[v]);const quina=new Uint8Array(V.length/3+400000);
 TR.forEach(t=>{for(let e=0;e<3;e++){const n=NV[t[e]];if(!n||n[0]*t[4]+n[1]*t[5]+n[2]*t[6]<t[8])quina[t[e]]=1;}});
 /* divisão adaptativa: decide-se pela aresta, então as duas faces vizinhas se dividem no mesmo ponto e não abre fresta */
 const n0=TR.length;let mxD=0;
 for(let it=0;it<5;it++){const E=new Map(),ek=(a,b)=>a<b?a*2097152+b:b*2097152+a;TR.forEach(t=>{for(let e=0;e<3;e++){const k=ek(t[e],t[(e+1)%3]);E.set(k,(E.get(k)||0)+1);}});const M=new Map();
  E.forEach((n,k)=>{const b=k%2097152,a=(k-b)/2097152,A=NV[a],B=NV[b],dx=V[b*3]-V[a*3],dy=V[b*3+1]-V[a*3+1],dz=V[b*3+2]-V[a*3+2],l=Math.hypot(dx,dy,dz);const fx=V[a*3]<-112&&V[b*3]<-112&&Math.min(V[a*3+1]-ptTosa(V[a*3]),V[b*3+1]-ptTosa(V[b*3]))>-.7;/* faixa branca e friso da popa: malha mais fina */if(l<(fx?.62:1.5)||!A||!B)return;const c=A[0]*B[0]+A[1]*B[1]+A[2]*B[2];if(!fx&&c>.9993&&(l<14||c>.99999))return;
   const meio=n===1&&V[a*3]<-121.2&&V[b*3]<-121.2&&Math.abs(V[a*3+2])<.02&&Math.abs(V[b*3+2])<.02,liso=(n===2||meio)&&Math.max(V[a*3+1]-ptTosa(V[a*3]),V[b*3+1]-ptTosa(V[b*3]))<-.25&&l<12&&livre((V[a*3]+V[b*3])/2,(V[a*3+1]+V[b*3+1])/2,(V[a*3+2]+V[b*3+2])/2,Math.min(.9,.3+l*.3))&&!quina[a]&&!quina[b],p=dx*A[0]+dy*A[1]+dz*A[2],q=dx*B[0]+dy*B[1]+dz*B[2];let ox=0,oy=0,oz=0;if(liso){ox=-(p*A[0]-q*B[0])/8;oy=-(p*A[1]-q*B[1])/8;oz=-(p*A[2]-q*B[2])/8;const h=Math.hypot(ox,oy,oz);const mx=V[a*3]<-112&&V[b*3]<-112?.4:.08;if(h>mx){ox*=mx/h;oy*=mx/h;oz*=mx/h;}mxD=Math.max(mxD,Math.min(h,mx));}
   const v=V.length/3;V.push((V[a*3]+V[b*3])/2+ox,(V[a*3+1]+V[b*3+1])/2+oy,(V[a*3+2]+V[b*3+2])/2+oz);nov(v,[A[0]+B[0],A[1]+B[1],A[2]+B[2]]);if(!NV[v])NV[v]=A;M.set(k,v);});
  if(!M.size)break;const N=[];for(const t of TR){const m=[0,1,2].map(e=>M.get(ek(t[e],t[(e+1)%3]))),r=t.slice(3),n=(m[0]!==undefined)+(m[1]!==undefined)+(m[2]!==undefined);if(!n){N.push(t);continue;}
   if(n===3){N.push([t[0],m[0],m[2],...r],[m[0],t[1],m[1],...r],[m[2],m[1],t[2],...r],[m[0],m[1],m[2],...r]);continue;}
   const f=n===1?m.findIndex(q=>q!==undefined):(m.findIndex(q=>q===undefined)+1)%3,a=t[f],b=t[(f+1)%3],c=t[(f+2)%3],p=m[f];if(n===1){N.push([a,p,c,...r],[p,b,c,...r]);continue;}
   const q=m[(f+1)%3];N.push([p,b,q,...r],[a,p,q,...r],[a,q,c,...r]);}TR=N;}
 /* peças: a chapa de fora, nova; o fundo, que não projeta sombra; e o que sobrou da malha original */
 const NF=[];plan.forEach(({o,resto,dentro},m)=>{const P=[],N=[],I=[],K=new Map(),Mi=new T.Matrix4().copy(root.matrixWorld).invert().multiply(o.matrixWorld).invert(),NM=new T.Matrix3().getNormalMatrix(Mi),p=new T.Vector3();
  for(const t of TR){if(t[3]!==m)continue;for(let e=0;e<3;e++){const v=t[e],fr=V[v*3]<-104&&t[5]<-.2&&V[v*3+1]>ptTosa(V[v*3])-.42,n=fr?(NF[v]||(NF[v]=(r=>{if(r&&V[v*3]<-121.2&&Math.abs(V[v*3+2])<.02){r[2]=0;const q=1/Math.hypot(r[0],r[1]);r[0]*=q;r[1]*=q;}return r;})(campo(V[v*3],V[v*3+1],V[v*3+2],[t[4],t[5],t[6]])))):NV[v],q=n&&n[0]*t[4]+n[1]*t[5]+n[2]*t[6]>=t[8],k=q?(fr?'f'+v:v):'q'+v+','+Math.round(t[4]*50)+','+Math.round(t[5]*50)+','+Math.round(t[6]*50);let i=K.get(k);
    if(i===undefined){i=P.length/3;K.set(k,i);p.set(V[v*3],V[v*3+1],V[v*3+2]).applyMatrix4(Mi);P.push(p.x,p.y,p.z);if(q)p.set(n[0],n[1],n[2]);else p.set(t[4],t[5],t[6]);p.applyMatrix3(NM).normalize();N.push(p.x,p.y,p.z);}I.push(i);}}
  if(!I.length)return;const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(P,3));g.setAttribute('normal',new T.Float32BufferAttribute(N,3));g.setIndex(P.length/3>65535?new T.BufferAttribute(new Uint32Array(I),1):new T.BufferAttribute(new Uint16Array(I),1));g.computeBoundingSphere();
  const og=o.geometry;cstPeca(o,g,o.name+'_liso');{/* fundo: a mesma chapa recuada 3 cm. É o que se vê por dentro nos cortes e fecha, com a mesma cor, as frestas de um pixel entre chapas vizinhas */
   const Q=new Float32Array(P.length),k=.03/new T.Vector3().setFromMatrixScale(new T.Matrix4().copy(Mi).invert()).x;for(let i=0;i<P.length;i++)Q[i]=P[i]-N[i]*k;const f=new T.BufferGeometry();f.setAttribute('position',new T.BufferAttribute(Q,3));f.setAttribute('normal',g.attributes.normal);f.setIndex(new T.BufferAttribute(g.index.array.slice(),1));f.computeBoundingSphere();
   const a=cstPeca(o,f,o.name+'_avesso'),r=a.userData.real,m=r.clone();m.clippingPlanes=r.clippingPlanes;m.side=DS;a.material=m;a.userData.real=m;a.castShadow=false;a.receiveShadow=false;}
  o.geometry=cstIdx(og,resto);if(!resto.length)o.visible=false;_CI.delete(o);});
 for(const [o,a,l] of alto){const g=o.geometry,at=g.attributes.normal,nm=new T.Matrix3().getNormalMatrix(new T.Matrix4().copy(root.matrixWorld).invert().multiply(o.matrixWorld).invert()),v=new T.Vector3(),F=new Float32Array(at.count*3);for(let i=0;i<at.count;i++){v.set(at.getX(i),at.getY(i),at.getZ(i)).normalize();v.toArray(F,i*3);}
  for(const [q,n] of l){const r=q.map(k=>{if(a[k]<-104)return cstFaixa(S,a[k],a[k+2],n);const r=campo(a[k],a[k+1],a[k+2],n);return r&&Math.abs(campo_.d)<.07&&r[0]*n[0]+r[1]*n[1]+r[2]*n[2]>(a[k]<-104?.72:.9)?r:null;});if(r.every(e=>e))q.forEach((k,e)=>v.set(r[e][0],r[e][1],r[e][2]).applyMatrix3(nm).normalize().toArray(F,k));}g.setAttribute('normal',new T.BufferAttribute(F,3));}
 CST.st[L]={antes:n0,depois:TR.length,amostras:S.length/6,curva_cm:+(mxD*100).toFixed(1)};}
if(GL)try{const t0=performance.now();root.updateMatrixWorld(true);const nomePopa=cstNomeTira();cstLado('P');cstLado('S');cstNome(nomePopa);CST.st.ms=Math.round(performance.now()-t0);CMD.costado=CST.st;}catch(e){console.warn('costado contínuo: malha original mantida',e);}

/* nome e porto de registro na popa. No modelo as letras estavam repartidas por várias malhas; aqui são recolhidas (antes de refazer a chapa), aumentadas um quarto
   e assentadas ponto a ponto no bojo já curvo, numa peça só */
function cstNomeTira(){const T_=[];let ref=null;root.traverse(o=>{if(!o.isMesh||!o.userData.real||o.userData.real.name!=='material_2'||!/^M_/.test(o.name))return;const a=rootPos(o),ix=o.geometry.index?o.geometry.index.array:null,n=ix?ix.length:a.length/3,f=[];let k=0;
  for(let t=0;t<n;t+=3){const q=[0,1,2].map(e=>ix?ix[t+e]:t+e);if(q.every(i=>a[i*3]<-127&&a[i*3+1]>21.6&&a[i*3+1]<22.86&&Math.abs(a[i*3+2])<2.4)){T_.push(q.map(i=>[a[i*3],a[i*3+1],a[i*3+2]]));k++;}else f.push(...q);}
  if(k){if(o.name==='M_hdeck_12'||!ref)ref=o;o.geometry=cstIdx(o.geometry,f);_CI.delete(o);}});return ref&&{ref,T_};}
function cstNome(N_){if(!N_)return;const {ref,T_}=N_,H=[],B=[[9e9,-9e9,9e9,-9e9],[9e9,-9e9,9e9,-9e9]],K=1.25,ALVO=[21.90,22.50];root.traverse(q=>{if(q.isMesh&&/_liso$/.test(q.name)&&!/_10/.test(q.name))H.push(q);});
 const vis=new Set(),L=[];T_.forEach(t=>{/* frente e verso repetidos: fica um */const k=t.map(p=>p.map(v=>Math.round(v*500)).join()).sort().join('|');if(vis.has(k))return;vis.add(k);const u=[0,1,2].map(j=>t[1][j]-t[0][j]),w=[0,1,2].map(j=>t[2][j]-t[0][j]);if(Math.abs(u[1]*w[2]-u[2]*w[1])<1e-7)return;const l=(t[0][1]+t[1][1]+t[2][1])/3>22.14?1:0,b=B[l];t.forEach(p=>{b[0]=Math.min(b[0],p[1]);b[1]=Math.max(b[1],p[1]);b[2]=Math.min(b[2],p[2]);b[3]=Math.max(b[3],p[2]);});L.push([t,l]);});
 const W=root.matrixWorld,rc=new T.Raycaster(),v=new T.Vector3(),d=new T.Vector3(1,0,0).transformDirection(W),Mi=new T.Matrix4().copy(W).invert(),P=[],Q=[],C=new Map();
 const pt=(y,z)=>{const k=Math.round(y*4000)+','+Math.round(z*4000);let h=C.get(k);if(h===undefined){rc.set(v.set(-140,y,z).applyMatrix4(W),d);const r=rc.intersectObjects(H,false)[0];h=r?[r.point.clone().applyMatrix4(Mi).x-.022,y,z]:null;C.set(k,h);}return h;},
  pose=(q,n)=>{if(n){const m=(a,b)=>[(a[0]+b[0])/2,(a[1]+b[1])/2],a=m(q[0],q[1]),b=m(q[1],q[2]),c=m(q[2],q[0]);[[q[0],a,c],[a,q[1],b],[c,b,q[2]],[a,b,c]].forEach(e=>pose(e,n-1));return;}const h=q.map(e=>pt(e[0],e[1]));if(h.some(e=>!e))return;const u=[0,1,2].map(j=>h[1][j]-h[0][j]),w=[0,1,2].map(j=>h[2][j]-h[0][j]);let N=[u[1]*w[2]-u[2]*w[1],u[2]*w[0]-u[0]*w[2],u[0]*w[1]-u[1]*w[0]];if(N[0]>0){h.reverse();N=N.map(e=>-e);}h.forEach(e=>{/* luz contínua de uma ponta à outra do letreiro */const l=Math.hypot(.79,.6,e[2]*.13);P.push(...e);Q.push(-.79/l,-.6/l,e[2]*.13/l);});};
 L.forEach(([t,l])=>{const b=B[l],q=t.map(p=>[ALVO[l]+(p[1]-(b[0]+b[1])/2)*K,(p[2]-(b[2]+b[3])/2)*K]),e=Math.max(...[0,1,2].map(i=>Math.hypot(q[i][0]-q[(i+1)%3][0],q[i][1]-q[(i+1)%3][1])));pose(q,e>.2?2:e>.1?1:0);});
 const r=ref.userData.real,m=r.clone();m.clippingPlanes=r.clippingPlanes;m.side=DS;m.roughness=.42;ptSolto({P,N:Q,I:Array.from({length:P.length/3},(_,i)=>i)},m,'POPA_nome',ref);CST.st.nome=[L.length,...B.map(b=>b.map(q=>+q.toFixed(2)))];}

/* ================= CHAPAS DO COSTADO =================
   Fiadas longitudinais que acompanham o tosamento, topos desencontrados, e cada chapa com um tom de tinta um pouco diferente da vizinha. No preto fica só isso, com a sombra leve da
   sobreposição. No vermelho entra a tinta anti-incrustante de 1912: fosca e limpa, como no navio novo, com grão fino e a faixa levemente lavada junto da linha d'água. Rebites só de muito perto.
   As medidas usuais das chapas (cerca de 9 x 1,8 m) são documentadas; o lugar de cada uma é reconstrução. */
function cstChapas(){const Ri=new T.Matrix4().copy(root.matrixWorld).invert();let n=0;meshes.slice().forEach(o=>{const id=o.userData.it&&o.userData.it.id,old=o.userData.real;if((id!=='casco'&&id!=='leme')||!o.userData.noEdge||!old||Array.isArray(old)||!old.color||old.map||!old.isMeshStandardMaterial||!/^(material_22|distortfin1)$/.test(old.name))return;
  const verm=old.name==='material_22';const peca=/^POPA_/.test(o.name);if(id==='casco'&&!peca&&!/_liso$/.test(o.name)&&!(verm&&/^M_hull/.test(o.name)&&!/_avesso$/.test(o.name)))return;
  const m=old.clone(),pv=old.onBeforeCompile,pk=Object.prototype.hasOwnProperty.call(old,'customProgramCacheKey')?old.customProgramCacheKey():'',M=new T.Matrix4().multiplyMatrices(Ri,o.matrixWorld),
   U={uCpM:{value:M},uCpN:{value:new T.Matrix3().getNormalMatrix(M)},uCpO:{value:new T.Matrix3().getNormalMatrix(new T.Matrix4().copy(M).invert())},uCpV:{value:verm?1:0},uCpJ:{value:peca?0:1}};
  m.clippingPlanes=old.clippingPlanes;m.extensions=Object.assign({},old.extensions,{derivatives:true});m.roughness=verm?.82:.56;
  m.onBeforeCompile=function(sh,r){if(pv)pv.call(this,sh,r);Object.assign(sh.uniforms,U);
   sh.vertexShader='uniform mat4 uCpM;uniform mat3 uCpN;varying vec3 vCp,vCn;\n'+sh.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\nvCp=(uCpM*vec4(transformed,1.)).xyz;vCn=uCpN*objectNormal;');
   sh.fragmentShader=`uniform float uCpV,uCpJ;uniform mat3 uCpO;uniform mat3 normalMatrix;varying vec3 vCp,vCn;vec3 cpG=vec3(0.);float cpR=0.;
float cpH(vec2 p){vec3 a=fract(vec3(p.xyx)*.1031);a+=dot(a,a.yzx+33.33);return fract((a.x+a.y)*a.z);}
float cpV(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(cpH(i),cpH(i+vec2(1,0)),f.x),mix(cpH(i+vec2(0,1)),cpH(i+vec2(1,1)),f.x),f.y);}
`+sh.fragmentShader.replace('#include <color_fragment>',`#include <color_fragment>
{vec3 n=normalize(vCn);float x=vCp.x,xc=x*.01,ys=(((${PT_C[0]}*xc+${PT_C[1]})*xc+${PT_C[2]})*xc+${PT_C[3]})*xc+${PT_C[4]};
 float fundo=step(.8,abs(n.y))*step(vCp.y,2.),az=abs(vCp.z),v=mix(vCp.y*21.1/ys,az+40.,fundo),pv=max(fwidth(vCp.y),fwidth(vCp.z)),ph=max(fwidth(vCp.x),pv);
 float a=v/1.83,l=floor(a),fv=(a-l)*1.83,u=x/9.14+fract(l*.382),c=floor(u),fu=(u-c)*9.14,lado=vCp.z>0.?17.:0.;
 float uJ=uCpJ*(1.-.9*(1.-smoothstep(-125.,-119.,vCp.x))*step(11.5,vCp.y));/* no bojo da popa, atrás do nome, as emendas quase somem */float t1=(cpH(vec2(c+lado,l*3.7+5.))-.5)*uCpJ,t2=(cpH(vec2(l*7.3+lado,c*1.9+31.))-.5)*uCpJ;
 /* transição entre chapas com a largura do pixel: nada cintila de longe */
 float dv=min(fv,1.83-fv),du=min(fu,9.14-fu),lj=uJ*.02/(.02+pv*.7),lk=uJ*.02/(.02+ph*.7);
 float jv=(1.-smoothstep(.008,.03+pv*1.2,dv))*lj,ju=(1.-smoothstep(.008,.026+ph*1.2,du))*lk,junta=max(jv,ju),longe=1.-smoothstep(.5,1.4,pv);
 float mo=cpV(vec2(x*.16,v*.42))-.5,mi=cpV(vec2(x*1.3,v*1.6))-.5,gr=(cpV(vec2(x*11.,v*9.))-.5)*(1.-smoothstep(.03,.14,ph)),es=(cpV(vec2(x*2.3,v*.16))-.5)*(1.-smoothstep(.2,.7,ph));
 vec2 rb=vec2((fract(x/.12)-.5)*.12,fv-.07);float rr=length(rb),rk=(1.-smoothstep(.013,.017,rr))*(1.-smoothstep(.004,.013,ph))*step(.6,uJ);
 if(uCpV<.5){
  diffuseColor.rgb*=1.+longe*(t1*.36+mo*.16+es*.08+gr*.05-junta*.30);
  diffuseColor.rgb*=mix(vec3(1.),vec3(1.03,1.,.965),t2*longe);cpR=longe*(t2*.16+mo*.07+junta*.10);
 }else{
  float alto=smoothstep(8.6,11.2,vCp.y),k=.84+longe*(t1*.15+mo*.07+mi*.03+es*.05+gr*.09-junta*.24);
  vec3 cor=diffuseColor.rgb*vec3(1.,.90,.88)*k;cor=mix(cor,vec3(dot(cor,vec3(.5,.3,.2)))*vec3(1.16,.98,.90),alto*(.13+.10*max(0.,es+.2)));/* faixa lavada pelo sol e pelo sal */
  diffuseColor.rgb=cor;cpR=longe*(mo*.12+gr*.10+junta*.05);}
 float f=1.-smoothstep(.05,.3,pv);cpG=vec3(0.,1.,0.)*(1.-fundo)*(1.-smoothstep(0.,.05+pv,abs(fv-.02)))*lj*-.16*f+vec3(1.,0.,0.)*(1.-smoothstep(0.,.045+ph,abs(fu-.02)))*lk*.14*f+vec3(rb.x,rb.y*(1.-fundo),0.)/.017*rk*.5
  +vec3(gr*.12,mi*.06,0.)*uCpV*f;}`).replace('#include <roughnessmap_fragment>','#include <roughnessmap_fragment>\nroughnessFactor=clamp(roughnessFactor+cpR,.3,1.);')
    .replace('#include <normal_fragment_maps>','#include <normal_fragment_maps>\nnormal=normalize(normal+normalize(normalMatrix*(uCpO*vec3(1.,0.,0.)))*cpG.x+normalize(normalMatrix*(uCpO*vec3(0.,1.,0.)))*cpG.y);');};
  m.customProgramCacheKey=()=>pk+'|chapas250';if(o.material===old)o.material=m;o.userData.real=m;n++;});CST.st.chapas=n;}
if(GL)try{root.updateMatrixWorld(true);cstChapas();}catch(e){console.warn('chapas do costado',e);}

/* relevo que se recolhe aos poucos com a distância (de D0 a D1, em metros) até sumir dentro da chapa: nada aparece ou desaparece de repente.
   aBs: ponto da chapa sobre o qual o vértice se recolhe */
function cstRecolhe(m,D0,D1){const pk=m.customProgramCacheKey();m.onBeforeCompile=sh=>{sh.vertexShader='attribute vec3 aBs;\n'+sh.vertexShader.replace('#include <begin_vertex>',`#include <begin_vertex>
{float dR=length((modelViewMatrix*vec4(position,1.)).xyz)*(1.73205/projectionMatrix[1][1]);transformed=mix(transformed,aBs,smoothstep(${D0.toFixed(1)},${D1.toFixed(1)},dR));}`);};m.customProgramCacheKey=()=>pk+'|recolhe'+D0+'_'+D1;return m;}

/* ================= VIGIAS =================
   Cada vigia do costado era só um disco. O contorno do próprio disco (redondo ou oval) vira um aro de ferro em relevo, da cor da chapa em volta. De longe ele se recolhe para dentro da chapa. */
function cstVigias(L){const o=(()=>{let r=null;root.traverse(q=>{if(q.isMesh&&q.name==='M_hull'+L+'_10'&&q.parent.name==='G_hull'+L)r=q;});return r;})();if(!o)return 0;
 const sg=L==='S'?1:-1,B=new Map(),a=[],par=[],WK=new Map(),f=i=>{while(par[i]!==i){par[i]=par[par[i]];i=par[i];}return i;};let nV=0;
 /* discos do costado, com a metade que o plano do modo Explodido deixou na outra malha */
 root.traverse(q=>{if(!q.isMesh||q!==o&&!/^M_(super_79|hdeck_14_corte|super_79_corte)$/.test(q.name))return;const p=rootPos(q),ix=q.geometry.index?q.geometry.index.array:null,n=ix?ix.length:p.length/3;for(let t=0;t<n;t+=3){const k=[0,1,2].map(e=>(ix?ix[t+e]:t+e)*3);if(q!==o&&k.some(i=>p[i+1]<24.2||p[i+1]>26||p[i+2]*sg<1||(p[i]<93&&p[i]>-79)))continue;k.forEach(i=>a.push(p[i],p[i+1],p[i+2]));}});
 const nT=a.length/9,vi=new Int32Array(nT*3);for(let i=0;i<nT*3;i++){const k=Math.round(a[i*3]*200)+','+Math.round(a[i*3+1]*200)+','+Math.round(a[i*3+2]*200);let v=WK.get(k);if(v===undefined){v=par.length;WK.set(k,v);par.push(v);}vi[i]=v;}for(let t=0;t<nT;t++)for(let e=1;e<3;e++)par[f(vi[t*3+e])]=f(vi[t*3]);
 const GR=new Map();for(let t=0;t<nT;t++){const k=f(vi[t*3]);(GR.get(k)||GR.set(k,[]).get(k)).push(t);}const caixa=new T.Box3(),pv=new T.Vector3(),med=ts=>{caixa.makeEmpty();ts.forEach(t=>{for(let e=0;e<9;e+=3)caixa.expandByPoint(pv.fromArray(a,t*9+e));});return caixa.clone();},C=[],meia=[];
 GR.forEach(ts=>{const b=med(ts);if(b.max.y>24.2){const m=meia.find(q=>q.b.min.x<b.max.x-.02&&q.b.max.x>b.min.x+.02&&Math.sign(q.b.min.z)===Math.sign(b.min.z));if(m){m.t.push(...ts);m.b.union(b);}else meia.push({t:ts.slice(),b});}else C.push(ts);});meia.forEach(m=>C.push(m.t));
 C.forEach(ts=>{const s=med(ts).getSize(new T.Vector3());if(ts.length<16||Math.max(s.x,s.y)>1.7||Math.min(s.x,s.y)<.15)return;let nx=0,ny=0,nz=0;
  for(const t of ts){const k=t*9,u=[0,1,2].map(j=>a[k+3+j]-a[k+j]),v=[0,1,2].map(j=>a[k+6+j]-a[k+j]),n=[u[1]*v[2]-u[2]*v[1],u[2]*v[0]-u[0]*v[2],u[0]*v[1]-u[1]*v[0]];if(n[2]*sg>0){nx+=n[0];ny+=n[1];nz+=n[2];}}
  const l=Math.hypot(nx,ny,nz);if(l<1e-6)return;nx/=l;ny/=l;nz/=l;
  /* contorno: envoltória convexa do disco, no plano dele (redondo e oval são convexos, e assim as emendas da malha não importam) */
  let dm=-1e9;const pt=[],tx=nz,tz=-nx,tl=Math.hypot(tx,tz);for(const t of ts)for(let e=0;e<3;e++){const i=t*3+e,d=a[i*3]*nx+a[i*3+1]*ny+a[i*3+2]*nz;dm=Math.max(dm,d);pt.push([(a[i*3]*tx+a[i*3+2]*tz)/tl,a[i*3+1],i,d]);}
  const fr=pt.filter(q=>q[3]>dm-.05).sort((p,q)=>p[0]-q[0]||p[1]-q[1]),cr=(o,p,q)=>(p[0]-o[0])*(q[1]-o[1])-(p[1]-o[1])*(q[0]-o[0]),me=L_=>{const h=[];for(const q of L_){while(h.length>1&&cr(h[h.length-2],h[h.length-1],q)<=2e-6)h.pop();h.push(q);}h.pop();return h;},lp=me(fr).concat(me(fr.slice().reverse())).map(q=>q[2]);if(lp.length<10)return;
  let cx=0,cy=0,cz=0,bb=[1e9,-1e9,1e9,-1e9,1e9,-1e9];lp.forEach(i=>{for(let j=0;j<3;j++){bb[j*2]=Math.min(bb[j*2],a[i*3+j]);bb[j*2+1]=Math.max(bb[j*2+1],a[i*3+j]);}});cx=(bb[0]+bb[1])/2;cy=(bb[2]+bb[3])/2;cz=(bb[4]+bb[5])/2;
  const br=a[lp[0]*3+1]>ptTosa(cx),kb=(br?'b':'p')+Math.floor((cx+140)/28);let b=B.get(kb);if(!b)B.set(kb,b={P:[],N:[],I:[],S:[]});const n=lp.length,b0=b.P.length/3;nV++;
  /* perfil: encosta na chapa, sobe, topo, desce para o vidro. [afastamento do contorno, relevo, inclinação para fora, para a frente] */
  const pf=[[.052,-.02,.8,.6],[.032,.02,.5,.87],[.004,.02,-.4,.92],[-.014,-.02,-.9,.44]];
  lp.forEach(i=>{let rx=a[i*3]-cx,ry=a[i*3+1]-cy,rz=a[i*3+2]-cz;const r=Math.hypot(rx,ry,rz);rx/=r;ry/=r;rz/=r;pf.forEach(f=>{const d=r+f[0];b.P.push(cx+rx*d+nx*f[1],cy+ry*d+ny*f[1],cz+rz*d+nz*f[1]);b.S.push(cx+rx*r-nx*.03,cy+ry*r-ny*.03,cz+rz*r-nz*.03);b.N.push(rx*f[2]+nx*f[3],ry*f[2]+ny*f[3],rz*f[2]+nz*f[3]);});});
  for(let i=0;i<n;i++)for(let j=0;j<3;j++){const p=b0+i*4+j,q=b0+((i+1)%n)*4+j;b.I.push(p,q,p+1,q,q+1,p+1);}});
 const mt={p:new T.MeshStandardMaterial({color:0x15171a,roughness:.42,metalness:.1,clippingPlanes:CLIP}),b:new T.MeshStandardMaterial({color:0xc4c3be,roughness:.5,clippingPlanes:CLIP})};cstRecolhe(mt.p,20,72);cstRecolhe(mt.b,20,72);B.forEach((b,k)=>ptSolto(b,mt[k[0]],'VIGIA_aro',o,75));return nV;}
