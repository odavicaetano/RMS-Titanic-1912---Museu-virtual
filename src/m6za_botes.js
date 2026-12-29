/* ================= BOTES SALVA-VIDAS =================
   14 botes de 30 pés e 2 botes de emergência de 25 pés, refeitos tábua a tábua.
   Documentado: casco trincado (clinker) de pinho amarelo com pregos de cobre, quilha e cavernas de olmo a cada 9 pol., rodas de proa e de popa de carvalho, bancos de pinho resinoso
   com joelhos de ferro galvanizado, tanques de ar de cobre, cabo de salvamento em volta da borda, calços de madeira articulados (inquérito britânico, 1912); bitolas das peças, quatro
   bancos e cintas de corrente do lado de dentro (Bob Read, "30 ft. Main Lifeboats"); só um meio calço, do lado de dentro, com a parte de cima articulada (TRMA); botes de emergência sempre
   pendurados nas talhas e presos contra a amurada por três cintas de corda (Bob Read, "25 ft. Emergency Boats"). Cores: TRMA. Por fora a tinta branca cobria a madeira; ela aparece
   na borda, por dentro e nos calços.
   Placas: "S.S. TITANIC" nos dois lados da proa, letras pretas em fundo branco (placa do bote nº 4, National Museums Liverpool); com ela, LIVERPOOL a boreste e o galhardete da companhia
   a bombordo (Christie's, lote 1722489; Antiques Trade Gazette, 2018). Nada documentado na popa.
   Reconstrução: forma exata das balizas, 12 fiadas por bordo, lugar dos calços, das cintas e das placas, percurso das cintas, amarração da capa, remos e mastro guardados. */
const BOT={C:{br:0xe9e8e2,bo:0x6a4326,pe:0xc3ad86,pi:0xb38a5e,ol:0x9b7a52,ca:0x8d6b45,lo:0xddd5c2,cn:0xb9a47c,fe:0x6d7072,co:0xa5633f,re:0xcfae78,cl:0xa57f55},
 P30:{L:4.55,B:1.36,D:1.10,R:.21,f:12},P25:{L:3.83,B:1.02,D:.86,R:.17,f:10},L:[]};
/* ponto da baliza: t de -1 (ré) a 1 (vante), v de 0 (quilha) a 1 (borda), e = afastamento para fora */
function botS(p,t,v,e=0){const f=(t,v)=>{const a=Math.min(1,Math.abs(t)),w=p.B*Math.pow(Math.max(0,1-Math.pow(a,2.5)),.62),k=.06+.10*a*a*a*a,g=p.D+p.R*Math.pow(a,2.2),h=v*PI/2;return[t*(p.L-.42*Math.pow(1-v,2.6)),k+(g-k)*Math.pow(1-Math.cos(h),1-.2*a),.028+w*Math.pow(Math.sin(h),.5+.75*a*a*a)];};
 const q=f(t,v);if(!e)return q;const d=.012,k=Math.max(-.95,Math.min(.95,t)),A=f(k+d,v),Q=f(k,v),v1=Math.min(1,v+.02),v0=Math.max(.004,v1-.04),B=f(k,v1),C=f(k,v0),U=[A[0]-Q[0],A[1]-Q[1],A[2]-Q[2]],W=[B[0]-C[0],B[1]-C[1],B[2]-C[2]];
 let n=[U[1]*W[2]-U[2]*W[1],U[2]*W[0]-U[0]*W[2],U[0]*W[1]-U[1]*W[0]];const l=Math.hypot(...n)||1,s=n[2]<0?-1:1;return[q[0]+n[0]/l*s*e,q[1]+n[1]/l*s*e,q[2]+n[2]/l*s*e];}
