/* ================= SALÕES DE JANTAR EM TAMANHO REAL =================
   Os três salões iam de costado a costado. Cada um vai agora da porta do vizinho de ré à do vizinho de vante, com os mesmos móveis, louça, forros e luminárias da sala montada em m3_sets.js,
   repetidos na área toda. Aquela sala continua a servir à comparação das três classes.
   Plantas dos conveses D e F da revista The Shipbuilder, 1911 (Plates 4c e 5), só consultadas: largura inteira, caixas das caldeiras entrando pelas duas pontas do salão da 1ª classe e a escadaria da
   2ª classe dentro do salão dela. Reconstrução: distribuição das mesas, colunas e luminárias. A caixa de vante ficou deslocada para boreste, para a porta sair no lugar que tem na recepção. Os nichos formados por meias divisórias, na 1ª classe, não foram montados.
   Eixos de cada sala: x no comprimento do navio, z entre os costados, origem no meio. bl: blocos fechados [x0,x1,z0,z1]; pt: portas [x,z,nx,destino]. */
const JSL={1:{x:15.765,z:13.3,h:3.1,bl:[[-15.765,-8.865,-3.2,1.2],[11.535,15.765,-3.25,3.25]],pt:[[-15.765,2.2,1,'recepcao'],[15.765,4.5,-1,'copa1'],[15.765,-4.2,-1,'copa1']]},
 2:{x:11.5,z:12.2,h:2.8,bl:[[.6,6.6,-1.4,5.4]],pt:[[.6,-.2,-1,'escada2'],[-11.5,.5,1,'escAr2'],[11.5,-4.4,-1,'pasD']]},
 3:{x:8.25,z:13.2,h:2.5,bl:[],pt:[[-8.25,-4.1,1,'esc3'],[8.25,-4.5,-1,'copa3']]}};
/* o pedaço [a,b] x [c,d] está livre dos blocos, das portas e das paredes? */
const jsLivre=(q,a,b,c,d)=>a>-q.x+.55&&b<q.x-.55&&c>-q.z+.35&&d<q.z-.35&&!q.bl.some(r=>b>r[0]-.75&&a<r[1]+.75&&d>r[2]-.75&&c<r[3]+.75)&&!q.pt.some(p=>{const x0=p[2]>0?p[0]:p[0]-2,x1=p[2]>0?p[0]+2:p[0];return b>x0&&a<x1&&d>p[1]-.8&&c<p[1]+.8;});
/* peças repetidas ficam em grupos por trecho da sala, para o que está fora da vista não ser desenhado */
function jsGrupo(g,x,z,r,fn){const a=G();a.position.set(x,0,z);const pos=l=>l.map(p=>[p[0]-x,p[1]-z,...p.slice(2)]);fn(a,pos);a.traverse(o=>{if(!o.isInstancedMesh)return;const s=o.geometry.boundingSphere;if(!s||s.radius<r)o.geometry.boundingSphere=new T.Sphere(V(0,1,0),r);});g.add(a);return a;}
function jsCasca(g,q,wt,ft){const {x:X,z:Z,h}=q,W=(a,c,b,d,n)=>wall(Math.hypot(b-a,d-c),h,mT(wt,Math.hypot(b-a,d-c)/1.2,h/1.6),(a+b)/2,h/2,(c+d)/2,Math.atan2(n[0],n[1]),g);
 crFlat(g,-X,X,-Z,Z,0,mT(ft,X*2,Z*2),1);W(-X,-Z,X,-Z,[0,1]);W(-X,Z,X,Z,[0,-1]);
 /* pontas: cortadas onde uma caixa encosta nelas */[[-X,1],[X,-1]].forEach(([x,n])=>{let u=-Z;q.bl.filter(r=>Math.abs((n>0?r[0]:r[1])-x)<.01).sort((a,b)=>a[2]-b[2]).concat([[0,0,Z,Z]]).forEach(r=>{if(r[2]-u>.05)W(x,u,x,r[2],[n,0]);u=r[3];});});
 q.bl.forEach(r=>{W(r[0],r[2],r[1],r[2],[0,-1]);W(r[0],r[3],r[1],r[3],[0,1]);if(r[0]>-X+.05)W(r[0],r[2],r[0],r[3],[-1,0]);if(r[1]<X-.05)W(r[1],r[2],r[1],r[3],[1,0]);});}
