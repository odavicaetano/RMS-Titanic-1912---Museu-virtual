/* ================= BOTES SALVA-VIDAS =================
   14 botes de 30 pés e 2 botes de emergência de 25 pés.
   Linhas, fiadas e arranjo: plantas de Bob Read para os botes de 30 e de 25 pés (2014), com os artigos "The Structure and Function of Titanic's 30 ft. Main Lifeboats" e "... 25 ft. Emergency
   Boats". As balizas abaixo foram medidas nessas plantas; o desenho não foi copiado. Materiais: inquérito britânico (1912).
   Fotografias consultadas nesses artigos: os botes sobre o convés do Titanic (calço claro como o casco, corrente clara com esticador escuro, capa amarrada por fora da fiada da borda, cabos
   escuros, moitões claros) e os botes em Nova York (bancos corridos, rodas brancas, borda escura).
   Cores: casco branco, interior cor de pedra, fiada da borda e verdugo em marrom-escuro de mastro, mastros e remos em madeira natural (planta de Read).
   Reconstrução: espessura, número e lugar dos calços ao longo do bote, ferragens miúdas, número de alças do bote de 25 pés, arrumação dos remos. */
const BOT={C:{br:0xe9e8e2,bo:0x54341f,pe:0xc6b48f,pi:0xb38a5e,ol:0x9b7a52,ca:0x8d6b45,lo:0xddd5c2,cn:0x54483a,fe:0x74787a,co:0xa5633f,re:0xcfae78,cl:0xe4e3dc,co2:0xb4b7b5,pt:0x2b2b2c},
 P30:{L:4.572,B:1.372,D:1.219,R:.366,K:.127,f:14,al:11,yb:1.036,wb:.33,xo:2.68,bc:[-1.68,-.56,.56,1.68],xm:3.86,sg:.24,cap:0},
 P25:{L:3.84,B:1.083,D:.914,R:.295,K:.115,f:12,al:11,yb:.735,wb:.28,xo:2.30,bc:[-1.33,-.36,.60,1.57],xm:3.30,sg:.18,cap:1},L:[]};
/* balizas medidas na planta (estações 8 a 1, de 2 em 2 pés): x/L, meia boca, altura do tosamento, e dois expoentes que ajustam o contorno às linhas d'água A a F */
const BOTL=[[0,1,0,4,.3],[.1333,.996,.003,3.95,.34],[.2667,.978,.02,3.8,.4],[.4,.935,.083,3.6,.5],[.5333,.836,.233,3.4,.62],[.6667,.704,.433,3,.7],[.8,.5,.667,2.7,.78],[.9333,.178,.892,2.8,.76],[.97,.0,.97,2.8,.76]],_botC=new Map();
function botL(a,k){let i=0;while(i<BOTL.length-2&&a>BOTL[i+1][0])i++;const A=BOTL[i],B=BOTL[i+1],h=B[0]-A[0],u=Math.min(1,(a-A[0])/h),P=i?BOTL[i-1]:null,N=i<BOTL.length-2?BOTL[i+2]:null,d=(B[k]-A[k])/h,m0=P?(d+(A[k]-P[k])/(A[0]-P[0]))/2:0,m1=N?(d+(N[k]-B[k])/(N[0]-B[0]))/2:d,u2=u*u,u3=u2*u;return(2*u3-3*u2+1)*A[k]+(u3-2*u2+u)*h*m0+(3*u2-2*u3)*B[k]+(u3-u2)*h*m1;}
/* contorno de uma baliza, com o comprimento de arco: as fiadas têm todas a mesma largura naquele ponto */
function botCurva(p,a){const key=p.f*1e6+Math.round(a*4000);let c=_botC.get(key);if(c)return c;a=Math.round(a*4000)/4000*.97;const W=Math.max(.0,p.B*botL(a,1)-.032),H=p.D+p.R*botL(a,2),n=botL(a,3),q=botL(a,4),N=56,E=new Float32Array(N+1),S=new Float32Array(N+1),Z=new Float32Array(N+1);
 for(let i=0;i<=N;i++){const u=i/N,e=u*u*(1.6-.6*u);E[i]=e;Z[i]=.032+W*Math.pow(1-Math.pow(1-e,n),q);if(i)S[i]=S[i-1]+Math.hypot(Z[i]-Z[i-1],(e-E[i-1])*H);}
 c={H,E,S,Z,N,g:S[N]};_botC.set(key,c);return c;}
