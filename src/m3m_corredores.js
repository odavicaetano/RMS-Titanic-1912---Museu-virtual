/* ================= CORREDORES E ESCADAS ENTRE AS ÁREAS =================
   Só entram trechos citados em fonte: relatório britânico de 1912 (acomodações e acessos), planta do convés A redesenhada no Wikimedia Commons,
   planta geral de todos os conveses (Commons, baixa resolução) e textos sobre a Grande Escadaria, a quadra e os banhos.
   - convés A: corredor de boreste da entrada de vante até o lounge, com a porta da sala de leitura; corredor de bombordo do lounge à entrada de ré;
     portas giratórias nas duas pontas do lounge; duas portas da entrada de ré para o salão de fumar;
   - escadaria de ré: conveses A, B e C, com a recepção do restaurante e do Café Parisien no B;
   - convés C: os dois corredores que ligam a escadaria de vante à de ré;
   - escadaria de vante abaixo do convés D: lance estreito até o E e o F, com a piscina de um lado e os banhos turcos do outro;
   - escada própria da quadra de squash, do convés D ao G, passando pela galeria no F;
   - escada larga de Scotland Road (E) para o salão de jantar da 3ª classe (F).
   x aponta para a proa e z para boreste. As medidas do convés A saíram da planta (escala pelo comprimento do lounge); as outras são aproximadas. */
const CRW=0xf0ede4,CROK=0x7a4c28,CROD=0x54331a,/* carvalho das escadarias: tom fechado, como na principal */SCK=0x5a3317,SCD=0x331b0c,SCP=0x693c1e;
let _crM=null;const crM=()=>_crM||(_crM={ceil:new T.MeshStandardMaterial({color:0xf2eee2,roughness:.85,emissive:0xfff0d8,emissiveIntensity:.24}),end:new T.MeshStandardMaterial({color:0xcfc7b4,roughness:.9,emissive:0x5a4c38,emissiveIntensity:.5}),
 glass:new T.MeshStandardMaterial({color:0xcfe0e2,transparent:true,opacity:.22,roughness:.08,metalness:.1,side:DS,depthWrite:false}),wd:new T.MeshStandardMaterial({vertexColors:true,roughness:.6,side:DS,emissive:0x211d18}),
 /* madeira das escadarias: cor por peça com o veio por cima, sem o brilho cinza dos corredores */ok:triMat(woodGrainT("#cdbba4",1,1),.55,{vertexColors:true,roughness:.5,metalness:.03,side:DS,emissive:0x0d0703})});
/* plano horizontal com textura em escala de metros; up: piso (1) ou forro (-1) */
function crFlat(g,x0,x1,z0,z1,y,m,up){if(x1-x0<.02||z1-z0<.02)return;const o=new T.Mesh(new T.PlaneGeometry(x1-x0,z1-z0),m.isMaterial?m:mT(m,(x1-x0)/.8,(z1-z0)/.8));o.rotation.x=up<0?PI/2:-PI/2;o.position.set((x0+x1)/2,y,(z0+z1)/2);g.add(o);return o;}
/* parede de um andar entre dois pontos; a face visível fica à esquerda de quem vai de a para b vista de cima (z para baixo) */
function crWall(g,tx,x0,z0,x1,z1,y,h,n){const w=Math.hypot(x1-x0,z1-z0);if(w<.02)return;return wall(w,h,mT(tx,Math.max(.5,w/1.2),h/1.6),(x0+x1)/2,y+h/2,(z0+z1)/2,Math.atan2(n[0],n[1]),g);}
/* passagem aberta, sem folha: vão com guarnição e a continuação do corredor à vista; o visitante atravessa andando */
function crPass(g,s,x,y,z,nx,nz,t,o){o=Object.assign({w:1.3,h:2.2,L:2.6,tx:whiteT,fl:linoT,c:CRW,rec:1},o||{});const ry=Math.atan2(nx,nz),hw=o.w/2;holeWall(g,x,y,z,ry,hw,0,o.h);const d=G();d.position.set(x,y,z);d.rotation.y=ry;g.add(d);
 /* paredes, piso e forro escurecem até o preto no fundo: nenhuma parede fecha a passagem à vista de quem chega */
 const D=Math.max(o.L,3.2),fd=(tx,u,v,P)=>{const m=new T.MeshBasicMaterial({map:tx.isTexture?mT(tx,u,v).map:null,vertexColors:true,side:DS}),ge=new T.BufferGeometry(),A=[],U=[],C=[],I=[],N=12;for(let i=0;i<=N;i++){const t=i/N,k=.74*Math.pow(1-t,1.7);P(-t*D).forEach((p,j)=>{A.push(p[0],p[1],p[2]);U.push(t,j);C.push(k,k*.95,k*.86);});}for(let i=0;i<N;i++){const a=i*2;I.push(a,a+2,a+1,a+1,a+2,a+3);}ge.setAttribute('position',new T.Float32BufferAttribute(A,3));ge.setAttribute('uv',new T.Float32BufferAttribute(U,2));ge.setAttribute('color',new T.Float32BufferAttribute(C,3));ge.setIndex(I);d.add(new T.Mesh(ge,m));};
 const top=o.st?o.h+1.6:o.h;fd(o.tx,D/1.2,o.h/1.6,z=>[[-hw,0,z],[-hw,o.st?o.h-z*.62:o.h,z]]);fd(o.tx,D/1.2,o.h/1.6,z=>[[hw,0,z],[hw,o.st?o.h-z*.62:o.h,z]]);fd(o.fl,D/1.1,o.w/1.1,z=>[[-hw,.003,z],[hw,.003,z]]);fd({},1,1,z=>[[-hw,o.st?o.h-z*.62:o.h,z],[hw,o.st?o.h-z*.62:o.h,z]]);
 {const e=new T.Mesh(new T.PlaneGeometry(o.w+.02,top+1),crM().blk||(crM().blk=new T.MeshBasicMaterial({color:0})));e.position.set(0,(top+1)/2,-D+.01);d.add(e);}
 if(o.st){/* primeiros degraus da escada, também sumindo no escuro */const P=[],C=[],I=[],q4=(a,b,c,e,k)=>{const i=P.length/3;[a,b,c,e].forEach(p=>P.push(...p));for(let j=0;j<4;j++)C.push(k*.62,k*.42,k*.27);I.push(i,i+1,i+2,i,i+2,i+3);};for(let i=0;i<8;i++){const z=-.45-i*.27,y=i*.17,k=.8*Math.pow(1-(.45+i*.27)/D,1.7);q4([-hw,y,z],[hw,y,z],[hw,y+.17,z],[-hw,y+.17,z],k*.7);q4([-hw,y+.17,z],[hw,y+.17,z],[hw,y+.17,z-.27],[-hw,y+.17,z-.27],k*1.25);}const ge=new T.BufferGeometry();ge.setAttribute('position',new T.Float32BufferAttribute(P,3));ge.setAttribute('color',new T.Float32BufferAttribute(C,3));ge.setIndex(I);d.add(new T.Mesh(ge,new T.MeshBasicMaterial({vertexColors:true,side:DS})));}
 const L=[];[-1,1].forEach(q=>L.push([fnB(.12,o.h+.02,.05),o.c,q*(hw+.05),(o.h+.02)/2,.02],[fnB(.03,o.h,.2),o.c,q*(hw-.005),o.h/2,-.09]));L.push([fnB(o.w+.3,.14,.06),o.c,0,o.h+.07,.022],[fnB(o.w+.38,.04,.1),o.c,0,o.h+.15,.035]);rfAdd(d,L,crM().wd);
 if(o.rec){const r={p:[x,y,z],n:[nx,nz],t,wide:1};(s.doors=s.doors||[]).push(r);d.traverse(m=>{if(m.isMesh)m.userData.door=t;});}return d;}
