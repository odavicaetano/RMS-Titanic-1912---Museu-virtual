/* ================= ENTRADA DA 1ª CLASSE NO CONVÉS C, COMISSÁRIO E INFORMAÇÕES =================
   Relatório britânico de 1912: no convés C, na entrada de vante da 1ª classe, ficavam o escritório do comissário e o de informações, onde se recebiam os telegramas para o Marconi.
   Fontes secundárias: lado de boreste da escadaria; duas salas ligadas entre si, a de informações com o balcão e o equipamento de mensagens; tubo pneumático até a sala Marconi;
   cofre do navio na sala do comissário. Não se conhece fotografia destas salas no Titanic: balcão, porta, medidas e móveis são reconstrução.
   A escadaria repete neste andar o desenho das outras: lance central que sobe para vante, dois laterais que voltam para a ré, e a descida ao convés D ao lado.
   x aponta para a proa e z para boreste. */
const COM={H:2.9,xf:-2.975,xl:1.525,xe:3.525,zw:4.34,X:5.725,Z:6.4,zo:10,xp:.45,/* balcão e porta */b0:-4,b1:-1.55,d0:-.85,d1:.05};
Object.assign(DLBL,{entC:'Entrada da 1ª classe (convés C)'});
/* guarda da abertura do piso e a ponta de cima dos corrimãos do convés de baixo. Cada peça que atravessa o piso existe nas duas salas, no mesmo lugar: por isso não há emenda à vista. h = meia altura do lance de baixo */
/* espessura do piso em volta da abertura, y = altura do piso; igual vista de cima e de baixo */
function geBorda(L,x0,q,y,e){e=e||.19;const {s0,s1,dc,d2,zm}=GE,X=d=>x0+q*d,p=(a,b,h,z)=>L.push([fnB(Math.abs(b-a),e,h),SCK,(X(a)+X(b))/2,y-.005-e/2,z]);p(dc-.1,dc,s0*2,0);p(d2,d2+.1,s1*2+.2,0);[-1,1].forEach(k=>{p(-.1,0,s1-s0+.2,k*zm);p(0,d2,.1,k*(s1+.05));p(0,dc,.1,k*(s0-.05));});}
function geGuarda(g,oak,x0,q,h,par){{const L=[];geBorda(L,x0,q,0,par?.02:0);rfAdd(g,L,crM().ok);}const X=d=>x0+q*d,S=[];[-1,1].forEach(k=>{const a=k*(GE.s0+.04),b=k*(GE.s1-.04);S.push([X(GE.d1),-h,a,x0,0,a],[x0,0,a,X(GE.dc),0,a],[x0,0,b,X(GE.d2-.12),0,b]);if(par)rod(V(X(GE.d1),-h+.9,k*4.29),V(x0,.9,k*4.29),.03,.03,oak,g,6);else S.push([X(GE.d1),-h,b,x0,0,b]);});balustrade(S,g,oak,[]);}
/* a escada desta entrada, igual nos conveses B e C e na mesma planta da do convés A (GE, em m3_sets.js): lance central que sobe para vante até o patamar e dois laterais que voltam para a ré.
   A abertura do forro mostra o andar de cima; a do piso, o de baixo */
