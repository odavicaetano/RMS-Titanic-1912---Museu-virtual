
/* ================= RETRATO A GRAFITE (easter egg da suíte) =================
   Desenho original do museu: uma passageira imaginária, vestida e penteada à moda de 1912. Não copia o desenho nem o rosto de ninguém do filme.
   dsTracos() devolve a lista de traços na ordem em que uma mão os faria (construção, contornos, detalhes, sombras); dsSegs() reparte o tempo entre eles,
   com as pausas da mão, de 0 a 1; dsPinta() risca no papel do segmento a até o b. Tudo em código, sem imagem nenhuma. Folha de 600 x 800. */
let _dsT=null;
function dsTracos(){if(_dsT)return _dsT;let sd=1912;const R=()=>(sd=(sd*16807)%2147483647)/2147483647,rr=(a,b)=>a+(b-a)*R(),T_=[];let gr=0;
 /* curva suave pelos pontos dados */
 const cv_=(P,n)=>{const o=[],m=P.length-1;for(let i=0;i<m;i++){const a=P[Math.max(0,i-1)],b=P[i],c=P[i+1],d=P[Math.min(m,i+2)],k=n||Math.max(3,Math.ceil(Math.hypot(c[0]-b[0],c[1]-b[1])/7));for(let j=0;j<k;j++){const t=j/k,u=t*t,v=u*t;o.push([0,1].map(e=>.5*(2*b[e]+(c[e]-a[e])*t+(2*a[e]-5*b[e]+4*c[e]-d[e])*u+(3*b[e]-a[e]-3*c[e]+d[e])*v)));}}o.push(P[m].slice());return o;};
 const at=(Q,u)=>{const f=Math.max(0,Math.min(1,u))*(Q.length-1),i=Math.min(Q.length-2,f|0),t=f-i;return[Q[i][0]+(Q[i+1][0]-Q[i][0])*t,Q[i][1]+(Q[i+1][1]-Q[i][1])*t];};
 /* k: tipo de gesto (c contorno, h hachura, f fio); v: px por segundo; w: largura; a: força */
 /* cabeça levemente virada e inclinada: os traços do rosto andam para o lado, o contorno quase não, e tudo gira um pouco sobre o pescoço */
 let cab=1;const vira=p=>{const u=(p[0]-303)/100,v=(p[1]-350)/150,k=Math.max(0,1-u*u)*Math.max(0,1-v*v*.55),x=p[0]+11*k-305,y=p[1]-505,q=Math.min(1,Math.max(0,(520-p[1])/60))*.075,c=Math.cos(q),s=Math.sin(q);return[305+x*c-y*s,505+x*s+y*c];};
 const put=(P,w,a,k)=>{T_.push({p:cab?P.map(vira):P,w,a,k:k||'c',g:gr});};
 /* contorno à mão: a linha passa duas vezes, a segunda mais curta e um pouco fora do lugar */
 const ln=(P,w,a,o)=>{o=o||{};const Q=cv_(P),j=o.j===undefined?.7:o.j,f1=rr(0,9),f2=rr(0,9),wob=(q,s)=>q.map((p,i)=>[p[0]+Math.sin(i*.31+f1+s)*j*.6+rr(-.18,.18),p[1]+Math.cos(i*.27+f2+s)*j*.6+rr(-.18,.18)]);put(wob(Q,0),w,a);if(!o.um){const n=Q.length,i0=(n*rr(.02,.25))|0,i1=(n*rr(.7,.98))|0;if(i1-i0>3)put(wob(Q,2).slice(i0,i1).map(p=>[p[0]+rr(-.2,.9),p[1]+rr(-.2,.7)]),w*.8,a*.62);}};
 const mir=(P,c)=>P.map(p=>[2*c-p[0],p[1]]);
 /* ---- referências do rosto ---- */
 const rosto=[[211,300],[208,345],[212,388],[226,427],[254,463],[288,484],[314,486],[340,470],[369,433],[387,391],[393,345],[391,300]],
  cabH=[[212,394],[203,346],[209,304],[228,272],[260,254],[292,250],[322,240],[354,252],[380,274],[395,306],[400,346],[393,392]],
  cabO=[[214,414],[176,384],[152,318],[150,244],[192,176],[286,140],[382,152],[442,212],[456,296],[434,372],[392,412]],
  EL=262,ER=348,EY=351;
 /* ---- 0: construção, quase apagada ---- */
 {const ov=(cx,cy,a,b,t0)=>Array.from({length:44},(_,i)=>{const t=t0+i/40*2*PI;return[cx+Math.cos(t)*a,cy+Math.sin(t)*b];});put(ov(302,345,104,142,2.2),.9,.2);put(ov(300,280,152,146,2.6),.9,.16);put(cv_([[304,205],[309,350],[307,490]]),.8,.17);put(cv_([[200,352],[300,356],[402,350]]),.8,.17);put(cv_([[226,410],[306,414],[384,408]]),.7,.13);put(cv_([[246,441],[308,444],[368,440]]),.7,.13);
  put(cv_([[92,668],[190,588],[304,566],[424,586],[528,664]]),.9,.17);}
 gr=1;/* contorno do rosto e do pescoço */
 ln(rosto.slice(0,6),1.5,.62);ln(rosto.slice(5),1.6,.72);ln([[262,468],[263,498],[256,524]],1.4,.55);ln([[346,466],[346,496],[353,524]],1.5,.65);
 gr=2;/* penteado: massa geral */
 ln(cabO.slice(0,6),1.5,.55);ln(cabO.slice(5),1.6,.62);ln([[246,146],[243,112],[268,84],[306,74],[346,84],[371,112],[366,150]],1.5,.6);ln([[256,142],[288,128],[322,127],[356,144]],1.2,.5);
 ln(cabH.slice(0,7),1,.36);ln(cabH.slice(6),1,.38);
 gr=3;/* olhos */
 const olho=(c,s)=>{const X=P=>P.map(p=>[c+s*p[0],EY+p[1]]);/* para fora do rosto é s negativo à esquerda */
  ln(X([[-20,4],[-13,-4],[-2,-8.6],[10,-7.4],[20,-1],[25,2]]),2.1,.9);ln(X([[-20,4],[-12,-5],[-1,-9.2],[11,-8],[21,-1]]),1.7,.85,{um:1});ln(X([[-19,5],[-10,9],[2,10.4],[13,8],[23,2.5]]),.9,.42);ln(X([[-20,-6],[-11,-13],[1,-16],[14,-13.5],[26,-5]]),1,.42);
  /* íris, pupila e brilho */const ir=(r,w,a)=>put(Array.from({length:26},(_,i)=>{const t=-.35+i/25*(PI+.7);return[c+1+Math.cos(t)*r,EY-1+Math.sin(t)*r];}),w,a);ir(9.6,1.4,.75);ir(9.2,1,.6);for(let i=0;i<34;i++){const t=rr(-.4,PI+.4),r0=rr(3.6,5),r1=rr(7.4,9.4);put([[c+1+Math.cos(t)*r0,EY-1+Math.sin(t)*r0],[c+1+Math.cos(t)*r1,EY-1+Math.sin(t)*r1]],1.1,rr(.35,.6),'h');}
  for(let i=0;i<15;i++){const y=EY-1+rr(-4,4),h=Math.sqrt(Math.max(0,17-(y-EY+1)*(y-EY+1)));put([[c+1-h,y],[c+1+h,y+rr(-.5,.5)]],1.6,.95,'h');}for(let i=0;i<12;i++)put([[c+1+rr(-9,-4),EY-rr(4,7)],[c+1+rr(0,9),EY-rr(4,7.6)]],1.3,.55,'h');
  /* cílios */for(let i=0;i<13;i++){const u=.3+.7*i/12,b=at(X([[-20,4],[-13,-4],[-2,-8.6],[10,-7.4],[20,-1],[25,2]]),u),o=(u-.3)*8*s;put(cv_([b,[b[0]+o*.5,b[1]-1.8],[b[0]+o*1.1+s*u*1.5,b[1]-2.6-u*1.2]],3),1,.65,'f');}};
 olho(EL,-1);olho(ER,1);
 gr=4;/* sobrancelhas: fios curtos */
 [[EL,-1],[ER,1]].forEach(q=>{const B=cv_([[-24,-22],[-11,-26.5],[4,-29],[18,-28],[33,-18]].map(p=>[q[0]+q[1]*p[0],EY+p[1]]));for(let i=0;i<58;i++){const u=R(),b=at(B,u),th=2.8*Math.pow(1-u,.5)+.6;put(cv_([[b[0],b[1]+rr(-th,th)],[b[0]+q[1]*rr(5,8),b[1]+rr(-th,th)*.6-1.6+u*4]],3),1,rr(.34,.62),'f');}});
 gr=5;/* nariz */
 ln([[292,399],[289,404],[292,408],[298,408]],1.2,.46);ln([[300,409],[306,412.5],[314,412.5],[319,409]],1.2,.5);ln([[322,408],[328,408],[331,403],[328,397]],1.4,.62);ln([[325,338],[322,360],[323,380],[327,394]],1,.34,{um:1});ln([[291,340],[293,352]],.9,.28,{um:1});
 for(let i=0;i<9;i++){put([[294+rr(0,2),408-rr(0,2)],[301+rr(-1,1),409-rr(0,1.5)]],1.5,.8,'h');put([[320+rr(-1,1),409-rr(0,1.5)],[328-rr(0,2),407-rr(0,2)]],1.5,.85,'h');}
 gr=6;/* boca */
 const bm=[[282,437.5],[292,440],[302,440.5],[309,442],[316,440.5],[327,440],[338,437]],bu=[[282,437.5],[293,433],[303,430.4],[309,432.4],[315,430.4],[326,433],[338,437]],bl=[[287,441],[297,449],[310,452.6],[324,449],[333,441]];
 ln(bm,2,.92);ln(bu,1.1,.55);ln(bl,1.2,.55);ln([[278,434],[281,437.5],[281,441]],1,.4,{um:1});ln([[341,433],[339,437],[340,441]],1,.42,{um:1});
 {const M=cv_(bm),U=cv_(bu),L=cv_(bl);for(let i=0;i<64;i++){const u=.03+.94*i/63+rr(-.008,.008),a=at(U,u),b=at(M,u);put(cv_([a,[(a[0]+b[0])/2+.8,(a[1]+b[1])/2],b],3),1.1,rr(.4,.62),'h');}for(let i=0;i<54;i++){const u=.04+.92*i/53,a=at(M,.05+.9*u),b=at(L,u),bri=Math.exp(-Math.pow((u-.4)/.13,2));put([[a[0],a[1]+rr(.5,1.5)],[a[0]+(b[0]-a[0])*.9,a[1]+(b[1]-a[1])*(bri>.4?rr(.2,.34):rr(.7,.96))]],1,rr(.24,.4),'h');}}
 gr=7;/* cabelo: fios da linha da testa para o alto, com o claro no meio do volume */
 {const H=cv_(cabH),O=cv_(cabO),mecha=(u,t0,t1,w,a)=>{const h=at(H,u),o=at(O,.5+(u-.5)*(.9+.1*Math.abs(u-.5))),s=u-.5,nx=(o[0]-h[0]),ny=(o[1]-h[1]),/* a mecha sai do rosto, enrola para fora e sobe */c1=[h[0]+nx*.36+s*30,h[1]+ny*.3+Math.abs(s)*16],c2=[h[0]+nx*.86+s*14,h[1]+ny*.72-6],e=[o[0]-s*44,o[1]+3-Math.abs(s)*34];const Q=cv_([h,c1,c2,e],9).map((p,i,z)=>{const f=i/(z.length-1),w=Math.sin(f*7.4+u*5+Math.sin(u*9)*.9)*5.2*Math.sin(PI*f),m=Math.hypot(nx,ny)||1;return[p[0]-ny/m*w,p[1]+nx/m*w];}),n=Q.length,A=[];for(let i=Math.floor(t0*(n-1));i<=Math.ceil(t1*(n-1));i++)A.push(Q[i]);if(A.length>2)put(A,w,a,'f');};
  for(let i=0;i<16;i++)mecha((i+.5)/16,0,1,1.3,.42);
  for(let i=0;i<330;i++){const u=R();mecha(u,0,rr(.18,.5),rr(.9,1.6),rr(.36,.74));}for(let i=0;i<330;i++){const u=R();mecha(u,rr(.54,.84),1,rr(.9,1.6),rr(.36,.72)*(u>.55?1.12:.85));}for(let i=0;i<90;i++){const g=(i%9+.5)/9;mecha(g+rr(-.012,.012),rr(0,.3),rr(.6,1),1.4,rr(.4,.7));}for(let i=0;i<120;i++){const u=.56+.44*R();mecha(u,rr(.1,.3),rr(.6,1),1.2,rr(.35,.6));}for(let i=0;i<110;i++)mecha(R(),rr(.26,.4),rr(.6,.75),1,rr(.2,.36));
  /* as pontas de baixo dobram para a nuca */for(let i=0;i<46;i++){const s=i%2?1:-1,x=s<0?rr(158,196):rr(404,446),y=rr(352,388),e=s<0?rr(206,226):rr(376,396);put(cv_([[x,y],[x-s*rr(2,8)+s*2,y+rr(18,30)],[(x+e)/2,rr(404,418)],[e,rr(398,416)]],5),rr(.9,1.4),rr(.35,.65),'f');}
  /* coque enrolado no alto */const esp=(r,a0,a1,w,a)=>put(Array.from({length:18},(_,i)=>{const t=a0+(a1-a0)*i/17,k=r*(1-.12*i/17);return[307+Math.cos(t)*62*k,112+Math.sin(t)*37*k-3*k];}),w,a,'f');for(let i=0;i<150;i++){const r=Math.sqrt(rr(.05,1)),a0=rr(0,2*PI),l=rr(.5,1.3),cl=Math.cos(a0+l/2+2.2);if(cl>.72&&r>.45&&R()<.75)continue;esp(r,a0,a0+l,rr(.9,1.5),rr(.35,.72));}
  /* fios soltos nas têmporas e na nuca */[[[211,372],[218,392],[213,410],[219,432]],[[212,380],[205,404],[211,428],[203,452]],[[391,376],[386,398],[392,416],[387,438]],[[392,384],[401,408],[395,432],[404,456]],[[262,238],[252,254],[246,272]],[[330,234],[345,246],[353,262]]].forEach(P=>ln(P,1,.5,{um:1}));for(let i=0;i<16;i++){const u=R(),o=at(O,u);ln([[o[0],o[1]],[o[0]+(u-.5)*rr(8,22),o[1]-rr(2,10)],[o[0]+(u-.5)*rr(20,40),o[1]-rr(-4,8)]],.7,.3,{um:1});}}
 gr=8;/* brincos, gola alta de renda, camafeu e blusa */
 [[211,404],[391,402]].forEach(q=>{put(Array.from({length:14},(_,i)=>[q[0]+Math.cos(i/12*2*PI)*3.2,q[1]+Math.sin(i/12*2*PI)*3.2]),1.2,.75);put(Array.from({length:16},(_,i)=>[q[0]+Math.sin(i/14*2*PI)*3.6,q[1]+13-Math.cos(i/14*2*PI)*(i<4||i>10?8:6)]),1.2,.75);});
 cab=0;const gT=[[255,512],[279,528],[305,533],[331,528],[354,512]],gB=[[245,563],[274,580],[305,587],[338,580],[366,562]];ln(gT,1.4,.7);ln(gB,1.3,.62);ln([[255,512],[252,538],[245,563]],1.3,.62);ln([[354,512],[358,538],[366,562]],1.4,.68);
 {const A=cv_(gT),B=cv_(gB);for(let i=0;i<=26;i++){const u=i/26,a=at(A,u),b=at(B,u);if(Math.abs(a[0]-305)<17)continue;put(cv_([a,[(a[0]+b[0])/2+(u-.5)*3,(a[1]+b[1])/2],b],3),.8,.32,'h');}[.3,.68].forEach(v=>{for(let i=0;i<30;i++){const u=i/30+.017,a=at(A,u),b=at(B,u),x=a[0]+(b[0]-a[0])*v,y=a[1]+(b[1]-a[1])*v;if(Math.abs(x-305)<17)continue;put(Array.from({length:8},(_,j)=>[x+Math.cos(j/7*2*PI)*3.6,y+Math.sin(j/7*2*PI)*4.4]),.8,.42,'f');}});
  /* bicos da renda no alto */for(let i=0;i<24;i++){const a=at(A,i/24),b=at(A,(i+1)/24);put(cv_([a,[(a[0]+b[0])/2,(a[1]+b[1])/2-5],b],4),.9,.5,'f');}}
 {const ov=(a,b,w,al)=>put(Array.from({length:30},(_,i)=>[305+Math.cos(i/28*2*PI)*a,562+Math.sin(i/28*2*PI)*b]),w,al);ov(15,19,1.5,.8);ov(12,16,1.1,.6);for(let i=0;i<22;i++){const t=i/22*2*PI;put(Array.from({length:6},(_,j)=>[305+Math.cos(t)*13.6+Math.cos(j)*1.2,562+Math.sin(t)*17.6+Math.sin(j)*1.2]),.7,.5,'f');}ln([[302,552],[308,555],[309,561],[306,566],[308,572]],1.1,.6,{um:1});ln([[302,552],[299,559],[300,568],[297,573]],1.1,.55,{um:1});for(let i=0;i<14;i++)put([[307+rr(0,4),550+i*1.7],[313+rr(0,3),549+i*1.8]],1,.45,'h');}
 ln([[245,563],[198,584],[140,608],[104,644],[86,700],[78,762]],1.5,.62);ln([[366,562],[418,584],[474,606],[512,642],[531,700],[540,762]],1.6,.7);
 const yk=[[176,592],[196,640],[240,678],[305,694],[372,678],[418,640],[438,591]],YK=cv_(yk);ln(yk,1.3,.6);ln(yk.map(p=>[p[0]+(p[0]-305)*.045,p[1]+8]),1.1,.5);
 for(let i=0;i<40;i++){const a=at(YK,i/40),b=at(YK,(i+1)/40),mx=(a[0]+b[0])/2,my=(a[1]+b[1])/2,d=Math.hypot(mx-305,my-560);put(cv_([a,[mx+(mx-305)/d*13,my+(my-560)/d*13],b],5),.9,.5,'f');}
 /* flores e rede da renda no peitilho */for(let k=0;k<15;k++){const c=[[222,612],[252,640],[290,656],[330,655],[366,638],[394,610],[238,590],[272,612],[306,622],[342,611],[376,588],[262,664],[348,664],[204,600],[412,602]][k];for(let p=0;p<5;p++){const a=p/5*2*PI+k;put(cv_([c,[c[0]+Math.cos(a-.4)*7,c[1]+Math.sin(a-.4)*7],[c[0]+Math.cos(a)*10,c[1]+Math.sin(a)*10],[c[0]+Math.cos(a+.4)*7,c[1]+Math.sin(a+.4)*7],c],3),.8,.42,'f');}}
 for(let i=0;i<26;i++){const x=200+i*8.4,y0=x<240?588+(240-x)*.1:x>372?586+(x-372)*.1:592,f=Math.max(0,1-Math.pow((x-305)/122,2)),y1=606+f*80;put(cv_([[x,y0],[x+(x-305)*.03,(y0+y1)/2],[x+(x-305)*.05,y1]],4),.6,.2,'h');}
 /* pregas do corpete e das mangas, que se perdem no papel */
 for(let i=0;i<34;i++){const u=.04+.92*i/33,a=at(YK,u),dx=(a[0]-305)*.16,l=rr(46,86)*(1-.35*Math.abs(u-.5));put(cv_([[a[0]+(a[0]-305)*.05,a[1]+15],[a[0]+dx*.8,a[1]+l*.55],[a[0]+dx*1.1+rr(-3,3),a[1]+l]],5),rr(.9,1.3),rr(.3,.55),'f');}
 [[[178,594],[158,634],[150,690],[154,748]],[[438,594],[462,634],[470,690],[466,750]]].forEach(P=>ln(P,1.3,.55));
 for(let i=0;i<30;i++){const s=i%2?1:-1,x=305+s*rr(152,212),y=rr(616,660);put(cv_([[x,y],[x+s*rr(4,12),y+rr(26,40)],[x+s*rr(2,10),y+rr(60,96)]],5),1,rr(.26,.5),'f');}
 gr=9;/* sombras: um mapa de tons feito de manchas macias, percorrido por hachuras */
 {const M=[];const mk=(cx,cy,a,b,t,k,g)=>M.push([cx,cy,a,b,Math.cos(t||0),Math.sin(t||0),k,g||0]);
  mk(384,372,20,86,.06,.5);mk(368,418,20,44,.5,.42);mk(352,404,13,30,.75,.24);mk(222,410,13,40,-.35,.24);mk(214,330,10,46,0,.2);mk(385,312,16,34,0,.36);
  mk(EL-1,EY-20,24,8,0,.36);mk(ER+3,EY-20,25,9,0,.42);mk(286,343,7,15,0,.4);mk(327,343,8,17,0,.46);mk(EL,EY+17,22,5,0,.2);mk(ER,EY+17,22,5,0,.26);
  mk(326,378,6,26,-.06,.32);mk(310,418,16,5,0,.42);mk(335,410,8,7,0,.3);mk(310,465,20,5,0,.44);mk(309,424,4,6,0,.2);mk(328,478,34,8,-.36,.4);mk(276,474,18,6,.5,.22);
  mk(304,258,86,13,0,.36);mk(212,292,9,26,0,.26);
  mk(306,496,52,17,0,.74,1);mk(342,506,17,28,0,.56,1);mk(264,504,8,24,0,.3,1);
  const tom=(x,y,g)=>{let t=0;for(const m of M){if(m[7]!==g)continue;const dx=x-m[0],dy=y-m[1],u=(dx*m[4]+dy*m[5])/m[2],v=(-dx*m[5]+dy*m[4])/m[3],e=u*u+v*v;if(e<4)t+=m[6]*Math.exp(-e*.9);}return Math.min(.95,t);};
  /* dentro do rosto / dentro do pescoço */const FL=cv_(rosto.slice(0,6)).concat(cv_(rosto.slice(5))),dentro=(x,y,P)=>{let c=false;for(let i=0,j=P.length-1;i<P.length;j=i++){if((P[i][1]>y)!==(P[j][1]>y)&&x<(P[j][0]-P[i][0])*(y-P[i][1])/(P[j][1]-P[i][1])+P[i][0])c=!c;}return c;},rst=FL.concat(cv_(cabH).slice().reverse()),pes=[[263,470],[263,498],[258,514],[280,528],[305,532],[330,528],[352,514],[346,496],[346,468],[338,474],[314,489],[288,487]];
  const olhoLivre=(x,y)=>[EL,ER].every(c=>Math.hypot((x-c)/23,(y-EY)/12)>1)&&!(Math.abs(x-311)<31&&y>430&&y<458);
  const hach=(P,g,th,sp,lim,k,w)=>{const c=Math.cos(th),s=Math.sin(th),L=[];for(let d=-460;d<460;d+=sp*rr(.8,1.2)){let run=null;for(let e=-460;e<=460;e+=4){const x=305-s*d+c*e+rr(-.4,.4),y=400+c*d+s*e+rr(-.4,.4),t=tom(x,y,g),ok=t>lim&&dentro(x,y,P)&&(g||olhoLivre(x,y));if(ok){if(!run)run={p:[],t:0};run.p.push([x,y]);run.t+=t;}if(run&&(!ok||run.p.length>rr(8,15))){if(run.p.length>2)L.push([run.p,run.t/run.p.length]);run=null;}}}
   /* vai por zonas, de cima para baixo, como a mão que não fica pulando pela folha */L.sort((a,b)=>(((a[0][0][1]-200)/58|0)-((b[0][0][1]-200)/58|0))||a[0][0][0]-b[0][0][0]);L.forEach(q=>put(q[0].map((p,i)=>{const b=Math.sin(i/(q[0].length-1)*PI)*1.1;return[p[0]-s*b,p[1]+c*b];}),w,Math.min(.8,k*(.35+q[1])),'h'));};
  cab=1;hach(rst,0,2.15,4.6,.1,.42,1.15);gr=10;hach(pes,1,.35,4.4,.12,.55,1.3);hach(pes,1,2.2,4.6,.3,.5,1.3);gr=11;hach(rst,0,2.5,4,.26,.46,1.2);hach(rst,0,1.75,4.2,.42,.42,1.2);}
 cab=0;gr=12;/* fundo solto do lado da sombra, pregas e acentos finais */
 for(let i=0;i<96;i++){const y=300+i*2.2+rr(-4,4),x0=(y<400?478-(y-300)*.2:458-(y-400)*.42)+rr(0,10)+(y>520?(y-520)*1.1:0),l=rr(30,84)*(1-Math.abs(y-400)/125);if(l>10)put(cv_([[x0,y],[x0+l*.5,y-l*.42],[x0+l,y-l*.9]],4),1.2,rr(.14,.3),'h');}
 {const h2=(x0,y0,w,h,n,t,a)=>{for(let i=0;i<n;i++){const x=x0+w*R(),y=y0+h*R(),l=rr(16,34);put([[x,y],[x+Math.cos(t)*l,y+Math.sin(t)*l]],1.2,rr(.5,1)*a,'h');}};h2(462,622,44,110,90,2.1,.32);h2(470,640,40,100,60,1.7,.28);h2(152,640,18,90,34,2.1,.24);h2(352,690,70,44,50,2.2,.24);h2(338,540,20,34,26,2.1,.3);}
 for(let i=0;i<46;i++){const y=590+i*3.4,x0=(y<640?452+(y-590)*.9:500+(y-640)*.24)-rr(0,8);put([[x0,y],[x0-rr(14,30),y+rr(12,22)]],1.2,rr(.2,.38),'h');}
 for(let i=0;i<34;i++){const u=rr(.55,.98),a=at(YK,u);put([[a[0]+rr(0,6),a[1]+rr(14,20)],[a[0]-rr(6,14),a[1]+rr(30,44)]],1.2,rr(.2,.4),'h');}
 gr=13;cab=1;/* acentos: o que o lápis macio escurece por último */
 ln(bm,1.9,.8,{um:1});[[EL,-1],[ER,1]].forEach(q=>ln([[-19,3],[-12,-5],[-1,-9.2],[11,-8],[22,0]].map(p=>[q[0]+q[1]*p[0],EY+p[1]]),2,.8,{um:1}));ln(rosto.slice(6,10),1.7,.6,{um:1});cab=0;ln([[354,514],[358,539],[366,561]],1.8,.6,{um:1});cab=1;ln(cabH.slice(8),1.8,.55,{um:1});ln(cabH.slice(0,3),1.5,.45,{um:1});ln([[258,142],[288,129],[322,128],[356,145]],1.9,.6,{um:1});
 cab=0;/* um rabisco de assinatura inventado: só um traço ondulado, sem nome */ln([[452,772],[462,760],[470,774],[480,762],[488,772],[502,766],[528,768]],1.1,.55,{um:1});
 return _dsT=T_;}
