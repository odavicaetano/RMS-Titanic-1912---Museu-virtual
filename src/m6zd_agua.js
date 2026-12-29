/* ===== NAUFRÁGIO: chaminés com peso e a reação da água =====
   Tudo é função só do instante t: a queda das chaminés é calculada uma vez, em passos fixos, e guardada; cada gota sabe quando nasce, de onde sai e quanto dura.
   Por isso pausar, voltar ou rodar num aparelho lento mostra sempre a mesma cena.
   Documentado: a chaminé de vante caiu na água rente ao bote desmontável B e a onda o jogou para longe; ar preso saiu em jato pelos respiros (Lightoller, perguntas
   14057 a 14070 e 14100); a popa se ergueu, desceu devagar e depois mais depressa (14097). Joughin diz que ela deslizou sem grande choque (6255): a força da
   erupção, a altura das colunas e o tempo da espuma são reconstrução plausível, não registro. */
const AGU={ok:false,g:null,ch:null,N:RUP.pq?7000:17600,NB:RUP.pq?600:1700,NF:RUP.pq?70:150,SL:158.42,FI:160.55},aguPose=(()=>{const C_={};return t=>{const k=Math.round(t*100);return C_[k]||(C_[k]=t<161.5?surfPose(k/100):uwPose(k/100));};})();
/* ---- chaminés: tombam pela base enquanto os estais cedem, soltam-se, batem no convés ou no mar, boiam por instantes, enchem e afundam ---- */
function chmSim(i){const it=funIt[i],g=9.8,h=1/90,L=17,R_=2.6,NS=9,half=FX[i]<XS?'st':'bow',hx=half==='st'?-1:1;
 /* eixo medido no próprio modelo: a boca é a malha que chega mais alto */
 let mx=1e9,my=-1e9;it.o.traverse(m=>{if(!m.isMesh||!/^M_fun\d_6$/.test(m.name))return;const a=rootPos(m);for(let k=0;k<a.length;k+=3){mx=Math.min(mx,a[k]);my=Math.max(my,a[k+1]);}});if(my<0){mx=it.base.x-10;my=50;}
 const top=V(mx+3.6-it.base.x,my-it.base.y,0),ax=V(-.175,.985,0).normalize(),cm=top.clone().addScaledVector(ax,-L*.5),hin=V(top.x+top.y*.178+[.8,.8,1,-.9][i],0,0),lc=cm.clone().sub(hin),kI=1/(L*L/12+R_*R_/4),kA=lc.length()/(lc.lengthSq()+1/kI);
 let t=FT[i],s=0,det=false,wet=0,vis=true;const P0=aguPose(t)[half],E_=new T.Euler(P0.rx||0,P0.ry||0,P0.a,'YXZ'),Q=new T.Quaternion().setFromEuler(E_),X=new T.Vector3(),Vl=new T.Vector3(),W_=new T.Vector3(),n=new T.Vector3(),r=new T.Vector3(),p=new T.Vector3(),v=new T.Vector3(),F_=new T.Vector3(),A_=new T.Vector3(),M_=new T.Vector3(),u=new T.Vector3(),l=new T.Vector3(),dq=new T.Quaternion(),fo=new T.Vector3(),fo0=new T.Vector3(),dn=new T.Vector3(),out=[],hits=[],sd=i%2?-1:1,sub=new Array(NS).fill(false);
 poseW(V(it.base.x+hin.x,it.base.y,0),P0,fo0);
 while(s<34&&vis){const H=aguPose(t)[half];n.copy(ax).applyQuaternion(Q);
  if(!det){/* presa pela base: a chapa rasga aos poucos e o que resta dos estais ainda segura */
   poseW(V(it.base.x+hin.x,it.base.y,0),H,fo);const kb=Math.min(1,s/1.5),kk=kb*kb*(3-2*kb);r.copy(lc).applyQuaternion(Q);u.set(0,-g,0);M_.crossVectors(r,u).multiplyScalar(kA/lc.length()*kk);
   /* cada uma cede um pouco para o seu lado */M_.x+=sd*(.05+.02*i)*kk*Math.exp(-s*.5);W_.addScaledVector(M_,h).multiplyScalar(1-h*(.18+.9*(1-kk)));
   X.copy(fo).add(r);Vl.crossVectors(W_,r).addScaledVector(l.copy(fo).sub(fo0),s>0?1/h:0);fo0.copy(fo);
   dn.set(0,1,0).applyEuler(new T.Euler(H.rx||0,H.ry||0,H.a,'YXZ'));p.copy(X).addScaledVector(n,L*.42);
   if(n.dot(dn)<.13||p.y<WL-.6){det=true;W_.multiplyScalar(.62);if(Vl.length()>14)Vl.setLength(14);}
  }else{F_.set(0,-g,0);M_.set(0,0,0);let fs=0;const fill=1-Math.exp(-wet/5.2),B=1.62*(1-fill)+.13*fill;
   for(let j=0;j<NS;j++){const y=(j/(NS-1)-.5)*L*.96;r.copy(n).multiplyScalar(y);p.copy(X).add(r);v.crossVectors(W_,r).add(Vl);A_.set(0,0,0);const f=Math.max(0,Math.min(1,(WL-p.y+R_)/(2*R_)));
    if(f>0){fs+=f/NS;if(!sub[j]&&f>.3){sub[j]=true;if(v.y<-1.6)hits.push([s,p.x,p.z,-v.y]);}
     A_.y+=g*B*f;const va=v.dot(n),sp=v.length();u.copy(n).multiplyScalar(va);v.sub(u);A_.addScaledVector(v,-(.5*sp+.35)*f).addScaledVector(u,-(.05*sp+.06)*f);
     /* a boca enche primeiro: a ponta de cima pesa mais e vira para baixo */A_.y-=2.2*fill*(1-fill)*(j/(NS-1)-.5)*2*f;A_.multiplyScalar(1/(1+.9*f));}
    /* convés e casas da própria metade: apoio com atrito baixo */
    poseL(p,H,l);if(Math.abs(l.z)<13.2&&(hx>0?l.x>XS&&l.x<128:l.x<XS&&l.x>-128)){const d=(l.x>66||l.x<-62?27:33.6)+R_*.8-l.y;if(d>0&&d<6){dn.set(0,1,0).applyEuler(E_.set(H.rx||0,H.ry||0,H.a,'YXZ'));v.crossVectors(W_,r).add(Vl);const vn=v.dot(dn);A_.addScaledVector(dn,Math.max(0,46*Math.min(d,1.2)-9*vn));v.addScaledVector(dn,-vn);A_.addScaledVector(v,-.5);}}
    F_.addScaledVector(A_,1/NS);M_.add(u.crossVectors(r,A_).multiplyScalar(kI/NS));}
   if(fs>.02){wet+=h*fs;/* água revolta: balanço irregular, nunca igual nas quatro */M_.x+=.05*fs*Math.sin(s*1.9+i*2.1);M_.z+=.04*fs*Math.sin(s*1.37+i*3.7);M_.y+=.03*fs*Math.sin(s*.8+i);}
   Vl.addScaledVector(F_,h);W_.addScaledVector(M_,h).multiplyScalar(1-h*(.05+.55*fs));X.addScaledVector(Vl,h);if(X.y<WL-58)vis=false;}
  {const w=W_.length();if(w>1e-6){dq.setFromAxisAngle(u.copy(W_).multiplyScalar(1/w),w*h);Q.premultiply(dq).normalize();}}
  if(!det){r.copy(lc).applyQuaternion(Q);X.copy(fo).add(r);}
  if(Math.round(s*90)%2===0){r.copy(cm).applyQuaternion(Q);out.push(X.x-r.x,X.y-r.y,X.z-r.z,Q.x,Q.y,Q.z,Q.w);}
  s+=h;t+=skRate(t)*h;}
 return{s0:RUPS(FT[i]),A:new Float32Array(out),n:out.length/7,hits};}