function entEsc(g,s,L,oak,cima,baixo){const {H,xf,xl,xe,zw}=COM,{n,c,s0,s1,dc,zm}=GE,ym=H/2,xc=xf+dc,w=s1-s0,o={c:SCK,r:SCD,str:SCD,so:SCP,nose:0xb8924a};
 crFlight(L,xf,0,xc,ym*4/n,0,c*2,4,Object.assign({solid:1},o));crFlight(L,xc,ym*4/n,xl,ym,0,c*2,n-4,o);[-1,1].forEach(q=>crFlight(L,xl,ym,xf,H,q*zm,w,n,o));
 L.push([fnB(xe-xl,.08,s1*2),SCK,(xl+xe)/2,ym-.04,0],[fnB(xe-xl,.13,s1*2),SCD,(xl+xe)/2,ym-.145,0]);
 /* parede de vante do patamar; do outro lado, o espaço dos elevadores */
 crWall(g,oakT,xe,-zw,xe,zw,0,H,[-1,0]);crSide(g,L,oakT,SCK,xe+.1,-zw,xe+.1,zw,0,H-.14,[1,0]);[-1,1].forEach(q=>L.push([fnB(.12,H-.01,.04),SCK,xe+.05,(H-.01)/2,q*zw]));L.push([fnB(.05,1.2,2.6),SCK,xe-.02,ym+.76,0],[fnB(.03,1,2.36),SCP,xe-.05,ym+.76,0]);
 /* borda do piso de cima em volta da abertura */
 geBorda(L,xf,1,H);
 {const S=[];[-1,1].forEach(q=>{const e=q*(c-.06),a=q*(s0+.04),b=q*(s1-.04);S.push([xf,0,e,xl,ym,e],[xl,ym,e,xl,ym,a],[xl,ym,a,xf,H,a],[xl,ym,b,xf,H,b],[xl,ym,b,xe-.12,ym,b]);});balustrade(S,g,oak,[]);}
 geGuarda(g,oak,xf,1,baixo==='recepcao'?1.548:ym,baixo==='recepcao');
 [-1,1].forEach(q=>{s.doors.push({p:[xf,0,q*zm],n:[-1,0],t:baixo});s.doors.push({p:[xf,H,q*zm],n:[1,0],t:cima});});}