let _dsS=null;
/* segmentos em sequência: [x0,y0,x1,y1,largura,força,fim] e, por traço, [começo, fim, comprimento]. O tempo é o da mão: contorno devagar, hachura rápida, pausas entre os
   gestos e um olhar mais longo entre as partes. O último traço termina exatamente em 1 */
function dsSegs(){if(_dsS)return _dsS;let t=0,sd=77;const R=()=>(sd=(sd*16807)%2147483647)/2147483647,S_=[],K=[],A=dsTracos();A.forEach((q,n)=>{const v=q.k==='c'?92:q.k==='f'?150:190,P=q.p,m=P.length-1;let L=0;const t0=t;if(n){const novo=A[n-1].g!==q.g;t+=novo?2.6+R()*1.2:q.k==='c'?.26+R()*.4:R()<.03?.5+R()*.7:.018+R()*.03;}const t1=t;for(let i=0;i<m;i++){const l=Math.hypot(P[i+1][0]-P[i][0],P[i+1][1]-P[i][1]),u=(i+.5)/m,pr=q.k==='h'?.55+.45*Math.sin(PI*Math.min(1,u*.75+.25)):.5+.5*Math.pow(Math.sin(PI*(.08+u*.84)),.6);L+=l;t+=l/v;S_.push([P[i][0],P[i][1],P[i+1][0],P[i+1][1],q.w*(.7+.3*pr),q.a*pr,t]);}K.push([t1,t,L,q.k]);});
 S_.forEach(s=>s[6]/=t);K.forEach(k=>{k[0]/=t;k[1]/=t;});S_[S_.length-1][6]=1;return _dsS={s:S_,k:K,seg:t};}