/* porta giratória de quatro folhas (mogno, latão e vidro); gira um quarto de volta quando alguém se aproxima */
function crRevolve(g,s,x,y,z,nx,nz,t,o){const R=.76,H=2.12,d=crPass(g,s,x,y,z,nx,nz,t,Object.assign({w:1.56,h:2.3,rec:0},o||{})),wd=0x5e2c18,L=[],arc=(r,h,a)=>new T.CylinderGeometry(r,r,h,10,1,true,a-.62,1.24);
 [-1,1].forEach(q=>{L.push([arc(R+.02,.5,q*PI/2),wd,0,.25,0],[arc(R+.02,.1,q*PI/2),wd,0,H-.02,0]);[-.62,.62].forEach(a=>L.push([fnB(.05,H,.05),wd,Math.sin(q*PI/2+a)*(R+.02),H/2,Math.cos(q*PI/2+a)*(R+.02)]));
  const gl=new T.Mesh(arc(R+.02,H-.6,q*PI/2),crM().glass);gl.position.y=.5+(H-.6)/2;gl.userData.door=t;d.add(gl);});
 L.push([new T.CylinderGeometry(R+.06,R+.06,.14,24),wd,0,H+.09,0],[new T.CylinderGeometry(R+.09,R+.09,.03,24),0xb8924a,0,H+.03,0]);rfAdd(d,L,crM().wd).userData.door=t;
 const ro=G(),F=[[fnC(.03,.03,H,10),0xb8924a,0,H/2,0]];for(let k=0;k<4;k++){const a=k*PI/2+PI/4,c=Math.cos(a),n=-Math.sin(a),at=(r,yy,w,h,col,th)=>F.push([fnB(w,h,th||.04),col,c*r,yy,n*r,0,a,0]);at(R/2,.2,R-.06,.36,wd);at(R/2,H-.06,R-.06,.12,wd);at(R-.05,H/2,.07,H-.04,wd);at(.07,H/2,.07,H-.04,wd);at(R/2,1.02,R-.12,.035,0xb8924a,.055);
  const p=new T.Mesh(new T.PlaneGeometry(R-.14,H-.5),crM().glass);p.position.set(c*R/2,.38+(H-.5)/2,n*R/2);p.rotation.y=a;p.userData.door=t;ro.add(p);}
 rfAdd(ro,F,crM().wd).userData.door=t;d.add(ro);d.traverse(m=>{if(m.isMesh)m.userData.door=t;});(s.doors=s.doors||[]).push({p:[x,y,z],n:[nx,nz],t,leaf:ro,a:0,rr:1.12,wide:1});}
/* lance reto em x: n degraus de (xa, ya) a (xb, yb), centrado em zc; solid: fechado até o piso; senão, com forro inclinado */
function crFlight(L,xa,ya,xb,yb,zc,w,n,o){const rs=(yb-ya)/n,rn=(xb-xa)/n,ar=Math.abs(rn),c=o.c||CROK,r=o.r||CRW;for(let i=0;i<n;i++){const x=xa+rn*(i+.5),y=ya+rs*(i+1);L.push([fnB(ar+.03,.04,w),c,x-Math.sign(rn)*.015,y-.02,zc]);if(o.solid)L.push([fnB(ar,y-ya-.04,w-.02),r,x,ya+(y-ya-.04)/2,zc]);else L.push([fnB(.02,rs,w-.02),r,xa+rn*i+Math.sign(rn)*.01,y-rs/2-.02,zc]);if(o.nose)L.push([fnB(.035,.012,w-.04),o.nose,xa+rn*i+Math.sign(rn)*.012,y+.003,zc]);}
 if(!o.solid){const len=Math.hypot(xb-xa,yb-ya);L.push([fnB(len,.05,w),o.so||CRW,(xa+xb)/2,(ya+yb)/2-.13,zc,0,0,Math.atan2(yb-ya,xb-xa)]);[-1,1].forEach(q=>L.push([fnB(len+.05,.27,.035),o.str||r,(xa+xb)/2,(ya+yb)/2-.02,zc+q*(w/2+.012),0,0,Math.atan2(yb-ya,xb-xa)]));}}