const _chQ=new T.Quaternion();
function chmStep(t){const vai=t>=FT[0]&&t<169;if(vai&&!AGU.ch)AGU.ch=funIt.map((_,i)=>chmSim(i));
 funIt.forEach((it,i)=>{const o=it.o;if(o.userData.chP===undefined)o.userData.chP=o.parent;const pr=o.userData.chP,c=vai&&t>=FT[i]?AGU.ch[i]:null;
  if(!c){if(o.parent!==pr)pr.add(o);o.rotation.set(0,0,it.r0);o.position.copy(it.base);o.visible=t<FT[i];return;}
  const q=(RUPS(t)-c.s0)*45,k=Math.min(c.n-1,q|0),k1=Math.min(c.n-1,k+1),f=Math.min(1,q-k),a=k*7,b=k1*7,A=c.A;o.visible=q<c.n-1;if(!o.visible)return;if(o.parent!==scene)scene.add(o);
  o.position.set(A[a]+(A[b]-A[a])*f,A[a+1]+(A[b+1]-A[a+1])*f,A[a+2]+(A[b+2]-A[a+2])*f);o.quaternion.set(A[a+3],A[a+4],A[a+5],A[a+6]).slerp(_chQ.set(A[b+3],A[b+4],A[b+5],A[b+6]),f);});}
