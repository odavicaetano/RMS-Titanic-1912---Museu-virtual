/* ===== NAUFRÁGIO: espuma na linha em que o mar encosta no navio, cabos que afrouxam e forro das chaminés =====
   A água cortava o casco numa linha limpa. Aqui a linha de contato é calculada a cada instante na forma do navio (costado, conveses, ponta quebrada), para cada metade, e recebe duas coisas:
   uma fita de espuma deitada no mar, de borda irregular, que abre e engrossa onde o casco entra depressa e se desfaz quando ele para; e, na própria chapa, a franja molhada e a espuma que sobe por ela.
   Tudo depende só do instante t. Forma, largura e duração da espuma são reconstrução visual. */
const CNT={ok:false,N:46,K:9,L:[],I:{bow:0,st:0}};
const contTopo=x=>x>96.4?24.7+.028*(x-96.4):x>78?21.4:x>70?27:x>-62?30.4:x>-76?26:x>-103?21.6:25.2,
 contMeia=(x,y)=>y>28.9?9.6:x<78&&x>-76&&y>21.6?13.9:Math.max(.35,hb(Math.max(-133,Math.min(133,x)),Math.min(21.5,y)));
/* contorno da metade no plano do mar: a reta em que o mar corta o perfil do navio, com a largura do casco em cada ponto */
function contLinha(P,x0,x1,poco,out){const e=poseMat(P).elements,a=e[1],b=e[5],c=e[9],d=e[13]-WL,n2=a*a+b*b;if(n2<1e-6)return false;const ux=b/Math.sqrt(n2),uy=-a/Math.sqrt(n2),px=-a*d/n2,py=-b*d/n2,
  den=q=>{const x=px+ux*q,y=py+uy*q;return x>=x0&&x<=x1&&y>.25&&y<contTopo(x)+(poco&&x>78&&x<96.4?1:0);};
 let bi=null,bf=null,i0=null,ml=0;for(let q=-190;q<=192;q+=2){const k=den(q);if(k&&i0===null)i0=q;if(!k&&i0!==null){if(q-i0>ml){ml=q-i0;bi=i0;bf=q-2;}i0=null;}}if(bi===null)return false;
 const fim=(d0,s)=>{let lo=d0,hi=d0+2*s;for(let k=0;k<7;k++){const m=(lo+hi)/2;if(den(m))lo=m;else hi=m;}return lo;},qa=fim(bi,-1),qb=fim(bf,1),{N,K}=CNT;let j=0;
 const pt=(q,f)=>{const x=px+ux*q,y=py+uy*q,z=contMeia(x,y)*f,r=c*z/n2,X=x-a*r,Y=y-b*r;out.push(e[0]*X+e[4]*Y+e[8]*z+e[12],e[2]*X+e[6]*Y+e[10]*z+e[14],X,Y);j++;};
 for(let i=0;i<N;i++)pt(qa+(qb-qa)*i/(N-1),1);for(let i=1;i<=K;i++)pt(qb,1-2*i/(K+1));for(let i=N-1;i>=0;i--)pt(qa+(qb-qa)*i/(N-1),-1);for(let i=1;i<=K;i++)pt(qa,-1+2*i/(K+1));return true;}
