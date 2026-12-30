/* Service Worker - Titanic 3D. A página (navegação) vem da rede primeiro, para que uma publicação nova apareça já na primeira visita,
   inclusive nos navegadores internos de aplicativos; sem rede em 4 s, usa a cópia guardada. Os demais arquivos (modelos, sons,
   imagens, bibliotecas) vêm do cache primeiro (carregamento imediato e uso offline). Para publicar uma nova versão, altere VERSION.
   Exceção: os arquivos de TROCA podem ser substituídos no repositório sem mudar VERSION; vêm da rede primeiro e a cópia guardada serve só sem conexão. */
const TROCA=/\/assets\/(images\/art\/desenho-rose\.jpg|audio\/ship\/the-portrait\.mp3)$/;
const VERSION='v276-vistas1';
const CACHE='titanic3d-'+VERSION;
/* impressão digital de cada arquivo, escrita por src/build.mjs: numa versão nova só é baixado o que mudou; o resto passa da cópia anterior para a nova */
const HASH={"manifest.json":"22895bd5fe47","icons/icon-192.png":"534038bc15a3","icons/icon-512.png":"138bf1c96c10","icons/maskable-512.png":"2d4ed905e35f","icons/apple-touch-icon.png":"966f9213e8b2","assets/models/titanic_glb.js":"8cadd96c2c01","assets/models/querubim_glb.js":"34b7c568c155","assets/models/conves_nav.js":"e6b99d2eec56","assets/models/maquete.js":"9d74616d46c6","assets/models/vistas-v276.webp":"f77fd54a93d4","assets/models/manifesto.js":"3b0460f27783","assets/models/iceberg.js":"0f011dccdd9f","assets/models/heart-of-the-ocean.json":"9c494b1a59b5","assets/models/heart-of-the-ocean.png":"98442b07bc87","assets/audio/ship/sino-titanic.mp3":"3994d2a7aae4","assets/audio/ship/apito-titanic.mp3":"394f9aa28a6a","assets/audio/ship/buzina-renault.mp3":"039de09eb825","assets/audio/ship/nearer-my-god-to-thee.mp3":"8f9e709e1d6b","assets/audio/piano-midi-songs.js":"636f18a02c01","assets/i18n.js":"0e7397e2ad7b","assets/audio/strings/violin.json":"b1ce8bbbdc03","assets/audio/strings/cello.json":"c3e19449ed87","assets/images/historical/blueprints/titanic-perfil-planos-1911.jpg":"5b093f2c91e4","assets/images/historical/engineering/popa-leme-dique-seco.jpg":"5761eef8573e","assets/images/art/relogio-escadaria-normal.jpg":"a413be46d49c","assets/images/art/desenho-rose.jpg":"bb2b86ea35ae","ingresso/index.html":"ee1d7f1a6ac4"};
const CORE=['./','index.html','manifest.json','icons/icon-192.png','icons/icon-512.png','icons/maskable-512.png','icons/apple-touch-icon.png',
 'assets/models/titanic_glb.js','assets/models/querubim_glb.js','assets/models/conves_nav.js','assets/models/maquete.js','assets/models/vistas-v276.webp','assets/models/manifesto.js','assets/models/iceberg.js','assets/models/heart-of-the-ocean.json','assets/models/heart-of-the-ocean.png',
 'assets/audio/ship/sino-titanic.mp3','assets/audio/ship/apito-titanic.mp3','assets/audio/ship/buzina-renault.mp3','assets/audio/ship/nearer-my-god-to-thee.mp3',
 'assets/audio/piano-midi-songs.js','assets/i18n.js','assets/audio/strings/violin.json','assets/audio/strings/cello.json',
 'assets/images/historical/blueprints/titanic-perfil-planos-1911.jpg','assets/images/historical/engineering/popa-leme-dique-seco.jpg','assets/images/art/relogio-escadaria-normal.jpg','assets/images/art/desenho-rose.jpg',
 'ingresso/index.html'];
const EXT=['https://cdnjs.cloudflare.com/ajax/libs/three.js/r128/three.min.js',
 'https://cdn.jsdelivr.net/npm/three@0.128.0/examples/js/loaders/GLTFLoader.js',
 'https://cdn.jsdelivr.net/npm/three@0.128.0/examples/js/libs/meshopt_decoder.js',
 'https://fonts.googleapis.com/css2?family=Barlow:wght@400;500;600&family=Barlow+Condensed:wght@500;600;700&family=IBM+Plex+Mono:wght@400;500&display=swap'];
