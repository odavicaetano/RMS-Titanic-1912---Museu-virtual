/* ================= NAVIO CONTÍNUO =================
   Cada sala continua montada no seu canto do mundo, com luz, mapa de colisão e interações próprias. O que muda é a porta: ela deixa de ser um corte e passa a ser uma costura.
   - ctPar: dadas duas portas que são a mesma (uma de cada lado da parede), calcula a posição exata de uma sala em relação à outra;
   - ctFundo: antes de desenhar a sala, desenha pelo vão a sala vizinha de verdade, com a mesma câmera levada para o lugar equivalente. É a própria malha em tempo real, não imagem;
   - ctPassa: ao cruzar o meio da parede, o visitante passa para a outra sala na mesma posição e no mesmo olhar. Não há escurecimento nem salto, porque o quadro seguinte é igual ao anterior;
   - ctPrepara: monta as salas vizinhas enquanto a pessoa está parada, para a porta abrir com o outro lado pronto;
   - ctGuarda: as salas visitadas há mais tempo saem da memória da placa de vídeo; o estado delas fica.
   As janelas usam o mesmo caminho (m7b_janelas.js): o que se vê por elas é o navio e o mar, desenhados na hora.
   ?semcostura=1 volta ao comportamento antigo (escurecimento), para comparação. */
const COSTURA={on:!/semcostura=1/.test(location.search),TH:.16,P:new Map(),A:[],L:[],pass:0,cam:new T.PerspectiveCamera(),sw:0,prep:0,uso:new Map(),n:{passa:0,quadros:0},max:0,err:null};
const _ct={m:new T.Matrix4(),n:new T.Matrix4(),o:new T.Matrix4(),v:new T.Vector3(),w:new T.Vector4(),q:new T.Vector4(),s:new T.Vector2(),pl:new T.Plane(),c:new T.Matrix4()};
const ctRot=n=>Math.atan2(n[0],n[1]);
/* para onde a porta d da sala id leva: {id, dm}; repete as regras de travel(), sem mexer em nada */
function ctDestino(id,d){let t=d.t;if(!t||t==='lift'||/^w:/.test(t))return null;let dm=Math.max(0,SETS[id].doors.filter(q=>q.t===t).indexOf(d)),de=id;
 if(CBA_CAB[id]&&t==='corredor'&&S.cabB?.id===id)dm=S.cabB.dm;
 if(/^cabines_/.test(id)&&/^(corr|esc3)/.test(t)&&S.cabFrom&&classNumber(null,null,S.cabFrom)===+id.slice(-1)){t=S.cabFrom;dm=S.cabDm||0;}
 t=classRoom(t,null,id);if(!SETS[t]||SETS[t].ship)return null;return{id:t,dm,de};}
/* a porta correspondente do outro lado */
function ctOutra(o){const s=SETS[o.id];if(!s.doors)return null;let L=s.doors.filter(q=>q.t===o.de);if(!L.length)L=/^cabines_/.test(o.id)?s.doors:s.doors.filter(q=>q.t===classBase(o.de));return L[o.dm]||L[0]||null;}
/* vão: largura e altura; sem folha, vem do fundo escuro que a sala põe atrás da passagem. null = parede inteira, não há por onde ver */
function ctVao(s,d){if(d.ctv!==undefined)return d.ctv;if(d.pp)return d.ctv={w:d.pp.w,h:d.pp.h,t:ctEscuro(s,d,1.9)};const L=ctEscuro(s,d,1.6);if(!L.length)return d.ctv=null;const b=new T.Box3(),c=new T.Box3(),iv=_ct.m.copy(s.g.matrixWorld).invert();L.forEach(o=>{o.geometry.computeBoundingBox();b.union(c.copy(o.geometry.boundingBox).applyMatrix4(_ct.n.multiplyMatrices(iv,o.matrixWorld)));});
 const lat=Math.abs(d.n[0])>Math.abs(d.n[1])?[b.min.z-d.p[2],b.max.z-d.p[2]]:[b.min.x-d.p[0],b.max.x-d.p[0]],w=2*Math.min(-lat[0],lat[1]),h=b.max.y-d.p[1];return d.ctv=w>.5&&h>1.7?{w:Math.min(3.2,w),h:Math.min(3.4,h),t:L}:null;}