/* ponto da baliza: t de -1 (ré) a 1 (vante), v de 0 (quilha) a 1 (borda), e = afastamento para fora */
function botS(p,t,v,e=0){const f=(t,v)=>{const c=botCurva(p,Math.min(1,Math.abs(t))),s=Math.max(0,Math.min(1,v))*c.g;let i=0,j=c.N;while(j-i>1){const m=(i+j)>>1;if(c.S[m]<=s)i=m;else j=m;}const u=(s-c.S[i])/Math.max(1e-6,c.S[j]-c.S[i]),h=c.E[i]+(c.E[j]-c.E[i])*u;return[t*(p.L-.135-.19*(1-h)),p.K+c.H*h,c.Z[i]+(c.Z[j]-c.Z[i])*u];};
 const q=f(t,v);if(!e)return q;const d=.012,k=Math.max(-.95,Math.min(.95,t)),A=f(k+d,v),Q=f(k-d,v),v1=Math.min(1,v+.03),v0=Math.max(0,v1-.06),B=f(k,v1),C=f(k,v0),U=[A[0]-Q[0],A[1]-Q[1],A[2]-Q[2]],W=[B[0]-C[0],B[1]-C[1],B[2]-C[2]];
 let n=[U[1]*W[2]-U[2]*W[1],U[2]*W[0]-U[0]*W[2],U[0]*W[1]-U[1]*W[0]];const l=Math.hypot(...n)||1,s=n[2]<0?-1:1;return[q[0]+n[0]/l*s*e,q[1]+n[1]/l*s*e,q[2]+n[2]/l*s*e];}
const botG=(p,t)=>botCurva(p,Math.min(1,Math.abs(t))).g;
/* extrusão simétrica de um perfil (x,y) com meia espessura h */
function botPerfil(P,h){const s=new T.Shape();P.forEach((q,i)=>i?s.lineTo(q[0],q[1]):s.moveTo(q[0],q[1]));const g=new T.ExtrudeGeometry(s,{depth:h*2,bevelEnabled:false,steps:1});g.translate(0,0,-h);return g;}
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

function botCasco(p){const M=botMonte(),C=BOT.C,Ts=botT(19),n=p.f,ee=t=>.018*(1-Math.pow(Math.abs(t),9))+.001,up=Ts.map(()=>[0,1,0]);
 /* fiadas trincadas: a borda de baixo de cada tábua cobre a de cima da anterior; a última é a fiada da borda, de olmo */
 for(let k=0;k<n;k++){const a=k/n,b=(k+1)/n,cor=k===n-1?C.bo:C.br,w=k===n-1?.6:0;M.grade(Ts.map(t=>[botS(p,t,a,k?ee(t):.002),botS(p,t,b,.002)]),cor,w,1);if(k)M.grade(Ts.map(t=>[botS(p,t,a,.002),botS(p,t,a,ee(t))]),cor,w,1);}
 /* quilha reta, cadaste de pé quadrado a ré e roda de proa com o pé arredondado; cabeças acima da borda */
 const L=p.L,yt=p.K+p.D+p.R,ix=.165,P=[[-L,yt+.075],[-L+.2,0]],r=.30;for(let i=0;i<=7;i++){const w=i/7*PI/2;P.push([L-.20-r+Math.sin(w)*r+.02*i/7,r-Math.cos(w)*r]);}P.push([L,yt+.075],[L-.075,yt+.075],[L-ix,yt-.01],[L-ix-.19,p.K+.02],[-L+ix+.19,p.K+.02],[-L+ix,yt-.01],[-L+.075,yt+.075]);M.g(botPerfil(P,.026),C.br,0);
 [-1,1].forEach(s=>{const Q=[[L+.004,yt+.02],[L+.004,yt+.10],[L-.03,yt+.112],[L-.085,yt+.07],[L-.13,yt+.02]].map(q=>[q[0]*s,q[1]]);M.g(botPerfil(Q,.036),C.bo,.6);});
 /* sobreborda e verdugo */
 const nn=v=>Ts.map(t=>{const a=botS(p,t,v),b=botS(p,t,v,1);const d=[b[0]-a[0],0,b[2]-a[2]],l=Math.hypot(d[0],d[2])||1;return[d[0]/l,0,d[2]/l];}),Nb=nn(1);
 M.regua(Ts.map((t,i)=>{const q=botS(p,t,1);return[q[0]-Nb[i][0]*.012,q[1]+.008,Math.max(.005,q[2]-Nb[i][2]*.012)];}),Nb,up,.036,.016,C.bo,.7,1);
 const vr=1-1/n;M.regua(Ts.map(t=>botS(p,t,vr,.022)),nn(vr),up,.019,.019,C.bo,.7,1);
 return M.junta();}
/* cabo de salvamento: onze alças presas sob o verdugo */
function botCabo(p){const M=botMonte(),v=1-1/p.f,m=p.al,X=[];for(let i=0;i<=m;i++)X.push(-.895+1.79*i/m)/* começa depois das chapas de nome */;[1,-1].forEach(s=>{for(let i=0;i<m;i++){const Q=[];for(let j=0;j<=8;j++){const u=j/8,t=X[i]+(X[i+1]-X[i])*u,q=botS(p,t,v-(.022+p.sg*4*u*(1-u))/botG(p,t),.030);Q.push([q[0],q[1],q[2]*s]);}M.tubo(Q,.0105,BOT.C.cn,0,4,10);}
  X.forEach(t=>{const q=botS(p,t,v-.022/botG(p,t),.028);M.caixa(q[0],q[1],q[2]*s,.022,.034,.028,BOT.C.fe,0);});});return M.junta();}
