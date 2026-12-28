/* ================= VERANDAH CAFÉ: PORTAS PARA O PASSEIO E SALA DE BORESTE =================
   No fim do convés A havia duas salas iguais, uma de cada lado da escada da 2ª classe, abertas para o passeio por portas de correr. No modelo do navio só
   existia a face de fora de cada porta, fechada. Aqui ela ganha vão, folhas que correm e a sala do outro lado.
   Documentado: as duas salas, a treliça verde com hera, o vime, a de boreste para não fumantes e as portas para o passeio. Interpretação: o mecanismo da
   porta, o que fica por trás das folhas e a distribuição das mesas de boreste, que repete a de bombordo. */
const VR={W:1.37,H:2.31,ex:.39,ey:.6,C:.07,c:0x673b1c};
/* contorno da meia porta: reto no meio do par e com o canto de cima arredondado do lado de fora. e: recuo para dentro */
function vrForma(e){const s=new T.Shape(),{W,H,ex,ey}=VR;s.moveTo(e,e);s.lineTo(W-e,e);s.lineTo(W-e,H-e);s.lineTo(ex,H-e);s.absellipse(ex,H-ey,ex-e,ey-e,PI/2,PI,false);s.lineTo(e,e);return s;}
/* folha com o caixilho do modelo: três fiadas de vidros altos, travessa larga e painel baixo. x = 0 no batente, x = W no encontro das duas */
function vrFolha(){return fnGet('vrF',()=>{const {W,H,ex,ey}=VR,s=vrForma(0),r=(a,b,c,d)=>{const p=new T.Path();p.moveTo(a,b);p.lineTo(c,b);p.lineTo(c,d);p.lineTo(a,d);p.closePath();s.holes.push(p);};
 r(.09,.09,W-.085,.42);[[.6,1.14],[1.17,1.71]].forEach(y=>{r(.035,y[0],.67,y[1]);r(.7,y[0],W-.085,y[1]);});r(.7,1.74,W-.085,H-.035);{const p=new T.Path();p.moveTo(.036,1.74);p.lineTo(.67,1.74);p.lineTo(.67,H-.035);p.lineTo(ex,H-.035);p.absellipse(ex,H-ey,ex-.035,ey-.035,PI/2,PI,false);p.closePath();s.holes.push(p);}
 const g=new T.ExtrudeGeometry(s,{depth:.04,bevelEnabled:false,curveSegments:12});g.translate(0,0,-.02);const L=[[g,VR.c,0,0,0]];
 /* concha de puxar embutida no montante do meio, nas duas faces */[-1,1].forEach(k=>L.push([fnB(.034,.15,.004),0xb08d4a,W-.042,1.0,k*.0212],[fnB(.016,.1,.004),0x4a3a1e,W-.042,1.0,k*.0232]));return L;});}
let _vrV=null;const vrVidro=()=>_vrV||(_vrV=new T.ShapeGeometry(vrForma(.012),12));
/* par de folhas de correr. A porta é sempre a mesma peça; quem manda é o ângulo que o resto do museu usa nas portas de dobradiça (0 fechada, 1,42 aberta),
   traduzido aqui em deslocamento: assim o toque, o empurrão, a colisão e o fechamento seguem a regra única das portas */
function vrPar(par,x,y,z,nx,nz,mat,vid,z0){const g=G();g.position.set(x,y,z);g.rotation.y=Math.atan2(nx,nz);par.add(g);
 const f=k=>{const h=G();h.position.set(-k*VR.W,0,z0);h.userData.pzx=k*VR.W;h.userData.mv=1;const a=new T.Mesh(vrFolha(),mat),b=new T.Mesh(vrVidro(),vid);[a,b].forEach(o=>{o.scale.x=k;o.userData.noEdge=true;h.add(o);});b.renderOrder=2;
  h.updateMatrix=function(){const u=Math.min(1,Math.abs(this.rotation.y)/1.42);this.matrix.makeTranslation(-k*(VR.W+u*(VR.W-.09)),0,z0);this.matrixWorldNeedsUpdate=true;};g.add(h);return h;};
 const a=f(1),b=f(-1);a.userData.par=b;return {g,h:a};}
