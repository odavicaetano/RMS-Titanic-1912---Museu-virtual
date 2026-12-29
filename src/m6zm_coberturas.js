/* ===== COBERTURAS EXTERNAS, DA PROA À POPA =====
   No modelo, toda cobertura fora do passeio do convés A era uma chapa única, lisa e cinza-escura, sobre pilares quadrados. Aqui cada uma recebe a estrutura da função dela. É chamada por m6zk_passeio.js,
   que empresta as ferramentas de desenho (K).
   Documentado: vaus em todas as cavernas, do convés dos Botes para baixo (The Shipbuilder / GG Archives, "Structure"); planos de Bob Read da face de baixo do convés A (vaus das cavernas 72 a 80 a vante e 74 a 88 a ré,
   longarina junto à escada, cano de água, e os vaus junto ao mastro de ré, cavernas 92 a 94) e da face de baixo do convés dos Botes (sob a ponte, vaus transversais ligados por longarinas curtas até a borda curva e a
   caixa de chapa das correntes dos telégrafos; a ré, vaus corridos, duas longarinas e quatro pés-direitos); artigo de Bob Read sobre os pés-direitos sob o tombadilho: duas longarinas e quatro pés-direitos logo a ré
   das escadas, no plano de ferro 400-1, comum aos dois navios; montantes de cantoneira do convés A ao dos Botes, na frente; ponte de atracação descrita como leve no relatório britânico de 1912.
   Reconstrução: medidas das seções, esquadros, espaçamento nas pontas, estrutura da ponte de atracação, vaus revestidos dos passeios particulares e do Café Parisien, vaus sob o castelo.
   AF frente do convés A | BF passeio de vante do convés B | FC recanto do castelo | AA ré do convés A | MA mastro de ré | PO sob o tombadilho | DK ponte de atracação | PV passeios particulares | CF Café Parisien */
