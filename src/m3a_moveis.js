/* ===== MÓDULO 3a - móveis =====
   Cada peça é uma malha única com cor por vértice (sem textura), guardada em cache por tipo e cor: mais forma e menos desenho por móvel.
   Formas de época: cadeiras de braço de carvalho com assento de couro (1ª classe), cadeiras giratórias presas ao piso (2ª classe),
   cadeiras de madeira de ripas e bancos de ripas de teca (3ª classe), poltronas estofadas e de vime. Perfis e medidas são reconstrução
   aproximada a partir de fotografias do Olympic e do Titanic; não reproduzem um exemplar medido. */
const FNG={};let _fnM=null;
const fnMat=()=>_fnM||(_fnM=new T.MeshStandardMaterial({vertexColors:true,roughness:.62,side:DS}));
/* peças: [geometria, cor, x,y,z, rx,ry,rz] → uma geometria só */
function fnMerge(L){let nv=0,ni=0;L.forEach(q=>{nv+=q[0].attributes.position.count;ni+=q[0].index?q[0].index.count:q[0].attributes.position.count;});
 const P=new Float32Array(nv*3),N=new Float32Array(nv*3),C=new Float32Array(nv*3),I=nv>65535?new Uint32Array(ni):new Uint16Array(ni),m=new T.Matrix4(),q4=new T.Quaternion(),e=new T.Euler(),one=V(1,1,1),c=new T.Color();let vo=0,io=0;
 L.forEach(q=>{const g=q[0].clone();m.compose(V(q[2]||0,q[3]||0,q[4]||0),q4.setFromEuler(e.set(q[5]||0,q[6]||0,q[7]||0)),one);g.applyMatrix4(m);const k=g.attributes.position.count;P.set(g.attributes.position.array.subarray(0,k*3),vo*3);N.set(g.attributes.normal.array.subarray(0,k*3),vo*3);c.setHex(q[1]);["r","g","b"].forEach(j=>c[j]=Math.pow(c[j],1.75));/* tom de madeira e couro sem o esbranquiçado da saída sRGB */
  if(q[1]===null)/* cor já por vértice (alimentos) */C.set(g.attributes.color.array.subarray(0,k*3),vo*3);else for(let i=0;i<k;i++){C[(vo+i)*3]=c.r;C[(vo+i)*3+1]=c.g;C[(vo+i)*3+2]=c.b;}const ix=g.index?g.index.array:null,n=ix?ix.length:k;for(let i=0;i<n;i++)I[io++]=vo+(ix?ix[i]:i);vo+=k;g.dispose();});
 const o=new T.BufferGeometry();o.setAttribute('position',new T.BufferAttribute(P,3));o.setAttribute('normal',new T.BufferAttribute(N,3));o.setAttribute('color',new T.BufferAttribute(C,3));o.setIndex(new T.BufferAttribute(I,1));return o;}
const fnB=(w,h,d)=>bx(w,h,d);
const fnC=(a,b,l,s)=>FNG['c'+[a,b,l,s]]||(FNG['c'+[a,b,l,s]]=new T.CylinderGeometry(a,b,l,s||8));
/* almofada: caixa com a face de cima abaulada e as bordas arredondadas */
function fnPad(w,h,d,p){const k='p'+[w,h,d,p];if(FNG[k])return FNG[k];const g=new T.BoxGeometry(w,h,d,6,1,6),a=g.attributes.position;for(let i=0;i<a.count;i++){const x=a.getX(i)/(w/2),z=a.getZ(i)/(d/2);if(a.getY(i)>0)a.setY(i,h/2-(p||.03)+(p||.03)*(1-Math.pow(Math.abs(x),4))*(1-Math.pow(Math.abs(z),4))*1.6);}g.computeVertexNormals();return FNG[k]=g;}
/* encosto curvo (arco no plano do piso): parede dupla de raio r, do ângulo -a ao +a em volta de -z, alturas y0 a y1(ângulo) */
function fnTub(r,t,y0,yf,a){const n=16,P=[],I=[];const pt=(R,u,y)=>P.push(Math.sin(u)*R,y,-Math.cos(u)*R);for(let i=0;i<=n;i++){const u=-a+2*a*i/n,y=yf(Math.abs(u)/a);pt(r-t,u,y0);pt(r-t,u,y-.02);pt(r-t*.5,u,y);pt(r,u,y-.02);pt(r,u,y0);}
 for(let i=0;i<n;i++)for(let j=0;j<4;j++){const k=i*5+j;I.push(k,k+1,k+5,k+1,k+6,k+5);}[[0,1],[n*5,-1]].forEach(q=>{const k=q[0];q[1]>0?I.push(k,k+4,k+1,k+1,k+4,k+3,k+1,k+3,k+2):I.push(k,k+1,k+4,k+1,k+3,k+4,k+1,k+2,k+3);});
 const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(P,3));g.setIndex(I);g.computeVertexNormals();return g;}