const crStep=(xa,ya,xb,yb,n)=>p=>ya+(yb-ya)/n*Math.max(1,Math.min(n,Math.floor((p.x-xa)/(xb-xa)*n)+1));
function crTrimLine(L,x0,z0,x1,z1,y,h,n,c){const w=Math.hypot(x1-x0,z1-z0),ry=Math.atan2(n[0],n[1]),cx=(x0+x1)/2,cz=(z0+z1)/2;if(w<.05)return;[[.15,.022,.075],[.02,.034,.16],[.09,.04,h-.05]].forEach(q=>L.push([fnB(w,q[0],q[1]),c,cx+n[0]*q[1]/2,y+q[2],cz+n[1]*q[1]/2,0,ry,0]));}
/* parede com friso, interrompido nos vãos (posições ao longo da parede) */
function crSide(g,L,tx,c,x0,z0,x1,z1,y,h,n,gaps){crWall(g,tx,x0,z0,x1,z1,y,h,n);const w=Math.hypot(x1-x0,z1-z0),ux=(x1-x0)/w,uz=(z1-z0)/w;let a=0;(gaps||[]).slice().sort((p,q)=>p[0]-q[0]).concat([[w+9,0]]).forEach(q=>{const b=Math.min(w,q[0]-q[1]);if(b-a>.05)crTrimLine(L,x0+ux*a,z0+uz*a,x0+ux*b,z0+uz*b,y,h,n,c);a=Math.max(a,q[0]+q[1]);});
 (gaps||[]).forEach(q=>L.push([fnB(q[1]*2,.09,.04),c,x0+ux*q[0]+n[0]*.02,y+h-.05,z0+uz*q[0]+n[1]*.02,0,Math.atan2(n[0],n[1]),0]));}
const crLight=(g,x,y,z,i,d)=>{const l=new T.PointLight(0xffdcae,i,d,1.5);l.position.set(x,y,z);g.add(l);};
/* portas de camarote fechadas, em série: [x, y, z, rotação] */
function crCabDoors(g,L,list){const m=crM().dm||(crM().dm=new T.MeshStandardMaterial({map:doorT,roughness:.55})),im=new T.InstancedMesh(new T.PlaneGeometry(.8,1.98),m,list.length),x4=new T.Matrix4();list.forEach((q,i)=>{im.setMatrixAt(i,x4.makeRotationY(q[3]).setPosition(q[0]+Math.sin(q[3])*.012,q[1]+.99,q[2]+Math.cos(q[3])*.012));
  const n=Math.cos(q[3]);[-1,1].forEach(k=>L.push([fnB(.07,2.05,.03),CRW,q[0]+k*.435,q[1]+1.025,q[2]+n*.015]));L.push([fnB(.96,.08,.035),CRW,q[0],q[1]+2.05,q[2]+n*.017],[new T.SphereGeometry(.022,8,6),0xc9a24a,q[0]+n*.33,q[1]+.98,q[2]+n*.045]);});g.add(im);}

/* ---- convés A, boreste: da entrada de vante ao lounge (22,4 m na planta) ---- */
mkRoom('corrA','Corredor do convés A (boreste)',22.4,2.7,1.7,whiteT,carpetP,(g,w,d,h)=>{const s=SETS.corrA;crRevolve(g,s,-w/2,0,0,1,0,'lounge',{tx:oakT,fl:carpetG,c:CROK});crPass(g,s,w/2,0,0,-1,0,'escadaria',{tx:oakT,fl:linoT,c:CROK,w:1.36,h:2.3});
 stTulip(g,[-8.4,-2.8,2.8,8.4].map(x=>[x,h-.02,0]));[-7.5,0,7.5].forEach(x=>crLight(g,x,h-.55,0,.55,9));
 const L=[];for(let x=-9.8;x<=9.9;x+=2.8)[-1,1].forEach(q=>{if(q<0&&Math.abs(x+7.2)<.9)return;L.push([fnB(.12,h-.3,.03),0xe6e1d4,x,h/2,q*(d/2-.015)],[fnB(.17,.07,.045),CRW,x,h-.2,q*(d/2-.02)]);});rfAdd(g,L,crM().wd);},[['N',-7.2,'leitura']],'Titanic A deck corridor');
enrich('corrA',(g,s)=>{rfTrim(g,s,22.4,2.7,1.7);rfCeil(g,22.4,2.7,1.7,8,1);});SETS.corrA.spawn=[9.6,0,0,PI/2];

