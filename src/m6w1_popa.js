/* ================= LEME, CADASTE E HÉLICES =================
   No modelo o leme era uma chapa angulosa presa por blocos soltos, o vão da hélice central um polígono, e as hélices folhas chatas (a central com quatro pás). Refeitos aqui com as
   medidas de 1911-1912 que cabem no casco do modelo:
   - leme de aço fundido em cinco seções aparafusadas (The Shipbuilder, 1911), pinos de 11 polegadas em olhais arredondados, girando no próprio eixo dos pinos;
   - cadaste com a face de ré fechada e a moldura fundida, arredondada, em volta do vão da hélice central;
   - hélices com pás separadas, em passo helicoidal verdadeiro, presas ao cubo por flanges de oito porcas. Laterais: 23 pés e 6 pol. de diâmetro, passo de 35 pés; central: 17 pés, passo
     de 14 pés e 6 pol.; três pás cada (caderno da Harland & Wolff). O perfil das pás, a posição exata de juntas, parafusos e olhais é reconstrução. */
const POP={EX:-121.5,LA:11.38,EST:[1.2,4.13,7.09,10.05,13,15.9],JT:[2.72,5.7,8.62,11.75]};
/* malha de linhas de pontos [x,y,z] em coordenadas do navio (ou locais); fecha: a linha dá a volta */
function popGrade(L,fecha){const n=L[0].length,P=[],I=[];L.forEach(l=>l.forEach(p=>P.push(p[0],p[1],p[2])));const m=fecha?n:n-1;for(let i=0;i<L.length-1;i++)for(let j=0;j<m;j++){const a=i*n+j,b=i*n+(j+1)%n,c=a+n,d=b+n;I.push(a,c,b,b,c,d);}const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(P,3));g.setIndex(I);g.computeVertexNormals();return g;}
/* volume da malha: se a face ficou para dentro, inverte */
function popFora(g){const p=g.attributes.position.array,x=g.index.array;let v=0;for(let t=0;t<x.length;t+=3){const a=x[t]*3,b=x[t+1]*3,c=x[t+2]*3;v+=p[a]*(p[b+1]*p[c+2]-p[b+2]*p[c+1])-p[a+1]*(p[b]*p[c+2]-p[b+2]*p[c])+p[a+2]*(p[b]*p[c+1]-p[b+1]*p[c]);}if(v<0){for(let t=0;t<x.length;t+=3){const k=x[t+1];x[t+1]=x[t+2];x[t+2]=k;}g.computeVertexNormals();}return g;}
function popSoma(G_){const P=[],N=[],I=[];G_.forEach(g=>{const b=P.length/3,p=g.attributes.position,n=g.attributes.normal;for(let i=0;i<p.count;i++){P.push(p.getX(i),p.getY(i),p.getZ(i));N.push(n.getX(i),n.getY(i),n.getZ(i));}if(g.index)for(let i=0;i<g.index.count;i++)I.push(b+g.index.getX(i));else for(let i=0;i<p.count;i++)I.push(b+i);});const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(P,3));g.setAttribute('normal',new T.Float32BufferAttribute(N,3));g.setIndex(I);g.computeBoundingSphere();g.computeBoundingBox();return g;}
/* põe a peça no grupo da referência. Mw: do sistema da geometria para o do navio */
function popPoe(g,ref,par,mt,nome,Mw){const M=new T.Matrix4().copy(par.matrixWorld).invert().multiply(root.matrixWorld);if(Mw)M.multiply(Mw);g.applyMatrix4(M);g.normalizeNormals();g.computeBoundingSphere();g.computeBoundingBox();
 const o=new T.Mesh(g,mt);o.name=nome;o.userData=Object.assign({},ref.userData,{edge:null,real:mt,noEdge:true});o.castShadow=o.receiveShadow=true;par.add(o);o.updateMatrixWorld(true);
 /* contorno próprio para o Blueprint, no lugar das linhas da peça antiga */
 const ln=new T.LineSegments(new T.EdgesGeometry(g,34),new T.LineBasicMaterial({color:0xe6f2ff,transparent:true,opacity:.9}));ln.userData={bpOnly:true,flt:1,it:ref.userData.it,rc:0x9bd8ff};ln.visible=false;o.add(ln);lineObjs.push(ln);
 meshes.push(o);const id=o.userData.pid;if(id&&byPart[id])byPart[id].push(o);return o;}
