/* ================= GÁVEA: CESTO DO VIGIA =================
   Mesmo contorno, altura, lugar e tinta da peça do modelo. O que mudou: chapa curva fina no lugar da parede de 12 cm, piso com espessura própria, cantoneira na base,
   tirantes com volume (eram folhas soltas), corrimão redondo e telefone.
   Confirmado: cesto curvo de chapa clara, aberto em cima, com cerca de 1,1 m, preso à face de vante do mastro (fotografia de F. G. O. Stuart, 10/4/1912), sino e telefone para a
   ponte (relatório britânico de 1912). Aproximado: número e perfil dos tirantes, corrimão acima da chapa, forma, altura e lado do telefone. Sem prova, não incluídos: banco,
   armário, cobertura de lona. Para desfazer só o corrimão ou o telefone, basta tirar o bloco de cada um. */
const GVA={y:36.985,p:[97.9,37,0]};
(function(){if(!GL)return;let m0=null;root.updateMatrixWorld(true);root.traverse(o=>{if(o.isMesh&&o.name==='M_mastF_3')m0=o;});if(!m0)return;
 const cz=.0075,Y0=36.925,Y1=GVA.y,Y2=38.091,E=.022,W=0xd9d9d5,F=0x6c716f,I=0x3b3e40,L=[],H=[[97.341,1.0145],[97.695,.9795],[98.025,.878],[98.309,.7175],[98.527,.5065],[98.663,.2625]];
 const cu=new T.CatmullRomCurve3(H.map(q=>V(q[0],0,q[1])).concat([V(98.71,0,0)],H.slice().reverse().map(q=>V(q[0],0,-q[1]))),false,'centripetal'),NP=56,P=cu.getSpacedPoints(NP),
  nr=(i)=>{const a=P[Math.max(0,i-1)],b=P[Math.min(NP,i+1)],d=Math.hypot(b.x-a.x,b.z-a.z);return [-(b.z-a.z)/d,(b.x-a.x)/d];},
  at=(i,o,y)=>{const n=nr(i);return [P[i].x+n[0]*o,y,P[i].z+n[1]*o+cz];},B=gdB();
 /* chapa por fora e por dentro */
 for(let i=0;i<NP;i++){const a=nr(i),b=nr(i+1),n=(q,s)=>[q[0]*s,0,q[1]*s];
  B.q([at(i,0,Y0),at(i+1,0,Y0),at(i+1,0,Y2),at(i,0,Y2)],[n(a,1),n(b,1),n(b,1),n(a,1)],W);B.q([at(i,-E,Y1),at(i+1,-E,Y1),at(i+1,-E,Y2),at(i,-E,Y2)],[n(a,-1),n(b,-1),n(b,-1),n(a,-1)],0xcfcfca);
  /* cantoneira da base: aba para fora e filete */const u=[0,1,0],d=[0,-1,0],r=.026,t=.012;[[Y0,t],[Y0+.07,.008]].forEach((k,j)=>{const e=j?.007:r;B.q([at(i,e,k[0]),at(i+1,e,k[0]),at(i+1,e,k[0]+k[1]),at(i,e,k[0]+k[1])],[n(a,1),n(b,1),n(b,1),n(a,1)],W);B.q([at(i,0,k[0]+k[1]),at(i+1,0,k[0]+k[1]),at(i+1,e,k[0]+k[1]),at(i,e,k[0]+k[1])],[u,u,u,u],W);B.q([at(i,-E,k[0]),at(i+1,-E,k[0]),at(i+1,e,k[0]),at(i,e,k[0])],[d,d,d,d],W);});
  /* piso: chapa horizontal, face de cima e de baixo */const c=[97.341,0,cz],up=(y)=>[c[0],y,cz];B.q([up(Y1),at(i,-E,Y1),at(i+1,-E,Y1),up(Y1)],[u,u,u,u],F);B.q([up(Y0),at(i,0,Y0),at(i+1,0,Y0),up(Y0)],[d,d,d,d],0xb9bab6);}
 /* fundo reto, dos dois lados do mastro: a chapa termina dentro da parede do mastro */
 [-1,1].forEach(s=>{const x0=97.341,x1=x0+E,zo=s*1.0145+cz,z0=s*.325+cz,z1=s*.255+cz,q=(x,n)=>B.q([[x,Y0,z0],[x,Y0,zo],[x,Y2,zo],[x,Y2,z1]],[n,n,n,n],n[0]>0?0xcfcfca:W);q(x0,[-1,0,0]);q(x1,[1,0,0]);const e=[0,0,s];B.q([[x0,Y0,zo],[x1,Y0,zo],[x1,Y2,zo],[x0,Y2,zo]],[e,e,e,e],W);
  L.push([fnC(.015,.015,.755,10),W,x0+E/2,Y2,s*.637+cz,PI/2,0,0]);
  L.push([fnB(.03,.012,.68),W,x0-.004,Y0+.006,s*.67+cz]);});
 /* borda redonda no alto da chapa */
 const tubo=(o,y,r,n)=>new T.TubeGeometry(new T.CatmullRomCurve3(P.map((_,i)=>V(...at(i,o,y)))),n||72,r,10,false);L.push([tubo(-E/2,Y2,.015),W]);
 /* rebites da base e das duas emendas verticais da chapa */
 const rv=(x,y,z,n)=>L.push([new T.SphereGeometry(.0085,6,4),W,x+n[0]*.002,y,z+n[1]*.002]);for(let i=2;i<NP;i+=2){const p=at(i,0,Y0+.044);rv(p[0],p[1],p[2],nr(i));}
 [15,41].forEach(i=>{const n=nr(i),p=at(i,.003,(Y0+Y2)/2+.05);L.push([fnB(.006,Y2-Y0-.13,.075),W,p[0],p[1],p[2],0,Math.atan2(-n[1],n[0]),0]);for(let y=Y0+.17;y<Y2-.05;y+=.11)[-.022,.022].forEach(k=>rv(p[0]-n[1]*k+n[0]*.004,y,p[2]+n[0]*k+n[1]*.004,n));});
 /* tirantes: cantoneiras do mastro à borda do piso, com chapa de apoio nas duas pontas */
 const eixo=y=>99.841-.1614*(y-21.35);[[.2,.2,.46,98.27,.735],[-.2,-.2,-.46,98.27,-.735],[0,0,0,98.6,0]].forEach(k=>{const y0=36.13,R=.35,z0=k[0],x0=eixo(y0)+Math.sqrt(R*R-z0*z0)-.012,a=V(x0,y0,z0+cz),b=V(k[3],Y0+.004,k[4]+cz),d=b.clone().sub(a),n=d.length(),h=Math.atan2(-d.z,d.x),v=Math.asin(d.y/n),c=a.clone().add(b).multiplyScalar(.5),
   g=fnMerge([[fnB(n,.009,.055),W,0,0,0],[fnB(n,.05,.009),W,0,-.0255,0]]);g.deleteAttribute('color');L.push([g.applyMatrix4(new T.Matrix4().makeRotationY(h).multiply(new T.Matrix4().makeRotationZ(v))),W,c.x,c.y,c.z]);
   const am=Math.atan2(z0,x0+.012-eixo(y0));L.push([fnB(.016,.17,.1),W,eixo(y0)+Math.cos(am)*(R+.004),y0,z0+cz+Math.sin(am)*.008,0,-am,.16]);[-.055,.055].forEach(q=>rv(eixo(y0+q)+Math.cos(am)*(R+.014),y0+q,z0+cz+Math.sin(am)*.014,[0,0]));
   L.push([fnB(.15,.012,.09),W,b.x-.05*Math.cos(h),Y0-.006,b.z+.05*Math.sin(h),0,h,0]);});
 /* corrimão: tubo redondo contínuo em montantes, com as pontas descendo até a chapa */
 {const y=Y2+.17,o=-E/2,a=P.map((_,i)=>V(...at(i,o,y))),f=(p,q)=>[V(p.x,Y2,p.z),V(p.x,y-.05,p.z),V(p.x+(q.x-p.x)*.35,y-.012,p.z+(q.z-p.z)*.35)];L.push([new T.TubeGeometry(new T.CatmullRomCurve3(f(a[0],a[1]).concat(a.slice(1,-1),f(a[NP],a[NP-1]).reverse()),false,'centripetal'),110,.0165,10,false),W]);
  for(let i=7;i<NP;i+=7){const p=at(i,o,Y2+.085);L.push([fnC(.011,.011,.17,10),W,p[0],p[1],p[2]],[fnC(.02,.022,.018,12),W,p[0],Y2+.02,p[2]],[new T.SphereGeometry(.021,10,8),W,p[0],y,p[2]]);}}
 /* telefone para a ponte, no fundo, a boreste do mastro: caixa de ferro, bocal de latão, fone no gancho e conduíte até o mastro */
 {const x=97.341+E,y=37.88,z=.6+cz,br=0x9a7a3c;L.push([fnB(.02,.36,.24),W,x+.01,y,z],[fnPad(.085,.25,.17,.018),I,x+.062,y,z],[fnC(.03,.04,.045,16),br,x+.125,y+.045,z,0,0,-PI/2],[fnC(.05,.024,.05,18),br,x+.165,y+.045,z,0,0,-PI/2],[fnC(.034,.034,.012,16),br,x+.108,y-.065,z,0,0,-PI/2],
   [fnC(.017,.017,.13,12),I,x+.065,y,z+.12],[fnC(.032,.02,.045,14),br,x+.065,y+.085,z+.12],[fnC(.024,.024,.02,12),br,x+.065,y-.07,z+.12],[fnB(.012,.012,.05),br,x+.065,y+.05,z+.098],
   [fnC(.011,.011,.3,8),W,x+.014,y+.17,z-.21,PI/2,0,0],[fnC(.011,.011,.1,8),W,x+.03,y+.13,z-.065]);[-.15,.15].forEach(q=>[-.095,.095].forEach(k=>L.push([new T.SphereGeometry(.008,6,4),I,x+.021,y+q,z+k])));}
 /* a peça antiga deixa de ser desenhada */{const g=m0.geometry,ix=g.index;if(ix){for(let i=0;i<ix.count;i++)ix.setX(i,0);ix.needsUpdate=true;}else g.setDrawRange(0,0);}
 const mt=new T.MeshStandardMaterial({vertexColors:true,roughness:.62,metalness:0,side:DS,clippingPlanes:CLIP});
 const dark=fnMerge(L),ud=m0.userData;{/* fnMerge escurece a cor para madeira e couro: aqui vale a tinta original */const c=dark.attributes.color.array;for(let i=0;i<c.length;i++)c[i]=Math.pow(c[i],1/1.75);}
 [B.geo(),dark].forEach((g,i)=>{const o=new T.Mesh(g,mt);o.userData=Object.assign({},ud);o.userData.edge=null;o.userData.real=mt;o.userData.noEdge=true;o.name='GAVEA_'+i;o.castShadow=o.receiveShadow=true;root.add(o);o.updateMatrixWorld(true);m0.parent.attach(o);meshes.push(o);const id=o.userData.pid;if(id&&byPart[id])byPart[id].push(o);});
})();
/* ponto do navio sobre o cesto (fora a porta do mastro, que continua abrindo com o toque) */
function gvaEm(lp){return GL&&lp.x>97.3&&lp.x<98.82&&Math.abs(lp.z)<1.08&&lp.y>36.1&&lp.y<38.34&&!(lp.x<97.73&&Math.abs(lp.z)<.25&&lp.y>37.05);}
