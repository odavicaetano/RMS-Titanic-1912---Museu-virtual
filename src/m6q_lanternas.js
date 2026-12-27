/* ---- proa: sala das lanternas (convés C, bombordo) ----
   Documentado: relatório britânico de 1912, "On the port side, at the extreme after-end and opening on to the deck, was the lamp room"; depoimento de Samuel Hemming
   no inquérito americano: as lanternas dos botes ficavam todas aqui, num compartimento só para elas, eram quadradas, com cerca de 10 polegadas de altura e 6 de lado, e queimavam óleo de colza.
   Reconstrução: medidas da sala, ponto exato da porta na antepara, estante, bancada e o resto do equipamento. Casca, porta e piso ficam em m6b_acessos.js. */
(function(){const A=CMD.acc;if(!GL||!A||!A.v||!WALK.caldeiras)return;const W=WALK.caldeiras,g=A.v,BF=21.66,hw=x=>hb(x,22.4)-.16,{wd,dk,br,st,zn,cu}=TRPK,ir=0x34373a,L=[],gl=0xd9cfa6;
 const cs=(x,d)=>{const k=(hw(x+.3)-hw(x-.3))/.6,n=Math.hypot(k,1),nx=k/n,nz=1/n;return{x:x+nx*d,z:-hw(x)+nz*d,ry:Math.atan2(nx,nz)};};
 /* lanterna de bote: caixa quadrada de 6 polegadas, 10 de altura, vidro nas quatro faces, chaminé e alça */
 const lb=fnMerge([[fnB(.152,.05,.152),zn,0,.025,0],[fnB(.112,.105,.112),gl,0,.1,0],...[[-1,-1],[1,-1],[-1,1],[1,1]].map(e=>[fnB(.02,.11,.02),zn,e[0]*.066,.1,e[1]*.066]),[fnB(.152,.018,.152),zn,0,.162,0],
  [new T.CylinderGeometry(.045,.1,.045,4),fnDark(zn,.85),0,.193,0,0,PI/4],[fnC(.03,.03,.03,14),zn,0,.228,0],[fnC(.043,.043,.01,16),fnDark(zn,.8),0,.249,0],[new T.TorusGeometry(.07,.004,6,20,PI),ir,0,.18,0],[fnC(.014,.014,.05,10),br,.09,.03,0,0,0,PI/2],...[-.03,0,.03].map(y=>[fnB(.12,.004,.004),st,0,.1+y,.062])]);
 /* o compartimento das lanternas dos botes: 16 vãos, um por bote de madeira. Os quatro desmontáveis ficam de fora, porque não há relação deles nesta sala */
 {const X=99.09,Z=-9.05,w=1.68,h=1.72,y0=.32,dp=.28,q=[[fnB(w,h,.02),dk,0,y0+h/2,.01]],P=[];
  for(let i=0;i<=4;i++){q.push([fnB(.03,h,dp),wd,-w/2+i*w/4,y0+h/2,dp/2],[fnB(w+.03,.03,dp),wd,0,y0+i*h/4,dp/2]);if(i<4)q.push([fnB(w,.05,.014),wd,0,y0+i*h/4+.035,dp-.007]);}
  [-1,1].forEach(e=>q.push([fnB(.06,y0,dp),wd,e*(w/2-.03),y0/2,dp/2]));npAt(L,q,X,BF,Z,-PI/2);
  const im=new T.InstancedMesh(lb,fnMat(),16),m=new T.Matrix4(),u=new T.Quaternion(),o=V(1,1,1);for(let r=0;r<4;r++)for(let c=0;c<4;c++)im.setMatrixAt(r*4+c,m.compose(V(X-.15,BF+y0+r*h/4+.016,Z-w/2+(c+.5)*w/4),u.setFromAxisAngle(V(0,1,0),-PI/2+((r*5+c*3)%4-1.5)*.05),o));im.frustumCulled=false;g.add(im);}
 /* bancada do lampareiro, junto ao costado: latões de óleo com torneira, funil, torcidas, tesoura, chaminés de reserva e estopa */
 {const p=cs(97.62,.03),q=[[fnB(2.3,.05,.56),wd,0,.9,.28],[fnB(2.2,.13,.03),dk,0,.81,.52],[fnB(2.2,.03,.5),dk,0,.25,.27]];[-1.08,0,1.08].forEach(x=>[.06,.5].forEach(z=>q.push([fnB(.07,.88,.07),dk,x,.44,z])));
  [-.92,-.5].forEach((x,i)=>q.push([fnB(.34,.1,.3),dk,x,.975,.2],[fnC(.15,.15,.36,26),i?cu:zn,x,1.205,.2],[fnC(.05,.15,.06,26),i?cu:zn,x,1.415,.2],[fnC(.045,.045,.035,16),br,x,1.46,.2],...[1.05,1.36].map(y=>[new T.TorusGeometry(.151,.005,6,28),fnDark(i?cu:zn,.8),x,y,.2,PI/2]),[fnC(.012,.012,.07,10),br,x,1.075,.38,PI/2],[fnC(.01,.012,.05,10),br,x,1.05,.405],[fnB(.05,.008,.012),br,x,1.1,.39]));
  q.push([fnB(.5,.012,.32),zn,.02,.931,.28],...[[0,-.16,.5,.012],[0,.16,.5,.012]].map(e=>[fnB(e[2],.03,e[3]),zn,.02,.945,.28+e[1]]),...[-.25,.25].map(x=>[fnB(.012,.03,.32),zn,.02+x,.945,.28]),
   /* funil e almotolia */[fnTorn('lfunil',[[.012,0],[.014,.07],[.075,.15],[.08,.155],[.07,.15],[.01,.075]],22),cu,-.12,.94,.28],[fnTorn('lalmo',[[0,0],[.06,0],[.06,.09],[.02,.14],[.02,.16],[0,.16]],20),br,.08,.94,.22],[fnC(.005,.009,.16,8),br,.15,1.06,.22,0,0,-.9],
   /* torcidas enroladas, tesoura e estopa */...[0,1,2].map(i=>[new T.TorusGeometry(.03+.012*(i%2),.012,7,18),0xe6dcc0,.4+i*.1,.938,.38-.02*i,PI/2]),[fnB(.13,.004,.012),st,.45,.93,.16,0,.35],[fnB(.13,.004,.012),st,.45,.934,.16,0,.12],...[0,1].map(i=>[new T.TorusGeometry(.017,.004,6,14),ir,.375,.932,.135+i*.036,PI/2]),
   ...[[0,0,.07],[.07,.02,.055],[.03,.06,.05],[-.05,.04,.05]].map(e=>[new T.SphereGeometry(e[2],10,7).scale(1.2,.6,1),0xcfc6ae,.98+e[0],.955,.36+e[1]]));
  for(let i=0;i<5;i++)q.push([fnTorn('lcham',[[.024,0],[.026,.05],[.036,.08],[.026,.13],[.022,.2],[.02,.2],[.024,.13]],16),0xc9d6d6,.68+i*.095,.925,.13]);
  /* embaixo: latas de óleo e balde de areia */[-.85,-.52].forEach((x,i)=>q.push([fnB(.26,.36,.22),i?0x5a6048:0x6a4a34,x,.45,.27],[fnC(.028,.028,.03,14),br,x+.07,.645,.27],[new T.TorusGeometry(.05,.007,6,16,PI),ir,x-.04,.63,.27]));
  q.push([fnTorn('lbalde',[[0,.02],[.1,.02],[.105,0],[.14,.27],[.146,.27],[.132,.26],[.1,.03]],22),0x8a2a22,.5,.265,.27],[fnC(.128,.128,.012,22),0xb59a68,.5,.49,.27]);
  /* prateleira alta com luzes de navegação de reserva: topo (branca), bombordo (encarnada) e boreste (verde) */
  q.push([fnB(2.2,.035,.34),wd,0,1.66,.17]);[-1,0,1].forEach(e=>q.push([fnB(.03,.2,.26),dk,e*1.02,1.55,.14]));[[-.7,0xe9e4cf],[0,0xa3241c],[.7,0x1f7a45]].forEach(e=>q.push([fnC(.12,.125,.07,24),cu,e[0],1.713,.17],[fnC(.1,.1,.19,24),e[1],e[0],1.84,.17],...[-.06,-.02,.02,.06].map(y=>[new T.TorusGeometry(.1,.008,6,26),e[1],e[0],1.84+y,.17,PI/2]),[fnC(.125,.12,.035,24),cu,e[0],1.95,.17],[fnC(.05,.11,.08,24),cu,e[0],2.005,.17],[fnC(.055,.055,.02,18),br,e[0],2.055,.17],[new T.TorusGeometry(.09,.006,6,20,PI),br,e[0],2.0,.17]));
  npAt(L,q,p.x,BF,p.z,p.ry);}
 /* antepara de dentro: três lanternas de mão penduradas */
 {const q=[[fnB(1.3,.1,.03),dk,0,1.72,.015]];[-.42,0,.42].forEach(x=>q.push([fnC(.009,.009,.11,8),st,x,1.72,.08,PI/2],[new T.TorusGeometry(.075,.004,6,20),ir,x,1.64,.11],[fnC(.04,.075,.05,18),br,x,1.54,.11],[fnTorn('lglobo',[[.045,0],[.068,.04],[.07,.08],[.05,.13],[0,.13]],20),gl,x,1.385,.11],[fnC(.055,.07,.06,18),br,x,1.355,.11],...[0,1,2,3].map(i=>[fnC(.004,.004,.19,6),st,x+Math.cos(i*PI/2+.78)*.077,1.46,.11+Math.sin(i*PI/2+.78)*.077])));npAt(L,q,97.75,BF,-7.765,PI);}
 const o=new T.Mesh(fnMerge(L),fnMat());o.frustumCulled=false;g.add(o);
 cageLamp(g,97.65,24.1,-9.5,.3,new T.MeshStandardMaterial({color:0xfff4dc,emissive:0xffe2a8,emissiveIntensity:1.1,roughness:.3}),M(0x2a2b2d,{metalness:.5,roughness:.5}));
 const y0=BF-1.2,y1=BF+3;W.surf.blk.push([98.6,99.3,-10.05,-8.1,y0,y1],[96.2,99.2,-12,-hw(97.6)+.78,y0,y1],[96.2,99.3,-7.92,-7.55,y0,y1]);
 W.spots.lanternas=[[96.85,BF,-8.75],-PI/2-.25];CMD.lant={o};})();