function popTira(o){if(o.parent)o.parent.remove(o);const L=[meshes,lineObjs,byPart[o.userData.pid]||[]];L.forEach(l=>{const i=l.indexOf(o);if(i>=0)l.splice(i,1);});}
/* curva suave por pontos (Catmull-Rom centrípeta) */
const popCurva=(P,n,f)=>new T.CatmullRomCurve3(P.map(p=>new T.Vector3(p[0],p[1],p[2]||0)),!!f,'centripetal').getSpacedPoints(n).map(p=>[p.x,p.y,p.z]);
function popCil(r,y0,y1,x,z,seg=22,ch=.03){const L=[];[[0,y0],[r-ch,y0],[r,y0+ch],[r,y1-ch],[r-ch,y1],[0,y1]].forEach(q=>{const l=[];for(let i=0;i<seg;i++){const a=i/seg*2*PI;l.push([x+q[0]*Math.cos(a),q[1],z+q[0]*Math.sin(a)]);}L.push(l);});return popFora(popGrade(L,true));}
function popPorca(c,n,r,h){const g=new T.CylinderGeometry(r*.94,r,h,6).toNonIndexed();g.computeVertexNormals();g.applyMatrix4(new T.Matrix4().makeRotationFromQuaternion(new T.Quaternion().setFromUnitVectors(new T.Vector3(0,1,0),new T.Vector3(...n).normalize())));g.translate(c[0]+n[0]*h/2,c[1]+n[1]*h/2,c[2]+n[2]*h/2);return g;}

function popLeme(sR,sB){const ex=POP.EX,ref=[];rudder.traverse(o=>{if(o.isMesh||o.isLineSegments)ref.push(o);});const r0=ref.find(o=>o.isMesh);if(!r0)return;
 const C=popCurva([[-121.92,.62],[-122.95,.76],[-123.95,1.02],[-124.8,1.62],[-125.68,2.95],[-126.18,4.95],[-126.3,7],[-126.12,9],[-125.55,10.9],[-124.55,12.7],[-123.5,14.2],[-122.72,15.6],[-122.18,17],[-122.05,18.9]],110);
 const esp=(s,c)=>s<=0?.31:.055+.255*Math.pow(Math.max(0,1-s/c),.72);
 /* secção do leme: bordo de ré, face, frente redonda no eixo dos pinos, outra face */
 const linha=(xt,y,ex_)=>{const c=ex-xt,l=[],e=ex_||0;for(let i=0;i<=16;i++){const s=c*Math.cos(i/16*PI/2);l.push([ex-s,y,i?esp(s,c)+e:.02+e]);}for(let i=1;i<10;i++){const a=PI/2-i/10*PI;l.push([ex+(.31+e)*Math.cos(a),y,(.31+e)*Math.sin(a)]);}for(let i=16;i>=0;i--){const s=c*Math.cos(i/16*PI/2);l.push([ex-s,y,-(i?esp(s,c)+e:.02+e)]);}return l;};
 const xt=y=>{for(let i=1;i<C.length;i++)if(C[i][1]>=y){const k=(y-C[i-1][1])/(C[i][1]-C[i-1][1]);return C[i-1][0]+(C[i][0]-C[i-1][0])*k;}return C[C.length-1][0];};
 const R_=[],B_=[],pr=y=>y<POP.LA?R_:B_,tampa=l=>l.map(p=>[p[0],p[1],p[2]*.02]);
 const faixa=(a,b,L)=>{const l=[[xt(a),a],...C.filter(q=>q[1]>a+.02&&q[1]<b-.02),[xt(b),b]].map(q=>linha(q[0],q[1]));L.push(popFora(popGrade([tampa(l[0]),...l,tampa(l[l.length-1])],true)));};faixa(.621,POP.LA,R_);faixa(POP.LA,18.88,B_);
 /* flanges das quatro juntas entre as cinco secções, com parafusos dos dois lados */
 POP.JT.forEach(y=>{const c=ex-xt(y),L=pr(y),fl=(y0,y1)=>{const P=[];[[y0,.0],[y0+.02,.05],[y1-.02,.05],[y1,.0]].forEach(q=>{const x1=xt(q[0])+.42,cc=ex-x1,l=[];for(const sg of [1,-1])for(let i=0;i<=10;i++){const s=sg>0?cc*(1-i/10):cc*i/10,e=esp(s,ex-xt(q[0]))+q[1]*Math.min(1,(cc-s)/.12+.15);l.push([ex-s,q[0],sg*e]);}P.push(l);});L.push(popFora(popGrade([tampa(P[0]),...P,tampa(P[3])],true)));};fl(y-.2,y-.012);fl(y+.012,y+.2);
  for(const q of [-.105,.105])for(const sg of [1,-1])for(let i=0;i<8;i++){const s=.42+(c-1.15)*i/7;L.push(popPorca([ex-s,y+q,sg*(esp(s,ex-xt(y+q))+.045)],[0,0,sg],.055,.05));}});
 /* olhais do leme, pinos e porcas */
 POP.EST.forEach(y=>{const L=pr(y);L.push(popCil(.43,y+.015,y+.5,ex,0));L.push(popCil(.14,y-.62,y+.1,ex,0,14,.02));L.push(popPorca([ex,y-.62,0],[0,1,0],.23,.12));});
 B_.push(popCil(.3,17.6,19.6,ex,0));
 const g1=popSoma(R_),g2=popSoma(B_);ref.forEach(popTira);popPoe(g1,r0,rudder,sR.clone(),'POPA_leme_v').material.clippingPlanes=null;popPoe(g2,r0,rudder,sB.clone(),'POPA_leme_p').material.clippingPlanes=null;}