const botT=(n)=>{const L=[];for(let i=-n;i<=n;i++){const u=Math.abs(i)/n;L.push(Math.sign(i)*(1-Math.pow(1-u,1.45)));}return L;};
/* v da baliza na altura y (para bancos e tabuado) */
function botV(p,t,y){let a=0,b=1;for(let i=0;i<22;i++){const m=(a+b)/2;if(botS(p,t,m)[1]<y)a=m;else b=m;}return(a+b)/2;}
/* monte de peças com cor por vértice; w: veio da madeira (1 ao longo do bote, -1 de lado a lado, 0 pintado) */
function botMonte(){const G_=[],c=new T.Color();return{G:G_,
 g(g,cor,w=0){if(g.index&&g.userData.vivo){g=g.toNonIndexed();g.computeVertexNormals();}c.setHex(cor).convertSRGBToLinear();const n=g.attributes.position.count;G_.push([g,c.r,c.g,c.b,w,n]);return this;},
 grade(L,cor,w,esp){const r=l=>l.map(q=>[q[0],q[1],-q[2]]);this.g(popGrade(L),cor,w);if(esp)this.g(popGrade(L.map(r)),cor,w);return this;},
 /* régua de seção retangular ao longo de um caminho: P pontos, N e U direções de largura e altura em cada um */
 regua(P,N,U,a,b,cor,w,esp){const k=(i,x,y)=>[0,1,2].map(e=>P[i][e]+N[i][e]*x+U[i][e]*y),q=[[-a,-b],[a,-b],[a,b],[-a,b]];for(let f=0;f<4;f++){const A=q[f],B=q[(f+1)%4];this.grade(P.map((_,i)=>[k(i,A[0],A[1]),k(i,B[0],B[1])]),cor,w,esp);}return this;},
 caixa(x,y,z,a,b,h,cor,w,rx=0,ry=0,rz=0){const g=new T.BoxGeometry(a,b,h);if(rx||ry||rz)g.applyMatrix4(new T.Matrix4().makeRotationFromEuler(new T.Euler(rx,ry,rz)));g.translate(x,y,z);return this.g(g,cor,w);},
 tubo(P,r,cor,w,seg=5,n){return this.g(new T.TubeGeometry(new T.CatmullRomCurve3(P.map(q=>new T.Vector3(...q)),false,'centripetal'),n||P.length*3,r,seg,false),cor,w);},
 elo(c,d,l,r,e,vira,cor){const g=new T.TorusGeometry(r,e,4,10),q=new T.Quaternion().setFromUnitVectors(new T.Vector3(0,1,0),new T.Vector3(...d).normalize());g.applyMatrix4(new T.Matrix4().makeScale(1,l,1));if(vira)g.applyMatrix4(new T.Matrix4().makeRotationY(PI/2));g.applyMatrix4(new T.Matrix4().makeRotationFromQuaternion(q));g.translate(...c);return this.g(g,cor,0);},
 junta(){let n=0,k=0;G_.forEach(q=>{n+=q[5];k+=q[0].index?q[0].index.count:q[5];});const P=new Float32Array(n*3),N=new Float32Array(n*3),K=new Float32Array(n*3),W=new Float32Array(n),I=new Uint32Array(k);let b=0,j=0;
  G_.forEach(([g,r,v,a,w,m])=>{P.set(g.attributes.position.array,b*3);N.set(g.attributes.normal.array,b*3);for(let i=0;i<m;i++){K[(b+i)*3]=r;K[(b+i)*3+1]=v;K[(b+i)*3+2]=a;W[b+i]=w;}if(g.index)for(let i=0;i<g.index.count;i++)I[j++]=b+g.index.getX(i);else for(let i=0;i<m;i++)I[j++]=b+i;b+=m;});
  const g=new T.BufferGeometry();g.setAttribute('position',new T.BufferAttribute(P,3));g.setAttribute('normal',new T.BufferAttribute(N,3));g.setAttribute('color',new T.BufferAttribute(K,3));g.setAttribute('aW',new T.BufferAttribute(W,1));g.setIndex(new T.BufferAttribute(n<65536?new Uint16Array(I):I,1));g.computeBoundingSphere();g.computeBoundingBox();return g;}};}
function botMat(o){const m=new T.MeshStandardMaterial(Object.assign({vertexColors:true,roughness:.66,metalness:0,side:DS,clippingPlanes:CLIP},o||{}));m.name='bote_madeira';m.onBeforeCompile=s=>{
  s.vertexShader=s.vertexShader.replace('#include <common>','#include <common>\nattribute float aW;varying float vW;varying vec3 vL;').replace('#include <begin_vertex>','#include <begin_vertex>\nvW=aW;vL=position;');
  s.fragmentShader=s.fragmentShader.replace('#include <common>',`#include <common>
varying float vW;varying vec3 vL;float bh(vec2 p){vec3 q=fract(vec3(p.xyx)*.1031);q+=dot(q,q.yzx+33.33);return fract((q.x+q.y)*q.z);}float bn(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(bh(i),bh(i+vec2(1,0)),f.x),mix(bh(i+vec2(0,1)),bh(i+vec2(1,1)),f.x),f.y);}`)
  .replace('#include <color_fragment>',`#include <color_fragment>
{float aw=abs(vW);if(aw>.01){float d=length(fwidth(vL)),k=smoothstep(.03,.004,d);vec2 q=vW>0.?vec2(vL.x,vL.y+vL.z*.7):vec2(vL.z,vL.y+vL.x*.7);float g=bn(vec2(q.x*1.7,q.y*46.)+bn(q*vec2(.9,5.))*3.),f=bn(vec2(q.x*7.,q.y*170.));diffuseColor.rgb*=1.+aw*(.34*(g-.55)*mix(.35,1.,k)+.20*(f-.5)*k);}}`);};return m;}

