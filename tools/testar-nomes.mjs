// Procura nomes usados e nunca declarados no index.html gerado. Dentro de funções assíncronas esse erro é silencioso (foi o que impediu o dominó de começar).
// Uso: node tools/testar-nomes.mjs   (relança a si mesmo com --expose-internals para usar o analisador que já vem no Node; nada é baixado)
import {readFileSync} from 'node:fs';import {spawnSync} from 'node:child_process';import {fileURLToPath} from 'node:url';import {createRequire} from 'node:module';import {join,dirname} from 'node:path';
const eu=fileURLToPath(import.meta.url);
if(!process.execArgv.includes('--expose-internals')){const r=spawnSync(process.execPath,['--expose-internals','--no-warnings',eu],{stdio:'inherit'});process.exit(r.status);}
const req=createRequire(import.meta.url),acorn=req('internal/deps/acorn/acorn/dist/acorn');
const html=readFileSync(join(dirname(eu),'../index.html'),'utf8'),ok=new Set(Object.getOwnPropertyNames(globalThis));
'window document navigator location self top parent innerWidth innerHeight devicePixelRatio requestAnimationFrame cancelAnimationFrame addEventListener removeEventListener dispatchEvent matchMedia screen history localStorage sessionStorage alert confirm prompt caches Image Audio AudioContext webkitAudioContext OfflineAudioContext MutationObserver ResizeObserver IntersectionObserver XMLHttpRequest FileReader THREE HTMLElement HTMLCanvasElement HTMLMediaElement Element Node NodeFilter PointerEvent MouseEvent KeyboardEvent TouchEvent WheelEvent DeviceOrientationEvent CustomEvent DOMParser Path2D ImageData OffscreenCanvas getComputedStyle getSelection visualViewport SpeechSynthesisUtterance speechSynthesis open close scrollTo scrollX scrollY name status orientation createImageBitmap isSecureContext DOMException CSS DOMMatrix FontFace WebGLRenderingContext WebGL2RenderingContext arguments undefined define module exports require PeriodicWave AudioBuffer GainNode'.split(' ').forEach(n=>ok.add(n));
'strPulse MeshoptDecoder'.split(' ').forEach(n=>ok.add(n));/* uso protegido por typeof; biblioteca carregada à parte */
for(const m of html.matchAll(/window\.([A-Za-z_$][\w$]*)\s*=[^=]/g))ok.add(m[1]);
const faltam=new Map(),globais=new Set();
function pat(p,f){if(!p)return;switch(p.type){case'Identifier':f(p.name);break;case'ObjectPattern':p.properties.forEach(q=>pat(q.type==='RestElement'?q.argument:q.value,f));break;case'ArrayPattern':p.elements.forEach(q=>pat(q,f));break;case'AssignmentPattern':pat(p.left,f);break;case'RestElement':pat(p.argument,f);}}
const fun=n=>n.type==='FunctionDeclaration'||n.type==='FunctionExpression'||n.type==='ArrowFunctionExpression';
function decl(body,sc,fsc){for(const n of body){if(!n)continue;if(n.type==='VariableDeclaration')n.declarations.forEach(d=>pat(d.id,x=>(n.kind==='var'?fsc:sc).add(x)));else if((n.type==='FunctionDeclaration'||n.type==='ClassDeclaration')&&n.id)sc.add(n.id.name);}}
function vars(n,fsc,raiz){if(!n||typeof n!=='object')return;if(Array.isArray(n)){n.forEach(q=>vars(q,fsc));return;}if(!n.type)return;if(!raiz&&fun(n))return;if(n.type==='VariableDeclaration'&&n.kind==='var')n.declarations.forEach(d=>pat(d.id,x=>fsc.add(x)));for(const k in n)if(k!=='type'&&typeof n[k]==='object')vars(n[k],fsc);}
function anda(n,E){if(!n||typeof n!=='object')return;if(Array.isArray(n)){n.forEach(q=>anda(q,E));return;}if(!n.type)return;
 const usa=(x,no)=>{for(let e=E;e;e=e.p)if(e.s.has(x))return;if(ok.has(x)||globais.has(x))return;if(!faltam.has(x))faltam.set(x,[]);faltam.get(x).push(no.start);};
 if(fun(n)){const s=new Set();if(n.id)s.add(n.id.name);n.params.forEach(p=>pat(p,x=>s.add(x)));if(n.type!=='ArrowFunctionExpression')s.add('arguments');vars(n.body,s,true);const e={s,p:E};n.params.forEach(p=>padr(p,e));if(n.body.type==='BlockStatement'){decl(n.body.body,s,s);n.body.body.forEach(q=>anda(q,e));}else anda(n.body,e);return;}
 function padr(p,e){if(!p)return;if(p.type==='AssignmentPattern'){anda(p.right,e);padr(p.left,e);}else if(p.type==='ObjectPattern')p.properties.forEach(q=>{if(q.computed)anda(q.key,e);padr(q.type==='RestElement'?q.argument:q.value,e);});else if(p.type==='ArrayPattern')p.elements.forEach(q=>padr(q,e));}
 switch(n.type){case'Identifier':usa(n.name,n);return;
  case'MemberExpression':anda(n.object,E);if(n.computed)anda(n.property,E);return;
  case'Property':if(n.computed)anda(n.key,E);anda(n.value,E);return;
  case'MethodDefinition':case'PropertyDefinition':if(n.computed)anda(n.key,E);anda(n.value,E);return;
  case'LabeledStatement':anda(n.body,E);return;case'BreakStatement':case'ContinueStatement':return;
  case'UnaryExpression':if(n.operator==='typeof'&&n.argument.type==='Identifier')return;anda(n.argument,E);return;
  case'VariableDeclarator':padr(n.id,E);anda(n.init,E);return;
  case'BlockStatement':case'StaticBlock':{const s=new Set();decl(n.body,s,s);const e={s,p:E};n.body.forEach(q=>anda(q,e));return;}
  case'SwitchStatement':{anda(n.discriminant,E);const s=new Set();n.cases.forEach(c=>decl(c.consequent,s,s));const e={s,p:E};n.cases.forEach(c=>{anda(c.test,e);c.consequent.forEach(q=>anda(q,e));});return;}
  case'ForStatement':case'ForInStatement':case'ForOfStatement':{const s=new Set(),i=n.init||n.left;if(i&&i.type==='VariableDeclaration')decl([i],s,s);const e={s,p:E};for(const k of['init','left','test','update','right','body'])anda(n[k],e);return;}
  case'CatchClause':{const s=new Set();pat(n.param,x=>s.add(x));const e={s,p:E};anda(n.body,e);return;}
  case'ClassDeclaration':case'ClassExpression':{const s=new Set();if(n.id)s.add(n.id.name);const e={s,p:E};anda(n.superClass,e);anda(n.body,e);return;}}
 for(const k in n)if(k!=='type'&&typeof n[k]==='object')anda(n[k],E);}
const S=[...html.matchAll(/<script(?![^>]*src)[^>]*>([\s\S]*?)<\/script>/g)].map(m=>[m[1],m.index+m[0].indexOf(m[1])]),A=S.map(q=>acorn.parse(q[0],{ecmaVersion:'latest',allowReturnOutsideFunction:true}));
A.forEach(a=>{decl(a.body,globais,globais);vars(a.body,globais);});let n=0;
A.forEach((a,i)=>{faltam.clear();a.body.forEach(q=>anda(q,null));for(const [x,L] of faltam)L.slice(0,4).forEach(p=>{const o=S[i][1]+p,ln=html.slice(0,o).split('\n').length;console.log('nome sem declaração:',x,'linha',ln,'|',html.slice(o-30,o+40).replace(/\s+/g,' '));n++;});});
if(n){console.error(n+' problema(s)');process.exit(1);}console.log('OK: nenhum nome sem declaração em',S.length,'scripts');
