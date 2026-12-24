/* ---- proa, sob o castelo: cozinha, refeitórios da tripulação e sala do molinete ----
   Documentado (relatório britânico de 1912): cozinha da tripulação e refeitórios separados de marinheiros e foguistas no convés C, sob o castelo; máquinas a
   vapor do molinete no mesmo convés, mais a vante. Nada do que está neste arquivo tem inventário conhecido: mobília, equipamento, pilares, longarinas,
   canos, dutos e sarilhos são tipos comuns de navio da época, postos como aproximação histórica. Nenhuma porta, escada ou passagem nova. */
(function(){if(!GL||!CMD.mess||!CMD.wind)return;const W=WALK.caldeiras,CY=21.35,hw=x=>hb(x,CY+1)-.16,{wd,dk,br,st,zn,cu,pt}=TRPK,ir=0x34373a,rd=0x9a2a22,gn=0x2f3b33,tn=0xbfc3c6,rp=0xa8966c,B=[];
 /* ponto junto ao costado, com a frente virada para dentro do navio e a parede acompanhando a curva do casco */
 const cs=(x,s,d)=>{const k=(hw(x+.3)-hw(x-.3))/.6,n=Math.hypot(k,1),nx=k/n,nz=-s/n;return{x:x+nx*d,z:s*hw(x)+nz*d,ry:Math.atan2(nx,nz)};};
 const blk=(x0,x1,s,z0,z1)=>B.push([x0,x1,s>0?z0:-z1,s>0?z1:-z0]);
 const pilar=(L,x,z,yt)=>{L.push([fnC(.055,.055,yt-CY,16),0xc4bca8,x,(CY+yt)/2,z],[fnC(.12,.13,.03,20),ir,x,CY+.018,z],[fnC(.075,.09,.07,16),0xb4ac98,x,CY+.06,z],[fnC(.1,.06,.09,16),0xb4ac98,x,yt-.05,z],[fnB(.24,.02,.24),0xb4ac98,x,yt-.005,z]);for(let i=0;i<6;i++){const a=i*PI/3;L.push([fnC(.011,.011,.02,6),st,x+Math.cos(a)*.1,CY+.04,z+Math.sin(a)*.1]);}B.push([x-.14,x+.14,z-.14,z+.14]);};
 /* longarina em T sob os vaus, com rebites */
 const viga=(L,x0,x1,z,y)=>{const w=x1-x0,x=(x0+x1)/2;L.push([fnB(w,.17,.018),0xc4bca8,x,y-.085,z],[fnB(w,.018,.15),0xb8b09c,x,y-.175,z]);for(let q=x0+.3;q<x1;q+=.6)L.push([fnC(.012,.012,.036,6),0xa8a08c,q,y-.06,z,PI/2]);};
 const cano=(L,x0,x1,z,y,r,c,sup)=>{L.push([fnC(r,r,x1-x0,12),c,(x0+x1)/2,y,z,0,0,PI/2]);for(let q=x0+.7;q<x1;q+=2.4)L.push([fnC(r*1.5,r*1.5,.04,14),fnDark(c,.85),q,y,z,0,0,PI/2],[fnB(.03,sup-y,.012),st,q+.5,(y+sup)/2,z],[fnB(.03,.014,r*2.6),st,q+.5,y-r-.004,z]);};
 const saco=(L,x,z,H,k,ry,y)=>sacAdd(L,x,z,H,k,ry,null,CY+(y||0));
 const barril=(L,x,z,k)=>{L.push([fnTorn('barril',[[0,.02],[.21,.02],[.215,0],[.225,0],[.262,.2],[.275,.36],[.262,.52],[.225,.72],[.215,.72],[.21,.695],[0,.695]],22),k%2?0x8a6238:0x7a5430,x,CY,z,0,k]);[.06,.2,.52,.66].forEach(y=>L.push([new T.TorusGeometry(y>.1&&y<.6?.264:.236,.009,5,26),ir,x,CY+y,z,PI/2]));};
 const caixa=(L,x,y,z,w,h,d,ry)=>npAt(L,[[fnB(w,h,d),0xa98450,0,h/2,0],...[-1,1].flatMap(e=>[[fnB(.05,h+.006,d+.02),0x8a6838,e*(w/2-.05),h/2,0],[fnB(w+.004,.012,d+.016),0x7a5a30,0,h/2+e*h*.17,0]])],x,CY+y,z,ry);
 /* ======== cozinha e refeitórios ======== */
 {const g=CMD.mess.g,L=[],YT=24.4,YB=YT-.24,XA=99.2,XF=112.5,GX1=104.48;
  [-1,1].forEach(s=>{
   /* armários baixos de rancho ao longo do costado, com radiadores a vapor entre eles */
   for(let i=0;i<9;i++){const x=101.75+i*.86,p=cs(x,s,.12);if(i===2||i===6){const q=[];for(let k=0;k<9;k++)q.push([fnPad(.052,.66,.15,.02),0x8d8a7c,-.26+k*.065,.44,.1]);q.push([fnC(.017,.017,.66,10),0x8d8a7c,0,.15,.1,0,0,PI/2],[fnC(.016,.016,.14,10),br,.33,.07,.1],[new T.TorusGeometry(.034,.006,6,16),0x3a2412,.33,.19,.1,PI/2]);npAt(L,q,p.x,CY,p.z,p.ry);continue;}
    const q=[[fnB(.82,.84,.4),0x7c6a4c,0,.48,.2],[fnB(.78,.07,.36),dk,0,.035,.19],[fnB(.86,.03,.45),wd,0,.915,.215]];[-1,1].forEach(e=>{q.push([fnB(.375,.7,.016),0x8f7b59,e*.2,.48,.407],[fnB(.27,.56,.006),0x78664a,e*.2,.48,.417],[fnC(.011,.011,.028,10),br,e*.045,.52,.425,PI/2]);[.62,.65,.68].forEach(y=>q.push([fnB(.14,.008,.006),0x463a28,e*.2,y,.422]));});
    /* por cima: marmitas de rancho, lampião ou pilha de pratos */
    if(i%3===0)[-.2,.12].forEach((o,k)=>q.push([fnC(.105,.095,.2,20),tn,o,1.03,.2],[fnC(.108,.108,.018,20),fnDark(tn,.85),o,1.135,.2],[new T.TorusGeometry(.1,.005,6,18,PI),ir,o,1.13,.2]));
    else if(i%3===1)for(let k=0;k<7;k++)q.push([fnTorn('pratoR',[[0,.002],[.072,.002],[.086,.008],[.112,.02],[.112,.014],[0,0]],20),0xf1eee4,-.1,.93+k*.013,.2]);
    else q.push([fnC(.07,.085,.05,16),br,.1,.955,.2],[fnC(.045,.055,.15,16),0xe8e0c4,.1,1.055,.2],[fnC(.028,.05,.05,14),br,.1,1.155,.2],[new T.TorusGeometry(.06,.004,6,18,PI),br,.1,1.17,.2]);
    npAt(L,q,p.x,CY,p.z,p.ry);}
   for(let x=101.3;x<109;x+=1)blk(x,x+1,s,hw(x+.5)-.62,hw(x)+.3);
   /* aparador de louça na antepara de vante; casacos de oleado nas laterais do tronco da escotilha */
   trpAparador(L,XF-.02,CY,s*4.7,-PI/2);blk(XF-.6,XF+.05,s,4.1,5.3);
   npRack(L,109.25,CY+1.74,s*2.075,s>0?0:PI,1.15,s>0?[{coat:{t:'sobretudo',c:0x2a2d2c,s:1}},{hat:'boina',c:0x2b2a28,tilt:.1},{coat:{t:'paleto',c:0x28344a,s:2}}]:[{coat:{t:'paleto',c:0x4a4238,s:3}},{hat:'boina',c:0x4a453c,tilt:-.1},{coat:{t:'camisa',c:0x5a6470,s:2}}]);
   npRack(L,110.75,CY+1.74,s*2.075,s>0?0:PI,1.15,[{coat:{t:'camisa',c:s>0?0x3a4a62:0x6a6258,s:1}},{coat:{t:'sobretudo',c:s>0?0x24282a:0x3a3630,s:2}},{hat:'boina',c:0x2f2c28,tilt:.1}]);
   /* tomada de incêndio na antepara de ré */trpMang(L,XA+.03,s*4.7,1,PI/2,CY);
   /* pilares e longarinas do convés do castelo, onde não cortam as mesas nem o caminho das portas */
   [4.15,6.5].forEach(z=>viga(L,XA,XF,s*z,YB));[[107.6,4.15],[107.6,6.5],[101.05,4.15],[110.9,4.15]].forEach(q=>pilar(L,q[0],s*q[1],YB-.18));
   /* vapor isolado e rede de incêndio no teto, eletroduto e duto de ventilação com bocas */
   cano(L,XA,XF,s*2.5,YB-.13,.06,0xe0dac8,YB);cano(L,XA,XF,s*2.8,YB-.1,.035,rd,YB);
   L.push([fnB(9.2,.26,.42),pt,XA+4.9,YB-.15,s*7.35]);for(let x=XA+1;x<109;x+=1.15)L.push([fnB(.024,.275,.435),fnDark(pt,.82),x,YB-.15,s*7.35]);for(let x=XA+1.6;x<108.6;x+=2.3){L.push([fnB(.36,.16,.012),st,x,YB-.15,s*7.135]);for(let k=0;k<4;k++)L.push([fnB(.32,.008,.026),ir,x,YB-.21+k*.038,s*7.128,s*-.5]);}
  });
  /* água quente a boreste do vão da cozinha; a bombordo, filtro de água de barro sobre armário */
  trpTina(L,GX1+.005,CY,1.13,PI/2,1.3);B.push([GX1,GX1+.62,.66,1.62]);
  npAt(L,[[fnB(.7,.8,.42),0x7c6a4c,0,.42,.22],[fnB(.76,.03,.48),wd,0,.835,.24],[fnB(.6,.62,.012),0x8f7b59,0,.44,.436],[fnC(.012,.012,.03,10),br,.24,.5,.45,PI/2],[fnTorn('filtro',[[0,0],[.13,0],[.15,.03],[.155,.3],[.15,.34],[.165,.35],[.165,.37],[.15,.38],[.155,.62],[.12,.66],[.05,.68],[.05,.7],[.03,.72],[0,.72]],26),0xb9a98a,-.08,.85,.22],[fnC(.011,.011,.09,10),br,-.08,.93,.4,PI/2],[fnB(.045,.009,.012),br,-.08,.955,.42]],GX1+.005,CY,-1.13,PI/2);[-.02,.1,.22].forEach((o,i)=>fkMug(L,GX1+.24+.06*(i%2),CY+.85,-1.13-.2-o*.0-i*.0+(i-1)*.0-.02-i*.09,0xf1eee4,i));B.push([GX1,GX1+.62,-1.62,-.66]);
  /* baldes de incêndio na face de ré do tronco da escotilha */
  L.push([fnB(.29,.035,1.5),dk,108.36,CY+.97,0]);[-.55,.55].forEach(z=>L.push([fnB(.24,.03,.03),dk,108.38,CY+.94,z],[fnB(.03,.2,.03),dk,108.47,CY+.86,z]));[-.5,-.17,.17,.5].forEach(z=>trpBalde(L,108.35,CY+.99,z,rd));B.push([108.1,108.5,-.8,.8]);
  /* paiol ripado de mantimentos no canto de vante a boreste: divisória de sarrafos, com barris, sacos e caixas à vista */
  {const X0=109.7,Z0=6.0,Z1=hw(X0)-.05,X1=XF,y1=CY+2.1;const rip=(ax,a,b,f)=>{const n=Math.round((b-a)/.15);for(let i=0;i<=n;i++){const u=a+(b-a)*i/n;L.push(ax==='x'?[fnB(.055,2.06,.022),wd,u,CY+1.05,f]:[fnB(.022,2.06,.055),wd,f,CY+1.05,u]);}[.12,1.05,2.06].forEach(y=>L.push(ax==='x'?[fnB(b-a+.06,.075,.04),dk,(a+b)/2,CY+y,f+.028]:[fnB(.04,.075,b-a+.06),dk,f+.028,CY+y,(a+b)/2]));};rip('x',X0,X1-.03,Z0);rip('z',Z0,Z1,X0);
   [[X0,Z0],[X0,Z1]].forEach(q=>L.push([fnB(.08,YB-CY-.18,.08),dk,q[0],(CY+YB-.18)/2,q[1]]));barril(L,110.15,6.5,1);barril(L,110.15,7.1,2);barril(L,110.72,6.5,3);saco(L,110.7,7.2,.62,1,.4);saco(L,111.2,7.3,.6,2,1.4);saco(L,110.95,7.85,.58,3,2);caixa(L,111.7,0,6.45,.7,.42,.5,.05);caixa(L,111.72,.42,6.47,.6,.36,.46,-.12);caixa(L,112.0,0,7.25,.6,.4,.5,PI/2);caixa(L,111.62,.78,6.46,.4,.24,.32,.2);B.push([X0-.12,X1+.2,Z0-.12,10]);}
  /* canto de bombordo: cabide corrido, botas de borracha e banco para calçar */
  npRack(L,XF-.005,CY+1.76,-7.0,-PI/2,1.9,[{coat:{t:'sobretudo',c:0x24282a,s:1}},{hat:'boina',c:0x33302c,tilt:-.1},{coat:{t:'paleto',c:0x33383f,s:3}},{coat:{t:'camisa',c:0x6a6258,s:2}},{hat:'boina',c:0x4a453c,tilt:.12},{coat:{t:'sobretudo',c:0x2f3a36,s:2}}]);
  [-6.35,-6.7,-7.3,-7.65].forEach((z,i)=>[-1,1].forEach(q=>npAt(L,npShoe(i%2?0x241c17:0x1b1b1c,q),XF-.24,CY,z+q*.066,-PI/2+q*.06)));
  npAt(L,[[fnB(1.9,.045,.32),wd,0,.44,0],...[-.8,.8].map(x=>[fnB(.05,.42,.28),dk,x,.21,0]),[fnB(1.6,.06,.03),dk,0,.2,0]],XF-.95,CY,-7.0,PI/2);sitAdd(g,XF-.95,CY,-7,-PI/2,1.9,.465);B.push([XF-1.15,XF+.1,-8,-6]);
  /* cozinha: cepo de carne com cutelo, latões de farinha sob o passa-pratos, varal de panelas, prateleiras altas e estrado de madeira no piso */
  npAt(L,[[fnC(.23,.23,.5,22),0xb08a5a,0,.55,0],[new T.TorusGeometry(.232,.01,6,28),ir,0,.7,0,PI/2],[new T.TorusGeometry(.232,.01,6,28),ir,0,.4,0,PI/2],...[0,1,2].map(i=>[fnC(.035,.03,.32,10),dk,Math.cos(i*2.1)*.14,.16,Math.sin(i*2.1)*.14]),[fnB(.2,.1,.006),tn,-.05,.85,.03,.1,.6],[fnC(.014,.014,.13,10),dk,.09,.87,-.07,PI/2,0,-.6]],103.95,CY,1.33,0);
  [[103.15,1.45],[103.15,1.12]].forEach((q,i)=>L.push([fnC(.15,.14,.5,22),i?zn:tn,q[0],CY+.26,q[1]],[fnC(.156,.156,.035,22),fnDark(zn,.85),q[0],CY+.525,q[1]],[fnC(.02,.02,.03,10),ir,q[0],CY+.555,q[1]]));B.push([102.95,104.3,.9,1.7]);
  L.push([fnC(.012,.012,2.5,10),ir,102.3,CY+2.12,-1.12,0,0,PI/2]);[101.15,103.45].forEach(x=>L.push([fnC(.009,.009,YB-CY-2.12,8),ir,x,(YB+CY+2.12)/2,-1.12]));
  [[101.3,.13,tn],[101.7,.16,cu],[102.1,.11,cu],[102.45,.15,ir],[102.85,.13,tn],[103.2,.1,cu]].forEach((q,i)=>npAt(L,[[new T.TorusGeometry(.018,.004,6,14,PI*1.4),ir,0,-.015,0],[fnB(.02,.22,.006),fnDark(q[2],.8),0,-.14,0],[fnC(q[1],q[1]*.88,.075,24),q[2],0,-.25-q[1],.02,PI/2],[fnC(q[1]*.93,q[1]*.8,.02,24),fnDark(q[2],.72),0,-.25-q[1],.052,PI/2]],q[0],CY+2.11,-1.12,(i%2?.1:-.12)));
  [-1,1].forEach(s=>{L.push([fnB(2.9,.026,.24),dk,102.45,CY+1.98,s*1.565]);[101.1,102.45,103.8].forEach(x=>L.push([fnB(.02,.14,.2),dk,x,CY+1.9,s*1.585]));for(let i=0;i<9;i++){const x=101.25+i*.3;if(i%4===3)L.push([fnTorn('bule2',[[0,0],[.08,0],[.095,.05],[.09,.13],[.05,.2],[.03,.21],[0,.225]],18),i%8===3?cu:tn,x,CY+1.994,s*1.56]);else if(i%2)for(let k=0;k<5;k++)L.push([fnTorn('tig',[[0,0],[.05,0],[.095,.05],[.1,.055],[.09,.05],[.045,.01],[0,.01]],18),0xf1eee4,x,CY+1.994+k*.018,s*1.56]);else L.push([fnC(.075,.075,.16,18),[0x8a6a3a,0xc9c0a4,0x6a7a6a][i%3],x,CY+2.075,s*1.56],[fnC(.078,.078,.014,18),fnDark(zn,.9),x,CY+2.16,s*1.56]);}});
  for(let i=0;i<9;i++)L.push([fnB(2.9,.022,.045),0x9a7a50,102.35,CY+.028,-.72+i*.075]);[101.2,102.35,103.5].forEach(x=>L.push([fnB(.05,.014,.68),dk,x,CY+.013,-.42]));
  const o=rfAdd(g,L,p3Mat());o.frustumCulled=false;}
 /* ======== sala do molinete ======== */
 {const g=CMD.wind.g,L=[],YT=24.85,YB=YT-.2,XA=112.6;
  const joelho=NPC.joelho||(NPC.joelho=(()=>{const f=new T.Shape();f.moveTo(0,0);f.lineTo(-.5,0);f.quadraticCurveTo(-.12,-.12,0,-.6);f.closePath();const q=new T.ExtrudeGeometry(f,{depth:.016,bevelEnabled:false});q.rotateY(-PI/2);q.deleteAttribute('uv');return q;})());
  [-1,1].forEach(s=>{
   viga(L,XA,123.9,s*3.35,YB);[[114.3,3.35],[120.05,3.35],[123.7,3.35]].forEach(q=>pilar(L,q[0],s*q[1],YB-.18));viga(L,XA,125.7,s*1.25,YB);pilar(L,123.7,s*1.25,YB-.18);
   /* chapas em joelho que amarram cada vau à sua caverna, com rebites */
   for(let x=XA+.35;x<126;x+=x<123?.91:.61){const h=hw(x)-.09,q=joelho.clone();if(s<0){q.rotateY(PI);}L.push([q,0xbab29e,x+s*.008,YB,s*h]);[.1,.24,.38].forEach(e=>L.push([fnC(.013,.013,.03,6),0xa09884,x,YB-.05,s*(h-e),0,0,PI/2],[fnC(.013,.013,.03,6),0xa09884,x,YB-e-.06,s*(h-.045),0,0,PI/2]));}
   /* bocas de visita do paiol das amarras: chapas aparafusadas no convés, fechadas */
   L.push([fnC(.33,.33,.02,30),ir,119.65,CY+.014,s*2.3],[fnC(.27,.27,.03,30),0x4a4e51,119.65,CY+.02,s*2.3],[new T.TorusGeometry(.05,.009,6,16),st,119.65,CY+.055,s*2.3,PI/2]);for(let i=0;i<12;i++){const a=i*PI/6;L.push([fnC(.016,.016,.025,6),st,119.65+Math.cos(a)*.3,CY+.034,s*2.3+Math.sin(a)*.3]);}
   /* corrimão de proteção ao lado das engrenagens */
   for(let x=113.95;x<118.2;x+=1.03)L.push([fnC(.017,.017,.95,8),st,x,CY+.475,s*2.98],[new T.SphereGeometry(.027,10,7),st,x,CY+.96,s*2.98],[fnC(.045,.05,.02,12),ir,x,CY+.012,s*2.98]);[.5,.95].forEach(y=>L.push([fnC(.014,.014,4.14,8),y>.6?br:st,116.01,CY+y,s*2.98,0,0,PI/2]));blk(113.85,118.2,s,2.8,3.06);
   /* tubos de ventilação que descem do castelo, com boca larga */
   {const x=122.4,z=s*2.45,R=.2;L.push([fnC(R,R,1.05,24),pt,x,YT-.52,z],[fnC(R+.03,R+.03,.04,24),fnDark(pt,.8),x,YT-.23,z],[fnC(R+.03,R+.03,.04,24),fnDark(pt,.8),x,YT-.98,z]);L.push([new T.CylinderGeometry(R,.31,.3,24,1,true),pt,x,YT-1.19,z],[new T.CylinderGeometry(.19,.3,.3,24,1,true).scale(-1,1,1),0x23211d,x,YT-1.19,z],[new T.TorusGeometry(.31,.014,8,30),fnDark(pt,.75),x,YT-1.34,z,PI/2]);}
   /* sarilhos de cabo de aço de amarração, com manivela e freio de cinta */
   {const X=121.3,Z=s*(hw(121.3)-1.15),q=[];q.push([fnC(.27,.27,.78,28),0x74797b,0,.62,0,PI/2],[fnC(.055,.055,1.12,14),st,0,.62,0,PI/2]);for(let i=0;i<19;i++)q.push([new T.TorusGeometry(.272,.02,6,28),i%2?0x8d9294:0x7a7f82,0,.62,-.36+i*.04]);[-.42,.42].forEach(z=>q.push([fnC(.46,.46,.03,34),gn,0,.62,z,PI/2],[new T.TorusGeometry(.46,.022,8,36),ir,0,.62,z],...[-1,1].map(k=>[fnB(.07,.72,.05),gn,k*.2,.33,z*1.2,0,0,k*.42]),[fnB(.16,.1,.07),gn,0,.62,z*1.2],[fnB(.78,.04,.12),ir,0,.02,z*1.2]));q.push([fnB(.03,.3,.02),ir,0,.76,.59],[fnC(.016,.016,.16,10),dk,0,.9,.66,PI/2],[fnB(.05,.05,1.0),ir,.36,.03,0],[fnB(.05,.05,1.0),ir,-.36,.03,0]);npAt(L,q,X,CY,Z,0);blk(X-.5,X+.5,s,Math.abs(Z)-.72,Math.abs(Z)+.8);}
  });
  /* bancada de serviço com morsa, ferramentas na parede, almotolias e estopa, a boreste */
  {const p=cs(115.4,1,.1),q=[[fnB(2.3,.07,.62),0x8a6a42,0,.86,.31],[fnB(2.2,.12,.03),dk,0,.77,.59],[fnB(2.1,.03,.5),dk,0,.26,.31]];[-1.05,0,1.05].forEach(x=>[.08,.54].forEach(z=>q.push([fnB(.08,.83,.08),dk,x,.415,z])));
   npAt(q,ftMorsa(),.72,.895,.4);
   q.push([fnB(2.2,.5,.02),0x7a5c38,0,1.42,.05]);[-.95,-.78,-.62,-.47,-.24,0,.24].forEach((x,i)=>{const h=[.34,.3,.26,.22,.32,.34,.28][i];if(i<4){npAt(q,[[ftChave(h),0x9aa0a4]],x,1.4+(.34-h)/2,.072);q.push([fnC(.004,.004,.03,8),ir,x,1.4+.17-.075*h/.3,.072,PI/2]);}else{npAt(q,ftMartelo(h,[1.05,1.25,.9][i-4]),x,1.38,.086);[-.022,.022].forEach(d=>q.push([fnC(.004,.004,.05,8),ir,x+d,1.38+h/2-.028,.085,PI/2]));}});
   [[-.85,1,.4],[-.66,.8,-.5],[.28,1,.2]].forEach(e=>npAt(q,ftAlmo(e[1]),e[0],.895,.24,e[2]));
   q.push([fnPad(.3,.09,.2,.05),0xd9d0b8,-.3,.93,.3],[fnB(.5,.24,.3),0x5a3a22,-.6,.4,.3],[fnB(.52,.03,.32),0x4a2c18,-.6,.53,.3],[fnC(.14,.13,.34,20),zn,.35,.445,.3],[fnC(.14,.13,.34,20),gn,.7,.445,.3]);npAt(L,q,p.x,CY,p.z,p.ry);blk(114.1,116.7,1,hw(115.4)-1.05,9);}
  /* rolos de cabo em cabides, moitões e barris de óleo, a bombordo */
  {const p=cs(115.4,-1,.1),q=[[fnB(3.0,.11,.04),dk,0,1.72,.06]];for(let i=0;i<6;i++){const x=-1.25+i*.5;q.push([fnC(.018,.018,.2,10),st,x,1.74,.15,PI/2-.2]);if(i===2||i===5){q.push([fnPad(.17,.27,.05,.01),0x8a6a42,x,1.45,.11],[fnPad(.17,.27,.05,.01),0x8a6a42,x,1.45,.19],[fnC(.075,.075,.028,20),br,x,1.45,.15,PI/2],[fnB(.028,.36,.09),ir,x,1.47,.15],[new T.TorusGeometry(.035,.01,6,16),ir,x,1.67,.15]);}else{for(let k=0;k<4;k++)q.push([new T.TorusGeometry(.19+(k%2)*.018,.021,7,30).scale(.86,1.25,1),k%2?rp:0x94835c,x+.012*(k-1.5),1.5-.012*k,.1+k*.036]);/* o chicote dá três voltas no feixe e fica pendente, para o rolo não se desfazer */for(let k=0;k<3;k++)q.push([new T.TorusGeometry(.045,.014,7,16).scale(1,1,1.75),0x9c8a61,x-.03+k*.028,1.255,.153,0,PI/2]);q.push([npTube([[x+.04,1.225,.21],[x+.05,1.16,.225],[x+.045,1.08,.215],[x+.05,1.03,.22]],.013,8,6),0x9c8a61]);}}
   npAt(L,q,p.x,CY,p.z,p.ry);[[113.9,1.0],[114.55,.95],[114.25,1.55]].forEach((e,i)=>{const z=-(hw(e[0])-e[1]+.3);barril(L,e[0],z,i+1);});blk(113.5,114.9,-1,hw(114.2)-1.6,9);
   /* cabo de manilha aduchado no convés */[[116.4,.75],[117.3,.8]].forEach((e,i)=>{const z=-(hw(e[0])-e[1]);for(let k=0;k<7;k++)L.push([new T.TorusGeometry(.4-(k%2)*.035,.042,8,36),k%2?rp:0x94835c,e[0]+.01*(k%3),CY+.045+k*.07,z,PI/2]);L.push([npTube([[e[0]+.4,CY+.465,z],[e[0]+.36,CY+.5,z+.17],[e[0]+.2,CY+.515,z+.33],[e[0]+.05,CY+.49,z+.42],[e[0]-.02,CY+.3,z+.47],[e[0]-.06,CY+.06,z+.5],[e[0]-.2,CY+.045,z+.56]],.034,18,7),0x94835c]);});blk(115.9,117.8,-1,hw(116.8)-1.35,9);}
  /* elos de reserva e manilhas de amarra, junto ao costado */
  {const elo=NPC.eloR||(NPC.eloR=(()=>{const c=new T.CatmullRomCurve3([[.15,.12],[.17,0],[.15,-.12],[0,-.27],[-.15,-.12],[-.17,0],[-.15,.12],[0,.27]].map(p=>V(p[0],0,p[1])),true);const t=new T.TubeGeometry(c,36,.045,8,true);return t;})());[[123.1,2.35,.045,.3,0],[122.85,2.75,.1,1.2,.25],[123.35,2.75,.09,2.3,-.2],[123.1,2.6,.2,.8,.15],[122.95,2.35,.2,2.0,.2]].forEach(e=>[-1].forEach(s=>L.push([elo,ir,e[0],CY+e[2],s*e[1],e[4],e[3],0],[fnC(.03,.03,.27,10),ir,e[0],CY+e[2],s*e[1],0,e[3],PI/2])));blk(122.6,123.65,-1,2.05,3.1);}
  /* descarga do vapor servido e rede de incêndio */
  L.push([fnC(.085,.085,hw(113.35)*2-.3,16),0xe0dac8,113.35,YT-.62,0,PI/2]);[-5,-2.6,2.6,5].forEach(z=>L.push([fnC(.115,.115,.05,18),ir,113.35,YT-.62,z,PI/2],[fnB(.03,.42,.014),st,113.35,YT-.4,z+.4]));[-.75,.75].forEach(z=>L.push([fnC(.05,.05,1.95,14),0xe0dac8,114.3,YT-.62,z,0,0,PI/2],[fnC(.05,.05,YT-.62-(CY+1.05),14),0xe0dac8,115.27,(YT-.62+CY+1.05)/2,z]));
  cano(L,XA,124.6,2.75,YB-.1,.035,rd,YB);cano(L,XA,124.6,-2.75,YB-.1,.02,0x55595c,YB);trpMang(L,XA+.03,4.9,1,PI/2,CY);
  /* chão de chapa: nervuras e canaletas de dreno, com ralos */
  [-1,1].forEach(s=>{for(let x=118.9;x<127;x+=.55)L.push([fnB(.5,.012,.09),0x2a2723,x,CY+.012,s*Math.max(.6,hw(x)-.45),0,s*-.0]);[119.4,124.6].forEach(x=>{L.push([fnC(.1,.1,.014,18),st,x,CY+.018,s*(hw(x)-.45)]);});});
  const o=rfAdd(g,L,p3Mat());o.frustumCulled=false;}
 const sy=CY+.05;W.surf.blk.push(...B.map(b=>b.concat([sy-1.2,sy+3])));})();
