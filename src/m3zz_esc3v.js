/* ================= AS QUATRO ESCADAS DO ESPAÇO ABERTO DA 3ª CLASSE (convés D, vante) =================
   Relatório britânico de 1912: quatro escadas separadas, cada uma com dois lances lado a lado de 4 pés (1,22 m). As duas de vante subiam ao convés C, uma de cada bordo, e a de
   boreste também descia ao E, seguindo ao F e ao G. As duas de ré desciam ao E, e a de bombordo seguia ao F.
   Plantas da revista The Shipbuilder, 1911 (Plates 4b, 4c e 4d): os dois pares ficam fora da linha das escotilhas, um a vante da nº 2 e outro junto da nº 3. No convés C, o par de vante
   sai logo a vante da antepara do castelo de proa; no E, o par de ré fica junto da passagem transversal, e a de boreste de vante, junto das cabines.
   A de vante a boreste segue aos conveses F e G em m3zz_esc3f.js. A de ré a bombordo segue ao F em m3zz_esc3p.js.
   São reconstrução: sentido de cada lance, inclinação, degraus, corrimãos, guarda-corpos, patamares, portas, luzes e cores. O vestíbulo do castelo de proa do museu é um só; na planta, a
   entrada da 3ª classe e a dos refeitórios da tripulação são separadas.
   x aponta para a proa e z para boreste; f0..f1: lances de vante; r0..r1: lances de ré; zc: eixo de cada escada; w: meia largura; C, E: altura do piso dos conveses vizinhos. */
const E3V={zc:5.25,w:1.2,f0:6.2,f1:8.7,r0:-8.4,r1:-5.7,C:2.72,E:-2.72,hC:2.3,hE:2.5,n:13,cx:4.75,ex:9.9,rx:-9.7,dC:5.45,dE:9.25,X:97.6,Z:5.35};
/* tira de uma lista de retângulos [x0, x1, z0, z1] o que cai dentro dos vãos */
function e3Cut(R,H){H.forEach(h=>{R=R.flatMap(r=>{const a=Math.max(r[0],h[0]),b=Math.min(r[1],h[1]),c=Math.max(r[2],h[2]),d=Math.min(r[3],h[3]);if(b-a<1e-4||d-c<1e-4)return [r];
 return [[r[0],a,r[2],r[3]],[b,r[1],r[2],r[3]],[a,b,r[2],c],[a,b,d,r[3]]].filter(q=>q[1]-q[0]>1e-4&&q[3]-q[2]>1e-4);});});return R;}
