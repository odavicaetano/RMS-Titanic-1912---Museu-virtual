
/* ---- voltar do aparelho (botão, gesto ou seta do navegador) e tecla ESC: os dois fazem a mesma coisa. Fecham uma camada por vez, da mais à frente para a mais ao fundo, em vez de sair do museu ----
   O histórico ganha alguns passos do próprio museu. Eles entram num toque de verdade, porque o navegador ignora no voltar os passos criados sem toque.
   Com o navio inteiro na tela e nada aberto, o ESC não faz nada e o voltar é absorvido uma vez, sem mensagem; repetido em seguida, vale o voltar normal do aparelho: ninguém fica preso. */
const VOL={n:0,max:8,ign:0,in:null,p:new T.Vector3(),q:new T.Vector3(),y:0,h:0};
function volEnche(){try{while(VOL.n<VOL.max)history.pushState({tt:++VOL.n},'');}catch(_){VOL.max=VOL.n;}}
/* guarda onde a visita ao ambiente começou; um salto num quadro só (elevador, menu, porta) é uma chegada nova */
function volStep(){if(!S.fp||S.gavea||!(S.visit||S.walk)){VOL.in=null;return;}const k=S.visit||S.walk;if(VOL.in!==k||VOL.q.distanceTo(F.p)>4){VOL.in=k;VOL.p.copy(F.p);VOL.y=F.yaw;VOL.h=F.pitch;}VOL.q.copy(F.p);}
function volSala(){if(!VOL.in||VOL.p.distanceTo(F.p)<1.2)return false;const k=VOL.in;fadeDo(()=>{if((S.visit||S.walk)!==k)return;F.p.copy(VOL.p);F.yaw=VOL.y;F.pitch=VOL.h;F.ys=undefined;F.sit=null;F.eye=1.62;pLock=true;if(S.visit)dkZera(SETS[S.visit].doors);});return true;}
/* devolve false só quando não há mais nada para fechar */
function volUm(){const on=(q,c)=>{const e=$(q);return !!e&&e.classList.contains(c);},w=$('#wait');
 if(on('#lb','on')){$('#lb').classList.remove('on');return true;}
 if(on('#tkO','on')){tkClose();return true;}
 if(w&&w.classList.contains('err')){w.querySelector('[data-w="back"]').click();return true;}
 /* troca de ambiente ou elevador em andamento: espera terminar */
 if((w&&w.classList.contains('arm'))||CENA.in||on('#fade','on')||document.body.classList.contains('lifting'))return true;
 if(OBS.m){if(GOP.q)gopFecha();else insVoltaObs();return true;}
 if(V360.on){v360Sai();return true;}if(S.zen){zenOff();return true;}
 if(KELVIN.dialog?.open){KELVIN.dialog.close();return true;}
 if(NG.kind){ngClose();return true;}if(SQH.on){sqhOff();return true;}if(DU.on){duFecha();return true;}if(NG.g||SQH.rt)return true;
 if(LUN.x){LUN.x();return true;}if(LUN.o)return true;if(BIK.on){bikOff();return true;}
 if(ADR.el&&ADR.el.classList.contains('on')){adrClose();return true;}
 {const l=[...document.querySelectorAll('.pl-song-list')].find(e=>!e.hidden&&e.offsetParent);if(l){trkMenuOpen(l.closest('.pl-song-picker'),false,false);return true;}}
 if(MUS.pn&&MUS.pn.classList.contains('open')){musOpen(false);return true;}
 if(MAPA.open){MAPA.set(false);return true;}if(INS.at){insClose();return true;}if(on('#ancP','show')){ancPanel(false);return true;}
 if(S.tab&&S.tab!=='gavea'){const b=$('#sheetB');if(b&&!b.hidden)b.click();else $('#sheetX').click();return true;}
 if(S.mq){if(MIS.R){MIS.R=null;misPainel();MQ.sujo=1;return true;}if(!MIS.pn.hidden){MIS.pn.hidden=true;misUI();return true;}mqSai();return true;}
 if(ARCO.on){arcoExit();return true;}if(S.strLock){strExit();return true;}if(S.pianoLock){pianoExit();return true;}
 if(QT.fr){qtLeave(false);return true;}if(F.sit){if(!F.sit.up)sitOff();return true;}
 if(S.visit||S.walk||S.gavea||S.lad){if(S.lad||S.gavea||!volSala())cenaDo(mqVolta);return true;}
 if(S.mode!=='navio'){modeGo('navio');return true;}
 return false;}
{const s=history.state;VOL.n=s&&s.tt>0?s.tt:0;try{history.replaceState({tt:VOL.n},'');}catch(_){}
 ['pointerup','click','keydown'].forEach(k=>addEventListener(k,()=>{if(VOL.n<VOL.max)volEnche();},true));
 addEventListener('popstate',e=>{const n=e.state&&e.state.tt>0?e.state.tt:0,tras=n<VOL.n;VOL.n=n;if(VOL.ign){VOL.ign=0;return;}if(!tras)return;
  let ok=true;try{ok=volUm();}catch(err){console.error(err);}
  if(ok){if(n<2)volEnche();return;}
  if(n>0){VOL.ign=1;history.go(-n);}});
 /* ESC passa por aqui antes de qualquer outro atalho, para um toque na tecla fechar uma camada só */
 addEventListener('keydown',e=>{if(e.key!=='Escape'||e.isComposing)return;e.preventDefault();e.stopImmediatePropagation();if(e.repeat)return;try{volUm();}catch(err){console.error(err);}},true);}
/* peças presas a outra (o sino e a porta da gávea vão no mastro): a posição de repouso é a que elas têm ali, e na vista explodida acompanham o mastro.
   Sem isto, ao voltar da vista explodida elas ficavam soltas no ar, longe do navio */
items.forEach(it=>{const o=it.o;if(o.parent&&o.parent!==root&&it.base&&S.ex===0&&o.position.distanceTo(it.base)>.01){it.base=o.position.clone();it.ex=V(0,0,0);}});
