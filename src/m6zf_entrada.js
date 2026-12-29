/* ===== NAUFRÁGIO: a água reage desde que começa a entrar =====
   Da primeira hora até a queda da chaminé de vante o mar ficava parado em volta do casco. Aqui ele ferve onde o ar sai, bate no costado, corre pelos conveses que afundam e cerca a base da chaminé.
   Tudo é função do instante t, como em m6zd_agua: pausar, voltar ou rodar devagar mostra a mesma cena.
   Documentado: ar assobiando pelo respiro do pique de vante logo depois da batida (Hemming, inquéritos de 1912) e pique cheio cerca de uma hora depois (relatório britânico); uma onda varreu o
   convés dos botes e levou o desmontável B (Bride); água descendo pelos ventiladores e jato de ar de volta (Lightoller).
   Reconstrução: quantidade e tamanho das bolhas, força dos esguichos, lugar e hora de cada bolsa de ar, objetos que se soltam. */
const ENT={ok:false,g:null,N:RUP.pq?9000:18000,ND:RUP.pq?26:60,T0:4,T1:158.3};
/* segundos de tela desde o começo da cena */
const ENTS=(()=>{const st=.01,n=17000,A=new Float32Array(n+1);for(let i=1;i<=n;i++)A[i]=A[i-1]+st/skRate((i-.5)*st);return t=>{const k=Math.max(0,Math.min(n-1e-3,t/st)),i=k|0;return A[i]+(A[i+1]-A[i])*(k-i);};})();
/* altura do convés aberto em cada ponto, e altura do mar medida no navio */
const entTopo=x=>x>96.4?24.7+.028*(x-96.4):x>78?21.4:x>70?27:30.1,entNivel=(x,P)=>(WL-P.y-x*Math.sin(P.a))/Math.cos(P.a);
/* até onde a água já cobre o convés, da proa para ré */
function entFrente(P){let u=132;for(let x=131;x>-20;x-=1){if(entNivel(x,P)>entTopo(x)+(x>78&&x<96.4?.9:0))u=x;else if(x<96)break;}return u;}
function entInit(){if(ENT.ok)return;ENT.ok=true;const g=ENT.g=new T.Group();g.name='AGUA_entrada';scene.add(g);const N=ENT.N,O=new Float32Array(N*3),Vv=new Float32Array(N*3),B=new Float32Array(N*4),C_=new Float32Array(N*2),h=(i,k)=>rupH(i+7,k),w=new T.Vector3(),v=new T.Vector3();let c=0;
 const put=(s,v,vida,tam,tipo)=>{if(c>=N)return;w.toArray(O,c*3);v.toArray(Vv,c*3);B.set([s,vida,tam,tipo],c*4);C_.set([h(c,90),h(c,91)],c*2);c++;},
  mundo=(x,y,z,P)=>poseW(V(x,y,z),P,w);
 /* quantas gotas por instante: cresce com a velocidade com que o mar sobe no casco e com o convés que já afundou */
 const M_=600,D_=[0],peso=t=>t<60?1.5:t<104?1.5+.4*smo(t,60,104):t<146?1.9+.6*smo(t,104,130):2+5.5*smo(t,146,155.6)*(1-.6*smo(t,157,158.2));for(let i=1;i<=M_;i++){const t=ENT.T0+(ENT.T1-ENT.T0)*(i-.5)/M_;D_[i]=D_[i-1]+peso(t)*(ENT.T1-ENT.T0)/M_/skRate(t);}
 const inv=u=>{const y=u*D_[M_];let a=0,b=M_;while(b-a>1){const m=a+b>>1;D_[m]<y?a=m:b=m;}return ENT.T0+(ENT.T1-ENT.T0)*(a+(y-D_[a])/(D_[b]-D_[a]||1))/M_;};
 /* bolsas de ar que estouram: [instante, x, z, força]. Primeiro junto aos porões avariados, depois nas escotilhas e, no fim, nas aberturas da ponte e das casas */
 ENT.bo=[[9,72,1],[17,52,1],[26,84,1],[35,64,-1],[44,98,1],[53,44,1],[62,88,-1],[70,60,1],[78,104,1],[86,76,-1],[93,50,1],[100,92,1]].map((q,i)=>[q[0],q[1],q[2],.8+.05*i,0]).concat([[106,91,0,1.5],[112,85,0,1.8],[118,103,0,1.8],[124,91,0,2.1],[129,112,0,1.8],[134,85,0,2.4],[139,100,0,2.2],[143.5,80,0,2.6],[147,74,.5,2.9],[149.5,76,-.5,3.1],[151.8,68,.6,3.3],[153.4,70,-.6,3.6],[154.6,64,.7,3.8],[155.5,63,-.7,4.2],[156.1,57,.6,4.4],[156.5,55,-.6,4.6],[157,50,.5,4.8],[157.45,46,-.5,4.6]].map(q=>[...q,1]));
 ENT.bw=ENT.bo.map(q=>{const P=aguPose(q[0]).bow,y=entNivel(q[1],P),z=q[4]?q[2]*9:q[2]*(hb(q[1],Math.min(21,y))+1.2);poseW(V(q[1],y,z),P,w);return[ENTS(q[0]),w.x,w.z,q[3],q[4]];});
 const nb=Math.round(N*.24),tot=ENT.bo.reduce((a,q)=>a+q[3],0);let k=0;ENT.bw.forEach(q=>{const n=Math.round(nb*q[3]/tot);for(let j=0;j<n;j++){k++;const a=h(k,1)*6.28,R=(q[4]?1.6+.75*q[3]:1.5)*Math.sqrt(h(k,2)),s=q[0]+(.6+.35*q[3])*Math.pow(h(k,3),1.4),e=h(k,4);w.set(q[1]+Math.cos(a)*R,WL+.05,q[2]+Math.sin(a)*R);
   if(e<.42)put(s+.3*h(k,5),v.set(Math.cos(a)*(.5+.5*h(k,6)),0,Math.sin(a)*(.5+.5*h(k,6))),2.4+2.6*h(k,7),1+1.9*h(k,8),3);else if(e<.86){const f=(1.6+1.75*q[3])*(.35+.8*h(k,9));put(s,v.set(Math.cos(a)*(.4+f*.2),f,Math.sin(a)*(.4+f*.2)),.6+f*.21,.35+1*Math.pow(h(k,10),2.2),0);}
   else put(s,v.set(Math.cos(a)*.8,1.2+.8*q[3]*h(k,11),Math.sin(a)*.8),1.8+1.6*h(k,12),1.6+(.6+h(k,13))*q[3],1);}});
 /* ar que assobia pelo respiro do pique de vante, no poço da âncora, na primeira hora */
 for(let j=0;j<N*.035;j++){k++;const t=ENT.T0+50*h(k,20),P=aguPose(t).bow;mundo(121.5,26,2.2,P);put(ENTS(t),v.set(-.6+.8*h(k,21),2.2+1.5*h(k,22),.8*(h(k,23)-.3)),1.1+.8*h(k,24),.7+1.2*h(k,25),1);}
 const res=N-c;for(let j=0;j<res;j++){k++;const t=inv((j+h(k,30))/res),s=ENTS(t),P=aguPose(t).bow,F=entFrente(P),r=h(k,31),sg=h(k,32)<.5?-1:1,fim=smo(t,146,155.6);
  if(F<131&&r<.30+.34*fim){/* a água corre pelo convés, na linha em que ele some: espuma, respingo contra cabeços, casas e guinchos */
   const x=F+(h(k,33)-.35)*(3+7*fim),z=(h(k,34)*2-1)*(F>96?hb(Math.min(126,x),21.4)*.95:13.4);mundo(x,entNivel(x,P),z,P);w.y=WL+.06;const ob=Math.pow(rupH(Math.round(z*.6)+Math.round(s*1.6)*13,41),3),f=(1.1+2.2*h(k,35)+4*ob)*(.7+.75*fim);
   if(h(k,36)<.42)put(s,v.set(-(1+2.6*fim)*h(k,37),0,(h(k,38)-.5)*1.2),2+2.2*h(k,39),1.1+2.3*h(k,40),3);else if(h(k,36)<.88)put(s,v.set(-(.6+2.4*fim)*(.3+h(k,37)),f,(h(k,38)-.5)*(1.4+f*.3)),.6+f*.21,.5+1.5*Math.pow(h(k,40),2.1),0);else put(s,v.set(-1.4*h(k,37),1+f*.4,(h(k,38)-.5)*1.5),1.6+1.6*h(k,39),1.8+2.4*h(k,40),1);
  }else if(t>153.2&&r<.62){/* o mar cerca a base da chaminé de vante, sobe por ela e puxa pela sucção dos ventiladores */
   const a=h(k,42)*6.28,x=61+Math.cos(a)*(4.6+1.5*h(k,43)),z=Math.sin(a)*(3.6+1.5*h(k,43));if(entNivel(x,P)<30.4){mundo(entFrente(P),entTopo(F),z*3,P);}else mundo(x,entNivel(x,P),z,P);w.y=WL+.06;const f=2.2+5.2*h(k,44)*h(k,45);
   if(h(k,46)<.35)put(s,v.set(-Math.sin(a)*1.6,0,Math.cos(a)*1.6),1.8+1.8*h(k,47),1.3+2.2*h(k,48),3);else if(h(k,46)<.85)put(s,v.set(Math.cos(a)*(.8+f*.25),f,Math.sin(a)*(.8+f*.25)),.65+f*.21,.6+1.8*Math.pow(h(k,48),2),0);else put(s,v.set(Math.cos(a),1.4+f*.4,Math.sin(a)),2+1.8*h(k,47),2.4+3*h(k,48),1);
  }else{/* ao longo do costado: bolhas que sobem coladas ao casco e marulho; a boreste, no começo, junto aos rombos */
   const cedo=1-smo(t,30,70),x=h(k,50)<.55*cedo?29+66*h(k,51):Math.min(F-1,128)-(Math.min(F-1,128)-(20-40*fim))*Math.pow(h(k,51),1.25),sd=h(k,50)<.55*cedo?1:sg,y=entNivel(x,P);if(y>entTopo(x)+.4)mundo(x,y,(h(k,52)*2-1)*Math.max(2,hb(Math.min(x,126),21)),P);else mundo(x,y,sd*((y>21.4?13.9:hb(x,Math.max(1,y)))+.25+.7*h(k,52)),P);w.y=WL+.05;
   const lap=Math.pow(rupH(Math.round(x*.22)+Math.round(s*.9)*17,53),4),q=h(k,54);if(q<.66)put(s,v.set((h(k,55)-.5)*.5,0,sd*(.12+.35*h(k,56))),2.2+3*h(k,57),.9+1.9*h(k,58)*(1+.5*smo(t,60,140)),3);else{const f=1+1.5*h(k,59)+3.2*lap*(1+.5*fim);put(s,v.set((h(k,55)-.5)*1.2,f,sd*(.5+.35*f)),.5+f*.2,.4+1.05*Math.pow(h(k,60),2.2),0);}}}
 const q=new T.BufferGeometry();q.setAttribute('position',new T.BufferAttribute(O,3));q.setAttribute('aV',new T.BufferAttribute(Vv,3));q.setAttribute('aB',new T.BufferAttribute(B,4));q.setAttribute('aR',new T.BufferAttribute(C_,2));q.setDrawRange(0,c);ENT.c=c;
 const m=AGU.p.material.clone();m.uniforms={uS:{value:-1e6},uY:{value:WL},uPx:AGU.U.uPx,uN:AGU.U.uN,uFd:AGU.U.uFd,uFc:AGU.U.uFc};ENT.U=m.uniforms;ENT.p=new T.Points(q,m);ENT.p.frustumCulled=false;ENT.p.renderOrder=3;g.add(ENT.p);
 /* cadeiras, tábuas e caixotes que a água levanta dos conveses de vante e leva embora */
 const n=ENT.ND,im=ENT.f=new T.InstancedMesh(new T.BoxGeometry(1,1,1),new T.MeshStandardMaterial({color:0xffffff,roughness:.9}),n),cr=new T.Color();im.frustumCulled=false;g.add(im);ENT.F=[...Array(n)].map((_,i)=>{const e=i%4;im.setColorAt(i,cr.setHex([0x8a6a42,0x6b4a2c,0xb9ad92,0x7d6038][e]));const t=106+51*Math.pow(rupH(i,201),.75),P=aguPose(t).bow,F=entFrente(P),x=F+3+8*rupH(i,202),sd=i%2?1:-1;poseW(V(x,entNivel(x,P),sd*(hb(Math.min(x,125),21)*(.55+.6*rupH(i,203)))),P,w);
  return{s:ENTS(t),x:w.x,z:w.z,sd,h:rupH(i,204),v:.22+.5*rupH(i,205),sc:e===0?V(1.6+1.8*rupH(i,206),.09,.26):e===1?V(1.5,.14,.55):e===2?V(.55,.4,.5):V(1+1.2*rupH(i,206),.07,.8)};});}