const fnDark=(c,k)=>new T.Color(c).multiplyScalar(k).getHex();
/* o nome da geometria diz que móvel é (usado pelos toques, módulo 3n) */
const fnGet=(k,f)=>FNG[k]||((FNG[k]=fnMerge(f())).name=k,FNG[k]);
function fnPut(g,geo,x,z,ry){const o=new T.Mesh(geo,fnMat());o.position.set(x,0,z);o.rotation.y=ry||0;g.add(o);return o;}
const FNW=0x4a2c16,FNOAK=0x6b4423;
const fnWoodC=c=>[0x9a7447,0x7a5a3a,0x5a2a1a,0x3a2a1a].includes(c);
/* pernas: dianteiras torneadas, traseiras inclinadas, travessas */
const fnLegs=(w,d,h,c)=>{const L=[];[-1,1].forEach(s=>{L.push([fnC(.022,.013,h-.06,8),c,s*w/2,(h-.06)/2,d/2],[fnC(.027,.027,.03,8),c,s*w/2,h*.72,d/2],[fnB(.034,h,.034),c,s*w/2,h/2,-d/2-.012,.05],[fnB(.02,.022,d),c,s*w/2,.16,0]);});L.push([fnB(w,.022,.02),c,0,.16,0]);return L;};
/* cadeira de lado: assento estofado e encosto com travessa curva; em madeira, encosto de ripas e assento anatômico */
function fnChairGeo(c){return fnGet('chair'+c,()=>{const wd=fnWoodC(c),w=wd?c:FNW,L=fnLegs(.38,.36,.44,w);
 L.push([fnB(.43,.05,.42),w,0,.425,0],wd?[fnPad(.44,.035,.43,.012),fnDark(c,1.12),0,.465,0]:[fnPad(.42,.07,.41,.03),c,0,.475,.005]);
 [-1,1].forEach(s=>L.push([fnB(.034,.52,.032),w,s*.19,.69,-.225,-.13]));L.push([fnB(.43,.075,.03),w,0,.93,-.262,-.13],[fnB(.36,.035,.024),w,0,.58,-.212,-.13]);
 if(wd)for(let i=-2;i<=2;i++)L.push([fnB(.03,.33,.014),fnDark(c,1.08),i*.068,.75,-.234,-.13]);else L.push([fnPad(.33,.05,.29,.02),c,0,.75,-.222,PI/2-.13]);return L;});}
/* cadeira de braços da 1ª classe */
function fnArmDineGeo(c){return fnGet('ad'+c,()=>{const L=fnLegs(.46,.42,.44,FNOAK);L.push([fnB(.52,.055,.48),FNOAK,0,.42,0],[fnPad(.5,.08,.46,.035),c,0,.475,.01]);
 [-1,1].forEach(s=>L.push([fnB(.036,.5,.034),FNOAK,s*.23,.68,-.25,-.12],[fnC(.018,.022,.22,8),FNOAK,s*.245,.54,.17],[fnB(.05,.028,.42),FNOAK,s*.245,.655,-.03,.04]));
 L.push([fnB(.52,.07,.034),FNOAK,0,.925,-.285,-.12],[fnPad(.42,.05,.36,.025),c,0,.71,-.245,PI/2-.12]);return L;});}