/* ---- escadaria de ré (conveses A, B e C) e corredor de bombordo do convés A ---- */
const CRE={H:2.9,n:8,xf:-.6,xl:1.8,xe:3,c:1.35,s0:1.5,s1:2.7,zw:2.78,X:4.9,Z:6.4,xa:25.7,za:-4.6};
SETS.escRe={n:'Escadaria de ré da 1ª classe (conveses A, B e C)',ph:'Titanic aft grand staircase',c:[0,6,0],r:17,spawn:[-3.6,5.8,2.6,-PI/2+.5],surf:[],build(g){const {H,n,xf,xl,xe,c,s0,s1,zw,X,Z,xa,za}=CRE,s=SETS.escRe;s.doors=[];const L=[],yT=k=>k*H,ch=H-.14,oak=triMat(woodGrainT('#5c3414',1,1),.55,{roughness:.48,metalness:.04,color:0x94664a});
 for(let k=0;k<3;k++){const y=yT(k),tx=k===2?oakT:whiteT,tc=k===2?SCK:CRW,fl=k===2?linoT:carpetG;
  /* pisos com o poço aberto acima do convés C; forros com a mesma abertura */
  if(!k)crFlat(g,-X,X,-Z,Z,y,fl,1);else{crFlat(g,-X,xf,-Z,Z,y,fl,1);crFlat(g,xf,X,-Z,-zw,y,fl,1);crFlat(g,xf,X,zw,Z,y,fl,1);}
  const cm=crM().ceil;crFlat(g,-X,xf,-Z,Z,y+ch,cm,-1);crFlat(g,xf,X,-Z,-zw,y+ch,cm,-1);crFlat(g,xf,X,zw,Z,y+ch,cm,-1);
  if(k<2){L.push([fnB(.1,.195,zw*2),tc,xf-.05,y+H-.1025,0]);[-1,1].forEach(q=>L.push([fnB(xe-xf,.195,.1),tc,(xf+xe)/2,y+H-.1025,q*(zw+.05)]));}
  const aft=k===2?[[Z-4.2,.6],[Z+4.2,.6]]:k===1?[[Z-2,.6],[Z+5.2,.6]]:[];
  crSide(g,L,tx,tc,-X,-Z,-X,Z,y,ch,[1,0],aft);crSide(g,L,tx,tc,-X,-Z,X,-Z,y,ch,[0,1]);crSide(g,L,tx,tc,-X,Z,X,Z,y,ch,[0,-1],k===2?[[X-2.6,.6]]:[]);
  crSide(g,L,tx,tc,xe,-zw,X,-zw,y,ch,[0,-1]);crSide(g,L,tx,tc,xe,zw,X,zw,y,ch,[0,1]);
  /* antepara de vante de cada bordo; no convés A, a bombordo, ela para no corredor */
  crSide(g,L,tx,tc,X,zw,X,Z,y,ch,[-1,0],k<2?[[4.6-zw,.85]]:[]);
  crSide(g,L,tx,tc,X,-Z,X,k===2?za:-zw,y,ch,[-1,0],k===0?[[Z-4.6,.85]]:[]);
  crWall(g,tx,xe,-zw,xe,zw,y,k===2?ch:H,[-1,0]);}
 /* corredor de bombordo do convés A: 20,8 m, encostado na caixa das máquinas; abre direto para a entrada, como na planta */
 {const y=yT(2);crFlat(g,X,xa,za,-zw,y,carpetP,1);crFlat(g,X,xa,za,-zw,y+ch,crM().ceil,-1);crSide(g,L,whiteT,CRW,X,za,xa,za,y,ch,[0,1]);crSide(g,L,whiteT,CRW,X,-zw,xa,-zw,y,ch,[0,-1]);crWall(g,whiteT,xa,za,xa,-zw,y,ch,[-1,0]);
  for(let x=X+2.6;x<xa-1;x+=2.6)[-1,1].forEach(q=>L.push([fnB(.12,ch-.3,.03),0xe6e1d4,x,y+ch/2,q<0?za+.015:-zw-.015])),L.push([fnB(.09,.035,-zw-za-.09),CRW,x+1.3,y+ch-.018,(za-zw)/2]);
  crRevolve(g,s,xa,y,(za-zw)/2,-1,0,'lounge',{tx:oakT,fl:carpetG,c:SCK});stTulip(g,[8,13,18,23].map(x=>[x,y+ch-.02,(za-zw)/2]));[9,16,23].forEach(x=>crLight(g,x,y+ch-.55,(za-zw)/2,.5,9));}
 /* lances: o central desce para a popa; os laterais partem do patamar de vante */
 for(let k=0;k<2;k++){const y=yT(k),ym=y+H/2,o={solid:!k,c:SCK,r:SCD,str:SCD};crFlight(L,xf,y,xl,ym,0,c*2,n,o);[-1,1].forEach(q=>{const zc=q*(s0+s1)/2;if(!k){L.push([fnB(xl-xf,H/2-.05,s1-s0),SCD,(xf+xl)/2,(H/2-.05)/2,zc]);const zo=q*(s1+.012),F=(x,y0,w,h)=>L.push([fnB(w,h,.02),SCP,x,y0+h/2,zo],[fnB(w+.07,.035,.03),SCK,x,y0,zo],[fnB(w+.07,.035,.03),SCK,x,y0+h,zo],[fnB(.035,h,.03),SCK,x-w/2-.017,y0+h/2,zo],[fnB(.035,h,.03),SCK,x+w/2+.017,y0+h/2,zo]);F(xf+.62,.22,.9,.95);F(xf+1.78,.22,.9,.95);F((xl+xe)/2,.22,.86,.95);L.push([fnB(xe-xf,.14,.03),SCK,(xf+xe)/2,.07,zo]);}crFlight(L,xl,ym,xf,y+H,zc,s1-s0,n,Object.assign({},o,{r:k?SCD:SCK}));L.push([fnB(xl-xf,.04,s0-c),SCD,(xf+xl)/2,ym-.3,q*(s0+c)/2]);});
  if(!k)L.push([fnB(xe-xl,H/2-.06,s1*2),SCD,(xl+xe)/2,(H/2-.06)/2,0]);L.push([fnB(xe-xl,.08,zw*2),SCK,(xl+xe)/2,ym-.04,0]);
  balustrade([[xf,y,-c-.04,xl,ym,-c-.04],[xf,y,c+.04,xl,ym,c+.04],[xl,ym,-s0+.04,xf,y+H,-s0+.04],[xl,ym,s0-.04,xf,y+H,s0-.04],[xl,ym,-s1,xf,y+H,-s1],[xl,ym,s1,xf,y+H,s1],[xf,y+H,-zw,xe,y+H,-zw],[xf,y+H,zw,xe,y+H,zw]].concat(k?[[xf,y+H,-s0+.04,xf,y+H,s0-.04]]:[]),g,oak);
  /* painel da antepara do patamar; no de cima, o relógio simples citado para esta escadaria */
  L.push([fnB(.05,1.9,2.3),SCK,xe-.02,ym+1.35,0],[fnB(.03,1.6,2),SCP,xe-.05,ym+1.35,0]);if(k){L.push([fnB(.05,.62,.62),SCD,xe-.07,ym+1.5,0]);const ck=new T.Mesh(new T.CircleGeometry(.24,28),new T.MeshStandardMaterial({roughness:.5,map:ctex(128,128,(x,w)=>{x.fillStyle='#f4eedd';x.fillRect(0,0,w,w);x.translate(w/2,w/2);x.strokeStyle='#2a1c10';x.lineWidth=3;x.beginPath();x.arc(0,0,58,0,7);x.stroke();x.fillStyle='#2a1c10';x.font='600 13px Georgia';x.textAlign='center';x.textBaseline='middle';['XII','I','II','III','IV','V','VI','VII','VIII','IX','X','XI'].forEach((t,i)=>{const a=i*PI/6;x.save();x.rotate(a);x.fillText(t,0,-46);x.restore();});})}));ck.position.set(xe-.1,ym+1.5,0);ck.rotation.y=-PI/2;g.add(ck);}}
 /* cúpula de ferro e vidro sobre o poço, mais simples que a de vante */
 {const y=yT(2)+ch,cx=(xf+xe)/2,rx=(xe-xf)/2,ring=new T.Mesh(new T.RingGeometry(.985,1.5,4,1,PI/4),crM().ceil);const sh=new T.Shape();sh.moveTo(-rx,-zw);sh.lineTo(rx,-zw);sh.lineTo(rx,zw);sh.lineTo(-rx,zw);sh.closePath();const ho=new T.Path();ho.absellipse(0,0,rx-.12,zw-.2,0,PI*2,true);sh.holes.push(ho);ring.geometry.dispose();ring.geometry=new T.ShapeGeometry(sh,28);ring.rotation.x=PI/2;ring.position.set(cx,y,0);g.add(ring);
  const sp=new T.SphereGeometry(1,32,8,0,PI*2,0,PI/2),dm=new T.Mesh(sp,new T.MeshStandardMaterial({color:0xf6f1dc,emissive:0xffeec6,emissiveIntensity:.42,roughness:.5,side:DS}));dm.scale.set(rx-.12,.8,zw-.2);dm.position.set(cx,y-.01,0);g.add(dm);
  const pt=(a,b)=>V(cx+Math.cos(a)*Math.sin(b)*(rx-.14),y+Math.cos(b)*.78,Math.sin(a)*Math.sin(b)*(zw-.22)),R=[],seg=(p,q,r,col)=>{const d=q.clone().sub(p),m=p.clone().add(q).multiplyScalar(.5),e=new T.Euler().setFromQuaternion(new T.Quaternion().setFromUnitVectors(V(0,1,0),d.clone().normalize()));R.push([new T.CylinderGeometry(r,r,d.length(),5),col,m.x,m.y,m.z,e.x,e.y,e.z]);};
  for(let i=0;i<12;i++)for(let j=0;j<3;j++)seg(pt(i*PI/6,PI/2*(j+.35)/3.35),pt(i*PI/6,PI/2*(j+1.35)/3.35),.018,0x3a3128);[.45,.95,PI/2].forEach((b,j)=>{for(let i=0;i<24;i++)seg(pt(i*PI/12,b),pt((i+1)*PI/12,b),j===2?.035:.014,j===2?0xb8924a:0x3a3128);});rfAdd(g,R,crM().wd);crLight(g,cx,y-.3,0,.75,12);}
 /* portas: salão de fumar (duas), restaurante e café; os corredores dos conveses B e C seguem abertos */
 const D=yT(2),B=yT(1);[-4.2,4.2].forEach(z=>addDoor(g,s,-X,D,z,1,0,'fumar'));addDoor(g,s,-2.6,D,Z,0,-1,'w:ponte:re_b');addDoor(g,s,-X,B,-2,1,0,'restaurante');addDoor(g,s,-X,B,5.2,1,0,'cafe');
 crPass(g,s,X,B,4.6,-1,0,'corredor',{fl:carpetP,L:11});[-1,1].forEach(q=>crPass(g,s,X,0,q*4.6,-1,0,'corrC',{fl:carpetP,L:11}));
 rfAdd(g,L,crM().ok);
 /* sofá encostado na antepara de ré do convés A (marcado na planta) e vime na recepção do restaurante */
 const up=(y,f)=>{const q=G();q.position.y=y;g.add(q);f(q);};up(D,q=>sofa(q,-X+.5,0,PI/2,0x2f5a3a,2.6));up(B,q=>{[[-3.5,-4.9],[2.6,-4.9]].forEach(p=>{rtab(q,p[0],p[1],.34,0xe9e4d6);armch(q,p[0]-.85,p[1],PI/2,WICK);armch(q,p[0]+.85,p[1],-PI/2,WICK);});palm(q,-4.35,-5.9);});
 [0,1].forEach(k=>stTulip(g,[[-2.8,yT(k)+ch-.02,-3.2],[-2.8,yT(k)+ch-.02,3.2]]));stTulip(g,[[-2.8,D+ch-.02,-3.2],[-2.8,D+ch-.02,3.2]]);crLight(g,-2.8,B-.9,0,.7,11);crLight(g,-2.8,B+ch-.7,0,.75,11);crLight(g,-2.9,D+ch-.7,0,.5,10);}};
{const {H,n,xf,xl,xe,c,s0,s1,zw,X,Z,xa,za}=CRE,Q=SETS.escRe.surf,m=.32;for(let k=0;k<3;k++){const y=k*H;Q.push([-X+m,xf,-Z+m,Z-m,y],[xf-.05,X-m,-Z+m,-zw-.24,y],[xf-.05,X-m,zw+.24,Z-m,y]);if(k>1)continue;Q.push(Object.assign([xf,xl,-c+.2,c-.2,crStep(xf,y,xl,y+H/2,n)],{up:1}),[xl-.02,xe-.3,-s1+.2,s1-.2,y+H/2]);[[s0+.18,s1-.18],[-s1+.18,-s0-.18]].forEach(z=>Q.push(Object.assign([xf,xl,z[0],z[1],crStep(xl,y+H/2,xf,y+H,n)],{up:1})));}
 Q.push([X-.4,xa-m,za+m,-zw-m,2*H]);
 /* corpo da escada no convés C, sofá do A e vime do B */
 Q.blk=[[-X,-X+1.05,-1.55,1.55,5.5,6.2]];[-3.5,2.6].forEach(x=>Q.blk.push([x-1.25,x+1.25,-5.4,-4.4,2.6,3.3]));Q.blk.push([-4.9,-3.95,-6.4,-5.5,2.6,3.3]);}
