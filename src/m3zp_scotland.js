/* ================= SCOTLAND ROAD NA EXTENSÃO DO NAVIO (convés E, bombordo) =================
   O relatório britânico de 1912 dá a sequência: a passagem transversal de vante, com portas no casco; a "working passage", de cerca de 8 pés e meio de largura;
   a escada larga do salão da 3ª classe, no meio do navio; e a passagem transversal de ré, 475 pés depois. O corredor usa as medidas do modelo: x da sala = 4 - x do
   navio, com o casco em +z (até a v173 a sala estava virada, com o casco a boreste). As ligações ficam onde cada ambiente está no navio. As anteparas K, L, M e N tinham portas estanques neste convés (tabela do mesmo relatório);
   as demais paravam no piso dele. As portas dos alojamentos e das caixas das caldeiras vêm da planta de 1911: m3zv_dorm.js.
   SCO.p é o cadastro das portas do corredor, lido por m3b_rooms.js, m3j_conexoes.js e m6m_tripula.js. */
/* recuo da passagem para o casco, entre as anteparas K e L */
function scDz(x){return x>=SCO.dv.a&&x<=SCO.dv.b?SCO.dv.d:0;}
/* tira de uma lista de trechos o pedaço entre u e v */
function scCorta(R,u,v){return R.flatMap(q=>[[q[0],Math.min(q[1],u)],[Math.max(q[0],v),q[1]]]).filter(q=>q[1]-q[0]>.05);}
/* canos do teto: z, raio, vermelho, e onde cada um dobra antes e depois do desvio */
const SCC=[[-.85,.07,1,34.55,58.42],[-.6,.05,0,34.35,58.55],[.7,.06,0,34.1,58.7],[.95,.04,1,33.9,58.85]];
function scWalls(){const P=Object.values(SCO.p).filter(q=>q.z<0).map(q=>q.x).sort((a,b)=>a-b),R=[];let a=SCO.x0;P.forEach(x=>{R.push([a,x-.48]);a=x+.48;});R.push([a,SCO.x1]);return {P,R:scCorta(R,SCO.dv.a,SCO.dv.b)};}
/* trechos sem porta, com folga f de cada lado do vão */
function scLivre(s,f){const P=(s<0?scWalls().P.concat(SCO.f.dentro):[-6,6,SCO.f.dormG,SCO.cam3,SCO.cam4].concat(SCO.f.casco)).concat(SCO.wt),R=[];let a=SCO.x0+.05;P.sort((x,y)=>x-y).forEach(x=>{const k=SCO.wt.includes(x)?.12:x===SCO.cam3||x===SCO.cam4?f+.12:f;R.push([a,x-k]);a=x+k;});R.push([a,SCO.x1-.05]);return s<0?scCorta(R,SCDV.wc,SCO.dv.b):scCorta(R,SCDV.xf,SCDV.xa);}
/* porta estanque horizontal, de correr: antepara com vão, chapa recolhida para dentro da parede, trilhos, cremalheira e a haste que sobe ao convés de cima */
function scEstanque(L,x,H){const pt=0xcfc8b6,st=0x7d8286,ir=0x4b5054,br=0xb8924a,W=.62,T0=2.0,t=.07;
 [[-1.3,-W],[W,1.3]].forEach(q=>L.push([fnB(t,H,q[1]-q[0]),pt,x,H/2,(q[0]+q[1])/2]));L.push([fnB(t,H-T0,W*2),pt,x,(H+T0)/2,0],[fnB(.16,.07,2.6),ir,x,.035,0]);
 [-1,1].forEach(e=>{[-1,1].forEach(s=>L.push([fnB(.05,T0,.07),st,x+e*.055,T0/2,s*(W+.035)]));L.push([fnB(.05,.07,W*2+.14),st,x+e*.055,T0+.035,0]);for(let y=.2;y<T0;y+=.2)[-1,1].forEach(s=>L.push([new T.SphereGeometry(.013,8,6),ir,x+e*.082,y,s*(W+.035)]));for(let z=-.5;z<.6;z+=.2)L.push([new T.SphereGeometry(.013,8,6),ir,x+e*.082,T0+.035,z]);});
 /* chapa aberta: a borda aparece ao lado do vão e o resto entra no costado do corredor */
 L.push([fnB(.035,T0+.06,.6),st,x+.14,T0/2+.04,.98],[fnB(.05,T0+.06,.045),fnDark(st,.8),x+.14,T0/2+.04,.7],[fnB(.05,.06,.56),fnDark(st,.85),x+.165,.62,.98],[fnB(.05,.06,.56),fnDark(st,.85),x+.165,1.42,.98],[fnC(.014,.014,.2,10),br,x+.185,1.04,.8]);
 [.075,T0+.09].forEach(y=>L.push([fnB(.09,.035,2.5),ir,x+.14,y,0]));
 /* cremalheira, pinhão, engrenagem cônica, manivela e haste */for(let z=-.55;z<1.2;z+=.045)L.push([fnB(.03,.022,.02),ir,x+.145,T0+.12,z]);
 L.push([fnC(.075,.075,.04,20),br,x+.145,T0+.2,-.86,0,0,PI/2],[fnC(.03,.065,.05,18),br,x+.2,T0+.2,-.86,0,0,PI/2],[fnC(.018,.018,H,12),0xb9bec2,x+.2,H/2+.1,-.98],[fnC(.06,.03,.045,18),br,x+.2,T0+.17,-.98],[fnB(.09,.14,.12),ir,x+.13,1.12,-.98],[fnC(.028,.028,.08,14),br,x+.22,1.12,-.98,0,0,PI/2],[fnB(.022,.26,.03),0xb9bec2,x+.265,1.0,-.98],[fnC(.018,.018,.12,12),0x6e4a2a,x+.32,.89,-.98,0,0,PI/2]);
 /* chave de caixa nos grampos e a plaqueta que marcava a posição do comando no convés de cima: as duas são citadas na época */
 L.push([fnC(.014,.014,.5,10),0xb9bec2,x+.75,1.5,-1.235],[fnC(.026,.026,.09,6),0xb9bec2,x+.75,1.22,-1.235],[fnC(.011,.011,.24,8),0xb9bec2,x+.75,1.75,-1.235,0,0,PI/2],[fnB(.09,.018,.04),br,x+.75,1.62,-1.25],[fnB(.09,.018,.04),br,x+.75,1.36,-1.25],[fnB(.13,.08,.008),br,x+1.0,1.55,-1.255]);}
