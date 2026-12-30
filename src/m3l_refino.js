/* ================= ACABAMENTO DOS QUARTOS E SALÕES =================
   Cortinas pregueadas, rodapés, cornijas, guarnições, nervuras de forro e móveis de cabine em volume, no lugar das caixas simples.
   Cada conjunto vira uma malha única com cor por vértice: detalhe sem pesar. Medidas, cores e padrões são reconstrução no estilo da época. */
let _rfM=null,_rfC=null;
const rfMat=()=>_rfM||(_rfM=mtrHook(new T.MeshStandardMaterial({vertexColors:true,roughness:.6,emissive:0x1c1a16,side:DS}))),rfCeilMat=()=>_rfC||(_rfC=new T.MeshStandardMaterial({vertexColors:true,roughness:.8,emissive:0x54504a}));
const RFW=0xf0ede4;
function rfAdd(g,L,m){const o=new T.Mesh(fnMerge(L),m||rfMat());g.add(o);return o;}
/* pano pregueado; tie: altura (0 a 1) da braçadeira que junta o tecido para o lado sd; sem tie, cai reto */
function rfCloth(w,h,sd,tie){const k='pano'+[w,h,sd,tie];if(FNG[k])return FNG[k];const nx=18,ny=tie?9:3,P=[],I=[];for(let j=0;j<=ny;j++){const v=j/ny,y=h/2-v*h,t=1-v,q=tie?1-.52*Math.exp(-Math.pow((t-tie)/.2,2)):1;
  for(let i=0;i<=nx;i++){const u=i/nx,x=sd*w/2-sd*w*u*q;P.push(x,y,Math.sin(u*PI*7)*.02*(.45+.55*q));}}
 for(let j=0;j<ny;j++)for(let i=0;i<nx;i++){const a=j*(nx+1)+i,b=a+nx+1;I.push(a,b,a+1,a+1,b,b+1);}
 const o=new T.BufferGeometry();o.setAttribute('position',new T.Float32BufferAttribute(P,3));o.setIndex(I);o.computeVertexNormals();return FNG[k]=o;}
/* par de cortinas presas dos lados da janela, com bandô e varão; (x,y,z) é o centro da janela na parede */
function rfCurtains(g,list,w,h,col,o){o=o||{};const pw=o.pw||.36,ch=o.ch||h+.22,G0=fnGet('cort'+[w,h,col,pw,ch,o.short],()=>{const L=[],top=ch/2,br=0xc9a24a;[-1,1].forEach(s=>{L.push([rfCloth(pw,ch,s,.36),col,s*(w/2+pw/2-.12),0,.075],[fnB(.09,.035,.075),br,s*(w/2+pw-.2),-ch*.14,.075]);});
  L.push([fnC(.013,.013,w+pw*2+.02,8),br,0,top+.02,.075,0,0,PI/2]);[-1,1].forEach(s=>L.push([new T.SphereGeometry(.026,8,6),br,s*(w/2+pw+.02),top+.02,.075]));if(!o.short)L.push([rfCloth(w+pw*2-.2,.24,1,0),fnDark(col,.9),0,top-.1,.11]);return L;});
 list.forEach(q=>{const m=new T.Mesh(G0,fnMat());m.position.set(q[0],q[1],q[2]);m.rotation.y=q[3]||0;g.add(m);});}
