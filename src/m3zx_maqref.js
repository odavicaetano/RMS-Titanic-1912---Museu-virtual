/* ================= SCOTLAND ROAD AO LADO DA CASA DAS MÁQUINAS E REFEITÓRIO DOS MAQUINISTAS =================
   Planta do convés E da revista The Shipbuilder, 1911 (Plate 4d): entre as anteparas K e L a caixa das máquinas ocupa o lugar da passagem, que desvia para o casco e corre entre ela e uma fila de cômodos.
   As duas portas estanques ficam na linha do desvio. Antes e depois dele a passagem se alarga, e em cada ponta um ramal estreito vai até o costado.
   SCO.dv (m3b_rooms.js): a e b são as anteparas, d é o desvio. O deslocamento, o recuo da porta do refeitório e os ramais foram lidos numa imagem com cerca de 0,3 m por ponto: são aproximados.
   No refeitório vêm da planta o nome, o tamanho e o canto da porta; a mobília é reconstrução. Uma escada junto do ramal de vante e outra junto do de ré, sem destino legível, ficaram de fora. */
Object.assign(DLBL,{refMaq:'Refeitório dos maquinistas'});
DOORS['refMaq|tripulacao']=['aco',DKG,DKGF,'refMaq',.35];
const SCDV={xf:32.5,xr:33.4,xa:60.6,xs:59.04,zc:9.7,zm:4.9,zi:2.3,za:3.4,r0:51.8,r1:53.2,rz:6.3,wc:34.9,porta:5.6,/* escada de bombordo, no ramal de ré: m3zz_escd.js */esc:6.9};
function scDesvio(g,H,fl,wz,wx,pv,B,R,S,K){const {a,b,d}=SCO.dv,q=SCDV,m=SCO.p.maqE.x;
 [[q.xf,a,1.3,q.zm],[q.xf,q.xr,q.zm,q.zc],[b,q.xa,1.3,q.za],[b,q.xs,q.za,q.zc],[q.r0,q.r1,q.zm,q.rz]].forEach(r=>fl(r[1]-r[0],r[3]-r[2],(r[0]+r[1])/2,(r[2]+r[3])/2,redFlT));for(let i=0;i<3;i++)fl((b-a)/3,2.6,a+(b-a)*(i+.5)/3,d,redFlT);
 /* caixa das máquinas e fila de cômodos */wz(a,m-.48,q.zi);wz(m+.48,b,q.zi);pv(m,q.zi,.96);wz(a,q.r0,q.zm);wz(q.r1,b,q.zm);wx(q.zm,q.rz,q.r1);wz(q.r0,q.r1,q.rz);wx(q.zm,q.porta-.48,q.r0);wx(q.porta+.48,q.rz,q.r0);pv(q.r0,q.porta,.96,1);
 /* anteparas K e L fora do vão */[a,b].forEach(x=>wx(-1.3,q.zi,x));wx(q.zm,q.zc,b);
 /* ponta de vante */wx(1.3,q.zc,q.xf);wx(q.zm,q.zc,q.xr);wz(q.xr,a,q.zm);wz(q.xf,q.xr,q.zc);wz(q.wc,a,0);wx(-1.3,0,q.wc);
 /* ponta de ré */wx(1.3,q.za,q.xa);wz(q.xs,q.xa,q.za);wx(q.za,q.esc-.48,q.xs);wx(q.esc+.48,q.zc,q.xs);pv(q.xs,q.esc,.96,1);wz(b,q.xs,q.zc);
 /* rodapé, friso e montantes, como no resto da passagem: [x0,x1,z,lado] e [z0,z1,x,lado] */
 [[a,m-.6,q.zi,1],[m+.6,b,q.zi,1],[a,q.r0,q.zm,-1],[q.r1,b,q.zm,-1],[q.xr,a,q.zm,-1],[q.wc,a,0,1],[q.xs,q.xa,q.za,-1],[q.r0,q.r1,q.rz,-1]].forEach(([u,v,z,s])=>{const c=(u+v)/2,y=z+s*.048;S.push([fnB(v-u,.12,.02),0x8f8a79,c,.06,y],[fnB(v-u,.035,.02),0x8f8a79,c,1.12,y]);for(let x=u+.6;x<v-.2;x+=1.5)K.push([fnB(.05,H,.016),0xc3bca9,x,H/2,y]);});
 [[-1.3,q.zi,a,-1],[-1.3,q.zi,b,1],[q.zm,q.zc,b,1],[1.3,q.zc,q.xf,1],[q.zm,q.zc,q.xr,-1],[1.3,q.za,q.xa,-1],[q.za,q.esc-.6,q.xs,-1],[q.esc+.6,q.zc,q.xs,-1],[q.zm,q.rz,q.r1,-1]].forEach(([u,v,x,s])=>{if(x===a)u=0;const c=(u+v)/2,y=x+s*.048;S.push([fnB(.02,.12,v-u),0x8f8a79,y,.06,c],[fnB(.02,.035,v-u),0x8f8a79,y,1.12,c]);for(let z=u+.6;z<v-.2;z+=1.5)K.push([fnB(.016,H,.05),0xc3bca9,y,H/2,z]);});
 /* vaus nas partes largas e nos ramais */[[q.xf,a,1.3,q.zm],[b,q.xa,1.3,q.za]].forEach(r=>{for(let x=r[0]+.4;x<r[1]-.1;x+=.9)B.push([fnB(.12,.2,r[3]-r[2]),0x8d918e,x,H-.1,(r[2]+r[3])/2]);});[[q.xf,q.xr,q.zm],[b,q.xs,q.za]].forEach(r=>{for(let z=r[2]+.5;z<q.zc;z+=.9)B.push([fnB(r[1]-r[0],.2,.12),0x8d918e,(r[0]+r[1])/2,H-.1,z]);});
 /* os quatro canos seguem o desvio, sem se cruzar */
 SCC.forEach(([z,r,k,ea,eb])=>{const c=k?0x7a3a2a:0x8d918e,P=k?R:B,y=H-.32;P.push([fnC(r,r,eb-ea,12),c,(ea+eb)/2,y,z+d,0,0,PI/2]);[ea,eb].forEach(x=>P.push([fnC(r,r,d,12),c,x,y,z+d/2,PI/2],[new T.SphereGeometry(r*1.3,14,10),c,x,y,z],[new T.SphereGeometry(r*1.3,14,10),c,x,y,z+d]));for(let x=a+2.2;x<b-1;x+=5.4)P.push([fnC(r*1.5,r*1.5,.05,16),c,x,y,z+d,0,0,PI/2],[fnB(.03,.2,.02),0x8d918e,x+.9,H-.2,z+d]);});
 /* vigias nas pontas dos ramais */[(q.xf+q.xr)/2+.2,(b+q.xs)/2+.17].forEach(x=>scVigia(g,x,1.6,q.zc-.045));}