const e3Z=(q,m)=>[q*E3V.zc-E3V.w-(m||0),q*E3V.zc+E3V.w+(m||0)];
/* vãos do piso (dois de ré e o de boreste a vante) e do forro (os dois de vante) */
const e3Piso=()=>[-1,1].map(q=>[E3V.r0,E3V.r1,...e3Z(q)]).concat([[E3V.f0,E3V.f1,...e3Z(1)]]),e3Teto=()=>[-1,1].map(q=>[E3V.f0,E3V.f1,...e3Z(q)]);
Object.assign(DOORS,{'aberto3|corr3v':['pinho',DKP,DKPF,'corr3v'],'aberto3|w:caldeiras:e3vB':['pinho',DKP,DKPF,'w:caldeiras:e3vB'],'aberto3|w:caldeiras:e3vE':['pinho',DKP,DKPF,'w:caldeiras:e3vE']});
Object.assign(DLBL,{'w:caldeiras:e3vB':'Entrada sob o castelo de proa (convés C, bombordo)','w:caldeiras:e3vE':'Entrada sob o castelo de proa (convés C, boreste)'});
enrich('aberto3',(g,s)=>{const {zc,w,f0,f1,r0,r1,C,E,hC,hE,n,cx,ex,rx,dC,dE}=E3V,L=[],H=2.6,wh=0xcfccc2,c=0x9a9484,wd=0x7a5a3a,ct=crM().ceil,cp=G(),ep=G(),LC=[],LE=[];g.add(cp);g.add(ep);
 /* dois lances lado a lado, com corrimão de cada lado e no meio */
 const lance=(D,xa,ya,xb,yb,z)=>{[-1,1].forEach(k=>crFlight(D,xa,ya,xb,yb,z+k*w/2,w-.05,n,{c:wd,r:0xb8b2a2,str:0x8c8a80,so:0xd2cdbf,nose:0xa8884a}));const a=Math.atan2(yb-ya,xb-xa),l=Math.hypot(xb-xa,yb-ya);
  [-1,0,1].forEach(k=>{const Z=z+k*(w-.05);D.push([hrGeo(V(xa,ya+.9,Z),V(xb,yb+.9,Z),'b'),wd],[fnC(.012,.012,l,8),0x55585a,(xa+xb)/2,(ya+yb)/2+.48,Z,0,0,a-PI/2]);for(let i=0;i<=4;i++){const t=.03+i*.235;D.push([fnC(.017,.017,.92,10),0x55585a,xa+(xb-xa)*t,ya+(yb-ya)*t+.46,Z]);}});};
 /* guarda-corpo de ferro em volta de um vão do piso */
 const guarda=(D,P,y)=>{for(let i=0;i<P.length-1;i++){const a=P[i],b=P[i+1],dx=b[0]-a[0],dz=b[1]-a[1],l=Math.hypot(dx,dz),k=Math.max(1,Math.round(l/.7)),ry=Math.atan2(-dz,dx);D.push([hrGeo(V(a[0],y+.98,a[1]),V(b[0],y+.98,b[1]),'b'),wd]);[.35,.66].forEach(h=>D.push([fnB(l,.02,.02),0x55585a,(a[0]+b[0])/2,y+h,(a[1]+b[1])/2,0,ry]));for(let j=0;j<=k;j++)D.push([fnC(.017,.017,.98,10),0x55585a,a[0]+dx*j/k,y+.49,a[1]+dz*j/k]);}};
 const borda=(D,x0,x1,z0,z1,y,h)=>[[z0,1],[z1,-1]].forEach(q=>D.push([fnB(x1-x0,h,.03),wh,(x0+x1)/2,y,q[0]-q[1]*.005]));
 const luz=(p,x,y,z)=>{const k=p.children.length;lampCage(x,y,z,p,.1,2);p.children.slice(k).filter(o=>o.isLight).forEach(o=>p.remove(o));};
 [-1,1].forEach(q=>{const z=q*zc,z0=z-w,z1=z+w,sg=q>0?1:-1;
  /* ---- vante: sobe para a ré até o convés C ---- */
  lance(L,f1,0,f0,C,z);
  [z0-.03,z1+.03].forEach(zz=>L.push([fnB(f1-f0+.12,.2,.05),wh,(f0+f1)/2,H-.09,zz]));L.push([fnB(.05,.2,w*2+.1),wh,f1+.03,H-.09,z],[fnB(.04,C-H+.17,w*2),wh,f0-.02,(C+H)/2-.09,z]);
  {const T=C+hC,W=(x0,a,x1,b,y,h,m,gp)=>gp===0?crWall(cp,bhSteelT,x0,a,x1,b,y,h,m):crSide(cp,LC,bhSteelT,c,x0,a,x1,b,y,h,m,gp);
   crFlat(cp,cx,f0,z0,z1,C,linoT,1);crFlat(cp,cx,f1,z0,z1,T,ct,-1);
   W(cx,z0,cx,z1,C,hC,[1,0]);W(cx,z0,f0,z0,C,hC,[0,1],q<0?[[dC-cx,.5]]:[]);W(cx,z1,f0,z1,C,hC,[0,-1],q>0?[[dC-cx,.5]]:[]);
   const y=H-.02,h=T-y;W(f0,z0,f1,z0,y,h,[0,1],0);W(f0,z1,f1,z1,y,h,[0,-1],0);W(f1,z0,f1,z1,y,h,[-1,0],0);
   addDoor(cp,s,dC,C,q>0?z1:z0,0,-q,'w:caldeiras:e3v'+(q>0?'E':'B'));luz(cp,(cx+f0)/2,T-.05,z);}
  /* ---- ré: desce para a ré até o convés E ---- */
  lance(L,r1,0,r0,E,z);guarda(L,[[r1,z0-.03],[r0-.03,z0-.03],[r0-.03,z1+.03],[r1,z1+.03]],0);
  poco(rx,r0,r0,r1,z0,z1,[]);crPass(ep,s,rx,E,z,1,0,'travF',{w:1.3,h:2.1,tx:pine3T,fl:linoT});luz(ep,(rx+r0)/2,E+hE-.03,z);});
 /* ---- boreste de vante: outro lance embaixo do primeiro desce até o convés E, junto das cabines ---- */
 {const z=zc,z0=z-w,z1=z+w;lance(L,f0,0,f1,E,z);[z0-.03,z1+.03].forEach(zz=>guarda(L,[[f0,zz],[f1,zz]],0));poco(f1,ex,f0,f1,z0,z1,[[dE-f1,.5]],1);addDoor(ep,s,dE,E,z1,0,-1,'corr3v');luz(ep,(f1+ex)/2,E+hE-.03,z);}
 /* poço no convés E: patamar de a0 a a1 e lance de b0 a b1 */
 function poco(a0,a1,b0,b1,z0,z1,gp,vante){const k=vante?-1:1,xf=vante?ex:rx,xe=vante?f0:r1,yT=E+hE;crFlat(ep,Math.min(a0,b0),Math.max(a1,b1),z0,z1,E,linoT,1);crFlat(ep,a0,a1,z0,z1,yT,ct,-1);
  crSide(ep,LE,bhSteelT,c,xf,z0,xf,z1,E,hE,[k,0],vante?[]:[[w,.7]]);crWall(ep,bhSteelT,xe,z0,xe,z1,E,-E,[-k,0]);
  crSide(ep,LE,bhSteelT,c,a0,z0,a1,z0,E,hE,[0,1]);crSide(ep,LE,bhSteelT,c,a0,z1,a1,z1,E,hE,[0,-1],gp);
  crWall(ep,bhSteelT,b0,z0,b1,z0,E,-E-.01,[0,1]);crWall(ep,bhSteelT,b0,z1,b1,z1,E,-E-.01,[0,-1]);borda(LE,b0,b1,z0,z1,-.1,.2);
  LE.push([fnB(.04,-yT+.005,w*2),wh,vante?f1+.02:r0-.02,yT/2,(z0+z1)/2]);}
 rfAdd(g,L,crM().wd);rfAdd(cp,LC,crM().wd);rfAdd(ep,LE,crM().wd);
 /* com a escotilha aberta, o convés C de verdade aparece pelo vão: o patamar de cima se recolhe e o vão da escada mostra só o escuro */
 const tp=G();[-1,1].forEach(q=>{const o=new T.Mesh(new T.PlaneGeometry(f1-f0+.02,w*2+.02),new T.MeshBasicMaterial({color:0x0b0a08}));o.rotation.x=PI/2;o.position.set((f0+f1)/2,H+.02,q*zc);tp.add(o);});g.add(tp);tp.visible=false;
 HTC.e3=on=>{const v=!on||S.visit==='aberto3'&&F.p.y>s.O.y+.9;cp.visible=v;tp.visible=!v;};HTC.e3(HTC.k>.001);
 /* os móveis só barram quem está no convés D */s.surf.blk.forEach(b=>{if(b.length<6)b.push(-.9,1.6);});});
{const {zc,w,f0,f1,r0,r1,C,E,n,cx,ex,rx}=E3V,m=.28,s=SETS.aberto3,R=s.surf[0],up=(a,ya,b,yb)=>(z=>Object.assign([Math.min(a,b),Math.max(a,b),z-w/2+.22,z+w/2-.22,crStep(a,ya,b,yb,n)],{up:1})),P=[];
 /* piso do convés D sem os vãos; embaixo do lance de bombordo a vante só se entra até onde há altura */
 e3Cut([R.slice(0,4)],[-1,1].map(q=>[r0-m,r1-.02,...e3Z(q,m)]).concat([[f0+.02,f1-.02,...e3Z(1,m)],[f0+.75,f1-.02,...e3Z(-1,m)]])).forEach(r=>P.push([...r,0]));s.surf.splice(0,1,...P);
 [-1,1].forEach(q=>{const [z0,z1]=e3Z(q,-m);[-1,1].forEach(k=>{s.surf.push(up(f1,0,f0,C)(q*zc+k*w/2),up(r1,0,r0,E)(q*zc+k*w/2));if(q>0)s.surf.push(up(f0,0,f1,E)(q*zc+k*w/2));});
  s.surf.push([cx+m,f0+.02,z0,z1,C],[rx+m,r0+.02,z0,z1,E]);if(q>0)s.surf.push([f1-.02,ex-m,z0,z1,E]);});}
