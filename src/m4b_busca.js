
/* ================= BUSCA: OBJETOS E PALAVRAS DO DIA A DIA =================
   Princípio do museu: a pesquisa ajuda a encontrar lugares; a exploração revela as experiências. Por isso os resultados trazem só o nome do ambiente,
   sem dizer o que há nele, e escolher um resultado apenas leva a pessoa até lá.
   Todo objeto interativo novo entra aqui, com buscaReg(tipo, destino) ao lado da peça ou direto na lista:
   w: palavras (PT/EN/ES/GA), sem precisar de acento, plural nem de erro de digitação, que a busca já trata; em: destinos.
   Destino: id de ficha ('z_gin'), '@sala' para um ambiente sem ficha própria ou '>Nome|ação|argumento' para um percurso a pé. */
const BUSCA_OBJ={
 piano:{w:['piano','pianó','upright piano','piano de armario','grand piano','pianista','tocar piano'],em:['z_esc_b','z_jan2','z_geral3']},
 partitura:{w:['partitura','partituras','sheet music','score'],em:['z_esc_b','z_recep','z_jan2','z_geral3']},
 musica:{w:['musica','musicas','music','cancao','ceol'],em:['z_recep','z_esc_b','z_ab3','z_jan2','z_geral3']},
 violino:{w:['violino','violin','fiddle','rabeca','violines','veidhlín','veidhlíní'],em:['z_recep','z_ab3']},
 orquestra:{w:['orquestra','banda','musicos','quarteto','orchestra','band','musicians','orquesta'],em:['z_recep','z_ab3']},
 cello:{w:['violoncelo','cello','violoncello','violonchelo','dordveidhil'],em:['z_recep']},
 sanfona:{w:['sanfona','acordeao','gaita de fole','accordion','acordeon'],em:['z_ab3']},
 domino:{w:['domino','dominoes','dúradáin'],em:['z_fum3','z_fum2']},
 baralho:{w:['baralho','cartas de baralho','jogo de cartas','jogar cartas','playing cards','deck of cards','card game','baraja','naipes','blackjack','black jack','vinte e um','21','veintiuno','twenty one','cártaí imeartha'],em:['z_ab3','z_fum3','z_fum2']},
 damas:{w:['damas','dama','jogo de damas','tabuleiro','checkers','draughts','táiplis'],em:['z_geral3']},
 jogos:{w:['jogo','jogos','jogo de mesa','jogos de mesa','game','board games','juego','cluiche'],em:['z_ab3','z_fum3','z_geral3','z_fum2','z_squash']},
 squash:{w:['raquete','raqueta','racket','racquet','bola de squash','quadra'],em:['z_squash']},
 academia:{w:['bicicleta','bike','bicicleta ergometrica','remo','remador','camelo','camelo eletrico','cavalo eletrico','saco de pancada','boxe','haltere','musculacao','malhar','bicycle','rowing machine','punching bag'],em:['z_gin']},
 luneta:{w:['luneta','telescopio','binoculo','monoculo','telescope','spyglass','binoculars','catalejo','teileascóp'],em:['z_oficiais','z_cap']},
 timao:{w:['timao','volante','direcao','roda do leme','manche','steering','steering wheel','helm','wheel','timon'],em:['z_ponte','ponteAtrac','lemeMaq']},
 bussola:{w:['bussola','compasso nautico','compass','brujula','compás'],em:['z_ponte','bussolaPadrao','ponteAtrac']},
 velocidade:{w:['freio','frear','marcha','cambio','acelerar','acelerador','alavanca','brake','throttle','gear'],em:['z_ponte','salaMaq']},
 calcado:{w:['sapato','bota','botina','calcado','shoe','boot','zapato','bróg'],em:['@corrC','@corr2','@corr3','@corr3v']},
 mala:{w:['mala','malas','bau','maleta','valise','suitcase','trunk','baggage','equipaje','maleta de viagem'],em:['z_bag','z_suite','@corr3','@corr3v','z_embE','z_embF']},
 brinquedo:{w:['brinquedo','boneca','piao','crianca','toy','doll','juguete'],em:['z_geral3','@corr3','@esc3']},
 sextante:{w:['sextante','sextant'],em:['z_oficiais']},
 cha:{w:['xicara','cha','bule','tea','cup of tea'],em:['z_cafe','z_palm','z_suite']},
 suite:{w:['suite','rose','jack','desenho','retrato','lapis','caderno de desenho','colar','joia','coracao do oceano','diva','millionaire suite','b52','b 52','b52 54 56','drawing','portrait','necklace','heart of the ocean','sketch'],em:['z_suite']}
};
function buscaReg(tipo,em,w){const o=BUSCA_OBJ[tipo]||(BUSCA_OBJ[tipo]={w:[],em:[]});[].concat(em).forEach(k=>{if(!o.em.includes(k))o.em.push(k);});(w||[]).forEach(k=>o.w.push(k));BIX=null;return o;}
