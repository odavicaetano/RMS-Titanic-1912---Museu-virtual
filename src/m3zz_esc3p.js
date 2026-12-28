/* ================= ESCADA DA 3ª CLASSE DO CONVÉS E AO F, A BOMBORDO, JUNTO DA ESCOTILHA Nº 3 =================
   Relatório britânico de 1912: das duas escadas de ré do espaço aberto da 3ª classe, a de bombordo seguia do convés E ao F.
   Plantas dos conveses E e F da revista The Shipbuilder, 1911 (Plates 4d e 5), na reprodução de GG Archives, só consultadas: nos dois conveses ela aparece com dois lances lado a lado,
   encostada à borda de ré da escotilha nº 3 (bunker hatch). No F, há a ré uma passagem transversal, a cabine 8 do lado do casco e, do lado do eixo do navio, a passagem ao longo da quadra
   de squash e da escotilha. O sentido (desce-se para a ré) foi deduzido do lance de cima e do espaço livre a vante no convés E. Logo a ré, a planta traz outra escada igual entre o E e o F.
   No E ela abre para vante, na passagem transversal; por isso o pé, no F, fica a ré, num recanto junto da rouparia. A vante, a passagem ao longo da escotilha segue para as cabines (corr3f); a de ré, a de bombordo e a de boreste, junto da quadra de squash, levam ao bloco de cabines em volta da carcaça das caldeiras (corr3g). Degraus, corrimãos, portas, luzes, canos e cores são reconstrução.
   x aponta para a proa e z para boreste, com a origem no centro da caixa da escada, no piso do convés F. */