function botCasco(p){const M=botMonte(),C=BOT.C,Ts=botT(17),n=p.f,ee=t=>.021*(1-Math.pow(Math.abs(t),9))+.001,up=Ts.map(()=>[0,1,0]);
 /* fiadas trincadas: a borda de baixo de cada tábua cobre a de cima da anterior */
 for(let k=0;k<n;k++){const a=k/n,b=(k+1)/n,cor=k===n-1?C.bo:C.br,w=k===n-1?.8:0;M.grade(Ts.map(t=>[botS(p,t,Math.max(.004,a),k?ee(t):.004),botS(p,t,b,.002)]),cor,w,1);if(k)M.grade(Ts.map(t=>[botS(p,t,a,.002),botS(p,t,a,ee(t))]),cor,w,1);}
 /* quilha e rodas: um só contorno, da popa à proa */
 const K=[],N=[],U=[];[1,.86,.7,.54,.4,.27,.15,.06].forEach(v=>K.push(botS(p,-1,v)));for(let i=-8;i<=8;i++)K.push(botS(p,i/8*.9,0));[.06,.15,.27,.4,.54,.7,.86,1].forEach(v=>K.push(botS(p,1,v)));K.forEach((q,i)=>{const A=K[Math.max(0,i-1)],B=K[Math.min(K.length-1,i+1)],dx=B[0]-A[0],dy=B[1]-A[1],l=Math.hypot(dx,dy)||1;N.push([0,0,1]);U.push([dy/l,-dx/l,0]);q[2]=0;});M.regua(K.map((q,i)=>[q[0]+U[i][0]*.012,q[1]+U[i][1]*.012,0]),N,U,.036,.062,C.br,0);
 [K[0],K[K.length-1]].forEach(q=>M.caixa(q[0]+Math.sign(q[0])*.02,q[1]+.03,0,.10,.075,.066,C.bo,.8));
 /* borda (olmo) e verdugo (pinho resinoso) */
 const nn=(v,o)=>Ts.map(t=>{const a=botS(p,t,v),b=botS(p,t,v,1);const d=[b[0]-a[0],0,b[2]-a[2]],l=Math.hypot(d[0],d[2])||1;return[d[0]/l,0,d[2]/l];}),Nb=nn(1);
 M.regua(Ts.map((t,i)=>{const q=botS(p,t,1);return[q[0]-Nb[i][0]*.012,q[1]+.012,Math.max(.005,q[2]-Nb[i][2]*.012)];}),Nb,up,.044,.020,C.bo,1,1);
 const vr=1-1/n;M.regua(Ts.map(t=>botS(p,t,vr,.024)),nn(vr),up,.019,.019,C.bo,1,1);
 return M.junta();}
/* cabo de salvamento em alças, com presilhas; e o anel de cada presilha */
function botCabo(p){const M=botMonte(),v=1-1/p.f-.012,m=Math.round(p.L*2/.74),X=[];for(let i=0;i<=m;i++)X.push(-.93+1.86*i/m);[1,-1].forEach(s=>{for(let i=0;i<m;i++){const Q=[];for(let j=0;j<=6;j++){const u=j/6,t=X[i]+(X[i+1]-X[i])*u,q=botS(p,t,v-(.155*4*u*(1-u)),.036);Q.push([q[0],q[1],q[2]*s]);}M.tubo(Q,.0115,BOT.C.cn,0,4,8);}
  X.forEach(t=>{const q=botS(p,t,v,.034);M.caixa(q[0],q[1],q[2]*s,.03,.036,.03,BOT.C.fe,0);});});return M.junta();}