const COB={tira:[]};
/* borda curva da cobertura sob a ponte: |z| -> x */
const COB_AF=[[0,76.88],[4.7,76.88],[5,76.78],[5.5,76.62],[6,76.42],[6.5,76.16],[7,75.87],[7.5,75.57],[8,75.27],[8.5,74.98],[9,74.72],[9.5,74.5],[10,74.33],[10.5,74.2],[11,74.1],[11.6,74.02]];
/* pilares quadrados do modelo que saem: [x, z, y baixo, y alto] */
[0,3.1,-3.1].forEach(z=>COB.tira.push([76.85,z,27.6,29.35]));[1,-1].forEach(s=>{[[71.8,13.35],[73.9,13.21],[76.6,13.05]].forEach(q=>COB.tira.push([q[0],q[1]*s,23.7,26.4]));[9.27,3.1].forEach(z=>COB.tira.push([-70.78,z*s,25.6,28.5]));});
function cobProa(K){const {cx,tb,qd,BR,BV,CB,CV,E,X0}=K,g=n=>X0-n*E;
 /* vau de través (corre em z) e longarina (corre em x): alma com aba embaixo */
 const vz=(x,z0,z1,y,h)=>{cx(x-.006,x+.006,y-h,y+.02,z0,z1,BV,1);cx(x-.006,x+.055,y-h-.012,y-h+.003,z0,z1,BV);},vx=(x0,x1,z,y,h)=>{cx(x0,x1,y-h,y+.02,z-.006,z+.006,BV,1);cx(x0,x1,y-h-.012,y-h+.003,z-.03,z+.03,BV);};
 /* esquadro curvo no plano x (d=±1) ou z */const esq=(x,y,z,ex,d,r)=>{const n=7,A=[];for(let j=0;j<=n;j++){const t=j/n*PI/2,h=r-r*Math.sin(t),v=r-r*Math.cos(t);A.push(ex==='x'?[x+d*h,y-v,z]:[x,y-v,z+d*h]);}const o=[x,y,z];for(let j=0;j<n;j++){qd(A[j],A[j+1],o,o,BR);const a=A[j],b=A[j+1],w=.022;ex==='x'?qd([a[0],a[1],z-w],[b[0],b[1],z-w],[b[0],b[1],z+w],[a[0],a[1],z+w],BR):qd([x-w,a[1],a[2]],[x-w,b[1],b[2]],[x+w,b[1],b[2]],[x+w,a[1],a[2]],BR);}};
 /* montante de cantoneira: duas abas, sapata e chapa de topo */const mont=(x,z,y0,y1,dx,dz)=>{const l=.085,t=.012;cx(x,x+dx*t,y0,y1,z,z+dz*l,BR);cx(x,x+dx*l,y0,y1,z,z+dz*t,BR);cx(x-dx*.045,x+dx*.125,y0,y0+.018,z-dz*.045,z+dz*.125,BR);};
 K.esq=esq;K.vz=vz;K.vx=vx;
 /* AF: sob a ponte de comando */{const y=29.257,h=.15;
  [1,-1].forEach(s=>{vz(g(-1),s*10.47,s*14.04,y,h);vz(g(-2),s*9.32,s*14.04,y,h);/* longarinas curtas até a borda */[[7.45,73.92,75.55],[5.8,74.9,76.47],[4.1,73.92,76.84],[3.1,73.92,76.84]].forEach(q=>vx(q[1],q[2],s*q[0],y,h));});
  vx(74.9,76.84,0,y,h);vz(74.9,-8.6,8.6,y,h);vz(75.9,-4.1,4.1,y,h);
  /* cantoneira que acompanha a borda curva */[1,-1].forEach(s=>{for(let i=0;i<COB_AF.length-1;i++){const a=COB_AF[i],b=COB_AF[i+1],e=.045,w=.06,p=(q,o,yy)=>[q[1]-e-o,yy,s*q[0]];qd(p(a,0,y-.10),p(b,0,y-.10),p(b,0,y+.01),p(a,0,y+.01),BR);qd(p(a,0,y-.10),p(b,0,y-.10),p(b,w,y-.10),p(a,w,y-.10),BR);}});
  /* caixa de chapa das correntes dos telégrafos, com tirantes */const c0=y-h-.165;cx(75.82,76.16,c0,c0+.13,-2.7,2.7,CB);[[2.7,3.45],[-3.45,-2.7]].forEach(q=>cx(75.9,76.08,c0+.02,c0+.12,q[0],q[1],CB));cx(73.92,75.82,c0+.03,c0+.11,-.055,.055,CB);[-2.2,-.75,.75,2.2].forEach(z=>{cx(75.80,76.18,c0-.006,c0+.136,z-.02,z+.02,BR);cx(75.80,75.812,c0+.13,y,z-.02,z+.02,BR);});
  /* montantes de cantoneira sobre a borda */[0,3.1,-3.1].forEach(z=>{mont(76.86,z-.006,27.715,y-h,-1,1);esq(76.80,y-h,z,'x',-1,.34);});
  /* esquadros nos pilares laterais do costado */[1,-1].forEach(s=>[71.8,73.9].forEach((x,i)=>esq(g(i?-2:0),y-h,s*14.02,'z',-s,.30)));}
 /* BF: passeio de vante do convés B */{const y=26.252,h=.13,bz=x=>14.32-Math.max(0,x-71.45)*.0585,pz=x=>13.36-(x-71.8)*.0625;
  [1,-1].forEach(s=>{for(let n=3;n>=-5;n--){const x=g(n),es=x>70.9&&x<73.1;vz(x,s*(es?10.36:9.21),s*bz(x),y,h);}
   vx(g(2),g(-2),s*10.335,y,h+.03);/* longarina ao longo da escada */cx(70.88,73.08,y-.01,y+.02,s*10.30,s*10.325,BR);
   /* montantes no lugar dos pilares quadrados, cada um sob um vau */[0,-2,-5].forEach(n=>{const x=g(n),z=pz(x);mont(x-.006,s*z,23.915+(x-73)*.0165,y-h,1,-s);esq(x,y-h,s*(z-.0),'z',-s,.32);esq(x,y-h,s*(z+.02),'z',s,.22);});
   /* amurada por dentro: o painel do modelo tinha faces quebradas (triângulo solto e pé de pilar pendurado); chapa contínua com tampa */{const zi=x=>13.185-Math.max(0,x-71.5)*.0595,L=[68.42,71.5,74.2,76.98],yb=x=>23.83+Math.max(0,x-71)*.018,yt=24.945;for(let i=0;i<3;i++){const a=L[i],b=L[i+1],p=(x,yy,o)=>[x,yy,s*(zi(x)+o)],q=[p(a,yb(a),0),p(a,yt,0),p(b,yt,0),p(b,yb(b),0)],w=[p(a,yt,0),p(a,yt,.32),p(b,yt,.32),p(b,yt,0)];s>0?(qd(q[0],q[1],q[2],q[3],BR),qd(w[0],w[1],w[2],w[3],BR)):(qd(q[3],q[2],q[1],q[0],BR),qd(w[3],w[2],w[1],w[0],BR));}
    const e=L[3],z0=s*zi(e),z1=s*(zi(e)+.32);qd([e,yb(e),z0],[e,yt,z0],[e,yt,z1],[e,yb(e),z1],BR);}
   /* cantoneira da borda */cx(68.45,71.45,y-.10,y+.02,s*14.25,s*14.262,BR);qd([71.45,y-.10,s*14.262],[76.88,y-.10,s*13.94],[76.88,y+.01,s*13.94],[71.45,y+.01,s*14.262],BR);cx(76.80,76.812,y-.10,y+.01,s*9.21,s*13.94,BR);
   /* cano de água, das cavernas 72 a 75 */{const z=s*12.75,r=.04,yy=y-h-.015-r;tb([[68.5,yy,z],[71.55,yy,z],[71.62,yy+.02,z],[71.65,yy+.07,z],[71.65,y,z]],r,10,CB);[69.6,71].forEach(x=>tb([[x-.04,yy,z],[x-.04,yy,z],[x+.04,yy,z],[x+.04,yy,z]],[r,r+.013,r+.013,r],10,CB));}});}
 /* FC: recanto sob a quebra do castelo; cavernas mais juntas na proa (24 pol.) */{const y=24.158,h=.12;vz(96.86,-4.6,4.6,y+.006,h);[97.47,98.08,98.69].forEach(x=>[1,-1].forEach(s=>vz(x,s*2.51,s*4.6,y,h)));cx(96.17,96.182,y-.09,y+.02,-4.62,4.62,BR);}
 /* PV: passeios particulares das suítes: vaus revestidos, a cada duas cavernas, e sanca */[1,-1].forEach(s=>{const y=x=>25.475+(x-19)*.01155,zi=x=>x<33.2?9.76:8.36;for(let x=19.4;x<43.2;x+=E*2){const a=y(x);cx(x-.085,x+.085,a-.10,a+.05,s*(zi(x)-.02),s*13.47,CV,1);cx(x-.105,x+.105,a-.018,a+.05,s*(zi(x)-.02),s*13.47,CV,1);}
  [[18.42,33.2,9.76],[33.24,43.53,8.36]].forEach(q=>{const n=4;for(let i=0;i<n;i++){const a=q[0]+(q[1]-q[0])*i/n,b=q[0]+(q[1]-q[0])*(i+1)/n,m=y((a+b)/2);cx(a,b,m-.075,m+.05,s*q[2],s*(q[2]+.06),CV,1);}});});}