/* piso ou forro do saguão, com a abertura da escada */
function entChao(g,y,t,u){const {xf,xe,X,Z}=COM,{s0,s1,dc}=GE;crFlat(g,-X,xf,-Z,Z,y,t,u);[-1,1].forEach(q=>crFlat(g,xf,X,q>0?s1:-Z,q>0?Z:-s1,y,t,u));crFlat(g,xf,xf+dc,-s0,s0,y,t,u);crFlat(g,xe,X,-s1,s1,y,t,u);}
/* os três elevadores, a vante da escada, no lugar do poço */
function entElev(g,s){const {X}=COM,q=G(),t={doors:[]};q.position.set(X,0,0);q.rotation.y=PI;g.add(q);[-2.4,0,2.4].forEach(z=>{rcLiftGate(q,t,0,z);s.doors.push({p:[X,0,-z],n:[-1,0],t:'lift'});});q.traverse(o=>{if(o.isMesh&&o.material===km(0xe9e4d6))o.material=km(0x5a3317);});}
SETS.entC={n:'Entrada da 1ª classe e comissário (convés C)',ph:'Olympic Titanic C deck entrance purser office',c:[0,1.4,2],r:13,spawn:[-3.9,0,-1.6,-PI/2-.5],surf:[],build(g){const {H,X,Z,zo,xp,b0,b1,d0,d1}=COM,s=SETS.entC,L=[],ch=H-.14,cm=crM().ceil,oak=triMat(woodGrainT('#5c3414',1,1),.55,{roughness:.48,metalness:.04,color:0x94664a});s.doors=[];
 /* saguão */
 entChao(g,0,linoT,1);entChao(g,ch,cm,-1);
 crSide(g,L,oakT,SCK,-X,-Z,-X,Z,0,ch,[1,0],[[Z-4.6,.65],[Z+4.6,.65]]);crSide(g,L,oakT,SCK,-X,-Z,X,-Z,0,ch,[0,1]);crSide(g,L,oakT,SCK,X,-Z,X,Z,0,ch,[-1,0],[-2.4,0,2.4].map(z=>[z+Z,.52]));
 /* parede do escritório: balcão e porta; a mesma por dentro */
 const W_=(z,nz,tx,tc)=>{const sg=(a,b,y0,y1)=>crWall(g,tx,a,z,b,z,y0,y1-y0,[0,nz]);sg(-X,b0,0,ch);sg(b0,b1,0,1.02);sg(b0,b1,2.12,ch);sg(b1,d0,0,ch);sg(d0,d1,2.12,ch);sg(d1,X,0,ch);[[-X,d0],[d1,X]].forEach(p=>L.push([fnB(p[1]-p[0],.15,.022),tc,(p[0]+p[1])/2,.075,z+nz*.011]));[[-X,b0],[b1,d0],[d1,X]].forEach(p=>L.push([fnB(p[1]-p[0],.02,.034),tc,(p[0]+p[1])/2,.955,z+nz*.017]));L.push([fnB(X*2,.09,.04),tc,0,ch-.045,z+nz*.02]);};W_(Z,-1,oakT,SCK);W_(Z+.12,1,whiteT,CRW);
 [[b0,1.02,2.12],[b1,1.02,2.12],[d0,0,2.12],[d1,0,2.12]].forEach(p=>L.push([fnB(.04,p[2]-p[1],.2),SCD,p[0],(p[1]+p[2])/2,Z+.06]));[[b0,b1],[d0,d1]].forEach(p=>L.push([fnB(p[1]-p[0]+.04,.04,.2),SCD,(p[0]+p[1])/2,2.12,Z+.06]));
 [-1,1].forEach(f=>{const z=f<0?Z-.03:Z+.15,k=f<0?SCD:CRW;[b0-.05,b1+.05].forEach(x=>L.push([fnB(.1,1.2,.05),k,x,1.57,z]));[d0-.05,d1+.05].forEach(x=>L.push([fnB(.1,2.16,.05),k,x,1.08,z]));[[b0,b1],[d0,d1]].forEach(p=>L.push([fnB(p[1]-p[0]+.3,.12,.06),k,(p[0]+p[1])/2,2.2,z],[fnB(p[1]-p[0]+.38,.035,.1),k,(p[0]+p[1])/2,2.275,z]));});
 /* tampo do balcão, consolos e frente almofadada */
 L.push([fnB(b1-b0+.16,.045,.62),SCP,(b0+b1)/2,1.045,Z+.03],[fnB(b1-b0+.2,.02,.66),SCK,(b0+b1)/2,1.015,Z+.03]);[0,1,2].forEach(i=>{const w=(b1-b0)/3,x=b0+w*(i+.5);lgPanel(L,x,.55,Z-.012,PI,w-.14,.66,SCP);});[b0+.05,b1-.05].forEach(x=>L.push([fnPad(.07,.2,.2,.02),SCD,x,.9,Z-.1]));
 /* passagens: os dois corredores do convés C */
 [-1,1].forEach(q=>crPass(g,s,-X,0,q*4.6,1,0,'corrC',{fl:carpetP,L:11,c:SCK}));
 entElev(g,s);
 entEsc(g,s,L,oak,'entB','recepcao');
 /* ---- as duas salas ---- */
 const L2=[],wt=0xefe7d2;crFlat(g,-X,X,Z,zo,0.004,linoT,1);crFlat(g,-X,X,Z,zo,ch,cm,-1);crSide(g,L2,whiteT,CRW,-X,zo,X,zo,0,ch,[0,-1]);crSide(g,L2,whiteT,CRW,-X,Z+.12,-X,zo,0,ch,[1,0]);crSide(g,L2,whiteT,CRW,X,Z+.12,X,zo,0,ch,[-1,0]);
 [-1,1].forEach(q=>{const x=xp+q*.05;crWall(g,whiteT,x,Z+.12,x,7.9,0,ch,[q,0]);crWall(g,whiteT,x,8.8,x,zo,0,ch,[q,0]);crWall(g,whiteT,x,7.9,x,8.8,2.12,ch-2.12,[q,0]);[7.85,8.85].forEach(z=>L2.push([fnB(.04,2.16,.1),CRW,x+q*.02,1.08,z]));L2.push([fnB(.05,.12,1.2),CRW,x+q*.02,2.2,8.35]);});[7.9,8.8].forEach(z=>L2.push([fnB(.12,2.12,.03),CRW,xp,1.06,z]));L2.push([fnB(.12,.03,.9),CRW,xp,2.12,8.35]);
 /* porta do escritório, aberta para dentro contra a parede */
 {const D=[],x=d1+.5,z=Z+.18;D.push([fnB(.88,2.08,.04),SCK,0,0,0]);[[-.21,.62,.34,.62],[.21,.62,.34,.62],[-.21,-.16,.34,.72],[.21,-.16,.34,.72],[-.21,-.8,.34,.36],[.21,-.8,.34,.36]].forEach(p=>D.push([fnPad(p[2],p[3],.014,.006),SCP,p[0],p[1],.026]));D.push([fnC(.03,.034,.012,18),0xc09a50,.37,-.02,.028,PI/2],[new T.SphereGeometry(.027,14,10),0xc09a50,.37,-.02,.07],[fnC(.01,.01,.04,10),0xc09a50,.37,-.02,.045,PI/2]);const a=[];npAt(a,D,x,1.05,z+.03,.06);L2.push(...a);}
 {const Lm=[];comMov(g,Lm,s);rfAdd(g,Lm,fnMat());}rfAdd(g,L,crM().ok);rfAdd(g,L2,crM().wd);
 stTulip(g,[[-4.3,ch-.02,-4.2],[-4.3,ch-.02,0],[-4.3,ch-.02,4.6],[.6,ch-.02,-5.35],[.6,ch-.02,5.35],[4.6,ch-.02,0],[-2.4,ch-.02,8.3],[2.7,ch-.02,8.3]]);crLight(g,-4.3,ch-.6,0,.85,12);crLight(g,.6,ch-.6,-5.3,.4,8);crLight(g,.6,ch-.6,5.3,.4,8);crLight(g,-2.4,ch-.5,8.2,.75,8);crLight(g,2.7,ch-.5,8.2,.7,8);crLight(g,2.2,2.5,0,.6,9);crLight(g,4.6,ch-.6,0,.45,7);palm(g,-4.45,-5.95);sofa(g,-1.6,-5.95,0,0x2f5a3a,2.2);armch(g,.3,-5.85,-.15,0x2f5a3a);}};
