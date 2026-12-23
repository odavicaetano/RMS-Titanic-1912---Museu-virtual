
/* ================= LUNETAS =================
   Duas lunetas de latão, uma na cabine de oficial e outra na mesa do comandante. O toque leva o instrumento da mesa ao olho; a vista é a mesma cena, desenhada
   com campo estreito e passada por uma lente: círculo, leve deformação na borda e um fio violeta de aberração. Andar, Esc ou "Fechar" devolvem a peça à mesa.
   As duas peças e o lugar delas são reconstrução: não há inventário destas mesas. */
const LUN={o:null,t:0,dir:0,z:0,U:null};
const lunGeo=()=>{const B=0xc9a24a,D=0x9a7830;return[[fnC(.0235,.0285,.19,30),0x2c1a10,0,0,-.075,PI/2],[fnC(.0305,.031,.034,30),B,0,0,-.178,PI/2],[new T.TorusGeometry(.0295,.0026,8,30),D,0,0,-.196],[fnC(.0255,.0255,.014,30),B,0,0,.024,PI/2],[fnC(.0265,.0265,.004,30),D,0,0,.031,PI/2],[fnC(.0195,.0195,.1,28),B,0,0,.08,PI/2],[fnC(.0215,.0215,.01,28),D,0,0,.13,PI/2],[fnC(.0155,.0155,.07,26),B,0,0,.168,PI/2],[fnC(.021,.0165,.024,26),0x15110e,0,0,.212,PI/2],[fnC(.0265,.0265,.002,28),0x26364c,0,0,-.1965,PI/2],[fnC(.011,.011,.002,18),0x26364c,0,0,.2245,PI/2]];};
/* look: ponto da sala para onde a vista vai enquanto o instrumento sobe (uma janela) */
function lunMake(g,x,y,z,ry,look,ok){const o=dtMv(g,lunGeo(),x,y+.0315,z,ry);o.material=LUN.m||(LUN.m=new T.MeshStandardMaterial({vertexColors:true,roughness:.78,side:DS}));o.userData.rot=1;o.userData.lun={p:o.position.clone(),q:o.quaternion.clone(),look};tqTap(o,()=>lunGo(o),ok);const s=tqSpot(g,x,y+.05,z,.1,.1,.46,()=>lunGo(o),ok);s.rotation.y=ry;return o;}
const _lunV=new T.Vector3(),_lunQ=new T.Quaternion(),_lunP=new T.Quaternion(),_lunW=new T.Vector3();
function lunGo(o){if(LUN.o||NG.g||!S.fp||S.strLock||S.pianoLock||S.gavea)return;const L=o.userData.lun;Object.assign(LUN,{o,t:0,dir:1,z:0,p0:F.p.clone(),v:S.visit,w:S.walk,own:false});keys.w=keys.a=keys.s=keys.d=false;
 /* rumo da janela, no mesmo referencial do olhar */o.parent.localToWorld(_lunV.fromArray(L.look));if(!S.visit)root.worldToLocal(_lunV);_lunV.sub(_lunW.set(F.p.x,F.p.y+(F.eye||1.62),F.p.z));let y=Math.atan2(-_lunV.x,-_lunV.z);while(y-F.yaw>PI)y-=2*PI;while(y-F.yaw<-PI)y+=2*PI;LUN.y0=F.yaw;LUN.p1=F.pitch;LUN.yt=y;LUN.pt=Math.atan2(_lunV.y,Math.hypot(_lunV.x,_lunV.z));
 tqSnd([['n',.12,900,.05],['n',.2,2600,.035,.35],['t',1480,.1,'triangle',.012,.62]]);
 lunUI();lunBtn(()=>lunOff());}
