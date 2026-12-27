/* ---------- escadas da casa de máquinas até o convés dos Botes ----------
   Edward Wilding, do estaleiro, ao inquérito britânico (pergunta 19921): da casa de máquinas, escadas subiam pela claraboia direto ao convés dos Botes, e
   havia também portas para o convés E. A planta de 1911 desse convés (The Shipbuilder, Plate 3a) mostra a caixa das máquinas alternativas entre duas casas
   de tanques, cada uma com uma porta para fora, perto da ponta de ré.
   Reconstrução: número de lances, inclinação, patamares, corrimãos, estrutura da caixa e o caminho entre a escada e as duas portas (a casa dos tanques não
   foi montada). No modelo externo essa casa fica a vante da casa de máquinas montada por dentro: a porta liga os dois cenários.
   Y3: piso das tampas dos cilindros; YT: convés; X0 e X1: pontas dos lances; Z1 e Z2: as duas filas; xa a xb, -zb a zb: caixa; yt: alto das paredes */
/* céu visto por vidro ou grade, de dentro: claro de dia, escuro à noite (cor em cmdStep, m6_cmd.js) */
const MCEU=new T.MeshBasicMaterial({color:0xbfd0da,side:T.DoubleSide,fog:false});
const EGC=(()=>{const Y3=11.4,YT=28.5,N=5;return {Y3,YT,N,h:(YT-Y3)/N,X0:-37.6,X1:-40.4,Z1:2.2,Z2:1.3,W:.72,L:1.02,xa:-41.55,xb:-34.2,zb:3,yt:31.1,/* porta: x no navio, por bordo */P:{maqB:[1,-26.9],maqP:[-1,-25.9]},XP:-40.92};})();
