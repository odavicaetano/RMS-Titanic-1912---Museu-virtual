# RMS Titanic 1912 - Museu virtual 3D

Museu interativo em uma única página (`index.html`).

## Como abrir
- GitHub Pages ou outro serviço estático: publique a pasta inteira; todos os caminhos são relativos.
- No computador: `python -m http.server 8000` dentro da pasta e abra http://localhost:8000. Abrir o `index.html` com dois cliques também deve funcionar, mas esse modo não foi testado.

É preciso internet para o three.js e as fontes (CDN).

## Estrutura
```
index.html                      página do museu (gerada a partir de src/)
assets/models/titanic_glb.js    modelo 3D do navio (GLB comprimido, em base64)
assets/models/foguista.js       malha dos foguistas (do arquivo Pessoa.obj)
assets/models/iceberg.js        malha do iceberg (do arquivo iceberg.glb)
assets/models/LICENCA-modelo.txt
assets/audio/ship/              apito, sino e o hino tocado pelo botão do violino
assets/images/historical/       imagens históricas das fichas, por tema (ver CREDITOS.md)
ingresso/index.html             gerador de ingressos (página própria, aberta num painel do museu)
assets/models/conves_nav.js     malha de navegação dos conveses (gerada; ver abaixo)
src/                            módulos-fonte (m3d_interiores.js: acabamentos dos interiores) e build.mjs
tools/                          imagens históricas e gerador da malha de navegação
CREDITOS.md                     autoria, licenças e fontes
```

## Editar
Altere os arquivos em `src/` e rode, na raiz do projeto, `node src/build.mjs` (Node 18 ou mais novo). O script gera o `index.html` da raiz e confere a sintaxe dos scripts. Depois rode `node tools/testar-nomes.mjs`, que acusa nomes usados sem declaração. Ao publicar, altere `VERSION` em `sw.js`.

## Portas

Toda porta que liga dois ambientes está em `DOORS` ([src/m3zc_portas.js](src/m3zc_portas.js)), uma única ficha por par de ambientes. As duas faces leem a mesma ficha, então o modelo não muda ao abrir, atravessar ou voltar. Regras para novas portas:

- cadastre o par em `DOORS`; não escolha modelo, cor ou maçaneta dentro da sala. Um par sem ficha gera aviso no console;
- defina o destino na construção da porta, nunca depois;
- toda porta abre só com toque ou clique, e começa fechada ao entrar no ambiente. A decisão está em `dkToca`, `dkAlvo` e `dkBarra` (`src/m3zc_portas.js`); não crie outra regra de abertura dentro de uma sala;
- a abertura por proximidade é exclusiva dos pequenos portões das grades externas do convés dos Botes, no módulo separado [src/m6g_portoes.js](src/m6g_portoes.js);
- rode `node tools/testar-portas.mjs`: ele falha se uma porta voltar a abrir por aproximação ou se os dois sistemas se misturarem;
- rode `__ship.dkExame()` no console: `erros` precisa vir vazio. O exame confere se os dois lados existem e usam a mesma ficha.

## Suíte B-52/54/56
O conjunto fica em [src/m3zl_suite.js](src/m3zl_suite.js) (sala, dois quartos, dois banheiros) e [src/m3zk_desenho.js](src/m3zk_desenho.js) (os traços do retrato).

- **Base histórica:** sala com painéis folheados, colunetas, forro em caixotões, lareira elétrica e estofado de medalhões, pela fotografia H1589 da Harland & Wolff; ordem dos cômodos pela planta: sala, quartos com vestíbulo, banheiro, WC e passeio privativo.
- **Interpretação:** cores, tapetes, móveis e louças dos quartos e banheiros, medidas, divã. O passeio tem 12 m no museu e 15 m no navio. Não foram construídos o quarto da criadagem e o interior dos WCs; a planta mostra um WC ao lado do banheiro, e a porta fechada que o indicava saiu na v134 por decisão do autor. A saída própria do segundo quarto fica fechada. A porta em diagonal da planta foi feita reta.
- **Homenagem ao cinema, não história:** a sala (mogno avermelhado, talha dourada, estofado oliva e ouro), o primeiro quarto (damasco vermelho e cama de dossel), a pasta de desenhos, o cofre verde e o colar lembram o filme de 1997. Tudo é modelagem do museu; nenhuma imagem, desenho ou cenário do filme é usado. O retrato é um desenho original de uma mulher de 1912 que não existiu. O segundo quarto segue o estilo claro e dourado das cabines da Harland & Wolff.
- **Colar:** modelo "Heart of the Ocean", de Martin Wörister, CC BY-NC-ND 4.0. A geometria e a textura são as do autor; não as altere. A licença não permite uso comercial.