DSTY.escRe={t:doorT,f:0x6e4a2a,m:0};

/* ---- convés C: os dois corredores longitudinais entre a escadaria de vante e a de ré ---- */
const CRC={L:62,z:4.6,w:1.7,h:2.6};
SETS.corrC={n:'Corredores da 1ª classe (convés C)',ph:'Titanic C deck first class corridor',c:[0,1.2,0],r:34,spawn:[CRC.L/2-1.6,0,CRC.z,PI/2],surf:[-1,1].map(q=>[-CRC.L/2+.32,CRC.L/2-.32,q*CRC.z-CRC.w/2+.32,q*CRC.z+CRC.w/2-.32,0]),build(g){const s=SETS.corrC,{L:W,z:zc,w,h}=CRC,L=[],R=[],DD=[],a=W/2;s.doors=[];
 [-1,1].forEach(q=>{const z0=q*zc-w/2,z1=q*zc+w/2,gp=[];for(let x=-a+2.4;x<a-1.6;x+=3.1)gp.push(x);crFlat(g,-a,a,z0,z1,0,carpetP,1);crFlat(g,-a,a,z0,z1,h,crM().ceil,-1);
  crSide(g,L,whiteT,CRW,-a,z0,a,z0,0,h,[0,1],gp.map(x=>[x+a,.5]));crSide(g,L,whiteT,CRW,-a,z1,a,z1,0,h,[0,-1],gp.map(x=>[x+a,.5]));gp.forEach(x=>{DD.push([x,0,z0,0],[x,0,z1,PI]);R.push([fnB(.09,.035,w-.06),CRW,x+1.55,h-.018,q*zc]);});
  crWall(g,whiteT,-a,z0,-a,z1,0,h,[1,0]);crWall(g,whiteT,a,z0,a,z1,0,h,[-1,0]);crPass(g,s,-a,0,q*zc,1,0,'escRe',{fl:carpetG});crPass(g,s,a,0,q*zc,-1,0,'recepcao',{fl:carpetP});
  const T_=[];for(let x=-a+4;x<a;x+=6.2)T_.push([x,h-.02,q*zc]);stTulip(g,T_);[-22,0,22].forEach(x=>crLight(g,x,h-.5,q*zc,.75,19));});
 rfAdd(g,L,crM().wd);rfAdd(g,R,rfCeilMat());const L2=[];crCabDoors(g,L2,DD);rfAdd(g,L2,crM().wd);}};