function botDentro(p){const M=botMonte(),C=BOT.C,Ts=botT(13),gr=p===BOT.P30,yb=p.K+p.yb,hw=(t,y,e)=>botS(p,t,botV(p,t,y),e)[2],wi=x=>p.B-p.wb-.05-.235*p.B*Math.pow(x/p.xo,2),tx=x=>x/(p.L-.16);
 M.grade(Ts.map(t=>[0,.1,.22,.36,.5,.65,.8,.985].map(v=>botS(p,t*.985,v,-.016))),C.pe,0,1);
 /* cavernas de olmo a cada 9 polegadas */
 const nc=Math.floor(p.L*.92/.2286);for(let i=-nc;i<=nc;i++){const t=tx(i*.2286),P=[0,.14,.32,.52,.74,.985].map(v=>botS(p,t,Math.max(.01,v),-.027)),N=P.map(()=>[1,0,0]),U=P.map((q,j)=>{const a=P[Math.max(0,j-1)],b=P[Math.min(5,j+1)],dy=b[1]-a[1],dz=b[2]-a[2],l=Math.hypot(dy,dz)||1;return[0,dz/l,-dy/l];});M.regua(P,N,U,.022,.011,C.pe,0,1);}
 /* sobrequilha e estrado de ripas */
 M.caixa(0,p.K+.075,0,p.L*1.62,.089,.127,C.pe,0);for(let j=0;j<5;j++){const z=.12+j*.15;if(z<wi(0)-.06){const y=p.K+.105+.17*z*z;let e=p.xo*.98;while(e>.3&&hw(tx(e),y-.02,-.05)<z+.07)e-=.05;[1,-1].forEach(s=>M.caixa(0,y,z*s,e*2,.018,.10,C.pe,0,-s*.2*z));}}
 /* bancos corridos dos dois lados, com os tanques de ar atrás da antepara, e os estrados das pontas */
 const X=[];for(let i=0;i<=14;i++)X.push(-p.xo+2*p.xo*i/14);M.grade(X.map(x=>[[x,yb,wi(x)],[x,yb,hw(tx(x),yb,-.02)]]),C.pe,0,1);M.grade(X.map(x=>[[x,yb-.035,wi(x)],[x,yb,wi(x)]]),C.pe,0,1);
 const chao=(x,z)=>{let y=p.K+.02;while(y<yb-.05&&hw(tx(x),y,-.05)<z+.03)y+=.02;return y+.02;};M.grade(X.map(x=>{const z=wi(x)-.02;return[[x,chao(x,z),z],[x,yb-.03,z]];}),C.pe,0,1);
 [1,-1].forEach(s=>{const E=[];for(let i=0;i<=8;i++){const x=s*(p.xo+(p.L*.955-p.xo)*i/8),w=Math.max(.01,hw(tx(x),yb,-.02)-.01);E.push([[x,yb,w],[x,yb,0],[x,yb,-w]]);}M.grade(E,C.pe,0);
  const x=s*p.xo,w0=wi(p.xo),R=[];for(let i=0;i<=6;i++){const z=w0*(1-i/3);R.push([[x,chao(x,Math.abs(z)),z],[x,yb,z]]);}M.grade(R,C.pe,0);M.caixa(s*(p.xo+.02),yb-.016,0,.05,.034,w0*2,C.pe,0);});
 /* quatro bancos de remador, joelhos de ferro e apoios de pé */
 p.bc.forEach(x=>{const w=hw(tx(x),yb-.05,-.03);M.caixa(x,yb-.024,0,.216,.044,Math.min(w,wi(x)+.05)*2,C.pe,0);[1,-1].forEach(s=>(gr?[-.09,.09]:[0]).forEach(d=>{const z=hw(tx(x+d),yb+.02,-.03);M.caixa(x+d,yb+.006,s*(z-.13),.030,.012,.27,C.fe,0);M.caixa(x+d,yb+.085,s*(z-.012),.030,.17,.012,C.fe,0,s*.05);}));});
 if(gr)[-2.2,-1.12,0,1.12,2.2].forEach(x=>M.caixa(x,p.K+.45,0,.030,.115,wi(x)*2-.04,C.pe,0));
 /* aparelho de Murray: haste do fundo até o gancho, em cada ponta */
 [-1,1].forEach(s=>{const x=s*p.xm;M.tubo([[x,p.K+.08,0],[x,yb,0],[x,yb+.10,0]],.016,C.fe,0,7,4);M.tubo([[x,yb+.08,0],[x+s*.01,yb+.17,0],[x+s*.05,yb+.225,0],[x+s*.11,yb+.21,0],[x+s*.135,yb+.15,0]],.017,C.fe,0,7,12);M.caixa(x,yb+.10,0,.05,.11,.075,C.fe,0);});
 /* remos de 13 e 15 pés, mastro, verga e vela no saco pintado */
 const yr=yb+.03;for(let i=0;i<(gr?8:6);i++){const s=i%2?1:-1,z=s*(.30+Math.floor(i/2)*.10),q=i%4<2?1:-1,l=i<2?3.96:4.57;const g=new T.CylinderGeometry(.021,.025,l,7);g.rotateZ(PI/2);g.translate(0,yr,z);M.g(g,C.re,.7);M.caixa(q*(l/2-.44),yr,z,.88,.016,.125,C.re,.7);}
 {const l=Math.min(6.1,p.L*1.5),g=new T.CylinderGeometry(.045,.066,l,10);g.rotateZ(PI/2);g.translate(0,yr+.05,.10);M.g(g,C.pi,.7);const v=new T.CylinderGeometry(.03,.042,3.9,8);v.rotateZ(PI/2);v.translate(-.2,yr+.03,-.02);M.g(v,C.pi,.7);const h=new T.CylinderGeometry(.10,.10,2.9,12);h.rotateZ(PI/2);h.translate(.2,yr+.08,-.16);M.g(h,C.lo,0);}
 return M.junta();}
