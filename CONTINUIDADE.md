# Continuidade do navio

Relatório gerado por `node tools/testar-continuidade.mjs --relatorio` a partir de `assets/models/manifesto.js`, que é lido das próprias salas por `node tools/gerar-manifesto.mjs`.

**Situação das passagens.** *Alinhada*: o outro lado aparece pelo vão, em 3D e na mesma perspectiva, e a travessia não tem corte. *Pendente*: a porta funciona, mas a travessia ainda troca de lugar, com uma fusão entre as duas imagens, sem tela preta. Os patamares dos elevadores são passagens alinhadas: a grade só dá passagem com o carro parado naquele convés.

| | Faces de porta |
|---|---|
| Alinhada | 390 |
| Delas, lances da Grande Escadaria entre conveses (mesma escada nas duas salas, sem troca visível) | 12 |
| Pendente (fusão) | 4 |

**Como funciona.** As salas continuam montadas cada uma no seu lugar da memória; o que se une é a passagem. Por isso o mapa e a rota mostram as salas na posição que ocupam no navio, com uma ligação pontilhada onde as medidas reduzidas das salas não deixam as duas faces da mesma porta coincidirem.

## Pendentes

| De | Para | Motivo |
|---|---|---|
| Conveses externos | Máquinas, caldeiras, proa e popa | a escada da claraboia ocupa, dentro do casco, um lugar diferente do da porta no convés |

## Janelas, vigias e portalós

Nenhuma usa foto: todas mostram o navio, o mar e o céu do próprio museu, desenhados na hora. *Restrita*: a abertura existe, mas a vista é parcial.

| Ambiente | Aberturas para fora | Situação |
|---|---|---|
| Grande Escadaria (1ª classe) | janelas ou vigias | corrigida |
| Café Parisien (convés B, boreste) | janelas ou vigias | corrigida |
| Áreas da tripulação - Scotland Road, refeitório e alojamento | janelas ou vigias | corrigida |
| Piscina (convés F, boreste) | janelas ou vigias | corrigida |
| Sala de recepção da 1ª classe (convés D) | portaló de embarque | corrigida |
| Passagem de embarque da 2ª e da 3ª classe (convés E, ré) | portaló de embarque | corrigida |
| Passagem de embarque da 3ª classe (convés E, vante) | portaló de embarque | corrigida |
| Verandah Café e Palm Court (convés A, bombordo) | janelas ou vigias | corrigida |
| Verandah Café e Palm Court (convés A, boreste) | janelas ou vigias | corrigida |
| Suíte de luxo com passeio privativo (convés B) | janelas ou vigias | corrigida |
| Cabine de oficial (convés dos Botes) | janelas ou vigias | corrigida |
| Camarote de um leito da 1ª classe | janelas ou vigias | corrigida |
| Camarote de três leitos da 1ª classe | janelas ou vigias | corrigida |
| Dormitório de 38 garçons do salão | janelas ou vigias | corrigida |
| Passagens de serviço a ré da cozinha | janelas ou vigias | corrigida |
| Açougue (convés D) | janelas ou vigias | corrigida |
| Padaria (convés D) | janelas ou vigias | corrigida |
| Refeitório dos maquinistas (convés E) | janelas ou vigias | corrigida |
| Copa da 1ª classe (convés D) | janelas ou vigias | corrigida |
| Hospital (convés D, boreste, quarto do costado) | janelas ou vigias | corrigida |
| Hospital (convés D, boreste, quarto de ré) | janelas ou vigias | corrigida |
| Hospital (convés D, boreste, quarto de vante) | janelas ou vigias | corrigida |
| Hospital de isolamento (convés D, boreste) | janelas ou vigias | corrigida |
| Cirurgia (convés C, boreste) | janelas ou vigias | corrigida |
| Copa do lounge (convés A) | janelas ou vigias | corrigida |
| Alojamento dos camareiros da 3ª classe e ventiladores (convés F) | janelas ou vigias | corrigida |
| Alojamentos dos camareiros da 3ª classe e dos cozinheiros (convés F) | janelas ou vigias | corrigida |
| Rouparia (convés F, bombordo) | janelas ou vigias | corrigida |
| Primeiro quarto da suíte de luxo (convés B) | janelas ou vigias | corrigida |
| Segundo quarto da suíte de luxo (convés B) | janelas ou vigias | corrigida |
| Cabine da 1ª classe | janelas ou vigias | corrigida |
| Cabine da 2ª classe | janelas ou vigias | corrigida |
| Porão de carga e espaço aberto da 3ª classe | escotilha nº 2, olhando para cima | corrigida: convés, mastro e guindastes do modelo |
| Lounge, leitura e fumar da 1ª classe, Grande Escadaria, Verandah, camarotes do convés A | vistos de fora, pelo passeio | vidro escuro com leve transparência (v272): a menos de 7,5 m (4,6 m no celular) aparece a versão leve da sala, desfocada; de mais longe, só o vidro |
| Lounge, leitura e fumar da 1ª classe | janelas vistas de dentro | restrita: vidro leitoso com chumbo, opaco como projetado no museu |
| Demais janelas do casco vistas de fora | vigias e janelas dos conveses B a F | pendente: vidro escuro, sem interior desenhado |
| Portas vistas através de outra porta | segundo nível de profundidade | corrigida: a sala seguinte aparece na versão leve; no terceiro nível, a versão leve é fechada |
| Portas de aço da proa e da popa | convés e interior | corrigida: o outro lado aparece pela porta aberta, com a luz de lá |

