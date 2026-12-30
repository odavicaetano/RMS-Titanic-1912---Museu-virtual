/* Titanic museum locale catalog. No network or location permission required. */
(function(){
'use strict';
const catalog={
"Mapa completo isométrico":["Complete isometric map", "Mapa completo isométrico", "Léarscáil iomlán isiméadrach"],
"Localização":["Location", "Ubicación", "Suíomh"],
"Camadas":["Layers", "Capas", "Sraitheanna"],
"Camadas do mapa":["Map layers", "Capas del mapa", "Sraitheanna na léarscáile"],
"Perfil":["Profile", "Perfil", "Próifíl"],
"Separação dos conveses":["Deck separation", "Separación de cubiertas", "Scaradh na ndeiceanna"],
"Tetos":["Ceilings", "Techos", "Síleálacha"],
"Nomes":["Names", "Nombres", "Ainmneacha"],
"Estado histórico":["Historical status", "Estado histórico", "Stádas stairiúil"],
"Confirmado":["Confirmed", "Confirmado", "Deimhnithe"],
"Interpretativo":["Interpretive", "Interpretativo", "Léirmhínithe"],
"Lacuna":["Gap", "Laguna", "Bearna"],
"Representado, não caminhável":["Shown, not walkable", "Representado, no transitable", "Léirithe, ní féidir siúl"],
"Você está aqui":["You are here", "Usted está aquí", "Tá tú anseo"],
"Traçar caminho":["Show route", "Trazar camino", "Taispeáin bealach"],
"Caminho até":["Route to", "Camino hasta", "Bealach go"],
"Sem caminho a pé":["No walking route", "Sin camino a pie", "Níl bealach siúil ann"],
"No museu ainda não há passagem construída até este ambiente. Nenhum caminho foi inventado.":["The museum has no passage built to this space yet. No route was invented.", "El museo aún no tiene un paso construido hasta este espacio. No se inventó ningún camino.", "Níl pasáiste tógtha go dtí an spás seo sa mhúsaem fós. Níor cumadh aon bhealach."],
"pelo elevador":["by lift", "en ascensor", "san ardaitheoir"],
"Cerca de":["About", "Cerca de", "Thart ar"],
"a partir da Grande Escadaria":["from the Grand Staircase", "desde la Gran Escalera", "ón Staighre Mór"],
"Traçado aproximado: alguns ambientes têm medidas reduzidas. O pontilhado liga as duas faces da mesma passagem.":["Approximate route: some spaces are reduced in size. The dotted line joins both sides of the same passage.", "Trazado aproximado: algunos espacios tienen medidas reducidas. La línea de puntos une las dos caras del mismo paso.", "Bealach neastach: tá roinnt spásanna laghdaithe. Ceanglaíonn an líne phoncach dhá thaobh an phasáiste chéanna."],
"A visita mostra uma sala de exemplo":["The visit shows a sample room", "La visita muestra una sala de ejemplo", "Taispeánann an chuairt seomra samplach"],
"Sem acesso a pé":["No walking access", "Sin acceso a pie", "Gan rochtain siúil"],
"Dá para andar aqui":["You can walk here", "Se puede caminar aquí", "Is féidir siúl anseo"],
"Fechar o mapa":["Close the map", "Cerrar el mapa", "Dún an léarscáil"],
"Sair do naufrágio":["Leave the sinking","Salir del naufragio","Fág an longbhriseadh"],
"Você venceu!":["You won!","¡Ganaste!","Bhuaigh tú!"],
"Você perdeu!":["You lost!","¡Perdiste!","Chaill tú!"],
"Empate":["Draw","Empate","Comhscór"],
"O rival passou de 21.":["The opponent went over 21.","El rival se pasó de 21.","Chuaigh an céile comhraic thar 21."],
"Você ficou mais perto de 21.":["You were closer to 21.","Quedaste más cerca de 21.","Bhí tú níos gaire do 21."],
"As duas mãos têm o mesmo valor.":["Both hands have the same value.","Las dos manos valen lo mismo.","Tá an luach céanna ag an dá lámh."],
"O rival ficou sem jogadas.":["The opponent has no moves left.","El rival se quedó sin jugadas.","Níl aon bheart fágtha ag an gcéile comhraic."],
"Sessenta jogadas sem captura.":["Sixty moves without a capture.","Sesenta jugadas sin captura.","Seasca beart gan gabháil."],
"Jogo trancado, com os mesmos pontos.":["Blocked game, with equal points.","Juego cerrado, con los mismos puntos.","Cluiche blocáilte, agus na pointí céanna ann."],
"Partida de 15 pontos. Toque para jogar outra":["Game of 15 points. Tap to play another","Partida de 15 puntos. Toca para jugar otra","Cluiche 15 phointe. Tapáil chun ceann eile a imirt"],
"A parede chegou a 15. Toque para jogar outra":["The wall reached 15. Tap to play another","La pared llegó a 15. Toca para jugar otra","Bhain an balla 15 amach. Tapáil chun ceann eile a imirt"],
"Rival":["Rival","Rival","Céile comhraic"],
"Música da 3ª classe":["Third class music","Música de 3ª clase","Ceol an tríú haicme"],
"Violinos e violoncelo":["Violins and cello","Violines y violonchelo","Veidhlíní agus dordveidhil"],
"Tempo":["Time","Tiempo","Am"],
"Total":["Total","Total","Iomlán"],
"Vinte e um! Vez do rival.":["Twenty-one! Opponent's turn.","¡Veintiuno! Turno del rival.","Fiche a haon! Seal an chéile comhraic."],
"O rival ficou mais perto de 21.":["The opponent was closer to 21.","El rival quedó más cerca de 21.","Bhí an céile comhraic níos gaire do 21."],
"Vez do rival.":["Opponent's turn.","Turno del rival.","Seal an chéile comhraic."],
"O rival começa.":["The opponent starts.","Empieza el rival.","Tosaíonn an céile comhraic."],
"O rival bateu.":["The opponent went out.","El rival se quedó sin fichas.","Chríochnaigh an céile comhraic."],
"O rival comprou uma pedra.":["The opponent drew a tile.","El rival robó una ficha.","Tharraing an céile comhraic tíl."],
"Jogo trancado. O rival tem menos pontos.":["Blocked game. The opponent has fewer points.","Juego cerrado. El rival tiene menos puntos.","Cluiche blocáilte. Tá níos lú pointí ag an gcéile comhraic."],
"O rival passou. Sua vez.":["The opponent passed. Your turn.","El rival pasó. Tu turno.","Lig an céile comhraic thairis. Do sheal."],
"Bicicleta":["Bicycle","Bicicleta","Rothar"],
"Pedaladas":["Pedal turns","Pedaladas","Castaí troitheán"],
"Jardas":["Yards","Yardas","Slata"],
"Volta completa!":["Full lap!","¡Vuelta completa!","Cuairt iomlán!"],
"Toque no pedal":["Tap the pedal","Toca el pedal","Tapáil an troitheán"],
"Melhor sequência":["Best rally","Mejor peloteo","An tsraith is fearr"],
"Toque para sacar":["Tap to serve","Toca para sacar","Tapáil chun freastal"],
"Referências":["References","Referencias","Tagairtí"],
"Referências históricas":["Historical references","Referencias históricas","Tagairtí stairiúla"],
"Artigos, planos e biografias":["Articles, plans and biographies","Artículos, planos y biografías","Ailt, pleananna agus beathaisnéisí"],
"Inquéritos britânico e americano de 1912":["British and American inquiries of 1912","Investigaciones británica y estadounidense de 1912","Fiosruithe na Breataine agus Mheiriceá, 1912"],
"The Shipbuilder, número especial de 1911":["The Shipbuilder, special number of 1911","The Shipbuilder, número especial de 1911","The Shipbuilder, eagrán speisialta 1911"],
"Reprodução em GG Archives":["Reproduced by GG Archives","Reproducción en GG Archives","Atáirgthe ag GG Archives"],
"Descrição técnica de época":["Period technical description","Descripción técnica de época","Cur síos teicniúil ón ré"],
"Coleção de bússolas e instrumentos":["Collection of compasses and instruments","Colección de brújulas e instrumentos","Bailiúchán compás agus ionstraimí"],
"Aparelhos Marconi":["Marconi apparatus","Aparatos Marconi","Gaireas Marconi"],
"Estudos de Bob Read":["Studies by Bob Read","Estudios de Bob Read","Staidéir le Bob Read"],
"Escotilhas e grades da classe Olympic":["Hatches and railings of the Olympic class","Escotillas y barandillas de la clase Olympic","Haistí agus ráillí aicme Olympic"],
"Os cinco pianos Steinway de bordo":["The five Steinway pianos on board","Los cinco pianos Steinway de a bordo","Na cúig phianó Steinway ar bord"],
"Visão geral":["Overview","Visión general","Forbhreathnú"],
"Referências cinematográficas":["Film references","Referencias cinematográficas","Tagairtí scannáin"],
"Direção de James Cameron · desenho de produção de Peter Lamont":["Directed by James Cameron · production design by Peter Lamont","Dirección de James Cameron · diseño de producción de Peter Lamont","Stiúrtha ag James Cameron · dearadh léiriúcháin le Peter Lamont"],
"Obra protegida":["Protected work","Obra protegida","Saothar faoi chosaint"],
"A sala e o primeiro quarto da suíte e a cena The Portrait são homenagens modeladas pelo museu. Nenhuma imagem, desenho ou cenário do filme foi copiado.":["The suite's sitting room and first bedroom and the scene The Portrait are tributes modelled by the museum. No image, drawing or set from the film was copied.","El salón y el primer dormitorio de la suite y la escena The Portrait son homenajes modelados por el museo. No se copió ninguna imagen, dibujo ni decorado de la película.","Is ómóis iad seomra suí agus an chéad seomra leapa sa svuít agus an radharc The Portrait, múnlaithe ag an músaem. Níor cóipeáladh aon íomhá, líníocht ná seit ón scannán."],
"Trilhas sonoras":["Soundtracks","Bandas sonoras","Fuaimrianta"],
"Obras protegidas; arranjo MIDI e autorização":["Protected works; MIDI arrangement and permission","Obras protegidas; arreglo MIDI y autorización","Saothair faoi chosaint; cóiriú MIDI agus cead"],
"Obra protegida; arranjo MIDI e autorização":["Protected work; MIDI arrangement and permission","Obra protegida; arreglo MIDI y autorización","Saothar faoi chosaint; cóiriú MIDI agus cead"],
"James Horner e Will Jennings, 1997":["James Horner and Will Jennings, 1997","James Horner y Will Jennings, 1997","James Horner agus Will Jennings, 1997"],
"Letra de Sarah Flower Adams, 1841 · regência de Randy Miller, Varèse Sarabande, 1998":["Words by Sarah Flower Adams, 1841 · conducted by Randy Miller, Varèse Sarabande, 1998","Letra de Sarah Flower Adams, 1841 · dirección de Randy Miller, Varèse Sarabande, 1998","Focail le Sarah Flower Adams, 1841 · stiúrtha ag Randy Miller, Varèse Sarabande, 1998"],
"Autorização da gravação":["Permission for the recording","Autorización de la grabación","Cead don taifeadadh"],
"Arranjo MIDI identificado como Corgeous Studios":["MIDI arrangement identified as Corgeous Studios","Arreglo MIDI identificado como Corgeous Studios","Cóiriú MIDI aitheanta mar Corgeous Studios"],
"Licença":["Licence","Licencia","Ceadúnas"],
"Domínio público; arranjo MIDI":["Public domain; MIDI arrangement","Dominio público; arreglo MIDI","Fearann poiblí; cóiriú MIDI"],
"a verificar":["to be verified","por verificar","le fíorú"],
"Apito e sino do navio":["Ship's whistle and bell","Silbato y campana del barco","Feadóg agus clog na loinge"],
"Gravações fornecidas pelo autor do museu":["Recordings supplied by the museum's author","Grabaciones aportadas por el autor del museo","Taifeadtaí ó údar an mhúsaeim"],
"Origem e licença":["Origin and licence","Origen y licencia","Bunús agus ceadúnas"],
"Violino e violoncelo: FluidR3_GM":["Violin and cello: FluidR3_GM","Violín y violonchelo: FluidR3_GM","Veidhlín agus dordveidhil: FluidR3_GM"],
"Frank Wen · notas da coleção MIDI.js Soundfonts":["Frank Wen · notes from the MIDI.js Soundfonts collection","Frank Wen · notas de la colección MIDI.js Soundfonts","Frank Wen · nótaí ó bhailiúchán MIDI.js Soundfonts"],
"Mar, máquinas, portas, lápis, jogos e demais sons":["Sea, engines, doors, pencil, games and other sounds","Mar, máquinas, puertas, lápiz, juegos y demás sonidos","Farraige, innill, doirse, peann luaidhe, cluichí agus fuaimeanna eile"],
"Síntese do próprio museu":["Synthesised by the museum","Síntesis del propio museo","Sintéisithe ag an músaem"],
"Imagens e ilustrações":["Images and illustrations","Imágenes e ilustraciones","Íomhánna agus léaráidí"],
"Fotografias e desenhos históricos":["Historical photographs and drawings","Fotografías y dibujos históricos","Grianghraif agus líníochtaí stairiúla"],
"Wikimedia Commons · autoria indicada em cada ficha":["Wikimedia Commons · author shown on each card","Wikimedia Commons · autoría indicada en cada ficha","Wikimedia Commons · údar luaite ar gach cárta"],
"Domínio público ou sem restrições conhecidas":["Public domain or no known restrictions","Dominio público o sin restricciones conocidas","Fearann poiblí nó gan srianta ar eolas"],
"Plano de perfil e fotografia da popa":["Profile plan and photograph of the stern","Plano de perfil y fotografía de la popa","Plean próifíle agus grianghraf den deireadh"],
"Arquivos fornecidos pelo autor do museu":["Files supplied by the museum's author","Archivos aportados por el autor del museo","Comhaid ó údar an mhúsaeim"],
"Baralho do vinte e um":["Twenty-one playing cards","Baraja del veintiuno","Cártaí an fiche a haon"],
"Licença gratuita com crédito; tipo de licença":["Free licence with credit; licence type","Licencia gratuita con crédito; tipo de licencia","Ceadúnas saor in aisce le creidiúint; cineál ceadúnais"],
"Pasta de desenho, quadros, tapetes e estampas":["Drawing folder, pictures, rugs and patterns","Carpeta de dibujo, cuadros, alfombras y estampados","Fillteán líníochta, pictiúir, rugaí agus patrúin"],
"Desenhos do próprio museu":["Drawn by the museum","Dibujos del propio museo","Dearaí an mhúsaeim féin"],
"Recursos tridimensionais":["Three-dimensional resources","Recursos tridimensionales","Acmhainní tríthoiseacha"],
"Renan_1912 · dividido em partes e adaptado pelo museu":["Renan_1912 · split into parts and adapted by the museum","Renan_1912 · dividido en partes y adaptado por el museo","Renan_1912 · roinnte ina chodanna agus curtha in oiriúint ag an músaem"],
"Martin Wörister · só o formato do arquivo foi convertido":["Martin Wörister · only the file format was converted","Martin Wörister · solo se convirtió el formato del archivo","Martin Wörister · níor athraíodh ach formáid an chomhaid"],
"Querubim da Grande Escadaria":["Grand Staircase cherub","Querubín de la Gran Escalera","Ceiribín an Staighre Mhóir"],
"Modelo do autor do museu, feito com ajuda de IA":["Model by the museum's author, made with AI assistance","Modelo del autor del museo, hecho con ayuda de IA","Samhail le húdar an mhúsaeim, déanta le cabhair IS"],
"Arquivo fornecido pelo autor do museu":["File supplied by the museum's author","Archivo aportado por el autor del museo","Comhad ó údar an mhúsaeim"],
"Interiores, móveis e máquinas":["Interiors, furniture and machinery","Interiores, muebles y máquinas","Intí, troscán agus innealra"],
"Modelagem do próprio museu, por código":["Modelled by the museum in code","Modelado del propio museo, por código","Múnlaithe ag an músaem le cód"],
"Bibliotecas e tecnologias":["Libraries and technologies","Bibliotecas y tecnologías","Leabharlanna agus teicneolaíochtaí"],
"three.js r128 e GLTFLoader":["three.js r128 and GLTFLoader","three.js r128 y GLTFLoader","three.js r128 agus GLTFLoader"],
"Autores do three.js":["three.js authors","Autores de three.js","Údair three.js"],
"Barlow e Barlow Condensed":["Barlow and Barlow Condensed","Barlow y Barlow Condensed","Barlow agus Barlow Condensed"],
"Contornos de países para o idioma":["Country outlines for the language choice","Contornos de países para el idioma","Imlínte tíortha don teanga"],
"Blackjack (21)":["Blackjack (21)","Blackjack (21)","Blackjack (21)"],
"Seus pontos":["Your points","Tus puntos","Do phointí"],
"Vitórias":["Wins","Victorias","Buanna"],
"Comprar cartas":["Draw cards","Pedir cartas","Tarraing cártaí"],
"Chamar 21":["Call 21","Cantar 21","Glaoigh 21"],
"Encerra a sua mão e passa a vez, mesmo abaixo de 21":["Ends your hand and passes the turn, even below 21","Cierra tu mano y pasa el turno, incluso por debajo de 21","Críochnaíonn sé do lámh agus téann an seal ar aghaidh, fiú faoi bhun 21"],
"Sem apostas. O ás vale 1 ou 11. Chamar 21 encerra a sua mão, mesmo abaixo de 21.":["No betting. The ace counts as 1 or 11. Calling 21 ends your hand, even below 21.","Sin apuestas. El as vale 1 u 11. Cantar 21 cierra tu mano, incluso por debajo de 21.","Gan gealltóireacht. Is fiú 1 nó 11 an t-aon. Críochnaíonn glao 21 do lámh, fiú faoi bhun 21."],
"Parede":["Wall","Pared","Balla"],
"Partida até":["Game to","Partida a","Cluiche go"],
"Sequência":["Rally","Peloteo","Sraith"],
"Melhor":["Best","Mejor","Is fearr"],
"Dois quiques. Toque para sacar de novo":["Two bounces. Tap to serve again","Dos botes. Toca para sacar de nuevo","Dhá phreab. Tapáil chun freastal arís"],
"Bola na tábua. Toque para sacar de novo":["Ball on the board. Tap to serve again","Bola en la chapa. Toca para sacar de nuevo","Liathróid ar an gclár. Tapáil chun freastal arís"],
"Girar com o aparelho":["Turn with the device","Girar con el dispositivo","Cas leis an ngléas"],
"Olhar":["View","Mirada","Amharc"],
"Escada da quadra de squash (conveses E, F e G)":["Squash court stairs (E, F and G Decks)","Escalera de la cancha de squash (cubiertas E, F y G)","Staighre na cúirte scuaise (deiceanna E, F agus G)"],
"Escada secundária da 1ª classe (conveses D e E)":["Secondary first-class stairs (D and E Decks)","Escalera secundaria de primera clase (cubiertas D y E)","Staighre tánaisteach den chéad ghrád (deiceanna D agus E)"],
"Escada para o convés E":["Stairs to E Deck","Escalera a la cubierta E","Staighre go deic E"],
"Corredor da 1ª classe (convés D, vante, boreste)":["First-class corridor (D Deck, forward, starboard)","Pasillo de primera clase (cubierta D, proa, estribor)","Pasáiste den chéad ghrád (deic D, chun tosaigh, deasbhord)"],
"Corredor da 1ª classe (convés E, vante, boreste)":["First-class corridor (E Deck, forward, starboard)","Pasillo de primera clase (cubierta E, proa, estribor)","Pasáiste den chéad ghrád (deic E, chun tosaigh, deasbhord)"],
"Corredor do convés D (vante)":["D Deck corridor (forward)","Pasillo de la cubierta D (proa)","Pasáiste dheic D (chun tosaigh)"],
"Corredor do convés E (vante)":["E Deck corridor (forward)","Pasillo de la cubierta E (proa)","Pasáiste dheic E (chun tosaigh)"],
"Quadra de squash (conveses G e F)":["Squash court (G and F Decks)","Cancha de squash (cubiertas G y F)","Cúirt scuaise (deiceanna G agus F)"],
"Mova a raquete e toque para sacar":["Move the racket and tap to serve","Mueve la raqueta y toca para sacar","Bog an raicéad agus tapáil chun freastal"],
"Camarotes de 1ª classe (B)":["First class staterooms (B)","Camarotes de 1ª clase (B)","Cábáin den chéad aicme (B)"],
"Camarotes de 1ª classe (C)":["First class staterooms (C)","Camarotes de 1ª clase (C)","Cábáin den chéad aicme (C)"],
"Camarotes de 1ª classe (E)":["First class staterooms (E)","Camarotes de 1ª clase (E)","Cábáin den chéad aicme (E)"],
"Cabines de 3ª classe (popa)":["Third class cabins (stern)","Camarotes de 3ª clase (popa)","Cábáin den tríú haicme (deireadh)"],
"Cabines de 3ª classe (proa)":["Third class cabins (bow)","Camarotes de 3ª clase (proa)","Cábáin den tríú haicme (tosach)"],
"Espaço aberto":["Open space","Espacio abierto","Spás oscailte"],
"Referência cinematográfica":["Film reference","Referencia cinematográfica","Tagairt scannáin"],
"Coração do Oceano (Le Cœur de l’Océan)":["Heart of the Ocean (Le Cœur de l’Océan)","Corazón del Océano (Le Cœur de l’Océan)","Croí an Aigéin (Le Cœur de l’Océan)"],
"A pasta de desenhos de Jack Dawson":["Jack Dawson's drawing folder","La carpeta de dibujos de Jack Dawson","Fillteán líníochta Jack Dawson"],
"O Coração do Oceano é uma joia fictícia criada para o filme Titanic (1997), de James Cameron. Sua concepção remete ao famoso diamante azul Hope. Embora seja um dos elementos mais icônicos do filme, não existe registro histórico de que esse colar estivesse a bordo do Titanic em 1912.":["The Heart of the Ocean is a fictional jewel created for the film Titanic (1997), by James Cameron. Its design recalls the famous blue Hope Diamond. Although it is one of the film's most iconic elements, there is no historical record of this necklace being aboard Titanic in 1912.","El Corazón del Océano es una joya ficticia creada para la película Titanic (1997), de James Cameron. Su concepción remite al famoso diamante azul Hope. Aunque es uno de los elementos más icónicos de la película, no existe registro histórico de que este collar estuviera a bordo del Titanic en 1912.","Seoid fhicseanúil is ea Croí an Aigéin, a cruthaíodh don scannán Titanic (1997) le James Cameron. Meabhraíonn a dearadh an diamant gorm cáiliúil Hope. Cé go bhfuil sé ar cheann de na nithe is íocónaí sa scannán, níl aon taifead stairiúil ann go raibh an muince seo ar bord an Titanic in 1912."],
"Inspirada no filme Titanic (1997), esta pasta representa os materiais artísticos de Jack Dawson, personagem fictício interpretado por Leonardo DiCaprio. Uma curiosidade é que o famoso retrato de Rose foi desenhado pelo próprio diretor James Cameron.":["Inspired by the film Titanic (1997), this folder stands for the art materials of Jack Dawson, a fictional character played by Leonardo DiCaprio. A curious detail: the famous portrait of Rose was drawn by the director himself, James Cameron.","Inspirada en la película Titanic (1997), esta carpeta representa los materiales artísticos de Jack Dawson, personaje ficticio interpretado por Leonardo DiCaprio. Una curiosidad es que el famoso retrato de Rose fue dibujado por el propio director, James Cameron.","Spreagtha ag an scannán Titanic (1997), seasann an fillteán seo d'ábhair ealaíne Jack Dawson, carachtar ficseanúil a d'imir Leonardo DiCaprio. Rud spéisiúil: ba é an stiúrthóir féin, James Cameron, a tharraing an phortráid cháiliúil de Rose."],
"Titanic (1997) no AFI Catalog · contextualização cinematográfica":["Titanic (1997) in the AFI Catalog · film context","Titanic (1997) en el AFI Catalog · contexto cinematográfico","Titanic (1997) sa AFI Catalog · comhthéacs scannáin"],
"Autoria do desenho de Rose":["Who drew the portrait of Rose","Autoría del dibujo de Rose","Cé a tharraing portráid Rose"],
"Roteiro de Titanic (1997)":["Titanic (1997) screenplay","Guion de Titanic (1997)","Script Titanic (1997)"],
"Referências narrativas do colar e da cena do desenho":["Story references for the necklace and the drawing scene","Referencias narrativas del collar y de la escena del dibujo","Tagairtí scéil don mhuince agus do radharc na líníochta"],
"A sala e o primeiro quarto da suíte, a pasta, o colar e a cena The Portrait são homenagens ao filme, não registros históricos do navio. Os ambientes e os móveis foram modelados pelo museu.":["The suite's sitting room and first bedroom, the folder, the necklace and the scene The Portrait are tributes to the film, not historical records of the ship. The rooms and furniture were modelled by the museum.","El salón y el primer dormitorio de la suite, la carpeta, el collar y la escena The Portrait son homenajes a la película, no registros históricos del barco. Los ambientes y los muebles fueron modelados por el museo.","Is ómóis don scannán iad seomra suí agus an chéad seomra leapa sa svuít, an fillteán, an muince agus an radharc The Portrait, ní taifid stairiúla den long. Mhúnlaigh an músaem na seomraí agus an troscán."],
"Andar aqui":["Walk here","Caminar aquí","Siúil anseo"],
"Ir até lá":["Go there","Ir allí","Téigh ann"],
"Porão postal e de bagagens (órlope)":["Mail and baggage hold (orlop)","Bodega postal y de equipajes (sollado)","Broinn phoist agus bagáiste (orlóp)"],
"Uma única cozinha servia a 1ª e a 2ª classes, entre os dois salões. Uma revista técnica da época, The Shipbuilder, cita dois fogões enormes com 19 fornos, quatro grelhas, dois assadores, fornos e caldeirões a vapor, estufas, banhos-maria e máquinas elétricas de fatiar, picar e bater. A posição das peças, as ferragens e os alimentos são reconstrução.":["A single galley served first and second class, between the two saloons. A trade magazine of the day, The Shipbuilder, lists two huge ranges with 19 ovens, four grills, two roasters, steam ovens and stockpots, hot closets, bain-maries and electric machines for slicing, mincing and whisking. The placing of the equipment, the fittings and the food are a reconstruction.","Una sola cocina servía a la 1ª y la 2ª clase, entre los dos salones. Una revista técnica de la época, The Shipbuilder, cita dos cocinas enormes con 19 hornos, cuatro parrillas, dos asadores, hornos y marmitas de vapor, armarios calientes, baños maría y máquinas eléctricas para cortar, picar y batir. La posición de las piezas, los herrajes y los alimentos son una reconstrucción.","Cistin amháin a rinne freastal ar an gcéad agus ar an dara haicme, idir an dá shalún. Luann iris theicniúil den am, The Shipbuilder, dhá raon ollmhóra le 19 n-oigheann, ceithre ghríoscán, dhá róstaire, oighinn agus potaí gaile, cófraí te, bain-marie agus meaisíní leictreacha chun slisniú, mionú agus bualadh. Is athchruthú iad suíomh an trealaimh, na feistis agus an bia."],
"Cinco funcionários separavam a correspondência em viagem - daí o “RMS”, Royal Mail Ship. No inquérito britânico, o segundo comissário Joseph Wheat contou que a escada que desce do convés E passa pela quadra de squash e segue até os correios e o depósito de bagagens, no convés G: é por ela que se entra e se sai aqui. A mala registrada ficava separada das outras por grades dobráveis. O lugar exato da grade, dos escaninhos e das mesas é reconstrução.":["Five clerks sorted the mail during the voyage - hence “RMS”, Royal Mail Ship. At the British inquiry, second steward Joseph Wheat said that the stair going down from E deck passes the squash court and continues to the post office and the baggage room on G deck: that is the way in and out here. Registered mail was kept apart from the rest by folding gates. The exact position of the gate, the pigeonholes and the tables is a reconstruction.","Cinco empleados clasificaban la correspondencia durante el viaje - de ahí “RMS”, Royal Mail Ship. En la investigación británica, el segundo mayordomo Joseph Wheat contó que la escalera que baja de la cubierta E pasa por la pista de squash y sigue hasta el correo y el depósito de equipajes, en la cubierta G: por ella se entra y se sale aquí. El correo certificado se guardaba aparte, tras rejas plegables. El lugar exacto de la reja, los casilleros y las mesas es una reconstrucción.","Shórtáil cúigear cléireach an post le linn an turais - sin é an fáth “RMS”, Royal Mail Ship. Ag fiosrúchán na Breataine, dúirt an dara maor Joseph Wheat go dtéann an staighre síos ó dheic E thar an gcúirt scuaise agus ar aghaidh go dtí oifig an phoist agus an seomra bagáiste ar dheic G: sin an bealach isteach agus amach anseo. Coinníodh an post cláraithe ar leithligh taobh thiar de gheataí infhillte. Is athchruthú é suíomh cruinn an gheata, na bpoll agus na mbord."],
"Malas postais e bagagem de porão, no órlope, logo abaixo da agência dos correios. Wheat viu a água subir por esta escada até quase o nível do convés G, poucos minutos depois da colisão.":["Mail bags and hold baggage, on the orlop deck, right below the post office. Wheat saw the water rise up this stair almost to the level of G deck, a few minutes after the collision.","Sacas de correo y equipaje de bodega, en el sollado, justo debajo de la oficina de correos. Wheat vio subir el agua por esta escalera casi hasta el nivel de la cubierta G, pocos minutos después de la colisión.","Málaí poist agus bagáiste broinne, ar an orlóp, díreach faoi oifig an phoist. Chonaic Wheat an t-uisce ag éirí suas an staighre seo beagnach go leibhéal dheic G, cúpla nóiméad tar éis an imbhuailte."],
"Abaixo do convés G, o Titanic tinha seis porões de carga a vante e um a ré. Este é o porão entre as anteparas estanques de vante do modelo (x 82 a 98 m), por onde passa o túnel dos foguistas, como no navio: nenhuma fonte consultada mostra porta entre o túnel e o porão; a porta de aço a boreste foi posta aqui só para dar acesso à visita, no padrão das portas estanques de dobradiça do navio. Costado com cavernas e sarrafos de carga, piso de tábuas sobre o fundo duplo e, no teto, a boca da escotilha nº 2, com o poço que atravessa os conveses G, F, E e D até o poço de vante. No mar ela ficava coberta. Toque na escotilha, olhando para cima: as tampas correm, o guindaste gira e um caixote amarrado desce pelo cabo; no toque seguinte, ele é içado de volta. A carga mostra categorias reais do manifesto, com os consignatários: vinho de Acker, Merrall & Condit, borracha de Baring Brothers, canetas da Spencerian Pen Co. e rolos de linóleo. Altura do convés de cima, arrumação e quantidades são reconstrução; a iluminação é de exposição.":["Below G deck, Titanic had six cargo holds forward and one aft. This is the hold between the model's forward watertight bulkheads (x 82 to 98 m), crossed by the firemen's tunnel as in the ship: no source consulted shows a door between the tunnel and the hold; the steel door to starboard was placed here only to let visitors in, in the pattern of the ship's hinged watertight doors. Hull side with frames and cargo battens, plank floor over the double bottom and, overhead, the mouth of hatch No. 2, with the trunk that rises through decks G, F, E and D to the forward well deck. At sea it was kept covered. Tap the hatch while looking up: the covers slide, the crane swings and a slung crate comes down on the cable; at the next tap it is hoisted back. The cargo shows real categories from the manifest, with their consignees: wine for Acker, Merrall & Condit, rubber for Baring Brothers, pens for the Spencerian Pen Co. and rolls of linoleum. The height of the deck above, the stowage and the quantities are a reconstruction; the lighting is for display.","Debajo de la cubierta G, el Titanic tenía seis bodegas de carga a proa y una a popa. Esta es la bodega entre los mamparos estancos de proa del modelo (x 82 a 98 m), atravesada por el túnel de los fogoneros, como en el barco: ninguna fuente consultada muestra una puerta entre el túnel y la bodega; la puerta de acero a estribor se puso aquí solo para dar acceso a la visita, según el modelo de las puertas estancas de bisagra del barco. Costado con cuadernas y serretas de carga, suelo de tablas sobre el doble fondo y, en el techo, la boca de la escotilla n.º 2, con el tronco que atraviesa las cubiertas G, F, E y D hasta el pozo de proa. En el mar iba cubierta. Toca la escotilla mirando hacia arriba: las tapas corren, la grúa gira y una caja atada baja por el cable; al siguiente toque, vuelve a subir. La carga muestra categorías reales del manifiesto, con sus consignatarios: vino de Acker, Merrall & Condit, caucho de Baring Brothers, plumas de la Spencerian Pen Co. y rollos de linóleo. La altura de la cubierta superior, la estiba y las cantidades son una reconstrucción; la iluminación es de exposición.","Faoi dheic G, bhí sé bhroinn lasta chun tosaigh agus ceann amháin chun deiridh ar an Titanic. Seo an bhroinn idir bacainní uiscedhíonacha tosaigh na samhla (x 82 go 98 m), agus tollán na bhfear dóite ag dul tríthi, mar a bhí sa long: ní thaispeánann aon fhoinse a ceadaíodh doras idir an tollán agus an bhroinn; níor cuireadh an doras cruach ar an deasbhord anseo ach chun cuairteoirí a ligean isteach, ar phatrún dhoirse uiscedhíonacha insí na loinge. Taobh na cabhlach le heasnacha agus battaí lasta, urlár clár os cionn an bhoinn dhúbailte agus, sa tsíleáil, béal haiste uimh. 2, leis an sloc a théann trí dheiceanna G, F, E agus D suas go dtí an deic íseal tosaigh. Choinnítí clúdaithe é ar an bhfarraige. Tapáil an haiste agus tú ag féachaint suas: sleamhnaíonn na clúdaigh, casann an crann tógála agus tagann cráta ceangailte anuas ar an gcábla; ar an gcéad tapáil eile, ardaítear ar ais é. Taispeánann an lasta catagóirí fíora ón liosta lasta, leis na coinsíneoirí: fíon Acker, Merrall & Condit, rubar Baring Brothers, pinn an Spencerian Pen Co. agus rollaí líonóile. Is athchruthú iad airde na deice thuas, an stuáil agus na cainníochtaí; soilsiú taispeántais atá ann."],
 "Damas": ["Draughts","Damas","Táiplis"],
 "Sua mão": ["Your hand","Tu mano","Do lámh"],
 "Mão dele": ["Their hand","Su mano","A lámh"],
 "Distribuindo as cartas.": ["Dealing the cards.","Repartiendo las cartas.","Na cártaí á roinnt."],
 "Embaralhando as pedras.": ["Shuffling the tiles.","Mezclando las fichas.","Na tíleanna á suaitheadh."],
 "Você comprou uma pedra.": ["You drew a tile.","Robaste una ficha.","Tharraing tú tíl."],
 "Suas pedras": ["Your pieces","Tus fichas","Do phíosaí"],
 "Pedras dele": ["Their pieces","Sus fichas","A phíosaí"],
 "Arrumando o tabuleiro.": ["Setting up the board.","Preparando el tablero.","An clár á shocrú."],
 "Você começa com as pedras claras.": ["You start with the light pieces.","Empiezas tú con las fichas claras.","Tosaíonn tusa leis na píosaí geala."],
 "Você ficou sem jogadas.": ["You have no moves left.","Te quedaste sin jugadas.","Níl aon bheart fágtha agat."],
 "Sua vez. A captura é obrigatória.": ["Your turn. You must capture.","Tu turno. La captura es obligatoria.","Do sheal. Tá an gabháil éigeantach."],
 "Continue a captura.": ["Keep capturing.","Continúa la captura.","Lean leis an ngabháil."],
 "O adversário ficou sem jogadas. Você ganhou!": ["The opponent has no moves left. You win!","El rival se quedó sin jugadas. ¡Ganaste!","Níl aon bheart fágtha ag an gcéile comhraic. Bhuaigh tú!"],
 "A captura é obrigatória.": ["Capturing is mandatory.","La captura es obligatoria.","Tá an gabháil éigeantach."],
 "Arte das cartas:": ["Card art:","Arte de las cartas:","Ealaín na gcártaí:"],
 "Recomeçar": ["Restart","Reiniciar","Atosaigh"],
 "Encerrar a música": ["Stop the music","Detener la música","Stop an ceol"],
 "Quarteto": ["Quartet","Cuarteto","Ceathairéad"],
 "Elevador: toque no botão para chamar": ["Lift: tap the button to call it","Ascensor: toca el botón para llamarlo","Ardaitheoir: tapáil an cnaipe chun é a ghlaoch"],
 "As cabines ficam paradas até a chamada pelo botão ao lado da grade. A viagem é uma transição do museu, com indicador de andar, até um ambiente daquele convés.": ["The cars wait until called with the button beside the gate. The ride is a museum transition, with a deck indicator, to a room on that deck.","Las cabinas esperan hasta que se las llama con el botón junto a la reja. El viaje es una transición del museo, con indicador de cubierta, hasta un ambiente de esa cubierta.","Fanann na cábáin go nglaoitear orthu leis an gcnaipe in aice leis an ngeata. Aistriú de chuid an mhúsaeim is ea an turas, le táscaire deice, chuig seomra ar an deic sin."],
 "Escotilha de carga nº 2: toque para ver a descida de um caixote (visualização didática)": ["Cargo hatch no. 2: tap to watch a crate being lowered (educational view)","Escotilla de carga n.º 2: toca para ver bajar un cajón (vista didáctica)","Haiste lasta uimh. 2: tapáil chun cliathbhosca á ísliú a fheiceáil (radharc oideachasúil)"],
 "Pular": ["Skip","Saltar","Léim thar"],
 "Dominó": ["Dominoes","Dominó","Dúradáin"],
 "Vinte e um": ["Twenty-one","Veintiuno","Fiche a haon"],
 "Você": ["You","Tú","Tusa"],
 "Adversário": ["Opponent","Rival","Céile comhraic"],
 "Monte": ["Stock","Pozo","Stoc"],
 "O adversário começa.": ["The opponent starts.","Empieza el rival.","Tosaíonn an céile comhraic."],
 "Você começa. Escolha uma pedra.": ["You start. Choose a tile.","Empiezas tú. Elige una ficha.","Tosaíonn tusa. Roghnaigh tíl."],
 "O adversário bateu.": ["The opponent went out.","El rival se quedó sin fichas.","Chríochnaigh an céile comhraic."],
 "Você bateu!": ["You went out and won!","¡Te quedaste sin fichas y ganaste!","Chríochnaigh tú agus bhuaigh tú!"],
 "Vez do adversário.": ["Opponent's turn.","Turno del rival.","Seal an chéile comhraic."],
 "Sua vez.": ["Your turn.","Tu turno.","Do sheal."],
 "Jogo trancado. Você tem menos pontos.": ["Blocked game. You have fewer points and win.","Juego cerrado. Tienes menos puntos y ganas.","Cluiche blocáilte. Tá níos lú pointí agat agus buann tú."],
 "Jogo trancado. O adversário tem menos pontos.": ["Blocked game. The opponent has fewer points.","Juego cerrado. El rival tiene menos puntos.","Cluiche blocáilte. Tá níos lú pointí ag an gcéile comhraic."],
 "Jogo trancado e empatado.": ["Blocked game, a draw.","Juego cerrado y empatado.","Cluiche blocáilte, comhscór."],
 "Nenhuma pedra serve. Compre uma.": ["No tile fits. Draw one.","Ninguna ficha sirve. Roba una.","Ní oireann aon tíl. Tarraing ceann."],
 "Nenhuma pedra serve. Passe a vez.": ["No tile fits. Pass.","Ninguna ficha sirve. Pasa.","Ní oireann aon tíl. Lig tharat."],
 "O adversário comprou uma pedra.": ["The opponent drew a tile.","El rival robó una ficha.","Tharraing an céile comhraic tíl."],
 "O adversário passou. Sua vez.": ["The opponent passed. Your turn.","El rival pasó. Tu turno.","Lig an céile comhraic thairis. Do sheal."],
 "Escolha a ponta.": ["Choose an end.","Elige el extremo.","Roghnaigh ceann den líne."],
 "Ainda não serve. Compre outra.": ["Still no match. Draw another.","Todavía no sirve. Roba otra.","Ní oireann fós. Tarraing ceann eile."],
 "Você passou.": ["You passed.","Pasaste.","Lig tú tharat."],
 "Ponta direita": ["Right end","Extremo derecho","An ceann ar dheis"],
 "Ponta esquerda": ["Left end","Extremo izquierdo","An ceann ar chlé"],
 "Jogar novamente": ["Play again","Jugar de nuevo","Imir arís"],
 "Comprar pedra": ["Draw a tile","Robar ficha","Tarraing tíl"],
 "Passar a vez": ["Pass","Pasar","Lig tharat"],
 "Sua vez. Compre uma carta ou pare.": ["Your turn. Draw a card or stand.","Tu turno. Pide una carta o plántate.","Do sheal. Tarraing cárta nó stad."],
 "Vinte e um! Vez do adversário.": ["Twenty-one! Opponent's turn.","¡Veintiuno! Turno del rival.","Fiche a haon! Seal an chéile comhraic."],
 "O adversário passou de 21. Você ganhou!": ["The opponent went over 21. You win!","El rival se pasó de 21. ¡Ganaste!","Chuaigh an céile comhraic thar 21. Bhuaigh tú!"],
 "O adversário ficou mais perto de 21.": ["The opponent was closer to 21.","El rival quedó más cerca de 21.","Bhí an céile comhraic níos gaire do 21."],
 "Você ficou mais perto de 21 e ganhou!": ["You were closer to 21 and win!","¡Quedaste más cerca de 21 y ganaste!","Bhí tú níos gaire do 21 agus bhuaigh tú!"],
 "Empate.": ["Draw.","Empate.","Comhscór."],
 "Você passou de 21.": ["You went over 21.","Te pasaste de 21.","Chuaigh tú thar 21."],
 "Comprar carta": ["Draw a card","Pedir carta","Tarraing cárta"],
 "Sem apostas. O ás vale 1 ou 11.": ["No betting. The ace counts as 1 or 11.","Sin apuestas. El as vale 1 u 11.","Gan gealltóireacht. Is fiú 1 nó 11 an t-aon."],
 "Carta virada": ["Face-down card","Carta boca abajo","Cárta béal faoi"],
 "Área coberta grande na proa, com mesas e assentos nas laterais e as escotilhas de carga nº 2 e nº 3 no centro, fechadas durante a viagem. O relatório britânico de 1912 e a revista The Shipbuilder a descrevem. O quarteto que toca aqui é um recurso recreativo do museu, não uma apresentação comprovada a bordo.": ["Large covered area in the bow, with tables and seats at the sides and cargo hatches no. 2 and no. 3 in the centre, closed during the voyage. The 1912 British report and The Shipbuilder magazine describe it. The quartet that plays here is a recreational feature of the museum, not a documented performance on board.","Gran área cubierta en la proa, con mesas y asientos a los lados y las escotillas de carga n.º 2 y n.º 3 en el centro, cerradas durante el viaje. El informe británico de 1912 y la revista The Shipbuilder la describen. El cuarteto que toca aquí es un recurso recreativo del museo, no una actuación documentada a bordo.","Limistéar mór clúdaithe sa tosach, le boird agus suíocháin ar na taobhanna agus haistí lasta uimh. 2 agus uimh. 3 sa lár, dúnta le linn an turais. Déanann tuarascáil na Breataine ó 1912 agus an iris The Shipbuilder cur síos air. Is gné chaithimh aimsire de chuid an mhúsaeim an ceathairéad a sheinneann anseo, ní léiriú cruthaithe ar bord."],
 "Escotilha de carga nº 2: toque para abrir ou fechar (visualização didática)": ["Cargo hatch no. 2: tap to open or close (educational view)","Escotilla de carga n.º 2: toca para abrir o cerrar (vista didáctica)","Haiste lasta uimh. 2: tapáil chun é a oscailt nó a dhúnadh (radharc oideachasúil)"],
 "Quarteto da 3ª classe": ["Third class quartet","Cuarteto de la 3.ª clase","Ceathairéad an tríú grád"],
 "Progresso da música": ["Music progress","Progreso de la música","Dul chun cinn an cheoil"],
 "O áudio não iniciou. Toque em reproduzir novamente.": ["The audio did not start. Tap play again.","El audio no se inició. Toca reproducir de nuevo.","Níor thosaigh an fhuaim. Tapáil seinn arís."],
 "Ative o som para tocar a música.": ["Turn on the sound to play the music.","Activa el sonido para tocar la música.","Cas an fhuaim air chun an ceol a sheinm."],
 "Copa da 1ª classe": ["First-class pantry","Antecocina de 1.ª clase","Pantrach an chéad ghrád"],
 "Copa da 1ª classe (convés D)": ["First-class pantry (D Deck)","Antecocina de 1.ª clase (cubierta D)","Pantrach an chéad ghrád (deic D)"],
 "Copa da 2ª classe": ["Second-class pantry","Antecocina de 2.ª clase","Pantrach an dara grád"],
 "Copa da 2ª classe (convés D)": ["Second-class pantry (D Deck)","Antecocina de 2.ª clase (cubierta D)","Pantrach an dara grád (deic D)"],
 "Ficava numa casinha a bombordo da terceira chaminé e ligava o passeio do convés A ao convés dos Botes. As plantas de 1911 da revista The Shipbuilder mostram o lance no mesmo lugar nos dois conveses, com uma porta na face de ré em cada um. O relatório britânico de 1912 cita uma escada de cada lado, a meia-nau, entre esses dois conveses. Diz também que a escada dos camareiros levava aos botes: por aqui passa o caminho que o museu deduziu das plantas, sem outra fonte que o confirme. Degraus, corrimãos, portas e luzes são reconstrução.": ["It stood in a small deckhouse on the port side of the third funnel and linked the A Deck promenade to the Boat Deck. The 1911 plans in The Shipbuilder show the flight at the same spot on both decks, with a door in the aft face on each. The 1912 British report mentions a stair on each side, amidships, between these two decks. It also says the stewards' stairway led to the boats: this is the route the museum inferred from the plans, with no other source to confirm it. Steps, handrails, doors and lights are a reconstruction.","Estaba en una caseta a babor de la tercera chimenea y unía el paseo de la cubierta A con la cubierta de botes. Los planos de 1911 de la revista The Shipbuilder muestran el tramo en el mismo lugar en las dos cubiertas, con una puerta en la cara de popa en cada una. El informe británico de 1912 cita una escalera a cada lado, en el centro del barco, entre esas dos cubiertas. Dice también que la escalera de los camareros llevaba a los botes: este es el camino que el museo dedujo de los planos, sin otra fuente que lo confirme. Peldaños, pasamanos, puertas y luces son reconstrucción.","Bhí sé i dteachín deice ar thaobh clébhoird an tríú simléar agus cheangail sé promanád dheic A le Deic na mBád. Léiríonn pleananna 1911 san iris The Shipbuilder an staighre san áit chéanna ar an dá dheic, le doras san aghaidh dheiridh ar gach ceann. Luann tuarascáil na Breataine ó 1912 staighre ar gach taobh, i lár na loinge, idir an dá dheic sin. Deir sí freisin gur threoraigh staighre na maor chuig na báid: seo an bealach a bhain an músaem as na pleananna, gan foinse eile lena dhearbhú. Is athchruthú iad na céimeanna, na ráillí, na doirse agus na soilse."],
 "Passeio do convés A (bombordo)": ["A Deck promenade (port side)","Paseo de la cubierta A (babor)","Promanád dheic A (clébhord)"],
 "Escada coberta": ["Covered stair","Escalera cubierta","Staighre clúdaithe"],
 "Escada coberta de bombordo (convés A aos Botes)": ["Port-side covered stair (A Deck to Boat Deck)","Escalera cubierta de babor (cubierta A a la de botes)","Staighre clúdaithe ar clébhord (deic A go Deic na mBád)"],
 "Escada coberta para o convés dos Botes": ["Covered stair to the Boat Deck","Escalera cubierta a la cubierta de botes","Staighre clúdaithe go Deic na mBád"],
 "Copa e bar que atendiam o salão de estar da 1ª classe. A planta de 1911 da revista The Shipbuilder a mostra em L, logo a ré da terceira chaminé, com a escada dos camareiros dentro dela, uma porta para o corredor de bombordo e outra para o passeio de boreste. A planta marca também um cômodo a vante, sem porta legível, que fica fechado. Ela não mostra móveis: bancadas, pia, louça, garrafas, luzes e cores são reconstrução.": ["Pantry and bar that served the first-class lounge. The 1911 plan in The Shipbuilder shows it as an L, just aft of the third funnel, with the stewards' staircase inside it, one door to the port corridor and another to the starboard promenade. The plan also marks a room forward of it with no legible door, which stays closed. It shows no furniture: benches, sink, crockery, bottles, lights and colours are a reconstruction.","Office y bar que atendían el salón de la 1.ª clase. El plano de 1911 de la revista The Shipbuilder lo muestra en L, justo a popa de la tercera chimenea, con la escalera de los camareros dentro, una puerta al pasillo de babor y otra al paseo de estribor. El plano marca también un cuarto a proa sin puerta legible, que queda cerrado. No muestra muebles: mesas de trabajo, fregadero, vajilla, botellas, luces y colores son reconstrucción.","Pantrach agus beár a d'fhreastail ar tholglann na chéad aicme. Léiríonn plean 1911 san iris The Shipbuilder i gcruth L é, díreach taobh thiar den tríú simléar, le staighre na maor istigh ann, doras amháin chuig an bpasáiste clébhoird agus doras eile chuig an bpromanád deasbhoird. Marcálann an plean seomra chun tosaigh freisin gan doras inléite, a fhanann dúnta. Ní léiríonn sé troscán: is athchruthú iad na binsí, an doirteal, na gréithe, na buidéil, na soilse agus na dathanna."],
 "Passeio do convés A (boreste)": ["A Deck promenade (starboard)","Paseo de la cubierta A (estribor)","Promanád dheic A (deasbhord)"],
 "Copa do lounge (convés A)": ["Lounge pantry (A Deck)","Office del salón (cubierta A)","Pantrach an tolglainne (deic A)"],
 "Copa do lounge": ["Lounge pantry","Office del salón","Pantrach an tolglainne"],
 "Ligava o passeio do convés A ao convés dos Botes, do outro lado da terceira chaminé. O relatório britânico de 1912 cita uma escada de cada lado, a meia-nau, e as plantas de 1911 da revista The Shipbuilder mostram o lance no mesmo lugar nos dois conveses, com uma porta na face de ré em cada um. No convés dos Botes, a casinha tinha também um refeitório, de nome pouco legível na planta, que fica fechado porque a entrada não aparece. Sentido da subida, degraus, corrimãos, portas e luzes são reconstrução.": ["It linked the A Deck promenade to the Boat Deck, on the other side of the third funnel. The 1912 British report mentions a stair on each side, amidships, and the 1911 plans in The Shipbuilder show the flight at the same spot on both decks, with a door in the aft face on each. On the Boat Deck the deckhouse also held a mess room, its name barely legible on the plan, which stays closed because no entrance can be seen. Direction of climb, steps, handrails, doors and lights are a reconstruction.","Unía el paseo de la cubierta A con la cubierta de botes, al otro lado de la tercera chimenea. El informe británico de 1912 cita una escalera a cada lado, en el centro del barco, y los planos de 1911 de la revista The Shipbuilder muestran el tramo en el mismo lugar en las dos cubiertas, con una puerta en la cara de popa en cada una. En la cubierta de botes, la caseta tenía también un comedor, de nombre poco legible en el plano, que queda cerrado porque no se ve la entrada. Sentido de la subida, peldaños, pasamanos, puertas y luces son reconstrucción.","Cheangail sé promanád dheic A le Deic na mBád, ar an taobh eile den tríú simléar. Luann tuarascáil na Breataine ó 1912 staighre ar gach taobh, i lár na loinge, agus léiríonn pleananna 1911 san iris The Shipbuilder an staighre san áit chéanna ar an dá dheic, le doras san aghaidh dheiridh ar gach ceann. Ar Dheic na mBád bhí seomra bia sa teachín freisin, a ainm doiléir ar an bplean, a fhanann dúnta mar nach bhfuil bealach isteach le feiceáil. Is athchruthú iad treo an dreaptha, na céimeanna, na ráillí, na doirse agus na soilse."],
 "Escada coberta de boreste (convés A aos Botes)": ["Starboard covered stair (A Deck to Boat Deck)","Escalera cubierta de estribor (cubierta A a la de botes)","Staighre clúdaithe ar deasbhord (deic A go Deic na mBád)"],
 "Escada coberta de boreste": ["Starboard covered stair","Escalera cubierta de estribor","Staighre clúdaithe ar deasbhord"],
 "Uma de cada lado da ponte, ao ar livre, ligavam o convés dos Botes ao convés B, com um patamar no convés A. O relatório britânico de 1912 as descreve e diz que passageiros da 3ª classe da proa podiam subir por elas até os botes. Do convés B, outra escada descia ao convés de vante da 3ª classe. As escadas são do próprio modelo do navio e dá para subir e descer a pé nos dois bordos.": ["One on each side of the bridge, in the open air, they linked the Boat Deck to B Deck, with a landing at A Deck. The 1912 British report describes them and says third-class passengers from the bow could climb them to the boats. From B Deck, another stair led down to the forward third-class deck. The stairs belong to the ship model itself and can be climbed on foot on both sides.","Una a cada lado del puente, al aire libre, unían la cubierta de botes con la cubierta B, con un rellano en la cubierta A. El informe británico de 1912 las describe y dice que los pasajeros de 3.ª clase de la proa podían subir por ellas hasta los botes. Desde la cubierta B, otra escalera bajaba a la cubierta de proa de la 3.ª clase. Las escaleras son del propio modelo del barco y se pueden subir y bajar a pie en las dos bandas.","Ceann ar gach taobh den droichead, faoin aer, a cheangail Deic na mBád le deic B, le ceann staighre ar dheic A. Déanann tuarascáil na Breataine ó 1912 cur síos orthu agus deir sí go bhféadfadh paisinéirí tríú haicme ón tosach dul suas iontu chuig na báid. Ó dheic B, chuaigh staighre eile síos go deic thosaigh an tríú haicme. Is cuid de shamhail na loinge féin iad na staighrí agus is féidir siúl suas agus síos iontu ar an dá thaobh."],
 "Ir ao pé da escada": ["Go to the foot of the stairs","Ir al pie de la escalera","Téigh go bun an staighre"],
 "Escadas de vante": ["Forward deck stairs","Escaleras de proa","Staighrí tosaigh"],
 "Duas escadas verticais de ferro, na ponta de ré, ligavam o convés dos Botes ao convés A. O relatório britânico de 1912 diz que eram para uso da tripulação. Elas já existem no modelo do navio, uma de cada lado, e dá para chegar ao pé delas pelo passeio do convés A. A subida não foi liberada: no modelo, a balaustrada passa inteira no topo, e as fontes consultadas não mostram como se passava por ela.": ["Two vertical iron ladders at the after end linked the Boat Deck to A Deck. The 1912 British report says they were for the use of the crew. They already exist in the ship model, one on each side, and you can reach the foot of them along the A Deck promenade. Climbing was not enabled: in the model the railing runs unbroken across the top, and the sources consulted do not show how people got past it.","Dos escalas verticales de hierro, en el extremo de popa, unían la cubierta de botes con la cubierta A. El informe británico de 1912 dice que eran para uso de la tripulación. Ya existen en el modelo del barco, una a cada lado, y se puede llegar a su pie por el paseo de la cubierta A. La subida no se habilitó: en el modelo, la barandilla pasa entera por arriba, y las fuentes consultadas no muestran cómo se cruzaba.","Dhá dhréimire ingearacha iarainn, ag an gceann deiridh, a cheangail Deic na mBád le deic A. Deir tuarascáil na Breataine ó 1912 gur le haghaidh na criú a bhí siad. Tá siad i samhail na loinge cheana, ceann ar gach taobh, agus is féidir a mbun a shroicheadh feadh phromanáid dheic A. Níor cumasaíodh an dreapadh: sa tsamhail téann an ráille gan bhriseadh trasna an bharr, agus ní léiríonn na foinsí a ceadaíodh conas a chuaigh daoine thairis."],
 "Escadas de ferro da tripulação": ["Crew’s iron ladders","Escalas de hierro de la tripulación","Dréimirí iarainn na criú"],
 "Quatro escadas de dois lances lado a lado. As duas de vante subiam ao convés C, sob o castelo de proa, e a de boreste também descia ao convés E, junto das cabines. As duas de ré desciam ao convés E, perto da passagem de embarque. As quatro estão no relatório britânico de 1912 e nas plantas de 1911 da revista The Shipbuilder. A de vante a boreste segue aos conveses F e G. A de ré a bombordo segue ao F. Sentido dos lances, degraus, corrimãos, patamares, portas e luzes são reconstrução.": ["Four stairs, each with two flights side by side. The two forward ones went up to C Deck, under the forecastle, and the starboard one also went down to E Deck, by the cabins. The two after ones went down to E Deck, near the boarding passage. All four appear in the 1912 British report and in the 1911 plans in The Shipbuilder. The forward starboard stair continues to F and G Decks. The after port one continues to F. Direction of the flights, steps, handrails, landings, doors and lights are a reconstruction.","Cuatro escaleras de dos tramos paralelos. Las dos de proa subían a la cubierta C, bajo el castillo de proa, y la de estribor también bajaba a la cubierta E, junto a los camarotes. Las dos de popa bajaban a la cubierta E, cerca del pasaje de embarque. Las cuatro figuran en el informe británico de 1912 y en los planos de 1911 de la revista The Shipbuilder. La de proa a estribor sigue hasta las cubiertas F y G. La de popa a babor sigue hasta la F. Sentido de los tramos, peldaños, pasamanos, rellanos, puertas y luces son reconstrucción.","Ceithre staighre, dhá shraith céimeanna taobh le taobh i ngach ceann. Chuaigh an dá cheann tosaigh suas go deic C, faoin gcaisleán tosaigh, agus chuaigh ceann an deasbhoird síos go deic E freisin, in aice leis na cábáin. Chuaigh an dá cheann deiridh síos go deic E, gar don phasáiste bordála. Tá na ceithre cinn i dtuarascáil na Breataine ó 1912 agus i bpleananna 1911 san iris The Shipbuilder. Leanann an staighre tosaigh ar deasbhord go deiceanna F agus G. Leanann an ceann deiridh ar clébhord go deic F. Is athchruthú iad treo na staighrí, na céimeanna, na ráillí, na léibhinn, na doirse agus na soilse."],
 "Entrada sob o castelo de proa (convés C, boreste)": ["Entrance under the forecastle (C Deck, starboard)","Entrada bajo el castillo de proa (cubierta C, estribor)","Bealach isteach faoin gcaisleán tosaigh (deic C, deasbhord)"],
 "Entrada sob o castelo de proa (convés C, bombordo)": ["Entrance under the forecastle (C Deck, port)","Entrada bajo el castillo de proa (cubierta C, babor)","Bealach isteach faoin gcaisleán tosaigh (deic C, clébhord)"],
 "Escadas do espaço aberto da 3ª classe": ["Third-class open space stairs","Escaleras del espacio abierto de 3.ª clase","Staighrí spás oscailte an tríú grád"],
 "Espaço único, de bordo a bordo, ao lado da escotilha nº 2, com o letreiro “third class open berths” na planta de 1911 da revista The Shipbuilder. Não havia cabines fechadas aqui. A planta não mostra os beliches: número, arrumação e desenho são reconstrução, assim como roupa de cama, malas, canos e luzes.": ["A single space from side to side, beside No. 2 hatch, lettered “third class open berths” on the 1911 plan in The Shipbuilder. There were no enclosed cabins here. The plan does not show the bunks: their number, layout and design are a reconstruction, as are bedding, luggage, pipes and lights.","Un único espacio de banda a banda, junto a la escotilla n.º 2, con el rótulo “third class open berths” en el plano de 1911 de la revista The Shipbuilder. Aquí no había camarotes cerrados. El plano no muestra las literas: número, disposición y diseño son reconstrucción, al igual que ropa de cama, equipaje, tuberías y luces.","Spás amháin ó thaobh go taobh, in aice le haiste uimh. 2, agus “third class open berths” scríofa air ar phlean 1911 san iris The Shipbuilder. Ní raibh cábáin dhúnta anseo. Ní léiríonn an plean na buncanna: is athchruthú iad a líon, a leagan amach agus a ndearadh, mar aon leis an éadach leapa, an bagáiste, na píopaí agus na soilse."],
 "Continuação da escada de vante a boreste do espaço aberto da 3ª classe, citada no relatório britânico de 1912. Na planta do convés F da revista The Shipbuilder, de 1911, ela tem dois lances lado a lado e passagens entre as cabines em volta. Na do convés G aparece só o trecho do lado do eixo do navio, por isso um único lance desce até lá. Sentido dos lances, degraus, corrimãos, portas, luzes e canos são reconstrução. As passagens estreitas para bombordo e a que segue para ré levam às cabines.": ["Continuation of the forward starboard stair of the third-class open space, mentioned in the 1912 British report. On the F Deck plan in The Shipbuilder, 1911, it has two flights side by side, with passages between the surrounding cabins. The G Deck plan shows only the part nearer the ship's centreline, so a single flight goes down there. Direction of the flights, steps, handrails, doors, lights and pipes are a reconstruction. The narrow passages to port and the one leading aft go to the cabins.","Continuación de la escalera de proa a estribor del espacio abierto de 3.ª clase, citada en el informe británico de 1912. En el plano de la cubierta F de la revista The Shipbuilder, de 1911, tiene dos tramos paralelos y pasillos entre los camarotes de alrededor. En el de la cubierta G solo aparece la parte más cercana al eje del buque, por eso baja un único tramo. Sentido de los tramos, peldaños, pasamanos, puertas, luces y tuberías son reconstrucción. Los pasillos estrechos hacia babor y el que sigue hacia popa llevan a los camarotes.","Leanúint ar an staighre tosaigh ar deasbhord ó spás oscailte an tríú grád, a luaitear i dtuarascáil na Breataine ó 1912. Ar phlean dheic F san iris The Shipbuilder, 1911, tá dhá shraith céimeanna taobh le taobh ann, le pasáistí idir na cábáin mórthimpeall. Ar phlean dheic G ní fheictear ach an chuid is gaire do lárlíne na loinge, agus mar sin téann sraith amháin síos ansin. Is athchruthú iad treo na staighrí, na céimeanna, na ráillí, na doirse, na soilse agus na píopaí. Téann na pasáistí cúnga chun clébhoird agus an ceann siar go dtí na cábáin."],
 "Escada e beliches abertos da 3ª classe (conveses E, F e G)": ["Third-class stair and open berths (E, F and G Decks)","Escalera y literas abiertas de 3.ª clase (cubiertas E, F y G)","Staighre agus buncanna oscailte an tríú grád (deiceanna E, F agus G)"],
 "Escada para os conveses F e G": ["Stairs to F and G Decks","Escalera a las cubiertas F y G","Staighre go deiceanna F agus G"],
 "Beliches abertos da 3ª classe (convés G)": ["Third-class open berths (G Deck)","Literas abiertas de 3.ª clase (cubierta G)","Buncanna oscailte an tríú grád (deic G)"],
 "Escada da 3ª classe para os conveses F e G": ["Third-class stair to F and G Decks","Escalera de 3.ª clase a las cubiertas F y G","Staighre an tríú grád go deiceanna F agus G"],
 "Continuação da escada de ré a bombordo do espaço aberto da 3ª classe, citada no relatório britânico de 1912. Nas plantas de 1911 da revista The Shipbuilder ela tem dois lances lado a lado, junto da escotilha nº 3. No convés F chega a uma passagem entre cabines, ao lado da quadra de squash. Sentido dos lances, degraus, corrimãos, portas, luzes e canos são reconstrução. A escada vizinha, logo a ré, também foi montada: no convés E abre para vante e no F tem o pé a ré. A passagem para vante e as de ré levam às cabines.": ["Continuation of the after port stair of the third-class open space, mentioned in the 1912 British report. On the 1911 plans in The Shipbuilder it has two flights side by side, next to No. 3 hatch. On F Deck it reaches a passage between cabins, beside the squash court. Direction of the flights, steps, handrails, doors, lights and pipes are a reconstruction. The neighbouring stair, just aft, is also built: on E Deck it opens forward and on F its foot is at the after end. The passage leading forward and those leading aft go to the cabins.","Continuación de la escalera de popa a babor del espacio abierto de 3.ª clase, citada en el informe británico de 1912. En los planos de 1911 de la revista The Shipbuilder tiene dos tramos paralelos, junto a la escotilla n.º 3. En la cubierta F llega a un pasillo entre camarotes, al lado de la pista de squash. Sentido de los tramos, peldaños, pasamanos, puertas, luces y tuberías son reconstrucción. La escalera vecina, justo a popa, también se ha montado: en la cubierta E abre hacia proa y en la F arranca a popa. El pasillo hacia proa y los de popa llevan a los camarotes.","Leanúint ar an staighre deiridh ar clébhord ó spás oscailte an tríú grád, a luaitear i dtuarascáil na Breataine ó 1912. Ar phleananna 1911 san iris The Shipbuilder tá dhá shraith céimeanna taobh le taobh ann, in aice le haiste uimh. 3. Ar dheic F sroicheann sé pasáiste idir cábáin, taobh leis an gcúirt squash. Is athchruthú iad treo na staighrí, na céimeanna, na ráillí, na doirse, na soilse agus na píopaí. Tógadh an staighre in aice leis freisin, díreach taobh thiar: osclaíonn sé chun tosaigh ar dheic E agus tá a bhun ag an deireadh ar dheic F. Téann an pasáiste chun tosaigh agus na cinn siar go dtí na cábáin."],
 "Escada da 3ª classe (conveses E e F, bombordo)": ["Third-class stair (E and F Decks, port)","Escalera de 3.ª clase (cubiertas E y F, babor)","Staighre an tríú grád (deiceanna E agus F, clébhord)"],
 "Escada para o convés F": ["Stairs to F Deck","Escalera a la cubierta F","Staighre go deic F"],
 "Escada da 3ª classe para o convés F (bombordo)": ["Third-class stair to F Deck (port)","Escalera de 3.ª clase a la cubierta F (babor)","Staighre an tríú grád go deic F (clébhord)"],
 "A boreste da casa das máquinas, numa faixa comprida junto do casco, com os letreiros “workshop” e “engineers’ store” na planta de 1911. The Shipbuilder conta que as máquinas da oficina eram elétricas, sem dizer quais. Torno, furadeira, esmeril, bancada, ferramentas e estantes são reconstrução. Nenhuma fonte consultada mostra o acesso, por isso a visita é pelo menu.": ["On the starboard side of the engine room, a long strip against the hull, marked “workshop” and “engineers’ store” on the 1911 plan. The Shipbuilder says the workshop machine tools were electric, without naming them. Lathe, drill, grinder, bench, tools and shelves are a reconstruction. No source consulted shows the way in, so the visit is from the menu.","A estribor de la sala de máquinas, una franja larga junto al casco, con los rótulos “workshop” y “engineers’ store” en el plano de 1911. The Shipbuilder cuenta que las máquinas del taller eran eléctricas, sin decir cuáles. Torno, taladro, esmeril, banco, herramientas y estanterías son reconstrucción. Ninguna fuente consultada muestra el acceso, por eso la visita es desde el menú.","Ar dheasbhord sheomra na n-inneall, stiall fhada leis an gcabhail, marcáilte “workshop” agus “engineers’ store” ar phlean 1911. Deir The Shipbuilder gur innill leictreacha a bhí sa cheardlann, gan iad a ainmniú. Is athchruthú iad an deil, an druilire, an meileoir, an binse, na huirlisí agus na seilfeanna. Ní léiríonn aon fhoinse a ceadaíodh an bealach isteach, mar sin is ón roghchlár a thugtar cuairt."],
 "Duas salas estreitas junto do casco de bombordo, com o letreiro “linen” na planta de 1911 e porta para uma passagem curta. O relatório britânico de 1912 cita a rouparia no mesmo compartimento da piscina. Nenhuma fonte consultada mostra o caminho completo até ela, por isso a visita é pelo menu. Estantes, roupa e luzes são reconstrução.": ["Two narrow rooms against the port side of the hull, marked “linen” on the 1911 plan, with doors to a short passage. The 1912 British report mentions the linen rooms in the same compartment as the swimming bath. No source consulted shows the full way there, so the visit is from the menu. Shelves, linen and lights are a reconstruction.","Dos salas estrechas junto al casco de babor, con el rótulo “linen” en el plano de 1911 y puerta a un pasillo corto. El informe británico de 1912 cita la lencería en el mismo compartimento que la piscina. Ninguna fuente consultada muestra el camino completo, por eso la visita es desde el menú. Estanterías, ropa y luces son reconstrucción.","Dhá sheomra chúnga le cabhail na loinge ar clébhord, marcáilte “linen” ar phlean 1911, le doirse go pasáiste gearr. Luann tuarascáil na Breataine ó 1912 na seomraí línéadaigh sa roinn chéanna leis an linn snámha. Ní léiríonn aon fhoinse a ceadaíodh an bealach iomlán, mar sin is ón roghchlár a thugtar cuairt. Is athchruthú iad na seilfeanna, an línéadach agus na soilse."],
 "Ventiladores elétricos mandavam ar para as salas das caldeiras. Esta sala, no meio do navio, tem o letreiro “fans” na planta de 1911 e porta para o alojamento dos camareiros. O tambor em caracol, o motor, as argolas e a alavanca seguem uma foto de época publicada em The Shipbuilder. A quantidade nesta sala, as medidas e os comandos na parede são reconstrução.": ["Electric fans sent air down to the boiler rooms. This room, amidships, is marked “fans” on the 1911 plan and has a door to the stewards' quarters. The scroll casing, motor, lifting eyes and lever follow a period photograph published in The Shipbuilder. The number in this room, the sizes and the wall controls are a reconstruction.","Ventiladores eléctricos enviaban aire a las salas de calderas. Esta sala, en el centro del barco, lleva el rótulo “fans” en el plano de 1911 y tiene puerta al alojamiento de los camareros. La carcasa en caracol, el motor, las argollas y la palanca siguen una foto de época publicada en The Shipbuilder. La cantidad en esta sala, las medidas y los mandos de la pared son reconstrucción.","Chuireadh feananna leictreacha aer síos chuig seomraí na gcoirí. Tá an focal “fans” ar an seomra seo, i lár na loinge, ar phlean 1911, agus tá doras ann go ceathrúna na stíobhard. Leanann an chásáil bhíseach, an mótar, na fáinní ardaithe agus an luamhán grianghraf ón tréimhse a foilsíodh in The Shipbuilder. Is athchruthú iad an líon sa seomra seo, na toisí agus na rialtáin ar an mballa."],
 "Na planta do convés F da revista The Shipbuilder, de 1911, fica a bombordo, entre a antepara da casa das máquinas e a caixa da caldeira, com uma escada para o convés E. O número junto do nome parece 30, e o museu montou 15 beliches de dois leitos. Beliches, armários, luzes, canos e o ponto exato da chegada à Scotland Road são reconstrução.": ["On the F Deck plan in The Shipbuilder, 1911, it lies on the port side, between the engine-room bulkhead and the boiler casing, with a stair to E Deck. The number beside the name looks like 30, and the museum has set up 15 two-berth bunks. Bunks, lockers, lights, pipes and the exact point where the stair meets Scotland Road are a reconstruction.","En el plano de la cubierta F de la revista The Shipbuilder, de 1911, está a babor, entre el mamparo de la sala de máquinas y el guardacalor de la caldera, con una escalera a la cubierta E. El número junto al nombre parece 30, y el museo ha montado 15 literas de dos plazas. Literas, taquillas, luces, tuberías y el punto exacto de llegada a Scotland Road son reconstrucción.","Ar phlean dheic F san iris The Shipbuilder, 1911, tá sé ar clébhord, idir bulcaid sheomra na n-inneall agus cásáil an choire, le staighre go deic E. Tá cuma 30 ar an uimhir in aice leis an ainm, agus chuir an músaem 15 bhunc dhá leaba ann. Is athchruthú iad na buncanna, na taisceadáin, na soilse, na píopaí agus an áit chruinn a sroicheann an staighre Scotland Road."],
 "Oficina e depósito dos maquinistas (convés G)": ["Engineers' workshop and store (G Deck)","Taller y almacén de los maquinistas (cubierta G)","Ceardlann agus stóras na n-innealtóirí (deic G)"],
 "Rouparia (convés F, bombordo)": ["Linen room (F Deck, port)","Lencería (cubierta F, babor)","Seomra línéadaigh (deic F, clébhord)"],
 "Alojamento dos camareiros da 3ª classe e ventiladores (convés F)": ["Third-class stewards' quarters and fans (F Deck)","Alojamiento de los camareros de 3.ª clase y ventiladores (cubierta F)","Ceathrúna stíobhard an tríú grád agus feananna (deic F)"],
 "Camareiros da 3ª classe (convés F)": ["Third-class stewards (F Deck)","Camareros de 3.ª clase (cubierta F)","Stíobhaird an tríú grád (deic F)"],
 "Oficina e depósito dos maquinistas": ["Engineers' workshop and store","Taller y almacén de los maquinistas","Ceardlann agus stóras na n-innealtóirí"],
 "Rouparia": ["Linen room","Lencería","Seomra línéadaigh"],
 "Ventiladores das caldeiras (convés F)": ["Boiler-room fans (F Deck)","Ventiladores de las calderas (cubierta F)","Feananna na gcoirí (deic F)"],
 "Alojamento dos camareiros da 3ª classe": ["Third-class stewards' quarters","Alojamiento de los camareros de 3.ª clase","Ceathrúna stíobhard an tríú grád"],
 "Quarto coletivo a bombordo, logo a vante da antepara do salão da 3ª classe, com o letreiro “cooks” na planta de 1911 e porta junto do pé da escada. O número acima do nome parece 16, e o museu montou oito beliches de dois leitos. Beliches, armários e luzes são reconstrução.": ["Shared room on the port side, just forward of the third-class saloon bulkhead, marked “cooks” on the 1911 plan, with its door by the foot of the stair. The number above the name looks like 16, and the museum has set up eight two-berth bunks. Bunks, lockers and lights are a reconstruction.","Dormitorio colectivo a babor, justo a proa del mamparo del comedor de 3.ª clase, con el rótulo “cooks” en el plano de 1911 y puerta junto al pie de la escalera. El número sobre el nombre parece 16, y el museo ha montado ocho literas de dos plazas. Literas, taquillas y luces son reconstrucción.","Seomra comhroinnte ar clébhord, díreach chun tosaigh ó bhulcaid sheomra bia an tríú grád, marcáilte “cooks” ar phlean 1911, agus a dhoras in aice le bun an staighre. Tá cuma 16 ar an uimhir os cionn an ainm, agus chuir an músaem ocht mbunc dhá leaba ann. Is athchruthú iad na buncanna, na taisceadáin agus na soilse."],
 "Na planta do convés F da revista The Shipbuilder, de 1911, fica a bombordo, entre o alojamento dos cozinheiros e as salas pequenas a vante. O número junto do nome parece 42, e o museu montou 21 beliches de dois leitos. Uma escada estreita, encostada na antepara do salão, sobe ao convés E. O ponto da chegada à Scotland Road foi afastado uns quatro metros para vante, porque ali o museu já tinha o refeitório da tripulação. Beliches, cabides, luzes e canos são reconstrução.": ["On the F Deck plan in The Shipbuilder, 1911, it lies on the port side, between the cooks' quarters and the small rooms further forward. The number beside the name looks like 42, and the museum has set up 21 two-berth bunks. A narrow stair against the saloon bulkhead climbs to E Deck. The point where it meets Scotland Road was moved about four metres forward, because the museum already had the crew mess there. Bunks, coat racks, lights and pipes are a reconstruction.","En el plano de la cubierta F de la revista The Shipbuilder, de 1911, está a babor, entre el alojamiento de los cocineros y las salas pequeñas a proa. El número junto al nombre parece 42, y el museo ha montado 21 literas de dos plazas. Una escalera estrecha, pegada al mamparo del comedor, sube a la cubierta E. El punto de llegada a Scotland Road se desplazó unos cuatro metros hacia proa, porque allí el museo ya tenía el comedor de la tripulación. Literas, percheros, luces y tuberías son reconstrucción.","Ar phlean dheic F san iris The Shipbuilder, 1911, tá sé ar clébhord, idir ceathrúna na gcócairí agus na seomraí beaga chun tosaigh. Tá cuma 42 ar an uimhir in aice leis an ainm, agus chuir an músaem 21 bunc dhá leaba ann. Téann staighre caol, le bulcaid an tseomra bia, suas go deic E. Bogadh an áit a sroicheann sé Scotland Road timpeall ceithre mhéadar chun tosaigh, mar bhí seomra bia an chriú ag an músaem ansin cheana. Is athchruthú iad na buncanna, na racaí cótaí, na soilse agus na píopaí."],
 "Alojamentos dos camareiros da 3ª classe e dos cozinheiros (convés F)": ["Third-class stewards' and cooks' quarters (F Deck)","Alojamientos de los camareros de 3.ª clase y de los cocineros (cubierta F)","Ceathrúna stíobhard an tríú grád agus na gcócairí (deic F)"],
 "Camareiros e cozinheiros (convés F)": ["Stewards and cooks (F Deck)","Camareros y cocineros (cubierta F)","Stíobhaird agus cócairí (deic F)"],
 "Alojamento dos cozinheiros": ["Cooks' quarters","Alojamiento de los cocineros","Ceathrúna na gcócairí"],
 "Camareiros da 3ª classe, a vante do salão": ["Third-class stewards, forward of the saloon","Camareros de 3.ª clase, a proa del comedor","Stíobhaird an tríú grád, chun tosaigh ón seomra bia"],
 "A revista The Shipbuilder, de 1911, cita duas salas de banho elétrico, das mais modernas, junto dos banhos turcos. Na planta do convés F ficam lado a lado, a bombordo, perto do pé da escadaria. A pessoa deitava num banco de madeira, com a cabeça para fora, sob uma capa cheia de lâmpadas que aqueciam o corpo. O aparelho segue as duas fotos da revista, uma com ele aberto e outra em uso. Portas, acabamento das salas, luzes e medidas são reconstrução.": ["The Shipbuilder, in 1911, mentions two electric bath rooms, among the most modern of the time, next to the Turkish baths. On the F Deck plan they lie side by side, on the port side, near the foot of the staircase. The bather lay on a wooden bench, head outside, under a cover full of lamps that warmed the body. The apparatus follows the magazine's two photographs, one with it open and one in use. Doors, room finish, lights and sizes are a reconstruction.","La revista The Shipbuilder, de 1911, cita dos salas de baño eléctrico, de las más modernas, junto a los baños turcos. En el plano de la cubierta F están una al lado de la otra, a babor, cerca del pie de la escalera. La persona se tumbaba en un banco de madera, con la cabeza fuera, bajo una cubierta llena de lámparas que calentaban el cuerpo. El aparato sigue las dos fotos de la revista, una abierto y otra en uso. Puertas, acabado de las salas, luces y medidas son reconstrucción.","Luann The Shipbuilder, 1911, dhá sheomra folctha leictrigh, ar na cinn ba nua-aimseartha, in aice leis na folcadáin Thurcacha. Ar phlean dheic F tá siad taobh le taobh, ar clébhord, gar do bhun an staighre. Luíodh an duine ar bhinse adhmaid, a cheann amuigh, faoi chlúdach lán de lampaí a théigh an corp. Leanann an gléas dhá ghrianghraf na hirise, ceann oscailte agus ceann in úsáid. Is athchruthú iad na doirse, cuma na seomraí, na soilse agus na toisí."],
 "Banhos elétricos (convés F, bombordo)": ["Electric baths (F Deck, port)","Baños eléctricos (cubierta F, babor)","Folcadáin leictreacha (deic F, clébhord)"],
 "Banhos elétricos": ["Electric baths","Baños eléctricos","Folcadáin leictreacha"],
 "As salas de massagem, chamadas de shampooing, ficavam a vante da sala de repouso: na planta de 1911 são duas células iguais. Ali o visitante era lavado e massageado. Nenhuma fonte consultada mostra o interior. A mesa de mármore, as portas, os azulejos, as luzes e as medidas são reconstrução. O espaço ao lado aparece na planta com divisões e sem letreiro, por isso elas estão fechadas.": ["The shampooing rooms, for massage, were forward of the cooling room: on the 1911 plan they are two equal cells. Bathers were washed and massaged there. No source consulted shows the interior. The marble table, doors, tiles, lights and sizes are a reconstruction. The space beside them appears on the plan with divisions and no label, so those are closed.","Las salas de masaje, llamadas shampooing, estaban a proa de la sala de reposo: en el plano de 1911 son dos celdas iguales. Allí se lavaba y masajeaba al visitante. Ninguna fuente consultada muestra el interior. La mesa de mármol, las puertas, los azulejos, las luces y las medidas son reconstrucción. El espacio contiguo aparece en el plano con divisiones y sin rótulo, por eso están cerradas.","Bhí na seomraí suathaireachta, ar a dtugtaí shampooing, chun tosaigh ar an seomra fuaraithe: ar phlean 1911 is dhá chillín chothroma iad. Nití agus shuaití daoine ansin. Ní thaispeánann aon fhoinse a ceadaíodh an taobh istigh. Is athchruthú iad an bord marmair, na doirse, na tíleanna, na soilse agus na toisí. Tá an spás in aice leo ar an bplean le rannáin gan lipéad, mar sin tá siad dúnta."],
 "A revista The Shipbuilder, de 1911, lista sala de vapor, sala quente e sala temperada. Na planta do convés F, a temperada fica logo a ré da sala de repouso. Atrás dela estão a quente e, junto do casco, a de vapor, as duas com paredes grossas. O visitante ia do calor moderado ao mais forte e depois voltava para esfriar. Nenhuma fonte consultada mostra o interior, por isso as salas estão sem bancos nem bacias. Portas, azulejos, luzes e medidas são reconstrução.": ["The Shipbuilder, in 1911, lists a steam room, a hot room and a temperate room. On the F Deck plan the temperate room is just aft of the cooling room. Behind it are the hot room and, against the hull, the steam room, both with thick walls. Bathers went from moderate to stronger heat and then came back to cool down. No source consulted shows the interior, so the rooms have no benches or basins. Doors, tiles, lights and sizes are a reconstruction.","La revista The Shipbuilder, de 1911, enumera sala de vapor, sala caliente y sala templada. En el plano de la cubierta F, la templada está justo a popa de la sala de reposo. Detrás están la caliente y, junto al casco, la de vapor, ambas con paredes gruesas. El visitante pasaba del calor moderado al más fuerte y luego volvía para refrescarse. Ninguna fuente consultada muestra el interior, por eso las salas no tienen bancos ni lavabos. Puertas, azulejos, luces y medidas son reconstrucción.","Liostaíonn The Shipbuilder, 1911, seomra gaile, seomra te agus seomra measartha. Ar phlean dheic F tá an seomra measartha díreach taobh thiar den seomra fuaraithe. Laistiar de tá an seomra te agus, in aice leis an gcabhail, an seomra gaile, agus ballaí tiubha ar an dá cheann. Théadh daoine ó theas measartha go teas níos láidre agus ansin ar ais chun fuarú. Ní thaispeánann aon fhoinse a ceadaíodh an taobh istigh, mar sin níl binsí ná báisíní ann. Is athchruthú iad na doirse, na tíleanna, na soilse agus na toisí."],
 "Salas de massagem": ["Shampooing rooms","Salas de masaje","Seomraí suathaireachta"],
 "Salas quentes": ["Hot rooms","Salas calientes","Seomraí teo"],
 "Banhos turcos - salas de massagem (convés F)": ["Turkish baths - shampooing rooms (F Deck)","Baños turcos - salas de masaje (cubierta F)","Folcadáin Thurcacha - seomraí suathaireachta (deic F)"],
 "Banhos turcos - salas temperada, quente e de vapor (convés F)": ["Turkish baths - temperate, hot and steam rooms (F Deck)","Baños turcos - salas templada, caliente y de vapor (cubierta F)","Folcadáin Thurcacha - seomraí measartha, teo agus gaile (deic F)"],
 "Banhos turcos: salas de massagem": ["Turkish baths: shampooing rooms","Baños turcos: salas de masaje","Folcadáin Thurcacha: seomraí suathaireachta"],
 "Banhos turcos: salas quentes": ["Turkish baths: hot rooms","Baños turcos: salas calientes","Folcadáin Thurcacha: seomraí teo"],
 "Na planta do convés F da revista The Shipbuilder, de 1911, três travessas e uma passagem de proa a popa correm entre as cabines, em volta das escotilhas nº 2 e nº 3. Elas ligam as duas escadas da 3ª classe, a bombordo e a boreste. A boreste, outra passagem segue para a popa entre cabines de 6 leitos. A planta marca de que lado ficava a porta de cada cabine, com números que vão de 2 a 8. As travessas eram estreitas e foram alargadas um pouco para a visita. Folhas das portas, luzes, canos, vaus e cores são reconstrução.": ["On the F Deck plan in The Shipbuilder, 1911, three athwartship passages and one fore-and-aft passage run between the cabins, around No. 2 and No. 3 hatches. They link the two third-class stairs, port and starboard. On the starboard side, another passage runs aft between six-berth cabins. The plan marks which side each cabin door was on, with numbers from 2 to 8. The crosswise passages were narrow and have been widened slightly for the visit. Door leaves, lights, pipes, beams and colours are a reconstruction.","En el plano de la cubierta F de la revista The Shipbuilder, de 1911, tres pasillos transversales y uno de proa a popa corren entre los camarotes, alrededor de las escotillas n.º 2 y n.º 3. Unen las dos escaleras de 3.ª clase, a babor y a estribor. A estribor, otro pasillo sigue hacia popa entre camarotes de 6 literas. El plano marca en qué lado estaba la puerta de cada camarote, con números del 2 al 8. Los pasillos transversales eran estrechos y se han ensanchado un poco para la visita. Hojas de las puertas, luces, tuberías, baos y colores son reconstrucción.","Ar phlean dheic F san iris The Shipbuilder, 1911, tá trí phasáiste trasna agus pasáiste amháin ó thosach go deireadh idir na cábáin, timpeall ar haistí uimh. 2 agus uimh. 3. Nascann siad dhá staighre an tríú grád, clébhord agus deasbhord. Ar deasbhord, téann pasáiste eile siar idir cábáin sé leaba. Léiríonn an plean cén taobh a raibh doras gach cábáin, le huimhreacha ó 2 go 8. Bhí na pasáistí trasna cúng agus leathnaíodh beagán iad don chuairt. Is athchruthú iad na doirse, na soilse, na píopaí, na bíomaí agus na dathanna."],
 "Passagens das cabines da 3ª classe": ["Third-class cabin passages","Pasillos de los camarotes de 3.ª clase","Pasáistí chábáin an tríú grád"],
 "Passagens da 3ª classe (convés F, a vante)": ["Third-class passages (F Deck, forward)","Pasillos de 3.ª clase (cubierta F, a proa)","Pasáistí an tríú grád (deic F, chun tosaigh)"],
 "Passagens entre as cabines da 3ª classe (convés F)": ["Passages between the third-class cabins (F Deck)","Pasillos entre los camarotes de 3.ª clase (cubierta F)","Pasáistí idir cábáin an tríú grád (deic F)"],
 "Na planta do convés F da revista The Shipbuilder, de 1911, este bloco de cabines da 3ª classe fica a ré da quadra de squash, em volta da carcaça das caldeiras e de uma sala de ventiladores. Três travessas e uma passagem de cada bordo levam às cabines, com números que vão de 2 a 10. As travessas eram estreitas e foram alargadas um pouco para a visita. Folhas das portas, luzes, canos, vaus e cores são reconstrução. A continuação da passagem de boreste, a vante, some no escuro.": ["On the F Deck plan in The Shipbuilder, 1911, this block of third-class cabins is aft of the squash court, around the boiler casing and a fan room. Three athwartship passages and one passage on each side lead to the cabins, with numbers from 2 to 10. The crosswise passages were narrow and have been widened slightly for the visit. Door leaves, lights, pipes, beams and colours are a reconstruction. The forward continuation of the starboard passage fades into the dark.","En el plano de la cubierta F de la revista The Shipbuilder, de 1911, este bloque de camarotes de 3.ª clase queda a popa de la pista de squash, alrededor del guardacalor de las calderas y de una sala de ventiladores. Tres pasillos transversales y uno en cada banda llevan a los camarotes, con números del 2 al 10. Los pasillos transversales eran estrechos y se han ensanchado un poco para la visita. Hojas de las puertas, luces, tuberías, baos y colores son reconstrucción. La continuación del pasillo de estribor, hacia proa, se pierde en la oscuridad.","Ar phlean dheic F san iris The Shipbuilder, 1911, tá an bloc cábán tríú grád seo taobh thiar den chúirt squash, timpeall ar chásáil na gcoirí agus ar sheomra gaothairí. Téann trí phasáiste trasna agus pasáiste amháin ar gach taobh go dtí na cábáin, le huimhreacha ó 2 go 10. Bhí na pasáistí trasna cúng agus leathnaíodh beagán iad don chuairt. Is athchruthú iad na doirse, na soilse, na píopaí, na bíomaí agus na dathanna. Téann leanúint an phasáiste ar deasbhord, chun tosaigh, as amharc sa dorchadas."],
 "Passagens da 3ª classe (convés F, a ré da quadra de squash)": ["Third-class passages (F Deck, aft of the squash court)","Pasillos de 3.ª clase (cubierta F, a popa de la pista de squash)","Pasáistí an tríú grád (deic F, taobh thiar den chúirt squash)"],
 "Cabines da 3ª classe em volta das caldeiras (convés F)": ["Third-class cabins around the boilers (F Deck)","Camarotes de 3.ª clase alrededor de las calderas (cubierta F)","Cábáin an tríú grád timpeall ar na coirí (deic F)"],
 "Dois corredores longitudinais, um de cada bordo, ligam a escadaria de vante à de ré, com cerca de 62 m. Três travessas passam de um lado ao outro entre os blocos de camarotes. As travessas e a posição das portas seguem a planta do convés C da revista The Shipbuilder, de 1911, com medidas aproximadas. Acabamento, luzes, sapatos e bandejas são reconstrução.": ["Two fore-and-aft corridors, one on each side, link the forward and aft staircases over about 62 m. Three crosswise passages run from side to side between the stateroom blocks. The passages and the position of the doors follow the C Deck plan in The Shipbuilder, 1911, with approximate measurements. Finishes, lights, shoes and trays are a reconstruction.","Dos pasillos longitudinales, uno en cada banda, unen la escalera de proa con la de popa a lo largo de unos 62 m. Tres pasillos transversales pasan de un lado a otro entre los bloques de camarotes. Los pasillos y la posición de las puertas siguen el plano de la cubierta C de la revista The Shipbuilder, de 1911, con medidas aproximadas. Acabados, luces, zapatos y bandejas son reconstrucción.","Nascann dhá phasáiste fhada, ceann ar gach taobh, an staighre tosaigh agus an staighre deiridh, thart ar 62 m ar fad. Téann trí phasáiste trasna ó thaobh go taobh idir na bloic chábán. Leanann na pasáistí agus suíomh na ndoirse plean dheic C san iris The Shipbuilder, 1911, le tomhais neasacha. Is athchruthú iad an maisiú, na soilse, na bróga agus na tráidirí."],
 "Dois corredores, um de cada bordo, continuam a ré da escadaria até a antepara que separava a 1ª da 2ª classe. Uma travessa os liga a ré; outra, no meio, leva dos dois lados aos sanitários. O traçado e as portas de camarote seguem a planta de 1911 da revista The Shipbuilder, com medidas aproximadas. As portas para a 2ª classe aparecem fechadas; acabamento e luzes são reconstrução.": ["Two corridors, one on each side, continue aft of the staircase to the bulkhead between first and second class. A crosswise passage links them at the after end; another, midway, leads from both sides to the lavatories. The layout and the stateroom doors follow the 1911 plan in The Shipbuilder, with approximate measurements. The doors to second class are shown closed; finishes and lights are a reconstruction.","Dos pasillos, uno en cada banda, continúan a popa de la escalera hasta el mamparo que separaba la primera de la segunda clase. Un pasillo transversal los une a popa; otro, a la mitad, lleva por ambos lados a los aseos. El trazado y las puertas de los camarotes siguen el plano de 1911 de la revista The Shipbuilder, con medidas aproximadas. Las puertas hacia la segunda clase aparecen cerradas; acabados y luces son reconstrucción.","Leanann dhá phasáiste, ceann ar gach taobh, taobh thiar den staighre go dtí an bulcaed idir an chéad agus an dara grád. Nascann pasáiste trasna iad ag an deireadh; téann ceann eile, sa lár, ón dá thaobh go dtí na leithris. Leanann an leagan amach agus doirse na gcábán plean 1911 san iris The Shipbuilder, le tomhais neasacha. Taispeántar doirse an dara grád dúnta; is athchruthú iad an maisiú agus na soilse."],
 "Corredores de ré da 1ª classe (convés C)": ["First-class aft corridors (C Deck)","Pasillos de popa de primera clase (cubierta C)","Pasáistí deiridh an chéad ghráid (deic C)"],
 "Corredores de ré da 1ª classe": ["First-class aft corridors","Pasillos de popa de primera clase","Pasáistí deiridh an chéad ghráid"],
 "A barbearia ficava a bombordo, junto da escadaria de ré, numa sala interna, sem vigia. Lugar e tamanho seguem a planta de 1911 da revista The Shipbuilder. As duas cadeiras diante da pia e dos espelhos, os assentos de espera e as lembranças à venda seguem a descrição publicada de uma foto da barbearia do Olympic. A forma das peças, as cores e as luzes são reconstrução. A porta, na parede de ré, dá para o vestíbulo da escadaria, como na planta.": ["The barber shop was on the port side, next to the aft staircase, in an inside room with no porthole. Position and size follow the 1911 plan in The Shipbuilder. The two chairs facing the basin and mirrors, the waiting seats and the souvenirs for sale follow a published description of a photograph of the Olympic's barber shop. The shape of the pieces, the colours and the lights are a reconstruction. The door, in the aft wall, opens to the staircase vestibule, as on the plan.","La barbería estaba a babor, junto a la escalera de popa, en una sala interior sin portillo. La posición y el tamaño siguen el plano de 1911 de la revista The Shipbuilder. Los dos sillones frente al lavabo y los espejos, los asientos de espera y los recuerdos a la venta siguen la descripción publicada de una foto de la barbería del Olympic. La forma de las piezas, los colores y las luces son reconstrucción. La puerta, en la pared de popa, da al vestíbulo de la escalera, como en el plano.","Bhí an siopa bearbóra ar an taobh clé, in aice leis an staighre deiridh, i seomra inmheánach gan sliospholl. Leanann an suíomh agus an méid plean 1911 san iris The Shipbuilder. Leanann an dá chathaoir os comhair an bháisín agus na scáthán, na suíocháin feithimh agus na cuimhneacháin ar díol cur síos foilsithe ar ghrianghraf de shiopa bearbóra an Olympic. Is athchruthú iad cruth na bpíosaí, na dathanna agus na soilse. Osclaíonn an doras, sa bhalla deiridh, isteach i bhforhalla an staighre, mar atá sa phlean."],
 "Barbearia da 1ª classe (convés C)": ["First-class barber shop (C Deck)","Barbería de primera clase (cubierta C)","Siopa bearbóra an chéad ghráid (deic C)"],
 "Saguão de vante da 1ª classe no convés B, entre os conveses A e C. A planta de 1911 da revista The Shipbuilder mostra este vestíbulo em volta da Grande Escadaria, com três elevadores e corredores de camarotes a ré e a vante. A escada, os elevadores e as medidas repetem os da entrada do convés C, de forma aproximada. Os elevadores ficam aqui no mesmo lado dos outros andares do museu; na planta estão atrás da escada. Acabamento e luzes são reconstrução, e nenhuma fonte consultada mostra móveis aqui.": ["Forward first-class lobby on B Deck, between A and C Decks. The 1911 plan in The Shipbuilder shows this entrance around the Grand Staircase, with three lifts and stateroom corridors leading aft and forward. The staircase, lifts and measurements repeat those of the C Deck entrance and are approximate. The lifts are on the same side as on the museum's other decks; on the plan they are behind the staircase. Finishes and lights are a reconstruction, and no source consulted shows furniture here.","Vestíbulo de proa de primera clase en la cubierta B, entre las cubiertas A y C. El plano de 1911 de la revista The Shipbuilder muestra esta entrada alrededor de la Gran Escalera, con tres ascensores y pasillos de camarotes a popa y a proa. La escalera, los ascensores y las medidas repiten los de la entrada de la cubierta C, de forma aproximada. Los ascensores están en el mismo lado que en las demás cubiertas del museo; en el plano están detrás de la escalera. Acabados y luces son reconstrucción, y ninguna fuente consultada muestra muebles aquí.","Forhalla tosaigh an chéad ghráid ar dheic B, idir deiceanna A agus C. Taispeánann plean 1911 san iris The Shipbuilder an bealach isteach seo timpeall ar an Mórstaighre, le trí ardaitheoir agus pasáistí cábán chun deiridh agus chun tosaigh. Is ionann an staighre, na hardaitheoirí agus na tomhais agus iad siúd ar dheic C, go neasach. Tá na hardaitheoirí ar an taobh céanna agus atá siad ar dheiceanna eile an mhúsaeim; ar an bplean tá siad taobh thiar den staighre. Is athchruthú iad an maisiú agus na soilse, agus ní thaispeánann aon fhoinse a ceadaíodh troscán anseo."],
 "Convés B - entrada, corredor e camarotes": ["B Deck - entrance, corridor and staterooms","Cubierta B - entrada, pasillo y camarotes","Deic B - bealach isteach, pasáiste agus cábáin"],
 "Entrada da 1ª classe (convés B)": ["First-class entrance (B Deck)","Entrada de primera clase (cubierta B)","Bealach isteach an chéad ghráid (deic B)"],
 "Corredor reto, de cerca de 65 m, entre a caixa das máquinas e a escadaria de vante, com becos curtos que saem para o costado entre as cabines. A planta de 1911 da revista The Shipbuilder mostra cabines de duas e quatro pessoas a ré da antepara do meio e de uma e três pessoas a vante dela. O traçado e a posição das portas seguem essa planta, com medidas aproximadas; os becos foram alargados um pouco para a visita. Portas, acabamento e luzes são reconstrução. As outras passagens aparecem escuras.": ["A straight corridor, about 65 m long, between the engine casing and the forward staircase, with short alleyways leading to the ship's side between the cabins. The 1911 plan in The Shipbuilder shows cabins for two and four people aft of the middle bulkhead and for one and three people forward of it. The layout and the position of the doors follow that plan, with approximate measurements; the alleyways have been widened slightly for the visit. Doors, finishes and lights are a reconstruction. The other passages are shown dark.","Pasillo recto, de unos 65 m, entre el guardacalor de las máquinas y la escalera de proa, con callejones cortos que salen hacia el costado entre los camarotes. El plano de 1911 de la revista The Shipbuilder muestra camarotes de dos y cuatro personas a popa del mamparo central y de una y tres personas a proa. El trazado y la posición de las puertas siguen ese plano, con medidas aproximadas; los callejones se ensancharon un poco para la visita. Puertas, acabados y luces son reconstrucción. Los demás pasos aparecen oscuros.","Pasáiste díreach, thart ar 65 m ar fad, idir cásáil na n-inneall agus an staighre tosaigh, le cúlbhealaí gearra chuig taobh na loinge idir na cábáin. Taispeánann plean 1911 san iris The Shipbuilder cábáin do bheirt agus do cheathrar taobh thiar den bhulcaed láir, agus do dhuine amháin agus do thriúr chun tosaigh air. Leanann an leagan amach agus suíomh na ndoirse an plean sin, le tomhais neasacha; leathnaíodh na cúlbhealaí beagán don chuairt. Is athchruthú iad na doirse, an maisiú agus na soilse. Tá na pasáistí eile dorcha."],
 "Corredor de boreste do convés E (1ª e 2ª classe)": ["E Deck starboard corridor (first and second class)","Pasillo de estribor de la cubierta E (1.ª y 2.ª clase)","Pasáiste taobh deas dheic E (an chéad agus an dara grád)"],
 "Corredor de boreste do convés E": ["E Deck starboard corridor","Pasillo de estribor de la cubierta E","Pasáiste taobh deas dheic E"],
 "A vante da Grande Escadaria, dois corredores de cerca de 31 m levam aos camarotes de um leito, com três travessas e becos curtos que saem para o costado. Traçado e portas seguem a planta de 1911 da revista The Shipbuilder, com medidas aproximadas. Acabamento e luzes são reconstrução.": ["Forward of the Grand Staircase, two corridors about 31 m long lead to the single staterooms, with three crosswise passages and short alleyways towards the ship's side. The layout and the doors follow the 1911 plan in The Shipbuilder, with approximate measurements. Finishes and lights are a reconstruction.","A proa de la Gran Escalera, dos pasillos de unos 31 m llevan a los camarotes individuales, con tres pasillos transversales y callejones cortos hacia el costado. El trazado y las puertas siguen el plano de 1911 de la revista The Shipbuilder, con medidas aproximadas. Acabados y luces son reconstrucción.","Chun tosaigh ar an Mórstaighre, téann dhá phasáiste thart ar 31 m go dtí na cábáin aonair, le trí phasáiste trasna agus cúlbhealaí gearra i dtreo thaobh na loinge. Leanann an leagan amach agus na doirse plean 1911 san iris The Shipbuilder, le tomhais neasacha. Is athchruthú iad an maisiú agus na soilse."],
 "Dois corredores, um de cada bordo, ligam a escadaria de vante à de ré, com cerca de 61 m. Quatro travessas passam de um lado ao outro. Traçado e posição das portas seguem a planta do convés B da revista The Shipbuilder, de 1911, com medidas aproximadas; os corredores foram alargados um pouco para a visita. Portas, acabamento e luzes são reconstrução.": ["Two corridors, one on each side, link the forward and aft staircases over about 61 m. Four crosswise passages run from side to side. The layout and the position of the doors follow the B Deck plan in The Shipbuilder, 1911, with approximate measurements; the corridors have been widened slightly for the visit. Doors, finishes and lights are a reconstruction.","Dos pasillos, uno en cada banda, unen la escalera de proa con la de popa a lo largo de unos 61 m. Cuatro pasillos transversales pasan de un lado a otro. El trazado y la posición de las puertas siguen el plano de la cubierta B de la revista The Shipbuilder, de 1911, con medidas aproximadas; los pasillos se ensancharon un poco para la visita. Puertas, acabados y luces son reconstrucción.","Nascann dhá phasáiste, ceann ar gach taobh, an staighre tosaigh agus an staighre deiridh, thart ar 61 m ar fad. Téann ceithre phasáiste trasna ó thaobh go taobh. Leanann an leagan amach agus suíomh na ndoirse plean dheic B san iris The Shipbuilder, 1911, le tomhais neasacha; leathnaíodh na pasáistí beagán don chuairt. Is athchruthú iad na doirse, an maisiú agus na soilse."],
 "Corredores de vante da 1ª classe (convés B)": ["First-class forward corridors (B Deck)","Pasillos de proa de primera clase (cubierta B)","Pasáistí tosaigh an chéad ghráid (deic B)"],
 "Corredores da 1ª classe (convés B)": ["First-class corridors (B Deck)","Pasillos de primera clase (cubierta B)","Pasáistí an chéad ghráid (deic B)"],
 "Continuação do corredor de boreste, com cerca de 37 m, da escadaria de vante até a antepara da 3ª classe, com becos curtos que saem para o costado. Traçado e posição das portas seguem a planta de 1911 da revista The Shipbuilder, com medidas aproximadas. Portas, acabamento e luzes são reconstrução.": ["Continuation of the starboard corridor, about 37 m long, from the forward staircase to the third-class bulkhead, with short alleyways leading to the ship's side. The layout and the position of the doors follow the 1911 plan in The Shipbuilder, with approximate measurements. Doors, finishes and lights are a reconstruction.","Continuación del pasillo de estribor, de unos 37 m, desde la escalera de proa hasta el mamparo de tercera clase, con callejones cortos que salen hacia el costado. El trazado y la posición de las puertas siguen el plano de 1911 de la revista The Shipbuilder, con medidas aproximadas. Puertas, acabados y luces son reconstrucción.","Leanúint an phasáiste ar dheasbhord, thart ar 37 m ar fad, ón staighre tosaigh go bulcaed an tríú grád, le cúlbhealaí gearra go taobh na loinge. Leanann an leagan amach agus suíomh na ndoirse plean 1911 san iris The Shipbuilder, le tomhais neasacha. Is athchruthú iad na doirse, an maisiú agus na soilse."],
 "A vante da recepção, dois corredores de cerca de 29 m, um de cada bordo, levavam a camarotes da 1ª classe. Duas travessas os ligam, uma em cada ponta, e becos curtos saem para o costado entre as cabines. Traçado e posição das portas seguem a planta de 1911 da revista The Shipbuilder, com medidas aproximadas. Portas, acabamento e luzes são reconstrução.": ["Forward of the reception room, two corridors about 29 m long, one on each side, led to first-class staterooms. Two crosswise passages link them, one at each end, and short alleyways lead to the ship's side between the cabins. The layout and the position of the doors follow the 1911 plan in The Shipbuilder, with approximate measurements. Doors, finishes and lights are a reconstruction.","A proa de la sala de recepción, dos pasillos de unos 29 m, uno en cada banda, llevaban a camarotes de primera clase. Dos pasillos transversales los unen, uno en cada extremo, y callejones cortos salen hacia el costado entre los camarotes. El trazado y la posición de las puertas siguen el plano de 1911 de la revista The Shipbuilder, con medidas aproximadas. Puertas, acabados y luces son reconstrucción.","Chun tosaigh ar an seomra fáiltithe, bhí dhá phasáiste thart ar 29 m, ceann ar gach taobh, ag dul chuig cábáin an chéad ghráid. Nascann dhá phasáiste trasna iad, ceann ag gach foirceann, agus téann cúlbhealaí gearra go taobh na loinge idir na cábáin. Leanann an leagan amach agus suíomh na ndoirse plean 1911 san iris The Shipbuilder, le tomhais neasacha. Is athchruthú iad na doirse, an maisiú agus na soilse."],
 "Corredores do convés D (vante)": ["D Deck corridors (forward)","Pasillos de la cubierta D (proa)","Pasáistí dheic D (chun tosaigh)"],
 "Corredor de vante do convés E": ["E Deck forward corridor","Pasillo de proa de la cubierta E","Pasáiste tosaigh dheic E"],
 "Corredores de vante da 1ª classe (convés D)": ["First-class forward corridors (D Deck)","Pasillos de proa de primera clase (cubierta D)","Pasáistí tosaigh an chéad ghráid (deic D)"],
 "Aqui comiam as criadas e os criados particulares que viajavam com famílias da 1ª classe. A planta de 1911 chama a sala de \"Maids & Valets Saloon\": interna, sem vigia, a boreste, junto da escadaria de ré. As portas do vestíbulo, da copa e da sala dos operadores da Marconi também vêm da planta. O Titanic Belfast fala em argolas de guardanapo prateadas, gravadas SERVANTS, e em serviço feito por camareiros da White Star; o texto deles põe a entrada junto da Grande Escadaria, mas a planta mostra a escadaria de ré. Não existe foto conhecida: mesas, cadeiras, louça, armário e luzes são reconstrução, e o número de mesas é só um exemplo.": ["The personal maids and valets travelling with first-class families ate here. The 1911 plan calls the room \"Maids & Valets Saloon\": an inside room without portholes, on the starboard side, by the aft staircase. The doors to the vestibule, to the pantry and to the Marconi operators' room also come from the plan. Titanic Belfast mentions silver-plated napkin rings engraved SERVANTS and service by White Star stewards; its text places the entrance by the Grand Staircase, but the plan shows the aft staircase. No photograph is known: tables, chairs, crockery, cupboard and lights are a reconstruction, and the number of tables is only an example.","Aquí comían las doncellas y los ayudas de cámara que viajaban con familias de primera clase. El plano de 1911 llama a la sala \"Maids & Valets Saloon\": interior, sin portillos, a estribor, junto a la escalera de popa. Las puertas del vestíbulo, del office y de la sala de los operadores de Marconi también vienen del plano. Titanic Belfast habla de servilleteros plateados con la palabra SERVANTS grabada y de un servicio a cargo de camareros de la White Star; su texto sitúa la entrada junto a la Gran Escalera, pero el plano muestra la escalera de popa. No se conoce ninguna foto: mesas, sillas, vajilla, armario y luces son reconstrucción, y el número de mesas es solo un ejemplo.","D'itheadh na cailíní aimsire agus na searbhóntaí pearsanta a bhí ag taisteal le teaghlaigh an chéad ghráid anseo. \"Maids & Valets Saloon\" an t-ainm atá ar an seomra i bplean 1911: seomra inmheánach gan sliospholl, ar dheasbhord, in aice leis an staighre deiridh. Is ón bplean freisin a thagann doirse an fhorhalla, an phantraí agus sheomra oibritheoirí Marconi. Luann Titanic Belfast fáinní naipcín airgeadphlátáilte agus SERVANTS greanta orthu, agus freastal ag stíobhaird White Star; cuireann a dtéacs siúd an doras in aice leis an Staighre Mór, ach is é an staighre deiridh atá sa phlean. Níl aon ghrianghraf ar eolas: is athchruthú iad na boird, na cathaoireacha, na gréithe, an cófra agus na soilse, agus níl i líon na mbord ach sampla."],
 "Refeitório das criadas e dos criados": ["Maids' and valets' saloon","Comedor de doncellas y ayudas de cámara","Seomra bia na gcailíní aimsire agus na searbhóntaí"],
 "Refeitório das criadas e dos criados (convés C)": ["Maids' and valets' saloon (C Deck)","Comedor de doncellas y ayudas de cámara (cubierta C)","Seomra bia na gcailíní aimsire agus na searbhóntaí (deic C)"],
 "A planta de 1911 chama esta sala de \"surgery\": o consultório dos médicos, no convés C, a boreste. A porta dá para o patamar da escada que desce ao hospital; os quartos dos dois médicos ficavam perto, no mesmo convés. Mesa de exame, armário de remédios, lavatório, mesa e biombo são reconstrução, sem fotografia conhecida.": ["The 1911 plan calls this room the \"surgery\": the doctors' consulting room, on C Deck, starboard side. Its door opens to the landing of the staircase that goes down to the hospital; the two doctors' cabins were nearby on the same deck. Examination table, medicine cabinet, basin, desk and screen are a reconstruction; no photograph is known.","El plano de 1911 llama a esta sala \"surgery\": la consulta de los médicos, en la cubierta C, a estribor. La puerta da al rellano de la escalera que baja al hospital; los camarotes de los dos médicos estaban cerca, en la misma cubierta. Mesa de examen, armario de medicinas, lavabo, mesa y biombo son reconstrucción, sin fotografía conocida.","\"Surgery\" an t-ainm atá ar an seomra seo i bplean 1911: seomra comhairle na ndochtúirí, ar dheic C, ar dheasbhord. Osclaíonn an doras ar léibheann an staighre a théann síos go dtí an t-ospidéal; bhí cábáin an dá dhochtúir in aice láimhe ar an deic chéanna. Is athchruthú iad an bord scrúdaithe, cófra na gcógas, an doirteal, an deasc agus an scáthlán; níl aon ghrianghraf ar eolas."],
 "Dois quartos com o nome \"infectious hospital\" na planta de 1911, separados dos quartos comuns por uma antecâmara com porta própria. Ficavam encostados à antepara da 2ª classe, com vigias para o mar. Fontes secundárias falam em seis leitos; a divisão em três por quarto é dedução do museu. Leitos, beliches, lavatórios e luzes são reconstrução.": ["Two rooms labelled \"infectious hospital\" on the 1911 plan, separated from the ordinary rooms by a lobby with its own door. They stood against the second-class bulkhead, with portholes to the sea. Secondary sources speak of six beds; the split of three per room is the museum's deduction. Beds, bunks, basins and lights are a reconstruction.","Dos cuartos con el nombre \"infectious hospital\" en el plano de 1911, separados de los cuartos comunes por una antecámara con puerta propia. Estaban junto al mamparo de segunda clase, con portillos al mar. Fuentes secundarias hablan de seis camas; el reparto de tres por cuarto es una deducción del museo. Camas, literas, lavabos y luces son reconstrucción.","Dhá sheomra a bhfuil \"infectious hospital\" scríofa orthu i bplean 1911, scartha ó na gnáthsheomraí ag forsheomra lena dhoras féin. Bhí siad in aice le bulcaed an dara grád, le sliospholl i dtreo na farraige. Luann foinsí tánaisteacha sé leaba; is tátal an mhúsaeim é trí leaba sa seomra. Is athchruthú iad na leapacha, na buncanna, na doirtil agus na soilse."],
 "Cirurgia": ["Surgery","Consulta médica","Seomra lia"],
 "Atendente do hospital": ["Hospital attendant","Asistente del hospital","Freastalaí an ospidéil"],
 "Hospital (convés D, boreste, quarto de vante)": ["Hospital (D Deck, starboard, forward room)","Hospital (cubierta D, estribor, cuarto de proa)","Ospidéal (deic D, deasbhord, seomra tosaigh)"],
 "Hospital (convés D, boreste, quarto de ré)": ["Hospital (D Deck, starboard, aft room)","Hospital (cubierta D, estribor, cuarto de popa)","Ospidéal (deic D, deasbhord, seomra deiridh)"],
 "Hospital (convés D, boreste, quarto do costado)": ["Hospital (D Deck, starboard, room by the ship's side)","Hospital (cubierta D, estribor, cuarto del costado)","Ospidéal (deic D, deasbhord, seomra ar thaobh na loinge)"],
 "Cirurgia (convés C, boreste)": ["Surgery (C Deck, starboard)","Consulta médica (cubierta C, estribor)","Seomra lia (deic C, deasbhord)"],
 "Hospital de isolamento (convés D, boreste)": ["Isolation hospital (D Deck, starboard)","Hospital de aislamiento (cubierta D, estribor)","Ospidéal leithlise (deic D, deasbhord)"],
 "Quarto do atendente do hospital (convés D)": ["Hospital attendant's room (D Deck)","Cuarto del asistente del hospital (cubierta D)","Seomra fhreastalaí an ospidéil (deic D)"],
 "Cirurgia do hospital (convés C)": ["Hospital surgery (C Deck)","Consulta médica del hospital (cubierta C)","Seomra lia an ospidéil (deic C)"],
 "Hospital de isolamento": ["Isolation hospital","Hospital de aislamiento","Ospidéal leithlise"],
 "Pequena sala junto ao costado, para onde o guincho da sala de caldeiras nº 3 erguia a cinza em sacos de lona quando o navio estava no porto. A planta de 1911 da revista The Shipbuilder mostra quatro salas com o nome \"ash place\" no convés E, duas em cada bordo; nesta, a de bombordo perto da escada larga da 3ª classe, aparecem a escada que desce ao convés F, a porta no costado e um círculo que o museu lê como a boca do poço. A planta não mostra porta para o corredor, por isso a visita é pelo menu. No mar, a cinza saía por outro sistema, os ejetores das salas de caldeiras. Poço, roldana, sacos, pás e luzes são reconstrução aproximada; nenhuma foto é conhecida.": ["A small room against the ship's side, to which the hoist of boiler room No. 3 raised the ashes in canvas bags while the ship was in port. The 1911 plan in The Shipbuilder shows four rooms labelled \"ash place\" on E Deck, two on each side; in this one, on the port side near the wide third-class staircase, it shows the stairs down to F Deck, the door in the ship's side and a circle that the museum reads as the mouth of the shaft. The plan shows no door to the corridor, so the visit is through the menu. At sea the ashes left by another system, the ejectors in the boiler rooms. Shaft, pulley, bags, shovels and lights are an approximate reconstruction; no photograph is known.","Pequeña sala junto al costado, a la que el montacargas de la sala de calderas n.º 3 subía la ceniza en sacos de lona cuando el barco estaba en puerto. El plano de 1911 de la revista The Shipbuilder muestra cuatro salas con el nombre \"ash place\" en la cubierta E, dos en cada banda; en esta, la de babor junto a la escalera ancha de tercera clase, aparecen la escalera que baja a la cubierta F, la puerta en el costado y un círculo que el museo interpreta como la boca del pozo. El plano no muestra puerta al pasillo, por eso la visita es por el menú. En el mar la ceniza salía por otro sistema, los eyectores de las salas de calderas. Pozo, polea, sacos, palas y luces son una reconstrucción aproximada; no se conoce ninguna foto.","Seomra beag le taobh na loinge, áit ar ardaigh crann tochrais sheomra na gcoirí uimh. 3 an luaith i málaí canbháis nuair a bhí an long sa chalafort. Taispeánann plean 1911 san iris The Shipbuilder ceithre sheomra leis an ainm \"ash place\" ar dheic E, dhá cheann ar gach taobh; sa cheann seo, ar chlébhord in aice le staighre leathan an tríú grád, feictear an staighre síos go deic F, an doras i dtaobh na loinge agus ciorcal a léann an músaem mar bhéal an tseafta. Ní thaispeánann an plean doras chuig an dorchla, mar sin is tríd an roghchlár a thugtar cuairt. Ar muir, chuaigh an luaith amach trí chóras eile, na heisteilgeoirí sna seomraí coirí. Is athchruthú garbh iad an seafta, an ulóg, na málaí, na sluaistí agus na soilse; níl aon ghrianghraf ar eolas."],
 "Depósito de cinza": ["Ash place","Depósito de cenizas","Áit na luaithe"],
 "Depósito de cinza (convés E, bombordo)": ["Ash place (E Deck, port side)","Depósito de cenizas (cubierta E, babor)","Áit na luaithe (deic E, clébhord)"],
 "Mercearias": ["Groceries","Comestibles","Earraí grósaera"],
 "Mercearias (órlope, ré)": ["Groceries (orlop, aft)","Comestibles (sollado, popa)","Earraí grósaera (orlop, chun deiridh)"],
 "Vinhos e destilados": ["Wine and spirits","Vinos y licores","Fíon agus biotáillí"],
 "Vinhos e destilados (órlope, ré)": ["Wine and spirits (orlop, aft)","Vinos y licores (sollado, popa)","Fíon agus biotáillí (orlop, chun deiridh)"],
 "Depósito de provisões (convés G e órlope)": ["Provision store (G Deck and orlop)","Depósito de provisiones (cubierta G y sollado)","Stór soláthairtí (deic G agus orlop)"],
 "Na planta de 1911, \"groceries\": o depósito de secos do navio, no órlope, com porta para a passagem das provisões. Nome, lugar, porta e tamanho aproximado são documentados. Estantes, latas, potes, sacos e barricas são reconstrução, sem marcas nem rótulos.": ["On the 1911 plan, \"groceries\": the ship's dry store, on the orlop, with a door to the provisions passage. Name, place, door and approximate size are documented. Shelves, tins, jars, sacks and casks are a reconstruction, without brands or labels.","En el plano de 1911, \"groceries\": el almacén de comestibles secos del barco, en el sollado, con puerta al pasillo de las provisiones. Nombre, lugar, puerta y tamaño aproximado están documentados. Estantes, latas, tarros, sacos y barriles son reconstrucción, sin marcas ni etiquetas.","I bplean 1911, \"groceries\": stór tirim na loinge, ar an orlop, le doras chuig pasáiste na soláthairtí. Tá an t-ainm, an áit, an doras agus an méid measta doiciméadaithe. Is athchruthú iad na seilfeanna, na cannaí, na prócaí, na saic agus na bairillí, gan brandaí ná lipéid."],
 "A planta do órlope chama esta sala de \"wine and spirits\": vinhos e destilados, a bombordo, ao pé da escada das provisões, com o champanhe numa sala vizinha. Só o nome, o lugar, a porta e o tamanho aproximado são documentados. Estantes, garrafas, barris e caixas são reconstrução; os rótulos ficam em branco porque nenhuma marca foi confirmada para esta sala.": ["The orlop plan calls this room \"wine and spirits\": on the port side, at the foot of the provisions staircase, with the champagne in a neighbouring room. Only the name, place, door and approximate size are documented. Racks, bottles, casks and cases are a reconstruction; the labels are left blank because no brand has been confirmed for this room.","El plano del sollado llama a esta sala \"wine and spirits\": vinos y licores, a babor, al pie de la escalera de las provisiones, con el champán en una sala vecina. Solo el nombre, el lugar, la puerta y el tamaño aproximado están documentados. Estantes, botellas, barriles y cajas son reconstrucción; las etiquetas quedan en blanco porque ninguna marca se ha confirmado para esta sala.","\"Wine and spirits\" an t-ainm atá ar an seomra seo i bplean an orlop: ar chlébhord, ag bun staighre na soláthairtí, agus an seaimpéin i seomra in aice láimhe. Níl ach an t-ainm, an áit, an doras agus an méid measta doiciméadaithe. Is athchruthú iad na racaí, na buidéil, na bairillí agus na cásaí; fágadh na lipéid bán mar nár deimhníodh aon bhranda don seomra seo."],
 "Passagens que serviam as provisões, a ré da turbina, com as portas nos pontos da planta de 1911. No convés G: frutas, leite e manteiga, ovos, gelo e sorvete a bombordo; bacon e queijo, frutas e flores dos passageiros e verduras junto ao eixo; ovos, batatas, bacon, carnes e aves na passagem de boreste. A escada desce ao órlope, onde ficavam mercearias, frutas secas, champanhe, vinhos, águas minerais e vasilhames vazios. O depósito do órlope termina na linha de centro porque a planta só desenha a metade de bombordo. Alturas, isolamento, mercadorias e luzes são reconstrução.": ["Passages serving the provision stores aft of the turbine, with the doors where the 1911 plan shows them. On G Deck: fruit, milk and butter, eggs, ice and ice cream on the port side; bacon and cheese, passengers' fruit and flowers, and vegetables by the centre line; eggs, potatoes, bacon, meat and poultry along the starboard passage. The staircase goes down to the orlop, which held groceries, dried fruit, champagne, wines, mineral waters and empties. The orlop store ends at the centre line because the plan draws only the port half. Heights, insulation, goods and lights are a reconstruction.","Pasillos que servían a las provisiones, a popa de la turbina, con las puertas en los puntos del plano de 1911. En la cubierta G: frutas, leche y mantequilla, huevos, hielo y helado a babor; tocino y queso, frutas y flores de los pasajeros y verduras junto al eje; huevos, patatas, tocino, carnes y aves en el pasillo de estribor. La escalera baja al sollado, donde estaban los comestibles, frutas secas, champán, vinos, aguas minerales y envases vacíos. El depósito del sollado termina en la línea central porque el plano solo dibuja la mitad de babor. Alturas, aislamiento, mercancías y luces son reconstrucción.","Pasáistí a d'fhreastail ar na stórais soláthairtí taobh thiar den tuirbín, leis na doirse mar atá siad i bplean 1911. Ar dheic G: torthaí, bainne agus im, uibheacha, oighear agus uachtar reoite ar chlébhord; bagún agus cáis, torthaí agus bláthanna na bpaisinéirí, agus glasraí cois an lárlíne; uibheacha, prátaí, bagún, feoil agus éanlaith sa phasáiste deasbhoird. Téann an staighre síos go dtí an orlop, áit a raibh earraí grósaera, torthaí triomaithe, seaimpéin, fíonta, uiscí mianraí agus buidéil fholmha. Críochnaíonn stór an orlop ag an lárlíne mar nach dtarraingíonn an plean ach an leath clébhoird. Is athchruthú iad na hairdí, an t-insliú, na hearraí agus na soilse."],
 "Escada dos camareiros": ["Stewards' stairway","Escalera de los camareros","Staighre na maor"],
 "Escada dos camareiros (conveses A a E)": ["Stewards' stairway (A to E Decks)","Escalera de los camareros (cubiertas A a E)","Staighre na maor (deiceanna A go E)"],
 "Hospital": ["Hospital","Hospital","Ospidéal"],
 "Hospital (convés D, boreste)": ["Hospital (D Deck, starboard)","Hospital (cubierta D, estribor)","Ospidéal (deic D, deasbhord)"],
 "Entre o salão da 1ª classe e a cozinha, de costado a costado, em volta das caixas das máquinas e das caldeiras. Dali os camareiros levavam os pratos à mesa e desciam pela própria escada até a Scotland Road. O traçado, as portas legíveis e a escada seguem a planta de 1911 da revista The Shipbuilder, com medidas aproximadas. Balcões, aparadores térmicos e louça são reconstrução.": ["Between the first-class saloon and the galley, from side to side of the ship, around the engine and boiler casings. From here the stewards carried the dishes to the tables and went down their own staircase to Scotland Road. The layout, the legible doors and the staircase follow the 1911 plan in The Shipbuilder, with approximate measurements. Counters, hot presses and tableware are a reconstruction.","Entre el salón de primera clase y la cocina, de costado a costado, alrededor de los guardacalores de máquinas y calderas. Desde aquí los camareros llevaban los platos a la mesa y bajaban por su propia escalera a Scotland Road. El trazado, las puertas legibles y la escalera siguen el plano de 1911 de la revista The Shipbuilder, con medidas aproximadas. Mostradores, calientaplatos y vajilla son reconstrucción.","Idir seomra bia an chéad ghráid agus an chistin, ó thaobh go taobh na loinge, timpeall ar chásálacha na n-inneall agus na gcoirí. Is as seo a thugadh na freastalaithe na miasa chun boird agus a théidís síos a staighre féin go Scotland Road. Leanann an leagan amach, na doirse inléite agus an staighre plean 1911 san iris The Shipbuilder, le tomhais neasacha. Is athchruthú iad na cuntair, na téitheoirí plátaí agus na soithí."],
 "Entre a cozinha e o salão da 2ª classe. O relatório britânico de 1912 a cita ali, e a planta de 1911 da revista The Shipbuilder mostra a porta para a passagem de bombordo. O tamanho foi reduzido; medidas e mobiliário são reconstrução.": ["Between the galley and the second-class dining saloon. The 1912 British report places it there, and the 1911 plan in The Shipbuilder shows its door to the port passage. The size has been reduced; measurements and furniture are a reconstruction.","Entre la cocina y el comedor de segunda clase. El informe británico de 1912 la sitúa allí, y el plano de 1911 de la revista The Shipbuilder muestra la puerta al pasillo de babor. El tamaño se redujo; medidas y mobiliario son reconstrucción.","Idir an chistin agus seomra bia an dara grád. Cuireann tuarascáil na Breataine 1912 ansin í, agus taispeánann plean 1911 san iris The Shipbuilder an doras chuig an bpasáiste ar an mbord clé. Laghdaíodh an méid; is athchruthú iad na tomhais agus an troscán."],
 "Série de quartos a boreste da escotilha da turbina, para doentes e atendentes, segundo o relatório britânico de 1912. A planta de 1911 da revista The Shipbuilder mostra quatro quartos comuns, o do atendente e dois de isolamento, com antecâmara própria, todos em torno de um corredor só deles; uma escada sobe à cirurgia, no convés C. Fontes secundárias falam em doze leitos comuns e seis de isolamento: três por quarto fecham essa conta, mas a divisão é dedução do museu. Leitos, beliches, armários e lavatórios são reconstrução. Era o hospital civil do Titanic; a enfermaria militar do Britannic, muito maior, é outra história.": ["A series of rooms on the starboard side of the turbine hatch, for patients and attendants, according to the 1912 British report. The 1911 plan in The Shipbuilder shows four ordinary rooms, the attendant's room and two isolation rooms with their own lobby, all around a corridor of their own; a staircase climbs to the surgery on C Deck. Secondary sources speak of twelve ordinary beds and six for isolation: three per room match those totals, but the division is the museum's deduction. Beds, bunks, cabinets and basins are a reconstruction. This was the Titanic's civil hospital; the Britannic's much larger military ward is another story.","Serie de cuartos a estribor de la escotilla de la turbina, para enfermos y asistentes, según el informe británico de 1912. El plano de 1911 de la revista The Shipbuilder muestra cuatro cuartos comunes, el del asistente y dos de aislamiento con antecámara propia, todos en torno a un pasillo exclusivo; una escalera sube a la consulta médica, en la cubierta C. Fuentes secundarias hablan de doce camas comunes y seis de aislamiento: tres por cuarto completan esa cuenta, pero el reparto es una deducción del museo. Camas, literas, armarios y lavabos son reconstrucción. Era el hospital civil del Titanic; la sala militar del Britannic, mucho mayor, es otra historia.","Sraith seomraí ar dheasbhord haiste an tuirbín, d'othair agus do lucht freastail, de réir thuarascáil na Breataine 1912. Taispeánann plean 1911 san iris The Shipbuilder ceithre ghnáthsheomra, seomra an fhreastalaí agus dhá sheomra leithlise lena bhforsheomra féin, iad uile thart ar dhorchla dá gcuid féin; téann staighre suas go dtí an seomra lia ar dheic C. Luann foinsí tánaisteacha dhá ghnáthleaba dhéag agus sé leaba leithlise: réitíonn trí leaba sa seomra leis an líon sin, ach is tátal an mhúsaeim é an roinnt. Is athchruthú iad na leapacha, na buncanna, na cófraí agus na doirtil. Ba é seo ospidéal sibhialta an Titanic; scéal eile is ea barda míleata an Britannic, a bhí i bhfad níos mó."],
 "Passagens de serviço a ré da cozinha": ["Service passages abaft the galley","Pasillos de servicio a popa de la cocina","Pasáistí seirbhíse taobh thiar den chistin"],
 "Passagem de serviço (convés D)": ["Service passage (D Deck)","Pasillo de servicio (cubierta D)","Pasáiste seirbhíse (deic D)"],
 "Açougue": ["Butcher's shop","Carnicería","Siopa an bhúistéara"],
 "Açougue (convés D)": ["Butcher's shop (D Deck)","Carnicería (cubierta D)","Siopa an bhúistéara (deic D)"],
 "Padaria": ["Bakery","Panadería","Bácús"],
 "Padaria (convés D)": ["Bakery (D Deck)","Panadería (cubierta D)","Bácús (deic D)"],
 "Padaria da 1ª e da 2ª classes": ["First- and second-class bakery","Panadería de primera y segunda clase","Bácús an chéad agus an dara grád"],
 "Duas passagens ligavam a cozinha ao salão da 2ª classe, uma em cada bordo, unidas a ré. A de bombordo servia a padaria, o açougue e a copa; a boreste ficavam a passagem estreita e o corredor do hospital. O traçado e as portas legíveis seguem a planta de 1911 da revista The Shipbuilder, com medidas aproximadas. Canos, luzes e acabamento são reconstrução.": ["Two passages joined the galley to the second-class dining saloon, one on each side, connected at the after end. The port one served the bakery, the butcher's shop and the pantry; on the starboard side were the narrow passage and the hospital corridor. The layout and the legible doors follow the 1911 plan in The Shipbuilder, with approximate measurements. Pipes, lights and finishes are a reconstruction.","Dos pasillos unían la cocina con el comedor de segunda clase, uno en cada banda, conectados a popa. El de babor servía la panadería, la carnicería y la antecocina; a estribor quedaban el pasillo estrecho y el corredor del hospital. El trazado y las puertas legibles siguen el plano de 1911 de la revista The Shipbuilder, con medidas aproximadas. Tuberías, luces y acabados son reconstrucción.","Cheangail dhá phasáiste an chistin le seomra bia an dara grád, ceann ar gach taobh, agus iad ceangailte ag an deireadh. D'fhreastail an ceann ar an mbord clé ar an mbácús, ar shiopa an bhúistéara agus ar an bpantrach; ar an deasbhord bhí an pasáiste caol agus dorchla an ospidéil. Leanann an leagan amach agus na doirse inléite plean 1911 san iris The Shipbuilder, le tomhais neasacha. Is athchruthú iad na píopaí, na soilse agus an bailchríoch."],
 "Sala a bombordo, junto do costado, onde a carne era cortada para a cozinha da 1ª e da 2ª classes. O lugar, o tamanho aproximado e a porta vêm da planta de 1911 da revista The Shipbuilder. Bancada, cepo, ganchos e carnes são reconstrução.": ["A room on the port side, against the hull, where meat was cut for the first- and second-class galley. Its place, approximate size and door come from the 1911 plan in The Shipbuilder. Bench, block, hooks and meat are a reconstruction.","Sala a babor, junto al casco, donde se cortaba la carne para la cocina de primera y segunda clase. El lugar, el tamaño aproximado y la puerta vienen del plano de 1911 de la revista The Shipbuilder. Banco, tajo, ganchos y carnes son reconstrucción.","Seomra ar an mbord clé, in aice leis an gcabhail, áit a ngearrtaí feoil do chistin an chéad agus an dara grád. Is ó phlean 1911 san iris The Shipbuilder a thagann an áit, an méid neasach agus an doras. Is athchruthú iad an binse, an bloc, na crúcaí agus an fheoil."],
 "Padaria da 1ª e da 2ª classes, a bombordo, ao lado do açougue. O lugar, o tamanho aproximado, a porta e a divisória interna vêm da planta de 1911 da revista The Shipbuilder. Fornos, masseira, bancada e pães são reconstrução.": ["First- and second-class bakery, on the port side, next to the butcher's shop. Its place, approximate size, door and inner partition come from the 1911 plan in The Shipbuilder. Ovens, dough trough, bench and bread are a reconstruction.","Panadería de primera y segunda clase, a babor, junto a la carnicería. El lugar, el tamaño aproximado, la puerta y el tabique interior vienen del plano de 1911 de la revista The Shipbuilder. Hornos, artesa, banco y panes son reconstrucción.","Bácús an chéad agus an dara grád, ar an mbord clé, in aice le siopa an bhúistéara. Is ó phlean 1911 san iris The Shipbuilder a thagann an áit, an méid neasach, an doras agus an laindéal istigh. Is athchruthú iad na hoighinn, an umar taois, an binse agus an t-arán."],
 "Ficava entre a casa das máquinas alternativas e a terceira chaminé e ligava o convés dos Botes ao convés E. Era de serviço, mas o relatório britânico de 1912 diz que passageiros da 1ª classe dos conveses B e C podiam subir por ela até os botes. No museu ela vai da Scotland Road ao convés A, com saída em cada convés, conforme as plantas de 1911. No convés A ela sai dentro da copa do lounge. Dali aos Botes, o museu segue a leitura das plantas: porta para o passeio e escada coberta ao lado da terceira chaminé. Desenho, medidas e portas são reconstrução.": ["It stood between the reciprocating engine casing and the third funnel and linked the Boat Deck to E Deck. It was a service stair, but the 1912 British report says first-class passengers on B and C Decks could climb it to reach the boats. In the museum it runs from Scotland Road to A Deck, with an exit on each deck, following the 1911 plans. On A Deck it opens inside the lounge pantry. From there to the Boat Deck, the museum follows its reading of the plans: a door to the promenade and a covered stair beside the third funnel. Design, measurements and doors are a reconstruction.","Estaba entre la caja de las máquinas alternativas y la tercera chimenea y unía la cubierta de botes con la cubierta E. Era de servicio, pero el informe británico de 1912 dice que los pasajeros de 1.ª clase de las cubiertas B y C podían subir por ella hasta los botes. En el museo va de Scotland Road a la cubierta A, con salida en cada cubierta, según los planos de 1911. En la cubierta A sale dentro del office del salón. De ahí a la cubierta de botes, el museo sigue su lectura de los planos: una puerta al paseo y una escalera cubierta junto a la tercera chimenea. Diseño, medidas y puertas son reconstrucción.","Bhí sé idir chásáil na n-inneall frithingeach agus an tríú simléar, agus cheangail sé Deic na mBád le deic E. Staighre seirbhíse a bhí ann, ach deir tuarascáil na Breataine ó 1912 go bhféadfadh paisinéirí den chéad ghrád ar dheiceanna B agus C dul suas air chuig na báid. Sa mhúsaem téann sé ó Scotland Road go deic A, le bealach amach ar gach deic, de réir phleananna 1911. Ar dheic A osclaíonn sé laistigh de phantrach an tolglainne. As sin go Deic na mBád, leanann an músaem a léamh féin ar na pleananna: doras chuig an promanád agus staighre clúdaithe in aice leis an tríú simléar. Is athchruthú iad an dearadh, na tomhais agus na doirse."],
 "Copa da 3ª classe": ["Third-class pantry","Antecocina de 3.ª clase","Pantrach an tríú grád"],
 "Copa da 3ª classe (convés F)": ["Third-class pantry (F Deck)","Antecocina de 3.ª clase (cubierta F)","Pantrach an tríú grád (deic F)"],
 "Cozinha da 3ª classe": ["Third-class galley","Cocina de 3.ª clase","Cistin an tríú grád"],
 "Cozinha da 3ª classe (convés F)": ["Third-class galley (F Deck)","Cocina de 3.ª clase (cubierta F)","Cistin an tríú grád (deic F)"],
 "Padaria da 3ª classe": ["Third-class bakery","Panadería de 3.ª clase","Bácús an tríú grád"],
 "Padaria da 3ª classe (convés F)": ["Third-class bakery (F Deck)","Panadería de 3.ª clase (cubierta F)","Bácús an tríú grád (deic F)"],
 "Logo a ré do segundo salão. Dali saíam o chá, o pão e os pratos para as mesas compridas. A posição vem do relatório britânico de 1912, que também dá duas portas estanques a esta antepara; o museu mostra uma. Medidas e mobiliário são reconstrução.": ["Just aft of the second saloon. Tea, bread and dishes went from here to the long tables. The position comes from the 1912 British report, which also gives two watertight doors to this bulkhead; the museum shows one. Sizes and furniture are a reconstruction.","Justo a popa del segundo comedor. De aquí salían el té, el pan y los platos para las mesas largas. La posición procede del informe británico de 1912, que también da dos puertas estancas a este mamparo; el museo muestra una. Las medidas y el mobiliario son una reconstrucción.","Díreach taobh thiar den dara seomra bia. As seo a théadh an tae, an t-arán agus na miasa chuig na boird fhada. Tagann an suíomh ó thuarascáil na Breataine ó 1912, a thugann dhá dhoras uiscedhíonacha don bhalla seo freisin; taispeánann an músaem ceann amháin. Is athchruthú iad na toisí agus an troscán."],
 "Cozinha própria da 3ª classe, separada da cozinha do convés D. Com as copas e o alojamento dos camareiros, enchia o compartimento a ré do salão, segundo o relatório britânico de 1912. A antepara de ré não tinha porta neste convés. A divisão interna, o fogão, os caldeirões e os alimentos são reconstrução.": ["Third class had its own galley, separate from the one on D Deck. With the pantries and the stewards' quarters it filled the compartment aft of the saloon, according to the 1912 British report. The after bulkhead had no door on this deck. The internal layout, the range, the boilers and the food are a reconstruction.","Cocina propia de la 3.ª clase, separada de la cocina de la cubierta D. Con las antecocinas y el alojamiento de los camareros, llenaba el compartimento a popa del comedor, según el informe británico de 1912. El mamparo de popa no tenía puerta en esta cubierta. La división interna, el fogón, las marmitas y los alimentos son una reconstrucción.","Bhí a chistin féin ag an tríú grád, scartha ó chistin dheic D. In éineacht leis na pantraigh agus lóistín na maor, líon sí an t-urrann taobh thiar den seomra bia, de réir thuarascáil na Breataine ó 1912. Ní raibh doras ar bith sa bhalla deiridh ar an deic seo. Is athchruthú iad an leagan amach, an sorn, na coirí agus an bia."],
 "Thomas Andrews cita esta padaria nas notas da viagem inaugural do Olympic, navio irmão, em 1911: pediu mais uma masseira no lugar do aparador. Nenhuma fonte consultada mostra a porta nem o lado exato, por isso a visita é pelo menu. Forno, medidas e móveis são reconstrução.": ["Thomas Andrews mentions this bakery in his notes from the 1911 maiden voyage of the Olympic, the sister ship: he asked for an additional trough in place of the dresser. No source consulted shows the door or the exact side, so visit it from the menu. Oven, sizes and furniture are a reconstruction.","Thomas Andrews cita esta panadería en las notas del viaje inaugural del Olympic, buque gemelo, en 1911: pidió una artesa más en lugar del aparador. Ninguna fuente consultada muestra la puerta ni el lado exacto, por eso se visita desde el menú. El horno, las medidas y los muebles son una reconstrucción.","Luann Thomas Andrews an bácús seo ina nótaí ó chéad turas an Olympic, an deirfiúrlong, in 1911: d’iarr sé umar fuinte breise in áit an drisiúir. Ní thaispeánann aon fhoinse a ceadaíodh an doras ná an taobh cruinn, mar sin tugtar cuairt air ón roghchlár. Is athchruthú iad an t-oigheann, na toisí agus an troscán."],
 "Recepção do restaurante": ["Restaurant reception room","Sala de recepción del restaurante","Seomra fáiltithe na bialainne"],
 "Copa do restaurante": ["Restaurant pantry","Antecocina del restaurante","Pantrach na bialainne"],
 "Copa do restaurante (convés B)": ["Restaurant pantry (B Deck)","Antecocina del restaurante (cubierta B)","Pantrach na bialainne (deic B)"],
 "Cozinha do restaurante": ["Restaurant galley","Cocina del restaurante","Cistin na bialainne"],
 "Cozinha do restaurante (convés B)": ["Restaurant galley (B Deck)","Cocina del restaurante (cubierta B)","Cistin na bialainne (deic B)"],
 "Patamar da escadaria de ré no convés B, onde os passageiros se encontravam antes de jantar. O desenho original da sala, de março de 1912, mostra o estilo Luís XVI: poltronas e sofá de palhinha, tapete sobre piso claro, forro em caixotões, plafons de cristal e colunas junto à escada. As cores e o número de peças são reconstrução.": ["The B Deck landing of the after staircase, where passengers met before dinner. The original drawing of the room, from March 1912, shows the Louis XVI style: cane armchairs and settee, a rug over a light floor, a coffered ceiling, crystal ceiling lights and columns beside the stairs. The colours and the number of pieces are a reconstruction.","Rellano de la escalera de popa en la cubierta B, donde los pasajeros se reunían antes de cenar. El dibujo original de la sala, de marzo de 1912, muestra el estilo Luis XVI: butacas y sofá de rejilla, alfombra sobre suelo claro, techo artesonado, plafones de cristal y columnas junto a la escalera. Los colores y el número de piezas son una reconstrucción.","Ceann an staighre dheiridh ar dheic B, áit a mbuaileadh na paisinéirí le chéile roimh dhinnéar. Léiríonn bunlíníocht an tseomra, ó Mhárta 1912, stíl Louis XVI: cathaoireacha uilleacha agus tolg cána, ruga ar urlár geal, síleáil phainéalach, soilse criostail agus colúin in aice an staighre. Is athchruthú iad na dathanna agus líon na bpíosaí."],
 "O restaurante tinha copa e cozinha próprias, segundo o relatório britânico de 1912. Uma fonte secundária coloca a cozinha logo a vante do salão. O lado, a porta, as medidas e o mobiliário são reconstrução.": ["The restaurant had its own pantry and galley, according to the 1912 British report. A secondary source places the galley just forward of the dining room. The side, the door, the sizes and the furniture are a reconstruction.","El restaurante tenía antecocina y cocina propias, según el informe británico de 1912. Una fuente secundaria sitúa la cocina justo a proa del comedor. El lado, la puerta, las medidas y el mobiliario son una reconstrucción.","Bhí a pantrach agus a cistin féin ag an mbialann, de réir thuarascáil na Breataine ó 1912. Cuireann foinse thánaisteach an chistin díreach chun tosaigh ar an seomra bia. Is athchruthú iad an taobh, an doras, na toisí agus an troscán."],
 "Cozinha só do restaurante à la carte, dirigido por Luigi Gatti. A existência vem do relatório britânico de 1912; nenhuma fonte consultada mostra a planta. O fogão, a grelha, a confeitaria e os alimentos são reconstrução.": ["A galley used only by the à la carte restaurant, run by Luigi Gatti. Its existence comes from the 1912 British report; no source consulted shows the plan. The range, the grill, the pastry area and the food are a reconstruction.","Cocina exclusiva del restaurante à la carte, dirigido por Luigi Gatti. Su existencia procede del informe británico de 1912; ninguna fuente consultada muestra el plano. El fogón, la parrilla, la repostería y los alimentos son una reconstrucción.","Cistin don bhialann à la carte amháin, faoi stiúir Luigi Gatti. Is ó thuarascáil na Breataine ó 1912 a thagann a fianaise; ní thaispeánann aon fhoinse a ceadaíodh an plean. Is athchruthú iad an sorn, an ghríoscán, an limistéar taosráin agus an bia."],
 "Entrada da 1ª classe (convés C)": ["First-class entrance (C Deck)","Entrada de primera clase (cubierta C)","Bealach isteach an chéad ghráid (deic C)"],
 "Entrada da 1ª classe e comissário (convés C)": ["First-class entrance and purser (C Deck)","Entrada de primera clase y sobrecargo (cubierta C)","Bealach isteach an chéad ghráid agus an sparánaí (deic C)"],
 "Escritório do comissário e informações": ["Purser's office and enquiry office","Oficina del sobrecargo e información","Oifig an sparánaí agus oifig fiosrúcháin"],
 "Camarotes de vante do convés A": ["Forward staterooms on A Deck","Camarotes de proa de la cubierta A","Cábáin tosaigh dheic A"],
 "Camarotes de vante da 1ª classe (convés A)": ["Forward first-class staterooms (A Deck)","Camarotes de proa de primera clase (cubierta A)","Cábáin tosaigh an chéad ghráid (deic A)"],
 "Camarotes do convés A": ["A Deck staterooms","Camarotes de la cubierta A","Cábáin dheic A"],
 "Camarote de um leito": ["Single-berth stateroom","Camarote de una litera","Cábán aon leapa"],
 "Camarote de três leitos": ["Three-berth stateroom","Camarote de tres literas","Cábán trí leaba"],
 "Camarote de um leito da 1ª classe": ["First-class single-berth stateroom","Camarote de una litera de primera clase","Cábán aon leapa den chéad ghrád"],
 "Camarote de três leitos da 1ª classe": ["First-class three-berth stateroom","Camarote de tres literas de primera clase","Cábán trí leaba den chéad ghrád"],
 "Os 34 camarotes que o relatório britânico de 1912 cita na ponta de vante do convés A. A planta publicada em 1911 na revista The Shipbuilder mostra 30 de um leito e 4 de três leitos, em dois corredores ligados por travessas, com os banhos e a caixa das caldeiras no meio. Corredores e portas seguem essa planta, com medidas aproximadas. Dois camarotes, a boreste, podem ser visitados. Decoração, luzes e móveis são reconstrução.": ["The 34 staterooms that the 1912 British report places at the forward end of A Deck. The plan published in 1911 in The Shipbuilder shows 30 single-berth and 4 three-berth rooms on two corridors joined by cross passages, with the baths and the boiler casing between them. Corridors and doors follow that plan, with approximate sizes. Two staterooms on the starboard side can be visited. Decoration, lights and furniture are a reconstruction.","Los 34 camarotes que el informe británico de 1912 sitúa en el extremo de proa de la cubierta A. El plano publicado en 1911 en la revista The Shipbuilder muestra 30 de una litera y 4 de tres, en dos pasillos unidos por pasos transversales, con los baños y el guardacalor de las calderas en medio. Pasillos y puertas siguen ese plano, con medidas aproximadas. Dos camarotes, a estribor, se pueden visitar. Decoración, luces y muebles son reconstrucción.","Na 34 cábán a luann tuarascáil na Breataine 1912 ag ceann tosaigh dheic A. Taispeánann an plean a foilsíodh in 1911 san iris The Shipbuilder 30 cábán aon leapa agus 4 cinn le trí leaba, ar dhá dhorchla ceangailte le pasáistí trasna, leis na folcadáin agus cásáil na gcoirí eatarthu. Leanann na dorchlaí agus na doirse an plean sin, le tomhais neasacha. Is féidir cuairt a thabhairt ar dhá chábán ar an deasbhord. Is athchruthú iad an maisiú, na soilse agus an troscán."],
 "Camarote externo de um leito, a boreste, com a porta na passagem lateral, como na planta de 1911. O tamanho aproximado e o número de leitos vêm da planta. Cama, roupeiro, lavatório, sofá e cores são reconstrução: não encontramos fotografia de um destes camarotes no Titanic.": ["An outside single-berth stateroom on the starboard side, with its door on the side passage, as in the 1911 plan. The approximate size and the number of berths come from the plan. Bed, wardrobe, washstand, sofa and colours are a reconstruction: we found no photograph of one of these rooms on the Titanic.","Camarote exterior de una litera, a estribor, con la puerta en el paso lateral, como en el plano de 1911. El tamaño aproximado y el número de literas vienen del plano. Cama, ropero, lavabo, sofá y colores son reconstrucción: no encontramos fotografía de uno de estos camarotes en el Titanic.","Cábán seachtrach aon leapa ar an deasbhord, lena dhoras ar an bpasáiste taoibh, mar atá i bplean 1911. Is ón bplean a thagann an méid neasach agus líon na leapacha. Is athchruthú iad an leaba, an vardrús, an báisín, an tolg agus na dathanna: níor aimsíomar grianghraf de cheann de na cábáin seo ar an Titanic."],
 "Um dos quatro camarotes de três leitos do convés A, no canto de ré, a boreste, junto da entrada. A planta de 1911 dá o lugar, a porta e o número de leitos, mas não a posição deles. O leito dobrável sobre a cama era comum na 1ª classe; o terceiro lugar é o sofá-cama. A arrumação e os móveis são reconstrução.": ["One of the four three-berth staterooms on A Deck, in the after corner on the starboard side, next to the entrance. The 1911 plan gives the place, the door and the number of berths, but not their position. A folding berth above the bed was common in first class; the third place is the sofa berth. The layout and the furniture are a reconstruction.","Uno de los cuatro camarotes de tres literas de la cubierta A, en la esquina de popa, a estribor, junto a la entrada. El plano de 1911 da el lugar, la puerta y el número de literas, pero no su posición. La litera plegable sobre la cama era común en primera clase; la tercera plaza es el sofá cama. La disposición y los muebles son reconstrucción.","Ceann de na ceithre chábán trí leaba ar dheic A, sa chúinne deiridh ar an deasbhord, in aice leis an mbealach isteach. Tugann plean 1911 an áit, an doras agus líon na leapacha, ach ní a suíomh. Bhí leaba infhillte os cionn na leapa coitianta sa chéad ghrád; is é an tolg-leaba an tríú háit. Is athchruthú iad an leagan amach agus an troscán."],
 "Comissário e informações": ["Purser and enquiries","Sobrecargo e información","Sparánaí agus fiosruithe"],
 "Convés C - entrada, comissário e informações": ["C Deck - entrance, purser and enquiries","Cubierta C - entrada, sobrecargo e información","Deic C - bealach isteach, sparánaí agus fiosruithe"],
 "Saguão de vante da 1ª classe no convés C, no meio da Grande Escadaria. Dele saem os dois corredores de camarotes, a escada para cima e para baixo e os elevadores. O relatório britânico de 1912 cita portas de saída no costado junto desta entrada, mas a lista de portas laterais do mesmo relatório não traz nenhuma neste convés: as da 1ª classe ficavam logo abaixo, no convés D. Por isso nenhuma foi montada aqui. Medidas, revestimento e móveis são reconstrução.": ["The forward first-class hall on C Deck, halfway down the Grand Staircase. From here run the two cabin corridors, the stairs up and down and the elevators. The 1912 British report mentions exit doors in the ship's side abreast of this entrance, but the list of side doors in the same report has none on this deck: the first-class ones were just below, on D Deck. For that reason none has been built here. Sizes, panelling and furniture are a reconstruction.","Vestíbulo de proa de primera clase en la cubierta C, a mitad de la Gran Escalera. De él salen los dos pasillos de camarotes, la escalera hacia arriba y hacia abajo y los ascensores. El informe británico de 1912 cita puertas de salida en el costado junto a esta entrada, pero la lista de puertas laterales del mismo informe no incluye ninguna en esta cubierta: las de primera clase estaban justo debajo, en la cubierta D. Por eso no se ha montado ninguna aquí. Las medidas, el revestimiento y los muebles son una reconstrucción.","Halla tosaigh an chéad ghráid ar dheic C, leath bealaigh ar an Staighre Mór. As seo a théann an dá dhorchla cábán, an staighre suas agus síos agus na hardaitheoirí. Luann tuarascáil na Breataine ó 1912 doirse amach i dtaobh na loinge in aice leis an mbealach isteach seo, ach níl aon cheann ar an deic seo i liosta na ndoirse taoibh sa tuarascáil chéanna: bhí doirse an chéad ghráid díreach thíos, ar dheic D. Sin an fáth nár tógadh aon cheann anseo. Is athchruthú iad na toisí, an painéalú agus an troscán."],
 "A boreste da escadaria, ao lado da entrada. No balcão de informações os passageiros entregavam os telegramas, que subiam por um tubo pneumático até a sala Marconi. Na sala ao lado, o comissário Hugh McElroy guardava objetos de valor no cofre do navio. A existência e a função vêm do relatório britânico de 1912; o lado, as duas salas, o tubo e o cofre, de fontes secundárias. Não encontramos fotografia destas salas no Titanic: balcão, porta, medidas e móveis são reconstrução.": ["On the starboard side of the staircase, beside the entrance. Passengers handed in their telegrams at the enquiry counter, and a pneumatic tube carried them up to the Marconi room. In the next room, purser Hugh McElroy kept valuables in the ship's safe. Their existence and purpose come from the 1912 British report; the side, the two rooms, the tube and the safe come from secondary sources. We found no photograph of these rooms on the Titanic: counter, door, sizes and furniture are a reconstruction.","A estribor de la escalera, junto a la entrada. En el mostrador de información los pasajeros entregaban los telegramas, que subían por un tubo neumático hasta la sala Marconi. En la sala contigua, el sobrecargo Hugh McElroy guardaba objetos de valor en la caja fuerte del barco. Su existencia y función proceden del informe británico de 1912; el lado, las dos salas, el tubo y la caja fuerte, de fuentes secundarias. No encontramos ninguna fotografía de estas salas en el Titanic: el mostrador, la puerta, las medidas y los muebles son una reconstrucción.","Ar thaobh na deise den staighre, in aice an bhealaigh isteach. Thugadh paisinéirí a gcuid teileagram isteach ag an gcuntar fiosrúcháin, agus d'iompraíodh feadán neomatach suas go seomra Marconi iad. Sa seomra taobh leis, choimeádadh an sparánaí Hugh McElroy earraí luachmhara i dtaisceadán na loinge. Tagann a bhfianaise agus a bhfeidhm ó thuarascáil na Breataine ó 1912; an taobh, an dá sheomra, an feadán agus an taisceadán ó fhoinsí tánaisteacha. Níor aimsíomar grianghraf de na seomraí seo ar an Titanic: is athchruthú iad an cuntar, an doras, na toisí agus an troscán."],
 "Saída de emergência: Scotland Road": ["Emergency exit: Scotland Road","Salida de emergencia: Scotland Road","Bealach éalaithe: Scotland Road"],
 "Galeria de comando: suba pelas escadas": ["Control gallery: go up by the stairs","Galería de mando: sube por las escaleras","Áiléar rialaithe: téigh suas na staighrí"],
 "Os dois": ["Both","Los dos","An dá cheann"],
 "Sanfona": ["Accordion","Acordeón","Bosca ceoil"],
 "Violino e sanfona": ["Violin and accordion","Violín y acordeón","Veidhlín agus bosca ceoil"],
 "Sanfona · pausado": ["Accordion · paused","Acordeón · en pausa","Bosca ceoil · ar sos"],
 "Violino · pausado": ["Violin · paused","Violín · en pausa","Veidhlín · ar sos"],
 "Violino e sanfona · pausado": ["Violin and accordion · paused","Violín y acordeón · en pausa","Veidhlín agus bosca ceoil · ar sos"],
 "Sala de estar, quarto e banheiro do comandante Edward J. Smith, a boreste, logo atrás da casa do leme. A saída é pela sala de navegação, que dá na casa do leme e, dela, na ponte. O corredor dos oficiais ficava do outro lado, a bombordo.": ["Captain Edward J. Smith’s sitting room, bedroom and bathroom, on the starboard side just behind the wheelhouse. The way out is through the navigating room, which opens into the wheelhouse and from there onto the bridge. The officers' corridor was on the other side, to port.","Sala, dormitorio y baño del capitán Edward J. Smith, a estribor, justo detrás de la timonera. Se sale por la sala de navegación, que da a la timonera y, desde ella, al puente. El pasillo de los oficiales quedaba al otro lado, a babor.","Seomra suí, seomra leapa agus seomra folctha an Chaptaein Edward J. Smith, ar dheisbhord taobh thiar den teach stiúrach. Téitear amach tríd an seomra loingseoireachta, a osclaíonn isteach i dteach na stiúrach agus as sin ar an droichead. Bhí pasáiste na n-oifigeach ar an taobh eile, ar clébhord."],
 "Área coberta grande na proa, para o convívio dos passageiros. O relatório britânico de 1912 a descreve; a música e a dança dos próprios passageiros vêm de relatos de viagem, não de uma sala com esse nome.": ["Large covered area in the bow where passengers gathered. The 1912 British report describes it; the passengers’ own music and dancing come from travel accounts, not from a room with that name.","Gran zona cubierta en la proa para la convivencia de los pasajeros. El informe británico de 1912 la describe; la música y el baile de los propios pasajeros proceden de relatos de viaje, no de una sala con ese nombre.","Limistéar mór clúdaithe sa tosach ina mbailíodh na paisinéirí. Déanann tuarascáil na Breataine ó 1912 cur síos air; tagann ceol agus damhsa na bpaisinéirí féin ó chuntais taistil, ní ó sheomra leis an ainm sin."],
 "Cabine de oficial": ["Officer’s cabin","Camarote de oficial","Cábán oifigigh"],
 "Cabine de oficial (convés dos Botes)": ["Officer’s cabin (Boat Deck)","Camarote de oficial (cubierta de botes)","Cábán oifigigh (Deic na mBád)"],
 "Suíte com passeio privativo": ["Suite with private promenade","Suite con paseo privado","Svuít le deic siúil phríobháideach"],
 "Suíte de luxo com passeio privativo (convés B)": ["Parlour suite with private promenade (B Deck)","Suite de lujo con paseo privado (cubierta B)","Svuít só le deic siúil phríobháideach (deic B)"],
 "Primeiro quarto da suíte de luxo (convés B)": ["First bedroom of the parlour suite (B Deck)","Primer dormitorio de la suite de lujo (cubierta B)","An chéad seomra leapa den svuít só (deic B)"],
 "Segundo quarto da suíte de luxo (convés B)": ["Second bedroom of the parlour suite (B Deck)","Segundo dormitorio de la suite de lujo (cubierta B)","An dara seomra leapa den svuít só (deic B)"],
 "Banheiro da suíte de luxo (convés B)": ["Bathroom of the parlour suite (B Deck)","Baño de la suite de lujo (cubierta B)","Seomra folctha na svuíte só (deic B)"],
 "Primeiro quarto da suíte": ["First bedroom of the suite","Primer dormitorio de la suite","An chéad seomra leapa den svuít"],
 "Segundo quarto da suíte": ["Second bedroom of the suite","Segundo dormitorio de la suite","An dara seomra leapa den svuít"],
 "Banheiro da suíte": ["Suite bathroom","Baño de la suite","Seomra folctha na svuíte"],
 "Folha de desenho": ["Drawing sheet","Hoja de dibujo","Bileog líníochta"],
 "Verandah Café": ["Verandah Café","Verandah Café","Caifé Verandah"],
 "Verandah Café e Palm Court": ["Verandah Café and Palm Court","Verandah Café y Palm Court","Caifé Verandah agus Palm Court"],
 "Verandah Café e Palm Court (convés A, bombordo)": ["Verandah Café and Palm Court (A Deck, port)","Verandah Café y Palm Court (cubierta A, babor)","Caifé Verandah agus Palm Court (deic A, clé)"],
 "Corredor das cabines": ["Cabin corridor","Pasillo de los camarotes","Pasáiste na gcábán"],
 "Corredor das cabines (vante)": ["Cabin corridor (forward)","Pasillo de los camarotes (proa)","Pasáiste na gcábán (chun tosaigh)"],
 "Corredor das cabines (ré)": ["Cabin corridor (aft)","Pasillo de los camarotes (popa)","Pasáiste na gcábán (chun deiridh)"],
 "Espaço aberto (reunião e dança)": ["Open space (gatherings and dancing)","Espacio abierto (reunión y baile)","Spás oscailte (cruinnithe agus damhsa)"],
 "Espaço aberto da 3ª classe (convés D, vante)": ["Third-class open space (D Deck, forward)","Espacio abierto de 3.ª clase (cubierta D, proa)","Spás oscailte an tríú grád (deic D, chun tosaigh)"],
 "Sala geral (convívio)": ["General room (social room)","Sala general (convivencia)","Seomra ginearálta (caidreamh)"],
 "Cozinha da 1ª e da 2ª classes": ["First- and second-class galley","Cocina de 1.ª y 2.ª clase","Cistin an chéad agus an dara grád"],
 "Cozinha da 1ª e da 2ª classes (convés D)": ["First- and second-class galley (D Deck)","Cocina de 1.ª y 2.ª clase (cubierta D)","Cistin an chéad agus an dara grád (deic D)"],
 "Porão postal e de bagagens": ["Mail and baggage hold","Bodega postal y de equipajes","Coimeádán poist agus bagáiste"],
 "Ver de perto na casa do leme": ["See it up close in the wheelhouse","Ver de cerca en la timonera","Féach air gar i dteach na stiúrach"],
 "Entrar na casa do leme": ["Enter the wheelhouse","Entrar en la timonera","Isteach i dteach na stiúrach"],
 "Ver de perto no convés": ["See it up close on deck","Ver de cerca en la cubierta","Féach air gar ar an deic"],
 "Entrar na sala dos dínamos": ["Enter the dynamo room","Entrar en la sala de dinamos","Isteach i seomra na ndineamó"],
 "Caminhar até as fornalhas": ["Walk to the furnaces","Caminar hasta los hornos","Siúil chuig na foirnéisí"],
 "Obras vivas do casco": ["Underwater hull","Obra viva del casco","Cabhail faoi uisce"],
 "Teto das casas do convés dos Botes": ["Roof of the Boat Deck houses","Techo de las casetas de la cubierta de botes","Díon thithe Dheic na mBád"],
 "Roda de proa": ["Stem","Roda de proa","Colúr tosaigh"],
 "castelo de proa": ["forecastle","castillo de proa","caisleán tosaigh"],
 "tombadilho da popa": ["poop deck","toldilla de popa","deic deiridh"],
 "Porta": ["Door","Puerta","Doras"],
 "Por trás deste trecho, pela planta do museu:": ["Behind this section, according to the museum plan:","Detrás de este tramo, según el plano del museo:","Taobh thiar den chuid seo, de réir phlean an mhúsaeim:"],
 "Entrar neste ambiente": ["Enter this room","Entrar en este ambiente","Isteach sa seomra seo"],
 "Duas escadas verticais de ferro, na ponta de ré, ligavam o convés dos Botes ao convés A. O relatório britânico de 1912 diz que eram para uso da tripulação, não dos passageiros. Elas são as do modelo do navio, uma de cada lado, e dá para subir e descer. No topo a balaustrada passa inteira. As fontes consultadas não mostram portão nem trecho móvel, por isso não há nenhum: quem sobe passa por cima dela.": ["Two vertical iron ladders at the after end linked the Boat Deck to A Deck. The 1912 British report says they were for the use of the crew, not the passengers. They are the ones in the ship model, one on each side, and you can climb up and down. At the top the railing runs unbroken. The sources consulted show no gate or movable section, so there is none: whoever climbs steps over it.","Dos escalas verticales de hierro, en el extremo de popa, unían la cubierta de botes con la cubierta A. El informe británico de 1912 dice que eran para uso de la tripulación, no de los pasajeros. Son las del modelo del barco, una a cada lado, y se puede subir y bajar. Arriba, la barandilla pasa entera. Las fuentes consultadas no muestran portón ni tramo móvil, por eso no hay ninguno: quien sube pasa por encima.","Dhá dhréimire ingearacha iarainn, ag an gceann deiridh, a cheangail Deic na mBád le deic A. Deir tuarascáil na Breataine ó 1912 gur le haghaidh na criú a bhí siad, ní na paisinéirí. Is iad sin i samhail na loinge iad, ceann ar gach taobh, agus is féidir dul suas agus anuas. Ag an mbarr téann an ráille ar aghaidh gan bhriseadh. Ní thaispeánann na foinsí a ceadaíodh geata ná cuid inbhogtha, agus mar sin níl ceann ann: téann an té a dhreapann thairis."],
 "Dois jardins de inverno com treliças, hera e móveis de vime, um de cada lado da escadaria da 2ª classe. Portas de correr davam no passeio, na ponta de ré do convés A. A sala de bombordo tinha porta giratória para a sala de fumar; a de boreste era a de não fumantes.": ["Two winter gardens with trellises, ivy and wicker furniture, one on each side of the second-class staircase. Sliding doors opened onto the promenade at the after end of A Deck. The port room had a revolving door to the smoking room; the starboard one was for non-smokers.","Dos jardines de invierno con celosías, hiedra y muebles de mimbre, uno a cada lado de la escalera de segunda clase. Unas puertas correderas daban al paseo, en el extremo de popa de la cubierta A. La sala de babor tenía una puerta giratoria a la sala de fumadores; la de estribor era la de no fumadores.","Dhá ghairdín geimhridh le treillís, eidhneán agus troscán caolaigh, ceann ar gach taobh de staighre an dara grád. D'oscail doirse sleamhnáin amach ar an bpromanád ag ceann deiridh dheic A. Bhí doras rothlach sa seomra clé isteach sa seomra tobac; ba do lucht neamhchaite tobac an ceann ar dheasbhord."],
 "Duas suítes, uma em cada bordo, com sala, dois quartos, banheiro e um passeio fechado de 15 m, novidade do Titanic. A do museu é a de bombordo, das cabines B-52, B-54 e B-56. A de boreste, B-51, B-53 e B-55, ainda não foi montada.": ["Two suites, one on each side, with a sitting room, two bedrooms, a bathroom and an enclosed 15 m promenade, a novelty of the Titanic. The museum shows the port one, cabins B-52, B-54 and B-56. The starboard one, B-51, B-53 and B-55, has not been built here yet.","Dos suites, una en cada banda, con sala, dos dormitorios, baño y un paseo cerrado de 15 m, novedad del Titanic. La del museo es la de babor, camarotes B-52, B-54 y B-56. La de estribor, B-51, B-53 y B-55, todavía no se ha montado.","Dhá shraith, ceann ar gach taobh, le seomra suí, dhá sheomra leapa, seomra folctha agus promanád dúnta 15 m, rud nua ar an Titanic. An ceann ar chlébhord atá sa mhúsaem, cábáin B-52, B-54 agus B-56. Níl an ceann ar dheasbhord, B-51, B-53 agus B-55, tógtha anseo fós."],
 "Guindastes elétricos nos poços de proa e de ré e no passeio do convés A, a ré, com cabrestantes e cabeços de amarração. Quantidade e posição no modelo são aproximadas.": ["Electric cranes in the forward and after well decks and at the after end of the A Deck promenade, with capstans and mooring bollards. Their number and position in the model are approximate.","Grúas eléctricas en los pozos de proa y popa y en el extremo de popa del paseo de la cubierta A, con cabrestantes y bitas de amarre. Su número y posición en el modelo son aproximados.","Craenacha leictreacha sna toibreacha tosaigh agus deiridh agus ag ceann deiridh phromanád dheic A, le capstain agus mullaird. Tá a líon agus a suíomh sa tsamhail neasach."],
 "Entre a segunda e a terceira chaminés, os oficiais usavam a bússola padrão para conferir o rumo e tomar marcações com o espelho azimutal. A rosa, leve, seguia o ímã; a caixa, a suspensão e a linha de fé viravam com o navio; a alidade era girada à mão. Na janela da bússola, a forma da alidade e as medidas são aproximadas. O museu mostra a leitura pela fresta do capuz de latão. Nenhuma fonte encontrada descreve uma tampa que se abrisse, por isso nada se abre.": ["Between the second and third funnels, the officers used the standard compass to check the heading and take bearings with the azimuth mirror. The light card followed the magnet; the bowl, the gimbals and the lubber line turned with the ship; the sight was turned by hand. In the compass window, the shape of the sight and the measurements are approximate. The museum shows the reading through the slot in the brass hood. No source found describes a cover that opened, so nothing opens.","Entre la segunda y la tercera chimenea, los oficiales usaban el compás magistral para comprobar el rumbo y tomar marcaciones con el espejo acimutal. La rosa, ligera, seguía al imán; la caja, la suspensión y la línea de fe giraban con el barco; la alidada se movía a mano. En la ventana de la brújula, la forma de la alidada y las medidas son aproximadas. El museo muestra la lectura por la ranura de la capucha de latón. Ninguna fuente encontrada describe una tapa que se abriera, por eso nada se abre.","Idir an dara agus an tríú simléar, d'úsáid na hoifigigh an compás caighdeánach chun an cúrsa a sheiceáil agus treonna a thógáil leis an scáthán asamait. Lean an cárta éadrom an maighnéad; chas an babhla, an ghiombal agus líne an tosaigh leis an long; casadh an radharc de láimh. I bhfuinneog an chompáis, tá cruth an radhairc agus na tomhais neasach. Taispeánann an músaem an léamh tríd an scoilt sa chochall práis. Níor aimsíodh aon fhoinse a luann clúdach a d'osclófaí, mar sin ní osclaítear aon rud."],
 "Toque na rosa para medir azimutes": ["Tap the card to take bearings","Toca la rosa para tomar marcaciones","Tapáil an cárta chun treo-uillinneacha a thógáil"],
 "Bússola Kelvin": ["Kelvin compass","Brújula Kelvin","Compás Kelvin"],
 "Arraste para mover a alidade": ["Drag to turn the sight","Arrastre para mover la alidada","Tarraing chun an radharc a chasadh"],
 "Arraste ou gire o celular para mover a alidade": ["Drag or turn your phone to move the sight","Arrastre o gire el teléfono para mover la alidada","Tarraing nó cas an fón chun an radharc a bhogadh"],
 "Arraste a alidade ou toque para usar o sensor": ["Drag the sight or tap to use the sensor","Arrastre la alidada o toque para usar el sensor","Tarraing an radharc nó tapáil chun an braiteoir a úsáid"],
 "Perspectivas": ["Views","Perspectivas","Radhairc"],
 "Andar": ["Walk","Andar","Siúil"],
 "Isométrica": ["Isometric","Isométrica","Isiméadrach"],
 "Modo 360°": ["360° mode","Modo 360°","Mód 360°"],
 "Voltar à interface": ["Back to the interface","Volver a la interfaz","Ar ais chuig an gcomhéadan"],
 "Mova o celular para olhar em volta. Toque na tela para voltar.": ["Move your phone to look around. Tap the screen to return.","Mueva el teléfono para mirar alrededor. Toque la pantalla para volver.","Bog an fón chun féachaint timpeall. Tapáil an scáileán chun filleadh."],
 "Arraste para olhar em volta. Toque na tela para voltar.": ["Drag to look around. Tap the screen to return.","Arrastre para mirar alrededor. Toque la pantalla para volver.","Tarraing chun féachaint timpeall. Tapáil an scáileán chun filleadh."],
 "Verandah Café e Palm Court (convés A, boreste)": ["Verandah Café and Palm Court (A Deck, starboard)","Verandah Café y Palm Court (cubierta A, estribor)","Caifé Verandah agus Palm Court (deic A, deas)"],
 "Lanterna de bote": ["Lifeboat lamp","Farol de bote","Lampa báid"],
 "Luz de navegação branca": ["White navigation light","Luz de navegación blanca","Solas loingseoireachta bán"],
 "Luz de navegação encarnada": ["Red navigation light","Luz de navegación roja","Solas loingseoireachta dearg"],
 "Luz de navegação verde": ["Green navigation light","Luz de navegación verde","Solas loingseoireachta glas"],
 "Lanterna de globo": ["Globe lamp","Farol de globo","Lampa cruinne"],
 "Maquete dos interiores": ["Interior model","Maqueta de los interiores","Samhail den taobh istigh"],
 "Toque num ambiente": ["Tap a room","Toque una sala","Tapáil seomra"],
 "Todos": ["All","Todas","Gach ceann"],
 "Reunir": ["Stack","Reunir","Cuir le chéile"],
 "Separar": ["Spread","Separar","Scar"],
 "Botes": ["Boats","Botes","Báid"],
 "Interiores": ["Interiors","Interiores","An taobh istigh"],
 "Orlop": ["Orlop","Sollado","Orlop"],
 "Fundo": ["Hold","Fondo","Tóin"],
 "Fundo do navio": ["Bottom of the ship","Fondo del barco","Tóin na loinge"],
 "a vante": ["forward","a proa","chun tosaigh"],
 "a ré": ["aft","a popa","chun deiridh"],
 "a meia-nau": ["amidships","a media eslora","i lár na loinge"],
 "no centro": ["centre line","en el centro","sa lár"],
 "Ainda sem sala própria: a visita mostra um exemplo": ["Not yet its own room: the visit shows an example","Aún sin sala propia: la visita muestra un ejemplo","Gan a seomra féin fós: taispeánann an chuairt sampla"],
 "Trecho ainda não modelado": ["Section not modelled yet","Tramo aún sin modelar","Cuid gan mhúnlú fós"],
 "Sem conexão para abrir a maquete. Tente de novo.": ["No connection to open the model. Try again.","Sin conexión para abrir la maqueta. Inténtelo de nuevo.","Gan nasc chun an tsamhail a oscailt. Bain triail eile as."],
 "Visualizar bússola": ["View compass","Ver la brújula","Féach ar an gcompás"],
 "Corredor da 2ª classe": ["Second-class corridor","Pasillo de 2.ª clase","Pasáiste an dara grád"],
 "Corredor da 2ª classe (convés E, boreste)": ["Second-class corridor (E Deck, starboard)","Pasillo de 2.ª clase (cubierta E, estribor)","Pasáiste an dara grád (deic E, deis)"],
 "Corredor da 3ª classe": ["Third-class corridor","Pasillo de 3.ª clase","Pasáiste an tríú grád"],
 "Corredor da 3ª classe (convés E, ré)": ["Third-class corridor (E Deck, aft)","Pasillo de 3.ª clase (cubierta E, popa)","Pasáiste an tríú grád (deic E, chun deiridh)"],
 "Escolha o convés": ["Choose a deck","Elija la cubierta","Roghnaigh deic"],
 "Elevadores da 1ª classe": ["First-class lifts","Ascensores de 1.ª clase","Ardaitheoirí na chéad ghráid"],
 "Elevador da 1ª classe": ["First-class lift","Ascensor de 1.ª clase","Ardaitheoir na chéad ghráid"],
 "Elevador da 2ª classe": ["Second-class lift","Ascensor de 2.ª clase","Ardaitheoir an dara grád"],
 "Elevadores: toque na grade para chamar": ["Lifts: tap the gate to call","Ascensores: toque la reja para llamar","Ardaitheoirí: tapáil an geata chun glaoch"],
 "Elevador: toque na grade para chamar": ["Lift: tap the gate to call","Ascensor: toque la reja para llamar","Ardaitheoir: tapáil an geata chun glaoch"],
 "Máquinas dos elevadores": ["Lift machinery","Máquinas de los ascensores","Innealra na n-ardaitheoirí"],
 "Máquinas dos elevadores da 1ª classe": ["First-class lift machinery","Máquinas de los ascensores de 1.ª clase","Innealra ardaitheoirí na chéad ghráid"],
 "Máquina do elevador da 2ª classe": ["Second-class lift machinery","Máquina del ascensor de 2.ª clase","Innealra ardaitheoir an dara grád"],
 "Pôr em movimento": ["Set in motion","Poner en movimiento","Cuir ag gluaiseacht"],
 "Órlope": ["Orlop","Órlope","Orlóp"],
 "Monta-cargas da copa do restaurante": ["Restaurant pantry hoist","Montacargas del office del restaurante","Ardaitheoir earraí phantraí na bialainne"],
 "Monta-cargas das provisões": ["Provisions hoist","Montacargas de provisiones","Ardaitheoir na soláthairtí"],
 "Monta-cargas do correio": ["Mail hoist","Montacargas del correo","Ardaitheoir an phoist"],
 "Gaiola em movimento": ["Cage moving","Jaula en movimiento","Cás ag gluaiseacht"],
 "Abrir grade": ["Open gate","Abrir reja","Oscail an geata"],
 "Fechar grade": ["Close gate","Cerrar reja","Dún an geata"],
 "Carregar": ["Load","Cargar","Lódáil"],
 "Descarregar": ["Unload","Descargar","Dílódáil"],
 "Grade travada: a gaiola está em outro nível.": ["Gate locked: the cage is at another level.","Reja bloqueada: la jaula está en otro nivel.","Geata faoi ghlas: tá an cás ar leibhéal eile."],
 "Apito do tubo acústico: chama a outra ponta.": ["Speaking-tube whistle: calls the other end.","Silbato del tubo acústico: llama al otro extremo.","Feadóg an fheadáin labhartha: glaonn ar an gceann eile."],
 "Corredor da 3ª classe (vante)": ["Third-class corridor (forward)","Pasillo de 3.ª clase (proa)","Pasáiste an tríú grád (chun tosaigh)"],
 "Escadaria de ré da 2ª classe": ["Second-class aft staircase","Escalera de popa de 2.ª clase","Staighre deiridh an dara grád"],
 "Escadaria de ré da 2ª classe (conveses B a E)": ["Second-class aft staircase (B to E Decks)","Escalera de popa de 2.ª clase (cubiertas B a E)","Staighre deiridh an dara grád (deiceanna B go E)"],
 "Sala de fumar da 2ª classe (convés B)": ["Second-class smoking room (B Deck)","Salón de fumar de 2.ª clase (cubierta B)","Seomra tobac an dara grád (deic B)"],
 "Agência dos correios (convés G)": ["Post office (G Deck)","Oficina de correos (cubierta G)","Oifig an phoist (deic G)"],
 "Depósito de provisões": ["Provision store","Depósito de provisiones","Stór soláthairtí"],
 "Depósito de provisões (porão, ré)": ["Provision store (hold, aft)","Depósito de provisiones (bodega, popa)","Stór soláthairtí (coimeádán, chun deiridh)"],
 "Porão de carga refrigerada": ["Refrigerated cargo hold","Bodega de carga refrigerada","Coimeádán lasta cuisnithe"],
 "Porão de carga refrigerada (ré)": ["Refrigerated cargo hold (aft)","Bodega de carga refrigerada (popa)","Coimeádán lasta cuisnithe (chun deiridh)"],
 "Túnel dos eixos": ["Shaft tunnel","Túnel de los ejes","Tollán na seaftaí"],
 "Túnel dos eixos (ré)": ["Shaft tunnel (aft)","Túnel de los ejes (popa)","Tollán na seaftaí (chun deiridh)"],
 "Túnel dos eixos (a ré dos dínamos)": ["Shaft tunnel (aft of the dynamos)","Túnel de los ejes (a popa de los dinamos)","Tollán na seaftaí (taobh thiar de na dineamónna)"],
 "Túnel dos eixos (compartimento de ré)": ["Shaft tunnel (after compartment)","Túnel de los ejes (compartimento de popa)","Tollán na seaftaí (urrann deiridh)"],
 "Saída de emergência: túnel dos eixos": ["Emergency exit: shaft tunnel","Salida de emergencia: túnel de los ejes","Éalú éigeandála: tollán na seaftaí"],
 "Carnes, peixes, laticínios, frutas e flores ficavam em câmaras separadas, a ré da turbina. A planta de 1911 põe essas câmaras no convés G, cada uma com o seu nome, e no órlope, logo abaixo, a adega, as mercearias e a carga refrigerada. Duas máquinas de refrigeração, junto às máquinas principais, gelavam a salmoura que corria pelos tubos. A porta grossa, com alavanca e cunha, é reconstrução de um tipo comum na época.": ["Meat, fish, dairy, fruit and flowers were kept in separate chambers aft of the turbine. The 1911 plan places these chambers on G Deck, each with its own name, and on the orlop just below it the wine store, the groceries and the refrigerated cargo. Two refrigerating machines beside the main engines chilled the brine that ran through the pipes. The thick door, with its lever and wedge, is a reconstruction of a type common at the time.","Carnes, pescados, lácteos, frutas y flores se guardaban en cámaras separadas, a popa de la turbina. El plano de 1911 sitúa esas cámaras en la cubierta G, cada una con su nombre, y en el sollado, justo debajo, la bodega de vinos, los comestibles y la carga refrigerada. Dos máquinas de refrigeración, junto a las máquinas principales, enfriaban la salmuera que corría por los tubos. La puerta gruesa, con palanca y cuña, es una reconstrucción de un tipo común en la época.","Coinníodh feoil, iasc, táirgí déiríochta, torthaí agus bláthanna i seomraí ar leith taobh thiar den tuirbín. Cuireann plean 1911 na seomraí sin ar dheic G, a ainm féin ar gach ceann, agus ar an orlop díreach thíos fúthu bhí siopa an fhíona, na hearraí grósaera agus an lasta cuisnithe. D'fhuaraigh dhá mheaisín cuisniúcháin in aice leis na príomhinnill an sáile a rith trí na píopaí. Is athchruthú ar chineál coitianta na linne é an doras tiubh, lena luamhán agus ding."],
 "Compartimento isolado para carga perecível, logo a ré das provisões. O relatório de 1912 registra nessa antepara uma porta estanque de correr, movida à mão.": ["Insulated compartment for perishable cargo, just aft of the provisions. The 1912 report records a hand-worked sliding watertight door in this bulkhead.","Compartimento aislado para carga perecedera, justo a popa de las provisiones. El informe de 1912 registra en ese mamparo una puerta estanca corredera, accionada a mano.","Urrann inslithe do lasta meatach, díreach taobh thiar de na soláthairtí. Luann tuarascáil 1912 doras uiscedhíonach sleamhnáin, oibrithe de láimh, sa bhulcaed seo."],
 "Máquinas de refrigeração": ["Refrigerating machinery","Máquinas de refrigeración","Innealra cuisniúcháin"],
 "Ir às máquinas de refrigeração": ["Go to the refrigerating machinery","Ir a las máquinas de refrigeración","Téigh chuig an innealra cuisniúcháin"],
 "Tanques de lastro e de água doce": ["Ballast and fresh-water tanks","Tanques de lastre y de agua dulce","Umair bhallasta agus fíoruisce"],
 "Duas máquinas de gás carbônico, da J. & E. Hall, ficavam a bombordo das máquinas principais. Cada uma tinha duas metades independentes, movidas a vapor. Elas gelavam a salmoura que corria pelos tubos das câmaras de provisões e da carga refrigerada. Os evaporadores ficavam numa sala isolada, logo acima, no mesmo nível de três bombas de salmoura; sobre a sala ficavam os tanques que recebiam a salmoura de volta. Posição, tipo e disposição seguem uma revista técnica de 1911; medidas, formas e detalhes são reconstrução.": ["Two carbonic acid gas machines by J. & E. Hall stood on the port side of the main engines. Each had two independent halves, driven by steam. They chilled the brine that ran through the pipes of the provision chambers and refrigerated cargo hold. The evaporators were in an insulated room just above, on the same level as three brine pumps; over the room stood the tanks that received the returning brine. Position, type and layout follow a 1911 technical journal; sizes, shapes and details are a reconstruction.","Dos máquinas de gas carbónico, de J. & E. Hall, estaban a babor de las máquinas principales. Cada una tenía dos mitades independientes, movidas a vapor. Enfriaban la salmuera que corría por los tubos de las cámaras de provisiones y de la carga refrigerada. Los evaporadores estaban en una sala aislada, justo encima, al mismo nivel que tres bombas de salmuera; sobre la sala estaban los tanques que recibían la salmuera de vuelta. La posición, el tipo y la disposición siguen una revista técnica de 1911; las medidas, las formas y los detalles son reconstrucción.","Bhí dhá mheaisín gáis charbónaigh, le J. & E. Hall, ar thaobh clé na bpríomhinneall. Bhí dhá leath neamhspleácha i ngach ceann, tiomáinte le gal. D'fhuaraigh siad an sáile a rith trí phíopaí na seomraí soláthairtí agus an lasta chuisnithe. Bhí na galaitheoirí i seomra inslithe díreach os a gcionn, ar an leibhéal céanna le trí chaidéal sáile; os cionn an tseomra bhí na humair a ghlac leis an sáile ar ais. Leanann an suíomh, an cineál agus an leagan amach iris theicniúil ó 1911; is athchruthú iad na toisí, na cruthanna agus na sonraí."],
 "O fundo duplo era dividido em 46 compartimentos. Quarenta ligavam-se à rede de lastro, água do mar que ajudava a equilibrar o navio. Seis guardavam só água doce. No Blueprint, o lastro aparece em laranja e a água doce em azul-claro. São tanques fechados, sem circulação. A quantidade vem do relatório britânico de 1912; a posição dos seis de água doce é esquemática.": ["The double bottom was divided into 46 compartments. Forty were connected to the ballast main, sea water that helped trim the ship. Six held fresh water only. In the Blueprint, ballast is orange and fresh water is light blue. They are closed tanks with no access. The number comes from the 1912 British report; the position of the six fresh-water tanks is schematic.","El doble fondo estaba dividido en 46 compartimentos. Cuarenta se conectaban a la red de lastre, agua de mar que ayudaba a equilibrar el barco. Seis guardaban solo agua dulce. En el Blueprint, el lastre aparece en naranja y el agua dulce en azul claro. Son tanques cerrados, sin circulación. La cantidad viene del informe británico de 1912; la posición de los seis de agua dulce es esquemática.","Bhí an bun dúbailte roinnte ina 46 urrann. Bhí daichead ceangailte leis an bpríomhphíopa ballasta, sáile a chabhraigh leis an long a chothromú. Fíoruisce amháin a bhí i sé cinn. Sa Blueprint, tá an ballasta oráiste agus an fíoruisce gorm éadrom. Is umair dhúnta iad, gan aon rochtain. Ó thuarascáil Bhriotanach 1912 a thagann an líon; tá suíomh na sé umar fíoruisce scéimreach."],
 "Bombas da casa de máquinas": ["Engine-room pumps","Bombas de la sala de máquinas","Caidéil sheomra na n-inneall"],
 "Ir às bombas da turbina": ["Go to the turbine-room pumps","Ir a las bombas de la turbina","Téigh chuig caidéil an tuirbín"],
 "Evaporadores": ["Evaporators","Evaporadores","Galaitheoirí"],
 "Ir aos evaporadores": ["Go to the evaporators","Ir a los evaporadores","Téigh chuig na galaitheoirí"],
 "Bombas e ejetores das salas de caldeiras": ["Boiler-room pumps and ash ejectors","Bombas y eyectores de las salas de calderas","Caidéil agus eisteilgeoirí na seomraí coirí"],
 "Ir às bombas da sala nº 5": ["Go to the pumps in boiler room 5","Ir a las bombas de la sala n.º 5","Téigh chuig caidéil sheomra 5"],
 "Três evaporadores ficavam a boreste, no fim da sala da turbina. Usavam vapor para ferver água do mar e produzir água destilada, que repunha a perda das caldeiras: 60 toneladas por dia cada um. Lugar, número e capacidade vêm da revista The Shipbuilder, de 1911, e a forma segue a fotografia publicada nela. Medidas, tubos e ponto exato são reconstrução.": ["Three evaporators stood on the starboard side, at the end of the turbine room. They used steam to boil sea water and produce distilled water, which made up for the boilers' losses: 60 tons a day each. Place, number and capacity come from The Shipbuilder magazine, 1911, and the shape follows the photograph published in it. Dimensions, pipes and exact position are a reconstruction.","Tres evaporadores estaban a estribor, al final de la sala de la turbina. Usaban vapor para hervir agua de mar y producir agua destilada, que reponía la pérdida de las calderas: 60 toneladas al día cada uno. Lugar, número y capacidad vienen de la revista The Shipbuilder, de 1911, y la forma sigue la fotografía publicada en ella. Medidas, tubos y punto exacto son reconstrucción.","Bhí trí ghalaitheoir ar an taobh deas, ag deireadh sheomra an tuirbín. D'úsáid siad gal chun sáile a bheiriú agus uisce driogtha a dhéanamh, a chúitigh caillteanas na gcoirí: 60 tonna sa lá an ceann. Tagann an áit, an líon agus an toilleadh ón iris The Shipbuilder, 1911, agus leanann an cruth an grianghraf a foilsíodh inti. Athchruthú is ea na toisí, na píopaí agus an suíomh cruinn."],
 "As salas nº 2 a nº 6 tinham uma pequena casa de bombas num recuo da carvoeira de ré. A bomba dali empurrava água para os ejetores de cinza: a cinza caía numa tremonha e um jato a levava por um cano inclinado, para fora do casco. Nas salas 2, 3 e 5 ficavam também três das cinco bombas de lastro e porão, de 250 toneladas por hora. O relatório britânico de 1912 dá as bombas; o lugar vem de um estudo de Samuel Halpern. Medidas, tubos e desenho são reconstrução.": ["Boiler rooms 2 to 6 each had a small pump room in a recess of the aft coal bunker. The pump there drove water to the ash ejectors: the ash fell into a hopper and a jet carried it up a sloping pipe and out of the hull. Rooms 2, 3 and 5 also held three of the five ballast and bilge pumps, of 250 tons an hour. The British report of 1912 gives the pumps; the location comes from a study by Samuel Halpern. Dimensions, pipes and design are a reconstruction.","Las salas n.º 2 a n.º 6 tenían una pequeña sala de bombas en un hueco de la carbonera de popa. La bomba empujaba agua a los eyectores de ceniza: la ceniza caía en una tolva y un chorro la llevaba por un tubo inclinado, fuera del casco. En las salas 2, 3 y 5 estaban también tres de las cinco bombas de lastre y sentina, de 250 toneladas por hora. El informe británico de 1912 da las bombas; el lugar viene de un estudio de Samuel Halpern. Medidas, tubos y diseño son reconstrucción.","Bhí seomra beag caidéal i gcuas den bhuncar guail chun deiridh i seomraí coirí 2 go 6. Bhrúigh an caidéal ansin uisce chuig na heisteilgeoirí luaithrigh: thit an luaithreach i gcrannóg agus d'iompair scaird é suas píopa claonta agus amach as an gcabhail. I seomraí 2, 3 agus 5 bhí trí cinn de na cúig chaidéal ballasta agus bilí freisin, 250 tonna san uair. Tugann tuarascáil na Breataine 1912 na caidéil; tagann an áit ó staidéar le Samuel Halpern. Athchruthú is ea na toisí, na píopaí agus an dearadh."],
 "Escadas de fuga das salas de caldeiras": ["Boiler-room escape ladders","Escaleras de escape de las salas de calderas","Dréimirí éalaithe na seomraí coirí"],
 "Ir à escada da sala nº 5": ["Go to the ladder in boiler room 5","Ir a la escalera de la sala n.º 5","Téigh chuig dréimire sheomra 5"],
 "Escada de fuga": ["Escape ladder","Escalera de escape","Dréimire éalaithe"],
 "Escada de fuga · sala de caldeiras nº 2": ["Escape ladder · boiler room 2","Escalera de escape · sala de calderas n.º 2","Dréimire éalaithe · seomra coirí 2"],
 "Escada de fuga (sala de caldeiras nº 2)": ["Escape ladder (boiler room 2)","Escalera de escape (sala de calderas n.º 2)","Dréimire éalaithe (seomra coirí 2)"],
 "Escada de fuga · sala de caldeiras nº 3": ["Escape ladder · boiler room 3","Escalera de escape · sala de calderas n.º 3","Dréimire éalaithe · seomra coirí 3"],
 "Escada de fuga (sala de caldeiras nº 3)": ["Escape ladder (boiler room 3)","Escalera de escape (sala de calderas n.º 3)","Dréimire éalaithe (seomra coirí 3)"],
 "Escada de fuga · sala de caldeiras nº 4": ["Escape ladder · boiler room 4","Escalera de escape · sala de calderas n.º 4","Dréimire éalaithe · seomra coirí 4"],
 "Escada de fuga (sala de caldeiras nº 4)": ["Escape ladder (boiler room 4)","Escalera de escape (sala de calderas n.º 4)","Dréimire éalaithe (seomra coirí 4)"],
 "Escada de fuga · sala de caldeiras nº 5": ["Escape ladder · boiler room 5","Escalera de escape · sala de calderas n.º 5","Dréimire éalaithe · seomra coirí 5"],
 "Escada de fuga (sala de caldeiras nº 5)": ["Escape ladder (boiler room 5)","Escalera de escape (sala de calderas n.º 5)","Dréimire éalaithe (seomra coirí 5)"],
 "Escada de fuga · sala de caldeiras nº 6": ["Escape ladder · boiler room 6","Escalera de escape · sala de calderas n.º 6","Dréimire éalaithe · seomra coirí 6"],
 "Escada de fuga (sala de caldeiras nº 6)": ["Escape ladder (boiler room 6)","Escalera de escape (sala de calderas n.º 6)","Dréimire éalaithe (seomra coirí 6)"],
 "As salas de caldeiras tinham escadas de ferro que passavam por cima das caldeiras e subiam pelos poços de ar ao lado das chaminés. Se as portas estanques fechassem, era por ali que os foguistas saíam. No convés E, uma porta de aço nunca trancada dava na Scotland Road. O foguista Frederick Barrett usou a da sala nº 5 na noite do naufrágio. O caminho vem dos depoimentos de 1912 e as portas, de uma planta de 1911. A ligação de cada porta com cada sala é leitura do museu. Inclinação, passarelas e corrimãos são reconstrução. Acima do convés E, elas sobem até a grade que cobria o poço no convés dos Botes. As fontes não mostram por onde se saía lá em cima; por isso não há porta.": ["The boiler rooms had iron ladders that ran over the boilers and climbed through the air shafts beside the funnels. If the watertight doors closed, that was the stokers' way out. On E deck, a steel door that was never locked opened onto Scotland Road. Stoker Frederick Barrett used the one in boiler room 5 on the night of the sinking. The route comes from the 1912 testimony and the doors from a 1911 plan. Which door belongs to which room is the museum's reading. Slope, walkways and handrails are a reconstruction. Above E deck, they climb to the grating that covered the shaft on the Boat Deck. The sources do not show how people got out at the top, so there is no door.","Las salas de calderas tenían escaleras de hierro que pasaban por encima de las calderas y subían por los pozos de aire junto a las chimeneas. Si las puertas estancas se cerraban, por ahí salían los fogoneros. En la cubierta E, una puerta de acero que nunca se cerraba con llave daba a Scotland Road. El fogonero Frederick Barrett usó la de la sala n.º 5 la noche del naufragio. El recorrido viene de los testimonios de 1912 y las puertas, de un plano de 1911. La relación de cada puerta con cada sala es una lectura del museo. Inclinación, pasarelas y pasamanos son reconstrucción. Por encima de la cubierta E, suben hasta la rejilla que cubría el pozo en la cubierta de botes. Las fuentes no muestran por dónde se salía arriba; por eso no hay puerta.","Bhí dréimirí iarainn sna seomraí coirí a théadh os cionn na gcoirí agus suas trí na sloic aeir in aice leis na simléir. Dá ndúnfadh na doirse uiscedhíonacha, ba é sin bealach amach na stócálaithe. Ar dheic E, d'oscail doras cruach nach mbíodh faoi ghlas riamh ar Scotland Road. D'úsáid an stócálaí Frederick Barrett ceann sheomra 5 oíche an longbhriste. Tagann an bealach ó fhianaise 1912 agus na doirse ó phlean 1911. Is é léamh an mhúsaeim é cén doras a bhaineann le cén seomra. Athchruthú is ea an claonadh, na siúlbhealaí agus na ráillí. Os cionn dheic E, téann siad suas go dtí an ghráta a chlúdaigh an sloc ar Dheic na mBád. Ní léiríonn na foinsí conas a d'éirigh daoine amach ag an mbarr; mar sin níl aon doras ann."],
 "Guinchos de cinza": ["Ash hoists","Montacargas de ceniza","Ardaitheoirí luaithrigh"],
 "Guindastes elétricos nos poços de proa e de ré, no tombadilho e no passeio do convés A, a ré. Nas escotilhas trabalhavam quatro guinchos elétricos de 3 toneladas, da Sunderland Forge, com caixa de engrenagens no centro, um tambor côncavo de cada lado e motor atrás; no castelo de proa havia três guinchos a vapor da própria Harland & Wolff. Outros quatro guinchos elétricos, de 15 cwt (cerca de 762 kg), recolhiam os botes depois de lançados. Os cabos de atracação davam volta nos cabeços duplos, passavam pelas guias de roletes junto à grade e eram puxados pelos cabrestantes. O verde dos guinchos segue a especificação do Britannic e fotografias da época; o tom exato é incerto. Posições e tipos dos guinchos vêm do plano; perfis, parafusos e bases são reconstrução.": ["Electric cranes in the forward and after well decks, on the poop and at the after end of the A Deck promenade. The hatches were worked by four 3-ton electric winches by Sunderland Forge, with the gear case in the centre, a concave drum on each side and the motor behind; on the forecastle there were three steam winches built by Harland & Wolff itself. Four more electric winches, of 15 cwt (about 762 kg), recovered the boats after launching. The mooring lines were turned round the double bollards, ran through the roller fairleads by the rail and were hauled by the capstans. The green of the winches follows the Britannic specification and period photographs; the exact shade is uncertain. Winch positions and types come from the plan; profiles, bolts and bases are a reconstruction.","Grúas eléctricas en los pozos de proa y popa, en la toldilla y en el extremo de popa del paseo de la cubierta A. En las escotillas trabajaban cuatro chigres eléctricos de 3 toneladas, de Sunderland Forge, con la caja de engranajes en el centro, un tambor cóncavo a cada lado y el motor detrás; en el castillo de proa había tres chigres de vapor de la propia Harland & Wolff. Otros cuatro chigres eléctricos, de 15 cwt (unos 762 kg), recogían los botes después de lanzados. Los cabos de amarre daban vuelta en las bitas dobles, pasaban por los guiacabos de rodillos junto a la barandilla y los cobraban los cabrestantes. El verde de los chigres sigue la especificación del Britannic y fotografías de la época; el tono exacto es incierto. Las posiciones y los tipos de los chigres vienen del plano; perfiles, pernos y bases son reconstrucción.","Craenacha leictreacha sna deiceanna íslithe chun tosaigh agus chun deiridh, ar dheic an deiridh agus ag ceann deiridh phromanáid Dheic A. Ag na haistí bhí ceithre chrann tochrais leictreacha 3 thonna ó Sunderland Forge, le cás na ngiaranna sa lár, druma cuasach ar gach taobh agus an mótar taobh thiar; ar an bhfochaisleán bhí trí chrann tochrais gaile a rinne Harland & Wolff féin. Thóg ceithre chrann tochrais leictreacha eile, 15 cwt (thart ar 762 kg), na báid ar ais tar éis a lainseála. Casadh na téada feistithe ar na mullaird dhúbailte, chuaigh siad trí na treoracha rollóra in aice leis an ráille agus tharraing na capstain iad. Leanann glas na gcrann tochrais sonraíocht an Britannic agus grianghraif ón tréimhse; níl an dath cruinn cinnte. Ón bplean a thagann suíomhanna agus cineálacha na gcrann; is athchruthú iad na próifílí, na boltaí agus na boinn."],
 "Ir ao guincho da sala nº 3": ["Go to the hoist in boiler room 3","Ir al montacargas de la sala n.º 3","Téigh chuig ardaitheoir sheomra 3"],
 "No mar, a cinza saía pelos ejetores. No porto isso não era possível, e entravam em ação quatro guinchos a vapor da Railton, Campbell & Crawford, nas salas nº 2, 3, 4 e 6. O pessoal enchia sacos de lona, e o guincho os erguia por um poço até um pequeno depósito de cinza no convés E. A máquina segue o desenho publicado em 1911, com o cilindro, as polias e o saco. As salas e os bordos vêm de um estudo de Samuel Halpern, e o ponto do poço, da planta do convés E. A máquina ao lado do poço, o caminho do cabo e os canos são reconstrução.": ["At sea, ash left through the ejectors. In port that was not possible, and four steam hoists by Railton, Campbell & Crawford went to work, in boiler rooms 2, 3, 4 and 6. The men filled canvas bags, and the hoist lifted them through a shaft to a small ash place on E deck. The machine follows the drawing published in 1911, with its cylinder, pulleys and bag. The rooms and sides come from a study by Samuel Halpern, and the position of the shaft from the E deck plan. The machine beside the shaft, the run of the rope and the pipes are a reconstruction.","En el mar, la ceniza salía por los eyectores. En puerto eso no era posible, y entraban en acción cuatro montacargas de vapor de Railton, Campbell & Crawford, en las salas n.º 2, 3, 4 y 6. El personal llenaba sacos de lona, y el montacargas los subía por un pozo hasta un pequeño depósito de ceniza en la cubierta E. La máquina sigue el dibujo publicado en 1911, con el cilindro, las poleas y el saco. Las salas y las bandas vienen de un estudio de Samuel Halpern, y el punto del pozo, del plano de la cubierta E. La máquina junto al pozo, el recorrido del cable y los tubos son reconstrucción.","Ar muir, théadh an luaithreach amach trí na heisteilgeoirí. Sa chalafort níorbh fhéidir é sin, agus d'oibrigh ceithre ardaitheoir gaile ó Railton, Campbell & Crawford, i seomraí 2, 3, 4 agus 6. Líonadh na fir málaí canbháis, agus d'ardaíodh an t-ardaitheoir iad trí shloc chuig stór beag luaithrigh ar dheic E. Leanann an t-inneall an líníocht a foilsíodh in 1911, leis an sorcóir, na hulóga agus an mála. Tagann na seomraí agus na taobhanna ó staidéar le Samuel Halpern, agus áit an tsloic ó phlean dheic E. Athchruthú is ea an t-inneall in aice leis an sloc, cúrsa an cháibla agus na píopaí."],
 "Saídas de emergência da ré": ["After emergency exits","Salidas de emergencia de popa","Bealaí éalaithe deiridh"],
 "Ir à escada da sala da turbina": ["Go to the turbine room stairs","Ir a la escalera de la sala de la turbina","Téigh chuig staighre sheomra an tuirbín"],
 "Ir aos dínamos de emergência": ["Go to the emergency dynamos","Ir a los dinamos de emergencia","Téigh chuig na dineamónna éigeandála"],
 "Escada da chaminé falsa": ["Dummy funnel stairs","Escalera de la chimenea falsa","Staighre an tsimléir bhréige"],
 "Saída de emergência: máquina do leme": ["Emergency exit: steering gear","Salida de emergencia: máquina del timón","Bealach éalaithe: gléas stiúrtha"],
 "Quatro saídas do fundo do navio, para os maquinistas e graxeiros. Da sala da turbina, escadas subiam pela base da quarta chaminé, que não servia a nenhuma caldeira. No caminho ficava a plataforma dos dínamos de emergência. Da sala dos dínamos e do primeiro túnel, saídas davam na Scotland Road. O túnel de ré subia até a máquina do leme. Edward Wilding, do estaleiro, descreveu as saídas em 1912. O graxeiro Thomas Ranger contou que subiu pela quarta chaminé e viu um desses dínamos ainda funcionando. Pontos exatos, inclinação, patamares e alçapões são reconstrução. A escada da chaminé seguia até o convés dos Botes, trecho que não aparece aqui.": ["Four ways out from the bottom of the ship, for the engineers and greasers. From the turbine room, stairs climbed through the base of the fourth funnel, which served no boiler. On the way was the platform of the emergency dynamos. From the dynamo room and the first tunnel, exits led to Scotland Road. The after tunnel led up to the steering gear. Edward Wilding, of the shipyard, described the exits in 1912. Greaser Thomas Ranger said he climbed the fourth funnel and saw one of these dynamos still running. Exact positions, slope, landings and hatches are a reconstruction. The funnel stairs continued to the Boat Deck, a stretch not shown here.","Cuatro salidas del fondo del barco, para maquinistas y engrasadores. Desde la sala de la turbina, unas escaleras subían por la base de la cuarta chimenea, que no servía a ninguna caldera. En el camino estaba la plataforma de los dinamos de emergencia. Desde la sala de dinamos y el primer túnel, las salidas daban a Scotland Road. El túnel de popa subía hasta la máquina del timón. Edward Wilding, del astillero, describió las salidas en 1912. El engrasador Thomas Ranger contó que subió por la cuarta chimenea y vio uno de esos dinamos todavía en marcha. Los puntos exactos, la inclinación, los rellanos y las escotillas son reconstrucción. La escalera de la chimenea seguía hasta la cubierta de botes, tramo que no aparece aquí.","Ceithre bhealach amach ó bhun na loinge, do na hinnealtóirí agus do na bealaitheoirí. Ó sheomra an tuirbín, chuaigh staighre suas trí bhun an cheathrú simléar, nár fhreastail ar aon choire. Ar an mbealach bhí ardán na ndineamónna éigeandála. Ó sheomra na ndineamónna agus ón gcéad tollán, bhí bealaí amach go Scotland Road. Chuaigh an tollán deiridh suas chuig an ngléas stiúrtha. Rinne Edward Wilding, ón longchlós, cur síos ar na bealaí i 1912. Dúirt an bealaitheoir Thomas Ranger gur dhreap sé an ceathrú simléar agus go bhfaca sé ceann de na dineamónna sin fós ag obair. Is athchruthú iad na suíomhanna beachta, an fána, na léibhinn agus na haistí. Lean staighre an tsimléir go Deic na mBád, píosa nach bhfeictear anseo."],
 "Escadas da claraboia": ["Skylight stairs","Escaleras de la claraboya","Staighrí an fhorléis"],
 "Ir ao pé das escadas": ["Go to the foot of the stairs","Ir al pie de las escaleras","Téigh go bun an staighre"],
 "Casa de máquinas (escadas da claraboia)": ["Engine room (skylight stairs)","Sala de máquinas (escaleras de la claraboya)","Seomra na n-inneall (staighrí an fhorléis)"],
 "Da casa de máquinas, escadas de aço subiam pela claraboia direto ao convés dos Botes, contou Edward Wilding, do estaleiro, em 1912. Outras portas davam no convés E. Aqui são cinco lances, das tampas dos cilindros até o alto. A planta de 1911 mostra a caixa das máquinas entre duas casas de tanques, cada uma com uma porta para o convés. Número de lances, patamares, corrimãos e estrutura são reconstrução. O interior das casas de tanques não foi montado. No modelo externo, essa casa fica mais a vante que a casa de máquinas do museu; as portas ligam as duas partes.": ["From the engine room, steel ladders climbed through the skylight straight to the Boat Deck, said Edward Wilding, of the shipyard, in 1912. Other doors led to E Deck. Here there are five flights, from the cylinder covers to the top. The 1911 plan shows the engine casing between two tank rooms, each with a door to the deck. The number of flights, landings, handrails and structure are a reconstruction. The inside of the tank rooms was not built. In the exterior model this house stands further forward than the museum's engine room; the doors join the two parts.","Desde la sala de máquinas, unas escaleras de acero subían por la claraboya directamente a la cubierta de botes, contó Edward Wilding, del astillero, en 1912. Otras puertas daban a la cubierta E. Aquí son cinco tramos, desde las tapas de los cilindros hasta arriba. El plano de 1911 muestra el hueco de las máquinas entre dos cuartos de tanques, cada uno con una puerta a la cubierta. El número de tramos, los rellanos, los pasamanos y la estructura son reconstrucción. El interior de los cuartos de tanques no se construyó. En el modelo exterior, esa caseta queda más a proa que la sala de máquinas del museo; las puertas unen las dos partes.","Ó sheomra na n-inneall, chuaigh dréimirí cruach suas tríd an bhforléas díreach go Deic na mBád, a dúirt Edward Wilding, ón longchlós, i 1912. Bhí doirse eile ann go Deic E. Tá cúig rith staighre anseo, ó chlúdaigh na sorcóirí go dtí an barr. Taispeánann plean 1911 cásáil na n-inneall idir dhá sheomra umar, agus doras chun na deice ag gach ceann acu. Is athchruthú iad líon na ritheanna, na léibhinn, na ráillí agus an struchtúr. Níor tógadh taobh istigh na seomraí umar. Sa tsamhail sheachtrach, tá an teach seo níos faide chun tosaigh ná seomra na n-inneall sa mhúsaem; nascann na doirse an dá chuid."],
 "Dínamos de emergência": ["Emergency dynamos","Dinamos de emergencia","Dineamónna éigeandála"],
 "Na sala da turbina, quatro bombas centrífugas faziam a água do mar circular pelos condensadores, e quatro bombas de ar tiravam deles a água condensada. Dali ela seguia para dois tanques, antes de voltar às caldeiras. Junto às máquinas principais ficavam duas bombas de lastro e duas de porão. Quantidades e salas vêm do relatório britânico de 1912; o ponto exato e o desenho de cada bomba são reconstrução.": ["In the turbine room, four centrifugal pumps circulated sea water through the condensers, and four air pumps drew off the condensed water. From there it went to two tanks before returning to the boilers. Beside the main engines were two ballast pumps and two bilge pumps. Numbers and rooms come from the 1912 British report; the exact spot and design of each pump are a reconstruction.","En la sala de la turbina, cuatro bombas centrífugas hacían circular agua de mar por los condensadores, y cuatro bombas de aire extraían el agua condensada. De allí pasaba a dos tanques, antes de volver a las calderas. Junto a las máquinas principales había dos bombas de lastre y dos de sentina. Las cantidades y las salas vienen del informe británico de 1912; el punto exacto y el diseño de cada bomba son reconstrucción.","I seomra an tuirbín, chuir ceithre chaidéal lártheifeacha sáile timpeall trí na comhdhlúthadáin, agus tharraing ceithre aerchaidéal an t-uisce comhdhlúite amach. Chuaigh sé ansin go dtí dhá umar sular fhill sé ar na coirí. In aice leis na príomhinnill bhí dhá chaidéal ballasta agus dhá chaidéal bílse. Ó thuarascáil Bhriotanach 1912 a thagann na huimhreacha agus na seomraí; is athchruthú iad suíomh cruinn agus dearadh gach caidéil."],
 "Dois conjuntos de 30 kW ficavam numa plataforma alta, no poço da turbina, no nível do convés D, cerca de 6 m acima da linha-d’água. Recebiam vapor de três salas de caldeiras por um cano próprio e mantinham parte das luzes se os dínamos principais parassem. A posição vem do relatório britânico de 1912; o desenho é reconstrução. A subida é pela escada da sala da turbina, a mesma da quarta chaminé.": ["Two 30 kW sets stood on a high platform in the turbine casing, at D Deck level, about 6 m above the waterline. They took steam from three boiler rooms through their own pipe and kept some of the lights on if the main dynamos stopped. The position comes from the 1912 British report; the design is a reconstruction. You climb to them by the turbine room stairs, the same ones that led to the fourth funnel.","Dos grupos de 30 kW estaban en una plataforma alta, en el hueco de la turbina, al nivel de la cubierta D, unos 6 m sobre la línea de flotación. Recibían vapor de tres salas de calderas por un tubo propio y mantenían parte de las luces si los dinamos principales se detenían. La posición viene del informe británico de 1912; el diseño es reconstrucción. Se sube por la escalera de la sala de la turbina, la misma de la cuarta chimenea.","Bhí dhá thacar 30 kW ar ardán ard i gcásáil an tuirbín, ar leibhéal dheic D, timpeall 6 m os cionn na huisclíne. Fuair siad gal ó thrí sheomra coirí trína bpíopa féin agus choinnigh siad cuid de na soilse ar lasadh dá stopfadh na príomhdhineamónna. Ó thuarascáil Bhriotanach 1912 a thagann an suíomh; is athchruthú é an dearadh. Téitear suas ar staighre sheomra an tuirbín, an ceann céanna a théann chuig an gceathrú simléar."],
 "Câmaras frigoríficas (porão, ré)": ["Refrigerated stores (hold, aft)","Cámaras frigoríficas (bodega, popa)","Stórais chuisnithe (coimeádán, chun deiridh)"],
 "Sala dos dínamos principais (a ré da turbina)": ["Main dynamo room (aft of the turbine)","Sala de dinamos principales (a popa de la turbina)","Príomhsheomra na ndineamó (taobh thiar den tuirbín)"],
 "Abaixo do convés G, o Titanic tinha seis porões de carga a vante e um a ré. Este é o porão entre as anteparas estanques de vante do modelo (x 82 a 98 m), por onde passa o túnel dos foguistas, como no navio: nenhuma fonte consultada mostra porta entre o túnel e o porão; a porta de aço a boreste foi posta aqui só para dar acesso à visita, no padrão das portas estanques de dobradiça do navio. Costado com cavernas e sarrafos de carga, piso de tábuas sobre o fundo duplo e, no teto, a escotilha de carga, mostrada aberta até a proa, com o tronco que atravessa os conveses, como nos dias de embarque; no mar ela ficava coberta. A carga mostra categorias reais do manifesto, com os consignatários: vinho de Acker, Merrall & Condit, borracha de Baring Brothers, canetas da Spencerian Pen Co. e rolos de linóleo. Altura do convés de cima, arrumação e quantidades são reconstrução; a iluminação é de exposição.": ["Below G Deck, Titanic had six cargo holds forward and one aft. This is the hold between the model’s forward watertight bulkheads (x 82 to 98 m), through which the firemen’s passage runs, as on the ship: no source consulted shows a door between the passage and the hold; the steel door on the starboard side was added here only to give visitors access, in the style of the ship’s hinged watertight doors. Framed shell with cargo battens, a plank floor over the double bottom and, overhead, the cargo hatch, shown open up to the bow deck, with the trunk running through the decks, as on loading days; at sea it was covered. The cargo shows real categories from the manifest, with their consignees: wine for Acker, Merrall & Condit, rubber for Baring Brothers, pens for the Spencerian Pen Co. and rolls of linoleum. The height of the deck above, the stowage and the quantities are reconstruction; the lighting is for display.","Bajo la cubierta G, el Titanic tenía seis bodegas de carga a proa y una a popa. Esta es la bodega entre los mamparos estancos de proa del modelo (x 82 a 98 m), por donde pasa el túnel de los fogoneros, como en el barco: ninguna fuente consultada muestra una puerta entre el túnel y la bodega; la puerta de acero a estribor se puso aquí solo para dar acceso a la visita, al estilo de las puertas estancas con bisagras del barco. Costado con cuadernas y listones de carga, piso de tablas sobre el doble fondo y, en el techo, la escotilla de carga, mostrada abierta hasta la proa, con el tronco que atraviesa las cubiertas, como en los días de carga; en el mar iba cubierta. La carga muestra categorías reales del manifiesto, con sus consignatarios: vino de Acker, Merrall & Condit, caucho de Baring Brothers, plumas de la Spencerian Pen Co. y rollos de linóleo. La altura de la cubierta superior, la estiba y las cantidades son reconstrucción; la iluminación es de exposición.","Faoi bhun deic G, bhí sé choimeádán lastais chun tosaigh ag an Titanic agus ceann amháin chun deiridh. Seo an coimeádán idir ballaí uiscedhíonacha tosaigh an mhúnla (x 82 go 98 m), a ritheann tollán na stócálaithe tríd, mar a bhí ar an long: ní léiríonn aon fhoinse a ceadaíodh doras idir an tollán agus an coimeádán; cuireadh an doras cruach ar an deasbhord anseo chun rochtain a thabhairt do chuairteoirí amháin, i stíl dhoirse uiscedhíonacha inste na loinge. Cliathán le creatanna agus slatanna lastais, urlár clár os cionn an dúbailtbhoinn agus, thuas, an haiste lastais, le feiceáil oscailte suas go dtí an tosach, leis an sloc a théann trí na deiceanna, mar a bhíodh ar laethanta lódála; ar an bhfarraige bhí sí clúdaithe. Taispeánann an lasta catagóirí fíora ón liosta lastais, lena gcoinsíní: fíon do Acker, Merrall & Condit, rubar do Baring Brothers, pinn don Spencerian Pen Co. agus rollaí líonóil. Is atógáil iad airde an deic thuas, socrú an lasta agus na méideanna; is solas taispeántais atá ann."],
 "Sob o tombadilho ficava a entrada principal da 3ª classe, com a escada que descia até o convés G. A ré dela, lado a lado, a sala geral (boreste), com paredes de pinho pintado de branco e bancos, onde as famílias passavam o dia, e a sala de fumar (bombordo), dos homens. As duas salas são os cenários já existentes do museu, agora encaixados no lugar delas no navio. As fontes divergem quanto ao nome do convés (o relatório britânico fala em convés B; os planos e a Encyclopedia Titanica, em convés C). As portas de aço do tombadilho seguem a pintura das anteparas, branca em cima e marrom embaixo: nenhuma fonte consultada confirma portas pretas para a 3ª classe. Dimensões, a posição das portas entre a entrada e as salas e os acabamentos são reconstrução.": ["Under the poop deck was the main third-class entrance, with the stair leading down to G Deck. Aft of it, side by side, were the general room (starboard), with white-painted pine walls and benches, where families spent the day, and the smoking room (port), for the men. Both rooms are the museum’s existing scenes, now fitted into their place on the ship. Sources differ on the name of the deck (the British report says B Deck; the plans and Encyclopedia Titanica, C Deck). The steel doors of the poop follow the bulkhead paint, white above and brown below: no source consulted confirms black doors for third class. Dimensions, the position of the doors between the entrance and the rooms, and the finishes are reconstruction.","Bajo la toldilla estaba la entrada principal de tercera clase, con la escalera que bajaba hasta la cubierta G. A popa de ella, una junto a otra, la sala general (estribor), con paredes de pino pintado de blanco y bancos, donde las familias pasaban el día, y el salón de fumar (babor), de los hombres. Las dos salas son los escenarios ya existentes del museo, ahora encajados en su lugar en el barco. Las fuentes discrepan sobre el nombre de la cubierta (el informe británico habla de cubierta B; los planos y la Encyclopedia Titanica, de cubierta C). Las puertas de acero de la toldilla siguen la pintura de los mamparos, blanca arriba y marrón abajo: ninguna fuente consultada confirma puertas negras para la tercera clase. Las dimensiones, la posición de las puertas entre la entrada y las salas y los acabados son reconstrucción.","Faoin deic deiridh bhí príomhbhealach isteach an tríú grád, leis an staighre síos go deic G. Taobh thiar de, taobh le taobh, bhí an seomra ginearálta (deis), le ballaí péine péinteáilte bán agus binsí, áit ar chaith teaghlaigh an lá, agus an seomra tobac (clé), do na fir. Is iad an dá sheomra radhairc atá ag an músaem cheana, curtha anois ina n-áit ar an long. Ní réitíonn na foinsí ar ainm an deic (deir tuarascáil na Breataine deic B; na pleananna agus Encyclopedia Titanica, deic C). Leanann doirse cruach an deic deiridh péint na mballaí, bán thuas agus donn thíos: ní dheimhníonn aon fhoinse a ceadaíodh doirse dubha don tríú grád. Is atógáil iad na toisí, suíomh na ndoirse idir an bealach isteach agus na seomraí, agus an chríochnú."],
 "Portas de embarque": ["Boarding doors","Puertas de embarque","Doirse bordála"],
 "Portas de embarque (vante)": ["Boarding doors (forward)","Puertas de embarque (proa)","Doirse bordála (chun tosaigh)"],
 "Portas de embarque (ré)": ["Boarding doors (aft)","Puertas de embarque (popa)","Doirse bordála (chun deiridh)"],
 "Localização no Titanic": ["Location on the Titanic","Ubicación en el Titanic","Suíomh ar an Titanic"],
 "Vista do mapa": ["Map view","Vista del mapa","Amharc na léarscáile"],
 "Lateral": ["Side","Lateral","Taobh"],
 "Superior": ["Top","Superior","Barr"],
 "Convés atual · Você está aqui": ["Current deck · You are here","Cubierta actual · Estás aquí","Deic reatha · Tá tú anseo"],
 "Portas de embarque dos passageiros": ["Passenger boarding doors","Puertas de embarque de los pasajeros","Doirse bordála na bpaisinéirí"],
 "Portas de embarque da 1ª classe": ["First-class boarding doors","Puertas de embarque de 1.ª clase","Doirse bordála na chéad ghráid"],
 "Portas de embarque da 2ª e da 3ª classe (ré)": ["Second- and third-class boarding doors (aft)","Puertas de embarque de 2.ª y 3.ª clase (popa)","Doirse bordála an dara agus an tríú grád (chun deiridh)"],
 "Portas de embarque da 3ª classe (vante)": ["Third-class boarding doors (forward)","Puertas de embarque de 3.ª clase (proa)","Doirse bordála an tríú grád (chun tosaigh)"],
 "Porta de embarque: toque para abrir ou fechar": ["Boarding door: tap to open or close","Puerta de embarque: toca para abrir o cerrar","Doras bordála: tapáil chun é a oscailt nó a dhúnadh"],
 "Passagem de embarque da 2ª e da 3ª classe (convés E, ré)": ["Second- and third-class boarding passage (E deck, aft)","Pasaje de embarque de 2.ª y 3.ª clase (cubierta E, popa)","Pasáiste bordála an dara agus an tríú grád (deic E, chun deiridh)"],
 "Passagem de embarque da 3ª classe (convés E, vante)": ["Third-class boarding passage (E deck, forward)","Pasaje de embarque de 3.ª clase (cubierta E, proa)","Pasáiste bordála an tríú grád (deic E, chun tosaigh)"],
 "Passagem de embarque (convés E, ré)": ["Boarding passage (E deck, aft)","Pasaje de embarque (cubierta E, popa)","Pasáiste bordála (deic E, chun deiridh)"],
 "Passagem de embarque (convés E, vante)": ["Boarding passage (E deck, forward)","Pasaje de embarque (cubierta E, proa)","Pasáiste bordála (deic E, chun tosaigh)"],
 "Nos dois bordos, ao lado da Grande Escadaria, vestíbulos com portas duplas no casco davam direto na sala de recepção. Uma grade de ferro forjado ficava à frente das portas. O relatório britânico de 1912 fala em duas portas próximas uma da outra em cada bordo; o museu mostra um vão de duas folhas por bordo. No museu elas abrem ao toque e mostram o mar; o desenho das folhas e da grade é reconstrução.": ["On both sides of the ship, beside the Grand Staircase, vestibules with double doors in the hull led straight into the reception room. A wrought-iron grille stood in front of the doors. The 1912 British report speaks of two doors close together on each side; the museum shows one opening with two leaves per side. In the museum they open at a tap and show the sea; the design of the doors and grille is a reconstruction.","En ambas bandas, junto a la Gran Escalera, unos vestíbulos con puertas dobles en el casco daban directamente a la sala de recepción. Una reja de hierro forjado quedaba delante de las puertas. El informe británico de 1912 habla de dos puertas próximas entre sí en cada banda; el museo muestra un vano de dos hojas por banda. En el museo se abren al tocarlas y muestran el mar; el diseño de las hojas y de la reja es una reconstrucción.","Ar dhá thaobh na loinge, in aice leis an Staighre Mór, bhí forsheomraí le doirse dúbailte sa chabhail a d'oscail díreach isteach sa seomra fáiltithe. Bhí greille iarainn saoirsithe os comhair na ndoirse. Luann tuarascáil na Breataine ó 1912 dhá dhoras gar dá chéile ar gach taobh; taispeánann an músaem oscailt amháin le dhá chomhla ar gach taobh. Sa mhúsaem osclaíonn siad le tapáil agus taispeánann siad an fharraige; is athchruthú é dearadh na ndoirse agus na greille."],
 "Passagem de cerca de 2,7 m de largura que atravessava o navio e terminava em portas no casco. O relatório britânico de 1912 diz que o lado de bombordo era da 3ª classe e o de boreste, da 2ª, com uma porta entre as partes. A escadaria da 2ª classe ficava ali. O desenho das portas é reconstrução.": ["A passage about 2.7 m wide that crossed the ship and ended in doors in the hull. The 1912 British report says the port side was for third class and the starboard side for second, with a door between the two parts. The second-class staircase was there. The design of the doors is a reconstruction.","Pasaje de unos 2,7 m de ancho que atravesaba el barco y terminaba en puertas en el casco. El informe británico de 1912 dice que el lado de babor era de 3.ª clase y el de estribor, de 2.ª, con una puerta entre ambas partes. La escalera de 2.ª clase estaba allí. El diseño de las puertas es una reconstrucción.","Pasáiste timpeall 2.7 m ar leithead a chuaigh trasna na loinge agus a chríochnaigh ag doirse sa chabhail. Deir tuarascáil na Breataine ó 1912 gur leis an tríú grád an taobh clé agus leis an dara grád an taobh deas, le doras idir an dá chuid. Bhí staighre an dara grád ann. Is athchruthú é dearadh na ndoirse."],
 "Passagem de bordo a bordo na área de vante da 3ª classe, com 2,7 m de largura nas pontas e 4,6 m no centro, e portas no casco. Dela se chega ao pé das duas escadas de ré do espaço aberto da 3ª classe, no convés D. O desenho das portas é reconstrução.": ["A passage from side to side in the forward third-class area, 2.7 m wide at the ends and 4.6 m at the centre, with doors in the hull. It leads to the foot of the two after stairs of the third-class open space, on D Deck. The design of the doors is a reconstruction.","Pasaje de banda a banda en la zona de proa de 3.ª clase, de 2,7 m de ancho en los extremos y 4,6 m en el centro, con puertas en el casco. Desde él se llega al pie de las dos escaleras de popa del espacio abierto de 3.ª clase, en la cubierta D. El diseño de las puertas es una reconstrucción.","Pasáiste ó thaobh go taobh i limistéar tosaigh an tríú grád, 2.7 m ar leithead ag na cinn agus 4.6 m sa lár, le doirse sa chabhail. Tá bun an dá staighre deiridh ó spás oscailte an tríú grád, ar dheic D, in aice leis. Is athchruthú é dearadh na ndoirse."],
 "Conveses e exterior": ["Decks and exterior","Cubiertas y exterior","Deiceanna agus taobh amuigh"],
 "Ponte e telegrafia": ["Bridge and wireless","Puente y telegrafía","Droichead agus raidió"],
 "O telégrafo da ponte transmitia ordens; quem as executava eram os maquinistas. Na sala de rádio, Jack Phillips (25 anos) e Harold Bride (22) eram empregados da Marconi, não da White Star. O indicativo do Titanic era MGY.": ["The bridge telegraph passed on orders; the engineers carried them out. In the wireless room, Jack Phillips (25) and Harold Bride (22) were employed by Marconi, not by White Star. Titanic's call sign was MGY.","El telégrafo del puente transmitía órdenes; quienes las ejecutaban eran los maquinistas. En la sala de radio, Jack Phillips (25 años) y Harold Bride (22) eran empleados de Marconi, no de White Star. El indicativo del Titanic era MGY.","Sheol teileagraf an droichid na horduithe; ba iad na hinnealtóirí a chuir i gcrích iad. Sa seomra raidió, bhí Jack Phillips (25) agus Harold Bride (22) fostaithe ag Marconi, ní ag White Star. MGY an comhartha glaonna a bhí ag an Titanic."],
 "324 passageiros na viagem inaugural. Camarotes e suítes nos conveses B a E e salões nos conveses A, B e D. A Grande Escadaria era a peça central: carvalho, ferro forjado, relógio entalhado e cúpula de vidro; a escadaria de ré, entre a 3ª e a 4ª chaminés, repetia o estilo com menos ornamento.": ["324 passengers on the maiden voyage. Staterooms and suites on decks B to E, public rooms on decks A, B and D. The Grand Staircase was the centrepiece: oak, wrought iron, carved clock and glass dome; the aft staircase, between the 3rd and 4th funnels, repeated the style with less ornament.","324 pasajeros en el viaje inaugural. Camarotes y suites en las cubiertas B a E y salones en las cubiertas A, B y D. La Gran Escalera era la pieza central: roble, hierro forjado, reloj tallado y cúpula de vidrio; la escalera de popa, entre la 3ª y la 4ª chimeneas, repetía el estilo con menos ornamento.","324 paisinéir ar an gcéad turas. Cábáin agus sraitheanna ar dheiceanna B go E, seomraí poiblí ar dheiceanna A, B agus D. Ba é an Mórstaighre an phríomhphíosa: dair, iarann saoirsithe, clog snoite agus cruinneachán gloine; bhí an stíl chéanna ar an staighre deiridh, idir an 3ú agus an 4ú simléar, le níos lú maisiúcháin."],
 "Camarote": ["Stateroom","Camarote","Cábán"],
 "Cabine": ["Cabin","Cabina","Cábán"],
 "Escadaria e elevador": ["Staircase and lift","Escalera y ascensor","Staighre agus ardaitheoir"],
 "Entrada e escada (popa)": ["Entrance and stairs (stern)","Entrada y escalera (popa)","Bealach isteach agus staighre (deireadh)"],
 "Tripulação e carga": ["Crew and cargo","Tripulación y carga","Criú agus lasta"],
 "Foguistas, carvoeiros e marinheiros moravam na proa e chegavam às caldeiras por escadas em espiral e um túnel, sem passar pelas áreas de passageiros.": ["Firemen, trimmers and seamen lived in the bow; the firemen reached the boilers by spiral stairs and a tunnel, without crossing passenger areas.","Fogoneros, paleros y marineros vivían en la proa; los fogoneros llegaban a las calderas por escaleras de caracol y un túnel, sin pasar por las zonas de pasajeros.","Bhí na fir dóiteáin, na fir ghuail agus na mairnéalaigh ina gcónaí i dtosach na loinge; shroich na fir dóiteáin na coirí trí staighrí bíse agus tollán, gan dul trí limistéir na bpaisinéirí."],
 "Scotland Road e alojamentos": ["Scotland Road and quarters","Scotland Road y alojamientos","Scotland Road agus lóistín"],
 "Cozinha e refeitórios": ["Galley and mess rooms","Cocina y comedores","Cistin agus seomraí bia"],
 "Molinete das âncoras": ["Anchor windlass","Molinete de las anclas","Uinlis na n-ancairí"],
 "Escovéns e hastes das âncoras": ["Hawsepipes and anchor shanks","Escobenes y cañas de las anclas","Píopaí cábla agus loirgní na n-ancairí"],
 "Porão de carga": ["Cargo hold","Bodega de carga","Lastlann"],
 "Renault no porão": ["Renault in the hold","Renault en la bodega","Renault sa lastlann"],
 "Máquinas e caldeiras": ["Engines and boilers","Máquinas y calderas","Innill agus coirí"],
 "Do carvão ao movimento: 29 caldeiras, 159 fornalhas e mais de 600 t de carvão por dia alimentavam duas máquinas de tripla expansão, nos hélices laterais, e uma turbina no hélice central, movida pelo vapor que as máquinas já tinham usado.": ["From coal to motion: 29 boilers, 159 furnaces and over 600 t of coal a day fed two triple-expansion engines, on the wing propellers, and a turbine on the centre propeller, driven by steam the engines had already used.","Del carbón al movimiento: 29 calderas, 159 hornos y más de 600 t de carbón al día alimentaban dos máquinas de triple expansión, en las hélices laterales, y una turbina en la hélice central, movida por el vapor que las máquinas ya habían usado.","Ó ghual go gluaiseacht: chothaigh 29 coire, 159 foirnéis agus breis is 600 t guail sa lá dhá inneall trífhorbartha, ar na liáin taobh, agus tuirbín ar an lián láir, á thiomáint ag gal a bhí úsáidte cheana ag na hinnill."],
 "Vista geral das máquinas": ["Engines overview","Vista general de las máquinas","Radharc ar na hinnill"],
 "Vista geral das caldeiras": ["Boilers overview","Vista general de las calderas","Radharc ar na coirí"],
 "Segurança e estrutura": ["Safety and structure","Seguridad y estructura","Sábháilteacht agus struchtúr"],
 "Plantas dos conveses": ["Deck plans","Planos de las cubiertas","Pleananna na ndeiceanna"],
 "Curiosidades": ["Did you know?","Curiosidades","An raibh a fhios agat?"],
 "Peças e detalhes": ["Parts and details","Piezas y detalles","Páirteanna agus sonraí"],
 "Comparar as classes": ["Compare the classes","Comparar las clases","Cuir na ranganna i gcomparáid"],
 "Molinete": ["Windlass","Molinete","Uinlis"],
 "Baixar": ["Lower","Bajar","Ísligh"],
 "Recolher": ["Raise","Recoger","Ardaigh"],
 "Ver por fora": ["View from outside","Ver desde fuera","Féach ón taobh amuigh"],
 "Comando das âncoras": ["Anchor control","Mando de las anclas","Rialú na n-ancairí"],
 "Sobre a lâmpada de sinais": ["About the signal lamp","Sobre la lámpara de señales","Faoin lampa comharthaíochta"],
 "Digite sua mensagem": ["Type your message","Escribe tu mensaje","Clóscríobh do theachtaireacht"],
 "Mensagem": ["Message","Mensaje","Teachtaireacht"],
 "A lâmpada envia pontos e traços pela luz, não por rádio. O quarto oficial Joseph Boxhall relatou que tentou chamar outro navio com a lâmpada de sinais. “Come at once, we are sinking” (venham já, estamos afundando) é a mensagem que ele contou ter enviado; o relatório britânico de 1912 registra “Come at once, we have struck a berg” (venham já, batemos num iceberg). “AA AA AA” era a chamada para um navio ainda não identificado. “CQD”, “SOS” e “MGY” foram usados no rádio, e estão aqui só para experimentar na luz. A forma, o suporte e a operação neste museu são uma reconstrução interpretativa.": ["The lamp sends dots and dashes by light, not by radio. Fourth Officer Joseph Boxhall reported that he tried to call another ship with the signal lamp. “Come at once, we are sinking” is the message he said he sent; the 1912 British report records “Come at once, we have struck a berg”. “AA AA AA” was the call to a ship not yet identified. “CQD”, “SOS” and “MGY” were used on the wireless, and are here only to try out by light. The shape, mounting and operation in this museum are an interpretive reconstruction.","La lámpara envía puntos y rayas mediante la luz, no por radio. El cuarto oficial Joseph Boxhall contó que intentó llamar a otro barco con la lámpara de señales. “Come at once, we are sinking” (vengan enseguida, nos hundimos) es el mensaje que dijo haber enviado; el informe británico de 1912 recoge “Come at once, we have struck a berg” (vengan enseguida, hemos chocado con un iceberg). “AA AA AA” era la llamada a un barco aún no identificado. “CQD”, “SOS” y “MGY” se usaron en la radio, y están aquí solo para probarlos con la luz. La forma, el soporte y el funcionamiento en este museo son una reconstrucción interpretativa.","Seolann an lampa poncanna agus daiseanna le solas, ní le raidió. Thuairiscigh an Ceathrú hOifigeach Joseph Boxhall gur thriail sé glaoch ar long eile leis an lampa comharthaíochta. “Come at once, we are sinking” (tagaigí láithreach, táimid ag dul faoi) an teachtaireacht a dúirt sé gur sheol sé; taifeadann tuarascáil na Breataine 1912 “Come at once, we have struck a berg” (tagaigí láithreach, bhuaileamar cnoc oighir). Glaoch ar long nár aithníodh fós ab ea “AA AA AA”. Úsáideadh “CQD”, “SOS” agus “MGY” ar an raidió, agus níl siad anseo ach le triail le solas. Is athchruthú léirmhínitheach iad an cruth, an taca agus an oibriú sa mhúsaem seo."],
 "Comando do molinete": ["Windlass control","Mando del molinete","Rialú na huinlise"],
 "Tocar com os músicos": ["Play with the musicians","Tocar con los músicos","Seinn leis na ceoltóirí"],
 "Pique de vante": ["Forepeak","Pique de proa","Rinn tosaigh"],
 "Sala dos dínamos": ["Dynamo room","Sala de dinamos","Seomra na ndineamónna"],
 "Túnel dos eixos": ["Shaft tunnel","Túnel de los ejes","Tollán na seaftaí"],
 "Compartimento de ré": ["After compartment","Compartimento de popa","Urrann deiridh"],
 "Pique de ré": ["Afterpeak","Pique de popa","Rinn deiridh"],
 "Porão 1": ["Hold 1","Bodega 1","Lastlann 1"],
 "Porão 2": ["Hold 2","Bodega 2","Lastlann 2"],
 "Porão 3": ["Hold 3","Bodega 3","Lastlann 3"],
 "Sala de caldeiras 1": ["Boiler room 1","Sala de calderas 1","Seomra coirí 1"],
 "Sala de caldeiras 2": ["Boiler room 2","Sala de calderas 2","Seomra coirí 2"],
 "Sala de caldeiras 3": ["Boiler room 3","Sala de calderas 3","Seomra coirí 3"],
 "Sala de caldeiras 4": ["Boiler room 4","Sala de calderas 4","Seomra coirí 4"],
 "Sala de caldeiras 5": ["Boiler room 5","Sala de calderas 5","Seomra coirí 5"],
 "Sala de caldeiras 6": ["Boiler room 6","Sala de calderas 6","Seomra coirí 6"],
 "Cadeiras de convés": ["Deck chairs","Hamacas de cubierta","Cathaoireacha deice"],
 "Espreguiçadeiras dobráveis de teca com palhinha, que os passageiros alugavam para descansar ao ar livre, muitas vezes com uma manta. Os bancos de ripas de teca com pés de bronze eram de uso livre. O tipo das peças é documentado; a quantidade e a arrumação em cada convés são reconstrução.": ["Folding teak and cane chairs that passengers rented to rest in the open air, often with a rug. The teak slat benches with bronze supports were free to use. The types are documented; how many there are and how they are arranged on each deck is a reconstruction.","Hamacas plegables de teca y rejilla que los pasajeros alquilaban para descansar al aire libre, muchas veces con una manta. Los bancos de listones de teca con pies de bronce eran de uso libre. El tipo de las piezas está documentado; la cantidad y la disposición en cada cubierta son una reconstrucción.","Cathaoireacha infhillte téice agus cána a ligeadh ar cíos do phaisinéirí le scíth a ligean faoin aer, go minic le pluid. Bhí na binsí lataí téice le cosa cré-umha saor in aisce. Tá cineál na mball doiciméadaithe; athchruthú is ea an líon agus an leagan amach ar gach deic."],
 "Toque num compartimento": ["Tap a compartment","Toca un compartimento","Tapáil urrann"],
 "aberto ao mar": ["open to the sea","abierto al mar","oscailte don fharraige"],
 "seco": ["dry","seco","tirim"],
 "O telégrafo de ordens liga a ponte à casa de máquinas por cabos e correntes, dentro do navio. A telegrafia sem fio Marconi envia ondas de rádio pela antena a outros navios e a estações em terra. “CQD” era o pedido de socorro da Marconi; “SOS” era o sinal internacional mais recente. Na noite de 14 para 15 de abril Phillips usou os dois. “MGY” era o indicativo do Titanic. Phillips morreu no naufrágio; Bride sobreviveu.": ["The order telegraph links the bridge to the engine room by wires and chains, inside the ship. Marconi wireless telegraphy sends radio waves from the aerial to other ships and to shore stations. “CQD” was Marconi’s distress call; “SOS” was the newer international signal. On the night of 14 to 15 April Phillips used both. “MGY” was Titanic’s call sign. Phillips died in the sinking; Bride survived.","El telégrafo de órdenes une el puente con la sala de máquinas mediante cables y cadenas, dentro del barco. La telegrafía sin hilos Marconi envía ondas de radio por la antena a otros buques y a estaciones en tierra. “CQD” era la llamada de socorro de Marconi; “SOS” era la señal internacional más reciente. En la noche del 14 al 15 de abril Phillips usó ambas. “MGY” era el indicativo del Titanic. Phillips murió en el naufragio; Bride sobrevivió.","Ceanglaíonn an teileagraf orduithe an droichead le seomra na n-inneall le cáblaí agus slabhraí, laistigh den long. Seolann teileagrafaíocht gan sreang Marconi tonnta raidió ón aeróg chuig longa eile agus stáisiúin ar tír. Ba é “CQD” glao guaise Marconi; ba é “SOS” an comhartha idirnáisiúnta ba nua. Oíche an 14–15 Aibreán d’úsáid Phillips an dá cheann. Ba é “MGY” comhartha glao an Titanic. Cailleadh Phillips sa longbhriseadh; tháinig Bride slán."],
 "O que é: estatueta de bronze de um menino alado com uma tocha elétrica. Onde ficava: no pilar do corrimão central, ao pé da escada, no convés A. Para que servia: iluminava a escada e recebia quem descia do convés dos Botes. Fotografias: não se conhece nenhuma da escadaria do Titanic; a aparência vem do Olympic, o navio gêmeo. Nos destroços: em 1987 foi recuperado um querubim menor, de outro lance, sem a tocha e sem o pé esquerdo; do grande, só a base. Inspiração: lembra os meninos com tocha de Pierre Granier, em Versalhes. Nesta visita: a escultura é uma reconstrução artística.": ["What it is: a bronze statuette of a winged boy holding an electric torch. Where it stood: on the newel post of the central handrail, at the foot of the stairs on A Deck. What it was for: it lit the stairs and greeted those coming down from the Boat Deck. Photographs: none of Titanic’s staircase is known; the look comes from Olympic, the sister ship. In the wreck: in 1987 a smaller cherub from another flight was recovered, without its torch and left foot; of the large one, only the base. Inspiration: it recalls Pierre Granier’s torch-bearing children at Versailles. On this visit: the sculpture is an artistic reconstruction.","Qué es: una estatuilla de bronce de un niño alado con una antorcha eléctrica. Dónde estaba: en el pilar del pasamanos central, al pie de la escalera, en la cubierta A. Para qué servía: iluminaba la escalera y recibía a quien bajaba de la cubierta de botes. Fotografías: no se conoce ninguna de la escalera del Titanic; el aspecto viene del Olympic, el buque gemelo. En el pecio: en 1987 se recuperó un querubín menor, de otro tramo, sin la antorcha ni el pie izquierdo; del grande, solo la base. Inspiración: recuerda a los niños con antorcha de Pierre Granier, en Versalles. En esta visita: la escultura es una reconstrucción artística.","Cad é: dealbh bheag chré-umha de bhuachaill sciathánach le tóirse leictreach. Cá raibh sé: ar phostán an ráille láir, ag bun an staighre, ar dheic A. Cén fáth: las sé an staighre agus d’fháiltigh sé roimh dhaoine ag teacht anuas ó dheic na mbád. Grianghraif: níl aon cheann de staighre an Titanic ar eolas; ón Olympic, an long chúpla, a thagann an chuma. Sa raic: in 1987 tógadh ceiribín níos lú, ó staighre eile, gan an tóirse ná an chos chlé; den cheann mór, an bonn amháin. Inspioráid: cuireann sé leanaí tóirse Pierre Granier i Versailles i gcuimhne. Ar an gcuairt seo: is athchruthú ealaíonta í an dealbh."],
 "Convés C · passeio de ré da 2ª classe": ["C Deck · second-class aft promenade","Cubierta C · paseo de popa de 2.ª clase","Deic C · promanáid deiridh an dara grád"],
 "Convés B · passeio": ["B Deck · promenade","Cubierta B · paseo","Deic B · promanáid"],
 "Passeio do convés B": ["B Deck promenade","Paseo de cubierta B","Promanáid dheic B"],
 "Passeio de ré do convés C": ["C Deck aft promenade","Paseo de popa de la cubierta C","Promanáid deiridh dheic C"],
 "Preparando a simulação": ["Preparing the simulation","Preparando la simulación","An insamhalta á hullmhú"],
 "Escolha onde a água entra e veja se o navio aguenta.": ["Choose where the water comes in and see if the ship can take it.","Elige por dónde entra el agua y mira si el barco aguanta.","Roghnaigh cá dtagann an t-uisce isteach agus féach an seasfaidh an long."],
 "1 na proa": ["1 at the bow","1 en la proa","1 ag an mbogha"],
 "2 na proa": ["2 at the bow","2 en la proa","2 ag an mbogha"],
 "4 na proa": ["4 at the bow","4 en la proa","4 ag an mbogha"],
 "5 na proa": ["5 at the bow","5 en la proa","5 ag an mbogha"],
 "2 no meio": ["2 amidships","2 en el centro","2 sa lár"],
 "Tirar a água": ["Remove the water","Sacar el agua","Bain an t-uisce"],
 "ou toque nos compartimentos": ["or tap the compartments","o toca los compartimentos","nó tapáil na hurranna"],
 "água na proa (m)": ["water at bow (m)","agua en proa (m)","uisce ag an mbogha (m)"],
 "água na popa (m)": ["water at stern (m)","agua en popa (m)","uisce ag an deireadh (m)"],
 "com água": ["with water","con agua","le huisce"],
 "O navio afunda. A água passa de um compartimento para o outro e não para mais.": ["The ship sinks. Water spills from one compartment to the next and does not stop.","El barco se hunde. El agua pasa de un compartimento a otro y ya no para.","Téann an long go tóin poill. Doirteann an t-uisce ó urrann go hurrann gan stad."],
 "A água está passando para o compartimento vizinho.": ["Water is spilling into the next compartment.","El agua está pasando al compartimento vecino.","Tá uisce ag doirteadh isteach sa chéad urrann eile."],
 "Navio intacto. Escolha onde a água entra.": ["Ship intact. Choose where the water comes in.","Barco intacto. Elige por dónde entra el agua.","Long slán. Roghnaigh cá dtagann an t-uisce isteach."],
 "A água está entrando. O navio baixa e inclina.": ["Water is coming in. The ship settles and tilts.","El agua está entrando. El barco baja y se inclina.","Tá uisce ag teacht isteach. Íslíonn agus claonann an long."],
 "O navio aguenta. A água parou de subir e ele continua flutuando.": ["The ship holds. The water has stopped rising and she stays afloat.","El barco aguanta. El agua dejó de subir y sigue a flote.","Seasann an long. Stop an t-uisce ag ardú agus fanann sí ar snámh."],
 "Anteparas: são as paredes que dividem o casco em 16 compartimentos. Água na proa e na popa: é o calado, a parte do casco que fica debaixo da água; o normal era 10,5 m.": ["Bulkheads: the walls that divide the hull into 16 compartments. Water at bow and stern: this is the draught, the part of the hull below the water; 10.5 m was normal.","Mamparos: son las paredes que dividen el casco en 16 compartimentos. Agua en proa y popa: es el calado, la parte del casco bajo el agua; lo normal era 10,5 m.","Bulcaeid: na ballaí a roinneann an chabhail ina 16 urrann. Uisce ag an mbogha agus ag an deireadh: is é seo an dréacht, an chuid den chabhail faoin uisce; 10.5 m ba ghnách."],
 "Como foi reconstituído": ["How it was reconstructed","Cómo se reconstruyó","Conas a athchruthaíodh é"],
 "A música do violino": ["The violin music","La música del violín","Ceol an veidhlín"],
 "A descida ao fundo": ["The descent to the seabed","El descenso al fondo","An titim go grinneall"],
 "Toques: clique (ou toque) nos objetos para vê-los reagir. No ginásio, o saco de pancada, as bicicletas, o remo, o cavalo e o camelo elétricos e os pesos; na quadra, a bola e as raquetes; nos quartos e salões, cortinas, guarda-roupas, travesseiros, cadeiras, malas, louça, copos e abajures; na cozinha da proa, panelas, chaleira e pia; na piscina, a água, as duchas e a escada de mármore, única entrada na água. As reações e os sons são interpretação do museu.": ["Touches: click (or tap) objects to see them react. In the gymnasium, the punchbag, the bicycles, the rowing machine, the electric horse and camel and the weights; in the squash court, the ball and the racquets; in cabins and public rooms, curtains, wardrobes, pillows, chairs, luggage, crockery, glasses and table lamps; in the forward galley, pots, the kettle and the sink; in the swimming bath, the water, the showers and the marble steps, the only way into the water. The reactions and sounds are the museum's interpretation.","Toques: haz clic (o toca) en los objetos para verlos reaccionar. En el gimnasio, el saco de boxeo, las bicicletas, el remo, el caballo y el camello eléctricos y las pesas; en la cancha, la pelota y las raquetas; en camarotes y salones, cortinas, armarios, almohadas, sillas, maletas, vajilla, copas y lámparas de mesa; en la cocina de proa, ollas, la tetera y el fregadero; en la piscina, el agua, las duchas y la escalera de mármol, única entrada al agua. Las reacciones y los sonidos son interpretación del museo.","Tadhaill: cliceáil (nó tapáil) ar na rudaí chun iad a fheiceáil ag freagairt. Sa ghiomnáisiam, an mála dornála, na rothair, an meaisín rámhaíochta, an capall agus an camall leictreach agus na meáchain; sa chúirt scuaise, an liathróid agus na raicéid; sna cábáin agus sna seomraí poiblí, cuirtíní, vardrúis, piliúir, cathaoireacha, bagáiste, gréithe, gloiní agus lampaí boird; i gcistin an bhogha, potaí, an citeal agus an doirteal; sa linn snámha, an t-uisce, na cithfholcadáin agus na céimeanna marmair, an t-aon bhealach isteach san uisce. Is léirmhíniú an mhúsaeim iad na freagairtí agus na fuaimeanna."],
 "Onde estou no navio": ["Where am I on the ship","Dónde estoy en el barco","Cá bhfuil mé ar an long"],
 "Posição no navio": ["Position on the ship","Posición en el barco","Suíomh ar an long"],
 "Popa": ["Stern","Popa","Deireadh"],
 "Castelo de proa": ["Forecastle","Castillo de proa","Caisleán tosaigh"],
 "Tombadilho de ré": ["Poop deck","Toldilla de popa","Deic na deireadh"],
 "Mastro de proa": ["Foremast","Palo de proa","Crann tosaigh"],
 "Porões e máquinas": ["Holds and machinery","Bodegas y máquinas","Boilg agus innealra"],
 "Convés A": ["A Deck","Cubierta A","Deic A"],
 "Convés B": ["B Deck","Cubierta B","Deic B"],
 "Convés C": ["C Deck","Cubierta C","Deic C"],
 "Convés D": ["D Deck","Cubierta D","Deic D"],
 "Convés E": ["E Deck","Cubierta E","Deic E"],
 "Convés F": ["F Deck","Cubierta F","Deic F"],
 "Convés G": ["G Deck","Cubierta G","Deic G"],
 "Corredor do convés A": ["A Deck corridor","Pasillo de la cubierta A","Dorchla dheic A"],
 "Corredores do convés C": ["C Deck corridors","Pasillos de la cubierta C","Dorchlaí dheic C"],
 "Corredor do convés A (boreste)": ["A Deck corridor (starboard)","Pasillo de la cubierta A (estribor)","Dorchla dheic A (deasbhord)"],
 "Escadaria de ré da 1ª classe (conveses A, B e C)": ["First-class aft staircase (A, B and C Decks)","Escalera de popa de primera clase (cubiertas A, B y C)","Staighre deiridh an chéad ghráid (deiceanna A, B agus C)"],
 "Corredores da 1ª classe (convés C)": ["First-class corridors (C Deck)","Pasillos de primera clase (cubierta C)","Dorchlaí an chéad ghráid (deic C)"],
 "Escadaria de vante da 1ª classe (conveses D, E e F)": ["First-class forward staircase (D, E and F Decks)","Escalera de proa de primera clase (cubiertas D, E y F)","Staighre tosaigh an chéad ghráid (deiceanna D, E agus F)"],
 "Escadaria de vante (conveses D, E e F)": ["Forward staircase (D, E and F Decks)","Escalera de proa (cubiertas D, E y F)","Staighre tosaigh (deiceanna D, E agus F)"],
 "Escada da quadra de squash (conveses D a G)": ["Squash court stairs (D to G Decks)","Escalera de la cancha de squash (cubiertas D a G)","Staighre na cúirte scuaise (deiceanna D go G)"],
 "Escada da quadra de squash": ["Squash court stairs","Escalera de la cancha de squash","Staighre na cúirte scuaise"],
 "Escada da 3ª classe (Scotland Road ao salão de jantar)": ["Third-class stairs (Scotland Road to the dining saloon)","Escalera de tercera clase (Scotland Road al comedor)","Staighre an tríú grád (Scotland Road go dtí an seomra bia)"],
 "Escada para o salão da 3ª classe": ["Stairs to the third-class saloon","Escalera al comedor de tercera clase","Staighre go seomra bia an tríú grád"],
 "Entrada da 3ª classe (popa)": ["Third-class entrance (stern)","Entrada de tercera clase (popa)","Bealach isteach an tríú grád (deireadh)"],
 "Convés C - corredores da 1ª classe": ["C Deck - first-class corridors","Cubierta C - pasillos de primera clase","Deic C - dorchlaí an chéad ghráid"],
 "Convés E - escada para a piscina e os banhos (F)": ["E Deck - stairs to the pool and baths (F)","Cubierta E - escalera a la piscina y los baños (F)","Deic E - staighre go dtí an linn agus na folcadáin (F)"],
 "Passarela elevada sobre o tombadilho, usada nas manobras de porto: dali um oficial via a popa e o cais, com roda de leme, bússola, telégrafos e telefone para a ponte de comando. Toque nos instrumentos para movê-los. O telégrafo de boreste transmite aqui ordens de cabos, e o de bombordo, ordens às máquinas: essa divisão e o texto das ordens de cabos são escolhas do museu, baseadas no uso comum da época, porque os mostradores do Titanic não foram confirmados.": ["Raised walkway over the poop, used in port manoeuvres: from there an officer could see the stern and the quay, with a steering wheel, compass, telegraphs and a telephone to the bridge. Touch the instruments to move them. Here the starboard telegraph sends mooring-line orders and the port one engine orders: this split and the wording of the line orders are the museum's choices, based on common practice of the time, because Titanic's dials have not been confirmed.","Pasarela elevada sobre la toldilla, usada en las maniobras de puerto: desde allí un oficial veía la popa y el muelle, con rueda de timón, compás, telégrafos y teléfono con el puente de mando. Toque los instrumentos para moverlos. El telégrafo de estribor transmite aquí órdenes de cabos y el de babor, órdenes a las máquinas: ese reparto y el texto de las órdenes de cabos son elecciones del museo, basadas en el uso común de la época, porque las esferas del Titanic no se han confirmado.","Siúlán ardaithe os cionn dheic an deiridh, a úsáideadh le linn ainlithe calafoirt: uaidh sin d'fheicfeadh oifigeach an deireadh agus an ché, le roth stiúrtha, compás, teileagraif agus teileafón chuig an droichead. Tadhaill na huirlisí chun iad a bhogadh. Anseo seolann teileagraf na deasbhoird orduithe rópaí agus teileagraf na clébhoird orduithe innill: is roghanna de chuid an mhúsaeim an roinnt seo agus foclaíocht na n-orduithe rópaí, bunaithe ar ghnáthnós na linne, mar níor deimhníodh diaileanna an Titanic."],
 "Ponte de atracação": ["Docking bridge","Puente de atraque","Droichead dugaireachta"],
 "Fotografia de época - navio gêmeo.": ["Period photograph - sister ship.","Fotografía de época - buque gemelo.","Grianghraf ón tréimhse - deirfiúrlong."],
 "Fotografia de época.": ["Period photograph.","Fotografía de época.","Grianghraf ón tréimhse."],
 "A Grande Escadaria do Olympic, no nível do convés dos Botes. Não se conhecem fotografias da escadaria do Titanic.": ["Olympic's Grand Staircase at Boat Deck level. No photographs of Titanic's staircase are known.","La Gran Escalera del Olympic, al nivel de la cubierta de botes. No se conocen fotografías de la escalera del Titanic.","Staighre Mór an Olympic, ag leibhéal dheic na mbád. Níl aon ghrianghraf de staighre an Titanic ar eolas."],
 "A piscina do Olympic. A do Titanic era muito parecida.": ["Olympic's swimming bath. Titanic's was very similar.","La piscina del Olympic. La del Titanic era muy parecida.","Linn snámha an Olympic. Bhí ceann an Titanic an-chosúil léi."],
 "Imagem catalogada no Wikimedia Commons como a piscina do Titanic.": ["Image catalogued on Wikimedia Commons as Titanic's swimming bath.","Imagen catalogada en Wikimedia Commons como la piscina del Titanic.","Íomhá atá cláraithe ar Wikimedia Commons mar linn snámha an Titanic."],
 "A sala de repouso dos banhos turcos do Olympic. A do Titanic tinha a mesma decoração, com arranjo próprio.": ["The cooling room of Olympic's Turkish baths. Titanic's had the same decoration, with its own layout.","La sala de reposo de los baños turcos del Olympic. La del Titanic tenía la misma decoración, con su propia disposición.","Seomra fuaraithe fholcadáin Thurcacha an Olympic. Bhí an maisiú céanna ag ceann an Titanic, le leagan amach dá chuid féin."],
 "Publicada por John Bernard Walker · domínio público": ["Published by John Bernard Walker · public domain","Publicada por John Bernard Walker · dominio público","Foilsithe ag John Bernard Walker · fearann poiblí"],
 "Atribuída a Francis Browne · domínio público": ["Attributed to Francis Browne · public domain","Atribuida a Francis Browne · dominio público","Curtha i leith Francis Browne · fearann poiblí"],
 "Autor desconhecido · domínio público": ["Unknown author · public domain","Autor desconocido · dominio público","Údar anaithnid · fearann poiblí"],
 "Sem ordem": ["No order","Sin orden","Gan ordú"],
 "Folgar cabos": ["Slack away","Lascar cabos","Scaoil na rópaí"],
 "Aguentar cabos": ["Hold on","Aguantar cabos","Coinnigh na rópaí"],
 "Virar cabos": ["Heave in","Virar cabos","Tarraing na rópaí"],
 "Dar volta aos cabos": ["Make fast","Amarrar cabos","Ceangail na rópaí"],
 "Largar cabos": ["Let go","Largar cabos","Lig na rópaí leo"],
 "Instrumentos de manobra": ["Steering instruments","Instrumentos de maniobra","Uirlisí ainlithe"],
 "Instrumentos": ["Instruments","Instrumentos","Uirlisí"],
 "Ver a história": ["See the history","Ver la historia","Féach an stair"],
 "a boreste": ["to starboard","a estribor","ar deasbhord"],
 "a bombordo": ["to port","a babor","ar clébhord"],
 "Agulha": ["Compass","Aguja","Compás"],
 "verdadeiro": ["true","verdadero","fíor"],
 "Leme a bombordo": ["Helm to port","Timón a babor","Stiúir ar clébhord"],
 "Leme a boreste": ["Helm to starboard","Timón a estribor","Stiúir ar deasbhord"],
 "Ordem anterior": ["Previous order","Orden anterior","Ordú roimhe seo"],
 "Próxima ordem": ["Next order","Orden siguiente","An chéad ordú eile"],
 "Ordem de cabos anterior": ["Previous line order","Orden de cabos anterior","Ordú rópaí roimhe seo"],
 "Próxima ordem de cabos": ["Next line order","Orden de cabos siguiente","An chéad ordú rópaí eile"],
 "Preparando a noite de 14 de abril": ["Preparing the night of 14 April","Preparando la noche del 14 de abril","Oíche an 14 Aibreán á hullmhú"],
 "Ponte": ["Bridge","Puente","Droichead"],
 "Mensagem em Morse": ["Morse message","Mensaje en Morse","Teachtaireacht Morse"],
 "Telegrafia a bordo": ["Telegraphy on board","Telegrafía a bordo","Teileagrafaíocht ar bord"],
 "Sobre a simulação": ["About the simulation","Acerca de la simulación","Maidir leis an ionsamhlúchán"],
 "Os três elevadores da 1ª classe ligavam os conveses A a E.": ["Three first-class lifts linked decks A through E.","Los tres ascensores de primera clase conectaban las cubiertas A a E.","Cheangail na trí ardaitheoir den chéad ghrád deiceanna A go E."],
 "com o navio em marcha, o rumo muda e a esteira se curva. A velocidade de giro é estimada.": ["under way, the heading changes and the wake curves. The turn rate is estimated.","con el barco en marcha, el rumbo cambia y la estela se curva. La velocidad de giro es estimada.","nuair atá an long ag gluaiseacht athraíonn a treo agus lúbann an lorg uisce. Is meastachán é an ráta casaidh."],
 "Visitar a proa": ["Visit the bow", "Visitar la proa", "Tabhair cuairt ar an bpró"],
 "Bússola padrão Kelvin": ["Kelvin standard compass", "Compás magistral Kelvin", "Compás caighdeánach Kelvin"],
 "Ir à escada": ["Go to the ladder", "Ir a la escalera", "Téigh go dtí an dréimire"],
 "Base do guindaste": ["Crane base", "Base de la grúa", "Bonn an chrainn tógála"],
"Saída de emergência: sala dos dínamos": ["Emergency exit: dynamo room", "Salida de emergencia: sala de dinamos", "Éalú éigeandála: seomra na ndineamónna"],
"Plataforma da bússola": ["Compass platform", "Plataforma del compás", "Ardán an chompáis"],
 "Observar bússola": ["View compass", "Ver brújula", "Féach ar an gcompás"],
 "Entre a segunda e a terceira chaminés, os oficiais usavam a bússola padrão para conferir o rumo e tomar marcações com o espelho azimutal.": ["Between the second and third funnels, officers used the standard compass to check the heading and take bearings with the azimuth mirror.", "Entre la segunda y la tercera chimenea, los oficiales usaban el compás magistral para comprobar el rumbo y tomar marcaciones con el espejo acimutal.", "Idir an dara agus an tríú simléar, d’úsáid na hoifigigh an compás caighdeánach chun an treo a sheiceáil agus chun treonna a thomhas leis an scáthán asamait."],
 "Magnético": ["Magnetic", "Magnético", "Maighnéadach"],
 "Verdadeiro": ["True", "Verdadero", "Fíor"],
 "Azimute": ["Azimuth", "Acimut", "Asamat"],
 "Mira de azimute": ["Azimuth sight", "Mira de acimut", "Radharc asamait"],
 "Gire a mira para tomar uma marcação.": ["Rotate the sight to take a bearing.", "Gira la mira para tomar una marcación.", "Cas an radharc chun treo a thomhas."],
 "Declinação estimada em 24° W · abril de 1912": ["Estimated variation 24° W · April 1912", "Declinación estimada de 24° W · abril de 1912", "Diallas measta 24° W · Aibreán 1912"],
 "O modelo 3D do navio não carregou. Recarregue a página para caminhar no convés.": ["The 3D ship could not load. Reload to walk on deck.", "No se pudo cargar el barco en 3D. Recarga la página para caminar por la cubierta.", "Níor lódáil an long 3T. Athlódáil an leathanach chun siúl ar an deic."],
 "O convés não carregou. Tente de novo.": ["The deck did not load. Please try again.", "La cubierta no se cargó. Inténtalo de nuevo.", "Níor lódáil an deic. Bain triail eile as."],
 "Reprodutor": ["Player", "Reproductor", "Seinnteoir"],
 "Trio": ["Trio", "Trío", "Tríréad"],
 "Modo livre": ["Free play", "Modo libre", "Mód saor"],
 "Sair e escutar": ["Leave and listen", "Salir y escuchar", "Fág agus éist"],
    "Música da cena": ["Scene music", "Música de la escena", "Ceol an radhairc"],
    "Recolher a música": ["Collapse the music", "Contraer la música", "Laghdaigh an ceol"],
    "Silenciar todos os sons": ["Mute all sounds", "Silenciar todos los sonidos", "Balbhaigh gach fuaim"],
    "Reativar todos os sons": ["Unmute all sounds", "Reactivar todos los sonidos", "Cuir gach fuaim ar siúl arís"],
    "Reativar a música": ["Unmute the music", "Reactivar la música", "Cuir an ceol ar siúl arís"],
    "O mudo do alto-falante silencia todos os sons do museu; ao desligá-lo, cada volume volta ao que era.": ["The speaker's mute silences every sound in the museum; when you turn it off, each volume returns to what it was.", "El silencio del altavoz apaga todos los sonidos del museo; al desactivarlo, cada volumen vuelve a ser el de antes.", "Balbhaíonn an callaire gach fuaim sa mhúsaem; nuair a mhúchtar an balbhú, filleann gach airde fuaime mar a bhí."],
    "Adiantar o desenho": ["Skip ahead in the drawing", "Adelantar el dibujo", "Brostaigh an líníocht"],
 "Violino 1": ["Violin 1", "Violín 1", "Veidhlín 1"],
 "Violino 2": ["Violin 2", "Violín 2", "Veidhlín 2"],
 "Tocar canções com o arco": ["Play songs with the bow", "Tocar canciones con el arco", "Seinn amhráin leis an mbogha"],
 "Sem parte para este instrumento": ["No part for this instrument", "Sin parte para este instrumento", "Níl páirt ag an uirlis seo"],
 "Sair": ["Exit", "Salir", "Scoir"],
 "Digite seu nome": [
  "Enter your name",
  "Escribe tu nombre",
  "Cuir isteach d’ainm"
 ],
 "Ex.: John Smith": [
  "e.g. John Smith",
  "p. ej. John Smith",
  "m.sh. John Smith"
 ],
 "Idioma": [
  "Language",
  "Idioma",
  "Teanga"
 ],
 "Alterar idioma": [
  "Change language",
  "Cambiar idioma",
  "Athraigh teanga"
 ],
 "Automático": [
  "Automatic",
  "Automático",
  "Uathoibríoch"
 ],
 "Idioma automático pela região e pelas preferências do navegador. A escolha manual fica salva neste dispositivo.": [
  "Automatic language uses your browser region and preferences. Your manual choice is saved on this device.",
  "El idioma automático usa la región y las preferencias del navegador. Tu elección manual se guarda en este dispositivo.",
  "Úsáideann an rogha uathoibríoch réigiún agus sainroghanna an bhrabhsálaí. Sábháiltear do rogha láimhe ar an ngléas seo."
 ],
 "Tradução em andamento: algumas descrições históricas ainda estão em português.": [
  "Translation in progress: some historical descriptions are still in Portuguese.",
  "Traducción en curso: algunas descripciones históricas siguen en portugués.",
  "Aistriúchán ar siúl: tá roinnt cur síos stairiúil fós i bPortaingéilis."
 ],
 "Explorar": [
  "Explore",
  "Explorar",
  "Taiscéal"
 ],
 "Buscar": [
  "Search",
  "Buscar",
  "Cuardaigh"
 ],
 "Navegar": [
  "Navigate",
  "Navegar",
  "Seol"
 ],
 "Rota": [
  "Route",
  "Ruta",
  "Bealach"
 ],
 "Naufrágio": [
  "Sinking",
  "Hundimiento",
  "Dul faoi"
 ],
 "Sobre": [
  "About",
  "Acerca de",
  "Maidir leis"
 ],
 "Navio": [
  "Ship",
  "Buque",
  "Long"
 ],
 "Blueprint": [
  "Blueprint",
  "Plano técnico",
  "Líníocht theicniúil"
 ],
 "Corte": [
  "Cutaway",
  "Corte",
  "Gearradh"
 ],
 "Explodido": [
  "Exploded view",
  "Vista explosionada",
  "Radharc scartha"
 ],
 "Conveses": [
  "Decks",
  "Cubiertas",
  "Deiceanna"
 ],
 "Inteiro": [
  "Whole",
  "Completo",
  "Iomlán"
 ],
 "Longit.": [
  "Longitudinal",
  "Longit.",
  "Fadaimseartha"
 ],
 "Transv.": [
  "Transverse",
  "Transv.",
  "Trasnach"
 ],
 "Horiz.": [
  "Horizontal",
  "Horiz.",
  "Cothrománach"
 ],
 "Posição do corte": [
  "Cut position",
  "Posición del corte",
  "Suíomh an ghearrtha"
 ],
 "Ficha": [
  "Fact sheet",
  "Ficha",
  "Bileog eolais"
 ],
 "Explorar o navio": [
  "Explore the ship",
  "Explorar el buque",
  "Taiscéal an long"
 ],
 "Navegação: telégrafo, leme e apito": [
  "Navigation: telegraph, rudder and whistle",
  "Navegación: telégrafo, timón y silbato",
  "Loingseoireacht: teileagraf, stiúir agus feadóg"
 ],
 "Telegrafia Marconi": [
  "Marconi telegraphy",
  "Telegrafía Marconi",
  "Teileagrafaíocht Marconi"
 ],
 "Compartimentos estanques": [
  "Watertight compartments",
  "Compartimentos estancos",
  "Urranna uiscedhíonacha"
 ],
 "Viagem inaugural": [
  "Maiden voyage",
  "Viaje inaugural",
  "Turas tosaigh"
 ],
 "As três classes": [
  "The three classes",
  "Las tres clases",
  "Na trí rang"
 ],
 "Planta do convés": [
  "Deck plan",
  "Plano de cubierta",
  "Plean an deice"
 ],
 "Gávea": [
  "Crow’s nest",
  "Cofa de vigía",
  "Nead na préachóige"
 ],
 "Sobre o modelo": [
  "About the model",
  "Acerca del modelo",
  "Maidir leis an tsamhail"
 ],
 "Elevador": [
  "Lift",
  "Ascensor",
  "Ardaitheoir"
 ],
 "Naufrágio · 14–15 de abril de 1912": [
  "Sinking · 14–15 April 1912",
  "Hundimiento · 14–15 de abril de 1912",
  "Dul faoi · 14–15 Aibreán 1912"
 ],
 "Sair do ambiente": [
  "Leave the room",
  "Salir del espacio",
  "Fág an seomra"
 ],
 "Caminhar em primeira pessoa": [
  "Walk in first person",
  "Caminar en primera persona",
  "Siúil sa chéad phearsa"
 ],
 "Sair da caminhada": [
  "Exit walking mode",
  "Salir del modo de caminar",
  "Scoir den mhód siúil"
 ],
 "Explorar a pé": [
  "Explore on foot",
  "Explorar a pie",
  "Taiscéal de shiúl na gcos"
 ],
 "Explorando a pé": [
  "Exploring on foot",
  "Explorando a pie",
  "Ag taiscéaladh de shiúl na gcos"
 ],
 "Visitar em 3D": [
  "Visit in 3D",
  "Visitar en 3D",
  "Tabhair cuairt in 3T"
 ],
 "Visitar ambiente 3D": [
  "Visit 3D room",
  "Visitar espacio 3D",
  "Tabhair cuairt ar sheomra 3T"
 ],
 "Enquadrar": [
  "Focus",
  "Encuadrar",
  "Dírigh"
 ],
 "Voltar": [
  "Back",
  "Volver",
  "Ar ais"
 ],
 "Este ambiente não abriu.": [
  "This area did not open.",
  "Este espacio no se abrió.",
  "Níor osclaíodh an limistéar seo."
 ],
 "Tentar de novo": [
  "Try again",
  "Intentar de nuevo",
  "Bain triail eile as"
 ],
 "Categorias": [
  "Categories",
  "Categorías",
  "Catagóirí"
 ],
 "Fichas": [
  "Fact sheets",
  "Fichas",
  "Bileoga eolais"
 ],
 "Buscar peça ou ambiente…": [
  "Search for an object or room…",
  "Buscar pieza o espacio…",
  "Cuardaigh réad nó seomra…"
 ],
 "Nada encontrado.": [
  "No results.",
  "Sin resultados.",
  "Gan torthaí."
 ],
 "Toque numa peça ou escolha um item em Explorar.": [
  "Tap an object or choose an item in Explore.",
  "Toca una pieza o elige un elemento en Explorar.",
  "Tapáil réad nó roghnaigh mír in Taiscéal."
 ],
 "Qualquer ambiente pode ser aberto daqui, sem percorrer o navio.": [
  "Open any available room here without walking through the ship.",
  "Abre cualquier espacio disponible sin recorrer el buque.",
  "Oscail aon seomra atá ar fáil gan siúl tríd an long."
 ],
 "Documentado": [
  "Documented",
  "Documentado",
  "Doiciméadaithe"
 ],
 "Reconstrução visual": [
  "Visual reconstruction",
  "Reconstrucción visual",
  "Athchruthú amhairc"
 ],
 "Simplificação": [
  "Simplified",
  "Simplificación",
  "Simpliú"
 ],
 "Cenário reconstruído": [
  "Reconstructed scene",
  "Escenario reconstruido",
  "Radharc athchruthaithe"
 ],
 "Como ler as fichas": [
  "How to read the fact sheets",
  "Cómo leer las fichas",
  "Conas na bileoga eolais a léamh"
 ],
 "Implementado nesta versão": [
  "Included in this version",
  "Incluido en esta versión",
  "Sa leagan seo"
 ],
 "Limites desta versão": [
  "Limitations of this version",
  "Límites de esta versión",
  "Teorainneacha an leagain seo"
 ],
 "Fontes para consulta": [
  "Reference sources",
  "Fuentes de consulta",
  "Foinsí tagartha"
 ],
 "Autoria": [
  "Author",
  "Autoría",
  "Údar"
 ],
 "Piano interativo": [
  "Interactive piano",
  "Piano interactivo",
  "Pianó idirghníomhach"
 ],
 "Música": [
  "Music",
  "Música",
  "Ceol"
 ],
 "Desenvolvido por Davi Caetano": [
  "Developed by Davi Caetano",
  "Desarrollado por Davi Caetano",
  "Forbartha ag Davi Caetano"
 ],
 "Contato profissional: LinkedIn": [
  "Professional contact: LinkedIn",
  "Contacto profesional: LinkedIn",
  "Teagmháil ghairmiúil: LinkedIn"
 ],
 "Criar ingresso": [
  "Create ticket",
  "Crear billete",
  "Cruthaigh ticéad"
 ],
 "Abrir gerador": [
  "Open generator",
  "Abrir generador",
  "Oscail an gineadóir"
 ],
 "Apito do navio": [
  "Ship’s whistle",
  "Silbato del buque",
  "Feadóg na loinge"
 ],
 "Tocar o sino": [
  "Ring the bell",
  "Tocar la campana",
  "Buail an clog"
 ],
 "Lançar foguete de sinalização": [
  "Launch signal rocket",
  "Lanzar cohete de señalización",
  "Scaoil roicéad comhartha"
 ],
 "Efeitos sonoros": [
  "Sound effects",
  "Efectos sonoros",
  "Maisíochtaí fuaime"
 ],
 "Volume dos efeitos sonoros": [
  "Sound effects volume",
  "Volumen de efectos sonoros",
  "Airde na maisíochtaí fuaime"
 ],
 "Silenciar os efeitos sonoros": [
  "Mute sound effects",
  "Silenciar efectos sonoros",
  "Balbhaigh na maisíochtaí fuaime"
 ],
 "Volume do som ambiente": [
  "Ambient sound volume",
  "Volumen del sonido ambiente",
  "Airde na fuaime comhthimpeallaí"
 ],
 "Silenciar o som ambiente": [
  "Mute ambient sound",
  "Silenciar sonido ambiente",
  "Balbhaigh an fhuaim chomhthimpeallach"
 ],
 "Dia / noite": [
  "Day / night",
  "Día / noche",
  "Lá / oíche"
 ],
 "Dia": [
  "Day",
  "Día",
  "Lá"
 ],
 "Noite": [
  "Night",
  "Noche",
  "Oíche"
 ],
 "Alternar blueprint / realista": [
  "Toggle blueprint / realistic",
  "Alternar plano / realista",
  "Athraigh idir líníocht agus radharc réalaíoch"
 ],
 "Reenquadrar": [
  "Reset view",
  "Reencuadrar",
  "Athshocraigh an radharc"
 ],
 "Pausar animação": [
  "Pause animation",
  "Pausar animación",
  "Cuir an bheochan ar sos"
 ],
 "Modo contemplação: esconder a interface": [
  "Contemplation mode: hide interface",
  "Modo contemplación: ocultar interfaz",
  "Mód machnaimh: folaigh an comhéadan"
 ],
 "Abaixar painel": [
  "Lower panel",
  "Bajar panel",
  "Ísligh an painéal"
 ],
 "Subir painel": [
  "Raise panel",
  "Subir panel",
  "Ardaigh an painéal"
 ],
 "Fechar": [
  "Close",
  "Cerrar",
  "Dún"
 ],
 "Fechar imagem": [
  "Close image",
  "Cerrar imagen",
  "Dún an íomhá"
 ],
 "Instalar aplicativo": [
  "Install application",
  "Instalar aplicación",
  "Suiteáil an aip"
 ],
 "Instalar app": [
  "Install app",
  "Instalar app",
  "Suiteáil an aip"
 ],
 "Dispensar": [
  "Dismiss",
  "Descartar",
  "Díbir"
 ],
 "Visão externa": [
  "Exterior view",
  "Vista exterior",
  "Radharc seachtrach"
 ],
 "Primeira classe": [
  "First class",
  "Primera clase",
  "An chéad rang"
 ],
 "Segunda classe": [
  "Second class",
  "Segunda clase",
  "An dara rang"
 ],
 "Terceira classe": [
  "Third class",
  "Tercera clase",
  "An tríú rang"
 ],
 "1ª classe": [
  "First class",
  "1.ª clase",
  "An chéad rang"
 ],
 "2ª classe": [
  "Second class",
  "2.ª clase",
  "An dara rang"
 ],
 "3ª classe": [
  "Third class",
  "3.ª clase",
  "An tríú rang"
 ],
 "Tripulação e serviço": [
  "Crew and service",
  "Tripulación y servicio",
  "Foireann agus seirbhís"
 ],
 "Sistemas de segurança": [
  "Safety systems",
  "Sistemas de seguridad",
  "Córais sábháilteachta"
 ],
 "Navegação": [
  "Navigation",
  "Navegación",
  "Loingseoireacht"
 ],
 "Caldeiras e carvão": [
  "Boilers and coal",
  "Calderas y carbón",
  "Coirí agus gual"
 ],
 "Máquinas": [
  "Engines",
  "Máquinas",
  "Innill"
 ],
 "Manobra": [
  "Manoeuvre",
  "Maniobra",
  "Ainliú"
 ],
 "Convés": [
  "Deck",
  "Cubierta",
  "Deic"
 ],
 "Ver": [
  "View",
  "Ver",
  "Féach"
 ],
 "Ver o navio": [
  "View the ship",
  "Ver el buque",
  "Féach ar an long"
 ],
 "Caminhar no convés dos Botes": [
  "Walk on the Boat Deck",
  "Caminar por la cubierta de botes",
  "Siúil ar dheic na mbád"
 ],
 "Caminhar na proa": [
  "Walk on the bow",
  "Caminar por la proa",
  "Siúil ar an mbogha"
 ],
 "Caminhar na popa": [
  "Walk on the stern",
  "Caminar por la popa",
  "Siúil ar an deireadh"
 ],
 "Até a ponta da proa": [
  "To the tip of the bow",
  "Hasta la punta de proa",
  "Go barr an bhogha"
 ],
 "Passeio do convés A": [
  "A Deck promenade",
  "Paseo de cubierta A",
  "Promanáid dheic A"
 ],
 "Abrir as plantas": [
  "Open deck plans",
  "Abrir los planos",
  "Oscail pleananna na ndeiceanna"
 ],
 "Visitar um camarote": [
  "Visit a stateroom",
  "Visitar un camarote",
  "Tabhair cuairt ar chábán"
 ],
 "Visitar uma cabine": [
  "Visit a cabin",
  "Visitar una cabina",
  "Tabhair cuairt ar chábán"
 ],
 "Comparar as três classes": [
  "Compare the three classes",
  "Comparar las tres clases",
  "Déan comparáid idir na trí rang"
 ],
 "Casco": [
  "Hull",
  "Casco",
  "Cabhail"
 ],
 "Proa e castelo de proa": [
  "Bow and forecastle",
  "Proa y castillo de proa",
  "Bogha agus caisleán tosaigh"
 ],
 "Popa e tombadilho": [
  "Stern and poop deck",
  "Popa y toldilla",
  "Deireadh agus deic an deiridh"
 ],
 "Quilha e cadaste": [
  "Keel and stern frame",
  "Quilla y codaste",
  "Cíle agus fráma an deiridh"
 ],
 "Cavername": [
  "Frames",
  "Cuadernas",
  "Frámaí"
 ],
 "Anteparas estanques": [
  "Watertight bulkheads",
  "Mamparos estancos",
  "Bulc-cheann uiscedhíonach"
 ],
 "Portas estanques": [
  "Watertight doors",
  "Puertas estancas",
  "Doirse uiscedhíonacha"
 ],
 "Fundo duplo": [
  "Double bottom",
  "Doble fondo",
  "Bun dúbailte"
 ],
 "Superestrutura": [
  "Superstructure",
  "Superestructura",
  "Forstruchtúr"
 ],
 "Chaminés 1 a 3": [
  "Funnels 1–3",
  "Chimeneas 1 a 3",
  "Simléir 1–3"
 ],
 "Quarta chaminé": [
  "Fourth funnel",
  "Cuarta chimenea",
  "An ceathrú simléar"
 ],
 "Mastros": [
  "Masts",
  "Mástiles",
  "Crainn"
 ],
 "Gávea (cesto do vigia)": [
  "Crow’s nest",
  "Cofa del vigía",
  "Nead na préachóige"
 ],
 "Antena Marconi": [
  "Marconi aerial",
  "Antena Marconi",
  "Aeróg Marconi"
 ],
 "Botes salva-vidas": [
  "Lifeboats",
  "Botes salvavidas",
  "Báid tarrthála"
 ],
 "Âncoras": [
  "Anchors",
  "Anclas",
  "Ancairí"
 ],
 "Amarras": [
  "Anchor chains",
  "Cadenas de ancla",
  "Slabhraí ancaire"
 ],
 "Guindastes e amarração": [
  "Cranes and mooring gear",
  "Grúas y amarre",
  "Craenacha agus trealamh feistithe"
 ],
 "Apito a vapor": [
  "Steam whistle",
  "Silbato de vapor",
  "Feadóg ghaile"
 ],
 "Telefones da casa do leme": [
  "Wheelhouse telephones",
  "Teléfonos de la timonera",
  "Gutháin an tí stiúrach"
 ],
 "Quadro indicador das portas estanques": [
  "Watertight door indicator",
  "Panel indicador de puertas estancas",
  "Painéal táscaire na ndoirse uiscedhíonacha"
 ],
 "Lâmpada de sinais Morse": [
  "Morse signalling lamp",
  "Lámpara de señales Morse",
  "Lampa comharthaíochta Morse"
 ],
 "Foguetes de socorro": [
  "Distress rockets",
  "Cohetes de socorro",
  "Roicéid anacra"
 ],
 "Controle das portas estanques": [
  "Watertight door control",
  "Control de puertas estancas",
  "Rialú na ndoirse uiscedhíonacha"
 ],
 "Porta da gávea": [
  "Crow’s nest door",
  "Puerta de la cofa",
  "Doras nead na préachóige"
 ],
 "Salas de cartas e de navegação": [
  "Chart and navigation rooms",
  "Salas de cartas y navegación",
  "Seomraí cairte agus loingseoireachta"
 ],
 "Sino da gávea": [
  "Crow’s nest bell",
  "Campana de la cofa",
  "Clog nead na préachóige"
 ],
 "Leme": [
  "Rudder",
  "Timón",
  "Stiúir"
 ],
 "Hélices": [
  "Propellers",
  "Hélices",
  "Liáin"
 ],
 "Ponte de comando": [
  "Navigating bridge",
  "Puente de mando",
  "Droichead loingseoireachta"
 ],
 "Divisórias de camarotes": [
  "Cabin partitions",
  "Divisiones de camarotes",
  "Deighiltí cábán"
 ],
 "Caldeiras": [
  "Boilers",
  "Calderas",
  "Coirí"
 ],
 "Fornalhas": [
  "Furnaces",
  "Hogares",
  "Foirnéisí"
 ],
 "Carvoeiras": [
  "Coal bunkers",
  "Carboneras",
  "Stórais ghuail"
 ],
 "Condutos de fumaça": [
  "Uptakes",
  "Conductos de humo",
  "Duchtanna deataigh"
 ],
 "Salas de caldeiras": [
  "Boiler rooms",
  "Salas de calderas",
  "Seomraí coirí"
 ],
 "Máquinas alternativas": [
  "Reciprocating engines",
  "Máquinas alternativas",
  "Innill chómhalartacha"
 ],
 "Bielas e manivelas": [
  "Connecting rods and cranks",
  "Bielas y manivelas",
  "Slata ceangail agus cromáin"
 ],
 "Turbina de baixa pressão": [
  "Low-pressure turbine",
  "Turbina de baja presión",
  "Tuirbín ísealbhrú"
 ],
 "Rotor da turbina": [
  "Turbine rotor",
  "Rotor de la turbina",
  "Rótar an tuirbín"
 ],
 "Condensadores": [
  "Condensers",
  "Condensadores",
  "Comhdhlúthadáin"
 ],
 "Válvulas de mudança": [
  "Changeover valves",
  "Válvulas de cambio",
  "Comhlaí athraithe"
 ],
 "Casa de máquinas": [
  "Engine room",
  "Sala de máquinas",
  "Seomra na n-inneall"
 ],
 "Telégrafo da casa de máquinas": [
  "Engine-room telegraph",
  "Telégrafo de la sala de máquinas",
  "Teileagraf sheomra na n-inneall"
 ],
 "Dínamos": [
  "Dynamos",
  "Dinamos",
  "Dinimónna"
 ],
 "Linhas de eixo": [
  "Propeller shafts",
  "Ejes de hélice",
  "Seaftaí lián"
 ],
 "Tubulação de vapor": [
  "Steam piping",
  "Tuberías de vapor",
  "Píobáin ghaile"
 ],
 "Cúpula de vidro": [
  "Glass dome",
  "Cúpula de vidrio",
  "Cruinneachán gloine"
 ],
 "Relógio “Honra e Glória coroando o Tempo”": [
  "Honour and Glory Crowning Time clock",
  "Reloj «Honor y Gloria coronando el Tiempo»",
  "Clog “Onóir agus Glóir ag Corónú an Ama”"
 ],
 "Querubim com tocha": [
  "Cherub with torch",
  "Querubín con antorcha",
  "Ceiribín le tóirse"
 ],
 "Balaustrada": [
  "Balustrade",
  "Balaustrada",
  "Balaistir"
 ],
 "Elevadores": [
  "Lifts",
  "Ascensores",
  "Ardaitheoirí"
 ],
 "Timão": [
  "Ship’s wheel",
  "Rueda del timón",
  "Roth stiúrtha"
 ],
 "Bússola e bitácula": [
  "Compass and binnacle",
  "Brújula y bitácora",
  "Compás agus binicil"
 ],
 "Telégrafo de ordens": [
  "Engine order telegraph",
  "Telégrafo de órdenes",
  "Teileagraf orduithe"
 ],
 "Telemotor": [
  "Telemotor",
  "Telemotor",
  "Teileamhótar"
 ],
 "Telefones": [
  "Telephones",
  "Teléfonos",
  "Gutháin"
 ],
 "Mesa de cartas": [
  "Chart table",
  "Mesa de cartas",
  "Bord cairte"
 ],
 "Relógio de bordo": [
  "Ship’s clock",
  "Reloj de a bordo",
  "Clog na loinge"
 ],
 "Chave telegráfica": [
  "Morse key",
  "Llave telegráfica",
  "Eochair Morse"
 ],
 "Receptor": [
  "Receiver",
  "Receptor",
  "Glacadóir"
 ],
 "Piano de armário": [
  "Upright piano",
  "Piano vertical",
  "Pianó ingearach"
 ],
 "Fones de ouvido": [
  "Headphones",
  "Auriculares",
  "Cluasáin"
 ],
 "Transmissor de centelha": [
  "Spark transmitter",
  "Transmisor de chispa",
  "Tarchuradóir spréiche"
 ],
 "Camarote de 1ª classe": [
  "First-class stateroom",
  "Camarote de 1.ª clase",
  "Cábán den chéad rang"
 ],
 "Cabine de 2ª classe": [
  "Second-class cabin",
  "Cabina de 2.ª clase",
  "Cábán den dara rang"
 ],
 "Cabine de 3ª classe": [
  "Third-class cabin",
  "Cabina de 3.ª clase",
  "Cábán den tríú rang"
 ],
 "Salão de jantar da 1ª classe": [
  "First-class dining saloon",
  "Comedor de 1.ª clase",
  "Seomra bia den chéad rang"
 ],
 "Ponte de comando e casa do leme": [
  "Navigating bridge and wheelhouse",
  "Puente de mando y timonera",
  "Droichead loingseoireachta agus teach stiúrach"
 ],
 "Alojamento dos oficiais": [
  "Officers’ quarters",
  "Alojamiento de oficiales",
  "Áitribh na n-oifigeach"
 ],
 "Aposentos do comandante": [
  "Captain’s quarters",
  "Aposentos del capitán",
  "Áitribh an chaptaein"
 ],
 "Sala de rádio Marconi": [
  "Marconi wireless room",
  "Sala de radio Marconi",
  "Seomra raidió Marconi"
 ],
 "Grande Escadaria - entrada": [
  "Grand Staircase entrance",
  "Entrada de la Gran Escalera",
  "Bealach isteach na Staighre Móire"
 ],
 "Grande Escadaria": [
  "Grand Staircase",
  "Gran Escalera",
  "An Staighre Mhór"
 ],
 "Ginásio": [
  "Gymnasium",
  "Gimnasio",
  "Giomnáisiam"
 ],
 "Escadaria de ré - entrada": [
  "Aft staircase entrance",
  "Entrada de la escalera de popa",
  "Bealach isteach staighre an deiridh"
 ],
 "Entrada da 2ª classe": [
  "Second-class entrance",
  "Entrada de 2.ª clase",
  "Bealach isteach an dara rang"
 ],
 "Sala de leitura e escrita": [
  "Reading and writing room",
  "Sala de lectura y escritura",
  "Seomra léitheoireachta agus scríbhneoireachta"
 ],
 "Sala de leitura": [
  "Reading room",
  "Sala de lectura",
  "Seomra léitheoireachta"
 ],
 "Salão de estar (Lounge)": [
  "Lounge",
  "Salón de estar",
  "Seomra suí"
 ],
 "Lounge": [
  "Lounge",
  "Salón",
  "Seomra suí"
 ],
 "Lounge da 1ª classe": [
  "First-class lounge",
  "Salón de 1.ª clase",
  "Seomra suí den chéad rang"
 ],
 "Escadaria de ré": [
  "Aft staircase",
  "Escalera de popa",
  "Staighre an deiridh"
 ],
 "Salão de fumar": [
  "Smoking room",
  "Salón de fumadores",
  "Seomra tobac"
 ],
 "Salão de fumar da 1ª classe": [
  "First-class smoking room",
  "Salón de fumadores de 1.ª clase",
  "Seomra tobac den chéad rang"
 ],
 "Verandah Café / Palm Court": [
  "Verandah Café / Palm Court",
  "Café Verandah / Patio de Palmeras",
  "Caifé Verandah / Cúirt na bPailme"
 ],
 "Suíte de luxo com passeio privativo": [
  "Luxury suite with private promenade",
  "Suite de lujo con paseo privado",
  "Svuít só le promanáid phríobháideach"
 ],
 "Camarotes de 1ª classe": [
  "First-class staterooms",
  "Camarotes de 1.ª clase",
  "Cábáin den chéad rang"
 ],
 "Corredor da 1ª classe": [
  "First-class corridor",
  "Pasillo de 1.ª clase",
  "Dorchla den chéad rang"
 ],
 "Restaurante à la carte": [
  "À la carte restaurant",
  "Restaurante a la carta",
  "Bialann à la carte"
 ],
 "Restaurante": [
  "Restaurant",
  "Restaurante",
  "Bialann"
 ],
 "Café Parisien": [
  "Café Parisien",
  "Café Parisien",
  "Café Parisien"
 ],
 "Sala de fumar da 2ª classe": [
  "Second-class smoking room",
  "Sala de fumadores de 2.ª clase",
  "Seomra tobac den dara rang"
 ],
 "Biblioteca da 2ª classe": [
  "Second-class library",
  "Biblioteca de 2.ª clase",
  "Leabharlann den dara rang"
 ],
 "Biblioteca 2ª": [
  "Second-class library",
  "Biblioteca de 2.ª clase",
  "Leabharlann 2ú rang"
 ],
 "Sala geral da 3ª classe": [
  "Third-class general room",
  "Sala común de 3.ª clase",
  "Seomra coiteann den tríú rang"
 ],
 "Sala geral 3ª": [
  "Third-class general room",
  "Sala común de 3.ª clase",
  "Seomra coiteann 3ú rang"
 ],
 "Sala de fumar da 3ª classe": [
  "Third-class smoking room",
  "Sala de fumadores de 3.ª clase",
  "Seomra tobac den tríú rang"
 ],
 "Fumar 3ª": [
  "Third-class smoking room",
  "Fumadores de 3.ª clase",
  "Seomra tobac 3ú rang"
 ],
 "Alojamento da tripulação": [
  "Crew quarters",
  "Alojamiento de la tripulación",
  "Áitribh na foirne"
 ],
 "Sala de recepção da 1ª classe": [
  "First-class reception room",
  "Sala de recepción de 1.ª clase",
  "Seomra fáiltithe den chéad rang"
 ],
 "Sala de recepção": [
  "Reception room",
  "Sala de recepción",
  "Seomra fáiltithe"
 ],
 "Cozinhas": [
  "Galleys",
  "Cocinas",
  "Cistineacha"
 ],
 "Salão de jantar da 2ª classe": [
  "Second-class dining saloon",
  "Comedor de 2.ª clase",
  "Seomra bia den dara rang"
 ],
 "Espaço aberto da 3ª classe": [
  "Third-class open space",
  "Espacio abierto de 3.ª clase",
  "Spás oscailte den tríú rang"
 ],
 "Cabines de 2ª classe": [
  "Second-class cabins",
  "Cabinas de 2.ª clase",
  "Cábáin den dara rang"
 ],
 "Cabines de 3ª classe": [
  "Third-class cabins",
  "Cabinas de 3.ª clase",
  "Cábáin den tríú rang"
 ],
 "Piscina": [
  "Swimming bath",
  "Piscina",
  "Linn snámha"
 ],
 "Banhos turcos": [
  "Turkish baths",
  "Baños turcos",
  "Folcadáin Thurcacha"
 ],
 "Salão de jantar da 3ª classe": [
  "Third-class dining saloon",
  "Comedor de 3.ª clase",
  "Seomra bia den tríú rang"
 ],
 "Quadra de squash": [
  "Squash court",
  "Pista de squash",
  "Cúirt scuaise"
 ],
 "Squash": [
  "Squash",
  "Squash",
  "Scuais"
 ],
 "Agência dos correios": [
  "Post office",
  "Oficina de correos",
  "Oifig an phoist"
 ],
 "Porão postal e bagagens": [
  "Mail and baggage hold",
  "Bodega de correo y equipaje",
  "Bolg poist agus bagáiste"
 ],
 "Porões de carga": [
  "Cargo holds",
  "Bodegas de carga",
  "Boilg lastais"
 ],
 "Câmaras frigoríficas": [
  "Refrigerated rooms",
  "Cámaras frigoríficas",
  "Seomraí cuisnithe"
 ],
 "Comandante": [
  "Captain",
  "Capitán",
  "Captaen"
 ],
 "Sala de cartas": [
  "Chart room",
  "Sala de cartas",
  "Seomra cairte"
 ],
 "Sala de navegação": [
  "Navigation room",
  "Sala de navegación",
  "Seomra loingseoireachta"
 ],
 "Casa do leme": [
  "Wheelhouse",
  "Timonera",
  "Teach stiúrach"
 ],
 "Corredor B": [
  "B Deck corridor",
  "Pasillo B",
  "Dorchla B"
 ],
 "Camarotes": [
  "Staterooms",
  "Camarotes",
  "Cábáin"
 ],
 "Salão de jantar": [
  "Dining saloon",
  "Comedor",
  "Seomra bia"
 ],
 "Convés dos Botes": [
  "Boat Deck",
  "Cubierta de botes",
  "Deic na mbád"
 ],
 "Rádio Marconi": [
  "Marconi wireless",
  "Radio Marconi",
  "Raidió Marconi"
 ],
 "Scotland Road": [
  "Scotland Road",
  "Scotland Road",
  "Scotland Road"
 ],
 "refeitório dos foguistas": [
  "firemen’s mess",
  "comedor de fogoneros",
  "seomra bia na stócalaithe"
 ],
 "alojamento dos foguistas": [
  "firemen’s quarters",
  "alojamiento de fogoneros",
  "áitribh na stócalaithe"
 ],
 "Escada em espiral": [
  "Spiral staircase",
  "Escalera de caracol",
  "Staighre bíseach"
 ],
 "dos foguistas para o túnel (não visitável)": [
  "firemen’s access to tunnel (not accessible)",
  "acceso de fogoneros al túnel (no visitable)",
  "bealach na stócalaithe chuig an tollán (dúnta)"
 ],
 "INDICADOR DAS PORTAS ESTANQUES": [
  "WATERTIGHT DOOR INDICATOR",
  "INDICADOR DE PUERTAS ESTANCAS",
  "TÁSCAIRE NA NDOIRSE UISCEDHÍONACHA"
 ],
 "LUZES ACESAS INDICAM PORTAS ESTANQUES FECHADAS": [
  "LIGHTS ON INDICATE CLOSED WATERTIGHT DOORS",
  "LUCES ENCENDIDAS INDICAN PUERTAS ESTANCAS CERRADAS",
  "LÉIRÍONN SOILSE LASTA DOIRSE UISCEDHÍONACHA DÚNTA"
 ],
 "OCEANO ATLÂNTICO NORTE": [
  "NORTH ATLANTIC OCEAN",
  "OCÉANO ATLÁNTICO NORTE",
  "AN tAIGÉAN ATLANTACH THUAIDH"
 ],
 "acesso do museu (não histórico)": [
  "museum access (not historical)",
  "acceso del museo (no histórico)",
  "bealach isteach an mhúsaeim (neamhstairiúil)"
 ],
 "Descer à proa": [
  "Descend to the bow",
  "Bajar a proa",
  "Síos go dtí an bogha"
 ],
 "Subir ao convés dos Botes": [
  "Ascend to Boat Deck",
  "Subir a la cubierta de botes",
  "Suas go deic na mbád"
 ],
 "Descer ao passeio do convés A": [
  "Descend to A Deck promenade",
  "Bajar al paseo de cubierta A",
  "Síos go promanáid dheic A"
 ],
 "Descer ao convés A, à ré": [
  "Descend to A Deck aft",
  "Bajar a cubierta A, a popa",
  "Síos go deic A ar deireadh"
 ],
 "Descer à popa": [
  "Descend to the stern",
  "Bajar a popa",
  "Síos go dtí an deireadh"
 ],
 "Ir ao poço de ré": [
  "Go to aft well deck",
  "Ir al pozo de popa",
  "Téigh go deic tobair an deiridh"
 ],
 "Ir ao passeio do convés B": [
  "Go to B Deck promenade",
  "Ir al paseo de cubierta B",
  "Téigh go promanáid dheic B"
 ],
 "Ponta da proa": [
  "Tip of the bow",
  "Punta de proa",
  "Barr an bhogha"
 ],
 "Proa · castelo e poço de vante": [
  "Bow · forecastle and forward well",
  "Proa · castillo y pozo de proa",
  "Bogha · caisleán agus tobar tosaigh"
 ],
 "Popa · poço de ré e tombadilho": [
  "Stern · aft well and poop deck",
  "Popa · pozo y toldilla",
  "Deireadh · tobar agus deic an deiridh"
 ],
 "Convés B · passeio de ré da 2ª classe": [
  "B Deck · second-class aft promenade",
  "Cubierta B · paseo de popa de 2.ª clase",
  "Deic B · promanáid an dara rang ar deireadh"
 ],
 "Convés A · passeio": [
  "A Deck · promenade",
  "Cubierta A · paseo",
  "Deic A · promanáid"
 ],
 "Teto do fundo duplo": [
  "Tank top",
  "Techo del doble fondo",
  "Barr an bhoinn dhúbailte"
 ],
 "Convés G · Inferior": [
  "G Deck · lower",
  "Cubierta G · inferior",
  "Deic G · íochtarach"
 ],
 "Convés F · Intermediário": [
  "F Deck · middle",
  "Cubierta F · intermedia",
  "Deic F · lár"
 ],
 "Convés E · Superior": [
  "E Deck · upper",
  "Cubierta E · superior",
  "Deic E · uachtarach"
 ],
 "Convés D · Salão": [
  "D Deck · saloon",
  "Cubierta D · salón",
  "Deic D · salún"
 ],
 "Convés C · Abrigo": [
  "C Deck · shelter",
  "Cubierta C · abrigo",
  "Deic C · foscadh"
 ],
 "Convés B · Ponte": [
  "B Deck · bridge",
  "Cubierta B · puente",
  "Deic B · droichead"
 ],
 "Convés A · Passeio": [
  "A Deck · promenade",
  "Cubierta A · paseo",
  "Deic A · promanáid"
 ],
 "Operar o telégrafo": [
  "Operate the telegraph",
  "Operar el telégrafo",
  "Oibrigh an teileagraf"
 ],
 "Simulador Morse": [
  "Morse simulator",
  "Simulador Morse",
  "Insamhlóir Morse"
 ],
 "Tocar o piano": [
  "Play the piano",
  "Tocar el piano",
  "Seinn an pianó"
 ],
 "Acionar o apito": [
  "Sound the whistle",
  "Accionar el silbato",
  "Séid an fheadóg"
 ],
 "Fotografia de 10 de abril de 1912.": [
  "Photograph of 10 April 1912.",
  "Fotografía del 10 de abril de 1912.",
  "Grianghraf ón 10 Aibreán 1912."
 ],
 "O cesto do vigia no mastro de proa, à frente da ponte, na saída de Southampton.": [
  "The crow's nest on the foremast, ahead of the bridge, leaving Southampton.",
  "La cofa del vigía en el palo de proa, delante del puente, al salir de Southampton.",
  "Nead an phréacháin ar an gcrann tosaigh, chun tosaigh ar an droichead, ag fágáil Southampton."
 ],
 "Ampliação da mesma fotografia.": [
  "Enlargement of the same photograph.",
  "Ampliación de la misma fotografía.",
  "Méadú ar an ngrianghraf céanna."
 ],
 "O cesto de chapa clara, com dois homens dentro, a borda do piso sob ele e o traço de um tirante até o mastro. O grão é do original.": [
  "The pale plated nest with two men inside, the edge of the floor beneath it and the trace of a strut to the mast. The grain is in the original.",
  "La cofa de chapa clara, con dos hombres dentro, el borde del piso debajo y el trazo de un tirante hasta el palo. El grano es del original.",
  "An nead plátáilte geal, beirt fhear istigh ann, imeall an urláir faoi agus rian teanntóige go dtí an crann. Is ón mbunchóip an gráinne."
 ],
 "Fotografia de junho de 2004.": [
  "Photograph of June 2004.",
  "Fotografía de junio de 2004.",
  "Grianghraf ó Mheitheamh 2004."
 ],
 "A proa no fundo do mar. O mastro caiu para trás e o cesto do vigia não existe mais. Não encontramos foto do cesto no naufrágio com uso livre; esta mostra a área do navio à frente dele.": [
  "The bow on the sea bed. The mast fell backwards and the crow's nest no longer exists. We found no freely usable photograph of the nest on the wreck; this one shows the part of the ship ahead of it.",
  "La proa en el fondo del mar. El palo cayó hacia atrás y la cofa ya no existe. No encontramos una foto de la cofa en el pecio de uso libre; esta muestra la zona del barco delante de ella.",
  "An bogha ar ghrinneall na farraige. Thit an crann siar agus níl an nead ann a thuilleadh. Níor aimsíomar grianghraf den nead ar an raic atá saor le húsáid; taispeánann an ceann seo an chuid den long chun tosaigh uirthi."
 ],
 "Subir à gávea": [
  "Climb to the crow’s nest",
  "Subir a la cofa",
  "Téigh suas go nead na préachóige"
 ],
 "Leme e telégrafo": [
  "Rudder and telegraph",
  "Timón y telégrafo",
  "Stiúir agus teileagraf"
 ],
 "Simular alagamento": [
  "Simulate flooding",
  "Simular inundación",
  "Insamhail tuilte"
 ],
 "Ver a rota": [
  "View route",
  "Ver ruta",
  "Féach ar an mbealach"
 ],
 "Comparar classes": [
  "Compare classes",
  "Comparar clases",
  "Déan comparáid idir ranganna"
 ],
 "Ordem do telégrafo": [
  "Telegraph order",
  "Orden del telégrafo",
  "Ordú an teileagraif"
 ],
 "Alavanca do telégrafo da ponte": [
  "Bridge telegraph lever",
  "Palanca del telégrafo del puente",
  "Luamhán teileagraif an droichid"
 ],
 "Ponte · toque ou arraste": [
  "Bridge · tap or drag",
  "Puente · toca o arrastra",
  "Droichead · tapáil nó tarraing"
 ],
 "Toda força a ré": [
  "Full astern",
  "Toda fuerza atrás",
  "Lánchumhacht ar gcúl"
 ],
 "Meia força a ré": [
  "Half astern",
  "Media fuerza atrás",
  "Leathchumhacht ar gcúl"
 ],
 "Devagar a ré": [
  "Slow astern",
  "Despacio atrás",
  "Go mall ar gcúl"
 ],
 "Muito devagar a ré": [
  "Dead slow astern",
  "Muy despacio atrás",
  "An-mhall ar gcúl"
 ],
 "Parar": [
  "Stop",
  "Parar",
  "Stad"
 ],
 "Muito devagar avante": [
  "Dead slow ahead",
  "Muy despacio avante",
  "An-mhall chun tosaigh"
 ],
 "Devagar avante": [
  "Slow ahead",
  "Despacio avante",
  "Go mall chun tosaigh"
 ],
 "Meia força avante": [
  "Half ahead",
  "Media fuerza avante",
  "Leathchumhacht chun tosaigh"
 ],
 "Toda força avante": [
  "Full ahead",
  "Toda fuerza avante",
  "Lánchumhacht chun tosaigh"
 ],
 "À ré": [
  "Astern",
  "Atrás",
  "Ar gcúl"
 ],
 "Avante": [
  "Ahead",
  "Avante",
  "Chun tosaigh"
 ],
 "a meio": [
  "Midships",
  "Al centro",
  "I lár"
 ],
 "Leme a meio": [
  "Rudder amidships",
  "Timón al centro",
  "Stiúir i lár"
 ],
 "Ir à ponte": [
  "Go to the bridge",
  "Ir al puente",
  "Téigh go dtí an droichead"
 ],
 "rumo": [
  "heading",
  "rumbo",
  "cúrsa"
 ],
 "rpm alternativas": [
  "reciprocating RPM",
  "rpm alternativas",
  "rpm na n-inneall cómhalartach"
 ],
 "rpm turbina": [
  "turbine RPM",
  "rpm turbina",
  "rpm an tuirbín"
 ],
 "nós ·": [
  "knots ·",
  "nudos ·",
  "snaidhmeanna ·"
 ],
 "Reproduzir": [
  "Play",
  "Reproducir",
  "Seinn"
 ],
 "Pausar": [
  "Pause",
  "Pausar",
  "Cuir ar sos"
 ],
 "Voltar ao início": [
  "Back to start",
  "Volver al inicio",
  "Ar ais go dtí an tús"
 ],
 "Colisão": [
  "Collision",
  "Colisión",
  "Imbhualadh"
 ],
 "Descida": [
  "Descent",
  "Descenso",
  "Titim"
 ],
 "Destroços": [
  "Wreck",
  "Restos del naufragio",
  "Raic"
 ],
 "inclinação": [
  "angle",
  "inclinación",
  "claonadh"
 ],
 "casco": [
  "hull",
  "casco",
  "cabhail"
 ],
 "luzes": [
  "lights",
  "luces",
  "soilse"
 ],
 "botes na água": [
  "boats in the water",
  "botes en el agua",
  "báid san uisce"
 ],
 "intacto": [
  "intact",
  "intacto",
  "slán"
 ],
 "acesas": [
  "on",
  "encendidas",
  "lasta"
 ],
 "apagadas": [
  "off",
  "apagadas",
  "múchta"
 ],
 "Volume da música": [
  "Music volume",
  "Volumen de música",
  "Airde an cheoil"
 ],
 "Pausar a música": [
  "Pause music",
  "Pausar música",
  "Cuir an ceol ar sos"
 ],
 "Silenciar a música": [
  "Mute music",
  "Silenciar música",
  "Balbhaigh an ceol"
 ],
 "Música do naufrágio": [
  "Sinking music",
  "Música del hundimiento",
  "Ceol an dul faoi"
 ],
 "Reconstrução visual ·": [
  "Visual reconstruction ·",
  "Reconstrucción visual ·",
  "Athchruthú amhairc ·"
 ],
 "arraste para olhar, setas para andar; atravesse uma porta para mudar de ambiente": [
  "drag to look, arrows to walk; cross a doorway to change rooms",
  "arrastra para mirar, flechas para caminar; cruza una puerta para cambiar de espacio",
  "tarraing chun féachaint, saigheada chun siúl; téigh trí dhoras chun seomra a athrú"
 ],
 "toque em Explorar a pé na ficha ou no botão dourado para caminhar": [
  "tap Explore on foot in the fact sheet or the gold button to walk",
  "toca Explorar a pie en la ficha o el botón dorado para caminar",
  "tapáil Taiscéal de shiúl na gcos nó an cnaipe óir chun siúl"
 ],
 "Arraste para olhar em volta": [
  "Drag to look around",
  "Arrastra para mirar alrededor",
  "Tarraing chun féachaint thart"
 ],
 "Arraste para olhar, setas para andar": [
  "Drag to look, arrows to walk",
  "Arrastra para mirar, flechas para caminar",
  "Tarraing chun féachaint, saigheada chun siúl"
 ],
 "Arraste para girar": [
  "Drag to rotate",
  "Arrastra para girar",
  "Tarraing chun rothlú"
 ],
 "Arraste o dedo para girar": [
  "Drag your finger to rotate",
  "Arrastra el dedo para girar",
  "Tarraing do mhéar chun rothlú"
 ],
 "Pinça para aproximar · dois dedos para deslocar": [
  "Pinch to zoom · two fingers to pan",
  "Pellizca para acercar · dos dedos para desplazar",
  "Pinseáil chun zúmáil · dhá mhéar chun bogadh"
 ],
 "Toque numa peça para abrir a ficha": [
  "Tap an object to open its fact sheet",
  "Toca una pieza para abrir su ficha",
  "Tapáil réad chun a bhileog eolais a oscailt"
 ],
 "Ao caminhar, use o controle analógico": [
  "When walking, use the joystick",
  "Al caminar, usa el joystick",
  "Ag siúl, úsáid an luamhán stiúrtha"
 ],
 "Roda do mouse para aproximar": [
  "Mouse wheel to zoom",
  "Rueda del ratón para acercar",
  "Roth na luiche chun zúmáil"
 ],
 "Botão direito ou Shift + arrastar para deslocar": [
  "Right button or Shift + drag to pan",
  "Botón derecho o Mayús + arrastrar para desplazar",
  "Cnaipe deas nó Shift + tarraingt chun bogadh"
 ],
 "Museu virtual 3D": [
  "3D virtual museum",
  "Museo virtual 3D",
  "Músaem fíorúil 3T"
 ],
 "RMS Titanic 1912 - Museu virtual 3D": [
  "RMS Titanic 1912 - 3D virtual museum",
  "RMS Titanic 1912 - Museo virtual 3D",
  "RMS Titanic 1912 - Músaem fíorúil 3T"
 ],
 "Navegação e governo. Atrás: sala de navegação, sala de cartas e os aposentos do comandante, a boreste.": [
  "Navigation and steering. Behind it are the navigation room, chart room and captain’s quarters on the starboard side.",
  "Navegación y gobierno. Detrás están la sala de navegación, la sala de cartas y los aposentos del capitán a estribor.",
  "Loingseoireacht agus stiúradh. Taobh thiar tá an seomra loingseoireachta, an seomra cairte agus áitribh an chaptaein ar dheisbhord."
 ],
 "Cabines dos oficiais de convés, junto à ponte.": [
  "Deck officers’ cabins next to the bridge.",
  "Cabinas de los oficiales de cubierta, junto al puente.",
  "Cábáin na n-oifigeach deice in aice leis an droichead."
 ],
 "Sala de estar, quarto e banheiro do comandante Edward J. Smith, a boreste, logo atrás da casa do leme.": [
  "Captain Edward J. Smith’s sitting room, bedroom and bathroom, on the starboard side just behind the wheelhouse.",
  "Sala, dormitorio y baño del capitán Edward J. Smith, a estribor, justo detrás de la timonera.",
  "Seomra suí, seomra leapa agus seomra folctha an Chaptaein Edward J. Smith, ar dheisbhord taobh thiar den teach stiúrach."
 ],
 "Estação radiotelegráfica, com sala de operação, sala silenciosa do transmissor e beliche dos operadores.": [
  "Wireless telegraph station with operating room, silent transmitter room and operators’ bunk.",
  "Estación radiotelegráfica con sala de operación, sala silenciosa del transmisor y litera de los operadores.",
  "Stáisiún teileagrafaíochta gan sreang le seomra oibríochta, seomra ciúin an tarchuradóra agus leaba na n-oibreoirí."
 ],
 "Topo da escadaria de vante da 1ª classe, sob a cúpula de vidro.": [
  "Top of the forward first-class staircase, beneath the glass dome.",
  "Parte superior de la escalera de proa de primera clase, bajo la cúpula de vidrio.",
  "Barr staighre tosaigh an chéad ranga, faoin gcruinneachán gloine."
 ],
 "A boreste. Bicicletas ergométricas, remo, “cavalo” e “camelo” elétricos, com um instrutor.": [
  "On the starboard side. Exercise bicycles, rowing machines, electric horse and camel, and an instructor.",
  "A estribor. Bicicletas estáticas, remo, caballo y camello eléctricos, con instructor.",
  "Ar dheisbhord. Rothair aclaíochta, gléas rámhaíochta, capall agus camall leictreach, agus teagascóir."
 ],
 "Segunda escadaria da 1ª classe, entre a 3ª e a 4ª chaminés: mesmo estilo, mais simples, com um relógio comum, servindo apenas dos conveses A ao C.": [
  "Second first-class staircase, between the third and fourth funnels: similar but simpler, with an ordinary clock, serving decks A to C only.",
  "Segunda escalera de primera clase, entre la tercera y cuarta chimeneas: estilo similar, más sencillo, con un reloj común, solo entre cubiertas A y C.",
  "An dara staighre den chéad rang, idir an tríú agus an ceathrú simléar: stíl chosúil ach níos simplí, le gnáthchlog, ó dheic A go C amháin."
 ],
 "Acesso à escadaria e ao elevador da 2ª classe.": [
  "Access to the second-class staircase and lift.",
  "Acceso a la escalera y al ascensor de segunda clase.",
  "Rochtain ar staighre agus ardaitheoir an dara rang."
 ],
 "Sala clara, em estilo georgiano, com lareira e janela em arco.": [
  "A bright Georgian-style room with a fireplace and an arched window.",
  "Sala luminosa de estilo georgiano, con chimenea y ventana arqueada.",
  "Seomra geal sa stíl Sheoirseach, le teallach agus fuinneog áirseach."
 ],
 "Inspirado em Versalhes (Luís XV), com painéis de carvalho entalhado. Chá, cartas e leitura.": [
  "Inspired by Versailles (Louis XV), with carved oak panels. Tea, cards and reading.",
  "Inspirado en Versalles (Luis XV), con paneles de roble tallado. Té, cartas y lectura.",
  "Spreagtha ag Versailles (Louis XV), le painéil darach snoite. Tae, cártaí agus léitheoireacht."
 ],
 "Dá acesso ao salão de fumar e, no convés B, ao restaurante à la carte.": [
  "Access to the smoking room and, on B Deck, the à la carte restaurant.",
  "Acceso al salón de fumadores y, en cubierta B, al restaurante a la carta.",
  "Rochtain ar an seomra tobac agus ar dheic B ar an mbialann à la carte."
 ],
 "Georgiano, em mogno com madrepérola e vitrais. Reservado aos homens.": [
  "Georgian style, with mahogany, mother-of-pearl and stained glass. Reserved for men.",
  "Estilo georgiano, con caoba, nácar y vidrieras. Reservado a los hombres.",
  "Stíl Sheoirseach, le mahagaine, máthair phéarla agus gloine dhaite. Curtha in áirithe d’fhir."
 ],
 "Dois jardins de inverno com treliças, hera e móveis de vime.": [
  "Two winter gardens with trellises, ivy and wicker furniture.",
  "Dos jardines de invierno con celosías, hiedra y muebles de mimbre.",
  "Dhá ghairdín geimhridh le trellis, eidhneán agus troscán caoladóireachta."
 ],
 "Duas suítes (uma em cada bordo) com sala, dois quartos, banheiro e um passeio fechado de 15 m - novidade do Titanic.": [
  "Two suites, one on each side, with sitting room, two bedrooms, bathroom and a 15 m enclosed promenade, a Titanic innovation.",
  "Dos suites, una a cada lado, con salón, dos dormitorios, baño y paseo cerrado de 15 m, una novedad del Titanic.",
  "Dhá svuít, ceann ar gach taobh, le seomra suí, dhá sheomra leapa, seomra folctha agus promanáid iata 15 m, nuálaíocht ar an Titanic."
 ],
 "Camarotes decorados em estilos variados.": [
  "Staterooms decorated in various styles.",
  "Camarotes decorados en estilos variados.",
  "Cábáin maisithe i stíleanna éagsúla."
 ],
 "Corredores longitudinais davam acesso aos camarotes.": [
  "Longitudinal corridors provided access to the staterooms.",
  "Pasillos longitudinales daban acceso a los camarotes.",
  "Thug dorchlaí fadaimseartha rochtain ar na cábáin."
 ],
 "A escadaria de vante desce do convés dos Botes ao convés E.": [
  "The forward staircase descends from the Boat Deck to E Deck.",
  "La escalera de proa desciende de la cubierta de botes a la cubierta E.",
  "Téann an staighre tosaigh síos ó dheic na mbád go deic E."
 ],
 "Estilo Luís XVI, em nogueira. Funcionava à parte, com pagamento por refeição, dirigido por Luigi Gatti.": [
  "Louis XVI style, in walnut. Run separately by Luigi Gatti, with meals paid for individually.",
  "Estilo Luis XVI, en nogal. Dirigido por Luigi Gatti, funcionaba por separado con pago por comida.",
  "Stíl Louis XVI, in adhmad gallchnó. Bhí Luigi Gatti i gceannas air agus íocadh as gach béile ar leith."
 ],
 "A boreste, com treliças e vime, imitando um café de calçada parisiense. Exclusivo do Titanic em 1912.": [
  "On the starboard side, with trellises and wicker furniture, imitating a Parisian pavement café. Unique to Titanic in 1912.",
  "A estribor, con celosías y mimbre, imitaba un café parisino al aire libre. Exclusivo del Titanic en 1912.",
  "Ar dheisbhord, le trellis agus troscán caoladóireachta, cosúil le caifé sráide i bPáras. Uathúil don Titanic in 1912."
 ],
 "Painéis de carvalho e assentos de couro verde.": [
  "Oak panelling and green leather seats.",
  "Paneles de roble y asientos de cuero verde.",
  "Painéil darach agus suíocháin leathair ghlais."
 ],
 "O convés com mais camarotes de 1ª classe; também o escritório do comissário.": [
  "The deck with the most first-class staterooms; also the purser’s office.",
  "La cubierta con más camarotes de primera clase; también la oficina del sobrecargo.",
  "An deic leis an líon is mó cábán den chéad rang; oifig an phursára ann freisin."
 ],
 "Sala de estar e leitura, em sicômoro, com estantes e mesas de escrita.": [
  "Sitting and reading room in sycamore, with bookshelves and writing desks.",
  "Sala de estar y lectura en sicómoro, con estanterías y escritorios.",
  "Seomra suí agus léitheoireachta d’adhmad seiceamair, le seilfeanna leabhar agus deasca scríbhneoireachta."
 ],
 "Sob o tombadilho, a boreste. Bancos de teca, paredes de pinho esmaltado de branco e um piano. Ao lado, a bombordo, a sala de fumar.": [
  "Beneath the poop deck, to starboard. Teak benches, white-painted pine walls and a piano. The smoking room was next door to port.",
  "Bajo la toldilla, a estribor. Bancos de teca, paredes de pino esmaltadas de blanco y piano. Junto a ella, a babor, la sala de fumadores.",
  "Faoi dheic an deiridh, ar dheisbhord. Binsí téice, ballaí péine péinteáilte bán agus pianó. Bhí an seomra tobac in aice láimhe ar chlébhord."
 ],
 "A bombordo, sob o tombadilho: painéis de carvalho, bancos de teca e mesas.": [
  "To port beneath the poop deck: oak panelling, teak benches and tables.",
  "A babor, bajo la toldilla: paneles de roble, bancos de teca y mesas.",
  "Ar chlébhord faoi dheic an deiridh: painéil darach, binsí téice agus boird."
 ],
 "Marinheiros e foguistas ficavam na proa, com escadas próprias até as caldeiras.": [
  "Sailors and firemen were housed in the bow, with separate stairs to the boilers.",
  "Marineros y fogoneros se alojaban en proa, con escaleras propias a las calderas.",
  "Bhí mairnéalaigh agus stócalaithe lonnaithe sa bhogha, le staighrí ar leith chuig na coirí."
 ],
 "Também chamada salão de recepção. Ao pé da Grande Escadaria, ponto de encontro antes do jantar, com orquestra.": [
  "At the foot of the Grand Staircase, the reception room was a meeting place before dinner, with an orchestra.",
  "Al pie de la Gran Escalera, la sala de recepción era punto de encuentro antes de cenar, con orquesta.",
  "Ag bun na Staighre Móire, áit chruinnithe roimh an dinnéar a bhí sa seomra fáiltithe, le ceolfhoireann."
 ],
 "554 lugares, de bordo a bordo.": [
  "554 seats, spanning the width of the ship.",
  "554 plazas, de banda a banda.",
  "554 suíochán, ó thaobh go taobh den long."
 ],
 "Uma única cozinha servia a 1ª e a 2ª classes, entre os dois salões.": [
  "One galley served first and second class, between the two dining saloons.",
  "Una sola cocina servía a primera y segunda clase, entre los dos comedores.",
  "Bhí cistin amháin ag freastal ar an gcéad agus ar an dara rang, idir an dá sheomra bia."
 ],
 "Painéis de carvalho, mesas longas e cadeiras giratórias fixas ao piso; 394 lugares.": [
  "Oak panelling, long tables and swivel chairs fixed to the floor; 394 seats.",
  "Paneles de roble, mesas largas y sillas giratorias fijadas al suelo; 394 plazas.",
  "Painéil darach, boird fhada agus cathaoireacha rothlacha ceangailte den urlár; 394 suíochán."
 ],
 "Área coberta de convivência na proa.": [
  "Covered social area in the bow.",
  "Zona de convivencia cubierta en proa.",
  "Limistéar comhluadair faoi dhíon sa bhogha."
 ],
 "Corredor de serviço a bombordo, com cerca de 2,6 m de largura, por onde a tripulação e a 3ª classe atravessavam o navio. No museu ele tem a extensão do navio: portas, escadas e portas estanques ficam nas distâncias do modelo, conferidas com o relatório britânico de 1912. Os alojamentos da tripulação ficavam entre ele e o casco. As portas fechadas seguem a planta de 1911 da revista The Shipbuilder, com posição aproximada, e só aparecem as que a imagem deixa ler. Ao lado da casa das máquinas ela desviava para o casco, com uma porta estanque em cada ponta. Um dormitório de garçons e o refeitório dos maquinistas podem ser visitados.": ["Service passage on the port side, about 2.6 m wide, used by the crew and third class to cross the ship. In the museum it runs the length it had aboard: doors, stairs and watertight doors stand at the model's distances, checked against the 1912 British report. The crew's quarters lay between it and the hull. The closed doors follow the 1911 plan published in The Shipbuilder, in approximate positions, and only those the image lets us read are shown. Beside the engine room it swung out towards the hull, with a watertight door at each end. A waiters' dormitory and the engineers' mess can be visited.","Pasillo de servicio a babor, de unos 2,6 m de ancho, por donde la tripulación y la 3ª clase cruzaban el barco. En el museo tiene la extensión del barco: puertas, escaleras y puertas estancas están a las distancias del modelo, comprobadas con el informe británico de 1912. Los alojamientos de la tripulación quedaban entre él y el casco. Las puertas cerradas siguen el plano de 1911 de la revista The Shipbuilder, en posición aproximada, y solo aparecen las que la imagen permite leer. Junto a la sala de máquinas se desviaba hacia el casco, con una puerta estanca en cada extremo. Se pueden visitar un dormitorio de camareros y el comedor de los maquinistas.","Pasáiste seirbhíse ar thaobh na clé, thart ar 2.6 m ar leithead, a d'úsáid an fhoireann agus an tríú grád chun an long a thrasnú. Sa mhúsaem tá fad na loinge ann: tá na doirse, na staighrí agus na doirse uiscedhíonacha ag faid na samhla, seiceáilte le tuarascáil Bhriotanach 1912. Bhí ceathrúna na foirne idir é agus an chabhail. Leanann na doirse dúnta plean 1911 san iris The Shipbuilder, i suíomhanna neasacha, agus ní thaispeántar ach na cinn is féidir a léamh san íomhá. In aice le seomra na n-inneall chas sé amach i dtreo na cabhlach, le doras uiscedhíonach ag gach ceann. Is féidir cuairt a thabhairt ar shuanlios freastalaithe agus ar sheomra bia na n-innealtóirí."],
 "Refeitório dos maquinistas": ["Engineers' mess","Comedor de los maquinistas","Seomra bia na n-innealtóirí"],
 "Escada junto do hospital": ["Staircase by the hospital","Escalera junto al hospital","Staighre in aice leis an ospidéal"],
 "Escada junto do hospital (conveses D e C)": ["Staircase by the hospital (D and C Decks)","Escalera junto al hospital (cubiertas D y C)","Staighre in aice leis an ospidéal (deiceanna D agus C)"],
 "Escada de serviço de bombordo": ["Port-side service staircase","Escalera de servicio de babor","Staighre seirbhíse ar an mbord clé"],
 "Escada de serviço de bombordo (conveses D e E)": ["Port-side service staircase (D and E Decks)","Escalera de servicio de babor (cubiertas D y E)","Staighre seirbhíse ar an mbord clé (deiceanna D agus E)"],
 "Corredor de ré da 1ª classe": ["First-class aft corridor","Pasillo de popa de primera clase","Pasáiste deiridh an chéad ghráid"],
 "Corredor de ré da 1ª classe (convés C)": ["First-class aft corridor (C Deck)","Pasillo de popa de primera clase (cubierta C)","Pasáiste deiridh an chéad ghráid (deic C)"],
 "Corredor de ré da 1ª classe (convés C, boreste)": ["First-class aft corridor (C Deck, starboard)","Pasillo de popa de primera clase (cubierta C, estribor)","Pasáiste deiridh an chéad ghráid (deic C, deasbhord)"],
 "Liga a passagem do hospital, no convés D, a um pequeno patamar no convés C, com porta para a cirurgia. As plantas de 1911 da revista The Shipbuilder mostram a escada no mesmo ponto nos dois conveses e outra porta do patamar, na antepara, para o lado da 2ª classe: ela aparece fechada. O sentido da subida foi deduzido dos patamares; portas, degraus e corrimãos são reconstrução.": ["Links the hospital passage on D Deck to a small landing on C Deck, with a door to the surgery. The 1911 plans in The Shipbuilder show the staircase at the same point on both decks and another door from the landing, in the bulkhead, towards second class: it is shown closed. The direction of climb was inferred from the landings; doors, treads and handrails are a reconstruction.","Une el pasillo del hospital, en la cubierta D, con un pequeño rellano en la cubierta C, con puerta a la consulta médica. Los planos de 1911 de la revista The Shipbuilder muestran la escalera en el mismo punto en las dos cubiertas y otra puerta del rellano, en el mamparo, hacia la segunda clase: aparece cerrada. El sentido de subida se dedujo de los rellanos; puertas, peldaños y pasamanos son reconstrucción.","Nascann sé pasáiste an ospidéil ar dheic D le léibheann beag ar dheic C, a bhfuil doras aige chuig an seomra lia. Taispeánann pleananna 1911 san iris The Shipbuilder an staighre ag an bpointe céanna ar an dá dheic agus doras eile ón léibheann, sa bhulcaed, i dtreo an dara grád: tá sé dúnta anseo. Baineadh treo an dreapaidh as na léibhinn; is athchruthú iad na doirse, na céimeanna agus na ráillí."],
 "Liga o vestíbulo junto do salão da 2ª classe, no convés D, à passagem estreita que saía da Scotland Road, no convés E. As plantas de 1911 da revista The Shipbuilder mostram uma escada no mesmo ponto nos dois conveses. O sentido da subida foi deduzido; portas, degraus e corrimãos são reconstrução.": ["Links the lobby by the second-class saloon on D Deck to the narrow passage off Scotland Road on E Deck. The 1911 plans in The Shipbuilder show a staircase at the same point on both decks. The direction of climb was inferred; doors, treads and handrails are a reconstruction.","Une el vestíbulo junto al salón de segunda clase, en la cubierta D, con el paso estrecho que salía de Scotland Road, en la cubierta E. Los planos de 1911 de la revista The Shipbuilder muestran una escalera en el mismo punto en las dos cubiertas. El sentido de subida es una deducción; puertas, peldaños y pasamanos son reconstrucción.","Nascann sé an forsheomra in aice le seomra bia an dara grád ar dheic D leis an bpasáiste cúng ó Scotland Road ar dheic E. Taispeánann pleananna 1911 san iris The Shipbuilder staighre ag an bpointe céanna ar an dá dheic. Is tátal é treo an dreapaidh; is athchruthú iad na doirse, na céimeanna agus na ráillí."],
 "Continuação do corredor de boreste a ré da escadaria, até a antepara que separava a 1ª da 2ª classe. O traçado, a escada e duas portas de camarote seguem a planta de 1911 da revista The Shipbuilder, com medidas aproximadas. A porta para a entrada da 2ª classe aparece fechada; acabamento e luzes são reconstrução.": ["Continuation of the starboard corridor aft of the staircase, up to the bulkhead between first and second class. The layout, the staircase and two stateroom doors follow the 1911 plan in The Shipbuilder, with approximate measurements. The door to the second-class entrance is shown closed; finishes and lights are a reconstruction.","Continuación del pasillo de estribor a popa de la escalera, hasta el mamparo que separaba la primera de la segunda clase. El trazado, la escalera y dos puertas de camarote siguen el plano de 1911 de la revista The Shipbuilder, con medidas aproximadas. La puerta hacia la entrada de segunda clase aparece cerrada; acabados y luces son reconstrucción.","Leanúint an phasáiste deasbhoird taobh thiar den staighre, go dtí an bulcaed idir an chéad agus an dara grád. Leanann an leagan amach, an staighre agus dhá dhoras cábáin plean 1911 san iris The Shipbuilder, le tomhais neasacha. Taispeántar doras isteach an dara grád dúnta; is athchruthú iad an maisiú agus na soilse."],
 "Refeitório dos maquinistas (convés E)": ["Engineers' mess (E Deck)","Comedor de los maquinistas (cubierta E)","Seomra bia na n-innealtóirí (deic E)"],
 "Sala junto do casco, a bombordo, ao lado da casa das máquinas alternativas. O nome, o lugar, o tamanho aproximado e o canto da porta vêm da planta de 1911 da revista The Shipbuilder. Mesas, cadeiras, louça, estante e casacos são reconstrução: não encontramos fotografia desta sala.": ["A room against the hull on the port side, beside the reciprocating engine room. Its name, place, approximate size and the corner of the door come from the 1911 plan in The Shipbuilder. Tables, chairs, tableware, bookcase and coats are a reconstruction: we found no photograph of this room.","Sala junto al casco, a babor, al lado de la sala de máquinas alternativas. El nombre, el lugar, el tamaño aproximado y la esquina de la puerta vienen del plano de 1911 de la revista The Shipbuilder. Mesas, sillas, vajilla, estantería y abrigos son reconstrucción: no encontramos fotografía de esta sala.","Seomra in aice leis an gcabhail ar an mbord clé, taobh le seomra na n-inneall cómhalartach. Is ó phlean 1911 san iris The Shipbuilder a thagann an t-ainm, an áit, an méid neasach agus cúinne an dorais. Is athchruthú iad na boird, na cathaoireacha, na soithí, an leabhragán agus na cótaí: níor aimsíomar grianghraf den seomra seo."],
 "Dormitório de 38 garçons do salão": ["Dormitory for 38 saloon waiters","Dormitorio de 38 camareros del salón","Suanlios do 38 freastalaí sa salún"],
 "Dormitório dos garçons": ["Waiters' dormitory","Dormitorio de los camareros","Suanlios na bhfreastalaithe"],
 "Um dos dormitórios coletivos entre a Scotland Road e o casco, a bombordo. A planta de 1911 da revista The Shipbuilder dá o tamanho aproximado, o lugar da porta e o número de ocupantes: 38 garçons do salão da 1ª classe. Beliches, mesa, armários, roupas e cores são reconstrução: não encontramos fotografia deste dormitório.": ["One of the shared dormitories between Scotland Road and the hull, on the port side. The 1911 plan in The Shipbuilder gives the approximate size, the place of the door and the number of occupants: 38 first-class saloon waiters. Bunks, table, lockers, clothes and colours are a reconstruction: we found no photograph of this dormitory.","Uno de los dormitorios colectivos entre la Scotland Road y el casco, a babor. El plano de 1911 de la revista The Shipbuilder da el tamaño aproximado, el lugar de la puerta y el número de ocupantes: 38 camareros del salón de primera clase. Literas, mesa, taquillas, ropa y colores son reconstrucción: no encontramos fotografía de este dormitorio.","Ceann de na suanliosanna roinnte idir Scotland Road agus an chabhail, ar an mbord clé. Tugann plean 1911 san iris The Shipbuilder an méid neasach, áit an dorais agus líon na ndaoine: 38 freastalaí de shalún an chéad ghráid. Is athchruthú iad na buncanna, an bord, na taisceadáin, na héadaí agus na dathanna: níor aimsíomar grianghraf den suanlios seo."],
 "Longo corredor de serviço a bombordo, usado pela tripulação e pela 3ª classe para atravessar o navio.": [
  "Long service passage to port, used by crew and third class to cross the ship.",
  "Largo pasillo de servicio a babor, utilizado por tripulación y tercera clase para atravesar el buque.",
  "Dorchla fada seirbhíse ar chlébhord, a d’úsáid an fhoireann agus an tríú rang chun dul tríd an long."
 ],
 "A boreste.": [
  "On the starboard side.",
  "A estribor.",
  "Ar dheisbhord."
 ],
 "Distribuídas pelos conveses D a G, a ré.": [
  "Distributed across decks D to G, aft.",
  "Distribuidas entre las cubiertas D y G, a popa.",
  "Scaipthe ar dheiceanna D go G, ar deireadh."
 ],
 "Mulheres desacompanhadas e famílias.": [
  "Unaccompanied women and families.",
  "Mujeres solas y familias.",
  "Mná gan tionlacan agus teaghlaigh."
 ],
 "Tanque de água do mar aquecida, de cerca de 9 × 4 m, a boreste. Uma das primeiras a bordo de um navio.": [
  "Heated seawater pool, about 9 × 4 m, on the starboard side. One of the earliest aboard a ship.",
  "Piscina de agua de mar climatizada, de unos 9 × 4 m, a estribor. Una de las primeras a bordo de un buque.",
  "Linn sáile téite, thart ar 9 × 4 m, ar dheisbhord. Ceann de na chéad linnte ar bord loinge."
 ],
 "Salas quente, temperada e fria, banho a vapor e uma sala de repouso em estilo mourisco, com azulejos.": [
  "Hot, warm and cold rooms, a steam bath and a Moorish-style tiled cooling room.",
  "Salas caliente, templada y fría, baño de vapor y sala de descanso de estilo morisco con azulejos.",
  "Seomraí teo, measartha agus fuara, folcadán gaile agus seomra scíthe tílithe sa stíl Mhúrach."
 ],
 "Duas salas separadas por uma antepara, com 473 lugares e refeições em turnos.": [
  "Two rooms separated by a bulkhead, with 473 seats and meals served in sittings.",
  "Dos salas separadas por un mamparo, con 473 plazas y comidas por turnos.",
  "Dhá sheomra scartha le bulc-cheann, le 473 suíochán agus béilí i sealanna."
 ],
 "Homens desacompanhados.": [
  "Unaccompanied men.",
  "Hombres solos.",
  "Fir gan tionlacan."
 ],
 "Com galeria de observação no convés F e um instrutor.": [
  "With an observation gallery on F Deck and an instructor.",
  "Con galería de observación en cubierta F y un instructor.",
  "Le gailearaí féachana ar dheic F agus teagascóir."
 ],
 "Cinco funcionários separavam a correspondência em viagem - daí o “RMS”, Royal Mail Ship.": [
  "Five clerks sorted mail during the voyage, hence RMS: Royal Mail Ship.",
  "Cinco empleados clasificaban el correo durante el viaje; de ahí RMS: Royal Mail Ship.",
  "Rinne cúigear cléireach an post a shórtáil le linn an turais; as sin RMS: Royal Mail Ship."
 ],
 "Malas postais e bagagem de porão.": [
  "Mailbags and luggage in the hold.",
  "Sacas de correo y equipaje en la bodega.",
  "Málaí poist agus bagáiste i mbolg na loinge."
 ],
 "Carga geral, içada pelas escotilhas por guindastes elétricos. Os porões eram numerados de 1 a 6 e tinham sete escotilhas: as de número 1 a 3 a vante, duas menores, fora da linha de centro, para o porão 4, e as de número 5 e 6 a ré. O relatório britânico conta os espaços abaixo do convés G de outro modo, sem que houvesse um sétimo porão numerado. Na planta de 1911, o compartimento da escotilha nº 2, no órlope, traz a indicação \"carga ou automóveis\".": ["General cargo, hoisted through the hatches by electric cranes. The holds were numbered 1 to 6 and had seven hatches: numbers 1 to 3 forward, two smaller ones off the centre line for hold 4, and numbers 5 and 6 aft. The British report counts the spaces below G Deck in another way, but there was no seventh numbered hold. On the 1911 plan, the compartment of No. 2 hatch, on the orlop, is marked \"cargo or motor cars\".","Carga general, izada por las escotillas con grúas eléctricas. Las bodegas se numeraban del 1 al 6 y tenían siete escotillas: las números 1 a 3 a proa, dos más pequeñas, fuera de la línea central, para la bodega 4, y las números 5 y 6 a popa. El informe británico cuenta los espacios bajo la cubierta G de otro modo, sin que hubiera una séptima bodega numerada. En el plano de 1911, el compartimento de la escotilla n.º 2, en el sollado, lleva la indicación \"carga o automóviles\".","Lasta ginearálta, ardaithe trí na haistí le craenacha leictreacha. Bhí na coimeádáin uimhrithe 1 go 6 agus seacht haiste acu: uimhreacha 1 go 3 chun tosaigh, dhá cheann níos lú, lasmuigh den lárlíne, do choimeádán 4, agus uimhreacha 5 agus 6 chun deiridh. Déanann tuarascáil na Breataine na spásanna faoi dheic G a chomhaireamh ar bhealach eile, ach ní raibh seachtú coimeádán uimhrithe ann. I bplean 1911, tá \"lasta nó gluaisteáin\" marcáilte ar urrann haiste uimh. 2, ar an orlop."],
 "Carnes, peixes, laticínios, frutas e flores, em câmaras separadas.": [
  "Meat, fish, dairy products, fruit and flowers in separate chambers.",
  "Carne, pescado, lácteos, fruta y flores en cámaras separadas.",
  "Feoil, iasc, táirgí déiríochta, torthaí agus bláthanna i seomraí ar leith."
 ],
 "Detectar região por GPS": [
  "Detect region by GPS",
  "Detectar región por GPS",
  "Aimsigh réigiún le GPS"
 ],
 "Usa sua localização apenas neste dispositivo, mediante autorização. Nenhuma coordenada é enviada ou armazenada.": [
  "Uses your location only on this device, with permission. No coordinates are sent or stored.",
  "Usa tu ubicación solo en este dispositivo, con permiso. No se envían ni almacenan coordenadas.",
  "Úsáidtear do shuíomh ar an ngléas seo amháin, le cead. Ní sheoltar ná ní stóráiltear comhordanáidí."
 ],
 "Localização indisponível. Mantivemos o idioma atual.": [
  "Location unavailable. Your current language is unchanged.",
  "Ubicación no disponible. Se mantiene el idioma actual.",
  "Níl an suíomh ar fáil. Coinníodh an teanga reatha."
 ],
 "Grande Escadaria - entrada do convés dos Botes": [
  "Grand Staircase - Boat Deck entrance",
  "Gran Escalera - entrada de cubierta de botes",
  "An Staighre Mhór - bealach isteach dheic na mbád"
 ],
 "Corredor dos oficiais e sala Marconi": [
  "Officers’ corridor and Marconi room",
  "Pasillo de oficiales y sala Marconi",
  "Dorchla na n-oifigeach agus seomra Marconi"
 ],
 "CARGA": [
  "CARGO",
  "CARGA",
  "LASTAS"
 ],
 "GERADORES": [
  "GENERATORS",
  "GENERADORES",
  "GINEADÓIRÍ"
 ],
 "ELÉTRICOS": [
  "ELECTRIC",
  "ELÉCTRICOS",
  "LEICTREACHA"
 ],
 "ALTERNAT.": [
  "RECIPROCATING",
  "ALTERNAT.",
  "CÓMHALARTACHA"
 ],
 "CARVOEIRA": [
  "COAL BUNKER",
  "CARBONERA",
  "STÓRAS GUAIL"
 ],
 "PIQUE DE": [
  "FORE",
  "PIQUE DE",
  "BOLG"
 ],
 "VANTE": [
  "PEAK",
  "PROA",
  "TOSAIGH"
 ],
 "Noite sem lua, mar parado, cerca de 22 nós (41 km/h). Sem ondas quebrando na base do gelo, o iceberg é quase invisível.": [
  "Moonless night, calm sea, about 22 knots (41 km/h). With no waves breaking at the base of the ice, the iceberg is almost invisible.",
  "Noche sin luna, mar en calma, unos 22 nudos (41 km/h). Sin olas que rompan al pie del hielo, el iceberg es casi invisible.",
  "Oíche gan ghealach, farraige chiúin, thart ar 22 snaidhm (41 km/u). Gan tonnta ag briseadh ag bun an oighir, is ar éigean atá an cnoc oighir le feiceáil."
 ],
 "O vigia Frederick Fleet toca o sino três vezes e telefona à ponte: “Iceberg, bem à frente!”. O primeiro oficial Murdoch manda virar o leme e sinaliza às máquinas. A proa começa a guinar para bombordo.": [
  "Lookout Frederick Fleet rings the bell three times and phones the bridge: “Iceberg, right ahead!” First Officer Murdoch orders the helm turned and signals the engine room. The bow begins turning to port.",
  "El vigía Frederick Fleet toca tres veces la campana y llama al puente: «¡Iceberg justo delante!». El primer oficial Murdoch ordena girar el timón y señala a máquinas. La proa empieza a virar a babor.",
  "Buaileann an faireoir Frederick Fleet an clog trí huaire agus cuireann sé glaoch ar an droichead: “Cnoc oighir díreach romhainn!” Ordaíonn an chéad oifigeach Murdoch an stiúir a chasadh agus comhartha a thabhairt do sheomra na n-inneall. Tosaíonn an bogha ag casadh ar chlébhord."
 ],
 "Cerca de 37 segundos depois, a parte submersa do iceberg raspa o costado de boreste durante uns 10 segundos. Não é um rasgo contínuo: as costuras de rebites cedem em vários pontos ao longo de cerca de 90 m (faixa vermelha no casco), somando pouco mais de 1 m² de abertura. Seis compartimentos de vante começam a alagar; as máquinas param.": [
  "About 37 seconds later the submerged ice scrapes the starboard side for roughly 10 seconds. Rather than a continuous gash, riveted seams give way at several points along about 90 m (red band on the hull), totalling just over 1 m² of openings. Six forward compartments begin flooding; the engines stop.",
  "Unos 37 segundos después, el hielo sumergido roza estribor durante unos 10 segundos. No es una abertura continua: ceden las uniones remachadas en varios puntos a lo largo de unos 90 m (franja roja del casco), con algo más de 1 m² de abertura. Se inundan seis compartimentos de proa; las máquinas se detienen.",
  "Thart ar 37 soicind ina dhiaidh sin scríobann an t-oighear faoi uisce taobh deas na loinge ar feadh tuairim is 10 soicind. Ní scoilt leanúnach atá ann: géilleann na hailt seamaithe ag roinnt pointí feadh thart ar 90 m (an stiall dhearg ar an gcabhail), os cionn 1 m² d'oscailtí san iomlán. Tosaíonn sé urrann tosaigh ag líonadh le huisce; stopann na hinnill."
 ],
 "A água já subiu cerca de 4 m na proa. O projetista Thomas Andrews inspeciona os danos e conclui que o navio não se salvará.": [
  "Water has risen about 4 m in the bow. Designer Thomas Andrews inspects the damage and concludes the ship cannot be saved.",
  "El agua ha subido unos 4 m en proa. El diseñador Thomas Andrews inspecciona los daños y concluye que el buque no puede salvarse.",
  "Tá an t-uisce ardaithe thart ar 4 m sa bhogha. Scrúdaíonn an dearthóir Thomas Andrews an damáiste agus tagann sé ar an gconclúid nach féidir an long a shábháil."
 ],
 "O comandante Smith manda descobrir os botes e reunir os passageiros.": [
  "Captain Smith orders the lifeboats uncovered and the passengers assembled.",
  "El capitán Smith ordena descubrir los botes y reunir a los pasajeros.",
  "Ordaíonn an Captaen Smith na báid tarrthála a nochtadh agus na paisinéirí a bhailiú."
 ],
 "Phillips começa a transmitir o pedido de socorro CQD. O Carpathia, a cerca de 93 km, responde e ruma para o local.": [
  "Phillips begins transmitting the CQD distress call. Carpathia, about 93 km away, replies and heads towards the position.",
  "Phillips empieza a transmitir la llamada de socorro CQD. El Carpathia, a unos 93 km, responde y se dirige al lugar.",
  "Tosaíonn Phillips ag tarchur an ghlao anacra CQD. Freagraíonn an Carpathia, thart ar 93 km ar shiúl, agus téann sí i dtreo an tsuímh."
 ],
 "Desce o primeiro bote, o nº 7, com muitos lugares vazios. Sobe o primeiro foguete de sinalização. Phillips passa a usar também o SOS.": [
  "The first lifeboat, No. 7, is lowered with many empty seats. The first signal rocket is fired. Phillips also begins using SOS.",
  "Se baja el primer bote, el número 7, con muchas plazas vacías. Se lanza el primer cohete de señalización. Phillips empieza a utilizar también SOS.",
  "Íslítear an chéad bhád tarrthála, Uimh. 7, le go leor suíochán folamh. Scaoiltear an chéad roicéad comhartha. Tosaíonn Phillips ag úsáid SOS freisin."
 ],
 "A inclinação é evidente e a água chega ao castelo de proa. Os botes passam a sair mais cheios.": [
  "The tilt is obvious and water reaches the forecastle. Lifeboats begin leaving with more occupants.",
  "La inclinación es evidente y el agua llega al castillo de proa. Los botes empiezan a salir más llenos.",
  "Tá an claonadh soiléir agus sroicheann an t-uisce an caisleán tosaigh. Tosaíonn na báid tarrthála ag imeacht le níos mó daoine."
 ],
 "Últimos sinais ouvidos com clareza pelo Carpathia. A proa está submersa.": [
  "Carpathia hears the last clear signals. The bow is submerged.",
  "El Carpathia recibe las últimas señales claras. La proa está sumergida.",
  "Cloiseann an Carpathia na comharthaí soiléire deireanacha. Tá an bogha faoi uisce."
 ],
 "Desce o desmontável D, o último bote arriado pelos turcos. Mais de 1.500 pessoas continuam a bordo.": [
  "Collapsible D, the last boat lowered by davits, leaves the ship. More than 1,500 people remain aboard.",
  "Se baja el plegable D, el último bote arriado por pescantes. Más de 1.500 personas siguen a bordo.",
  "Íslítear bád infhillte D, an bád deireanach ó na deibhéid. Tá breis agus 1,500 duine fós ar bord."
 ],
 "Última transmissão de rádio. As luzes ficam avermelhadas e começam a piscar. A primeira chaminé cai para a frente e a popa se ergue.": [
  "Last wireless transmission. The lights turn reddish and begin flickering. The first funnel falls forward and the stern rises.",
  "Última transmisión de radio. Las luces se vuelven rojizas y parpadean. La primera chimenea cae hacia delante y la popa se eleva.",
  "An tarchur raidió deireanach. Éiríonn na soilse dearg agus tosaíonn siad ag caochaíl. Titeann an chéad simléar chun tosaigh agus ardaíonn an deireadh."
 ],
 "As luzes se apagam de vez. O casco se parte entre a 3ª e a 4ª chaminés. A proa mergulha; a popa cai de volta por um instante.": [
  "The lights go out completely. The hull breaks between the third and fourth funnels. The bow plunges; the stern briefly falls back.",
  "Las luces se apagan por completo. El casco se parte entre la tercera y cuarta chimeneas. La proa se hunde y la popa vuelve a caer por un instante.",
  "Múchtar na soilse go hiomlán. Briseann an chabhail idir an tríú agus an ceathrú simléar. Tumann an bogha; titeann an deireadh siar ar feadh nóiméid."
 ],
 "A popa, alagando, ergue-se quase na vertical.": [
  "As it floods, the stern rises almost vertically.",
  "La popa, al inundarse, se eleva casi verticalmente.",
  "De réir mar a líonann sé le huisce, ardaíonn an deireadh beagnach go hingearach."
 ],
 "A popa desliza para baixo e desaparece. Cerca de 1.500 pessoas ficam na água, a −2 °C. Os botes, muitos com lugares vazios, mantêm distância; poucos voltam para procurar sobreviventes.": [
  "The stern slides down and disappears. Around 1,500 people are left in water at −2 °C. Many lifeboats have empty seats but keep their distance; few return to look for survivors.",
  "La popa desciende y desaparece. Unas 1.500 personas quedan en el agua a −2 °C. Muchos botes tienen plazas vacías, pero mantienen la distancia; pocos regresan a buscar supervivientes.",
  "Sleamhnaíonn an deireadh síos agus imíonn sé as radharc. Fágtar thart ar 1,500 duine san uisce ag −2 °C. Tá suíocháin fholmha i mórán bád, ach fanann siad i bhfad amach; is beag bád a fhilleann ar thóir marthanóirí."
 ],
 "As duas seções descem separadas, por 3.800 m de água. A proa, afilada, desce planando para a frente. A popa, ainda com ar preso, é esmagada pela pressão, gira e cai quase a pique. O mastro de proa tomba para trás, sobre a ponte de comando; o mastro principal, na popa, já se perdeu quando ela se ergueu. Estimativas falam em 5 a 10 minutos até o fundo. Na superfície, o Carpathia recolhe os botes a partir das 04h10; perto de 710 pessoas sobrevivem.": [
  "The two sections descend separately through 3,800 m of water. The streamlined bow glides forward. The stern, still containing trapped air, is crushed by pressure, rotates and falls almost straight down. The foremast falls back across the bridge; the mainmast was lost when the stern rose. Estimates put the descent at 5–10 minutes. At the surface, Carpathia begins picking up lifeboats from 04:10; about 710 people survive.",
  "Las dos secciones descienden por separado a través de 3.800 m de agua. La proa afilada planea hacia delante. La popa, con aire atrapado, es aplastada por la presión, gira y cae casi a plomo. El mástil de proa cae sobre el puente; el principal ya se había perdido al elevarse la popa. Se estiman 5 a 10 minutos hasta el fondo. En superficie, el Carpathia recoge los botes desde las 04:10; sobreviven unas 710 personas.",
  "Téann an dá chuid síos ar leith trí 3,800 m uisce. Sleamhnaíonn an bogha sruthlínithe chun tosaigh. Brúnn an brú an deireadh, a bhfuil aer gafa ann fós, agus rothlaíonn sé agus titeann sé beagnach díreach síos. Titeann an crann tosaigh siar thar an droichead; cailleadh an príomhchrann nuair a d'ardaigh an deireadh. Meastar 5–10 nóiméad go bun na farraige. Ar an dromchla tosaíonn an Carpathia ag bailiú na mbád ó 04:10; maireann thart ar 710 duine."
 ],
 "A proa bate a dezenas de km/h e enterra a roda de proa cerca de 18 m no sedimento; continua reconhecível. A popa, muito mais danificada, tem os conveses desabados uns sobre os outros. As duas ficam a cerca de 600 m uma da outra, voltadas em sentidos opostos, a 3.800 m de profundidade e a cerca de 21 km da posição transmitida no pedido de socorro. Entre elas, um campo de destroços com as cinco caldeiras de face simples, carvão, louça e objetos pessoais. Os destroços foram localizados em 1º de setembro de 1985 pela expedição de Robert Ballard e Jean-Louis Michel.": [
  "The bow strikes at tens of km/h, burying its stem about 18 m in sediment, but remains recognisable. The much more damaged stern has collapsed decks. The sections lie about 600 m apart, facing opposite directions, at 3,800 m depth and about 21 km from the distress-call position. Between them is a debris field with the five single-ended boilers, coal, crockery and personal objects. The wreck was located on 1 September 1985 by the Robert Ballard and Jean-Louis Michel expedition.",
  "La proa impacta a decenas de km/h y entierra la roda unos 18 m en el sedimento, pero sigue siendo reconocible. La popa, mucho más dañada, tiene las cubiertas colapsadas. Ambas partes están a unos 600 m entre sí, orientadas en sentidos opuestos, a 3.800 m de profundidad y unos 21 km de la posición transmitida en el socorro. Entre ellas hay un campo de restos con las cinco calderas de una sola cara, carbón, vajilla y objetos personales. Los restos fueron localizados el 1 de septiembre de 1985 por la expedición de Robert Ballard y Jean-Louis Michel.",
  "Buaileann an bogha ag na deicheanna km/u agus téann a stuaic thart ar 18 m isteach sa dríodar, ach is féidir é a aithint fós. Tá na deiceanna tite ar a chéile sa deireadh, atá i bhfad níos measa. Tá an dá chuid thart ar 600 m óna chéile, ag féachaint i dtreonna contrártha, ag doimhneacht 3,800 m agus thart ar 21 km ón suíomh sa ghlao anacra. Eatarthu tá réimse smionagair leis na cúig choire aon-taobhacha, gual, gréithe agus earraí pearsanta. D'aimsigh turas Robert Ballard agus Jean-Louis Michel an raic ar 1 Meán Fómhair 1985."
 ],
 "o telégrafo só transmite a ordem. Na ponte o oficial move a alavanca (ponteiro preto); na casa de máquinas toca uma campainha e o ponteiro repete a ordem. O maquinista confirma levando a sua alavanca à mesma posição (ponteiro vermelho) e só então manobra as válvulas à mão. A turbina central só trabalha avante e a partir de meia força; em manobras e a ré, apenas os hélices laterais giram. Rotações e velocidades são estimativas da simulação.": [
  "The telegraph only transmits orders. The officer moves the lever on the bridge (black pointer); a bell rings in the engine room and the pointer repeats the order. The engineer confirms by moving their lever to the same position (red pointer), then operates the valves manually. The central turbine works only ahead from half power; during manoeuvres and astern, only the wing propellers turn. RPM and speeds are simulation estimates.",
  "El telégrafo solo transmite órdenes. El oficial mueve la palanca en el puente (aguja negra); en máquinas suena una campana y la aguja repite la orden. El maquinista confirma con su palanca en la misma posición (aguja roja) y después acciona las válvulas a mano. La turbina central funciona solo avante desde media fuerza; en maniobras y marcha atrás solo giran las hélices laterales. Revoluciones y velocidades son estimaciones.",
  "Ní dhéanann an teileagraf ach orduithe a tharchur. Bogann an t-oifigeach an luamhán ar an droichead (pointeoir dubh); buaileann clog i seomra na n-inneall agus athdhéanann an pointeoir an t-ordú. Deimhníonn an t-innealtóir é lena luamhán féin (pointeoir dearg), ansin oibríonn sé na comhlaí de láimh. Ní oibríonn an tuirbín lárnach ach chun tosaigh ó leathchumhacht; le linn ainlithe agus ar gcúl, ní rothlaíonn ach na liáin taobh. Is meastacháin insamhalta iad na luasanna agus na réabhlóidí."
 ],
 "o controle gira o leme do modelo; com o navio em marcha, o rumo muda e a esteira se curva. O navio permanece no centro da cena - é o mar que passa. Taxa de guinada e raio de giro são estimativas. O timão do modelo é fixo: não gira com o leme.": [
  "The control turns the model rudder; when the ship is moving, its heading changes and the wake curves. The ship stays at the centre of the scene while the sea moves. Turning rate and radius are estimates. The model wheel is fixed and does not turn with the rudder.",
  "El control gira el timón del modelo; con el buque en marcha cambia el rumbo y se curva la estela. El buque permanece en el centro mientras se mueve el mar. La velocidad y el radio de giro son estimaciones. La rueda del modelo es fija y no gira con el timón.",
  "Casann an rialtán stiúir na samhla; nuair a ghluaiseann an long, athraíonn an cúrsa agus cuarann an lorg. Fanann an long i lár an radhairc agus gluaiseann an fharraige. Is meastacháin iad ráta agus ga an chasta. Tá roth na samhla socraithe agus ní chasann sé leis an stiúir."
 ],
 "Digite uma mensagem. Cada letra vira pontos e traços; o operador os enviava abrindo e fechando o circuito do transmissor de centelha com a chave.": [
  "Type a message. Each letter becomes dots and dashes; the operator sent them by opening and closing the spark transmitter circuit with the key.",
  "Escribe un mensaje. Cada letra se convierte en puntos y rayas; el operador los enviaba abriendo y cerrando el circuito del transmisor de chispa con la llave.",
  "Clóscríobh teachtaireacht. Déantar poncanna agus daiseanna de gach litir; sheol an t-oibreoir iad trí chiorcad an tarchuradóra spréiche a oscailt agus a dhúnadh leis an eochair."
 ],
 "o telégrafo de ordens liga a ponte à casa de máquinas por cabos e correntes, dentro do navio. A telegrafia sem fio Marconi envia ondas de rádio pela antena a outros navios e a estações em terra. “CQD” era o pedido de socorro da Marconi; “SOS” era o sinal internacional mais recente. Na noite de 14 para 15 de abril Phillips usou os dois. “MGY” era o indicativo do Titanic. Phillips morreu no naufrágio; Bride sobreviveu.": [
  "The engine order telegraph connects the bridge and engine room by cables and chains inside the ship. Marconi wireless sends radio waves to ships and shore stations. CQD was Marconi’s distress call; SOS was the newer international signal. On 14–15 April Phillips used both. MGY was Titanic’s call sign. Phillips died; Bride survived.",
  "El telégrafo de órdenes une el puente y máquinas mediante cables y cadenas dentro del buque. La telegrafía inalámbrica Marconi envía ondas de radio a buques y estaciones terrestres. CQD era la llamada de socorro de Marconi; SOS era la señal internacional más reciente. La noche del 14 al 15 de abril Phillips usó ambas. MGY era el indicativo del Titanic. Phillips murió; Bride sobrevivió.",
  "Ceanglaíonn an teileagraf orduithe an droichead agus seomra na n-inneall le cáblaí agus slabhraí. Seolann raidió Marconi tonnta raidió chuig longa agus stáisiúin ar tír. Ba é CQD glao anacra Marconi; ba é SOS an comhartha idirnáisiúnta ba nuaí. D'úsáid Phillips an dá cheann oíche 14–15 Aibreán. Ba é MGY comhartha glao an Titanic. Fuair Phillips bás; mhair Bride."
 ],
 "Escolha um cenário hipotético ou toque nos compartimentos (1 = proa). A água entra nos escolhidos até igualar o nível do mar; o navio afunda um pouco e inclina.": [
  "Choose a hypothetical scenario or tap compartments (1 = bow). Water enters the selected compartments until it reaches sea level; the ship sinks slightly and tilts.",
  "Elige un escenario hipotético o toca los compartimentos (1 = proa). El agua entra hasta igualar el nivel del mar; el buque se hunde un poco y se inclina.",
  "Roghnaigh cás hipitéiseach nó tapáil na hurranna (1 = bogha). Téann uisce isteach go leibhéal na farraige; téann an long síos beagán agus claonann sí."
 ],
 "hidrostática linear (afundamento e inclinação proporcionais ao peso da água), sem adernamento lateral. A fração de cada compartimento que a água pode ocupar foi ajustada (40% nos porões, 70% nas praças de máquinas). A água passa por cima de uma antepara quando ultrapassa o seu topo (convés E a meio-navio, D nas extremidades). O modelo foi calibrado para reproduzir o critério de projeto documentado: o navio flutua com dois compartimentos quaisquer alagados, ou com os quatro primeiros - não com cinco.": [
  "Linear hydrostatics (sinkage and trim proportional to water weight), without lateral list. The floodable fraction was adjusted (40% in holds, 70% in machinery spaces). Water spills over a bulkhead above its top (E Deck amidships, D at the ends). The model is calibrated to the documented design criterion: afloat with any two compartments flooded, or the first four, but not five.",
  "Hidrostática lineal (hundimiento e inclinación proporcionales al peso del agua), sin escora lateral. Se ajustó la fracción inundable (40% en bodegas, 70% en espacios de máquinas). El agua rebasa el mamparo al superar su parte superior (cubierta E en el centro, D en los extremos). El modelo reproduce el criterio de diseño documentado: flota con dos compartimentos cualesquiera inundados o los cuatro primeros, no con cinco.",
  "Hidreastataic líneach (tolladh agus claonadh i gcomhréir le meáchan an uisce), gan claonadh cliathánach. Coigeartaíodh an codán intuilte (40% sna boilg, 70% i spásanna innealra). Sreabhann uisce thar bhulc-cheann os cionn a bharr (deic E i lár na loinge, D ag na foircinn). Calabraíodh an tsamhail de réir an chritéir dhearaidh doiciméadaithe: fanann an long ar snámh le dhá urrann ar bith nó na chéad cheithre cinn faoi uisce, ach ní le cúig cinn."
 ],
 "Nos cenários 3D, da esquerda para a direita: 1ª, 2ª e 3ª classes, na mesma escala. São reconstruções visuais a partir de descrições e fotografias da época (em boa parte, do gêmeo Olympic).": [
  "In the 3D scenes, left to right: first, second and third class, at the same scale. Visual reconstructions from period descriptions and photographs, largely of sister ship Olympic.",
  "En los escenarios 3D, de izquierda a derecha: primera, segunda y tercera clase, a la misma escala. Reconstrucciones visuales a partir de descripciones y fotos de época, en gran parte del gemelo Olympic.",
  "Sna radhairc 3T, ó chlé go deas: an chéad, an dara agus an tríú rang, ar an scála céanna. Athchruthuithe amhairc bunaithe ar thuairiscí agus grianghraif na linne, cuid mhór díobh den chomhlong Olympic."
 ],
 "Sobre o teto do fundo duplo ficam as seis salas de caldeiras, a casa de máquinas, a sala da turbina e a dos dínamos.": ["Above the tank top are six boiler rooms, the engine room, turbine room and dynamo room.","Sobre el doble fondo están las seis salas de calderas, la sala de máquinas, la de turbina y la de dinamos.","Os cionn an bhoinn dhúbailte tá sé sheomra coirí, seomra na n-inneall, seomra an tuirbín agus seomra na ndinimónna."],
 "Sobre o teto do fundo duplo ficam as seis salas de caldeiras, a casa de máquinas, a sala da turbina e a dos dínamos. Toque nas máquinas para abrir as fichas.": [
  "Above the tank top are six boiler rooms, the engine room, turbine room and dynamo room. Tap machinery to open its fact sheet.",
  "Sobre el doble fondo están las seis salas de calderas, la sala de máquinas, la de turbina y la de dinamos. Toca las máquinas para abrir sus fichas.",
  "Os cionn an bhoinn dhúbailte tá sé sheomra coirí, seomra na n-inneall, seomra an tuirbín agus seomra na ndinimónna. Tapáil an t-innealra chun a bhileog eolais a oscailt."
 ],
 "Planta esquemática: mostra os ambientes principais nas posições aproximadas, não cada camarote.": [
  "Schematic plan: main rooms in approximate positions, not every cabin.",
  "Plano esquemático: muestra los espacios principales en posiciones aproximadas, no cada camarote.",
  "Plean scéimreach: na príomhsheomraí ina suíomhanna neasacha, ní gach cábán."
 ],
 "Dois vigias ficavam aqui, a cerca de 29 m acima da água, em turnos de duas horas, atentos a luzes, navios, destroços e gelo. Ao avistar algo, tocavam o sino - um toque para objeto a bombordo, dois a boreste, três bem à frente - e telefonavam à ponte, onde o oficial de quarto decidia a manobra.": [
  "Two lookouts stood here, about 29 m above the water, in two-hour watches, looking for lights, ships, debris and ice. They rang the bell: one for port, two for starboard, three for straight ahead, and phoned the bridge where the officer of the watch decided the manoeuvre.",
  "Dos vigías estaban aquí, a unos 29 m sobre el agua, en turnos de dos horas, atentos a luces, buques, restos y hielo. Tocaban la campana: una vez a babor, dos a estribor, tres justo delante, y llamaban al puente, donde el oficial de guardia decidía la maniobra.",
  "Bhíodh beirt fhaireoirí anseo, thart ar 29 m os cionn an uisce, ar sealanna dhá uair an chloig, ag faire ar shoilse, longa, smionagar agus oighear. Bhuaileadh siad an clog: uair amháin ar chlébhord, faoi dhó ar dheisbhord, trí huaire díreach chun tosaigh, agus chuiridís glaoch ar an droichead, áit a roghnaíodh an t-oifigeach faire an t-ainliú."
 ],
 "Os binóculos da gávea não estavam disponíveis na travessia: ficaram trancados num armário depois de uma troca de oficiais em Southampton. Seu efeito é discutido - binóculos ajudam a identificar o que já foi visto, mas estreitam o campo de busca. Pesaram mais as condições da noite: sem lua e com mar parado, não havia espuma quebrando na base do gelo, e o iceberg só se destacou do horizonte a poucas centenas de metros.": [
  "The crow’s nest binoculars were unavailable during the voyage, locked in a cupboard after an officer change in Southampton. Their effect is debated: binoculars identify objects already seen but narrow the search field. The moonless night and calm sea mattered more; no foam broke at the ice base, and the iceberg stood out only a few hundred metres away.",
  "Los prismáticos de la cofa no estaban disponibles: quedaron bajo llave tras un cambio de oficiales en Southampton. Su efecto es discutido: ayudan a identificar lo ya visto, pero estrechan el campo de búsqueda. Pesaron más la noche sin luna y el mar en calma: no rompía espuma al pie del hielo y el iceberg solo destacó a pocos cientos de metros.",
  "Ní raibh déshúiligh nead na préachóige ar fáil: bhí siad faoi ghlas tar éis athrú oifigeach i Southampton. Tá a dtionchar faoi chaibidil: aithníonn siad rudaí atá feicthe cheana ach cúngaíonn siad an réimse cuardaigh. Bhí tábhacht níos mó leis an oíche gan ghealach agus an fharraige chiúin; ní raibh cúr ag bun an oighir agus níor sheas sé amach go dtí cúpla céad méadar."
 ],
 "Ligue “Noite” para comparar: o bloco à frente (demonstração, cerca de 500 m) quase desaparece. “Ocultar iceberg” deixa só o mar e o horizonte.": [
  "Turn on Night to compare: the block ahead (demonstration, about 500 m) nearly disappears. Hide iceberg leaves only sea and horizon.",
  "Activa Noche para comparar: el bloque de delante (demostración, unos 500 m) casi desaparece. Ocultar iceberg deja solo mar y horizonte.",
  "Cuir Oíche ar siúl chun comparáid a dhéanamh: imíonn an bloc romhainn (léiriú, thart ar 500 m) beagnach as radharc. Fágann Folaigh an cnoc oighir an fharraige agus an léaslíne amháin."
 ],
 "Três elevadores elétricos da 1ª classe ficavam logo a vante da Grande Escadaria e serviam do convés A ao E, com ascensoristas. Escolha o convés.": [
  "Three first-class electric lifts stood just forward of the Grand Staircase, serving decks A to E with lift attendants. Choose a deck.",
  "Tres ascensores eléctricos de primera clase estaban delante de la Gran Escalera y servían las cubiertas A a E con ascensoristas. Elige cubierta.",
  "Bhí trí ardaitheoir leictreacha den chéad rang díreach chun tosaigh den Staighre Mhór, ag freastal ar dheiceanna A go E le hoibreoirí ardaitheora. Roghnaigh deic."
 ],
 "Na escadaria, as cabines sobem e descem atrás das grades. A viagem é uma transição do museu, com indicador de andar, até um ambiente daquele convés.": [
  "The lift cars rise and descend behind the grilles. The journey is a museum transition, with a floor indicator, to a room on that deck.",
  "Las cabinas suben y bajan tras las rejas. El trayecto es una transición del museo, con indicador de piso, hasta un espacio de esa cubierta.",
  "Ardaíonn agus íslíonn na cábáin taobh thiar de na gríleanna. Is trasdul sa mhúsaem é an turas, le táscaire urláir, go seomra ar an deic sin."
 ],
 "os horários são os de bordo e seguem os inquéritos de 1912 e estudos posteriores; alguns são aproximados e discutidos. Os últimos cinco minutos passam em câmera lenta. Ângulos, a ordem exata da queda das chaminés e o movimento das duas metades são aproximações: a ruptura é mostrada como um corte limpo entre a 3ª e a 4ª chaminés. Os botes deixam os turcos no horário aproximado de cada um; os 16 botes dos turcos somem do convés nesse momento e suas posições na água são ilustrativas; os quatro desmontáveis não têm peça própria no modelo. Na colisão, o tamanho e a forma do iceberg são supostos. Na descida, a altura da coluna d’água está comprimida (400 m no modelo para 3.800 m reais); no fundo, a distância entre proa e popa está em escala, e a popa aparece apenas achatada, sem o detalhe real dos danos. Das cerca de 2.200 pessoas a bordo, perto de 710 sobreviveram.": [
  "Times are shipboard times based on the 1912 inquiries and later studies; some are approximate or disputed. The last five minutes run in slow motion. Angles, funnel collapse order and movements of the halves are approximations; the break is shown as a clean cut between funnels 3 and 4. Lifeboats leave at approximate times: 16 davit boats disappear from the deck and their water positions are illustrative; the four collapsibles have no separate model. Iceberg size and shape are assumed. Descent depth is compressed (400 m versus 3,800 m); wreck separation is to scale, and stern damage is simplified. Of about 2,200 aboard, around 710 survived.",
  "Los horarios son de a bordo, según las investigaciones de 1912 y estudios posteriores; algunos son aproximados o debatidos. Los últimos cinco minutos pasan a cámara lenta. Ángulos, orden de caída de chimeneas y movimiento de las mitades son aproximaciones; la rotura es un corte limpio entre las chimeneas 3 y 4. Los 16 botes de pescante desaparecen del convés a horas aproximadas y sus posiciones en el agua son ilustrativas; los cuatro plegables no tienen modelo propio. Se supone el tamaño y forma del iceberg. La profundidad se comprime (400 m frente a 3.800 m); la separación de los restos está a escala y los daños de popa se simplifican. De unas 2.200 personas, sobrevivieron alrededor de 710.",
  "Is amanna ar bord iad, bunaithe ar fhiosrúcháin 1912 agus ar staidéir níos déanaí; tá cuid acu neasach nó faoi dhíospóid. Taispeántar na cúig nóiméad deireanacha go mall. Is neastacháin iad na huillinneacha, ord thitim na simléar agus gluaiseacht an dá leath; léirítear briseadh glan idir simléir 3 agus 4. Imíonn 16 bhád ó na deibhéid ag amanna neasacha agus is léiritheacha a suíomhanna san uisce; níl samhail ar leith ag na ceithre bhád infhillte. Glactar le méid agus cruth an chnoic oighir. Comhbhrúitear doimhneacht an uisce (400 m in ionad 3,800 m); tá fad an dá phíosa de réir scála agus tá damáiste an deiridh simplithe. As thart ar 2,200 duine ar bord, mhair tuairim is 710."
 ],
 "Os oito músicos do Titanic, liderados pelo violinista Wallace Hartley, tocaram no convés para acalmar os passageiros enquanto os botes eram arriados, e nenhum deles sobreviveu. Vários sobreviventes contaram que o último hino foi este, um hino religioso do século XIX sobre buscar consolo em Deus na hora da provação; Hartley teria dito antes que o tocaria se estivesse num naufrágio. Outros relatos, como o do operador Harold Bride, apontam a valsa “Songe d’Automne”, e não se sabe qual versão da melodia teria sido tocada. A escolha aqui segue a tradição mais conhecida, não um fato comprovado. A gravação foi fornecida pelo autor do museu; a música toca separada do som ambiente. Toque no violino para abrir o volume (a música começa ao abrir); o botão no fim da barra silencia e restaura.": [
  "Titanic’s eight musicians, led by violinist Wallace Hartley, played on deck to calm passengers as lifeboats were lowered; none survived. Several survivors reported this nineteenth-century hymn about seeking comfort in God in adversity as the final hymn; Hartley had reportedly said he would play it in a shipwreck. Other accounts, including wireless operator Harold Bride’s, mention the waltz Songe d’Automne, and the melody version is unknown. This choice follows the best-known tradition, not established fact. The museum author supplied the recording; music is separate from ambient sound. Tap the violin to open volume (music starts); the end button mutes or restores it.",
  "Los ocho músicos del Titanic, dirigidos por el violinista Wallace Hartley, tocaron en cubierta para calmar a los pasajeros mientras se arriaban los botes; ninguno sobrevivió. Varios supervivientes dijeron que el último himno fue este del siglo XIX, sobre buscar consuelo en Dios ante la adversidad; Hartley habría dicho que lo tocaría en un naufragio. Otros relatos, como el de Harold Bride, mencionan el vals Songe d’Automne; se desconoce qué melodía se tocó. La elección sigue la tradición más conocida, no un hecho probado. La grabación fue aportada por el autor; la música es independiente del ambiente. Toca el violín para abrir el volumen (empieza la música); el botón final silencia o restaura.",
  "Sheinn ochtar ceoltóirí an Titanic, faoi stiúir an veidhleadóra Wallace Hartley, ar an deic chun paisinéirí a mhaolú agus báid á n-ísliú; níor mhair aon duine acu. Dúirt roinnt marthanóirí gurbh é an iomann seo ón 19ú haois, faoi shólás a lorg i nDia le linn trialach, an ceann deireanach; deirtear gur gheall Hartley é a sheinm i gcás longbhriste. Luann cuntais eile, cuntas Harold Bride ina measc, an válsa Songe d’Automne; ní fios cén leagan den fhonn a seinneadh. Leanann an rogha seo an traidisiún is cáiliúla, ní fíric chruthaithe. Chuir údar an mhúsaeim an taifeadadh ar fáil; tá an ceol ar leith ón bhfuaim chomhthimpeallach. Tapáil an veidhlín chun airde an cheoil a oscailt (tosaíonn an ceol); balbhaíonn nó athchóiríonn an cnaipe deiridh é."
 ],
 "a proa, afilada, teria descido num ângulo raso e planado à frente, chegando a uns 600 m da popa; a popa, cheia de ar e rompida, teria girado e caído quase na vertical. Isso é o que os destroços e as reconstruções indicam - não há registro do trajeto real, e a animação é uma representação plausível. Os tempos da descida (cerca de 5 a 10 minutos) estão comprimidos.": [
  "The streamlined bow may have descended at a shallow angle and glided forward, ending roughly 600 m from the stern; the broken, air-filled stern may have rotated and fallen almost vertically. Wreck evidence and reconstructions suggest this, but the actual path is unrecorded. The animation is plausible, with the estimated 5–10 minute descent compressed.",
  "La proa afilada habría descendido con un ángulo suave y planeado hasta unos 600 m de la popa; esta, rota y con aire, habría girado y caído casi verticalmente. Así lo sugieren los restos y reconstrucciones, pero no se registró la trayectoria real. La animación es plausible y comprime los 5–10 minutos estimados.",
  "B'fhéidir gur thit an bogha sruthlínithe ar uillinn éadomhain agus gur shleamhnaigh sé chun tosaigh, thart ar 600 m ón deireadh; b'fhéidir gur rothlaigh an deireadh briste lán d'aer agus gur thit sé beagnach go hingearach. Tugann an raic agus athchruthuithe le fios é seo, ach níl taifead ar an gconair iarbhír. Is léiriú inchreidte í an bheochan, agus tá an titim mheasta 5–10 nóiméad comhbhrúite."
 ],
 "Dimensões, máquinas, caldeiras, botes e organização dos conveses seguem os registros do Titanic em abril de 1912. Toda a geometria 3D é reconstrução feita por código: o casco é gerado por fórmulas e os interiores foram montados a partir de descrições e fotografias de época, muitas do gêmeo Olympic.": [
  "Dimensions, machinery, boilers, boats and deck layout follow records of Titanic in April 1912. All 3D geometry is a coded reconstruction: the hull is generated by formulae and interiors are based on period descriptions and photographs, many of Olympic.",
  "Las dimensiones, máquinas, calderas, botes y organización de cubiertas siguen los registros del Titanic en abril de 1912. La geometría 3D es una reconstrucción por código: casco generado por fórmulas e interiores basados en descripciones y fotos de época, muchas del Olympic.",
  "Leanann toisí, innealra, coirí, báid agus leagan amach na ndeiceanna taifid an Titanic in Aibreán 1912. Is athchruthú le cód í an gheoiméadracht 3T: gintear an chabhail le foirmlí agus bunaítear na taobh istigh ar thuairiscí agus grianghraif na linne, mórán díobh den Olympic."
 ],
 "Exterior completo · 10 conveses com planta e 45 ambientes localizados · 26 cenários internos em 3D com caminhada: Grande Escadaria com elevadores em movimento, ponte, aposentos do comandante, sala Marconi, lounge, sala de leitura, salão de fumar, restaurante, Café Parisien, corredor, ginásio, piscina, banhos turcos, squash, biblioteca, escadaria da 2ª classe, salas da 3ª classe, cabines e salões de jantar · passagem a pé entre ambientes pelas portas e pelo elevador · gávea · caldeiras, máquinas, turbina, dínamos e hélices animados · telégrafo · Morse · alagamento · reconstituição do naufrágio · rota · dia/noite · blueprint, corte e vista explodida · busca.": [
  "Complete exterior; 10 deck plans with 45 identified spaces; 26 walkable 3D interiors, including the Grand Staircase, bridge, captain’s quarters, Marconi room, lounge, reading and smoking rooms, restaurant, Café Parisien, corridor, gymnasium, pool, Turkish baths, squash, library, second-class staircase, third-class rooms, cabins and dining saloons. Doors and lifts connect rooms. Crow’s nest, animated boilers, engines, turbine, dynamos and propellers; telegraph, Morse, flooding, sinking, route, day/night, blueprint, cutaway, exploded view and search.",
  "Exterior completo; 10 planos de cubiertas con 45 espacios identificados; 26 interiores 3D transitables, incluyendo Gran Escalera, puente, aposentos del capitán, sala Marconi, salón, lectura y fumadores, restaurante, Café Parisien, pasillo, gimnasio, piscina, baños turcos, squash, biblioteca, escalera de segunda clase, tercera clase, cabinas y comedores. Conexiones por puertas y ascensor. Cofa, calderas, máquinas, turbina, dinamos y hélices animadas; telégrafo, Morse, inundación, naufragio, ruta, día/noche, plano, corte, vista explosionada y búsqueda.",
  "Taobh amuigh iomlán; 10 bplean deice le 45 spás aitheanta; 26 taobh istigh 3T insiúlta, lena n-áirítear an Staighre Mhór, droichead, áitribh an chaptaein, seomra Marconi, seomraí suí, léitheoireachta agus tobac, bialann, Café Parisien, dorchla, giomnáisiam, linn, folcadáin Thurcacha, scuais, leabharlann, staighre an dara grád, seomraí tríú rang, cábáin agus seomraí bia. Ceanglaíonn doirse agus ardaitheoirí na seomraí. Nead na préachóige, coirí, innill, tuirbín, dinimónna agus liáin bheoite; teileagraf, Morse, tuilte, dul faoi, bealach, lá/oíche, líníocht, gearradh, radharc scartha agus cuardach."
 ],
 "os corredores dos conveses A e C, a escadaria de ré e as escadas até a piscina, a quadra e o salão da 3ª classe são percorridos a pé. Medidas e posições são aproximadas; o caminho segue o relatório britânico de 1912 e as plantas consultadas.": [
  "the A and C Deck corridors, the aft staircase and the stairs to the pool, squash court and third-class saloon can all be walked. Sizes and positions are approximate; the route follows the 1912 British report and the plans consulted.",
  "los pasillos de las cubiertas A y C, la escalera de popa y las escaleras a la piscina, la cancha de squash y el comedor de tercera clase se recorren a pie. Medidas y posiciones son aproximadas; el recorrido sigue el informe británico de 1912 y los planos consultados.",
  "is féidir siúl trí dhorchlaí dheiceanna A agus C, an staighre deiridh agus na staighrí go dtí an linn, an chúirt scuaise agus seomra bia an tríú grád. Tá na tomhais agus na suíomhanna neasach; leanann an bealach tuarascáil na Breataine ó 1912 agus na pleananna a ceadaíodh."
 ],
 "sete imagens em domínio público do Wikimedia Commons aparecem nas fichas correspondentes, com legenda, autoria e fonte; a ficha diz quando se trata de desenho ou do navio gêmeo. O museu procura primeiro o arquivo na pasta assets/images/historical e, se não o achar, busca a imagem no Commons; onde imagens externas são bloqueadas, fica o atalho para a fonte.": [
  "Seven public-domain Wikimedia Commons images appear in the relevant fact sheets with captions, authors and sources; the sheet identifies drawings or the sister ship. The museum first checks assets/images/historical, then Commons; if external images are blocked, a source link remains.",
  "Siete imágenes de dominio público de Wikimedia Commons aparecen en las fichas con leyenda, autoría y fuente; se indica si es un dibujo o el buque gemelo. El museo busca primero en assets/images/historical y luego en Commons; si se bloquean imágenes externas, queda el enlace a la fuente.",
  "Tá seacht n-íomhá san fhearann poiblí ó Wikimedia Commons sna bileoga cuí, le fotheidil, údair agus foinsí; aithnítear líníochtaí nó an chomhlong. Seiceálann an músaem assets/images/historical ar dtús agus Commons ansin; má chuirtear bac ar íomhánna seachtracha, fanann nasc na foinse."
 ],
 "há um único Titanic na cena - o modelo “RMS Titanic 1912”, de Renan_1912 (": [
  "There is one Titanic in the scene: the RMS Titanic 1912 model by Renan_1912 (",
  "Hay un solo Titanic en escena: el modelo RMS Titanic 1912 de Renan_1912 (",
  "Tá Titanic amháin sa radharc: an tsamhail RMS Titanic 1912 le Renan_1912 ("
 ],
 "). É exibido com a geometria completa (sem simplificação), as texturas originais e as faces com a orientação definida pelo autor; o arquivo foi apenas comprimido e dividido pelo museu em partes articuladas: duas metades do casco, superestrutura, quatro chaminés, dois mastros, cordame, 16 botes, três hélices e leme; o casco foi escurecido, as janelas ganharam luz noturna e 18 molduras triangulares soltas nas laterais do convés A, sem correspondência identificada no navio real, foram retiradas. Conveses internos, anteparas, caldeiras e máquinas são gerados por código e ajustados à forma desse casco. Se o modelo não puder ser carregado, o museu usa um casco gerado por código no lugar (nunca os dois).": [
  "). It uses the full geometry, original textures and author-defined face orientation. The museum compressed and divided the file into articulated parts: two hull halves, superstructure, four funnels, two masts, rigging, 16 boats, three propellers and rudder. The hull was darkened, night window lighting added, and 18 unexplained triangular frames on A Deck removed. Internal decks, bulkheads, boilers and machinery are generated by code to fit the hull. If loading fails, a coded hull replaces it (never both).",
  "). Se muestra la geometría completa, texturas originales y orientación de caras del autor. El museo comprimió y dividió el archivo en partes articuladas: dos mitades del casco, superestructura, cuatro chimeneas, dos mástiles, aparejo, 16 botes, tres hélices y timón. Se oscureció el casco, se iluminan ventanas de noche y se retiraron 18 marcos triangulares sin correspondencia en cubierta A. Cubiertas interiores, mamparos, calderas y máquinas se generan por código. Si falla la carga se usa un casco generado por código, nunca ambos.",
  "). Úsáidtear an gheoiméadracht iomlán, na huigeachtaí bunaidh agus treoshuíomh aghaidheanna an údair. Chomhbhrúigh agus roinn an músaem an comhad ina chodanna altacha: dhá leath cabhlaigh, forstruchtúr, ceithre shimléar, dhá chrann, rigín, 16 bhád, trí lián agus stiúir. Dorchaíodh an chabhail, cuireadh soilse oíche sna fuinneoga agus baineadh 18 bhfráma thriantánacha gan mhacasamhail ar dheic A. Gintear deiceanna inmheánacha, bulc-chinn, coirí agus innealra le cód. Má theipeann ar luchtú, úsáidtear cabhail chódaithe ina áit, ní an dá cheann."
 ],
 "o mar, a água no casco, as máquinas (com batida ligada às rotações), os ruídos do naufrágio e a colisão são sintetizados no navegador. O apito e o sino usam as gravações do autor do museu quando presentes em assets/audio/ship; na falta delas, sons sintetizados. Abaixo da superfície, o som ambiente e os efeitos ficam abafados (filtro passa-baixas). O botão das ondas abre o volume do som ambiente (mar, água no casco, máquinas), que começa em 10% e tem um botão de mudo próprio; apito, sinos, telégrafo e Morse não dependem dele.": [
  "Sea, water against the hull, machinery (rhythm linked to RPM), sinking and collision sounds are synthesised in the browser. Whistle and bell use author recordings in assets/audio/ship if available, otherwise synthesis. Underwater, ambient and effects are muffled by a low-pass filter. The waves button opens ambient volume (initially 10%) with separate mute; whistle, bells, telegraph and Morse are independent.",
  "El mar, agua en el casco, máquinas (ritmo ligado a rpm), naufragio y colisión se sintetizan en el navegador. Silbato y campana usan grabaciones del autor en assets/audio/ship si existen; de lo contrario, síntesis. Bajo el agua se amortiguan ambiente y efectos con filtro paso bajo. El botón de ondas abre el volumen ambiente (inicialmente 10%) con silencio propio; silbato, campanas, telégrafo y Morse son independientes.",
  "Sintéisítear fuaimeanna na farraige, uisce ar an gcabhail, innealra (rithim nasctha le rpm), dul faoi agus imbhualadh sa bhrabhsálaí. Úsáidtear taifeadtaí an údair in assets/audio/ship don fheadóg agus clog más ann dóibh, nó sintéis murach sin. Faoi uisce maolaítear an fhuaim chomhthimpeallach agus na maisíochtaí le scagaire pas íseal. Osclaíonn cnaipe na dtonnta airde na fuaime comhthimpeallaí (10% ar dtús) le balbhú ar leith; tá feadóg, cloig, teileagraf agus Morse neamhspleách."
 ],
 "o timão gira com o leme e as alavancas dos cinco telégrafos acompanham a ordem dada; todas se movem juntas, o que é uma simplificação.": [
  "The wheel turns with the rudder and the five telegraph levers follow the given order; all move together, a simplification.",
  "La rueda gira con el timón y las cinco palancas del telégrafo siguen la orden; todas se mueven juntas, una simplificación.",
  "Casann an roth leis an stiúir agus leanann cúig luamhán an teileagraif an t-ordú; gluaiseann siad uile le chéile, simpliú."
 ],
 "ondulação, ondas de proa e de esteira (padrão de Kelvin, com comprimento de onda ligado à velocidade) e espuma são calculados por shader; é uma aproximação visual, não uma simulação de fluidos.": [
  "Swell, bow waves, wake (Kelvin pattern, wavelength linked to speed) and foam are shader-generated: a visual approximation, not fluid simulation.",
  "Oleaje, ondas de proa y estela (patrón Kelvin, longitud ligada a velocidad) y espuma se calculan por shader: aproximación visual, no simulación de fluidos.",
  "Gintear at, tonnta an bhogha, lorg (patrún Kelvin, tonnfhad nasctha le luas) agus cúr le scáthaitheoir: neastachán amhairc, ní insamhalta sreabhán."
 ],
 "ruptura, queda das chaminés, posição dos botes, ondas e espuma da ruptura e a descida das duas metades são representações esquemáticas, não reconstituições exatas. No fundo, as luzes âmbar são de observação (como as dos submersíveis que visitam os destroços), um recurso visual.": [
  "Breakup, falling funnels, boat positions, breakup waves and foam, and descent are schematic rather than exact. On the seabed, amber observation lights are a visual device like those of submersibles visiting the wreck.",
  "Rotura, caída de chimeneas, posición de botes, olas y espuma y descenso son representaciones esquemáticas, no exactas. En el fondo, las luces ámbar de observación son un recurso visual como las de los sumergibles.",
  "Is léirithe scéimreacha iad an briseadh, titim na simléar, suíomh na mbád, tonnta agus cúr, agus an titim, seachas athchruthuithe beachta. Ar ghrinneall na farraige is áis amhairc iad na soilse ómra breathnóireachta, cosúil le soilse intumadóirí."
 ],
 "o gerador de ingressos é uma ferramenta à parte, aberta num painel sobre o museu; o ingresso desenhado segue o modelo original do gerador.": [
  "The ticket generator is a separate tool opened in a panel over the museum; the ticket follows its original design.",
  "El generador de billetes es una herramienta aparte abierta sobre el museo; el billete sigue su diseño original.",
  "Is uirlis ar leith é gineadóir na dticéad a osclaítear os cionn an mhúsaeim; leanann an ticéad a dhearadh bunaidh."
 ],
 "Projeto independente de museu virtual e simulação tridimensional do RMS Titanic, dedicado à exploração interativa, à história naval e à visualização de estruturas e acontecimentos relacionados à embarcação.": [
  "Independent RMS Titanic virtual museum and three-dimensional simulation dedicated to interactive exploration, naval history and visualising the ship’s structures and events.",
  "Proyecto independiente de museo virtual y simulación tridimensional del RMS Titanic, dedicado a la exploración interactiva, historia naval y visualización de estructuras y acontecimientos del buque.",
  "Músaem fíorúil neamhspleách agus insamhalta tríthoiseach den RMS Titanic, dírithe ar thaiscéalaíocht idirghníomhach, stair chabhlaigh agus léiriú struchtúr agus imeachtaí na loinge."
 ],
 "O piano reproduz arranjos clássicos e músicas do filme Titanic em arquivos MIDI, além de alguns trechos simplificados gerados pelo sintetizador do navegador. Esses arranjos são recursos de demonstração e não representam gravações feitas a bordo em 1912.": [
  "The piano plays classical arrangements and music from the Titanic film in MIDI files, plus simplified excerpts generated by the browser synthesiser. These are demonstrations, not recordings made aboard in 1912.",
  "El piano reproduce arreglos clásicos y música de la película Titanic en archivos MIDI, además de fragmentos simplificados del sintetizador del navegador. Son demostraciones, no grabaciones realizadas a bordo en 1912.",
  "Seinneann an pianó cóirithe clasaiceacha agus ceol an scannáin Titanic i gcomhaid MIDI, chomh maith le sleachta simplithe ó shintéiseoir an bhrabhsálaí. Is léirithe iad seo, ní taifeadtaí a rinneadh ar bord in 1912."
 ],
 "“Nearer, My God, to Thee” - letra de Sarah Flower Adams (1841); melodia tradicional (as versões mais conhecidas são “Bethany”, de Lowell Mason, e “Horbury”, de John Bacchus Dykes). Gravação: regência de Randy Miller, álbum": [
  "“Nearer, My God, to Thee”: words by Sarah Flower Adams (1841); traditional tune (best-known versions: Bethany by Lowell Mason and Horbury by John Bacchus Dykes). Recording: conducted by Randy Miller, album",
  "«Nearer, My God, to Thee»: letra de Sarah Flower Adams (1841); melodía tradicional (versiones más conocidas: Bethany de Lowell Mason y Horbury de John Bacchus Dykes). Grabación: dirección de Randy Miller, álbum",
  "“Nearer, My God, to Thee”: focail Sarah Flower Adams (1841); fonn traidisiúnta (na leaganacha is cáiliúla: Bethany le Lowell Mason agus Horbury le John Bacchus Dykes). Taifeadadh faoi stiúir Randy Miller, albam"
 ],
 "(Varèse Sarabande, 1998), distribuição Universal Music Group - dados dos metadados do YouTube informados pelo autor do museu, não conferidos na fonte original. A atribuição não substitui a autorização para usar a gravação.": [
  "(Varèse Sarabande, 1998), distributed by Universal Music Group; YouTube metadata supplied by the museum author, not verified against the original source. Attribution is not a substitute for permission to use the recording.",
  "(Varèse Sarabande, 1998), distribución Universal Music Group; metadatos de YouTube aportados por el autor, no verificados en la fuente original. La atribución no sustituye la autorización de uso.",
  "(Varèse Sarabande, 1998), dáileadh Universal Music Group; meiteashonraí YouTube a thug údar an mhúsaeim, nár fíoraíodh leis an mbunfhoinse. Ní hionann lua agus cead an taifeadadh a úsáid."
 ],
 "Reconstituição:": [
  "Reconstruction:",
  "Reconstrucción:",
  "Athchruthú:"
 ],
 "A música do violino - “Nearer, My God, to Thee”.": [
  "Violin music: “Nearer, My God, to Thee”.",
  "La música del violín: «Nearer, My God, to Thee».",
  "Ceol an veidhlín: “Nearer, My God, to Thee”."
 ],
 "Descida:": [
  "Descent:",
  "Descenso:",
  "Titim:"
 ],
 "Como funcionava:": [
  "How it worked:",
  "Cómo funcionaba:",
  "Conas a d'oibrigh sé:"
 ],
 "Leme:": [
  "Rudder:",
  "Timón:",
  "Stiúir:"
 ],
 "Teclado:": [
  "Keyboard:",
  "Teclado:",
  "Méarchlár:"
 ],
 "Passagens:": [
  "Passages:",
  "Pasos:",
  "Pasáistí:"
 ],
 "Imagens históricas:": [
  "Historical images:",
  "Imágenes históricas:",
  "Íomhánna stairiúla:"
 ],
 "Modelo do navio:": [
  "Ship model:",
  "Modelo del buque:",
  "Samhail na loinge:"
 ],
 "Sons:": [
  "Sounds:",
  "Sonidos:",
  "Fuaimeanna:"
 ],
 "Ponte:": [
  "Bridge:",
  "Puente:",
  "Droichead:"
 ],
 "Oceano:": [
  "Ocean:",
  "Océano:",
  "Aigéan:"
 ],
 "Naufrágio:": [
  "Sinking:",
  "Hundimiento:",
  "Dul faoi:"
 ],
 "Ingressos:": [
  "Tickets:",
  "Billetes:",
  "Ticéid:"
 ],
 "Ainda sem cenário:": [
  "Not yet modelled:",
  "Aún sin escenario:",
  "Gan radharc fós:"
 ],
 "Verandah Café, sala de fumar da 2ª classe.": [
  "Verandah Café, second-class smoking room.",
  "Café Verandah, sala de fumadores de segunda clase.",
  "Caifé Verandah, seomra tobac an dara rang."
 ],
 "14 de abril": [
  "14 April",
  "14 de abril",
  "14 Aibreán"
 ],
 "15 de abril": [
  "15 April",
  "15 de abril",
  "15 Aibreán"
 ],
 "no fundo do Atlântico": [
  "on the Atlantic seabed",
  "en el fondo del Atlántico",
  "ar ghrinneall an Atlantaigh"
 ],
 "profundidade": [
  "depth",
  "profundidad",
  "doimhneacht"
 ],
 "partido": [
  "broken",
  "partido",
  "briste"
 ],
 "proa submersa": [
  "bow submerged",
  "proa sumergida",
  "bogha faoi uisce"
 ],
 "avariado": [
  "damaged",
  "dañado",
  "damáistithe"
 ],
 "piscando": [
  "flickering",
  "parpadeando",
  "ag caochaíl"
 ],
 "no fundo": [
  "on the seabed",
  "en el fondo",
  "ar ghrinneall na farraige"
 ],
 "descida": [
  "descent",
  "descenso",
  "titim"
 ],
 "Corredor": [
  "Corridor",
  "Pasillo",
  "Dorchla"
 ],
 "Biblioteca": [
  "Library",
  "Biblioteca",
  "Leabharlann"
 ],
 "Sala geral": [
  "General room",
  "Sala común",
  "Seomra coiteann"
 ],
 "Sala de fumar": [
  "Smoking room",
  "Sala de fumadores",
  "Seomra tobac"
 ],
 "Sala de rádio": [
  "Wireless room",
  "Sala de radio",
  "Seomra raidió"
 ],
 "Estrutura naval": [
  "Ship structure",
  "Estructura naval",
  "Struchtúr cabhlaigh"
 ],
 "Proa": [
  "Bow",
  "Proa",
  "Bogha"
 ],
 "Popa e hélices": [
  "Stern and propellers",
  "Popa y hélices",
  "Deireadh agus liáin"
 ],
 "Noite / dia": [
  "Night / day",
  "Noche / día",
  "Oíche / lá"
 ],
 "Entrar na ponte": [
  "Enter the bridge",
  "Entrar al puente",
  "Téigh isteach sa droichead"
 ],
 "Gávea: o posto do vigia": [
  "Crow’s nest: lookout station",
  "Cofa: puesto del vigía",
  "Nead na préachóige: ionad faire"
 ],
 "Visitar a escadaria": [
  "Visit the staircase",
  "Visitar la escalera",
  "Tabhair cuairt ar an staighre"
 ],
 "Onde fica (convés dos Botes)": [
  "Location (Boat Deck)",
  "Ubicación (cubierta de botes)",
  "Suíomh (deic na mbád)"
 ],
 "Scotland Road e tripulação": [
  "Scotland Road and crew",
  "Scotland Road y tripulación",
  "Scotland Road agus an fhoireann"
 ],
 "Visitar a sala": [
  "Visit the room",
  "Visitar la sala",
  "Tabhair cuairt ar an seomra"
 ],
 "Simulador de código Morse": [
  "Morse code simulator",
  "Simulador de código Morse",
  "Insamhlóir cód Morse"
 ],
 "Ver as máquinas": [
  "View the engines",
  "Ver las máquinas",
  "Féach ar na hinnill"
 ],
 "Caminhar na casa de máquinas": [
  "Walk in the engine room",
  "Caminar por la sala de máquinas",
  "Siúil i seomra na n-inneall"
 ],
 "Ver as caldeiras": [
  "View the boilers",
  "Ver las calderas",
  "Féach ar na coirí"
 ],
 "Caminhar entre as caldeiras": [
  "Walk among the boilers",
  "Caminar entre las calderas",
  "Siúil idir na coirí"
 ],
 "Alojamento e refeitório dos foguistas": [
  "Firemen’s quarters and mess",
  "Alojamiento y comedor de fogoneros",
  "Áitribh agus seomra bia na stócalaithe"
 ],
 "Corte dos compartimentos": [
  "Compartment cutaway",
  "Corte de compartimentos",
  "Gearradh na n-urrann"
 ],
 "Simulação de alagamento": [
  "Flooding simulation",
  "Simulación de inundación",
  "Insamhalta tuilte"
 ],
 "Reconstituição do naufrágio": [
  "Sinking reconstruction",
  "Reconstrucción del hundimiento",
  "Athchruthú an dul faoi"
 ],
 "Rota da viagem": [
  "Voyage route",
  "Ruta del viaje",
  "Bealach an turais"
 ],
 "Vista explodida": [
  "Exploded view",
  "Vista explosionada",
  "Radharc scartha"
 ],
 "Corte longitudinal": [
  "Longitudinal cutaway",
  "Corte longitudinal",
  "Gearradh fadaimseartha"
 ],
 "Nova York": [
  "New York",
  "Nueva York",
  "Nua-Eabhrac"
 ],
 "Avisos de gelo": [
  "Ice warnings",
  "Avisos de hielo",
  "Rabhaidh oighir"
 ],
 "Travessia": [
  "Crossing",
  "Travesía",
  "Trasnú"
 ],
 "Partida de Southampton": [
  "Departure from Southampton",
  "Salida de Southampton",
  "Imeacht as Southampton"
 ],
 "Pedido de socorro e naufrágio": [
  "Distress call and sinking",
  "Llamada de socorro y hundimiento",
  "Glao anacra agus dul faoi"
 ],
 "Acomodação": [
  "Accommodation",
  "Alojamiento",
  "Lóistín"
 ],
 "Camas": [
  "Beds",
  "Camas",
  "Leapacha"
 ],
 "Mobiliário": [
  "Furnishings",
  "Mobiliario",
  "Troscán"
 ],
 "Banheiros": [
  "Bathrooms",
  "Baños",
  "Seomraí folctha"
 ],
 "Refeições": [
  "Meals",
  "Comidas",
  "Béilí"
 ],
 "Decoração": [
  "Decoration",
  "Decoración",
  "Maisiúchán"
 ],
 "Convivência": [
  "Social spaces",
  "Espacios comunes",
  "Spásanna comhluadair"
 ],
 "Passagem (aprox.)": [
  "Fare (approx.)",
  "Pasaje (aprox.)",
  "Táille (neas.)"
 ],
 "Ponte: ordem": [
  "Bridge: order",
  "Puente: orden",
  "Droichead: ordú"
 ],
 "Aço doce rebitado - cerca de 3 milhões de rebites. 269,1 m de comprimento, 28,2 m de boca e 10,5 m de calado. Preto acima da linha d’água, vermelho anti-incrustante abaixo, com uma faixa amarela sob a superestrutura branca. O casco exibido é o do modelo 3D de Renan_1912 (reconstrução visual), não um levantamento dos planos do estaleiro.": [
  "Riveted mild steel, about 3 million rivets. Length 269.1 m, beam 28.2 m, draught 10.5 m. Black above the waterline, red antifouling below, a yellow stripe beneath the white superstructure. The displayed hull is Renan_1912’s 3D visual reconstruction, not a survey of the shipyard plans.",
  "Acero dulce remachado, unos 3 millones de remaches. Eslora 269,1 m, manga 28,2 m y calado 10,5 m. Negro sobre la flotación, rojo antiincrustante debajo y franja amarilla bajo la superestructura blanca. El casco es la reconstrucción visual 3D de Renan_1912, no un levantamiento de planos del astillero.",
  "Cruach bhog seamaithe, thart ar 3 mhilliún seam. Fad 269.1 m, leithead 28.2 m agus dréacht 10.5 m. Dubh os cionn na líne uisce, dearg frithshalaithe faoi, agus stiall bhuí faoi fhorstruchtúr bán. Is athchruthú amhairc 3T le Renan_1912 í an chabhail, ní suirbhé ar phleananna an longchlóis."
 ],
 "Roda de proa quase vertical. No castelo ficam os molinetes, cabrestantes, cabeços de amarração, o quebra-mar em V e a âncora central de cerca de 15,5 t, com seu guindaste próprio. Abaixo: alojamentos de tripulação e paiol da amarra.": [
  "Nearly vertical stem. The forecastle houses windlasses, capstans, mooring bollards, a V-shaped breakwater and the central anchor of about 15.5 t with its own crane. Below are crew quarters and the chain locker.",
  "Roda casi vertical. En el castillo están los molinetes, cabrestantes, bolardos, rompeolas en V y ancla central de unas 15,5 t con grúa propia. Debajo, alojamiento de tripulación y caja de cadenas.",
  "Stuaic beagnach ingearach. Sa chaisleán tosaigh tá tochrais, cabstain, mullaird, tonnchosc V-chruthach agus an t-ancaire lárnach thart ar 15.5 t lena chraein féin. Faoi bhun tá áitribh na foirne agus stór na slabhraí."
 ],
 "Popa elíptica em balanço sobre o leme e os hélices. O tombadilho era o espaço ao ar livre da 3ª classe; sobre ele ficava a ponte de atracação, usada nas manobras de porto. Abaixo do convés: sala geral e sala de fumar da 3ª classe.": [
  "Elliptical overhanging stern above the rudder and propellers. The poop deck was the third-class open-air space; above it, the docking bridge for port manoeuvres. Below deck were the third-class general and smoking rooms.",
  "Popa elíptica en voladizo sobre timón y hélices. La toldilla era el espacio al aire libre de tercera clase; encima, el puente de atraque. Debajo estaban las salas común y de fumadores de tercera clase.",
  "Deireadh éilipseach ar crochadh os cionn na stiúrach agus na lián. Ba spás faoin aer don tríú rang í deic an deiridh; os a cionn bhí droichead feistithe. Faoin deic bhí seomra coiteann agus seomra tobac an tríú rang."
 ],
 "A quilha foi batida em 31 de março de 1909 no estaleiro Harland & Wolff, em Belfast (casco nº 401). Sobre ela, um fundo duplo celular com cerca de 1,6 m de altura percorria quase todo o comprimento.": [
  "The keel was laid on 31 March 1909 at Harland & Wolff, Belfast (hull No. 401). A cellular double bottom about 1.6 m high ran above it for almost the entire length.",
  "La quilla se colocó el 31 de marzo de 1909 en Harland & Wolff, Belfast (casco n.º 401). Sobre ella corría un doble fondo celular de unos 1,6 m de altura por casi toda la eslora.",
  "Leagadh an chíle ar 31 Márta 1909 ag Harland & Wolff, Béal Feirste (cabhail Uimh. 401). Bhí bun dúbailte ceallach thart ar 1.6 m ar airde os a cionn beagnach fad iomlán na loinge."
 ],
 "Costelas de aço que dão forma ao casco e sustentam as chapas. No modelo há uma caverna a cada 6 m para facilitar a leitura; no navio real o espaçamento era de cerca de 90 cm a meio-navio e menor nas extremidades.": [
  "Steel ribs shape the hull and support the plates. Model frames are spaced every 6 m for clarity; in the real ship spacing was about 90 cm amidships and closer at the ends.",
  "Costillas de acero que dan forma al casco y sostienen las chapas. En el modelo hay una cuaderna cada 6 m; en el buque real, unos 90 cm en el centro y menos en los extremos.",
  "Easnacha cruach a mhúnlaíonn an chabhail agus a thacaíonn leis na plátaí. Tá fráma gach 6 m sa tsamhail; sa long iarbhír bhí an spásáil thart ar 90 cm i lár na loinge agus níos lú ag na foircinn."
 ],
 "Quinze anteparas transversais (A a P) dividiam o casco em 16 compartimentos. Subiam até o convés E a meio-navio e até o D nas extremidades - não até o topo do casco. As posições no modelo são aproximadas.": [
  "Fifteen transverse bulkheads (A to P) divided the hull into 16 compartments. They rose to E Deck amidships and D at the ends, not to the top of the ship. Model positions are approximate.",
  "Quince mamparos transversales (A a P) dividían el casco en 16 compartimentos. Llegaban a cubierta E en el centro y D en los extremos, no a la parte superior del buque. Las posiciones son aproximadas.",
  "Roinn cúig bhulc-cheann déag trasnacha (A go P) an chabhail ina 16 urrann. Shroich siad deic E i lár na loinge agus D ag na foircinn, ní barr na loinge. Tá suíomhanna na samhla neasach."
 ],
 "No nível do fundo, 12 portas verticais de ferro fundido desciam por gravidade. Podiam ser soltas por um interruptor elétrico na ponte, por alavanca no local ou automaticamente por um flutuador, se a água entrasse. Escadas de escape permitiam a saída de quem ficasse do outro lado.": [
  "At the bottom level, 12 vertical cast-iron doors descended by gravity. They could be released by an electric switch on the bridge, a local lever or automatically by a float if water entered. Escape stairs provided a way out for anyone on the other side.",
  "En el nivel inferior, 12 puertas verticales de hierro fundido bajaban por gravedad. Se liberaban desde el puente, mediante palanca local o automáticamente por flotador al entrar agua. Escaleras de escape permitían salir a quienes quedaran al otro lado.",
  "Ag an leibhéal íochtair, d'ísligh 12 dhoras ingearacha d'iarann teilgthe de bharr domhantarraingthe. D'fhéadfaí iad a scaoileadh le lasc leictreach ar an droichead, luamhán áitiúil nó snámhán uathoibríoch dá dtiocfadh uisce isteach. Bhí staighrí éalaithe ar fáil."
 ],
 "Dez níveis: Botes, A (passeio), B (ponte), C (abrigo), D (salão), E (superior), F (intermediário), G (inferior), Orlop e teto do fundo duplo. Use o modo “Conveses” para ver cada planta.": [
  "Ten levels: Boat, A (promenade), B (bridge), C (shelter), D (saloon), E (upper), F (middle), G (lower), Orlop and tank top. Use Decks mode to view each plan.",
  "Diez niveles: botes, A (paseo), B (puente), C (abrigo), D (salón), E (superior), F (intermedia), G (inferior), Orlop y doble fondo. Usa el modo Cubiertas para ver los planos.",
  "Deich leibhéal: báid, A (promanáid), B (droichead), C (foscadh), D (salún), E (uachtarach), F (lár), G (íochtarach), Orlop agus barr an bhoinn dhúbailte. Úsáid mód Deiceanna chun gach plean a fheiceáil."
 ],
 "Estrutura celular entre o fundo externo e o “teto do fundo duplo”, usada para lastro e água de alimentação das caldeiras. Protegia contra encalhes, mas não se estendia pelos costados - proteção acrescentada ao Olympic e ao Britannic depois de 1912.": [
  "Cellular structure between the outer bottom and tank top, used for ballast and boiler feedwater. It protected against grounding but did not extend up the sides; that protection was added to Olympic and Britannic after 1912.",
  "Estructura celular entre el fondo exterior y el techo del doble fondo, para lastre y agua de alimentación. Protegía contra encallamientos, pero no subía por los costados; esa protección se añadió al Olympic y Britannic después de 1912.",
  "Struchtúr ceallach idir an bun seachtrach agus barr an bhoinn dhúbailte, do bhallasta agus uisce beatha coirí. Chosain sé ar dhul i dtalamh ach níor shín sé suas na taobhanna; cuireadh an chosaint sin leis an Olympic agus Britannic tar éis 1912."
 ],
 "Conveses A e dos Botes. Traço que distingue o Titanic do Olympic de 1911: a metade de vante do passeio do convés A é fechada por janelas, e o convés B não tem passeio aberto - o espaço foi ocupado por camarotes, suítes com passeio privativo e o Café Parisien.": [
  "A and Boat Decks. Titanic differed from the 1911 Olympic: the forward half of A Deck promenade was enclosed by windows, and B Deck had no open promenade, its space occupied by cabins, private promenades and Café Parisien.",
  "Cubiertas A y de botes. A diferencia del Olympic de 1911, la mitad de proa del paseo A estaba cerrada con ventanas; B no tenía paseo abierto, ocupado por camarotes, suites con paseo privado y Café Parisien.",
  "Deiceanna A agus na mbád. Murab ionann agus Olympic 1911, bhí leath tosaigh phromanáid A iata le fuinneoga agus ní raibh promanáid oscailte ar B; bhí cábáin, svuíteanna le promanáid phríobháideach agus Café Parisien ann."
 ],
 "Elípticas, inclinadas para ré, na cor “buff” da White Star com topo preto. Cada uma recebe os condutos de fumaça de duas salas de caldeiras: nº 1 (salas 6 e 5), nº 2 (salas 4 e 3), nº 3 (salas 2 e 1).": [
  "Elliptical, raked aft, painted White Star buff with black tops. Each receives exhaust from two boiler rooms: No. 1 (rooms 6 and 5), No. 2 (4 and 3), No. 3 (2 and 1).",
  "Elípticas, inclinadas a popa, color ocre White Star con cima negra. Cada una recibe humo de dos salas: n.º 1 (6 y 5), n.º 2 (4 y 3), n.º 3 (2 y 1).",
  "Éilipseach, claonta ar deireadh, dath buí-dhonn White Star le barr dubh. Faigheann gach ceann sceithghás ó dhá sheomra coirí: Uimh. 1 (6 agus 5), Uimh. 2 (4 agus 3), Uimh. 3 (2 agus 1)."
 ],
 "Não servia às caldeiras. Ventilava a sala da turbina e das máquinas e recebia a exaustão das cozinhas e da lareira do salão de fumar. Também equilibrava visualmente o perfil do navio. Por isso não solta fumaça no modelo.": [
  "It did not serve the boilers. It ventilated the turbine and engine rooms and received exhaust from the galleys and smoking-room fireplace. It also balanced the ship’s profile, so it emits no smoke in the model.",
  "No servía a las calderas. Ventilaba turbina y máquinas y recibía gases de cocinas y chimenea del salón de fumadores. También equilibraba el perfil; por eso no emite humo en el modelo.",
  "Níor fhreastail sé ar na coirí. D'aeráil sé seomra an tuirbín agus na n-inneall agus fuair sé sceithghás ó chistineacha agus teallach an tseomra tobac. Chothromaigh sé próifíl na loinge freisin, mar sin ní astaíonn sé deatach sa tsamhail."
 ],
 "Dois mastros de aço, inclinados como as chaminés. Sustentavam a antena Marconi, as luzes de navegação, os paus de carga e as bandeiras: a flâmula da White Star no mastro principal e o pavilhão azul (Blue Ensign) na popa.": [
  "Two steel masts, raked like the funnels. They supported the Marconi aerial, navigation lights, cargo derricks and flags: White Star pennant on the mainmast and Blue Ensign at the stern.",
  "Dos mástiles de acero inclinados como las chimeneas. Sostenían la antena Marconi, luces de navegación, puntales de carga y banderas: gallardete White Star en el principal y pabellón azul a popa.",
  "Dhá chrann cruach, claonta mar na simléir. Thacaigh siad le haeróg Marconi, soilse loingseoireachta, derricks lastais agus bratacha: bratach White Star ar an bpríomhchrann agus Blue Ensign ar deireadh."
 ],
 "Plataforma no mastro de proa, cerca de 15 m acima do castelo. Dois vigias em turnos de duas horas. O acesso era por uma escada dentro do mastro oco. Tinha um sino e um telefone direto para a ponte. Abra “Gávea” no menu Explorar para ver daqui.": [
  "Platform on the foremast, about 15 m above the forecastle. Two lookouts in two-hour watches, accessing it by a ladder inside the hollow mast. It had a bell and direct telephone to the bridge. Open Crow’s nest in Explore to view from here.",
  "Plataforma en el mástil de proa, unos 15 m sobre el castillo. Dos vigías en turnos de dos horas; acceso por escalera dentro del mástil hueco. Campana y teléfono directo al puente. Abre Cofa en Explorar para ver desde aquí.",
  "Ardán ar an gcrann tosaigh, thart ar 15 m os cionn an chaisleáin. Beirt fhaireoirí ar sealanna dhá uair; rochtain trí dhréimire sa chrann log. Bhí clog agus guthán díreach chuig an droichead ann. Oscail Nead na préachóige sa roghchlár Taiscéal."
 ],
 "Quatro fios paralelos estendidos entre os dois mastros (antena em T), com descida até a sala de rádio no convés dos botes.": [
  "Four parallel wires stretched between the two masts (T aerial), with a lead down to the Boat Deck wireless room.",
  "Cuatro hilos paralelos entre los mástiles (antena en T), con bajada a la sala de radio de cubierta de botes.",
  "Ceithre shreang chomhthreomhara idir an dá chrann (aeróg T), le sreang síos chuig an seomra raidió ar dheic na mbád."
 ],
 "Vinte botes: 14 de madeira para 65 pessoas, 2 cúteres de emergência para 40 (mantidos prontos, fora da borda) e 4 desmontáveis Engelhardt para 47. Total: 1.178 lugares, para cerca de 2.200 pessoas a bordo - acima do exigido pela regra da época, baseada na tonelagem. Turcos Welin de duplo efeito, capazes de servir mais botes do que os instalados.": [
  "Twenty boats: 14 wooden boats for 65 people, two emergency cutters for 40 (ready outboard), and four Engelhardt collapsibles for 47. Total 1,178 places for about 2,200 aboard, exceeding the tonnage-based regulation of the time. Double-acting Welin davits could handle more boats than fitted.",
  "Veinte botes: 14 de madera para 65 personas, dos cúteres de emergencia para 40 (listos fuera de borda) y cuatro plegables Engelhardt para 47. Total 1.178 plazas para unas 2.200 personas, superior a la norma por tonelaje. Pescantes Welin de doble efecto podían servir más botes.",
  "Fiche bád: 14 bhád adhmaid do 65 duine, dhá ghearrthóir éigeandála do 40 (réidh lasmuigh den taobh) agus ceithre bhád infhillte Engelhardt do 47. 1,178 áit do thart ar 2,200 duine, os cionn riail tonnáiste na linne. D'fhéadfadh deibhéid Welin dúbailte níos mó bád a láimhseáil."
 ],
 "Duas âncoras de leva nos escovéns (cerca de 8 t cada) e uma âncora central de 15,5 t sobre o castelo, movimentada por um guindaste próprio.": [
  "Two bower anchors in the hawseholes (about 8 t each) and a 15.5 t central anchor on the forecastle, handled by its own crane.",
  "Dos anclas de leva en los escobenes (unas 8 t cada una) y ancla central de 15,5 t en el castillo con grúa propia.",
  "Dhá ancaire bogha sna poill ancaire (thart ar 8 t an ceann) agus ancaire lárnach 15.5 t ar an gcaisleán le craein dá chuid féin."
 ],
 "Correntes de elos com travessão, movidas pelos molinetes a vapor do castelo e guardadas no paiol da amarra.": [
  "Stud-link chains operated by steam windlasses on the forecastle and stored in the chain locker.",
  "Cadenas de eslabones con contrete, movidas por molinetes de vapor y guardadas en la caja de cadenas.",
  "Slabhraí le naisc thrasbharra, á n-oibriú le tochrais ghaile ar an gcaisleán agus stóráilte i stór na slabhraí."
 ],
 "Guindastes elétricos nos poços de proa e de ré, cabrestantes e cabeços de amarração. Quantidade e posição no modelo são aproximadas.": [
  "Electric cranes in the forward and aft wells, capstans and mooring bollards. Model quantities and positions are approximate.",
  "Grúas eléctricas en pozos de proa y popa, cabrestantes y bolardos. Cantidades y posiciones aproximadas.",
  "Craenacha leictreacha i dtoibreacha tosaigh agus deiridh, cabstain agus mullaird feistithe. Tá líon agus suíomhanna na samhla neasach."
 ],
 "Apitos de bronze de três câmaras (três notas simultâneas), montados na face de vante das chaminés e alimentados com vapor das caldeiras. Só os das duas primeiras chaminés funcionavam; os demais eram decorativos. Eram acionados eletricamente da ponte pelo sistema Willett-Bruce: o oficial fechava uma chave de alavanca e uma válvula liberava o vapor. Havia duas chaves na antepara de vante da ponte e outras nas cabines das asas, e um temporizador elétrico podia tocá-los sozinho por 8 a 10 segundos a cada minuto em tempo fechado. No museu, segure a alavanca da esquerda para apitar; a da direita liga e desliga o temporizador. As chaves são uma reconstrução aproximada, baseada em fotos de chaves Willett-Bruce posteriores e em descrições do Olympic; forma e posição exatas não são conhecidas. O som é a gravação fornecida pelo autor do museu.": [
  "Three-chamber bronze steam whistles on the forward faces of the funnels, sounding three notes together. Only the first two funnels had working whistles. The bridge electrically operated them using the Willett-Bruce system: a lever switch opened a steam valve. Two switches were on the bridge’s forward bulkhead, others in wing cabins; a timer could sound 8–10 seconds every minute in poor visibility. Hold the left lever to whistle; the right toggles the timer. Switches are approximate reconstructions based on later photos and Olympic descriptions; exact shape and position are unknown. The museum author supplied the sound recording.",
  "Silbatos de vapor de bronce y tres cámaras, en la cara de proa de las chimeneas, con tres notas simultáneas. Solo funcionaban los de las dos primeras. Se accionaban desde el puente mediante sistema Willett-Bruce: una palanca abría una válvula de vapor. Dos llaves estaban en el mamparo frontal y otras en cabinas laterales; un temporizador podía sonar 8–10 segundos cada minuto con poca visibilidad. Mantén la palanca izquierda para silbar; la derecha activa el temporizador. Reconstrucción aproximada basada en fotos posteriores y descripciones del Olympic; forma y posición exactas desconocidas. Grabación aportada por el autor.",
  "Feadóga gaile cré-umha trí sheomra ar aghaidheanna tosaigh na simléar, trí nóta ag an am céanna. Níor oibrigh ach cinn an chéad dá shimléar. D'oibrigh córas leictreach Willett-Bruce ón droichead: d'oscail lasc luamháin comhla ghaile. Bhí dhá lasc ar bhulc-cheann tosaigh an droichid agus cinn eile sna cábáin sciatháin; d'fhéadfadh amadóir fuaim 8–10 soicind gach nóiméad i ndroch-infheictheacht. Coinnigh an luamhán clé don fheadóg; rialaíonn an ceann deas an t-amadóir. Is athchruthuithe neasacha iad bunaithe ar ghrianghraif níos déanaí agus ar thuairiscí Olympic; ní fios an cruth ná an suíomh cruinn. Chuir údar an mhúsaeim an taifeadadh ar fáil."
 ],
 "Na antepara de ré da casa do leme ficavam os telefones alto-falantes de padrão naval, cada um num circuito próprio: castelo de proa, gávea, casa das máquinas alternativas e ponte de atracação na popa. Na noite de 14 de abril, depois de dar três toques no sino, o vigia Frederick Fleet chamou a ponte; quem atendeu foi o sexto oficial James Moody. Quando o telefone da gávea tocar, toque nos aparelhos para atender. Os aparelhos são os do próprio modelo 3D.": [
  "Naval loud-speaking telephones on the aft wheelhouse bulkhead had separate circuits to the forecastle, crow’s nest, reciprocating engine room and aft docking bridge. On 14 April, after ringing three bells, Frederick Fleet called the bridge and Sixth Officer James Moody answered. Tap the phones to answer when the crow’s nest rings. These are the 3D model’s instruments.",
  "Teléfonos navales de voz alta en el mamparo de popa de la timonera, con circuitos al castillo, cofa, máquinas alternativas y puente de atraque. El 14 de abril, tras tres campanadas, Frederick Fleet llamó y contestó el sexto oficial James Moody. Toca los teléfonos cuando suene la cofa. Son los aparatos del modelo 3D.",
  "Bhí gutháin chabhlaigh ardghutha ar bhulc-cheann deiridh an tí stiúraigh, le ciorcaid ar leith chuig an gcaisleán, nead na préachóige, seomra na n-inneall cómhalartach agus an droichead feistithe. Ar 14 Aibreán, tar éis trí bhuille cloig, ghlaoigh Frederick Fleet ar an droichead agus d'fhreagair an séú hoifigeach James Moody. Tapáil na gutháin nuair a ghlaonn nead na préachóige. Is gléasanna na samhla 3T iad."
 ],
 "Quadro do modelo 3D, redesenhado com base no filme Titanic (1997): uma lâmpada por porta estanque, que acende quando a porta está fechada. Use a chave preta logo abaixo. A existência e a forma exata de um quadro assim no Titanic não são documentadas.": [
  "The 3D panel is redesigned after Titanic (1997): one light per watertight door, lit when closed. Use the black switch below. The existence and exact design of such a panel aboard Titanic are not documented.",
  "Panel 3D rediseñado a partir de Titanic (1997): una luz por puerta estanca, encendida al cerrar. Usa la llave negra inferior. Su existencia y diseño exacto no están documentados.",
  "Painéal 3T athdheartha de réir Titanic (1997): solas amháin do gach doras uiscedhíonach, lasta nuair atá sé dúnta. Úsáid an lasc dubh thíos. Níl fianaise dhoiciméadach ar a leithéid de phainéal ná ar a dhearadh cruinn."
 ],
 "Na asa de boreste da ponte. Nos inquéritos de 1912, o 4º oficial Joseph Boxhall contou que tentou chamar com a lâmpada de sinais um navio cujas luzes se viam ao longe, sem resposta. Forma e suporte da lâmpada: reconstrução aproximada.": [
  "On the starboard bridge wing. Fourth Officer Joseph Boxhall told the 1912 inquiries he tried signalling a distant ship’s lights without reply. Shape and mounting are approximate reconstructions.",
  "En el ala de estribor del puente. El cuarto oficial Joseph Boxhall declaró en 1912 que intentó llamar a un buque cuyas luces se veían lejos, sin respuesta. Forma y soporte aproximados.",
  "Ar sciathán deasbhord an droichid. Dúirt an ceathrú hoifigeach Joseph Boxhall sna fiosrúcháin 1912 gur thriail sé comharthaíocht chuig long a raibh a soilse le feiceáil i bhfad uaidh, gan freagra. Athchruthú neasach ar chruth agus ar thaca."
 ],
 "Foguetes brancos guardados na ponte e disparados de um soquete na amurada. Boxhall disse ter lançado cerca de oito, aproximadamente entre 0h45 e 1h45. Caixa e soquete: reconstrução aproximada.": [
  "White rockets stored on the bridge and fired from a socket at the rail. Boxhall reported launching about eight, roughly between 00:45 and 01:45. Box and socket are approximate reconstructions.",
  "Cohetes blancos guardados en el puente y disparados desde un soporte en la borda. Boxhall declaró haber lanzado unos ocho entre 00:45 y 01:45. Caja y soporte aproximados.",
  "Roicéid bhána stóráilte ar an droichead agus scaoilte ó shoicéad ar an ráille. Dúirt Boxhall gur scaoil sé thart ar ocht gcinn idir 00:45 agus 01:45. Athchruthú neasach ar bhosca agus soicéad."
 ],
 "Aparelho do próprio modelo, abaixo do quadro indicador, na antepara de ré da casa do leme: disco de latão com a chave preta. Girando a chave, um eletroímã soltava a trava de cada porta estanque vertical das salas de caldeiras e de máquinas, que descia pelo próprio peso, freada por um amortecedor; no quadro acima, uma lâmpada acende para cada porta fechada. Toque na chave para fechar ou abrir. Logo após a colisão, o primeiro oficial Murdoch acionou o fechamento. As fontes de época situam a chave “no abrigo da ponte ou na sala de cartas”: a posição exata é debatida, e o quadro de lâmpadas segue a interpretação do filme de 1997, não um documento.": [
  "The model device below the indicator on the aft wheelhouse bulkhead is a brass disc with black switch. Turning it releases each vertical boiler- and engine-room watertight door by electromagnet; it descends under its own weight, damped, and the panel light illuminates. Tap to close or open. Murdoch ordered closure after collision. Period sources place the switch in the bridge shelter or chart room; its exact position is debated, and the light panel follows the 1997 film, not a document.",
  "Dispositivo del modelo bajo el indicador, en mamparo de popa de la timonera: disco de latón con llave negra. Al girarla, un electroimán libera cada puerta vertical de calderas y máquinas, que baja por su peso amortiguada; se enciende una luz. Toca para cerrar o abrir. Murdoch ordenó cerrar tras la colisión. Fuentes de época sitúan la llave en abrigo del puente o sala de cartas; posición debatida y panel inspirado en la película de 1997, no en un documento.",
  "Gléas na samhla faoin táscaire ar bhulc-cheann deiridh an tí stiúraigh: diosca práis le lasc dubh. Scaoileann leictreamaighnéad gach doras ingearach i seomraí coirí agus inneall; íslíonn sé faoina mheáchan féin, maolaithe, agus lasann solas. Tapáil chun dúnadh nó oscailt. D'ordaigh Murdoch dúnadh tar éis an imbhuailte. Luann foinsí na linne foscadh an droichid nó an seomra cairte; tá an suíomh faoi chaibidil agus leanann an painéal scannán 1997, ní doiciméad."
 ],
 "O mastro de proa era oco. Segundo o relatório britânico de 1912, chegava-se à gávea por uma escada vertical de ferro dentro do mastro, com uma abertura no convés C e outra na gávea; o vigia saía por esta porta estreita, curva como o próprio mastro e de cantos arredondados. No mastro caído do naufrágio ainda se vê a abertura e, acima dela, o gancho do sino. Na gávea, toque na porta para descer pela escada até o convés C; lá embaixo, toque na abertura do mastro para subir. O espaçamento dos degraus e o formato da abertura do convés C são reconstrução.": [
  "The foremast was hollow. According to the 1912 British report, the crow’s nest was reached by an iron vertical ladder inside the mast, with an opening at C deck and another at the nest; the lookout came out through this narrow door, curved like the mast itself and with rounded corners. The opening, and the bell hook above it, can still be seen on the fallen mast of the wreck. In the crow’s nest, tap the door to climb down the ladder to C deck; down there, tap the opening in the mast to climb back up. The rung spacing and the shape of the C-deck opening are reconstruction.",
  "El palo trinquete era hueco. Según el informe británico de 1912, a la cofa se llegaba por una escalera vertical de hierro dentro del palo, con una abertura en la cubierta C y otra en la cofa; el vigía salía por esta puerta estrecha, curva como el propio palo y de esquinas redondeadas. En el palo caído del pecio aún se ven la abertura y, encima, el gancho de la campana. En la cofa, toque la puerta para bajar por la escalera hasta la cubierta C; abajo, toque la abertura del palo para subir. La separación de los peldaños y la forma de la abertura de la cubierta C son reconstrucción.",
  "Bhí an crann tosaigh log. De réir thuarascáil na Breataine 1912, ba ar dhréimire ingearach iarainn taobh istigh den chrann a théití go nead na préachóige, le hoscailt ar dheic C agus ceann eile ag an nead; tháinig an faireoir amach tríd an doras cúng seo, cuartha mar an crann féin agus le coirnéil chruinne. Tá an oscailt, agus crúca an chloig os a cionn, fós le feiceáil ar chrann tite na raice. Sa nead, tapáil an doras chun dul síos an dréimire go deic C; thíos ansin, tapáil an oscailt sa chrann chun dul suas arís. Is atógáil iad an spás idir na runga agus cruth na hoscailte ar dheic C."
 ],
 "Atrás da casa do leme ficavam a sala de cartas, a bombordo - mesa de cartas com gaveteiro, cronômetros, os dois relógios-mestre que comandavam os relógios do navio e os livros de sinais -, e a sala de navegação, a boreste, usada pelo comandante e pelos oficiais para os assuntos de navegação, com passagem para os aposentos do comandante. Mobiliário e acabamento são reconstruções aproximadas: não há fotografias destes interiores no Titanic.": [
  "Behind the wheelhouse, to port, was the chart room with chart table, drawers, chronometers, two master clocks and signal books. To starboard was the navigation room, used by the captain and officers, leading to the captain’s quarters. Furniture and finishes are approximate; there are no photographs of Titanic’s interiors here.",
  "Tras la timonera, a babor, sala de cartas con mesa, cajones, cronómetros, dos relojes maestros y libros de señales. A estribor, sala de navegación de capitán y oficiales, con paso a sus aposentos. Mobiliario y acabados aproximados; no hay fotos de estos interiores del Titanic.",
  "Taobh thiar den teach stiúrach ar chlébhord bhí seomra cairte le bord cairte, tarraiceáin, cronaiméadair, dhá phríomhchlog agus leabhair chomharthaí. Ar dheisbhord bhí seomra loingseoireachta an chaptaein agus na n-oifigeach le bealach chuig áitribh an chaptaein. Tá an troscán agus an bailchríoch neasach; níl grianghraif de na seomraí seo ar an Titanic."
 ],
 "Sino de latão, com cerca de 38 cm de boca, pendurado num suporte em pescoço de ganso na face de vante do mastro de proa, logo acima da porta por onde os vigias entravam na gávea - no mastro caído do naufrágio ainda se vê o gancho sobre essa porta. Tocava-se puxando o cabo preso ao badalo: um toque para objeto a bombordo, dois a boreste, três bem à frente. Às 23h40 de 14 de abril de 1912, Frederick Fleet deu três toques e telefonou à ponte. O sino foi recuperado do campo de destroços em 1987. Os detalhes do suporte e do badalo são uma reconstrução aproximada.": [
  "Brass bell about 38 cm across on a gooseneck bracket on the forward mast face, above the lookout door. The hook survives on the fallen mast. Pulling the clapper rope rang it: one for port, two for starboard, three straight ahead. At 23:40 on 14 April 1912 Frederick Fleet rang three and phoned the bridge. The bell was recovered from debris in 1987. Bracket and clapper details are approximate.",
  "Campana de latón de unos 38 cm, en soporte curvo en cara de proa del mástil, sobre la puerta de vigías. El gancho se conserva en el mástil caído. Se tiraba del cabo del badajo: un toque a babor, dos a estribor, tres delante. A las 23:40 del 14 de abril de 1912 Frederick Fleet dio tres toques y llamó al puente. Recuperada en 1987. Soporte y badajo aproximados.",
  "Clog práis thart ar 38 cm ar lúibín muineál gé ar aghaidh an chrainn tosaigh os cionn doras na bhfaireoirí. Maireann an crúca ar an gcrann tite. Tarraingt ar rópa an bhuailteora: uair ar chlébhord, faoi dhó ar dheisbhord, trí huaire chun tosaigh. Ag 23:40 ar 14 Aibreán 1912 bhuail Frederick Fleet trí huaire agus ghlaoigh ar an droichead. Fuarthas an clog sa smionagar i 1987. Tá sonraí an lúibín agus an bhuailteora neasach."
 ],
 "Um único leme central de aço fundido, com cerca de 24 m de altura e mais de 100 t, movido por máquinas a vapor na popa comandadas pelo telemotor da ponte.": [
  "A single central cast-steel rudder, about 24 m high and over 100 t, moved by aft steam steering engines controlled by the bridge telemotor.",
  "Un único timón central de acero fundido, de unos 24 m y más de 100 t, movido por máquinas de vapor a popa controladas por el telemotor del puente.",
  "Stiúir lárnach amháin de chruach theilgthe, thart ar 24 m ar airde agus os cionn 100 t, á bogadh ag innill stiúrtha gaile ar deireadh arna rialú ag teileamhótar an droichid."
 ],
 "Três hélices de bronze. Os laterais (7,2 m, três pás) eram movidos pelas máquinas alternativas; o central (cerca de 5,2 m), pela turbina. Nota: o número de pás do hélice central do Titanic é debatido - um caderno do estaleiro indica três pás, e não quatro como no Olympic de 1911. O modelo segue três.": [
  "Three bronze propellers. Wing propellers (7.2 m, three blades) were driven by reciprocating engines; the central one (about 5.2 m) by the turbine. The central blade count is debated: a yard notebook suggests three rather than Olympic’s four in 1911. The model uses three.",
  "Tres hélices de bronce. Las laterales (7,2 m, tres palas) movidas por máquinas alternativas; la central (unos 5,2 m), por turbina. El número de palas centrales es debatido: un cuaderno del astillero indica tres, no cuatro como Olympic en 1911. El modelo usa tres.",
  "Trí lián cré-umha. Bhí na liáin taobh (7.2 m, trí lann) á dtiomáint ag innill chómhalartacha; an ceann lárnach (thart ar 5.2 m) ag an tuirbín. Tá líon a lann faoi chaibidil: tugann leabhar nótaí an longchlóis trí cinn le fios, seachas ceithre cinn Olympic 1911. Úsáideann an tsamhail trí cinn."
 ],
 "Posto de comando no extremo de vante do convés dos botes, com asas até a borda. Na frente fica a ponte de navegação, com nove janelas, o timão auxiliar, a bitácula e cinco telégrafos; atrás dela, a casa do leme, fechada, com o timão principal, o telemotor e os telefones. Dos dois lados da casa do leme ficam as portas da casa dos oficiais: a boreste, sala de navegação e aposentos do comandante; a bombordo, sala de cartas e corredor dos oficiais. Use “Visitar” para entrar e caminhar entre os ambientes.": [
  "Command station at the forward end of the Boat Deck, with wings to the ship’s sides. The navigating bridge has nine windows, auxiliary wheel, binnacle and five telegraphs; behind is the enclosed wheelhouse with main wheel, telemotor and telephones. Doors lead to officers’ quarters: navigation room and captain’s quarters to starboard, chart room and officers’ corridor to port. Use Visit to enter and walk between rooms.",
  "Puesto de mando en extremo de proa de cubierta de botes, con alas hasta la borda. Puente de navegación con nueve ventanas, rueda auxiliar, bitácora y cinco telégrafos; detrás, timonera cerrada con rueda principal, telemotor y teléfonos. Puertas a dependencias de oficiales: navegación y capitán a estribor; cartas y pasillo a babor. Usa Visitar para entrar y caminar.",
  "Ionad ceannais ag ceann tosaigh dheic na mbád, le sciatháin go taobhanna na loinge. Naoi bhfuinneog, roth cúnta, binicil agus cúig theileagraf sa droichead; taobh thiar tá teach stiúrach iata le príomhroth, teileamhótar agus gutháin. Doirse chuig áitribh oifigeach: loingseoireacht agus captaen ar dheisbhord, cairteacha agus dorchla ar chlébhord. Úsáid Tabhair cuairt chun dul isteach agus siúl."
 ],
 "Divisórias genéricas, apenas para dar leitura aos cortes. A arrumação real de cada convés está nas plantas do modo “Conveses”.": [
  "Generic partitions make cutaways easier to read. Actual deck layouts appear in Decks mode.",
  "Divisiones genéricas para facilitar la lectura del corte. La distribución real está en modo Cubiertas.",
  "Deighiltí ginearálta chun gearrthacha a léamh níos éasca. Tá leagan amach iarbhír na ndeiceanna i mód Deiceanna."
 ],
 "29 caldeiras escocesas de 4,8 m de diâmetro: 24 de dupla face (6,1 m, seis fornalhas) e 5 de face simples (três fornalhas), a 215 psi (14,8 bar). Seis salas: a nº 6, a vante, com quatro; as nº 5 a 2 com cinco lado a lado; a nº 1 com as cinco de face simples. Total: 159 fornalhas.": [
  "29 Scotch boilers of 4.8 m diameter: 24 double-ended (6.1 m, six furnaces) and five single-ended (three furnaces), at 215 psi (14.8 bar). Six rooms: No. 6 forward with four; Nos. 5–2 with five each; No. 1 with five single-ended. Total 159 furnaces.",
  "29 calderas escocesas de 4,8 m: 24 de doble cara (6,1 m, seis hogares) y cinco de una cara (tres hogares), a 215 psi (14,8 bar). Seis salas: n.º 6 con cuatro, n.º 5–2 con cinco cada una, n.º 1 con cinco de una cara. Total 159 hogares.",
  "29 coire Albanacha 4.8 m ar trastomhas: 24 dhá thaobh (6.1 m, sé fhoirnéis) agus cúig aon-taobh (trí fhoirnéis), ag 215 psi (14.8 bar). Sé sheomra: Uimh. 6 chun tosaigh le ceithre cinn; 5–2 le cúig cinn an ceann; Uimh. 1 le cúig aon-taobh. 159 foirnéis san iomlán."
 ],
 "159 fornalhas corrugadas. Os foguistas lançavam o carvão em camada fina, quebravam a escória e retiravam as cinzas, que iam para ejetores e eram lançadas ao mar. O consumo passava de 600 toneladas por dia.": [
  "159 corrugated furnaces. Firemen spread coal thinly, broke clinker and removed ashes for ejection overboard. Consumption exceeded 600 tonnes daily.",
  "159 hogares corrugados. Los fogoneros extendían carbón en capa fina, rompían escoria y retiraban cenizas para expulsarlas al mar. Consumo superior a 600 toneladas diarias.",
  "159 foirnéis rocacha. Scaip na stócalaithe gual i gciseal tanaí, bhris siad slaig agus bhain luaithreach lena chaitheamh thar bord. Bhí tomhaltas os cionn 600 tona sa lá."
 ],
 "Depósitos transversais junto às anteparas das salas de caldeiras, um de cada bordo, com a passagem da porta estanque entre eles, e portas diante das fornalhas. Capacidade: cerca de 6.600 t. Carvoeiros (trimmers) levavam o carvão em carrinhos até a praça de fornalhas.": [
  "Transverse bunkers beside the boiler-room bulkheads, one on each side, with the watertight-door passage between them and doors opposite the furnaces. Capacity about 6,600 t. Coal trimmers carried coal in carts to the firing floors.",
  "Carboneras transversales junto a los mamparos de las salas de calderas, una a cada banda, con el paso de la puerta estanca entre ellas y puertas ante los hogares. Capacidad de unas 6.600 t. Los carboneros llevaban carbón en carretillas.",
  "Stórais thrasnacha in aice le bulc-chinn na seomraí coirí, ceann ar gach taobh, leis an bpasáiste don doras uiscedhíonach eatarthu agus doirse os comhair na bhfoirnéisí. Toilleadh thart ar 6,600 t. D'iompair lucht guail gual i gcairteacha chuig na foirnéisí."
 ],
 "Levam os gases das caldeiras até as três primeiras chaminés, atravessando os conveses de passageiros dentro de invólucros.": [
  "Carry boiler gases to the first three funnels, passing through passenger decks inside casings.",
  "Llevan gases de las calderas a las tres primeras chimeneas, atravesando cubiertas de pasajeros dentro de envolturas.",
  "Iompraíonn siad gáis na gcoirí chuig na chéad trí shimléar trí dheiceanna paisinéirí laistigh de chásálacha."
 ],
 "Seis salas numeradas de ré para vante (1 a 6). Cerca de 175 foguistas e 70 carvoeiros trabalhavam em turnos de 4 horas. A ventilação era forçada por ventiladores elétricos.": [
  "Six rooms numbered aft to forward (1–6). About 175 firemen and 70 trimmers worked four-hour watches. Electric fans provided forced ventilation.",
  "Seis salas numeradas de popa a proa (1–6). Unos 175 fogoneros y 70 carboneros trabajaban turnos de cuatro horas. Ventilación forzada por ventiladores eléctricos.",
  "Sé sheomra uimhrithe ón deireadh chun tosaigh (1–6). D'oibrigh thart ar 175 stócálaí agus 70 oibrí guail ar shealanna ceithre huaire. Sholáthair gaothráin leictreacha aeráil éigeantach."
 ],
 "Duas máquinas de quatro cilindros e tripla expansão: um de alta pressão (54 pol. · 1,37 m), um de média (84 pol. · 2,13 m) e dois de baixa (97 pol. · 2,46 m), curso de 75 pol. (1,91 m) Cerca de 15.000 cv (≈ 11 MW) cada, a 75 rpm, movendo os hélices laterais. Tinham quase 10 m de altura. Podiam inverter a rotação para dar ré.": [
  "Two four-cylinder triple-expansion engines: one high-pressure (54 in, 1.37 m), one intermediate (84 in, 2.13 m) and two low-pressure (97 in, 2.46 m), 75 in stroke (1.91 m). About 15,000 hp (11 MW) each at 75 RPM driving wing propellers. Nearly 10 m tall, reversible for astern.",
  "Dos máquinas de cuatro cilindros y triple expansión: alta presión (54 pulgadas, 1,37 m), media (84, 2,13 m) y dos de baja (97, 2,46 m), carrera 75 pulgadas (1,91 m). Unos 15.000 CV (11 MW) cada una a 75 rpm, para hélices laterales. Casi 10 m de altura, reversibles.",
  "Dhá inneall ceithre shorcóir leathnaithe thríphlé: ard-bhrú (54 orlach, 1.37 m), meánbhrú (84, 2.13 m) agus dhá ísealbhrú (97, 2.46 m), stróc 75 orlach (1.91 m). Thart ar 15,000 hp (11 MW) an ceann ag 75 rpm do na liáin taobh. Beagnach 10 m ar airde, inchúlaithe."
 ],
 "Haste, cruzeta e biela transformam o vaivém do êmbolo em rotação. As quatro manivelas seguem os ângulos do balanceamento Yarrow-Schlick-Tweedy usado no navio (106°, 100°, 54° e 100°). Ao lado de cada cilindro, dois excêntricos, um setor e uma haste movem as válvulas (comando Stephenson, em forma simplificada).": [
  "Rod, crosshead and connecting rod convert piston reciprocation into rotation. The four cranks follow the Yarrow-Schlick-Tweedy balancing angles used on the ship (106°, 100°, 54° and 100°). Beside each cylinder, two eccentrics, a link and a spindle work the valves (Stephenson gear, simplified).",
  "Vástago, cruceta y biela convierten el vaivén del pistón en rotación. Las cuatro manivelas siguen los ángulos del equilibrado Yarrow-Schlick-Tweedy usado en el buque (106°, 100°, 54° y 100°). Junto a cada cilindro, dos excéntricas, un sector y un vástago mueven las válvulas (distribución Stephenson, simplificada).",
  "Tiontaíonn slat, trascheann agus slat cheangail gluaiseacht an loine ina rothlú. Leanann na ceithre chromán uillinneacha an chothromaithe Yarrow-Schlick-Tweedy a úsáideadh ar an long (106°, 100°, 54° agus 100°). In aice le gach sorcóir, bogann dhá éalárnach, nasc agus slat na comhlaí (fearas Stephenson, simplithe)."
 ],
 "Turbina Parsons de exaustão: aproveitava o vapor que saía das máquinas alternativas, já a cerca de 9 psi (0,6 bar) absolutos, e o expandia até quase o vácuo. Cerca de 16.000 cv (≈ 11,8 MW) a 165 rpm no hélice central. Não invertia: nas manobras e em marcha a ré o vapor era desviado direto aos condensadores e o hélice central ficava parado.": [
  "Parsons exhaust turbine expanded steam from the reciprocating engines, already around 9 psi (0.6 bar) absolute, to near vacuum. About 16,000 hp (11.8 MW) at 165 RPM on the central propeller. Not reversible: during manoeuvres and astern, steam went directly to condensers and the centre propeller stopped.",
  "Turbina Parsons de escape: expandía vapor de las máquinas alternativas, a unos 9 psi (0,6 bar) absolutos, hasta casi vacío. Unos 16.000 CV (11,8 MW) a 165 rpm en hélice central. No reversible: en maniobras y marcha atrás, vapor a condensadores y hélice central parada.",
  "Tuirbín sceite Parsons a leathnaigh gal ó na hinnill chómhalartacha, thart ar 9 psi (0.6 bar) absalóideach, go beagnach folús. Thart ar 16,000 hp (11.8 MW) ag 165 rpm ar an lián lárnach. Ní raibh sé inchúlaithe: le linn ainlithe agus ar gcúl chuaigh gal chuig comhdhlúthadáin agus stop an lián lárnach."
 ],
 "Tambor de aço com cerca de 3,7 m de diâmetro e fileiras de palhetas. O vapor passa entre palhetas fixas e móveis e faz o rotor girar continuamente - sem êmbolos nem bielas, ao contrário das máquinas alternativas.": [
  "Steel drum about 3.7 m in diameter with rows of blades. Steam passes between fixed and moving blades to rotate it continuously, unlike reciprocating engines with pistons and rods.",
  "Tambor de acero de unos 3,7 m con filas de paletas. El vapor pasa entre paletas fijas y móviles y lo hace girar continuamente, sin pistones ni bielas.",
  "Druma cruach thart ar 3.7 m ar trastomhas le sraitheanna lann. Téann gal idir lanna seasta agus gluaisteacha chun é a rothlú go leanúnach, gan loiní ná slata ceangail."
 ],
 "Dois condensadores de superfície ao lado da turbina. Água do mar fria circula por milhares de tubos; o vapor condensa, cria vácuo e volta como água doce para as caldeiras.": [
  "Two surface condensers beside the turbine. Cold seawater flows through thousands of tubes; steam condenses, creates vacuum and returns as fresh water to the boilers.",
  "Dos condensadores de superficie junto a turbina. Agua de mar fría por miles de tubos; vapor se condensa, crea vacío y regresa como agua dulce.",
  "Dhá chomhdhlúthadán dromchla in aice leis an tuirbín. Sreabhann sáile fuar trí na mílte feadán; comhdhlúthaíonn gal, cruthaíonn folús agus filleann mar fhíoruisce ar na coirí."
 ],
 "Dirigem a exaustão das máquinas alternativas para a turbina (marcha avante, acima de meia força) ou direto para os condensadores (manobras e ré).": [
  "Direct exhaust from reciprocating engines to the turbine (ahead above half power) or straight to condensers (manoeuvres and astern).",
  "Dirigen escape de máquinas alternativas a turbina (avante sobre media fuerza) o a condensadores (maniobras y marcha atrás).",
  "Treoraíonn siad sceithghal ó innill chómhalartacha chuig an tuirbín (chun tosaigh os cionn leathchumhachta) nó chuig comhdhlúthadáin (ainlithe agus ar gcúl)."
 ],
 "Três compartimentos seguidos: máquinas alternativas, turbina e dínamos. Na plataforma de manobra ficavam os repetidores do telégrafo, as válvulas e os manômetros.": [
  "Three consecutive compartments: reciprocating engines, turbine and dynamos. Telegraph repeaters, valves and gauges stood on the manoeuvring platform.",
  "Tres compartimentos consecutivos: máquinas alternativas, turbina y dinamos. Repetidores del telégrafo, válvulas y manómetros en plataforma de maniobra.",
  "Trí urrann as a chéile: innill chómhalartacha, tuirbín agus dinimónna. Bhí athsheoltóirí teileagraif, comhlaí agus tomhasairí ar an ardán ainlithe."
 ],
 "Recebe a ordem da ponte na plataforma de manobra das máquinas alternativas: o ponteiro vermelho se move e uma campainha toca. O maquinista responde levando a própria alavanca à mesma posição - só então a ponte sabe que a ordem foi entendida - e manobra as válvulas à mão. O modelo reaproveita o telégrafo da ponte, com ponteiro de ordem e gongo; a forma exata dos aparelhos da casa de máquinas do Titanic não está documentada em fotografia.": [
  "Receives bridge orders on the reciprocating-engine manoeuvring platform: red pointer moves and bell rings. Engineer moves their lever to the same position to acknowledge, then operates valves manually. Model reuses bridge telegraph with pointer and gong; exact engine-room instruments are not documented in photographs.",
  "Recibe órdenes del puente en plataforma de maniobra: aguja roja se mueve y campana suena. Maquinista confirma con su palanca y acciona válvulas manualmente. Modelo reutiliza telégrafo del puente con aguja y gong; forma exacta de máquinas no documentada en fotos.",
  "Faigheann sé orduithe ón droichead ar ardán ainlithe: bogann pointeoir dearg agus buaileann clog. Bogann an t-innealtóir a luamhán chun admháil agus oibríonn comhlaí de láimh. Athúsáideann an tsamhail teileagraf an droichid le pointeoir agus gong; níl grianghraif de na gléasanna cruinne i seomra na n-inneall."
 ],
 "Quatro grupos de 400 kW (100 V em corrente contínua, 16.000 A no total), cada um movido por sua própria máquina a vapor, num compartimento estanque a ré da turbina. Dois geradores de emergência de 30 kW ficavam acima da linha d’água, no convés D. Alimentavam cerca de 10.000 lâmpadas, elevadores, ventiladores, guindastes e o rádio.": [
  "Four 400 kW sets (100 V DC, 16,000 A total), each with its own steam engine, in a watertight compartment aft of the turbine. Two 30 kW emergency generators above waterline on D Deck. Powered about 10,000 lamps, lifts, fans, cranes and radio.",
  "Cuatro grupos de 400 kW (100 V CC, 16.000 A total), cada uno con máquina de vapor, en compartimento estanco a popa de turbina. Dos generadores de emergencia de 30 kW en cubierta D sobre flotación. Alimentaban unas 10.000 lámparas, ascensores, ventiladores, grúas y radio.",
  "Ceithre ghrúpa 400 kW (100 V SD, 16,000 A san iomlán), gach ceann lena inneall gaile féin, in urrann uiscedhíonach taobh thiar den tuirbín. Dhá ghineadóir éigeandála 30 kW ar dheic D os cionn na líne uisce. Chumhachtaigh siad thart ar 10,000 lampa, ardaitheoirí, gaothráin, craenacha agus raidió."
 ],
 "Três eixos de aço forjado correm por túneis até a popa. Um mancal de escora em cada linha transmite o empuxo do hélice ao casco.": [
  "Three forged-steel shafts run through tunnels to the stern. A thrust bearing on each transmits propeller thrust to the hull.",
  "Tres ejes de acero forjado por túneles hasta popa. Un cojinete de empuje por eje transmite el empuje al casco.",
  "Téann trí sheafta cruach brionnaithe trí tholláin chuig an deireadh. Aistríonn imthacaí sá ar gach ceann sá an liáin chuig an gcabhail."
 ],
 "Percurso do vapor no modelo: branco = vapor vivo das caldeiras; azul-claro = entre os cilindros; azul = exaustão para a turbina e os condensadores; cinza = gases para as chaminés. Traçado esquemático.": [
  "Steam paths in the model: white = live boiler steam; light blue = between cylinders; blue = exhaust to turbine and condensers; grey = gases to funnels. Schematic layout.",
  "Recorrido del vapor: blanco = vivo de calderas; azul claro = entre cilindros; azul = escape a turbina y condensadores; gris = gases a chimeneas. Esquema.",
  "Bealaí gaile sa tsamhail: bán = gal beo coirí; gorm éadrom = idir sorcóirí; gorm = sceithghal chuig tuirbín agus comhdhlúthadáin; liath = gáis chuig simléir. Leagan scéimreach."
 ],
 "Cúpula de ferro forjado e vidro que iluminava a escadaria com luz natural durante o dia. À noite era iluminada por trás.": [
  "Wrought-iron and glass dome lit the staircase naturally by day and was backlit at night.",
  "Cúpula de hierro forjado y vidrio iluminaba la escalera de día y se retroiluminaba de noche.",
  "Shoilsigh cruinneachán iarainn shaoirsithe agus gloine an staighre le solas nádúrtha sa lá agus solas taobh thiar san oíche."
 ],
 "Painel entalhado em carvalho no patamar, com duas figuras aladas ladeando o relógio: à esquerda, uma ergue a coroa de louros sobre o mostrador; à direita, a outra segura uma palma. Reconstrução simplificada a partir de uma foto de 1911 do painel igual do Olympic.": [
  "Carved oak panel on the landing, with two winged figures flanking the clock: on the left, one raises the laurel wreath above the dial; on the right, the other holds a palm. Simplified reconstruction based on a 1911 photo of the identical panel on the Olympic.",
  "Panel de roble tallado en el rellano, con dos figuras aladas a los lados del reloj: a la izquierda, una alza la corona de laurel sobre la esfera; a la derecha, la otra sostiene una palma. Reconstrucción simplificada a partir de una foto de 1911 del panel igual del Olympic.",
  "Painéal darach snoite ar an léibheann, le dhá fhíor sciathánacha ar dhá thaobh an chloig: ar chlé, ardaíonn ceann acu an fleasc labhrais os cionn an dhiail; ar dheis, coinníonn an ceann eile pailm. Atógáil shimplithe bunaithe ar ghrianghraf ó 1911 den phainéal céanna ar an Olympic."
 ],
 "Estatueta de bronze segurando uma luminária, sobre o pilar do corrimão central que divide a escada em dois lados, ao pé da escada no convés A.": [
  "Bronze statuette holding a lamp, on the newel post of the central handrail that divides the staircase in two, at the foot of the stairs on A Deck.",
  "Estatuilla de bronce con luminaria, sobre el pilar del pasamanos central que divide la escalera en dos, al pie de la escalera en cubierta A.",
  "Dealbh bheag chré-umha le lampa, ar phostán an ráille láir a roinneann an staighre ina dhá leath, ag bun an staighre ar dheic A."
 ],
 "Corrimãos de carvalho sobre grades de ferro forjado com detalhes dourados, no estilo inglês do fim do século XVII. Os balaústres aqui são torneados simples (reconstrução).": [
  "Oak handrails above wrought-iron grilles with gilded details, in late seventeenth-century English style. Balusters are simplified turned forms in this reconstruction.",
  "Pasamanos de roble sobre rejas de hierro forjado con detalles dorados, estilo inglés de finales del XVII. Balaustres torneados simplificados.",
  "Ráillí darach os cionn gríleanna iarainn shaoirsithe le sonraí óraithe, stíl Shasana dheireadh an 17ú haois. Balaistir chasta shimplithe atá anseo."
 ],
 "Três elevadores elétricos da 1ª classe, logo a vante da escadaria, serviam do convés A ao E. A 2ª classe tinha um; a 3ª, nenhum.": [
  "Three electric first-class lifts just forward of the staircase served A–E Decks. Second class had one; third class none.",
  "Tres ascensores eléctricos de primera clase delante de la escalera servían A–E. Segunda clase tenía uno; tercera ninguno.",
  "D'fhreastail trí ardaitheoir leictreacha den chéad rang chun tosaigh den staighre ar dheiceanna A–E. Bhí ceann amháin ag an dara rang, ceann ar bith ag an tríú rang."
 ],
 "A roda não puxava o leme. Girá-la movia o telemotor, um transmissor hidráulico: a pressão seguia por tubos finos até a popa e comandava a válvula das máquinas a vapor do leme, que giravam o quadrante. Eram duas rodas: a principal ficava na casa do leme, fechada, logo atrás da ponte, montada sobre o telemotor e usada em mar aberto; a da ponte de navegação era auxiliar, para entradas e saídas de porto, ligada à primeira por um eixo sob o teto. No museu as duas giram juntas.": [
  "The wheel did not pull the rudder directly. Turning it moved a hydraulic telemotor: pressure travelled through small pipes aft to control the steam steering engines and quadrant. Two wheels: main in the enclosed wheelhouse on the telemotor for open sea; auxiliary on the navigating bridge for port manoeuvres, connected by an overhead shaft. Both turn together in the museum.",
  "La rueda no tiraba directamente del timón. Movía un telemotor hidráulico: presión por tubos hasta popa controlaba máquinas de vapor y cuadrante. Dos ruedas: principal en timonera cerrada sobre telemotor para mar abierto; auxiliar en puente para maniobras, unida por eje bajo techo. Ambas giran juntas en el museo.",
  "Níor tharraing an roth an stiúir go díreach. Bhog sé teileamhótar hiodrálach: chuaigh brú trí phíopaí go deireadh chun innill ghaile agus ceathrú a rialú. Dhá roth: príomhroth sa teach stiúrach ar an teileamhótar don fharraige oscailte; roth cúnta ar an droichead d'ainlithe calafoirt, nasctha le seafta os a chionn. Casann an dá cheann le chéile sa mhúsaem."
 ],
 "Bússola magnética em suspensão cardã, com esferas de ferro doce para compensar o magnetismo do casco. O timoneiro mantinha o rumo ordenado; a bússola padrão, numa plataforma entre a 2ª e a 3ª chaminé, servia para conferir. A leitura é feita pela abertura oval do capuz de latão, voltada para o timoneiro.": ["Gimballed magnetic compass with soft-iron spheres compensating for the hull’s magnetism. The helmsman maintained the ordered heading; a standard compass between funnels 2 and 3 provided checks. It was read through the oval opening of the brass hood, which faced the helmsman.","Brújula magnética en cardán con esferas de hierro dulce para compensar magnetismo del casco. Timonel mantenía rumbo; brújula patrón entre chimeneas 2 y 3 para comprobación. Se leía por la abertura oval de la capucha de latón, vuelta hacia el timonel.","Compás maighnéadach ar ghimbil le sféir iarainn bhog chun maighnéadas na cabhlaigh a chúiteamh. Choinnigh an stiúrthóir an cúrsa ordaithe; bhí compás caighdeánach idir simléir 2 agus 3 le seiceáil. Léití é tríd an oscailt ubhchruthach sa chochall práis, os comhair an stiúrthóra."],
 "Transmite ordens - não aciona nada. Mover a alavanca faz um ponteiro repetir a ordem na casa de máquinas e tocar uma campainha. Abra “Telégrafo” para operar.": [
  "Transmits orders, not propulsion. Moving the lever repeats the order in the engine room and rings a bell. Open Telegraph to operate.",
  "Transmite órdenes, no acciona la propulsión. Mover palanca repite orden en máquinas y toca campana. Abre Telégrafo para operar.",
  "Tarchuireann sé orduithe, ní tiomáint. Athdhéanann bogadh an luamháin an t-ordú i seomra na n-inneall agus buaileann clog. Oscail Teileagraf chun é a oibriú."
 ],
 "Coluna hidráulica sob a roda do leme, que transmite o movimento até a máquina do leme na popa.": [
  "Hydraulic column beneath the wheel transmits movement to the aft steering engine.",
  "Columna hidráulica bajo la rueda transmite movimiento a máquina del timón a popa.",
  "Tarchuireann colún hiodrálach faoin roth gluaiseacht chuig inneall stiúrtha ar deireadh."
 ],
 "Linhas diretas da casa do leme para a gávea, o castelo de proa, a ponte de atracação da popa e a casa de máquinas.": [
  "Direct lines from the wheelhouse to the crow’s nest, forecastle, aft docking bridge and engine room.",
  "Líneas directas de timonera a cofa, castillo, puente de atraque y máquinas.",
  "Línte díreacha ón teach stiúrach chuig nead na préachóige, caisleán tosaigh, droichead feistithe agus seomra na n-inneall."
 ],
 "Cartas do Atlântico Norte, compasso, réguas paralelas e cronômetros. A posição era calculada pelos astros (sextante e cronômetro) e por estima: rumo, velocidade e tempo.": [
  "North Atlantic charts, dividers, parallel rulers and chronometers. Position was determined by celestial navigation (sextant and chronometer) and dead reckoning: heading, speed and time.",
  "Cartas del Atlántico Norte, compás, reglas paralelas y cronómetros. Posición por astros (sextante y cronómetro) y estima: rumbo, velocidad y tiempo.",
  "Cairteacha an Atlantaigh Thuaidh, compás roinnte, rialóirí comhthreomhara agus cronaiméadair. Ríomhadh suíomh le réaltaí (seastán agus cronaiméadar) agus le cúrsa, luas agus am."
 ],
 "A hora de bordo era ajustada todos os dias conforme a longitude; relógios-mestres comandavam os demais.": [
  "Ship time was adjusted daily according to longitude; master clocks controlled the others.",
  "Hora de a bordo ajustada diariamente por longitud; relojes maestros controlaban los demás.",
  "Coigeartaíodh am na loinge gach lá de réir domhanfhaid; rialaigh príomhchloig na cinn eile."
 ],
 "Manipulador com que o operador abre e fecha o circuito do transmissor, formando pontos e traços.": [
  "Key used to open and close the transmitter circuit, forming dots and dashes.",
  "Manipulador para abrir y cerrar el circuito del transmisor, formando puntos y rayas.",
  "Eochair chun ciorcad an tarchuradóra a oscailt agus a dhúnadh, ag cruthú poncanna agus daiseanna."
 ],
 "Detector magnético Marconi e sintonizador múltiplo. O sinal era ouvido como cliques e zumbidos nos fones - não havia alto-falante nem voz.": [
  "Marconi magnetic detector and multiple tuner. Signals were heard as clicks and buzzes in headphones, without loudspeaker or voice.",
  "Detector magnético Marconi y sintonizador múltiple. Señales como clics y zumbidos en auriculares, sin altavoz ni voz.",
  "Brathadóir maighnéadach Marconi agus tiúnóir iolrach. Chualathas comharthaí mar chliceanna agus dordáin i gcluasáin, gan callaire ná guth."
 ],
 "Piano da sala geral da 3ª classe, espaço de música e convívio dos passageiros. Toque ou clique nas teclas para tocar; as notas saem pelo volume de efeitos sonoros. No modo de tocar, um botão faz o piano tocar “Nearer, My God, to Thee” na melodia Bethany (Lowell Mason, 1856, domínio público): relatos de sobreviventes dizem que a banda tocou hinos no fim, mas se foi este, e em qual melodia, é debatido. Modelo e som: reconstrução aproximada.": [
  "Piano in the third-class general room, a music and social space. Tap or click keys; notes use the sound effects volume. In playing mode a button plays Nearer, My God, to Thee to Bethany (Lowell Mason, 1856, public domain). Survivors recalled hymns at the end, but which hymn and melody are debated. Model and sound are approximate.",
  "Piano de la sala común de tercera clase, espacio musical y social. Toca teclas; notas usan volumen de efectos. Un botón toca Nearer, My God, to Thee con Bethany (Lowell Mason, 1856, dominio público). Supervivientes hablaron de himnos al final, pero cuál y qué melodía es debatido. Modelo y sonido aproximados.",
  "Pianó sa seomra coiteann tríú rang, spás ceoil agus comhluadair. Tapáil na heochracha; úsáidtear airde na maisíochtaí fuaime. Seinneann cnaipe Nearer, My God, to Thee le fonn Bethany (Lowell Mason, 1856, fearann poiblí). Luaigh marthanóirí iomainn ag an deireadh, ach tá an t-iomann agus an fonn faoi chaibidil. Samhail agus fuaim neasach."
 ],
 "O operador passava horas com os fones, anotando letra por letra em formulários.": [
  "The operator spent hours wearing headphones, writing messages letter by letter on forms.",
  "El operador pasaba horas con auriculares anotando letra por letra en formularios.",
  "Chaith an t-oibreoir uaireanta le cluasáin, ag scríobh teachtaireachtaí litir ar litir ar fhoirmeacha."
 ],
 "Aparelho de 5 kW com centelhador rotativo, instalado numa “sala silenciosa” ao lado, forrada para abafar o ruído. Alcance garantido de cerca de 400 km de dia, muito maior à noite.": [
  "5 kW rotary spark transmitter in an adjacent soundproofed silent room. Guaranteed range about 400 km by day, much farther at night.",
  "Transmisor de chispa rotativa de 5 kW en sala silenciosa contigua, aislada acústicamente. Alcance garantizado unos 400 km de día, mayor de noche.",
  "Tarchuradóir spréiche rothlaigh 5 kW i seomra ciúin in aice láimhe le hinsliú fuaime. Raon ráthaithe thart ar 400 km sa lá, i bhfad níos mó san oíche."
 ],
 "Cama de latão, sofá, guarda-roupa, lavatório de mármore com água corrente, aquecedor elétrico e painéis decorados em estilos de época. As suítes de luxo do convés B tinham ainda sala de estar, banheiro e passeio privativos.": [
  "Brass bed, sofa, wardrobe, marble washbasin with running water, electric heater and period-style panels. B Deck luxury suites also had private sitting rooms, bathrooms and promenades.",
  "Cama de latón, sofá, armario, lavabo de mármol con agua corriente, calefactor eléctrico y paneles de época. Suites de lujo B tenían sala, baño y paseo privados.",
  "Leaba phrás, tolg, vardrús, báisín marmair le huisce reatha, téitheoir leictreach agus painéil i stíleanna na linne. Bhí seomraí suí, folctha agus promanáidí príobháideacha sna svuíteanna só ar dheic B."
 ],
 "Dois a quatro leitos em beliches de mogno, sofá-cama, lavatório dobrável e paredes esmaltadas de branco. Equivalia à primeira classe de muitos navios menores.": [
  "Two to four mahogany berths, sofa bed, folding washbasin and white-enamelled walls. Comparable to first class on many smaller ships.",
  "Dos a cuatro literas de caoba, sofá cama, lavabo plegable y paredes esmaltadas de blanco. Comparable a primera clase de muchos buques menores.",
  "Dhá go ceithre leaba bhuinc mhaogany, leaba thoilg, báisín fillte agus ballaí cruanaithe bána. Inchomparáide leis an gcéad rang ar go leor long níos lú."
 ],
 "Dois a dez leitos em beliches de ferro, com colchão, cobertor e lavatório - simples, mas com camarotes fechados, quando muitos navios ainda usavam dormitórios abertos. Homens sozinhos ficavam na proa; mulheres e famílias, na popa.": [
  "Two to ten iron berths with mattresses, blankets and washbasin: simple but enclosed cabins when many ships still used open dormitories. Single men forward; women and families aft.",
  "Dos a diez literas de hierro con colchones, mantas y lavabo: sencillas pero cerradas cuando muchos buques usaban dormitorios abiertos. Hombres solos a proa; mujeres y familias a popa.",
  "Dhá go deich leaba bhuinc iarainn le tochtanna, pluideanna agus báisín: simplí ach cábáin iata nuair a bhí suanliosanna oscailte ag go leor long. Fir gan tionlacan chun tosaigh; mná agus teaghlaigh ar deireadh."
 ],
 "Convés D. O maior salão a bordo: mais de 30 m de comprimento, de bordo a bordo, 554 lugares, estilo jacobino pintado de branco. O cenário tem o tamanho do salão, com menos mesas e sem os nichos junto do costado.": [
  "D Deck. Largest saloon aboard: over 30 m long, full width, 554 seats, white-painted Jacobean style. The scene is full size, with fewer tables and without the alcoves along the sides.",
  "Cubierta D. Mayor salón a bordo: más de 30 m de largo, de banda a banda, 554 plazas, estilo jacobino blanco. El escenario tiene el tamaño del salón, con menos mesas y sin los nichos junto al costado.",
  "Deic D. An salún is mó ar bord: os cionn 30 m ar fad, leithead iomlán, 554 suíochán, stíl Sheacaibíteach péinteáilte bán. Tá an radharc ar lánmhéid, le níos lú bord agus gan na cuasa cois na dtaobhanna."
 ],
 "O Titanic em abril de 1912: 269 m, quatro chaminés (a quarta, de ventilação), dois mastros, três hélices.": [
  "Titanic in April 1912: 269 m, four funnels (the fourth for ventilation), two masts, three propellers.",
  "El Titanic en abril de 1912: 269 m, cuatro chimeneas (la cuarta de ventilación), dos mástiles, tres hélices.",
  "An Titanic in Aibreán 1912: 269 m, ceithre shimléar (an ceathrú don aeráil), dhá chrann, trí lián."
 ],
 "Timão, bússolas, telégrafos e sala de cartas. O telégrafo transmitia ordens; quem as executava eram os maquinistas.": [
  "Wheel, compasses, telegraphs and chart room. The telegraph transmitted orders; engineers carried them out.",
  "Rueda, brújulas, telégrafos y sala de cartas. El telégrafo transmitía órdenes; los maquinistas las ejecutaban.",
  "Roth, compáis, teileagraif agus seomra cairte. Tharchuir an teileagraf orduithe; chuir na hinnealtóirí i bhfeidhm iad."
 ],
 "A peça central da 1ª classe: carvalho, ferro forjado, relógio entalhado e cúpula de vidro. A escadaria de ré, entre a 3ª e a 4ª chaminés, repetia o estilo com menos ornamento e um relógio simples.": [
  "The centrepiece of first class: oak, wrought iron, carved clock and glass dome. The aft staircase between funnels 3 and 4 repeated the style with less ornament and a simple clock.",
  "La pieza central de primera clase: roble, hierro forjado, reloj tallado y cúpula de vidrio. La escalera de popa entre chimeneas 3 y 4 repetía el estilo con menos ornamento y reloj sencillo.",
  "Croílár an chéad ranga: dair, iarann saoirsithe, clog snoite agus cruinneachán gloine. Bhí an stíl chéanna ar staighre an deiridh idir simléir 3 agus 4 le níos lú ornáide agus clog simplí."
 ],
 "324 passageiros na viagem inaugural. Camarotes e suítes nos conveses B a E e salões nos conveses A, B e D.": [
  "324 passengers on the maiden voyage. Cabins and suites on B–E Decks and saloons on A, B and D.",
  "324 pasajeros en el viaje inaugural. Camarotes y suites en cubiertas B–E y salones en A, B y D.",
  "324 paisinéir ar an turas tosaigh. Cábáin agus svuíteanna ar dheiceanna B–E agus salúin ar A, B agus D."
 ],
 "284 passageiros. Conforto comparável à primeira classe de navios menores, com salão de jantar, biblioteca, sala de fumar e um elevador.": [
  "284 passengers. Comfort comparable to first class on smaller ships, with dining saloon, library, smoking room and lift.",
  "284 pasajeros. Comodidad comparable a primera clase de buques menores, con comedor, biblioteca, sala de fumadores y ascensor.",
  "284 paisinéir. Compord cosúil leis an gcéad rang ar longa níos lú, le seomra bia, leabharlann, seomra tobac agus ardaitheoir."
 ],
 "Cerca de 709 passageiros, muitos emigrantes da Irlanda, Escandinávia, Europa Central e Oriente Médio. Camarotes fechados, refeições incluídas e salas de convivência - padrão acima do comum na época. Homens sozinhos na proa; mulheres e famílias na popa.": [
  "Around 709 passengers, many emigrants from Ireland, Scandinavia, Central Europe and the Middle East. Enclosed cabins, meals included and social rooms, above the usual standard of the time. Single men forward; women and families aft.",
  "Unos 709 pasajeros, muchos emigrantes de Irlanda, Escandinavia, Europa Central y Oriente Medio. Camarotes cerrados, comidas incluidas y salas comunes, por encima del estándar de la época. Hombres solos a proa; mujeres y familias a popa.",
  "Thart ar 709 paisinéir, mórán eisimircigh as Éirinn, Críoch Lochlann, Lár na hEorpa agus an Meánoirthear. Cábáin iata, béilí san áireamh agus seomraí comhluadair, os cionn ghnáthchaighdeán na linne. Fir aonair chun tosaigh; mná agus teaghlaigh ar deireadh."
 ],
 "Jack Phillips (25 anos) e Harold Bride (22) eram empregados da Marconi, não da White Star. Enviavam telegramas de passageiros e recebiam avisos de navegação. O indicativo do Titanic era MGY.": [
  "Jack Phillips (25) and Harold Bride (22) worked for Marconi, not White Star. They sent passenger telegrams and received navigation warnings. Titanic’s call sign was MGY.",
  "Jack Phillips (25) y Harold Bride (22) trabajaban para Marconi, no White Star. Enviaban telegramas y recibían avisos de navegación. El indicativo del Titanic era MGY.",
  "D'oibrigh Jack Phillips (25) agus Harold Bride (22) do Marconi, ní White Star. Sheol siad teileagraim paisinéirí agus fuair siad rabhaidh loingseoireachta. Ba é MGY comhartha glao an Titanic."
 ],
 "Duas máquinas alternativas de tripla expansão nos hélices laterais e uma turbina de baixa pressão no hélice central, movida pelo vapor que as máquinas já tinham usado.": [
  "Two triple-expansion reciprocating engines drove wing propellers and a low-pressure turbine drove the central propeller, using exhaust steam from those engines.",
  "Dos máquinas alternativas de triple expansión movían las hélices laterales y una turbina de baja presión la central, con vapor de escape de las máquinas.",
  "Thiomáin dhá inneall chómhalartacha leathnaithe thríphlé na liáin taobh agus tuirbín ísealbhrú an lián lárnach, le sceithghal na n-inneall."
 ],
 "Do carvão ao vapor: 29 caldeiras, 159 fornalhas, mais de 600 t de carvão por dia. Os gases sobem pelos condutos até as três primeiras chaminés.": [
  "From coal to steam: 29 boilers, 159 furnaces, over 600 tonnes of coal daily. Gases rise through uptakes to the first three funnels.",
  "Del carbón al vapor: 29 calderas, 159 hogares, más de 600 t diarias de carbón. Gases suben por conductos a las tres primeras chimeneas.",
  "Ó ghual go gal: 29 coire, 159 foirnéis, os cionn 600 tona guail sa lá. Ardaíonn gáis trí dhuchtanna chuig na chéad trí shimléar."
 ],
 "Dezesseis compartimentos, portas estanques comandadas da ponte e 20 botes. O navio flutuava com dois compartimentos quaisquer alagados, ou com os quatro primeiros.": [
  "Sixteen compartments, watertight doors controlled from the bridge and 20 lifeboats. The ship could float with any two compartments flooded, or the first four.",
  "Dieciséis compartimentos, puertas estancas controladas desde el puente y 20 botes. Flotaba con dos compartimentos cualesquiera inundados o los cuatro primeros.",
  "Sé urrann déag, doirse uiscedhíonacha rialaithe ón droichead agus 20 bád tarrthála. D'fhan an long ar snámh le dhá urrann ar bith nó na chéad cheithre cinn faoi uisce."
 ],
 "A rota da viagem inaugural e os instrumentos da ponte.": [
  "The maiden voyage route and bridge instruments.",
  "La ruta del viaje inaugural y los instrumentos del puente.",
  "Bealach an turais tosaigh agus ionstraimí an droichid."
 ],
 "Dez níveis, do convés dos Botes ao fundo duplo. Escolha um para ver a planta.": [
  "Ten levels, from the Boat Deck to the double bottom. Choose one to view its plan.",
  "Diez niveles, de cubierta de botes al doble fondo. Elige uno para ver el plano.",
  "Deich leibhéal, ó dheic na mbád go dtí an bun dúbailte. Roghnaigh ceann chun a phlean a fheiceáil."
 ],
 "Quilha, cavername, anteparas e chapeamento.": [
  "Keel, frames, bulkheads and plating.",
  "Quilla, cuadernas, mamparos y chapas.",
  "Cíle, frámaí, bulc-chinn agus plátáil."
 ],
 "Ao deixar o cais, a sucção dos hélices rompe as amarras do vapor New York, que quase colide com o Titanic. A partida atrasa cerca de uma hora.": [
  "As the ship leaves the quay, propeller suction breaks the steamer New York’s moorings; it nearly collides with Titanic. Departure is delayed about an hour.",
  "Al salir del muelle, la succión de las hélices rompe las amarras del vapor New York, que casi choca con el Titanic. La salida se retrasa una hora.",
  "Ag fágáil an ché, briseann súchán na lián feistiú an ghalbháid New York, a bheag nó a mhór ag imbhualadh leis an Titanic. Cuirtear moill uair an chloig ar imeacht."
 ],
 "O porto é raso demais para o navio; os passageiros embarcam pelos tênderes Nomadic e Traffic.": [
  "The port is too shallow; passengers board from the tenders Nomadic and Traffic.",
  "El puerto es demasiado poco profundo; los pasajeros embarcan en los tenders Nomadic y Traffic.",
  "Tá an calafort ró-éadomhain; téann paisinéirí ar bord ó na báid Nomadic agus Traffic."
 ],
 "Última escala, na Irlanda. Embarcam sobretudo emigrantes de 3ª classe. Às 13h30 o navio segue para o Atlântico com cerca de 2.200 pessoas a bordo.": [
  "Last stop, in Ireland. Mainly third-class emigrants board. At 13:30 the ship heads into the Atlantic with about 2,200 aboard.",
  "Última escala en Irlanda. Embarcan sobre todo emigrantes de tercera clase. A las 13:30 sale al Atlántico con unas 2.200 personas.",
  "An stad deireanach in Éirinn. Téann eisimircigh tríú rang den chuid is mó ar bord. Ag 13:30 téann an long isteach san Atlantach le thart ar 2,200 duine."
 ],
 "Tempo bom, mar calmo, cerca de 21 a 22 nós (39 a 41 km/h). Outros navios começam a avisar por rádio da presença de gelo.": [
  "Fine weather, calm sea, about 21–22 knots (39–41 km/h). Other ships begin sending ice warnings by wireless.",
  "Buen tiempo, mar tranquilo, unos 21–22 nudos (39–41 km/h). Otros buques empiezan a avisar por radio de hielo.",
  "Aimsir bhreá, farraige chiúin, thart ar 21–22 snaidhm (39–41 km/u). Tosaíonn longa eile ag seoladh rabhaidh oighir ar raidió."
 ],
 "Chegam vários avisos - Caronia, Baltic, Amerika, Californian, Mesaba. Nem todos chegam à ponte. O navio mantém a velocidade, prática comum na época com tempo claro.": [
  "Several warnings arrive: Caronia, Baltic, Amerika, Californian and Mesaba. Not all reach the bridge. The ship maintains speed, common practice in clear weather at the time.",
  "Llegan varios avisos: Caronia, Baltic, Amerika, Californian y Mesaba. No todos llegan al puente. Se mantiene la velocidad, práctica habitual con tiempo claro.",
  "Tagann roinnt rabhadh: Caronia, Baltic, Amerika, Californian agus Mesaba. Ní shroicheann gach ceann an droichead. Coinníonn an long a luas, gnáthchleachtas na linne in aimsir ghlan."
 ],
 "Noite sem lua e mar parado. O vigia Frederick Fleet toca o sino três vezes e telefona à ponte: “Iceberg, bem à frente!”. O navio guina, mas raspa o gelo a boreste; o casco se abre ao longo dos primeiros compartimentos.": [
  "Moonless night and calm sea. Frederick Fleet rings three bells and calls the bridge: “Iceberg, right ahead!” The ship turns but grazes the ice on starboard; the hull opens along forward compartments.",
  "Noche sin luna y mar en calma. Frederick Fleet da tres campanadas y llama al puente: «¡Iceberg justo delante!». El buque vira pero roza el hielo a estribor; se abre el casco en compartimentos de proa.",
  "Oíche gan ghealach agus farraige chiúin. Buaileann Frederick Fleet trí huaire agus glaonn ar an droichead: “Cnoc oighir díreach romhainn!” Casann an long ach scríobann sí an t-oighear ar dheisbhord; osclaíonn an chabhail feadh urranna tosaigh."
 ],
 "Phillips transmite CQD e depois SOS. O primeiro bote desce por volta de 00h45. O navio afunda às 02h20. Cerca de 1.500 pessoas morrem; perto de 710 são recolhidas pelo Carpathia a partir das 04h00.": [
  "Phillips transmits CQD and then SOS. First boat lowered around 00:45. Ship sinks at 02:20. About 1,500 die; around 710 are rescued by Carpathia from 04:00.",
  "Phillips transmite CQD y luego SOS. Primer bote hacia 00:45. El buque se hunde a las 02:20. Mueren unas 1.500 personas; unas 710 son rescatadas por Carpathia desde las 04:00.",
  "Tarchuireann Phillips CQD agus ansin SOS. Íslítear an chéad bhád thart ar 00:45. Téann an long faoi ag 02:20. Faigheann thart ar 1,500 bás; tarrthálann Carpathia thart ar 710 ó 04:00."
 ],
 "Destino planejado, nunca alcançado. O Carpathia chega a Nova York com os sobreviventes em 18 de abril.": [
  "Planned destination, never reached. Carpathia arrives in New York with survivors on 18 April.",
  "Destino previsto, nunca alcanzado. Carpathia llega a Nueva York con supervivientes el 18 de abril.",
  "Ceann scríbe beartaithe, nár baineadh amach. Sroicheann Carpathia Nua-Eabhrac le marthanóirí ar 18 Aibreán."
 ],
 "Camarote para 1 a 3 pessoas; suítes com sala e banheiro": [
  "Stateroom for 1–3; suites with sitting room and bathroom",
  "Camarote para 1–3; suites con salón y baño",
  "Cábán do 1–3; svuíteanna le seomra suí agus folctha"
 ],
 "Cabine para 2 a 4 pessoas": [
  "Cabin for 2–4",
  "Cabina para 2–4",
  "Cábán do 2–4"
 ],
 "Cabine para 2 a 10 pessoas": [
  "Cabin for 2–10",
  "Cabina para 2–10",
  "Cábán do 2–10"
 ],
 "Camas de latão ou madeira, com colchão de molas": [
  "Brass or wooden beds with sprung mattresses",
  "Camas de latón o madera con colchón de muelles",
  "Leapacha práis nó adhmaid le tochtanna sprionga"
 ],
 "Beliches de mogno com cortinas": [
  "Mahogany bunks with curtains",
  "Literas de caoba con cortinas",
  "Leapacha buinc mahagaine le cuirtíní"
 ],
 "Beliches de ferro com colchão e cobertor": [
  "Iron bunks with mattress and blanket",
  "Literas de hierro con colchón y manta",
  "Leapacha buinc iarainn le tocht agus pluid"
 ],
 "Sofá, mesa, guarda-roupa, penteadeira, aquecedor elétrico": [
  "Sofa, table, wardrobe, dressing table, electric heater",
  "Sofá, mesa, armario, tocador, calefactor eléctrico",
  "Tolg, bord, vardrús, bord maisiúcháin, téitheoir leictreach"
 ],
 "Sofá-cama, lavatório dobrável, espelho": [
  "Sofa bed, folding washbasin, mirror",
  "Sofá cama, lavabo plegable, espejo",
  "Leaba thoilg, báisín fillte, scáthán"
 ],
 "Lavatório, ganchos e banco": [
  "Washbasin, hooks and bench",
  "Lavabo, ganchos y banco",
  "Báisín, crúcaí agus binse"
 ],
 "Privativos nas suítes; nos demais, banheiros no corredor com camareiro": [
  "Private in suites; otherwise corridor bathrooms with steward",
  "Privados en suites; los demás en pasillo con camarero",
  "Príobháideach i svuíteanna; eile sa dorchla le maor"
 ],
 "Coletivos, no corredor": [
  "Shared, in the corridor",
  "Compartidos, en pasillo",
  "Comhroinnte sa dorchla"
 ],
 "Coletivos; apenas duas banheiras para toda a classe": [
  "Shared; only two baths for the whole class",
  "Compartidos; solo dos bañeras para toda la clase",
  "Comhroinnte; dhá fholcadán don rang iomlán"
 ],
 "Salão de 554 lugares, cardápio de até dez pratos; restaurante à la carte pago à parte": [
  "554-seat saloon, up to ten courses; à la carte restaurant paid separately",
  "Comedor de 554 plazas, hasta diez platos; restaurante a la carta aparte",
  "Salún 554 suíochán, suas le deich gcúrsa; bialann à la carte ar leith"
 ],
 "Salão de 394 lugares, três refeições servidas": [
  "394-seat saloon, three meals served",
  "Comedor de 394 plazas, tres comidas",
  "Salún 394 suíochán, trí bhéile"
 ],
 "Salão de 473 lugares em turnos; comida simples e farta, incluída na passagem": [
  "473-seat saloon in sittings; simple plentiful food included",
  "Comedor de 473 plazas por turnos; comida sencilla y abundante incluida",
  "Salún 473 suíochán i sealanna; bia simplí flúirseach san áireamh"
 ],
 "Estilos históricos variados, painéis entalhados, tapetes": [
  "Varied historical styles, carved panels, carpets",
  "Estilos históricos variados, paneles tallados, alfombras",
  "Stíleanna stairiúla éagsúla, painéil snoite, cairpéid"
 ],
 "Carvalho e sicômoro, linóleo, tecidos estampados": [
  "Oak and sycamore, linoleum, printed fabrics",
  "Roble y sicómoro, linóleo, telas estampadas",
  "Dair agus seiceamar, linóleum, fabraicí clóite"
 ],
 "Pinho esmaltado de branco, pisos lisos": [
  "White-enamelled pine, smooth floors",
  "Pino esmaltado blanco, suelos lisos",
  "Péine cruanaithe bán, urláir mhíne"
 ],
 "Lounge, sala de leitura, salão de fumar, cafés, ginásio, piscina, banhos turcos, squash": [
  "Lounge, reading room, smoking room, cafés, gym, pool, Turkish baths, squash",
  "Salón, lectura, fumadores, cafés, gimnasio, piscina, baños turcos, squash",
  "Seomraí suí, léitheoireachta, tobac, caiféanna, giomnáisiam, linn, folcadáin Thurcacha, scuais"
 ],
 "Biblioteca, sala de fumar, passeio próprio": [
  "Library, smoking room, own promenade",
  "Biblioteca, fumadores, paseo propio",
  "Leabharlann, seomra tobac, promanáid dá gcuid féin"
 ],
 "Sala geral com piano, sala de fumar, espaços abertos na proa e na popa": [
  "General room with piano, smoking room, open spaces forward and aft",
  "Sala común con piano, fumadores, espacios abiertos a proa y popa",
  "Seomra coiteann le pianó, seomra tobac, spásanna oscailte chun tosaigh agus ar deireadh"
 ],
 "A partir de £30; suítes até £870": [
  "From £30; suites up to £870",
  "Desde £30; suites hasta £870",
  "Ó £30; svuíteanna suas le £870"
 ],
 "Cerca de £12 a £13": [
  "About £12–£13",
  "Unas £12–£13",
  "Thart ar £12–£13"
 ],
 "Cerca de £7 a £8": [
  "About £7–£8",
  "Unas £7–£8",
  "Thart ar £7–£8"
 ],
 "fonte: Wikimedia Commons": [
  "source: Wikimedia Commons",
  "fuente: Wikimedia Commons",
  "foinse: Wikimedia Commons"
 ],
 "Fotografias de época no Wikimedia Commons ↗": [
  "Period photographs on Wikimedia Commons ↗",
  "Fotografías de época en Wikimedia Commons ↗",
  "Grianghraif na linne ar Wikimedia Commons ↗"
 ],
 "(abre fora do museu)": [
  "(opens outside the museum)",
  "(abre fuera del museo)",
  "(osclaítear lasmuigh den mhúsaem)"
 ],
 "← → leme · ↑ ↓ telégrafo · H apito (fora dos passeios a pé).": [
  "← → rudder · ↑ ↓ telegraph · H whistle (outside walking mode).",
  "← → timón · ↑ ↓ telégrafo · H silbato (fuera del modo a pie).",
  "← → stiúir · ↑ ↓ teileagraf · H feadóg (lasmuigh den mhód siúil)."
 ],
 "Não confundir:": [
  "Do not confuse:",
  "No confundir:",
  "Ná cuir trí chéile:"
 ],
 "Esgotar": [
  "Drain",
  "Vaciar",
  "Taosc"
 ],
 "calado proa (m)": [
  "bow draught (m)",
  "calado proa (m)",
  "dréacht bogha (m)"
 ],
 "calado popa (m)": [
  "stern draught (m)",
  "calado popa (m)",
  "dréacht deiridh (m)"
 ],
 "alagados": [
  "flooded",
  "inundados",
  "faoi uisce"
 ],
 "Simplificação:": [
  "Simplification:",
  "Simplificación:",
  "Simpliú:"
 ],
 "mapa esquemático · tracejado: trecho não percorrido": [
  "schematic map · dashed: untravelled section",
  "mapa esquemático · discontinuo: tramo no recorrido",
  "léarscáil scéimreach · briste: cuid nár taistealaíodh"
 ],
 "Visitar cada ambiente sozinho, em primeira pessoa:": [
  "Visit each room separately in first person:",
  "Visitar cada espacio por separado en primera persona:",
  "Tabhair cuairt ar gach seomra ar leith sa chéad phearsa:"
 ],
 "■ 1ª classe": [
  "■ First class",
  "■ 1.ª clase",
  "■ An chéad rang"
 ],
 "■ 2ª classe": [
  "■ Second class",
  "■ 2.ª clase",
  "■ An dara rang"
 ],
 "■ 3ª classe": [
  "■ Third class",
  "■ 3.ª clase",
  "■ An tríú rang"
 ],
 "■ tripulação/serviço": [
  "■ crew/service",
  "■ tripulación/servicio",
  "■ foireann/seirbhís"
 ],
 "Exibir iceberg": [
  "Show iceberg",
  "Mostrar iceberg",
  "Taispeáin an cnoc oighir"
 ],
 "Ocultar iceberg": [
  "Hide iceberg",
  "Ocultar iceberg",
  "Folaigh an cnoc oighir"
 ],
 "Binóculos e visibilidade": [
  "Binoculars and visibility",
  "Prismáticos y visibilidad",
  "Déshúiligh agus infheictheacht"
 ],
 ", licença": [
  ", licence",
  ", licencia",
  ", ceadúnas"
 ],
 "(inquéritos de 1912) ·": [
  "(1912 inquiries) ·",
  "(investigaciones de 1912) ·",
  "(fiosrúcháin 1912) ·"
 ],
 "(descrição técnica de época) ·": [
  "(period technical description) ·",
  "(descripción técnica de época) ·",
  "(cur síos teicniúil na linne) ·"
 ],
 "· revista The Shipbuilder, número especial de 1911.": [
  "· The Shipbuilder magazine, 1911 special issue.",
  "· revista The Shipbuilder, número especial de 1911.",
  "· iris The Shipbuilder, eagrán speisialta 1911."
 ],
 "Bilhete de 1912 com um passageiro histórico ou o seu nome": [
  "1912 ticket with a historical passenger or your name",
  "Billete de 1912 con un pasajero histórico o tu nombre",
  "Ticéad 1912 le paisinéir stairiúil nó d'ainm"
 ],
 "arraste: girar · pinça/roda: zoom · toque numa peça": [
  "drag: rotate · pinch/wheel: zoom · tap an object",
  "arrastra: gira · pellizco/rueda: zoom · toca una pieza",
  "tarraing: rothlaigh · pinseáil/roth: zúmáil · tapáil réad"
 ],
 "Criar ingresso · White Star Line": [
  "Create ticket · White Star Line",
  "Crear billete · White Star Line",
  "Cruthaigh ticéad · White Star Line"
 ],
 "Fechar o gerador": [
  "Close generator",
  "Cerrar generador",
  "Dún an gineadóir"
 ],
 "Gerador de ingressos do RMS Titanic": [
  "RMS Titanic ticket generator",
  "Generador de billetes del RMS Titanic",
  "Gineadóir ticéad RMS Titanic"
 ],
 "CARREGANDO PLANOS…": [
  "LOADING PLANS…",
  "CARGANDO PLANOS…",
  "PLEANANNA Á LUCHTÚ…"
 ],
 "Gávea do mastro de proa": [
  "Foremast crow’s nest",
  "Cofa del mástil de proa",
  "Nead na préachóige ar an gcrann tosaigh"
 ],
 "Arraste para olhar · setas para andar": [
  "Drag to look · arrows to walk",
  "Arrastra para mirar · flechas para caminar",
  "Tarraing chun féachaint · saigheada chun siúl"
 ],
 "Toque: timão, telégrafo, alavanca do apito ou uma porta": [
  "Tap: wheel, telegraph, whistle lever or door",
  "Toca: rueda, telégrafo, palanca del silbato o puerta",
  "Tapáil: roth, teileagraf, luamhán feadóige nó doras"
 ],
 "Arraste para olhar · setas para andar · escadas e portas funcionam caminhando": [
  "Drag to look · arrows to walk · use stairs and doors by walking",
  "Arrastra para mirar · flechas para caminar · escaleras y puertas se usan caminando",
  "Tarraing chun féachaint · saigheada chun siúl · úsáid staighrí agus doirse ag siúl"
 ],
 "Marcas azuis: acessos do museu entre conveses": [
  "Blue markers: museum access between decks",
  "Marcas azules: accesos del museo entre cubiertas",
  "Marcanna gorma: rochtain mhúsaeim idir deiceanna"
 ],
 "Fotografia de 1912.": [
  "1912 photograph.",
  "Fotografía de 1912.",
  "Grianghraf 1912."
 ],
 "O Titanic deixa Southampton em 10 de abril de 1912.": [
  "Titanic leaves Southampton on 10 April 1912.",
  "El Titanic sale de Southampton el 10 de abril de 1912.",
  "Fágann an Titanic Southampton ar 10 Aibreán 1912."
 ],
 "domínio público": [
  "public domain",
  "dominio público",
  "fearann poiblí"
 ],
 "boreste": [
  "starboard",
  "estribor",
  "deisbhord"
 ],
 "bombordo": [
  "port",
  "babor",
  "clébhord"
 ],
 "Ordem confirmada": [
  "Order confirmed",
  "Orden confirmada",
  "Ordú deimhnithe"
 ],
 "Casa de máquinas: campainha - ordem recebida. O maquinista responde…": [
  "Engine room: bell - order received. Engineer responds…",
  "Sala de máquinas: campana, orden recibida. El maquinista responde…",
  "Seomra na n-inneall: clog, ordú faighte. Freagraíonn an t-innealtóir…"
 ],
 "enviada. Aguardando a casa de máquinas…": [
  "sent. Waiting for the engine room…",
  "enviada. Esperando a máquinas…",
  "seolta. Ag fanacht le seomra na n-inneall…"
 ],
 "Os maquinistas ajustam as válvulas.": [
  "The engineers adjust the valves.",
  "Los maquinistas ajustan las válvulas.",
  "Coigeartaíonn na hinnealtóirí na comhlaí."
 ],
 "Turbina em carga.": [
  "Turbine under load.",
  "Turbina en carga.",
  "Tuirbín faoi ualach."
 ],
 "Turbina isolada: vapor direto aos condensadores.": [
  "Turbine isolated: steam goes straight to condensers.",
  "Turbina aislada: vapor directo a condensadores.",
  "Tuirbín scoite: gal díreach chuig na comhdhlúthadáin."
 ],
 "Máquinas invertidas; turbina parada.": [
  "Engines reversed; turbine stopped.",
  "Máquinas invertidas; turbina parada.",
  "Innill droim ar ais; tuirbín stoptha."
 ],
 "RMS Titanic - Gerador de Ingressos": [
  "RMS Titanic - Ticket Generator",
  "RMS Titanic - Generador de billetes",
  "RMS Titanic - Gineadóir ticéad"
 ],
 "RMS Titanic · Ingressos White Star Line": [
  "RMS Titanic · White Star Line tickets",
  "RMS Titanic · Billetes White Star Line",
  "RMS Titanic · Ticéid White Star Line"
 ],
 "Escolha um passageiro histórico ou digite um nome livre e baixe o ingresso de 1912 em PNG com bordas recortadas e transparência real.": [
  "Choose a historical passenger or enter your own name and download a 1912 ticket as a PNG with cut-out edges and true transparency.",
  "Elige un pasajero histórico o escribe un nombre libre y descarga el billete de 1912 en PNG con bordes recortados y transparencia real.",
  "Roghnaigh paisinéir stairiúil nó cuir isteach d'ainm féin agus íoslódáil ticéad 1912 mar PNG le himill ghearrtha agus fíor-thrédhearcacht."
 ],
 "Personalizar": [
  "Customise",
  "Personalizar",
  "Saincheap"
 ],
 "Tipo de nome": [
  "Name type",
  "Tipo de nombre",
  "Cineál ainm"
 ],
 "Passageiro histórico": [
  "Historical passenger",
  "Pasajero histórico",
  "Paisinéir stairiúil"
 ],
 "Nome livre": [
  "Custom name",
  "Nombre libre",
  "Ainm saincheaptha"
 ],
 "Sortear": [
  "Random selection",
  "Sortear",
  "Roghnaigh go randamach"
 ],
 "Tanto faz": [
  "Anyone",
  "Cualquiera",
  "Duine ar bith"
 ],
 "Mulher": [
  "Woman",
  "Mujer",
  "Bean"
 ],
 "Homem": [
  "Man",
  "Hombre",
  "Fear"
 ],
 "Criança": [
  "Child",
  "Niño/a",
  "Páiste"
 ],
 "“Criança”: passageiros com menos de 18 anos.": [
  "“Child”: passengers under 18.",
  "«Niño/a»: pasajeros menores de 18 años.",
  "“Páiste”: paisinéirí faoi 18 mbliana."
 ],
 "Sortear outro passageiro": [
  "Draw another passenger",
  "Sortear otro pasajero",
  "Roghnaigh paisinéir eile"
 ],
 "Escolher passageiro": [
  "Choose passenger",
  "Elegir pasajero",
  "Roghnaigh paisinéir"
 ],
 "Buscar pelo nome": [
  "Search by name",
  "Buscar por nombre",
  "Cuardaigh de réir ainm"
 ],
 "Ex.: Allison, Astor, Andrews…": [
  "E.g. Allison, Astor, Andrews…",
  "Ej.: Allison, Astor, Andrews…",
  "M.sh. Allison, Astor, Andrews…"
 ],
 "Tratamento": [
  "Title",
  "Tratamiento",
  "Teideal"
 ],
 "Homem (Mr)": [
  "Man (Mr)",
  "Hombre (Mr)",
  "Fear (Mr)"
 ],
 "Mulher casada (Mrs)": [
  "Married woman (Mrs)",
  "Mujer casada (Mrs)",
  "Bean phósta (Mrs)"
 ],
 "Mulher solteira (Miss)": [
  "Unmarried woman (Miss)",
  "Mujer soltera (Miss)",
  "Bean neamhphósta (Miss)"
 ],
 "Menino (Master)": [
  "Boy (Master)",
  "Niño (Master)",
  "Buachaill (Master)"
 ],
 "Enter your name": [
  "Enter your name",
  "Escribe tu nombre",
  "Cuir isteach d'ainm"
 ],
 "e.g. John Smith": [
  "e.g. John Smith",
  "p. ej. John Smith",
  "m.sh. John Smith"
 ],
 "Nome livre: não é associado a nenhum passageiro histórico.": [
  "Custom name: not linked to a historical passenger.",
  "Nombre libre: no está asociado a ningún pasajero histórico.",
  "Ainm saincheaptha: níl sé nasctha le paisinéir stairiúil."
 ],
 "Classe": [
  "Class",
  "Clase",
  "Rang"
 ],
 "Embarque": [
  "Port of embarkation",
  "Embarque",
  "Calafort bordála"
 ],
 "Dia (abril)": [
  "Day (April)",
  "Día (abril)",
  "Lá (Aibreán)"
 ],
 "Pré-visualização": [
  "Preview",
  "Vista previa",
  "Réamhamharc"
 ],
 "Ingresso do RMS Titanic": [
  "RMS Titanic ticket",
  "Billete del RMS Titanic",
  "Ticéad RMS Titanic"
 ],
 "Baixar PNG": [
  "Download PNG",
  "Descargar PNG",
  "Íoslódáil PNG"
 ],
 "PNG 3000 × 1500 px · fundo e furos da borda transparentes (o xadrez acima é só a visualização).": [
  "PNG 3000 × 1500 px · transparent background and edge holes (the checkerboard above is only a preview).",
  "PNG 3000 × 1500 px · fondo y perforaciones transparentes (el damero es solo una vista previa).",
  "PNG 3000 × 1500 px · cúlra agus poill imeall trédhearcach (níl sa phatrún cearnógach ach réamhamharc)."
 ],
 "Informações históricas": [
  "Historical information",
  "Información histórica",
  "Eolas stairiúil"
 ],
 "Ingresso com nome livre: nenhum passageiro histórico está associado a este nome. Volte para “Passageiro histórico” para ver informações reais.": [
  "Custom-name ticket: no historical passenger is associated with this name. Return to “Historical passenger” to see real records.",
  "Billete con nombre libre: ningún pasajero histórico está asociado a este nombre. Vuelve a «Pasajero histórico» para consultar datos reales.",
  "Ticéad le hainm saincheaptha: níl paisinéir stairiúil nasctha leis an ainm seo. Fill ar “Paisinéir stairiúil” chun fíorthuairiscí a fheiceáil."
 ],
 "Sobreviveu ao naufrágio": [
  "Survived the sinking",
  "Sobrevivió al naufragio",
  "Mhair an dul faoi"
 ],
 "Faleceu no naufrágio": [
  "Died in the sinking",
  "Falleció en el naufragio",
  "Fuair bás sa longbhriseadh"
 ],
 "Registro na lista": [
  "List entry",
  "Registro en la lista",
  "Iontráil ar an liosta"
 ],
 "Idade": [
  "Age",
  "Edad",
  "Aois"
 ],
 "Tripulação (a lista não atribui classe de passageiro)": [
  "Crew (the list does not assign a passenger class)",
  "Tripulación (la lista no asigna clase de pasajero)",
  "Foireann (ní shanntar rang paisinéara sa liosta)"
 ],
 "Departamento": [
  "Department",
  "Departamento",
  "Roinn"
 ],
 "Observação na lista": [
  "Note in the list",
  "Observación en la lista",
  "Nóta sa liosta"
 ],
 "Apelido na lista": [
  "Nickname in the list",
  "Apodo en la lista",
  "Leasainm sa liosta"
 ],
 "Destino no naufrágio": [
  "Fate in the sinking",
  "Destino en el naufragio",
  "Cinniúint sa longbhriseadh"
 ],
 "Nome, classe, idade, descrição e destino vêm da lista anexada. Embarque, dia e número do bilhete são apenas parte do ingresso e não são dados históricos deste passageiro.": [
  "Name, class, age, description and fate come from the supplied list. Port, day and ticket number are only part of the ticket design, not historical data for this passenger.",
  "Nombre, clase, edad, descripción y destino proceden de la lista adjunta. Puerto, día y número de billete son parte del diseño y no datos históricos de este pasajero.",
  "Tagann ainm, rang, aois, cur síos agus cinniúint ón liosta a soláthraíodh. Níl sa chalafort, lá ná uimhir ticéid ach cuid de dhearadh an ticéid, ní sonraí stairiúla an phaisinéara seo."
 ],
 "Definida automaticamente pela lista de passageiros.": [
  "Automatically set by the passenger list.",
  "Definida automáticamente por la lista de pasajeros.",
  "Socraithe go huathoibríoch de réir liosta na bpaisinéirí."
 ],
 "Tripulação não tem classe na lista - escolha o modelo do ingresso.": [
  "Crew have no class in the list; choose a ticket design.",
  "La tripulación no tiene clase en la lista; elige el modelo del billete.",
  "Níl rang ag an bhfoireann sa liosta; roghnaigh dearadh ticéid."
 ],
 "Tripulação": [
  "Crew",
  "Tripulación",
  "Foireann"
 ],
 "Nenhum passageiro encontrado na lista.": [
  "No passenger found in the list.",
  "No se encontró ningún pasajero en la lista.",
  "Níor aimsíodh paisinéir ar an liosta."
 ],
 "Sobreviveu": [
  "Survived",
  "Sobrevivió",
  "Mhair"
 ],
 "Faleceu": [
  "Died",
  "Falleció",
  "Fuair bás"
 ],
 "Departamento de serviços, comissários e telégrafo": [
  "Service, purser and wireless department",
  "Departamento de servicios, sobrecargos y telegrafía",
  "Roinn seirbhísí, pursára agus teileagrafaíochta"
 ],
 "Departamento de engenharia e máquinas": [
  "Engineering and engine department",
  "Departamento de ingeniería y máquinas",
  "Roinn innealtóireachta agus inneall"
 ],
 "Comando e oficiais de convés": [
  "Command and deck officers",
  "Mando y oficiales de cubierta",
  "Ceannas agus oifigigh deice"
 ],
 "Banda do titanic": [
  "Titanic’s band",
  "Banda del Titanic",
  "Banna ceoil an Titanic"
 ],
 "Música tocando": [
  "Music playing",
  "Música en reproducción",
  "Ceol á sheinm"
 ],
 "Música tocando: abrir controles": [
  "Music playing: open controls",
  "Música en reproducción: abrir controles",
  "Ceol á sheinm: oscail na rialtáin"
 ],
 "Música em reprodução": [
  "Music playing",
  "Música en reproducción",
  "Ceol á sheinm"
 ],
 "Música anterior": [
  "Previous track",
  "Canción anterior",
  "An t-amhrán roimhe seo"
 ],
 "Próxima música": [
  "Next track",
  "Canción siguiente",
  "An chéad amhrán eile"
 ],
 "Progresso da música": [
  "Track progress",
  "Progreso de la canción",
  "Dul chun cinn an amhráin"
 ],
 "Pausar ou continuar": [
  "Pause or resume",
  "Pausar o continuar",
  "Cuir ar sos nó lean ar aghaidh"
 ],
 "Parar a música": [
  "Stop music",
  "Detener música",
  "Stop an ceol"
 ],
 "Voltar ao instrumento": [
  "Return to instrument",
  "Volver al instrumento",
  "Fill ar an uirlis"
 ],
 "Escolher música": [
  "Choose music",
  "Elegir música",
  "Roghnaigh ceol"
 ],
 "Tocar": [
  "Play",
  "Tocar",
  "Seinn"
 ],
 "Piano": [
  "Piano",
  "Piano",
  "Pianó"
 ],
 "Violino": [
  "Violin",
  "Violín",
  "Veidhlín"
 ],
 "Violoncelo": [
  "Cello",
  "Violonchelo",
  "Dordveidhil"
 ],
 "Conjunto de cordas": [
  "String ensemble",
  "Conjunto de cuerdas",
  "Ceolfhoireann téad"
 ],
 "Conjunto de cordas · dois violinos e violoncelo": [
  "String ensemble · two violins and cello",
  "Conjunto de cuerdas · dos violines y violonchelo",
  "Ceolfhoireann téad · dhá veidhlín agus dordveidhil"
 ],
 "pausado": [
  "paused",
  "en pausa",
  "ar sos"
 ],
 "carregando": [
  "loading",
  "cargando",
  "á luchtú"
 ],
 "Manual": [
  "Manual",
  "Manual",
  "Lámhleabhar"
 ],
 "Socialite / Herdeira": [
  "Socialite / Heiress",
  "Socialité / Heredera",
  "Duine den tsochaí ard / Ban-oidhre"
 ],
 "Banqueiro e Empresário canadense": [
  "Canadian banker and businessman",
  "Banquero y empresario canadiense",
  "Baincéir agus fear gnó Ceanadach"
 ],
 "Esposa do banqueiro Hudson Allison": [
  "Wife of banker Hudson Allison",
  "Esposa del banquero Hudson Allison",
  "Bean chéile an bhaincéara Hudson Allison"
 ],
 "Criança / Filha do casal Allison": [
  "Child / Daughter of the Allisons",
  "Niña / Hija del matrimonio Allison",
  "Páiste / Iníon an lánúin Allison"
 ],
 "Bebê / Filho do casal Allison": [
  "Baby / Son of the Allisons",
  "Bebé / Hijo del matrimonio Allison",
  "Naíonán / Mac an lánúin Allison"
 ],
 "Arquiteto Naval e Projetista-chefe do Titanic": [
  "Naval architect and Titanic’s chief designer",
  "Arquitecto naval y diseñador jefe del Titanic",
  "Ailtire cabhlaigh agus príomhdhearthóir an Titanic"
 ],
 "Socialite / Esposa de editor": [
  "Socialite / Editor’s wife",
  "Socialité / Esposa de editor",
  "Duine den tsochaí ard / Bean chéile eagarthóra"
 ],
 "Fazendeiro e Empresário uruguaio": [
  "Uruguayan farmer and businessman",
  "Ganadero y empresario uruguayo",
  "Feirmeoir agus fear gnó Uraguaíoch"
 ],
 "Magnata imobiliário, inventor e militar": [
  "Real-estate magnate, inventor and military officer",
  "Magnate inmobiliario, inventor y militar",
  "Maor réadmhaoine, aireagóir agus oifigeach míleata"
 ],
 "Socialite / Esposa de J.J. Astor": [
  "Socialite / Wife of J.J. Astor",
  "Socialité / Esposa de J. J. Astor",
  "Duine den tsochaí ard / Bean chéile J.J. Astor"
 ],
 "Cantora de cabaré francesa": [
  "French cabaret singer",
  "Cantante de cabaré francesa",
  "Amhránaí cabaret Francach"
 ],
 "Empregada doméstica da família Cavendish": [
  "Domestic servant of the Cavendish family",
  "Empleada doméstica de la familia Cavendish",
  "Seirbhíseach tí de chuid mhuintir Cavendish"
 ],
 "Juiz de Paz e Proprietário de terras": [
  "Justice of the peace and landowner",
  "Juez de paz y terrateniente",
  "Giúistís síochána agus úinéir talún"
 ],
 "Empresário do ramo de móveis em Nova York": [
  "New York furniture businessman",
  "Empresario de muebles en Nueva York",
  "Fear gnó troscáin i Nua-Eabhrac"
 ],
 "Viúva de banqueiro canadense": [
  "Widow of a Canadian banker",
  "Viuda de banquero canadiense",
  "Baintreach baincéara Cheanadaigh"
 ],
 "Atleta de hóquei e filho de Helena Baxter": [
  "Hockey player and son of Helena Baxter",
  "Jugador de hockey e hijo de Helena Baxter",
  "Imreoir haca agus mac Helena Baxter"
 ],
 "Advogado canadense": [
  "Canadian lawyer",
  "Abogado canadiense",
  "Dlíodóir Ceanadach"
 ],
 "Empresário do ramo imobiliário": [
  "Real-estate businessman",
  "Empresario inmobiliario",
  "Fear gnó réadmhaoine"
 ],
 "Socialite": [
  "Socialite",
  "Socialité",
  "Duine den tsochaí ard"
 ],
 "Tenista olímpico e Banqueiro": [
  "Olympic tennis player and banker",
  "Tenista olímpico y banquero",
  "Imreoir leadóige Oilimpeach agus baincéir"
 ],
 "Criada pessoal / Dama de companhia da Sra. Astor": [
  "Personal maid / Mrs Astor’s companion",
  "Criada personal / Dama de compañía de la Sra. Astor",
  "Seirbhíseach pearsanta / Compánach Mrs Astor"
 ],
 "Empregada doméstica da família Straus": [
  "Domestic servant of the Straus family",
  "Empleada doméstica de la familia Straus",
  "Seirbhíseach tí de chuid mhuintir Straus"
 ],
 "Comerciante de diamantes belga": [
  "Belgian diamond merchant",
  "Comerciante de diamantes belga",
  "Ceannaí diamant Beilgeach"
 ],
 "Empresário / Herdeiro": [
  "Businessman / Heir",
  "Empresario / Heredero",
  "Fear gnó / Oidhre"
 ],
 "Corretor da Bolsa de Valores": [
  "Stockbroker",
  "Corredor de bolsa",
  "Bróicéir stoic"
 ],
 "Fabricante de joias": [
  "Jewellery manufacturer",
  "Fabricante de joyas",
  "Monaróir seodra"
 ],
 "Empresário e Piloto de corridas": [
  "Businessman and racing driver",
  "Empresario y piloto de carreras",
  "Fear gnó agus tiománaí rásaíochta"
 ],
 "Governanta da família Ryerson": [
  "Housekeeper of the Ryerson family",
  "Ama de llaves de la familia Ryerson",
  "Bean tí de chuid mhuintir Ryerson"
 ],
 "Sufragista e Advogada britânica": [
  "British suffragist and lawyer",
  "Sufragista y abogada británica",
  "Sufraigíoch agus dlíodóir Briotanach"
 ],
 "Apostador profissional": [
  "Professional gambler",
  "Jugador profesional",
  "Cearrbhach gairmiúil"
 ],
 "Empresário do ramo de equipamentos ferroviários": [
  "Railway equipment businessman",
  "Empresario de material ferroviario",
  "Fear gnó trealaimh iarnróid"
 ],
 "Executivo de loja de departamentos": [
  "Department store executive",
  "Ejecutivo de grandes almacenes",
  "Feidhmeannach siopa ilrannach"
 ],
 "Médico": [
  "Doctor",
  "Médico",
  "Dochtúir"
 ],
 "Filantropa, ativista e socialite": [
  "Philanthropist, activist and socialite",
  "Filántropa, activista y socialité",
  "Daonchara, gníomhaí agus duine den tsochaí ard"
 ],
 "Filantropa e Socialite": [
  "Philanthropist and socialite",
  "Filántropa y socialité",
  "Daonchara agus duine den tsochaí ard"
 ],
 "Empresário do ramo petrolífero": [
  "Oil industry businessman",
  "Empresario petrolero",
  "Fear gnó ola"
 ],
 "Escritora, decoradora e geógrafa": [
  "Writer, decorator and geographer",
  "Escritora, decoradora y geógrafa",
  "Scríbhneoir, maisitheoir agus tíreolaí"
 ],
 "Explorador, caçador e banqueiro": [
  "Explorer, hunter and banker",
  "Explorador, cazador y banquero",
  "Taiscéalaí, sealgair agus baincéir"
 ],
 "Herdeira milionária": [
  "Millionaire heiress",
  "Heredera millonaria",
  "Ban-oidhre mhilliúnaí"
 ],
 "Engenheiro mecânico": [
  "Mechanical engineer",
  "Ingeniero mecánico",
  "Innealtóir meicniúil"
 ],
 "Comerciante uruguaio": [
  "Uruguayan merchant",
  "Comerciante uruguayo",
  "Ceannaí Uraguaíoch"
 ],
 "Estudante / Sobrinho de Francisco Carrau": [
  "Student / Nephew of Francisco Carrau",
  "Estudiante / Sobrino de Francisco Carrau",
  "Mac léinn / Nia Francisco Carrau"
 ],
 "Empresário do ramo de carvão e mineração": [
  "Coal and mining businessman",
  "Empresario del carbón y la minería",
  "Fear gnó guail agus mianadóireachta"
 ],
 "Estudante / Filha do casal Carter": [
  "Student / Daughter of the Carters",
  "Estudiante / Hija del matrimonio Carter",
  "Mac léinn / Iníon an lánúin Carter"
 ],
 "Estudante / Filho do casal Carter": [
  "Student / Son of the Carters",
  "Estudiante / Hijo del matrimonio Carter",
  "Mac léinn / Mac an lánúin Carter"
 ],
 "Diretor-gerente da Vacuum Oil Company": [
  "Managing director of Vacuum Oil Company",
  "Director gerente de Vacuum Oil Company",
  "Stiúrthóir bainistíochta Vacuum Oil Company"
 ],
 "Nobre inglês e Empresário": [
  "English nobleman and businessman",
  "Noble inglés y empresario",
  "Uasal Sasanach agus fear gnó"
 ],
 "Banqueiro e Fazendeiro": [
  "Banker and farmer",
  "Banquero y ganadero",
  "Baincéir agus feirmeoir"
 ],
 "Esposa do banqueiro H. Chaffee": [
  "Wife of banker H. Chaffee",
  "Esposa del banquero H. Chaffee",
  "Bean chéile an bhaincéara H. Chaffee"
 ],
 "Engenheiro": [
  "Engineer",
  "Ingeniero",
  "Innealtóir"
 ],
 "Prima da Condessa de Rothes": [
  "Cousin of the Countess of Rothes",
  "Prima de la condesa de Rothes",
  "Col ceathrar Chuntaois Rothes"
 ],
 "Escultor francês": [
  "French sculptor",
  "Escultor francés",
  "Dealbhóir Francach"
 ],
 "Desenhista-chefe dos estaleiros Harland & Wolff": [
  "Chief draughtsman at Harland & Wolff",
  "Delineante jefe de Harland & Wolff",
  "Príomh-dhréachtóir Harland & Wolff"
 ],
 "Herdeiro de magnata do cobre": [
  "Heir to a copper magnate",
  "Heredero de magnate del cobre",
  "Oidhre mhaor copair"
 ],
 "Empresário do ramo de calçados": [
  "Footwear businessman",
  "Empresario del calzado",
  "Fear gnó coisbhirt"
 ],
 "Engenheiro civil irlandês": [
  "Irish civil engineer",
  "Ingeniero civil irlandés",
  "Innealtóir sibhialta Éireannach"
 ],
 "Viúva de empresário": [
  "Businessman’s widow",
  "Viuda de empresario",
  "Baintreach fir gnó"
 ],
 "Filha de Sara Compton": [
  "Daughter of Sara Compton",
  "Hija de Sara Compton",
  "Iníon Sara Compton"
 ],
 "Empresário": [
  "Businessman",
  "Empresario",
  "Fear gnó"
 ],
 "Esposa de magistrado": [
  "Magistrate’s wife",
  "Esposa de magistrado",
  "Bean chéile giúistís"
 ],
 "Capitão de navios e Empresário": [
  "Ship captain and businessman",
  "Capitán de barco y empresario",
  "Captaen loinge agus fear gnó"
 ],
 "Filha de Edward Crosby": [
  "Daughter of Edward Crosby",
  "Hija de Edward Crosby",
  "Iníon Edward Crosby"
 ],
 "Banqueiro de investimentos": [
  "Investment banker",
  "Banquero de inversión",
  "Baincéir infheistíochta"
 ],
 "Fazendeiro de ovelhas no Peru": [
  "Sheep farmer in Peru",
  "Ganadero de ovejas en Perú",
  "Feirmeoir caorach i bPeiriú"
 ],
 "Banqueiro e Futuro senador": [
  "Banker and future senator",
  "Banquero y futuro senador",
  "Baincéir agus seanadóir amach anseo"
 ],
 "Banqueiro canadense": [
  "Canadian banker",
  "Banquero canadiense",
  "Baincéir Ceanadach"
 ],
 "Filha do presidente da Grand Trunk Railway": [
  "Daughter of the Grand Trunk Railway president",
  "Hija del presidente de Grand Trunk Railway",
  "Iníon uachtarán Grand Trunk Railway"
 ],
 "Magnata do ramo de cereais e óleo de linhaça": [
  "Grain and linseed oil magnate",
  "Magnate de cereales y aceite de linaza",
  "Maor gráin agus ola lín"
 ],
 "Baronete escocês e Esgrimista olímpico": [
  "Scottish baronet and Olympic fencer",
  "Baronet escocés y esgrimista olímpico",
  "Barúinéad Albanach agus fálaitheoir Oilimpeach"
 ],
 "Famosa estilista de alta-costura \"Lucile\"": [
  "Famous haute couture designer “Lucile”",
  "Famosa diseñadora de alta costura «Lucile»",
  "Dearthóir ardfhaisin cáiliúil “Lucile”"
 ],
 "Advogado corporativo": [
  "Corporate lawyer",
  "Abogado corporativo",
  "Dlíodóir corparáideach"
 ],
 "Genealogista e Socialite": [
  "Genealogist and socialite",
  "Genealogista y socialité",
  "Ginealeolaí agus duine den tsochaí ard"
 ],
 "Filha de fabricante de seda suíço": [
  "Daughter of a Swiss silk manufacturer",
  "Hija de fabricante de seda suizo",
  "Iníon monaróra síoda Eilvéisigh"
 ],
 "Fabricante de seda suíço": [
  "Swiss silk manufacturer",
  "Fabricante de seda suizo",
  "Monaróir síoda Eilvéiseach"
 ],
 "Esposa de M. Frolicher": [
  "Wife of M. Frolicher",
  "Esposa de M. Frolicher",
  "Bean chéile M. Frolicher"
 ],
 "Romancista de mistério e Jornalista": [
  "Mystery novelist and journalist",
  "Novelista de misterio y periodista",
  "Úrscéalaí rúndiamhra agus iriseoir"
 ],
 "Escritora": [
  "Writer",
  "Escritora",
  "Scríbhneoir"
 ],
 "Comerciante mexicano": [
  "Mexican merchant",
  "Comerciante mexicano",
  "Ceannaí Meicsiceach"
 ],
 "Atriz de cinema mudo": [
  "Silent-film actress",
  "Actriz de cine mudo",
  "Aisteoir scannán ciúin"
 ],
 "Empresário do ramo de joias e importação": [
  "Jewellery and import businessman",
  "Empresario de joyería e importación",
  "Fear gnó seodra agus allmhairí"
 ],
 "Empresário aposentado": [
  "Retired businessman",
  "Empresario jubilado",
  "Fear gnó ar scor"
 ],
 "Escritor, historiador amador e coronel do exército": [
  "Writer, amateur historian and army colonel",
  "Escritor, historiador aficionado y coronel del ejército",
  "Scríbhneoir, staraí amaitéarach agus coirnéal airm"
 ],
 "Gerente de vendas": [
  "Sales manager",
  "Gerente de ventas",
  "Bainisteoir díolacháin"
 ],
 "Viúva de magnata do vidro": [
  "Widow of a glass magnate",
  "Viuda de magnate del vidrio",
  "Baintreach mhaor gloine"
 ],
 "Estudante / Filha de Edith Graham": [
  "Student / Daughter of Edith Graham",
  "Estudiante / Hija de Edith Graham",
  "Mac léinn / Iníon Edith Graham"
 ],
 "Magnata da mineração e fundição": [
  "Mining and smelting magnate",
  "Magnate de minería y fundición",
  "Maor mianadóireachta agus bruithnithe"
 ],
 "Fabricante de ferramentas": [
  "Tool manufacturer",
  "Fabricante de herramientas",
  "Monaróir uirlisí"
 ],
 "Executivo da editora Harper & Brothers": [
  "Harper & Brothers publishing executive",
  "Ejecutivo de la editorial Harper & Brothers",
  "Feidhmeannach foilsitheoireachta Harper & Brothers"
 ],
 "Produtor teatral da Broadway": [
  "Broadway theatre producer",
  "Productor teatral de Broadway",
  "Léiritheoir amharclainne Broadway"
 ],
 "Produtora teatral": [
  "Theatre producer",
  "Productora teatral",
  "Léiritheoir amharclainne"
 ],
 "Presidente da ferrovia Grand Trunk Railway": [
  "President of Grand Trunk Railway",
  "Presidente de Grand Trunk Railway",
  "Uachtarán Grand Trunk Railway"
 ],
 "Advogado e Ex-prefeito de Chelsea": [
  "Lawyer and former mayor of Chelsea",
  "Abogado y exalcalde de Chelsea",
  "Dlíodóir agus iar-mhéara Chelsea"
 ],
 "Diretor-gerente de fábrica de balanças": [
  "Managing director of a scale factory",
  "Director gerente de fábrica de básculas",
  "Stiúrthóir bainistíochta monarchan meá"
 ],
 "Esposa de empresário de seguros": [
  "Wife of an insurance businessman",
  "Esposa de empresario de seguros",
  "Bean chéile fir gnó árachais"
 ],
 "Estudante": [
  "Student",
  "Estudiante",
  "Mac léinn"
 ],
 "Executivo de vendas": [
  "Sales executive",
  "Ejecutivo de ventas",
  "Feidhmeannach díolacháin"
 ],
 "Arquiteto naval e Iatista": [
  "Naval architect and yachtsman",
  "Arquitecto naval y navegante de yate",
  "Ailtire cabhlaigh agus seoltóir luamh"
 ],
 "Banqueiro e Empresário": [
  "Banker and businessman",
  "Banquero y empresario",
  "Baincéir agus fear gnó"
 ],
 "Diretor-gerente da White Star Line, dona do Titanic": [
  "Managing director of White Star Line, owner of Titanic",
  "Director gerente de White Star Line, propietaria del Titanic",
  "Stiúrthóir bainistíochta White Star Line, úinéir an Titanic"
 ],
 "Engenheiro metalúrgico": [
  "Metallurgical engineer",
  "Ingeniero metalúrgico",
  "Innealtóir miotalóireachta"
 ],
 "Arquiteto": [
  "Architect",
  "Arquitecto",
  "Ailtire"
 ],
 "Designer de motores": [
  "Engine designer",
  "Diseñador de motores",
  "Dearthóir inneall"
 ],
 "Comerciante de lúpulo": [
  "Hop merchant",
  "Comerciante de lúpulo",
  "Ceannaí leannlusanna"
 ],
 "Agente de seguros": [
  "Insurance agent",
  "Agente de seguros",
  "Gníomhaire árachais"
 ],
 "Médica": [
  "Doctor",
  "Médica",
  "Dochtúir"
 ],
 "Comerciante de joias": [
  "Jewellery merchant",
  "Comerciante de joyas",
  "Ceannaí seodra"
 ],
 "Comerciante de arte sueco": [
  "Swedish art dealer",
  "Marchante de arte sueco",
  "Déileálaí ealaíne Sualannach"
 ],
 "Aristocrata sueca": [
  "Swedish aristocrat",
  "Aristócrata sueca",
  "Uasal Sualannach"
 ],
 "Empresário do ramo de seguros": [
  "Insurance businessman",
  "Empresario de seguros",
  "Fear gnó árachais"
 ],
 "Aviador francês": [
  "French aviator",
  "Aviador francés",
  "Eitleoir Francach"
 ],
 "Herdeiro da empresa de filmes Biograph": [
  "Heir to Biograph film company",
  "Heredero de la compañía cinematográfica Biograph",
  "Oidhre chomhlacht scannán Biograph"
 ],
 "Recém-casada / Socialite": [
  "Newlywed / Socialite",
  "Recién casada / Socialité",
  "Nuaphósta / Duine den tsochaí ard"
 ],
 "Empresário do ramo de couro": [
  "Leather businessman",
  "Empresario del cuero",
  "Fear gnó leathair"
 ],
 "Comprador da loja de departamentos Gimbel's": [
  "Buyer at Gimbel’s department store",
  "Comprador de grandes almacenes Gimbel’s",
  "Ceannaitheoir siopa ilrannach Gimbel’s"
 ],
 "Herdeira da rede de lojas Saks": [
  "Heiress to the Saks store chain",
  "Heredera de la cadena Saks",
  "Ban-oidhre shlabhra siopaí Saks"
 ],
 "Pintor famoso, escultor e jornalista": [
  "Famous painter, sculptor and journalist",
  "Pintor famoso, escultor y periodista",
  "Péintéir cáiliúil, dealbhóir agus iriseoir"
 ],
 "Esposa do Dr. Minahan": [
  "Wife of Dr Minahan",
  "Esposa del Dr. Minahan",
  "Bean chéile an Dr Minahan"
 ],
 "Irmã do Dr. Minahan": [
  "Sister of Dr Minahan",
  "Hermana del Dr. Minahan",
  "Deirfiúr an Dr Minahan"
 ],
 "Herdeiro de cervejaria e banqueiro canadense": [
  "Brewery heir and Canadian banker",
  "Heredero de cervecería y banquero canadiense",
  "Oidhre grúdlainne agus baincéir Ceanadach"
 ],
 "Esportista e Empresário": [
  "Sportsman and businessman",
  "Deportista y empresario",
  "Fear spóirt agus fear gnó"
 ],
 "Banqueiro de Boston": [
  "Boston banker",
  "Banquero de Boston",
  "Baincéir as Bostún"
 ],
 "Filha do banqueiro A. Newell": [
  "Daughter of banker A. Newell",
  "Hija del banquero A. Newell",
  "Iníon an bhaincéara A. Newell"
 ],
 "Filha de fabricante de joias": [
  "Daughter of a jewellery manufacturer",
  "Hija de fabricante de joyas",
  "Iníon monaróra seodra"
 ],
 "Empresário cubano": [
  "Cuban businessman",
  "Empresario cubano",
  "Fear gnó Cúbach"
 ],
 "Engenheiro eletricista dos estaleiros Harland & Wolff": [
  "Electrical engineer at Harland & Wolff",
  "Ingeniero electricista de Harland & Wolff",
  "Innealtóir leictreach ag Harland & Wolff"
 ],
 "Secretário particular de Charles Hays": [
  "Private secretary to Charles Hays",
  "Secretario particular de Charles Hays",
  "Rúnaí príobháideach Charles Hays"
 ],
 "Executivo da fabricante de sabonetes Pears": [
  "Executive at Pears soap company",
  "Ejecutivo de la jabonera Pears",
  "Feidhmeannach comhlacht gallúnaí Pears"
 ],
 "Aristocrata espanhol": [
  "Spanish aristocrat",
  "Aristócrata español",
  "Uasal Spáinneach"
 ],
 "Aristocrata espanhola": [
  "Spanish aristocrat",
  "Aristócrata española",
  "Uasal Spáinneach"
 ],
 "Major do exército, químico e empresário": [
  "Army major, chemist and businessman",
  "Mayor del ejército, químico y empresario",
  "Maor airm, ceimiceoir agus fear gnó"
 ],
 "Empresário do ramo de papel": [
  "Paper industry businessman",
  "Empresario del papel",
  "Fear gnó páipéir"
 ],
 "Nobre holandês e Diretor da Holland America Line": [
  "Dutch nobleman and Holland America Line director",
  "Noble neerlandés y director de Holland America Line",
  "Uasal Ollannach agus stiúrthóir Holland America Line"
 ],
 "Comerciante de cavalos e cavalheiro francês": [
  "French horse dealer and gentleman",
  "Comerciante de caballos y caballero francés",
  "Ceannaí capall agus duine uasal Francach"
 ],
 "Engenheiro e Sobrinho do construtor da Ponte do Brooklyn": [
  "Engineer and nephew of the Brooklyn Bridge builder",
  "Ingeniero y sobrino del constructor del puente de Brooklyn",
  "Innealtóir agus nia thógálaí Dhroichead Brooklyn"
 ],
 "Aristocrata escocesa": [
  "Scottish aristocrat",
  "Aristócrata escocesa",
  "Uasal Albanach"
 ],
 "Empresário e fabricante de roupas": [
  "Businessman and clothing manufacturer",
  "Empresario y fabricante de ropa",
  "Fear gnó agus monaróir éadaí"
 ],
 "Jornalista de moda e compradora": [
  "Fashion journalist and buyer",
  "Periodista de moda y compradora",
  "Iriseoir faisin agus ceannaitheoir"
 ],
 "Comerciante de penas de avestruz": [
  "Ostrich feather merchant",
  "Comerciante de plumas de avestruz",
  "Ceannaí cleití ostraise"
 ],
 "Empresário canadense": [
  "Canadian businessman",
  "Empresario canadiense",
  "Fear gnó Ceanadach"
 ],
 "Advogado e Magnata do aço": [
  "Lawyer and steel magnate",
  "Abogado y magnate del acero",
  "Dlíodóir agus maor cruach"
 ],
 "Químico e fabricante de perfumes": [
  "Chemist and perfume manufacturer",
  "Químico y fabricante de perfumes",
  "Ceimiceoir agus monaróir cumhráin"
 ],
 "Empresário do ramo de papelaria": [
  "Stationery businessman",
  "Empresario de papelería",
  "Fear gnó stáiseanóireachta"
 ],
 "Comprador de loja de departamentos": [
  "Department store buyer",
  "Comprador de grandes almacenes",
  "Ceannaitheoir siopa ilrannach"
 ],
 "Engenheiro de minas": [
  "Mining engineer",
  "Ingeniero de minas",
  "Innealtóir mianadóireachta"
 ],
 "Coronel do exército suíço e Banqueiro": [
  "Swiss army colonel and banker",
  "Coronel del ejército suizo y banquero",
  "Coirnéal arm na hEilvéise agus baincéir"
 ],
 "Advogado": [
  "Lawyer",
  "Abogado",
  "Dlíodóir"
 ],
 "Advogado e Socialite": [
  "Lawyer and socialite",
  "Abogado y socialité",
  "Dlíodóir agus duine den tsochaí ard"
 ],
 "Comerciante de chá e corretor": [
  "Tea merchant and broker",
  "Comerciante de té y corredor",
  "Ceannaí tae agus bróicéir"
 ],
 "Empresário e Neto de magnata da farinha": [
  "Businessman and grandson of a flour magnate",
  "Empresario y nieto de magnate de la harina",
  "Fear gnó agus garmhac mhaor plúir"
 ],
 "Banqueiro aposentado": [
  "Retired banker",
  "Banquero jubilado",
  "Baincéir ar scor"
 ],
 "Aristocrata e Herdeiro": [
  "Aristocrat and heir",
  "Aristócrata y heredero",
  "Uasal agus oidhre"
 ],
 "Advogado e Banqueiro suíço": [
  "Swiss lawyer and banker",
  "Abogado y banquero suizo",
  "Dlíodóir agus baincéir Eilvéiseach"
 ],
 "Jornalista investigativo famoso e editor": [
  "Famous investigative journalist and editor",
  "Periodista de investigación famoso y editor",
  "Iriseoir imscrúdaitheach cáiliúil agus eagarthóir"
 ],
 "Fabricante de couro": [
  "Leather manufacturer",
  "Fabricante de cuero",
  "Monaróir leathair"
 ],
 "Viúva de magnata das telecomunicações": [
  "Widow of a telecommunications magnate",
  "Viuda de magnate de las telecomunicaciones",
  "Baintreach mhaor teileachumarsáide"
 ],
 "Co-proprietário das lojas Macy's e Ex-deputado": [
  "Co-owner of Macy’s and former congressman",
  "Copropietario de Macy’s y exdiputado",
  "Comhúinéir Macy’s agus iar-theachta comhdhála"
 ],
 "Esposa de Isidor Straus": [
  "Wife of Isidor Straus",
  "Esposa de Isidor Straus",
  "Bean chéile Isidor Straus"
 ],
 "Proprietário de terras": [
  "Landowner",
  "Terrateniente",
  "Úinéir talún"
 ],
 "Comerciante de pérolas": [
  "Pearl merchant",
  "Comerciante de perlas",
  "Ceannaí péarlaí"
 ],
 "Empresário do ramo de embalagens": [
  "Packaging businessman",
  "Empresario de embalajes",
  "Fear gnó pacáistíochta"
 ],
 "Vice-presidente da ferrovia Pennsylvania Railroad": [
  "Vice-president of Pennsylvania Railroad",
  "Vicepresidente de Pennsylvania Railroad",
  "Leasuachtarán Pennsylvania Railroad"
 ],
 "Editor de jornal agrícola": [
  "Agricultural newspaper editor",
  "Editor de periódico agrícola",
  "Eagarthóir nuachtáin talmhaíochta"
 ],
 "Advogado e Político mexicano": [
  "Mexican lawyer and politician",
  "Abogado y político mexicano",
  "Dlíodóir agus polaiteoir Meicsiceach"
 ],
 "Comerciante de ferramentas": [
  "Tool merchant",
  "Comerciante de herramientas",
  "Ceannaí uirlisí"
 ],
 "Empresário do ramo de conservas": [
  "Canning industry businessman",
  "Empresario de conservas",
  "Fear gnó stánaithe"
 ],
 "Engenheiro de minas e Coronel": [
  "Mining engineer and colonel",
  "Ingeniero de minas y coronel",
  "Innealtóir mianadóireachta agus coirnéal"
 ],
 "Estudante / Filho de Percival White": [
  "Student / Son of Percival White",
  "Estudiante / Hijo de Percival White",
  "Mac léinn / Mac Percival White"
 ],
 "Presidente de siderúrgica": [
  "Steel company president",
  "Presidente de siderúrgica",
  "Uachtarán comhlacht cruach"
 ],
 "Magnata dos bondes elétricos e empresário": [
  "Electric tramway magnate and businessman",
  "Magnate de tranvías eléctricos y empresario",
  "Maor tramanna leictreacha agus fear gnó"
 ],
 "Filantropa e Herdeira": [
  "Philanthropist and heiress",
  "Filántropa y heredera",
  "Daonchara agus ban-oidhre"
 ],
 "Colecionador de livros raros e Empresário": [
  "Rare-book collector and businessman",
  "Coleccionista de libros raros y empresario",
  "Bailitheoir leabhar neamhchoitianta agus fear gnó"
 ],
 "Advogado e Cofundador da Federação Internacional de Tênis": [
  "Lawyer and co-founder of International Tennis Federation",
  "Abogado y cofundador de la Federación Internacional de Tenis",
  "Dlíodóir agus comhbhunaitheoir Chónaidhm Idirnáisiúnta Leadóige"
 ],
 "Campeão de tênis": [
  "Tennis champion",
  "Campeón de tenis",
  "Curadh leadóige"
 ],
 "Empresário e Filantropo canadense": [
  "Canadian businessman and philanthropist",
  "Empresario y filántropo canadiense",
  "Fear gnó agus daonchara Ceanadach"
 ],
 "Professora de piano dos filhos do Presidente Roosevelt": [
  "Piano teacher to President Roosevelt’s children",
  "Profesora de piano de los hijos del presidente Roosevelt",
  "Múinteoir pianó do pháistí an Uachtaráin Roosevelt"
 ],
 "Joalheiro russo": [
  "Russian jeweller",
  "Joyero ruso",
  "Seodóir Rúiseach"
 ],
 "Dona de casa": [
  "Homemaker",
  "Ama de casa",
  "Bean tí"
 ],
 "Motorista / Chauffeur": [
  "Driver / Chauffeur",
  "Conductor / Chófer",
  "Tiománaí / Seoféar"
 ],
 "Engenheiro eletricista": [
  "Electrical engineer",
  "Ingeniero electricista",
  "Innealtóir leictreach"
 ],
 "Estudante argentino": [
  "Argentine student",
  "Estudiante argentino",
  "Mac léinn Airgintíneach"
 ],
 "Construtor e Empresário": [
  "Builder and businessman",
  "Constructor y empresario",
  "Tógálaí agus fear gnó"
 ],
 "Vendedor viajante": [
  "Travelling salesman",
  "Vendedor viajante",
  "Díoltóir taistil"
 ],
 "Missionária do Exército da Salvação": [
  "Salvation Army missionary",
  "Misionera del Ejército de Salvación",
  "Misinéir in Arm an tSlánaithe"
 ],
 "Mineiro": [
  "Miner",
  "Minero",
  "Mianadóir"
 ],
 "Padre / Pastor metodista": [
  "Priest / Methodist minister",
  "Sacerdote / Pastor metodista",
  "Sagart / Ministir Meitidisteach"
 ],
 "Pedreiro": [
  "Bricklayer",
  "Albañil",
  "Bríceadóir"
 ],
 "Dona de casa / Recém-casada": [
  "Homemaker / Newlywed",
  "Ama de casa / Recién casada",
  "Bean tí / Nuaphósta"
 ],
 "Encanador": [
  "Plumber",
  "Fontanero",
  "Pluiméir"
 ],
 "Esposa de missionário": [
  "Missionary’s wife",
  "Esposa de misionero",
  "Bean chéile misinéara"
 ],
 "Bebê": [
  "Baby",
  "Bebé",
  "Naíonán"
 ],
 "Professor de ciências e Escritor": [
  "Science teacher and writer",
  "Profesor de ciencias y escritor",
  "Múinteoir eolaíochta agus scríbhneoir"
 ],
 "Governanta / Professora": [
  "Governess / Teacher",
  "Institutriz / Profesora",
  "Múinteoir baile / Múinteoir"
 ],
 "Trabalhador da indústria ferroviária": [
  "Railway industry worker",
  "Trabajador ferroviario",
  "Oibrí iarnróid"
 ],
 "Empregada doméstica": [
  "Domestic servant",
  "Empleada doméstica",
  "Seirbhíseach tí"
 ],
 "Proprietário de hotel": [
  "Hotel owner",
  "Propietario de hotel",
  "Úinéir óstáin"
 ],
 "Hoteleira": [
  "Hotelkeeper",
  "Hotelera",
  "Óstánaí"
 ],
 "Agricultor sueco": [
  "Swedish farmer",
  "Agricultor sueco",
  "Feirmeoir Sualannach"
 ],
 "Costureira": [
  "Seamstress",
  "Costurera",
  "Fuálaí"
 ],
 "Trabalhador rural": [
  "Farm labourer",
  "Trabajador rural",
  "Oibrí feirme"
 ],
 "Padre católico": [
  "Catholic priest",
  "Sacerdote católico",
  "Sagart Caitliceach"
 ],
 "Cozinheira": [
  "Cook",
  "Cocinera",
  "Cócaire"
 ],
 "Missionário e Professor": [
  "Missionary and teacher",
  "Misionero y profesor",
  "Misinéir agus múinteoir"
 ],
 "Missionária": [
  "Missionary",
  "Misionera",
  "Misinéir"
 ],
 "Vendedor": [
  "Salesman",
  "Vendedor",
  "Díoltóir"
 ],
 "Joalheiro": [
  "Jeweller",
  "Joyero",
  "Seodóir"
 ],
 "Operador de telégrafo e Jornalista": [
  "Telegraph operator and journalist",
  "Operador de telégrafo y periodista",
  "Oibreoir teileagraif agus iriseoir"
 ],
 "Agricultor": [
  "Farmer",
  "Agricultor",
  "Feirmeoir"
 ],
 "Operário": [
  "Labourer",
  "Obrero",
  "Oibrí"
 ],
 "Merceeiro e Agricultor": [
  "Grocer and farmer",
  "Tendero y agricultor",
  "Grósaeir agus feirmeoir"
 ],
 "Mecânico": [
  "Mechanic",
  "Mecánico",
  "Meicneoir"
 ],
 "Comerciante italiano": [
  "Italian merchant",
  "Comerciante italiano",
  "Ceannaí Iodálach"
 ],
 "Comerciante búlgaro": [
  "Bulgarian merchant",
  "Comerciante búlgaro",
  "Ceannaí Bulgárach"
 ],
 "Trabalhador de pedreira": [
  "Quarry worker",
  "Trabajador de cantera",
  "Oibrí cairéil"
 ],
 "Governanta / Professora espanhola": [
  "Spanish governess / Teacher",
  "Institutriz / Profesora española",
  "Múinteoir baile / Múinteoir Spáinneach"
 ],
 "Pintor de automóveis": [
  "Motor vehicle painter",
  "Pintor de automóviles",
  "Péintéir gluaisteán"
 ],
 "Estudante norueguês": [
  "Norwegian student",
  "Estudiante noruego",
  "Mac léinn Ioruach"
 ],
 "Contador": [
  "Accountant",
  "Contable",
  "Cuntasóir"
 ],
 "Carpinteiro": [
  "Carpenter",
  "Carpintero",
  "Siúinéir"
 ],
 "Engenheiro dos estaleiros Harland & Wolff": [
  "Engineer at Harland & Wolff",
  "Ingeniero de Harland & Wolff",
  "Innealtóir ag Harland & Wolff"
 ],
 "Missionária na Índia": [
  "Missionary in India",
  "Misionera en India",
  "Misinéir san India"
 ],
 "Professora": [
  "Teacher",
  "Profesora",
  "Múinteoir"
 ],
 "Aprendiz de mecânico": [
  "Apprentice mechanic",
  "Aprendiz de mecánico",
  "Printíseach meicneora"
 ],
 "Comerciante": [
  "Merchant",
  "Comerciante",
  "Ceannaí"
 ],
 "Marinheiro / Operário": [
  "Sailor / Labourer",
  "Marinero / Obrero",
  "Mairnéalach / Oibrí"
 ],
 "Comerciante de roupas": [
  "Clothing merchant",
  "Comerciante de ropa",
  "Ceannaí éadaí"
 ],
 "Dona de casa finlandesa": [
  "Finnish homemaker",
  "Ama de casa finlandesa",
  "Bean tí Fhionlannach"
 ],
 "Pastor batista": [
  "Baptist minister",
  "Pastor bautista",
  "Ministir Baiste"
 ],
 "Construtor": [
  "Builder",
  "Constructor",
  "Tógálaí"
 ],
 "Criança / Famosa sobrevivente": [
  "Child / Famous survivor",
  "Niña / Famosa superviviente",
  "Páiste / Marthanóir cáiliúil"
 ],
 "Enfermeira / Dona de casa": [
  "Nurse / Homemaker",
  "Enfermera / Ama de casa",
  "Altra / Bean tí"
 ],
 "Dona de casa / Gêmea de Alice": [
  "Homemaker / Alice’s twin",
  "Ama de casa / Gemela de Alice",
  "Bean tí / Cúpla Alice"
 ],
 "Trabalhadora doméstica finlandesa": [
  "Finnish domestic worker",
  "Trabajadora doméstica finlandesa",
  "Oibrí tí Fionlannach"
 ],
 "Construtor de instrumentos musicais": [
  "Musical instrument maker",
  "Constructor de instrumentos musicales",
  "Déantóir uirlisí ceoil"
 ],
 "Aprendiz de maquinista": [
  "Apprentice engineer",
  "Aprendiz de maquinista",
  "Printíseach innealtóra"
 ],
 "Funcionário público japonês": [
  "Japanese civil servant",
  "Funcionario público japonés",
  "Státseirbhíseach Seapánach"
 ],
 "Engenheiro aposentado": [
  "Retired engineer",
  "Ingeniero jubilado",
  "Innealtóir ar scor"
 ],
 "Dona de casa suíça": [
  "Swiss homemaker",
  "Ama de casa suiza",
  "Bean tí Eilvéiseach"
 ],
 "Comerciante russo": [
  "Russian merchant",
  "Comerciante ruso",
  "Ceannaí Rúiseach"
 ],
 "Padre / Religioso irlandês": [
  "Irish priest / Cleric",
  "Sacerdote / Religioso irlandés",
  "Sagart / Cléireach Éireannach"
 ],
 "Professora irlandesa": [
  "Irish teacher",
  "Profesora irlandesa",
  "Múinteoir Éireannach"
 ],
 "Governanta": [
  "Governess",
  "Institutriz",
  "Múinteoir baile"
 ],
 "Pastor presbiteriano": [
  "Presbyterian minister",
  "Pastor presbiteriano",
  "Ministir Preispitéireach"
 ],
 "Pastor luterano finlandês": [
  "Finnish Lutheran minister",
  "Pastor luterano finlandés",
  "Ministir Liútarach Fionlannach"
 ],
 "Esposa de pastor": [
  "Minister’s wife",
  "Esposa de pastor",
  "Bean chéile ministir"
 ],
 "Engenheiro haitiano": [
  "Haitian engineer",
  "Ingeniero haitiano",
  "Innealtóir Háítíoch"
 ],
 "Dona de casa francesa": [
  "French homemaker",
  "Ama de casa francesa",
  "Bean tí Fhrancach"
 ],
 "Químico francês": [
  "French chemist",
  "Químico francés",
  "Ceimiceoir Francach"
 ],
 "Enfermeira": [
  "Nurse",
  "Enfermera",
  "Altra"
 ],
 "Comerciante francês": [
  "French merchant",
  "Comerciante francés",
  "Ceannaí Francach"
 ],
 "Carpinteiro francês": [
  "French carpenter",
  "Carpintero francés",
  "Siúinéir Francach"
 ],
 "Chef de cozinha italiano": [
  "Italian chef",
  "Chef de cocina italiano",
  "Cócaire Iodálach"
 ],
 "Padre lituano": [
  "Lithuanian priest",
  "Sacerdote lituano",
  "Sagart Liotuánach"
 ],
 "Engenheiro de minas australiano": [
  "Australian mining engineer",
  "Ingeniero de minas australiano",
  "Innealtóir mianadóireachta Astrálach"
 ],
 "Comerciante alemão": [
  "German merchant",
  "Comerciante alemán",
  "Ceannaí Gearmánach"
 ],
 "Agricultor dinamarquês": [
  "Danish farmer",
  "Agricultor danés",
  "Feirmeoir Danmhargach"
 ],
 "Mecânico aposentado": [
  "Retired mechanic",
  "Mecánico jubilado",
  "Meicneoir ar scor"
 ],
 "Médico e Dentista": [
  "Doctor and dentist",
  "Médico y dentista",
  "Dochtúir agus fiaclóir"
 ],
 "Joalheiro e Comerciante": [
  "Jeweller and merchant",
  "Joyero y comerciante",
  "Seodóir agus ceannaí"
 ],
 "Agricultor finlandês": [
  "Finnish farmer",
  "Agricultor finlandés",
  "Feirmeoir Fionlannach"
 ],
 "Comerciante libanês": [
  "Lebanese merchant",
  "Comerciante libanés",
  "Ceannaí Liobánach"
 ],
 "Dona de casa libanesa": [
  "Lebanese homemaker",
  "Ama de casa libanesa",
  "Bean tí Liobánach"
 ],
 "Alfaiate": [
  "Tailor",
  "Sastre",
  "Táilliúir"
 ],
 "Estudante e Dândi alemão": [
  "German student and dandy",
  "Estudiante y dandi alemán",
  "Mac léinn agus dandai Gearmánach"
 ],
 "Comerciante espanhol": [
  "Spanish merchant",
  "Comerciante español",
  "Ceannaí Spáinneach"
 ],
 "Aprendiz de engenheiro da Harland & Wolff": [
  "Apprentice engineer at Harland & Wolff",
  "Aprendiz de ingeniero de Harland & Wolff",
  "Printíseach innealtóra ag Harland & Wolff"
 ],
 "Padre beneditino alemão": [
  "German Benedictine priest",
  "Sacerdote benedictino alemán",
  "Sagart Beinidicteach Gearmánach"
 ],
 "Pintor / Decorador": [
  "Painter / Decorator",
  "Pintor / Decorador",
  "Péintéir / Maisitheoir"
 ],
 "Filha de Escott Phillips": [
  "Daughter of Escott Phillips",
  "Hija de Escott Phillips",
  "Iníon Escott Phillips"
 ],
 "Dona de casa russa": [
  "Russian homemaker",
  "Ama de casa rusa",
  "Bean tí Rúiseach"
 ],
 "Escultor em mármore italiano": [
  "Italian marble sculptor",
  "Escultor de mármol italiano",
  "Dealbhóir marmair Iodálach"
 ],
 "Mecânico alemão": [
  "German mechanic",
  "Mecánico alemán",
  "Meicneoir Gearmánach"
 ],
 "Governanta espanhola": [
  "Spanish governess",
  "Institutriz española",
  "Múinteoir baile Spáinneach"
 ],
 "Operário francês": [
  "French labourer",
  "Obrero francés",
  "Oibrí Francach"
 ],
 "Empregada doméstica finlandesa": [
  "Finnish domestic servant",
  "Empleada doméstica finlandesa",
  "Seirbhíseach tí Fionlannach"
 ],
 "Operário sueco": [
  "Swedish labourer",
  "Obrero sueco",
  "Oibrí Sualannach"
 ],
 "Artista marítimo e Historiador naval": [
  "Maritime artist and naval historian",
  "Artista marítimo e historiador naval",
  "Ealaíontóir muirí agus staraí cabhlaigh"
 ],
 "Relojoeiro russo": [
  "Russian watchmaker",
  "Relojero ruso",
  "Déantóir uaireadóirí Rúiseach"
 ],
 "Professora / Dona de casa": [
  "Teacher / Homemaker",
  "Profesora / Ama de casa",
  "Múinteoir / Bean tí"
 ],
 "Escultor belga": [
  "Belgian sculptor",
  "Escultor belga",
  "Dealbhóir Beilgeach"
 ],
 "Bebê / Última sobrevivente americana": [
  "Baby / Last American survivor",
  "Bebé / Última superviviente estadounidense",
  "Naíonán / Marthanóir Meiriceánach deireanach"
 ],
 "Ferramenteiro aposentado": [
  "Retired toolmaker",
  "Fabricante de herramientas jubilado",
  "Déantóir uirlisí ar scor"
 ],
 "Campeão mundial de squash": [
  "World squash champion",
  "Campeón mundial de squash",
  "Curadh scuaise an domhain"
 ],
 "Governanta francesa": [
  "French governess",
  "Institutriz francesa",
  "Múinteoir baile Francach"
 ],
 "Joalheiro aprendiz": [
  "Apprentice jeweller",
  "Aprendiz de joyero",
  "Printíseach seodóra"
 ],
 "Agricultor norueguês": [
  "Norwegian farmer",
  "Agricultor noruego",
  "Feirmeoir Ioruach"
 ],
 "Trabalhadora doméstica": [
  "Domestic worker",
  "Trabajadora doméstica",
  "Oibrí tí"
 ],
 "Ferreiro": [
  "Blacksmith",
  "Herrero",
  "Gabha"
 ],
 "Dona de casa sueca": [
  "Swedish homemaker",
  "Ama de casa sueca",
  "Bean tí Shualannach"
 ],
 "Operário finlandês": [
  "Finnish labourer",
  "Obrero finlandés",
  "Oibrí Fionlannach"
 ],
 "Marinheiro norueguês": [
  "Norwegian sailor",
  "Marinero noruego",
  "Mairnéalach Ioruach"
 ],
 "Trabalhador rural sueco": [
  "Swedish farm labourer",
  "Trabajador rural sueco",
  "Oibrí feirme Sualannach"
 ],
 "Operário búlgaro": [
  "Bulgarian labourer",
  "Obrero búlgaro",
  "Oibrí Bulgárach"
 ],
 "Trabalhador libanês": [
  "Lebanese worker",
  "Trabajador libanés",
  "Oibrí Liobánach"
 ],
 "Jovem libanesa": [
  "Young Lebanese woman",
  "Joven libanesa",
  "Bean óg Liobánach"
 ],
 "Operário croata": [
  "Croatian labourer",
  "Obrero croata",
  "Oibrí Crótach"
 ],
 "Trabalhadora doméstica irlandesa": [
  "Irish domestic worker",
  "Trabajadora doméstica irlandesa",
  "Oibrí tí Éireannach"
 ],
 "Trabalhador rural irlandês": [
  "Irish farm labourer",
  "Trabajador rural irlandés",
  "Oibrí feirme Éireannach"
 ],
 "Dona de casa irlandesa": [
  "Irish homemaker",
  "Ama de casa irlandesa",
  "Bean tí Éireannach"
 ],
 "Trabalhadora croata": [
  "Croatian worker",
  "Trabajadora croata",
  "Oibrí Crótach"
 ],
 "Operário irlandês": [
  "Irish labourer",
  "Obrero irlandés",
  "Oibrí Éireannach"
 ],
 "Marinheiro chinês": [
  "Chinese sailor",
  "Marinero chino",
  "Mairnéalach Síneach"
 ],
 "Operário aposentado": [
  "Retired labourer",
  "Obrero jubilado",
  "Oibrí ar scor"
 ],
 "Carpinteiro norueguês": [
  "Norwegian carpenter",
  "Carpintero noruego",
  "Siúinéir Ioruach"
 ],
 "Trabalhadora doméstica sueca": [
  "Swedish domestic worker",
  "Trabajadora doméstica sueca",
  "Oibrí tí Sualannach"
 ],
 "Costureira russa": [
  "Russian seamstress",
  "Costurera rusa",
  "Fuálaí Rúiseach"
 ],
 "Estudante libanês": [
  "Lebanese student",
  "Estudiante libanés",
  "Mac léinn Liobánach"
 ],
 "Operário italiano": [
  "Italian labourer",
  "Obrero italiano",
  "Oibrí Iodálach"
 ],
 "Serralheiro": [
  "Locksmith",
  "Cerrajero",
  "Gabha glas"
 ],
 "Eletricista": [
  "Electrician",
  "Electricista",
  "Leictreoir"
 ],
 "Bebê / \"A Criança Desconhecida\"": [
  "Baby / “The Unknown Child”",
  "Bebé / «El niño desconocido»",
  "Naíonán / “An Páiste Anaithnid”"
 ],
 "Operário belga": [
  "Belgian labourer",
  "Obrero belga",
  "Oibrí Beilgeach"
 ],
 "Trabalhador rural dinamarquês": [
  "Danish farm labourer",
  "Trabajador rural danés",
  "Oibrí feirme Danmhargach"
 ],
 "Carpinteiro sueco": [
  "Swedish carpenter",
  "Carpintero sueco",
  "Siúinéir Sualannach"
 ],
 "Trabalhador rural finlandês": [
  "Finnish farm labourer",
  "Trabajador rural finlandés",
  "Oibrí feirme Fionlannach"
 ],
 "Operário suíço": [
  "Swiss labourer",
  "Obrero suizo",
  "Oibrí Eilvéiseach"
 ],
 "Trabalhador rural norueguês": [
  "Norwegian farm labourer",
  "Trabajador rural noruego",
  "Oibrí feirme Ioruach"
 ],
 "Estudante libanesa": [
  "Lebanese student",
  "Estudiante libanesa",
  "Mac léinn Liobánach"
 ],
 "Trabalhadora doméstica croata": [
  "Croatian domestic worker",
  "Trabajadora doméstica croata",
  "Oibrí tí Crótach"
 ],
 "Trabalhador rural belga": [
  "Belgian farm labourer",
  "Trabajador rural belga",
  "Oibrí feirme Beilgeach"
 ],
 "Ferreiro e Agricultor sueco": [
  "Swedish blacksmith and farmer",
  "Herrero y agricultor sueco",
  "Gabha agus feirmeoir Sualannach"
 ],
 "Operário russo": [
  "Russian labourer",
  "Obrero ruso",
  "Oibrí Rúiseach"
 ],
 "Operário sérvio": [
  "Serbian labourer",
  "Obrero serbio",
  "Oibrí Seirbiach"
 ],
 "Agricultor aposentado sueco / Um dos mais velhos": [
  "Retired Swedish farmer / One of the oldest",
  "Agricultor sueco jubilado / Uno de los mayores",
  "Feirmeoir Sualannach ar scor / Duine de na daoine ba shine"
 ],
 "Bebê / Um dos mais jovens": [
  "Baby / One of the youngest",
  "Bebé / Uno de los más pequeños",
  "Naíonán / Duine de na daoine ab óige"
 ],
 "Comerciante de diamantes": [
  "Diamond merchant",
  "Comerciante de diamantes",
  "Ceannaí diamant"
 ],
 "Dona de casa belga": [
  "Belgian homemaker",
  "Ama de casa belga",
  "Bean tí Bheilgeach"
 ],
 "Trabalhadora doméstica belga": [
  "Belgian domestic worker",
  "Trabajadora doméstica belga",
  "Oibrí tí Beilgeach"
 ],
 "Agricultor belga": [
  "Belgian farmer",
  "Agricultor belga",
  "Feirmeoir Beilgeach"
 ],
 "Operário armênio": [
  "Armenian labourer",
  "Obrero armenio",
  "Oibrí Airméanach"
 ],
 "Estudante sueca": [
  "Swedish student",
  "Estudiante sueca",
  "Mac léinn Sualannach"
 ],
 "Operário esloveno": [
  "Slovenian labourer",
  "Obrero esloveno",
  "Oibrí Slóivéanach"
 ],
 "Capitão / Comandante do Titanic": [
  "Captain / Commander of Titanic",
  "Capitán / Comandante del Titanic",
  "Captaen / Ceannasaí an Titanic"
 ],
 "Oficial Chefe / Segundo no comando": [
  "Chief Officer / Second in command",
  "Oficial jefe / Segundo al mando",
  "Príomhoifigeach / Leascheannasaí"
 ],
 "Primeiro Oficial / Oficial de guarda no impacto": [
  "First Officer / Officer of the watch at impact",
  "Primer oficial / Oficial de guardia en el impacto",
  "Céad oifigeach / Oifigeach faire tráth an imbhuailte"
 ],
 "Segundo Oficial / Oficial mais graduado a sobreviver": [
  "Second Officer / Highest-ranking officer to survive",
  "Segundo oficial / Oficial de mayor rango que sobrevivió",
  "Dara hoifigeach / An t-oifigeach ab airde céim a mhair"
 ],
 "Terceiro Oficial / Comandou o bote salva-vidas nº 5": [
  "Third Officer / Commanded lifeboat No. 5",
  "Tercer oficial / Mandó el bote salvavidas n.º 5",
  "Tríú hoifigeach / Bhí sé i gceannas ar bhád tarrthála Uimh. 5"
 ],
 "Quarto Oficial / Navegação e sinalização de socorro": [
  "Fourth Officer / Navigation and distress signalling",
  "Cuarto oficial / Navegación y señales de socorro",
  "Ceathrú hoifigeach / Loingseoireacht agus comharthaíocht anacra"
 ],
 "Quinto Oficial / Retornou para resgatar sobreviventes": [
  "Fifth Officer / Returned to rescue survivors",
  "Quinto oficial / Regresó para rescatar supervivientes",
  "Cúigiú hoifigeach / D'fhill chun marthanóirí a tharrtháil"
 ],
 "Sexto Oficial / Recebeu o alerta do iceberg na ponte": [
  "Sixth Officer / Received the iceberg warning on the bridge",
  "Sexto oficial / Recibió el aviso del iceberg en el puente",
  "Séú hoifigeach / Fuair rabhadh an chnoic oighir ar an droichead"
 ],
 "Engenheiro Chefe / Manteve as luzes e bombas funcionando até o fim": [
  "Chief Engineer / Kept the lights and pumps operating until the end",
  "Jefe de máquinas / Mantuvo las luces y bombas hasta el final",
  "Príomhinnealtóir / Choinnigh na soilse agus na caidéil ag obair go deireadh"
 ],
 "Segundo Engenheiro Sênior": [
  "Senior Second Engineer",
  "Segundo ingeniero sénior",
  "Dara hinnealtóir sinsearach"
 ],
 "Foguista Chefe / Líder das caldeiras": [
  "Chief Fireman / Boiler room leader",
  "Fogonero jefe / Responsable de las calderas",
  "Príomhstócálaí / Ceannaire na gcoirí"
 ],
 "Foguista Líder": [
  "Leading fireman",
  "Fogonero principal",
  "Stócálaí ceannais"
 ],
 "Foguista / Trabalhava na sala das caldeiras": [
  "Fireman / Worked in the boiler room",
  "Fogonero / Trabajaba en la sala de calderas",
  "Stócálaí / D'oibrigh i seomra na gcoirí"
 ],
 "Foguista": [
  "Fireman",
  "Fogonero",
  "Stócálaí"
 ],
 "Carvoeiro / Trimador - abastecia as fornalhas com carvão": [
  "Coal trimmer / Supplied coal to the furnaces",
  "Carbonero / Abastecía los hogares con carbón",
  "Oibrí guail / Sholáthair gual do na foirnéisí"
 ],
 "Lubrificador / Greaser - cuidava da lubrificação dos motores": [
  "Greaser / Maintained engine lubrication",
  "Engrasador / Se ocupaba de lubricar los motores",
  "Bealaitheoir / Choinnigh na hinnill bealaithe"
 ],
 "Comissário Chefe / Gerente geral de hotelaria e atendimento": [
  "Chief Purser / General manager of hospitality and service",
  "Sobrecargo jefe / Director de hotelería y atención",
  "Príomhphursar / Bainisteoir ginearálta fáilteachais agus seirbhíse"
 ],
 "Operador Chefe de Telégrafo Marconi / Enviou os pedidos de SOS": [
  "Chief Marconi wireless operator / Sent distress calls",
  "Operador jefe Marconi / Envió llamadas de socorro",
  "Príomhoibreoir raidió Marconi / Sheol glaonna anacra"
 ],
 "Segundo Operador de Telégrafo Marconi": [
  "Second Marconi wireless operator",
  "Segundo operador de telegrafía Marconi",
  "Dara hoibreoir raidió Marconi"
 ],
 "Comissária de Bordo / Stewardess da 1ª Classe": [
  "First-class stewardess",
  "Camarera de primera clase",
  "Maoir mná den chéad rang"
 ],
 "Comissária de Bordo / Stewardess": [
  "Stewardess",
  "Camarera de a bordo",
  "Maoir mná ar bord"
 ],
 "Comissário de Bordo / Steward de refeitório": [
  "Dining-room steward",
  "Camarero de comedor",
  "Maor seomra bia"
 ],
 "Comissário Assistente do Comissário Chefe": [
  "Assistant purser to the chief purser",
  "Sobrecargo asistente del jefe",
  "Pursar cúnta don phríomhphursar"
 ],
 "Comissário de Salão da 1ª Classe": [
  "First-class saloon steward",
  "Camarero de salón de primera clase",
  "Maor salúin den chéad rang"
 ],
 "Comissário de Quarto da 1ª Classe": [
  "First-class bedroom steward",
  "Camarero de camarotes de primera clase",
  "Maor cábán den chéad rang"
 ],
 "Comissário de Banho / Atendente dos banhos turcos": [
  "Bath steward / Turkish baths attendant",
  "Camarero de baños / Encargado de baños turcos",
  "Maor folctha / Freastalaí folcadán Turcach"
 ],
 "Violinista e Líder da Banda": [
  "Violinist and bandleader",
  "Violinista y director de la banda",
  "Veidhleadóir agus ceannaire banna ceoil"
 ],
 "Pianista": [
  "Pianist",
  "Pianista",
  "Pianódóir"
 ],
 "Violoncelista francês": [
  "French cellist",
  "Violonchelista francés",
  "Dordveidhleadóir Francach"
 ],
 "Contrabaixista / Violoncelista": [
  "Double bassist / Cellist",
  "Contrabajista / Violonchelista",
  "Dordveidhleadóir mór / Dordveidhleadóir"
 ],
 "Violinista belga": [
  "Belgian violinist",
  "Violinista belga",
  "Veidhleadóir Beilgeach"
 ],
 "Violoncelista / Pianista": [
  "Cellist / Pianist",
  "Violonchelista / Pianista",
  "Dordveidhleadóir / Pianódóir"
 ],
 "Violoncelista": [
  "Cellist",
  "Violonchelista",
  "Dordveidhleadóir"
 ],
 "Violinista escocês": [
  "Scottish violinist",
  "Violinista escocés",
  "Veidhleadóir Albanach"
 ],
 "CARREGANDO O NAVIO…": [
  "LOADING THE SHIP…",
  "CARGANDO EL BUQUE…",
  "AN LONG Á LUCHTÚ…"
 ],
 "modelo 3D · cerca de 14 MB": [
  "3D model · about 14 MB",
  "modelo 3D · unos 14 MB",
  "samhail 3T · thart ar 14 MB"
 ],
 "MONTANDO O NAVIO…": [
  "ASSEMBLING THE SHIP…",
  "MONTANDO EL BUQUE…",
  "AN LONG Á CUR LE CHÉILE…"
 ],
 "PREPARANDO O FUNDO DO MAR…": [
  "PREPARING THE SEABED…",
  "PREPARANDO EL FONDO MARINO…",
  "GRINNEALL NA FARRAIGE Á ULLMHÚ…"
 ],
 "WEBGL INDISPONÍVEL": [
  "WEBGL UNAVAILABLE",
  "WEBGL NO DISPONIBLE",
  "WEBGL NACH BHFUIL AR FÁIL"
 ],
 "Este navegador não conseguiu iniciar a renderização 3D.": [
  "This browser could not start 3D rendering.",
  "Este navegador no pudo iniciar la renderización 3D.",
  "Níor éirigh leis an mbrabhsálaí seo rindreáil 3T a thosú."
 ],
 "ALTERANDO IDIOMA…": [
  "CHANGING LANGUAGE…",
  "CAMBIANDO IDIOMA…",
  "TEANGA Á HATHRÚ…"
 ],
 "“Scotland Road”": ["“Scotland Road”","“Scotland Road”","“Scotland Road”"],
 "Caminhar": ["Walk","Caminar","Siúil"],
 "Caminhar pela casa de máquinas": ["Walk through the engine room","Recorrer la sala de máquinas","Siúil tríd an seomra innill"],
 "Caminhar pelas caldeiras": ["Walk through the boiler rooms","Recorrer las salas de calderas","Siúil trí sheomraí na gcoirí"],
 "Arraste a mira, use a roda do mouse ou as setas (Shift: 10°).": ["Drag the sight, use the mouse wheel or the arrow keys (Shift: 10°).","Arrastre la alidada, use la rueda del ratón o las flechas (Mayús: 10°).","Tarraing an radharc, úsáid roth na luiche nó na saigheada (Shift: 10°)."],
 "Marcação relativa": ["Relative bearing","Marcación relativa","Treo coibhneasta"],
 "por boreste": ["to starboard","por estribor","ar dheis"],
 "por bombordo": ["to port","por babor","ar chlé"],
 "pela proa": ["dead ahead","por la proa","díreach chun tosaigh"],
 "pela popa": ["dead astern","por la popa","díreach chun deiridh"],
 "Popa · máquina do leme": ["Stern · steering engine","Popa · máquina del timón","Deireadh · inneall stiúrtha"],
 "Popa · sala geral": ["Stern · general room","Popa · sala general","Deireadh · seomra ginearálta"],
 "Popa · sala de fumar": ["Stern · smoking room","Popa · salón de fumar","Deireadh · seomra tobac"],
 "Popa · entrada": ["Stern · entrance","Popa · entrada","Deireadh · bealach isteach"],
 "Proa · máquinas do molinete": ["Bow · windlass engines","Proa · máquinas del molinete","Tosach · innill an tochrais"],
 "Proa · cozinha e refeitórios": ["Bow · galley and messes","Proa · cocina y comedores","Tosach · cistin agus seomraí bia"],
 "Proa · alojamento dos foguistas": ["Bow · firemen’s quarters","Proa · alojamiento de los fogoneros","Tosach · lóistín na stócálaithe"],
 "Proa · escadas em espiral": ["Bow · spiral stairs","Proa · escaleras de caracol","Tosach · staighrí bíseacha"],
 "Túnel dos foguistas": ["Firemen’s passage","Túnel de los fogoneros","Tollán na stócálaithe"],
 "Sala da turbina": ["Turbine room","Sala de la turbina","Seomra an tuirbín"],
 "Gire o telefone: a mira acompanha. Também dá para arrastar com o dedo.": ["Turn your phone and the sight follows. You can also drag it with your finger.","Gire el teléfono y la mira lo sigue. También puede arrastrarla con el dedo.","Cas an fón agus leanann an radharc é. Is féidir é a tharraingt le do mhéar freisin."],
 "Toque na bússola para ligar o sensor de movimento, ou arraste a mira.": ["Tap the compass to turn on the motion sensor, or drag the sight.","Toque la brújula para activar el sensor de movimiento o arrastre la mira.","Tapáil an compás chun an braiteoir gluaisne a chur ar siúl, nó tarraing an radharc."],
 "Arraste a mira com o dedo.": ["Drag the sight with your finger.","Arrastre la mira con el dedo.","Tarraing an radharc le do mhéar."],
 "A mira segue a direção informada pelo computador.": ["The sight follows the direction reported by the computer.","La mira sigue la dirección que indica el ordenador.","Leanann an radharc an treo a thugann an ríomhaire."],
 "Este computador só informa a direção em movimento. Arraste a mira ou use as setas (Shift: 10°).": ["This computer only reports direction while moving. Drag the sight or use the arrow keys (Shift: 10°).","Este ordenador solo indica la dirección en movimiento. Arrastre la mira o use las flechas (Mayús: 10°).","Ní thugann an ríomhaire seo treo ach agus é ag gluaiseacht. Tarraing an radharc nó úsáid na saigheada (Shift: 10°)."],
 "Porão de carga de vante": ["Forward cargo hold","Bodega de carga de proa","Coimeádán lastais tosaigh"],
 "Escadas em espiral e túnel dos foguistas": ["Firemen’s spiral stairs and passage","Escaleras de caracol y túnel de los fogoneros","Staighrí bíseacha agus tollán na stócálaithe"],
 "Descer as escadas": ["Go down the stairs","Bajar las escaleras","Téigh síos an staighre"],
 "Entrar no porão": ["Enter the hold","Entrar en la bodega","Téigh isteach sa choimeádán"],
 "Renault de William E. Carter": ["William E. Carter’s Renault","Renault de William E. Carter","Renault William E. Carter"],
 "Ver o carro no porão": ["See the car in the hold","Ver el coche en la bodega","Féach ar an gcarr sa choimeádán"],
 "Alojamento dos foguistas (convés D)": ["Firemen’s quarters (D Deck)","Alojamiento de los fogoneros (cubierta D)","Lóistín na stócálaithe (deic D)"],
 "Entrar no alojamento": ["Enter the quarters","Entrar en el alojamiento","Téigh isteach sa lóistín"],
 "Cozinha e refeitórios da tripulação (convés C)": ["Crew galley and messes (C Deck)","Cocina y comedores de la tripulación (cubierta C)","Cistin agus seomraí bia na criú (deic C)"],
 "Entrar no refeitório": ["Enter the mess","Entrar en el comedor","Téigh isteach sa seomra bia"],
 "Máquinas do molinete (convés C, proa)": ["Windlass engines (C Deck, bow)","Máquinas del molinete (cubierta C, proa)","Innill an tochrais (deic C, tosach)"],
 "Entrada, sala geral e sala de fumar da 3ª classe (popa)": ["Third-class entrance, general room and smoking room (stern)","Entrada, sala general y salón de fumar de tercera clase (popa)","Bealach isteach, seomra ginearálta agus seomra tobac an tríú grád (deireadh)"],
 "Entrar pela popa": ["Enter at the stern","Entrar por la popa","Téigh isteach ag an deireadh"],
 "Máquina do leme (popa)": ["Steering engine (stern)","Máquina del timón (popa)","Inneall stiúrtha (deireadh)"],
 "Ver a máquina do leme": ["See the steering engine","Ver la máquina del timón","Féach ar an inneall stiúrtha"],
 "Passeio de ré do convés B": ["B Deck aft promenade","Paseo de popa de la cubierta B","Promanád deiridh deic B"],
 "Passeio de ré do convés A": ["A Deck aft promenade","Paseo de popa de la cubierta A","Promanád deiridh deic A"],
 "Escadas e túnel dos foguistas": ["Firemen’s stairs and passage","Escaleras y túnel de los fogoneros","Staighrí agus tollán na stócálaithe"],
 "Cozinha e refeitórios da tripulação": ["Crew galley and messes","Cocina y comedores de la tripulación","Cistin agus seomraí bia na criú"],
 "Máquinas do molinete": ["Windlass engines","Máquinas del molinete","Innill an tochrais"],
 "Entrada e salas da 3ª classe (popa)": ["Third-class entrance and rooms (stern)","Entrada y salas de tercera clase (popa)","Bealach isteach agus seomraí an tríú grád (deireadh)"],
 "Máquina do leme": ["Steering engine","Máquina del timón","Inneall stiúrtha"],
 "Porão de carga e o Renault": ["Cargo hold and the Renault","Bodega de carga y el Renault","Coimeádán lastais agus an Renault"],
 "Do convés D, logo a ré dos alojamentos dos foguistas, duas escadas em espiral, uma de cada lado da linha de centro, desciam até um túnel estanque sobre o teto do fundo duplo. Por ele os foguistas iam direto à sala de caldeiras nº 6, sem passar por áreas de passageiros. O túnel levava canos e válvulas das bombas de vante e terminava numa porta estanque vertical. Diâmetro das escadas, patamares e altura do túnel são reconstrução aproximada.": ["From D Deck, just aft of the firemen’s quarters, two spiral staircases, one on each side of the centreline, led down to a watertight passage above the tank top of the double bottom. Through it the firemen went straight to boiler room no. 6 without passing through passenger areas. The passage carried pipes and valves for the forward pumps and ended at a vertical watertight door. Stair diameter, landings and passage height are an approximate reconstruction.","Desde la cubierta D, justo a popa de los alojamientos de los fogoneros, dos escaleras de caracol, una a cada lado de la línea de crujía, bajaban hasta un túnel estanco sobre el techo del doble fondo. Por él los fogoneros iban directamente a la sala de calderas n.º 6 sin pasar por zonas de pasajeros. El túnel llevaba tuberías y válvulas de las bombas de proa y terminaba en una puerta estanca vertical. El diámetro de las escaleras, los rellanos y la altura del túnel son una reconstrucción aproximada.","Ó dheic D, díreach taobh thiar de lóistín na stócálaithe, chuaigh dhá staighre bíseach, ceann ar gach taobh den lárlíne, síos go tollán uiscedhíonach os cionn bharr an dúbailtbhoinn. Tríd sin chuaigh na stócálaithe díreach go seomra coirí uimh. 6 gan dul trí limistéir na bpaisinéirí. D’iompair an tollán píopaí agus comhlaí na gcaidéal tosaigh agus chríochnaigh sé ag doras uiscedhíonach ingearach. Is atógáil gharbh iad trastomhas na staighrí, na léibheann agus airde an tolláin."],
 "Abaixo do convés G, o Titanic tinha seis porões de carga a vante e um a ré. Este é o porão entre as anteparas estanques de vante do modelo (x 82 a 98 m), por onde passa o túnel dos foguistas, como no navio: nenhuma fonte consultada mostra porta entre o túnel e o porão; a porta de aço a boreste foi posta aqui só para dar acesso à visita, no padrão das portas estanques de dobradiça do navio. Costado com cavernas e sarrafos de carga, piso de tábuas sobre o fundo duplo e, no teto, a escotilha de carga fechada (no mar ela ficava coberta). A carga mostra categorias reais do manifesto, com os consignatários: vinho de Acker, Merrall & Condit, borracha de Baring Brothers, canetas da Spencerian Pen Co. e rolos de linóleo. Altura do convés de cima, arrumação e quantidades são reconstrução; a iluminação é de exposição.": ["Below G Deck, Titanic had six cargo holds forward and one aft. This is the hold between the model’s forward watertight bulkheads (x 82 to 98 m), through which the firemen’s passage runs, as on the ship: no source consulted shows a door between the passage and the hold; the steel door on the starboard side was added here only to give visitors access, in the style of the ship’s hinged watertight doors. Framed shell with cargo battens, a plank floor over the double bottom and, overhead, the closed cargo hatch (at sea it was covered). The cargo shows real categories from the manifest, with their consignees: wine for Acker, Merrall & Condit, rubber for Baring Brothers, pens for the Spencerian Pen Co. and rolls of linoleum. The height of the deck above, the stowage and the quantities are reconstruction; the lighting is for display.","Bajo la cubierta G, el Titanic tenía seis bodegas de carga a proa y una a popa. Esta es la bodega entre los mamparos estancos de proa del modelo (x 82 a 98 m), por donde pasa el túnel de los fogoneros, como en el barco: ninguna fuente consultada muestra una puerta entre el túnel y la bodega; la puerta de acero a estribor se puso aquí solo para dar acceso a la visita, al estilo de las puertas estancas con bisagras del barco. Costado con cuadernas y listones de carga, piso de tablas sobre el doble fondo y, en el techo, la escotilla de carga cerrada (en el mar iba cubierta). La carga muestra categorías reales del manifiesto, con sus consignatarios: vino de Acker, Merrall & Condit, caucho de Baring Brothers, plumas de la Spencerian Pen Co. y rollos de linóleo. La altura de la cubierta superior, la estiba y las cantidades son reconstrucción; la iluminación es de exposición.","Faoi bhun deic G, bhí sé choimeádán lastais chun tosaigh ag an Titanic agus ceann amháin chun deiridh. Seo an coimeádán idir ballaí uiscedhíonacha tosaigh an mhúnla (x 82 go 98 m), a ritheann tollán na stócálaithe tríd, mar a bhí ar an long: ní léiríonn aon fhoinse a ceadaíodh doras idir an tollán agus an coimeádán; cuireadh an doras cruach ar an deasbhord anseo chun rochtain a thabhairt do chuairteoirí amháin, i stíl dhoirse uiscedhíonacha inste na loinge. Cliathán le creatanna agus slatanna lastais, urlár clár os cionn an dúbailtbhoinn agus, thuas, an haiste lastais dúnta (ar an bhfarraige bhí sí clúdaithe). Taispeánann an lasta catagóirí fíora ón liosta lastais, lena gcoinsíní: fíon do Acker, Merrall & Condit, rubar do Baring Brothers, pinn don Spencerian Pen Co. agus rollaí líonóil. Is atógáil iad airde an deic thuas, socrú an lasta agus na méideanna; is solas taispeántais atá ann."],
 "O passageiro de 1ª classe William E. Carter levava seu automóvel como carga. O manifesto o registra como “1 case auto”, isto é, o carro viajava encaixotado num engradado de madeira. Na reclamação de seguro, Carter o descreveu como “1 Renault 35 horse power automobile”, avaliado em US$ 5.000 (muitas fontes citam 25 HP, mas o documento diz 35). O carro afundou com o navio e nunca foi encontrado nos destroços. Nenhum documento informa o modelo, a carroceria, a cor nem o número exato do porão (as fontes dizem apenas “porão de vante”). Aqui o carro está sobre a base de madeira, sem as paredes do engradado, só para que se possa vê-lo por todos os lados; a buzina de fole é um som sintetizado. O carro é uma reconstrução: segue fotografias de um Renault coupé de ville de 1912, vermelho e preto, com o capô em rampa e os radiadores atrás do motor, característicos da marca; o estepe ao lado do motorista, o baú traseiro e o interior com cortinas vêm da mesma referência. Essa carroceria ficou conhecida pelo filme de 1997, mas não há prova de que o carro de Carter fosse assim. A posição do engradado neste porão, a boreste e junto à antepara de vante, também é hipotética.": ["First-class passenger William E. Carter carried his automobile as cargo. The manifest records it as “1 case auto”, meaning the car travelled boxed in a wooden crate. In his insurance claim Carter described it as “1 Renault 35 horse power automobile”, valued at US$5,000 (many sources say 25 HP, but the document says 35). The car went down with the ship and has never been found in the wreck. No document gives the model, the body, the colour or the exact hold (sources say only “forward hold”). Here the car stands on the wooden base, without the crate walls, just so it can be seen from every side; the bulb horn is a synthesised sound. The car is a reconstruction: it follows photographs of a red and black 1912 Renault coupé de ville, with the sloping bonnet and the radiators behind the engine characteristic of the make; the spare wheel beside the driver, the rear trunk and the curtained interior come from the same reference. This body became famous through the 1997 film, but there is no proof that Carter’s car looked like this. The position of the crate in this hold, on the starboard side against the forward bulkhead, is also hypothetical.","El pasajero de primera clase William E. Carter llevaba su automóvil como carga. El manifiesto lo registra como “1 case auto”, es decir, el coche viajaba embalado en un cajón de madera. En su reclamación al seguro, Carter lo describió como “1 Renault 35 horse power automobile”, valorado en 5.000 dólares (muchas fuentes citan 25 HP, pero el documento dice 35). El coche se hundió con el barco y nunca se ha encontrado en los restos. Ningún documento indica el modelo, la carrocería, el color ni la bodega exacta (las fuentes dicen solo “bodega de proa”). Aquí el coche está sobre la base de madera, sin las paredes del cajón, solo para poder verlo por todos los lados; la bocina de pera es un sonido sintetizado. El coche es una reconstrucción: sigue fotografías de un Renault coupé de ville de 1912, rojo y negro, con el capó en rampa y los radiadores detrás del motor, característicos de la marca; la rueda de repuesto junto al conductor, el baúl trasero y el interior con cortinas vienen de la misma referencia. Esta carrocería se hizo famosa por la película de 1997, pero no hay prueba de que el coche de Carter fuera así. La posición del cajón en esta bodega, a estribor y junto al mamparo de proa, también es hipotética.","D’iompair an paisinéir den chéad ghrád William E. Carter a ghluaisteán mar lasta. Taifeadann an liosta lastais é mar “1 case auto”, is é sin, thaistil an carr i gcliathbhosca adhmaid. Ina éileamh árachais, chuir Carter síos air mar “1 Renault 35 horse power automobile”, arbh fhiú US$5,000 é (luann go leor foinsí 25 HP, ach deir an doiciméad 35). Chuaigh an carr go tóin poill leis an long agus níor aimsíodh riamh é sa raic. Ní thugann aon doiciméad an tsamhail, an cabhail, an dath ná an coimeádán cruinn (deir na foinsí “coimeádán tosaigh” amháin). Anseo tá an carr ar an mbonn adhmaid, gan ballaí an bhosca, ionas gur féidir é a fheiceáil ó gach taobh; is fuaim shintéisithe í an adharc. Is atógáil é an carr: leanann sé grianghraif de Renault coupé de ville ó 1912, dearg agus dubh, leis an mboinéad fánach agus na radaitheoirí taobh thiar den inneall, sainiúil don déantús; tagann an roth spártha in aice leis an tiománaí, an trunc cúil agus an taobh istigh le cuirtíní ón tagairt chéanna. Tháinig cáil ar an gcabhail seo tríd an scannán ó 1997, ach níl aon chruthúnas go raibh carr Carter mar sin. Tá suíomh an bhosca sa choimeádán seo, ar an deasbhord in aice leis an mballa trasna tosaigh, hipitéiseach freisin."],
 "Segundo o relatório britânico de 1912, a vante no convés D ficavam os alojamentos de 108 foguistas, com os lavatórios a ré, dos lados, e as duas escadas em espiral logo a ré, por onde eles desciam ao túnel e às caldeiras sem passar por áreas de passageiros. O tronco da escotilha de carga nº 1 atravessava esses alojamentos; na noite do naufrágio, por volta da meia-noite, a água já subia por ele. Os foguistas dormiam em beliches de ferro de dois níveis, com colchão de palha, e guardavam a roupa em armários e sacos. As refeições eram no refeitório do convés C. Aqui aparece parte dos beliches; divisões internas, acabamentos e a parede de vante (além dela a área está fechada) são reconstrução aproximada. Chega-se pelo topo das escadas em espiral ou pelo menu.": ["According to the British report of 1912, D Deck forward held the quarters of 108 firemen, with the washrooms aft at the sides and the two spiral staircases just aft, by which they went down to the passage and the boilers without passing through passenger areas. The trunk of no. 1 cargo hatch ran through these quarters; on the night of the sinking, around midnight, water was already rising through it. The firemen slept in two-tier iron bunks with straw mattresses and kept their clothes in lockers and bags. Meals were taken in the mess on C Deck. Part of the bunks is shown here; internal divisions, finishes and the forward wall (beyond it the area is closed) are an approximate reconstruction. It is reached from the top of the spiral stairs or from the menu.","Según el informe británico de 1912, a proa en la cubierta D estaban los alojamientos de 108 fogoneros, con los lavabos a popa, a los lados, y las dos escaleras de caracol justo a popa, por donde bajaban al túnel y a las calderas sin pasar por zonas de pasajeros. El tronco de la escotilla de carga n.º 1 atravesaba estos alojamientos; la noche del hundimiento, hacia la medianoche, el agua ya subía por él. Los fogoneros dormían en literas de hierro de dos niveles, con colchón de paja, y guardaban la ropa en taquillas y sacos. Las comidas eran en el comedor de la cubierta C. Aquí aparece parte de las literas; las divisiones internas, los acabados y la pared de proa (más allá la zona está cerrada) son una reconstrucción aproximada. Se llega por lo alto de las escaleras de caracol o desde el menú.","De réir thuarascáil na Breataine 1912, bhí lóistín 108 stócálaí chun tosaigh ar dheic D, leis na seomraí níocháin chun deiridh ar na taobhanna agus an dá staighre bíseach díreach taobh thiar, ar a ndeachaigh siad síos go dtí an tollán agus na coirí gan dul trí limistéir na bpaisinéirí. Rith stoc haiste lastais uimh. 1 tríd an lóistín seo; oíche an bháite, timpeall meán oíche, bhí uisce ag ardú tríd cheana. Chodail na stócálaithe i mbunanna iarainn dhá shraith le tochtanna tuí agus choinnigh siad a gcuid éadaí i gcófraí agus i málaí. Itheadh béilí sa seomra bia ar dheic C. Taispeántar cuid de na bunanna anseo; is atógáil gharbh iad na deighiltí inmheánacha, an chríochnú agus an balla tosaigh (ina dhiaidh tá an limistéar dúnta). Sroichtear é ó bharr na staighrí bíseacha nó ón roghchlár."],
 "Segundo o relatório britânico de 1912, sob o castelo de proa, no convés C, ficavam a cozinha da tripulação e os refeitórios dos marinheiros e dos foguistas. Os foguistas dormiam no convés D, logo abaixo, e subiam para comer; as refeições eram preparadas aqui, num fogão a carvão e em caldeirões a vapor, e passavam pelos passa-pratos para as mesas longas, com bancos, pratos e canecas de folha. O tronco da escotilha nº 1 sobe pelo meio. O mastro de proa atravessa a cozinha junto à parede de ré: dentro dele, a escada vertical de ferro citada no mesmo relatório sobe até a gávea; toque na abertura do mastro para subir. A posição de cada cômodo, o fogão dividido em duas metades ao lado do mastro, o lado e o formato da abertura, as escadas internas e a parede de vante são reconstrução; fora a escada do mastro, não há uma escada documentada até aqui, e a visita também é feita pelo menu.": ["According to the British report of 1912, under the forecastle on C Deck were the crew galley and the messes for the seamen and the firemen. The firemen slept on D Deck just below and came up to eat; meals were prepared here, on a coal range and in steam coppers, and passed through the serving hatches to long tables with benches, plates and tin mugs. The trunk of no. 1 hatch rises through the middle. The foremast passes through the galley next to the after wall: inside it, the iron vertical ladder mentioned in the same report climbs to the crow’s nest; tap the opening in the mast to climb up. The position of each room, the range split into two halves beside the mast, the side and shape of the opening, the internal stairs and the forward wall are reconstruction; apart from the mast ladder, there is no documented stair leading here, and the visit can also be made from the menu.","Según el informe británico de 1912, bajo el castillo de proa, en la cubierta C, estaban la cocina de la tripulación y los comedores de los marineros y de los fogoneros. Los fogoneros dormían en la cubierta D, justo debajo, y subían a comer; las comidas se preparaban aquí, en un fogón de carbón y en marmitas de vapor, y pasaban por las ventanillas a mesas largas con bancos, platos y tazas de hojalata. El tronco de la escotilla n.º 1 sube por el centro. El palo trinquete atraviesa la cocina junto a la pared de popa: dentro de él, la escalera vertical de hierro citada en el mismo informe sube hasta la cofa; toque la abertura del palo para subir. La posición de cada espacio, el fogón dividido en dos mitades junto al palo, el lado y la forma de la abertura, las escaleras internas y la pared de proa son reconstrucción; aparte de la escalera del palo, no hay una escalera documentada hasta aquí, y la visita también se hace desde el menú.","De réir thuarascáil na Breataine 1912, faoin réamhchaisleán ar dheic C bhí cistin na criú agus seomraí bia na mairnéalach agus na stócálaithe. Chodail na stócálaithe ar dheic D díreach thíos agus tháinig siad aníos chun ithe; ullmhaíodh na béilí anseo, ar sorn guail agus i bpotaí gaile, agus cuireadh trí na fuinneoga riartha iad chuig boird fhada le binsí, plátaí agus mugaí stáin. Éiríonn stoc haiste uimh. 1 tríd an lár. Téann an crann tosaigh tríd an gcistin in aice leis an mballa deiridh: istigh ann, éiríonn an dréimire ingearach iarainn a luaitear sa tuarascáil chéanna go nead na préachóige; tapáil an oscailt sa chrann chun dul suas. Is atógáil iad suíomh gach seomra, an sorn roinnte ina dhá leath le hais an chrainn, taobh agus cruth na hoscailte, na staighrí inmheánacha agus an balla tosaigh; seachas dréimire an chrainn, níl aon staighre doiciméadaithe go dtí seo, agus is féidir an chuairt a dhéanamh ón roghchlár freisin."],
 "Os molinetes e cabrestantes do castelo de proa não tinham motor no próprio convés: as máquinas a vapor da Napier Brothers ficavam embaixo, no convés C, e transmitiam o movimento por eixos verticais. Ao recolher a âncora, a coroa do molinete puxava a amarra, que descia pelos tubos de corrente até os paióis. Aqui também fica o carretel do cabo de aço usado com a âncora central, que era içada por um guindaste manual do castelo. Ao baixar ou recolher a âncora, as amarras correm aqui embaixo ao mesmo tempo. Chega-se a pé pelos refeitórios. Forma e posição exatas das máquinas, o caminho das amarras dentro da sala, as passagens, as tubulações e a parede de vante são reconstrução.": ["The windlasses and capstans on the forecastle had no engine on that deck: the Napier Brothers steam engines were below, on C Deck, and drove them through vertical shafts. When the anchor was weighed, the windlass gypsy hauled in the cable, which ran down the chain pipes to the lockers. Here too is the reel of steel wire used with the centre anchor, which was hoisted by a hand crane on the forecastle. When the anchor is let go or weighed, the cables run down here at the same time. The room is reached on foot through the messes. The exact shape and position of the engines, the path of the cables inside the room, the passages, the piping and the forward wall are reconstruction.","Los molinetes y cabrestantes del castillo de proa no tenían motor en la propia cubierta: las máquinas de vapor de Napier Brothers estaban debajo, en la cubierta C, y transmitían el movimiento por ejes verticales. Al levar el ancla, el barbotén del molinete tiraba de la cadena, que bajaba por los escobenes de cubierta hasta las cajas de cadenas. Aquí está también el carrete del cable de acero usado con el ancla central, que se izaba con una grúa manual del castillo. Al fondear o levar el ancla, las cadenas corren aquí abajo al mismo tiempo. Se llega a pie por los comedores. La forma y posición exactas de las máquinas, el recorrido de las cadenas dentro de la sala, los pasos, las tuberías y el mamparo de proa son reconstrucción.","Ní raibh inneall ar an deic féin ag tochrais agus caipstain an réamhchaisleáin: bhí innill ghaile Napier Brothers thíos ar dheic C agus thiomáin siad iad trí sheaftaí ingearacha. Nuair a tógadh an ancaire, tharraing roth an tochrais an slabhra isteach, a chuaigh síos trí phíopaí an tslabhra go dtí na cófraí. Anseo freisin tá ríl an chábla cruach a úsáideadh leis an ancaire láir, a ardaíodh le craein láimhe ar an réamhchaisleán. Nuair a ligtear síos nó a thógtar an t-ancaire, ritheann na slabhraí anseo thíos ag an am céanna. Sroichtear an seomra de shiúl na gcos trí na seomraí bia. Is athchruthú iad cruth agus suíomh cruinn na n-inneall, bealach na slabhraí sa seomra, na pasáistí, na píopaí agus an balla tosaigh."],
 "Sob o tombadilho ficava a entrada principal da 3ª classe, com a escada que descia até o convés G. A ré dela, lado a lado, a sala geral (boreste), com paredes de pinho pintado de branco e bancos, onde as famílias passavam o dia, e a sala de fumar (bombordo), dos homens. As duas salas são os cenários já existentes do museu, agora encaixados no lugar delas no navio. As fontes divergem quanto ao nome do convés (o relatório britânico fala em convés B; os planos e a Encyclopedia Titanica, em convés C). Dimensões, a posição das portas entre a entrada e as salas e os acabamentos são reconstrução.": ["Under the poop deck was the main third-class entrance, with the stair leading down to G Deck. Aft of it, side by side, were the general room (starboard), with white-painted pine walls and benches, where families spent the day, and the smoking room (port), for the men. Both rooms are the museum’s existing scenes, now fitted into their place on the ship. Sources differ on the name of the deck (the British report says B Deck; the plans and Encyclopedia Titanica, C Deck). Dimensions, the position of the doors between the entrance and the rooms, and the finishes are reconstruction.","Bajo la toldilla estaba la entrada principal de tercera clase, con la escalera que bajaba hasta la cubierta G. A popa de ella, una junto a otra, la sala general (estribor), con paredes de pino pintado de blanco y bancos, donde las familias pasaban el día, y el salón de fumar (babor), de los hombres. Las dos salas son los escenarios ya existentes del museo, ahora encajados en su lugar en el barco. Las fuentes discrepan sobre el nombre de la cubierta (el informe británico habla de cubierta B; los planos y la Encyclopedia Titanica, de cubierta C). Las dimensiones, la posición de las puertas entre la entrada y las salas y los acabados son reconstrucción.","Faoin deic deiridh bhí príomhbhealach isteach an tríú grád, leis an staighre síos go deic G. Taobh thiar de, taobh le taobh, bhí an seomra ginearálta (deis), le ballaí péine péinteáilte bán agus binsí, áit ar chaith teaghlaigh an lá, agus an seomra tobac (clé), do na fir. Is iad an dá sheomra radhairc atá ag an músaem cheana, curtha anois ina n-áit ar an long. Ní réitíonn na foinsí ar ainm an deic (deir tuarascáil na Breataine deic B; na pleananna agus Encyclopedia Titanica, deic C). Is atógáil iad na toisí, suíomh na ndoirse idir an bealach isteach agus na seomraí, agus an chríochnú."],
 "Na ponta da popa, sob o tombadilho, ficava o aparelho de governo do tipo Wilson-Pirrie, construído pela Harland & Wolff: dois conjuntos de máquinas a vapor verticais de três cilindros (um de reserva) moviam, por pinhões e engrenagens cônicas, um grande setor com molas preso à cana, na cabeça da madre do leme. A roda da ponte comandava as máquinas à distância pelo telemotor. Se as duas falhassem, o leme podia ser ligado aos cabrestantes por cabos de aço. Não era área de passageiros: a visita é pelo menu ou pela escada de emergência do túnel dos eixos. Desenho e posição das peças são reconstrução.": ["At the very stern, under the poop deck, was the Wilson-Pirrie steering gear built by Harland & Wolff: two sets of vertical three-cylinder steam engines (one in reserve) drove, through pinions and bevel gears, a large spring-loaded quadrant fixed to the tiller at the head of the rudder stock. The wheel on the bridge controlled the engines remotely through the telemotor. If both failed, the rudder could be connected to the capstans by steel wires. It was not a passenger area: the visit is from the menu or up the emergency ladder from the shaft tunnel. The design and position of the parts are reconstruction.","En el extremo de la popa, bajo la toldilla, estaba el aparato de gobierno tipo Wilson-Pirrie, construido por Harland & Wolff: dos juegos de máquinas de vapor verticales de tres cilindros (uno de reserva) movían, mediante piñones y engranajes cónicos, un gran sector con muelles unido a la caña, en la cabeza de la mecha del timón. La rueda del puente mandaba las máquinas a distancia por el telemotor. Si ambas fallaban, el timón podía conectarse a los cabrestantes con cables de acero. No era zona de pasajeros: la visita es desde el menú o por la escalera de emergencia del túnel de los ejes. El diseño y la posición de las piezas son reconstrucción.","Ag fíordheireadh na loinge, faoin deic deiridh, bhí gléas stiúrtha Wilson-Pirrie a thóg Harland & Wolff: thiomáin dhá shraith d’innill ghaile ingearacha trí sorcóir (ceann amháin i gcúltaca), trí phiniúin agus giaranna beibhil, ceathrú mór le spriongaí ceangailte den halmadóir ag barr ais na stiúrach. Rialaigh an roth ar an droichead na hinnill ó chian tríd an teileamótar. Dá dteipfeadh ar an dá cheann, d’fhéadfaí an stiúir a cheangal de na caipstain le cáblaí cruach. Níorbh limistéar paisinéirí é: is ón roghchlár a dhéantar an chuairt nó ón dréimire éigeandála i dtollán na seaftaí. Is atógáil iad dearadh agus suíomh na bpíosaí."],
 "Escadaria (convés E ao dos Botes)": ["Staircase (E Deck to Boat Deck)","Escalera (cubierta E a la de Botes)","Staighre (deic E go deic na mBád)"],
 "Máquinas do molinete e amarras": ["Windlass engines and cables","Máquinas del molinete y cadenas","Innill an unlais agus slabhraí"],
 "Tubos dos escovéns e hastes das âncoras": ["Hawse pipes and anchor shanks","Tubos de los escobenes y cañas de las anclas","Píopaí haise agus cosa na n-ancairí"],
 "Popa · escada da 3ª classe": ["Stern · third-class stair","Popa · escalera de tercera clase","Deireadh · staighre an tríú grád"],
 "Proa · escovéns das âncoras": ["Bow · anchor hawse pipes","Proa · escobenes de las anclas","Tosach · píopaí haise na n-ancairí"],
 "Proa · sala das lanternas": ["Bow · lamp room","Proa · sala de faroles","Tosach · seomra na lampaí"],
 "Sala das lanternas": ["Lamp room","Sala de faroles","Seomra na lampaí"],
 "Camarote do prático": ["Harbour pilot’s cabin","Camarote del práctico","Cábán an phíolóta"],
 "Entrar no camarote": ["Enter the cabin","Entrar en el camarote","Téigh isteach sa chábán"],
 "Teto da casa dos oficiais": ["Roof of the officers’ house","Techo de la casa de los oficiales","Díon theach na n-oifigeach"],
 "Subir ao teto": ["Climb to the roof","Subir al techo","Téigh suas ar an díon"],
 "Escada da chaminé": ["Funnel ladder","Escala de la chimenea","Dréimire an tsimléir"],
 "Alto da chaminé": ["Top of the funnel","Alto de la chimenea","Barr an tsimléir"],
 "A porta na antepara de ré da casa do leme abre para o camarote do prático do porto. O prático era o piloto local: conhecia os canais e as marés e orientava o comandante na entrada e na saída do porto. Ele não segurava o timão, tarefa do quartel-mestre, nem substituía o comandante, que continuava responsável pelo navio. A planta mostra um camarote pequeno, de 8 pés (2,44 m) de largura, com cama com gavetas, guarda-roupa, lavatório dobrável e assento. Era interno, sem vista para o mar: a única janela, na antepara de ré, abria para o duto dos ventiladores e deixava entrar claridade e ar. O vidro fosco é provável, não confirmado. O comprimento da sala, as cores, a cortina, o tapete e o desenho dos móveis são reconstrução, por comparação com os do prático do Olympic.": ["The door in the after bulkhead of the wheelhouse opens into the harbour pilot’s cabin. The pilot was a local expert: they knew the channels and tides and advised the captain when entering and leaving port. The pilot did not hold the wheel, which was the quartermaster’s task, nor replace the captain, who remained responsible for the ship. The plan shows a small cabin, 8 feet (2.44 m) wide, with a bed with drawers, a wardrobe, a folding washbasin and a seat. It was an inside cabin with no sea view: its only window, in the after bulkhead, opened into the fan trunk and let in light and air. Obscured glass is likely, not confirmed. The length of the room, the colours, the curtain, the rug and the design of the furniture are a reconstruction, by comparison with the pilot’s furniture of the Olympic.","La puerta del mamparo de popa de la timonera se abre al camarote del práctico del puerto. El práctico era el piloto local: conocía los canales y las mareas y asesoraba al capitán al entrar y salir del puerto. No llevaba el timón, tarea del cabo de mar, ni sustituía al capitán, que seguía siendo responsable del barco. El plano muestra un camarote pequeño, de 8 pies (2,44 m) de ancho, con cama con cajones, armario, lavabo plegable y asiento. Era interior, sin vista al mar: su única ventana, en el mamparo de popa, daba al conducto de los ventiladores y dejaba entrar claridad y aire. El vidrio esmerilado es probable, no confirmado. El largo de la sala, los colores, la cortina, la alfombra y el diseño de los muebles son una reconstrucción, por comparación con los del práctico del Olympic.","Osclaíonn an doras i mballa deiridh theach na stiúrach isteach i gcábán phíolóta an chuain. Saineolaí áitiúil ba ea an píolóta: bhí eolas aige nó aici ar na bealaí agus ar na taoidí, agus thug comhairle don chaptaen ag teacht isteach sa chuan agus ag imeacht as. Ní raibh an roth stiúrtha ina chúram, obair an cheathrúmháistir, ná níor ghlac áit an chaptaein, a bhí freagrach as an long i gcónaí. Taispeánann an plean cábán beag, 8 dtroithe (2.44 m) ar leithead, le leaba le tarraiceáin, vardrús, báisín infhillte agus suíochán. Cábán istigh a bhí ann, gan radharc ar an bhfarraige: d'oscail an t-aon fhuinneog, sa bhalla deiridh, isteach i nduchta na ngaothrán agus lig sí solas agus aer isteach. Is dócha gur gloine dhoiléir a bhí inti, ach níl sé dearbhaithe. Is athchruthú iad fad an tseomra, na dathanna, an cuirtín, an ruga agus dearadh an troscáin, i gcomparáid le troscán phíolóta an Olympic."],
 "O teto da casa dos oficiais, junto à primeira chaminé, guardava dois botes dobráveis, o A e o B, que a tripulação ainda tentava soltar quando o navio afundou. As escadas de mão ao lado da casa do leme levam até aqui, e a escada da chaminé sobe quase até a boca do tubo. Para subir ou descer, toque na escada ou ande contra ela. As escadas são as do modelo 3D; o lugar exato e o uso de cada uma não foram confirmados em documento.": ["The roof of the officers’ house, beside the first funnel, held two collapsible boats, A and B, which the crew were still trying to free when the ship sank. The ladders beside the wheelhouse lead up here, and the funnel ladder climbs almost to the top of the funnel. To go up or down, tap the ladder or walk against it. The ladders are those of the 3D model; the exact place and use of each one have not been confirmed in a document.","El techo de la casa de los oficiales, junto a la primera chimenea, guardaba dos botes plegables, el A y el B, que la tripulación aún intentaba soltar cuando el barco se hundió. Las escalas junto a la timonera llegan hasta aquí, y la escala de la chimenea sube casi hasta su boca. Para subir o bajar, toque la escala o camine contra ella. Las escalas son las del modelo 3D; el lugar exacto y el uso de cada una no se han confirmado en un documento.","Ar dhíon theach na n-oifigeach, in aice leis an gcéad simléar, bhí dhá bhád infhillte, A agus B, a raibh an criú fós ag iarraidh a scaoileadh nuair a chuaigh an long go tóin poill. Tagann na dréimirí in aice le teach na stiúrach aníos anseo, agus téann dréimire an tsimléir beagnach go dtí a bharr. Le dul suas nó síos, tapáil an dréimire nó siúil ina choinne. Is iad dréimirí an mhúnla 3D iad; níor deimhníodh áit chruinn ná úsáid gach ceann acu i ndoiciméad."],
 "Sala das lanternas (convés C, proa)": ["Lamp room (C Deck, bow)","Sala de faroles (cubierta C, proa)","Seomra na lampaí (deic C, tosach)"],
 "Entrar na sala": ["Enter the room","Entrar en la sala","Téigh isteach sa seomra"],
 "O relatório britânico de 1912 põe a sala das lanternas a bombordo, no extremo de ré do castelo de proa, com porta para o convés. Era o lugar de trabalho de Samuel Hemming, o encarregado das luzes. No inquérito americano, Hemming contou que as lanternas dos botes ficavam todas aqui, num compartimento só para elas, e não nos botes: eram quadradas, com cerca de 25 cm de altura, e queimavam óleo de colza (os 15 cm de lado são sugestão do senador, que Hemming não confirmou). Na noite do naufrágio, por ordem do comandante, acendeu as lanternas e as levou ao convés, quatro de cada vez, duas em cada mão; alguns botes já tinham descido. No inquérito britânico, disse que levou catorze, cheias de óleo e já acesas. Contou ainda que a bordo não havia lanternas avulsas: cada uma tinha o seu uso. Toque em cada lanterna para acendê-la ou apagá-la. As medidas da sala, o ponto exato da porta na antepara, a estante, a bancada, o desenho das lanternas e o resto do equipamento, com as três de globo e as luzes de navegação de reserva, são reconstrução. Não foi localizada fotografia do acabamento interior: o aço pintado, as juntas e os rebites discretos representam uma solução construtiva plausível para o compartimento técnico de 1912, sem acrescentar janelas não documentadas.": ["The 1912 British report places the lamp room on the port side, at the extreme after end of the forecastle, opening on to the deck. It was the workplace of Samuel Hemming, the lamp trimmer. At the American inquiry Hemming said the lifeboat lamps were all kept here, in a special compartment, and not in the boats: they were square, about 10 inches high, and burned colza oil (the 6-inch width was the senator’s suggestion, which Hemming did not confirm). On the night of the sinking, by order of the captain, Hemming lit the lamps and carried them up on deck four at a time, two in each hand; several boats had already gone. At the British inquiry he said he took up fourteen, full of oil and already lit. He also said there were no spare handy lamps on board: each one had its own purpose. Tap each lamp to light it or put it out. The size of the room, the exact place of the door in the bulkhead, the rack, the bench, the design of the lamps and the other equipment, including the three globe lamps and the spare navigation lights, are a reconstruction. No photograph of the interior finish was found: the painted steel, the seams and the discreet rivets are a plausible construction for a 1912 service room, with no undocumented windows added.","El informe británico de 1912 sitúa la sala de faroles a babor, en el extremo de popa del castillo de proa, con puerta a la cubierta. Era el lugar de trabajo de Samuel Hemming, a cargo de las luces. En la investigación estadounidense, Hemming contó que los faroles de los botes se guardaban todos aquí, en un compartimento propio, y no en los botes: eran cuadrados, de unos 25 cm de alto, y quemaban aceite de colza (los 15 cm de lado son una sugerencia del senador que Hemming no confirmó). La noche del naufragio, por orden del capitán, encendió los faroles y los llevó a cubierta de cuatro en cuatro, dos en cada mano; algunos botes ya habían bajado. En la investigación británica dijo que subió catorce, llenos de aceite y ya encendidos. Contó además que a bordo no había faroles sueltos: cada uno tenía su uso. Toca cada farol para encenderlo o apagarlo. Las medidas de la sala, el punto exacto de la puerta en el mamparo, el estante, el banco, el diseño de los faroles y el resto del equipo, con los tres de globo y las luces de navegación de reserva, son una reconstrucción. No se localizó ninguna fotografía del acabado interior: el acero pintado, las juntas y los remaches discretos son una solución constructiva plausible para un local técnico de 1912, sin añadir ventanas no documentadas.","Cuireann tuarascáil na Breataine ó 1912 seomra na lampaí ar thaobh na clé, ag fíorcheann deiridh an chaisleáin tosaigh, le doras amach ar an deic. Ba é seo áit oibre Samuel Hemming, a bhí i bhfeighil na lampaí. Ag an bhfiosrúchán Meiriceánach dúirt Hemming go gcoinnítí lampaí na mbád tarrthála go léir anseo, in urrann ar leith, agus ní sna báid: bhí siad cearnógach, thart ar 25 cm ar airde, agus dhóigh siad ola cholza (moladh ón seanadóir is ea an leithead 15 cm, nár dhearbhaigh Hemming). Oíche an longbhriste, ar ordú an chaptaein, las Hemming na lampaí agus thug suas ar deic iad ceithre cinn san am, dhá cheann i ngach lámh; bhí roinnt bád imithe cheana. Ag an bhfiosrúchán Briotanach dúirt sé gur thug sé ceithre cinn déag suas, lán d'ola agus lasta cheana. Dúirt sé freisin nach raibh aon lampaí breise ar bord: bhí a úsáid féin ag gach ceann. Tapáil ar gach lampa chun é a lasadh nó a mhúchadh. Is athchruthú iad toisí an tseomra, áit bheacht an dorais, an tseilf, an binse, dearadh na lampaí agus an trealamh eile, na trí lampa cruinne agus na soilse loingseoireachta breise san áireamh. Níor aimsíodh aon ghrianghraf den bhailchríoch istigh: is réiteach tógála inchreidte do sheomra seirbhíse ó 1912 iad an chruach phéinteáilte, na siúntaí agus na seamanna discréideacha, gan fuinneoga gan doiciméadú a chur leis."],
 "Proa · entrada sob o castelo": ["Bow · entrance under the forecastle","Proa · entrada bajo el castillo","Tosach · bealach isteach faoin gcaisleán"],
 "Escadaria da 2ª classe (convés E ao convés dos Botes)": ["Second-class staircase (E Deck to Boat Deck)","Escalera de segunda clase (cubierta E a la de Botes)","Staighre an dara grád (deic E go deic na mBád)"],
 "Escadaria da 2ª classe": ["Second-class staircase","Escalera de segunda clase","Staighre an dara grád"],
 "Convés dos Botes (bombordo)": ["Boat Deck (port)","Cubierta de Botes (babor)","Deic na mBád (clébhord)"],
 "Convés dos Botes (boreste)": ["Boat Deck (starboard)","Cubierta de Botes (estribor)","Deic na mBád (deasbhord)"],
 "Casa de máquinas (escadas de serviço)": ["Engine room (service ladders)","Sala de máquinas (escalas de servicio)","Seomra na n-inneall (dréimirí seirbhíse)"],
 "Escada da 3ª classe (popa)": ["Third-class stair (stern)","Escalera de tercera clase (popa)","Staighre an tríú grád (deireadh)"],
 "1ª classe (porta de emergência)": ["First class (emergency door)","Primera clase (puerta de emergencia)","An chéad ghrád (doras éigeandála)"],
 "Convés da proa": ["Bow deck","Cubierta de proa","Deic an tosaigh"],
 "Convés da popa": ["Stern deck","Cubierta de popa","Deic an deiridh"],
 "Castelo de proa · refeitórios": ["Forecastle · messes","Castillo de proa · comedores","Caisleán tosaigh · seomraí bia"],
 "Entrada da 1ª classe": ["First-class entrance","Entrada de primera clase","Bealach isteach an chéad ghráid"],
 "Entrada da 3ª classe": ["Third-class entrance","Entrada de tercera clase","Bealach isteach an tríú grád"],
 "A escadaria de vante da 2ª classe tinha um elevador que descia do convés dos Botes ao convés F.": ["The forward second-class staircase had a lift running from the Boat Deck down to F Deck.","La escalera de proa de segunda clase tenía un ascensor que bajaba de la cubierta de Botes a la F.","Bhí ardaitheoir ag staighre tosaigh an dara grád a chuaigh ó dheic na mBád síos go deic F."],
 "A viagem é uma transição do museu, com indicador de andar. O patamar do convés F não foi montado.": ["The ride is a museum transition with a floor indicator. The F Deck landing has not been built.","El viaje es una transición del museo, con indicador de piso. El rellano de la cubierta F no se ha montado.","Is trasdul músaeim é an turas, le táscaire urláir. Níor tógadh ceann staighre dheic F."],
 "Alojamento dos foguistas": ["Firemen’s quarters","Alojamiento de los fogoneros","Lóistín na stócálaithe"],
 "Escada do mastro de proa": ["Foremast ladder","Escalera del palo trinquete","Dréimire an chrainn tosaigh"],
 "Descer pela escada do mastro": ["Climb down the mast ladder","Bajar por la escalera del palo","Téigh síos dréimire an chrainn"],
 "Escada do mastro: toque para subir à gávea": ["Mast ladder: tap to climb to the crow’s nest","Escalera del palo: toque para subir a la cofa","Dréimire an chrainn: tapáil chun dul suas go nead na préachóige"],
 "Toque na tela para acelerar": ["Tap the screen to speed up","Toque la pantalla para acelerar","Tapáil an scáileán chun dul níos tapúla"],
 "Ponte e asa de bombordo": ["Bridge and port wing","Puente y alerón de babor","An droichead agus an sciathán ar chlé"],
 "Ponte e asa de boreste": ["Bridge and starboard wing","Puente y alerón de estribor","An droichead agus an sciathán ar dheis"],
 "Estação Marconi": ["Marconi station","Estación Marconi","Stáisiún Marconi"],
 "Dicas de navegação": ["Navigation tips","Consejos de navegación","Leideanna nascleanúna"],
 "Use as setas ou W A S D para se mover.": ["Use the arrow keys or W A S D to move.","Usa las flechas o W A S D para moverte.","Úsáid na saigheada nó W A S D chun bogadh."],
 "Use o mouse para movimentar a câmera.": ["Use the mouse to move the camera.","Usa el ratón para mover la cámara.","Úsáid an luch chun an ceamara a bhogadh."],
 "Use o controle à esquerda para se mover.": ["Use the control on the left to move.","Usa el control de la izquierda para moverte.","Úsáid an rialtán ar chlé chun bogadh."],
 "Arraste o dedo para movimentar a câmera.": ["Drag your finger to move the camera.","Desliza el dedo para mover la cámara.","Tarraing do mhéar chun an ceamara a bhogadh."],
 "Use as setas para andar": ["Use the arrow keys to walk","Use las flechas para caminar","Úsáid na saigheada chun siúl"],
 "Corredor dos oficiais": ["Officers’ corridor","Pasillo de los oficiales","Pasáiste na n-oifigeach"],
 "Guindaste elétrico": ["Electric crane","Grúa eléctrica","Crann tógála leictreach"],
 "Girar para a esquerda": ["Turn left","Girar a la izquierda","Cas ar chlé"],
 "Girar para a direita": ["Turn right","Girar a la derecha","Cas ar dheis"],
 "Subir o gancho": ["Raise the hook","Subir el gancho","Ardaigh an crúca"],
 "Descer o gancho": ["Lower the hook","Bajar el gancho","Ísligh an crúca"],
 "Exterior": ["Exterior","Exterior","Taobh amuigh"],
 "Interior": ["Interior","Interior","Taobh istigh"],
 "Gancho": ["Hook","Gancho","Crúca"],
 "Parado": ["Stopped","Parada","Stoptha"],
 "Girando": ["Turning","Girando","Ag casadh"],
 "Girando e içando": ["Turning and hoisting","Girando e izando","Ag casadh agus ag ardú"],
 "Subindo o gancho": ["Raising the hook","Subiendo el gancho","Ag ardú an chrúca"],
 "Descendo o gancho": ["Lowering the hook","Bajando el gancho","Ag ísliú an chrúca"],
 "Erguendo a lança": ["Raising the jib","Levantando la pluma","Ag ardú an chrainn"],
 "Operação do guindaste": ["Crane operation","Manejo de la grúa","Oibriú an chrainn tógála"],
 "Câmera": ["Camera","Cámara","Ceamara"],
 "Bússola do passadiço": ["Bridge compass","Compás del puente","Compás an droichid"],
 "Bússola da casa do leme": ["Wheelhouse compass","Compás de la timonera","Compás theach na stiúrach"],
 "Bússola da ponte de atracação": ["Docking bridge compass","Compás del puente de atraque","Compás an droichid dugála"],
 "Rumo magnético": ["Magnetic heading","Rumbo magnético","Treo maighnéadach"],
 "Rumo verdadeiro": ["True heading","Rumbo verdadero","Fíorthreo"],
 "Rumo e direção": ["Heading and direction","Rumbo y dirección","Cúrsa agus treo"],
 "Timão e leme": ["Wheel and rudder","Rueda y timón","Roth agus stiúir"],
 "Propulsão e velocidade": ["Propulsion and speed","Propulsión y velocidad","Tiomáint agus luas"],
 "Instrumentos de navegação": ["Navigation instruments","Instrumentos de navegación","Ionstraimí loingseoireachta"],
 "Visualizações externas": ["Outside views","Vistas exteriores","Radhairc ón taobh amuigh"],
 "Informações históricas e técnicas": ["Historical and technical notes","Información histórica y técnica","Eolas stairiúil agus teicniúil"],
 "magnético": ["magnetic","magnético","maighnéadach"],
 "giro por minuto": ["turn per minute","giro por minuto","casadh sa nóiméad"],
 "Bombordo": ["Port","Babor","Clébhord"],
 "Boreste": ["Starboard","Estribor","Deasbhord"],
 "central, da turbina": ["centre, turbine","central, de la turbina","lár, tuirbín"],
 "nós": ["knots","nudos","muirmhíle"],
 "timão e telégrafos, a pé": ["wheel and telegraphs, on foot","rueda y telégrafos, a pie","roth agus teileagraif, de shiúl"],
 "Ir": ["Go","Ir","Téigh"],
 "dentro da bitácula": ["inside the binnacle","dentro de la bitácora","istigh sa bhinneacal"],
 "Bússola padrão": ["Standard compass","Compás magistral","Compás caighdeánach"],
 "Kelvin, no alto do navio": ["Kelvin, at the top of the ship","Kelvin, en lo alto del barco","Kelvin, ar bharr na loinge"],
 "proa, por fora": ["bow, from outside","proa, por fuera","tosach, ón taobh amuigh"],
 "Hélices e leme": ["Propellers and rudder","Hélices y timón","Liáin agus stiúir"],
 "popa, por fora": ["stern, from outside","popa, por fuera","deireadh, ón taobh amuigh"],
 "frente do navio, por fora": ["front of the ship, from outside","frente del barco, por fuera","tosach na loinge, ón taobh amuigh"],
 "O rumo magnético é o que as bússolas de bordo mostram. A diferença para o verdadeiro, de 24° para oeste, é a declinação estimada para abril de 1912.": ["The magnetic heading is what the ship’s compasses show. The difference from true, 24° west, is the variation estimated for April 1912.","El rumbo magnético es el que muestran los compases de a bordo. La diferencia con el verdadero, de 24° al oeste, es la declinación estimada para abril de 1912.","Is é an treo maighnéadach a thaispeánann compáis na loinge. Is é an difríocht ón bhfíorthreo, 24° siar, an diall a mheastar d’Aibreán 1912."],
 "Os dois hélices laterais eram movidos pelas máquinas alternativas; o central, pela turbina, só avante. Rotações estimadas pela simulação.": ["The two wing propellers were driven by the reciprocating engines; the centre one by the turbine, ahead only. Revolutions are estimated by the simulation.","Las dos hélices laterales eran movidas por las máquinas alternativas; la central, por la turbina, solo avante. Revoluciones estimadas por la simulación.","Thiomáin na hinnill chómhalartacha an dá lián taoibh; thiomáin an tuirbín an lián láir, chun tosaigh amháin. Is meastachán ón insamhladh iad na casaí."]
};
const codes=['en','es','ga'], supported=['pt',...codes];
function auto(){let z='';try{z=Intl.DateTimeFormat().resolvedOptions().timeZone||'';}catch(_){}
 if(z==='Europe/Dublin')return 'ga';
 if(/^(America\/(Sao_Paulo|Bahia|Belem|Recife|Fortaleza|Maceio|Araguaina|Cuiaba|Campo_Grande|Manaus|Porto_Velho|Boa_Vista|Rio_Branco|Santarem|Noronha)|Europe\/Lisbon|Atlantic\/Azores|Atlantic\/Madeira)$/.test(z))return 'pt';
 if(/^(Europe\/Madrid|Africa\/Ceuta|Atlantic\/Canary|America\/(Argentina\/.*|Mexico_City|Cancun|Chihuahua|Monterrey|Merida|Mazatlan|Hermosillo|Tijuana|Matamoros|Ojinaga|Bahia_Banderas|Bogota|Lima|Santiago|Punta_Arenas|Caracas|Guayaquil|La_Paz|Asuncion|Montevideo|Panama|Costa_Rica|Guatemala|El_Salvador|Tegucigalpa|Managua|Havana|Santo_Domingo|Puerto_Rico))$/.test(z))return 'es';
 for(const l of navigator.languages||[navigator.language]){const c=String(l).toLowerCase().split('-')[0];if(supported.includes(c))return c;}return 'en';
}
let choice='auto';try{const saved=localStorage.getItem('titanic.locale');if(supported.includes(saved))choice=saved;}catch(_){}
/* Approximate country polygons: Natural Earth 1:110m, public domain.
   https://github.com/nvkelso/natural-earth-vector/blob/master/geojson/ne_110m_admin_0_countries.geojson */
const regions=[["es",[[[[-68.634,-52.636],[-68.25,-53.1],[-67.75,-53.85],[-66.45,-54.45],[-65.05,-54.7],[-65.5,-55.2],[-66.45,-55.25],[-66.96,-54.897],[-67.562,-54.87],[-68.633,-54.87],[-68.634,-52.636]]],[[[-57.625,-30.216],[-57.875,-31.017],[-58.142,-32.045],[-58.133,-33.041],[-58.35,-33.263],[-58.427,-33.909],[-58.495,-34.431],[-57.226,-35.288],[-57.362,-35.977],[-56.737,-36.413],[-56.788,-36.902],[-57.749,-38.184],[-59.232,-38.72],[-61.237,-38.928],[-62.336,-38.828],[-62.126,-39.424],[-62.331,-40.173],[-62.146,-40.677],[-62.746,-41.029],[-63.77,-41.167],[-64.732,-40.803],[-65.118,-41.064],[-64.979,-42.058],[-64.303,-42.359],[-63.756,-42.044],[-63.458,-42.563],[-64.379,-42.874],[-65.182,-43.495],[-65.329,-44.501],[-65.565,-45.037],[-66.51,-45.04],[-67.294,-45.552],[-67.581,-46.302],[-66.597,-47.034],[-65.641,-47.236],[-65.985,-48.133],[-67.166,-48.697],[-67.816,-49.87],[-68.729,-50.264],[-69.139,-50.733],[-68.816,-51.771],[-68.15,-52.35],[-68.572,-52.299],[-69.498,-52.143],[-71.915,-52.009],[-72.329,-51.426],[-72.31,-50.677],[-72.976,-50.741],[-73.328,-50.379],[-73.415,-49.318],[-72.648,-48.879],[-72.331,-48.244],[-72.447,-47.739],[-71.917,-46.885],[-71.552,-45.561],[-71.659,-44.974],[-71.223,-44.784],[-71.33,-44.408],[-71.794,-44.207],[-71.464,-43.788],[-71.915,-43.409],[-72.149,-42.255],[-71.747,-42.051],[-71.916,-40.832],[-71.681,-39.808],[-71.414,-38.916],[-70.815,-38.553],[-71.119,-37.577],[-71.122,-36.658],[-70.365,-36.005],[-70.388,-35.17],[-69.817,-34.194],[-69.815,-33.274],[-70.074,-33.091],[-70.535,-31.365],[-69.919,-30.336],[-70.014,-29.368],[-69.656,-28.459],[-69.001,-27.521],[-68.296,-26.899],[-68.595,-26.507],[-68.386,-26.185],[-68.418,-24.519],[-67.328,-24.025],[-66.985,-22.986],[-67.107,-22.736],[-66.273,-21.832],[-64.965,-22.076],[-64.377,-22.798],[-63.987,-21.994],[-62.846,-22.035],[-62.685,-22.249],[-60.847,-23.881],[-60.029,-24.033],[-58.807,-24.771],[-57.777,-25.162],[-57.634,-25.604],[-58.618,-27.124],[-57.61,-27.396],[-56.487,-27.548],[-55.696,-27.388],[-54.789,-26.622],[-54.625,-25.739],[-54.13,-25.548],[-53.628,-26.125],[-53.649,-26.923],[-54.491,-27.475],[-55.162,-27.882],[-56.291,-28.853],[-57.625,-30.216]]]]],["es",[[[[-68.634,-52.636],[-68.633,-54.87],[-67.562,-54.87],[-66.96,-54.897],[-67.291,-55.301],[-68.149,-55.612],[-68.64,-55.58],[-69.232,-55.499],[-69.958,-55.198],[-71.006,-55.054],[-72.264,-54.495],[-73.285,-53.958],[-74.663,-52.837],[-73.838,-53.047],[-72.434,-53.715],[-71.108,-54.074],[-70.592,-53.616],[-70.267,-52.931],[-69.346,-52.518],[-68.634,-52.636]]],[[[-69.59,-17.58],[-69.1,-18.26],[-68.967,-18.982],[-68.442,-19.405],[-68.757,-20.373],[-68.22,-21.494],[-67.828,-22.873],[-67.107,-22.736],[-66.985,-22.986],[-67.328,-24.025],[-68.418,-24.519],[-68.386,-26.185],[-68.595,-26.507],[-68.296,-26.899],[-69.001,-27.521],[-69.656,-28.459],[-70.014,-29.368],[-69.919,-30.336],[-70.535,-31.365],[-70.074,-33.091],[-69.815,-33.274],[-69.817,-34.194],[-70.388,-35.17],[-70.365,-36.005],[-71.122,-36.658],[-71.119,-37.577],[-70.815,-38.553],[-71.414,-38.916],[-71.681,-39.808],[-71.916,-40.832],[-71.747,-42.051],[-72.149,-42.255],[-71.915,-43.409],[-71.464,-43.788],[-71.794,-44.207],[-71.33,-44.408],[-71.223,-44.784],[-71.659,-44.974],[-71.552,-45.561],[-71.917,-46.885],[-72.447,-47.739],[-72.331,-48.244],[-72.648,-48.879],[-73.415,-49.318],[-73.328,-50.379],[-72.976,-50.741],[-72.31,-50.677],[-72.329,-51.426],[-71.915,-52.009],[-69.498,-52.143],[-68.572,-52.299],[-69.461,-52.292],[-69.943,-52.538],[-70.845,-52.899],[-71.006,-53.833],[-71.43,-53.856],[-72.558,-53.531],[-73.703,-52.835],[-73.703,-52.835],[-74.947,-52.263],[-75.26,-51.629],[-74.977,-51.043],[-75.48,-50.378],[-75.608,-48.674],[-75.183,-47.712],[-74.127,-46.939],[-75.644,-46.648],[-74.692,-45.764],[-74.352,-44.103],[-73.24,-44.455],[-72.718,-42.383],[-73.389,-42.118],[-73.701,-43.366],[-74.332,-43.225],[-74.018,-41.795],[-73.677,-39.942],[-73.218,-39.259],[-73.506,-38.283],[-73.588,-37.156],[-73.167,-37.124],[-72.553,-35.509],[-71.862,-33.909],[-71.438,-32.419],[-71.669,-30.921],[-71.37,-30.096],[-71.49,-28.861],[-70.905,-27.64],[-70.725,-25.706],[-70.404,-23.629],[-70.091,-21.393],[-70.164,-19.756],[-70.373,-18.348],[-69.858,-18.093],[-69.59,-17.58]]]]],["es",[[[[-71.708,18.045],[-71.688,18.317],[-71.945,18.617],[-71.701,18.785],[-71.625,19.17],[-71.712,19.714],[-71.587,19.885],[-70.807,19.88],[-70.214,19.623],[-69.951,19.648],[-69.769,19.293],[-69.222,19.313],[-69.254,19.015],[-68.809,18.979],[-68.318,18.612],[-68.689,18.205],[-69.165,18.423],[-69.624,18.381],[-69.953,18.428],[-70.133,18.246],[-70.517,18.184],[-70.669,18.427],[-71,18.283],[-71.4,17.599],[-71.658,17.758],[-71.708,18.045]]]]],["pt",[[[[124.969,-8.893],[125.086,-8.657],[125.947,-8.432],[126.645,-8.398],[126.957,-8.273],[127.336,-8.397],[126.968,-8.668],[125.926,-9.106],[125.089,-9.393],[125.07,-9.09],[124.969,-8.893]]]]],["es",[[[[-117.128,32.535],[-115.991,32.612],[-114.721,32.721],[-114.815,32.525],[-113.305,32.039],[-111.024,31.335],[-109.035,31.342],[-108.242,31.342],[-108.24,31.755],[-106.508,31.755],[-106.143,31.4],[-105.632,31.084],[-105.037,30.644],[-104.706,30.122],[-104.457,29.572],[-103.94,29.27],[-103.11,28.97],[-102.48,29.76],[-101.662,29.779],[-100.958,29.381],[-100.456,28.696],[-100.11,28.11],[-99.52,27.54],[-99.3,26.84],[-99.02,26.37],[-98.24,26.06],[-97.53,25.84],[-97.14,25.87],[-97.528,24.992],[-97.703,24.272],[-97.776,22.933],[-97.872,22.444],[-97.699,21.899],[-97.389,21.411],[-97.189,20.635],[-96.526,19.891],[-96.292,19.32],[-95.901,18.828],[-94.839,18.563],[-94.426,18.144],[-93.549,18.424],[-92.786,18.525],[-92.037,18.705],[-91.408,18.876],[-90.772,19.284],[-90.534,19.867],[-90.451,20.708],[-90.279,21],[-89.601,21.262],[-88.544,21.494],[-87.658,21.459],[-87.052,21.544],[-86.812,21.332],[-86.846,20.85],[-87.383,20.255],[-87.621,19.647],[-87.437,19.472],[-87.587,19.04],[-87.837,18.26],[-88.091,18.517],[-88.3,18.5],[-88.49,18.487],[-88.848,17.883],[-89.03,18.002],[-89.151,17.955],[-89.143,17.808],[-90.068,17.819],[-91.002,17.818],[-91.002,17.255],[-91.454,17.252],[-91.082,16.918],[-90.712,16.687],[-90.601,16.471],[-90.439,16.41],[-90.464,16.07],[-91.748,16.067],[-92.229,15.251],[-92.087,15.065],[-92.203,14.83],[-92.228,14.539],[-93.359,15.615],[-93.875,15.94],[-94.692,16.201],[-95.25,16.128],[-96.053,15.752],[-96.557,15.654],[-97.264,15.917],[-98.013,16.107],[-98.948,16.566],[-99.697,16.706],[-100.829,17.171],[-101.666,17.649],[-101.919,17.916],[-102.478,17.976],[-103.501,18.292],[-103.918,18.749],[-104.992,19.316],[-105.493,19.947],[-105.731,20.434],[-105.398,20.532],[-105.501,20.817],[-105.271,21.076],[-105.266,21.422],[-105.603,21.871],[-105.693,22.269],[-106.029,22.774],[-106.91,23.768],[-107.915,24.549],[-108.402,25.172],[-109.26,25.581],[-109.444,25.825],[-109.292,26.443],[-109.801,26.676],[-110.392,27.162],[-110.641,27.86],[-111.179,27.941],[-111.76,28.468],[-112.228,28.954],[-112.272,29.267],[-112.81,30.021],[-113.164,30.787],[-113.149,31.171],[-113.872,31.568],[-114.206,31.524],[-114.776,31.8],[-114.937,31.393],[-114.771,30.914],[-114.674,30.163],[-114.331,29.75],[-113.589,29.062],[-113.424,28.826],[-113.272,28.755],[-113.14,28.411],[-112.962,28.425],[-112.762,27.78],[-112.458,27.526],[-112.245,27.172],[-111.616,26.663],[-111.285,25.733],[-110.988,25.295],[-110.71,24.826],[-110.655,24.299],[-110.173,24.266],[-109.772,23.811],[-109.409,23.365],[-109.433,23.186],[-109.854,22.818],[-110.031,22.823],[-110.295,23.431],[-110.95,24.001],[-111.671,24.484],[-112.182,24.738],[-112.149,25.47],[-112.301,26.012],[-112.777,26.322],[-113.465,26.768],[-113.597,26.639],[-113.849,26.9],[-114.466,27.142],[-115.055,27.723],[-114.982,27.798],[-114.57,27.741],[-114.199,28.115],[-114.162,28.566],[-114.932,29.279],[-115.519,29.556],[-115.887,30.181],[-116.258,30.836],[-116.722,31.636],[-117.128,32.535]]]]],["es",[[[[-57.625,-30.216],[-56.976,-30.11],[-55.973,-30.883],[-55.602,-30.854],[-54.572,-31.495],[-53.788,-32.047],[-53.21,-32.728],[-53.651,-33.202],[-53.374,-33.768],[-53.806,-34.397],[-54.936,-34.953],[-55.674,-34.753],[-56.215,-34.86],[-57.14,-34.43],[-57.818,-34.463],[-58.427,-33.909],[-58.35,-33.263],[-58.133,-33.041],[-58.142,-32.045],[-57.875,-31.017],[-57.625,-30.216]]]]],["pt",[[[[-53.374,-33.768],[-53.651,-33.202],[-53.21,-32.728],[-53.788,-32.047],[-54.572,-31.495],[-55.602,-30.854],[-55.973,-30.883],[-56.976,-30.11],[-57.625,-30.216],[-56.291,-28.853],[-55.162,-27.882],[-54.491,-27.475],[-53.649,-26.923],[-53.628,-26.125],[-54.13,-25.548],[-54.625,-25.739],[-54.429,-25.162],[-54.293,-24.571],[-54.293,-24.021],[-54.653,-23.84],[-55.028,-24.001],[-55.401,-23.957],[-55.518,-23.572],[-55.611,-22.656],[-55.798,-22.357],[-56.473,-22.086],[-56.882,-22.282],[-57.937,-22.09],[-57.871,-20.733],[-58.166,-20.177],[-57.854,-19.97],[-57.95,-19.4],[-57.676,-18.962],[-57.498,-18.174],[-57.735,-17.552],[-58.281,-17.272],[-58.388,-16.877],[-58.241,-16.3],[-60.158,-16.258],[-60.543,-15.094],[-60.251,-15.077],[-60.264,-14.646],[-60.459,-14.354],[-60.503,-13.776],[-61.084,-13.479],[-61.713,-13.489],[-62.127,-13.199],[-62.803,-13.001],[-63.196,-12.627],[-64.316,-12.462],[-65.402,-11.566],[-65.322,-10.896],[-65.445,-10.511],[-65.338,-9.762],[-66.647,-9.931],[-67.174,-10.307],[-68.048,-10.712],[-68.271,-11.015],[-68.786,-11.036],[-69.53,-10.952],[-70.094,-11.124],[-70.549,-11.009],[-70.482,-9.49],[-71.302,-10.079],[-72.185,-10.054],[-72.563,-9.52],[-73.227,-9.462],[-73.015,-9.033],[-73.571,-8.424],[-73.987,-7.524],[-73.723,-7.341],[-73.724,-6.919],[-73.12,-6.63],[-73.22,-6.089],[-72.965,-5.741],[-72.892,-5.275],[-71.748,-4.594],[-70.929,-4.402],[-70.795,-4.251],[-69.894,-4.298],[-69.444,-1.556],[-69.42,-1.123],[-69.577,-0.55],[-70.021,-0.185],[-70.016,0.541],[-69.452,0.706],[-69.252,0.603],[-69.219,0.986],[-69.805,1.089],[-69.817,1.715],[-67.869,1.692],[-67.538,2.037],[-67.26,1.72],[-67.065,1.13],[-66.876,1.253],[-66.326,0.724],[-65.548,0.789],[-65.355,1.095],[-64.611,1.329],[-64.199,1.493],[-64.083,1.916],[-63.369,2.201],[-63.423,2.411],[-64.27,2.497],[-64.409,3.127],[-64.368,3.797],[-64.816,4.056],[-64.629,4.148],[-63.888,4.021],[-63.093,3.771],[-62.805,4.007],[-62.085,4.162],[-60.967,4.536],[-60.601,4.918],[-60.734,5.2],[-60.214,5.244],[-59.981,5.014],[-60.111,4.575],[-59.767,4.424],[-59.538,3.959],[-59.815,3.606],[-59.975,2.755],[-59.719,2.25],[-59.646,1.787],[-59.031,1.318],[-58.54,1.268],[-58.429,1.464],[-58.113,1.507],[-57.661,1.683],[-57.336,1.949],[-56.783,1.864],[-56.539,1.9],[-55.996,1.818],[-55.906,2.022],[-56.073,2.221],[-55.973,2.51],[-55.57,2.422],[-55.098,2.524],[-54.525,2.312],[-54.088,2.106],[-53.779,2.377],[-53.555,2.335],[-53.418,2.053],[-52.94,2.125],[-52.556,2.505],[-52.249,3.241],[-51.658,4.156],[-51.317,4.203],[-51.07,3.65],[-50.509,1.902],[-49.974,1.736],[-49.947,1.046],[-50.699,0.223],[-50.388,-0.078],[-48.621,-0.235],[-48.584,-1.238],[-47.825,-0.582],[-46.567,-0.941],[-44.906,-1.552],[-44.418,-2.138],[-44.582,-2.691],[-43.419,-2.383],[-41.473,-2.912],[-39.979,-2.873],[-38.5,-3.701],[-37.223,-4.821],[-36.453,-5.109],[-35.598,-5.15],[-35.235,-5.465],[-34.896,-6.738],[-34.73,-7.343],[-35.128,-8.996],[-35.637,-9.649],[-37.047,-11.041],[-37.684,-12.171],[-38.424,-13.038],[-38.674,-13.058],[-38.953,-13.793],[-38.882,-15.667],[-39.161,-17.208],[-39.267,-17.868],[-39.584,-18.262],[-39.761,-19.599],[-40.775,-20.905],[-40.945,-21.937],[-41.754,-22.371],[-41.988,-22.97],[-43.075,-22.968],[-44.648,-23.352],[-45.352,-23.797],[-46.472,-24.089],[-47.649,-24.885],[-48.495,-25.877],[-48.641,-26.624],[-48.475,-27.176],[-48.662,-28.186],[-48.888,-28.674],[-49.587,-29.224],[-50.697,-30.984],[-51.576,-31.778],[-52.256,-32.245],[-52.712,-33.197],[-53.374,-33.768]]]]],["es",[[[[-69.53,-10.952],[-68.786,-11.036],[-68.271,-11.015],[-68.048,-10.712],[-67.174,-10.307],[-66.647,-9.931],[-65.338,-9.762],[-65.445,-10.511],[-65.322,-10.896],[-65.402,-11.566],[-64.316,-12.462],[-63.196,-12.627],[-62.803,-13.001],[-62.127,-13.199],[-61.713,-13.489],[-61.084,-13.479],[-60.503,-13.776],[-60.459,-14.354],[-60.264,-14.646],[-60.251,-15.077],[-60.543,-15.094],[-60.158,-16.258],[-58.241,-16.3],[-58.388,-16.877],[-58.281,-17.272],[-57.735,-17.552],[-57.498,-18.174],[-57.676,-18.962],[-57.95,-19.4],[-57.854,-19.97],[-58.166,-20.177],[-58.183,-19.868],[-59.115,-19.357],[-60.044,-19.343],[-61.786,-19.634],[-62.266,-20.514],[-62.291,-21.052],[-62.685,-22.249],[-62.846,-22.035],[-63.987,-21.994],[-64.377,-22.798],[-64.965,-22.076],[-66.273,-21.832],[-67.107,-22.736],[-67.828,-22.873],[-68.22,-21.494],[-68.757,-20.373],[-68.442,-19.405],[-68.967,-18.982],[-69.1,-18.26],[-69.59,-17.58],[-68.96,-16.501],[-69.39,-15.66],[-69.16,-15.324],[-69.34,-14.953],[-68.949,-14.454],[-68.929,-13.603],[-68.88,-12.9],[-68.665,-12.561],[-69.53,-10.952]]]]],["es",[[[[-69.894,-4.298],[-70.795,-4.251],[-70.929,-4.402],[-71.748,-4.594],[-72.892,-5.275],[-72.965,-5.741],[-73.22,-6.089],[-73.12,-6.63],[-73.724,-6.919],[-73.723,-7.341],[-73.987,-7.524],[-73.571,-8.424],[-73.015,-9.033],[-73.227,-9.462],[-72.563,-9.52],[-72.185,-10.054],[-71.302,-10.079],[-70.482,-9.49],[-70.549,-11.009],[-70.094,-11.124],[-69.53,-10.952],[-68.665,-12.561],[-68.88,-12.9],[-68.929,-13.603],[-68.949,-14.454],[-69.34,-14.953],[-69.16,-15.324],[-69.39,-15.66],[-68.96,-16.501],[-69.59,-17.58],[-69.858,-18.093],[-70.373,-18.348],[-71.375,-17.774],[-71.462,-17.363],[-73.445,-16.359],[-75.238,-15.266],[-76.009,-14.649],[-76.423,-13.823],[-76.259,-13.535],[-77.106,-12.223],[-78.092,-10.378],[-79.037,-8.387],[-79.446,-7.931],[-79.761,-7.194],[-80.537,-6.542],[-81.25,-6.137],[-80.926,-5.691],[-81.411,-4.737],[-81.1,-4.036],[-80.303,-3.405],[-80.184,-3.821],[-80.469,-4.059],[-80.442,-4.426],[-80.029,-4.346],[-79.625,-4.454],[-79.205,-4.959],[-78.64,-4.548],[-78.451,-3.873],[-77.838,-3.003],[-76.635,-2.609],[-75.545,-1.562],[-75.234,-0.911],[-75.373,-0.152],[-75.107,-0.057],[-74.442,-0.531],[-74.122,-1.003],[-73.66,-1.26],[-73.07,-2.309],[-72.326,-2.434],[-71.775,-2.17],[-71.414,-2.343],[-70.813,-2.257],[-70.048,-2.725],[-70.693,-3.743],[-70.394,-3.767],[-69.894,-4.298]]]]],["es",[[[[-66.876,1.253],[-67.065,1.13],[-67.26,1.72],[-67.538,2.037],[-67.869,1.692],[-69.817,1.715],[-69.805,1.089],[-69.219,0.986],[-69.252,0.603],[-69.452,0.706],[-70.016,0.541],[-70.021,-0.185],[-69.577,-0.55],[-69.42,-1.123],[-69.444,-1.556],[-69.894,-4.298],[-70.394,-3.767],[-70.693,-3.743],[-70.048,-2.725],[-70.813,-2.257],[-71.414,-2.343],[-71.775,-2.17],[-72.326,-2.434],[-73.07,-2.309],[-73.66,-1.26],[-74.122,-1.003],[-74.442,-0.531],[-75.107,-0.057],[-75.373,-0.152],[-75.801,0.085],[-76.292,0.416],[-76.576,0.257],[-77.425,0.396],[-77.669,0.826],[-77.855,0.81],[-78.855,1.381],[-78.991,1.691],[-78.618,1.766],[-78.662,2.267],[-78.428,2.63],[-77.932,2.697],[-77.51,3.325],[-77.128,3.85],[-77.496,4.088],[-77.308,4.668],[-77.533,5.583],[-77.319,5.845],[-77.477,6.691],[-77.882,7.224],[-77.753,7.71],[-77.431,7.638],[-77.243,7.935],[-77.475,8.524],[-77.353,8.671],[-76.837,8.639],[-76.086,9.337],[-75.675,9.443],[-75.665,9.774],[-75.48,10.619],[-74.907,11.083],[-74.277,11.102],[-74.197,11.31],[-73.415,11.227],[-72.628,11.732],[-72.238,11.956],[-71.754,12.437],[-71.4,12.376],[-71.137,12.113],[-71.332,11.776],[-71.974,11.609],[-72.228,11.109],[-72.615,10.822],[-72.905,10.45],[-73.028,9.737],[-73.305,9.152],[-72.789,9.085],[-72.66,8.625],[-72.44,8.405],[-72.361,8.003],[-72.48,7.633],[-72.444,7.424],[-72.198,7.34],[-71.96,6.992],[-70.674,7.088],[-70.093,6.96],[-69.389,6.1],[-68.985,6.207],[-68.265,6.153],[-67.695,6.267],[-67.341,6.095],[-67.522,5.557],[-67.745,5.221],[-67.823,4.504],[-67.622,3.839],[-67.338,3.542],[-67.303,3.318],[-67.81,2.821],[-67.447,2.6],[-67.181,2.251],[-66.876,1.253]]]]],["es",[[[[-77.353,8.671],[-77.475,8.524],[-77.243,7.935],[-77.431,7.638],[-77.753,7.71],[-77.882,7.224],[-78.215,7.512],[-78.429,8.052],[-78.182,8.319],[-78.435,8.388],[-78.622,8.718],[-79.12,8.996],[-79.558,8.932],[-79.761,8.585],[-80.164,8.333],[-80.383,8.298],[-80.481,8.09],[-80.004,7.548],[-80.277,7.42],[-80.421,7.272],[-80.886,7.221],[-81.06,7.818],[-81.19,7.648],[-81.52,7.707],[-81.721,8.109],[-82.131,8.175],[-82.391,8.292],[-82.82,8.291],[-82.851,8.074],[-82.966,8.225],[-82.913,8.424],[-82.83,8.626],[-82.869,8.807],[-82.719,8.926],[-82.927,9.074],[-82.933,9.477],[-82.546,9.566],[-82.187,9.207],[-82.208,8.996],[-81.809,8.951],[-81.714,9.032],[-81.439,8.786],[-80.947,8.859],[-80.522,9.111],[-79.915,9.313],[-79.573,9.612],[-79.021,9.553],[-79.058,9.455],[-78.501,9.42],[-78.056,9.248],[-77.73,8.947],[-77.353,8.671]]]]],["es",[[[[-82.546,9.566],[-82.933,9.477],[-82.927,9.074],[-82.719,8.926],[-82.869,8.807],[-82.83,8.626],[-82.913,8.424],[-82.966,8.225],[-83.508,8.447],[-83.711,8.657],[-83.596,8.83],[-83.633,9.051],[-83.91,9.291],[-84.303,9.487],[-84.648,9.616],[-84.713,9.908],[-84.976,10.087],[-84.911,9.796],[-85.111,9.557],[-85.339,9.835],[-85.661,9.933],[-85.797,10.135],[-85.792,10.439],[-85.659,10.754],[-85.942,10.895],[-85.713,11.088],[-85.562,11.217],[-84.903,10.952],[-84.673,11.083],[-84.356,10.999],[-84.19,10.793],[-83.895,10.727],[-83.656,10.939],[-83.402,10.395],[-83.016,9.993],[-82.546,9.566]]]]],["es",[[[[-83.656,10.939],[-83.895,10.727],[-84.19,10.793],[-84.356,10.999],[-84.673,11.083],[-84.903,10.952],[-85.562,11.217],[-85.713,11.088],[-86.058,11.403],[-86.526,11.807],[-86.746,12.144],[-87.168,12.458],[-87.668,12.91],[-87.557,13.065],[-87.392,12.914],[-87.317,12.985],[-87.006,13.026],[-86.881,13.254],[-86.734,13.263],[-86.755,13.755],[-86.521,13.778],[-86.312,13.771],[-86.096,14.038],[-85.801,13.836],[-85.699,13.96],[-85.514,14.079],[-85.165,14.354],[-85.149,14.56],[-85.053,14.552],[-84.925,14.79],[-84.82,14.82],[-84.65,14.667],[-84.449,14.622],[-84.228,14.749],[-83.976,14.749],[-83.629,14.88],[-83.49,15.016],[-83.147,14.996],[-83.233,14.9],[-83.284,14.677],[-83.182,14.311],[-83.412,13.97],[-83.52,13.568],[-83.552,13.127],[-83.499,12.869],[-83.473,12.419],[-83.626,12.321],[-83.72,11.893],[-83.651,11.629],[-83.855,11.373],[-83.809,11.103],[-83.656,10.939]]]]],["es",[[[[-83.147,14.996],[-83.49,15.016],[-83.629,14.88],[-83.976,14.749],[-84.228,14.749],[-84.449,14.622],[-84.65,14.667],[-84.82,14.82],[-84.925,14.79],[-85.053,14.552],[-85.149,14.56],[-85.165,14.354],[-85.514,14.079],[-85.699,13.96],[-85.801,13.836],[-86.096,14.038],[-86.312,13.771],[-86.521,13.778],[-86.755,13.755],[-86.734,13.263],[-86.881,13.254],[-87.006,13.026],[-87.317,12.985],[-87.489,13.298],[-87.793,13.384],[-87.724,13.785],[-87.86,13.893],[-88.065,13.965],[-88.504,13.845],[-88.541,13.98],[-88.843,14.141],[-89.059,14.34],[-89.353,14.424],[-89.146,14.678],[-89.225,14.874],[-89.155,15.066],[-88.681,15.346],[-88.225,15.728],[-88.121,15.689],[-87.902,15.864],[-87.616,15.879],[-87.523,15.797],[-87.368,15.847],[-86.903,15.757],[-86.441,15.783],[-86.119,15.893],[-86.002,16.005],[-85.683,15.954],[-85.444,15.886],[-85.182,15.909],[-84.984,15.996],[-84.527,15.857],[-84.368,15.835],[-84.063,15.648],[-83.774,15.424],[-83.41,15.271],[-83.147,14.996]]]]],["es",[[[[-89.353,14.424],[-89.059,14.34],[-88.843,14.141],[-88.541,13.98],[-88.504,13.845],[-88.065,13.965],[-87.86,13.893],[-87.724,13.785],[-87.793,13.384],[-87.904,13.149],[-88.483,13.164],[-88.843,13.26],[-89.257,13.459],[-89.812,13.521],[-90.096,13.735],[-90.065,13.882],[-89.722,14.134],[-89.534,14.245],[-89.587,14.363],[-89.353,14.424]]]]],["es",[[[[-92.228,14.539],[-92.203,14.83],[-92.087,15.065],[-92.229,15.251],[-91.748,16.067],[-90.464,16.07],[-90.439,16.41],[-90.601,16.471],[-90.712,16.687],[-91.082,16.918],[-91.454,17.252],[-91.002,17.255],[-91.002,17.818],[-90.068,17.819],[-89.143,17.808],[-89.151,17.016],[-89.229,15.887],[-88.931,15.887],[-88.605,15.706],[-88.518,15.855],[-88.225,15.728],[-88.681,15.346],[-89.155,15.066],[-89.225,14.874],[-89.146,14.678],[-89.353,14.424],[-89.587,14.363],[-89.534,14.245],[-89.722,14.134],[-90.065,13.882],[-90.096,13.735],[-90.609,13.91],[-91.232,13.928],[-91.69,14.126],[-92.228,14.539]]]]],["es",[[[[-60.734,5.2],[-60.601,4.918],[-60.967,4.536],[-62.085,4.162],[-62.805,4.007],[-63.093,3.771],[-63.888,4.021],[-64.629,4.148],[-64.816,4.056],[-64.368,3.797],[-64.409,3.127],[-64.27,2.497],[-63.423,2.411],[-63.369,2.201],[-64.083,1.916],[-64.199,1.493],[-64.611,1.329],[-65.355,1.095],[-65.548,0.789],[-66.326,0.724],[-66.876,1.253],[-67.181,2.251],[-67.447,2.6],[-67.81,2.821],[-67.303,3.318],[-67.338,3.542],[-67.622,3.839],[-67.823,4.504],[-67.745,5.221],[-67.522,5.557],[-67.341,6.095],[-67.695,6.267],[-68.265,6.153],[-68.985,6.207],[-69.389,6.1],[-70.093,6.96],[-70.674,7.088],[-71.96,6.992],[-72.198,7.34],[-72.444,7.424],[-72.48,7.633],[-72.361,8.003],[-72.44,8.405],[-72.66,8.625],[-72.789,9.085],[-73.305,9.152],[-73.028,9.737],[-72.905,10.45],[-72.615,10.822],[-72.228,11.109],[-71.974,11.609],[-71.332,11.776],[-71.36,11.54],[-71.947,11.423],[-71.621,10.969],[-71.633,10.446],[-72.074,9.866],[-71.696,9.072],[-71.265,9.137],[-71.04,9.86],[-71.35,10.212],[-71.401,10.969],[-70.155,11.375],[-70.294,11.847],[-69.943,12.162],[-69.584,11.46],[-68.883,11.443],[-68.233,10.886],[-68.194,10.555],[-67.296,10.546],[-66.228,10.649],[-65.655,10.201],[-64.89,10.077],[-64.329,10.39],[-64.318,10.641],[-63.079,10.702],[-61.881,10.716],[-62.73,10.42],[-62.389,9.948],[-61.589,9.873],[-60.831,9.381],[-60.671,8.58],[-60.15,8.603],[-59.758,8.367],[-60.551,7.78],[-60.638,7.415],[-60.296,7.044],[-60.544,6.857],[-61.159,6.696],[-61.139,6.234],[-61.41,5.959],[-60.734,5.2]]]]],["es",[[[[-75.373,-0.152],[-75.234,-0.911],[-75.545,-1.562],[-76.635,-2.609],[-77.838,-3.003],[-78.451,-3.873],[-78.64,-4.548],[-79.205,-4.959],[-79.625,-4.454],[-80.029,-4.346],[-80.442,-4.426],[-80.469,-4.059],[-80.184,-3.821],[-80.303,-3.405],[-79.77,-2.658],[-79.987,-2.221],[-80.369,-2.685],[-80.968,-2.247],[-80.765,-1.965],[-80.934,-1.057],[-80.583,-0.907],[-80.399,-0.284],[-80.021,0.36],[-80.091,0.768],[-79.543,0.983],[-78.855,1.381],[-77.855,0.81],[-77.669,0.826],[-77.425,0.396],[-76.576,0.257],[-76.292,0.416],[-75.801,0.085],[-75.373,-0.152]]]]],["es",[[[[-66.282,18.515],[-65.771,18.427],[-65.591,18.228],[-65.847,17.976],[-66.6,17.982],[-67.184,17.947],[-67.242,18.374],[-67.101,18.521],[-66.282,18.515]]]]],["es",[[[[-82.268,23.189],[-81.404,23.117],[-80.619,23.106],[-79.68,22.765],[-79.281,22.399],[-78.347,22.512],[-77.993,22.277],[-77.146,21.658],[-76.524,21.207],[-76.195,21.221],[-75.598,21.017],[-75.671,20.735],[-74.934,20.694],[-74.178,20.285],[-74.297,20.05],[-74.962,19.923],[-75.635,19.874],[-76.324,19.953],[-77.755,19.855],[-77.085,20.413],[-77.493,20.673],[-78.137,20.74],[-78.483,21.029],[-78.72,21.598],[-79.285,21.559],[-80.217,21.827],[-80.518,22.037],[-81.821,22.192],[-82.17,22.387],[-81.795,22.637],[-82.776,22.688],[-83.494,22.169],[-83.909,22.155],[-84.052,21.911],[-84.547,21.801],[-84.975,21.896],[-84.447,22.205],[-84.23,22.566],[-83.778,22.788],[-83.268,22.983],[-82.51,23.079],[-82.268,23.189]]]]],["pt",[[[[-16.677,12.385],[-16.148,12.548],[-15.817,12.516],[-15.548,12.628],[-13.7,12.586],[-13.719,12.247],[-13.828,12.143],[-13.743,11.811],[-13.901,11.679],[-14.121,11.677],[-14.382,11.509],[-14.686,11.528],[-15.13,11.04],[-15.664,11.458],[-16.085,11.525],[-16.315,11.807],[-16.309,11.959],[-16.614,12.171],[-16.677,12.385]]]]],["es",[[[[9.649,2.284],[11.276,2.261],[11.285,1.058],[9.83,1.068],[9.493,1.01],[9.306,1.161],[9.649,2.284]]]]],["pt",[[[[34.56,-11.52],[35.312,-11.439],[36.514,-11.721],[36.775,-11.595],[37.471,-11.569],[37.828,-11.269],[38.428,-11.285],[39.521,-10.897],[40.317,-10.317],[40.317,-10.317],[40.317,-10.317],[40.478,-10.765],[40.437,-11.762],[40.561,-12.639],[40.6,-14.202],[40.775,-14.692],[40.477,-15.406],[40.089,-16.101],[39.453,-16.721],[38.538,-17.101],[37.411,-17.586],[36.281,-18.66],[35.896,-18.842],[35.198,-19.553],[34.786,-19.784],[34.702,-20.497],[35.176,-21.254],[35.373,-21.841],[35.386,-22.14],[35.563,-22.09],[35.534,-23.071],[35.372,-23.535],[35.607,-23.707],[35.459,-24.123],[35.041,-24.478],[34.216,-24.816],[33.013,-25.358],[32.575,-25.727],[32.66,-26.149],[32.916,-26.216],[32.83,-26.742],[32.072,-26.734],[31.986,-26.292],[31.838,-25.843],[31.752,-25.484],[31.931,-24.369],[31.67,-23.659],[31.191,-22.252],[32.245,-21.116],[32.509,-20.395],[32.66,-20.304],[32.773,-19.716],[32.612,-19.419],[32.655,-18.672],[32.85,-17.979],[32.848,-16.713],[32.328,-16.392],[31.852,-16.319],[31.636,-16.072],[31.173,-15.861],[30.339,-15.881],[30.274,-15.508],[30.179,-14.796],[33.214,-13.972],[33.79,-14.452],[34.065,-14.36],[34.46,-14.613],[34.518,-15.014],[34.307,-15.479],[34.381,-16.184],[35.034,-16.801],[35.339,-16.107],[35.772,-15.897],[35.687,-14.611],[35.268,-13.888],[34.907,-13.565],[34.56,-13.58],[34.28,-12.28],[34.56,-11.52]]]]],["pt",[[[[12.996,-4.781],[12.632,-4.991],[12.468,-5.248],[12.437,-5.684],[12.182,-5.79],[11.915,-5.038],[12.319,-4.606],[12.621,-4.438],[12.996,-4.781]]],[[[12.322,-6.1],[12.735,-5.966],[13.025,-5.984],[13.376,-5.864],[16.327,-5.877],[16.573,-6.623],[16.86,-7.222],[17.09,-7.546],[17.473,-8.069],[18.134,-7.988],[18.464,-7.847],[19.017,-7.988],[19.167,-7.738],[19.418,-7.155],[20.038,-7.116],[20.092,-6.943],[20.602,-6.939],[20.515,-7.3],[21.728,-7.291],[21.746,-7.92],[21.949,-8.306],[21.802,-8.909],[21.875,-9.524],[22.209,-9.895],[22.155,-11.085],[22.403,-10.993],[22.837,-11.018],[23.457,-10.868],[23.912,-10.927],[24.018,-11.237],[23.904,-11.722],[24.08,-12.191],[23.931,-12.566],[24.016,-12.911],[21.934,-12.898],[21.888,-16.08],[22.562,-16.898],[23.215,-17.523],[21.377,-17.931],[18.956,-17.789],[18.263,-17.31],[14.21,-17.353],[14.059,-17.423],[13.462,-16.971],[12.814,-16.941],[12.215,-17.112],[11.734,-17.302],[11.64,-16.673],[11.779,-15.794],[12.124,-14.878],[12.176,-14.449],[12.5,-13.548],[12.738,-13.138],[13.313,-12.484],[13.634,-12.039],[13.739,-11.298],[13.686,-10.731],[13.387,-10.374],[13.121,-9.767],[12.875,-9.167],[12.929,-8.959],[13.236,-8.563],[12.933,-7.597],[12.728,-6.927],[12.227,-6.294],[12.322,-6.1]]]]],["pt",[[[[-9.035,41.881],[-8.672,42.135],[-8.264,42.28],[-8.013,41.791],[-7.423,41.792],[-7.251,41.918],[-6.669,41.883],[-6.389,41.382],[-6.851,41.111],[-6.864,40.331],[-7.026,40.185],[-7.067,39.712],[-7.499,39.63],[-7.098,39.03],[-7.374,38.373],[-7.029,38.076],[-7.167,37.804],[-7.537,37.429],[-7.454,37.098],[-7.856,36.838],[-8.383,36.979],[-8.899,36.869],[-8.746,37.651],[-8.84,38.266],[-9.287,38.358],[-9.527,38.737],[-9.447,39.392],[-9.048,39.755],[-8.977,40.159],[-8.769,40.761],[-8.791,41.184],[-8.991,41.543],[-9.035,41.881]]]]],["es",[[[[-7.454,37.098],[-7.537,37.429],[-7.167,37.804],[-7.029,38.076],[-7.374,38.373],[-7.098,39.03],[-7.499,39.63],[-7.067,39.712],[-7.026,40.185],[-6.864,40.331],[-6.851,41.111],[-6.389,41.382],[-6.669,41.883],[-7.251,41.918],[-7.423,41.792],[-8.013,41.791],[-8.264,42.28],[-8.672,42.135],[-9.035,41.881],[-8.984,42.593],[-9.393,43.027],[-7.978,43.748],[-6.754,43.568],[-5.412,43.574],[-4.348,43.403],[-3.518,43.456],[-1.901,43.423],[-1.503,43.034],[0.338,42.58],[0.702,42.796],[1.827,42.343],[2.986,42.473],[3.039,41.892],[2.092,41.226],[0.811,41.015],[0.721,40.678],[0.107,40.124],[-0.279,39.31],[0.111,38.739],[-0.467,38.292],[-0.683,37.642],[-1.438,37.443],[-2.146,36.674],[-3.416,36.659],[-4.369,36.678],[-4.995,36.325],[-5.377,35.947],[-5.866,36.03],[-6.237,36.368],[-6.52,36.943],[-7.454,37.098]]]]],["ga",[[[[-6.198,53.868],[-6.033,53.153],[-6.789,52.26],[-8.562,51.669],[-9.977,51.82],[-9.166,52.865],[-9.689,53.881],[-8.328,54.665],[-7.572,55.132],[-7.366,54.596],[-7.572,54.06],[-6.954,54.074],[-6.198,53.868]]]]],["es",[[[[-58.166,-20.177],[-57.871,-20.733],[-57.937,-22.09],[-56.882,-22.282],[-56.473,-22.086],[-55.798,-22.357],[-55.611,-22.656],[-55.518,-23.572],[-55.401,-23.957],[-55.028,-24.001],[-54.653,-23.84],[-54.293,-24.021],[-54.293,-24.571],[-54.429,-25.162],[-54.625,-25.739],[-54.789,-26.622],[-55.696,-27.388],[-56.487,-27.548],[-57.61,-27.396],[-58.618,-27.124],[-57.634,-25.604],[-57.777,-25.162],[-58.807,-24.771],[-60.029,-24.033],[-60.847,-23.881],[-62.685,-22.249],[-62.291,-21.052],[-62.266,-20.514],[-61.786,-19.634],[-60.044,-19.343],[-59.115,-19.357],[-58.183,-19.868],[-58.166,-20.177]]]]]];
function insideRing(x,y,r){let ok=false;for(let i=0,j=r.length-1;i<r.length;j=i++){const [a,b]=r[i],[c,d]=r[j];if((b>y)!==(d>y)&&x<(c-a)*(y-b)/(d-b)+a)ok=!ok;}return ok;}
function regionLanguage(lat,lon){for(const [lang,polys] of regions){if(polys.some(p=>insideRing(lon,lat,p[0])&&!p.slice(1).some(r=>insideRing(lon,lat,r))))return lang;}return 'en';}
let geoLang=null;try{const g=sessionStorage.getItem('titanic.geoLocale');if(supported.includes(g))geoLang=g;}catch(_){}
const inherited=(()=>{try{const l=new URLSearchParams(location.search).get('lang');return supported.includes(l)?l:null;}catch(_){return null;}})();
const lang=inherited||(choice==='auto'?(geoLang||auto()):choice), ix=codes.indexOf(lang);
function gps(manual){if(!navigator.geolocation){if(manual)alert(tr('Localização indisponível. Mantivemos o idioma atual.'));return;}
 navigator.geolocation.getCurrentPosition(p=>{const c=regionLanguage(p.coords.latitude,p.coords.longitude);try{sessionStorage.setItem('titanic.geoLocale',c);if(manual){localStorage.removeItem('titanic.locale');sessionStorage.setItem('titanic.locale.reopen','1');}}catch(_){return;}if(choice!=='auto'||c!==lang||manual)location.reload();},()=>{if(manual)alert(tr('Localização indisponível. Mantivemos o idioma atual.'));},{enableHighAccuracy:false,timeout:8000,maximumAge:600000});}
if(!inherited&&choice==='auto'&&!geoLang&&navigator.permissions&&navigator.geolocation){navigator.permissions.query({name:'geolocation'}).then(p=>{if(p.state==='granted')gps(false);}).catch(()=>{});}

const lower=new Map(Object.keys(catalog).map(k=>[k.toLocaleLowerCase('pt'),k]));
function tr(v){if(typeof v!=='string'||ix<0||!v.trim())return v;const k=v.trim(), exact=catalog[k];let t=exact&&exact[ix];
 if(!t){const key=lower.get(k.toLocaleLowerCase('pt'));if(key){t=catalog[key][ix];if(k===k.toLocaleUpperCase('pt')&&k!==k.toLocaleLowerCase('pt'))t=t.toLocaleUpperCase(lang);}}
 if(!t){const m=k.match(/^(.+?)\s*\(([^()]*)\)$/);if(m){const a=tr(m[1]),b=m[2].replace(/convés dos Botes/gi,tr('Convés dos Botes')).replace(/convés ([A-G])/gi,(_,d)=>lang==='en'?d+' Deck':lang==='es'?'cubierta '+d:'deic '+d).replace(/\bpopa\b/gi,lang==='en'?'aft':lang==='es'?'popa':'ar deireadh').replace(/\bproa\b/gi,lang==='en'?'forward':lang==='es'?'proa':'tosaigh');if(a!==m[1]||b!==m[2])t=a+' ('+b+')';}}
 if(!t&&k.startsWith('Reconstrução visual · ')){const a=k.slice('Reconstrução visual · '.length);t=tr('Reconstrução visual ·')+' '+tr(a);}
 if(!t&&/^\d{2}h\d{2}$/.test(k))t=k.replace('h',':');
 if(!t&&/^(\d{1,2}(?:–\d{1,2})?) abr/.test(k)){t=k.replace(/ abr/g,lang==='en'?' Apr':lang==='es'?' abr':' Aib').replace(/(\d{2})h(\d{2})/g,'$1:$2').replace(' (previsto)',lang==='en'?' (planned)':lang==='es'?' (previsto)':' (beartaithe)').replace(' · dia',lang==='en'?' · daytime':lang==='es'?' · día':' · lá');}
 if(!t&&k.includes(' · domínio público'))t=k.replace('domínio público',tr('domínio público'));
 if(!t&&k.startsWith('Ponte: ordem “')){const m=k.match(/^Ponte: ordem “(.+)” enviada\. Aguardando a casa de máquinas…$/);if(m)t=tr('Ponte: ordem')+' “'+tr(m[1])+'” '+tr('enviada. Aguardando a casa de máquinas…');}
 if(!t&&k.startsWith('Ordem confirmada: “')){const m=k.match(/^Ordem confirmada: “(.+?)” \((.+?)\)\. Os maquinistas ajustam as válvulas\.(.*)$/);if(m)t=tr('Ordem confirmada')+': “'+tr(m[1])+'” ('+m[2]+'). '+tr('Os maquinistas ajustam as válvulas.')+(m[3]?' '+tr(m[3].trim()):'');}
 if(!t&&/^\d+° a (boreste|bombordo)$/.test(k))t=k.replace(/ a (boreste|bombordo)$/,(_,v)=>' '+tr(v));
 if(!t&&k.startsWith('Leme: '))t=({en:'Rudder: ',es:'Timón: ',ga:'Stiúir: '})[lang]+tr(k.slice(6));
 if(!t&&k.startsWith('Telégrafo: ')){const m=k.match(/^Telégrafo: (.*?) - (.*)$/);if(m)t=({en:'Telegraph',es:'Telégrafo',ga:'Teileagraf'})[lang]+': '+m[1]+' · '+tr(m[2]);}
 if(!t&&/^\d+ (anos?|mes(?:es)?)$/.test(k)){const m=k.match(/^(\d+) (.+)$/),n=+m[1],month=m[2].startsWith('m');t=lang==='en'?n+' '+(month?(n===1?'month':'months'):(n===1?'year':'years')):lang==='es'?n+' '+(month?(n===1?'mes':'meses'):(n===1?'año':'años')):n+' '+(month?(n===1?'mhí':'mí'):(n===1?'bhliain':'bliana'));}
 if(!t&&/^\+\d+ resultados - refine a busca$/.test(k))t=k.replace('resultados - refine a busca',({en:'results - refine your search',es:'resultados - afina la búsqueda',ga:'toradh - cúngaigh an cuardach'})[lang]);
 if(!t&&/ · (pausado|carregando)$/.test(k)){const m=k.match(/^(.*) · (pausado|carregando)$/);t=tr(m[1])+' · '+tr(m[2]);}
 if(!t&&k.startsWith('Porta: '))t=({en:'Door: ',es:'Puerta: ',ga:'Doras: '})[lang]+tr(k.slice(7));
 if(!t){const m=k.match(/^Sala de caldeiras nº (\d)$/);if(m)t=({en:'Boiler room No. ',es:'Sala de calderas n.º ',ga:'Seomra coirí uimh. '})[lang]+m[1];}
 if(!t){const m=k.match(/^(Porta estanque fechada · )?→ (.+)$/);if(m){const d=tr(m[2]);if(d!==m[2]||m[1])t=(m[1]?({en:'Watertight door closed · ',es:'Puerta estanca cerrada · ',ga:'Doras uiscedhíonach dúnta · '})[lang]:'')+'→ '+d;}}
 return t?v.replace(k,t):v;
}
function select(c){if(!supported.includes(c)||c===lang)return;try{localStorage.setItem('titanic.locale',c);sessionStorage.setItem('titanic.locale.reopen','1');}catch(_){}const overlay=document.getElementById('load'),label=document.getElementById('loadT');if(overlay&&label){const msg='CARREGANDO O NAVIO…';label.textContent=c==='pt'?msg:catalog[msg][codes.indexOf(c)];doneText.set(label.firstChild,label.textContent);overlay.style.display='flex';overlay.style.position='fixed';overlay.style.zIndex='2147483647';document.documentElement.lang=c==='pt'?'pt-BR':c;requestAnimationFrame(()=>requestAnimationFrame(()=>location.reload()));}else location.reload();}
const flags={pt:'<svg viewBox="0 0 60 60" aria-hidden="true"><rect width="60" height="60" fill="#009739"/><path d="M30 9 57 30 30 51 3 30Z" fill="#ffdf00"/><circle cx="30" cy="30" r="12" fill="#002776"/><path d="M18 27q12-4 24 7" stroke="#fff" stroke-width="2.8" fill="none"/><g fill="#fff"><circle cx="25" cy="33" r=".9"/><circle cx="32" cy="36" r=".9"/><circle cx="36" cy="30" r=".8"/></g></svg>',en:'<svg viewBox="0 0 60 60" aria-hidden="true"><rect width="60" height="60" fill="#012169"/><path d="M-5-5 65 65M65-5-5 65" stroke="#fff" stroke-width="12"/><path d="M-5-5 65 65M65-5-5 65" stroke="#C8102E" stroke-width="4.5"/><path d="M30 0V60M0 30H60" stroke="#fff" stroke-width="19"/><path d="M30 0V60M0 30H60" stroke="#C8102E" stroke-width="11"/></svg>',es:'<svg viewBox="0 0 60 60" aria-hidden="true"><rect width="60" height="60" fill="#AA151B"/><path d="M0 15H60V45H0Z" fill="#F1BF00"/><g transform="translate(17 22)"><path d="M0 0h13v12q-6.5 7-13 0Z" fill="#aa151b" stroke="#fff" stroke-width=".7"/><path d="M2 3h4v5H2zM7 9h4v3H7z" fill="#f1bf00"/><path d="M0-1 2-4 4-2 6-5 9-2 11-4 13-1Z" fill="#aa151b"/></g></svg>',ga:'<svg viewBox="0 0 60 60" aria-hidden="true"><path fill="#169B62" d="M0 0h20v60H0z"/><path fill="#fff" d="M20 0h20v60H20z"/><path fill="#FF883E" d="M40 0h20v60H40z"/></svg>'};
function picker(){return '<section class="langPicker"><h4>'+tr('Alterar idioma')+'</h4><div class="langGrid">'+[['pt','Português'],['en','English'],['es','Español'],['ga','Gaeilge']].map(([c,n])=>'<button type="button" class="langOpt'+(lang===c?' on':'')+'" data-lang="'+c+'" title="'+n+'" aria-label="'+n+'" aria-pressed="'+(lang===c)+'"><span class="langFlag">'+flags[c]+'</span><span class="langName">'+n+'</span></button>').join('')+'</div></section>';}
const attrs=['title','aria-label','aria-valuetext','placeholder','alt'];
const doneText=new WeakMap();
function textNode(n){if(!n.parentElement||n.parentElement.closest('script,style,textarea,code,pre,[data-lang]'))return;if(doneText.get(n)===n.nodeValue)return;const v=tr(n.nodeValue);doneText.set(n,v);if(v!==n.nodeValue)n.nodeValue=v;}
function element(e){if(!e||e.nodeType!==1||e.closest('script,style,textarea,code,pre,[data-lang]'))return;for(const a of attrs){if(e.hasAttribute(a)){const v=e.getAttribute(a),t=tr(v);if(v!==t)e.setAttribute(a,t);}}}
function scan(n){if(n.nodeType===3){textNode(n);return;}if(n.nodeType!==1)return;element(n);if(n.closest('script,style,textarea,code,pre,[data-lang]'))return;const w=document.createTreeWalker(n,NodeFilter.SHOW_ELEMENT|NodeFilter.SHOW_TEXT);let v;while(v=w.nextNode()){if(v.nodeType===3)textNode(v);else element(v);}}
document.documentElement.lang=lang==='pt'?'pt-BR':lang;document.title=tr(document.title);
function init(){if(ix<0)return;scan(document.body);new MutationObserver(ms=>{for(const m of ms){if(m.type==='characterData')textNode(m.target);else if(m.type==='attributes')element(m.target);else m.addedNodes.forEach(scan);}}).observe(document.body,{subtree:true,childList:true,characterData:true,attributes:true,attributeFilter:attrs});}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',init,{once:true});else init();
document.addEventListener('click',e=>{const b=e.target.closest&&e.target.closest('[data-lang]');if(b){e.preventDefault();e.stopPropagation();select(b.dataset.lang);}},true);
window.TitanicI18n={lang,choice,tr,picker,catalog,regionLanguage};
})();
