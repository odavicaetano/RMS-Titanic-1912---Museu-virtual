/* ================= PORTAS ESTANQUES, TÚNEL DOS EIXOS E PROVISÕES =================
   O que as fontes dizem: a tabela de portas do relatório de 1912 dá uma porta vertical comandada da ponte em cada uma das anteparas M (turbina e dínamos), N (dínamos e túnel)
   e O (os dois compartimentos do túnel), e uma porta de correr, manual, na antepara N entre o órlope e o convés G (provisões e carga refrigerada). A porta vertical descia pelo
   próprio peso, presa por uma embreagem com eletroímã, com alavanca manual ao lado; a de correr tinha chapa de ferro fundido com nervuras.
   O que é reconstrução: posição exata de cada vão, medidas, desenho das ferragens, arrumação das salas e toda a porta isolada das câmaras frias (tipo comum na época: folha grossa
   de madeira com isolante, borda em chanfro, dobradiças de tira e alavanca com cunha). Fontes em CREDITOS.md. */
const DKZN=0xaab0b2,DKFR=0xdedacd,DKES=0x8b908d,DKFF=0x5a5f60;
Object.assign(DOORS,{'dinamos|w:caldeiras:dinV':['esta',DKES,DKFF,'w:caldeiras:dinV',.4],'dinamos|tunel':['esta',DKES,DKFF,'dinamos',.4],'tunel|tunelr':['esta',DKES,DKFF,'tunel',.4],
 'cargafr|provis':['corr',DKES,DKFF,'provis',.4],'frig|provis':['frio',DKFR,0x8d8a7e,'provis',.25,0,{frig:[DKZN,0x8d8a7e],provis:[DKFR,0x8d8a7e]}]});
Object.assign(DKR,{esta:[],corr:[],frio:[]});
Object.assign(DLBL,{'w:caldeiras:dinV':'Sala da turbina',tunel:'Túnel dos eixos',tunelr:'Túnel dos eixos (ré)',provis:'Depósito de provisões',cargafr:'Porão de carga refrigerada'});
/* uma face da folha (chamado por dkGeo): S desenha a chapa lisa de base */
function svFace(k,Q,c,f,W,H){const d=fnDark(c,.84),ir=0x34383a,br=0xb8924a;
 if(k==='frio'){H-=.022;const x=q=>-f*q;/* x cresce para o lado das dobradiças */
  if(c===DKZN){/* por dentro: forro de chapa zincada, emendas com rebites e o botão que solta a alavanca de dentro para fora */Q.push([fnB(W,H,.022),fnDark(c,.8),0,H/2,.011],[fnB(W-.07,H-.07,.03),c,0,H/2,.037],[fnB(.006,H-.09,.002),d,0,H/2,.053]);[.7,1.4].forEach(y=>Q.push([fnB(W-.09,.006,.002),d,0,y,.053]));for(let y=.12;y<H;y+=.16)[-1,1].forEach(s=>Q.push([new T.SphereGeometry(.006,6,4),d,s*(W/2-.055),y,.053]));Q.push([fnC(.035,.035,.012,18),ir,x(-W/2+.12),1.3,.058,PI/2],[fnC(.013,.013,.07,12),br,x(-W/2+.12),1.3,.09,PI/2],[fnC(.03,.026,.018,18),br,x(-W/2+.12),1.3,.13,PI/2]);return;}
  Q.push([fnB(W,H,.022),fnDark(c,.8),0,H/2,.011],[fnB(W-.035,H-.035,.024),0x4a4640,0,H/2,.034],[fnB(W-.06,H-.06,.03),c,0,H/2,.061]);for(let i=1;i<6;i++)Q.push([fnB(.005,H-.08,.002),d,-W/2+.03+i*(W-.06)/6,H/2,.0765]);
  [.3,1.04,1.78].forEach(y=>{Q.push([fnB(.6,.062,.01),ir,x(W/2-.29),y,.081],[fnB(.05,.09,.014),ir,x(W/2+.0),y,.08],[fnC(.016,.016,.12,12),ir,x(W/2+.02),y,.08]);[.09,.25,.41,.55].forEach(q=>Q.push([new T.SphereGeometry(.011,8,5),fnDark(ir,1.5),x(W/2-q),y,.087]));});return;}
 const t=k==='corr'?.05:.03;Q.push([fnB(W+.2,H+.08,t),c,0,H/2+.02,t/2]);const n=k==='corr'?7:4,w=W+.2,h=H+.08;
 for(let i=0;i<n;i++)Q.push([fnB(w-.06,k==='corr'?.05:.06,.045),fnDark(c,1.06),0,.1+i*(h-.16)/(n-1),t+.02]);[-1,0,1].forEach(s=>Q.push([fnB(.055,h-.04,.035),fnDark(c,1.02),s*(w/2-.05),h/2-.02,t+.015]));
 for(let y=.2;y<h-.1;y+=.17)[-1,1].forEach(s=>Q.push([new T.SphereGeometry(.0105,8,5),d,s*(w/2-.05),y,t+.034]));
 if(k==='corr')Q.push([fnC(.014,.014,.26,10),br,f*(w/2-.17),1.05,.13],[fnC(.01,.01,.07,8),br,f*(w/2-.17),.94,.095,PI/2],[fnC(.01,.01,.07,8),br,f*(w/2-.17),1.16,.095,PI/2]);}
