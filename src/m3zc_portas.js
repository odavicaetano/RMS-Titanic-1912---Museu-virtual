/* ================= CADASTRO ÚNICO DE PORTAS =================
   Cada porta entre dois ambientes é um só objeto, descrito uma vez aqui. A chave é o par de ambientes em ordem alfabética, e os dois lados leem a
   mesma ficha: modelo, cor da folha, cor e metal da guarnição, sala para a qual a folha abre (e, com ela, o lado das dobradiças e da maçaneta).
   Causa do defeito antigo: cada sala montava a sua porta com a cor e o batente da própria sala e com a maçaneta sempre à direita.
   Nenhuma sala escolhe mais nada; addDoor (m3b_rooms.js) só diz onde fica o vão. Par fora do cadastro aparece no exame dkExame() e no console.
   [modelo, folha, guarnição, abre para, metal da guarnição, dobradiças do outro lado, {sala: [folha, guarnição]} quando uma face é de outra madeira]
   Modelos (interpretação no estilo de cada área, salvo as do Café Parisien, que vêm da fotografia H1733): seis: seis almofadas em relevo (1ª classe);
   quatro: quatro almofadas (2ª classe e serviço); vidro: vidro fosco em cima, almofadas embaixo; vigia: vaivém de serviço com vigia redonda e chapa
   de latão; pinho: lisa de quadro simples (3ª); aco: chapa com cantoneiras e rebites (tripulação e máquinas); lisa: folha lisa rente à parede
   (quadra de squash); duplaN: duas folhas estreitas. */
const DKW1=0xf0ede4,DKP=0xe6e2d6,DKPF=0xd8d4c6,DKO=0x7a4a26,DKOF=0x6a4220,DKG=0xc2beb0,DKGF=0x7c7a70,DKB=0x6e4a2a,/* batente pintado, no tom da folha: corredores e cabines brancas */DKBW=0xe2dccb;
const DOORS={
 'cabines|corredor':['seis',DKW1,DKBW,'cabines'],'corredor|escadaria':['seis',DKW1,DKB,'corredor',0,0,{corredor:[DKW1,DKBW]}],'corredor|suite':['seis',DKW1,DKBW,'suite'],
 'corrA|leitura':['seis',DKW1,0xe6e1d2,'leitura'],'jantar|recepcao':['seis',DKW1,0xe6e1d2,'jantar'],
 'escRe|fumar':['vidro',0x6e4626,0x54281a,'fumar'],'cafe|escRe':['cafe',0xefe9d8,0xe9e4d2,'escRe'],'cafe|restaurante':['cafe',0xefe9d8,0xe9e4d2,'cafe'],'escRe|restaurante':['seis',0x7a4a28,0x6e4426,'restaurante'],
 'escEF|turco':['vidro',0x6b4426,0x5e3a20,'turco'],'escEF|piscina':['quatro',0xe9e6dc,DKB,'piscina'],
 'cabines|corr2':['quatro',DKW1,0xd8d2c2,'cabines'],'corr2|escAr2':['quatro',DKO,DKOF,'corr2'],'biblioteca|escada2':['vidro',DKO,DKOF,'biblioteca'],'biblioteca|escAr2':['vidro',DKO,DKOF,'biblioteca'],
 'escada2|fumar2':['vidro',DKO,DKOF,'fumar2'],'escAr2|fumar2':['vidro',DKO,DKOF,'fumar2'],'escada2|jantar_2':['quatro',DKO,0x6a3f20,'jantar_2'],'escAr2|jantar_2':['dupla4',DKO,0x6a3f20,'jantar_2'],'escada2|travE':['quatro',DKO,DKOF,'escada2'],
 'cabines|corr3':['pinho',DKP,DKPF,'cabines'],'corr3v|travF':['pinho',DKP,DKPF,'corr3v'],'esc3|jantar':['pinho',DKP,DKPF,'jantar'],
 /* as duas do topo da escada da popa seguem a fotografia do Olympic: folhas que abrem para a entrada e encostam uma de cada lado do par */
 'fumar3|w:caldeiras:entF3':['ent3',0xe9e5da,0x7a5232,'w:caldeiras:entF3'],'geral3|w:caldeiras:entG3':['ent3',0xe9e5da,0x7a5232,'w:caldeiras:entG3',0,1],
 'corr3|tripulacao':['aco',DKG,DKGF,'corr3',.35],'esc3|tripulacao':['aco',DKG,DKGF,'esc3',.35],'escEF|tripulacao':['aco',DKG,DKGF,'escEF',.35],'travE|tripulacao':['aco',DKG,DKGF,'travE',.35],'travF|tripulacao':['aco',DKG,DKGF,'travF',.35],'tripulacao|w:caldeiras:maqE':['aco',DKG,DKGF,'w:caldeiras:maqE',.35],
 'cozinha|jantar':['dupla',0xd6d3c6,0xe4dfd0,''],'cozinha|jantar_2':['dupla',0xd6d3c6,0x6a3f20,''],
 'correio|escSq':['quatro',0xd8d2c2,0x8a6a48,'correio'],'escSq|squash':['lisa',0xa4a7a0,0x888c87,'escSq'],
 'capitao|ponte':['seis',DKW1,DKB,'capitao'],'ponte|radio':['quatro',DKW1,DKB,'radio'],'escadaria|ponte':['seis',DKW1,DKB,'escadaria'],'ginasio|ponte':['seis',DKW1,DKB,'ginasio']};
