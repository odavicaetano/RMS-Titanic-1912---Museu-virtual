
/* ===== MÓDULO 3c - caminhada nos conveses do navio (malha de navegação gerada do modelo) =====
   assets/models/conves_nav.js (tools/gerar-navegacao.mjs): grade de 25 cm em coordenadas locais do navio; em cada coluna, os pisos
   com pé-direito livre e, em cada piso, as ligações com os vizinhos (degrau até 47 cm, sem parede, balaústre ou bote no caminho).
   Carregada só quando o visitante começa a caminhar. Os pisos retangulares da ponte (WALK.ponte.surf) continuam valendo. */
const NAV={d:null,ld:false,cbs:[],blk:[]};/* blk: volumes montados sobre o convés depois da grade [x0,x1,z0,z1,piso] */
/* ponta de ré: a grade deixava atravessar as duas escadas de ferro (convés A) e a balaustrada do convés dos Botes, em x -70,75 */
NAV.blk.push([-71.3,-70.7,6.6,7.3,25.77],[-71.3,-70.7,-7.3,-6.6,25.77],[-70.9,-70.6,-9.6,9.6,28.69]);
function navLoad(cb){if(NAV.d){cb&&cb();return;}if(cb)NAV.cbs.push(cb);if(NAV.ld)return;NAV.ld=true;
 const fail=()=>{NAV.ld=false;NAV.cbs.splice(0).forEach(f=>f());};
 const fin=()=>{const r=window.CONVES_NAV;if(!r){fail();return;}const b=s=>{const t=atob(s),u=new Uint8Array(t.length);for(let i=0;i<t.length;i++)u[i]=t.charCodeAt(i);return u;};
  const cnt=b(r.cnt),yb=b(r.y),off=new Uint32Array(cnt.length+1);for(let i=0;i<cnt.length;i++)off[i+1]=off[i]+cnt[i];
  NAV.d={x0:r.x0,z0:r.z0,h:r.h,nx:r.nx,nz:r.nz,off,y:new Int16Array(yb.buffer,0,yb.length/2),e:b(r.e)};/* as células dentro dos volumes de NAV.blk saem do piso caminhável */NAV.blk.forEach(([bx0,bx1,bz0,bz1,by])=>{const D=NAV.d,I=v=>Math.floor((v-D.x0)/D.h),J=v=>Math.floor((v-D.z0)/D.h);for(let i=I(bx0);i<=I(bx1);i++)for(let j=J(bz0);j<=J(bz1);j++)for(const [di,dj,k] of [[0,0,15],[-1,0,1],[1,0,2],[0,-1,4],[0,1,8]]){const c=(i+di)*D.nz+j+dj;for(let n=D.off[c];n<D.off[c+1];n++)if(Math.abs(D.y[n]/100-by)<.6)D.e[n]&=~k;}});delete window.CONVES_NAV;NAV.cbs.splice(0).forEach(f=>f());};
 if(window.CONVES_NAV){fin();return;}const s=document.createElement('script');s.src='assets/models/conves_nav.js';s.onload=fin;s.onerror=fail;document.head.appendChild(s);}
const NAV_STEP=.47;
/* folga dos olhos: ao ar livre, afasta só a câmera (não os pés) de anteparas e bordas, para a vista nunca entrar na chapa.
   Entre duas paredes próximas os dois empurrões se compensam e a câmera fica no meio */
const NEY={x:0,z:0,w:null,r:.42};
function navEye(dt){const d=NAV.d;let tx=0,tz=0;if(d&&S.walk==='ponte'&&!S.visit&&!S.gavea&&!S.lad&&!S.sit){const x=F.p.x,z=F.p.z,y=F.p.y,c=navCell(x,z),n=c<0?-1:navLayer(c,y,.6),L=WALK.ponte.surf;
  if(n>=0){const fx=((x-d.x0)/d.h)%1*d.h,fz=((z-d.z0)/d.h)%1*d.h,free=(i,j)=>{let m=n,k=c,yy=y,f=i?(i>0?d.h-fx:fx):(j>0?d.h-fz:fz);for(let q=0;q<2&&f<NEY.r;q++){const a=navAdj(m,k,i,j);if(a<0)return surfY(L,Z0,x+i*(f+.12),z+j*(f+.12),yy)!==null?NEY.r:f;m=a;k+=i*d.nz+j;yy=d.y[a]/100;f+=d.h;}return Math.min(NEY.r,f);};
   const a=free(1,0),b=free(-1,0),e=free(0,1),g=free(0,-1);tx=a-b;tz=e-g;}}
 if(NEY.w!==S.walk||F.ys===undefined){NEY.x=tx;NEY.z=tz;NEY.w=S.walk;}else{const k=Math.min(1,dt*9);NEY.x+=(tx-NEY.x)*k;NEY.z+=(tz-NEY.z)*k;}return NEY;}