/* alavanca da porta fria: peça à parte, gira antes de a folha se mover e puxa a cunha */
function svLever(){const o=G(),br=0xb8924a,ir=0x34383a;o.add(new T.Mesh(fnMerge([[fnC(.034,.034,.02,20),ir,0,0,.01,PI/2],[fnC(.02,.02,.05,16),br,0,0,.03,PI/2],[fnB(.3,.034,.016),br,-.13,0,.052],[new T.SphereGeometry(.026,14,10),br,-.29,0,.052],[fnB(.13,.05,.018),ir,.07,0,.03]]),p3Mat()));return o;}
/* ferragens fixas na parede, do lado em que a folha corre. Vertical: guias, cremalheira, caixa de engrenagens com embreagem, amortecedor, alavanca manual e campainha de aviso */
function svFerr(k,H){const ir=0x3a3e40,gy=0x6d7274,br=0xb8924a,L=[];if(k==='esta'){[-1,1].forEach(s=>L.push([fnB(.11,H,.05),gy,s*.63,H/2,.035],[fnB(.05,H,.13),gy,s*.665,H/2,.085],[fnB(.12,H,.02),gy,s*.615,H/2,.158]));L.push([fnB(1.44,.16,.2),gy,0,H+.05,.1],[fnB(.42,.24,.26),ir,0,H-.09,.16],[fnC(.085,.085,.3,20),br,.3,H-.06,.18,0,0,PI/2],[fnC(.03,.03,.5,12),br,-.38,H-.06,.18,0,0,PI/2]);
   for(let y=2.35;y<H-.2;y+=.07)L.push([fnB(.05,.032,.03),br,0,y,.05]);L.push([fnB(.07,H-2.4,.03),ir,0,(H+2.2)/2,.03],[fnC(.055,.055,.95,18),ir,-.82,H-.75,.12],[fnC(.022,.022,.5,12),0xc3c8ca,-.82,H-1.45,.12],[fnC(.014,.014,H-1.35,10),br,.86,(H+1.15)/2,.1],[fnB(.1,.24,.08),ir,.86,1.12,.06],[fnB(.03,.36,.03),br,.86,1.28,.13,.35],[new T.SphereGeometry(.03,12,8),br,.86,1.45,.19]);
   L.push([new T.SphereGeometry(.085,20,10,0,PI*2,0,PI/2),br,1.03,2.02,.03,PI/2],[fnB(.09,.16,.05),ir,1.03,1.83,.03]);}
 else{L.push([fnB(2.5,.09,.05),gy,.52,2.3,.1],[fnB(2.5,.05,.03),ir,.52,2.24,.13],[fnB(2.5,.05,.12),gy,.52,.025,.08]);for(let x=-.6;x<1.75;x+=.055)L.push([fnB(.025,.03,.03),br,x,2.37,.1]);L.push([fnC(.05,.05,.06,16),ir,-.3,2.32,.15,PI/2],[fnC(.05,.05,.06,16),ir,.3,2.32,.15,PI/2]);}
 return L;}