function ctEscuro(s,d,r){const L=[];s.g.updateMatrixWorld(true);s.g.traverse(o=>{if(!o.isMesh||!o.userData.penumbra)return;if(!o.geometry.boundingSphere)o.geometry.computeBoundingSphere();const c=_ct.v.copy(o.geometry.boundingSphere.center).applyMatrix4(o.matrixWorld).sub(s.O),x=c.x-d.p[0],z=c.z-d.p[2],a=x*d.n[0]+z*d.n[1],l=Math.abs(x*d.n[1]-z*d.n[0]);if(l<.45&&a>-r&&a<.35&&Math.abs(c.y-d.p[1]-1.1)<1)L.push(o);});return L;}
/* costura entre a porta d da sala id e a sua gêmea: M leva a sala vizinha para as medidas desta; th é o giro */
function ctPar(id,d,monta){const o=ctDestino(id,d);if(!o)return null;const k=o.id+'/'+o.dm,c=d.ctp;if(c&&c.k===k)return c;const B=SETS[o.id];if(!B.g){if(!monta)return{k,o,falta:1};buildSet(o.id);B.g.visible=false;}
 const b=ctOutra(o),r={k,o,id:o.id,b,ok:false};d.ctp=r;const va=ctVao(SETS[id],d),vb=b&&ctVao(B,b);if(!b||!va||!vb||d.rev!==b.rev&&(d.rev||b.rev)&&false)return r;
 r.th=ctRot([-d.n[0],-d.n[1]])-ctRot(b.n);const e=d.el?0:COSTURA.TH;r.M=new T.Matrix4().makeRotationY(r.th);const p=new T.Vector3(...b.p).applyMatrix4(r.M);r.M.setPosition(d.p[0]-d.n[0]*e-p.x,d.p[1]-p.y,d.p[2]-d.n[1]*e-p.z);r.Mi=r.M.clone().invert();r.w=Math.min(va.w,vb.w);r.h=Math.min(va.h,vb.h);r.ta=va.t;r.tb=vb.t;r.ok=true;return r;}
/* a passagem está franqueada: porta com folha, só aberta; vão livre, sempre */
const ctAberta=d=>!d.leaf||d.rev||d.a>.004;
function ctUsa(d){if(!COSTURA.on||!S.visit||!S.fp)return null;if(/^w:ponte:/.test(d.t||''))return NAV.d&&ctDeck(S.visit,d)||null;const c=d.ctp;return c&&c.ok&&!d.rev&&SETS[c.id].g&&(!d.el||elAberta(d.el.L,d.el.k))?c:null;}
/* ---- retângulo da tela ocupado por um contorno (pontos da sala); null = fora da vista ---- */
function ctTela(P,O){const vp=_ct.n.multiplyMatrices(cam.projectionMatrix,cam.matrixWorldInverse),r=[1e9,1e9,-1e9,-1e9],E=.03,Q=P.map(p=>new T.Vector4(p[0]+O.x,p[1]+O.y,p[2]+O.z,1).applyMatrix4(vp)),pon=(x,y,w)=>{x/=w;y/=w;r[0]=Math.min(r[0],x);r[1]=Math.min(r[1],y);r[2]=Math.max(r[2],x);r[3]=Math.max(r[3],y);};
 Q.forEach((a,i)=>{if(a.w>=E)pon(a.x,a.y,a.w);/* ponto atrás da câmera: vale onde a aresta cruza o plano dela */for(let j=i+1;j<Q.length;j++){const b=Q[j];if((a.w<E)===(b.w<E))continue;const t=(E-a.w)/(b.w-a.w);pon(a.x+(b.x-a.x)*t,a.y+(b.y-a.y)*t,E);}});if(r[0]>r[2])return null;
 r[0]=Math.max(-1,r[0]);r[1]=Math.max(-1,r[1]);r[2]=Math.min(1,r[2]);r[3]=Math.min(1,r[3]);return r[2]-r[0]<.002||r[3]-r[1]<.002?null:r;}
