/* ---------- saídas de emergência da ré ----------
   Edward Wilding, do estaleiro, ao inquérito britânico: da sala da turbina, escadas subiam pela base da chaminé falsa (pergunta 19922); do túnel de ré, uma
   saída especial dava na casa da máquina do leme (19925). Thomas Ranger, graxeiro, subiu a chaminé falsa até o convés dos Botes (4027 a 4033) e passou
   pelo dínamo de emergência no caminho (4109). O relatório de 1912 põe esse dínamo numa plataforma do poço da turbina, no nível do convés D.
   Reconstrução: ponto exato, inclinação, patamares, corrimãos e medidas do poço. A escada seguia até os Botes; esse trecho não foi montado.
   PY: piso da plataforma; X0 e X1: pontas dos lances; Z1 e Z2: as duas filas de lances; xa a xf, za a zb: poço; xb: onde acaba a abertura no teto */
const ETB=(()=>{const FL=1.8,PY=DY.D+.15,h=(PY-FL)/3;return {FL,PY,A:FL+h,B:FL+2*h,X0:-64.6,X1:-68.6,Z1:-3.72,Z2:-4.56,W:.72,CE:15,xa:-69.95,xb:-58.3,xf:-55.05,za:-5.12,zb:3.1,yt:23.6,/* plataforma dos dínamos */pa:-66.3,pb:-58.7,Y4:PY+2.85};})();