self.addEventListener('install',e=>{e.waitUntil((async()=>{const c=await caches.open(CACHE),V=[];
 for(const k of (await caches.keys()).filter(k=>k.startsWith('titanic3d-')&&k!==CACHE)){try{const o=await caches.open(k),h=await o.match('hash.json');V.push([o,h?await h.json():{}]);}catch(_){}}
 const herda=async(u,ok)=>{for(const[o,h]of V){if(!ok(h))continue;const r=await o.match(u);if(r&&r.status===200){await c.put(u,r);return true;}}return false;};
 /* um arquivo ausente não impede a instalação. 'no-cache' confere com o servidor e reaproveita o que a página acabou de baixar */
 const G={};await Promise.allSettled(CORE.map(async u=>{if(!(HASH[u]&&await herda(u,h=>h[u]===HASH[u])))await c.add(new Request(u,{cache:'no-cache'}));if(HASH[u])G[u]=HASH[u];}));
 await Promise.allSettled(EXT.map(async u=>{if(await herda(u,()=>true))return;const r=await fetch(u,{mode:'cors'});if(r.ok)await c.put(u,r);}));
 await c.put('hash.json',new Response(JSON.stringify(G),{headers:{'Content-Type':'application/json'}}));
 self.skipWaiting();})());});
self.addEventListener('activate',e=>{e.waitUntil((async()=>{const ks=await caches.keys();await Promise.all(ks.filter(k=>k.startsWith('titanic3d-')&&k!==CACHE).map(k=>caches.delete(k)));await self.clients.claim();})());});
/* resposta parcial (Range) a partir do cache - necessária para áudio no Safari */
async function ranged(req,res){const m=/bytes=(\d*)-(\d*)/.exec(req.headers.get('range')||'');if(!m||res.status!==200)return res;const b=await res.arrayBuffer(),n=b.byteLength;
 let s=m[1]===''?Math.max(0,n-+m[2]):+m[1],e=m[1]!==''&&m[2]!==''?Math.min(+m[2],n-1):n-1;if(s>e||s>=n)return new Response(null,{status:416,headers:{'Content-Range':'bytes */'+n}});
 return new Response(b.slice(s,e+1),{status:206,statusText:'Partial Content',headers:{'Content-Type':res.headers.get('Content-Type')||'application/octet-stream','Content-Length':String(e-s+1),'Content-Range':'bytes '+s+'-'+e+'/'+n}});}
self.addEventListener('fetch',e=>{const r=e.request;if(r.method!=='GET')return;const u=new URL(r.url);if(u.protocol!=='http:'&&u.protocol!=='https:')return;
 e.respondWith((async()=>{const c=await caches.open(CACHE),isTicket=/\/ingresso\/(?:index\.html)?$/.test(u.pathname),isMain=u.pathname===new URL('./',self.registration.scope).pathname||u.pathname===new URL('index.html',self.registration.scope).pathname;
  if(r.mode==='navigate'){try{const res=await Promise.race([fetch(r,{cache:'no-cache'}),new Promise((_,j)=>setTimeout(()=>j(new Error('lento')),4000))]);
    if(res&&res.ok){/* a página segue para a tela na hora, enquanto a cópia é gravada em segundo plano */const k=isMain?'index.html':isTicket?'ingresso/index.html':r.url;e.waitUntil(c.put(k,res.clone()).catch(()=>{}));return res;}}catch(_){}}
  if(TROCA.test(u.pathname)){try{const res=await Promise.race([fetch(u.href,{cache:'no-cache'}),new Promise((_,j)=>setTimeout(()=>j(new Error('lento')),8000))]);if(res&&res.ok){try{await c.put(u.href,res.clone());}catch(_){}return res;}}catch(_){}}
  let hit=await c.match(r,{ignoreSearch:r.mode==='navigate'});
  if(!hit&&r.mode==='navigate')hit=isTicket?await c.match('ingresso/index.html'):isMain?(await c.match('index.html')||await c.match('./')):null;
  if(hit)return r.headers.has('range')?ranged(r,hit):hit;
  try{const res=await fetch(r.headers.has('range')?new Request(r,{headers:new Headers()}):r);
   /* guarda o que veio da rede (inclui imagens do Commons e fontes do Google, inclusive respostas opacas) */
   if(res&&(res.ok||res.type==='opaque')&&res.status!==206){try{await c.put(r.url,res.clone());}catch(_){}}
   return r.headers.has('range')?ranged(r,res):res;
  }catch(err){if(r.mode==='navigate'){const i=isTicket?await c.match('ingresso/index.html'):isMain?await c.match('index.html'):null;if(i)return i;}return new Response('Sem conexão e recurso ainda não guardado.',{status:503,statusText:'Offline',headers:{'Content-Type':'text/plain; charset=utf-8'}});}
 })());});