function contInit(){if(CNT.ok)return;CNT.ok=true;const n=2*(CNT.N+CNT.K),R_=5;CNT.n=n;CNT.g=new T.Group();CNT.g.name='AGUA_contato';scene.add(CNT.g);
 CNT.mat=new T.ShaderMaterial({transparent:true,depthWrite:false,side:DS,uniforms:{uEs:{value:espTx},uT:seaMat.uniforms.uT,uN:seaMat.uniforms.uN},
  vertexShader:`attribute vec4 aC;varying vec4 vC;varying vec2 vW;void main(){vC=aC;vW=position.xz;vec4 m=viewMatrix*vec4(position,1.);gl_Position=projectionMatrix*m;/* fica por cima da ondulação, sem atravessar o casco */vec4 b=projectionMatrix*(m*vec4(1.-min(.02,1.3/max(1.,length(m.xyz))),1.-min(.02,1.3/max(1.,length(m.xyz))),1.-min(.02,1.3/max(1.,length(m.xyz))),1.));gl_Position.z=b.z/b.w*gl_Position.w;}`,
  fragmentShader:`uniform sampler2D uEs;uniform float uT,uN;varying vec4 vC;varying vec2 vW;const mat2 RT=mat2(.8,.6,-.6,.8);
float ren(vec2 q,float d){vec4 a=texture2D(uEs,RT*q*.021);vec2 w=(a.rb-.5)*vec2(5.,4.);float m=.6*a.r+.4*texture2D(uEs,q*.047+.37).r,g=.6*texture2D(uEs,(q+w)*.071).g+.5*texture2D(uEs,RT*(q+w*.5)*.163+.21).g+.2*texture2D(uEs,q*.37).b,v=g*(.42+.75*m)+.42*m;return smoothstep(1.05-d,1.36-d,v);}
void main(){float r=vC.x,I=vC.y;if(I<.01)discard;/* vC: 0 na chapa a 1 na borda, força, direção para fora */
 float b=texture2D(uEs,vW*.013+uT*.003).r,b2=texture2D(uEs,vW*.052-uT*.006).r,e=r+(b-.5)*.95+(b2-.5)*.45;float d=I*(.45+.95*smoothstep(.25,.7,b*.65+b2*.45))*(1.-smoothstep(.06,.95,e))*smoothstep(-.32,.02,r+.18*(b2-.5));if(d<.02)discard;d*=.62+.7*b;
 float c=uT*.24,f0=fract(c),f1=fract(c+.5);vec2 fl=vC.zw*(.5+1.5*I)*4.;float a=mix(ren(vW-fl*(f0-.5)+floor(c)*3.7,d),ren(vW-fl*(f1-.5)+floor(c+.5)*5.3+11.,d),abs(2.*f0-1.));
 float bo=smoothstep(.62,.8,texture2D(uEs,vW*.41+uT*.01).b)*smoothstep(.03,.3,d)*.35;/* bolhas miúdas entre os fios */a=max(a,bo);if(a<.01)discard;
 vec3 k=mix(vec3(.9,.94,.96),vec3(.35,.40,.465),uN)*(.62+.72*texture2D(uEs,vW*.19).b);gl_FragColor=vec4(k,a*.88);}`});
 for(let m=0;m<2;m++){const g=new T.BufferGeometry(),I=[];g.setAttribute('position',new T.BufferAttribute(new Float32Array(n*R_*3),3));g.setAttribute('aC',new T.BufferAttribute(new Float32Array(n*R_*4),4));for(let i=0;i<n;i++)for(let j=0;j<R_-1;j++){const a=i*R_+j,b=((i+1)%n)*R_+j;I.push(a,b,a+1,b,b+1,a+1);}g.setIndex(I);const o=new T.Mesh(g,CNT.mat);o.frustumCulled=false;o.renderOrder=2;o.visible=false;CNT.g.add(o);CNT.L.push(o);}CNT.R=R_;}
const contNo=(x,k)=>{const i=Math.floor(x),f=x-i,u=f*f*(3-2*f);return rupH(i,k)*(1-u)+rupH(i+1,k)*u;};
/* instante em que cada metade some de vez, para a última espuma ficar boiando e se desfazer */
function contFim(){if(CNT.fim)return CNT.fim;const v=(m,x0,x1)=>{let u=161.4;for(let t=158;t<161.45;t+=.01){const o=[];if(!contLinha(surfPose(t)[m],x0,x1,false,o)){u=t;break;}}return u-.012;};return CNT.fim={bow:v('bow',XS,130),st:v('st',-130,XS)};}
function contFita(o,m,t,x0,x1,s){const F=t>SPL?contFim()[m]:1e9,t1=Math.min(t,F),P=surfPose(t1)[m],Lp=[];if(!contLinha(P,x0,x1,t1<POC2.t2,Lp)){o.visible=false;return 0;}
 const n=CNT.n,R_=CNT.R,dt=.012*Math.max(1,skRate(t1)/.2),Q=poseMat(surfPose(Math.max(0,t1-dt))[m]).elements,Pe=poseMat(P).elements,ds=dt/skRate(t1),A=o.geometry.attributes.position.array,C=o.geometry.attributes.aC.array,
  idade=t>F?s-ENTS(F):0,sai=Math.exp(-idade/4.5)*(1-smo(t,161.1,161.6)),ini=smo(t,2.5,10),q4=(e,x,y)=>[e[0]*x+e[4]*y+e[12],e[1]*x+e[5]*y+e[13],e[2]*x+e[6]*y+e[14]];let Im=0;
 for(let i=0;i<n;i++){const a=((i-1+n)%n)*4,b=((i+1)%n)*4,k=i*4;let tx=Lp[b]-Lp[a],tz=Lp[b+1]-Lp[a+1];const l=Math.hypot(tx,tz)||1;/* o contorno anda de ré para vante a boreste */let nx=-tz/l,nz=tx/l;
  const x=Lp[k],z=Lp[k+1],p1=q4(Pe,Lp[k+2],Lp[k+3]),p0=q4(Q,Lp[k+2],Lp[k+3]),vel=Math.hypot(p1[1]-p0[1],.35*(p1[0]-p0[0]),.35*(p1[2]-p0[2]))/ds,j=i%(CNT.N+CNT.K),ponta=j>=CNT.N?1:Math.max(0,1-Math.min(j,CNT.N-1-j)/5);
  /* a força nunca é igual ao longo do casco nem no tempo: manchas que andam e pulsam */const no=contNo(x*.11+z*.07+s*.22,401)*.6+contNo(x*.31-z*.19-s*.41,402)*.4,v=Math.min(1,vel/2.6),
   I=ini*sai*Math.min(1.12,(.29+.62*Math.sqrt(v)+.22*ponta*smo(t,95,130))*(.45+1.1*no)),w=(1.1+1.1*no+3.6*Math.sqrt(v)+1.3*ponta*smo(t,95,130))*(1+idade*.35);Im+=I;
  for(let r=0;r<R_;r++){const f=[-.42,.02,.3,.62,1][r],d=f<0?-.7:f*w,h=(i*R_+r);A[h*3]=x+nx*d;A[h*3+1]=WL+.10+.05*r/R_+aguOnda(x+nx*d,z+nz*d);A[h*3+2]=z+nz*d;C[h*4]=f;C[h*4+1]=I;C[h*4+2]=nx;C[h*4+3]=nz;}}
 o.geometry.attributes.position.needsUpdate=o.geometry.attributes.aC.needsUpdate=true;o.visible=true;return t>F?0:Im/n;}
