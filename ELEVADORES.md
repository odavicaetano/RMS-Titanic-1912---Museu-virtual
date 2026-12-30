# Elevadores, máquinas e monta-cargas (v271)

Tudo abaixo está em 3D e em funcionamento no museu. Os estados são um só por equipamento: sala, poço, casa de máquinas e mapa leem o mesmo controle (`ELV`, em `src/m3x_elevador.js`, e `MC`, em `src/m3xb_monta.js`).

## Elevadores de passageiros

| ID | Classe | Poço | Paradas | Curso | O que substituiu | Situação |
|---|---|---|---|---|---|---|
| 1A, 1B, 1C | 1ª | `elev1`, logo a vante da Grande Escadaria, x +43, lado a lado | E, D, C, B, A | 11,43 m | três cabines paradas atrás das grades, fundo pintado e viagem com indicador de andar na tela | funcionando, independentes |
| 2 | 2ª | `elev2`, na escadaria da 2ª classe, x -63 | F, E, D, C, B, Botes | 16,80 m no museu | grades fixas e a mesma viagem fingida; a grade do convés A foi retirada | funcionando |

- **Hall do convés F**. As três portas do elevador de 2ª classe dão acesso ao mesmo modelo de camarote. O visitante retorna pela porta que usou para entrar.
- **Estados:** parado, abre, aberto, fecha, solta o freio, anda, chega. O carro só parte com as duas grades fechadas; quem está na soleira impede o fechamento; quem está dentro não sai em movimento.
- **Velocidade:** 0,51 m/s, com aceleração e parada graduais. De E a A, perto de 25 segundos.
- **Cada carro tem:** cabine de 1,63 × 1,83 × 2,13 m, com teto de vidro, lâmpada, assento, manípulo e grade sanfonada; dois cabos na cabine e dois no contrapeso; máquina própria com motor, freio de sapatas, parafuso sem-fim e coroa em caixa fechada, tambor com sulcos e polia de desvio.
- **Giro do tambor:** calculado do deslocamento da cabine, com tambor de 0,30 m de raio.

**Em viagem (v271)**
- Os conveses que passam pela grade são as próprias salas, na altura e na posição delas em relação ao poço. São desenhados num quadro à parte, com metade da largura e da altura da tela, e suavizados. A cabine, a grade e o poço ficam em resolução cheia.
- Nos últimos 2,6 m a resolução sobe aos poucos; a 0,5 m do destino já está cheia. No celular, os conveses que só passam usam a versão leve da sala.
- Ordem de preparo: primeiro o destino, depois os conveses que ainda vão passar. A grade espera o destino ficar montado (no máximo 8 segundos).
- No poço, a placa de vídeo guarda até 6 salas (3 no celular). Saem primeiro as que ficaram para trás; o estado delas permanece.

**Documentado**
- Três elevadores na 1ª classe, do convés E ao A, sem chegar aos Botes; na 2ª, um, dos Botes ao F: relatório britânico de 1912, https://www.titanicinquiry.org/BOTInq/BOTReport/botRepAccomo.php
- O da 2ª classe atende seis conveses: The Shipbuilder, 1911, https://www.ggarchives.com/OT/Titanic/25-ImageLibrary/TheShipbuilder-06-PassengerAccommodation.html
- A escada da 2ª classe não tinha saída no convés A: https://www.ggarchives.com/OT/Titanic/01-PlanningBuildingLaunching/Decks-ComprehensiveDetails.html . Por isso o elevador passa por ele sem parar.
- Motor de 6 HP a 500 rotações, fabricante e monta-cargas: The Shipbuilder, 1911, https://www.ggarchives.com/OT/Titanic/25-ImageLibrary/TheShipbuilder-07-ElectricalEquipment.html
- Casa de máquinas da 2ª classe sobre a entrada do convés dos Botes: notas do naufrágio, https://wormstedt.com/RoyMengot/TitanicWreck/STERN/flyover1.html . O volume já existia no modelo do navio e não foi alterado.

**Hipótese**
- Disposição das peças dentro das casas de máquinas, forma da base, raio do tambor, lado do contrapeso e da polia, quadro de comando.
- Lugar das três máquinas da 1ª classe: no alto do poço, atrás da parede fechada do nível dos Botes. Não achamos foto nem planta do recinto. Também não achamos registro da porta de serviço, e nenhuma foi inventada: as máquinas são vistas em corte, no mapa.
- Alvenaria e guias do poço, halls dos conveses E e F, desenho das grades da 2ª classe.
- Lado das grades no convés A: a planta de 1911 parece mostrá-las voltadas para vante; no museu continuam voltadas para a escadaria.