/* rodapé e cornija nas quatro paredes, interrompidos nas portas (lidas da própria sala); skip: paredes sem friso; extra: portas fechadas {N,S,E,W} */
/* o rodapé espera a sala inteira ficar pronta (rfTrimFim, no fim de toda montagem): assim toda porta, mesmo a acrescentada depois por outro módulo, abre o seu vão no rodapé */
function rfTrim(...a){(a[0].userData.trim=a[0].userData.trim||[]).push(a);}
function rfTrimFim(g){(g.userData.trim||[]).forEach(a=>rfTrimDo(...a));delete g.userData.trim;}
function rfTrimDo(g,s,w,h,d,o){o=o||{};const ox=o.ox||0,oz=o.oz||0,c=o.c||RFW,L=[],gp={N:[],S:[],E:[],W:[]};(s.doors||[]).forEach(q=>{const x=q.p[0]-ox,z=q.p[2]-oz;if(!q.n||Math.abs(x)>w/2+.1||Math.abs(z)>d/2+.1)return;const put=(a,v)=>q.larg?a.push(v-q.larg+.51,v,v+q.larg-.51):q.wide?a.push(v-.35,v+.35):a.push(v);if(q.n[1]>.5)put(gp.N,x);else if(q.n[1]<-.5)put(gp.S,x);else if(q.n[0]<-.5)put(gp.E,z);else put(gp.W,z);});(o.vao||[]).forEach(([k,v,w])=>gp[k].push(v-w+.51,v,v+w-.51));
 Object.keys(o.extra||{}).forEach(k=>gp[k].push(...o.extra[k]));
 ['N','S','E','W'].forEach(k=>{if((o.skip||'').includes(k))return;const ew=k==='E'||k==='W',len=ew?d:w,sg=(k==='E'||k==='S')?-1:1,off=ew?w/2:d/2,put=(a,b,y,hh,dp,col)=>{if(b-a<.03)return;const u=(a+b)/2,q=ew?[ox-sg*(off-dp/2),y,oz+u,0,PI/2]:[ox+u,y,oz-sg*(off-dp/2)];L.push([fnB(+(b-a).toFixed(3),hh,dp),col,...q]);};
  let a=-len/2;gp[k].slice().sort((p,q)=>p-q).concat([99]).forEach(q=>{const b=Math.min(len/2,q-.58);put(a,b,.075,.15,.022,c);put(a,b,.16,.02,.034,c);a=Math.max(a,q+.58);});
  put(-len/2,len/2,h-.05,.1,.045,c);put(-len/2,len/2,h-.025,.05,.09,c);put(-len/2,len/2,h-.15,.025,.022,c);});rfAdd(g,L);}
/* forro claro com nervuras de gesso em quadros */
function rfCeil(g,w,h,d,nx,nz,o){o=o||{};stCeil(g);const L=[],c=o.c||0xf4f1ea,ox=o.ox||0,oz=o.oz||0;for(let i=1;i<nx;i++)L.push([fnB(.09,.035,d-.1),c,ox-w/2+w*i/nx,h-.018,oz],[fnB(.04,.02,d-.1),c,ox-w/2+w*i/nx,h-.044,oz]);for(let i=1;i<nz;i++)L.push([fnB(w-.1,.033,.09),c,ox,h-.017,oz-d/2+d*i/nz],[fnB(w-.1,.018,.04),c,ox,h-.042,oz-d/2+d*i/nz]);if(L.length)rfAdd(g,L,rfCeilMat());}
/* móveis de cabine: guarda-roupa, lavatório e aquecedor; frente para +z */
/* guarda-roupa: caixa e folhas são as mesmas peças fechado e aberto (o toque só gira as folhas em volta das dobradiças).
   A folha cobre a frente inteira da caixa, com 2 mm de folga no meio; o eixo fica na quina de fora, então ela abre sem entrar na lateral.
   rfWSty: mogno com cornija dentada (cabine da 1ª classe) ou carvalho com almofada alta e filete claro (capitão) */
const rfWSty=w=>w>1.15?{m:0x6e3a20,k:0x4a2612,p:0x7d4526,dent:1}:{m:0x7a5028,k:0x54351a,p:0x8a5e32,dent:0};
function rfWBody(w,h,dp){const {m,k,dent}=rfWSty(w),L=[[fnB(.024,h-.17,dp),m,-w/2+.012,(h-.17)/2+.09,0],[fnB(.024,h-.17,dp),m,w/2-.012,(h-.17)/2+.09,0],[fnB(w-.04,h-.17,.016),k,0,(h-.17)/2+.09,-dp/2+.01],[fnB(w-.04,.024,dp-.004),m,0,.102,0],[fnB(w-.04,.024,dp-.004),m,0,h-.092,0],
  [fnB(w+.012,.09,dp+.04),k,0,.045,.014],[fnB(w+.004,.014,dp+.03),m,0,.093,.012],[fnB(w+.02,.05,dp+.046),m,0,h-.055,.014],[fnB(w+.06,.018,dp+.086),m,0,h-.021,.018],[fnB(w+.08,.014,dp+.106),k,0,h-.007,.02]];
 if(dent)for(let x=-w/2+.02;x<w/2;x+=.034)L.push([fnB(.018,.022,.014),m,x,h-.05,dp/2+.042]);[-1,1].forEach(s=>[.24,h/2,h-.26].forEach(y=>L.push([fnC(.0065,.0065,.075,10),0xb8924a,s*(w/2+.002),y,dp/2+.003],[new T.SphereGeometry(.0075,8,6),0xb8924a,s*(w/2+.002),y+.04,dp/2+.003],[new T.SphereGeometry(.0075,8,6),0xb8924a,s*(w/2+.002),y-.04,dp/2+.003])));return L;}