A cena The Portrait acontece dentro da sala, sem painel nem texto, só com um X para fechar. A câmera vai para trás da poltrona, e o progresso do desenho é a posição da música dividida pela duração: o último traço fecha com a última nota. Com o som desligado, ele corre em silêncio no mesmo tempo. O X, a tecla Esc e qualquer comando de andar encerram; a música some aos poucos e a câmera volta.

### Trocar o desenho da folha
O desenho é um arquivo comum: `assets/images/art/desenho-rose.jpg`. O que está lá é provisório. Para trocar, substitua o arquivo com o mesmo nome; não é preciso mudar código nem a versão do `sw.js`.

- **Tamanho:** 1600 x 1200 pixels, horizontal, proporção 4:3, JPEG. Até 1 MB, para abrir rápido no celular.
- **Outra proporção:** a imagem entra inteira, centrada, com margem de papel.
- **Papel claro:** a animação lê os contornos e as sombras da própria imagem (`dsLe`, em `src/m3zk_desenho.js`). Desenho escuro sobre papel claro dá o melhor resultado.
- **Nome:** tudo minúsculo e com final `.jpg`. Com outro nome, a cena usa os traços de reserva do museu.
- **Créditos:** ao trocar, atualize o `CREDITOS.md` e a lista `REFS` com autor e licença da nova imagem. Desenho feito para o filme de 1997 é obra protegida e pede autorização.

## Busca
A pesquisa ajuda o visitante a encontrar lugares; a exploração permite descobrir experiências. Por isso o resultado mostra só o nome do ambiente, sem avisar que ali há um jogo, uma música ou uma surpresa.

Ao criar um objeto interativo, registre as palavras do dia a dia em [src/m4b_busca.js](src/m4b_busca.js) com `buscaReg(tipo, destinos, palavras)`. Não acrescente textos como "jogar" ou "tocar" ao resultado, nem listas de atividades aos menus.

## Dia e noite
As luzes externas da noite (janelas, lâmpadas do passeio, halos) ficam em [src/m3ze_lumin.js](src/m3ze_lumin.js) e seguem `S.nf`, que vai de 0 (dia) a 1 (noite). Um elemento novo que brilha à noite deve ler esse valor; não crie outra transição.

## Jogos de mesa
Damas, dominó, vinte e um, squash, bicicleta e instrumentos usam o mesmo painel, em `src/m3v_jogos.js` (`gmStyle`, `gmSet`): nome no alto à esquerda, placar no centro exato da tela, reiniciar e fechar dentro dele. Um jogo de mesa novo entra por `ngTable`; nenhum jogo deve criar painel próprio.

## Referências no museu
A lista que o visitante vê fica em `REFS`, em `src/m5_app.js`, no menu Sobre. Acrescente ali todo recurso de terceiros, com título, autor, endereço e licença. O que não foi confirmado recebe "a verificar".

## Navegação nos conveses
A caminhada em primeira pessoa pelos conveses usa `assets/models/conves_nav.js`: uma grade de 25 cm com os pisos, os degraus (até 47 cm) e os obstáculos medidos no próprio modelo do navio. Ela só é carregada quando o visitante começa a caminhar. Para regerá-la depois de mudar o modelo:
1. Abra o museu em `localhost` e, no console do navegador, exporte para um arquivo `tris.bin` os triângulos visíveis de `__ship.root` em coordenadas locais do navio (9 floats por triângulo).
2. Rode `node tools/gerar-navegacao.mjs caminho/tris.bin '[[73.3,29.62,0],[48,29,12.4],[112,25.5,2.5],[-112,24.5,3],[30,23.3,11],[30,23.3,-11],[82,21.2,8.5],[82,21.2,-8.5],[-58.2,23,2],[-47,23,11],[-47,23,-11],[-92,21.2,8],[-70,20.3,12],[-100,21.2,9]]'` (o segundo argumento são os pontos de partida de cada região caminhável). Peças com até 1,25 m de altura (quebra-mar, claraboias, bancos, correntes) não barram o passo quando há convés no mesmo nível dos dois lados; guarda-corpos da borda, guindastes, paredes e tampos com degrau continuam valendo. Com `COMPS=1`, o script só lista as regiões encontradas; com `PNG=mapa.png`, desenha também um mapa visto de cima.

