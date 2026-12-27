/* ================= PISCINA E BANHOS TURCOS (convés F) =================
   Piscina: a partir de duas fotografias de época (a do Olympic, publicada por J. B. Walker, e a atribuída ao Titanic, ambas em domínio
   público): tanque rebaixado com faixas escuras no fundo, borda escura, anteparas de aço rebitado, vaus com esquadros curvos do lado do
   costado, colunas com corrimão e fileira de cabines de troca. Banhos turcos: descrição da revista The Shipbuilder (1911) e foto da sala do
   Olympic. Medidas do tanque: 30 x 14 pés. Posição de cada peça, cores exatas e desenho dos azulejos são reconstrução.
   As peças fixas são unidas por material (fuseMeshes): poucas chamadas de desenho. */
const bhSteelT=ctex(128,170,(c,w,h)=>{c.fillStyle='#eceae2';c.fillRect(0,0,w,h);c.fillStyle='rgba(120,116,104,.28)';for(let y=6;y<h;y+=14)[5,13].forEach(x=>{c.beginPath();c.arc(x,y,1.6,0,7);c.fill();});c.strokeStyle='rgba(120,116,104,.35)';c.beginPath();c.moveTo(18,0);c.lineTo(18,h);c.stroke();});
/* ladrilho hexagonal azul-acinzentado e claro; 1 repetição = 60 cm */
const bhHexT=ctex(192,166,(c,w,h)=>{c.fillStyle='#d8dcda';c.fillRect(0,0,w,h);const r=32,dx=r*Math.sqrt(3),dy=48;c.save();c.scale(w/(dx*2)/1.0*1,1);const W=dx*2;for(let j=-1;j<5;j++)for(let i=-1;i<4;i++){const x=i*dx+(j&1?dx/2:0),y=j*dy*(h/(dy*2))/1.0*.5*1;c.fillStyle=(i+j*2)%3?'#6f8794':'#5d7786';c.beginPath();for(let k=0;k<6;k++){const a=PI/6+k*PI/3;c[k?'lineTo':'moveTo'](x+Math.cos(a)*(r-2),y+Math.sin(a)*(r-2)*.86);}c.fill();}c.restore();});
const bhTileT=ctex(128,128,(c,w,h)=>{c.fillStyle='#f3f6f4';c.fillRect(0,0,w,h);c.strokeStyle='#b7c6c8';c.lineWidth=2;for(let j=0;j<4;j++){c.strokeRect(0,j*32,w,32);for(let i=0;i<2;i++){const x=i*64+(j&1?32:0);c.beginPath();c.moveTo(x,j*32);c.lineTo(x,j*32+32);c.stroke();}}});
/* plano em coordenadas do mundo: o ladrilho continua de uma faixa para a outra. u,v em metros / s */
function bhQuad(p,a,b,c,d,m,s){const g=new T.BufferGeometry(),P=[a,b,c,d];g.setAttribute('position',new T.Float32BufferAttribute([].concat(...P),3));const e1=V(...b).sub(V(...a)),e2=V(...d).sub(V(...a)),n=e1.clone().cross(e2).normalize(),ax=Math.abs(n.y)>.7?[0,2]:Math.abs(n.x)>.7?[2,1]:[0,1];
 g.setAttribute('uv',new T.Float32BufferAttribute([].concat(...P.map(q=>[q[ax[0]]/s,q[ax[1]]/s])),2));g.setAttribute('normal',new T.Float32BufferAttribute([].concat(...P.map(()=>[n.x,n.y,n.z])),3));g.setIndex([0,1,2,0,2,3]);const o=new T.Mesh(g,m);p.add(o);return o;}