function chmVolta(){funIt.forEach(it=>{const o=it.o,pr=o.userData.chP;if(pr&&o.parent!==pr)pr.add(o);o.rotation.set(0,0,it.r0);o.position.copy(it.base);o.visible=true;});}
/* ---- onde o mar corta a popa: extremos em x, centro em z ---- */
const _agV=new T.Vector3();
function aguCorte0(t){const P=surfPose(Math.min(t,AGU.FI-.03)).st;let a=1e9,b=-1e9,z=0,n=0;for(const y of [1,31])for(let x=-134;x<=XS;x+=1){poseW(V(x,y,0),P,_agV);if(Math.abs(_agV.y-WL)<3.4){a=Math.min(a,_agV.x);b=Math.max(b,_agV.x);z+=_agV.z;n++;}}
 if(!n){poseW(V(-122,16,0),P,_agV);return[_agV.x-3,_agV.x+3,_agV.z];}return[a,b,z/n];}
/* o corte medido de metro em metro andava aos saltos, e a mancha de espuma inteira pulava com ele, umas poucas vezes por segundo. Aqui ele é medido antes, em instantes regulares, suavizado e lido entre um e outro */
const aguCorte=(()=>{let A=null;const a=158.3,b=161.6,st=.02,n=Math.round((b-a)/st);return t=>{if(!A){const Q=[];for(let i=0;i<=n;i++)Q.push(aguCorte0(a+i*st));A=Q.map((_,i)=>[0,1,2].map(k=>{let s=0,w=0;for(let j=-5;j<=5;j++){const g=Math.exp(-j*j/8);s+=g*Q[Math.max(0,Math.min(n,i+j))][k];w+=g;}return s/w;}));}const u=Math.max(0,Math.min(n-1e-6,(t-a)/st)),i=u|0,f=u-i;return[0,1,2].map(k=>A[i][k]+(A[i+1][k]-A[i][k])*f);};})();
/* ---- gotas, névoa e bolhas ---- */
function aguInit(){if(AGU.ok)return;AGU.ok=true;if(!AGU.ch)AGU.ch=funIt.map((_,i)=>chmSim(i));AGU.g=new T.Group();scene.add(AGU.g);
 const N=AGU.N,O=new Float32Array(N*3),Vv=new Float32Array(N*3),B=new Float32Array(N*4),C_=new Float32Array(N*2),R1=(i,k)=>rupH(i+1,k),w=new T.Vector3(),nr=new T.Vector3();let c=0;
 const put=(s,p,v,vida,tam,tipo)=>{if(c>=N)return;p.toArray(O,c*3);v.toArray(Vv,c*3);B.set([s,vida,tam,tipo],c*4);C_.set([R1(c,90),R1(c,91)],c*2);c++;};
 /* ponto do costado que está na linha d'água no instante t; a normal aponta para fora */
 const borda=(k,t,lado)=>{const P=aguPose(t)[lado];for(let j=0;j<70;j++){const lx=lado==='st'?XS-110*R1(k*71+j,1):XS+108*R1(k*71+j,1),ly=1+31*R1(k*71+j,2),z=(R1(k*71+j,3)<.5?-1:1)*(ly>21.5?13.6:Math.max(1,hb(lx,ly)));poseW(V(lx,ly,z),P,w);if(Math.abs(w.y-WL)<1.1){nr.set(lado==='st'&&Math.abs(P.a)>.6?(ly-14)*-Math.sin(P.a)*.09:0,0,Math.sign(z));nr.x+=(R1(k*71+j,4)-.5)*.8;nr.normalize();w.y=WL+.1;return true;}}return false;};
 const v=new T.Vector3(),jato=(k,s,f,esp)=>{/* f: força (m/s para cima) */const e=R1(k,11);if(R1(k,12)<.72)put(s,w,v.set(nr.x*esp*(.3+e)+(R1(k,13)-.5)*2.6,f*(.3+.85*R1(k,14)),nr.z*esp*(.3+e)+(R1(k,15)-.5)*2.6),1.1+f*.21*(1+.6*R1(k,16)),(.45+2*Math.pow(R1(k,17),2.6))/(1+Math.max(0,f-7)*.09),0);else put(s,w,v.set(nr.x*esp*.55+(R1(k,13)-.5)*2,f*(.35+.6*R1(k,14)),nr.z*esp*.55+(R1(k,15)-.5)*2),2.4+3*R1(k,16),3+5.5*R1(k,17),1);};
 let k=0;
 /* o mar passa por cima da ponte e das casas de vante */
 for(let j=0;j<N*.09;j++){k++;const t=156.4+2.6*R1(k,20);if(borda(k,t,'bow'))jato(k,RUPS(t),2.2+2.6*R1(k,21),2.4);}
 /* chaminés batendo no mar: proporcional à velocidade de cada trecho */
 AGU.ch.forEach((q,i)=>q.hits.forEach((z,m)=>{const n=Math.round((RUP.pq?26:70)*(i?1:1.5)*Math.min(1.8,z[3]/5));for(let j=0;j<n;j++){k++;const a=R1(k,30)*6.28;nr.set(Math.cos(a),0,Math.sin(a));w.set(z[1]+nr.x*2.4,WL+.1,z[2]+nr.z*2.4);/* coroa de água que se abre na pancada e uma segunda leva, quando a cova se fecha */const f2=R1(k,33)<.3;jato(k,q.s0+z[0]+(f2?.7+.5*R1(k,31):.16*R1(k,31)),f2?3+z[3]*.45*R1(k,32):3+z[3]*(.6+.6*R1(k,32)),f2?1.5:2.4+z[3]*.45);}}));
 /* a popa bate de volta na água */
 for(let j=0;j<N*.24;j++){k++;const t=AGU.SL-.12+.3*Math.pow(R1(k,40),1.7);if(borda(k,t,'st'))jato(k,RUPS(t),7+9*R1(k,41)*R1(k,42)+(3+9*Math.exp(-Math.pow((t-AGU.SL-.02)/.05,2)))*Math.pow(Math.sin(w.x*.13+1.7*Math.sin(w.x*.047)),2),8);}
 /* mergulho: a água acompanha a velocidade com que o casco entra; bolsas de ar estouram em instantes irregulares */
 const T0=158.75,T1=AGU.FI+.02,M_=260,D_=[0];for(let i=1;i<=M_;i++){const t=T0+(T1-T0)*i/M_,a=aguPose(t).st,b=aguPose(t-.02).st,x=-110,ve=Math.max(0,((b.y+x*Math.sin(b.a))-(a.y+x*Math.sin(a.a))))/.02*skRate(t),vr=Math.abs(a.a-b.a)/.02*skRate(t)*14;D_[i]=D_[i-1]+(T1-T0)/M_/skRate(t)*(.35+Math.pow(ve,1.25)*.9+vr*.5)*(.55+.9*Math.pow(rupH(i>>3,71),2));}
 const inv=u=>{const y=u*D_[M_];let a=0,b=M_;while(b-a>1){const m=a+b>>1;D_[m]<y?a=m:b=m;}return T0+(T1-T0)*(a+(y-D_[a])/(D_[b]-D_[a]||1))/M_;},vel=t=>{const a=aguPose(t).st,b=aguPose(t-.03).st;return Math.max(0,b.y-a.y)/.03*skRate(t);};
 for(let j=0;j<N*.32;j++){k++;const t=inv((j+R1(k,50))/(N*.32));if(borda(k,t,'st')){const e=Math.min(1,vel(t)/5);jato(k,RUPS(t),2.4+4.5*e+(3+10*e)*Math.pow(R1(k,51),2.4)*(.4+1.1*Math.pow(rupH(Math.round(RUPS(t)*2.2),52),2)),2+3.5*e);}}
 /* colunas de ar expulso: cada bolsa tem lugar, força, largura e duração próprias, dentro e depois do mergulho */
 const s1=RUPS(AGU.FI),cz=aguCorte(AGU.FI),xm=(cz[0]+cz[1])/2;AGU.xm=xm;AGU.zm=cz[2];AGU.bo=[];
 for(let q=0;q<13;q++){const s=s1-5.5+1.05*q+1.5*(rupH(q,81)-.5),F_=q<4?9+6*rupH(q,82):(14+9*rupH(q,82))*Math.exp(-Math.max(0,q-7)*.15),a=rupH(q,83)*6.28,r=3+11*rupH(q,84)+(q>8?5:0);AGU.bo.push([s,xm+Math.cos(a)*r,cz[2]+Math.sin(a)*r,F_,.5+1.1*rupH(q,85)]);}
 const res=N-c;for(let j=0;j<res;j++){k++;const qi=Math.min(12,Math.floor(13*Math.pow(R1(k,60),1.3))),q=AGU.bo[qi],a=R1(k,61)*6.28,lg=3.4+Math.max(0,qi-6)*1.3,r=lg*Math.sqrt(R1(k,62)),f=q[3]*(1-.55*(r/lg));nr.set(Math.cos(a),0,Math.sin(a));w.set(q[1]+nr.x*r,WL+.1,q[2]+nr.z*r);{/* a coluna sobe junta, abre no alto e cai de volta */const s=q[0]+q[4]*R1(k,63)*(1+R1(k,64)),up=f*(.42+.58*Math.sqrt(R1(k,65)));if(j%4)put(s,w,v.set(nr.x*(.5+f*.13*R1(k,66))+(R1(k,67)-.5)*1.4,up,nr.z*(.5+f*.13*R1(k,68))+(R1(k,69)-.5)*1.4),up*.24+.5,.55+1.5*Math.pow(R1(k,70),2),0);else put(s,w,v.set(nr.x*1.4,up*1.05,nr.z*1.4),2.6+2.6*R1(k,71),3.5+5*R1(k,72),1);}}
 const g=new T.BufferGeometry();g.setAttribute('position',new T.BufferAttribute(O,3));g.setAttribute('aV',new T.BufferAttribute(Vv,3));g.setAttribute('aB',new T.BufferAttribute(B,4));g.setAttribute('aR',new T.BufferAttribute(C_,2));g.setAttribute('aY',new T.BufferAttribute(new Float32Array(N).fill(1e9),1));g.setDrawRange(0,c);AGU.c=c;
 const U=AGU.U={uS:{value:0},uY:{value:WL},uPx:{value:600},uN:{value:1},uFd:{value:0},uFc:{value:new T.Color()}};
 const mat=new T.ShaderMaterial({uniforms:U,transparent:true,depthWrite:false,vertexShader:`attribute vec3 aV;attribute vec4 aB;attribute vec2 aR;attribute float aY;uniform float uS,uY,uPx;varying float vA,vT,vL;varying vec2 vR,vD;varying float vZ,vQ,vH;
void main(){float a=uS-aB.x,u=a/aB.y;vT=aB.w;vR=aR;vA=0.;vL=1.;vD=vec2(1.,0.);vZ=0.;vQ=1.;vH=9.;gl_Position=vec4(2.,2.,2.,1.);gl_PointSize=0.;if(a<0.||u>1.)return;
 float k=aB.w<.5?.16+.3*aR.x:aB.w<1.5?1.1+aR.x:.9,g=aB.w<.5?9.8:aB.w<1.5?1.5:0.,e=exp(-k*a);vec3 p=position;p.xz+=aV.xz*(1.-e)/k;p.y+=(aV.y+g/k)*(1.-e)/k-g*a/k;vec3 vel=vec3(aV.xz*e,0.).xzy;vel.y=(aV.y+g/k)*e-g/k;float sz=aB.z;
 if(aB.w>2.5){/* borbulhas na superfície: ficam deitadas na água, abrem e se desfazem */p.y=uY+.12;vA=.62*smoothstep(0.,.1,u)*smoothstep(1.,.45,u);sz*=.55+.75*sqrt(u);vec3 o=normalize(cameraPosition-p);vQ=clamp(abs(o.y),.07,1.);}
 else if(aB.w>1.5){/* bolha: sobe balançando e some ao chegar à superfície */p.y=position.y+aV.y*a;p.x+=sin(a*1.7+aR.x*40.)*1.6;p.z+=cos(a*1.3+aR.y*40.)*1.6;if(p.y>uY-.4)return;vA=.5*smoothstep(0.,.12,u)*smoothstep(1.,.7,u);sz*=1.+.7*u;}
 else{float w=p.y-min(uY,aY);if(aY>1e8)w=p.y-uY;if(w<-sz*.25)return;vA=(aB.w<.5?.8:.4)*smoothstep(0.,.05,u)*(aB.w<.5?smoothstep(1.,.55,u):(1.-u)*sqrt(1.-u))*smoothstep(-sz*.25,sz*.3,w+.35);sz*=aB.w<.5?.75+.7*u:.6+1.7*u;if(aB.w>.5)vH=w/(sz*.5);}
 vec4 m=viewMatrix*vec4(p,1.);float d=-m.z;if(d<1.)return;vZ=d;float px=sz*uPx/d;vec4 m2=viewMatrix*vec4(p+vel*.05,1.);vec2 q=(m2.xy/max(1.,-m2.z)-m.xy/d)*uPx;float l=aB.w<.5?min(length(q)*1.5,px*1.4):0.;if(l>.01){vD=normalize(q);vL=(px+l)/px;}
 vA*=min(1.,px/1.5);gl_Position=projectionMatrix*m;if(aB.w>2.5){/* a espuma deitada fica por cima da onda: comparada só com a altura média do mar, a crista a cortava em linha reta */vec4 b=projectionMatrix*viewMatrix*vec4(p+normalize(cameraPosition-p)*min(2.4,.5/vQ),1.);gl_Position.z=b.z/b.w*gl_Position.w;}gl_PointSize=min(max(1.5,px)+l,420.);}`,
 fragmentShader:`uniform float uN,uFd;uniform vec3 uFc;varying float vA,vT,vL,vZ,vQ,vH;varying vec2 vR,vD;float h(vec2 p){vec3 q=fract(vec3(p.xyx)*.1031);q+=dot(q,q.yzx+33.33);return fract((q.x+q.y)*q.z);}float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y);}
void main(){if(vA<=.003)discard;vec2 q=(gl_PointCoord-.5)*2.;q.y=-q.y;if(vT>2.5){q.y/=vQ;}vec2 z=vec2(dot(q,vD),dot(q,vec2(-vD.y,vD.x))*vL);float r=length(z);if(r>1.)discard;vec2 s=z+vR*37.;float a;/* a névoa se desfaz ao encostar no mar, em vez de ser cortada numa linha reta */float bx=smoothstep(.02,.55,vH+q.y);
 if(vT<.5){float m=.62*n(s*3.1)+.38*n(s*7.3);a=smoothstep(.3,.95,m+(1.-r)*.55-.12)*(1.-r*r);}else if(vT<1.5)a=bx*(1.-r)*(1.-r)*(.35+1.5*n(s*1.6)*n(s*3.7+4.));else if(vT>2.5){float m=n(s*2.1),b=n(s*8.5+m*3.),e=n(s*17.);a=smoothstep(.34,.72,b*.6+e*.25+m*.35+(1.-r)*.22-.1)*(1.-r*r);}else{float m=n(s*4.7);a=smoothstep(.42,.75,m+.3*(1.-r))*(1.-r);}
 vec3 c=mix(vec3(.9,.94,.97),vT<.5?vec3(.44,.5,.58):vec3(.27,.32,.385),uN)*(.8+.35*n(s*2.3+9.));float fg=exp(-uFd*uFd*vZ*vZ*.6);if(vT>1.5&&vT<2.5)c=mix(uFc,vec3(.34,.5,.56),fg);gl_FragColor=vec4(c,a*vA*(vT>1.5&&vT<2.5?fg:1.));}`});
 AGU.p=new T.Points(g,mat);AGU.p.frustumCulled=false;AGU.p.renderOrder=3;AGU.g.add(AGU.p);
 /* rastro de bolhas das duas metades: liga a cena da superfície à descida */
 {const n=AGU.NB,o=new Float32Array(n*3),vv=new Float32Array(n*3),b=new Float32Array(n*4),r=new Float32Array(n*2);for(let i=0;i<n;i++){const t=159.6+7.6*Math.pow(rupH(i,101),1.5),st=rupH(i,102)<.68,P=aguPose(t)[st?'st':'bow'];poseW(V(st?XS-6-95*rupH(i,103):XS+4+40*rupH(i,103),6+24*rupH(i,104),(rupH(i,105)-.5)*24),P,w);w.toArray(o,i*3);vv.set([(rupH(i,106)-.5)*1.5,5+9*rupH(i,107),(rupH(i,108)-.5)*1.5],i*3);b.set([RUPS(t),5+7*rupH(i,109),.7+2.6*Math.pow(rupH(i,110),2.4),2],i*4);r.set([rupH(i,111),rupH(i,112)],i*2);}
  const q=new T.BufferGeometry();q.setAttribute('position',new T.BufferAttribute(o,3));q.setAttribute('aV',new T.BufferAttribute(vv,3));q.setAttribute('aB',new T.BufferAttribute(b,4));q.setAttribute('aR',new T.BufferAttribute(r,2));q.setAttribute('aY',new T.BufferAttribute(new Float32Array(n).fill(1e9),1));AGU.b=new T.Points(q,mat);AGU.b.frustumCulled=false;AGU.b.renderOrder=3;AGU.g.add(AGU.b);}
 /* tábuas, cadeiras de convés e caixotes que voltam à tona */
 {const n=AGU.NF,im=AGU.f=new T.InstancedMesh(new T.BoxGeometry(1,1,1),new T.MeshStandardMaterial({color:0xffffff,roughness:.9}),n),c2=new T.Color();im.frustumCulled=false;AGU.g.add(im);AGU.F=[...Array(n)].map((_,i)=>{const q=i%4;im.setColorAt(i,c2.setHex([0x8a6a42,0x6b4a2c,0xb9ad92,0x7d6038][q]));const s0=q===0?V(1.8+2*rupH(i,121),.09,.26):q===1?V(1.5,.14,.55):q===2?V(.55,.38,.5):V(1+1.4*rupH(i,121),.07,.8);
   return{s:RUPS(158.5)+(i%3?RUPS(AGU.FI)-RUPS(158.5)+1+9*Math.pow(rupH(i,122),1.4):8*rupH(i,122)),r:6+46*Math.sqrt(rupH(i,123)),a:rupH(i,124)*6.28,sc:s0,h:rupH(i,125)};});}}
