/* ================= BANHOS ELÉTRICOS (convés F, bombordo) =================
   The Shipbuilder, 1911: "two electric bathrooms", junto dos banhos turcos. A planta do convés F da mesma revista (Plate 5) traz duas salas com o letreiro "elect. b. rm",
   lado a lado, a bombordo, ao longo da passagem que sai do pé da escadaria. O aparelho segue as duas fotos da revista (Figs. 132 e 133, só consultadas), uma com ele aberto e outra em uso:
   banco de carvalho com dois painéis, travessas e recorte embaixo; tampa forrada de claro com fileiras de lâmpadas; capa escura arredondada com janela; apoio de cabeça inclinado com almofada;
   quatro projetores de lâmpada, que ficam por fora da tampa quando ela está fechada. Lado das portas, acabamento das salas, luzes e medidas são reconstrução. Nenhum outro móvel foi
   acrescentado, porque nenhuma fonte consultada mostra a sala. x aponta para a proa e z para boreste. */
const BE={h:2.38,x0:-1.9,x1:1.95,xp:4.9,zf:-6.7,Q:[[-5.4,-2.72],[-2.68,0]],dz:1.95,c:-.35};
/* projetor de lâmpada: caixa com lente na frente (+z) e chaminé preta em cima; origem na base */
function beProj(L,x,y,z,ry){const k=0x1d1d1f,b=0xa98a4c;npAt(L,[[fnB(.15,.42,.13),k,0,.21,0],[fnB(.13,.4,.012),b,0,.21,.066],[fnB(.115,.375,.014),0x26231f,0,.21,.068],[fnC(.04,.04,.012,22),0xe4e0cc,0,.27,.076,PI/2],[new T.TorusGeometry(.043,.006,6,22),b,0,.27,.08],[fnC(.028,.028,.02,16),b,0,.09,.078,PI/2],[fnC(.062,.062,.14,22),k,0,.49,0],[fnC(.067,.067,.012,22),0x3a3a3c,0,.44,0],[fnC(.067,.067,.012,22),0x3a3a3c,0,.55,0],[fnC(.03,.062,.02,22),k,0,.57,0],[fnB(.2,.012,.012),b,0,.33,.02]],x,y,z,ry);}
/* aparelho com 1,95 m de banco, cabeceira em -x e frente em +z; ab = tampa aberta */
function beAp(g,x,z,ab){const L=[],o=0x7d4a22,oD=0x53300f,oE=0x3a210c,br=0xb8924a,q=PI/2,W=.8,X=.975,Y=.8;
 L.push([fnB(2,.035,W+.05),o,0,Y,0],[fnB(1.95,.36,W),o,0,.61,0]);[-1,1].forEach(s=>{[-.485,.485].forEach(u=>L.push([fnB(.86,.25,.012),oE,u,.61,s*(W/2+.001)],[fnB(.8,.19,.014),oD,u,.61,s*(W/2+.003)]));L.push([fnB(1.86,.035,.04),o,0,.15,s*(W/2-.05)]);
  [-.14,-.05,.05,.14].forEach(u=>L.push([fnC(.055,.055,.02,20),o,u,.43,s*(W/2-.02),q]));[-.8,.8].forEach(u=>L.push([fnC(.06,.06,.02,20),o,u,.43,s*(W/2-.02),q]));
  [-1,1].forEach(e=>L.push([fnB(.075,.76,.075),o,e*(X-.03),.4,s*(W/2-.03)],[fnB(.09,.05,.08),o,e*(X-.005),.06,s*(W/2-.03),0,0,e*.35],[fnB(.1,.03,.085),oD,e*(X+.015),.016,s*(W/2-.03)]));});[-1,1].forEach(e=>L.push([fnB(.04,.035,W-.1),o,e*(X-.05),.15,0]));L.push([fnB(.05,.02,.012),br,0,Y-.03,W/2+.012],[fnC(.01,.01,.03,10),br,0,Y-.05,W/2+.02,q]);
 /* cabeceira inclinada com almofada e dois tirantes */npAt(L,[[fnB(.5,.03,.62),o],[fnB(.5,.035,.04),oD,0,.01,.31],[fnB(.5,.035,.04),oD,0,.01,-.31]],-1.17,.905,0,0,0,-.42);[-.27,.27].forEach(v=>L.push([fnC(.011,.011,.68,8),oE,-1.18,.68,v,0,0,.52]));npAt(L,[[leiPil(.3,.52,.11,1.7,1),0x5b3a24]],-1.12,.915,0,0,0,-.42);
 if(ab){/* cama de ripas claras e tampa aberta para trás, forrada de claro */L.push([fnB(1.6,.008,W-.12),0xb98a55,.14,Y+.021,.01]);[-.02,.42].forEach(u=>L.push([fnB(.3,.004,.1),0x2a1c10,u,Y+.027,-.2]));const y0=Y+.02,H=.72,D=.34,zb=-W/2-.02;L.push([fnB(1.62,H,.02),0x3c352c,.14,y0+H/2,zb-D+.18],[fnB(1.56,H-.05,.006),0xe6e6dc,.14,y0+H/2,zb-D+.194]);[-1,1].forEach(e=>L.push([fnB(.02,H,D),0x3c352c,.14+e*.8,y0+H/2,zb-D/2+.17],[fnB(.006,H-.05,D-.03),0xdcdcd0,.14+e*.786,y0+H/2,zb-D/2+.175]));L.push([fnB(1.62,.02,D),0x3c352c,.14,y0+H-.01,zb-D/2+.17],[fnB(1.66,.03,.03),0x241f19,.14,y0+H,zb+.17],[fnB(.012,.2,.13),0xf1efe6,.92,y0+.5,zb+.03],[fnB(.012,.13,.13),0xf1efe6,.92,y0+.2,zb+.03],[fnC(.012,.012,.16,8),0x241f19,.14,y0+H+.03,zb+.17,0,0,q]);
  const zi=zb-D+.2,lb=[];for(let j=0;j<5;j++){L.push([fnC(.004,.004,1.5,6),0xa9a48c,.14,y0+.1+j*.13,zi,0,0,q]);for(let i=0;i<8;i++){const u=-.55+i*.197+(j%2)*.03,v=y0+.1+j*.13;L.push([fnC(.013,.016,.035,12),br,u,v,zi+.018,q]);lb.push([u,v,zi+.062]);}}
  const im=new T.InstancedMesh(new T.SphereGeometry(.022,14,10).scale(1,1,1.35),new T.MeshStandardMaterial({color:0xf3dfb4,roughness:.12,metalness:.1,emissive:0x6a4a18,emissiveIntensity:.35}),lb.length),m=new T.Matrix4();lb.forEach((p,i)=>im.setMatrixAt(i,m.makeTranslation(x+p[0],p[1],z+p[2])));im.frustumCulled=false;g.add(im);
  /* toalha na ponta da tampa */L.push([fnPad(.05,.34,.3,.02),0xcfd3cc,-.68,y0+.5,zb+.05,0,0,.1]);
  [[1.32,.34,.4],[1.42,-.12,.9],[1.3,-.52,1.2],[-1.5,.46,-.5]].forEach(p=>beProj(L,p[0],0,p[1],p[2]));}
 else{/* capa fechada: contorno arredondado, com a ponta da cabeceira inclinada */const S=new T.Shape(),w=.38,H=.6,r=.22;S.moveTo(-w,0);S.lineTo(-w,H-r);S.quadraticCurveTo(-w,H,-w+r,H);S.lineTo(w-r,H);S.quadraticCurveTo(w,H,w,H-r);S.lineTo(w,0);const cap=(l,sx,c,dx)=>{const G_=new T.ExtrudeGeometry(S,{depth:l,bevelEnabled:false,curveSegments:10}),p=G_.attributes.position;for(let i=0;i<p.count;i++){const X_=p.getZ(i),y_=p.getY(i)*sx,z_=-p.getX(i)*sx;p.setXYZ(i,-.72+dx+X_+(X_<l/2?y_*.42:0),Y+.02+y_,z_);}G_.computeVertexNormals();L.push([G_,c,0,0,0]);};
  cap(1.66,1,0x4b463e,0);cap(.03,1.025,0x2b2620,-.015);cap(.02,.9,0xd9d9d0,-.02);
  [-1,1].forEach(s=>{L.push([fnB(.3,.3,.012),0xcdbf96,.02,Y+.27,s*.386],[fnB(.22,.22,.014),0x17181a,.02,Y+.27,s*.388]);});L.push([fnB(1.6,.02,.8),0x2b2620,.14,Y+.025,0]);
  /* lentes viradas para dentro da capa */beProj(L,.62,Y+.03,.46,PI);beProj(L,.62,Y+.03,-.46,0);beProj(L,-.35,Y+.03,-.46,0);beProj(L,1.02,Y+.03,0,-q);
  L.push([fnC(.022,.026,.05,14),0x1d1d1f,.74,.6,W/2+.02,q],[new T.TubeGeometry(new T.CatmullRomCurve3([V(.7,1.12,.54),V(.82,1.02,.58),V(.86,.78,.52),V(.74,.6,.45)]),18,.005,6,false),0xe6e2d4,0,0,0]);}
 const o_=new T.Mesh(fnMerge(L),p3Mat());o_.position.set(x,0,z);g.add(o_);}
