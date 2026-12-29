// Gera assets/models/manifesto.js: o inventário único dos ambientes e das passagens, lido das próprias salas do passeio.
// Dele saem o mapa isométrico, a rota ("Traçar caminho"), o teste tools/testar-continuidade.mjs e o relatório CONTINUIDADE.md.
// Rodar de novo sempre que uma sala, porta ou posição no navio mudar, depois de node src/build.mjs.
// Uso: node tools/gerar-manifesto.mjs   (abre http://127.0.0.1:8141/ num navegador com WebGL e espere a mensagem; leva alguns minutos)
import fs from 'node:fs';import http from 'node:http';import {dirname,join,normalize,extname} from 'node:path';import {fileURLToPath} from 'node:url';
const ROOT=join(dirname(fileURLToPath(import.meta.url)),'..'),SAIDA=join(ROOT,'assets/models/manifesto.js'),PORTA=+(process.env.PORTA||8141);
const PAGINA=String.raw`(async()=>{const W=t=>new Promise(r=>setTimeout(r,t)),D=t=>document.title=t;for(let i=0;i<240&&!window.__ship;i++)await W(500);await W(5000);try{
const s=__ship,{SETS,MAPA_POS,MQ_Z,WALK}=s;s.walk('ponte');await new Promise(r=>s.navLoad(r));for(let i=0;i<60&&!(s.CMD&&s.CMD.doors);i++)await W(500);await W(2500);
const r2=v=>Math.round(v*100)/100,N={},A=[],J=[],ids=Object.keys(SETS).filter(k=>MAPA_POS[k]&&MQ_Z[k]&&!SETS[k].ship&&!/^(cabines|jantar)$/.test(k));let i=0;
const mundo=(id,p)=>{const P=MAPA_POS[id],Z=MQ_Z[id];return [P[0]+Z[1]*p[0],P[1]+p[1],Z[0]+Z[1]*p[2]].map(r2);};
for(const id of ids){D('manifesto '+(++i)+'/'+ids.length);const q=s.buildSet(id),P=MAPA_POS[id],Z=MQ_Z[id],b=[1e9,-1e9,1e9,-1e9];(q.surf||[]).forEach(f=>{b[0]=Math.min(b[0],f[0]);b[1]=Math.max(b[1],f[1]);b[2]=Math.min(b[2],f[2]);b[3]=Math.max(b[3],f[3]);});
 const lv=[...new Set((q.surf||[]).filter(f=>typeof f[4]!=='function').map(f=>r2(f[4]||0)))].sort((a,b)=>a-b);const c0=mundo(id,[b[0],0,b[2]]),c1=mundo(id,[b[1],0,b[3]]);
 N[id]={n:q.n,m:[r2(P[0]),r2(P[1]),r2(Z[0]),Z[1]],b:[Math.min(c0[0],c1[0]),Math.max(c0[0],c1[0]),Math.min(c0[2],c1[2]),Math.max(c0[2],c1[2])],y:lv};await W(0);}
for(const id of ids){const q=s.buildSet(id);(q.doors||[]).forEach((d,k)=>{const o={de:id,k,t:d.t,p:mundo(id,d.p),lo:d.p.map(r2),n:d.n.map(r2),f:d.leaf?1:0};if(d.rev)o.rev=1;
  if(d.t==='lift')o.st='elevador';else if(/^w:ponte:/.test(d.t)){o.pa='ponte';const c=s.ctDeck(id,d);o.st=c&&c.ok?'costura':'corte';}else if(/^w:caldeiras:/.test(d.t)){o.pa='caldeiras';o.st='corte';}
  else{const c=s.ctDestino(id,d);if(c){o.pa=c.id;const x=s.ctPar(id,d,true);o.st=d.rev?'corte':x&&x.ok?'costura':'corte';if(x&&x.b){const B=SETS[c.id],v=s.ctDestino(c.id,x.b);o.kb=B.doors.indexOf(x.b);o.volta=v?v.id:x.b.t;}}else{o.pa=null;o.st='sem destino';}}A.push(o);});
 const v=s.jnMonta(id);let n=0,m=0;q.g.traverse(o=>{if(!o.isMesh||!o.material||!o.material.uniforms)return;const u=o.material.uniforms;if(u.nt&&u.t)n++;else if(u.uB&&u.uH)m++;});if(n||m)J.push({de:id,paredes:v?v.V.length:0,vidros:n,portalo:m});await W(0);}
/* portas dos conveses externos e das áreas de serviço */
for(const w of ['ponte','caldeiras'])(WALK[w].doors||[]).forEach((d,k)=>A.push({de:w,k,t:d.t,pa:/^w:/.test(d.t)?d.t.split(':')[1]:d.t,p:d.p.map(r2),lo:d.p.map(r2),n:d.n,f:d.leaf?1:0,as:d.as||null,st:/^w:/.test(d.t)||w==='caldeiras'?'corte':(()=>{const S=SETS[d.t];const x=S&&S.doors&&S.doors.some(q=>q.t===d.as&&(s.ctDeck(d.t,q)||{}).ok);return x?'costura':'corte';})()}));
/* partes dos conveses e das máquinas que não se ligam por piso: cada porta recebe o número da sua */
D('manifesto: partes');for(const w of ['ponte','caldeiras']){const L=A.filter(a=>a.de===w);let g=0;for(const a of L){if(a.g!==undefined)continue;a.g=g++;const P={x:a.p[0],y:a.p[1],z:a.p[2]};if(w==='ponte'){for(const b of L)if(b.g===undefined&&s.misConves(P,{x:b.p[0],y:b.p[1],z:b.p[2]}))b.g=a.g;}else{const Y=s.misMaq(P,null,1);if(Y){const V=[...Y.values()];for(const b of L)if(b!==a&&V.some(c=>Math.hypot(c[0]*s.MIS.h-b.p[0],c[1]*s.MIS.h-b.p[2])<1.7&&Math.abs(c[2]-b.p[1])<1)){if(b.g===undefined)b.g=a.g;else{const v=a.g;L.forEach(q=>{if(q.g===v)q.g=b.g;});}}}}await W(0);}}
await fetch('/__manifesto',{method:'POST',body:JSON.stringify({N,A,J})});D('manifesto pronto');}catch(e){D('ERRO '+e.message);console.error(e);}})();`;
const TIPO={'.html':'text/html','.js':'text/javascript','.json':'application/json','.css':'text/css','.png':'image/png','.jpg':'image/jpeg','.webp':'image/webp','.svg':'image/svg+xml','.woff2':'font/woff2'};
http.createServer((q,r)=>{const u=decodeURIComponent(new URL(q.url,'http://x').pathname);
 if(q.method==='POST'&&u==='/__manifesto'){const b=[];q.on('data',c=>b.push(c)).on('end',()=>{const M=JSON.parse(Buffer.concat(b));fs.writeFileSync(SAIDA,'/* Inventario dos ambientes e passagens, lido das proprias salas. Arquivo gerado; ver tools/gerar-manifesto.mjs */\nwindow.MANIFESTO='+JSON.stringify(Object.assign({v:1},M)).replace(/\},\{/g,'},\n{')+';\n');console.log(Object.keys(M.N).length,'ambientes',M.A.length,'passagens');r.end('ok');setTimeout(()=>process.exit(0),300);});return;}
 if(u==='/sw.js'){r.statusCode=404;r.end();return;}
 if(u==='/'){const h=fs.readFileSync(join(ROOT,'index.html'),'utf8').replace('</body>',()=>'<script>'+PAGINA+'</'+'script></body>');r.setHeader('content-type','text/html; charset=utf-8');r.end(h);return;}
 const f=normalize(join(ROOT,u));if(!f.startsWith(normalize(ROOT))||!fs.existsSync(f)||fs.statSync(f).isDirectory()){r.statusCode=404;r.end();return;}r.setHeader('content-type',TIPO[extname(f)]||'application/octet-stream');fs.createReadStream(f).pipe(r);
}).listen(PORTA,'127.0.0.1',()=>console.log('Abra http://127.0.0.1:'+PORTA+'/ no navegador'));
