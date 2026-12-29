/* ================= REMOS DOS BOTES =================
   Documentado: remos de 13 a 16 pés, pá de cerca de 2,9 x 0,42 pés (Bob Read, artigos dos botes de 30 e de 25 pés); jogo e meio de toletes ou forquetas presos ao bote (regras da Board of
   Trade lidas no inquérito britânico). Quantos remaram: bote 1, quatro remos, dois de cada lado (Hendrickson, 5023; Symons, 11950-11951); bote 8, quatro homens aos remos, dois de cada lado
   (Crawford, 17949); bote 13, seis remos (Ray, inquérito americano); com gente bastante caberiam uns cinco por bordo (Lightoller). Desmontável C: três foguistas e um camareiro.
   Reconstrução: quantidade nos outros botes (quatro ou seis), banco usado por cada remo, ritmo, amplitude da remada e desenho da forqueta. */
const REM={N:{1:4,2:4,3:6,4:4,5:6,6:4,7:4,8:4,9:6,10:6,11:6,12:4,13:6,14:6,15:6,16:4,C:4,D:4},a:1.12,b:3.6,pa:3.2,T0:14.4,on:false};
/* quais bancos levam remador, de ré para vante */
const remBancos=n=>n===6?[1,2,3]:[1,2];
/* remo em volta da forqueta (origem), pá para +x, largura da pá em y */
function remGeo(){if(REM.g0)return REM.g0;const S=[[-1.12,.002,.002],[-1.12,.018,.018],[-.86,.0195,.0195],[-.82,.029,.029],[.5,.029,.029],[1.6,.0265,.0265],[2.5,.022,.022],[2.70,.027,.019],[2.84,.046,.014],[3.02,.0605,.011],[3.40,.0645,.008],[3.565,.063,.006],[3.60,.050,.005],[3.60,.002,.002]],n=10;
 return REM.g0=popFora(popGrade(S.map(q=>{const l=[];for(let j=0;j<n;j++){const a=j/n*2*PI;l.push([q[0],q[1]*Math.cos(a),q[2]*Math.sin(a)]);}return l;}),true));}
