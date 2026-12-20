# Créditos e fontes

## Modelo 3D do navio

“RMS Titanic 1912”, de Renan_1912 — https://sketchfab.com/3d-models/rms-titanic-1912-fe1019b8f4bf46eea28cdb7a866f05e0 — licença CC BY 4.0 (http://creativecommons.org/licenses/by/4.0/). Alterações feitas para o museu: compressão; divisão em partes articuladas (casco, superestrutura, chaminés, mastros, cordame, botes, hélices, leme, timão e alavancas dos telégrafos); casco escurecido e com chapeamento desenhado por shader; bandeiras subdivididas para ondular; luz noturna nas janelas; retirada de 18 molduras triangulares das laterais do convés A; faixa central do convés separada como peça própria na vista explodida; suportes das hélices deixados fixos no casco (só as hélices de bronze giram).

## Bússola padrão Kelvin

O [relatório do inquérito britânico de 1912](https://titanicinquiry.org/BOTInq/BOTReport/botRepLSApp.php) identifica a bússola padrão Kelvin com espelho azimutal. O artigo [True Course](https://www.encyclopedia-titanica.org/articles/true_course.pdf) documenta a plataforma entre a segunda e a terceira chaminés. A [coleção do National Maritime Museum](https://www.rmg.co.uk/collections/objects/rmgc-object-7120) serviu de referência para o desenho do instrumento.

A vista ampliada é uma reconstrução didática. A rosa usa quadrantes e 32 rumos. Os números abaixo dela facilitam a leitura em graus de 000° a 359°. Para a região do naufrágio, a simulação adota [declinação aproximada de 24° a oeste em abril de 1912](https://www.titanicology.com/Strangers/PeakInsideApp-A.pdf) e desvio residual nulo. A calibração individual da bússola original é desconhecida nesta simulação.

## Iceberg

Malha do arquivo “iceberg.glb”, fornecido pelo autor do museu (origem e licença não verificadas). Simplificada e convertida para `assets/models/iceberg.js`; as cores do gelo (branco acima da água, azulado na parte submersa) são calculadas pelo museu, sem textura de terceiros. A linha d'água segue a marcação enviada pelo autor.

## Oceano

O arquivo “mar.blend” (Blender 2.79), fornecido pelo autor do museu, serviu de referência técnica: o mar do museu reproduz no shader os parâmetros do modificador Ocean desse arquivo (vento ~10 m/s, espectro de ondas com escolha de direções, faixa de espuma nas cristas) e a mistura de reflexos do seu material. Nenhuma geometria ou textura do arquivo foi copiada para o pacote.

## Foguistas

Malha humana do arquivo “Pessoa.obj”, fornecido pelo autor do museu (origem e licença não verificadas). Convertida para `assets/models/foguista.js`, com cores por região, um esqueleto simples (quadril, tronco, ombros e cotovelos) e animação procedural de pá; a pá e o carvão são geometria própria do museu.

## Imagens históricas

Pasta `assets/images/historical/`, dividida em exterior, interiors, navigation, engineering, construction, blueprints e documents. As imagens do Wikimedia Commons constam lá como domínio público ou sem restrições conhecidas; confira a página de cada arquivo antes de reutilizar. As duas imagens já incluídas foram fornecidas pelo autor do museu e não tiveram a origem verificada.

| Arquivo | Incluído no pacote | O que mostra | Autoria / origem | Página no Commons |
|---|---|---|---|---|
| blueprints/titanic-perfil-planos-1911.jpg | sim | Desenho técnico de época: perfil longitudinal do Titanic. | Arquivo fornecido pelo autor do museu (“Titanic Original Plans”); origem exata não verificada | — |
| engineering/popa-leme-dique-seco.jpg | sim | Fotografia de época: popa, leme e hélices de um navio da classe Olympic em dique seco; não confirmado se Titanic ou Olympic. | Arquivo fornecido pelo autor do museu; autoria não verificada | — |
| exterior/titanic-partida-southampton-1912.jpg | não (baixar com o script) | Fotografia de 1912. O Titanic deixa Southampton em 10 de abril de 1912. | F. G. O. Stuart · domínio público | https://commons.wikimedia.org/wiki/File:RMS_Titanic_3.jpg |
| construction/titanic-pronto-para-lancamento-1911.jpg | não (baixar com o script) | Fotografia de 1911. O casco na carreira do estaleiro Harland & Wolff, pronto para o lançamento. | Robert John Welch, fotógrafo da Harland & Wolff · domínio público | https://commons.wikimedia.org/wiki/File:RMS_Titanic_ready_for_launch%2C_1911.jpg |
| engineering/olympic-popa-leme-helices-1911.png | não (baixar com o script) | Fotografia de 1911 — navio gêmeo. Popa, leme e hélices do Olympic em dique seco. Não se conhecem fotografias das hélices do Titanic. | Coleção George Grantham Bain, Biblioteca do Congresso dos EUA · sem restrições conhecidas | https://commons.wikimedia.org/wiki/File:View_of_the_stern_and_rudder_of_the_Olympic_in_drydock.png |
| interiors/titanic-ginasio-1912.jpg | não (baixar com o script) | Imagem de 1912. O ginásio, em folheto da White Star Line. | White Star Line, “White Star Line Triple Screw Steamers” · domínio público | https://commons.wikimedia.org/wiki/File:Titanic_gymnasium.jpg |
| interiors/grande-escadaria-desenho-1912.jpg | não (baixar com o script) | Desenho de época, não fotografia. A Grande Escadaria num folheto promocional de 1912. Não se conhecem fotografias da escadaria do Titanic. | White Star Line · domínio público | https://commons.wikimedia.org/wiki/File:Drawing_of_the_Grand_Staircase_onboard_the_RMS_Titanic_from_the_1912_promotional_booklet.jpg |
| documents/iceberg-prinz-adalbert-1912.jpg | não (baixar com o script) | Fotografia de abril de 1912. Iceberg fotografado do vapor Prinz Adalbert, apontado como o provável iceberg da colisão. | Comissário-chefe do Prinz Adalbert · domínio público | https://commons.wikimedia.org/wiki/File:Titanic_iceberg.jpg |
| exterior/titanic-provas-de-mar-1912.jpg | não (baixar com o script) | Fotografia de 1912. O Titanic no início das provas de mar, em 2 de abril de 1912. | Autor desconhecido, via Arquivos Nacionais dos EUA · domínio público | https://commons.wikimedia.org/wiki/File:RMS_Titanic_sea_trials_April_2%2C_1912.jpg |

## Gerador de ingressos

`ingresso/index.html` é o gerador de ingressos fornecido pelo autor do museu, com fontes, imagens do ingresso e lista de passageiros já embutidas. Só a aparência da interface foi adaptada ao museu; o desenho e a exportação do ingresso (PNG 3000 × 1500) não foram alterados.

## Autoria

Desenvolvido por Davi Caetano — https://www.linkedin.com/in/davicaetanosilva/

## Sons

Mar, água no casco, máquinas, colisão, ruídos estruturais do naufrágio, curto-circuito no apagamento das luzes e foguetes são sintetizados no navegador (Web Audio, ruído filtrado); não há arquivos de efeitos de terceiros.

Apito e sino: `assets/audio/ship/apito-titanic.mp3` e `assets/audio/ship/sino-titanic.mp3`, gravações fornecidas pelo autor do museu (“Apito ou buzina Titanic.mp3” e “Sino Titanic.mp3”); origem e licença não verificadas. Só se o arquivo não carregar o museu toca a versão sintetizada.

Música — `assets/audio/ship/nearer-my-god-to-thee.mp3`: “Nearer, My God, to Thee”, letra de Sarah Flower Adams (1841), melodia tradicional. Gravação: regência de Randy Miller; álbum *Titanic: The Ultimate Collection* (Varèse Sarabande Records, 1998); distribuição Universal Music Group. Dados tirados dos metadados do YouTube informados pelo autor, não conferidos na fonte original. A atribuição não substitui a autorização para usar a gravação.

## Bibliotecas

three.js r128 (licença MIT), GLTFLoader e meshopt_decoder, carregados por CDN. Fontes Barlow, Barlow Condensed e IBM Plex Mono (Google Fonts, licença OFL).

## Chaves Willett-Bruce dos apitos (reconstrução aproximada)
- Samuel Halpern, “The Instruments and Equipment of Titanic's Navigating Bridge”: duas chaves Willett-Bruce na antepara de vante da ponte de navegação e controles nas cabines das asas.
- *The Shipbuilder* (1911), transcrito na Encyclopedia Titanica: apitos acionados eletricamente; temporizador Willett-Bruce que soava de 8 a 10 s a cada minuto em cerração.
- Science Museum Group: caixa temporizadora Chadburns/Willett-Bruce (1954), usada como referência visual de época posterior.
Forma, inscrições e posição exata das chaves no modelo são interpretações; não reproduzem uma peça documentada.

## Ponte de comando, casa do leme e sino da gávea
- *The Shipbuilder* (1911), descrição do convés dos botes (GG Archives): casa do leme a ré da ponte, com o timão e a bússola de governo; sala de cartas logo atrás; aposentos do comandante e sala de navegação a boreste; demais oficiais a bombordo.
- Art Braunschweiger, “On Titanic's Bridge” (Encyclopedia Titanica): ponte de navegação com timão auxiliar ligado por eixo sob o teto ao telemotor da casa do leme, onde ficava o timão principal.
- Titanic Connections, “Titanic Tours – The Bridge”: nove janelas na ponte, cinco telégrafos, telemotor Brown Brothers na casa do leme.
- RMS Titanic Inc., “Titanic Artifacts”: sino da gávea, recuperado em 1987.
- Titanic Pages, “Lookouts and Crow's Nest”: gávea acessada por escada interna do mastro, com sino e telefone; Fleet deu três toques.
- Paul Lee (paullee.com) e imagens do naufrágio: gancho do sino acima da porta da gávea no mastro de proa.
- Sino do Mauretania (Smartify/Merseyside Maritime Museum): sino de gávea preso a suporte em forma de turco, usado como referência de suporte.
- Telégrafos da casa de máquinas: depoimento de Frederick Scott (Inquérito Britânico, 5523–5541) e “The Engineers Lost Aboard Titanic”.
Interiores da sala de cartas e da sala de navegação, portas da casa do leme, suporte e badalo do sino são reconstruções aproximadas.

## Casa do leme, telefones, portas estanques e salas do comando
- Art Braunschweiger, “On Titanic's Bridge” (Encyclopedia Titanica): telefones em circuitos dedicados entre a casa do leme e castelo de proa, gávea, casa das máquinas alternativas e ponte de atracação; porta de cada lado da casa do leme para a ponte e as asas; porta de ré a bombordo para a sala de cartas e o corredor dos oficiais; porta de ré a boreste para a sala de navegação, e dela para os aposentos do comandante.
- Inquérito britânico, relatório (equipamento elétrico): telefones alto-falantes de padrão naval; portas estanques liberadas por eletroímãs.
- *The Shipbuilder* (1911), citado no fórum da Encyclopedia Titanica: a chave das portas estanques ficava no “bridge shelter or chart room”.
- Depoimentos de Frederick Fleet (inquéritos americano, 5239–5247, e britânico, 17278–17286): três toques no sino, telefonema à ponte, “What do you see?” — “Iceberg right ahead” — “Thank you”.
Interiores da sala de cartas e da sala de navegação, telefones, chave das portas estanques e porta da gávea: reconstruções aproximadas.

## Conveses caminháveis, estação Marconi, Grande Escadaria e áreas da tripulação (revisão de 2026)
- Fonte consultada: Inquérito britânico de 1912, relatório, seção de acomodações (titanicinquiry.org, “botRepAccomo”). Dela vêm: estação de telegrafia e alojamento dos operadores na linha de centro do convés dos Botes, a ré da chaminé de vante; entrada e escadas da 1ª classe a ré da casa dos oficiais; duas escadas de ferro da tripulação na ré do convés dos Botes para o convés A; maquinário de âncoras e amarração no castelo de proa; refeitórios de marinheiros e foguistas sob o castelo (convés C); alojamento de foguistas à vante no convés D, com as escadas em espiral para o túnel até as caldeiras; corredor de serviço (“working passage”) a bombordo no convés E, com acesso aos refeitórios da 3ª classe por uma escada larga a meia-nau.
- As páginas da Encyclopedia Titanica sobre a instalação Marconi e a Grande Escadaria recusaram o acesso automatizado durante a revisão e não foram lidas.
- Caminhada nos conveses: pisos, degraus e obstáculos medidos no próprio modelo de Renan_1912; nada foi acrescentado ao casco. As marcas azuis de “acesso do museu” não são escadas históricas.
- Estação Marconi: divisão em sala de operação, sala silenciosa acolchoada e camarote dos operadores; disposição dos aparelhos, medidas, móveis e iluminação são reconstrução aproximada, sem planta de referência.
- Grande Escadaria: painéis de ferro forjado com volutas e rosetas douradas, desenhados a partir do estilo conhecido por fotografias do Olympic; o desenho exato dos painéis do Titanic não foi reproduzido.
- Scotland Road, refeitório e alojamento dos foguistas: reunidos lado a lado para a visita; no navio ficavam em conveses diferentes. Medidas, móveis e acabamentos aproximados.
- Portas do convés dos Botes para a Grande Escadaria e o ginásio: posições aproximadas.
- Relógio “Honour and Glory Crowning Time”: figuras da Honra (com livro) e da Glória (com coroa de louros) em baixo-relevo simplificado, com pilastras e arco; composição aproximada, não reproduz o entalhe original. O mostrador marca a hora local do visitante.
- Asa de boreste da ponte: lâmpada de sinais Morse e foguetes de socorro, a partir dos depoimentos do 4º oficial Joseph Boxhall nos inquéritos de 1912 (tentativa de chamar com a lâmpada um navio visto ao longe; cerca de oito foguetes). Forma, suporte, soquete e caixa: reconstrução aproximada.
- Interiores públicos e cabines (módulo `src/m3d_interiores.js`): detalhes acrescentados aos cenários existentes, todos reconstrução aproximada, com localização pelo Inquérito britânico (sala de recepção e salão de jantar da 1ª classe no convés D; biblioteca da 2ª classe no convés C, entre as escadas da 2ª classe; salas geral e de fumar da 3ª classe no convés C, sob o tombadilho):
  - salão de jantar: forro com nervuras em gesso de estilo jacobino, piso de ladrilhos de linóleo (padrão e cores supostos), louça com borda dourada e copos na 1ª classe, louça simples na 2ª e pratos e canecas na 3ª;
  - sala de recepção da 1ª classe: ambiente novo, ao pé da Grande Escadaria e ligado ao salão de jantar e aos elevadores; cor e desenho do tapete, móveis e disposição não documentados;
  - lounge: lustre de bronze e uma estatueta de Ártemis (Diana de Versalhes) sobre a lareira, forma simplificada;
  - sala de leitura: tinteiros, mata-borrões e papel de carta nas escrivaninhas; Café Parisien: trepadeiras na treliça;
  - cabines: coletes salva-vidas de cortiça guardados em cada cabine, vigias, cortinas nos beliches da 2ª classe, tapete e campainha do camareiro na 1ª;
  - biblioteca da 2ª classe: cortinas de seda nas janelas (cor suposta); sala geral da 3ª classe: piano de armário, relógio e quadro de avisos;
  - casa de máquinas: mostradores dos manômetros da plataforma de manobra com escala em libras; a leitura de cerca de 215 lb/pol² corresponde à pressão de trabalho das caldeiras, as demais são ilustrativas.
- Lâmpada de sinais Morse (asa de boreste): lâmpada elétrica com obturador de palhetas, como as lâmpadas de sinais de bordo do início do século XX, em que a luz fica acesa e as palhetas formam pontos e traços. As sequências SOS e “AA AA AA” (chamada geral) são demonstrações do código, com unidade de 0,16 s; não reproduzem nenhum sinal enviado pelo Titanic. Forma e posição: reconstrução aproximada.
- Piano de armário da sala geral da 3ª classe: modelo e som sintetizado são reconstrução aproximada; não representam um instrumento identificado.
- Ponta da proa: o visitante chega até junto à roda de proa pelos corredores ao longo da amurada do modelo; o pé do estai e outros topos de peças não contam como piso.
- Piano: “Nearer, My God, to Thee”, melodia Bethany (Lowell Mason, 1856), domínio público, tocada pelo próprio piano com baixo simples (arranjo do museu). Relatos de sobreviventes mencionam hinos tocados pela banda no fim; se foi este hino, e com qual melodia (Bethany ou Horbury), é debatido.

## Conjunto de cordas, motor musical e revisão de interiores (novembro de 2026)
- Instrumentos (dois violinos, violoncelo, arcos, estantes e cadeiras) na sala de recepção da 1ª classe, convés D: modelagem procedural própria do museu (curvas, sem modelos 3D, fotografias ou texturas de terceiros). As texturas de abeto, bordo flamejado e pau-brasil são geradas no navegador.
- Referências indicadas pelo autor do museu para a tipologia dos instrumentos e do ambiente: violino atribuído a Wallace Hartley (Encyclopedia Titanica; ABC News, 2013; Huddersfield Philharmonic), violinos, violoncelos e arcos do Metropolitan Museum of Art (objetos 504254, 502365, 504918, 501565, 505461, 898377, 503012, 503235, 503221) e fotografias da sala de recepção do Olympic (Wikimedia Commons; Library of Congress). Essas páginas não foram lidas durante esta revisão (a Encyclopedia Titanica recusa acesso automatizado). A modelagem segue a anatomia geral de violinos e violoncelos de fins do séc. XIX e início do XX e não é réplica de nenhum instrumento, inclusive o de Hartley; não reproduz danos posteriores.
- A disposição dos instrumentos fora de uso não é documentada: é uma reconstrução artística plausível. As fotografias da sala de recepção são do Olympic, gêmeo do Titanic.
- Som das cordas: síntese em Web Audio própria do museu (sem amostras gravadas nem SoundFonts): espectro de corda friccionada, três vozes por nota (naipe) e reverberação de sala, tocando arranjos para dois violinos e violoncelo gerados no navegador a partir das mesmas partituras do piano (assets/audio/piano-midi-songs.js). A sequência indicada pelo autor no Online Sequencer (n.º 1665184) serviu só como referência de sonoridade desejada; ela não pôde ser aberta (verificação anti-robô) e nenhuma nota ou amostra dela foi usada. As faixas do filme Titanic (1997) são identificadas como interpretações modernas e separadas do repertório anterior a 1912; nenhuma é apresentada como música tocada a bordo.
- Cabine da 3ª classe: quatro leitos em dois beliches de ferro; havia cabines de 2, 4 e 6 leitos, e esta é uma configuração entre várias. Disposição e acabamento aproximados.
- Palmeiras de salão (todos os ambientes): modeladas proceduralmente como as kentias em vaso dos interiores da época; espécie e vasos exatos do Titanic não documentados aqui.
- Sala de recepção, escadaria do convés D (correção histórica): a versão anterior tinha quatro degraus subindo até uma porta na antepara de vante, inexistente no navio. Agora a Grande Escadaria de vante desce do convés C em dois lances laterais até um patamar junto à antepara de vante e, dali, num lance central largo, até o piso da sala; o poço fica aberto até o forro do convés C. Fontes consultadas: titanicpages.com (Grand Staircase: escadaria do convés de botes até o convés D, continuação mais estreita até o E; candelabro de bronze dourado com 21 lâmpadas elétricas no pé da escada; tapeçaria na parede em frente à escada; elevadores próximos) e a fotografia da sala de recepção do Olympic, 1911 (William H. Rau, Wikimedia Commons, domínio público), usada só como apoio, com prioridade para a configuração do Titanic. As plantas dos conveses C, D e E da Encyclopedia Titanica não puderam ser abertas (acesso automatizado recusado). Medidas (9 degraus de 17,2 cm por lance, largura dos lances, dimensões do poço), posição exata dos três elevadores (à vante da escadaria, posição na sala aproximada), desenho do candelabro e tema da tapeçaria são reconstrução aproximada. Relógio "Honra e Glória", cúpula de vidro e querubim ficam só nos conveses superiores e não aparecem aqui.
- Grande Escadaria (cena do convés A): duas aberturas no piso, ao lado do pé dos lances, com a escada que desce aos conveses inferiores. A posição é aproximada; ali fica a transição do museu para a sala de recepção do convés D (os conveses B e C da escadaria não são reconstruídos). As três grades de elevador, nos dois níveis, abrem o painel do elevador e os poços não podem ser atravessados.
- Pintura da Grande Escadaria no topo dos lances da sala de recepção: ilustração em perspectiva gerada no navegador, só para indicar a subida; não é fotografia nem reconstrução exata.
- Lareiras: no salão de fumar da 1ª classe, fogo de carvão aceso com chamas animadas (shader próprio). Fontes de divulgação descrevem essa lareira como a única a carvão de verdade a bordo e as demais com aquecedores elétricos. No lounge e na sala de leitura há aquecedor elétrico de efeito carvão, com barras incandescentes e sem chamas. O desenho da grelha e do aquecedor é aproximado, e a lareira do lounge não está bem documentada nas fontes consultadas.
- Viagem de elevador: tela da cabine com indicador de andar de latão (desenho aproximado), som de motor e campainha de chegada. É uma transição do museu, não a reprodução de um indicador do Titanic.
- Ponte de comando: inscrições dos instrumentos e placas (telégrafo, controle dos apitos, quadro das portas estanques, carta, relógio-mestre, portas) traduzidas para o português, por escolha do museu; no navio eram em inglês.
- Transições: no topo dos lances laterais (convés C) uma placa identifica a passagem para a cena da Grande Escadaria como transição do museu, não como arquitetura do navio. A escada para o convés E não é reconstruída e está indicada por placa.


## Amostras do violino e violoncelo (v45)
FluidR3_GM (Frank Wen), renderizadas pela coleção MIDI.js Soundfonts, seleção de notas individuais. Créditos e licenças em [assets/audio/strings/LICENSE.md](assets/audio/strings/LICENSE.md). As articulações e a expressão são estimadas pelo motor do museu a partir dos eventos de notas disponíveis.

- Tocar com o arco (violino 1, violino 2 e violoncelo da sala de recepção): interação do museu. Os violinos ficam em pé no assento, encostados na cadeira; a disposição dos instrumentos fora de uso continua sendo reconstrução artística. Os outros dois instrumentos podem acompanhar: na melodia guiada, o trecho do arranjo correspondente a cada arcada; no modo livre, a música no andamento normal. O arco sai da estante e pousa sobre as cordas; arrastar passa o arco. Melodia guiada usa a parte de cada instrumento do arranjo do conjunto; modo livre em primeira posição (corda solta e quatro dedos). Som com as mesmas amostras gravadas das cordas, sustentadas em laço. Não reproduz técnica real de arco nem afinação temperada de um violinista.
- Explodido: os triângulos que cruzavam os planos de separação das peças do modelo são cortados no plano ao carregar, para a separação ficar reta.
- Caminhada externa: sem acessos artificiais (marcas azuis e teletransportes removidos). A ponte, o convés dos Botes, o convés B de vante, o poço de vante e o castelo de proa se ligam pelas escadas do próprio modelo; o gerador da malha fecha apenas vãos de uma coluna (25 cm) na geometria, como o que interrompia as escadas laterais de vante em x ≈ 70,9. A popa e os passeios de ré dos conveses A e B, cujas ligações externas não puderam ser comprovadas em plantas consultadas nesta revisão, ficam acessíveis pelos pontos de partida do menu Explorar.
- Prática musical: cordas com Livre e Acompanhado (no seu tempo; no ritmo, com trilha, ponto dourado e anel) e piano com Livre, Acompanhado por ritmo e Acompanhado pelas teclas. As trajetórias de arco são geradas pelo museu a partir das durações do arranjo (arcadas alternadas, comprimento proporcional à duração); não reproduzem a arcada de um músico real.
- Aposentos do comandante integrados ao navio: o cenário existente foi encaixado dentro da casa dos oficiais, a boreste, a ré da sala de navegação (x 56,4 a 64,4 m), conforme a zona documentada da ficha (sala de estar, quarto e banheiro, logo atrás da casa do leme). A porta entre a sala de navegação e os aposentos é a já existente nessa parede, agora com folha e dobradiça; a passagem é física, sem transição. Medidas internas e mobiliário continuam reconstrução aproximada.
- Corredor dos oficiais e estação Marconi integrados ao navio: a casa dos oficiais é oca no modelo entre a sala de cartas (x 64,2 m) e a antepara de ré (x 41,3 m); um corredor a bombordo liga a sala de cartas à estação Marconi, encaixada a bombordo da linha de centro em x 41,4–50 (zona da ficha, a ré da chaminé de vante). As portas das cabines dos oficiais ficam fechadas; disposição das cabines, largura do corredor e medidas da estação são reconstrução aproximada, não tiradas de planta.
- Ginásio integrado ao navio: o cenário existente (13 × 5,5 m) foi encaixado a boreste no convés dos Botes, logo a ré da entrada de boreste da Grande Escadaria (x 18–31 m), com a porta do convés junto ao vestíbulo, como descrevem as fontes (ginásio imediatamente a ré da entrada da escadaria, com a entrada ao lado dela). A posição exata da porta não foi conferida em planta. A porta interna para o vestíbulo fica fechada. A Grande Escadaria continua como cenário à parte: ela desce por cinco conveses, que no modelo são maciços, e encaixá-la exigiria reconstruir o poço inteiro.
- Escadas em espiral e túnel dos foguistas: construídos dentro do navio a partir da descrição do relatório britânico de 1912 (Board of Trade, “Decks and Accommodation”): no convés D, logo a ré dos alojamentos dos foguistas, uma escada em espiral de cada lado da linha de centro, descendo até um túnel estanque sobre o teto do fundo duplo, que levava canos e válvulas das bombas de vante e terminava, junto à sala de caldeiras de vante (nº 6), numa porta estanque vertical de corrediça. O túnel passa pelos porões 3 e 2 (x 64,2 a 98 m) e as escadas ficam no porão 1. Diâmetro das escadas, patamares, altura do túnel e altura do convés D neste ponto são reconstrução aproximada. A porta estanque desce quando as portas estanques são fechadas pela ponte. A porta dos alojamentos, no topo, fica fechada. Fonte: https://www.titanicinquiry.org/BOTInq/BOTReport/botRepAccomo.php
- Portas de passagem dos salões (revisão v66): a porta deixou de ser uma imagem colada na parede. Agora há vão recortado, batente com espessura, guarnição, três dobradiças, maçaneta dos dois lados e folha que gira para fora ao se aproximar; a travessia só acontece com a porta aberta. Atrás do vão há um trecho curto de corredor neutro (ilustrativo, não reconstrução de um corredor específico). Estilos: 1ª/2ª classe folha almofadada creme e guarnição de mogno; 3ª classe pinho pintado de branco; tripulação chapa de aço. Ligações removidas por não terem passagem histórica comprovada: salão de fumar ↔ Café Parisien (conveses diferentes; o café junto ao salão de fumar era o Verandah Café), Café Parisien ↔ corredor do convés B (o café era acessado pelo restaurante à la carte), banhos turcos ↔ quadra de squash (não eram contíguos), Grande Escadaria (convés dos Botes) ↔ estação Marconi (o acesso era pelo corredor dos oficiais) e a porta "Elevador" dentro do salão de jantar da 1ª classe (os elevadores ficavam na recepção, que continua ligada ao salão). Esses ambientes seguem acessíveis pelo menu do museu.