function botDentro(p){const M=botMonte(),C=BOT.C,Ts=botT(13),gr=p===BOT.P30;
 M.grade(Ts.map(t=>[.004,.1,.22,.36,.5,.65,.8,.97].map(v=>botS(p,t*.985,v,-.018))),C.pe,.35,1);
 /* cavernas de olmo a cada 9 polegadas */
 const nc=Math.floor(p.L*.93/.2286);for(let i=-nc;i<=nc;i++){const t=i*.2286/p.L,P=[0,.14,.32,.52,.74,.97].map(v=>botS(p,t,Math.max(.01,v),-.030)),N=P.map(()=>[1,0,0]),U=P.map((q,j)=>{const a=P[Math.max(0,j-1)],b=P[Math.min(5,j+1)],dy=b[1]-a[1],dz=b[2]-a[2],l=Math.hypot(dy,dz)||1;return[0,dz/l,-dy/l];});M.regua(P,N,U,.022,.012,C.pe,.35,1);}
 /* sobrequilha, dormente e tabuado do fundo */
 M.caixa(0,.115,0,p.L*1.62,.085,.12,C.pi,.8);const up=Ts.map(()=>[0,1,0]),sd=Ts.map(()=>[0,0,1]);M.regua(Ts.map(t=>botS(p,t*.96,.93,-.055)),sd,up,.026,.028,C.ol,.8,1);
 const yf=.19;for(let j=0;j<5;j++){const z=.10+j*.155,L_=[-1,1].map(s=>{let t=.9;while(t>0&&botS(p,t,botV(p,t,yf))[2]<z+.10)t-=.02;return s*t*p.L*.97;});if(L_[1]>.4)[1,-1].forEach(s=>M.caixa(0,yf,z*s,L_[1]-L_[0],.022,.14,C.pe,.7));}
 /* quatro bancos de pinho resinoso com joelhos de ferro, bancos das pontas e apoios de pé */
 const yb=p.D-.24,hz=t=>botS(p,t,botV(p,t,yb),-.045)[2];[-.51,-.17,.17,.51].forEach(t=>{const w=hz(t);M.caixa(t*p.L,yb,0,.216,.045,w*2,C.pi,-1);[1,-1].forEach(s=>[-.075,.075].forEach(d=>{M.caixa(t*p.L+d,yb+.10,s*(w-.02),.032,.17,.012,C.fe,0);M.caixa(t*p.L+d,yb+.028,s*(w-.10),.032,.010,.16,C.fe,0);}));if(gr)M.caixa((t-.12)*p.L,yf+.05,0,.06,.05,hz(t-.12)*1.2,C.pi,-.8);});
 [1,-1].forEach(s=>{const t0=.70,t1=.93,y=yb+.06;for(let i=0;i<5;i++){const t=t0+(t1-t0)*(i+.5)/5;M.caixa(s*t*p.L,y,0,(t1-t0)*p.L/5-.008,.03,Math.max(.03,(hz(Math.min(.97,t+(t1-t0)/10))-.02)*2),C.pi,-1);}
  /* tanque de ar de cobre sob o banco da ponta */
  const R=[],x=s*t0*p.L+s*.03;for(let i=0;i<=6;i++){const v=botV(p,t0,y-.03)*i/6,q=botS(p,t0,Math.max(.01,v),-.04);R.push([[x,q[1],q[2]],[x,q[1],-q[2]]]);}M.grade(R,C.co,0);});
 /* remos, mastro e vela no saco */
 const yr=yb+.05;for(let i=0;i<(gr?8:6);i++){const s=i%2?1:-1,z=s*(.30+Math.floor(i/2)*.085),q=i%4<2?1:-1,l=p.L*.98;const g=new T.CylinderGeometry(.021,.024,l,7);g.rotateZ(PI/2);g.translate(0,yr,z);M.g(g,C.re,.7);M.caixa(q*l*.44,yr,z,.62,.014,.115,C.re,.7);}
 {const g=new T.CylinderGeometry(.036,.05,p.L*1.05,10);g.rotateZ(PI/2);g.translate(0,yr+.03,.02);M.g(g,C.pi,.7);const h=new T.CylinderGeometry(.075,.085,p.L*.62,10);h.rotateZ(PI/2);h.translate(.1,yr+.06,-.13);M.g(h,C.lo,0);}
 return M.junta();}