/* capa de lona: cumeeira reta de uma roda à outra, barra em ondas e amarração vertical curta até um cabo sob o verdugo */
function botCapa(p){const M=botMonte(),ps=.333,m=Math.round(p.L*1.94/ps),n=m*4,L=[],yc=p.K+p.D+p.R+.045,tl=.985,pt=(t,k)=>{const a=Math.abs(t),q=botS(p,t,1),H=Math.max(.055,yc-q[1]),o=Math.abs(Math.sin(k*PI/4)),x=q[0],f=.046*Math.pow(a,5),l=[[x,q[1]-.050+.034*o,q[2]+.034],[x,q[1]-.006,q[2]+.042+f*.4],[x,q[1]+.034+f,q[2]+.034+f*.4]];
  [.12,.3,.5,.7,.87].forEach(u=>l.push([x,q[1]+.034+f+(H-.03)*(1-Math.pow(1-u,1.45))-.012*Math.sin(PI*u)*(1-a),(q[2]+.034+f*.4)*(1-u)]));l.push([x,q[1]+H+f+.004,0]);return l;};
 const vol=l=>l.concat(l.slice(0,-1).reverse().map(k=>[k[0],k[1],-k[2]]));for(let i=0;i<=n;i++)L.push(vol(pt(-tl+2*tl*i/n,i)));[0,n].forEach(i=>{const s=i?1:-1;L.splice(i?L.length:0,0,L[i?L.length-1:0].map(q=>[s*(p.L-.085),q[1],q[2]*.8]));});M.grade(L,BOT.C.lo,0);
 /* costuras das folhas de lona */
 for(let i=4;i<n;i+=7){const t=-tl+2*tl*i/n,d=.006/p.L;M.grade([t-d,t+d].map(k=>vol(pt(k,i)).slice(2,-2).map(q=>[q[0],q[1]+.004,q[2]*1.002])),0xb3aa95,0);}
 const vr=1-1/p.f;[1,-1].forEach(s=>{for(let i=0;i<=m;i++){const t=-tl+2*tl*i/m,a=botS(p,t,1,.040),b=botS(p,t,vr,.044),c=botS(p,t,vr-.03,.026);M.tubo([[a[0],a[1]-.035,a[2]*s],[b[0],b[1]+.03,b[2]*s],[b[0],b[1]-.01,b[2]*s],[c[0],c[1],c[2]*s]],.0055,BOT.C.cn,0,4,5);}});return M.junta();}
/* chapas de identificação: nome do navio no lado de fora, LIVERPOOL no de dentro, a vante e a ré; galhardete na fiada de baixo; chapa redonda de lotação na proa, por dentro; número entre a chapa e a ponta.
   As letras se inclinam para a ponta do bote e a ponta reta da chapa também olha para ela */
