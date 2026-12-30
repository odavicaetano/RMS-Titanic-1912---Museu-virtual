/* Regra das portas: porta abre por toque ou por insistência (meio segundo andando contra ela), nunca só por proximidade; só os portões externos do convés dos Botes abrem por proximidade.
   Uso: node tools/testar-portas.mjs (não precisa de navegador) */
import fs from 'node:fs';
import vm from 'node:vm';
const ler=f=>fs.readFileSync(new URL('../src/'+f,import.meta.url),'utf8').replace(/\r\n/g,'\n'),erros=[],ok=(c,m)=>{if(!c)erros.push(m);};
const pas_=ler('m3zm_passagem.js'),portas=ler('m3zc_portas.js'),app=ler('m5_app.js'),cmd=ler('m6_cmd.js'),grades=ler('m6g_portoes.js');
const pega=(s,n)=>{const i=s.indexOf('function '+n+'(');if(i<0)throw new Error('função ausente: '+n);const f=s.indexOf('\nfunction ',i+1);return s.slice(i,f<0?undefined:f);};
const V=(x,y,z)=>({x,y,z}),c=vm.createContext({Math,CMD:{doors:[]}});
vm.runInContext([pega(portas,'dkToca'),pega(portas,'dkAlvo'),pega(portas,'dkBarra'),portas.match(/^const dkLivre=.*$/m)[0].replace('const','var')].join('\n'),c);
/* 1. aproximação sem toque: fechada em qualquer distância */
{const d={};for(let r=6;r>=0;r-=.05)ok(c.dkAlvo(d,r,0,0)===0,'abriu sem toque a '+r.toFixed(2)+' m');}
/* 2. toque abre, continua aberta perto e fecha ao se afastar */
{const d={};c.dkToca(d,2);ok(c.dkAlvo(d,2,0,0)===1,'o toque não abriu');ok(c.dkAlvo(d,.3,0,0)===1,'fechou com o visitante no vão');ok(c.dkAlvo(d,5.5,0,0)===0,'não fechou ao se afastar');ok(c.dkAlvo(d,.3,0,0)===0,'reabriu sozinha na volta');}
/* 3. depois de atravessar, fecha sozinha e não reabre */
{const d={want:1,wr:5,fecha:100};ok(c.dkAlvo(d,1.3,0,50)===1,'fechou antes da hora');ok(c.dkAlvo(d,.4,0,101)===1&&c.dkAlvo(d,1.3,0,900)===1,'fechou sobre quem ainda está no vão');ok(c.dkAlvo(d,1.7,0,5000)===0,'não fechou às costas');ok(c.dkAlvo(d,.4,0,6000)===0,'reabriu sem toque');}
/* 4. folha fechada barra pelos dois lados, deixa recuar e, aberta, deixa passar */
{const d={h:1,a:0,open:1.45,c:V(0,0,0),n:[1,0]};c.CMD.doors.push(d);ok(c.dkBarra(.3,0,.1,0,0),'passou pela porta fechada (frente)');ok(c.dkBarra(-.3,0,-.1,0,0),'passou pela porta fechada (trás)');ok(!c.dkBarra(.1,0,.2,0,0),'prendeu quem recua');ok(!c.dkBarra(.3,1,.1,1,0),'barrou ao lado do vão');d.a=1.4;ok(!c.dkBarra(.3,0,.1,0,0),'barrou com a porta aberta');}
/* 5. todos os sistemas de porta usam a mesma regra, e os portões externos ficam à parte */
ok(/const tg=dkAlvo\(d,r,dy,now\)/.test(pega(app,'portals')),'portals() não usa dkAlvo');ok(!/d\.op\b|r<[^;]*\?1:0/.test(pega(app,'portals')),'portals() voltou a ter distância de abertura');
ok((pega(app,'fpMove').match(/dkBarra\(/g)||[]).length===2,'fpMove() precisa consultar a porta fechada nos dois caminhos de colisão');ok((cmd.match(/dkAlvo\(/g)||[]).length===2,'alojamento e túnel precisam usar dkAlvo');ok(/tg=d\.force\|\|r<=\.5&&Math\.abs\(d\.a\)>=\.3\?d\.open:0/.test(cmd),'portas do convés precisam depender só do toque');
ok(/near=on&&/.test(pega(grades,'ptStep')),'os portões externos perderam a abertura por proximidade');ok(!/dkAlvo|dkToca/.test(pega(grades,'ptStep')),'portões externos misturados com as portas');
/* 6. insistência: meio segundo andando de frente contra a porta; parar, virar, passar de lado ou só chegar perto não abre */
{const pas=ler('m3zm_passagem.js'),k=vm.createContext({Math,T:{Vector3:class{}},V,F:{p:{x:0,y:0,z:0}},ac(){},tone(){},pzSeg:()=>[0,0,0,0],performance:{now:()=>k.agora},agora:0,abriu:0});
 vm.runInContext(['const PZ={d:null,t:0,l:0,now:0,lado:-999,L:[],seca:[]},PZ_T=.5;',pega(pas,'pzEmpurra'),pega(pas,'pzParou'),'const D={};function pzPerto(){return [{d:D,x:0,z:0,n:[1,0],h:{userData:{}},a:0,on:false,r:.4,abre(){abriu++;}}];}'].join('\n'),k);
 const anda=(x,z,dx,dz,s,f=1)=>{k.abriu=0;k.F.p.x=x;k.F.p.z=z;for(let t=0;t<s;t+=.016){k.agora+=16;vm.runInContext(`pzEmpurra(${dx},${dz},${f})`,k);}return k.abriu;},solta=()=>{k.agora+=16;vm.runInContext('pzParou()',k);};
 ok(/PZ_T=\.5\b/.test(pas),'o tempo de insistência deixou de ser 0,5 s');ok(anda(.4,0,-.04,0,.45)===0,'abriu antes de 0,5 s');solta();ok(anda(.4,0,-.04,0,.45)===0,'a contagem não recomeçou depois de parar');solta();ok(anda(.4,0,-.04,0,.7)>=1,'não abriu depois de 0,5 s');solta();
 ok(anda(.4,0,0,.04,2)===0,'abriu para quem passa ao longo da parede');solta();ok(anda(.4,0,.04,0,2)===0,'abriu para quem se afasta');solta();ok(anda(.4,0,-.04,0,2,-1)===0,'abriu para quem anda de costas');solta();ok(anda(1.5,0,-.04,0,2)===0,'abriu de longe');solta();ok(anda(-.4,0,.04,0,.7)>=1,'não abriu pelo outro lado');}
ok(/pzEmpurra\(dx,dz,f\)/.test(pega(app,'fpMove'))&&/pzParou\(\)/.test(pega(app,'fpMove')),'fpMove() não conta a insistência');ok(/pzCega\(x,z,y\)/.test(pega(app,'fpMove')),'fpMove() não protege a câmera');ok(/pzPouso\(s,d\)/.test(pega(app,'startFP')),'a chegada não é conferida');ok(/pzVeus\(dt\)/.test(app),'folha em movimento sem o véu');ok(!/pzFolha/.test(pas_+app+cmd),'a porta voltou a empurrar o visitante');ok(!/F\.p\.(x|z)=/.test(pega(pas_,'pzVeu')+pega(pas_,'pzVeus')),'a folha em movimento não pode mexer na posição');ok(/pzAguas\(\)/.test(pega(app,'leave')),'a água não para ao sair');
if(erros.length){console.error('FALHOU\n- '+[...new Set(erros)].join('\n- '));process.exit(1);}
console.log('OK · por toque ou insistência de meio segundo, nunca por proximidade; fecha ao se afastar, barra fechada, portões externos à parte');