function lunUI(){if(!LUN.b){const st=document.createElement('style');st.textContent='#lunX{position:fixed;right:10px;top:calc(12px + env(safe-area-inset-top,0px));z-index:62;width:44px;height:44px;padding:0;border-radius:50%;border:1px solid rgba(201,162,74,.6);background:rgba(10,17,32,.88);color:#f0dfb2;display:flex;align-items:center;justify-content:center;cursor:pointer;opacity:0;pointer-events:none;transition:opacity .3s}#lunX.on{opacity:1;pointer-events:auto}#lunX:focus-visible{outline:2px solid #f6e6b8;outline-offset:2px}#lunX svg{width:19px;height:19px;fill:none;stroke:currentColor;stroke-width:1.9;stroke-linecap:round}body.lunOn #top,body.lunOn #labels,body.lunOn #hint,body.lunOn #kbHint,body.lunOn #where{visibility:hidden}';document.head.appendChild(st);const b=LUN.b=document.createElement('button');b.type='button';b.id='lunX';b.title='Fechar';b.setAttribute('aria-label','Fechar');b.innerHTML='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18"/></svg>';document.body.appendChild(b);b.addEventListener('click',e=>{e.stopPropagation();if(LUN.x)LUN.x();});addEventListener('keydown',e=>{if(e.key==='Escape'&&LUN.x){LUN.x();e.preventDefault();e.stopImmediatePropagation();}},true);}}
/* o mesmo botão "Fechar" serve à luneta e à quadra */
function lunBtn(fn){LUN.x=fn;document.body.classList.toggle('lunOn',!!fn);const b=LUN.b;if(b)b.classList.toggle('on',!!fn);}
function lunOff(){if(LUN.dir<0||!LUN.o)return;LUN.dir=-1;lunBtn(null);tqSnd([['n',.2,2400,.03],['n',.1,700,.07,.75]]);}
function lunEnd(){const o=LUN.o;if(!o)return;const L=o.userData.lun;o.position.copy(L.p);o.quaternion.copy(L.q);o.visible=true;LUN.o=null;LUN.z=0;LUN.dir=0;if(LUN.x)lunBtn(null);if(S.fp){cam.fov=F.fov;cam.updateProjectionMatrix();}}
function lunStep(dt){if(!LUN.o)return;if(S.visit!==LUN.v||S.walk!==LUN.w||!S.fp||NG.g){lunEnd();return;}if(ptr.size)LUN.own=true;if(LUN.dir>0&&(keys.w||keys.a||keys.s||keys.d||Math.hypot(F.p.x-LUN.p0.x,F.p.z-LUN.p0.z)>.05))lunOff();
 LUN.t=Math.max(0,Math.min(1.9,LUN.t+dt*(LUN.dir>0?1:-1.35)));LUN.z=Math.max(0,Math.min(1,(LUN.t-.85)/.95));if(LUN.dir>0&&!LUN.own&&LUN.t<1.35){const k=tqE(Math.min(1,LUN.t/1.3));F.yaw=LUN.y0+(LUN.yt-LUN.y0)*k;F.pitch=LUN.p1+(LUN.pt-LUN.p1)*k;}if(LUN.dir<0&&LUN.t<=0)lunEnd();}
/* chamada depois de a câmera estar pronta: põe a luneta na linha do olho e estreita o campo */
function lunCam(){const o=LUN.o;if(!o)return;const L=o.userData.lun,k=tqE(Math.min(1,LUN.t/.95)),q=o.parent;q.updateWorldMatrix(true,false);_lunW.set(.0,-.012-.05*(1-k),-.44+.17*k).applyQuaternion(cam.quaternion).add(cam.position);q.worldToLocal(_lunW);o.position.lerpVectors(L.p,_lunW,k);o.position.y+=.07*Math.sin(PI*k);q.getWorldQuaternion(_lunP).invert().multiply(cam.quaternion);o.quaternion.copy(L.q).slerp(_lunP,k);
 const z=LUN.z;o.visible=z<.5;const a=cam.aspect||1,fw=z<.5?F.fov:Math.atan(Math.tan(4.6*PI/180)*Math.max(1,1/a)/.9)*360/PI;if(Math.abs(cam.fov-fw)>.004){cam.fov=fw;cam.updateProjectionMatrix();}}
