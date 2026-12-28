/* ================= TUBO DO LEME =================
   Por onde a madre do leme entra no casco há uma abertura de verdade. Ela continua ali, mas por dentro era oca e mostrava o avesso do tabuado do convés. Ganhou o forro
   que faltava: paredes e teto pretos que nascem na chapa em volta do vão e escurecem para cima. */
(function(){if(!GL)return;try{root.updateMatrixWorld(true);const hS=root.getObjectByName('G_hullS'),ref=root.getObjectByName('M_hullS');if(!hS||!ref)return;const H=[],W=root.matrixWorld,Mi=new T.Matrix4().copy(W).invert(),rc=new T.Raycaster(),v=new T.Vector3(),up=new T.Vector3(0,1,0).transformDirection(W);
 root.traverse(o=>{if(o.isMesh&&/_liso$/.test(o.name))H.push(o);});
 const X0=-123.35,X1=-120.75,Z=1.55,YT=21.2,P=[],n=10;for(let i=0;i<n;i++)P.push([X1+(X0-X1)*i/n,Z]);for(let i=0;i<n;i++)P.push([X0,Z-2*Z*i/n]);for(let i=0;i<n;i++)P.push([X0+(X1-X0)*i/n,-Z]);for(let i=0;i<n;i++)P.push([X1,-Z+2*Z*i/n]);
 /* pé de cada parede: logo acima da chapa, por dentro do casco */
 const pe=P.map(([x,z])=>{rc.set(v.set(x,12,z).applyMatrix4(W),up);const y=rc.intersectObjects(H,false).map(h=>v.copy(h.point).applyMatrix4(Mi).y).filter(y=>y>15.5&&y<21);return y.length?Math.min(...y)+(x>-121.6?.32:.05):18.6;});
 const pos=[],cor=[],ix=[],m=P.length,L=[0,.25,.6,1];L.forEach(k=>P.forEach(([x,z],i)=>{pos.push(x,pe[i]+(YT-pe[i])*k,z);const c=.010*(1-k)*(1-k)+.0025;cor.push(c,c,c*1.08);}));for(let j=0;j<L.length-1;j++)for(let i=0;i<m;i++){const a=j*m+i,b=j*m+(i+1)%m;ix.push(a,b,a+m,b,b+m,a+m);}
 const t=pos.length/3;pos.push((X0+X1)/2,YT,0);cor.push(.002,.002,.002);for(let i=0;i<m;i++)ix.push(t,(L.length-1)*m+i,(L.length-1)*m+(i+1)%m);
 /* antepara de vante: fecha o vão entre o cadaste e as duas abas do casco, por onde se via o porão de baixo */
 {const b=pos.length/3,S_=[[16.7,.50],[17,.64],[17.4,.70],[17.8,.94],[18.1,1.36],[18.4,1.52],[19,1.52]];S_.forEach(([y,z])=>{pos.push(X1,y,z,X1,y,-z);cor.push(.011,.011,.012,.011,.011,.012);});for(let i=0;i<S_.length-1;i++){const a=b+i*2;ix.push(a,a+1,a+2,a+1,a+3,a+2);}}
 const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(pos,3));g.setAttribute('color',new T.Float32BufferAttribute(cor,3));g.setIndex(ix);g.applyMatrix4(new T.Matrix4().copy(hS.matrixWorld).invert().multiply(W));g.computeVertexNormals();g.computeBoundingSphere();
 const mt=new T.MeshBasicMaterial({vertexColors:true,side:DS,clippingPlanes:CLIP}),o=new T.Mesh(g,mt);o.name='POPA_tubo';o.userData=Object.assign({},ref.userData,{edge:null,real:mt,noEdge:true});hS.add(o);o.updateMatrixWorld(true);meshes.push(o);const id=o.userData.pid;if(id&&byPart[id])byPart[id].push(o);
}catch(e){console.warn('tubo do leme',e);}})();

/* ================= ÁGUA EM MOVIMENTO, VISTA DE BAIXO =================
   Bolhas e turbulência calculadas na placa de vídeo, a partir do que o navio está fazendo:
   - hélices: cada pá solta um fio de bolhas em espiral. O passo da espiral sai da rotação e da velocidade da água; parou a máquina, o rastro se desfaz; máquina à ré, ele corre para vante.
     A central só trabalha com a turbina;
   - costado: bolhas da onda de proa descem um pouco e correm para ré na velocidade do navio;
   - leme: desvia o jato da hélice central, solta água agitada do lado de sotavento e um rolo de bolhas pela borda de ré, tanto mais forte quanto maior o ângulo e a velocidade.
   É uma representação visual, não uma simulação de fluidos. */