## Ambientes

*Caminhável*: há caminho a pé desde a Grande Escadaria. *Isolado*: existe e é visitado pelo mapa ou pela busca, sem passagem construída. *Exemplo*: sala usada para representar várias iguais.

| Ambiente | Situação | Passagens alinhadas | Pendentes |
|---|---|---|---|
| Grande Escadaria (1ª classe) | Caminhável | 11 | 0 |
| Lounge da 1ª classe (convés A) | Caminhável | 2 | 0 |
| Sala de leitura e escrita (convés A) | Caminhável | 1 | 0 |
| Salão de fumar da 1ª classe (convés A) | Caminhável | 3 | 0 |
| Café Parisien (convés B, boreste) | Caminhável | 2 | 0 |
| Restaurante à la carte (convés B) | Caminhável | 3 | 0 |
| Quadra de squash (conveses G e F) | Caminhável | 2 | 0 |
| Biblioteca da 2ª classe (convés C) | Caminhável | 2 | 0 |
| Sala geral da 3ª classe (convés C, popa) | Caminhável | 1 | 0 |
| Sala de fumar da 3ª classe (convés C, popa) | Caminhável | 1 | 0 |
| Corredores da 1ª classe (convés B) | Caminhável | 21 | 0 |
| Áreas da tripulação - Scotland Road, refeitório e alojamento | Caminhável | 17 | 0 |
| Piscina (convés F, boreste) | Caminhável | 1 | 0 |
| Banhos turcos - sala de repouso (convés F) | Caminhável | 3 | 0 |
| Sala de recepção da 1ª classe (convés D) | Caminhável | 7 | 0 |
| Escadaria da 2ª classe (convés E ao convés dos Botes) | Caminhável | 10 | 0 |
| Corredor do convés A (boreste) | Caminhável | 3 | 0 |
| Escadaria de ré da 1ª classe (conveses A, B e C) | Caminhável | 16 | 0 |
| Corredores da 1ª classe (convés C) | Caminhável | 5 | 0 |
| Escadaria de vante da 1ª classe (conveses D, E e F) | Caminhável | 8 | 0 |
| Escada secundária da 1ª classe (conveses D e E) | Caminhável | 2 | 0 |
| Escada da quadra de squash (conveses E, F e G) | Caminhável | 5 | 0 |
| Escada da 3ª classe (Scotland Road ao salão de jantar) | Caminhável | 2 | 0 |
| Passagem de embarque da 2ª e da 3ª classe (convés E, ré) | Caminhável | 3 | 0 |
| Passagem de embarque da 3ª classe (convés E, vante) | Caminhável | 7 | 0 |
| Corredor da 2ª classe (convés E, boreste) | Caminhável | 9 | 0 |
| Corredor da 3ª classe (convés E, ré) | Caminhável | 9 | 0 |
| Corredor da 3ª classe (vante) | Caminhável | 8 | 0 |
| Corredores de vante da 1ª classe (convés D) | Caminhável | 3 | 0 |
| Corredor da 1ª classe (convés E, vante, boreste) | Caminhável | 4 | 0 |
| Escadaria de ré da 2ª classe (conveses B a E) | Caminhável | 4 | 0 |
| Sala de fumar da 2ª classe (convés B) | Caminhável | 2 | 0 |
| Verandah Café e Palm Court (convés A, bombordo) | Caminhável | 2 | 0 |
| Verandah Café e Palm Court (convés A, boreste) | Caminhável | 1 | 0 |
| Suíte de luxo com passeio privativo (convés B) | Caminhável | 3 | 0 |
| Cozinha da 1ª e da 2ª classes (convés D) | Caminhável | 2 | 0 |
| Espaço aberto da 3ª classe (convés D, vante) | Caminhável | 6 | 0 |
| Cabine de oficial (convés dos Botes) | Caminhável | 1 | 0 |
| Agência dos correios (convés G) | Caminhável | 1 | 0 |
| Câmaras frigoríficas (porão, ré) | Isolado | 1 | 0 |
| Sala dos dínamos principais (a ré da turbina) | Caminhável | 2 | 0 |
| Porão postal e de bagagens | Caminhável | 1 | 0 |
| Porão de carga refrigerada (ré) | Isolado | 1 | 0 |
| Túnel dos eixos (a ré dos dínamos) | Caminhável | 2 | 0 |
| Túnel dos eixos (compartimento de ré) | Caminhável | 1 | 0 |
| Copa da 2ª classe (convés D) | Caminhável | 1 | 0 |
| Escada dos camareiros (conveses A a E) | Caminhável | 5 | 0 |
| Copa da 3ª classe (convés F) | Caminhável | 2 | 0 |
| Cozinha da 3ª classe (convés F) | Caminhável | 1 | 0 |
| Padaria da 3ª classe (convés F) | Isolado | 0 | 0 |
| Copa do restaurante (convés B) | Caminhável | 2 | 0 |
| Cozinha do restaurante (convés B) | Caminhável | 1 | 0 |
| Entrada da 1ª classe e comissário (convés C) | Caminhável | 9 | 0 |
| Entrada da 1ª classe (convés B) | Caminhável | 10 | 0 |
| Camarotes de vante da 1ª classe (convés A) | Caminhável | 4 | 0 |
| Camarote de um leito da 1ª classe | Caminhável | 1 | 0 |
| Camarote de três leitos da 1ª classe | Caminhável | 1 | 0 |
| Dormitório de 38 garçons do salão | Caminhável | 1 | 0 |
| Passagens de serviço a ré da cozinha | Caminhável | 13 | 0 |
| Açougue (convés D) | Caminhável | 1 | 0 |
| Padaria (convés D) | Caminhável | 1 | 0 |
| Refeitório dos maquinistas (convés E) | Caminhável | 1 | 0 |
| Copa da 1ª classe (convés D) | Caminhável | 4 | 0 |
| Escada junto do hospital (conveses D e C) | Caminhável | 2 | 0 |
| Escada de serviço de bombordo (conveses D e E) | Caminhável | 2 | 0 |
| Corredores de ré da 1ª classe (convés C) | Caminhável | 2 | 0 |
| Hospital (convés D, boreste) | Caminhável | 1 | 0 |
| Hospital (convés D, boreste, quarto do costado) | Caminhável | 1 | 0 |
| Hospital (convés D, boreste, quarto de ré) | Caminhável | 1 | 0 |
| Hospital (convés D, boreste, quarto de vante) | Caminhável | 1 | 0 |
| Quarto do atendente do hospital (convés D) | Caminhável | 1 | 0 |
| Hospital de isolamento (convés D, boreste) | Caminhável | 1 | 0 |
| Cirurgia (convés C, boreste) | Caminhável | 1 | 0 |
| Escada coberta de bombordo (convés A aos Botes) | Caminhável | 2 | 0 |
| Escada coberta de boreste (convés A aos Botes) | Caminhável | 2 | 0 |
| Copa do lounge (convés A) | Caminhável | 3 | 0 |
| Escada e beliches abertos da 3ª classe (conveses E, F e G) | Caminhável | 9 | 0 |
| Escada da 3ª classe (conveses E e F, bombordo) | Caminhável | 10 | 0 |
| Alojamento dos camareiros da 3ª classe e ventiladores (convés F) | Caminhável | 1 | 0 |
| Alojamentos dos camareiros da 3ª classe e dos cozinheiros (convés F) | Caminhável | 1 | 0 |
| Rouparia (convés F, bombordo) | Isolado | 0 | 0 |
| Oficina e depósito dos maquinistas (convés G) | Isolado | 0 | 0 |
| Banhos elétricos (convés F, bombordo) | Caminhável | 1 | 0 |
| Banhos turcos - salas temperada, quente e de vapor (convés F) | Caminhável | 1 | 0 |
| Banhos turcos - salas de massagem (convés F) | Caminhável | 1 | 0 |
| Passagens da 3ª classe (convés F, a vante) | Caminhável | 8 | 0 |
| Passagens da 3ª classe (convés F, a ré da quadra de squash) | Caminhável | 6 | 0 |
| Barbearia da 1ª classe (convés C) | Caminhável | 1 | 0 |
| Refeitório das criadas e dos criados (convés C) | Caminhável | 1 | 0 |
| Depósito de cinza (convés E, bombordo) | Isolado | 0 | 0 |
| Depósito de provisões (convés G e órlope) | Isolado | 4 | 0 |
| Vinhos e destilados (órlope, ré) | Isolado | 1 | 0 |
| Mercearias (órlope, ré) | Isolado | 1 | 0 |
| Corredor de boreste do convés E (1ª e 2ª classe) | Caminhável | 2 | 0 |
| Corredores de vante da 1ª classe (convés B) | Caminhável | 1 | 0 |
| Primeiro quarto da suíte de luxo (convés B) | Caminhável | 2 | 0 |
| Banheiro da suíte de luxo (convés B) | Caminhável | 1 | 0 |
| Segundo quarto da suíte de luxo (convés B) | Caminhável | 2 | 0 |
| Banheiro da suíte de luxo (convés B) | Caminhável | 1 | 0 |
| Elevadores da 1ª classe | Caminhável | 13 | 0 |
| Elevador da 2ª classe | Caminhável | 5 | 0 |
| Cabine da 1ª classe | Exemplo | 1 | 0 |
| Cabine da 2ª classe | Exemplo | 1 | 0 |
| Cabine da 3ª classe | Exemplo | 1 | 0 |
| Salão de jantar da 1ª classe | Caminhável | 3 | 0 |
| Salão de jantar da 2ª classe | Caminhável | 3 | 0 |
| Salão de jantar da 3ª classe | Caminhável | 2 | 0 |

## Medições da v271

Vãos conferidos por imagem, parados à maior distância possível em linha reta (até 14 m): 331, entre passagens abertas e portas com a folha aberta. Fundo preto em 0 (na v270, 11 dos 102 vãos sem folha). Outras 19 portas não têm espaço para recuo e foram conferidas só na travessia.

Desenho por programa, sem placa de vídeo: os tempos só servem para comparar as duas versões na mesma máquina.

| Ponto | v270 | v271 | v271, tela de celular |
|---|---|---|---|
| Corredor do convés C, 14 m da escadaria | 169 chamadas, 273 ms | 167, 270 ms | 111, 246 ms |
| Corredor do convés D, 14 m da escadaria | 126, 360 ms | 124, 372 ms | 113, 147 ms |
| Grande Escadaria | 336, 398 ms | 334, 452 ms | 89, 152 ms |
| Alto da escada da recepção | 323, 306 ms (vão preto) | 357, 386 ms (sala de verdade) | 180, 161 ms |
| Elevador em viagem | 102, 365 ms | 101, 248 ms | 103, 106 ms |

Não testado em aparelhos reais, nem com rede lenta: a memória, os quadros por segundo e os travamentos em celular continuam por medir.