/* capa de lona sobre a cumeeira, com a amarração em zigue-zague */
function botCapa(p){const M=botMonte(),n=54,L=[];for(let i=0;i<=n;i++){const t=-1.004+2.008*i/n,a=Math.min(1,Math.abs(t)),q=botS(p,Math.max(-1,Math.min(1,t)),1),x=q[0]+(a>=1?Math.sign(t)*.03:0),H=.25*(1-Math.pow(a,5))+.015,ond=Math.abs(Math.sin(PI*x/.915)),l=[];
  [[.050,-.075],[.052,-.02],[.046,.036]].forEach(k=>l.push([x,q[1]+k[1]+(k[1]<-.05?.016*ond:0),q[2]+k[0]]));[.2,.45,.72,.93].forEach(u=>l.push([x,q[1]+.036+H*Math.pow(u,.92)-.028*ond*Math.sin(PI*u),(q[2]+.046)*(1-u)]));l.push([x,q[1]+.036+H-.012*ond,0]);const r=l.slice(0,-1).reverse().map(k=>[k[0],k[1],-k[2]]);L.push(l.concat(r));}M.grade(L,BOT.C.lo,0);
 [1,-1].forEach(s=>{const m=Math.round(p.L*2/.23),Q=[];for(let i=0;i<=m;i++){const t=-.95+1.9*i/m,q=i%2?botS(p,t,1-1.35/p.f,.03):(k=>[k[0],k[1]-.062,k[2]+.055])(botS(p,t,1));Q.push([q[0],q[1],q[2]*s]);}for(let i=0;i<m;i++){const a=new T.Vector3(...Q[i]),b=new T.Vector3(...Q[i+1]);M.g(new T.TubeGeometry(new T.LineCurve3(a,b),1,.0065,3,false),BOT.C.cn,0);}});return M.junta();}
/* placas de latão com o nome e o porto, e o número do bote */
const botTx=(()=>{let t=null;return()=>{if(t)return t;const c=document.createElement('canvas');c.width=1024;c.height=512;const x=c.getContext('2d');x.textAlign='center';x.textBaseline='middle';['S.S.TITANIC','LIVERPOOL'].forEach((s,i)=>{const g=x.createLinearGradient(0,i*96,0,i*96+96);g.addColorStop(0,'#d9b765');g.addColorStop(.5,'#b98f3e');g.addColorStop(1,'#94692a');x.fillStyle=g;x.fillRect(0,i*96,768,96);x.fillStyle='#eeebe1';x.fillRect(12,i*96+12,744,72);x.fillStyle='#8a6a34';[[26,26],[742,26],[26,70],[742,70]].forEach(q=>{x.beginPath();x.arc(q[0],i*96+q[1],5,0,7);x.fill();});x.fillStyle='#1b1712';x.font='700 58px Georgia,"Times New Roman",serif';const w=660/s.length;[...s].forEach((l,k)=>x.fillText(l,54+w*(k+.5),i*96+51));});
  /* galhardete da companhia: vermelho, bífido, com a estrela branca */
  x.fillStyle='#a3712c';x.beginPath();x.moveTo(776,6);x.lineTo(1016,42);x.lineTo(956,92);x.lineTo(1016,142);x.lineTo(776,184);x.closePath();x.fill();x.fillStyle='#a5201f';x.beginPath();x.moveTo(784,16);x.lineTo(994,48);x.lineTo(942,92);x.lineTo(994,136);x.lineTo(784,174);x.closePath();x.fill();x.fillStyle='#f3f0e6';x.beginPath();for(let k=0;k<10;k++){const r=k%2?19:47,w=-PI/2+k*PI/5;x.lineTo(858+Math.cos(w)*r,96+Math.sin(w)*r);}x.closePath();x.fill();
  for(let n=1;n<=16;n++){const a=(n-1)%8,b=Math.floor((n-1)/8);x.fillStyle='#1c1b19';x.font='700 128px Georgia,"Times New Roman",serif';x.fillText(n,a*128+64,192+b*160+86,116);}
  t=new T.CanvasTexture(c);t.encoding=T.sRGBEncoding;t.anisotropy=4;return t;};})();
function botPlaca(p,num){const P=[],U=[],I=[],lam=(x0,x1,v0,v1,s,u0,u1,w0,w1)=>{const b=P.length/3,m=5;for(let i=0;i<=m;i++){const x=x0+(x1-x0)*i/m,u=s>0?i/m:1-i/m;[[v0,w0],[v1,w1]].forEach(([v,w])=>{const q=botS(p,x/p.L,v,.030);P.push(q[0],q[1],q[2]*s);U.push(u0+(u1-u0)*u,w);});if(i<m){const a=b+i*2;I.push(a,a+2,a+1,a+1,a+2,a+3);}}};
 const h=1/p.f,Y=y=>1-y/512,a=(num-1)%8,b=Math.floor((num-1)/8);[1,-1].forEach(s=>{const v0=1-3.0*h,v1=1-2.3*h;/* nome nos dois lados da proa; ao lado dele, o porto a boreste e o galhardete a bombordo */
  lam(p.L*.60,p.L*.60+.62,v0,v1,s,0,.75,Y(94),Y(2));if(s>0)lam(p.L*.60-.70,p.L*.60-.08,v0,v1,s,0,.75,Y(190),Y(98));else lam(p.L*.60-.34,p.L*.60-.08,1-3.35*h,v1,s,.755,.995,Y(188),Y(2));const n0=1-5.1*h,n1=1-3.6*h;lam(p.L*.56,p.L*.56+.17,n0,n1,s,a/8+.004,(a+1)/8-.004,Y(192+b*160+156),Y(192+b*160+4));});
 const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(P,3));g.setAttribute('uv',new T.Float32BufferAttribute(U,2));g.setIndex(I);g.computeVertexNormals();g.computeBoundingSphere();return g;}
