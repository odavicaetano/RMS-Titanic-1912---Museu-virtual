/* ===== MÓDULO 6g - portões nas grades brancas do convés dos Botes =====
   O modelo do navio traz grades que atravessam o convés de lado a lado, nos dois bordos (x 50,2; a ré, x -27,9 a boreste e -26,6 a bombordo): são as únicas que fecham
   uma passagem caminhável. O vão do meio de cada uma vira um portão de dobradiça, com as mesmas barras, alturas e pintura da grade.
   Nenhuma fonte consultada descreve o fecho desse vão: a dobradiça é uma solução plausível, e a abertura automática por proximidade é uma
   comodidade do museu, não um mecanismo de 1912. As demais grades (bordas, turcos, castelo e tombadilho) são guarda-corpos fixos ou seções
   desmontáveis de serviço e não se movem; as escadas da proa têm a boca livre no modelo e nas plantas, por isso não ganham portão. */
/* Sistema separado das portas: a proximidade vale só para os portões desta lista. Portas ficam em m3zc_portas.js e abrem apenas por toque. */
const PTG={L:[],g:null};
(function(){if(!GL)return;let me=null;root.updateMatrixWorld(true);const inv=new T.Matrix4().copy(root.matrixWorld).invert(),M4=new T.Matrix4(),v=V(0,0,0);
 root.traverse(o=>{if(o.isMesh&&o.name==='M_super_76'&&o.parent&&o.parent.name==='G_super')me=o;});if(!me)return;
 const p=me.geometry.attributes.position,ix=me.geometry.index;if(!ix)return;M4.multiplyMatrices(inv,me.matrixWorld);const RX=[50.211,-27.906,-26.58],found={};
 /* lê as barras e os montantes na própria malha e os retira dela: a grade é refeita abaixo, no mesmo lugar, com barras redondas */
 for(let i=0;i<ix.count;i+=3){const b=[1e9,-1e9,1e9,-1e9,1e9,-1e9];for(let k=0;k<3;k++){v.fromBufferAttribute(p,ix.getX(i+k)).applyMatrix4(M4);b[0]=Math.min(b[0],v.x);b[1]=Math.max(b[1],v.x);b[2]=Math.min(b[2],v.y);b[3]=Math.max(b[3],v.y);b[4]=Math.min(b[4],v.z);b[5]=Math.max(b[5],v.z);}
  const r=RX.find(x=>Math.abs(b[0]-x)<.004&&Math.abs(b[1]-x)<.004);if(r===undefined||b[2]<28.4||b[3]>30.6)continue;const lo=Math.min(Math.abs(b[4]),Math.abs(b[5])),hi=Math.max(Math.abs(b[4]),Math.abs(b[5]));if(b[4]*b[5]<0||lo<6.85||hi>11.8)continue;
  const s=b[4]>0?1:-1,k=r+'|'+s,F_=found[k]||(found[k]={x:r,s,st:new Set(),ba:new Set(),y0:9e9,y1:-9e9,z0:9e9,z1:-9e9});if(b[3]-b[2]>hi-lo){F_.st.add(((lo+hi)/2).toFixed(2));}else F_.ba.add(((b[2]+b[3])/2).toFixed(2));
  F_.y0=Math.min(F_.y0,b[2]);F_.y1=Math.max(F_.y1,b[3]);F_.z0=Math.min(F_.z0,lo);F_.z1=Math.max(F_.z1,hi);const a=ix.getX(i);ix.setX(i+1,a);ix.setX(i+2,a);}
 ix.needsUpdate=true;const wh=me.material.clone();wh.side=DS;wh.vertexColors=false;const gv=new T.MeshStandardMaterial({color:0x8b8f90,metalness:.7,roughness:.42,clippingPlanes:CLIP});
 const g=G();root.add(g);PTG.g=g;const put=(L,m,q)=>{const o=new T.Mesh(fnMerge(L),m);o.castShadow=me.castShadow;o.receiveShadow=true;o.userData.noEdge=true;q.add(o);return o;};
 Object.values(found).forEach(f=>{const st=[...f.st].map(Number).sort((a,b)=>a-b),ba=[...f.ba].map(Number).sort((a,b)=>a-b);if(st.length<4||ba.length<3)return;const s=f.s,x=f.x,y0=f.y0-.02,yt=ba[ba.length-1],zA=st[1],zB=st[2],W=0xffffff,L=[],ro=(r,z0,z1,y)=>[fnC(r,r,z1-z0,10),W,x,y,s*(z0+z1)/2,PI/2];
  /* parte fixa: montantes de ferro com bolas nos cruzamentos e sapata no convés; barras interrompidas no vão */
  st.forEach((z,i)=>{L.push([fnC(.021,.024,yt-y0,12),W,x,(yt+y0)/2,s*z],[fnC(.05,.056,.018,16),W,x,y0+.022,s*z]);ba.forEach(y=>L.push([new T.SphereGeometry(.034,12,9),W,x,y,s*z]));});
  ba.forEach((y,i)=>{const r=i===ba.length-1?.021:.0145;L.push(ro(r,f.z0,zA,y),ro(r,zB,f.z1,y));});put(L,wh,g);
  /* folha: quadro com as mesmas barras, duas dobradiças de olhal no montante de dentro e trinco de gravidade no de fora */
  const h=G(),w=zB-zA,K=[],Q=[],a=.062,b=w-.062,bz=(r,z0,z1,y)=>[fnC(r,r,z1-z0,10),W,0,y,s*(z0+z1)/2,PI/2];h.position.set(x,0,s*zA);g.add(h);
  [a,b].forEach(z=>{K.push([fnC(.017,.017,yt-ba[0]+.034,12),W,0,(yt+ba[0])/2,s*z]);ba.forEach(y=>K.push([new T.SphereGeometry(.026,12,8),W,0,y,s*z]));});ba.forEach((y,i)=>K.push(bz(i===ba.length-1?.019:.0135,a,b,y)));
  [ba[1]-.13,yt-.13].forEach(y=>{Q.push([fnC(.031,.031,.05,14),W,0,y,0],[fnC(.009,.009,.085,8),W,0,y,0],[fnB(.014,.034,.05),W,0,y,s*.038]);});
  Q.push([fnB(.03,.05,.012),W,0,yt-.13,s*(b+.018)],[fnB(.012,.016,.085),W,0,yt-.125,s*(b+.035)],[new T.SphereGeometry(.014,10,7),W,.026,yt-.13,s*(b-.0)]);put(K,wh,h);put(Q,gv,h);
  put([[fnB(.03,.045,.012),W,x,yt-.135,s*(zB-.027)]],gv,g);
  const d={x,z:s*(zA+zB)/2,y:y0,s,h,v:0,u:1,z0:s*zA,z1:s*zB,blk:[x-.3,x+.3,Math.min(s*zA,s*zB)-.02,Math.max(s*zA,s*zB)+.02,y0+.1]};PTG.L.push(d);
  /* a parte fixa também passa a barrar o caminho: o visitante usa o portão */
  [[f.z0-.1,zA],[zB,f.z1+.1]].forEach(q=>FNV.blk.push([x-.3,x+.3,s>0?q[0]:-q[1],s>0?q[1]:-q[0],y0+.1]));FNV.blk.push(d.blk);d.y4=d.blk[4];});
 /* acompanha a superestrutura na vista explodida */
 root.updateMatrixWorld(true);if(me.parent)me.parent.attach(g);})();