/* cadeira giratória da 2ª classe: coluna de ferro parafusada ao piso */
function fnSwivelGeo(c){return fnGet('sw'+c,()=>{const ir=0x24221f,L=[[fnC(.13,.16,.03,14),ir,0,.015,0],[fnC(.032,.045,.38,10),ir,0,.21,0],[fnC(.1,.05,.03,12),ir,0,.4,0],[fnC(.225,.215,.05,20),FNW,0,.43,0],[fnC(.2,.215,.05,20),c,0,.475,0]];
 L.push([fnTub(.235,.03,.63,u=>.9-.1*u*u,1.25),FNW]);[-1.05,-.5,0,.5,1.05].forEach(a=>L.push([fnC(.011,.013,.22,6),FNW,Math.sin(a)*.215,.55,-Math.cos(a)*.215]));L.push([fnTub(.206,.02,.67,u=>.86-.08*u*u,.95),c]);return L;});}
/* poltrona: vime (Café Parisien) ou estofada de encosto envolvente */
function fnArmGeo(c){return fnGet('arm'+c,()=>{const L=[],wick=c===0xc9b182;[[-.24,.22],[.24,.22],[-.22,-.24],[.22,-.24]].forEach(p=>L.push([fnC(.022,.014,wick?.34:.17,8),wick?fnDark(c,.8):FNW,p[0],wick?.17:.085,p[1]]));
 if(wick){L.push([fnC(.31,.29,.07,18),c,0,.37,0],[fnTub(.35,.035,.36,u=>.86-.22*u*u,1.95),c],[fnPad(.46,.07,.44,.03),0x8f9a6a,0,.43,.02]);for(let i=0;i<7;i++){const a=-1.6+i*.53;L.push([fnC(.008,.008,.42,5),fnDark(c,.72),Math.sin(a)*.352,.55,-Math.cos(a)*.352]);}return L;}
 L.push([fnB(.6,.16,.56),fnDark(c,.86),0,.24,0],[fnPad(.46,.14,.52,.05),c,0,.39,.03],[fnTub(.37,.11,.2,u=>.88-.26*Math.pow(u,1.6),1.72),c]);
 [-1,1].forEach(s=>L.push([fnC(.058,.058,.26,12),c,s*.31,.6,.14,PI/2],[fnB(.1,.42,.24),c,s*.31,.38,.15],[fnC(.03,.03,.012,12),FNW,s*.31,.6,.276,PI/2]));return L;});}
function fnSofaGeo(c,w){return fnGet('sofa'+c+'_'+w,()=>{const L=[],n=Math.max(2,Math.round(w/.62)),iw=w-.26;[[-1,1],[1,1],[-1,-1],[1,-1]].forEach(p=>L.push([fnC(.028,.018,.14,8),FNW,p[0]*(w/2-.08),.07,p[1]*.26]));
 L.push([fnB(w-.06,.17,.64),fnDark(c,.86),0,.225,0]);for(let i=0;i<n;i++){const x=-iw/2+iw*(i+.5)/n;L.push([fnPad(iw/n-.008,.14,.56,.05),c,x,.375,.05],[fnPad(iw/n-.008,.12,.44,.05),c,x,.67,-.21,PI/2-.16]);}
 L.push([fnB(w-.1,.6,.09),fnDark(c,.92),0,.54,-.31,-.1],[fnC(.05,.05,w-.1,12),c,0,.86,-.335,0,0,PI/2]);[-1,1].forEach(s=>L.push([fnB(.11,.42,.6),c,s*(w/2-.07),.4,.01],[fnC(.07,.07,.62,14),c,s*(w/2-.07),.62,.01,PI/2],[fnC(.035,.035,.012,12),FNW,s*(w/2-.07),.62,.324,PI/2]));return L;});}
/* banco de ripas: assento e encosto numa curva só, ripas estreitas com frestas, pés e braços recurvados e cabeças de parafuso. O mesmo desenho serve às
   salas da 3ª classe (pés de madeira) e ao convés (pés de bronze), refinando os que já existiam; medidas gerais e altura do assento iguais às de antes */