/* corredor inteiro: piso, teto, paredes e o que se repete */
function scCorredor(g,H,paint,steel,pipeR,fl,wz,wx,pv){const {x0,x1}=SCO,W=scWalls(),B=[],R=[],S=[],K=[];
 [[x0,SCO.dv.a,4],[SCO.dv.b,x1,1]].forEach(([u,v,n])=>{const w=(v-u)/n;for(let i=0;i<n;i++)fl(w,2.6,u+w*(i+.5),0,redFlT);});scDesvio(g,H,fl,wz,wx,pv,B,R,S,K);
 W.R.forEach(q=>wz(q[0],q[1],-1.3));W.P.forEach(x=>pv(x,-1.3,.96));{const q=SCO.f.dormG;wz(x0,q-.48,1.3);wz(q+.48,SCDV.xf,1.3,[[SCO.cam4,1.1],[-6,.9],[6,.9],[SCO.cam3,1.1]]);wz(SCDV.xa,x1,1.3);pv(q,1.3,.96);}[x0,x1].forEach(x=>{wx(-1.3,-.48,x);wx(.48,1.3,x);pv(x,0,.96,1);});
 for(let x=x0+.5;x<x1-.2;x+=.9)B.push([fnB(.12,.2,2.6),0x8d918e,x,H-.1,scDz(x)]);
 SCC.forEach(([z,r,m,ea,eb])=>{[[x0,ea],[eb,x1]].forEach(([u,v])=>(m?R:B).push([fnC(r,r,v-u,12),m?0x7a3a2a:0x8d918e,(u+v)/2,H-.32,z,0,0,PI/2]));for(let x=x0+3;x<x1-1;x+=5.4)if(x<ea-1||x>eb+.2)(m?R:B).push([fnC(r*1.5,r*1.5,.05,16),m?0x7a3a2a:0x8d918e,x,H-.32,z,0,0,PI/2],[fnB(.03,.2,.02),0x8d918e,x+.9,H-.2,z]);});
 [-1,1].forEach(s=>{const z=s*1.252;scLivre(s,.6).forEach(q=>{const c=(q[0]+q[1])/2,l=q[1]-q[0];if(l<.1)return;S.push([fnB(l,.12,.02),0x8f8a79,c,.06,z],[fnB(l,.035,.02),0x8f8a79,c,1.12,z]);for(let x=q[0]+.6;x<q[1]-.2;x+=1.5)K.push([fnB(.05,H,.016),0xc3bca9,x,H/2,z]);});});
 rfAdd(g,B,steel);rfAdd(g,R,pipeR);rfAdd(g,S,km(0x8f8a79));rfAdd(g,K,km(0xc3bca9));
 const D=[];SCO.wt.forEach(x=>{const P=[];scEstanque(P,x,H);P.forEach(p=>{p[4]+=scDz(x);});D.push(...P);});
 /* mangueiras e caixas de derivação ao longo do percurso, como as que já havia */[66,49,20.5,-20,-43,-62].forEach((x,i)=>i%2?trpMang(D,x,1.255+scDz(x),-1):trpMang(D,x,-1.255+scDz(x),1));
 [68,45,20,-22.5,-48,-70].forEach(x=>{const e0=scDz(x);D.push([fnPad(.26,.34,.1,.012),0x4b5054,x,1.52,e0-1.2],[fnB(.2,.28,.006),0x5d6367,x,1.52,e0-1.148],[fnC(.018,.018,.02,10),0xb08a45,x+.075,1.52,e0-1.14,PI/2]);[-.06,.06].forEach(e=>D.push([fnC(.011,.011,.76,8),0x7d8286,x+e,2.07,e0-1.22]));});
 rfAdd(g,D,p3Mat());scLuz(g,H);}