function remPoe(M,x,y,z,q){const A=new T.Matrix4().makeRotationX(PI/2);if(q<0)A.premultiply(new T.Matrix4().makeRotationY(PI));A.premultiply(new T.Matrix4().makeTranslation(x-q*1.24,y,z));M.g(remGeo().clone().applyMatrix4(A),BOT.C.re,.7);const c=new T.CylinderGeometry(.033,.033,.26,8,1,true);c.rotateZ(PI/2);M.g(c.applyMatrix4(A),0x5b3b22,0);}
/* lugar do remo i guardado sobre os bancos, no sistema do bote. k: b 30 pés, e 25 pés, d desmontável */
function remVaga(k,i){const s=i%2?1:-1,f=Math.floor(i/2);return k==='d'?[(i%3-1)*.2,DSM.D+.09,s*(.36+f*.09),i%4<2?1:-1]:[0,(k==='b'?BOT.P30:BOT.P25).K+(k==='b'?BOT.P30:BOT.P25).yb+.035,s*(.30+f*.10),i%4<2?1:-1];}
function remPilha(M,k,a,b){for(let i=a;i<b;i++)remPoe(M,...remVaga(k,i));return M;}
/* forquetas: de onde sai cada remo */
function remPivo(k,n,j){const p=k==='b'?BOT.P30:k==='e'?BOT.P25:null,s=j%2?1:-1,x=(p?p.bc:[-.5,-.17,.17,.5].map(t=>t*DSM.L))[remBancos(n)[j>>1]]-.32,q=p?botS(p,x/(p.L-.16),1):dsmL(x/DSM.L,1,1);return[x,q[1]+.095,s*(q[2]-.01),s];}
function remPrepara(B,k,num){const n=REM.N[num];B.rm={k,n,f:(BTS.L.indexOf(B)*.37)%1,v:[],p:[]};for(let j=0;j<n;j++){B.rm.v.push(remVaga(k,j));B.rm.p.push(remPivo(k,n,j));}}
function remInit(){const M=botMonte();M.g(remGeo().clone(),BOT.C.re,.7);{const c=new T.CylinderGeometry(.033,.033,.26,10,1,true);c.rotateZ(PI/2);M.g(c,0x5b3b22,0);}
 let N=0;BTS.L.forEach(B=>{if(B&&B.rm)N+=B.rm.n;});const mt=botMat();mt.clippingPlanes=null;const im=(g,m)=>{const o=new T.InstancedMesh(g,m,N);o.frustumCulled=false;o.visible=false;o.count=0;scene.add(o);return o;};REM.im=im(M.junta(),mt);
 /* forqueta de ferro: garfo com haste, no eixo do remo */
 const F=botMonte();{const P=[];for(let i=0;i<=10;i++){const a=PI+i/10*PI;P.push([0,.048*Math.sin(a),.048*Math.cos(a)]);}F.tubo([[0,.055,-.055],...P,[0,.055,.055]],.0085,BOT.C.fe,0,6,16);F.tubo([[0,-.048,0],[0,-.10,0],[0,-.16,0]],.011,BOT.C.fe,0,6,3);}REM.fq=im(F.junta(),mt);
 /* dentro do bote não entra mar: uma tampa invisível na altura da borda marca o lugar (estêncil) e a superfície do mar não é desenhada ali */
 {const tampa=k=>{const B=BTS.L.find(q=>q&&q.rm&&q.rm.k===k);if(!B)return null;const p=k==='b'?BOT.P30:BOT.P25,L=[];for(let i=0;i<=24;i++){const t=-.985+1.97*i/24,q=k==='d'?dsmL(t,1,1):botS(p,t,1),z=Math.max(.003,q[2]-.02);L.push([[q[0],q[1]-.01,z],[q[0],q[1]-.01,-z]]);}return popGrade(L);};
  const m=new T.MeshBasicMaterial({colorWrite:false,depthWrite:false,side:DS,stencilWrite:true,stencilRef:1,stencilFunc:T.AlwaysStencilFunc,stencilZPass:T.ReplaceStencilOp});REM.tp={};['b','e','d'].forEach(k=>{const g=tampa(k);if(g){const o=REM.tp[k]=im(g,m);o.renderOrder=9;}});seaMat.stencilWrite=true;seaMat.stencilRef=1;seaMat.stencilFunc=T.NotEqualStencilFunc;seaMat.stencilFail=seaMat.stencilZFail=seaMat.stencilZPass=T.KeepStencilOp;}
 /* marca que a pá deixa na água: dois anéis que se abrem e somem */
 const c=document.createElement('canvas');c.width=c.height=128;const x=c.getContext('2d');x.fillStyle='#000';x.fillRect(0,0,128,128);x.filter='blur(1.6px)';[[54,3,.5],[41,4,.8],[13,9,.35]].forEach(([r,w,a])=>{for(let k=0;k<40;k++){const h=(Math.sin(k*12.9+r)*43758.5)%1,b=k/40*2*PI;x.strokeStyle='rgba(255,255,255,'+a*(.35+.65*Math.abs(h))+')';x.lineWidth=w*(.5+.5*Math.abs(h));x.beginPath();x.arc(64+2.5*Math.sin(k*2.1+r),64+2.5*Math.cos(k*1.7+r),r*(1+.05*Math.sin(b*3+r)),b,b+.17);x.stroke();}});
 const q=new T.PlaneGeometry(1,1);q.rotateX(-PI/2);REM.pc=im(q,new T.MeshBasicMaterial({map:new T.CanvasTexture(c),blending:T.AdditiveBlending,transparent:true,depthWrite:false,fog:false}));REM.pc.instanceColor=new T.InstancedBufferAttribute(new Float32Array(N*3),3);REM.P=[...Array(N)].map(()=>({x:0,z:0,w:-9}));}