/* folha com o eixo em x=0; estende-se para o meio do móvel; s: lado da dobradiça */
function rfWLeaf(w,h,s){const {m,k,p,dent}=rfWSty(w),W=w/2-.003,H=h-.2,y=H/2+.11,x=-s*W/2,b=.075,L=[[fnB(W,H,.014),k,x,y,.013]];
 [[0,H/2-b/2,W,b],[0,-H/2+.05,W,.1],...(dent?[[0,-.1,W,.085]]:[])].forEach(q=>L.push([fnB(q[2],q[3],.026),m,x+q[0],y+q[1],.013]));[-1,1].forEach(q=>L.push([fnB(b,H,.026),m,x+q*(W/2-b/2),y,.013]));
 (dent?[[H/2-b,-.0575],[-.1425,-H/2+.1]]:[[H/2-b,-H/2+.1]]).forEach(q=>{const hh=q[0]-q[1],yy=y+(q[0]+q[1])/2,ww=W-2*b;L.push([fnPad(ww-.03,.02,hh-.03,.009),p,x,yy,.021,PI/2]);[[0,hh/2-.006,ww,.012],[0,-hh/2+.006,ww,.012],[-ww/2+.006,0,.012,hh],[ww/2-.006,0,.012,hh]].forEach(e=>L.push([fnB(e[2],e[3],.012),dent?k:0xc2a468,x+e[0],yy+e[1],.022]));});
 /* fechadura: espelho de latão, buraco da chave e puxador de argola na folha direita; na esquerda, só o puxador */const u=-s*(W-.036),v=y-.02;L.push([fnB(.026,.085,.004),0xb8924a,u,v,.028],[fnC(.0045,.0045,.002,10),0x1a120a,u,v-.026,.0305,PI/2],[new T.TorusGeometry(.0135,.0028,8,18),0xc9a24a,u,v+.008,.036,.35],[new T.SphereGeometry(.006,10,8),0xc9a24a,u,v+.022,.033]);if(s>0)L.push([fnB(.014,H,.008),m,-s*W,y,.029]);return L;}
const rfWardrobe=(w,h,dp)=>fnGet('gr'+[w,h,dp],()=>{const L=rfWBody(w,h,dp);[-1,1].forEach(s=>npAt(L,rfWLeaf(w,h,s),s*w/2,0,dp/2+.003,0));return L;});
const rfWash=(w,dp)=>fnGet('lav'+[w,dp],()=>{const m=0x6e3a20,k=0x4a2612,mb=0xeeeae0,br=0xc9a24a,lt=p=>new T.LatheGeometry(p.map(q=>new T.Vector2(q[0],q[1])),20),L=[[fnB(w,.74,dp-.04),m,0,.43,-.02],[fnB(w-.04,.08,dp-.08),k,0,.04,-.03],[fnB(w+.04,.035,dp+.03),mb,0,.82,0],[fnB(w+.04,.2,.02),mb,0,.93,-dp/2+.01]];
 [-1,1].forEach(s=>L.push([fnB(w/2-.04,.54,.018),k,s*w/4,.42,dp/2-.035],[fnB(w/2-.09,.49,.018),fnDark(m,1.2),s*w/4,.42,dp/2-.03],[new T.SphereGeometry(.014,8,6),br,s*.035,.46,dp/2-.012],...npAt([],leiPil2(dp/2-.125,.092),s*.065,.8375,-dp/2+.07)));
 L.push([lt([[0,.0],[.07,.0],[.15,.045],[.165,.05],[.17,.044],[.155,.03]]),0xfaf9f4,0,.838,.03]);
 /* espelho bisotado em moldura, com prateleira e copos */L.push([fnB(w*.72,.66,.03),m,0,1.5,-dp/2+.016],[fnB(w*.72-.09,.57,.012),0xb9c9cf,0,1.5,-dp/2+.034],[fnB(w*.6,.015,.1),mb,0,1.1,-dp/2+.05]);[-1,1].forEach(s=>L.push([fnC(.028,.024,.085,10),0xdfe9ec,s*w*.2,1.15,-dp/2+.055]));return L;});
