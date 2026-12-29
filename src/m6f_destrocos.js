/* ===== MÓDULO 6f - destroços: dano do casco e interior visível pela quebra =====
   1) Interior leve: restos dos conveses, divisórias, pés de carneiro e chapas soltas, uma malha só por metade (sem textura). Aparecem também as caldeiras
      (metade de vante) e as máquinas alternativas (metade de ré) que o modelo já tem.
   2) Dano: a malha original não muda. O deslocamento é feito no desenho, só depois que cada metade bate no fundo: a proa cede, a superestrutura
      desaba perto da quebra e a ré, mais destruída, se achata. A borda da quebra fica irregular.
   Base: nos destroços, as caldeiras da sala 2 aparecem na quebra da proa e as máquinas alternativas na quebra da popa; os conveses perto da quebra
   desabaram uns sobre os outros. A posição de cada chapa e divisória é reconstrução. */
const WRK={c:{uCp:{value:new T.Vector4(0,1,0,-1e3)},uCi:{value:new T.Vector4(0,0,0,0)}},u:{uWk:{value:new T.Vector4(0,0,0,0)},uWf:{value:new T.Matrix4()},uWi:{value:new T.Matrix4()}},g:{},on:false};
(function(){if(!GL)return;let sd=11;const R=()=>(sd=(sd*16807)%2147483647)/2147483647,rr=(a,b)=>a+(b-a)*R(),st=(a,b,x)=>{x=Math.max(0,Math.min(1,(x-a)/(b-a)));return x*x*(3-2*x);};
 const mat=new T.MeshStandardMaterial({vertexColors:true,roughness:.95,side:DS,clippingPlanes:CLIP});WRK.mat=mat;
 const build=(s,xE)=>{/* s=1 vante, -1 ré; xE = até onde vai o interior. Na popa para antes da curva final: ali o casco é mais fino que a tabela de seções e as pontas dos conveses furavam o costado */
  const P=[],C=[],I=[],c=new T.Color(),vt=(x,y,z,h,k)=>{c.setHex(h).multiplyScalar(k===undefined?1:k);P.push(x,y,z);C.push(c.r,c.g,c.b);return P.length/3-1;};
  const quad=(a,b,d,e)=>I.push(a,b,d,b,e,d);
  /* perto da quebra os conveses cedem uns sobre os outros */
  const near=x=>1-st(0,15,(x-XS)*s),sag=(x,y,z)=>y-(y>9.5?near(x)*(y-9)*.3*(1+.25*Math.sin(z*.5+y)):0);
  const half=(x,y)=>y<21.6?Math.max(.4,hb(x,y)-.28):Math.min(13.6,Math.max(.4,hb(x,21.4)-.6));
  const box=(x,y,z,l,h,w,ry,rz,hex)=>{const e=new T.Euler(0,ry,rz,'YXZ'),v=new T.Vector3(),b=P.length/3;for(let i=0;i<8;i++){v.set((i&1?.5:-.5)*l,(i&2?.5:-.5)*h,(i&4?.5:-.5)*w).applyEuler(e);vt(x+v.x,y+v.y,z+v.z,hex,i&2?1:.72);}[[0,1,2,3],[4,6,5,7],[0,4,1,5],[2,3,6,7],[0,2,4,6],[1,5,3,7]].forEach(q=>quad(b+q[0],b+q[1],b+q[2],b+q[3]));};
  const LV=[10.6,13.2,15.9,18.6,21.3].concat(s>0?[24.1]:[]),xs=[];for(let d=0;d<Math.abs(xE-XS);d+=d<16?2:d<50?5:9)xs.push(XS+s*d);xs.push(xE);
  LV.forEach((y0,li)=>{const NZ=10,row=[];xs.forEach((x0,i)=>{const r=[];if(y0>21&&(x0>60||x0<-75))return;/* no poço de vante não há casa por cima: o convés postiço apareceria */for(let j=0;j<=NZ;j++){const u=j/NZ*2-1,x=i?x0:x0+s*(.3+2.6*R()+li%2),w=half(x,y0),z=u*w;r.push(vt(x,sag(x,y0,z)-(i<4?R()*.3:0),z,j%2?0x6d5a44:0x5a4a39,.75+.4*R()));}row.push(r);});
   for(let i=0;i<row.length-1;i++)for(let j=0;j<NZ;j++){const xm=(xs[i]+xs[i+1])/2,cz=j>=3&&j<=6;
    /* vãos das praças: máquinas (ré) e dutos das caldeiras (vante) */
    if(cz&&(s<0?xm<-31&&xm>-55&&y0<20:(xm<-3&&xm>-11)||(xm>24&&xm<31))&&y0<24)continue;if(i<3&&R()<.12)continue;quad(row[i][j],row[i+1][j],row[i][j+1],row[i+1][j+1]);}
   /* bordo rasgado, vigas e chapas penduradas */
   for(let k=0;k<9;k++){const z=rr(-.9,.9)*half(XS+s*3,y0),x=XS+s*rr(1.2,3.4);box(x,sag(x,y0,z)-rr(.3,.9),z,rr(.05,.12),rr(.7,1.9),rr(.3,1.5),rr(-.4,.4),rr(-.5,.5),R()<.5?0x5b3a28:0x4b4238);}
   for(let k=-3;k<=3;k++){const z=k/3.4*half(XS+s*8,y0);box(XS+s*8.5,sag(XS+s*7,y0,z)-.22,z,13,.26,.14,0,s*near(XS+s*8)*.12,0x4a3a2e);}
   if(y0>21.5||li===LV.length-1&&s<0)return;
   /* divisórias e pés de carneiro que sobraram */
   for(let k=0;k<46;k++){const d=k<22?rr(3,26):rr(26,Math.abs(xE-XS)-14),x=XS+s*d,w=half(x,y0);if(w<4||(y0>21&&x>58))continue;const z=rr(-.86,.86)*w;if(s<0&&x<-30&&x>-56&&Math.abs(z)<6)continue;const al=R()<.55,lean=near(x)*rr(-.5,.5);
    box(x,sag(x,y0,z)+1.12*(1-.35*near(x)),z,al?rr(2,5.5):.1,2.2*(1-.35*near(x)),al?.1:rr(1.6,4),rr(-.06,.06),lean,[0x8b8674,0x7b7462,0x6b5c48][k%3]);}
   for(let d=5;d<Math.abs(xE-XS)-12;d+=d<30?5:10)[-.36,.36].forEach(f=>{const x=XS+s*d,z=f*half(x,y0);if(y0>21&&x>58||s<0&&x<-31&&x>-55&&Math.abs(z)<6)return;box(x,sag(x,y0,z)+1.3*(1-.3*near(x)),z,.16,2.6*(1-.3*near(x)),.16,0,near(x)*.2,0x5d4a3a);});});
  /* entulho no fundo, junto à quebra: chapas, canos e carvão */
  for(let k=0;k<60;k++){const d=rr(.5,k<40?9:24),x=XS+s*d,w=half(x,4),z=rr(-.85,.85)*w;k%3?box(x,2+R()*1.1,z,rr(.5,3),rr(.06,.2),rr(.4,1.8),R()*3,rr(-.5,.5),[0x5b3a28,0x4d443a,0x3a3632][k%3]):box(x,2.2+R(),z,rr(2,5),.16,.16,R()*3,rr(-.3,.3),0x6a4a34);}
  /* anteparas ao fundo das praças, para a vista não atravessar o casco */
  BH.filter(x=>s>0?x>-10&&x<xE-14:x<-50&&x>xE).forEach((x,i)=>{const N=8,H=[1.7,5,9,13,BHTOP[BH.indexOf(x)]],r=H.map(y=>{const q=[];for(let j=0;j<=N;j++)q.push(vt(x,y,(j/N*2-1)*Math.max(.3,hb(x,y)-.2),j%2?0x54483c:0x473c32,.75+.4*R()));return q;});for(let a=0;a<4;a++)for(let j=0;j<N;j++)quad(r[a][j],r[a+1][j],r[a][j+1],r[a+1][j+1]);});
  const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(P,3));g.setAttribute('color',new T.Float32BufferAttribute(C,3));g.setIndex(I);g.computeVertexNormals();const m=new T.Mesh(g,mat);m.frustumCulled=false;m.visible=false;m.userData.noHull=true;root.add(m);return m;};
 WRK.build=()=>{if(WRK.g.B)return;WRK.g.B=build(1,122);WRK.g.S=build(-1,-98);};
 /* deslocamento no desenho: mesmas malhas, mesmos materiais */
 const VH='uniform vec4 uWk,uCi;uniform mat4 uWf,uWi;varying vec3 vWk;\nfloat wkS(float a,float b,float x){x=clamp((x-a)/(b-a),0.,1.);return x*x*(3.-2.*x);}\nvec3 wkD(vec3 p){vec3 d=vec3(0.);if(uWk.y>0.){float u=max(0.,p.y-19.),k=1.-wkS(-24.,24.,p.x);d.y-=2.8*wkS(40.,130.,p.x)+u*(.5*k+.05*(1.+sin(p.x*.23)*sin(p.z*.31+p.x*.05)));d.z+=p.z*.06*k*wkS(3.,14.,p.y);}else{float u=max(0.,p.y-11.),k=wkS(-70.,-26.,p.x);d.y-=u*(.36*k+.07*(1.+sin(p.x*.19+1.)*sin(p.z*.27)));d.z+=p.z*.09*k*wkS(2.,12.,p.y)+u*.14*k;}return d*uWk.x;}\n',
  VB='\nvWk=vec3(0.);if(uWk.y!=0.||uCi.x>0.){vWk=(uWi*mvPosition).xyz;if(uWk.x>0.){mvPosition.xyz+=mat3(uWf)*wkD(vWk);gl_Position=projectionMatrix*mvPosition;}}\n',
  FB='\nif(uWk.y!=0.){float wx=(vWk.x-uWk.z)*uWk.y;if(wx<3.6&&wx<(uWk.w>0.?clamp((uWk.w-vWk.y+vWk.z*.22)/13.,0.,1.):1.)*(1.5+.9*sin(vWk.y*1.7+vWk.z*.6)+.7*sin(vWk.z*1.9-vWk.y*.8)+.5*sin(vWk.y*4.3+vWk.z*2.7)))discard;}\n';
 /* franja molhada e espuma na chapa, rente à linha do mar (m6zl_contato) */
 const CH='uniform vec4 uCi,uCp;float cnH(vec2 p){return fract(sin(dot(p,vec2(41.7,289.3)))*43758.5453);}float cnN(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(cnH(i),cnH(i+vec2(1.,0.)),f.x),mix(cnH(i+vec2(0.,1.)),cnH(i+vec2(1.,1.)),f.x),f.y);}\n',
  CF='if(uCi.x>0.){float ch=dot(uCp.xyz,vWk)+uCp.w;if(ch<2.4&&ch>-1.){float cu=vWk.x+vWk.z*.83+vWk.y*.31,cl=cnN(vec2(cu*.23,uCi.y*.33)),cm=cnN(vec2(cu*.9+3.,uCi.y*.7)),ct=(.12+.95*uCi.x)*(.2+1.35*cl)*(.55+.9*cm);gl_FragColor.rgb*=1.-.34*(1.-smoothstep(ct,ct*1.9+.35,ch))*smoothstep(-1.,-.2,ch);float cg=.6*cnN(vec2(cu*2.3,ch*3.1-uCi.y*.55))+.4*cnN(vec2(cu*6.1+7.,ch*7.3-uCi.y*.9)),ca=(1.-smoothstep(-.1,1.,ch/ct))*min(1.,.30+1.0*uCi.x)*smoothstep(.22,.62,cl*.6+cm*.5);ca*=smoothstep(.70-.38*ca,1.05-.38*ca,cg+.16);gl_FragColor.rgb=mix(gl_FragColor.rgb,mix(vec3(.72,.80,.86),vec3(.125,.16,.21),uCi.z),clamp(ca*smoothstep(-.95,-.05,ch),0.,.8));}}\n';
 WRK.patch=()=>{const seen=new Set();root.traverse(m=>{if(!(m.isMesh||m.isLine)||m.isSkinnedMesh)return;const r=m.userData.real||m.material;(Array.isArray(r)?r:[r]).forEach(mm=>{if(!mm||seen.has(mm)||mm.isShaderMaterial||mm.isRawShaderMaterial)return;seen.add(mm);const o=mm.onBeforeCompile,/* a chave própria do material (recortes de portas) continua valendo: sem ela, dois recortes diferentes dividiam o mesmo shader */key=(Object.prototype.hasOwnProperty.call(mm,'customProgramCacheKey')?mm.customProgramCacheKey():'')+o.toString(),cut=!!(mm.clippingPlanes&&mm.clippingPlanes.length)&&!m.isLine;
   mm.onBeforeCompile=function(sh,rn){o.call(this,sh,rn);if(sh.vertexShader.indexOf('#include <project_vertex>')<0)return;Object.assign(sh.uniforms,WRK.u,WRK.c);sh.vertexShader=VH+sh.vertexShader.replace('#include <project_vertex>','#include <project_vertex>'+VB);
    if(cut)sh.fragmentShader='uniform vec4 uWk;varying vec3 vWk;\n'+CH+sh.fragmentShader.replace('#include <clipping_planes_fragment>','#include <clipping_planes_fragment>'+FB).replace('#include <tonemapping_fragment>',CF+'#include <tonemapping_fragment>');};
   mm.customProgramCacheKey=()=>key+(cut?'|wkc':'|wk');});});};
})();
/* antes de desenhar cada metade: matriz do navio, lado e quanto do dano já aconteceu */
function wrkHalf(s,t){if(!WRK.g.B)return;const u=WRK.u,d=s>0?smo(t,TBL,TBL+1.5):smo(t,TSL-.5,TSL+1.3);u.uWk.value.set(d,s,XS,rupK(t));cam.updateMatrixWorld();u.uWf.value.multiplyMatrices(cam.matrixWorldInverse,root.matrixWorld);u.uWi.value.copy(u.uWf.value).invert();WRK.g.B.visible=s>0;WRK.g.S.visible=s<0;}
function wrkEnd(){if(!WRK.g.B)return;WRK.u.uWk.value.set(0,0,0,0);WRK.g.B.visible=WRK.g.S.visible=false;}
/* da ruptura em diante o interior aparece pela quebra */
function wrkShow(t){if(!GL||t<SPH)return;if(WRK.build)WRK.build();items.forEach(it=>{if(it.id==='caldeira'||it.id==='maquina'||it.id==='fundo')it.o.visible=true;});}
/* vidro: reflexo discreto do céu, para janelas e vigias não parecerem vãos pretos; segue a luz do céu e some à noite */
meshes.forEach(m=>{const r=m.userData.real;if(Array.isArray(r)||!r.userData||!r.userData.gl||r.userData.glz)return;r.userData.glz=1;const pv=r.onBeforeCompile,pk=Object.prototype.hasOwnProperty.call(r,'customProgramCacheKey')?r.customProgramCacheKey():'';
 r.onBeforeCompile=function(sh,rn){pv.call(this,sh,rn);sh.fragmentShader=sh.fragmentShader.replace('#include <tonemapping_fragment>','#if NUM_HEMI_LIGHTS>0\n{vec3 gV=normalize(vViewPosition),gN=normalize(normal);vec3 gR=inverseTransformDirection(reflect(-gV,gN),viewMatrix);float gF=.16+.5*pow(1.-abs(dot(gV,gN)),3.);gl_FragColor.rgb+=mix(vec3(.12,.16,.19),vec3(.55,.68,.80),smoothstep(-.12,.4,gR.y))*gF*min(1.,hemisphereLights[0].skyColor.g);}\n#endif\n#include <tonemapping_fragment>');};r.customProgramCacheKey=()=>pk+'glz'+pv.toString().length;});
if(WRK.patch)WRK.patch();