function fnBar(w,t,x,z0,y0,z1,y1,c){const L=Math.hypot(z1-z0,y1-y0);return[fnB(w,t,L+t*.35),c,x,(y0+y1)/2,(z0+z1)/2,-Math.atan2(y1-y0,z1-z0),0,0];}
function fnSlat(w,xs,tk,ft,bz,dz){const L=[],C=[[.232,.404],[.196,.44],[.137,.4555],[.075,.4535],[.013,.446],[-.049,.439],[-.111,.438]],B=[[-.196,.525],[-.214,.59],[-.231,.655],[-.249,.72],[-.27,.785],[-.299,.848]];
 [C,B].forEach((Q,q)=>Q.forEach((p,i)=>{const a=Q[Math.max(0,i-1)],b=Q[Math.min(Q.length-1,i+1)],t=Math.atan2(b[1]-a[1],b[0]-a[0]),top=q&&i===Q.length-1;L.push([fnB(w,top?.03:.02,top?.07:.052),(i+q)%2?tk:fnDark(tk,1.07),0,p[1],p[0]+dz,-t]);
  xs.forEach(x=>{L.push([fnB(.015,.006,.015),bz,x,p[1]+Math.abs(Math.cos(t))*.0118,p[0]+(q?Math.abs(Math.sin(t)):0)*.0118+dz,-t]);});}));
 const run=(P,x,wd,th,c)=>{for(let i=0;i<P.length-1;i++)L.push(fnBar(wd,th,x,P[i][0]+dz,P[i][1],P[i+1][0]+dz,P[i+1][1],c));};
 xs.forEach((x,k)=>{const end=k===0||k===xs.length-1;/* berço das ripas, do assento ao alto do encosto */run([[.215,.392],[.137,.432],[.013,.424],[-.111,.416],[-.18,.45],[-.226,.58],[-.262,.71],[-.312,.852]],x,.038,.03,ft);
  /* pés recurvados e travessa */run([[.17,.42],[.196,.3],[.178,.17],[.186,.07],[.225,.012]],x,.042,.036,ft);run([[-.13,.42],[-.15,.3],[-.19,.17],[-.25,.07],[-.3,.012]],x,.042,.036,ft);run([[.18,.17],[.06,.215],[-.07,.215],[-.19,.17]],x,.03,.026,ft);
  if(end){/* braço com voluta na ponta */run([[-.24,.65],[-.12,.668],[.02,.664],[.12,.652],[.172,.618],[.176,.572],[.142,.552]],x,.05,.026,ft===bz?ft:tk);run([[.13,.645],[.15,.55],[.13,.44]],x,.032,.028,ft);}});
 if(w>1.2)L.push([fnB(w-.16,.03,.03),ft,0,.205,dz-.005]);return L;}
function fnBenchGeo(w){return fnGet('bench'+w,()=>{const n=w>2.6?3:2;return fnSlat(w,Array.from({length:n},(_,k)=>-w/2+.08+(w-.16)*k/(n-1)),0x8d6236,0x6e4a28,0xb08a45,0);});}
/* peças torneadas e pés recurvados das mesas: perfil de torno e voluta recortada em prancha, como na marcenaria de série por volta de 1910 */
const fnTorn=(k,P,n)=>FNG['tn'+k]||(FNG['tn'+k]=new T.LatheGeometry(P.map(p=>new T.Vector2(p[0],p[1])),n||16));
const fnLegT=()=>fnTorn('leg',[[0,0],[.017,0],[.021,.012],[.021,.03],[.014,.045],[.0165,.07],[.024,.2],[.0295,.36],[.031,.44],[.027,.5],[.02,.525],[.02,.535],[.033,.55],[.036,.565],[.033,.58],[.024,.595],[.024,.605],[.034,.615],[.034,.7]],14);
const fnColT=h=>fnTorn('col'+h,[[0,0],[.058,0],[.07,.02],[.07,.05],[.05,.075],[.046,.09],[.06,.12],[.073,.17],[.07,.23],[.052,.29],[.04,.36],[.036,.44],[.038,.49],[.055,.5],[.06,.515],[.055,.53],[.04,.54],[.044,h-.03],[.085,h-.01],[.085,h]],20);
function fnFoot(R,t){const k='ft'+[R,t];if(FNG[k])return FNG[k];const s=new T.Shape();s.moveTo(.03,.235);s.bezierCurveTo(R*.42,.235,R*.52,.1,R*.8,.055);s.bezierCurveTo(R*.9,.04,R,.055,R,.024);s.bezierCurveTo(R,.004,R*.97,0,R*.93,0);s.lineTo(R*.82,0);s.bezierCurveTo(R*.62,.03,R*.44,.075,.03,.09);
 const g=new T.ExtrudeGeometry(s,{depth:t-.01,bevelEnabled:true,bevelThickness:.005,bevelSize:.005,bevelSegments:2,curveSegments:9});g.translate(0,.005,-(t-.01)/2);g.rotateY(-PI/2);g.deleteAttribute('uv');return FNG[k]=g;}