/* passagem de embarque de vante: um vão de cada lado para o pé das escadas de ré */
enrich('travF',(g,s)=>[-1,1].forEach(q=>crPass(g,s,EMX.a,0,q*5.7,-1,0,'aberto3',{w:1.3,h:2.1,tx:pine3T,fl:linoT})));
/* O espaço ia de bordo a bordo: bancos dos músicos também acompanham o costado, mantendo os instrumentos rígidos e interativos. */
const E3C={X:91.95,y0:DY.D+2.75,half:8,z0:6.6,z1:7.05,h:2.6,lados:[-1,1],fora:o=>o===QT.g||FK&&o===FK.g||o.userData.csNao};
/* Mesmo deslocamento e ângulo dos demais bancos, mas aplicado ao conjunto rígido completo.
   Câmara, alvos de toque e animações continuam no referencial dos instrumentos. */
function e3MusAlign(o,x,z){const side=Math.sign(z),y=.43,hw=X=>csMeia(E3C.X+X,E3C.y0+y),a=-Math.atan(side*(hw(x+.4)-hw(x-.4))/.8),D=side*(hw(x)-E3C.half),c=Math.cos(a),sn=Math.sin(a);
 const pt=p=>{const dx=p.x-x,dz=p.z-z;return V(x+dx*c+dz*sn,p.y,z+D-dx*sn+dz*c);};
 o.position.copy(pt(o.position));o.rotation.order='YXZ';o.rotation.y+=a;return pt;}