const AGS={n:0,Dw:0,Dc:0,Dh:0,Kw:0,Kc:0,Kh:0,Kr:0,qw:.55,qc:1,sw:1,rd:0,t:0};
(function(){const f=SHD.mob?.5:1,Q=[],add=(n,tp,a,b)=>{n=Math.round(n*f);for(let i=0;i<n;i++)Q.push([tp,typeof a==='function'?a(i):a,typeof b==='function'?b(i):b]);};
 for(let h=0;h<3;h++){add(h===2?1050:1350,0,h,i=>i%3);add(800,1,h,i=>i%3);add(130,2,h,0);add(200,3,h,0);}
 add(2200,4,i=>i%2?1:-1,0);add(1300,5,0,0);add(70,6,0,0);
 const n=Q.length,S4=new Float32Array(n*4),K3=new Float32Array(n*3);Q.forEach((q,i)=>{for(let e=0;e<4;e++)S4[i*4+e]=Math.random();K3[i*3]=q[0];K3[i*3+1]=q[1];K3[i*3+2]=q[2];});
 const g=new T.BufferGeometry();g.setAttribute('position',new T.BufferAttribute(new Float32Array(n*3),3));g.setAttribute('aS',new T.BufferAttribute(S4,4));g.setAttribute('aK',new T.BufferAttribute(K3,3));
 const U={uHW:seaMat.uniforms.uHW,uT:{value:0},uPx:{value:600},uD:{value:new T.Vector3()},uA:{value:new T.Vector2()},uQ:{value:new T.Vector2()},uK4:{value:new T.Vector4()},uW:{value:new T.Vector3()},uSg:{value:new T.Vector2(1,1)},uR:{value:0},uCv:{value:0},uLu:{value:1},uO:{value:0},uFg:{value:new T.Color()}};
 const m=new T.ShaderMaterial({uniforms:U,transparent:true,depthWrite:false,vertexShader:`
attribute vec4 aS;attribute vec3 aK;uniform sampler2D uHW;uniform float uT,uPx,uR,uCv,uO;uniform vec3 uD,uW;uniform vec2 uA,uQ,uSg;uniform vec4 uK4;varying vec4 vD;varying vec3 vC;
const float WL_=${WL.toFixed(2)};
float hw(float x){float k=clamp((x+135.)/5.,0.,54.);return texture2D(uHW,vec2((k+.5)/55.,.5)).r*16.*smoothstep(138.5,133.,abs(x));}
void main(){float tp=aK.x,al=0.,sz=.05,W=uW.x,s,tr=tan(clamp(uR,-.62,.62));vec3 p=vec3(0.);
 vec3 nz=vec3(sin(aS.y*61.+uT*(.7+aS.z)),sin(aS.z*73.+uT*(.9+aS.w)),sin(aS.w*67.+uT*(.6+aS.y)));
 if(tp<3.5){float c=step(1.5,aK.y),hd=aK.y<.5?-1.:1.,R=mix(3.55,2.55,c),Len=tp<.5?38.:tp>2.5?26.:mix(66.,48.,c),K=mix(uK4.x,uK4.y,c),sg=mix(uSg.x,uSg.y,c);W=mix(uW.x,uW.y,c);
  vec3 o=aK.y<.5?vec3(-110.7,3.16,-6.45):aK.y<1.5?vec3(-110.7,3.16,6.46):vec3(-118.9,3.63,0.);s=mod(aS.x*Len+mix(uD.x,uD.y,c),Len);
  float th=hd*(mix(uA.x,uA.y,c)-s*mix(uQ.x,uQ.y,c)),u=s/Len,r;
  if(tp<.5){r=R*(.98-.10*smoothstep(0.,9.,s))+s*.012;{float g=aS.z+aS.w-1.;th+=aK.z*2.0944+g*(.04+s*.020);r+=(aS.w-aS.z)*(.05+s*.034);}sz=.020+.060*aS.y*aS.y+.0012*s;al=1.;}
  else if(tp<1.5){r=R*sqrt(aS.z)*(.92+.012*s);th=th*.42+aK.z*2.0944+aS.w*6.283;sz=.016+.045*aS.y*aS.y;al=.6;}
  else if(tp<2.5){r=R*.78*sqrt(aS.z);th=th*.3+aS.w*6.283;sz=1.1+1.3*aS.y+.062*s;al=.12*smoothstep(0.,6.,s);}
  else{r=.10+.012*s+.10*aS.z;th=th*1.6+aS.w*6.283;sz=.02+.045*aS.y;al=.9;}
  p=o+vec3(-s*sg,r*cos(th),r*sin(th))+nz*(.012+.0135*s);p.y+=s*.016+aS.y*aS.y*s*.022;
  /* leme: o jato central se divide na chapa e sai virado; os laterais sentem pouco */
  float dd=max(0.,-121.5-p.x);if(dd>0.){float w=mix(.2,1.,c),of=tr*(min(dd,4.6)+max(dd-4.6,0.)*.62)*w;p.z+=of+c*sign(aS.z-.5)*.30*smoothstep(0.,1.,dd)*smoothstep(9.,4.,dd);p+=nz.zxy*abs(tr)*w*min(dd,16.)*.07;}
  al*=K*smoothstep(0.,.35,s)*pow(1.-u,1.35);}
 else if(tp<4.5){float Len=268.;s=mod(aS.x*Len+uD.z,Len);float x=134.-s,w=hw(x),q=aS.y*aS.y;W=uW.z;p=vec3(x,WL_-.45-q*(.5+min(s,150.)*.021)+nz.x*.12,aK.y*(w+.10+aS.z*(.25+s*.010)+nz.y*.08));sz=.018+.055*aS.w*aS.w;al=uK4.z*mix(.95,.42,smoothstep(0.,190.,s))*smoothstep(.5,4.,s)*smoothstep(268.,240.,s)*(1.-.5*q)*step(.05,w);}
 else{/* leme */float Len=36.;s=mod(aS.x*Len+uD.y,Len);W=uW.y;float y=1.4+8.9*aS.y,k=(y-7.)/7.4,c=4.7*sqrt(max(.05,1.-k*k)),sr=sin(uR),cr=cos(uR),ar=abs(sr),lee=-sign(sr+1e-5);
  float ini=step(aS.w,.5);/* metade nasce na aresta de vante, do lado de sotavento; a outra, na borda de ré */
  float a=min(s,c),b=max(s-c,0.);vec2 q=ini>.5?vec2(-121.55-a*cr,a*sr):vec2(-121.55-c*cr,c*sr);if(ini<.5)b=s;
  p=vec3(q.x-b,y,q.y+tr*b*.55);if(ini>.5){float bo=(.36+.16*s*aS.z)*ar*1.6;p.z+=lee*cr*bo;p.x+=lee*sr*bo;}
  float an=b*.62*lee+aS.z*6.283,rr=(.10+.075*b)*(.25+1.7*ar);p.y+=sin(an)*rr+s*.02;p.z+=cos(an)*rr;p+=nz*(.015+.02*s*(.3+ar));
  sz=tp<5.5?.018+.06*aS.z*aS.z:.9+.09*s;al=(tp<5.5?.95:.085)*uK4.w*pow(1.-s/Len,1.3)*smoothstep(0.,.3,s)*mix(1.,step(.03,ar),ini);}
 {float dw=max(0.,-110.-p.x);p.z+=clamp(uCv*dw*dw*.5,-dw*.9,dw*.9);}
 al*=smoothstep(WL_-.18,WL_-.75,p.y)*uO;vec4 mv=modelViewMatrix*vec4(p,1.);float d=-mv.z,big=step(.6,sz);al*=exp(-length(mv.xyz)*.0125);
 if(d<.35||al<.004){gl_Position=vec4(2.,2.,2.,1.);gl_PointSize=0.;vD=vec4(0.);vC=vec3(1.,0.,0.);return;}
 float px=sz*2.*uPx/d;al*=min(1.,px/1.5);px=max(px,1.5);
 /* risco de movimento: o ponto se alonga no sentido em que a água corre na tela */
 vec4 mv2=modelViewMatrix*vec4(p-vec3(W*.030,0.,0.),1.);vec2 dv=(mv2.xy/max(.3,-mv2.z)-mv.xy/d)*uPx;float l=(1.-big)*min(length(dv),px*3.4+5.);
 gl_Position=projectionMatrix*mv;gl_PointSize=min(px+l,big>.5?220.:46.);vC=vec3(length(dv)>.01?normalize(dv):vec2(1.,0.),(px+l)/px);vD=vec4(al/(1.+.35*l/px),px,big,aS.y);}`,
 fragmentShader:`uniform float uLu;uniform vec3 uFg;varying vec4 vD;varying vec3 vC;
void main(){vec2 q=(gl_PointCoord-.5)*2.;q.y=-q.y;vec2 e=vec2(dot(q,vC.xy),dot(q,vec2(-vC.y,vC.x))*vC.z);float r=length(e);if(r>1.)discard;
 float a;vec3 c=vec3(.74,.89,.93);
 if(vD.z>.5){a=(1.-r)*(1.-r)*(1.+r);c=mix(uFg*2.1+.05,vec3(.52,.74,.79),.55);}
 else{a=smoothstep(1.,.25,r);float b=smoothstep(6.,13.,vD.y)*step(vC.z,1.9);/* de perto a bolha tem casca clara, miolo transparente e um brilho */float anel=smoothstep(.45,.85,r)*smoothstep(1.,.88,r),br=smoothstep(.30,.05,length(e-vec2(-.32,.36)));a=mix(a,.16+.75*anel+br,b);c+=br*b*.25;}
 gl_FragColor=vec4(mix(uFg,c,.35+.65*uLu),a*vD.x*(.45+.55*uLu));}`});
 const p=new T.Points(g,m);p.name='AGUA_submersa';p.frustumCulled=false;p.visible=false;p.renderOrder=3;p.userData.noPick=true;root.add(p);AGS.n=n;AGS.p=p;AGS.U=U;
 /* k: quanto a câmera está dentro d'água */
 CMD.agua=(dt,k)=>{const A=AGS,run=S.run?dt:0,v=sim.kn*.5144,w=sim.rpm/60*2*PI,wc=sim.trpm/60*2*PI,Ww=v+sim.rpm/75*4.4,Wc=v+sim.trpm/165*5,ap=(a,b,s,d)=>a+(b-a)*(1-Math.exp(-run*(b>a?s:d)));
  A.Dw=(A.Dw+Math.max(.12,Math.abs(Ww))*run)%3168;A.Dc=(A.Dc+Math.max(.12,Math.abs(Wc))*run)%1728;A.Dh=(A.Dh+Math.abs(v)*run)%268;A.t=(A.t+run)%6283.185;
  A.Kw=ap(A.Kw,Math.min(1,Math.pow(Math.abs(sim.rpm)/62,1.25)),1.1,.28);A.Kc=ap(A.Kc,Math.min(1,Math.pow(Math.abs(sim.trpm)/140,1.25)),1.1,.28);A.Kh=ap(A.Kh,Math.min(1,v*v/95),.8,.35);
  const rd=rudder?rudder.rotation.y:0,ar=Math.abs(Math.sin(rd)),fl=Math.min(1,(Math.max(0,v)+3.5*A.Kc)/10);A.Kr=ap(A.Kr,fl*Math.min(1,.05+Math.pow(ar*2.3,1.15)),2.2,.7);A.rd=rd;
  const lim=(o,V)=>Math.max(-1.7,Math.min(1.7,o/Math.max(.8,Math.abs(V))));A.qw+=(lim(w,Ww)-A.qw)*Math.min(1,run*1.2);A.qc+=(lim(wc,Wc)-A.qc)*Math.min(1,run*1.2);if(A.Kw<.06||sim.rpm*A.sw>0)A.sw=sim.rpm<-1||Ww<-.3?-1:1;
  seaMat.uniforms.uRd.value=Math.sin(rd)*Math.min(1,Math.abs(v)/9)*(v<0?-.4:1);
  p.visible=k>.01&&!S.bp&&root.visible;if(!p.visible)return;U.uT.value=A.t;U.uPx.value=R.domElement.height/(2*Math.tan(cam.fov*PI/360));U.uD.value.set(A.Dw,A.Dc,A.Dh);U.uA.value.set(sim.ang%(2*PI),sim.tang%(2*PI));U.uQ.value.set(A.qw,A.qc);U.uK4.value.set(A.Kw,A.Kc,A.Kh,A.Kr);
  U.uW.value.set(Ww,Wc,v);U.uSg.value.set(A.sw,1);U.uR.value=rd;U.uCv.value=Math.abs(v)>.6?nav.rate/v:0;U.uLu.value=1-.7*S.nf;U.uO.value=k;U.uFg.value.copy(fogN.color);};
})();