const bhM=(t,o)=>new T.MeshStandardMaterial(Object.assign({map:t,roughness:.6},o||{}));
function bhCeil(g,h,c,e){g.children.forEach(o=>{if(o.isMesh&&Math.abs(o.rotation.x-PI/2)<.01&&Math.abs(o.position.y-h)<.01)o.material=new T.MeshStandardMaterial({color:c,roughness:.85,emissive:c,emissiveIntensity:e});});}
mkRoom('piscina','Piscina (convés F, boreste)',14,3,7.5,bhSteelT,wtileT,(g,w,d,h)=>{const k=G();g.add(k);
 const wh=M(0xf0eee6,{roughness:.5,metalness:.1,emissive:0xf0eee6,emissiveIntensity:.07}),dk=M(0x26221f,{roughness:.45}),teak=M(0x5a2f1a,{roughness:.45}),dkG=M(0x3a2a22,{roughness:.6}),ml=M(0xb9bdc0,{metalness:.8,roughness:.3});
 const hex=bhM(bhHexT,{roughness:.45}),tile=bhM(bhTileT,{roughness:.3});bhCeil(g,h,0xe9e6dc,.12);
 const X0=-6.05,X1=3.1,Z0=-2.65,Z1=1.62,YB=-2.05,WY=-.62;
 /* piso com o vão do tanque */
 g.children.filter(o=>o.isMesh&&Math.abs(o.rotation.x+PI/2)<.01).forEach(o=>g.remove(o));
 [[-w/2,w/2,Z1,d/2],[-w/2,w/2,-d/2,Z0],[-w/2,X0,Z0,Z1],[X1,w/2,Z0,Z1]].forEach(q=>bhQuad(k,[q[0],0,q[3]],[q[1],0,q[3]],[q[1],0,q[2]],[q[0],0,q[2]],hex,.6));
 /* tanque: faixa superior de aço pintado, azulejo branco abaixo, tubo escuro em volta e faixas escuras no fundo */
 bhQuad(k,[X0,YB,Z1],[X1,YB,Z1],[X1,YB,Z0],[X0,YB,Z0],tile,.6);
 [[YB,-.42,tile],[-.42,0,wh]].forEach(([a,b,m])=>{bhQuad(k,[X0,a,Z0],[X1,a,Z0],[X1,b,Z0],[X0,b,Z0],m,.6);bhQuad(k,[X1,a,Z1],[X0,a,Z1],[X0,b,Z1],[X1,b,Z1],m,.6);bhQuad(k,[X0,a,Z1],[X0,a,Z0],[X0,b,Z0],[X0,b,Z1],m,.6);bhQuad(k,[X1,a,Z0],[X1,a,Z1],[X1,b,Z1],[X1,b,Z0],m,.6);});
 for(let i=1;i<=4;i++){const z=Z0+(Z1-Z0)*i/5;pc(k,bx(X1-X0,.012,.11),dk,(X0+X1)/2,YB+.006,z);}
 [Z0+.05,Z1-.05].forEach(z=>cyl(.028,.028,X1-X0,dk,(X0+X1)/2,-.42,z,k,'x',10));[X0+.05].forEach(x=>cyl(.028,.028,Z1-Z0,dk,x,-.42,(Z0+Z1)/2,k,'z',10));
 /* borda escura */
 [[Z0-.06],[Z1+.06]].forEach(q=>pc(k,bx(X1-X0+.24,.1,.12),dk,(X0+X1)/2,.05,q[0]));[X0-.06,X1+.06].forEach(x=>pc(k,bx(.12,.1,Z1-Z0),dk,x,.05,(Z0+Z1)/2));
 /* régua de profundidade no extremo do tanque, como na fotografia (pés) */
 {const r=new T.Mesh(new T.PlaneGeometry(.16,1.95),bhM(ctex(32,390,(c,W,H)=>{c.fillStyle='#f6f4ea';c.fillRect(0,0,W,H);c.fillStyle='#1c1b19';c.font='700 24px Georgia,serif';c.textAlign='center';for(let i=1;i<=6;i++){const y=H-i*61;c.fillText(String(i),W/2,y+20);c.fillRect(0,y+24,W,2);}})));r.position.set(X0+.012,-1.05,-.5);r.rotation.y=PI/2;k.add(r);}
 /* escada de mármore com pisadas de teca, encostada ao lado do costado */
 for(let i=0;i<7;i++){const x=X1-.15-i*.29,y=-.26*(i+1);pc(k,bx(.3,y-YB,.8),wh,x,(y+YB)/2,Z0+.42);pc(k,bx(.32,.035,.8),teak,x,y+.015,Z0+.42);}pc(k,bx(2.1,.05,.05),wh,X1-1.05,-.9,Z0+.84).rotation.z=.73;
 rod(V(X1-.1,.92,Z0+.86),V(X1-2.0,-.85,Z0+.86),.018,.018,ml,k,8);rod(V(X1-.1,0,Z0+.86),V(X1-.1,.94,Z0+.86),.018,.018,ml,k,8);
 /* corrimãos: mogno em cima, barras brancas; do lado das cabines e do lado do costado */
 const rail=(z,a,b)=>{cyl(.034,.034,b-a,teak,(a+b)/2,.97,z,k,'x',12);[.36,.66].forEach(y=>cyl(.012,.012,b-a,wh,(a+b)/2,y,z,k,'x',8));for(let i=0,n=Math.round((b-a)/1.2);i<=n;i++)cyl(.017,.017,.97,wh,a+(b-a)*i/n,.485,z,k,null,8);};rail(Z1+.06,X0,X1);rail(Z0-.06,X0,X1-.05);
 /* colunas e longarina do teto */
 [-6,-3,0,3].forEach(x=>{cyl(.055,.055,h-.3,wh,x,(h-.3)/2,Z1+.06,k,null,16);cyl(.09,.09,.03,wh,x,.115,Z1+.06,k,null,16);});pc(k,bx(w,.24,.12),wh,0,h-.36,Z1+.06);
 /* vaus com esquadros curvos e cavernas do costado */
 {const sh=new T.Shape();sh.moveTo(0,0);sh.lineTo(.75,0);sh.quadraticCurveTo(.16,-.1,.1,-.95);sh.lineTo(0,-.95);const br=new T.ExtrudeGeometry(sh,{depth:.05,bevelEnabled:false,curveSegments:10});br.rotateY(-PI/2);
  for(let x=-6.3;x<=6.4;x+=1.26){pc(k,bx(.07,.24,d),wh,x,h-.12,0);pc(k,bx(.07,h,.2),wh,x,h/2,-d/2+.1);pc(k,br,wh,x+.025,h-.23,-d/2+.19);}}
 /* vigias entre as cavernas */
 for(const n of [0,1,3,6,8]){const x=-5.67+1.26*n;/* os vãos que coincidem com as vigias do costado */const v=G();v.position.set(x,1.75,-d/2+.02);k.add(v);v.add(seaGlass(new T.CircleGeometry(.16,24)));v.add(new T.Mesh(new T.TorusGeometry(.175,.026,8,26),mBrass));}
 /* reforços verticais das anteparas (livres as portas) */
 for(let z=-3.3;z<=2.6;z+=.94){pc(k,bx(.07,h,.05),wh,-w/2+.035,h/2,z);if(Math.abs(Math.abs(z)-2)>.68)pc(k,bx(.07,h,.05),wh,w/2-.035,h/2,z);}
 /* tubulação no teto */
 [[.05,1.95],[.035,2.12]].forEach(q=>cyl(q[0],q[0],w,wh,0,h-.32,q[1],k,'x',12));
 /* treze cabines de troca: ombreiras brancas, meia porta escura, vão livre em cima */
 for(let i=0;i<=13;i++){const x=-6.9+i*.94;pc(k,bx(.2,2.1,.06),wh,x,1.05,2.78);pc(k,bx(.03,2.1,.94),wh,x,1.05,3.26);if(i<13){pc(k,bx(.72,1.35,.035),dkG,x+.47,.9,2.79);pc(k,bx(.52,.95,.01),teak,x+.47,.92,2.768);sph(.016,mBrass,x+.74,.98,2.76,k);pc(k,bx(.74,.04,.3),teak,x+.47,.45,3.55);}}pc(k,bx(12.4,.12,.08),wh,-.78,2.13,2.78);
 /* dois chuveiros no canto de vante */
 [[5.9,3.62],[6.55,3.62]].forEach(q=>{cyl(.014,.014,1.35,ml,q[0],1.45,q[1],k,null,8);rod(V(q[0],2.12,q[1]),V(q[0],2.14,q[1]-.28),.012,.012,ml,k,8);cyl(.1,.04,.05,ml,q[0],2.11,q[1]-.3,k,null,18);cyl(.03,.03,.03,mBrass,q[0],1.15,q[1]-.02,k,'z',10);});
 /* lâmpadas nuas nos vaus */
 const gl=glow(0xffe9c4,1);for(let x=-5.04;x<=6;x+=2.52)[-1.9,.9].forEach(z=>{cyl(.03,.045,.06,mBrass,x,h-.27,z,k,null,10);sph(.05,gl,x,h-.33,z,k);});
 fuseMeshes(k);
 const wp=new T.Mesh(new T.PlaneGeometry(X1-X0-.02,Z1-Z0-.02),new T.MeshStandardMaterial({color:0x4fb3bd,transparent:true,opacity:.42,roughness:.06,metalness:.15,depthWrite:false}));wp.rotation.x=-PI/2;wp.position.set((X0+X1)/2,WY,(Z0+Z1)/2);g.add(wp);g.userData.water=wp;tqPool(g,{w:wp,X1,Z0,YB});
 [[-3.2,.8],[2.6,.8]].forEach(q=>{const l=new T.PointLight(0xfff0d6,q[1],14,1.5);l.position.set(q[0],h-.5,.2);g.add(l);});
},[['E',-2,'escEF']],'Titanic swimming bath');
/* o tanque, as cabines e as cavernas não são piso: a volta inteira do tanque pode ser percorrida */
/* só se entra na água pela escada de mármore: os degraus e o fundo do tanque são piso, as bordas não */
SETS.piscina.surf=[Object.assign([1.02,3.44,-2.42,-2.0,({x})=>x>3.08?0:Math.max(-1.86,-(3.08-x)/.29*.26)],{up:1}),[-5.75,1.1,-2.3,1.3,-2.05],[.9,2.8,-1.45,1.3,-2.05],[3.4,6.65,-3.25,2.55,0],[-6.65,6.65,1.95,2.55,0],[-6.65,-6.3,-3.25,2.55,0],[-6.65,6.65,-3.3,-2.95,0],[5.75,6.65,2.4,3.3,0]];
/* ---- sala de repouso ---- */
const bhPanT=ctex(256,320,(c,w,h)=>{/* painel de azulejos azuis e verdes com faixa larga de tom mais forte */c.fillStyle='#12395c';c.fillRect(0,0,w,h);c.fillStyle='#c9a24e';c.fillRect(5,5,w-10,h-10);c.fillStyle='#154a6e';c.fillRect(8,8,w-16,h-16);
 for(let i=0;i<9;i++)[[26+i*25.5,22],[26+i*25.5,h-22]].forEach(q=>{c.fillStyle='#d8c98e';c.beginPath();c.arc(q[0],q[1],6,0,7);c.fill();c.fillStyle='#2d8a86';c.beginPath();c.arc(q[0],q[1],3.4,0,7);c.fill();});for(let i=1;i<11;i++)[[22,22+i*25],[w-22,22+i*25]].forEach(q=>{c.fillStyle='#d8c98e';c.beginPath();c.arc(q[0],q[1],6,0,7);c.fill();c.fillStyle='#2d8a86';c.beginPath();c.arc(q[0],q[1],3.4,0,7);c.fill();});
 c.save();c.beginPath();c.rect(38,38,w-76,h-76);c.clip();c.fillStyle='#2f8f8c';c.fillRect(0,0,w,h);const st=(x,y,r,a,b)=>{c.fillStyle=a;c.beginPath();for(let i=0;i<16;i++){const R=i%2?r*.62:r,t=i*PI/8;c[i?'lineTo':'moveTo'](x+Math.cos(t)*R,y+Math.sin(t)*R);}c.fill();c.fillStyle=b;c.beginPath();c.arc(x,y,r*.34,0,7);c.fill();};
 for(let j=0;j<8;j++)for(let i=0;i<6;i++){const x=38+i*36+(j&1?18:0),y=38+j*35;st(x,y,17,'#1f5f8f','#e6dcb4');}for(let j=0;j<8;j++)for(let i=0;i<6;i++){const x=56+i*36+(j&1?18:0),y=38+j*35;st(x,y,6,'#bfd8c4','#1d6a5c');}c.restore();c.strokeStyle='#c9a24e';c.lineWidth=2;c.strokeRect(38,38,w-76,h-76);});
