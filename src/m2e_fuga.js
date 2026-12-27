/* ---------- escadas de fuga das salas de caldeiras ----------
   Edward Wilding, do estaleiro, ao inquérito britânico (perguntas 19919 e 19920): cada sala tinha escadas nos poços de ar das pontas das chaminés, do piso das
   praças ao convés dos Botes, com uma porta de aço por poço no convés E, nunca trancada, para a "working passage". Frederick Barrett (1992 e 1993): escada de
   ferro, inclinada por cima da caldeira. George Cavell (4229): atravessava-se por cima das caldeiras e subia-se a escada de fuga.
   As portas no convés E vêm da planta de 1911 (SCO, em m3b_rooms.js; x do navio = 4 - x da passagem). A escolha da porta de cada sala é leitura nossa, pela
   proximidade; na nº 1 nenhuma porta legível fica perto, e a escada dela não foi montada. Reconstrução: inclinação, largura, passarela, corrimãos e poço.
   Acima do convés E, os poços continuam até a grade do convés dos Botes: Charles Lightoller (14054 a 14059) descreveu uma, sobre o poço que descia até as
   caldeiras, na frente da chaminé de vante, igual à da parte de ré. As fontes não mostram por onde se saía lá em cima: a escada para sob a grade, sem porta.
   Lances, patamares e lugar da grade são reconstrução. YT: grade; TP: último patamar; ha: parede do lado aberto; x0 e x1: pontas dos lances; zA e zB: filas
   d: sentido da subida em x; z: vão entre duas caldeiras; xd: porta; xt: topo do lance de cima; xg: topo do lance de baixo; gal: galeria até a porta */
const FUG=(()=>{const YG=6,YE=DY.E,K=.53,FL=CALNAV.FL,S=CALNAV.SP;return [[6,-1,0,55.8,55.18,59.25,56.6],[5,-1,-S/2,29.55,30.3,41.05],[4,-1,-S/2,18.6,19.3,23.55],[3,-1,-S/2,-1.57,-.9,6.05],[2,1,-S/2,-7.1,-7.75,-16.45]].map(([no,d,z,xd,xt,xg,gal])=>{
 const xs=xt-d*(YE-YG)*K,at=y=>xs+d*(y-YG)*K;return {no,d,z,xd,xt,xg,gal,xs,xf:xg-d*(YG-FL)*K,YG,YE,/* abertura no teto da sala e poço */ho:at(8.1),hf:at(10.9),xe:d<0?Math.min(xt,xd)-.75:Math.max(xt,xd)+.6,ta:z-1.35,tb:z+.5,k:'fug'+no,YT:28.5,TP:26.35,x0:gal||xt,x1:(gal||xt)-d*1.75,ha:(gal||xt)-d*2.7,zA:z-.92,zB:z+.1};});})();