## Monta-cargas

| ID | Equipamento | Carga | Níveis no museu | Curso | Situação |
|---|---|---|---|---|---|
| S1 | Copa do restaurante | 3 cwt (152 kg) | D (cozinha) e B (copa) | 5,94 m | funcionando |
| S2 | Provisões | 10 cwt (508 kg) | órlope e G (depósito) e D (passagens de serviço) | 10,21 m | funcionando |
| S3 | Correio | 8 cwt (406 kg) | órlope (porão postal) e G (agência) | 2,60 m | funcionando; níveis por hipótese |
| S4 | Copa dos oficiais | 3 cwt (152 kg) | nenhum | sem dado | **não construído**: a copa dos oficiais não existe no museu |

- Cada parada tem um botão por nível, mostrador de posição, tubo acústico com apito, grade travada e a mercadoria, que é uma só: ou está na gaiola, ou no nível em que foi deixada.
- Não levam pessoas.
- **Documentado:** quantidade, cargas, cursos do restaurante e das provisões, gaiola de 0,48 × 0,66 × 0,76 m da copa, botões, mostradores e tubos acústicos (The Shipbuilder, 1911, mesma página dos motores).
- **Hipótese:** o ponto de cada caixa na sala, a caixa de chapa encostada na parede, a grade, as mercadorias e os níveis do correio. As salas do museu têm medidas próprias, então as bocas do mesmo monta-cargas não ficam exatamente na mesma vertical.

## Vidraças vistas do passeio

Registro em `CVF` (`src/m7c_conves.js`); distâncias e tempos em `VLD` (`src/m7d_vistas_lod.js`).

| | Computador | Celular |
|---|---|---|
| Sala completa, ao chegar | 7,5 m | 4,6 m |
| Volta à versão leve, ao se afastar | 9,5 m | 6 m |
| Alcance da versão leve | 60 m | 32 m |
| Salas completas ao mesmo tempo | 3 | 1 |
| Versões leves ao mesmo tempo | 9 | 4 |
| Preparo antecipado da sala | até 12 m | até 12 m |
| Troca | 0,4 s | 0,4 s |

- A versão leve é a própria sala em volumes simples (pisos, paredes, forro e móveis, com as cores dela), desenhada de uma vez. Enquanto a sala completa não fica pronta, a leve continua.
- Troca por fusão entre a versão leve e a completa, na mesma perspectiva (v271).
- Vidro: tom azulado de 13% de perto a 24% de longe (12% nas janelas vistas de dentro), com reflexo do céu mais forte de viés e duas faixas de brilho fracas. O conjunto nunca passa de 38%, para o interior continuar legível. O mesmo vidro vale nas janelas vistas de dentro.
- De dentro para fora: a partir de 5 m da janela (2,5 m no celular), as peças do navio com menos de 5 pixels (9 no celular) deixam de ser desenhadas.
- Salas ligadas: lounge, salão de leitura, sala de fumar da 1ª classe, escadarias de vante e de ré, copa do lounge, verandahs, sala de fumar da 2ª classe e dez camarotes de vante por bordo. O museu tem um camarote desse trecho, e todas as janelas de camarote mostram esse mesmo.

Medição no mesmo ponto do convés A, por quadro, com desenho por programa (sem placa de vídeo, por isso os tempos são altos e só servem para comparar):

| Ponto | v269 | v270 |
|---|---|---|
| Longe das janelas | 689 chamadas, 2,54 mi de triângulos, 1,43 s | 704, 2,55 mi, 1,46 s |
| Aproximação | 642, 2,23 mi, 1,28 s | 674, 2,30 mi, 1,40 s |
| Diante do lounge | 395, 1,87 mi, 1,00 s | 386, 1,87 mi, 1,19 s |
| Ao se afastar | 678, 2,29 mi, 1,38 s | 768, 2,39 mi, 1,70 s |

**Ainda falta:** as vigias e janelas do casco nos conveses B a F, vistas de fora, continuam com vidro escuro.

## Conferência na v273

Casa de máquinas da 2ª classe conferida com a cabine em movimento: cabine e contrapeso andam a mesma distância em sentidos opostos, o giro do tambor corresponde ao cabo e o motor gira 31 vezes por volta do tambor. Nada foi refeito.