/* a mesma sala pode ter mais de um nome (cabine ou salão de cada classe); aqui todos caem na mesma ficha */
const dkSala=(k,o)=>k==='elev2'&&/^cabines/.test(o||'')?'corr2':/^(cabines|cabBPort$|cabBStar$)/.test(k)?'cabines':/^(corr3v|corr3f|corr3g|esc3F|esc3P)$/.test(k)&&/^cabines/.test(o||'')?'corr3':/^corr[DE]$/.test(k)&&/^cabines/.test(o||'')?'corredor':k==='jantar_2'||/^jantar/.test(k)&&(o==='escada2'||o==='escAr2')?'jantar_2':/^jantar/.test(k)?'jantar':k;
const dkFalta=new Set();
function dkFicha(sid,t){const a=dkSala(sid,t),b=dkSala(t,sid),k=[a,b].sort().join('|');let r=DOORS[k];if(!r){r=['quatro',DKW1,DKB,a<b?a:b];if(!dkFalta.has(k)){dkFalta.add(k);if(!/^(w:ponte)|\|w:ponte/.test(k))console.warn('Porta fora do cadastro: '+k);}}
 const du=/^dupla/.test(r[0]);const pt=r[6]||{},pa=pt[a]||[r[1],r[2]],pb=pt[b]||[r[1],r[2]];return {id:k,c1:pa[0],c2:pb[0],f1:pa[1],k:du?(r[0]==='dupla4'?'quatro':'vigia'):r[0],c:r[1],f:r[2],m:r[4]||0,du,/* a folha vem para dentro da sala de quem olha? */ca:r[3]===a,vai:!r[3],esp:r[5]?-1:1};}