/* altura das ondas em anel num ponto: a mesma conta do mar, para os botes e os destroços subirem com elas */
function aguOnda(x,z){const U=seaMat.uniforms;let h=0;[U.uE1,U.uE2,U.uE3].forEach(u=>{const e=u.value;if(e.z<=0||e.w<=0)return;const r=Math.hypot(x-e.x,z-e.y),q=r-7*e.z;h+=e.w*Math.exp(-e.z/16)*Math.min(1,e.z/.6)*Math.exp(-Math.pow(q/8,2))*Math.sin(.42*q);});return h;}
const _agO=new T.Object3D();
function aguStep(t){const U=seaMat.uniforms,on=t>=156.3&&t<169;if(!on){if(!AGU.aq)aguAquece();if(AGU.g){AGU.g.visible=AGU.aq>1;if(AGU.aq>1){AGU.aq--;AGU.U.uS.value=-1e6;AGU.p.visible=AGU.b.visible=AGU.f.visible=true;}}U.uE1.value.set(0,0,0,0);U.uE2.value.set(0,0,0,0);U.uE3.value.set(0,0,0,0);U.uF.value.set(0,0,0,0);U.uG.value.set(0,0,0,0);U.uEq.value.set(0,0,0,0);entStep(t);return;}
 aguInit();AGU.g.visible=true;const s=RUPS(t),sl=s-RUPS(AGU.SL),fi=s-RUPS(AGU.FI),x01=x=>Math.max(0,Math.min(1,x)),anel=(V4,s0,x,z,amp)=>{const e=s-s0;if(e<=0)V4.set(0,0,0,0);else V4.set(x,z,e*.9,amp*(1-smo(t,161.9,162.45)));};
 AGU.U.uS.value=s;AGU.U.uN.value=S.nf;AGU.U.uPx.value=R.domElement.height/(2*Math.tan(cam.fov*PI/360));{const f=scene.fog;AGU.U.uFd.value=f?f.density:0;if(f)AGU.U.uFc.value.copy(f.color);}AGU.p.visible=t<161.9;AGU.b.visible=t>159.5;
 /* ondas em anel: chaminés, popa batendo de volta, popa sumindo e a água que volta para cima */
 anel(U.uE1.value,RUPS(AGU.SL),-82,0,1.25);anel(U.uE2.value,RUPS(AGU.FI)-1.2,AGU.xm,AGU.zm,1.1);
 if(fi>1.2)anel(U.uE3.value,RUPS(AGU.FI)+1.2,AGU.xm+5,AGU.zm-4,1.5);else{let m=null;AGU.ch.forEach(q=>{const z=q.hits.reduce((a,b)=>!a||b[3]>a[3]?b:a,null);if(z&&q.s0+z[0]<s&&(!m||q.s0+z[0]>m[0]))m=[q.s0+z[0],z[1],z[2],z[3]];});if(m)anel(U.uE3.value,m[0],m[1],m[2],Math.min(1.35,m[3]*.13)*Math.exp(-(s-m[0])*.08)*(1-x01((s-RUPS(159.6))/3)));else U.uE3.value.set(0,0,0,0);}
 /* mancha de espuma: larga quando a popa bate, fecha em volta do casco no mergulho, cresce e se desfaz em renda depois que ele some */
 const c=aguCorte(t),k=smo(t,158.62,159.5),a=-130+(c[0]+130)*k,b=-28+(c[1]+28)*k,p=x01(sl/.7),da=Math.exp(-Math.max(0,sl)/8),am=smo(t,159.3,160.35),fd=Math.max(0,fi);
 const amt=sl<=0?0:Math.max(p*da*1.05,.35*p*(1-am),am*1.25)*Math.exp(-fd/15)*(1-smo(t,162,162.45)),rad=(20-4*k+6*am)+26*(1-Math.exp(-fd/7));
 U.uEq.value.set(0,0,0,0);U.uF.value.set(a,b,rad,amt*.62);U.uG.value.set(x01(Math.max((sl-3)/9*(1-am),(fi-1.5)/9)),c[2],.0+1.5*am*Math.exp(-Math.pow(Math.max(0,fi+.6)/1.3,2)),Math.min(1.5,p*da*.8+am*.75+1.1*smo(fi,.2,1.4)*Math.exp(-fd/5)));
 entStep(t);/* até a popa bater de volta, a espuma e os anéis são os da proa que afunda */
 /* destroços: puxados para dentro enquanto a popa desce, empurrados para fora pela água que volta */
 AGU.f.visible=t<161.9;if(AGU.f.visible){AGU.F.forEach((q,i)=>{const w=s-q.s;_agO.scale.setScalar(0);if(w>0){const pu=.42*am*(1-smo(fi,-.4,1.2)),em=1+.16*smo(fi,.4,7),r=q.r*(1-pu)*em,an=q.a+.5*pu*(1-q.h)+.03*w*(q.h-.5),x=AGU.xm+Math.cos(an)*r*1.15,z=AGU.zm+Math.sin(an)*r,up=1-Math.exp(-w*1.9)*Math.cos(w*3.1);_agO.position.set(x,WL-3+3*up-.04+aguOnda(x,z)+.09*Math.sin(w*1.3+i),z);_agO.rotation.set(.13*Math.sin(w*1.1+i)+.9*Math.exp(-w*1.4),q.a*3+w*.05*(q.h-.5),.11*Math.cos(w*.9+i*2)+1.2*Math.exp(-w*1.5)*(q.h-.5));_agO.scale.copy(q.sc);}_agO.updateMatrix();AGU.f.setMatrixAt(i,_agO.matrix);});AGU.f.instanceMatrix.needsUpdate=true;}}