/* ---- uma vista: desenha a cena já preparada, vista de X·câmera, só no retângulo r da tela e só além do plano pl (mundo de destino) ---- */
function ctVista(X,r,pl){const c=COSTURA.cam,sz=R.getSize(_ct.s),pr=R.getPixelRatio(),W=Math.round(sz.x*pr),H=Math.round(sz.y*pr);
 /* retângulo em pixels inteiros, e a projeção recortada exatamente nele: a placa só processa o que o vão mostra */
 const x0=Math.max(0,Math.floor((r[0]+1)/2*W)-1),x1=Math.min(W,Math.ceil((r[2]+1)/2*W)+1),y0=Math.max(0,Math.floor((r[1]+1)/2*H)-1),y1=Math.min(H,Math.ceil((r[3]+1)/2*H)+1);if(x1-x0<2||y1-y0<2)return false;
 c.matrixAutoUpdate=false;c.matrix.multiplyMatrices(X,cam.matrixWorld);c.matrix.decompose(c.position,c.quaternion,c.scale);c.matrixWorld.copy(c.matrix);c.matrixWorldInverse.copy(c.matrix).invert();c.near=cam.near;c.far=cam.far;c.fov=cam.fov;c.aspect=cam.aspect;c.layers.mask=cam.layers.mask;
 const a=x0/W*2-1,b=x1/W*2-1,e=y0/H*2-1,f=y1/H*2-1,K=_ct.c.set(2/(b-a),0,0,-(a+b)/(b-a),0,2/(f-e),0,-(e+f)/(f-e),0,0,1,0,0,0,0,1),P=c.projectionMatrix.multiplyMatrices(K,cam.projectionMatrix);
 if(pl){/* plano próximo inclinado, rente à parede: nada do que está do lado de cá aparece */const q=_ct.pl.copy(pl).applyMatrix4(c.matrixWorldInverse),v=_ct.w.set(q.normal.x,q.normal.y,q.normal.z,q.constant);if(v.w<-.02){const I=_ct.o.copy(P).invert(),Q=_ct.q.set(Math.sign(v.x),Math.sign(v.y),1,1).applyMatrix4(I),k=2/v.dot(Q),E=P.elements;if(isFinite(k)&&k>0){E[2]=v.x*k-E[3];E[6]=v.y*k-E[7];E[10]=v.z*k-E[11];E[14]=v.w*k-E[15];}}}
 c.projectionMatrixInverse.copy(P).invert();R.setViewport(x0/pr,y0/pr,(x1-x0)/pr,(y1-y0)/pr);R.setScissor(x0/pr,y0/pr,(x1-x0)/pr,(y1-y0)/pr);R.setScissorTest(true);
 COSTURA.pass=1;try{R.render(scene,c);}finally{COSTURA.pass=0;}R.clearDepth();return true;}
/* luz geral de uma sala, pela mesma conta de lightApply */
function ctLuz(id){const nf=S.nf||0,dia=LZ_DIA.test(id)?1-nf:0;hemi.groundColor.setHex(0x4a3420);hemi.intensity=(id==='escadaria'?.27:/^(cabines_3|jantar_3|geral3|fumar3|aberto3|travE|travF)$/.test(id)?.35:.25)*(1-.2*nf)+.07*dia;hemi.color.copy(cHemI).lerp(cHemD,dia*.6);sun.intensity=.035+.055*dia;fillL.intensity=.03+.03*dia;RMB.b[3]=1;}
const ctLim=s=>{if(!s.ctR){const a=RMB.a.slice(),b=RMB.b.slice();rmSet(s);s.ctR=[RMB.a.slice(),RMB.b.slice()];RMB.a.set(a);RMB.b.set(b);}return s.ctR;};
function ctEstado(){return{h:hemi.intensity,hc:hemi.color.clone(),hg:hemi.groundColor.clone(),s:sun.intensity,f:fillL.intensity,a:RMB.a.slice(),b:RMB.b.slice()};}
function ctVolta(e){hemi.intensity=e.h;hemi.color.copy(e.hc);hemi.groundColor.copy(e.hg);sun.intensity=e.s;fillL.intensity=e.f;RMB.a.set(e.a);RMB.b.set(e.b);}
/* a sala vizinha, pelo vão da porta d */
function ctSala(c,d,r,O){const B=SETS[c.id],A=SETS[S.visit],b=c.b,X=new T.Matrix4().makeTranslation(B.O.x,B.O.y,B.O.z).multiply(c.Mi).multiply(_ct.m.makeTranslation(-O.x,-O.y,-O.z)),fo=[];
 const off=o=>{if(o&&o.visible){o.visible=false;fo.push(o);}};c.tb.forEach(off);if(b.leaf&&!b.rev){off(b.leaf);off(b.leaf.userData.par);}const L=ctLim(B);
 if(JN.g.has(c.id))jnTroca(c.id,false);A.g.visible=false;B.g.visible=true;RMB.a.set(L[0]);RMB.b.set(L[1]);ctLuz(c.id);const fo_=b.el?-.012:COSTURA.TH+.004,n=new T.Vector3(b.n[0],0,b.n[1]),pl=new T.Plane().setFromNormalAndCoplanarPoint(n,_ct.v.set(B.O.x+b.p[0]-b.n[0]*fo_,0,B.O.z+b.p[2]-b.n[1]*fo_));luzFix.cam=COSTURA.cam;
 try{return ctVista(X,r,pl);}finally{luzFix.cam=null;B.g.visible=false;A.g.visible=true;fo.forEach(o=>o.visible=true);}}