/* ---- escadas retas de lances sobrepostos: subida e descida no mesmo lado, passagem livre no outro ---- */
function crStack(id,name,ph,N,H,o){const X=4.5,Z=1.5,xa=-1.2,xb=2.4,zi=-.3,n=14,s=SETS[id]={n:name,ph,c:[0,N*H*.45,0],r:9,spawn:o.spawn,surf:[],build(g){s.doors=[];const L=[],GR=[],NW=new Set();for(let k=0;k<N;k++){const y=k*H,top=k===N-1,ch=H-.12,tx=o.tx[k],tc=o.tc||CRW;
   if(!k)crFlat(g,-X,X,-Z,Z,0,o.fl[k],1);else{crFlat(g,-X,xa,-Z,Z,y,o.fl[k],1);crFlat(g,xb,X,-Z,Z,y,o.fl[k],1);crFlat(g,xa,xb,zi,Z,y,o.fl[k],1);}
   if(top)crFlat(g,-X,X,-Z,Z,y+ch,crM().ceil,-1);else{crFlat(g,-X,xa,-Z,Z,y+ch,crM().ceil,-1);crFlat(g,xb,X,-Z,Z,y+ch,crM().ceil,-1);crFlat(g,xa,xb,zi,Z,y+ch,crM().ceil,-1);/* testeira do piso: 5 mm abaixo do pavimento, nunca no mesmo plano dele */L.push([fnB(xb-xa,.135,.06),tc,(xa+xb)/2,y+H-.0725,zi+.03],[fnB(.06,.135,zi+Z),tc,xa-.03,y+H-.0725,(zi-Z)/2],[fnB(.06,.135,zi+Z),tc,xb+.03,y+H-.0725,(zi-Z)/2]);}
   const gp=(q,c)=>(o.gaps[k]||[]).filter(d=>d[0]===q).map(d=>[d[1]+c,d[2]||.6]),wh=top?ch:H;
   crSide(g,L,tx,tc,-X,-Z,-X,Z,y,ch,[1,0],gp('W',Z));crSide(g,L,tx,tc,X,-Z,X,Z,y,ch,[-1,0],gp('E',Z));crSide(g,L,tx,tc,-X,Z,X,Z,y,ch,[0,-1],gp('S',X));crWall(g,tx,-X,-Z,X,-Z,y,wh,[0,1]);
   if(!top)crFlight(L,xa,y,xb,y+H,(zi-Z)/2,zi+Z-.04,n,{c:o.st||SCK,r:o.ri||CRW,str:o.str||SCD,nose:0xb8924a});
   stTulip(g,[[-2.9,y+ch-.02,0]]);if(k%2===N%2||N<4)crLight(g,-2.6,y+ch-.5,.3,.75,9);else crLight(g,2.9,y+ch-.5,.3,.6,8);
   const bar=(x0,y0,x1,y1)=>{/* o corrimão do lance e o guarda-corpo do patamar chegam ao mesmo pilarete, cada um no seu plano (um sobre o lance, outro sobre o piso) */const zr=y0===y1?zi+.066:zi-.03;L.push([hrGeo(V(x0,y0+.955,zr),V(x1,y1+.955,zr),'b'),o.st||SCK]);GR.push([x0,y0,zr,x1,y1,zr]);[[x0,y0],[x1,y1]].forEach(e=>{const key=e.map(v=>v.toFixed(2)).join();if(NW.has(key))return;NW.add(key);newelL(L,e[0],e[1],zi+.02,o.st||SCK,1.08);});};
   if(!top)bar(xa,y,xb,y+H);if(k)bar(xa,y,xb,y);if(top){L.push([hrGeo(V(xa,y+.955,-Z),V(xa,y+.955,zi),'b'),o.st||SCK]);GR.push([xa,y,-Z,xa,y,zi]);}
   /* lambri de carvalho até meia altura nas paredes compridas, com almofadas; some nos vãos */
   const dd=(o.gaps[k]||[]),pn=(x,z,n,ew)=>{const r=Math.atan2(n[0],n[1]),X=x+n[0]*.012,Z_=z+n[1]*.012;L.push([fnB(.62,.76,.02),SCP,X,y+.54,Z_,0,r,0],[fnB(.8,.92,.012),SCD,X-n[0]*.004,y+.53,Z_-n[1]*.004,0,r,0]);};if(o.dado){for(let x=-X+.5;x<X-.3;x+=.8)if(!dd.some(q=>q[0]==='S'&&Math.abs(q[1]-x)<(q[2]||.6)+.42))pn(x,Z,[0,-1]);[[-X,-X+.02,xa-.05],[0,xb+.05,X]].forEach(q=>{for(let x=q[1]+.42;x<q[2]-.3;x+=.8)pn(x,-Z,[0,1]);});L.push([fnB(X*2,.05,.05),SCK,0,y+1.02,Z-.025],[fnB(xa+X,.05,.05),SCK,(xa-X)/2,y+1.02,-Z+.025],[fnB(X-xb,.05,.05),SCK,(X+xb)/2,y+1.02,-Z+.025]);}
   if(!top){L.push([hrGeo(V(xa,y+.93,-Z+.075),V(xb,y+H+.93,-Z+.075),'b'),o.st||SCK]);[.08,.36,.64,.92].forEach(t=>L.push([fnC(.009,.009,.07,8),0xb8924a,xa+(xb-xa)*t,y+H*t+.885,-Z+.035,PI/2-.5],[fnC(.024,.024,.008,12),0xb8924a,xa+(xb-xa)*t,y+H*t+.868,-Z+.005,PI/2]));}}
  o.doors(g,s,H,X,Z);grilleRun(g,GR,o.gold?grilleMat():null,.05,.93);hrIron(g,GR,.05,.915,o.gold);rfAdd(g,L,crM().ok);}};
 const m=.32;for(let k=0;k<N;k++){const y=k*H;s.surf.push([-X+m,xa,-Z+m,Z-m,y],[xb,X-m,-Z+m,Z-m,y],[xa-.05,xb+.05,zi+.28,Z-m,y]);if(k<N-1)s.surf.push(Object.assign([xa,xb,-Z+.3,zi-.2,crStep(xa,y,xb,y+H,n)],{up:1}));}
 /* no andar de cima o vão da escada fica atrás do guarda-corpo */}