const DKR={seis:[[.15,.86,2],[1.17,1.7,2],[1.77,1.97,2]],quatro:[[.15,.9,2],[1.17,1.97,2]],vidro:[[.15,.9,2]],pinho:[[.17,.92,2],[1.17,1.95,2]],vigia:[[.36,.92,1]],aco:[],lisa:[],ent3:[]};
let _dkG=null;function dkGeo(k,ca,cb,W=.9){return fnGet('dk'+[k,ca,cb,W],()=>{const L=[],H=2.08,R=W<.8?DKR[k].map(r=>[r[0],r[1],1]):DKR[k],br=0xb8924a;
 if(k==='vigia'){const s=new T.Shape(),h=new T.Path();s.moveTo(-W/2,0);s.lineTo(W/2,0);s.lineTo(W/2,H);s.lineTo(-W/2,H);s.closePath();h.absarc(0,1.52,.15,0,PI*2,true);s.holes.push(h);const e=new T.ExtrudeGeometry(s,{depth:.021,bevelEnabled:false,curveSegments:26});[[ca,.0005],[cb,-.0215]].forEach(q=>L.push([e,q[0],0,0,q[1]]));}
 [[1,ca],[-1,cb]].forEach(([f,c])=>{const Q=[],d=fnDark(c,.86),z=.0115,S=(w,h,x,y)=>Q.push([fnB(w,h,.022),c,x,y,z]);
  if(k==='esta'||k==='corr'||k==='frio')svFace(k,Q,c,f,W,H);
  else if(k==='vigia')Q.push([new T.TorusGeometry(.158,.013,8,32),br,0,1.52,.026],[fnB(W-.08,.22,.003),br,0,.15,.0235],[fnB(.09,.3,.003),br,f*(W/2-.09),1.2,.0235]);
  else if(k==='lisa'){S(W,H,0,H/2);/* folha lisa, só um filete rente à borda e o puxador embutido, para nada desviar a bola */const e=fnDark(c,.78);[[0,.014,W-.02,.006],[0,H-.014,W-.02,.006],[-W/2+.013,H/2,.006,H-.03],[W/2-.013,H/2,.006,H-.03]].forEach(q=>Q.push([fnB(q[2],q[3],.002),e,q[0],q[1],.0228]));Q.push([new T.TorusGeometry(.034,.0045,8,28),0x656963,f*(W/2-.085),1.04,.0235],[new T.CircleGeometry(.032,24),fnDark(0x656963,.7),f*(W/2-.085),1.04,.0232],[fnB(.05,.007,.004),0x8a8e88,f*(W/2-.085),1.04,.0252]);}
  else if(k==='ent3'){/* quatro almofadas em relevo (a borda fica pouco mais de 1 mm acima da folha: no mesmo plano, as duas piscavam), espelho e puxador de latão, como na entrada da 3ª classe */S(W,H-.03,0,H/2-.01);[[1.5,.82],[.5,.72]].forEach(e=>[-1,1].forEach(s=>Q.push([fnPad(.31,.014,e[1],.008),d,s*.195,e[0],.0247,PI/2])));Q.push([fnB(.045,.16,.004),0xa07c3c,f*(W/2-.06),1.0,.0235],[fnC(.008,.008,.04,10),br,f*(W/2-.06),1.03,.0415,PI/2],[new T.SphereGeometry(.024,14,10),br,f*(W/2-.06),1.03,.066]);}
  else if(k==='aco'){S(W,H,0,H/2);[[0,.04,W,.06],[0,H-.04,W,.06],[-W/2+.03,H/2,.06,H],[W/2-.03,H/2,.06,H],[0,.95,W,.05]].forEach(q=>Q.push([fnB(q[2],q[3],.008),d,q[0],q[1],.026]));for(let y=.12;y<H;y+=.2)[-1,1].forEach(s=>Q.push([new T.SphereGeometry(.0085,8,5),c,s*(W/2-.03),y,.03]));for(let x=-.3;x<=.31;x+=.15)[.04,H-.04].forEach(y=>Q.push([new T.SphereGeometry(.0085,8,5),c,x,y,.03]));}
  else{const st=.1;S(st,H,-W/2+st/2,H/2);S(st,H,W/2-st/2,H/2);let y0=0;const rows=R.concat(k==='vidro'?[[1.17,1.95,1,1]]:[]);rows.forEach(r=>{S(W-2*st,r[0]-y0,0,(r[0]+y0)/2);y0=r[1];const n=r[2],w=(W-2*st-(n-1)*.08)/n,h=r[1]-r[0],ym=(r[0]+r[1])/2;for(let i=1;i<n;i++)S(.08,h,-W/2+st+i*(w+.08)-.04,ym);
    for(let i=0;i<n;i++){const x=-W/2+st+w/2+i*(w+.08);[[0,h/2-.007,w,.014],[0,-h/2+.007,w,.014],[-w/2+.007,0,.014,h],[w/2-.007,0,.014,h]].forEach(q=>Q.push([fnB(q[2],q[3],.02),fnDark(c,.93),x+q[0],ym+q[1],.0105]));if(r[3]){[-1,1].forEach(s=>Q.push([fnB(.018,h,.018),c,x+s*w/6,ym,.011]));[-1,1].forEach(s=>Q.push([fnB(w,.018,.018),c,x,ym+s*h/6,.011]));}else{Q.push([fnB(w,h,.006),d,x,ym,.005]);if(k!=='pinho')Q.push([fnPad(w-.05,.011,h-.05,.006),c,x,ym,.0125,PI/2]);}}});S(W-2*st,H-y0,0,(H+y0)/2);}
  npAt(L,Q,0,0,0,f>0?0:PI);});return L;});}
