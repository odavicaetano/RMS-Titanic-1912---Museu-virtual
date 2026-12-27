/* ================= ROUPA DE CAMA, TORNEIRAS E LOUÇA =================
   Colchões, cobertores e travesseiros com volume e caimento, usados por todas as camas do museu: tripulação, 3ª, 2ª e 1ª classes, oficial, rádio e suíte.
   As fontes citam, para a 3ª classe, colchão, travesseiro e cobertor. Desenho, cores e dobras são reconstrução; nada aqui copia uma peça preservada. */
const leiPw=(v,e)=>Math.sign(v)*Math.pow(Math.abs(v),e);
/* colchão: seção arredondada e pontas macias; comprimento em x, base em y 0 */
function leiMat(l,W,h,lo){const n=lo?8:14,m=lo?12:20,R=[];for(let i=0;i<=n;i++){const t=i/n*2-1,u=leiPw(t,.55),s=Math.max(0,(Math.abs(u)-.88)/.12),kw=1-.05*s*s,kh=Math.sqrt(1-.6*s*s);R.push(Array.from({length:m},(_,j)=>{const a=j/m*2*PI,z=leiPw(Math.cos(a),.36)*W/2*kw,y=h/2+leiPw(Math.sin(a),.36)*h/2*kh-(Math.sin(a)>0?.004*(1+Math.sin(u*9+z*7)):0);return[u*l/2,y,z];}));}return npSkin(R);}
/* cobertor estendido: x0 na cabeceira, x1 na ponta do colchão. Acompanha a largura W e a altura h do colchão, dobra na borda e cai "drop" dos lados;
   com foot, dobra também aos pés. O pano tem espessura e bainha, e as ondas crescem para baixo, onde ele está solto */
function leiRug(x0,x1,W,h,drop,o){o=o||{};const t=o.t||.007,g=o.g||.013,fl=o.fl===undefined?.004:o.fl,sd=o.s||0,am=o.a===undefined?.0045:o.a,n=o.lo?7:14,k=o.lo?5:9,X=[];const xe=o.foot?x1-.04:x1;for(let i=0;i<=n;i++)X.push([x0+(xe-x0)*i/n,9,0]);if(o.foot)X.push([x1-.006,h+g-.003,1],[x1+g*.8,h-.018,1],[x1+g,h-drop*.55,1],[x1+g+.001,h-drop+.004,1]);
 const R=X.map(([x,cap,ft])=>{const O=[],I=[],pt=(z,y,nz,ny)=>{y=Math.min(y,cap);O.push([x,y,z]);I.push([x-(ft?t:0),Math.min(y-ny*t,cap-t),z-nz*t]);},side=q=>{const S=[];for(let i=0;i<3;i++){const d=1-i/3;S.push([q*(W/2+g+fl*d*(1+Math.sin(x*17+sd+q*1.3))),h-.022-(drop-.022)*d+.005*d*Math.sin(x*9+sd*2+q),q,0]);}S.push([q*(W/2+g-.004),h-.004,q*.7,.7],[q*(W/2-.022),h+g*.92,0,1]);return S;};
  side(-1).forEach(p=>pt(...p));for(let j=1;j<k;j++){const z=(j/k*2-1)*(W/2-.03),v=z/(W/2);pt(z,h+g+.005*(1-v*v)+am*(.5*Math.sin(x*7+z*5+sd)+.3*Math.sin(x*16-z*11+sd*2)+.2*Math.sin(z*27+x*4)),0,1);}side(1).reverse().forEach(p=>pt(...p));return O.concat(I.reverse());});return npSkin(R);}
/* travesseiro: miolo cheio, cantos em ponta, bordas recolhidas e a marca da cabeça no meio. Centro no plano da costura */
function leiPil(a,b,h,s,lo){const n=lo?7:12,P=[],I=[];[1,-1].forEach((f,k)=>{for(let i=0;i<=n;i++)for(let j=0;j<=n;j++){const u=leiPw(i/n*2-1,.8),v=leiPw(j/n*2-1,.8),e=Math.sqrt((1-Math.pow(Math.abs(u),5))*(1-Math.pow(Math.abs(v),5))),d=f>0?.24*Math.exp(-(u*u*3.4+v*v*2.6)):0,r=.05*Math.sin(v*11+u*4+(s||0))*Math.abs(u)+.04*Math.sin(u*9-v*6)*Math.abs(v);
   P.push(u*a/2*(1-.07*u*u*(1-v*v)),f*h*(f>0?.62:.38)*e*(1-d+r),v*b/2*(1-.05*v*v*(1-u*u)));if(i<n&&j<n){const q=k*(n+1)*(n+1)+i*(n+1)+j,w=q+n+1;f>0?I.push(q,q+1,w,w,q+1,w+1):I.push(q,w,q+1,w,w+1,q+1);}}});const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(P,3));g.setIndex(I);g.computeVertexNormals();return g;}