/* movimento da folha, para todas as portas: a comum gira; a estanque vertical sobe nas guias; a de correr anda de lado; a isolada solta a alavanca e só então abre */
function dkMove(d,a){const L=d.leaf,u=L.userData,k=u.sv;d.a=a;if(!k){const e=a*a*(3-2*a);L.rotation.y=e*1.42*(d.sg||1);if(u.par)u.par.rotation.y=-L.rotation.y;return;}
 if(k==='frio'){const v=Math.min(1,a/.22),b=Math.max(0,(a-.2)/.8);L.rotation.y=b*b*(3-2*b)*1.42*(d.sg||1);if(u.alav)u.alav.rotation.z=-u.lado*v*1.15;return;}
 const e=a*a*(3-2*a);if(u.b0===undefined)u.b0=[L.position.x,L.position.y];if(k==='esta')L.position.y=u.b0[1]+2.13*e;else L.position.x=u.b0[0]+1.12*e*(d.lado||1);}
/* prepara a folha recém-montada; frente: a folha corre deste lado da parede */
function svPrep(k,hp,lf,par,u,frente,H){hp.userData.sv=k;if(k==='frio'){if(frente){const v=svLever();v.position.set(.455*u+(.45-.13)*u,1.3,.077);v.scale.x=u;hp.add(v);hp.userData.alav=v;hp.userData.lado=u;}return;}
 hp.position.z=frente?.085:-.1;if(frente){const o=rfAdd(par,svFerr(k,H),p3Mat());o.userData.mv=1;}}
/* velocidade de cada tipo e som do começo do movimento */
const SVV={esta:1.7,corr:2,frio:2.6};
function svSom(k,on){if(k==='esta')tqSnd(on?[['n',.12,700,.12],['t',90,.5,'triangle',.07,.05],...[0,1,2,3,4,5,6].map(i=>['n',.04,1500,.05,.15+i*.14])]:[['n',.9,300,.08],['t',62,.35,'triangle',.12,.9],['n',.12,500,.14,.9]]);else if(k==='corr')tqSnd([['n',1.1,260,.09],['n',.9,900,.03,.05],['t',120,.12,'triangle',.05,1.05]]);else tqSnd(on?[['n',.05,1900,.12],['t',310,.08,'triangle',.05,.05],['n',.45,300,.05,.2]]:[['n',.2,200,.12,.35],['n',.05,1500,.1,.5]]);}