function scVigia(g,x,y,z){const r=new T.Mesh(new T.TorusGeometry(.18,.03,8,24),mBrass);r.position.set(x,y,z-.005);g.add(r);const o=seaGlass(new T.CircleGeometry(.175,24));o.position.set(x,y,z);o.rotation.y=PI;g.add(o);}
enrich('tripulacao',(g,s)=>{addDoor(g,s,SCDV.r0+.04,0,SCDV.porta,1,0,'refMaq',true);});
/* piso da passagem com o desvio, em lugar da faixa reta */
{const q=SCDV,{a,b}=SCO.dv,L=SETS.tripulacao.surf,k=.34;L.splice(0,1,[SCO.x0+.4,a-k,-1,1,0],[a-.7,b+.7,q.zi+k,q.zm-k,0],[b+k,SCO.x1-.4,-1,1,0],[q.xf+k,a-k,-1,q.zm-k,0],[q.xf+.28,q.xr-.28,4,q.zc-k,0],[b+k,q.xa-k,-1,q.za-k,0],[b+.28,q.xs-.28,2.5,q.zc-k,0],[q.r0+k,q.r1-k,4,q.rz-k,0]);(L.blk=L.blk||[]).push([q.wc-k,a,-1.3,k]);}
/* ---- refeitório dos maquinistas: +z é o casco e +x a popa ---- */
mkRoom('refMaq','Refeitório dos maquinistas (convés E)',9.1,2.45,4.8,bhSteelT,linoT,(g,w,d,h)=>{const L=[],D=[],a=-d/2,b=d/2,dk=0x5f3c20,wd=0x8a5a32,br=0xb08a45,st=0x8d918e;cpCasca(g,w,d,h,L);
 /* duas mesas compridas com toalha e cadeiras */
 const ch=[],T1=[[-2.2,.35],[1.35,.35]];T1.forEach(([x,z])=>{stab(g,x,z,2.9,.86,0x8a5a32);L.push([fnB(2.96,.008,.92),0xcfc9ba,x,.788,z],[fnB(2.96,.2,.008),0xc4bdad,x,.69,z-.46],[fnB(2.96,.2,.008),0xc4bdad,x,.69,z+.46],[fnB(.008,.2,.92),0xc4bdad,x-1.48,.69,z],[fnB(.008,.2,.92),0xc4bdad,x+1.48,.69,z]);
  [-1.05,-.35,.35,1.05].forEach(u=>[-1,1].forEach(s=>{ch.push([x+u,z+s*.78,s]);const X=x+u,Z=z+s*.27;L.push([fnC(.125,.085,.014,30),0xf4f2ea,X,.8,Z],[new T.TorusGeometry(.115,.0025,5,30),0x2f4a78,X,.808,Z,PI/2],[fnB(.014,.004,.18),0xc6cacc,X+.17,.795,Z],[fnB(.014,.004,.17),0xc6cacc,X-.17,.795,Z],[fnC(.03,.024,.1,18),0xcfdcda,X+.15,.842,Z-s*.15]);}));
  /* galheteiro, saleiro e cestinho no centro */L.push([fnC(.09,.1,.014,24),br,x,.8,z],[fnC(.005,.005,.24,8),br,x,.92,z],[new T.TorusGeometry(.025,.004,6,16),br,x,1.06,z]);[[.045,0x5a3a16],[-.045,0xc8b26a]].forEach(q=>L.push([fnC(.022,.026,.1,14),q[1],x+q[0],.857,z],[fnC(.008,.012,.05,10),0xcfdcda,x+q[0],.93,z]));L.push([fnC(.022,.026,.05,14),0xf4f2ea,x+.24,.817,z],[fnC(.022,.026,.05,14),0x4a4038,x+.31,.817,z]);});
 ch.forEach(q=>chair(g,q[0],q[1],q[2]>0?PI:0));
 /* aparador, tina do chá e louça na antepara de vante */trpAparador(L,-w/2+.02,0,-.55,PI/2);trpTina(L,-w/2+.02,0,.95,PI/2,1.45);
 /* cabide junto da porta: casacos escuros e bonés */npRack(L,2.2,1.74,a+.05,0,1.7,[{coat:{t:'paleto',c:0x24272e,s:1}},{hat:'boina',c:0x20242a,tilt:.1},{coat:{t:'paleto',c:0x2a2e36,s:2}},{hat:'boina',c:0x20242a,tilt:-.1},{coat:{t:'paleto',c:0x24272e,s:3}}]);
 /* estante baixa com livros e um banco encostado */{const x=-1.7,z=a+.17;L.push([fnB(1.3,.03,.3),wd,x,1.0,z],[fnB(1.3,.03,.3),wd,x,.55,z],[fnB(1.3,.03,.3),wd,x,.1,z],[fnB(.03,1.0,.3),dk,x-.65,.5,z],[fnB(.03,1.0,.3),dk,x+.65,.5,z],[fnB(1.3,1.0,.012),dk,x,.5,a+.02]);for(let j=0;j<2;j++){let u=x-.6;for(let i=0;i<15&&u<x+.5;i++){const e=.03+.012*(i*7%4),k=.24+.03*(i*5%4);L.push([fnB(e,k,.19),[0x5a1f22,0x24384a,0x3a4a2c,0x6a4a2a][(i*3+j)%4],u+e/2,(j?.565:.115)+k/2,z]);u+=e+.003;}}}
 /* radiador a vapor sob as vigias */for(let i=0;i<9;i++)L.push([fnPad(.052,.62,.13,.02),0x8d8a7c,-.8+i*.07,.42,b-.14]);L.push([fnC(.016,.016,.7,10),0x8d8a7c,-.52,.16,b-.14,0,0,PI/2],[fnC(.016,.016,.16,10),br,-.13,.08,b-.14]);
 /* cavernas do costado */for(let x=-4.2;x<4.4;x+=1.05)L.push([fnB(.06,h,.09),0xcfcabb,x,h/2,b-.045]);
 rfAdd(g,L,p3Mat());/* entre as cavernas, nos vãos mais próximos das vigias do costado */[-2.625,-1.575,.525,2.625].forEach(x=>scVigia(g,x,1.6,b-.03));[[-2.6,.35],[.4,.35],[3.3,-.4]].forEach(p=>lampCage(p[0],h-.14,p[1],g,.8,9));
 SETS.refMaq.surf.blk=[...T1.map(([x,z])=>[x-1.75,x+1.75,z-1.2,z+1.2]),[-4.55,-3.75,-1.3,1.7],[-2.6,-.8,a,a+.65],[-1.1,.05,b-.5,b]];},[['E',-1.7,'tripulacao']],'Olympic engineers mess E deck');
SETS.refMaq.spawn=[3.4,0,-1.7,PI/2-.35];SETS.refMaq.O=V(80,-3400,0);