/* cama feita: colchão, cobertor dobrado na cabeceira e travesseiro. A origem é o meio do leito, no topo do estrado; a cabeceira fica em -x.
   o: {l,W,h, mc,cc,fc cores, xb início do cobertor, drop, np travesseiros, pc, listra, lo peças leves para grupos grandes, s variação, solo sem travesseiro} */
function leiSet(o){o=Object.assign({l:1.84,W:.66,h:.13,mc:0xd8cfb6,cc:0x74634f,xb:-.28,drop:.1,np:1,pc:0xf1ede2,s:0,fd:.15},o);const L=[],x1=o.l/2,fc=o.fc||fnDark(o.cc,1.16),R={lo:o.lo,s:o.s,fl:o.fl,g:o.g,a:o.a};L.push([leiMat(o.l,o.W,o.h,o.lo),o.mc,0,0,0]);
 if(!o.lo)[-1,1].forEach(q=>L.push([fnB(o.l*.9,.005,.005),fnDark(o.mc,.8),0,o.h*.5,q*(o.W/2-.001)]));if(o.st)for(let i=-3;i<=3;i++)L.push([fnB(o.l/2+o.xb-.1,.0022,.01),o.st,(o.xb-o.l/2)/2+.02,o.h-.0005,i*o.W*.122]);
 L.push([leiRug(o.xb,x1,o.W,o.h,o.drop,Object.assign({foot:1},R)),o.cc]);L.push([leiRug(o.xb-.012,o.xb+o.fd,o.W,o.h+.009,o.drop*.86,Object.assign({t:.011},R,{s:o.s+1.7,g:(o.g||.013)+.002})),fc]);if(o.bd)[.17,.23].forEach(d=>L.push([leiRug(x1-d-.024,x1-d,o.W,o.h+.0012,o.drop*.7,Object.assign({t:.004},R)),o.bd]));
 if(!o.solo)leiPils(o).forEach(p=>L.push(p));return mtrTag(L,{_:'la',[o.mc]:'linho',[fnDark(o.mc,.8)]:'linho',[o.pc]:'linho',[o.st||0]:'linho'});}
function leiPils(o){const n=o.np||1,b=(o.W-.04)/n-(n>1?.03:.06),ph=o.ph||.12,pl=o.pl||.36;return Array.from({length:n},(_,i)=>[leiPil(pl,b,ph,o.s+i*2.1,o.lo),o.pc||0xf1ede2,-o.l/2+pl/2+.035,o.h+ph*.33,(i-(n-1)/2)*(b+.03),0,.03*Math.sin(o.s*3+i),.05]);}

/* ---- beliche de ferro da tripulação (Scotland Road): colunas com pés e tampões, cantoneiras, grade na cabeceira, tela de arame e degraus ---- */
const leiCrew=k=>fnGet('bkt'+k,()=>{const I=0x3a3d40,Lh=.95,W=.4,L=[],cv=[0x55606e,0x6e5b48,0x4e5c55][k%3];[[-1,-1],[1,-1],[-1,1],[1,1]].forEach(p=>L.push([fnC(.021,.022,1.76,12),I,p[0]*Lh,.88,p[1]*W],[fnC(.031,.038,.026,14),I,p[0]*Lh,.013,p[1]*W],[new T.SphereGeometry(.026,12,8),I,p[0]*Lh,1.765,p[1]*W],...[.4,1.3].map(y=>[fnC(.028,.028,.06,12),fnDark(I,1.15),p[0]*Lh,y,p[1]*W])));
 [.4,1.3].forEach((y,j)=>{[-W,W].forEach(z=>L.push([fnB(2*Lh,.045,.008),I,0,y,z],[fnB(2*Lh,.007,.034),I,0,y-.02,z-Math.sign(z)*.016]));[-Lh,Lh].forEach(x=>{L.push([fnB(.008,.045,2*W),I,x,y,0],[fnC(.012,.012,2*W,10),I,x,y+.36,0,PI/2]);for(let i=-2;i<=2;i++)L.push([fnC(.007,.007,.36,8),I,x,y+.18,i*.13]);});
  for(let i=-4;i<=4;i++)L.push([fnB(2*Lh-.02,.004,.005),0x8e9092,0,y-.008,i*.086]);for(let i=-8;i<=8;i++)L.push([fnB(.005,.004,2*W-.02),0x8e9092,i*.11,y-.004,0]);npAt(L,leiSet({l:1.83,W:.72,h:.12,cc:cv,xb:-.36,drop:.1,st:0x7f8da2,bd:fnDark(cv,1.5),s:k*2+j*1.3}),0,y,0);
  if(j)[-1,1].forEach(s=>L.push([fnB(1.0,.14,.018),0x8a6a44,-.1,y+.15,s*(W+.014)],[fnC(.006,.006,.03,8),0x6a6a68,-.54,y+.15,s*(W+.02),PI/2],[fnC(.006,.006,.03,8),0x6a6a68,.34,y+.15,s*(W+.02),PI/2]));});[.68,.98].forEach(y=>L.push([fnC(.01,.01,W*2,8),I,Lh,y,0,PI/2]));return L;});