const bhLatT=ctex(128,128,(c,w,h)=>{/* treliça entalhada (cortina do Cairo) contra a luz */c.fillStyle='#f0c987';c.fillRect(0,0,w,h);c.strokeStyle='#4a2410';c.lineWidth=5;for(let i=0;i<=4;i++){c.beginPath();c.moveTo(i*32,0);c.lineTo(i*32,h);c.moveTo(0,i*32);c.lineTo(w,i*32);c.stroke();}c.fillStyle='#5a2d15';for(let j=0;j<=4;j++)for(let i=0;i<=4;i++){c.beginPath();c.arc(i*32,j*32,9,0,7);c.fill();}for(let j=0;j<4;j++)for(let i=0;i<4;i++){c.beginPath();c.arc(i*32+16,j*32+16,4.5,0,7);c.fill();}});
const bhCarT=ctex(128,128,(c,w,h)=>{/* entalhe mourisco em teca */c.fillStyle='#7a4422';c.fillRect(0,0,w,h);for(let j=-1;j<5;j++)for(let i=-1;i<5;i++){const x=i*32+(j&1?16:0),y=j*32;c.strokeStyle='#4a2611';c.lineWidth=3;c.beginPath();c.moveTo(x,y-16);c.quadraticCurveTo(x+18,y,x,y+16);c.quadraticCurveTo(x-18,y,x,y-16);c.stroke();c.fillStyle='#a5683a';c.beginPath();c.arc(x,y,4,0,7);c.fill();}});
const bhGilT=ctex(128,32,(c,w,h)=>{c.fillStyle='#b98d3c';c.fillRect(0,0,w,h);for(let i=0;i<8;i++){c.fillStyle='#7d5a1f';c.beginPath();c.arc(i*16+8,h,8,PI,0);c.fill();c.fillStyle='#e8c878';c.beginPath();c.arc(i*16+8,h-2,3.4,0,7);c.fill();}c.fillStyle='#e8c878';c.fillRect(0,2,w,3);});
const bhFloT=ctex(128,128,(c,w,h)=>{c.fillStyle='#a89a78';c.fillRect(0,0,w,h);[[0,0],[64,64]].forEach(o=>{c.fillStyle='#1f425e';c.beginPath();c.moveTo(o[0]+32,o[1]+6);c.lineTo(o[0]+58,o[1]+32);c.lineTo(o[0]+32,o[1]+58);c.lineTo(o[0]+6,o[1]+32);c.fill();c.fillStyle='#b8a982';c.beginPath();c.arc(o[0]+32,o[1]+32,9,0,7);c.fill();});[[64,0],[0,64]].forEach(o=>{c.fillStyle='#74301f';c.fillRect(o[0]+18,o[1]+18,28,28);});});
mkRoom('turco','Banhos turcos - sala de repouso (convés F)',9,3,7,panelTex('#7a4422','#4a2611','#a5683a'),bhFloT,(g,w,d,h)=>{const k=G();g.add(k);
 const tk=M(0x7a4422,{roughness:.5}),tkD=M(0x4f2a14,{roughness:.55}),gil=M(0xc79a45,{metalness:.6,roughness:.4,emissive:0x6a4a14,emissiveIntensity:.25}),gt=bhM(bhGilT,{metalness:.35,roughness:.5,emissive:0x5a3f12,emissiveIntensity:.3}),car=bhM(bhCarT),pan=bhM(bhPanT,{roughness:.28}),brz=M(0x6e4a22,{metalness:.75,roughness:.4}),red=M(0x8a2a22,{roughness:.7}),mar=M(0xe6e2da,{roughness:.25});
 bhCeil(g,h,0x7e221c,.16);
 /* painéis de azulejo entre montantes de teca, do rodapé de madeira até a cornija. As cortinas e a treliça ocupam os lados compridos */
 const wal=(ax,s,L,skip)=>{const n=Math.round(L/1.5),st=L/n;for(let i=0;i<n;i++){const u=-L/2+st*(i+.5);if(skip&&skip.some(q=>u+st/2>q[0]&&u-st/2<q[1]))continue;const o=new T.Mesh(new T.PlaneGeometry(st-.2,1.55),pan);if(ax==='x'){o.position.set(s*(w/2-.02),1.78,u);o.rotation.y=-s*PI/2;}else{o.position.set(u,1.78,s*(d/2-.02));o.rotation.y=s>0?PI:0;}k.add(o);}
  for(let i=0;i<=n;i++){const u=-L/2+st*i;if(skip&&skip.some(q=>u>q[0]&&u<q[1]))continue;ax==='x'?pc(k,bx(.06,h-.3,.13),car,s*(w/2-.03),(h-.3)/2,u):pc(k,bx(.13,h-.3,.06),car,u,(h-.3)/2,s*(d/2-.03));}
  ax==='x'?pc(k,bx(.1,.26,L),gt,s*(w/2-.05),h-.28,0):pc(k,bx(L,.26,.1),gt,0,h-.28,s*(d/2-.05));};
 wal('x',-1,d,[[-2.65,-1.35],[.75,2.05]]);wal('x',1,d,[[-.8,.8],[-2.05,-.75]]);wal('z',1,w,[[-4.2,.05]]);
 /* cortina do Cairo: treliça entalhada, com a luz filtrada por trás */
 {const lt=bhLatT.clone();lt.needsUpdate=true;lt.repeat.set(14,3.5);const o=new T.Mesh(new T.PlaneGeometry(6,1.5),lzMat(new T.MeshStandardMaterial({map:lt,roughness:.6,emissiveMap:lt}),[0xb9a88c,0xffffff,.2],[0xa08a68,0xffb868,.05]));o.position.set(0,1.76,-d/2+.05);k.add(o);[-3.05,-1,1,3.05].forEach(x=>pc(k,bx(.14,h-.3,.1),car,x,(h-.3)/2,-d/2+.06));[.98,2.53].forEach(y=>pc(k,bx(6.2,.07,.1),tk,0,y,-d/2+.07));[-3.75,3.75].forEach(x=>{const p=new T.Mesh(new T.PlaneGeometry(1.2,1.55),pan);p.position.set(x,1.78,-d/2+.02);k.add(p);});pc(k,bx(w,.26,.1),gt,0,h-.28,-d/2+.05);}
 /* rodapé alto de teca com almofadas */
 const dado=(x0,x1,z,s)=>{for(let x=x0;x<x1-.1;x+=.75){const L=Math.min(.75,x1-x);pc(k,bx(L-.06,.62,.02),tkD,x+L/2,.5,z-s*.03);}pc(k,bx(x1-x0,.05,.07),tk,(x0+x1)/2,.95,z-s*.035);};dado(-w/2,w/2,-d/2,-1);dado(.1,w/2,d/2,1);
 [[-1,-1.3,.78],[-1,2.02,3.5],[-1,-3.5,-2.7],[1,.85,3.5],[1,-3.5,-2.02]].forEach(q=>{for(let z=q[1];z<q[2]-.1;z+=.72){const L=Math.min(.72,q[2]-z);pc(k,bx(.02,.62,L-.06),tkD,q[0]*(w/2-.03),.5,z+L/2);}pc(k,bx(.07,.05,q[2]-q[1]),tk,q[0]*(w/2-.035),.95,(q[1]+q[2])/2);});
 /* teto: vaus dourados nos dois sentidos sobre painéis vermelhos */
 for(let x=-3.6;x<=3.7;x+=1.2)pc(k,bx(.13,.17,d),gil,x,h-.09,0);[-1.2,1.0].forEach(z=>pc(k,bx(w,.2,.17),gt,0,h-.11,z));for(let x=-4.2;x<=4.3;x+=1.2)[-2.9,-1.9,-.1,1.7,2.7].forEach(z=>pc(k,bx(.8,.012,.5),red,x,h-.02,z));
 /* colunas revestidas de teca entalhada, com capitel */
 {const ct=bhCarT.clone();ct.needsUpdate=true;ct.repeat.set(3,6);const cm=bhM(ct);[[-2.6,1.0],[.45,1.0],[3.1,1.0]].forEach(p=>{const c=new T.Mesh(new T.CylinderGeometry(.115,.115,h-.8,20),cm);c.position.set(p[0],(h-.8)/2+.12,p[1]);k.add(c);lathe([[.2,0],[.2,.08],[.14,.13],[.13,.2]],tk,p[0],0,p[1],k,20);lathe([[.12,0],[.15,.05],[.13,.1],[.21,.24],[.18,.33],[.24,.42],[.24,.5]],car,p[0],h-.7,p[1],k,20);});}
 /* cabines com cortina, atrás de arcos recortados sobre colunetas */
 {const arc=new T.Shape();arc.moveTo(-.66,.5);arc.lineTo(.66,.5);arc.lineTo(.66,0);for(let i=0;i<=5;i++){const a=i/5,x=.6-1.2*a,y=.06+.3*Math.sin(a*PI);arc.lineTo(x,y);if(i<5)arc.quadraticCurveTo(.6-1.2*(a+.1),y+.02+.12*Math.sin((a+.1)*PI),.6-1.2*(a+.2),.06+.3*Math.sin((a+.2)*PI));}arc.lineTo(-.66,0);const ag=new T.ExtrudeGeometry(arc,{depth:.06,bevelEnabled:false});
  const cu=ctex(64,64,(c,W,H)=>{['#7c2620','#d9b978','#2c5a55','#d9b978'].forEach((q,i)=>{c.fillStyle=q;c.fillRect(i*16,0,16+(i%2?-6:6),H);});},2,1),cm=new T.MeshStandardMaterial({map:cu,roughness:.85,side:DS});
  for(let i=0;i<3;i++){const x=-3.5+i*1.38;pc(k,ag,car,x,1.95,2.3);[-.67,.67].forEach(o=>{lathe([[.05,0],[.05,.1],[.03,.16],[.03,1.8],[.055,1.9],[.055,1.97]],tkD,x+o,0,2.33,k,12);pc(k,bx(.05,2.4,1.1),tk,x+o,1.2,2.94);});pc(k,bx(1.34,.42,.62),red,x,.24,3.16);pc(k,bx(1.3,1.2,.03),pan,x,1.65,3.47);
   [-1,1].forEach(sd=>{const n=16,P=[],U=[],I=[];for(let a=0;a<=n;a++){const t=a/n,xx=sd*(.62-.3*t),z=2.4+Math.sin(t*PI*5)*.045;P.push(x+xx,2.1,z,x+sd*(.62-.17*t),.12,z);U.push(t,1,t,0);if(a<n){const b=a*2;I.push(b,b+1,b+2,b+1,b+3,b+2);}}const q=new T.BufferGeometry();q.setAttribute('position',new T.Float32BufferAttribute(P,3));q.setAttribute('uv',new T.Float32BufferAttribute(U,2));q.setIndex(I);q.computeVertexNormals();k.add(new T.Mesh(q,cm));});}
  pc(k,bx(4.2,.5,.05),car,-2.12,2.5,2.33);}
 /* divãs baixos junto à treliça e mesas de Damasco entre eles */
 [-2.7,0,2.7].forEach(x=>{pc(k,bx(1.75,.2,.78),tkD,x,.1,-3.02);const La=[],ve=mtrC('la',0x963a30);[-.425,.425].forEach(u=>{La.push([fnPad(.845,.18,.74,.035),ve,x+u,.29,-3.02]);[-.36,.36].forEach(v=>La.push([npTube([[x+u-.41,.352,-3.02+v],[x+u,.366,-3.02+v],[x+u+.41,.352,-3.02+v]],.0065,10,6),fnDark(ve,.72)]));[-.2,.2].forEach(p=>[-.17,.17].forEach(v=>La.push([new T.SphereGeometry(.011,10,6),fnDark(ve,.66),x+u+p,.386,-3.02+v])));});[-.28,.48].forEach(u=>La.push([fnPad(.74,.15,.27,.04),ve,x+u,.5,-3.33,PI/2-.16]));rfAdd(k,La,rfMat());const bl=cyl(.12,.12,.7,bhM(bhPanT),x-.72,.45,-3.02,k,'z',14);bl.scale.y=1;});
 const dam=(x,z)=>{cyl(.25,.25,.035,bhM(bhFloT),x,.52,z,k,null,8);cyl(.21,.19,.5,car,x,.25,z,k,null,8);cyl(.26,.26,.012,gil,x,.505,z,k,null,8);};[[-1.35,-2.95],[1.35,-2.95],[-.95,.35],[2.0,.2]].forEach(p=>dam(p[0],p[1]));
 /* cadeiras dobráveis de teca com lona */
 {const cv_=new T.MeshStandardMaterial({color:0xe9dfc6,roughness:.9,side:DS}),chg=(x,z,ry)=>{const c=G();c.position.set(x,0,z);c.rotation.y=ry;k.add(c);sitAdd(c,0,0,0,0,.56,.36,.12);[-.27,.27].forEach(s=>{rod(V(s,.02,.42),V(s,1.02,-.42),.018,.018,tk,c,6);rod(V(s,.02,-.36),V(s,.5,.4),.018,.018,tk,c,6);rod(V(s,.52,-.12),V(s,.52,.36),.02,.02,tk,c,6);rod(V(s,.5,.38),V(s,.36,.1),.012,.012,tk,c,6);});rod(V(-.28,1.0,-.41),V(.28,1.0,-.41),.017,.017,tk,c,6);rod(V(-.28,.47,.38),V(.28,.47,.38),.017,.017,tk,c,6);
   const N=10,P=[],I=[];for(let i=0;i<=N;i++){const t=i/N,y=(1-t)*(1-t)*1.0+2*t*(1-t)*.02+t*t*.47,q=(1-t)*(1-t)*-.41+2*t*(1-t)*.0+t*t*.38;P.push(-.25,y,q,.25,y,q);if(i<N){const b=i*2;I.push(b,b+2,b+1,b+1,b+2,b+3);}}const ge=new T.BufferGeometry();ge.setAttribute('position',new T.Float32BufferAttribute(P,3));ge.setAttribute('uv',new T.Float32BufferAttribute(P.filter((_,i)=>i%3!==2),2));ge.setIndex(I);ge.computeVertexNormals();c.add(new T.Mesh(ge,cv_));};
  chg(-1.65,.25,-.5);chg(-.2,.45,.35);chg(1.3,.1,-.3);chg(2.75,.25,.4);}
 /* bebedouro de mármore em moldura de azulejo, na parede de ré */
 {const f=G();f.position.set(w/2-.02,0,0);f.rotation.y=-PI/2;k.add(f);pc(f,bx(1.5,2.55,.08),car,0,1.28,.02);const a=new T.Shape();a.moveTo(-.4,0);a.lineTo(.4,0);a.lineTo(.4,.85);a.quadraticCurveTo(.4,1.2,0,1.42);a.quadraticCurveTo(-.4,1.2,-.4,.85);const am=new T.Mesh(new T.ShapeGeometry(a,10),bhM(bhPanT,{}));am.geometry.attributes.uv.array.forEach((v,i,u)=>{u[i]=i%2?v/1.42:(v+.4)/.8;});am.position.set(0,.85,.075);f.add(am);
  const b=new T.Mesh(new T.CylinderGeometry(.3,.12,.16,24,1,false,-PI/2,PI),mar);b.position.set(0,.88,.08);f.add(b);cyl(.3,.3,.03,mar,0,.97,.08,f,null,24);rfAdd(f,npAt([],leiBib(.108,.04),0,1.31,.077),fnMat());leiCross(f,0,1.357,.131);tqSpot(f,0,1.1,.16,.5,.6,.35,()=>npTap(f,[[0,1.27,.99,.185,.007]],'bebedouro',{turn:leiTurn(f,0,1.357,.131)}));}
 /* penteadeira com espelho e armário de valores */
 {pc(k,bx(.42,.06,1.0),tk,w/2-.24,.78,2.5);[2.08,2.92].forEach(z=>pc(k,bx(.38,.76,.07),car,w/2-.24,.38,z));pc(k,bx(.05,.95,.8),car,w/2-.05,1.45,2.5);const mi=new T.Mesh(new T.PlaneGeometry(.62,.76),new T.MeshStandardMaterial({color:0xbfd0d4,metalness:.9,roughness:.12,emissive:0x5c6a6c,emissiveIntensity:.35}));mi.position.set(w/2-.078,1.46,2.5);mi.rotation.y=-PI/2;k.add(mi);
  pc(k,bx(.4,1.5,.95),tk,w/2-.23,.75,-2.5);for(let j=0;j<4;j++)for(let i=0;i<3;i++){pc(k,bx(.015,.3,.26),tkD,w/2-.435,.27+j*.34,-2.8+i*.3);sph(.012,mBrass,w/2-.445,.27+j*.34,-2.71+i*.3,k);}}
 /* meia cúpula dourada sobre a porta */
 {const s=new T.Mesh(new T.SphereGeometry(.52,20,10,0,PI,0,PI/2),gil);s.scale.set(1,.62,.6);s.position.set(-w/2+.03,2.24,-2);s.rotation.y=PI/2;k.add(s);pc(k,bx(.34,.05,1.1),gil,-w/2+.17,2.24,-2);}
 /* lanternas árabes de bronze pendentes dos painéis */
 const lg=glow(0xffc878,.95);[[-3,-1.9],[0,-1.9],[3,-1.9],[-1.2,-.1],[1.8,-.1]].forEach(p=>{const y=h-.62;cyl(.006,.006,.42,brz,p[0],h-.22,p[1],k,null,5);cyl(.02,.1,.12,brz,p[0],y+.2,p[1],k,null,8);cyl(.085,.085,.24,lg,p[0],y+.02,p[1],k,null,8);[-.1,.02,.14].forEach(o=>{const t=new T.Mesh(new T.TorusGeometry(.092,.01,5,8),brz);t.rotation.x=PI/2;t.position.set(p[0],y+o,p[1]);k.add(t);});for(let i=0;i<8;i++){const a=(i+.5)*PI/4;cyl(.006,.006,.25,brz,p[0]+Math.sin(a)*.09,y+.02,p[1]+Math.cos(a)*.09,k,null,4);}cyl(.08,.015,.1,brz,p[0],y-.15,p[1],k,null,8);});
 fuseMeshes(k);[[-2.4,.75],[2.2,.75]].forEach(q=>{const l=new T.PointLight(0xffcf90,q[1],11,1.4);l.position.set(q[0],h-.75,-.5);g.add(l);});
},[['W',-2,'escEF'],['E',-1.4,'turcoQ'],['W',1.4,'turcoM']],'Titanic Turkish bath cooling room');
SETS.turco.surf.blk=[[-4.5,.1,2.2,3.6],[-3.7,3.7,-3.5,-2.55],[3.9,4.5,1.95,3.05],[3.9,4.5,-3.05,-1.95],[-2.75,-2.45,.85,1.15],[.3,.6,.85,1.15],[2.95,3.25,.85,1.15]];
['piscina','turco'].forEach(id=>{const i=Object.keys(SETS).indexOf(id);SETS[id].O=V((i%6)*160-400,-600-Math.floor(i/6)*200,0);});