const botTx=(()=>{let t=null;return()=>{if(t)return t;const c=document.createElement('canvas');c.width=c.height=1024;const x=c.getContext('2d');x.textAlign='center';x.textBaseline='middle';
  ['S.S. TITANIC','LIVERPOOL'].forEach((s,i)=>[1,-1].forEach((d,j)=>{const y=(i*2+j)*96;x.save();x.translate(384,y+48);x.scale(d,1);x.beginPath();x.moveTo(-332,-44);x.arc(-332,0,44,PI*1.5,PI*.5,true);x.lineTo(362,44);x.quadraticCurveTo(376,44,376,30);x.lineTo(376,-30);x.quadraticCurveTo(376,-44,362,-44);x.closePath();x.fillStyle='#b08a45';x.fill();x.save();x.scale(.975,.80);x.fillStyle='#efece2';x.fill();x.restore();x.fillStyle='#8a6a34';[-344,350].forEach(q=>{x.beginPath();x.arc(q,0,7,0,7);x.fill();});x.restore();
   x.save();x.translate(384,y+51);x.transform(1,0,-.24*d,1,0,0);x.fillStyle='#171614';x.font='900 66px Arial,Helvetica,sans-serif';const w=[...s].map(l=>x.measureText(l).width),k=(600-w.reduce((a,b)=>a+b,0))/(s.length-1);let q=-300;[...s].forEach((l,e)=>{x.fillText(l,q+w[e]/2,0);q+=w[e]+k;});x.restore();}));
  /* galhardete: vermelho, bífido, estrela branca, haste marrom */
  x.fillStyle='#4e3220';x.fillRect(784,8,11,240);x.fillStyle='#a5201f';x.beginPath();x.moveTo(795,14);x.quadraticCurveTo(880,30,1016,44);x.lineTo(948,74);x.lineTo(1008,108);x.quadraticCurveTo(880,112,795,128);x.closePath();x.fill();x.fillStyle='#f3f0e6';x.beginPath();for(let k=0;k<10;k++){const r=k%2?14:35,w=-PI/2+k*PI/5;x.lineTo(858+Math.cos(w)*r,72+Math.sin(w)*r);}x.closePath();x.fill();
  /* lotação: medidas nominais e pés cúbicos */
  [['30·0','9·0×4·0','648'],['25·2','7·2×3·0','322']].forEach((s,i)=>{const X=128+i*256,Y=512;x.fillStyle='#b08a45';x.beginPath();x.arc(X,Y,122,0,7);x.fill();x.fillStyle='#efece2';x.beginPath();x.arc(X,Y,112,0,7);x.fill();x.fillStyle='#171614';x.font='700 56px Arial,Helvetica,sans-serif';s.forEach((l,k)=>x.fillText(l,X,Y-62+k*63,206));});
  for(let n=1;n<=16;n++){const a=(n-1)%8,b=Math.floor((n-1)/8);x.fillStyle='#171614';x.font='900 128px Arial,Helvetica,sans-serif';x.fillText(n,a*128+64,704+b*160+84,116);}
  t=new T.CanvasTexture(c);t.encoding=T.sRGBEncoding;t.anisotropy=8;return t;};})();
/* fora: lado (sinal de z) voltado para o mar */
function botPlaca(p,num,fora){const P=[],U=[],I=[],q1=1/1024,lam=(x0,x1,y0,y1,s,u0,u1,w0,w1)=>{const b=P.length/3,m=4;for(let i=0;i<=m;i++){const x=x0+(x1-x0)*i/m,u=s>0?i/m:1-i/m,t=Math.max(-1,Math.min(1,x/(p.L-.15))),vt=1-1/p.f,g=botG(p,t);[[y1,w1],[y0,w0]].forEach(([y,w])=>{const q=botS(p,t,vt-y/g,.026);P.push(q[0],q[1],q[2]*s);U.push(u0+(u1-u0)*u,1-w*q1);});if(i<m){const a=b+i*2;I.push(a,a+2,a+1,a+1,a+2,a+3);}}},a=(num-1)%8,b=Math.floor((num-1)/8),k=p.L/4.572;
 [1,-1].forEach(s=>[1,-1].forEach(e=>{const xc=e*(p.L-.42*k),R=e*s>0?0:1,li=((s===fora?0:2)+R)*96;/* y: distância abaixo do verdugo, em metros */
  lam(xc-.16,xc+.16,.030,.070,s,0,.75,li+2,li+94);const ux=e*s,f0=779/1024,f1=1020/1024,fx=xc-.02;/* haste sempre a vante */s>0?lam(fx-.13,fx+.09,.085,.30,s,f1,f0,4,252):lam(fx-.13,fx+.09,.085,.30,s,f0,f1,4,252);
  const xn=e*(p.L-.225*k);lam(xn-.028,xn+.028,.018,.088,s,a/8+.004,(a+1)/8-.004,704+b*160+4,704+b*160+156);if(s!==fora&&e>0)lam(xc-.095,xc+.095,.36,.55,s,p.cap*.25+.001,p.cap*.25+.249,385,639);}));
 const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(P,3));g.setAttribute('uv',new T.Float32BufferAttribute(U,2));g.setIndex(I);g.computeVertexNormals();g.computeBoundingSphere();return g;}
/* meio calço do lado de dentro (si), pintado de branco: prancha de base, onde a quilha assenta, e peça de cima articulada, que acompanha o fundo e termina num bico. vao: da quilha ao convés.
   Cinta: garra na borda, corrente clara e, junto ao convés, esticador escuro no olhal */
