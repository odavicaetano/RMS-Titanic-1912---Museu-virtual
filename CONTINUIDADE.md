# Continuidade do navio

Relatório gerado por `node tools/testar-continuidade.mjs --relatorio` a partir de `assets/models/manifesto.js`, que é lido das próprias salas por `node tools/gerar-manifesto.mjs`.

**Situação das passagens.** *Alinhada*: o outro lado aparece pelo vão, em 3D e na mesma perspectiva, e a travessia não tem corte. *Pendente*: a porta funciona, mas a travessia ainda usa um escurecimento rápido. Os patamares dos elevadores são passagens alinhadas: a grade só dá passagem com o carro parado naquele convés.

| | Faces de porta |
|---|---|
| Alinhada | 346 |
| Pendente (corte rápido) | 48 |

**Como funciona.** As salas continuam montadas cada uma no seu lugar da memória; o que se une é a passagem. Por isso o mapa e a rota mostram as salas na posição que ocupam no navio, com uma ligação pontilhada onde as medidas reduzidas das salas não deixam as duas faces da mesma porta coincidirem.

## Pendentes

| De | Para | Motivo |
|---|---|---|
| Grande Escadaria (1ª classe) | Entrada da 1ª classe (convés B) | os dois lados não têm a mesma parede: patamares e lances em posições diferentes |
| Lounge da 1ª classe (convés A) | Corredor do convés A (boreste) | porta giratória: a folha gira com o visitante |
| Lounge da 1ª classe (convés A) | Escadaria de ré da 1ª classe (conveses A, B e C) | porta giratória: a folha gira com o visitante |
| Salão de fumar da 1ª classe (convés A) | Verandah Café e Palm Court (convés A, bombordo) | porta giratória: a folha gira com o visitante |
| Sala geral da 3ª classe (convés C, popa) | Máquinas, caldeiras, proa e popa | passa para o trecho contínuo de máquinas, proa e popa, que é desenhado dentro do casco |
| Sala de fumar da 3ª classe (convés C, popa) | Máquinas, caldeiras, proa e popa | passa para o trecho contínuo de máquinas, proa e popa, que é desenhado dentro do casco |
| Áreas da tripulação - Scotland Road, refeitório e alojamento | Máquinas, caldeiras, proa e popa | passa para o trecho contínuo de máquinas, proa e popa, que é desenhado dentro do casco |
| Banhos turcos - sala de repouso (convés F) | Banhos turcos - salas de massagem (convés F) | os dois lados não têm a mesma parede: patamares e lances em posições diferentes |
| Sala de recepção da 1ª classe (convés D) | Entrada da 1ª classe e comissário (convés C) | os dois lados não têm a mesma parede: patamares e lances em posições diferentes |
| Corredor da 3ª classe (convés E, ré) | Máquinas, caldeiras, proa e popa | passa para o trecho contínuo de máquinas, proa e popa, que é desenhado dentro do casco |
| Espaço aberto da 3ª classe (convés D, vante) | Máquinas, caldeiras, proa e popa | passa para o trecho contínuo de máquinas, proa e popa, que é desenhado dentro do casco |
| Sala dos dínamos principais (a ré da turbina) | Máquinas, caldeiras, proa e popa | passa para o trecho contínuo de máquinas, proa e popa, que é desenhado dentro do casco |
| Entrada da 1ª classe e comissário (convés C) | Entrada da 1ª classe (convés B) | os dois lados não têm a mesma parede: patamares e lances em posições diferentes |
| Conveses externos | Máquinas, caldeiras, proa e popa | passa para o trecho contínuo de máquinas, proa e popa, que é desenhado dentro do casco |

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
| Lounge, leitura e fumar da 1ª classe, Grande Escadaria, Verandah, camarotes do convés A | vistos de fora, pelo passeio | corrigida: o interior aparece pelo vidro (no celular, desligado por desempenho) |
| Lounge, leitura e fumar da 1ª classe | janelas vistas de dentro | restrita: vidro leitoso com chumbo, opaco como projetado no museu |
| Demais janelas do casco vistas de fora | vigias e janelas dos conveses B a F | pendente: vidro escuro, sem interior desenhado |
| Portas vistas através de outra porta | segundo nível de profundidade | pendente: o fundo do segundo vão fica escuro até a aproximação |

## Ambientes