/* percurso do bote depois de solto: afasta-se do casco à força de croque e remo, aponta a proa para fora e segue pela própria quilha. Tabela por bote: [para fora, para vante, rumo] */
function remRota(B,i){if(B.rt)return B.rt;const D=B.col?30:44+(i%16>>1)%2*24,H=PI/2-.34*Math.max(-1.3,Math.min(1.3,B.c.x/55))-(B.col?.22:0),dt=.1,R=[];let o=0,a=0;for(let k=0;k<=1700;k++){const d=k*dt,h=H*smo(d,.6,9),v=(D/26*Math.exp(-d/26)+.4)*smo(d,.8,6);R.push(o+4.3*(1-Math.exp(-d/2)),a,h,v);o+=v*Math.sin(h)*dt;a+=v*Math.cos(h)*dt;}return B.rt=R;}
const _rr=[0,0,0,0];function remLugar(B,i,d){const R=remRota(B,i),k=Math.min(1699,d/.1),n=k|0,f=k-n;for(let e=0;e<4;e++)_rr[e]=R[n*4+e]+(R[n*4+4+e]-R[n*4+e])*f;return _rr;}
const _oW=new T.Matrix4(),_oM=new T.Matrix4(),_oX=new T.Vector3(),_oY=new T.Vector3(),_oZ=new T.Vector3(),_oP=new T.Vector3(),_oS=new T.Vector3(),_oq=new T.Quaternion(),_oq2=new T.Quaternion(),_oc=new T.Color(),_oT=new T.Matrix4();
function remIni(t,now){if(!REM.im)remInit();REM.k=0;Object.values(REM.tp).forEach(o=>o.count=0);REM.dt=Math.max(0,Math.min(.1,now-(REM.last||now)));REM.last=now;REM.t=now;}
/* altura do mar num ponto do mundo: as mesmas ondas de fundo do desenho (SEA_H, em m1_core), até a menor que a malha mostra perto da câmera */
function remMar(x,z){const U=seaMat.uniforms,t=U.uT.value,ry=sea.rotation.y,c=Math.cos(ry),s=Math.sin(ry),X=x-sea.position.x,Z=z-sea.position.z,qx=X*c-Z*s+U.uX.value,qy=X*s+Z*c,S_=Math.sin;
 const wx=qx+16*(S_(qy*.0091+t*.031)+.6*S_(qx*.0137-qy*.0053+1.7)),wy=qy+16*(S_(qx*.0083-t*.027)+.6*S_(qy*.0121+qx*.0047+.4)),gr=.8+.24*S_(qx*.0113+qy*.0171+t*.05)+.2*S_(qx*.0067-qy*.0229-t*.041+2.1);let h=0;
 for(let i=0;i<8;i++){const L=86*Math.pow(.74,i),f=(i*.618+.31)%1,u=f*2-1,a=.45+u*(.55+.95*u*u)+.05*i,k=6.2832/L*(1+.06*S_(i*5.1)),dx=Math.cos(a),dy=S_(a),m=Math.max(.3,Math.min(1,1.2-i*.08)),x1=qx+(wx-qx)*m,y1=qy+(wy-qy)*m,al=(dx*x1+dy*y1)*k,cr=(y1*dx-x1*dy)*k,
   ph=al-Math.sqrt(9.81*k)*t+i*1.93+1.7*S_(cr*.31+al*.07+i*2.7)+.9*S_(cr*.67-al*.13+i*4.3);let e=Math.min(1,(L-8)/8);if(e<=0)break;e=e*e*(3-2*e);h+=.25*(.58+.42*S_(cr*.23-al*.17+i*3.9))*Math.pow(.78,i)*e*(Math.exp(S_(ph)*1.15-1.15)*1.9-.62);}
 return h*gr*(1-.35*Math.min(1,U.uN.value))+(sk.t>156.5?aguOnda(x,z):0);}