function botCalco(p,si,vao){const M=botMonte(),C=BOT.C,b=-vao,poe=(S,w,x)=>{const s=new T.Shape();S.forEach((q,i)=>i?s.lineTo(q[0],q[1]):s.moveTo(q[0],q[1]));const g=new T.ExtrudeGeometry(s,{depth:w,bevelEnabled:true,bevelThickness:.006,bevelSize:.006,bevelSegments:1,steps:1});g.applyMatrix4(new T.Matrix4().set(0,0,1,x-w/2, 0,1,0,0, si,0,0,0, 0,0,0,1));g.computeVertexNormals();return g;};
 [-2.40,2.40].forEach(x=>{const t=x/(p.L-.16),E=[];for(let i=2;i<=40;i++){const q=botS(p,t,i/40*.62,.026);if(q[2]>.05)E.push([q[2],q[1]-.004]);}let j=E.findIndex((q,i)=>i>3&&(q[1]-E[i-1][1])>1.15*(q[0]-E[i-1][0]));if(j<0)j=E.length-1;const F=E.slice(0,j+1),f=F[j],zi=f[0]+.13;
  M.g(poe([[-.16,b],[zi+.12,b],[zi+.12,b+vao*.55],[zi+.06,-.008],[-.12,-.008],[-.16,b+vao*.55]],.16,x),C.cl,0);
  /* bico arredondado e costas em S, como na fotografia */
  M.g(poe([[.05,.004],...F,[f[0]+.022,f[1]+.030],[f[0]+.055,f[1]+.036],[f[0]+.085,f[1]+.012],[f[0]+.090,f[1]-.035],[f[0]+.062,f[1]-.10],[f[0]+.050,f[1]*.52],[f[0]+.070,f[1]*.28],[zi,.004]],.12,x),C.cl,0);
  [-.040,.040].forEach(d=>{M.caixa(x+d,-.004,si*(zi+.012),.034,.10,.012,C.fe,0);});{const g=new T.CylinderGeometry(.013,.013,.13,8);g.rotateZ(PI/2);g.translate(x,0,si*(zi+.022));M.g(g,C.fe,0);}
  const xg=Math.sign(x)*3.20,tg=xg/(p.L-.16),q=botS(p,tg,1),zb=q[2],y=q[1];M.tubo([[xg,y-.02,si*(zb-.075)],[xg,y+.060,si*(zb-.05)],[xg,y+.066,si*(zb+.02)],[xg,y+.03,si*(zb+.066)],[xg,y-.05,si*(zb+.076)]],.012,C.co2,0,6,14);
  const A=[xg,y-.03,zb+.076],B=[xg,b+.05,zb+.31],d=[0,B[1]-A[1],si*(B[2]-A[2])],l=Math.hypot(...d),u=d.map(k=>k/l),em=k=>[xg,A[1]+u[1]*k,si*A[2]+u[2]*k],ps=.050,esc=l-.40;let i=0;for(let k=.04;k<esc-.01;k+=ps,i++)M.elo(em(k),u,1.5,.0215,.0070,i&1,C.co2);
  M.elo(em(esc+.02),u,1.5,.026,.009,0,C.pt);[-1,1].forEach(s=>{const c=em(esc+.13);M.caixa(c[0]+s*.026,c[1],c[2],.012,.17,.022,C.pt,0,Math.atan2(-u[2],-u[1]));});[.05,.21].forEach(k=>{const c=em(esc+k);M.caixa(c[0],c[1],c[2],.066,.024,.034,C.pt,0,Math.atan2(-u[2],-u[1]));});M.tubo([em(esc+.05),em(esc+.30)],.011,C.pt,0,6,2);M.elo(em(esc+.335),u,1.35,.032,.011,1,C.pt);
  M.caixa(xg,b+.006,si*(zb+.315),.12,.014,.12,C.pt,0);M.elo([xg,b+.036,si*(zb+.312)],[0,1,0],1,.028,.010,0,C.pt);});return M.junta();}
/* botes de emergência: dois cabos cruzados em X, do olhal da cabeça de cada turco até olhais no costado, logo abaixo das janelas do convés A, com gato de segurança pouco acima da borda; um terceiro,
   no meio, desce de um grampo na borda; defensa de madeira sob o corrimão da amurada. Coordenadas do navio. hd: cabeças; zc(x,y): costado */