/* mesas: tampo com moldura e quatro pernas torneadas; compridas, sobre cavaletes */
function fnTableGeo(w,d,c){return fnGet('tab'+[w,d,c],()=>{const leg=c===0xfaf8f2||c===0x6e2f1c?FNW:fnDark(c,.72),L=[[fnB(w,.03,d),c,0,.765,0]];
 if(c===0xfaf8f2){/* toalha: caimento curto em volta do tampo */[[0,d/2,w,.012],[0,-d/2,w,.012]].forEach(q=>L.push([fnB(q[2],.17,q[3]),fnDark(c,.93),q[0],.69,q[1]]));[-1,1].forEach(s=>L.push([fnB(.012,.17,d),fnDark(c,.93),s*w/2,.69,0]));}
 else L.push([fnB(w-.04,.022,d-.04),fnDark(c,.8),0,.74,0],[fnB(w-.16,.07,d-.16),leg,0,.695,0]);
 if(w>2.4){const n=Math.max(2,Math.round(w/2.4)+1);for(let k=0;k<n;k++){const x=-w/2+.35+(w-.7)*k/(n-1);[-1,1].forEach(s=>L.push([fnB(.07,.7,.07),leg,x,.36,s*d*.28,s*-.09]));L.push([fnB(.08,.05,d*.8),leg,x,.72,0],[fnB(.08,.05,d*.78),leg,x,.03,0]);}L.push([fnB(w-.7,.07,.035),leg,0,.24,0]);}
 else if(w<1.1&&Math.abs(w-d)<.01)L.push([fnColT(.6),leg,0,.085,0],...[0,1,2,3].map(i=>[fnFoot(.38,.05),leg,0,0,0,0,i*PI/2+PI/4]),[fnC(.018,.03,.03,12),leg,0,.07,0],[fnB(w*.62,.03,.06),leg,0,.67,0],[fnB(.06,.03,w*.62),leg,0,.67,0]);
 else [[-1,-1],[1,-1],[-1,1],[1,1]].forEach(p=>L.push([fnLegT(),leg,p[0]*(w/2-.09),0,p[1]*(d/2-.09)],[fnB(.07,.09,.07),leg,p[0]*(w/2-.09),.7,p[1]*(d/2-.09)]));return L;});}
function fnRoundGeo(r,c){return fnGet('round'+[r,c],()=>{const leg=c===0xe9e4d6?0xb79e6c:FNW,L=[[fnC(r,r,.026,48),c,0,.735,0],[fnC(r-.025,r-.04,.03,48),leg,0,.708,0],[fnColT(.62),leg,0,.085,0],[fnC(.018,.03,.03,12),leg,0,.07,0]];
 [0,1,2].forEach(i=>{const a=i*PI*2/3;L.push([fnFoot(Math.min(.36,Math.max(.27,r*.8)),.042),leg,0,0,0,0,a]);});return L;});}