/* uma remada: f de 0 a 1. Pega à frente, puxa com a pá em pé e enterrada, solta, gira a pá de chapa e volta por cima da água */
function remGolpe(f){const w=(a,b,x)=>{x=Math.max(0,Math.min(1,(x-a)/(b-a)));return x*x*(3-2*x);};const c=.40,s=f<c?w(-.02,c,f):1-w(c+.05,.98,f);return{th:.62-1.02*s,ag:w(-.03,.05,f>.9?f-1:f)*(1-w(c-.03,c+.05,f)),ro:w(c+.03,c+.13,f)*(1-w(.84,.95,f))};}
function remBote(B,i,ph,uw){const r=B.rm;if(!r||ph<13||uw)return;_oW.compose(_bP,_bQ,_b1).multiply(_oT.makeTranslation(-B.c.x,-B.c.y,-B.c.z)).multiply(B.Mt);{const o=REM.tp[r.k];if(o)o.setMatrixAt(o.count++,_oW);}if(ph<REM.T0)return;const v=remLugar(B,i,Math.max(0,ph-14))[3],T_=sk.play?Math.max(1.7,2.9-.55*v):3;r.f=(r.f+REM.dt/T_)%1;
 const rema=smo(ph,18.8,20.5);
 for(let j=0;j<r.n;j++){const p=r.p[j],q=r.v[j],k=REM.k++,at=(p[3]===-B.s?1.8:0)+.35*(j>>1)/* o bordo do navio só arma os remos quando há espaço */,u=smo(ph,REM.T0+at,17.2+at),f=(r.f+.035*Math.sin(i*3.1+j*2.3)+1)%1,g=remGolpe(f),am=.9+.1*Math.sin(i+j*1.9);
  _oP.set(p[0],p[1],p[2]+p[3]*3).applyMatrix4(_oW);const mare=WL+remMar(_oP.x,_oP.z);_oP.set(p[0],p[1],p[2]).applyMatrix4(_oW);const h=_oP.y-mare,ag=g.ag*rema,th=(g.th*am)*rema+.05*(1-rema),de=Math.asin(Math.max(-.2,Math.min(.6,(h-.26+ag*.35)/REM.pa))),ro=(1-(1-g.ro)*rema)*1.35;
  _oX.set(Math.sin(th)*Math.cos(de),-Math.sin(de),p[3]*Math.cos(th)*Math.cos(de));_oY.set(0,1,0).addScaledVector(_oX,Math.sin(de)).normalize();_oZ.crossVectors(_oX,_oY);_oM.makeBasis(_oX,_oY,_oZ);
  _oM.decompose(_oS,_oq,_oS);_oq.multiply(_oq2.setFromAxisAngle(_oS.set(1,0,0),ro));_oP.set(p[0],p[1],p[2]);
  if(u<1){_oM.makeBasis(_oX.set(q[3],0,0),_oY.set(0,0,1),_oZ.set(0,-q[3],0));_oq2.setFromRotationMatrix(_oM);_oq.slerpQuaternions?_oq.slerpQuaternions(_oq2,_oq,u):_oq.copy(_oq2.slerp(_oq,u));_oS.set(q[0]-q[3]*1.24,q[1],q[2]);_oP.lerpVectors(_oS,_oP,u);_oP.y+=.38*Math.sin(PI*u);}
  _oM.compose(_oP,_oq,_b1).premultiply(_oW);REM.im.setMatrixAt(k,_oM);
  /* a forqueta gira com o remo */_oq2.setFromAxisAngle(_bY,Math.atan2(-Math.cos(th)*p[3],Math.sin(th)));_oM.compose(_oX.set(p[0],p[1],p[2]),_oq2,_b1).premultiply(_oW);REM.fq.setMatrixAt(k,_oM);
  const m=REM.P[k];if(u>=1&&rema>.9&&f>.40&&f<.55&&REM.t-m.w>.9){_oP.set(REM.pa,0,0).applyMatrix4(_oM.fromArray(REM.im.instanceMatrix.array,k*16));m.x=_oP.x;m.z=_oP.z;m.w=REM.t;}
  const e=(REM.t-m.w)/2.4,on=e>=0&&e<1&&u>=1,z=on?.35+1.15*Math.sqrt(e):.001;_oM.makeScale(z,1,z).setPosition(m.x,on?WL+remMar(m.x,m.z)+.05:-999,m.z);REM.pc.setMatrixAt(k,_oM);const b=on?.40*(1-e)*(1-e):0;REM.pc.setColorAt(k,_oc.setRGB(b*.8,b*.92,b));}}
function remFim(){Object.values(REM.tp).forEach(o=>{o.visible=o.count>0;o.instanceMatrix.needsUpdate=true;});[REM.im,REM.fq,REM.pc].forEach(o=>{o.count=REM.k;o.visible=REM.k>0;if(REM.k){o.instanceMatrix.needsUpdate=true;if(o.instanceColor)o.instanceColor.needsUpdate=true;}});}
function remZera(){if(REM.im)[REM.im,REM.fq,REM.pc,...Object.values(REM.tp)].forEach(o=>{o.count=0;o.visible=false;});}