function contStep(t){const on=GL&&t>=2.5&&t<161.6;if(!on){if(CNT.g)CNT.g.visible=false;CNT.I.bow=CNT.I.st=0;return;}contInit();aguInit();CNT.g.visible=true;const s=ENTS(t);
 if(t<SPL){CNT.I.bow=CNT.I.st=contFita(CNT.L[0],'bow',t,-130,130,s);CNT.L[1].visible=false;}else{CNT.I.bow=contFita(CNT.L[0],'bow',t,XS,130,s);CNT.I.st=contFita(CNT.L[1],'st',t,-130,XS,s);}}
function contReset(){if(CNT.g)CNT.g.visible=false;CNT.I.bow=CNT.I.st=0;WRK.c.uCi.value.set(0,0,0,0);}
/* plano do mar em coordenadas do navio, tirado na hora de desenhar cada metade */
function contPlano(){const v=WRK.c.uCi.value;if(S.tab!=='sink'||sk.t<2.5||sk.t>=161.5){v.x=0;return;}const e=root.matrixWorld.elements,W=WRK.u;WRK.c.uCp.value.set(e[1],e[5],e[9],e[13]-WL);v.set(W.uWk.value.y<0?CNT.I.st:CNT.I.bow,seaMat.uniforms.uT.value,seaMat.uniforms.uN.value,0);
 if(W.uWk.value.y===0){W.uWf.value.multiplyMatrices(cam.matrixWorldInverse,root.matrixWorld);W.uWi.value.copy(W.uWf.value).invert();}}
/* ---- cabos dos mastros: afrouxam quando a estrutura cede e se perdem no escuro com a sua metade ---- */
let _cbR=null;
function caboSome(t){if(!CBO.v)return;const v=CBO.v.value,z=1-smo(t,161.2,163),w=1-smo(t,162.6,164.4);v.set(.006*smo(t,156,157.8)+.02*smo(t,157.8,160.2)+.05*smo(t,160.6,162.4),.012*smo(t,157.8,159)+.05*smo(t,160,163.4),z,w);
 if(CBO.o){const m=CBO.o.material,k=z<1||w<1;if(m.transparent!==k){m.transparent=k;m.needsUpdate=true;}}
 if(!_cbR)_cbR=root.getObjectByName('M_rig_1');if(_cbR){const q=_cbR.material,k=1-smo(t,161.2,163);if(!Array.isArray(q)){q.transparent=k<1;q.opacity=k;}}}
/* ---- o forro preto das quatro chaminés estava na malha dos cabos dos mastros: ficava de pé quando a chaminé caía. Passa a fazer parte de cada uma ---- */
(function(){if(!GL)return;try{const M0=root.getObjectByName('M_rig_1');if(!M0)return;root.updateMatrixWorld(true);CNT.forro=funIt.map((it,i)=>{const o=takeComps(M0,c=>{const a=c.b.min,b=c.b.max,x=(a.x+b.x)/2;return b.y-a.y>3&&b.y<56&&a.y>28&&b.x-a.x>2.5&&b.x-a.x<14&&b.z-a.z>2.5&&b.z-a.z<9&&Math.abs(a.z+b.z)<1.2&&Math.abs(x-(FX[i]-3))<8;},it.o);if(!o)return 0;
  o.name='FORRO_chamine'+(i+1);o.material=o.material.clone();o.userData=Object.assign({},M0.userData,{it,pid:it.id,edge:null,noEdge:true,real:o.material});return o.geometry.index.count/3;});}catch(e){console.warn('forro',e);}})();
CMD.contato=CNT;