/* desenho com lente; devolve false quando não há luneta em uso */
function lunRender(){if(!LUN.o||LUN.z<=0)return false;const sz=R.getDrawingBufferSize(_lunS);if(!LUN.rt){const ms=R.capabilities.isWebGL2&&T.WebGLMultisampleRenderTarget;LUN.rt=new (ms||T.WebGLRenderTarget)(sz.x,sz.y,{minFilter:T.LinearFilter,magFilter:T.LinearFilter,format:T.RGBAFormat});LUN.rt.texture.encoding=R.outputEncoding;
  LUN.U={tD:{value:LUN.rt.texture},uA:{value:1},uR:{value:2},uK:{value:0}};LUN.sc=new T.Scene();LUN.c=new T.OrthographicCamera(-1,1,1,-1,0,1);const m=new T.Mesh(new T.PlaneGeometry(2,2),new T.ShaderMaterial({uniforms:LUN.U,depthTest:false,depthWrite:false,vertexShader:'varying vec2 vU;void main(){vU=uv;gl_Position=vec4(position.xy,0.,1.);}',
   fragmentShader:'uniform sampler2D tD;uniform float uA,uR,uK;varying vec2 vU;vec2 at(vec2 p){return p/(vec2(uA,1.)*2.)+.5;}void main(){vec2 p=(vU-.5)*vec2(uA,1.)*2.;float r=length(p)/(min(uA,1.)*uR),q=r*r;vec2 d=p*(1.+uK*.085*q*q);float ca=uK*.011*q*q;'+
    'vec3 c=vec3(texture2D(tD,at(d*(1.+ca))).r,texture2D(tD,at(d)).g,texture2D(tD,at(d*(1.+ca*1.5))).b);float e=smoothstep(.78,1.,r)*uK;c=mix(c,c*vec3(.94,.8,1.05)+vec3(.045,.0,.085),e*.75);c*=1.-.34*uK*smoothstep(.55,1.,r);'+
    'float m=1.-smoothstep(.978,1.,r);vec3 b=vec3(.012,.01,.012)+vec3(.09,.062,.03)*uK*smoothstep(1.075,1.02,r)*smoothstep(1.,1.02,r);gl_FragColor=vec4(mix(b,c,m),1.);}'}));m.frustumCulled=false;LUN.sc.add(m);}
 if(LUN.rt.width!==sz.x||LUN.rt.height!==sz.y)LUN.rt.setSize(sz.x,sz.y);const z=LUN.z,U=LUN.U;U.uA.value=sz.x/sz.y;/* a escuridão do tubo fecha até a ocular e volta a abrir já com o campo estreito */U.uR.value=z<.5?2.6-2.42*tqE(z*2):.18+.72*tqE(z*2-1);U.uK.value=z<.5?0:tqE(z*2-1);
 R.setRenderTarget(LUN.rt);R.render(scene,cam);R.setRenderTarget(null);R.render(LUN.sc,LUN.c);return true;}
const _lunS=new T.Vector2();
enrich('oficial',g=>lunMake(g,.43,.781,-.885,1.32,[-1.67,1.47,-.17]));
enrich('capitao',g=>lunMake(g,-1.08,.781,-1.12,1.2,[-2.23,1.8,-2.1],()=>S.walk==='ponte'&&F.p.x>56&&F.p.x<64.5&&F.p.z>2.5&&F.p.z<7&&F.p.y>28));

/* ---- relógios-mestres da sala de cartas ----
   O sistema Magneta tinha dois relógios-mestres na sala de cartas. Os exemplares do fabricante em museu são de pêndulo e peso, por isso o pêndulo anda sempre; não há
   fonte para carrilhão nem cuco: quem marcava a hora a bordo era o sino, batido a cada meia hora. Aqui o sino toca baixo, só para quem está nas salas de comando. */
const PEN={L:[],k:-1,h:-1};
function penAdd(g,x,y,z,ry,ph){const a=G(),r=G();a.position.set(x,y,z);a.rotation.y=ry;r.userData.rot=1;a.userData.mv=1;r.add(new T.Mesh(fnMerge([[fnB(.007,.27,.003),0xb8924a,0,-.135,0],[fnC(.042,.042,.007,30),0xc9a24a,0,-.285,.001,PI/2],[new T.TorusGeometry(.037,.002,6,30),0x8a6a2c,0,-.285,.0045],[fnC(.006,.006,.012,10),0x8a6a2c,0,0,0,PI/2],[fnB(.014,.02,.004),0x8a6a2c,0,-.335,0]]),fnMat()));a.add(r);g.add(a);PEN.L.push({r,ph});return a;}
const penIn=()=>S.walk==='ponte'&&!S.visit&&F.p.x>64&&F.p.x<69.2&&F.p.z<-3&&F.p.y>29&&F.p.y<31;
/* sino inglês: um toque a mais a cada meia hora, até oito; o segundo quarto de 2 horas (18h às 20h) recomeça em um */
const penBells=(h,m)=>{const t=h*2+(m>=30?1:0);if(t>=37&&t<=39)return t-36;return t%8||8;};
function penStep(){const on=penIn(),t=performance.now()/1000;if(on){PEN.L.forEach(p=>p.r.rotation.z=.105*Math.sin(t*PI*2/1.07+p.ph));const k=Math.floor(t/(1.07/2));if(k!==PEN.k){PEN.k=k;tqSnd([['n',.014,k%2?3100:2600,.02],['t',k%2?1900:1650,.02,'triangle',.004]]);}}
 const d=new Date(),h=d.getHours()*2+(d.getMinutes()>=30?1:0);if(PEN.h<0)PEN.h=h;if(h!==PEN.h){PEN.h=h;if(S.walk==='ponte'&&!S.visit&&F.p.x>56&&F.p.y>29&&Math.abs(F.p.z)<7&&S.snd&&ac()){const n=penBells(d.getHours(),d.getMinutes());for(let i=0;i<n;i++)setTimeout(()=>{if(S.snd&&ac()&&!sndPlay('bell',.1,5))tone(1180,1.6,'sine',.03);},i*620+(i>>1)*620);}}}