/* ---- câmara das carnes: a única que se visita por dentro ---- */
enrich('frig',(g,s)=>{addDoor(g,s,-4.5,0,-2.05,1,0,'provis');});
/* ---- depósito de provisões, no órlope: o vestíbulo por onde se chega às câmaras. O relatório cita mais de dez câmaras separadas; as portas fechadas são as das outras ---- */
const SVFORRO=ctex(128,128,(c,w,h)=>{c.fillStyle='#e6e2d5';c.fillRect(0,0,w,h);for(let i=0;i<8;i++){c.fillStyle=i%2?'rgba(120,110,90,.06)':'rgba(255,255,255,.1)';c.fillRect(i*16,0,16,h);c.fillStyle='rgba(70,62,48,.42)';c.fillRect(i*16,0,1.4,h);}});
mkRoom('provis','Depósito de provisões (porão, ré)',10.4,2.6,5.4,SVFORRO,plateT,(g,w,d,h)=>{const L=[],wd=0xa9804e,dk=0x6e5030,ir=0x3a3d40,st=0x8d9296,br=0xb8924a,fr=0x8d8a7e;
 const P=[];[-3.1,-1.1,.9,2.9].forEach(x=>{P.push([x,0,-d/2+.012,0]);P.push([-x,0,d/2-.012,PI]);});dkSerie(g,'frio',DKFR,P);
 P.forEach(([x,,z,r])=>{const s=r?-1:1;[[-.5,1.06,.1,2.14],[.5,1.06,.1,2.14],[0,2.15,1.1,.1]].forEach(q=>L.push([fnB(q[2],q[3],.07),fr,x+s*q[0],q[1],z+s*.02]));npAt(L,[[fnC(.034,.034,.02,20),ir,0,0,.01,PI/2],[fnC(.02,.02,.05,16),br,0,0,.03,PI/2],[fnB(.3,.034,.016),br,-.13,0,.052],[new T.SphereGeometry(.026,14,10),br,-.29,0,.052],[fnB(.13,.05,.018),ir,.07,0,.03]],x+s*.32,1.3,z+s*.077,r);});
 for(let x=-4.7;x<5;x+=1.04)L.push([fnB(.09,.14,d),0xcfccc0,x,h-.07,0]);/* linha de ida e volta da salmoura, revestida */[-.5,.5].forEach((z,i)=>L.push([fnC(.07,.07,w-.1,16),i?0xd8d4c6:0xcfd6d6,0,h-.24,z,0,0,PI/2]));[-3.8,-1.3,1.2,3.7].forEach(x=>L.push([fnB(.03,.02,1.3),ir,x,h-.325,0],[fnB(.02,.2,.02),ir,x,h-.23,-.62],[fnB(.02,.2,.02),ir,x,h-.23,.62]));
 /* balança de plataforma */npAt(L,[[fnB(.62,.09,.5),ir,0,.05,0],[fnB(.56,.02,.44),st,0,.105,0],[fnB(.07,1.05,.09),dk,0,.6,-.27],[fnB(.62,.035,.03),br,.1,1.13,-.27],[fnB(.05,.07,.045),ir,.2,1.13,-.27],[fnC(.012,.012,.3,8),br,.38,.98,-.27],[fnC(.06,.07,.03,18),ir,.38,.83,-.27]],4.0,0,-1.95,0);
 /* carrinho de mão de duas rodas com engradado, sacos e barricas ao centro */npAt(L,[...[-.2,.2].map(z=>[fnB(1.35,.045,.045),wd,0,.52,z,0,0,.5]),[fnB(.02,.05,.42),ir,.2,.62,0],[fnB(.02,.05,.42),ir,-.25,.38,0],[fnB(.3,.02,.44),ir,-.47,.14,0],...[-.26,.26].map(z=>[new T.TorusGeometry(.12,.024,10,24),ir,-.5,.145,z])],-3.95,0,-1.05,-.5);
 [[-1.7,-1.55],[-1.2,-1.5]].forEach((p,i)=>sacAdd(L,p[0]+3.55,p[1]-.62,.7,i,i*.6));rfAdd(g,L,p3Mat());const D=[];[[4.45,1.95,0],[4.45,1.95,.24],[4.5,1.3,0],[4.42,1.95,.48]].forEach((p,i)=>npAt(D,czCrate(.56,.5,.24,[0xb99a66,0xa88a58,0xc2a470][i%3]),p[0],p[2]+.12,p[1],.06*(i-1)));rfAdd(g,D,p3Mat());
 lampCage(-2.6,h-.42,0,g,.85,10);lampCage(2.6,h-.42,0,g,.85,10);
 addDoor(g,SETS.provis,w/2,0,0,-1,0,'frig');addDoor(g,SETS.provis,-w/2,0,0,1,0,'cargafr');
 SETS.provis.surf.blk=[[3.6,4.45,-2.7,-1.5],[1.45,2.75,-2.7,-1.75],[4.05,5.2,1.0,2.7],[-4.75,-3.2,-1.6,-.6]];},[],'Titanic provisions store orlop');SETS.provis.spawn=[2.6,0,0,PI/2];
/* ---- carga refrigerada, a ré da antepara N ---- */
mkRoom('cargafr','Porão de carga refrigerada (ré)',11,2.6,7.6,SVFORRO,pineT,(g,w,d,h)=>{const L=[],D=[],wh=0xdfe6e6,ir=0x3a3d40,wd=0xa9804e;
 /* grades de tubo de ferro no teto e nos costados, onde corria a salmoura gelada */for(let i=0;i<11;i++)L.push([fnC(.025,.025,w-.3,8),wh,0,h-.13,-d/2+.55+i*.65,0,0,PI/2]);[-1,1].forEach(s=>{for(let i=0;i<7;i++)L.push([fnC(.025,.025,w-.3,8),wh,0,.45+i*.26,s*(d/2-.09),0,0,PI/2]);[-4.6,-1.5,1.5,4.6].forEach(x=>L.push([fnB(.05,1.9,.03),ir,x,1.2,s*(d/2-.05)]));});[-4.4,-1.5,1.5,4.4].forEach(x=>L.push([fnB(.04,.03,d-.8),ir,x,h-.165,0]));
 [-3.6,0,3.6].forEach(x=>L.push([fnC(.07,.07,h,14),0xd8d4c6,x,h/2,0]));/* estrado de ripas, para o ar frio passar por baixo da carga */[-1,1].forEach(s=>{for(let i=0;i<4;i++)L.push([fnB(9.2,.05,.08),wd,-.5,.03,s*(1.75+i*.5)]);});
 const C=[0xb99a66,0xa88a58,0xc2a470,0xb08e5c];let n=0;[-1,1].forEach(s=>{for(let i=0;i<10;i++){const x=-4.6+i*.9,hh=2+((i*3+(s>0?1:0))%3);for(let z=0;z<2;z++)for(let y=0;y<hh-(z?0:1);y++){npAt(D,czCrate(.62,.78,.42,C[n%4]),x+.02*((n%3)-1),.27+y*.43,s*(2.0+z*.74),.03*((n%3)-1));n++;}}});
 rfAdd(g,L,p3Mat());rfAdd(g,D,p3Mat());lampCage(-2.6,h-.22,0,g,.8,10);lampCage(2.6,h-.22,0,g,.8,10);addDoor(g,SETS.cargafr,w/2,0,0,-1,0,'provis');
 SETS.cargafr.surf.blk=[[-5.2,4.0,-3.8,-1.5],[-5.2,4.0,1.5,3.8],[-3.75,-3.45,-.15,.15],[-.15,.15,-.15,.15],[3.45,3.75,-.15,.15]];},[],'Titanic refrigerated cargo hold');SETS.cargafr.spawn=[2.6,0,.6,PI/2];
