// Confere, no sistema de coordenadas do navio, se cada porta cai em frente à porta correspondente do ambiente vizinho.
// Lê assets/models/manifesto.js (gere de novo com tools/gerar-manifesto.mjs depois de mudar sala, porta ou posição) e a tabela de larguras do casco.
// Falha quando uma passagem inverte ou gira a orientação do visitante fora da lista conhecida, ou quando o desencontro de alguma passa do limite registrado.
// Uso: node tools/testar-posicoes.mjs [--lista]
import fs from 'node:fs';import {dirname,join} from 'node:path';import {fileURLToPath} from 'node:url';
const R=join(dirname(fileURLToPath(import.meta.url)),'..'),w={};new Function('window',fs.readFileSync(join(R,'assets/models/manifesto.js'),'utf8'))(w);
const {N,A}=w.MANIFESTO,LIM=9,MAX5=3;
/* passagens que ainda mudam a orientação, com o motivo */
const GIRA={'corr3>caldeiras':'patamar da escada de popa: a escada seguia até o convés G, trecho que não foi montado','travE>tripulacao':'a passagem de embarque cruza a Scotland Road','oficial>ponte':'a cabine fica a 90° do desenho do mapa; porta, janela e travessia já usam a posição girada','tripulacao>caldeiras':'porta de serviço da casa de máquinas, na antepara de vante'};
const nav=(id,n)=>{const k=N[id]?N[id].m[3]:1;return[k*n[0],k*n[1]];},L=[],V=new Set();
/* as cabines de exemplo servem a vários corredores e não têm um lugar único no navio */const EX=/^(cabines_|cabB)/;
A.forEach(a=>{if(!a.pa||EX.test(a.de)||EX.test(a.pa)||a.t==='lift'||a.el||!N[a.de])return;let B=[];if(a.pa==='ponte'||a.pa==='caldeiras')B=A.filter(b=>b.de===a.pa&&b.as===a.t&&(b.t===a.de||a.de.startsWith(b.t)));else if(a.kb!==undefined)B=A.filter(b=>b.de===a.pa&&b.k===a.kb);if(!B.length)return;
 const n=nav(a.de,a.n),m=B.map(b=>({b,d:Math.hypot(a.p[0]-b.p[0],a.p[2]-b.p[2]),y:Math.abs(a.p[1]-b.p[1]),c:n[0]*nav(b.de,b.n)[0]+n[1]*nav(b.de,b.n)[1]})).sort((x,y)=>x.d-y.d)[0],ch=[a.de+a.k,m.b.de+m.b.k].sort().join();if(V.has(ch))return;V.add(ch);
 /* nos lances abertos no piso as duas pontas olham para o mesmo lado, por construção */L.push({q:a.de+'>'+a.pa,lc:!!a.lance,d:m.d,ok:a.lance?true:m.c<-.9});});
L.sort((a,b)=>b.d-a.d);const G=L.filter(q=>!q.ok),novo=G.filter(q=>!GIRA[q.q]&&!GIRA[q.q.split('>').reverse().join('>')]),n5=L.filter(q=>q.d>5);
if(process.argv.includes('--lista'))L.forEach(q=>console.log(q.d.toFixed(1).padStart(5),q.q,q.ok?'':'(gira)'));
console.log(`${L.length} passagens: ${L.filter(q=>q.d<=1).length} até 1 m, ${L.filter(q=>q.d<=2).length} até 2 m, ${n5.length} acima de 5 m; maior desencontro ${L[0].d.toFixed(1)} m (${L[0].q}); ${G.length} giram o visitante`);
const e=[];/* a Grande Escadaria é uma só, do convés D ao A: os lances das duas salas têm de cair no mesmo ponto do navio */const lc=L.filter(q=>q.lc);if(lc.length!==6)e.push('lances da Grande Escadaria: '+lc.length+' de 6');lc.filter(q=>q.d>.03).forEach(q=>e.push('lance fora de prumo: '+q.q+' '+q.d.toFixed(2)+' m'));if(novo.length)e.push('orientação trocada: '+novo.map(q=>q.q).join(', '));if(L[0].d>LIM)e.push('desencontro acima de '+LIM+' m: '+L[0].q);if(n5.length>MAX5)e.push(n5.length+' passagens acima de 5 m (limite '+MAX5+')');
/* sala com janela para o mar fica encostada no costado: a parede de fora não pode estar a mais de 1,6 m da chapa. Recepção e cabines de exemplo têm a janela atendida por outra regra */
{const t=fs.readFileSync(join(R,'src/m7b_janelas.js'),'utf8').match(/const JN_C=(\{[^}]*\})/)[1],C=new Function('return '+t)();for(const id in C){if(!N[id]||EX.test(id)||id==='recepcao')continue;for(const z of C[id]){const d=Math.abs(z-N[id].b[z>0?3:2]);if(d>1.6)e.push('longe do costado: '+id+' '+d.toFixed(1)+' m');}}}
/* salas que se curvam com o costado: a curva é calculada para um ponto do navio, que tem de ser o mesmo lugar da sala no mapa (senão a parede fura a chapa ou se afasta dela) */
{const F=[['src/m3zz_esc3v.js',/\bE3C=\{X:(-?[\d.]+)/,'aberto3'],['src/m3zz_esc3v.js',/\bG3C=\{X:(-?[\d.]+)/,'geral3'],['src/m3zz_esc3v.js',/\bFM3C=\{X:(-?[\d.]+)/,'fumar3'],['src/m3zz_esc3f.js',/csCurva\(g,\{X:(-?[\d.]+)/,'esc3F'],['src/m3zo_servico.js',/\btunel:\{X:(-?[\d.]+)/,'tunel'],['src/m3zo_servico.js',/\btunelr:\{X:(-?[\d.]+)/,'tunelr'],['src/m3zz_prov.js',/enrich\('adega',g=>csCurva\(g,\{X:(-?[\d.]+)/,'adega'],['src/m3zz_prov.js',/enrich\('mercea',g=>csCurva\(g,\{X:(-?[\d.]+)/,'mercea']];
F.forEach(([a,r,id])=>{const m=fs.readFileSync(join(R,a),'utf8').match(r);if(!m)e.push('curva do casco não encontrada: '+id);else if(Math.abs(m[1]-N[id].m[0])>.3)e.push('curva do casco fora do lugar da sala: '+id+' '+(m[1]-N[id].m[0]).toFixed(1)+' m');});}
if(e.length){console.error('FALHOU: '+e.join('; '));process.exit(1);}console.log('ok');