function popCadaste(sR,sB){const hS=root.getObjectByName('G_hullS'),ref=root.getObjectByName('M_hullS');if(!hS||!ref)return;const R_=[],B_=[],pr=y=>y<POP.LA?R_:B_;
 /* face de ré, da soleira ao bojo: fecha os retângulos claros que apareciam entre os olhais */
 const W=[[.5,.46],[1.8,.45],[6.46,.41],[11.38,.39],[12.38,.44],[13.64,.5],[15.34,.525],[17.7,.52],[18.1,.8],[18.4,1.15]],w=y=>{for(let i=1;i<W.length;i++)if(y<=W[i][0]){const k=(y-W[i-1][0])/(W[i][0]-W[i-1][0]);return W[i-1][1]+(W[i][1]-W[i-1][1])*k;}return W[9][1];};
 const face=(a,b,L)=>{const l=[],n=Math.ceil((b-a)/.35);for(let i=0;i<=n;i++){const y=a+(b-a)*i/n,q=[];for(let j=0;j<=10;j++){const t=(j/10-.5)*PI;q.push([-121.14-.055*Math.cos(t),y,(w(y)+.004)*Math.sin(t)]);}l.push(q);}const g=popGrade(l,false);/* olha para ré */if(g.attributes.normal.getX(5*1+11)>0){const x=g.index.array;for(let t=0;t<x.length;t+=3){const k=x[t+1];x[t+1]=x[t+2];x[t+2]=k;}g.computeVertexNormals();}L.push(g);};face(.52,POP.LA,R_);face(POP.LA,18.4,B_);
 /* olhais do cadaste, com o braço que abraça a chapa e seus rebites */
 POP.EST.forEach(y=>{const L=pr(y),y0=y-.5,y1=y,z=w(y-.25)+.045;L.push(popCil(.44,y0,y1,POP.EX,0));
  const l=[];[[y0+.05,-.05],[y0,0],[y1,0],[y1-.05,-.05]].forEach((q,i)=>{const k=i===0||i===3?.0:-.05,zz=z+k,c=[];const X0=-121.5,X1=-120.52;c.push([X0,q[0],.42],[-121.1,q[0],zz],[X1+.12,q[0],zz-.005],[X1,q[0],zz-.09],[X1,q[0],-(zz-.09)],[X1+.12,q[0],-(zz-.005)],[-121.1,q[0],-zz],[X0,q[0],-.42]);l.push(c);});const o=[l[1],l[0],l[3],l[2]],m=c=>c.map(p=>[p[0],p[1],p[2]*.02]);L.push(popFora(popGrade([m(o[0]),...o,m(o[3])],true)));
  for(const sg of [1,-1])for(const x of [-121.02,-120.84,-120.68])for(const q of [-.36,-.14])L.push(popPorca([x,y+q,sg*(z-.005)],[0,0,sg],.038,.022));});
 /* moldura fundida do vão da hélice central: contorno suave por dentro do polígono antigo, meia espessura do casco em cada ponto */
 const V=[[-120.39,1.2,.21],[-120.39,3.34,.19],[-120.39,5.28,.29],[-120.36,6.3,.37],[-120.08,6.88,.47],[-119.47,7.2,.63],[-118.77,7.29,.85],[-118.05,7.22,.92],[-117.4,6.85,.83],[-117.0,6.3,.7],[-116.84,5.5,.47],[-116.84,3.65,.29],[-116.85,1.9,.19],[-116.98,1.2,.155],[-117.36,.76,.13],[-117.95,.5,.125],[-118.8,.44,.13],[-119.55,.46,.135],[-120.05,.7,.17]];
 const C=popCurva(V,120,true);C.pop();const n=C.length,l=C.map((p,i)=>{const a=C[(i+n-1)%n],b=C[(i+1)%n];let tx=b[0]-a[0],ty=b[1]-a[1];const q=Math.hypot(tx,ty);tx/=q;ty/=q;/* para dentro do vão */let nx=-ty,ny=tx;if(nx*(-118.6-p[0])+ny*(3.8-p[1])<0){nx=-nx;ny=-ny;}
   const h=Math.max(.15,p[2]),f=[[-.42,h-.12],[-.36,h+.02],[-.28,h+.055],[-.06,h+.045],[.03,h+.01],[.085,h-.06]],pt=(d,z)=>[p[0]+nx*d,Math.max(p[1]+ny*d,-.0),z];return [...f.map(e=>pt(e[0],e[1])),...f.slice().reverse().map(e=>pt(e[0],-e[1]))];});l.push(l[0]);
 const an=popGrade(l,false);{const N=an.attributes.normal,P=an.attributes.position;let s=0;for(let i=0;i<P.count;i++)if(Math.abs(P.getZ(i))>.1)s+=Math.sign(P.getZ(i))*N.getZ(i);if(s<0){const x=an.index.array;for(let t=0;t<x.length;t+=3){const k=x[t+1];x[t+1]=x[t+2];x[t+2]=k;}an.computeVertexNormals();}}R_.push(an);
 [[R_,sR,'POPA_cadaste_v'],[B_,sB,'POPA_cadaste_p']].forEach(q=>{const m=q[1].clone();m.clippingPlanes=CLIP;popPoe(popSoma(q[0]),ref,hS,m,q[2]);});}