/* ---- túnel dos eixos: dois compartimentos, com os três eixos ---- */
const TNL={e:{},LX:7.95,LZ:-2.66,/* escada de cada compartimento */p:{tunel:[7.95,-2.66],tunelr:[8.15,-1.7]}};
/* escada de mão com a boca no teto */
function tnEsc(g,L,X,Z,h,fn){const st=0x8d9296;[-.26,.26].forEach(e=>L.push([fnB(.05,h-.1,.05),st,X,(h-.1)/2,Z+e]));for(let i=0;i<13;i++)L.push([fnC(.014,.014,.54,8),st,X,.3+i*.32,Z,PI/2]);[1.3,2.8,4.1].forEach(y=>[-.26,.26].forEach(e=>L.push([fnB(.28,.03,.03),st,X+.14,y,Z+e])));
 L.push([fnB(.8,.3,.05),0xc9c6ba,X-.12,h-.15,Z-.42],[fnB(.8,.3,.05),0xc9c6ba,X-.12,h-.15,Z+.42],[fnB(.05,.3,.88),0xc9c6ba,X-.52,h-.15,Z]);const LP=[[fnB(.76,.01,.8),0x050607,X-.12,h-.012,Z]];rfAdd(g,LP,p3Mat()).userData.vlFora=1;tqSpot(g,X-.05,2.2,Z,.5,4.3,.8,fn);}
/* linha de eixo com flanges, parafusos e mancais. x0 a x1, z, raio, altura; ex: malha que gira */
function tnEixo(g,id,x0,x1,z,r,y,L){const S1=0xc3c8ca,S2=0x8b9092,gr=0x4d5b4e,ir=0x2b2d30,br=0xb8924a,Q=[[fnC(r,r,x1-x0,28),S1,(x0+x1)/2,0,0,0,0,PI/2]];
 for(let x=x0+2.4;x<x1-1;x+=5.6){[-.075,.075].forEach(e=>Q.push([fnC(r*1.6,r*1.6,.14,28),S2,x+e,0,0,0,0,PI/2]));for(let q=0;q<8;q++){const a=q*PI/4;Q.push([fnC(.035,.035,.38,8),0x5e6466,x,Math.cos(a)*r*1.34,Math.sin(a)*r*1.34,0,0,PI/2]);}
  const b=x+2.6;if(b<x1-.7)L.push([fnB(.62,y-r*.4,r*2+.5),gr,b,(y-r*.4)/2,z],[fnB(.8,.1,r*2+.8),ir,b,.05,z],[fnC(r+.13,r+.13,.56,24),gr,b,y,z,0,0,PI/2],[fnC(r+.16,r+.16,.07,24),fnDark(gr,1.15),b-.24,y,z,0,0,PI/2],[fnC(r+.16,r+.16,.07,24),fnDark(gr,1.15),b+.24,y,z,0,0,PI/2],[fnC(.05,.035,.12,12),br,b,y+r+.18,z],[fnB(.3,.08,.2),ir,b,y+r+.12,z],[fnC(.013,.013,.5,8),br,b+.2,y+r+.05,z+.18]);}
 const o=rfAdd(g,Q,p3Mat());o.position.set(0,y,z);o.userData.mv=1;(TNL.e[id]=TNL.e[id]||[]).push(o);}