/* abre para o lado oposto ao de quem chega, começa a 4,6 m (o passo no convés é rápido), fica aberto enquanto houver alguém perto e fecha devagar */
function ptStep(dt){if(!PTG.g)return;if(PTG.bp!==!!S.bp){/* no Blueprint, as mesmas grades na cor das linhas do desenho */PTG.bp=!!S.bp;PTG.ln=PTG.ln||new T.MeshBasicMaterial({color:0x9bd8ff,transparent:true,opacity:.75,clippingPlanes:CLIP});PTG.g.traverse(o=>{if(!o.isMesh)return;o.userData.pm=o.userData.pm||o.material;o.material=S.bp?PTG.ln:o.userData.pm;});}const on=S.walk==='ponte'&&!S.visit&&!S.gavea;PTG.L.forEach(q=>{const dx=F.p.x-q.x,dz=F.p.z-q.z,r=Math.hypot(dx,dz),near=on&&Math.abs(F.p.y-q.y)<1.4&&r<(q.v>0?5.4:4.6);if(near&&q.v<.02)q.u=dx>=0?1:-1;
  if(!near&&!q.v)return;q.v=Math.max(0,Math.min(1,q.v+(near?dt/.65:-dt/1.2)));const e=q.v*q.v*(3-2*q.v);q.h.rotation.y=-q.u*q.s*1.52*e;q.blk[4]=q.v>.5?-999:q.y4;
  /* quem anda de frente para a parte fixa, junto ao portão, é levado de leve até o vão */
  if(near&&keys.w&&Math.abs(dx)<1.3&&Math.sin(F.yaw)*dx>.0&&Math.abs(Math.sin(F.yaw))>.6){const m=Math.abs(q.z1-q.z0)/2-.22;if(Math.abs(dz)>m&&Math.abs(dz)<4){const z=F.p.z-Math.sign(dz)*2.4*dt,y=navMove(F.p.x,F.p.z,F.p.y,F.p.x,z);if(y!==null)F.p.z=z;}}});}
