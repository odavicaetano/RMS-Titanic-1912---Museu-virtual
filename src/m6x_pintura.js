/* ================= PINTURA EXTERNA DO NAVIO =================
   Acabamento leve das chapas originais: pintura + juntas discretas; o padrão é uma
   representação de superfície, não um levantamento histórico das chapas/rebites.
   Projeção em metros do navio, sem mexer em UV, mapas originais, malhas ou luzes. */
function extPaintTexture(){
 const n=256,A=new Uint8Array(n*n*4),tau=Math.PI*2,fr=x=>x-Math.floor(x),
  sd=(x,p)=>Math.abs(fr(x/p+.5)-.5)*p,cl=x=>Math.max(0,Math.min(255,Math.round(x))),
  ga=(x,w)=>Math.exp(-Math.pow(x/w,2));
 let seed=401;const rnd=()=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed/4294967296;};
 for(let j=0;j<n;j++)for(let i=0;i<n;i++){
  const u=(i+.5)/n,v=(j+.5)/n,x=u*4.8,y=v*2.7,row=Math.floor(y/1.35),xx=x+row*2.4;
  const cloud=.43*Math.sin(tau*(u*3+v*2))+.32*Math.cos(tau*(u*2-v*3))+.24*Math.sin(tau*(u*7+v*5));
  const grain=cl(128+36*cloud+(rnd()-.5)*53);
  const hy=sd(y,1.35),vx=sd(xx,4.8),
   joint=Math.max(ga(hy,.024),ga(vx,.028)),
   edge=Math.max(ga(sd(y-.042,1.35),.025),ga(sd(xx-.045,4.8),.024)),
   rivH=ga(sd(x,.24),.018)*ga(sd(y-.066,1.35),.018),
   rivV=ga(sd(xx-.065,4.8),.017)*ga(sd(y+.06,.15),.015);
  const plate=(row===0?1:-1)*.085+Math.sin(tau*(u+v*2))*.05;
  const k=(j*n+i)*4;A[k]=grain;A[k+1]=cl(128+plate*128-94*joint+47*edge+58*Math.max(rivH,rivV));
  A[k+2]=cl(128+42*cloud+25*(rnd()-.5)-34*joint);A[k+3]=255;
 }
 const t=new T.DataTexture(A,n,n,T.RGBAFormat);t.name='Pintura exterior - chapa e grão';
 t.wrapS=t.wrapT=T.RepeatWrapping;t.magFilter=T.LinearFilter;t.minFilter=T.LinearMipmapLinearFilter;
 t.generateMipmaps=true;t.encoding=T.LinearEncoding;t.anisotropy=2;t.needsUpdate=true;return t;
}
function extPaintProfile(o,it,m,sz){
 if(!m||!m.isMeshStandardMaterial||!m.color||m.transparent||m.alphaMap||m.alphaTest>0||
    m.userData.win||o.userData.keep||o.isSkinnedMesh||o.isInstancedMesh||
    !o.geometry.attributes.normal||/glass|window|vidro|wood|timber|teak|mahogany|madeira|rope|corda|brass|bronze|gold|latao|flag|bandeira|letter|logo/i.test(m.name||''))return 0;
 if(!/^(casco|superestrutura|chamine|chamine4)$/.test(it.id))return 0;
 // Só peças estruturais de dimensões reais, não maçanetas, letras, cabos ou acessórios.
 if(Math.max(sz.x,sz.z)<2.4||sz.y<.35&&Math.min(sz.x,sz.z)<1.1)return 0;
 const c=m.color,lo=Math.min(c.r,c.g,c.b),hi=Math.max(c.r,c.g,c.b);
 if(lo>.48&&hi-lo<.20)return 1; // branco/marfim: junta, grão, fosco sutil
 // casco escuro/vermelho e chaminés: só grão, sem duplicar linhas originais
 if(it.id==='casco'&&(hi<.45||c.r>c.g*1.35&&c.r>c.b*1.5))return 2;
 if(/^chamine/.test(it.id)&&(hi<.45||c.r>c.b*1.3))return 2;
 return 0;
}
function extPaintMat(old,tx,mx,profile){
 const m=old.clone(),pv=old.onBeforeCompile,pk=old.customProgramCacheKey(),
  U={map:{value:tx},mx:{value:mx},nm:{value:new T.Matrix3().getNormalMatrix(mx)},mode:{value:profile}};
 // Mantém os planos ativos do corte, inclusive suas referências, e os shaders
 // que recortam janelas do modelo durante o passeio pela ponte.
 m.clippingPlanes=old.clippingPlanes;
 m.onBeforeCompile=function(sh,r){
  if(pv)pv.call(old,sh,r);
  sh.uniforms.extPaintTex=U.map;sh.uniforms.extPaintMx=U.mx;sh.uniforms.extPaintNm=U.nm;sh.uniforms.extPaintMode=U.mode;
  sh.vertexShader='uniform mat4 extPaintMx; uniform mat3 extPaintNm; varying vec3 extPaintPos; varying vec3 extPaintN;\n'+
   sh.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\nextPaintPos=(extPaintMx*vec4(transformed,1.0)).xyz; extPaintN=extPaintNm*objectNormal;');
  sh.fragmentShader='uniform sampler2D extPaintTex; uniform float extPaintMode; varying vec3 extPaintPos; varying vec3 extPaintN;\n'+
   sh.fragmentShader.replace('#include <color_fragment>',`#include <color_fragment>
   float extPaintFade=1.0-smoothstep(90.0,260.0,length(vViewPosition));
   float extPaintMask=1.0;
   if(extPaintMode<1.5){
    float epLo=min(diffuseColor.r,min(diffuseColor.g,diffuseColor.b));
    float epHi=max(diffuseColor.r,max(diffuseColor.g,diffuseColor.b));
    extPaintMask=smoothstep(0.34,0.61,epLo)*(1.0-smoothstep(0.12,0.25,epHi-epLo));
   }
   float extPaintStrength=extPaintFade*extPaintMask;
   vec3 extPaintSample=vec3(0.5);
   if(extPaintStrength>0.003){
    vec3 epN=abs(normalize(extPaintN));
    vec3 epW=pow(epN,vec3(6.0)); epW/=max(0.0001,epW.x+epW.y+epW.z);
    // Até três leituras apenas nas transições de faces. Em superfícies planas, uma.
    extPaintSample=vec3(0.0); float epTotal=0.0;
    if(epW.z>0.025){extPaintSample+=epW.z*texture2D(extPaintTex,extPaintPos.xy/vec2(4.8,2.7)).rgb;epTotal+=epW.z;}
    if(epW.x>0.025){extPaintSample+=epW.x*texture2D(extPaintTex,extPaintPos.zy/vec2(4.8,2.7)).rgb;epTotal+=epW.x;}
    if(epW.y>0.025){extPaintSample+=epW.y*texture2D(extPaintTex,extPaintPos.xz/vec2(4.8,2.7)).rgb;epTotal+=epW.y;}
    extPaintSample/=max(epTotal,0.0001);
    float epGrain=(extPaintSample.r-0.5)*0.23;
    float epJoint=(extPaintSample.g-0.5)*0.34*(1.0-smoothstep(0.4,0.9,epN.y));
    float epTone=extPaintMode<1.5?(epGrain+epJoint-0.018):(epGrain*0.68);
    diffuseColor.rgb*=1.0+extPaintStrength*epTone;
   }`).replace('#include <roughnessmap_fragment>',`#include <roughnessmap_fragment>
   roughnessFactor=clamp(roughnessFactor+extPaintStrength*(extPaintSample.b-0.5)*0.17,0.04,1.0);`);
 };
 m.customProgramCacheKey=()=>pk+'|pinturaExterior243';m.needsUpdate=true;return m;
}
function extPaintShip(){
 const stats={white:0,other:0,materials:0};if(!GL)return stats;
 root.updateMatrixWorld(true);const inv=new T.Matrix4().copy(root.matrixWorld).invert(),cache=new Map();
 let tx=null;const seen=new Set(),sz=new T.Vector3();
 for(const it of items){
  if(!/^(casco|superestrutura|chamine|chamine4)$/.test(it.id))continue;
  it.o.traverse(o=>{
   if(!o.isMesh||seen.has(o)||!o.geometry||!o.userData.real||Array.isArray(o.userData.real))return;
   seen.add(o);try{const old=o.userData.real;
   if(!o.geometry.boundingBox)o.geometry.computeBoundingBox();
   const mx=new T.Matrix4().multiplyMatrices(inv,o.matrixWorld);o.geometry.boundingBox.clone().applyMatrix4(mx).getSize(sz);
   const profile=extPaintProfile(o,it,old,sz);if(!profile)return;
   if(!tx)tx=extPaintTexture();
   const key=old.uuid+'|'+profile+'|'+mx.elements.map(v=>v.toFixed(7)).join(',');
   let mat=cache.get(key);if(!mat){mat=extPaintMat(old,tx,mx,profile);cache.set(key,mat);}
   if(o.material===old)o.material=mat;o.userData.real=mat;
   if(profile===1)stats.white++;else stats.other++;
   }catch(e){console.warn('pintura externa: peça preservada',o.name,e);}
  });
 }
 stats.materials=cache.size;return stats;
}
CMD.extPaint=extPaintShip();