Na busca, **proa** leva ao castelo de proa. **Bússola padrão Kelvin** leva ao pé da escada entre a segunda e a terceira chaminés. Caminhe para a frente, selecione **Observar bússola** e gire a mira com o dedo, o mouse ou as setas. Feche para descer pela mesma escada. A passagem abaixo da plataforma permanece aberta.

A grade termina a 30,40 m. O módulo `src/m3h_bussola.js` mede o patamar da superestrutura e interpola o piso dos degraus acima desse limite. Ao substituir o modelo, confira o alinhamento dos corrimãos, os limites de leitura do patamar e a posição da bitácula. As áreas sem ligação externa comprovada usam os pontos de partida do menu Explorar.

Para conferir os percursos de ida e volta, as leituras de rumo e a escada com um patamar de teste, rode `node tools/testar-conves.mjs`.

## Maquete dos interiores

Quando uma sala mudar de forma, rode `node src/build.mjs` e depois `node tools/gerar-maquete.mjs`, abra o endereço indicado num navegador com WebGL e espere o aviso (alguns minutos). O script refaz `assets/models/maquete.js`.

## Instrumentos musicais

No piano, toque diretamente nas teclas ou selecione **Reproduzir músicas** ou **Acompanhado**. Na sala de recepção, gire a câmera para ver o trio e escolha Violino 1, Violino 2 ou Violoncelo. Em **No seu tempo**, uma arcada avança a melodia. Em **No ritmo**, toque ou faça uma arcada quando o círculo fechar. O botão **Reprodutor** volta ao trio.

## Hospedagem
O iceberg e os foguistas vão embutidos no `index.html`; os arquivos em `assets/models/` com esses nomes ficam só como fonte. Publique sempre a pasta inteira (o modelo do navio, os sons e as imagens continuam em `assets/`).