function dkLeaf(sid,t,W){const o=G(),q=dkFicha(sid,t),k=q.k;if(k==='cafe'){const f=s=>s==='cafe'?1:s==='restaurante'?0:2;return cafLeaf(f(sid),f(t));}
 o.add(new T.Mesh(dkGeo(k,q.c1,q.c2,W),fnMat()));const gl=k==='vidro'?new T.PlaneGeometry(.68,.76):k==='vigia'?new T.CircleGeometry(.15,28):null;if(gl){const m=new T.Mesh(gl,k==='vigia'?crM().glass:_dkG||(_dkG=new T.MeshStandardMaterial({color:0xb9b59c,emissive:0x3a2f1c,roughness:.42,metalness:.05,side:DS})));m.position.y=k==='vigia'?1.52:1.56;o.add(m);}return o;}
/* a mesma porta vista do lado do navio (casa de máquinas, entrada da popa): só a folha, porque o vão e a guarnição já fazem parte daquele cenário.
   x, y, z: meio da soleira, no plano em que a folha fecha; nx, nz: para onde olha quem está desse lado */
function dkNavio(par,x,y,z,nx,nz,sid,t){const q=dkFicha(sid,t),u=(q.ca?-1:1)*q.esp,g=G(),hp=G();g.position.set(x,y,z);g.rotation.y=Math.atan2(nx,nz);par.add(g);hp.position.set(-.45*u,0,0);g.add(hp);const l=dkLeaf(sid,t);l.position.set(.45*u,.005,0);l.scale.x=u;hp.add(l);const sv=/^(esta|corr|frio)$/.test(q.k);if(sv)svPrep(q.k,hp,l,g,u,true,4.35);if(q.k!=='ent3'&&!sv)[1,-1].forEach(s=>knob(hp,.45*u,1.045,0,0,s,.37*u*s,.0225));g.userData.folha=1;(CMD.dkN=CMD.dkN||[]).push(g);return {leaf:hp,a:0,sg:q.esp,dk:[q.k,1,q.c,q.f,q.m,q.ca?1:0],pp:{g,w:.88,h:2.06,z:-.09}};}
/* portas fechadas em série, sem visita atrás (corredores): a mesma folha das que abrem, instanciada. [x, y, z, rotação] */
function dkSerie(g,k,c,list){const im=new T.InstancedMesh(dkGeo(k,c,c),fnMat(),list.length),x4=new T.Matrix4();list.forEach((q,i)=>im.setMatrixAt(i,x4.makeRotationY(q[3]).setPosition(q[0]+Math.sin(q[3])*.004,q[1]+.005,q[2]+Math.cos(q[3])*.004)));im.userData.serie=1;g.add(im);return im;}
/* ================= ABERTURA DAS PORTAS =================
   Toda porta do navio (salas, cabines, casas do convés, alojamento, túnel) abre com toque ou clique, ou quando alguém insiste em andar contra ela por meio segundo (m3zm_passagem.js); chegar perto nunca abre. As funções abaixo são o único lugar que
   decide isso. Os pequenos portões das grades externas do convés dos Botes NÃO passam por aqui: abrem por proximidade, no módulo deles (m6g_portoes.js). */
/* pedido do visitante; r: distância até a porta na hora do toque */
function dkToca(d,r){d.want=1;d.fecha=0;d.wr=Math.max(5,(r||0)+1.5);}
/* alvo da folha: 1 aberta, 0 fechada. A distância só serve para fechar, nunca para abrir */
function dkAlvo(d,r,dy,now){/* a porta não se fecha sozinha sobre quem ainda está no vão */if(d.fecha&&now>d.fecha&&r<1.5&&dy<=1.2)d.fecha=now+700;if(d.want&&(dy>1.2||r>(d.wr||5)||(d.fecha&&now>d.fecha)))d.want=d.fecha=0;return d.want?1:0;}
/* ao entrar num ambiente, tudo começa fechado */
function dkZera(L){(L||[]).forEach(d=>{if(!d.leaf)return;d.want=d.on=d.fecha=0;d.a=0;if(!d.rev)dkMove(d,0);});}
function dkZeraNavio(){CMD.doors.forEach(d=>{if(!d.h)return;d.a=0;d.force=false;d.fecha=0;d.h.rotation.y=0;});[CMD.aloj,CMD.holdDoor].forEach(d=>{if(d){d.want=0;d.a=0;}});}
/* quem atravessou uma porta aberta chega com a mesma porta ainda aberta às costas; ela se fecha em seguida, sozinha */
function dkChega(){const s=S.visit?SETS[S.visit]:WALK[S.walk],O=S.visit?s.O:Z0,t=performance.now()+1100;let b=null,m=2.4;if(!s)return;(s.doors||[]).forEach(d=>{if(!d.leaf||d.rev||Math.abs(O.y+d.p[1]-F.p.y)>1.2)return;const r=Math.hypot(F.p.x-O.x-d.p[0],F.p.z-O.z-d.p[2]);if(r<m){m=r;b=d;}});
 if(S.lastArrivalDoor&&s.doors?.includes(S.lastArrivalDoor)&&S.lastArrivalDoor.leaf&&!S.lastArrivalDoor.rev)b=S.lastArrivalDoor;
 if(b){dkMove(b,1);b.want=1;b.wr=5;b.fecha=t;return;}if(S.walk==='ponte'&&!S.visit){CMD.doors.forEach(d=>{const r=Math.hypot(F.p.x-d.c.x,F.p.z-d.c.z);if(d.h&&Math.abs(d.c.y-F.p.y)<1.5&&r<m){m=r;b=d;}});if(b){b.a=b.open;b.h.rotation.y=b.a;b.force=true;b.fecha=t;}}}
