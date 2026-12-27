/* ================= ESCADA DA 3ª CLASSE DO CONVÉS E AO F, A BOMBORDO, JUNTO DA ESCOTILHA Nº 3 =================
   Relatório britânico de 1912: das duas escadas de ré do espaço aberto da 3ª classe, a de bombordo seguia do convés E ao F.
   Plantas dos conveses E e F da revista The Shipbuilder, 1911 (Plates 4d e 5), na reprodução de GG Archives, só consultadas: nos dois conveses ela aparece com dois lances lado a lado,
   encostada à borda de ré da escotilha nº 3 (bunker hatch). No F, há a ré uma passagem transversal, a cabine 8 do lado do casco e, do lado do eixo do navio, a passagem ao longo da quadra
   de squash e da escotilha. O sentido (desce-se para a ré) foi deduzido do lance de cima e do espaço livre a vante no convés E. A planta traz logo a ré outra escada, que não foi montada:
   os seus degraus somem no escuro, como as passagens que continuavam. Degraus, corrimãos, portas, luzes, canos e cores são reconstrução.
   x aponta para a proa e z para boreste, com a origem no centro da caixa da escada, no piso do convés F. */
const E3P={H:2.5,h:2.3,x0:-1.52,x1:1.52,w:1.4,n:13,xb:3.3,/* convés F */ra:-4.9,rp:-2.5,zo:-3.65,zh:-7.2,zi:1.65,zs:3.05,xr:-10.4,xf:5.9,xd:5.05};
Object.assign(DLBL,{esc3P:'Escada para o convés F'});
DOORS['cabines|esc3P']=['pinho',DKP,DKPF,'cabines'];DSTY.esc3P=DSTY.corr3v;
SETS.esc3P={n:'Escada da 3ª classe (conveses E e F, bombordo)',ph:'Titanic third class F deck cabins stair',c:[0,1,0],r:8,spawn:[2.4,2.5,-.5,PI/2],surf:[],build(g){const s=SETS.esc3P,{H,h,x0,x1,w,n,xb,ra,rp,zo,zh,zi,zs,xr,xf,xd}=E3P,L=[],P=[],wd=0x7a5a3a,ir=0x55585a,ct=crM().ceil,q=PI/2,tE=H+h,tx=pine3T,cr=0xe6e2d6;s.doors=[];
 const sd=(a,b,p,r,y,k,m,gp)=>crSide(g,L,tx,cr,a,b,p,r,y,k,m,gp),lv=(...r)=>{crFlat(g,...r,0,linoT,1);crFlat(g,...r,h,ct,-1);};
 /* convés E: patamar a vante da caixa, com o vão do lado do eixo do navio */
 const xm=(x1+xb)/2+.06;crFlat(g,x1,xb,-w,w,H,linoT,1);crFlat(g,x0,xb,-w,w,tE,ct,-1);sd(xb,-w,xb,w,H,h,[-1,0]);sd(x1,-w,xb,-w,H,h,[0,1]);sd(x1,w,xb,w,H,h,[0,-1],[[xm-x1,.7]]);crPass(g,s,xm,H,w,0,-1,'travF',{w:1.3,h:2.1,tx:pine3T,fl:linoT});
 [-1,1].forEach(k=>crWall(g,tx,x0,k*w,x1,k*w,0,tE,[0,-k]));crWall(g,tx,x0,-w,x0,w,h,tE-h,[1,0]);
 /* convés F */
 lv(ra,x0,zo,zi);lv(rp,x0,zh,zo);lv(xr,xf,zi,zs);lv(x1,xf,0,zi);lv(x0,x1,w,zi);
 sd(ra,zo,rp,zo,0,h,[0,1]);sd(rp,zh,rp,zo,0,h,[1,0],[[-4.9-zh,.56]]);sd(rp,zh,x0,zh,0,h,[0,1]);sd(x0,zh,x0,-w,0,h,[-1,0],[[-2.75-zh,.56]]);sd(ra,zo,ra,zi,0,h,[1,0],[[-1.45-zo,1.4]]);
 sd(xr,zi,ra,zi,0,h,[0,1]);sd(xr,zs,xf,zs,0,h,[0,-1]);sd(xr,zi,xr,zs,0,h,[1,0],[[(zs-zi)/2,.62]]);sd(xf,0,xf,zs,0,h,[-1,0],[[1.55,.56]]);sd(x1,0,xf,0,0,h,[0,1],[[(xd+xf)/2-x1,.42]]);
 crSide(g,L,tx,cr,x0,w,x1,w,0,h,[0,1]);crSide(g,L,tx,cr,x1,0,x1,w,0,h,[1,0]);
 L.push([fnB(.06,.22,w*2),0x9a9484,x1-.02,H-.11,0],[fnB(.05,.2,w*2),0x9a9484,x0,h+.1,0]);
 const a=Math.atan2(H,x1-x0),l=Math.hypot(H,x1-x0);[-1,1].forEach(k=>crFlight(L,x0,0,x1,H,k*w/2,w-.05,n,{c:wd,r:0xb8b2a2,str:0x8c8a80,so:0xd2cdbf,nose:0xa8884a}));
 [-1,0,1].forEach(k=>{const z=k*(w-.07);L.push([hrGeo(V(x0,.9,z),V(x1,H+.9,z),'b'),wd]);if(!k){L.push([fnC(.012,.012,l,8),ir,0,H/2+.48,z,0,0,a-q]);for(let i=0;i<=4;i++){const t=.03+i*.235;L.push([fnC(.017,.017,.92,10),ir,x0+(x1-x0)*t,H*t+.46,z]);}}else for(let i=0;i<4;i++){const t=.08+i*.28;L.push([fnC(.009,.009,.07,8),0xb8924a,x0+(x1-x0)*t,H*t+.86,z+k*.03,q]);}});
 /* a outra escada, logo a ré, e as passagens que seguiam: escuras */
 crPass(g,s,ra,0,-1.45,1,0,null,{w:2.6,h:2.1,tx:pine3T,fl:linoT,st:1,rec:0});
 [[xr+.012,(zi+zs)/2,q,1.1],[(xd+xf)/2,.012,0,.76]].forEach(v=>{const o=pzVao(v[3],2.05);o.position.set(v[0],1.025,v[1]);o.rotation.y=v[2];g.add(o);const D=[];[-1,1].forEach(k=>D.push([fnB(.07,2.1,.05),cr,k*(v[3]/2+.035),1.05,.01]));D.push([fnB(v[3]+.14,.09,.05),cr,0,2.1,.01]);npAt(L,D,v[0],0,v[1],v[2]);});
 /* cabines fechadas */addDoor(g,s,rp,0,-4.9,1,0,'cabines');addDoor(g,s,x0,0,-2.75,-1,0,'cabines');addDoor(g,s,xf,0,1.55,-1,0,'cabines');
 for(let x=xr+.7;x<xf;x+=1.4)L.push([fnB(.09,.1,zs-zi),0xe9e6db,x,h-.05,(zi+zs)/2]);[-4,-2.7].forEach(x=>L.push([fnB(.09,.1,zi-zo),0xe9e6db,x,h-.05,(zi+zo)/2]));
 [[.14,.045,0xe8e4da],[.27,.03,0xb98a55]].forEach(r=>P.push([fnC(r[1],r[1],xf-xr-.04,10),r[2],(xf+xr)/2,h-.16,zs-r[0],0,0,q]));
 rfAdd(g,L,crM().wd);rfAdd(g,P,p3Mat());lampCage(2.4,tE-.03,0,g,.7,8);lampCage(-3.2,h-.03,-.9,g,.75,8);lampCage(3.2,h-.03,1.6,g,.65,8);lampCage(-7,h-.03,2.3,g,.6,8);}};
{const {H,x0,x1,w,n,xb,ra,rp,zo,zh,zi,zs,xr,xf}=E3P,m=.28,F_=SETS.esc3P.surf;[-1,1].forEach(k=>F_.push(Object.assign([x0,x1,k*w/2-w/2+.22,k*w/2+w/2-.22,crStep(x0,0,x1,H,n)],{up:1})));
 F_.push([x1-.02,xb-m,-w+m,w-m,H],[ra+m,x0+.02,-w+.22,w-.22,0],[ra+m,x0-m,zo+m,zi+.3,0],[rp+m,x0-m,zh+m,zo+m+.02,0],[xr+m,xf-m,zi+m,zs-m,0],[x1+m,xf-m,m,zi+m+.02,0]);}
SETS.esc3P.O=V(1200,-3600,0);
/* na passagem de embarque, o vão fica na parede de bombordo do trecho largo, a vante do pé da escada que vem do convés D */
enrich('travF',(g,s)=>crPass(g,s,2.28,0,-EMX.cz,0,1,'esc3P',{w:1.3,h:2.1,tx:pine3T,fl:linoT}));
