/* ================= BLOCO DE CABINES DA 3ª CLASSE EM VOLTA DA CARCAÇA DAS CALDEIRAS, CONVÉS F, A RÉ DA QUADRA DE SQUASH =================
   Planta do convés F da revista The Shipbuilder, 1911 (Plate 5), na reprodução de GG Archives, só consultada: em volta da carcaça das caldeiras ("boiler casing") e da sala de ventiladores
   ("fans") correm três travessas e, de cada bordo, uma passagem de proa a popa. A travessa de vante alarga junto da quadra de squash. A boreste, um corredor curto acompanha a antepara de ré.
   A planta marca o lado e o lugar aproximado da porta de quase todas as cabines: é o que se segue aqui; onde a marca não se lê, a parede fica lisa.
   As travessas têm de 0,65 a 0,8 m no desenho e foram alargadas para 0,9 m. Folhas, luzes, canos, vaus e cores são reconstrução. A vante, a passagem de boreste cruza a antepara e some no
   escuro. x aponta para a proa e z para boreste, com a origem no eixo do navio. */
const C3G={h:2.3,a:[-.7,.2],b:[3.8,4.7],k:[8.15,9.05],s:[-4.9,-3.85],w:10,f:10.9,p:[-6.1,-5.05],q:[5.2,6.3],e:-3.3,cp:-2.7,cs:3,zP:-12.4,zS:12,zk:-8.6,zs:8.6};
Object.assign(DLBL,{corr3g:'Passagens das cabines da 3ª classe'});DOORS['cabines|corr3g']=['pinho',DKP,DKPF,'cabines'];DSTY.corr3g=DSTY.corr3v;
SETS.corr3g={n:'Passagens da 3ª classe (convés F, a ré da quadra de squash)',ph:'Titanic third class F deck cabins passage',c:[2,1,5.75],r:9,spawn:[2,0,5.75,-PI/2],surf:[],build(g){const G=SETS.corr3g,{h,a,b,k,s,w,f,p,q,e,cp,cs,zP,zS,zk,zs}=C3G,L=[],P=[],tx=pine3T,cr=0xe6e2d6,ct=crM().ceil,Q=PI/2,D=[];G.doors=[];
 const sd=(...r)=>crSide(g,L,tx,cr,r[0],r[1],r[2],r[3],0,h,r[4],r[5]),lv=(...r)=>{crFlat(g,...r,0,linoT,1);crFlat(g,...r,h,ct,-1);},md=r=>(r[0]+r[1])/2,pm=md(p),qm=md(q);
 lv(e,k[0],p[0],p[1]);lv(s[0],f,q[0],q[1]);[a,b].forEach(r=>{lv(r[0],r[1],zP,p[0]);lv(r[0],r[1],p[1],cp);lv(r[0],r[1],cs,q[0]);lv(r[0],r[1],q[1],zS);sd(r[0],zP,r[1],zP,[0,1]);sd(r[0],zS,r[1],zS,[0,-1]);sd(r[0],cp,r[1],cp,[0,-1]);sd(r[0],cs,r[1],cs,[0,1]);});
 lv(k[0],k[1],zP,zk);lv(k[0],w,cp,q[0]);lv(k[0],k[1],q[1],zS);lv(s[0],s[1],cs,q[0]);lv(s[0],s[1],q[1],zs);
 /* paredes das travessas e portas das cabines: [x, lado (1: olha para a proa), z0, z1, portas]; entre colchetes, as que abrem */
 [[a[0],1,zP,p[0],[-9.3,-7]],[a[1],-1,zP,p[0],[[-9.3],-7]],[a[0],1,p[1],cp,[-3.4]],[a[1],-1,p[1],cp,[-3.4]],[b[0],1,zP,p[0],[-9.3,-7]],[b[1],-1,zP,p[0],[-7]],[b[0],1,p[1],cp,[-3.4]],[b[1],-1,p[1],cp,[-3.4]],[k[0],1,zP,zk,[-9.6]],[k[1],-1,zP,zk,[-10.7]],
 [s[0],1,cs,zs,[]],[s[1],-1,cs,q[0],[3.7]],[s[1],-1,q[1],zs,[]],[a[0],1,cs,q[0],[3.7]],[a[1],-1,cs,q[0],[3.7]],[a[0],1,q[1],zS,[7.4,9.7]],[a[1],-1,q[1],zS,[[7.4],9.7]],[b[0],1,cs,q[0],[[3.7]]],[b[1],-1,cs,q[0],[3.7]],[b[0],1,q[1],zS,[7.4,9.7]],[b[1],-1,q[1],zS,[7.4]],
 [k[0],1,cp,q[0],[4.4]],[w,-1,cp,q[0],[]],[k[0],1,q[1],zS,[7.4,9.7]],[k[1],-1,q[1],zS,[7.4,9.5]]].forEach(([x,n,z0,z1,ds])=>{sd(x,z0,x,z1,[n,0],ds.map(d=>[(d.length?d[0]:d)-z0,.56]));ds.forEach(d=>d.length?addDoor(g,G,x,0,d[0],n,0,'cabines'):D.push([x+n*.012,0,d,n*Q]));});
 /* paredes das passagens de proa a popa */
 sd(e,p[0],e,p[1],[1,0],[[pm-p[0],.52]]);D.push([e+.012,0,pm,Q]);sd(e,p[0],a[0],p[0],[0,1],[[.75,.56]]);D.push([e+.75,0,p[0]+.012,0]);sd(a[1],p[0],b[0],p[0],[0,1]);sd(b[1],p[0],k[0],p[0],[0,1]);[[e,a[0]],[a[1],b[0]],[b[1],k[0]]].forEach(r=>sd(r[0],p[1],r[1],p[1],[0,-1]));
 [[s[1],a[0]],[a[1],b[0]],[b[1],k[0]],[w,f]].forEach(r=>sd(r[0],q[0],r[1],q[0],[0,1]));[[s[1],a[0]],[a[1],b[0]],[b[1],k[0]],[k[1],f]].forEach(r=>sd(r[0],q[1],r[1],q[1],[0,-1]));
 sd(s[0],cs,s[1],cs,[0,1]);sd(s[0],zs,s[1],zs,[0,-1],[[.525,.52]]);D.push([md(s),0,zs-.012,PI]);sd(k[0],zP,k[1],zP,[0,1]);sd(k[0],zS,k[1],zS,[0,-1]);
 /* ligação com a escada de bombordo; mesma ordem dos vãos em esc3P; D: fundo mais curto, para os três não se cruzarem atrás das paredes */const v={h:2.05,tx,fl:linoT},wm=(k[0]+w)/2;
 sd(k[0],p[0],k[0],p[1],[-1,0],[[pm-p[0],.45]]);sd(k[0],zk,k[1],zk,[0,-1],[[.45,.43]]);sd(k[0],cp,w,cp,[0,1],[[wm-k[0],.6]]);
 crPass(g,G,k[0],0,pm,-1,0,'esc3P',{w:.8,...v});crPass(g,G,md(k),0,zk,0,-1,'esc3P',{w:.76,D:2.4,...v});crPass(g,G,wm,0,cp,0,1,'esc3P',{w:1.1,D:2.3,...v});
 /* a vante, através da antepara: escuro */sd(f,q[0],f,q[1],[-1,0]);{const o=pzVao(.8,2.05);o.position.set(f-.012,1.025,qm);o.rotation.y=-Q;g.add(o);npAt(L,[[fnB(.07,2.1,.05),cr,-.435,1.05,.01],[fnB(.07,2.1,.05),cr,.435,1.05,.01],[fnB(.94,.09,.05),cr,0,2.1,.01]],f-.012,0,qm,-Q);}
 dkSerie(g,'pinho',DKP,D);D.forEach(d=>npAt(L,[[fnB(.07,2.12,.05),DKPF,-.485,1.06,.015],[fnB(.07,2.12,.05),DKPF,.485,1.06,.015],[fnB(1.04,.07,.05),DKPF,0,2.15,.015],[fnC(.03,.03,.012,14),0xb8924a,.36,1.045,.036,Q],[new T.SphereGeometry(.026,12,8),0xb8924a,.36,1.045,.09]],d[0],0,d[2],d[3]));
 /* vaus e canos */const vz=(r,z0,z1)=>{for(let z=z0+.6;z<z1-.2;z+=1.4)L.push([fnB(r[1]-r[0],.1,.09),0xe9e6db,md(r),h-.05,z]);};[a,b].forEach(r=>{vz(r,zP,p[0]);vz(r,p[1],cp);vz(r,cs,q[0]);vz(r,q[1],zS);});vz(k,zP,zk);vz([k[0],w],cp,q[0]);vz(k,q[1],zS);vz(s,cs,q[0]);vz(s,q[1],zs);
 [[e,k[0],p],[s[0],f,q]].forEach(([x0,x1,r])=>{for(let x=x0+.5;x<x1-.2;x+=1.4)L.push([fnB(.09,.1,r[1]-r[0]),0xe9e6db,x,h-.05,md(r)]);[[.14,.045,0xe8e4da],[.27,.03,0xb98a55]].forEach(c=>P.push([fnC(c[1],c[1],x1-x0-.04,10),c[2],(x0+x1)/2,h-.16,(r===p?r[1]-c[0]:r[0]+c[0]),0,0,Q]));});
 rfAdd(g,L,crM().wd);rfAdd(g,P,p3Mat());[[md(a),-9],[md(b),-9],[md(k),-10.4],[-2,pm],[6.4,pm],[wm,.6],[-2.2,qm],[2,qm],[6.6,qm],[md(a),9],[md(b),9],[md(k),9]].forEach(l=>lampCage(l[0],h-.03,l[1],g,.6,7));}};
{const {a,b,k,s,w,f,p,q,e,cp,cs,zP,zS,zk,zs}=C3G,m=.27,F_=SETS.corr3g.surf,r=(x0,x1,z0,z1)=>F_.push([x0+m,x1-m,z0+m,z1-m,0]);
 r(e,k[0],p[0],p[1]);r(s[0],f,q[0],q[1]);[a,b].forEach(t=>{r(t[0],t[1],zP,cp);r(t[0],t[1],cs,zS);});r(k[0],k[1],zP,zk);r(k[0],w,cp,q[1]);r(k[0],k[1],q[0],zS);r(s[0],s[1],cs,zs);}
SETS.corr3g.O=V(1360,-4600,0);SETS.corr3g.spB={_:SETS.corr3g.spawn};