/* guarnição de madeira em arco em volta do vão, com a espessura da parede */
function vrAro(p,cor){const {W,H,ex,ey,C}=VR,out=e=>{const s=new T.Shape();s.moveTo(-W-e,0);s.lineTo(-W-e,H-ey);s.absellipse(-W+ex,H-ey,ex+e,ey+e,PI,PI/2,true);s.lineTo(W-ex,H+e);s.absellipse(W-ex,H-ey,ex+e,ey+e,PI/2,0,true);s.lineTo(W+e,0);return s;};
 const s=out(C),h=out(-.012);s.lineTo(W-.012,0);const q=h.getPoints(12).reverse();q.forEach(v=>s.lineTo(v.x,v.y));s.closePath();const g=new T.ExtrudeGeometry(s,{depth:p,bevelEnabled:false,curveSegments:12});return [g,cor||VR.c,0,0,0];}
/* cantos de parede acima do arco: o recorte da parede é um retângulo */
function vrCanto(cor){const {W,H,ex,ey}=VR,s=new T.Shape(),m=.03;s.moveTo(-W-m,-m);s.lineTo(-W-m,H+m);s.lineTo(W+m,H+m);s.lineTo(W+m,-m);s.lineTo(W,-m);s.lineTo(W,H-ey);s.absellipse(W-ex,H-ey,ex,ey,0,PI/2,false);s.lineTo(-W+ex,H);s.absellipse(-W+ex,H-ey,ex,ey,PI/2,PI,false);s.lineTo(-W,-m);s.closePath();return [new T.ShapeGeometry(s,12),cor,0,0,0];}
/* lado da sala: mesma porta, com o passeio e o mar por trás */
function vrSala(g,s,t){const x=-4.5,ry=PI/2;holeWall(g,x,0,0,ry,VR.W+.02,0,VR.H+.02);const p=vrPar(g,x,0,0,1,0,fnMat(),crM().glass,-.06),L=[vrAro(.15),[fnB(2*VR.W,.014,.2),0x4a2a14,0,.007,-.08]];L[0][4]=-.12;rfAdd(p.g,L,fnMat());{const q=vrCanto(0)[0],u=q.attributes.uv,m=mT(cafWT,1,1);for(let i=0;i<u.count;i++)u.setXY(i,u.getX(i)/1.2,u.getY(i)/1.6);const c=new T.Mesh(q,m);c.position.z=.001;p.g.add(c);}
 /* o que se vê pelos vidros: tábuas do passeio e o horizonte */{const f=new T.Mesh(new T.PlaneGeometry(2*VR.W+1.6,2.2),mT(teakDk(),4,2.2));f.rotation.x=-PI/2;f.position.set(0,-.004,-1.22);p.g.add(f);const m=seaGlass(new T.PlaneGeometry(9,5));m.position.set(0,1.2,-2.3);p.g.add(m);}
 p.g.traverse(o=>{if(o.isMesh)o.userData.door=t;});(s.doors=s.doors||[]).push({p:[x,0,0],n:[1,0],t,leaf:p.h,a:0,wide:1,larg:1.37,dk:['verand',2,VR.c,VR.c,0,2]});}
let _vrD=null;const teakDk=()=>_vrD||(_vrD=ctex(256,256,(c,w,h)=>{c.fillStyle='#b98f5c';c.fillRect(0,0,w,h);for(let i=0;i<8;i++){c.fillStyle=['rgba(80,45,15,.10)','rgba(255,230,180,.10)','rgba(90,55,20,.05)','rgba(0,0,0,0)'][i%4];c.fillRect(0,i*32,w,32);c.fillStyle='rgba(30,20,10,.75)';c.fillRect(0,i*32,w,2);}}));
enrich('palm',(g,s)=>vrSala(g,s,'w:ponte:verP'));enrich('palmB',(g,s)=>vrSala(g,s,'w:ponte:verB'));
SETS.palmB.O=V(720,-2600,0);SETS.palmB.spawn=[-2.9,0,-.9,-PI/2];
Object.assign(DLBL,{palmB:'Verandah Café','w:ponte:verP':'Passeio do convés A','w:ponte:verB':'Passeio do convés A'});