function armch(g,x,z,ry,c){fnPut(g,fnArmGeo(c),x,z,ry);}
function sofa(g,x,z,ry,c,w){fnPut(g,fnSofaGeo(c,w||1.8),x,z,ry);}
function chair(g,x,z,ry,c){fnPut(g,fnChairGeo(c),x,z,ry);}
function rtab(g,x,z,r,c){fnPut(g,fnRoundGeo(r,c),x,z,0);}
/* veio fino no tampo das mesas de madeira sem toalha: um só desenho para todas, na cor de cada mesa */
let _fnV=null;const _fnVM={};function fnVeio(c){if(_fnVM[c])return _fnVM[c];if(!_fnV)_fnV=ctex(512,512,(q,w)=>{q.fillStyle='#e9e4dc';q.fillRect(0,0,w,w);let s=7;const r=()=>(s=(s*16807)%2147483647)/2147483647;for(let b=0;b<4;b++){const y0=b*128;q.fillStyle='rgba('+(r()<.5?'70,40,20':'255,244,225')+','+(.05+r()*.09)+')';q.fillRect(0,y0,w,128);for(let i=0;i<46;i++){const y=y0+3+r()*122,a=1+r()*3.2,f=1+Math.floor(r()*2),p=r()*6.28;q.strokeStyle='rgba(62,34,16,'+(.04+r()*.11)+')';q.lineWidth=.5+r()*1.3;q.beginPath();for(let x=0;x<=w;x+=16){const v=Math.min(y0+126,Math.max(y0+2,y+Math.sin(x/w*6.283*f+p)*a));x?q.lineTo(x,v):q.moveTo(x,v);}q.stroke();}for(let i=0;i<60;i++){q.fillStyle='rgba(50,26,12,'+(.08+r()*.14)+')';q.fillRect(r()*w,y0+r()*126,6+r()*26,.8);}q.fillStyle='rgba(40,20,10,.5)';q.fillRect(0,y0,w,1.4);}});
 const k=new T.Color(c);['r','g','b'].forEach(j=>k[j]=Math.min(1,Math.pow(k[j],1.75)*1.22));return _fnVM[c]=new T.MeshStandardMaterial({map:_fnV,color:k,roughness:.58});}
const _fnVG={};function fnVeioGeo(w,d){const k=w+','+d;if(_fnVG[k])return _fnVG[k];const g=new T.PlaneGeometry(w-.006,d-.006).rotateX(-PI/2).translate(0,.7805,0),u=g.attributes.uv;for(let i=0;i<u.count;i++)u.setXY(i,u.getX(i)*w/1.1,u.getY(i)*d/.62);return _fnVG[k]=g;}
const fnVeioOk=c=>c===0x9a6a3a||c===0x7a5a3a||c===0xcfae7c;
function stab(g,x,z,w,d,c,ry){if(fnVeioOk(c))fnPut(g,fnVeioGeo(w,d),x,z,ry).material=fnVeio(c);return fnPut(g,fnTableGeo(w,d,c),x,z,ry);}
function bench(g,x,z,w,ry){fnPut(g,fnBenchGeo(w),x,z,ry);}
/* salões de jantar: uma instância por cadeira, uma chamada de desenho por salão. Giro: [x,z,k,a] com k = ±1 (encosto em ±z) ou a = ângulo */
function chairs(list,g,col){const geo=col===0x8a2a2a?fnSwivelGeo(col):col===0x2f5a3a?fnArmDineGeo(col):fnChairGeo(col),im=new T.InstancedMesh(geo,fnMat(),list.length),m=new T.Matrix4(),q=new T.Quaternion(),up=V(0,1,0),one=V(1,1,1);
 list.forEach((p,i)=>{const a=p[3]!==undefined?p[3]:p[2]>0?PI:0;m.compose(V(p[0],0,p[1]),q.setFromAxisAngle(up,a),one);im.setMatrixAt(i,m);});g.add(im);}
function fnTables(list,g,w,d,c){const im=new T.InstancedMesh(fnTableGeo(w,d,c),fnMat(),list.length),m=new T.Matrix4();list.forEach((p,i)=>{m.makeTranslation(p[0],0,p[1]);im.setMatrixAt(i,m);});g.add(im);if(fnVeioOk(c)){const v=new T.InstancedMesh(fnVeioGeo(w,d),fnVeio(c),list.length);list.forEach((p,i)=>{m.makeTranslation(p[0],0,p[1]);v.setMatrixAt(i,m);});g.add(v);}}