/* anéis que se abrem de cada bolsa de ar: dois de cada vez, o que nasce e o que se desfaz */
function entAnel(s,sai){const U=seaMat.uniforms,L=ENT.bw,E=[U.uE1.value,U.uE2.value];let a=-1;for(let i=0;i<L.length&&L[i][0]+.35<=s;i++)a=i;E.forEach((e,j)=>{const k=a-((a-j)%2+2)%2;if(a<0||k<0){e.set(0,0,0,0);return;}const q=L[k],d=s-q[0]-.35;e.set(q[1],q[2],d*.8,(.1+.1*q[3])*Math.exp(-d*.16)*sai);});}
function entStep(t){const on=t>=2.5&&t<161.5;if(!on){if(ENT.g){ENT.g.visible=ENT.aq>0;if(ENT.aq>0){ENT.aq--;ENT.U.uS.value=-1e6;}}return;}
 aguInit();entInit();ENT.g.visible=true;const s=ENTS(t),U=seaMat.uniforms;ENT.U.uS.value=s;AGU.U.uN.value=S.nf;AGU.U.uPx.value=R.domElement.height/(2*Math.tan(cam.fov*PI/360));{const f=scene.fog;AGU.U.uFd.value=f?f.density:0;if(f)AGU.U.uFc.value.copy(f.color);}ENT.p.visible=t<159.4;
 if(t<AGU.SL)entAnel(s,1-smo(t,158.2,AGU.SL));
 /* espuma e fervura na superfície: um halo fino em volta da proa no começo, larga sobre os conveses afundados no fim. Depois da ruptura quem manda é a popa (m6zd_agua) */
 if(t<AGU.SL){const P=aguPose(t).bow,F=entFrente(P),k=smo(t,104,132),fim=smo(t,146,156),sai=1-smo(t,157.7,AGU.SL),a=36+(Math.min(96,F)-36-6*fim)*k,b=114+(Math.min(114,F+38-4*fim)-114)*smo(t,116,140);/* a espuma acompanha a linha em que o convés some; para vante, onde já afundou, ela se desfaz */poseW(V(Math.min(a,b),WL,0),P,_agV);const xa=_agV.x,za=_agV.z;poseW(V(b,WL,0),P,_agV);
  U.uF.value.set(xa,Math.max(xa+1,_agV.x),22.5-2*k+3*fim,(.8+.22*smo(t,3,50)-.12*k+.4*fim)*smo(t,2.5,8)*sai);U.uG.value.set(.45-.3*fim-.1*k,(za+_agV.z)/2,.35*fim*sai,(.06+.12*smo(t,40,104)+.3*k+.6*fim)*smo(t,2.5,8)*sai);}
 ENT.f.visible=true;ENT.F.forEach((q,i)=>{const d=s-q.s;_agO.scale.setScalar(0);if(d>0){const r=q.v*d*(1-Math.min(.55,d*.007))+1.2*(1-Math.exp(-d*.5)),x=q.x+(q.h-.5)*.5*d,z=q.z+q.sd*r,up=1-Math.exp(-d*1.7)*Math.cos(d*2.9);_agO.position.set(x,WL-1.6+1.6*up-.04+aguOnda(x,z)+.08*Math.sin(d*1.25+i),z);_agO.rotation.set(.12*Math.sin(d*1.1+i),q.h*19+d*.06*(q.h-.5),.1*Math.cos(d*.9+i*2)+.9*Math.exp(-d*1.4)*(q.h-.5));_agO.scale.copy(q.sc);}_agO.updateMatrix();ENT.f.setMatrixAt(i,_agO.matrix);});ENT.f.instanceMatrix.needsUpdate=true;}
CMD.entrada=ENT;