/* tudo o que aparece por trás das aberturas da sala atual. Devolve true se a imagem já foi começada (a sala entra por cima, sem limpar a tela) */
function ctFundo(){COSTURA.A.forEach(o=>o.visible=true);for(const f of ELV.F)f.visible=false;COSTURA.A.length=0;COSTURA.L.length=0;if(!COSTURA.on||!S.visit||!S.fp||S.bp||COSTURA.off){if(S.visit&&JN.g.has(S.visit))jnTroca(S.visit,false);return false;}const id=S.visit,s=SETS[id];if(!s||!s.g||!s.doors)return false;const O=s.O,poco=!!EL_ST[id];cam.updateMatrixWorld(true);
 const L=COSTURA.L;for(const d of s.doors){const vig=d.dk&&(d.dk[0]==='vigia'||d.dk[0]==='cafe');if(d.rev||!ctAberta(d)&&!vig)continue;const x=cam.position.x-O.x-d.p[0],z=cam.position.z-O.z-d.p[2],a=x*d.n[0]+z*d.n[1],D=Math.hypot(x,z);if(d.el&&poco&&Math.abs(z)>1.3)continue;if(a<-.1||D>(d.el?SHD.mob?9:20:d.leaf?ctAberta(d)?16:SHD.mob?3:7:SHD.mob?12:40)||Math.abs(cam.position.y-O.y-d.p[1]-1.6)>3)continue;const c=ctPar(id,d,false);if(!c||c.falta||!c.ok)continue;
  const t=[-d.n[1],d.n[0]],P=[];for(const u of [-.5,.5])for(const h of [-.02,c.h+.04])for(const e of d.el?[0]:[0,COSTURA.TH])P.push([d.p[0]+t[0]*u*(c.w+.05)-d.n[0]*e,d.p[1]+h,d.p[2]+t[1]*u*(c.w+.05)-d.n[1]*e]);const r=a<.3&&D<.9?[-1,-1,1,1]:ctTela(P,O);if(r)L.push({d,c,r,D:D+(d.el?.6*Math.abs(cam.position.y-O.y-d.p[1]-1.6):0)});}
 const J=jnVistas(id),N=cvSai(id,O),H=escSala(O);if(!L.length&&!J.length&&!N.length&&!H)return false;
 L.sort((a,b)=>a.D-b.D);L.length=Math.min(L.length,COSTURA.max||(SHD.mob?poco?2:1:4));const e=ctEstado(),ac=R.autoClear;R.autoClear=false;R.setRenderTarget(null);R.setScissorTest(false);R.clear();
 try{if(H)escNavio(H.P,H.r);J.forEach(j=>jnDesenha(j,O));N.sort((a,b)=>b.D-a.D).slice(-2).forEach(j=>{if(cvDesenhaFora(j,O))j.c.t.forEach(o=>{if(o.visible){o.visible=false;COSTURA.A.push(o);}});});/* do mais longe para o mais perto: o vizinho de perto manda no pedaço em que os vãos se sobrepõem na tela */ctVolta(e);for(let i=L.length-1;i>=0;i--){const q=L[i];if(ctSala(q.c,q.d,q.r,O)){q.c.ta.forEach(o=>{if(o.visible){o.visible=false;COSTURA.A.push(o);}});if(q.d.el&&q.d.el.f)q.d.el.f.visible=true;}ctVolta(e);}}
 catch(x){COSTURA.err=x;console.warn('vista pelo vão',x);COSTURA.off=1;}
 finally{ctVolta(e);const sz=R.getSize(_ct.s);R.setViewport(0,0,sz.x,sz.y);R.setScissorTest(false);R.autoClear=ac;COSTURA.n.quadros++;}
 return !COSTURA.off;}