/* escadaria de vante abaixo da recepção: conveses D, E e F */
crStack('escEF','Escadaria de vante da 1ª classe (conveses D, E e F)','Titanic forward staircase F deck',3,2.5,{gold:1,dado:1,tc:SCK,ri:SCD,spawn:[-3.4,2.5,.5,-PI/2],tx:[whiteT,whiteT,whiteT],fl:[linoT,linoT,linoT],gaps:[[['W',.6],['E',.6]],[['W',.6]],[['W',.5,.85],['E',.5,.85]]],doors(g,s,H,X,Z){
 addDoor(g,s,X,0,.6,-1,0,'piscina');addDoor(g,s,-X,0,.6,1,0,'turco');addDoor(g,s,-X,H,.6,1,0,'tripulacao');crPass(g,s,-X,H*2,.5,1,0,'recepcao',{fl:carpetP});crPass(g,s,X,H*2,.5,-1,0,'escSq',{fl:linoT,L:5});
 /* elevadores: param no convés E */const L=[],x=-2.1,y=H,z=Z-.03;[-.57,.57].forEach(q=>L.push([fnB(.08,2.3,.1),SCD,x+q,y+1.15,z]));L.push([fnB(1.22,.12,.1),SCD,x,y+2.3,z],[fnB(1.06,2.2,.02),0x1a1410,x,y+1.1,z]);rfAdd(g,L,crM().ok);const p=new T.Mesh(new T.PlaneGeometry(1.04,2.2),rcGateMat());rcCabBack(g,x,y+1.1,z-.03,PI,1.04);p.position.set(x,y+1.1,z-.06);p.rotation.y=PI;p.userData.door='lift';g.add(p);npGate(g,p,1.04,2.2,0x4a2c14,npWood());s.doors.push({p:[x,y,Z],n:[0,-1],t:'lift'});}});
/* escada da quadra de squash: conveses D, E, F (galeria) e G (piso da quadra) */
crStack('escSq','Escada da quadra de squash (conveses D a G)','Titanic squash racquet court',4,2.5,{dado:1,tc:SCK,ri:SCD,spawn:[-3.4,7.5,.5,-PI/2],tx:[whiteT,whiteT,whiteT,whiteT],fl:[linoT,linoT,linoT,linoT],gaps:[[['W',.5]],[['W',.5]],[],[['W',.5,.85]]],doors(g,s,H,X){
 addDoor(g,s,-X,0,.5,1,0,'squash');addDoor(g,s,-X,H,.5,1,0,'squash');crPass(g,s,-X,H*3,.5,1,0,'escEF',{fl:linoT});}});