function jsMonta(k,g,s){const q=JSL[k],{x:X,z:Z,h}=q,D=[0,0,1];s.doors=[];const zonas=(n,m,f)=>{for(let i=0;i<n;i++)for(let j=0;j<m;j++)f(-X+X*2*(i+.5)/n,-Z+Z*2*(j+.5)/m,X*2/n,Z*2/m);},na=(l,x,z,w,d)=>l.filter(p=>p[0]>=x-w/2&&p[0]<x+w/2&&p[1]>=z-d/2&&p[1]<z+d/2),
  luz=(l,c,i,d,y)=>l.forEach(p=>{const o=new T.PointLight(c,i,d,1.5);o.position.set(p[0],y,p[1]);g.add(o);}),grade=(px,pz,m)=>{const l=[],a=Math.round(X*2/px),b=Math.round(Z*2/pz);for(let i=0;i<a;i++)for(let j=0;j<b;j++){const x=-X+X*2*(i+.5)/a,z=-Z+Z*2*(j+.5)/b;if(!q.bl.some(r=>x>r[0]-m&&x<r[1]+m&&z>r[2]-m&&z<r[3]+m))l.push([x,z]);}return l;};
 if(k===1){jsCasca(g,q,whiteT,blueT);strapCeil(g,X*2,Z*2,0,h-.02,0);floorOver(g,X*2,Z*2,0,0,linoTile,.5);
  /* mesas aos pares, com corredores de metro e meio entre os pares */const M=[];[1.25,4.85,7.35,10.95,13.45].forEach(a=>[1.2,5.1,7.4,10.9].forEach(b=>[[a,b],[-a,b],[a,-b],[-a,-b]].forEach(([x,z])=>{if(jsLivre(q,x-1,x+1,z-1,z+1))M.push([x,z]);})));
  zonas(4,3,(x,z,w,d)=>{const m=na(M,x,z,w,d);if(!m.length)return;jsGrupo(g,x,z,Math.hypot(w,d)/2+1.5,(a,pos)=>{const l=pos(m);fnTables(l,a,1.05,1.05,0xfaf8f2);chairs(l.flatMap(p=>[[p[0]-.72,p[1],0,PI/2],[p[0]+.72,p[1],0,-PI/2],[p[0],p[1]-.72,-1],[p[0],p[1]+.72,1]]),a,0x2f5a3a);
   tableware(a,l.flatMap(p=>[[p[0]-.33,p[1],.6,-.6],[p[0]+.33,p[1],-.6,.6],[p[0],p[1]-.32,.6,.6],[p[0],p[1]+.32,-.6,-.6]]),{rim:true,glass:true,y:.79});});});
  for(let i=0;i<10;i++){const x=-13.5+i*3;[-Z+.04,Z-.04].forEach(z=>{const w=new T.Mesh(new T.PlaneGeometry(1.3,1.8),leadMat());w.position.set(x,1.7,z);w.rotation.y=z>0?PI:0;g.add(w);});}
  /* colunas entre as mesas de cada par */const C=[];[0,6.1,-6.1,12.2,-12.2].forEach(x=>[0,6.25,-6.25,10.9,-10.9].forEach(z=>{if(jsLivre(q,x-.2,x+.2,z-.2,z+.2))C.push([x,z]);}));{const ge=new T.LatheGeometry([[.16,0],[.16,.3],[.1,.4],[.1,2.8],[.17,2.95],[.17,3.1]].map(p=>new T.Vector2(p[0],p[1])),12),im=new T.InstancedMesh(ge,mWhite,C.length),m=new T.Matrix4();ge.boundingSphere=new T.Sphere(V(0,1.5,0),22);C.forEach((p,i)=>im.setMatrixAt(i,m.makeTranslation(p[0],0,p[1])));g.add(im);}
  /* aparadores: encostados nas caixas e nas pontas */[[-8.53,-1,1],[11.2,0,-1],[-X+.34,-8,1],[-X+.34,9.5,1],[X-.34,-9.5,-1],[X-.34,9.5,-1]].forEach(([x,z,n])=>{const a=G();a.position.set(x,0,z);pc(a,bx(.55,.9,2.4),km(0xe9e6de),0,.45,0);pc(a,bx(.6,.05,2.45),km(0x6e2f1c),0,.92,0);pc(a,bx(.02,.6,2.2),km(0xd8d2c2),n*.28,.45,0);g.add(a);});
  stFix(g,grade(3.5,3.3,.3).map(p=>[p[0],3.05,p[1]]));luz(grade(7.9,8.9,.5),0xffdca4,.5,12,2.3);stCeil(g);}
 else if(k===2){jsCasca(g,q,oakT,linoT);crFlat(g,-X,X,-Z,Z,h,new T.MeshStandardMaterial({color:0xf2eee2,roughness:.85,emissive:0xfff0d8,emissiveIntensity:.26}),-1);
  /* mesas compridas, em duas filas de nove metros; junto da escadaria ficam as mais curtas */const M=[];for(let j=-4;j<=4;j++)[-5.35,5.35].forEach(x=>{const z=j*2.55;if(jsLivre(q,x-4.5,x+4.5,z-.95,z+.95))M.push([x,z,9]);else[-2.4,2.4].forEach(e=>{if(jsLivre(q,x+e-2.1,x+e+2.1,z-.95,z+.95))M.push([x+e,z,4.2]);});});
  M.forEach(([x,z,l])=>jsGrupo(g,x,z,l/2+1,a=>{fnTables([[0,0]],a,l,.8,0xfaf8f2);const c=[],p=[],n=Math.floor((l-1)/.8+.01);for(let i=0;i<=n;i++){const u=(i-n/2)*.8;c.push([u,-.65,-1],[u,.65,1]);p.push([u,-.24,-.45,.7],[u,.24,.45,-.7]);}chairs(c,a,0x8a2a2a);tableware(a,p,{cup:true,y:.79});}));
  pnoPut(g,-X+.34,-2.6,PI/2);stTulip(g,grade(4,2.6,.3).map(p=>[p[0],2.79,p[1]]));luz(grade(7.7,8.2,.4),0xffdca4,.5,11,2.3);}
 else{jsCasca(g,q,pine3T,redFlT);const M=[];for(let j=-4;j<=4;j++)[-3.75,3.75].forEach(x=>{const z=j*2.7;if(jsLivre(q,x-3.2,x+3.2,z-.9,z+.9))M.push([x,z,6.4]);else[-1.6,1.6].forEach(e=>{if(jsLivre(q,x+e-1.4,x+e+1.4,z-.9,z+.9))M.push([x+e,z,2.8]);});});
  M.forEach(([x,z,l])=>jsGrupo(g,x,z,l/2+1,a=>{fnTables([[0,0]],a,l,.7,0xcfae7c);const c=[],p=[],n=Math.floor((l-.6)/.62+.01);for(let i=0;i<=n;i++){const u=(i-n/2)*.62;c.push([u,-.55,-1],[u,.55,1]);p.push([u,-.2,-.45,.62],[u,.2,.45,-.62]);}chairs(c,a,0x9a7447);tableware(a,p,{cup:true,enam:true,y:.79});}));
  fkCeil(g,X*2,Z*2,2.474,0);ac3(g,Object.assign({w:X*2,h,d:Z*2,step:1.2,beam:1.2,kind:'steel',gaps:{W:[-4.1],E:[-4.5]},pipes:[[-3.6,.055,0xe8e4da],[-3.42,.03,0xb98a52],[3.6,.045,0xe8e4da]]},AC3W));
  const L=[],y=.79;M.forEach(([x,z,l])=>(l>5?[-2,2]:[0]).forEach(e=>j3Mesa(L,x+e+.31,z,y)));rfAdd(g,L,p3Mat());
  const C=[];for(let j=-4;j<4;j+=2)[-7,0,7].forEach(x=>{const z=(j+.5)*2.7;if(jsLivre(q,x-.15,x+.15,z-.15,z+.15))C.push([fnC(.055,.055,2.5,14),0xe9e5da,x,1.25,z],[fnC(.09,.1,.05,14),0xcfcabc,x,.025,z],[fnC(.1,.06,.08,14),0xcfcabc,x,2.3,z]);});g.add(new T.Mesh(fnMerge(C),fnMat()));
  [-6,-2,2,6].forEach(x=>{ac3Poster(g,x,1.62,-Z+.03,0);ac3Poster(g,x,1.62,Z-.03,PI);});for(let j=-1;j<=1;j++)[-5,0,5].forEach(x=>lampCage(x,2.327,j*7.6,g,.7,11));}
 q.pt.forEach(p=>addDoor(g,s,p[0],0,p[1],p[2],0,p[3]));}
/* piso andável: a sala toda menos os blocos */
[[9.15,0,8.65,PI/2],[10.6,0,-6.4,PI/2],[7.5,0,1.35,PI/2]].forEach((sp,k)=>{const q=JSL[k+1];q.sp=sp;q.surf=[[-q.x+.4,q.x-.4,-q.z+.4,q.z-.4,0]];q.surf.blk=q.bl.map(r=>[r[0]-.3,r[1]+.3,r[2]-.3,r[3]+.3]);});