/* ---- pisar no vão: a soleira é piso enquanto a passagem está franqueada ---- */
function ctPiso(x,z,y){if(!COSTURA.on||!S.visit||!S.fp)return null;const s=SETS[S.visit],O=s.O;for(const d of s.doors||[]){const c=ctUsa(d);if(!c||d.leaf&&d.a<=.72)continue;const X=x-O.x-d.p[0],Z=z-O.z-d.p[2],a=X*d.n[0]+Z*d.n[1],l=Math.abs(X*d.n[1]-Z*d.n[0]);if(a>.95||a<(c.nav?-1.3:-.3)||l>c.w/2-.2||Math.abs(y-O.y-d.p[1])>.6)continue;return O.y+d.p[1];}return null;}
/* cruzou o meio da parede: a mesma posição, agora contada a partir da outra sala */
function ctPassa(d){const c=ctUsa(d);if(c&&c.nav)return cvPassaFora(d);if(!c||d.leaf&&d.a<=.6)return false;const A=SETS[S.visit],O=A.O,X=F.p.x-O.x-d.p[0],Z=F.p.z-O.z-d.p[2],a=X*d.n[0]+Z*d.n[1],l=Math.abs(X*d.n[1]-Z*d.n[0]);if(a>-COSTURA.TH/2||a<-.6||l>c.w/2||Math.abs(F.p.y-O.y-d.p[1])>1)return false;
 const id=S.visit,B=SETS[c.id],b=c.b,p=new T.Vector3(F.p.x-O.x,F.p.y-O.y,F.p.z-O.z).applyMatrix4(c.Mi),yaw=F.yaw-c.th,pt=F.pitch,ys=F.ys===undefined?0:F.ys-F.p.y,fov=F.fov,eye=[NEY.x,NEY.z],t=c.o.id,k={...keys};
 /* o que travel() anota antes de trocar */if(id==='corredor'&&CBA_CAB[t]){const L=A.doors.filter(q=>q.t===t);S.cabB={id:t,dm:L.indexOf(d),x:d.p[0],z:d.p[2]+CBA_CAB[t].q*2.1};MAPA_POS[t]=[S.cabB.x,DY.B,1];if(typeof PLT!=='undefined')PLT.tr.delete(t);}else if(CBA_CAB[id]&&t==='corredor')S.cabB=null;
 if(/^cabines/.test(t)){S.cabFrom=/^(corr|esc3[FP]$)/.test(id)?id:null;S.cabDm=Math.max(0,A.doors.filter(q=>q.t===d.t).indexOf(d));}
 const la=d.a,lw=d.leaf&&d.leaf.userData.sv;COSTURA.sw=1;S.swap=1;const cb=S.cabB;try{visit(t);S.cabB=cb;}finally{COSTURA.sw=0;S.swap=0;}
 S.fp=true;F.p.set(B.O.x+p.x,B.O.y+p.y,B.O.z+p.z);F.ys=F.p.y+ys;F.yaw=yaw;F.pitch=pt;F.fov=fov;F.fovT=fpFov('in');NEY.x=eye[0]*Math.cos(c.th)-eye[1]*Math.sin(c.th);NEY.z=eye[0]*Math.sin(c.th)+eye[1]*Math.cos(c.th);Object.assign(keys,k);S.lastArrivalDoor=b;pLock=false;
 if(b.leaf&&!b.rev){dkMove(b,Math.max(la||0,.75));b.want=1;b.wr=1.9;b.fecha=0;b.tg0=1;}PZ.L.length=0;pzParou();COSTURA.n.passa++;ctPar(t,b,true);/* a porta de cá aponta para a de onde se veio, mesmo quando há várias iguais */if(b.ctp&&b.ctp.ok)b.ctp=Object.assign(b.ctp,{});COSTURA.uso.set(id,performance.now());return true;}