/* meio calço do lado de dentro (si), com a parte de cima articulada, e cintas de corrente com gato de escape. vao: da quilha ao convés */
function botCalco(p,si,vao){const M=botMonte(),C=BOT.C,base=-vao;[-2.02,2.02].forEach(x=>{const t=x/p.L,E=[];for(let i=0;i<=22;i++){const q=botS(p,t,i/22*.62,.034);E.push([q[2],q[1]-.004]);}const kb=E[0][1]-.105,cx=.70,at=E.filter(q=>q[0]<=cx),de=E.filter(q=>q[0]>cx),yc=at[at.length-1][1],poe=(S,w)=>{const s=new T.Shape();S.forEach((q,i)=>i?s.lineTo(q[0],q[1]):s.moveTo(q[0],q[1]));const g=new T.ExtrudeGeometry(s,{depth:w,bevelEnabled:true,bevelThickness:.006,bevelSize:.006,bevelSegments:1,steps:1});/* perfil (z,y) -> navio */g.applyMatrix4(new T.Matrix4().set(0,0,1,x-w/2, 0,1,0,0, si,0,0,0, 0,0,0,1));g.computeVertexNormals();return g;};
   /* parte fixa: passa por baixo da quilha, com o rebaixo dela */
   M.g(poe([[-.16,base],[1.02,base],[1.02,base+.10],[cx,yc-.012],...at.slice().reverse().filter(q=>q[0]>.05),[.05,kb],[-.05,kb],[-.05,.045],[-.16,.05]],.13),C.cl,-1);
   /* parte de cima, que tomba para o bote sair */
   const f=de[de.length-1];M.g(poe([[cx+.012,yc+.004],...de,[f[0]+.10,f[1]+.02],[f[0]+.12,f[1]-.10],[1.09,base+.115],[1.04,base+.115]],.105),C.cl,-1);
   [-.072,.072].forEach(d=>{M.caixa(x+d,base+.11,si*1.03,.012,.17,.055,C.fe,0);});{const g=new T.CylinderGeometry(.017,.017,.19,8);g.rotateZ(PI/2);g.translate(x,base+.115,si*1.045);M.g(g,C.fe,0);}
   /* cinta: garra na borda, corrente, gato de escape e olhal no convés */
   const xg=x+Math.sign(x)*.42,q=botS(p,xg/p.L,1),zb=q[2],A=[xg,q[1]-.02,zb+.072],B=[xg,base+.05,zb+.30];M.tubo([[xg,q[1]-.03,si*(zb-.075)],[xg,q[1]+.05,si*(zb-.07)],[xg,q[1]+.062,si*(zb+.02)],[xg,q[1]+.03,si*(zb+.066)],[xg,q[1]-.05,si*(zb+.074)]],.013,C.fe,0,6,14);
   const d=[0,B[1]-A[1],si*(B[2]-A[2])],l=Math.hypot(...d),u=d.map(k=>k/l),em=k=>[xg,A[1]+u[1]*k,si*A[2]+u[2]*k],ps=.052,esc=l-.30;let i=0;for(let k=.05;k<esc-.02;k+=ps,i++)M.elo(em(k),u,1.55,.0215,.0068,i&1,C.fe);
   M.elo(em(esc+.03),u,1,.036,.009,0,C.fe);M.tubo([em(esc+.04),em(esc+.10),em(esc+.19)],.012,C.fe,0,6,4);M.elo(em(esc+.12),u,.5,.030,.008,1,C.fe);M.elo(em(esc+.235),u,1.25,.034,.010,0,C.fe);
   M.caixa(xg,base+.008,si*(zb+.305),.11,.016,.11,C.fe,0);M.elo([xg,base+.036,si*(zb+.302)],[0,1,0],1,.028,.009,1,C.fe);});return M.junta();}