/* porta do navio aberta o bastante para passar */
const dkLivre=d=>!d.h||Math.abs(d.a)>.6*Math.abs(d.open);
/* colisão: folha fechada barra o passo pelos dois lados; recuar é sempre permitido */
function dkBarra(x0,z0,x1,z1,y){for(const d of CMD.doors){if(!d.h||Math.abs(d.c.y-y)>1.3||dkLivre(d))continue;const n=d.n,a=(x0-d.c.x)*n[0]+(z0-d.c.z)*n[1],b=(x1-d.c.x)*n[0]+(z1-d.c.z)*n[1],l=Math.abs((x1-d.c.x)*n[1]-(z1-d.c.z)*n[0]);if(l<.5&&Math.abs(a)<1.2&&(a*b<0||Math.abs(b)<.24&&Math.abs(b)<Math.abs(a)))return true;}return false;}
/* a porta do navio que fica diante de uma passagem do convés (a passagem só vale com ela aberta) */
function dkFrente(d){if(d.fd===undefined){let m=1.4;d.fd=null;CMD.doors.forEach(q=>{const r=Math.hypot(q.c.x-d.p[0],q.c.z-d.p[2]);if(q.h&&Math.abs(q.c.y-d.p[1])<1&&r<m){m=r;d.fd=q;}});}return d.fd;}
/* exame: monta todas as salas e confere, porta a porta, se os dois lados descrevem o mesmo objeto. Usado nos testes antes de publicar */
function dkExame(){const M={},E=[];Object.keys(SETS).forEach(id=>{const s=SETS[id];if(s.ship||!s.build||/^(cabines|jantar)$/.test(id))return;buildSet(id);(s.doors||[]).forEach(d=>{if(d.t==='lift'||/^w:/.test(d.t)&&!DOORS[[id,d.t].sort().join('|')])return;const k=[dkSala(id,d.t),dkSala(d.t,id)].sort().join('|'),v=d.rev?'giro':d.leaf?'folha':'vao';(M[k]=M[k]||[]).push({id,v,q:d.dk||null});});});
 Object.keys(WALK).forEach(w=>(WALK[w].doors||[]).forEach(d=>{const k=[d.as||w,d.t].sort().join('|');if(DOORS[k])(M[k]=M[k]||[]).push({id:w,v:d.leaf||d.folha?'folha':'vao',q:d.dk||null});}));
 Object.keys(M).forEach(k=>{const L=M[k],s=[...new Set(L.map(q=>q.id))],v=[...new Set(L.map(q=>q.v))],m=[...new Set(L.filter(q=>q.q).map(q=>q.q.slice(0,-1).join()))],c=[...new Set(L.filter(q=>q.q&&q.q[q.q.length-1]!==2).map(q=>q.id+':'+q.q[q.q.length-1]))];
  if(s.length<2)E.push(k+': só existe de um lado ('+s+')');if(v.length>1)E.push(k+': '+L.map(q=>q.id+' '+q.v).join(', '));if(m.length>1)E.push(k+': fichas diferentes '+m.join(' / '));if(v[0]==='folha'&&!DOORS[k])E.push(k+': fora do cadastro');
  /* a folha abre para dentro de uma das salas, nunca das duas nem de nenhuma */if(c.length===2&&c[0].split(':')[1]===c[1].split(':')[1])E.push(k+': sentido de abertura incoerente '+c.join(', '));});return {ligacoes:Object.keys(M).length,portas:Object.values(M).reduce((a,l)=>a+l.length,0),erros:E,M};}