const rfHeater=()=>fnGet('aqc',()=>{const b=0xb8924a,L=[[fnB(.5,.4,.12),0x2a241e,0,.25,0],[fnB(.54,.03,.17),b,0,.465,0],[fnB(.54,.03,.17),b,0,.045,0]];[-.25,.25].forEach(x=>L.push([fnB(.03,.42,.15),b,x,.25,0]));for(let i=-5;i<=5;i++)L.push([fnB(.011,.38,.012),b,i*.041,.25,.066]);return L;});
function rfPut(g,geo,x,z,ry){const o=new T.Mesh(geo,fnMat());o.position.set(x,0,z);o.rotation.y=ry||0;g.add(o);/* lavatório: cruzetas soltas, que giram */if(/^lav/.test(geo.name)){const d=+geo.name.split(',')[1];o.updateMatrix();[-1,1].forEach(s=>{const p=V(s*.065,.8375+.092*.86+.05,-d/2+.07).applyMatrix4(o.matrix);leiCross(g,p.x,p.y,p.z,ry||0);});}return o;}
/* escrivaninha: mata-borrão, papéis, tinteiro e luminária de mesa de latão (só a peça, sem luz própria) */
const rfDesk=()=>fnGet('escr',()=>[[fnB(.5,.008,.34),0x2f4a3a,0,.785,.05],[fnB(.21,.004,.29),0xf4efe0,.06,.792,.05,0,.12],[fnC(.032,.036,.045,10),0x1f2230,.33,.803,-.12],[fnC(.022,.022,.012,10),0xc9a24a,.33,.832,-.12],[fnC(.07,.085,.02,16),0xc9a24a,-.42,.79,-.15],[fnC(.009,.009,.3,8),0xc9a24a,-.42,.95,-.15],[fnC(.045,.12,.1,16),0x2f5a3a,-.42,1.12,-.15],[fnC(.046,.046,.012,12),0xc9a24a,-.42,1.175,-.15]]);

enrich('cabines',(g,s)=>{/* 1ª classe */
 const a=G();rfTrim(a,s,5,2.6,4.2);sofa(a,1.2,1.72,PI,0x6a2a30,1.8);rtab(a,.9,.2,.45,MAHc);rfPut(a,rfWardrobe(1.2,2,.55),-1.6,1.8,PI);rfPut(a,rfWash(.92,.5),2.23,-1.4,-PI/2);rfPut(a,rfHeater(),.4,-2.0);
 rfCurtains(a,[[1.5,1.6,-2.1,0]],.42,.62,0x7a1f28,{pw:.26,ch:.92});
 /* edredom de cetim dobrado aos pés da cama */const e=[[leiMat(.56,1.36,.115),0x8a2f38,-.68,.583,-1.2]];[-.42,-.14,.14,.42].forEach(z=>e.push([fnB(.5,.006,.012),0x5e1c24,-.68,.7,-1.2+z]));rfAdd(a,e,fnMat());g.add(a);
 /* 2ª classe */
 const b=G();rfTrim(b,s,3,2.4,2.6,{oz:7});sofa(b,-.3,7.92,PI,0x4a3a5a,1.7);rfPut(b,rfWash(.55,.42),1.13,5.93);
 const L=[];[.45,1.35].forEach(y=>{[-1.16,.3].forEach((x,i)=>L.push([rfCloth(i?.36:.6,.8,i?1:-1,0),0x2f4a6a,x,y+.52,6.59]));L.push([fnC(.011,.011,1.98,8),0xc9a24a,-.45,y+.93,6.59,0,0,PI/2],[fnB(1.2,.14,.022),0x7a4526,-.45,y+.12,6.575]);});
 /* escadinha do leito de cima */[.0,.3].forEach(x=>L.push([fnB(.035,1.42,.03),0x7a4526,x+.1,.72,6.63,-.05]));for(let i=0;i<4;i++)L.push([fnB(.3,.025,.05),0x7a4526,.25,.28+i*.3,6.645-i*.014]);rfAdd(b,L,fnMat());
 rfCurtains(b,[[-.3,1.6,8.3,PI]],.42,.5,0x2f4a6a,{pw:.22,ch:.74});g.add(b);});
