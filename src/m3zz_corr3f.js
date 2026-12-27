/* ================= PASSAGENS DAS CABINES DA 3ª CLASSE, CONVÉS F, A VANTE =================
   Planta do convés F da revista The Shipbuilder, 1911 (Plate 5), na reprodução de GG Archives, só consultada: três travessas (a vante da escotilha nº 3, a vante da escotilha nº 2 e a
   vante do bloco seguinte de cabines) ligadas por uma passagem de proa a popa, a bombordo das escotilhas. A boreste, o trecho curto que cruza a antepara e as pontas das duas travessas de
   vante chegam às passagens em volta da escada de boreste (esc3F). A planta marca o lado e o lugar aproximado da porta de cada cabine: é o que se segue aqui.
   As travessas têm cerca de 0,7 m no desenho e foram alargadas para 0,9 m. Folhas, luzes, canos, vaus e cores são reconstrução; a porta estanque da antepara não foi montada, por falta de fonte
   sobre o tipo dela. x aponta para a proa e z para boreste, com a origem no eixo do navio. */
const C3F={h:2.3,a:[-7,-6.1],b:[.5,1.4],k:[5.4,6.3],c:-4.4,/* recuo a ré da travessa, para o vão não ficar no caminho de quem passa */r:-7.7,p:[-3.95,-2.85],q:[3.1,4],zA:-10.2,zS:10,zB:-8.5,zC:-7.4};
Object.assign(DLBL,{corr3f:'Passagens das cabines da 3ª classe'});DOORS['cabines|corr3f']=['pinho',DKP,DKPF,'cabines'];DSTY.corr3f=DSTY.corr3v;
SETS.corr3f={n:'Passagens da 3ª classe (convés F, a vante)',ph:'Titanic third class F deck cabins passage',c:[0,1,-3.4],r:9,spawn:[-2.6,0,-3.4,-PI/2],surf:[],build(g){const s=SETS.corr3f,{h,a,b,k,c,r:R0,p,q,zA,zS,zB,zC}=C3F,L=[],P=[],tx=pine3T,cr=0xe6e2d6,ct=crM().ceil,Q=PI/2;s.doors=[];
 const sd=(x,z,X,Z,n,gp)=>crSide(g,L,tx,cr,x,z,X,Z,0,h,n,gp),lv=(...r)=>{crFlat(g,...r,0,linoT,1);crFlat(g,...r,h,ct,-1);},pm=(p[0]+p[1])/2,qm=(q[0]+q[1])/2,bm=(b[0]+b[1])/2,km=(k[0]+k[1])/2;
 lv(a[0],a[1],zA,zS);lv(R0,a[0],p[0],p[1]);lv(a[1],k[0],p[0],p[1]);lv(a[1],c,q[0],q[1]);lv(b[0],b[1],zB,p[0]);lv(b[0],b[1],p[1],q[0]);lv(k[0],k[1],zC,q[0]);
 /* portas das cabines: [parede, lado (1: olha para a proa), posições em z]; "+" marca as que abrem */
 const W=[[a[0],1,zA,zS,[-8.2,-6,5]],[a[1],-1,zA,p[0],[-8.4,-6.3,-4.7]],[a[1],-1,p[1],q[0],[-2.2,[-.25],1.75]],[a[1],-1,q[1],zS,[4.7,6.4]],[b[0],1,zB,p[0],[-7.5,-5.3]],[b[0],1,p[1],q[0],[]],[b[1],-1,zB,p[0],[-6.4,-4.7]],[b[1],-1,p[1],q[0],[-2.2,-.25,[2.1]]],[k[0],1,zC,p[0],[-4.9]],[k[0],1,p[1],q[0],[[-1.95],-.25,2.1]],[k[1],-1,zC,q[0],[-5.7,-3.8,-2,-.25,1.85]]],D=[];
 W.forEach(([x,n,z0,z1,ds])=>{const gp=ds.map(d=>[(d.length?d[0]:d)-z0,.56]);if(x===a[0]){sd(x,z0,x,p[0],[n,0],gp.filter(e=>e[0]<p[0]-z0));sd(x,p[1],x,z1,[n,0],gp.filter(e=>e[0]>p[1]-z0).map(e=>[e[0]+z0-p[1],e[1]]));}else sd(x,z0,x,z1,[n,0],gp);ds.forEach(d=>d.length?addDoor(g,s,x,0,d[0],n,0,'cabines'):D.push([x+n*.012,0,d,n*Q]));});D.push([-2,0,p[0]+.012,0]);
 sd(a[1],p[0],b[0],p[0],[0,1],[[-2-a[1],.56]]);sd(b[1],p[0],k[0],p[0],[0,1]);sd(a[1],p[1],b[0],p[1],[0,-1]);sd(b[1],p[1],k[0],p[1],[0,-1]);sd(a[1],q[0],c,q[0],[0,1]);sd(a[1],q[1],c,q[1],[0,-1]);
 sd(a[0],zA,a[1],zA,[0,1]);sd(a[0],zS,a[1],zS,[0,-1]);sd(b[0],zB,b[1],zB,[0,1]);sd(k[0],zC,k[1],zC,[0,1]);sd(b[0],q[0],b[1],q[0],[0,-1],[[.45,.45]]);sd(k[0],q[0],k[1],q[0],[0,-1],[[.45,.45]]);sd(c,q[0],c,q[1],[-1,0],[[.45,.45]]);
 sd(R0,p[0],a[0],p[0],[0,1]);sd(R0,p[1],a[0],p[1],[0,-1]);sd(R0,p[0],R0,p[1],[1,0],[[.55,.55]]);crPass(g,s,R0,0,pm,1,0,'esc3P',{w:1.05,h:2.05,tx,fl:linoT});
 /* mesma ordem dos vãos em esc3F */crPass(g,s,bm,0,q[0],0,-1,'esc3F',{w:.8,h:2.05,tx,fl:linoT});crPass(g,s,km,0,q[0],0,-1,'esc3F',{w:.8,h:2.05,tx,fl:linoT});crPass(g,s,c,0,qm,-1,0,'esc3F',{w:.8,h:2.05,tx,fl:linoT});
 /* cabines fechadas: uma série só de folhas, com batente e maçaneta */
 dkSerie(g,'pinho',DKP,D);D.forEach(d=>npAt(L,[[fnB(.07,2.12,.05),DKPF,-.485,1.06,.015],[fnB(.07,2.12,.05),DKPF,.485,1.06,.015],[fnB(1.04,.07,.05),DKPF,0,2.15,.015],[fnC(.03,.03,.012,14),0xb8924a,.36,1.045,.036,Q],[new T.SphereGeometry(.026,12,8),0xb8924a,.36,1.045,.09]],d[0],0,d[2],d[3]));
 /* moldura de aço onde a passagem cruza a antepara */
 [-1,1].forEach(e=>P.push([fnB(.16,h,.09),0x9a9d98,c,h/2,pm+e*.505]));P.push([fnB(.16,.24,1.1),0x9a9d98,c,h-.12,pm]);
 /* vaus e canos */for(let z=zA+.6;z<zS;z+=1.4)L.push([fnB(a[1]-a[0],.1,.09),0xe9e6db,(a[0]+a[1])/2,h-.05,z]);for(let x=a[1]+.5;x<k[0];x+=1.4)L.push([fnB(.09,.1,p[1]-p[0]),0xe9e6db,x,h-.05,pm]);[[b,zB,bm],[k,zC,km]].forEach(([r,z0,m])=>{for(let z=z0+.6;z<q[0];z+=1.4)if(Math.abs(z-pm)>.7)L.push([fnB(.9,.1,.09),0xe9e6db,m,h-.05,z]);});
 [[.14,.045,0xe8e4da],[.27,.03,0xb98a55]].forEach(r=>P.push([fnC(r[1],r[1],k[0]-a[1]-.04,10),r[2],(k[0]+a[1])/2,h-.16,p[1]-r[0],0,0,Q]));
 rfAdd(g,L,crM().wd);rfAdd(g,P,p3Mat());[[-6.55,-7.6],[-6.55,-1.9],[-6.55,2.6],[-6.55,7.2],[-2.3,pm],[bm,-5.9],[bm,-.2],[km,-4.2],[km,.6]].forEach(l=>lampCage(l[0],h-.03,l[1],g,.6,7));}};
{const {a,b,k,c,r,p,q,zA,zS,zB,zC}=C3F,m=.27,f=SETS.corr3f.surf;f.push([a[0]+m,a[1]-m,zA+m,zS-m,0],[r+m,k[1]-m,p[0]+m,p[1]-m,0],[a[0]+m,c-m,q[0]+m,q[1]-m,0],[b[0]+m,b[1]-m,zB+m,q[0]-m,0],[k[0]+m,k[1]-m,zC+m,q[0]-m,0]);}
SETS.corr3f.O=V(1360,-4400,0);SETS.corr3f.spB={_:SETS.corr3f.spawn};