/* as contas e o desenho das gotas ficam prontos aos poucos logo que a aba abre, para a cena não engasgar quando a primeira chaminé cai */
/* entrega à placa de vídeo, num quadro minúsculo fora da tela, o interior que só aparece na ruptura */
function aguMostra(L){L=L.filter(Boolean);if(!L.length)return;const h=[],fc=[],bota=(o,v)=>{h.push([o,o.visible]);o.visible=v;},rt=new T.WebGLRenderTarget(64,64),f=scene.fog;rt.texture.encoding=R.outputEncoding;try{scene.children.forEach(c=>{if(c!==root&&!c.isLight&&L.indexOf(c)<0)bota(c,false);});items.forEach(it=>bota(it.o,L.indexOf(it.o)>=0));L.forEach(o=>{bota(o,true);o.traverse(c=>{fc.push([c,c.frustumCulled]);c.frustumCulled=false;});});if(L[0]===bedG)scene.fog=uwF;R.setRenderTarget(rt);R.render(scene,cam);}catch(e){}finally{R.setRenderTarget(null);scene.fog=f;h.reverse().forEach(q=>q[0].visible=q[1]);fc.forEach(q=>q[0].frustumCulled=q[1]);rt.dispose();}}
function aguAquece(){AGU.aq=1;const L=[],fila=[()=>{/* gelo e rasgo da batida: montados antes, para a colisão não travar */colChips(COL_HIT+.3);geloStep(COL_HIT+.3);aguMostra([COLCH.g,GEL.m,gash]);const t=S.tab==='sink'?sk.t:-9;colChips(t);geloStep(t);}].concat(funIt.map((_,i)=>()=>{L[i]=chmSim(i);if(i===3&&!AGU.ch)AGU.ch=L;})).concat(()=>{aguInit();AGU.aq=4;},()=>{entInit();ENT.aq=4;},()=>{if(GL){pcoInit();POC2.aq=4;}},()=>{WRK.build&&GL&&WRK.build();aguMostra([WRK.g.B,WRK.g.S]);},...['caldeira','maquina','fundo'].map(id=>()=>aguMostra(items.filter(i=>i.id===id).map(i=>i.o))),()=>aguMostra([bedG]),()=>{if(GL&&CBO.o){antParte();const vez=()=>{if(!antPasso(7))fila.unshift(vez);else antInit();};fila.unshift(vez);}}),vai=()=>{if(S.tab!=='sink'){AGU.aq=0;return;}fila.shift()();if(fila.length)setTimeout(vai,ANT.it&&!ANT.Q?24:120);};setTimeout(vai,900);}
function aguReset(){chmVolta();if(AGU.g)AGU.g.visible=false;if(ENT.g)ENT.g.visible=false;['uE3','uF','uG'].forEach(k=>seaMat.uniforms[k].value.set(0,0,0,0));}
CMD.naufAgua=AGU;