/* ---- escada larga de Scotland Road (convés E) para o salão de jantar da 3ª classe (convés F) ---- */
SETS.esc3={n:'Escada da 3ª classe (Scotland Road ao salão de jantar)',ph:'Titanic third class dining saloon stairs',c:[0,2,0],r:10,spawn:[0,2.6,3,0],surf:[[-3.1,3.1,2.18,3.58,2.6],[-3.1,3.1,-4.4,-1.6,0],Object.assign([-3,3,-1.65,2.2,p=>2.6/14*Math.max(1,Math.min(14,Math.floor((p.z+1.6)/3.8*14)+1))],{up:1})],build(g){const s=SETS.esc3,H=2.6,X=3.3,L=[],GR=[],pt=0xe6e2d6,n=14,z0=-1.6,z1=2.2;s.doors=[];
 crFlat(g,-X,X,z1,3.9,H,redFlT,1);crFlat(g,-X,X,-4.7,z0,0,redFlT,1);crFlat(g,-X,X,z0-.9,3.9,H+2.4,crM().ceil,-1);crFlat(g,-X,X,-4.7,z0-.9,H-.1,crM().ceil,-1);
 [-1,1].forEach(q=>{crWall(g,pine3T,q*X,-4.7,q*X,3.9,0,H+2.4,[-q,0]);});crSide(g,L,pine3T,pt,-X,3.9,X,3.9,H,2.4,[0,-1],[[X,.6]]);crSide(g,L,pine3T,pt,-X,-4.7,X,-4.7,0,H-.1,[0,1],[[X,.6]]);crWall(g,pine3T,-X,z0-.9,X,z0-.9,H-.1,2.5,[0,1]);
 for(let i=0;i<n;i++){const z=z0+(z1-z0)*(i+.5)/n,y=H*(i+1)/n;L.push([fnB(X*2-.1,.04,.3),0x634022,0,y-.02,z-.015],[fnB(X*2-.1,H/n,.02),pt,0,y-H/n/2-.02,z0+(z1-z0)*i/n+.01],[fnB(X*2-.1,.012,.03),0xb8924a,0,y+.003,z0+(z1-z0)*i/n+.012]);}
 const len=Math.hypot(z1-z0,H),an=-Math.atan2(H,z1-z0);[-X+.08,-1.05,1.05,X-.08].forEach((x,j)=>{const mid=j%3>0;L.push([fnB(.085,.07,len),0x634022,x,H/2+.96,(z0+z1)/2,an],[fnC(.042,.042,len,14),0x634022,x,H/2+1.0,(z0+z1)/2,PI/2+an]);if(mid){GR.push([x,0,z0,x,H,z1]);newelL(L,x,0,z0-.02,0x634022,1.08);newelL(L,x,H,z1+.02,0x634022,1.08);}else [.1,.5,.9].forEach(t=>L.push([fnB(.1,.03,.03),0xb8924a,x+(x<0?-.05:.05),H*t+.9,z0+(z1-z0)*t]));});
 /* lambri de pinho em almofadas nos dois patamares */
 {const pn=(x,y,z,n)=>L.push([fnB(.78,.84,.012),0xcfc8b6,x+n[0]*.008,y+.56,z+n[1]*.008,0,Math.atan2(n[0],n[1]),0],[fnB(.66,.72,.02),0xf0ecdf,x+n[0]*.012,y+.56,z+n[1]*.012,0,Math.atan2(n[0],n[1]),0]);[-1,1].forEach(q=>{[-4.2,-3.3,-2.4].forEach(z=>pn(q*X,0,z,[-q,0]));pn(q*X,H,3.0,[-q,0]);[1.15,2.05,2.9].forEach(x=>{pn(q*x,0,-4.7,[0,1]);pn(q*x,H,3.9,[0,-1]);});L.push([fnB(.05,.05,3),0x634022,q*(X-.02),1.04,-3.2],[fnB(.05,.05,1.6),0x634022,q*(X-.02),H+1.04,3.1],[fnB(X-.62,.05,.05),0x634022,q*(X+.62)/2,1.04,-4.68],[fnB(X-.62,.05,.05),0x634022,q*(X+.62)/2,H+1.04,3.88]);});}
 grilleRun(g,GR,null,.05,.93);
 stTulip(g,[[-1.6,H+2.38,1.9],[1.6,H+2.38,1.9],[-1.6,H-.12,-3.6],[1.6,H-.12,-3.6]]);crLight(g,0,H+1.95,2.2,.7,10);crLight(g,0,H-.6,-3.6,.6,8);addDoor(g,s,0,H,3.9,0,-1,'tripulacao');addDoor(g,s,0,0,-4.7,0,1,'jantar');rfAdd(g,L,crM().ok);}};
SETS.esc3.surf.blk=[[-1.14,-.96,-1.6,2.2],[.96,1.14,-1.6,2.2]];DSTY.esc3={t:doorPineT,f:0xd8d4c6,m:0};DSTY.escSq={t:doorT,f:0x8a6a48,m:0};
['corrA','escRe','corrC','escEF','escSq','esc3'].forEach((id,i)=>{SETS[id].O=V(-400+i*160,-1800,0);});
Object.assign(DLBL,{corrA:'Corredor do convés A',escRe:'Escadaria de ré',corrC:'Corredores do convés C',escEF:'Escadaria de vante (conveses D, E e F)',escSq:'Escada da quadra de squash',esc3:'Escada para o salão da 3ª classe','w:ponte:re_b':'Passeio do convés A','w:caldeiras:entrada3':'Entrada da 3ª classe (popa)','w:caldeiras:entG3':'Entrada da 3ª classe (popa)','w:caldeiras:entF3':'Entrada da 3ª classe (popa)'});
/* recepção: arco para o vestíbulo atrás da escadaria (dali saem o lance para o convés E e a passagem de vante) e topo de boreste para o convés C */
enrich('recepcao',(g,s)=>{crPass(g,s,-9,0,-4.55,1,0,'escEF',{fl:linoT,w:1.3});s.doors.filter(d=>d.t==='escadaria'&&d.p[2]>0).forEach(d=>d.t='corrC');});
/* quadra: porta no piso (convés G) e na galeria (convés F) */
enrich('squash',(g,s)=>{addDoor(g,s,4.6,0,2.25,-1,0,'escSq');addDoor(g,s,4.6,2.76,-1.5,-1,0,'escSq');});
SETS.squash.surf.push([3.35,4.28,-2.7,2.7,2.76]);
/* lounge: portas giratórias dos dois corredores (chamada na montagem da sala, antes dos rodapés) */
function crLounge(g){const s=SETS.lounge;crRevolve(g,s,9,0,3,-1,0,'corrA',{fl:carpetP,c:CROK});crRevolve(g,s,-9,0,-4.5,1,0,'escRe',{fl:carpetP,c:CROK});}
LIFT.forEach(q=>{if(q[0]==='C'){q[1]='Convés C - corredores da 1ª classe';q[2]='corrC';}if(q[0]==='E'){q[1]='Convés E - escada para a piscina e os banhos (F)';q[2]='escEF';}});