/* botes de emergência: três cintas de corda, da amurada, por baixo e por fora do casco, por cima da borda e de volta; za: distância até a amurada, yt: altura do corrimão dela */
function botCordas(p,si,za,yt){const M=botMonte(),C=BOT.C;[-.44,0,.44].forEach(t=>{const x=t*p.L,Q=[[za+.02,yt-.62],[za-.25,-.16],[.30,-.055]],b=[];for(let i=1;i<=9;i++){const q=botS(p,t,i/9,i===9?.058:.046);b.push([-q[2],q[1]]);}const g=botS(p,t,1);Q.push(...b,[-g[2]+.02,g[1]+.062],[-.3,g[1]+.05],[.3,g[1]+.05],[g[2]-.02,g[1]+.062],[g[2]+.06,g[1]+.02],[za+.015,yt+.035]);const P=Q.map(q=>[x,q[1],si*q[0]]);M.tubo(P,.020,C.cn,0,7,54);
   /* esteira de lona onde a corda dobra na borda, e gato de escape no corrimão */
   M.tubo([[x,g[1]-.16,-si*(g[2]+.060)],[x,g[1]+.0,-si*(g[2]+.066)],[x,g[1]+.064,-si*(g[2]-.01)],[x,g[1]+.052,-si*(g[2]-.16)]],.034,C.lo,0,8,12);
   M.caixa(x,yt-.62,si*(za+.012),.10,.12,.02,C.fe,0);M.elo([x,yt-.60,si*(za-.01)],[0,1,0],1.1,.034,.010,1,C.fe);M.tubo([[x,yt+.03,si*(za-.03)],[x,yt+.045,si*(za+.10)],[x,yt+.03,si*(za+.20)]],.014,C.fe,0,6,6);M.elo([x,yt+.036,si*(za-.02)],[0,0,1],1.1,.038,.010,0,C.fe);M.caixa(x,yt+.012,si*(za+.21),.09,.022,.07,C.fe,0);});return M.junta();}