/* ---- preparo das vizinhas: uma por vez, com a pessoa parada ou já perto da porta ---- */
function ctPrepara(now){if(!S.visit){cvPrepara(now);return;}if(!COSTURA.on||!S.visit||!S.fp||now<COSTURA.prep||document.hidden)return;COSTURA.prep=now+350;const id=S.visit,s=SETS[id];if(!s||!s.g||!s.doors)return;if(COSTURA.id!==id){COSTURA.id=id;COSTURA.t0=now;COSTURA.prep=now+700;return;}const and=keys.w||keys.a||keys.s||keys.d;/* sala com porta para o convés: a malha de caminhada já fica carregada */if(!NAV.d&&!NAV.ld&&s.doors.some(d=>/^w:ponte:/.test(d.t)))navLoad();let m=null,md=1e9;
 for(const d of s.doors){if(d.rev)continue;const o=ctDestino(id,d);if(!o)continue;const r=Math.hypot(F.p.x-s.O.x-d.p[0],F.p.z-s.O.z-d.p[2])+3*Math.abs(F.p.y-s.O.y-d.p[1]);const B=SETS[o.id];if(B.g&&d.ctp&&d.ctp.k===o.id+'/'+o.dm&&B.ctq)continue;const q=d.el?Math.min(r,2):r;if(q<md){md=q;m=d;}}
 if(!m||md>(SHD.mob?7:40)||and&&md>2.2)return;const c=ctPar(id,m,true);const B=SETS[ctDestino(id,m).id];if(!B.ctq){B.ctq=1;if(c&&c.ok)ctAquece(B);}COSTURA.uso.set(ctDestino(id,m).id,now);ctGuarda(now);}
/* primeiro desenho da vizinha num quadro minúsculo: os materiais já ficam prontos na placa */
function ctAquece(B){const rt=COSTURA.rt||(COSTURA.rt=new T.WebGLRenderTarget(48,48)),A=SETS[S.visit],fc=[],e=ctEstado();rt.texture.encoding=R.outputEncoding;try{A.g.visible=false;B.g.visible=true;B.g.traverse(o=>{if(o.isMesh&&o.frustumCulled){o.frustumCulled=false;fc.push(o);}});const c=COSTURA.cam;c.matrixAutoUpdate=true;c.fov=60;c.aspect=1;c.near=.1;c.far=200;c.updateProjectionMatrix();c.position.set(B.O.x+B.spawn[0],B.O.y+(B.spawn[1]||0)+1.6,B.O.z+B.spawn[2]);c.rotation.set(0,0,0);c.updateMatrixWorld(true);R.setRenderTarget(rt);COSTURA.pass=1;R.render(scene,c);}catch(x){}finally{COSTURA.pass=0;R.setRenderTarget(null);fc.forEach(o=>o.frustumCulled=true);B.g.visible=false;A.g.visible=true;ctVolta(e);}}
/* memória da placa: ficam as salas recentes; das outras saem só as cópias enviadas à placa, que voltam sozinhas se a pessoa voltar */
function ctGuarda(now){const mx=SHD.mob?7:16;const L=Object.keys(SETS).filter(k=>SETS[k].g&&k!==S.visit&&k!=='escadaria'&&!SETS[k].ctf);if(L.length<=mx)return;L.sort((a,b)=>(COSTURA.uso.get(a)||0)-(COSTURA.uso.get(b)||0));const viz=new Set((SETS[S.visit].doors||[]).map(d=>d.ctp&&d.ctp.id));for(const k of L.slice(0,L.length-mx)){if(viz.has(k))continue;const s=SETS[k];s.g.traverse(o=>{if(o.isMesh)o.geometry.dispose();});s.ctf=1;s.ctq=0;}}