/* luminárias em instâncias e seis luzes que acompanham o visitante: o número de luzes da sala não muda com o comprimento do corredor.
   A luz some aos poucos antes de trocar de luminária. Toque apaga e acende cada uma */
function scLuz(g,H){const X=[];for(let x=SCO.x0+2.75;x<SCO.x1-1.5;x+=4.5){let q=x;SCO.wt.forEach(w=>{if(Math.abs(q-w)<.5)q=w+.6;});X.push(q);}X.push(34.8);/* as das partes largas ficam no meio delas */const Z=X.map(x=>x===34.8?2.9:x>SCO.dv.b&&x<SCDV.xa?1.5:scDz(x));
 const n0=LAMPS.length;lampCage(0,H,0,g,.5,7.5);const f=LAMPS[n0];LAMPS.splice(n0,1);g.remove(f);const l0=g.children[g.children.length-1];f.updateMatrixWorld(true);
 const off=X.map(()=>false),ims=[],m=new T.Matrix4(),o0=new T.Matrix4().makeScale(0,0,0),grp=G();f.traverse(o=>{if(!o.isMesh)return;const luz=o.material.emissive&&o.material.emissive.getHex()&&o.material.emissiveIntensity>.1,mk=mt=>{const im=new T.InstancedMesh(o.geometry,mt,X.length);im.frustumCulled=false;grp.add(im);return im;},a=mk(o.material),b=luz?mk(tqOff(o.material)):null;ims.push({a,b,mw:o.matrixWorld.clone()});});
 const put=i=>{ims.forEach(q=>{m.makeTranslation(X[i],0,Z[i]).multiply(q.mw);q.a.setMatrixAt(i,q.b&&off[i]?o0:m);q.a.instanceMatrix.needsUpdate=true;if(q.b){q.b.setMatrixAt(i,off[i]?m:o0);q.b.instanceMatrix.needsUpdate=true;}});};X.forEach((x,i)=>put(i));
 grp.userData.tap=h=>{const i=h.instanceId;if(i===undefined)return;off[i]=!off[i];put(i);tqSnd(TQS.click);};g.add(grp);
 const L=[l0];for(let i=1;i<6;i++){const l=l0.clone();g.add(l);L.push(l);}SCO.luz={X,Z,off,L,grp,c:null};}
function scStep(dt){const Q=SCO.luz;if(!Q||S.visit!=='tripulacao')return;Q.grp.visible=S.fp;const O=SETS.tripulacao.O,al=S.fp?F.p.x-O.x-Math.sin(F.yaw)*3:0;Q.c=Q.c===null||Math.abs(al-Q.c)>12?al:Q.c+(al-Q.c)*Math.min(1,dt*3);
 const V_=Q.X.map((x,i)=>[Math.abs(x-Q.c),i]).sort((a,b)=>a[0]-b[0]);Q.L.forEach((l,k)=>{if(l.userData.b0===undefined)l.userData.b0=l.intensity;const [d,i]=V_[k];l.position.x=Q.X[i];l.position.z=Q.Z[i];l.intensity=Q.off[i]?0:l.userData.b0*Math.max(0,Math.min(1,(13-d)/4.5));});}