(function(){if(!GL||!BTS||/rawboats/.test(location.search))return;try{const t0=performance.now();root.updateMatrixWorld(true);const Ri=new T.Matrix4().copy(root.matrixWorld).invert(),mt=botMat(),mp=new T.MeshStandardMaterial({map:botTx(),alphaTest:.45,roughness:.5,metalness:0,side:DS,clippingPlanes:CLIP,polygonOffset:true,polygonOffsetFactor:-1,polygonOffsetUnits:-1}),bg0=BTS.L[0].p0,GE={},ge=(k,f)=>GE[k]||(GE[k]=f());mp.name='bote_placas';
 const poe=(g,ref,par,m,nome,Mt,longe,lin)=>{const o=new T.Mesh(g,m);o.name=nome;o.userData=Object.assign({},ref,{edge:null,real:m,noEdge:true});delete o.userData.suave;if(longe)o.userData.longe=longe;new T.Matrix4().copy(par.matrixWorld).invert().multiply(root.matrixWorld).multiply(Mt).decompose(o.position,o.quaternion,o.scale);o.castShadow=o.receiveShadow=true;par.add(o);o.updateMatrixWorld(true);meshes.push(o);const id=o.userData.pid;if(id&&byPart[id])byPart[id].push(o);
  if(lin){const ln=new T.LineSegments(lin,new T.LineBasicMaterial({color:0xe6f2ff,transparent:true,opacity:.9}));ln.userData={bpOnly:true,flt:1,it:ref.it,rc:0x9bd8ff};ln.visible=false;o.add(ln);lineObjs.push(ln);}return o;};
 const linhas=p=>{const P=[],Ts=botT(10);[1,-1].forEach(s=>{for(let k=0;k<=p.f;k+=2)for(let i=0;i<Ts.length-1;i++){const v=k?k/p.f:.004,a=botS(p,Ts[i],v,.02),b=botS(p,Ts[i+1],v,.02);P.push(a[0],a[1],a[2]*s,b[0],b[1],b[2]*s);}});const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(P,3));return g;};
 /* tira os calços brancos do modelo antigo; guarda a altura do convés sob cada bote */
 const velhos=bg0.children.filter(o=>(o.isMesh||o.isLineSegments)&&o.geometry&&o.geometry.attributes.position),deck={};
 BTS.L.forEach((B,i)=>{if(!B||i>13)return;const s=B.s,fx=new T.Group();velhos.forEach(m=>{const o=takeComps(m,c=>{const b=c.b,z0=Math.min(Math.abs(b.min.z),Math.abs(b.max.z)),z1=Math.max(Math.abs(b.min.z),Math.abs(b.max.z));if(!(Math.sign(b.min.z)===s&&z0>11.55&&z1<13.8&&b.min.x>B.c.x-3.3&&b.max.x<B.c.x+3.3&&b.max.y<B.c.y))return false;if(m.isMesh)deck[i]=Math.min(deck[i]===undefined?99:deck[i],b.min.y);return true;},fx);if(o)popTira(o);});});
 /* sapatas brancas dos calços antigos, que estavam na malha da superestrutura e no mesmo plano do tabuado: as duas superfícies disputavam a tela e piscavam */
 {const fx=new T.Group(),sup=root.getObjectByName('G_super'),L=[];if(sup)sup.traverse(m=>{if(m.isMesh&&m.geometry&&/^(material$|edge_color)/.test((m.userData.real||m.material).name))L.push(m);});BOT.sap=0;
  L.forEach(m=>{const o=takeComps(m,c=>{const b=c.b,z0=Math.min(Math.abs(b.min.z),Math.abs(b.max.z)),z1=Math.max(Math.abs(b.min.z),Math.abs(b.max.z));if(b.min.z*b.max.z<0||z0<11.6||z1>13.7||z1-z0<1.5||b.max.y-b.min.y>.25||b.max.x-b.min.x>1.2)return false;const x=(b.min.x+b.max.x)/2,ok=BTS.L.some((B,i)=>B&&i<14&&B.s===Math.sign(b.min.z)&&Math.abs(Math.abs(x-B.c.x)-2.43)<.25&&b.max.y<B.c.y);if(ok)BOT.sap++;return ok;},fx);if(o)popTira(o);});}
 BTS.L.forEach((B,i)=>{if(!B||i>15)return;const cut=i>13,p=cut?BOT.P25:BOT.P30,k=cut?'e':'b',num=cut?(i===14?2:1):(i%2?i+2:i+4),old=[];let ref=null;B.n.traverse(o=>{if((o.isMesh||o.isLineSegments)&&o.geometry)old.push(o);});old.forEach(o=>{if(o.isMesh&&o.userData.pid&&!ref)ref=o.userData;});if(!ref)return;
  /* assento: fundo do casco antigo e inclinação do convés naquele ponto */
  let y0=99,A=[0,-1],Z=[0,-1],zl=99,zh=-99;old.forEach(o=>{if(!o.isMesh||(o.userData.real||o.material).name!=='material'||o.geometry.attributes.position.count<300)return;const a=rootPos(o),ix=o.geometry.index;const c=ix?ix.count:a.length/3;for(let q=0;q<c;q++){const j=(ix?ix.getX(q):q)*3,x=a[j]-B.c.x,y=a[j+1];if(Math.abs(x)<1.2)y0=Math.min(y0,y);if(x<-3.2&&y>A[1])A=[x,y];if(x>3.2&&y>Z[1])Z=[x,y];zl=Math.min(zl,a[j+2]);zh=Math.max(zh,a[j+2]);}});
  if(y0>90)return;const inc=(A[1]>0&&Z[1]>0)?Math.atan2(Z[1]-A[1],Z[0]-A[0]):0,zc=(zl+zh)/2,Mt=new T.Matrix4().makeTranslation(B.c.x,y0,zc).multiply(new T.Matrix4().makeRotationZ(Math.abs(inc)<.05?inc:0)),si=-B.s;
  old.forEach(popTira);const n=B.n;B.Mt=Mt;
  poe(ge(k+'casco',()=>botCasco(p)),ref,n,mt,'BOTE_casco',Mt,0,ge(k+'lin',()=>linhas(p)));poe(ge(k+'cabo',()=>botCabo(p)),ref,n,mt,'BOTE_cabo',Mt,SHD.mob?60:95);poe(botPlaca(p,num),ref,n,mp,'BOTE_placa',Mt,45);
  const den=poe(ge(k+'dentro',()=>botDentro(p)),ref,n,mt,'BOTE_dentro',Mt,cut?150:0);
  if(cut){B.wood=null;B.cov=[];const zb=Math.abs(14.36-Math.abs(zc));B.pea=poe(ge('cordas'+si,()=>botCordas(p,si,zb,30.35-y0)),ref,bg0,mt,'BOTE_cintas',Mt,85);}
  else{B.wood=den;den.visible=false;const mc=botMat({transparent:true,roughness:.92});mc.name='bote_capa';B.cov=[poe(ge('capa',()=>botCapa(p)),ref,n,mc,'BOTE_capa',Mt,0)];B.pea=poe(botCalco(p,si,Math.max(.08,Math.min(.4,y0-(deck[i]===undefined?y0-.18:deck[i])))),ref,bg0,mt,'BOTE_calco',Mt,SHD.mob?55:85);}
  BOT.L.push(i);});
 /* os quatro desmontáveis são refeitos em m6zb_turcos */
 BOT.ms=Math.round(performance.now()-t0);CMD.botes=BOT;}catch(e){console.warn('botes',e);}})();