## PWA (instalável e offline)
- `manifest.json`, `sw.js` e a pasta `icons/` ficam na mesma pasta do `index.html`.
- Funciona em HTTPS (GitHub Pages) ou em `localhost`; abrindo o arquivo direto (file://) o Service Worker não é registrado.
- Cache-first: depois da primeira visita online, o museu abre sem internet. Ao publicar uma nova versão, altere `VERSION` no início de `sw.js`.

## Referências históricas (revisão v134)
Ordem de prioridade: Titanic, depois Olympic, depois Britannic. Lista completa e notas por peça em `CREDITOS.md`.

| Assunto | Fonte | O que comprova | O que é interpretação |
|---|---|---|---|
| Entrada da 3ª classe na popa | [RMG, Olympic, 1911](https://rmg.co.uk/collections/objects/rmgc-object-20508); [relatório britânico](https://www.titanicinquiry.org/BOTInq/BOTReport/botRepAccomo.php) | portas vizinhas para a sala geral e a de fumar, no topo da escada | corrimão, folhas, cores |
| Escadaria de ré | [Wikipedia](https://en.wikipedia.org/wiki/Grand_Staircase_of_the_Titanic); [Titanic Pages](https://www.titanicpages.com/grandstaircase) | segunda escadaria, cúpula própria, relógio mais simples | desenho da cúpula, pilastras, painéis |
| Café Parisien | fotografia H1733 (Harland & Wolff); [Titanic Pages](https://www.titanicpages.com/cafeparisien); [RMG G10679, Olympic](https://rmg.co.uk/collections/objects/rmgc-object-20403) | treliças, vime, hera, portas com vigia | cores, medidas, louça |
| Cozinha principal | [The Shipbuilder](https://www.ggarchives.com/OT/Titanic/25-ImageLibrary/TheShipbuilder-06-PassengerAccommodation.html) (lido em resumo); [History](https://www.history.com/articles/last-meal-on-titanic) | equipamentos e 19 fornos | posição, ferragens, alimentos |
| Luminárias | [The Shipbuilder](https://www.ggarchives.com/OT/Titanic/25-ImageLibrary/TheShipbuilder-06-PassengerAccommodation.html) | restaurante e banho turco | todas as outras salas |
| Correios e porão postal | [depoimento de Wheat](https://www.titanicinquiry.org/BOTInq/BOTInq09Wheat01.php) | caminho pela escada da quadra | móveis, grade, porta |
| Portas do comando e dos oficiais | sem fonte que descreva folha ou maçaneta; o conjunto vem do modelo 3D do navio | posição e desenho são os do modelo original | tudo o que se vê na porta: venezianas, chapa de latão, trinco |
| Portas da cozinha e portas duplas | [Wikipedia, 2ª e 3ª classes](https://en.wikipedia.org/wiki/Second-_and_third-class_facilities_on_the_Titanic); [Wikipedia, 1ª classe](https://en.wikipedia.org/wiki/First-class_facilities_of_the_Titanic) | porta dupla entre a escada de ré e o salão da 2ª classe | vaivém com vigia e chapa de latão, cores e medidas |
| Quadra de squash | [The Shipbuilder](https://www.ggarchives.com/OT/Titanic/25-ImageLibrary/TheShipbuilder-06-PassengerAccommodation.html); [Wheat, inquérito britânico](https://www.titanicinquiry.org/BOTInq/BOTInq09Wheat02.php); [Squash and The Titanic](https://www.oocities.org/squashcourts/TITANIC.HTM); [IU-38, p. 6](https://squashplayer.co.uk/pdfs/IU-38.pdf#page=6) | 30 x 20 pés, dois conveses de altura, galeria na extremidade, escada do E ao G a boreste, porta à esquerda na parede do fundo | corredores D e E, forma das escadas, ferragens e banco da galeria, tábua de falta, quadros de saque, luminárias |
| Trajeto do convés D ao G | [Wheat](https://www.titanicinquiry.org/BOTInq/BOTInq09Wheat01.php); [Wikipedia](https://en.wikipedia.org/wiki/First-class_facilities_of_the_Titanic); trajeto indicado para o projeto | trecho do E ao G no depoimento; escada vinda do D em fonte secundária | posição exata junto às cabines E-5 e E-201; plantas não conferidas |
| Relógios da sala de cartas | [The Electrician](https://www.ggarchives.com/OceanTravel/Titanic/25-ImageLibrary/TheElectrician.html); [Titanicology](https://www.titanicology.com/Titanica/Chronology03-28-2023.pdf); [Science Museum](https://collection.sciencemuseumgroup.org.uk/objects/co847) | dois relógios-mestres Magneta e 48 comandados | caixa, pêndulo, sons |
| Turcos dos botes | [The Shipbuilder](https://www.ggarchives.com/OT/Titanic/25-ImageLibrary/TheShipbuilder-08-WorkingArrangements.html); [TRMA](https://trmaarchive.com/db/db-01/db_06.html) | turco Welin acionado por manivela e parafuso | relação entre as rodas; braço parado |
| Corredores dos oficiais | [Titanic Pages](https://www.titanicpages.com/officersquarters) | janelas nas cabines | corredores mantidos sem janelas |
| Tapeçaria da recepção | nenhuma fotografia a bordo encontrada | havia uma tapeçaria de Aubusson | todo o desenho mostrado |
| Suíte B-52/54/56 | fotografia H1589 (Harland & Wolff) e planta do convés B, indicadas para o projeto | acabamento da sala, ordem dos cômodos | cores, quartos, banheiros, medidas |
| Pianos | [Titanic Piano](https://titanicpiano.blog/2012/03/23/titanics-first-class-pianos/); [Steinway](https://www.steinway.com/news/articles/rms-titanic-five-steinway-pianos-for-the-ages) | marca, modelos e lugares | entalhes, pernas, tom da madeira |
| Ginásio | [We Love Cycling](https://www.welovecycling.com/wide/2016/08/31/cycling-popular-first-class-gyms-titanic-early-cruise-liners) | mostrador com dois ponteiros, 440 jardas | movimento por cliques |
| Sala de fumar da 2ª classe | [RMG, Olympic](https://www.rmg.co.uk/collections/objects/rmgc-object-20502) | carvalho, couro verde, linóleo | cinzeiros de pé, castelo de cartas |
