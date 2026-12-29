// Más obras por corriente, para la sección "Más obras" del panel. La imagen sale de Wikidata (P18) y Wikimedia Commons.
// Criterio de derechos: artistas muertos hace 80 años o más; en edificios y objetos, fotos de licencia abierta con su crédito.
// Cada línea: elemento de Wikidata (o un nombre propio, si se indica archivo) | título | autoría | fecha | museo o lugar | archivo de Commons (opcional, si no sirve el de Wikidata)
const list = (text) => text.trim().split("\n").map((l) => {
  const [q, title, artist, date, museum, file] = l.split("|").map((s) => s.trim());
  return { q, title, artist, date, museum, file };
});

export const MORE = {
  prehistorico: list(`
    Q172125|Pinturas de Lascaux||h. 17000 a. C.|Montignac, Francia
    Q374096|Rinoceronte de la cueva de Chauvet||h. 30000 a. C.|Vallon-Pont-d'Arc, Francia
    Q131397|Venus de Willendorf||h. 28000 a. C.|Museo de Historia Natural, Viena
    Q849063|Dama de Brassempouy||h. 23000 a. C.|Museo de Arqueología Nacional, Saint-Germain-en-Laye`),
  rupestre: list(`
    Q190048|Antílope durmiente (grabado)|||Tin Taghirt, Tassili n'Ajjer, Argelia|Sleeping Antelope Tin Taghirt.jpg
    Q331603|Abrigos de Bhimbetka|||Madhya Pradesh, India
    Q267394|Pinturas de la Serra da Capivara|||Piauí, Brasil|Pintura rupestre no Parque Nacional Serra da Capivara (0356).jpg
    Q189657|Pinturas de Nourlangie|||Kakadu, Australia|Nourlangie Rock Art 1.jpg`),
  megalitico: list(`
    Q833850|Alineamientos de Carnac||h. 4500–3300 a. C.|Bretaña, Francia
    Q1143218|Dolmen de Menga||h. 3700 a. C.|Antequera, Málaga
    Q661855|Avebury||h. 2850–2200 a. C.|Wiltshire, Inglaterra
    Q343053|Ħaġar Qim||h. 3600–3200 a. C.|Malta`),
  mesopotamico: list(`
    Q524447|Estandarte de Ur||h. 2500 a. C.|Museo Británico, Londres
    Q93304|Código de Hammurabi||h. 1750 a. C.|Museo del Louvre, París
    Q656070|Vaso de Warka||h. 3100 a. C.|Museo Nacional de Irak, Bagdad
    Q202927|Zigurat de Ur||h. 2100 a. C.|Nasiriya, Irak`),
  egipcio: list(`
    Q582172|Busto de Nefertiti|Tutmose|h. 1345 a. C.|Neues Museum, Berlín
    Q12508|Pirámides de Guiza||h. 2600–2500 a. C.|Guiza
    Q1540871|El jardín de Nebamun||h. 1350 a. C.|Museo Británico, Londres
    Q378034|El escriba sentado||h. 2600–2350 a. C.|Museo del Louvre, París
    Q368138|Paleta de Narmer||h. 3100 a. C.|Museo Egipcio, El Cairo
    Q192418|Pirámide escalonada de Zoser|Imhotep|h. 2650 a. C.|Saqqara`),
  griego: list(`
    Q10288|Partenón|Ictino y Calícrates|447–432 a. C.|Acrópolis, Atenas
    Q133732|Discóbolo|Copia romana de Mirón|Original h. 450 a. C.|Palazzo Massimo, Roma
    Q1230882|Auriga de Delfos||h. 478–474 a. C.|Museo Arqueológico, Delfos
    Q252376|Vaso François|Clitias y Ergótimo|h. 570 a. C.|Museo Arqueológico Nacional, Florencia`),
  geometrico: list(`
    Q331805|Ánfora del Dípylon|Maestro del Dípylon|h. 760–750 a. C.|Museo Arqueológico Nacional, Atenas`),
  arcaico: list(`
    Q1722117|Moscóforo||h. 570–560 a. C.|Museo de la Acrópolis, Atenas
    Q775405|Kouros de Anavyssos||h. 530 a. C.|Museo Arqueológico Nacional, Atenas
    Q492894|Koré del peplo||h. 530 a. C.|Museo de la Acrópolis, Atenas
    Q2020438|Dama de Auxerre||h. 640–630 a. C.|Museo del Louvre, París`),
  clasico: list(`
    Q1136305|Doríforo|Copia romana de Policleto|Original h. 440 a. C.|Museo Arqueológico Nacional, Nápoles
    Q205259|Bronces de Riace||h. 460–430 a. C.|Museo Nacional, Reggio Calabria
    Q1573003|Dios del cabo Artemisio||h. 460 a. C.|Museo Arqueológico Nacional, Atenas
    Q242741|Erecteion||421–406 a. C.|Acrópolis, Atenas
    Q1518432|Hermes con el niño Dioniso|Atribuido a Praxíteles|h. 340 a. C.|Museo Arqueológico, Olimpia`),
  helenistico: list(`
    Q216402|Victoria de Samotracia||h. 190 a. C.|Museo del Louvre, París
    Q151952|Venus de Milo||h. 150–125 a. C.|Museo del Louvre, París
    Q848790|Gálata moribundo|Copia romana|Original h. 230–220 a. C.|Museos Capitolinos, Roma
    Q158058|Altar de Pérgamo||h. 170 a. C.|Museo de Pérgamo, Berlín
    Q2294491|Gálata Ludovisi|Copia romana|Original h. 230–220 a. C.|Palazzo Altemps, Roma
    Q431029|Apoxiómeno|Copia romana de Lisipo|Original h. 320 a. C.|Museos Vaticanos, Roma
    Q374591|Hércules Farnesio|Copia romana de Lisipo|Original s. IV a. C.|Museo Arqueológico Nacional, Nápoles`),
  romano: list(`
    Q10285|Coliseo||70–80|Roma
    Q99309|Panteón||h. 118–128|Roma
    Q667124|Augusto de Prima Porta||s. I|Museos Vaticanos
    Q1241298|Frescos de la Villa de los Misterios||s. I a. C.|Pompeya|Fresque des mytères, Pompéi.jpg
    Q192784|Columna de Trajano|Atribuida a Apolodoro de Damasco|113|Roma
    Q189764|Pont du Gard||s. I|Vers-Pont-du-Gard, Francia`),
  paleocristiano: list(`
    Q644288|Mausoleo de Gala Placidia||h. 425–450|Rávena|Mausoleum of Galla Placidia ceiling mosaics.jpg
    Q1291490|Sarcófago de Junio Baso||359|Museos Vaticanos
    Q186282|Santa María la Mayor||s. V|Roma`),
  bizantino: list(`
    Q570188|Trinidad|Andréi Rubliov|h. 1411–1427|Laura de la Trinidad y San Sergio, Sérguiev Posad
    Q12506|Santa Sofía|Antemio de Tralles e Isidoro de Mileto|532–537|Estambul
    Q4501499|Cristo Pantocrátor del Sinaí||s. VI|Monasterio de Santa Catalina, Sinaí
    Q807809|Marfil Barberini||s. VI|Museo del Louvre, París`),
  islamico: list(`
    Q33200|Mezquita de Córdoba||Desde 786|Córdoba
    Q9141|Taj Mahal|Ustad Ahmad Lahauri|1632–1653|Agra, India
    Q172077|Cúpula de la Roca||691–692|Jerusalén|Dome of Rock (Jerusalem 2018) 02.jpg
    Q643098|Mezquita del Sah||1611–1629|Isfahán, Irán
    Q1255269|Gran Mezquita de Kairuán||670; rehecha en el s. IX|Kairuán, Túnez
    Q178643|Mezquita de Solimán|Mimar Sinan|1550–1557|Estambul
    Q184534|Mezquita de Selim|Mimar Sinan|1568–1575|Edirne`),
  mudejar: list(`
    Q498261|Real Alcázar||Palacio mudéjar: 1364–1366|Sevilla
    Q1568115|Santa María la Blanca||h. 1180|Toledo
    Q513893|Catedral de Teruel||Desde 1171|Teruel
    Q1112601|Puerta del Sol||s. XIV|Toledo
    Q1107398|San Román||s. XIII|Toledo`),
  romanico: list(`
    Q187483|Tapiz de Bayeux||h. 1070–1080|Museo del Tapiz, Bayeux
    Q3397898|Pórtico de la Gloria|Maestro Mateo|1168–1188|Catedral de Santiago de Compostela
    Q2336216|Tapiz de la Creación||h. 1100|Catedral de Girona
    Q1010268|San Sernín||h. 1080–1120|Toulouse
    Q22720|Catedral de Espira||Desde 1030|Espira, Alemania`),
  gotico: list(`
    Q2016193|Madonna de Ognissanti|Giotto|h. 1310|Galería Uffizi, Florencia
    Q667202|Maestà|Duccio|1308–1311|Museo dell'Opera del Duomo, Siena
    Q1569622|Maestà de Santa Trinita|Cimabue|h. 1280–1290|Galería Uffizi, Florencia
    Q3504778|El beso de Judas|Giotto|h. 1305|Capilla Scrovegni, Padua
    Q193193|Sainte-Chapelle||1241–1248|París|PA00085991 - Sainte Chapelle (vitraux et chandelier).jpg
    Q2981|Notre-Dame||Desde 1163|París
    Q180274|Catedral de Chartres||1194–1220|Chartres`),
  gotico_int: list(`
    Q1055117|La adoración de los Magos|Gentile da Fabriano|1423|Galería Uffizi, Florencia
    Q979440|La Anunciación|Simone Martini y Lippo Memmi|1333|Galería Uffizi, Florencia
    Q1813497|Díptico de Wilton||h. 1395–1399|National Gallery, Londres
    Q320328|La Virgen del rosal|Stefan Lochner|h. 1440–1442|Museo Wallraf-Richartz, Colonia`),
  precolombino: list(`
    Q676203|Machu Picchu||h. 1450|Cuzco, Perú
    Q172613|Teotihuacán||h. 100 a. C.–550|Estado de México
    Q3062269|Cabeza colosal olmeca||h. 1200–400 a. C.|Parque-Museo La Venta, Villahermosa
    Q5859|Chichén Itzá||h. 600–1200|Yucatán, México
    Q3903548|Piedra de Coyolxauhqui||h. 1473|Museo del Templo Mayor, Ciudad de México`),
  renacimiento: list(`
    Q12418|La Gioconda|Leonardo da Vinci|h. 1503–1519|Museo del Louvre, París
    Q549847|La primavera|Sandro Botticelli|h. 1480|Galería Uffizi, Florencia
    Q500242|La creación de Adán|Miguel Ángel|h. 1511|Capilla Sixtina, Vaticano
    Q727875|La Venus de Urbino|Tiziano|1538|Galería Uffizi, Florencia
    Q215486|El hombre de Vitruvio|Leonardo da Vinci|h. 1490|Gallerie dell'Accademia, Venecia
    Q2293953|Venus y Marte|Sandro Botticelli|h. 1485|National Gallery, Londres
    Q3699556|Cúpula de la catedral de Florencia|Filippo Brunelleschi|1420–1436|Florencia
    Q1257947|Hospital de los Inocentes|Filippo Brunelleschi|Desde 1419|Florencia`),
  quattrocento: list(`
    Q977200|La Trinidad|Masaccio|h. 1427|Santa Maria Novella, Florencia
    Q2378534|La Anunciación|Fra Angelico|h. 1440–1445|Museo de San Marcos, Florencia
    Q1212920|La flagelación de Cristo|Piero della Francesca|h. 1460|Galería Nacional de las Marcas, Urbino
    Q546297|Lamentación sobre Cristo muerto|Andrea Mantegna|h. 1480|Pinacoteca de Brera, Milán
    Q2265370|La batalla de San Romano|Paolo Uccello|h. 1438–1440|National Gallery, Londres
    Q1227359|Los duques de Urbino|Piero della Francesca|h. 1465–1472|Galería Uffizi, Florencia
    Q2736379|La expulsión del paraíso|Masaccio|h. 1425|Capilla Brancacci, Florencia
    Q735085|David|Donatello|h. 1440|Museo del Bargello, Florencia
    Q771017|Monumento a Gattamelata|Donatello|1447–1453|Padua`),
  alto_renacimiento: list(`
    Q128910|La última cena|Leonardo da Vinci|h. 1495–1498|Santa Maria delle Grazie, Milán
    Q179900|David|Miguel Ángel|1501–1504|Galería de la Academia, Florencia
    Q328079|La Madonna Sixtina|Rafael|1512–1513|Gemäldegalerie, Dresde
    Q474338|La dama del armiño|Leonardo da Vinci|h. 1489–1491|Museo Czartoryski, Cracovia
    Q930137|La tempestad|Giorgione|h. 1508|Gallerie dell'Accademia, Venecia
    Q269342|La Virgen de las rocas|Leonardo da Vinci|h. 1483–1486|Museo del Louvre, París
    Q235242|Piedad del Vaticano|Miguel Ángel|1498–1499|Basílica de San Pedro, Vaticano
    Q12960184|Templete de San Pietro in Montorio|Donato Bramante|h. 1502|Roma`),
  ren_nordico: list(`
    Q321303|El jardín de las delicias|El Bosco|h. 1490–1500|Museo del Prado, Madrid
    Q500985|Cazadores en la nieve|Pieter Bruegel el Viejo|1565|Kunsthistorisches Museum, Viena
    Q568847|El descendimiento de la cruz|Rogier van der Weyden|h. 1435|Museo del Prado, Madrid
    Q2546309|Autorretrato|Alberto Durero|1500|Alte Pinakothek, Múnich
    Q1212937|Los embajadores|Hans Holbein el Joven|1533|National Gallery, Londres
    Q699091|La torre de Babel|Pieter Bruegel el Viejo|1563|Kunsthistorisches Museum, Viena
    Q734834|Políptico de Gante|Hubert y Jan van Eyck|1432|Catedral de San Bavón, Gante
    Q699388|Liebre joven|Alberto Durero|1502|Albertina, Viena`),
  manierismo: list(`
    Q94802|El entierro del conde de Orgaz|El Greco|1586–1588|Santo Tomé, Toledo
    Q3705703|El descendimiento|Pontormo|1526–1528|Santa Felicita, Florencia
    Q1430990|Alegoría con Venus y Cupido|Bronzino|h. 1545|National Gallery, Londres
    Q699319|Autorretrato en espejo convexo|Parmigianino|h. 1524|Kunsthistorisches Museum, Viena
    Q16333797|Vertumno (Rodolfo II)|Giuseppe Arcimboldo|h. 1590–1591|Castillo de Skokloster, Suecia
    Q2714617|El expolio|El Greco|1577–1579|Catedral de Toledo`),
  barroco: list(`
    Q1333433|Éxtasis de santa Teresa|Gian Lorenzo Bernini|1647–1652|Santa Maria della Vittoria, Roma
    Q661378|Lección de anatomía del doctor Tulp|Rembrandt|1632|Mauritshuis, La Haya
    Q2268524|Las tres Gracias|Peter Paul Rubens|1630–1635|Museo del Prado, Madrid
    Q2653851|La erección de la cruz|Peter Paul Rubens|1610–1611|Catedral de Amberes
    Q945850|Apolo y Dafne|Gian Lorenzo Bernini|1622–1625|Galería Borghese, Roma
    Q275349|Venus del espejo|Diego Velázquez|h. 1647–1651|National Gallery, Londres
    Q512755|El regreso del hijo pródigo|Rembrandt|h. 1668|Museo del Hermitage, San Petersburgo`),
  caravaggismo: list(`
    Q2470123|Judit y Holofernes|Caravaggio|h. 1599|Palazzo Barberini, Roma
    Q2247406|Judit decapitando a Holofernes|Artemisia Gentileschi|h. 1612–1613|Museo de Capodimonte, Nápoles
    Q318947|La cena de Emaús|Caravaggio|1601|National Gallery, Londres
    Q3210253|La Magdalena de la lamparilla|Georges de La Tour|h. 1640–1645|Museo del Louvre, París
    Q2627056|David con la cabeza de Goliat|Caravaggio|h. 1610|Galería Borghese, Roma
    Q2011510|Baco|Caravaggio|h. 1596|Galería Uffizi, Florencia
    Q743643|San José carpintero|Georges de La Tour|h. 1642|Museo del Louvre, París`),
  siglo_oro_nl: list(`
    Q167605|La lechera|Johannes Vermeer|h. 1657–1658|Rijksmuseum, Ámsterdam
    Q523974|Vista de Delft|Johannes Vermeer|h. 1660–1661|Mauritshuis, La Haya
    Q588695|El arte de la pintura|Johannes Vermeer|h. 1666–1668|Kunsthistorisches Museum, Viena
    Q13726073|El jilguero|Carel Fabritius|1654|Mauritshuis, La Haya
    Q965124|El caballero sonriente|Frans Hals|1624|Colección Wallace, Londres
    Q2881603|El molino de Wijk bij Duurstede|Jacob van Ruisdael|h. 1670|Rijksmuseum, Ámsterdam
    Q45130|El geógrafo|Johannes Vermeer|1669|Museo Städel, Fráncfort`),
  siglo_oro_es: list(`
    Q1133420|La rendición de Breda|Diego Velázquez|h. 1635|Museo del Prado, Madrid
    Q6038780|Bodegón con cacharros|Francisco de Zurbarán|h. 1650|Museo del Prado, Madrid
    Q2471800|Vieja friendo huevos|Diego Velázquez|1618|Galería Nacional de Escocia, Edimburgo
    Q90563978|Bodegón con membrillo, repollo, melón y pepino|Juan Sánchez Cotán|h. 1602|Museo de Arte de San Diego
    Q4693305|Agnus Dei|Francisco de Zurbarán|1635–1640|Museo del Prado, Madrid
    Q2450139|Niños comiendo uvas y melón|Bartolomé Esteban Murillo|h. 1645–1650|Alte Pinakothek, Múnich
    Q984058|Las hilanderas|Diego Velázquez|h. 1655–1660|Museo del Prado, Madrid`),
  rococo: list(`
    Q531329|Peregrinación a la isla de Citera|Antoine Watteau|1717|Museo del Louvre, París
    Q3387944|Pierrot|Antoine Watteau|h. 1718–1719|Museo del Louvre, París
    Q3556817|Diana saliendo del baño|François Boucher|1742|Museo del Louvre, París
    Q2629423|Joven leyendo|Jean-Honoré Fragonard|h. 1769|National Gallery of Art, Washington
    Q3228069|El cerrojo|Jean-Honoré Fragonard|h. 1777|Museo del Louvre, París
    Q766011|La muestra de Gersaint|Antoine Watteau|1720–1721|Palacio de Charlottenburg, Berlín
    Q18167078|El banquete de Cleopatra|Giambattista Tiepolo|1743–1744|National Gallery of Victoria, Melbourne
    Q19911765|Alegoría de los planetas y los continentes|Giambattista Tiepolo|1752|Museo Metropolitano, Nueva York`),
  neoclasicismo: list(`
    Q636537|La muerte de Marat|Jacques-Louis David|1793|Museos Reales de Bellas Artes, Bruselas
    Q517408|Psique reanimada por el beso del Amor|Antonio Canova|1787–1793|Museo del Louvre, París
    Q1978815|La gran odalisca|Jean-Auguste-Dominique Ingres|1814|Museo del Louvre, París
    Q59201|Napoleón cruzando los Alpes|Jacques-Louis David|1801–1805|Castillo de Malmaison
    Q1231009|La coronación de Napoleón|Jacques-Louis David|1805–1807|Museo del Louvre, París
    Q3080509|La bañista de Valpinçon|Jean-Auguste-Dominique Ingres|1808|Museo del Louvre, París`),
  romanticismo: list(`
    Q29530|La libertad guiando al pueblo|Eugène Delacroix|1830|Museo del Louvre, París
    Q212616|La balsa de la Medusa|Théodore Géricault|1818–1819|Museo del Louvre, París
    Q1091086|El 3 de mayo en Madrid|Francisco de Goya|1814|Museo del Prado, Madrid
    Q257580|El Temerario remolcado a dique seco|J. M. W. Turner|1839|National Gallery, Londres
    Q1150997|Saturno devorando a su hijo|Francisco de Goya|1820–1823|Museo del Prado, Madrid
    Q194137|El mar de hielo|Caspar David Friedrich|1823–1824|Hamburger Kunsthalle, Hamburgo
    Q2339059|Lluvia, vapor y velocidad|J. M. W. Turner|1844|National Gallery, Londres
    Q693746|El monje junto al mar|Caspar David Friedrich|1808–1810|Alte Nationalgalerie, Berlín`),
  prerrafaelitas: list(`
    Q2445726|La dama de Shalott|John William Waterhouse|1888|Tate Britain, Londres
    Q977777|Proserpina|Dante Gabriel Rossetti|1874|Tate Britain, Londres
    Q2712679|Beata Beatrix|Dante Gabriel Rossetti|h. 1864–1870|Tate Britain, Londres
    Q7715071|El despertar de la conciencia|William Holman Hunt|1853|Tate Britain, Londres
    Q9295442|Hilas y las ninfas|John William Waterhouse|1896|Manchester Art Gallery
    Q4281369|Mariana|John Everett Millais|1851|Tate Britain, Londres`),
  realismo: list(`
    Q540488|Un entierro en Ornans|Gustave Courbet|1849–1850|Museo de Orsay, París
    Q2571560|El ángelus|Jean-François Millet|1857–1859|Museo de Orsay, París
    Q1167178|El taller del pintor|Gustave Courbet|1854–1855|Museo de Orsay, París
    Q175628|Los sirgadores del Volga|Iliá Repin|1870–1873|Museo Ruso, San Petersburgo
    Q1766454|Los acuchilladores de parqué|Gustave Caillebotte|1875|Museo de Orsay, París
    Q3642171|El encuentro (Buenos días, señor Courbet)|Gustave Courbet|1854|Museo Fabre, Montpellier`),
  barbizon: list(`
    Q7571529|Recuerdo de Mortefontaine|Camille Corot|1864|Museo del Louvre, París
    Q20540661|El sembrador|Jean-François Millet|1850|Museo de Bellas Artes, Boston
    Q3921662|La primavera|Jean-François Millet|1868–1873|Museo de Orsay, París
    Q13107489|La cosecha|Charles-François Daubigny|1851|Museo de Orsay, París
    Q19912312|El bosque en invierno al atardecer|Théodore Rousseau|h. 1846–1867|The Met, Nueva York`),
  impresionismo: list(`
    Q683274|Baile en el Moulin de la Galette|Pierre-Auguste Renoir|1876|Museo de Orsay, París
    Q2395218|Mujer con sombrilla|Claude Monet|1875|National Gallery of Art, Washington
    Q1167907|El almuerzo de los remeros|Pierre-Auguste Renoir|1880–1881|Colección Phillips, Washington
    Q5966403|La cuna|Berthe Morisot|1872|Museo de Orsay, París
    Q1239950|La absenta|Edgar Degas|1875–1876|Museo de Orsay, París
    Q1245354|Un bar del Folies-Bergère|Édouard Manet|1882|Courtauld Gallery, Londres
    Q1452762|Calle de París, día lluvioso|Gustave Caillebotte|1877|Art Institute of Chicago
    Q3172226|El baño del niño|Mary Cassatt|1893|Art Institute of Chicago
    Q3643151|Bulevar Montmartre de noche|Camille Pissarro|1897|National Gallery, Londres`),
  neoimpresionismo: list(`
    Q1090837|Bañistas en Asnières|Georges Seurat|1884|National Gallery, Londres
    Q2275610|El circo|Georges Seurat|1890–1891|Museo de Orsay, París
    Q19883434|Retrato de Félix Fénéon|Paul Signac|1890|MoMA, Nueva York
    Q24018830|El desayuno|Paul Signac|1886–1887|Museo Kröller-Müller, Otterlo
    Q17492552|El aire de la tarde|Henri-Edmond Cross|h. 1893|Museo de Orsay, París
    Q17493856|El hombre al timón|Théo van Rysselberghe|1892|Museo de Orsay, París`),
  postimpresionismo: list(`
    Q724377|El dormitorio en Arlés|Vincent van Gogh|1888|Museo Van Gogh, Ámsterdam
    Q890678|¿De dónde venimos? ¿Quiénes somos? ¿Adónde vamos?|Paul Gauguin|1897–1898|Museo de Bellas Artes, Boston
    Q6903108|La montaña Sainte-Victoire con gran pino|Paul Cézanne|h. 1887|Courtauld Gallery, Londres
    Q1764395|La visión tras el sermón|Paul Gauguin|1888|Galería Nacional de Escocia, Edimburgo
    Q3607521|En el Moulin Rouge|Henri de Toulouse-Lautrec|1892–1895|Art Institute of Chicago
    Q1025704|Terraza de café por la noche|Vincent van Gogh|1888|Museo Kröller-Müller, Otterlo
    Q634122|Trigal con cuervos|Vincent van Gogh|1890|Museo Van Gogh, Ámsterdam
    Q3956440|El cesto de manzanas|Paul Cézanne|h. 1893|Art Institute of Chicago`),
  simbolismo: list(`
    Q354396|Retrato de Adele Bloch-Bauer I|Gustav Klimt|1907|Neue Galerie, Nueva York
    Q3818663|La aparición|Gustave Moreau|h. 1876|Museo de Orsay, París
    Q3793426|El cíclope|Odilon Redon|h. 1914|Museo Kröller-Müller, Otterlo
    Q30880783|Las caricias|Fernand Khnopff|1896|Museos Reales de Bellas Artes, Bruselas
    Q15874516|El pecado|Franz von Stuck|1893|Neue Pinakothek, Múnich|Franz von Stuck 004.jpg
    Q2324643|Judit I|Gustav Klimt|1901|Belvedere, Viena`),
  art_nouveau: list(`
    Q20067074|Gismonda|Alphonse Mucha|1894|Litografía, varias colecciones
    Q461371|Casa Batlló|Antoni Gaudí|1904–1906|Barcelona
    Q4193020|Zodiaco|Alphonse Mucha|1896|Litografía, varias colecciones
    Q17029800|El árbol de la vida|Gustav Klimt|1910–1911|MAK, Viena
    Q25215424|El clímax|Aubrey Beardsley|1893|Ilustración para Salomé, de Oscar Wilde
    Q212867|Park Güell|Antoni Gaudí|1900–1914|Barcelona`),
  nabis: list(`
    Q17493749|Las musas|Maurice Denis|1893|Museo de Orsay, París
    Q17492718|La pelota|Félix Vallotton|1899|Museo de Orsay, París
    Q3139726|Homenaje a Cézanne|Maurice Denis|1900|Museo de Orsay, París
    Q19883442|Interior, madre y hermana del artista|Édouard Vuillard|1893|MoMA, Nueva York
    Q47517342|La habitación roja|Félix Vallotton|1898|Museo Cantonal de Bellas Artes, Lausana
    Q17492345|La bruja del gato negro|Paul Ranson|1893|Museo de Orsay, París`),
  fauvismo: list(`
    Q56298854|El jorobado|Alexéi von Jawlensky|1906|Lenbachhaus, Múnich
    Q56010830|Dama con abanico|Alexéi von Jawlensky|1909|Museo de Wiesbaden
    Q20992173|La planchadora|Rik Wouters|1912|Museo Real de Bellas Artes, Amberes
    Q21622665|Autorretrato con parche negro|Rik Wouters|1915|Museo Real de Bellas Artes, Amberes
    Q15884224|Mujer sentada junto a la ventana|Rik Wouters|1915|Museo de Bellas Artes, Gante
    Q142459173|Bailarina española|Alexéi von Jawlensky|1909|Lenbachhaus, Múnich`),
  expresionismo: list(`
    Q1989780|Madonna|Edvard Munch|1894|Museo Munch, Oslo
    Q3208135|La danza de la vida|Edvard Munch|1899–1900|Museo Nacional, Oslo
    Q18208623|Ansiedad|Edvard Munch|1894|Museo Munch, Oslo
    Q2438357|La muerte y la doncella|Egon Schiele|1915|Belvedere, Viena
    Q28797693|Autorretrato con alquequenje|Egon Schiele|1912|Museo Leopold, Viena
    Q1555137|Retrato de Wally|Egon Schiele|1912|Museo Leopold, Viena
    Q22570122|Autorretrato en el sexto aniversario de boda|Paula Modersohn-Becker|1906|Museo Paula Modersohn-Becker, Bremen`),
  die_brucke: list(`
    Q3476580|Escena callejera en Berlín|Ernst Ludwig Kirchner|1913|Neue Galerie, Nueva York
    Q18920504|Potsdamer Platz|Ernst Ludwig Kirchner|1914|Neue Nationalgalerie, Berlín
    Q24953623|Autorretrato como soldado|Ernst Ludwig Kirchner|1915|Allen Memorial Art Museum, Oberlin
    Q3850538|Marzella|Ernst Ludwig Kirchner|1909–1910|Moderna Museet, Estocolmo
    Q2972870|Cinco mujeres en la calle|Ernst Ludwig Kirchner|1913|Museo Ludwig, Colonia
    Q111799504|Pareja de amantes|Otto Mueller|1919|Museo de Bellas Artes, Leipzig`),
  blaue_reiter: list(`
    Q15461864|Los grandes caballos azules|Franz Marc|1911|Walker Art Center, Mineápolis
    Q1197647|La torre de los caballos azules|Franz Marc|1913|En paradero desconocido desde 1945
    Q3793374|El jinete azul|Vasili Kandinsky|1903|Colección privada
    Q1218349|La vaca amarilla|Franz Marc|1911|Museo Guggenheim, Nueva York
    Q2432407|Destinos animales|Franz Marc|1913|Kunstmuseum, Basilea
    Q54902221|Dama con chaqueta verde|August Macke|1913|Museo Ludwig, Colonia
    Q28839414|Los zorros|Franz Marc|1913|Kunstpalast, Düsseldorf`),
  nueva_objetividad: list(`
    Q104529774|Desnudo femenino con cabeza de yeso|Georg Scholz|1927|Staatliche Kunsthalle, Karlsruhe
    Q105642403|Monumento a las prótesis desconocidas|Heinrich Hoerle|1930|Museo Von der Heydt, Wuppertal
    Q110934782|Autorretrato|Anita Rée|1930|Hamburger Kunsthalle, Hamburgo`),
  cubismo: list(`
    Q18687780|Retrato de Josette Gris|Juan Gris|1916|Museo Reina Sofía, Madrid
    Q18687778|Violín y guitarra|Juan Gris|1913|Museo Reina Sofía, Madrid
    Q60329141|El desayuno|Juan Gris|1915|Centro Pompidou, París
    Q19018655|Campo de Marte: la torre roja|Robert Delaunay|1911–1923|Art Institute of Chicago
    Q10368659|El salto del conejo|Amadeo de Souza-Cardoso|1911|Art Institute of Chicago
    Q20816444|Hombre en un café|Juan Gris|1912|Museo de Arte, Filadelfia`),
  cubismo_analitico: list(`
    Q20190963|Juan Legua|Juan Gris|1911|The Met, Nueva York
    Q19882588|Casas en París|Juan Gris|1911|Museo Guggenheim, Nueva York
    Q5598238|El árbol gris|Piet Mondrian|1911|Kunstmuseum, La Haya
    Q18710646|Naturaleza muerta con jarrón de jengibre 2|Piet Mondrian|1912|Kunstmuseum, La Haya
    Q130544291|Retrato de un filósofo|Liubov Popova|1915|Museo Ruso, San Petersburgo`),
  cubismo_sintetico: list(`
    Q6461080|La botella de anís|Juan Gris|1914|Museo Reina Sofía, Madrid
    Q19922091|Violín y naipes sobre una mesa|Juan Gris|1913|The Met, Nueva York
    Q20189543|Arlequín con guitarra|Juan Gris|1917|The Met, Nueva York
    Q19922323|Naturaleza muerta con guitarra|Juan Gris|1913|The Met, Nueva York
    Q18687779|Jarra de vino y vaso|Juan Gris|1916|Museo Reina Sofía, Madrid`),
  orfismo: list(`
    Q19861802|Homenaje a Blériot|Robert Delaunay|1914|Kunstmuseum, Basilea
    Q19861807|Ventanas abiertas simultáneamente|Robert Delaunay|1912|Hamburger Kunsthalle, Hamburgo
    Q3205427|El equipo de Cardiff|Robert Delaunay|1912–1913|Van Abbemuseum, Eindhoven
    Q3030602|El primer disco|Robert Delaunay|1912–1913|Colección privada
    Q21711949|Mujer portuguesa|Robert Delaunay|1916|Museo Thyssen-Bornemisza, Madrid
    Q18927476|La ciudad de París|Robert Delaunay|1910–1912|Centro Pompidou, París`),
  futurismo: list(`
    Q587514|La ciudad que se levanta|Umberto Boccioni|1910|MoMA, Nueva York
    Q934482|La calle entra en la casa|Umberto Boccioni|1911|Museo Sprengel, Hannover
    Q3230384|Estados de ánimo I: los adioses|Umberto Boccioni|1911|MoMA, Nueva York
    Q46998093|Elasticidad|Umberto Boccioni|1912|Museo del Novecento, Milán
    Q3937080|Riña en la galería|Umberto Boccioni|1910|Pinacoteca de Brera, Milán
    Q19883586|La risa|Umberto Boccioni|1911|MoMA, Nueva York`),
  vorticismo: list(`
    Q27781609|Pájaros erguidos|Henri Gaudier-Brzeska|1914|MoMA, Nueva York
    Q27781604|Alfred Wolmark|Henri Gaudier-Brzeska|1913|Galerías Nacionales de Escocia
    Q27781618|Horace Brodzky|Henri Gaudier-Brzeska|1913|Tate, Londres`),
  abstraccion: list(`
    Q19609199|Composición VIII|Vasili Kandinsky|1923|Museo Guggenheim, Nueva York
    Q18705525|Amarillo-rojo-azul|Vasili Kandinsky|1925|Centro Pompidou, París
    Q16543389|Composición VI|Vasili Kandinsky|1913|Museo del Hermitage, San Petersburgo
    Q105009168|Los diez mayores, n.º 7: edad adulta|Hilma af Klint|1907|Fundación Hilma af Klint, Estocolmo
    Q3609042|Algunos círculos|Vasili Kandinsky|1926|Museo Guggenheim, Nueva York
    Q105579741|El cisne|Hilma af Klint|1914–1915|Fundación Hilma af Klint, Estocolmo
    Q18710645|Evolución|Piet Mondrian|1911|Kunstmuseum, La Haya`),
  suprematismo: list(`
    Q579455|Blanco sobre blanco|Kazimir Malévich|1918|MoMA, Nueva York
    Q17086791|Cuadrado rojo|Kazimir Malévich|1915|Museo Ruso, San Petersburgo
    Q1523466|Composición suprematista|Kazimir Malévich|1916|Colección privada
    Q18170345|Cruz negra|Kazimir Malévich|1915|Centro Pompidou, París
    Q4518897|Círculo negro|Kazimir Malévich|h. 1924|Museo Ruso, San Petersburgo
    Q12015640|Línea verde|Olga Rózanova|1917|Museo Kremlin de Rostov
    Q28548384|Suprematismo dinámico|Kazimir Malévich|1915–1916|Tate Modern, Londres`),
  constructivismo: list(`
    Q19883820|Proun 19D|El Lissitzky|h. 1920–1921|MoMA, Nueva York
    Q49211846|Proun 99|El Lissitzky|h. 1924|Yale University Art Gallery, New Haven
    Q28709326|Proun 1E (La ciudad)|El Lissitzky|1920|Museo Nacional de Arte, Bakú
    Q19883785|Arquitectónica pictórica|Liubov Popova|1917|MoMA, Nueva York
    Q24046495|Proun G. B. A.|El Lissitzky|h. 1923|Kunstmuseum, La Haya
    Q662367|Torre de Shújov|Vladímir Shújov|1920–1922|Moscú`),
  de_stijl: list(`
    Q7673433|Tableau I|Piet Mondrian|1921|Kunstmuseum, La Haya
    Q18710661|Composición con gran plano rojo, amarillo, negro, gris y azul|Piet Mondrian|1921|Kunstmuseum, La Haya
    Q2590144|Contracomposición V|Theo van Doesburg|1924|Stedelijk Museum, Ámsterdam
    Q2648692|Composición VIII (La vaca)|Theo van Doesburg|h. 1918|MoMA, Nueva York
    Q1816640|Ritmo de una danza rusa|Theo van Doesburg|1918|MoMA, Nueva York
    Q2329816|Jugadores de cartas|Theo van Doesburg|1916–1917|Kunstmuseum, La Haya`),
  bauhaus: list(`
    Q3210239|Máquina de trinar|Paul Klee|1922|MoMA, Nueva York
    Q18705520|Sobre blanco II|Vasili Kandinsky|1923|Centro Pompidou, París
    Q1589802|Camino principal y caminos laterales|Paul Klee|1929|Museo Ludwig, Colonia
    Q19883984|Gato y pájaro|Paul Klee|1928|MoMA, Nueva York
    Q22570081|Grupo concéntrico|Oskar Schlemmer|1925|Staatsgalerie, Stuttgart
    Q537640|Angelus Novus|Paul Klee|1920|Museo de Israel, Jerusalén`),
  dadaismo: list(`
    Q138581656|Cabeza dadá|Sophie Taeuber-Arp|1920|Centro Pompidou, París
    taeuber-marionetas|Marionetas para El rey ciervo|Sophie Taeuber-Arp|1918|Museum für Gestaltung, Zúrich|Sophie Taeuber-Arp, Marionettes.jpg
    taeuber-estudio|Estudio para una marioneta|Sophie Taeuber-Arp|h. 1918|The Met, Nueva York|Study for a Marionette MET DP213910.jpg`),
};