*Caminhável*: há caminho a pé desde a Grande Escadaria. *Isolado*: existe e é visitado pelo mapa ou pela busca, sem passagem construída. *Exemplo*: sala usada para representar várias iguais.

| Ambiente | Situação | Passagens alinhadas | Pendentes |
|---|---|---|---|
| Grande Escadaria (1ª classe) | Caminhável | 9 | 2 |
| Lounge da 1ª classe (convés A) | Caminhável | 0 | 2 |
| Sala de leitura e escrita (convés A) | Caminhável | 1 | 0 |
| Salão de fumar da 1ª classe (convés A) | Caminhável | 2 | 1 |
| Café Parisien (convés B, boreste) | Caminhável | 2 | 0 |
| Restaurante à la carte (convés B) | Caminhável | 3 | 0 |
| Quadra de squash (conveses G e F) | Caminhável | 2 | 0 |
| Biblioteca da 2ª classe (convés C) | Caminhável | 2 | 0 |
| Sala geral da 3ª classe (convés C, popa) | Caminhável | 0 | 1 |
| Sala de fumar da 3ª classe (convés C, popa) | Caminhável | 0 | 1 |
| Corredores da 1ª classe (convés B) | Caminhável | 21 | 0 |
| Áreas da tripulação - Scotland Road, refeitório e alojamento | Caminhável | 11 | 6 |
| Piscina (convés F, boreste) | Caminhável | 1 | 0 |
| Banhos turcos - sala de repouso (convés F) | Caminhável | 2 | 1 |
| Sala de recepção da 1ª classe (convés D) | Caminhável | 5 | 2 |
| Escadaria da 2ª classe (convés E ao convés dos Botes) | Caminhável | 10 | 0 |
| Corredor do convés A (boreste) | Caminhável | 2 | 1 |
| Escadaria de ré da 1ª classe (conveses A, B e C) | Caminhável | 15 | 1 |
| Corredores da 1ª classe (convés C) | Caminhável | 5 | 0 |
| Escadaria de vante da 1ª classe (conveses D, E e F) | Caminhável | 8 | 0 |
| Escada secundária da 1ª classe (conveses D e E) | Caminhável | 2 | 0 |
| Escada da quadra de squash (conveses E, F e G) | Caminhável | 5 | 0 |
| Escada da 3ª classe (Scotland Road ao salão de jantar) | Caminhável | 2 | 0 |
| Passagem de embarque da 2ª e da 3ª classe (convés E, ré) | Caminhável | 3 | 0 |
| Passagem de embarque da 3ª classe (convés E, vante) | Caminhável | 7 | 0 |
| Corredor da 2ª classe (convés E, boreste) | Caminhável | 9 | 0 |
| Corredor da 3ª classe (convés E, ré) | Caminhável | 8 | 1 |
| Corredor da 3ª classe (vante) | Caminhável | 8 | 0 |
| Corredores de vante da 1ª classe (convés D) | Caminhável | 3 | 0 |
| Corredor da 1ª classe (convés E, vante, boreste) | Caminhável | 4 | 0 |
| Escadaria de ré da 2ª classe (conveses B a E) | Caminhável | 4 | 0 |
| Sala de fumar da 2ª classe (convés B) | Caminhável | 2 | 0 |
| Verandah Café e Palm Court (convés A, bombordo) | Caminhável | 1 | 1 |
| Verandah Café e Palm Court (convés A, boreste) | Caminhável | 1 | 0 |
| Suíte de luxo com passeio privativo (convés B) | Caminhável | 3 | 0 |
| Cozinha da 1ª e da 2ª classes (convés D) | Caminhável | 2 | 0 |
| Espaço aberto da 3ª classe (convés D, vante) | Caminhável | 4 | 2 |
| Cabine de oficial (convés dos Botes) | Caminhável | 1 | 0 |
| Agência dos correios (convés G) | Caminhável | 1 | 0 |
| Câmaras frigoríficas (porão, ré) | Isolado | 1 | 0 |
| Sala dos dínamos principais (a ré da turbina) | Caminhável | 1 | 1 |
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
| Entrada da 1ª classe e comissário (convés C) | Caminhável | 5 | 4 |
| Entrada da 1ª classe (convés B) | Caminhável | 6 | 4 |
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
| Banhos turcos - salas de massagem (convés F) | Caminhável | 0 | 1 |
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