/* grafite: o traço passa pelo grão do papel, porque a tinta é um padrão com falhas, e não uma cor chapada */
let _dsG=null;function dsGrao(c){if(!_dsG){let sd=5;const R=()=>(sd=(sd*16807)%2147483647)/2147483647;_dsG=document.createElement('canvas');_dsG.width=_dsG.height=160;const x=_dsG.getContext('2d'),I=x.createImageData(160,160);for(let i=0;i<I.data.length;i+=4){const n=R();I.data[i]=44;I.data[i+1]=42;I.data[i+2]=46;I.data[i+3]=n<.16?70:n<.4?165:235;}x.putImageData(I,0,0);}return c.createPattern(_dsG,'repeat');}
function dsPapel(c,W,H){let sd=9;const R=()=>(sd=(sd*16807)%2147483647)/2147483647;c.globalAlpha=1;c.fillStyle='#f1e8d4';c.fillRect(0,0,W,H);const g=c.createRadialGradient(W*.45,H*.4,W*.2,W*.5,H*.5,H*.75);g.addColorStop(0,'rgba(255,250,236,.55)');g.addColorStop(1,'rgba(150,118,70,.2)');c.fillStyle=g;c.fillRect(0,0,W,H);for(let i=0;i<2600;i++){c.fillStyle=R()<.5?'rgba(120,95,60,.07)':'rgba(255,255,255,.16)';c.fillRect(R()*W,R()*H,1+R()*2,1+R()*2);}for(let i=0;i<70;i++){c.strokeStyle='rgba(130,104,66,.09)';c.lineWidth=.8;const x=R()*W,y=R()*H,a=R()*6.3;c.beginPath();c.moveTo(x,y);c.lineTo(x+Math.cos(a)*14,y+Math.sin(a)*14);c.stroke();}}
function dsPinta(c,W,a,b){const S_=dsSegs().s,k=W/600;c.save();c.strokeStyle=c._gr||(c._gr=dsGrao(c));c.lineCap='round';for(let i=a;i<b;i++){const s=S_[i];c.globalAlpha=s[5];c.lineWidth=Math.max(.5,s[4]*k);c.beginPath();c.moveTo(s[0]*k,s[1]*k);c.lineTo(s[2]*k,s[3]*k);c.stroke();}c.restore();}