enrich('aberto3',(g,s)=>{csCurva(g,E3C);
 if(FK&&FK.g&&FK.g.parent===g){const pt=e3MusAlign(FK.g,htBankRow(-1)[2],-7.6);FK.c.copy(pt(FK.c));}
 if(QT.g&&QT.g.parent===g)e3MusAlign(QT.g,htBankRow(1)[2],7.6);
 g.updateMatrixWorld(true);const inv=new T.Matrix4().copy(g.matrixWorld).invert(),m=new T.Matrix4(),bb=new T.Box3(),block=o=>{if(!o.geometry.boundingBox)o.geometry.computeBoundingBox();bb.copy(o.geometry.boundingBox).applyMatrix4(m.multiplyMatrices(inv,o.matrixWorld));s.surf.blk.push([bb.min.x-.055,bb.max.x+.055,bb.min.z-.055,bb.max.z+.055]);};
 [FK&&FK.g,QT.g].filter(o=>o&&o.parent===g).forEach(o=>o.traverse(c=>{if(c.isMesh&&/^bench/.test(c.geometry.name))block(c);}));
 if(QT.g&&QT.g.parent===g){const p=V(1.88,0,.12).applyQuaternion(QT.g.quaternion).add(QT.g.position);s.surf.blk.push([p.x-.37,p.x+.37,p.z-.32,p.z+.32]);(g.userData.dtR||[]).push([p.x,p.z,.85,.65]);}
});csPisos(SETS.aberto3.surf,E3C,-9.65,9.65,7.6,.85);
SETS.aberto3.spB={z_e3v:[9.3,0,3.2,2.35],_:SETS.aberto3.spawn};
/* popa, convés C: a sala geral (boreste) e a de fumar (bombordo) iam do eixo do navio até o costado, que se fecha para ré */
const G3C={X:-108.9,y0:DY.C+2.75,cl:-4.5,half:9,z0:7.95,z1:8.3,h:2.6,lados:[1]},FM3C={X:-107.9,y0:DY.C+2.75,cl:4,half:8,z0:6.85,z1:7.25,h:2.6,lados:[-1]};
enrich('geral3',g=>csCurva(g,G3C));enrich('fumar3',g=>csCurva(g,FM3C));