/* móveis das duas salas */
function comMov(g,L,s){const {Z,zo,X,xp,b0,b1}=COM,md=0x5a2c18,mc=fnDark(md,1.3),br=0xc09a50,wt=0xefe7d2,pp=[0xefe7d2,0xe3d8bd,0xf4efe2],yb=1.068,M=[];
 /* no balcão: livro de registro aberto, penas, mata-borrão, campainha e formulários de mensagem */
 L.push([fnB(.52,.03,.36),0x5a1f22,-3.3,yb+.015,Z+.06],[fnPad(.24,.02,.33,.008),0xf6f0e0,-3.425,yb+.04,Z+.06],[fnPad(.24,.02,.33,.008),0xf6f0e0,-3.175,yb+.04,Z+.06]);for(let i=0;i<9;i++)[-1,1].forEach(q=>L.push([fnB(.18-.02*(i%3),.001,.004),0x4a4640,-3.3+q*.125,yb+.0505,Z-.06+i*.029]));
 L.push([fnB(.24,.02,.14),md,-2.72,yb+.01,Z+.1]);[-.06,.06].forEach(q=>L.push([fnC(.026,.03,.045,14),0x2a3038,-2.72+q,yb+.042,Z+.1],[fnC(.018,.018,.01,14),br,-2.72+q,yb+.069,Z+.1]));L.push([fnC(.003,.004,.19,8),0x2a1a10,-2.72,yb+.03,Z+.04,0,.3,PI/2]);
 for(let i=0;i<10;i++)L.push([fnB(.22,.0022,.15),pp[i%3],-2.25,yb+.0015+i*.0023,Z+.05,0,(i%3-1)*.03]);for(let i=0;i<4;i++)L.push([fnB(.17-.03*(i%2),.001,.004),0x6a5a48,-2.25,yb+.0255,Z+.0+i*.028]);
 M.push([czLat([[0,0],[.055,0],[.058,.01],[.03,.018],[.052,.03],[.045,.052],[.02,.066],[0,.068]],26),br,-1.85,yb,Z+.02],[fnC(.006,.006,.02,10),br,-1.85,yb+.075,Z+.02]);
 /* escaninhos na parede do costado, com papéis, e armário baixo */
 {const x0=-4.5,n=9,m=5,cw=.24,W=n*cw,xc=x0+W/2,z=zo-.16,y0=1.02;L.push([fnB(W+.1,.9,.42),md,xc,.45,zo-.22],[fnB(W+.16,.035,.48),mc,xc,.915,zo-.24],[fnB(W+.06,m*.2+.05,.02),fnDark(md,.7),xc,y0+m*.1,zo-.02],[fnB(W+.16,.05,.34),mc,xc,y0+m*.2+.04,zo-.17]);for(let i=0;i<=n;i++)L.push([fnB(.016,m*.2,.28),md,x0+i*cw,y0+m*.1,z]);for(let j=0;j<=m;j++)L.push([fnB(W+.03,.016,.29),md,xc,y0+j*.2,z]);for(let i=0;i<n;i++)for(let j=0;j<m;j++){const k=(i*7+j*11)%6;if(k)L.push([fnB(.16,k*.02,.2),pp[k%3],x0+(i+.5)*cw+(k%3-1)*.012,y0+j*.2+.009+k*.01,z]);L.push([fnB(.06,.014,.004),br,x0+(i+.5)*cw,y0+j*.2,z-.147]);}for(let i=0;i<4;i++){lgPanel(L,x0+W*(i+.5)/4,.46,zo-.432,PI,W/4-.05,.76,mc);M.push([new T.SphereGeometry(.014,10,8),br,x0+W*(i+.5)/4+.2,.5,zo-.455]);}}
 /* estação do tubo pneumático: dois tubos de latão até o forro, bocas com tampa, cestinho e cápsulas de couro */
 {const x=-1.55,z=zo-.2;L.push([fnB(.8,.9,.4),md,x,.45,zo-.21],[fnB(.86,.035,.46),mc,x,.915,zo-.23],[fnB(.66,1.1,.03),mc,x,1.5,zo-.02]);[-.16,.16].forEach((o,i)=>{M.push([fnC(.042,.042,1.36,22),br,x+o,2.05,z],[fnC(.056,.056,.04,22),br,x+o,2.68,z],[fnC(.056,.056,.03,22),br,x+o,1.95,z],[czLat([[.05,0],[.075,.02],[.075,.05],[.045,.09],[.042,.12]],24),br,x+o,1.28,z]);L.push([fnB(.02,.05,.2),0x2a2c2f,x+o,1.62,zo-.1]);M.push(i?[fnC(.07,.07,.012,22),br,x+o,1.27,z]:[fnC(.07,.07,.012,22),br,x+o-.0,1.3,z-.09,1.1]);});
  [[-.22,0],[-.1,.35],[.26,-.2]].forEach(p=>L.push([fnC(.031,.031,.16,18),0x6a3a20,x+p[0],.965,zo-.3,PI/2,0,p[1]],[fnC(.034,.034,.018,18),br,x+p[0]-Math.sin(p[1])*.075,.965,zo-.3+Math.cos(p[1])*.075,PI/2,0,p[1]]));for(let i=0;i<5;i++)L.push([fnB(.2,.002,.13),pp[i%3],x+.12,.936+i*.0022,zo-.36,0,.1*i]);}
 /* mesa do atendente, com cadeira */
 stab(g,-3.9,8.25,.6,1.1,MAHc);chair(g,-3.2,8.25,PI/2,0x24472f);L.push([fnB(.3,.008,.44),0x2f4a3a,-3.88,.785,8.25],[fnB(.21,.003,.29),0xf4efe0,-3.86,.791,8.22,0,.1],[fnC(.07,.085,.02,18),br,-4.02,.79,7.86],[fnC(.009,.009,.28,10),br,-4.02,.94,7.86],[fnC(.045,.12,.1,20),0x2f5a3a,-4.02,1.1,7.86]);
 /* ---- sala do comissário ---- */
 /* cofre grande de duas folhas, sobre base */
 {const x=X-.42,z=9.1,vd=0x24382f,ve=fnDark(vd,1.3),y=.1;L.push([fnB(.74,.1,1.24),0x1a1c1d,x,.05,z],[fnB(.7,1.5,1.2),vd,x,y+.75,z],[fnB(.74,.05,1.26),ve,x,y+1.52,z]);[-1,1].forEach(q=>{const zc=z+q*.295,xx=x-.36;L.push([fnB(.03,1.36,.56),ve,xx,y+.74,zc]);[[0,.66,.5,.008],[0,-.66,.5,.008]].forEach(e=>M.push([fnB(.006,e[3],e[2]),br,xx-.017,y+.74+e[1],zc]));[-.25,.25].forEach(e=>M.push([fnB(.006,1.32,.008),br,xx-.017,y+.74,zc+e]));[.5,-.5].forEach(e=>M.push([fnC(.02,.02,.13,14),0xb4b8b8,xx-.012,y+.74+e,z+q*.585]));});
  M.push([fnC(.05,.055,.02,30),br,x-.385,y+.98,z+.09,0,0,PI/2],[fnC(.035,.038,.02,30),0x2a2c2f,x-.4,y+.98,z+.09,0,0,PI/2]);{const zz=z+.09,yy=y+.76;M.push([fnC(.022,.026,.05,18),br,x-.395,yy,zz,0,0,PI/2]);for(let i=0;i<4;i++){const a=i*PI/2+PI/4;M.push([fnC(.007,.009,.09,10),br,x-.415,yy+Math.cos(a)*.05,zz+Math.sin(a)*.05,a,0,0],[new T.SphereGeometry(.013,12,8),br,x-.415,yy+Math.cos(a)*.1,zz+Math.sin(a)*.1]);}}
  /* em cima: caixa de valores e envelopes lacrados */L.push([fnPad(.26,.12,.36,.012),0x1b2036,x,y+1.61,z-.3],[fnB(.24,.014,.16),pp[0],x-.02,y+1.553,z+.25,0,.3],[fnB(.24,.014,.16),pp[1],x,y+1.567,z+.24,0,-.1],[fnC(.016,.016,.004,14),0x8e1f1c,x,y+1.576,z+.24]);}
 /* secretária com livros, papéis e luminária; poltrona do comissário e cadeira do visitante */
 {const x=2.35,z=8.55;[-.56,.56].forEach(q=>{L.push([fnB(.4,.72,.68),md,x+q,.39,z]);[.6,.38,.16].forEach(y=>{L.push([fnPad(.33,.17,.014,.005),mc,x+q,y,z+.345]);M.push([fnB(.09,.012,.016),br,x+q,y,z+.36]);});lgPanel(L,x+q,.39,z-.342,PI,.34,.6,mc);});L.push([fnB(1.6,.045,.8),mc,x,.77,z],[fnPad(1.3,.006,.56,.003),0x2c4636,x,.795,z],[fnB(.72,.5,.02),md,x,.5,z-.3]);
  L.push([fnB(.46,.05,.32),0x1f2c44,x-.05,.823,z+.05,0,.06],[fnB(.44,.036,.3),wt,x-.05,.826,z+.055,0,.06],[fnB(.24,.045,.33),0x5a1f22,x+.52,.822,z-.12,0,-.2],[fnB(.22,.04,.3),0x2f4a3a,x+.51,.865,z-.12,0,.1]);for(let i=0;i<4;i++)L.push([fnB(.2,.002,.27),pp[i%3],x-.48,.8+i*.0022,z+.08,0,.12*i-.2]);
  M.push([fnC(.075,.09,.02,22),br,x-.55,.808,z-.2],[fnC(.009,.009,.3,12),br,x-.55,.96,z-.2]);L.push([fnC(.045,.13,.1,24),0x2f5a3a,x-.55,1.13,z-.2]);armch(g,x,z+.82,PI,0x5a2a20);chair(g,x+.1,z-.85,0,0x24472f);}
 /* estante de livros de bordo e quadro de chaves */
 {const x=1.35,z=zo-.17,cs=[0x5a1f22,0x24395a,0x2f4a3a,0x6b4a2a,0x3a2a22];L.push([fnB(1.3,1.96,.02),fnDark(md,.7),x,1,zo-.02],[fnB(1.4,.06,.36),mc,x,2,z]);[-.65,.65].forEach(o=>L.push([fnB(.03,1.98,.3),md,x+o,.99,z]));[.08,.5,.92,1.34,1.72].forEach((y,j)=>{L.push([fnB(1.3,.025,.3),md,x,y,z]);if(j<4)for(let i=0;i<17;i++){if((i*5+j*3)%13===0)continue;const h=.26+.02*((i*3+j)%4);L.push([fnB(.052,h,.2),cs[(i+j*2)%5],x-.58+i*.0715,y+.013+h/2,z-.01]);M.push([fnB(.054,.008,.202),br,x-.58+i*.0715,y+.013+h*.8,z-.01]);}});}
 {const x=xp+.065,z=9.45;L.push([fnB(.02,.7,.62),mc,x,1.55,z],[fnB(.03,.04,.7),md,x+.005,1.92,z],[fnB(.03,.04,.7),md,x+.005,1.18,z]);for(let j=0;j<4;j++)for(let i=0;i<6;i++){const zz=z-.25+i*.1,y=1.82-j*.16;M.push([fnC(.003,.003,.03,6),br,x+.022,y,zz,0,0,PI/2]);if((i*3+j*5)%7)M.push([new T.TorusGeometry(.012,.0028,6,16),0xb4b8b8,x+.03,y-.015,zz,0,PI/2],[fnB(.004,.045,.007),0xb4b8b8,x+.03,y-.048,zz]);}}
 rfAdd(g,M,czMet());{const x=-3.42,y=2.38,z=zo;rfAdd(g,[[fnC(.19,.2,.05,40),md,x,y,z-.025,PI/2],[new T.TorusGeometry(.165,.012,10,44),br,x,y,z-.052]],fnMat());const k=new T.Mesh(new T.CircleGeometry(.162,40),new T.MeshStandardMaterial({roughness:.5,map:ctex(256,256,(c,w)=>{c.fillStyle='#f4eedd';c.fillRect(0,0,w,w);c.translate(w/2,w/2);c.strokeStyle='#2a1c10';c.lineWidth=3;c.beginPath();c.arc(0,0,118,0,7);c.stroke();c.fillStyle='#2a1c10';c.font='600 27px Georgia';c.textAlign='center';c.textBaseline='middle';['XII','I','II','III','IV','V','VI','VII','VIII','IX','X','XI'].forEach((t,i)=>{c.save();c.rotate(i*PI/6);c.fillText(t,0,-94);c.restore();});})}));k.position.set(x,y,z-.053);k.rotation.y=PI;g.add(k);clkAdd(g,x,y,z-.057,PI,.15,'entC');}
 dtShade(g,null,null,[[2.35,8.55,1.9,1.1],[X-.42,9.1,1,1.5],[-3.9,8.25,.9,1.4],[-1.6,-5.9,2.3,.8,0,32]]);}
{const {H,xf,xe,X,Z,zo,xp,d0,d1}=COM,Q=SETS.entC.surf,m=.32;Q.push([-X+m,xf+.02,-Z+m,Z-m,0],[xf-.05,X-m,-Z+m,-4.54,0],[xf-.05,X-m,4.54,Z-m,0],[xe+.4,X-m,-4.6,4.6,0],...geLances(xf,1,H,0),...geDesce(xf,1,3.096));
 /* porta do escritório, sala de informações, passagem e sala do comissário */
 Q.push([d0+.25,d1-.25,Z-m-.1,Z+.6,0],[-X+m,xp-.36,Z+.42,zo-m,0],[xp-.45,xp+.45,8.13,8.57,0],[xp+.36,X-m,Z+.42,zo-m,0]);
 SETS.entC.surf.blk=[[-4.6,-1.1,zo-.8,zo],[-4.3,-2.95,7.6,8.9],[X-1.05,X,8.35,9.85],[1.4,3.3,7.4,9.75],[.6,2.1,zo-.62,zo],[-2.8,-.45,-6.4,-5.4],[-.1,.7,-6.4,-5.4],[-4.85,-4.05,-6.4,-5.55]];}