/* ---- torneiras: latão polido, castelo sextavado, cruzeta com botão de porcelana e bico curvo com anel. Tipo comum por volta de 1910; não há peça identificada ---- */
const LEI_B=0xc9a24a;
function leiHand(c,p){c=c||LEI_B;const L=[[fnC(.0085,.01,.013,14),c,0,0,0],[fnC(.0066,.0072,.004,16),p||0xf4f1e8,0,.0084,0]];for(let i=0;i<4;i++){const a=i*PI/2;L.push([fnC(.0036,.0046,.024,8),c,Math.cos(a)*.019,0,Math.sin(a)*.019,0,-a,-PI/2],[new T.SphereGeometry(.0062,10,8),c,Math.cos(a)*.032,0,Math.sin(a)*.032]);}return L;}
/* de parede: nasce em z 0 e verte em z = r, d abaixo do eixo. A cruzeta vai em [0,.047,r*.5] */
function leiBib(r,d,c){c=c||LEI_B;const z=r*.5;return[[fnC(.021,.024,.006,20),c,0,0,.003,PI/2],[fnC(.0105,.0125,z,14),c,0,0,z/2,PI/2],[new T.SphereGeometry(.0165,16,12),c,0,0,z],[fnC(.0105,.0135,.014,14),c,0,.016,z],[fnC(.0112,.0112,.007,6),fnDark(c,.86),0,.026,z],[fnC(.0042,.0042,.018,8),c,0,.036,z],[npTube([[0,0,z],[0,.003,z+(r-z)*.45],[0,-d*.18,r-.004],[0,-d*.6,r],[0,-d+.004,r]],.0088,16,12),c],[fnC(.0108,.0108,.007,16),c,0,-d+.0045,r]];}
/* de bancada: base em y 0, verte em z = r na altura h. A cruzeta vai em [0,h+.045,0] */
function leiPil2(r,h,c){c=c||LEI_B;return[[fnC(.02,.024,.007,20),c,0,.0035,0],[fnC(.0112,.015,h*.72,16),c,0,h*.36,0],[fnC(.0145,.0145,.006,16),c,0,h*.7,0],[new T.SphereGeometry(.016,16,12),c,0,h*.86,0],[fnC(.0105,.0135,.014,14),c,0,h*.86+.016,0],[fnC(.0112,.0112,.007,6),fnDark(c,.86),0,h*.86+.026,0],[fnC(.0042,.0042,.02,8),c,0,h*.86+.038,0],[npTube([[0,h*.86,0],[0,h+.012,r*.36],[0,h+.017,r*.7],[0,h+.01,r*.94],[0,h+.002,r]],.0086,18,12),c],[fnC(.0106,.0106,.007,16),c,0,h+.0035,r]];}
/* cruzeta solta, que gira com a água; leiTurn acha a mais próxima do jato */
function leiCross(g,x,y,z,ry,c){const o=new T.Mesh(fnGet('crz'+(c||0),()=>leiHand(c)),fnMat());o.position.set(x,y,z);o.rotation.y=ry||0;o.userData.mv=1;o.userData.crz=1;o.userData.r0=ry||0;o.raycast=()=>{};g.add(o);return o;}
function leiTurn(g,x,y,z){const p=g.localToWorld(V(x,y,z)),q=V(0,0,0);let b=null,bd=.3,r=g;while(r.parent&&r.parent!==scene)r=r.parent;r.traverse(o=>{if(!o.userData.crz)return;o.getWorldPosition(q);const d=q.distanceTo(p);if(d<bd){bd=d;b=o;}});return b?k=>{b.rotation.y=(b.userData.r0||0)+2.6*k;}:null;}

/* ---- louça: caneca com borda virada e asa curva ---- */
const leiMug=en=>fnMerge([[new T.LatheGeometry([[0,.004],[.03,.004],[.0345,0],[.036,.004],[.0365,.012],[.0395,.076],[.0412,.084],[.0402,.0868],[.0378,.084],[.0355,.074],[.0335,.012],[0,.009]].map(q=>new T.Vector2(q[0],q[1])),26),0xf4f2ea],[npTube([[.0375,.069,0],[.052,.073,0],[.0665,.061,0],[.066,.04,0],[.053,.024,0],[.036,.021,0]],.0042,18,8),en?0x2f4a6a:0xf4f2ea],...(en?[[new T.TorusGeometry(.0405,.0019,6,26),0x2f4a6a,0,.0855,0,PI/2]]:[])]);

/* ---- luz das salas: cada lâmpada ganha força perto dela e perde alcance, para a claridade sair das luminárias e os cantos ficarem mais fundos.
   Nenhuma luz nova: só as que já estavam nas luminárias, lareiras e claraboias ---- */
const leiLuz=g=>g.traverse(o=>{if(!o.isPointLight||o.userData.lz)return;o.userData.lz=1;const c=o.distance>24;o.intensity*=c?1:1.25;o.decay=(o.decay||1)*(c?1.5:1.75);});
Object.keys(SETS).forEach(k=>enrich(k,g=>leiLuz(g)));