function navCell(x,z){const d=NAV.d,i=Math.floor((x-d.x0)/d.h),j=Math.floor((z-d.z0)/d.h);return i<0||j<0||i>=d.nx||j>=d.nz?-1:i*d.nz+j;}
/* piso da coluna c mais próximo da altura y (dentro de tol); devolve o índice da camada ou -1 */
function navLayer(c,y,tol){const d=NAV.d;if(c<0)return -1;let b=-1,bd=tol;for(let n=d.off[c];n<d.off[c+1];n++){const q=Math.abs(d.y[n]/100-y);if(q<=bd){bd=q;b=n;}}return b;}
/* passo para uma coluna vizinha (di,dj ∈ {-1,0,1}, só um eixo): exige a ligação gravada */
function navAdj(n,c,di,dj){const d=NAV.d,bit=di>0?1:di<0?2:dj>0?4:8;if(!(d.e[n]&bit))return -1;return navLayer(c+di*d.nz+dj,d.y[n]/100,NAV_STEP);}
/* altura do piso em (x1,z1) partindo de (x0,z0,y) ou null se o caminho estiver bloqueado */
function navMove(x0,z0,y,x1,z1){const d=NAV.d;if(!d)return null;
 const step=kelvinStep(x0,z0,y,x1,z1);if(step!==undefined)return step;if(typeof fnvBlk==='function'&&fnvBlk(x0,z0,x1,z1,y)||dkBarra(x0,z0,x1,z1,y))return null;const gd=typeof gdxPasso==='function'?gdxPasso(x0,z0,y,x1,z1):undefined;if(gd!==undefined)return gd;
 const c0=navCell(x0,z0),n0=navLayer(c0,y,.6);if(n0<0)return null;const c1=navCell(x1,z1);if(c1<0)return null;if(c1===c0)return d.y[n0]/100;
 const di=Math.floor((x1-d.x0)/d.h)-Math.floor((x0-d.x0)/d.h),dj=Math.floor((z1-d.z0)/d.h)-Math.floor((z0-d.z0)/d.h);if(Math.abs(di)>1||Math.abs(dj)>1)return null;
 if(!di||!dj){const n=navAdj(n0,c0,di,dj);return n<0?null:d.y[n]/100;}
 /* diagonal: passa por uma das duas colunas laterais */
 for(const [a,b] of [[di,0],[0,dj]]){const m=navAdj(n0,c0,a,b);if(m<0)continue;const n=navAdj(m,c0+a*d.nz+b,b?di:0,a?dj:0);if(n>=0)return d.y[n]/100;}return null;}
/* coluna livre em volta (3×3 com todas as ligações), para não pôr marcas encostadas em obstáculos */
function navOpen(c,y){const d=NAV.d;for(let a=-1;a<=1;a++)for(let b=-1;b<=1;b++){const n=navLayer(c+a*d.nz+b,y,.3);if(n<0||d.e[n]!==15)return false;}return true;}
/* ponto de piso mais próximo de (x,y,z) num raio de r metros (para pontos de partida e acessos) */
function navNear(x,y,z,r){const d=NAV.d;if(!d)return null;let best=null,bd=1e9;const R=Math.ceil((r||3)/d.h),ci=Math.floor((x-d.x0)/d.h),cj=Math.floor((z-d.z0)/d.h);
 for(let i=ci-R;i<=ci+R;i++)for(let j=cj-R;j<=cj+R;j++){if(i<0||j<0||i>=d.nx||j>=d.nz)continue;const c=i*d.nz+j;for(let n=d.off[c];n<d.off[c+1];n++){if(d.e[n]!==15||!navOpen(c,d.y[n]/100))continue;const px=d.x0+(i+.5)*d.h,pz=d.z0+(j+.5)*d.h,py=d.y[n]/100;if(Math.abs(py-y)>1.2)continue;const q=Math.hypot(px-x,pz-z)+Math.abs(py-y)*3;if(q<bd){bd=q;best=[px,py,pz];}}}return best;}