Object.assign(DLBL,{banEl:'Banhos elétricos'});DOORS['banEl|escEF']=['quatro',0xe9e6dc,DKB,'banEl'];
SETS.banEl={n:'Banhos elétricos (convés F, bombordo)',ph:'Olympic electric bath 1911',c:[1,1,-2.8],r:8,spawn:[3.45,0,-1.75,.35],surf:[],build(g){const s=SETS.banEl,{h,x0,x1,xp,zf,Q,dz,c}=BE,L=[],tx=whiteT,cr=CRW,q=PI/2,ct=crM().ceil,zs=Q[0][0];s.doors=[];const sd=(a,b,p,r,m,gp)=>crSide(g,L,tx,cr,a,b,p,r,0,h,m,gp);
 crFlat(g,x1,xp,zf,0,0,linoT,1);crFlat(g,x0,x1,zs,0,0,linoT,1);crFlat(g,x1,xp,zf,0,h,ct,-1);crFlat(g,x0,x1,zs,0,h,ct,-1);
 sd(xp,zf,xp,0,[-1,0]);sd(x1,0,xp,0,[0,-1],[[1.5,.65]]);crPass(g,s,3.45,0,0,0,-1,'escEF',{w:1.2,h:2.1,tx:whiteT,fl:linoT});
 /* fim da passagem: duas portas das salas pequenas junto do casco, de letreiro duvidoso, fechadas */sd(x1,zf,xp,zf,[0,1],[[1.9,.56]]);sd(x1,zf,x1,zs,[1,0],[[.65,.56]]);srFecha(g,L,x1+1.9,zf+.012,0,'quatro',0xe9e6dc,CRW);srFecha(g,L,x1+.012,zf+.65,q,'quatro',0xe9e6dc,CRW);
 Q.forEach(([a,b],i)=>{const zc=a+dz;srVao(g,L,tx,cr,'x',x1,a,b,zc-.45,zc+.45,h);sd(x0,a,x0,b,[1,0]);sd(x0,a,x1,a,[0,1]);sd(x0,b,x1,b,[0,-1]);
  /* folha aberta para dentro */const zl=zc+.5;L.push([fnB(.88,2.02,.03),0xe9e6dc,x1-.52,1.02,zl]);dkSerie(g,'quatro',0xe9e6dc,[[x1-.52,0,zl-.018,PI],[x1-.52,0,zl+.018,0]]);
  beAp(g,c,a+.75,!i);stTulip(g,[[0,h-.02,zc]]);crLight(g,0,h-.5,zc,.75,7);});
 stTulip(g,[[3.45,h-.02,-2]]);stTulip(g,[[3.45,h-.02,-5]]);crLight(g,3.45,h-.5,-3.4,.7,8);rfAdd(g,L,crM().wd);}};
{const {x0,x1,xp,zf,Q,dz,c}=BE,m=.27,F_=SETS.banEl.surf;F_.push([x1+m,xp-m,zf+m,-m,0]);SETS.banEl.surf.blk=[];Q.forEach(([a,b],i)=>{F_.push([x0+m,x1-m,a+m,b-.2,0],[x1-m-.02,x1+m+.02,a+dz-.25,a+dz+.25,0]);SETS.banEl.surf.blk.push([c-1.55,c+(i?1.25:1.65),a,a+(i?1.45:1.35),-.2,1.5],[x1-1.05,x1,a+dz+.3,b,-.2,2]);if(!i)SETS.banEl.surf.blk.push([c-1.7,c-1.3,a+.95,a+1.45,-.2,1]);});}
SETS.banEl.O=V(1360,-3800,0);SETS.banEl.spB={_:SETS.banEl.spawn};
/* saída no pé da escadaria, no convés F: os banhos elétricos ficam a bombordo */
enrich('escEF',(g,s)=>crPass(g,s,-2.9,0,-1.5,0,1,'banEl',{w:1.2,h:2.1,tx:whiteT,fl:linoT}));