function popHelice(q,o){/* q: raio, raio do cubo, passo, corda máxima, sentido, x do tubo para vante, ponta do cone */const [R,rc,passo,cm,sn,xv,xp,rk]=q,B_=[],H=[],nr=26,nc=14,r0=rc*.72;
 for(let k=0;k<3;k++){const a0=k*2*PI/3,sec=[];for(let i=0;i<=nr;i++){const u=Math.sin(i/nr*PI/2),r=r0+(R-r0)*u,f=u<.55?.42+.58*Math.pow(Math.sin(PI/2*u/.55),1.25):Math.sqrt(Math.max(0,1-Math.pow((u-.55)/.45,2))),c=Math.max(.012,cm*f),ph=Math.atan(passo/(2*PI*r)),es=(.062*(1-u)+.009)*R*.92,sk=-.10*R*Math.max(0,u-.45)*u,ra=-.05*R*u,l=[];
    const pt=(s,t)=>{const d=s*c+sk,ax=d*Math.sin(ph)+t*Math.cos(ph)+ra,tg=d*Math.cos(ph)-t*Math.sin(ph),th=a0+sn*tg/r;return [ax,r*Math.cos(th),r*Math.sin(th)];};
    /* perfil: face de pressão (ré) quase plana, dorso (vante) abaulado, bordo de ataque redondo */
    for(let j=0;j<=nc;j++){const s=.5*Math.cos(j/nc*PI),g=Math.pow(Math.max(0,1-4*s*s),.62)*(1+.35*s);l.push(pt(s,es*(.80*g+.02)));}for(let j=nc-1;j>0;j--){const s=.5*Math.cos(j/nc*PI),g=Math.pow(Math.max(0,1-4*s*s),.7);l.push(pt(s,-es*.20*g));}sec.push(l);}
  const fim=sec[nr],c=fim.reduce((a,p)=>a.map((v,i)=>v+p[i]/fim.length),[0,0,0]);sec.push(fim.map(()=>c));B_.push(popFora(popGrade(sec,true)));
  /* flange da pá e as oito porcas */
  const d=[0,Math.cos(a0),Math.sin(a0)],e=[1,0,0],w=[0,-Math.sin(a0),Math.cos(a0)],rf=rc*.62,di=(h,r_)=>{const l=[];for(let j=0;j<28;j++){const t=j/28*2*PI;l.push([0,1,2].map(i=>d[i]*h+(e[i]*Math.cos(t)+w[i]*Math.sin(t))*r_));}return l;};
  B_.push(popFora(popGrade([di(rc*.7,.001),di(rc*.7,rf),di(rc*1.0,rf),di(rc*1.045,rf*.95),di(rc*1.05,.001)],true)));
  for(let j=0;j<8;j++){const t=(j+.5)/8*2*PI,p=[0,1,2].map(i=>d[i]*rc*1.035+(e[i]*Math.cos(t)+w[i]*Math.sin(t))*rf*.80);H.push(popPorca(p,d,rc*.075,rc*.085));}}
 /* cubo, colar de vante e cone de ré */
 const pf=[[xv,.001],[xv,rk],[xv-.05,rk+.03],[rc*.86,rk+.04],[rc*.74,rc*.86],[rc*.45,rc*.98],[0,rc*1.01],[-rc*.45,rc*.98],[-rc*.78,rc*.84],[-rc*.82,rc*.80],[-rc*.86,rc*.80]];const x0=-rc*.86,rr=rc*.78;for(let i=0;i<=14;i++){const t=i/14;pf.push([x0-(-xp+x0)*t,Math.max(.001,rr*Math.pow(1-Math.pow(t,1.75),.8))]);}
 const l=pf.map(p=>{const a=[];for(let j=0;j<40;j++){const t=j/40*2*PI;a.push([p[0],p[1]*Math.cos(t),p[1]*Math.sin(t)]);}return a;});H.push(popFora(popGrade(l,true)));
 const old=[];o.traverse(m=>{if(m.isMesh||m.isLineSegments)old.push(m);});const ref=old.find(m=>m.isMesh);if(!ref)return;old.forEach(popTira);
 const Mw=new T.Matrix4().copy(root.matrixWorld).invert().multiply(o.matrixWorld);popPoe(popSoma(B_),ref,o,POP.br,'POPA_pas',Mw);popPoe(popSoma(H),ref,o,POP.cb,'POPA_cubo',Mw.clone());}

if(GL&&rudder&&props.length===3)try{root.updateMatrixWorld(true);const mR=root.getObjectByName('M_hullS'),mB=root.getObjectByName('M_hullS_9');
 POP.br=new T.MeshStandardMaterial({color:0x7c4716,roughness:.34,metalness:.22,side:DS});POP.cb=new T.MeshStandardMaterial({color:0x573a1a,roughness:.42,metalness:.25});
 if(mR&&mB){popLeme(mR.userData.real,mB.userData.real);popCadaste(mR.userData.real,mB.userData.real);}
 const W=[3.58,.82,10.67,2.17],c=[2.59,.56,4.42,2.2];popHelice([...W,props[0].s,.95,-2.5,.7],props[0].o);popHelice([...W,props[1].s,.95,-2.5,.7],props[1].o);popHelice([...c,1,.75,-1.76,.4],props[2].o);}
catch(e){console.warn('popa',e);}