SETS.entC.O=V(400,-3200,0);
SETS.entC.spB={z_comis:[-2.75,0,4.6,PI],_:SETS.entC.spawn};
DSTY.entC={t:doorT,f:0x6e4a2a,m:0};
/* ligações por andar: os corredores do C e os dois topos da escada do D chegam aqui; a descida do convés A também */
/* ================= ENTRADA DA 1ª CLASSE NO CONVÉS B =================
   Planta do convés B da revista The Shipbuilder, 1911 (Plate 4a), na reprodução de GG Archives, só consultada: vestíbulo com o letreiro "first class entrance" em volta da Grande Escadaria,
   três elevadores atrás dela e corredores de camarotes a ré e a vante, nos dois bordos. A escada, os elevadores e o tamanho repetem os da entrada do convés C. O vão de vante, a bombordo, não foi aberto. Nenhum móvel: nenhuma fonte consultada mostra este andar mobiliado. */
Object.assign(DLBL,{entB:'Entrada da 1ª classe (convés B)'});
SETS.entB={n:'Entrada da 1ª classe (convés B)',ph:'Olympic Titanic grand staircase B deck',c:[0,1.4,0],r:12,spawn:[-3.9,0,-1.6,-PI/2-.5],surf:[],build(g){const {H,X,Z}=COM,s=SETS.entB,L=[],ch=H-.14,cm=crM().ceil,oak=triMat(woodGrainT('#5c3414',1,1),.55,{roughness:.48,metalness:.04,color:0x94664a});s.doors=[];
 entChao(g,0,linoT,1);entChao(g,ch,cm,-1);
 crSide(g,L,oakT,SCK,-X,-Z,-X,Z,0,ch,[1,0],[[Z-4.6,.65],[Z+4.6,.65]]);[-1,1].forEach(q=>{crSide(g,L,oakT,SCK,-X,q*Z,X,q*Z,0,ch,[0,-q]);});crSide(g,L,oakT,SCK,X,-Z,X,Z,0,ch,[-1,0],[...[-2.4,0,2.4].map(z=>[z+Z,.52]),[4.5+Z,.65]]);
 /* corredores: os dois de ré e o de vante, a boreste */
 [1,-1].forEach(q=>crPass(g,s,-X,0,q*4.6,1,0,'corredor',{fl:carpetP,L:9,c:SCK}));crPass(g,s,X,0,4.5,-1,0,'corrBv',{fl:carpetP,L:9,c:SCK});
 entElev(g,s);
 entEsc(g,s,L,oak,'escadaria','entC');rfAdd(g,L,crM().ok);
 stTulip(g,[[-4.3,ch-.02,-4.2],[-4.3,ch-.02,0],[-4.3,ch-.02,4.6],[.6,ch-.02,-5.35],[.6,ch-.02,5.35],[4.6,ch-.02,0]]);crLight(g,-4.3,ch-.6,0,.85,12);crLight(g,.6,ch-.6,-5.3,.4,8);crLight(g,.6,ch-.6,5.3,.4,8);crLight(g,2.2,2.5,0,.6,9);crLight(g,4.6,ch-.6,0,.45,7);}};
SETS.entB.surf=[...SETS.entC.surf.slice(0,8),...geDesce(COM.xf,1,COM.H)];SETS.entB.O=V(1360,-5000,0);SETS.entB.spB={_:SETS.entB.spawn};DSTY.entB=DSTY.entC;
/* o corredor do convés B sai deste vestíbulo; a porta que o ligava direto ao convés A continua no lugar, fechada */
enrich('escadaria',(g,s)=>{s.doors=s.doors.filter(d=>d.t!=='corredor');});