const E3P={H:2.5,h:2.3,x0:-1.52,x1:1.52,w:1.4,n:13,xb:3.3,/* convés F */ra:-4.9,rp:-2.5,zo:-3.65,zh:-7.2,zi:1.65,zs:3.05,xr:-14,xf:5.05,/* segunda escada: pé, topo e fim do patamar; recanto */p0:-8.2,p1:-4.9,p2:-3.2,pa:-2.85,pb:-.05,xk:-10.5};
Object.assign(DLBL,{esc3P:'Escada para o convés F'});
DOORS['cabines|esc3P']=['pinho',DKP,DKPF,'cabines'];DSTY.esc3P=DSTY.corr3v;
SETS.esc3P={n:'Escada da 3ª classe (conveses E e F, bombordo)',ph:'Titanic third class F deck cabins stair',c:[0,1,0],r:8,spawn:[2.4,2.5,-.5,PI/2],surf:[],build(g){const s=SETS.esc3P,{H,h,x0,x1,w,n,xb,ra,rp,zo,zh,zi,zs,xr,xf,p0,p1,p2,pa,pb,xk}=E3P,L=[],P=[],wd=0x7a5a3a,ir=0x55585a,ct=crM().ceil,q=PI/2,tE=H+h,tx=pine3T,cr=0xe6e2d6;s.doors=[];
 const sd=(a,b,p,r,y,k,m,gp)=>crSide(g,L,tx,cr,a,b,p,r,y,k,m,gp),lv=(...r)=>{crFlat(g,...r,0,linoT,1);crFlat(g,...r,h,ct,-1);};
 /* convés E: patamar a vante da caixa, com o vão do lado do eixo do navio */
 const xm=(x1+xb)/2+.06;crFlat(g,x1,xb,-w,w,H,linoT,1);crFlat(g,x0,xb,-w,w,tE,ct,-1);sd(xb,-w,xb,w,H,h,[-1,0]);sd(x1,-w,xb,-w,H,h,[0,1]);sd(x1,w,xb,w,H,h,[0,-1],[[xm-x1,.7]]);crPass(g,s,xm,H,w,0,-1,'travF',{w:1.3,h:2.1,tx:pine3T,fl:linoT});
 [-1,1].forEach(k=>crWall(g,tx,x0,k*w,x1,k*w,0,tE,[0,-k]));crWall(g,tx,x0,-w,x0,w,h,tE-h,[1,0]);
 /* convés F */
 lv(ra,x0,zo,zi);lv(rp,x0,zh,zo);lv(xr,xf,zi,zs);lv(x1,xf,0,zi);lv(x0,x1,w,zi);
 sd(ra,zo,rp,zo,0,h,[0,1]);sd(rp,zh,rp,zo,0,h,[1,0],[[-4.9-zh,.56]]);sd(rp,zh,x0,zh,0,h,[0,1]);sd(x0,zh,x0,-w,0,h,[-1,0],[[-2.75-zh,.56]]);sd(ra,zo,ra,zi,0,h,[1,0]);
 sd(xk,zi,ra,zi,0,h,[0,1]);sd(xr,zs,xf,zs,0,h,[0,-1],[[-12.6-xr,.62]]);sd(xr,pa,xr,zs,0,h,[1,0],[[-1.9-pa,.56],[-.05-pa,.45],[1.95-pa,.56]]);sd(xk,pb,xk,zi,0,h,[-1,0]);sd(xk,pb,p0,pb,0,h,[0,-1]);sd(xr,pa,p0,pa,0,h,[0,1],[[-13.4-xr,.42]]);lv(xr,xk,pa,zi);lv(xk,p0,pa,pb);sd(xf,0,xf,zs,0,h,[-1,0],[[(zi+zs)/2,.6]]);sd(x1,0,xf,0,0,h,[0,1]);crPass(g,s,xf,0,(zi+zs)/2,-1,0,'corr3f',{w:1.05,h:2.05,tx:pine3T,fl:linoT});
 crSide(g,L,tx,cr,x0,w,x1,w,0,h,[0,1]);crSide(g,L,tx,cr,x1,0,x1,w,0,h,[1,0]);
 L.push([fnB(.06,.22,w*2),0x9a9484,x1-.02,H-.11,0],[fnB(.05,.2,w*2),0x9a9484,x0,h+.1,0]);
 const a=Math.atan2(H,x1-x0),l=Math.hypot(H,x1-x0);function escada(x0,x1,zc){[-1,1].forEach(k=>crFlight(L,x0,0,x1,H,zc+k*w/2,w-.05,n,{c:wd,r:0xb8b2a2,str:0x8c8a80,so:0xd2cdbf,nose:0xa8884a}));
 [-1,0,1].forEach(k=>{const z=zc+k*(w-.07),xm=(x0+x1)/2;L.push([hrGeo(V(x0,.9,z),V(x1,H+.9,z),'b'),wd]);if(!k){L.push([fnC(.012,.012,l,8),ir,xm,H/2+.48,z,0,0,a-q]);for(let i=0;i<=4;i++){const t=.03+i*.235;L.push([fnC(.017,.017,.92,10),ir,x0+(x1-x0)*t,H*t+.46,z]);}}else for(let i=0;i<4;i++){const t=.08+i*.28;L.push([fnC(.009,.009,.07,8),0xb8924a,x0+(x1-x0)*t,H*t+.86,z+k*.03,q]);}});}escada(x0,x1,0);
 /* a outra escada, logo a ré */
 {const z=(pa+pb)/2;crFlat(g,p0,p1,pa,pb,0,linoT,1);crFlat(g,p1,p2,pa,pb,H,linoT,1);crFlat(g,p0,p2,pa,pb,tE,ct,-1);[[pa,1],[pb,-1]].forEach(k=>{crWall(g,tx,p0,k[0],p1,k[0],0,tE,[0,k[1]]);sd(p1,k[0],p2,k[0],H,h,[0,k[1]]);});crWall(g,tx,p0,pa,p0,pb,h,tE-h,[1,0]);sd(p2,pa,p2,pb,H,h,[-1,0],[[w,.7]]);crPass(g,s,p2,H,z,-1,0,'travF',{w:1.3,h:2.1,D:x0-p2-.12,/* termina antes da caixa da primeira escada */tx:pine3T,fl:linoT});
  L.push([fnB(.06,.22,w*2),0x9a9484,p1-.02,H-.11,z],[fnB(.05,.2,w*2),0x9a9484,p0,h+.1,z]);escada(p0,p1,z);lampCage(-4,tE-.03,z,g,.6,7);lampCage(-11.6,h-.03,-.6,g,.75,9);}
 /* passagens para o bloco de cabines a ré; mesma ordem dos vãos em corr3g */[[xr,-.05,1,0,.8],[-13.4,pa,0,1,.76],[-12.6,zs,0,-1,1.1]].forEach(v=>crPass(g,s,v[0],0,v[1],v[2],v[3],'corr3g',{w:v[4],h:2.05,tx:pine3T,fl:linoT}));
 [[xr+.012,-.05,q,.8],[-13.4,pa+.012,0,.76],[-12.6,zs-.012,PI,1.1]].forEach(v=>{const D=[];[-1,1].forEach(k=>D.push([fnB(.07,2.1,.05),cr,k*(v[3]/2+.035),1.05,.01]));D.push([fnB(v[3]+.14,.09,.05),cr,0,2.1,.01]);npAt(L,D,v[0],0,v[1],v[2]);});
 /* cabines fechadas */addDoor(g,s,rp,0,-4.9,1,0,'cabines');addDoor(g,s,x0,0,-2.75,-1,0,'cabines');addDoor(g,s,xr,0,-1.9,1,0,'cabines');addDoor(g,s,xr,0,1.95,1,0,'cabines');
 for(let x=xr+.7;x<xf;x+=1.4)L.push([fnB(.09,.1,zs-(x<xk?pa:zi)),0xe9e6db,x,h-.05,((x<xk?pa:zi)+zs)/2]);[-4,-2.7].forEach(x=>L.push([fnB(.09,.1,zi-zo),0xe9e6db,x,h-.05,(zi+zo)/2]));
 [[.14,.045,0xe8e4da],[.27,.03,0xb98a55]].forEach(r=>P.push([fnC(r[1],r[1],xf-xr-.04,10),r[2],(xf+xr)/2,h-.16,zs-r[0],0,0,q]));
 rfAdd(g,L,crM().wd);rfAdd(g,P,p3Mat());lampCage(2.4,tE-.03,0,g,.7,8);lampCage(-3.2,h-.03,-.9,g,.75,8);lampCage(3.2,h-.03,1.6,g,.65,8);lampCage(-7,h-.03,2.3,g,.6,8);}};
{const {H,x0,x1,w,n,xb,ra,rp,zo,zh,zi,zs,xr,xf,p0,p1,p2,pa,pb,xk}=E3P,m=.28,F_=SETS.esc3P.surf;[-1,1].forEach(k=>F_.push(Object.assign([x0,x1,k*w/2-w/2+.22,k*w/2+w/2-.22,crStep(x0,0,x1,H,n)],{up:1})));
 F_.push([x1-.02,xb-m,-w+m,w-m,H],[ra+m,x0+.02,-w+.22,w-.22,0],[ra+m,x0-m,zo+m,zi+.3,0],[rp+m,x0-m,zh+m,zo+m+.02,0],[xr+m,xf-m,zi+m,zs-m,0],[x1+m,xf-m,m,zi+m+.02,0]);
 [-1,1].forEach(k=>{const z=(pa+pb)/2+k*w/2;F_.push(Object.assign([p0,p1,z-w/2+.22,z+w/2-.22,crStep(p0,0,p1,H,n)],{up:1}));});F_.push([p1-.02,p2-m,pa+m,pb-m,H],[xr+m,xk-m,pa+m,zi+m+.02,0],[xk-m-.02,p0+.02,pa+m,pb-m,0]);}
SETS.esc3P.O=V(1200,-3600,0);
/* na passagem de embarque, o vão fica na parede de bombordo do trecho largo, a vante do pé da escada que vem do convés D */
/* O túnel visual termina antes do túnel transversal do espaço aberto D (z=-5.05); não são compartimentos reais sobrepostos. */
enrich('travF',(g,s)=>crPass(g,s,2.28,0,-EMX.cz,0,1,'esc3P',{w:1.3,h:2.1,D:1.48,shade:.28,tx:pine3T,fl:linoT}));
/* a segunda abre na parede de ré da mesma passagem, a bombordo */
enrich('travF',(g,s)=>crPass(g,s,-EMX.a,0,-6.1,1,0,'esc3P',{w:1.3,h:2.1,D:1.48,shade:.28,tx:pine3T,fl:linoT}));