function botCordas(B,p,hd,zc){const M=botMonte(),C=BOT.C,s=B.s,v=new T.Vector3(),bo=(x,vv,e)=>{const q=botS(p,x/(p.L-.16),vv,e);v.set(q[0],q[1],q[2]*s).applyMatrix4(B.Mt);return[v.x,v.y,v.z];},cx=B.c.x,ye=26.95,olho=x=>{const z=s*zc(x,ye);M.caixa(x,ye,z+s*.012,.13,.11,.024,C.fe,0);M.elo([x,ye+.02,z+s*.045],[0,1,0],1.1,.032,.010,1,C.fe);return[x,ye+.05,z+s*.05];};
 hd.forEach(h=>{const e=h.e,a=[h.x-e*.03,h.y-.16,h.z],g=bo(e*1.83,1,.045),K=[a,[a[0]+(g[0]-a[0])*.5,a[1]+(g[1]-a[1])*.5,a[2]+(g[2]-a[2])*.5],g,bo(e*1.52,.80,.036),bo(e*1.22,.62,.036),bo(e*.90,.46,.036),olho(cx-e*2.70)];
  /* cada cabo passa um pouco por fora do outro no cruzamento */const f=K[5],o=K[6];K.splice(6,0,[f[0]+(o[0]-f[0])*.3,f[1]+(o[1]-f[1])*.3,f[2]+(o[2]-f[2])*.3+s*(e>0?.035:0)]);for(let i=0;i<K.length-1;i++)M.g(new T.TubeGeometry(new T.LineCurve3(new T.Vector3(...K[i]),new T.Vector3(...K[i+1])),1,.0145,6,false),C.cn,0);
  const d=[g[0]-a[0],g[1]-a[1],g[2]-a[2]],l=Math.hypot(...d),u=d.map(k=>k/l),em=k=>g.map((q,i)=>q-u[i]*k);M.elo(em(.36),u,1.4,.034,.010,0,C.fe);M.tubo([em(.33),em(.27),em(.20)],.015,C.fe,0,6,3);M.elo(em(.16),u,1.4,.030,.010,1,C.fe);});
 const g=bo(0,1,.040),K=[g,bo(0,.80,.034),bo(0,.62,.034),bo(0,.47,.034),olho(cx)];for(let i=0;i<4;i++)M.g(new T.TubeGeometry(new T.LineCurve3(new T.Vector3(...K[i]),new T.Vector3(...K[i+1])),1,.0145,6,false),C.cn,0);const t=bo(0,1,-.02);M.tubo([[t[0],t[1]-.06,t[2]-s*.02],[t[0],t[1]+.035,t[2]-s*.02],[g[0],g[1]+.035,g[2]],[g[0],g[1]-.08,g[2]]],.014,C.fe,0,6,10);
 const w=botS(p,0,1)[2];v.set(0,p.K+p.D,-w*s).applyMatrix4(B.Mt);M.caixa(cx,v.y-.03,s*(Math.abs(v.z)-.035-.028),3.4,.13,.05,C.ca,.8);return M.junta();}