enrich('capitao',(g,s)=>{const w=8,d=4.2,h=2.6;rfTrim(g,s,w,h,d,{skip:'W'});stCeil(g);rfCurtains(g,[[-2.23,1.8,-d/2,0],[1.875,1.73,-d/2,0]],.62,1.17,0x2f4a3a,{pw:.24,ch:1.32});
 const k=rfPut(g,rfDesk(),-1.6,-1.35);k.position.y=0;rfPut(g,rfWardrobe(1.1,1.95,.5),3.3,1.83,PI);rfPut(g,rfWash(.8,.45),1.45,1.86,PI);
 /* guarnição do vão entre a sala e o quarto */const c=RFW,L=[[fnB(.16,2.58,.07),c,.6,1.29,.5],[fnB(.13,.15,2.6),c,.6,.075,-.8],[fnB(.14,.03,2.6),c,.6,.165,-.8],[fnB(.2,.1,2.6),c,.6,2.55,-.8]];rfAdd(g,L);});
enrich('corredor',(g,s)=>{const w=26,h=2.5,d=1.9,ds=[];for(let x=-11;x<=11;x+=2.75)ds.push(x);rfTrim(g,s,w,h,d,{extra:{N:ds.filter(x=>Math.abs(x)>.1&&Math.abs(x-5.5)>.1).concat(-6.875),S:ds}});rfCeil(g,w,h,d,10,1);
 /* guarnição das portas fechadas das cabines */const L=[];ds.forEach(x=>[-1,1].forEach(k=>{if(k<0&&(Math.abs(x)<.1||Math.abs(x-5.5)<.1))return;const z=k*(d/2-.017);/* mesma guarnição das que abrem */[-1,1].forEach(q=>L.push([fnB(.1,2.15,.035),DKBW,x+q*.51,1.075,z]));L.push([fnB(1.16,.1,.035),DKBW,x,2.2,z]);}));rfAdd(g,L);});
enrich('leitura',(g,s)=>{const w=12,h=3.4,d=9;rfTrim(g,s,w,h,d);rfCeil(g,w,h,d,4,3);rfCurtains(g,[-4,-1.5,1.5,4].map(x=>[x,2,d/2,PI]),1.2,2,0xa8566a,{pw:.34});rfCurtains(g,[[-w/2,2,0,PI/2]],3.2,2.4,0xa8566a,{pw:.5});});
enrich('lounge',(g,s)=>{const w=18,h=3.7,d=14;rfTrim(g,s,w,h,d,{c:0x7a4c28});rfCeil(g,w,h,d,6,4);const W=[-5,-1,3,7];rfCurtains(g,W.map(x=>[x,2,-d/2,0]).concat(W.map(x=>[x,2,d/2,PI])),1.6,2.2,0x3a6a4a,{pw:.4});});
enrich('fumar',(g,s)=>{const w=14,h=3.5,d=12;rfTrim(g,s,w,h,d,{c:0x5a2818});rfCeil(g,w,h,d,5,4);});
enrich('restaurante',(g,s)=>{const w=14,h=3.2,d=12;rfTrim(g,s,w,h,d,{c:0x8a5a32});rfCurtains(g,[-4,0,4].map(x=>[x,1.9,-d/2,0]),1.5,2,0xa8566a,{pw:.4});});
enrich('biblioteca',(g,s)=>{const w=12,h=3,d=9;rfTrim(g,s,w,h,d,{c:0xb08a58});rfCeil(g,w,h,d,4,3);const W=[-3.5,0,3.5];rfCurtains(g,W.map(x=>[x,1.8,-d/2,0]).concat(W.map(x=>[x,1.8,d/2,PI])),1.2,1.7,0x7d8a5e,{pw:.38});});
enrich('cafe',g=>stCeil(g));
/* quadra de squash: raquetes e bola junto à parede do fundo; o resto está em m3zi_squash.js */
enrich('squash',g=>{stCeil(g);tqSquash(g,9.2);});