/* pontos de partida no convés (aproximados; ajustados ao piso real ao carregar) */
const NAV_SPOTS={ponte:null,bussolaPadrao:[[3.25,29.85,0],-PI/2],botes:[[48,29,12.4],-PI/2],cadeiras:[[7.4,29,11.3],PI/2-.32],proa:[[112,25.5,2.5],-PI/2],pontaProa:[[131.7,25.7,1.55],-1.0],escVante:[[77.75,24,9.6],PI/2],popa:[[-112,24.5,3],PI/2],escAre:[[-73.1,25.78,6.9],-PI/2],passeioA:[[30,26,11],-PI/2],passeioB:[[30,23.3,11],-PI/2],passeioC:[[-70,20.3,12],PI/2],passeioAre:[[-47,23,11],PI/2]};
/* regiões, só para o letreiro do canto (ordem importa) */
/* ambientes internos da casa dos oficiais e do ginásio (pisos retangulares de WALK.ponte), para o letreiro indicar o ambiente de chegada */
const NAV_ROOMS=[[18.4,30.6,2.9,8.4,'Ginásio'],[41.6,50,-3.4,-.4,'Estação Marconi'],[41.4,64.4,-5.35,-3.4,'Corredor dos oficiais'],[64.45,68.75,-6.7,-3.6,'Sala de cartas'],[64.45,68.75,3.6,6.7,'Sala de navegação'],[56.7,64.4,2.95,6.6,'Aposentos do comandante'],[65.65,68.04,.55,3.05,'Camarote do prático'],[68.04,71.35,-3.25,3.25,'Casa do leme']];
function navZone(x,y,z){{const t=typeof tetZona==='function'?tetZona(x,y,z):null;if(t)return t;}if(kelvinPlatform(x,y))return 'Plataforma da bússola';if(z!==undefined&&typeof gdxDentro==='function'&&gdxDentro(x,y,z))return 'Base do guindaste';if(y>27.4&&z!==undefined)for(const r of NAV_ROOMS)if(x>r[0]&&x<r[1]&&z>r[2]&&z<r[3])return r[4];if(y>27.4)return x>67.8?'Ponte de comando':'Convés dos Botes';if(x>129)return 'Ponta da proa';if(y>25.2&&x>-73&&x<78)return 'Convés A · passeio';if(x>-79.5&&x<-56&&y<21)return 'Convés C · passeio de ré da 2ª classe';if(x>66)return 'Proa · castelo e poço de vante';if(x<-59.5&&y>20.3)return 'Popa · poço de ré e tombadilho';return 'Convés B · passeio';}
/* Sem acessos artificiais: o convés dos Botes, a ponte e a proa se ligam pelas escadas do próprio modelo (os vãos de uma coluna
   da geometria são fechados no gerador). As de vante, uma de cada lado, vão dos Botes ao convés B com
   patamar no passeio do A, como descreve o relatório britânico de 1912. A popa e o passeio do convés B, cujas ligações externas não pude comprovar
   nas plantas, ficam acessíveis só pelos pontos de partida do menu Explorar, sem marcas nem teletransporte no convés. */
const NAV_LINKS=[];
let navG=null,navLock=true;
function navMarkers(){if(navG||!NAV.d)return;navG=G();navG.visible=false;
 const rm=new T.MeshBasicMaterial({color:0x7fd0ff,transparent:true,opacity:.75,depthWrite:false,side:DS}),rg=new T.RingGeometry(.42,.55,40);
 const lab=t=>{const c=document.createElement('canvas');c.width=512;c.height=128;const x=c.getContext('2d');x.fillStyle='rgba(10,17,32,.82)';x.fillRect(0,0,512,128);x.strokeStyle='#7fd0ff';x.lineWidth=4;x.strokeRect(2,2,508,124);x.fillStyle='#e8f4ff';x.font='600 40px Barlow, sans-serif';x.textAlign='center';x.fillText(window.TitanicI18n?.tr(t)||t,256,58,480);x.fillStyle='#9fc3d6';x.font='28px Barlow, sans-serif';x.fillText(window.TitanicI18n?.tr('acesso do museu (não histórico)')||'acesso do museu (não histórico)',256,100,480);
  const s=new T.Sprite(new T.SpriteMaterial({map:new T.CanvasTexture(c),depthTest:true,transparent:true}));s.scale.set(1.6,.4,1);return s;};
 NAV.pts=[];NAV_LINKS.forEach((L,i)=>{['a','b'].forEach(k=>{const p=navNear(L[k][0][0],L[k][0][1],L[k][0][2],4);if(!p)return;L[k+'p']=p;const r=new T.Mesh(rg,rm);r.rotation.x=-PI/2;r.position.set(p[0],p[1]+.03,p[2]);r.userData.noPick=true;navG.add(r);
  const s=lab(k==='a'?L.la:L.lb);s.position.set(p[0],p[1]+1.9,p[2]);navG.add(s);NAV.pts.push({p,L,k});});});
 root.add(navG);}
/* chegou a uma marca de acesso: atravessa com o esmaecimento já usado nas portas */
function navLinks(){if(!NAV.pts)return;let near=false;for(const q of NAV.pts){const r=Math.hypot(F.p.x-q.p[0],F.p.z-q.p[2]);if(Math.abs(F.p.y-q.p[1])>1)continue;if(r<1.4)near=true;
  if(r<.5&&!navLock){const o=q.k==='a'?'b':'a',to=q.L[o+'p'],yaw=q.L[o][1];if(!to)return;navLock=true;fadeDo(()=>{F.p.set(to[0],to[1],to[2]);F.yaw=yaw;F.ys=undefined;applyLook();});return;}}
 if(!near)navLock=false;}
function navSpawn(k){const s=NAV_SPOTS[k];if(!s||!NAV.d)return;const p=navNear(s[0][0],s[0][1],s[0][2],4);if(!p)return;F.p.set(p[0],p[1],p[2]);F.yaw=s[1];F.pitch=0;F.ys=undefined;navLock=true;
 if(k==='bussolaPadrao'){F.pitch=.38;F.followLadder=true;}}