function tnCasca(L,w,d,h){const st=0xcfccc0,br=0xb8924a,wt=0xd9d8d0;for(let x=-w/2+.45;x<w/2;x+=.91){[-1,1].forEach(s=>L.push([fnB(.08,h,.16),st,x,h/2,s*(d/2-.08)]));L.push([fnB(.09,.2,d),st,x,h-.1,0]);}
 /* tubos: aspiração de porão, lastro e água de resfriamento dos mancais, com registros */[[.14,2.55,0xb9b19c],[.09,2.9,0x8d5a3a],[.045,3.18,br]].forEach(q=>L.push([fnC(q[0],q[0],w-.05,16),q[2],0,q[1],d/2-.38,0,0,PI/2]));for(let x=-w/2+1.5;x<w/2-1;x+=3.4)L.push([fnC(.2,.2,.05,20),wt,x,2.55,d/2-.38,0,0,PI/2],[fnB(.05,.07,.4),st,x+.9,2.36,d/2-.2]);[-w/4,w/4].forEach(x=>L.push([fnC(.12,.12,.26,16),0x6d7274,x,2.55,d/2-.38],[fnC(.018,.018,.34,10),br,x,2.86,d/2-.52],[new T.TorusGeometry(.13,.014,8,24),0x9a2a22,x,2.55,d/2-.66]));}
mkRoom('tunel','Túnel dos eixos (a ré dos dínamos)',16.4,4.5,10.4,bhSteelT,plateT,(g,w,d,h)=>{const L=[],st=0x8d9296,ir=0x2b2d30;TNL.e.tunel=[];tnCasca(L,w,d,h);
 tnEixo(g,'tunel',-w/2,w/2,0,.29,1.3,L);[-1,1].forEach(s=>tnEixo(g,'tunel',-w/2,w/2,s*3.55,.32,1.2,L));/* caixas de vedação nas anteparas */[-1,1].forEach(e=>[0,-3.55,3.55].forEach(z=>L.push([fnC(.56,.56,.09,28),0x6d7274,e*(w/2-.045),z?1.2:1.3,z,0,0,PI/2],[fnC(.43,.45,.24,28),0x4d5b4e,e*(w/2-.2),z?1.2:1.3,z,0,0,PI/2])));
 /* escada da saída de emergência até a passagem do convés E */const X=TNL.LX,Z=TNL.LZ;tnEsc(g,L,X,Z,h,()=>tnClimb('tunel'));
 /* almotolia e balde junto ao mancal */trpBalde(L,-2.1,0,-2.3,0x6d7274);L.push([fnC(.06,.075,.13,16),0xa8623a,-1.75,.065,-2.32],[fnC(.006,.01,.2,8),0xa8623a,-1.66,.19,-2.32,0,0,-.7]);rfAdd(g,L,p3Mat());
 [-5.6,0,5.6].forEach(x=>lampCage(x,h-.32,-1.6,g,.95,11));lampCage(0,h-.32,3.2,g,.6,10);addDoor(g,SETS.tunel,-w/2,0,-1.45,1,0,'dinamos');addDoor(g,SETS.tunel,w/2,0,-1.45,-1,0,'tunelr');SETS.tunel.lbl=[{p:[X+.1,0,Z],n:[-1,0],lp:'Saída de emergência: Scotland Road'}];
 SETS.tunel.surf.blk=[[-w/2,w/2,-.8,.8],[-w/2,w/2,-5.2,-2.95],[-w/2,w/2,2.95,5.2],[-2.4,-1.5,-2.95,-2.1]];},[],'Titanic propeller shaft tunnel');SETS.tunel.spawn=[-5.6,0,-1.6,-PI/2];