(function(){if(!GL||!BTS||/rawboats/.test(location.search))return;try{const t0=performance.now();root.updateMatrixWorld(true);const Ri=new T.Matrix4().copy(root.matrixWorld).invert(),mt=botMat(),mp=new T.MeshStandardMaterial({map:botTx(),alphaTest:.45,roughness:.5,metalness:0,side:DS,clippingPlanes:CLIP,polygonOffset:true,polygonOffsetFactor:-1,polygonOffsetUnits:-1}),bg0=BTS.L[0].p0,GE={},ge=(k,f)=>GE[k]||(GE[k]=f());mp.name='bote_placas';
 const poe=(g,ref,par,m,nome,Mt,longe,lin)=>{const o=new T.Mesh(g,m);o.name=nome;o.userData=Object.assign({},ref,{edge:null,real:m,noEdge:true});delete o.userData.suave;if(longe)o.userData.longe=longe;new T.Matrix4().copy(par.matrixWorld).invert().multiply(root.matrixWorld).multiply(Mt).decompose(o.position,o.quaternion,o.scale);o.castShadow=o.receiveShadow=true;par.add(o);o.updateMatrixWorld(true);meshes.push(o);const id=o.userData.pid;if(id&&byPart[id])byPart[id].push(o);
  if(lin){const ln=new T.LineSegments(lin,new T.LineBasicMaterial({color:0xe6f2ff,transparent:true,opacity:.9}));ln.userData={bpOnly:true,flt:1,it:ref.it,rc:0x9bd8ff};ln.visible=false;o.add(ln);lineObjs.push(ln);}return o;};
 const linhas=p=>{const P=[],Ts=botT(10);[1,-1].forEach(s=>{for(let k=0;k<=p.f;k+=2)for(let i=0;i<Ts.length-1;i++){const v=k?k/p.f:.004,a=botS(p,Ts[i],v,.02),b=botS(p,Ts[i+1],v,.02);P.push(a[0],a[1],a[2]*s,b[0],b[1],b[2]*s);}});const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(P,3));return g;};
 /* tira os calços brancos do modelo antigo; guarda a altura do convés sob cada bote */
 const velhos=bg0.children.filter(o=>(o.isMesh||o.isLineSegments)&&o.geometry&&o.geometry.attributes.position),deck={};
 BTS.L.forEach((B,i)=>{if(!B||i>13)return;const s=B.s,fx=new T.Group();velhos.forEach(m=>{const o=takeComps(m,c=>{const b=c.b,z0=Math.min(Math.abs(b.min.z),Math.abs(b.max.z)),z1=Math.max(Math.abs(b.min.z),Math.abs(b.max.z));if(!(Math.sign(b.min.z)===s&&z0>11.55&&z1<13.8&&b.min.x>B.c.x-3.3&&b.max.x<B.c.x+3.3&&b.max.y<B.c.y))return false;if(m.isMesh)deck[i]=Math.min(deck[i]===undefined?99:deck[i],b.min.y);return true;},fx);if(o)popTira(o);});});
 /* sapatas brancas dos calços antigos, que estavam na malha da superestrutura e no mesmo plano do tabuado: as duas superfícies disputavam a tela e piscavam */
 {const fx=new T.Group(),sup=root.getObjectByName('G_super'),L=[];if(sup)sup.traverse(m=>{if(m.isMesh&&m.geometry&&/^(material$|edge_color)/.test((m.userData.real||m.material).name))L.push(m);});BOT.sap=0;
  /* restos dos botes de emergência antigos na mesma malha: ficavam escondidos dentro do casco anterior, mais gordo */
  BOT.cut=0;if(sup)sup.traverse(m=>{if(!m.isMesh||!m.geometry||!/^(material$|edge_color|Wood_Cherry|Color_002)/.test((m.userData.real||m.material).name))return;const o=takeComps(m,c=>{const b=c.b,x=(b.min.x+b.max.x)/2,z=(b.min.z+b.max.z)/2,y=(b.min.y+b.max.y)/2,ok=[14,15].some(i=>{const B=BTS.L[i];return B&&Math.sign(z)===B.s&&Math.abs(x-B.c.x)<4.1&&Math.abs(z-B.c.z)<1.0&&b.min.y>30.38&&y<31.9&&b.max.x-b.min.x<9&&b.max.z-b.min.z<2.4;});if(ok)BOT.cut++;return ok;},fx);if(o)popTira(o);});
 L.forEach(m=>{const o=takeComps(m,c=>{const b=c.b,z0=Math.min(Math.abs(b.min.z),Math.abs(b.max.z)),z1=Math.max(Math.abs(b.min.z),Math.abs(b.max.z));if(b.min.z*b.max.z<0||z0<11.6||z1>13.7||z1-z0<1.5||b.max.y-b.min.y>.25||b.max.x-b.min.x>1.2)return false;const x=(b.min.x+b.max.x)/2,ok=BTS.L.some((B,i)=>B&&i<14&&B.s===Math.sign(b.min.z)&&Math.abs(Math.abs(x-B.c.x)-2.43)<.25&&b.max.y<B.c.y);if(ok)BOT.sap++;return ok;},fx);if(o)popTira(o);});}
 BTS.L.forEach((B,i)=>{if(!B||i>15)return;const cut=i>13,p=cut?BOT.P25:BOT.P30,k=cut?'e':'b',num=cut?(i===14?2:1):(i%2?i+2:i+4),old=[];let ref=null;B.n.traverse(o=>{if((o.isMesh||o.isLineSegments)&&o.geometry)old.push(o);});old.forEach(o=>{if(o.isMesh&&o.userData.pid&&!ref)ref=o.userData;});if(!ref)return;
  /* assento: fundo do casco antigo e inclinação do convés naquele ponto */
  let y0=99,A=[0,-1],Z=[0,-1],zl=99,zh=-99;old.forEach(o=>{if(!o.isMesh||(o.userData.real||o.material).name!=='material'||o.geometry.attributes.position.count<300)return;const a=rootPos(o),ix=o.geometry.index;const c=ix?ix.count:a.length/3;for(let q=0;q<c;q++){const j=(ix?ix.getX(q):q)*3,x=a[j]-B.c.x,y=a[j+1];if(Math.abs(x)<1.2)y0=Math.min(y0,y);if(x<-3.2&&y>A[1])A=[x,y];if(x>3.2&&y>Z[1])Z=[x,y];zl=Math.min(zl,a[j+2]);zh=Math.max(zh,a[j+2]);}});
  if(y0>90)return;const inc=(A[1]>0&&Z[1]>0)?Math.atan2(Z[1]-A[1],Z[0]-A[0]):0,zc=(zl+zh)/2,Mt=new T.Matrix4().makeTranslation(B.c.x,y0,zc).multiply(new T.Matrix4().makeRotationZ(Math.abs(inc)<.05?inc:0)),si=-B.s;
  old.forEach(popTira);const n=B.n;B.Mt=Mt;
  poe(ge(k+'casco',()=>botCasco(p)),ref,n,mt,'BOTE_casco',Mt,0,ge(k+'lin',()=>linhas(p)));poe(ge(k+'cabo',()=>botCabo(p)),ref,n,mt,'BOTE_cabo',Mt,SHD.mob?60:95);poe(botPlaca(p,num,B.s),ref,n,mp,'BOTE_placa',Mt,45);
  const den=poe(ge(k+'dentro',()=>botDentro(p)),ref,n,mt,'BOTE_dentro',Mt,cut?150:0);
  if(cut){B.wood=null;B.cov=[];B.ref=ref;/* as cintas são postas em m6zb_turcos, que acha as cabeças dos turcos */}
  else{B.wood=den;den.visible=false;const mc=botMat({transparent:true,roughness:.92});mc.name='bote_capa';B.cov=[poe(ge('capa',()=>botCapa(p)),ref,n,mc,'BOTE_capa',Mt,0)];B.pea=poe(botCalco(p,si,Math.max(.10,Math.min(.4,y0-(deck[i]===undefined?y0-.18:deck[i])))),ref,bg0,mt,'BOTE_calco',Mt,SHD.mob?55:85);}
  BOT.L.push(i);});
 /* os quatro desmontáveis são refeitos em m6zb_turcos */
 BOT.ms=Math.round(performance.now()-t0);CMD.botes=BOT;}catch(e){console.warn('botes',e);}})();