function cobPopa(K){const {cx,tb,qd,BR,CB,CV,E,X0,vz,vx,esq}=K,g=n=>X0-n*E;
 /* pé-direito redondo com sapata e capitel, como os do passeio */const pd=(x,z,y0,y1)=>tb([[x,y0,z],[x,y0+.018,z],[x,y0+.022,z],[x,y0+.05,z],[x,y1-.05,z],[x,y1-.02,z],[x,y1-.018,z],[x,y1,z]],[.105,.105,.06,.045,.045,.06,.10,.10],14,BR);
 /* CF: Café Parisien, vaus revestidos */{const y=x=>25.175+(-40-x)*.0064;for(let x=-36;x>-59;x-=E*2){const a=y(x),zi=Math.abs(x+53.4)<2.4?9.4-Math.pow((x+53.4)/2.4,2)*1.05:8.32;cx(x-.08,x+.08,a-.09,a+.05,zi-.12,13.5-(-35-x)*.0095,CV,1);}}
 /* AA: fim do convés A, sob o convés dos Botes */{const y=28.385,h=.145;for(let n=152;n<=156;n++){const x=g(n);if(x>-69.12){vz(x,-9.5,-4.24,y,h);vz(x,4.46,9.5,y,h);}else vz(x,-9.5,9.5,y,h);}[3.1,-3.1].forEach(z=>vx(g(156),-69.12,z,y,h));vx(g(156),-66.77,9.42,y,h);vx(g(156),-66.77,-9.42,y,h);
  [9.27,3.1,-3.1,-9.27].forEach(z=>pd(g(156)-.0,z,25.775,y-h));}
 /* MA: vaus junto ao mastro de ré */{const y=25.415,h=.12;[162,163].forEach(n=>vz(g(n),-4.44,4.44,y,h));cx(-77.84,-77.828,y-.11,y+.02,-4.44,4.44,BR);}
 /* PO: sob a borda do tombadilho, a ré das escadas; terceira classe, serviço: mais simples e baixo */{const y=23.283,h=.12;[1,-1].forEach(s=>{[-98.62,-99.31,-99.99,-100.68].forEach(x=>vz(x,s*4.78,s*9.76,y,h));vx(-101.2,-98.43,s*6.92,y,.20);[-98.72,-100.8].forEach(x=>{pd(x,s*6.92,20.905,y-.21);if(typeof NAV!=='undefined')NAV.blk.push([x-.08,x+.08,s*6.92-.08,s*6.92+.08,20.9]);});cx(-98.44,-98.428,y-.09,y+.02,s*4.78,s*9.76,BR);});}
 /* DK: ponte de atracação: duas longarinas de borda e travessas leves */{const y=26.379,h=.085;[-118.43,-119.86].forEach(x=>{cx(x-.005,x+.005,y-.11,y+.01,-10.12,10.12,BR,1);cx(x<-119?x:x-.05,x<-119?x+.05:x,y-.118,y-.106,-10.12,10.12,BR);});for(let z=-9.88;z<10;z+=.76)vx(-119.86,-118.43,z,y,h);[-2.12,-.75,.75,2.12].forEach(z=>vx(-118.43,-117.1,z,y,h));cx(-117.1,-117.09,y-.10,y+.01,-2.2,2.2,BR,1);}}