/* a ré da antepara O: os eixos laterais entram nos tubos telescópicos do casco e só o central segue até a antepara P */
mkRoom('tunelr','Túnel dos eixos (compartimento de ré)',16.8,4.5,8.8,bhSteelT,plateT,(g,w,d,h)=>{const L=[],gy=0x6d7274,gr=0x4d5b4e;TNL.e.tunelr=[];tnCasca(L,w,d,h);tnEixo(g,'tunelr',-w/2,w/2,0,.29,1.3,L);[-1,1].forEach(s=>{tnEixo(g,'tunelr',-w/2,.4,s*3.3,.32,1.2,L);/* bucha e tubo telescópico */L.push([fnC(.66,.66,.1,30),gy,.35,1.2,s*3.3,0,0,PI/2],[fnC(.5,.5,.4,28),gr,.1,1.2,s*3.3,0,0,PI/2],[fnC(.6,.6,w/2-.4,30),gy,.4+(w/2-.4)/2,1.2,s*3.3,0,0,PI/2]);for(let q=0;q<10;q++)L.push([fnC(.025,.025,.09,8),0xb8924a,.27,1.2+Math.cos(q*PI/5)*.58,s*3.3+Math.sin(q*PI/5)*.58,0,0,PI/2]);for(let x=2;x<w/2;x+=1.82)L.push([fnB(.1,1.0,1.5),0xb9b5a8,x,.5,s*3.3]);});
 L.push([fnC(.66,.66,.12,30),gy,w/2-.06,1.3,0,0,0,PI/2],[fnC(.48,.5,.34,28),gr,w/2-.24,1.3,0,0,0,PI/2]);/* saída de emergência até a casa da máquina do leme (m6m_tripula.js) */{const [X,Z]=TNL.p.tunelr;tnEsc(g,L,X,Z,h,()=>tnClimb('tunelr'));SETS.tunelr.lbl=[{p:[X+.1,0,Z],n:[-1,0],lp:'Saída de emergência: máquina do leme'}];}rfAdd(g,L,p3Mat());[-5.6,0,5.6].forEach(x=>lampCage(x,h-.32,-1.6,g,.9,11));lampCage(1,h-.32,2.6,g,.6,10);addDoor(g,SETS.tunelr,-w/2,0,-1.45,1,0,'tunel');
 SETS.tunelr.surf.blk=[[-w/2,w/2,-.8,.8],[-w/2,w/2,-4.4,-2.6],[-w/2,w/2,2.6,4.4]];},[],'Titanic propeller shaft tunnel');SETS.tunelr.spawn=[-5.6,0,-1.6,-PI/2];
/* sala dos dínamos: porta para a turbina a vante e para o túnel a ré */
enrich('dinamos',(g,s)=>{addDoor(g,s,-7.5,0,4.6,1,0,'w:caldeiras:dinV');addDoor(g,s,7.5,0,-1.5,-1,0,'tunel');});
['provis','cargafr','tunel','tunelr'].forEach((id,i)=>{SETS[id].O=V(-240+i*160,-2800,0);});
/* os eixos giram com as máquinas; quem anda até a escada sobe por ela */
function tnStep(dt){const L=TNL.e[S.visit];if(!L)return;const a=typeof sim==='object'?sim:null;if(a)L.forEach((o,i)=>o.rotation.x=i?(i>1?1:-1)*a.ang:a.tang);const p=TNL.p[S.visit];if(p&&keys.w&&-Math.sin(F.yaw)>.6){const O=SETS[S.visit].O;if(F.p.y-O.y<1&&Math.hypot(F.p.x-O.x-p[0]+.2,F.p.z-O.z-p[1])<.62)tnClimb(S.visit);}}
function tnClimb(id){id=TNL.p[id]?id:'tunel';const O=SETS[id].O,X=O.x+TNL.p[id][0]-.38,Z=O.z+TNL.p[id][1];if(F.p.y-O.y>1||Math.hypot(F.p.x-X,F.p.z-Z)>4.6)return;const a=F.p.clone(),y0=F.yaw,p0=F.pitch;let y1=-PI/2;while(y1-y0>PI)y1-=2*PI;while(y1-y0<-PI)y1+=2*PI;let k0=-1;
 tqRun('escEmerg',3,t=>{if(S.visit!==id)return;const u=tqE(Math.min(1,t/.8)),v=Math.max(0,(t-.8)/2.2);F.p.set(a.x+(X-a.x)*u,O.y+2.6*v,a.z+(Z-a.z)*u);F.ys=F.p.y;F.yaw=y0+(y1-y0)*u;F.pitch=p0+(.55-p0)*u;const k=Math.floor(v*8);if(v>0&&k!==k0){k0=k;trpDegrau();}},()=>{if(S.visit!==id)return;if(id==='tunel')trpSai('tunel');else lmSai();});}
