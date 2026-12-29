// Fichas de artistas: biografía breve y otras obras clave. Las obras con imagen salen de las que ya están en el sitio.
import type { Extra, Work } from "./extras";
import { LAYOUT, type Node } from "./timeline";
import PORTRAITS from "./portraits.json";

export type Artist = {
  slug: string;
  name: string;
  /** Vida: años y lugares. */
  dates: string;
  places: string;
  bio: string;
  /** Obras importantes que no tienen imagen en el sitio. */
  key: string[];
  /** Nombres con los que aparece en las listas de las corrientes (lib/data.ts). */
  listed: string[];
  /** Cómo se reconoce su autoría en las obras del sitio, sin tildes ni mayúsculas. */
  match: RegExp;
  /** Corriente que se abre de fondo, si no es la primera en la que aparece. */
  main?: string;
};
type Portrait = { src: string; photo?: string; license?: string };
export const portraits = PORTRAITS as Record<string, Portrait | undefined>;

// slug | nombre | años | lugares | nombres en las listas | patrón de autoría | corriente principal (opcional)
// biografía
// otras obras clave, separadas por punto y coma
const TEXT = `
fidias | Fidias | h. 490 – h. 430 a. C. | Atenas | Fidias | fidias
El escultor más célebre de la Atenas de Pericles. Dirigió la decoración del Partenón y creó dos estatuas colosales de oro y marfil que la Antigüedad admiró como a pocas. Ninguna se conserva: las conocemos por textos, monedas y copias pequeñas.
Atenea Pártenos (438 a. C., perdida); Zeus de Olimpia (h. 435 a. C., perdido)

policleto | Policleto | s. V a. C. | Argos | Policleto | policleto
Escultor en bronce que quiso reducir la belleza a números. Escribió un tratado, el Canon, con las proporciones ideales del cuerpo, y las aplicó en atletas que descansan el peso en una sola pierna. Sus obras se conocen por copias romanas en mármol.
Diadúmeno (h. 430 a. C., copias romanas); Amazona herida (h. 430 a. C., copias romanas)

praxiteles | Praxíteles | s. IV a. C. | Atenas | Praxíteles | praxiteles
Suavizó el ideal clásico con cuerpos en curva, piel delicada y dioses que parecen descansar. Su Afrodita de Cnido fue el primer gran desnudo femenino de la escultura griega y atrajo viajeros durante siglos.
Afrodita de Cnido (h. 350 a. C., copias romanas); Apolo Sauróctono (h. 350 a. C., copias romanas)

miron | Mirón | s. V a. C. | Eléuteras, Atenas | Mirón | miron
Broncista griego famoso por captar el instante de máxima tensión de un movimiento. Los antiguos elogiaban también su vaca de bronce, tan real que engañaba al ganado. Sus originales se han perdido y quedan copias romanas.
Atenea y Marsias (h. 450 a. C., copias romanas)

agesandro | Agesandro | s. I a. C. | Rodas | Agesandro | agesandro
Escultor de la isla de Rodas. Según Plinio el Viejo, talló el Laocoonte junto con Polidoro y Atenodoro. Los tres nombres aparecen también en las esculturas de la gruta de Sperlonga, con escenas de las aventuras de Ulises.
Grupo de Escila, Sperlonga (s. I a. C. – s. I); Ulises ciega a Polifemo, Sperlonga (s. I a. C. – s. I)

exequias | Exequias | Activo h. 545–530 a. C. | Atenas | Exekias | exequias
Alfarero y pintor, el gran maestro de las figuras negras. Firmaba sus vasos y prefería los momentos de calma antes de la tragedia. Rayaba los detalles con una finura que parece de orfebre.
Copa de Dioniso (h. 530 a. C.); Aquiles y Pentesilea (h. 540–530 a. C.)

tutmose | Tutmose | Activo h. 1350 a. C. | Amarna, Egipto | Tutmose (escultor) | tutmose
Escultor de la corte de Akenatón. En 1912 se excavó su taller en Amarna, con retratos de la familia real y modelos de yeso de un naturalismo poco común en Egipto. Entre ellos estaba el busto de Nefertiti.
Cabezas de yeso del taller de Amarna (h. 1350 a. C.)

andrei-rubliov | Andréi Rubliov | h. 1360 – h. 1430 | Moscú | Andréi Rubliov | rubliov
Monje y pintor de iconos, el más venerado de Rusia. Tomó la tradición bizantina y la volvió serena, con líneas suaves y colores claros. La Iglesia ortodoxa rusa lo declaró santo en 1988.
Cristo Redentor de Zvenígorod (h. 1410); Frescos de la catedral de la Dormición, Vladímir (1408)

ustad-ahmad-lahauri | Ustad Ahmad Lahauri | h. 1580 – 1649 | Lahore, Delhi | Ustad Ahmad Lahauri | lahauri
Arquitecto de la corte mogol al que se atribuye el diseño principal del Taj Mahal, encargado por Shah Jahan como tumba de su esposa Mumtaz Mahal. Trabajó también en el Fuerte Rojo de Delhi.
Fuerte Rojo de Delhi (1639–1648)

maestro-de-taull | Maestro de Taüll | Activo h. 1123 | Valle de Bohí, Lérida | Maestro de Taüll | maestro de taull
Pintor anónimo que decoró el ábside de Sant Climent de Taüll, en los Pirineos. Sus contornos firmes, sus colores intensos y sus miradas frontales hacen de él una de las cumbres de la pintura románica europea.
Pinturas de San Baudelio de Berlanga (atribución discutida, s. XII)

maestro-mateo | Maestro Mateo | h. 1150 – h. 1217 | Santiago de Compostela | Maestro Mateo | maestro mateo
Arquitecto y escultor que dirigió las obras de la catedral de Santiago desde 1168, con sueldo del rey Fernando II de León. Sus apóstoles conversan y sonríen, algo que ya anuncia el gótico.
Coro de piedra de la catedral de Santiago (h. 1200)

giotto | Giotto | h. 1267 – 1337 | Florencia | Giotto | giotto
Devolvió a la pintura el peso, el espacio y la emoción. Sus figuras ocupan un lugar creíble y se miran, lloran o se abrazan. Vasari y sus contemporáneos lo vieron como el punto de partida de la pintura moderna italiana.
Campanario de la catedral de Florencia (desde 1334); Capilla Bardi, Santa Croce (h. 1325)

duccio | Duccio di Buoninsegna | h. 1255 – h. 1319 | Siena | Duccio | duccio
Fundador de la escuela de Siena. Partió de los iconos bizantinos y les añadió delicadeza, color y narración. Cuando terminó su Maestà, la ciudad la llevó en procesión hasta la catedral.
Madonna Rucellai (1285)

simone-martini | Simone Martini | h. 1284 – 1344 | Siena, Aviñón | Simone Martini | simone martini
Pintor sienés de líneas elegantes y oros refinados, amigo del poeta Petrarca. Trabajó para la corte de Nápoles y para la papal de Aviñón, y su estilo fue una de las bases del gótico internacional.
Maestà del Palacio Público de Siena (1315); San Luis de Tolosa (1317)

hermanos-limbourg | Hermanos Limbourg | Activos h. 1400–1416 | Nimega, París, Bourges | Hermanos Limbourg | limbourg
Pol, Herman y Johan, miniaturistas de los Países Bajos al servicio del duque de Berry. Sus calendarios mezclan lujo cortesano y vida campesina con un detalle asombroso. Los tres murieron en 1416 y dejaron sin terminar su obra maestra.
Las muy ricas horas: febrero (h. 1412–1416)

gentile-da-fabriano | Gentile da Fabriano | h. 1370 – 1427 | Fabriano, Florencia, Roma | Gentile da Fabriano | gentile da fabriano
Uno de los pintores más solicitados de su tiempo en Italia. Cubría sus tablas de oro, telas ricas y animales exóticos, pero también estudió la luz natural y pintó de las primeras escenas nocturnas convincentes.
Políptico de Valle Romita (h. 1410); Políptico Quaratesi (1425)

leonardo-da-vinci | Leonardo da Vinci | 1452 – 1519 | Vinci, Florencia, Milán, Amboise | Leonardo | leonardo da vinci | alto_renacimiento
Pintor, ingeniero y observador incansable. Terminó pocos cuadros, pero en ellos inventó el sfumato, un paso casi invisible de la luz a la sombra. Llenó miles de páginas con dibujos de anatomía, agua, máquinas y vuelo.
La Anunciación (h. 1472); La Virgen, el Niño y santa Ana (h. 1503–1519); San Juan Bautista (h. 1513–1516)

miguel-angel | Miguel Ángel | 1475 – 1564 | Caprese, Florencia, Roma | Miguel Ángel | miguel angel|michelangelo buonarroti | alto_renacimiento
Se consideraba escultor antes que nada, pero también pintó la Capilla Sixtina y diseñó la cúpula de San Pedro. Sus cuerpos tensos y monumentales expresan una lucha interior. En vida ya lo llamaban «el divino».
Bóveda de la Capilla Sixtina (1508–1512); Moisés (h. 1513–1515); El juicio final (1536–1541)

rafael | Rafael | 1483 – 1520 | Urbino, Florencia, Roma | Rafael | rafael|raphael | alto_renacimiento
Maestro del equilibrio y la gracia. Aprendió de Perugino, Leonardo y Miguel Ángel, y a los 25 años ya decoraba las estancias del papa Julio II. Murió con 37 años, al frente del mayor taller de Roma.
Los desposorios de la Virgen (1504); El triunfo de Galatea (h. 1512); La transfiguración (1516–1520)

sandro-botticelli | Sandro Botticelli | h. 1445 – 1510 | Florencia | Botticelli | botticelli
Pintor favorito del círculo de los Médici. Dio forma a los mitos clásicos con líneas ondulantes y figuras melancólicas. Tras la crisis religiosa de Savonarola, su pintura se volvió más austera, y quedó olvidado hasta el siglo XIX.
La adoración de los Magos (h. 1475); La natividad mística (1500)

masaccio | Masaccio | 1401 – 1428 | San Giovanni Valdarno, Florencia, Roma | Masaccio | masaccio
En apenas seis años de carrera cambió la pintura. Aplicó la perspectiva matemática y una luz coherente que da peso a los cuerpos. Murió en Roma con unos 26 años, y sus frescos fueron escuela para Miguel Ángel.
San Pedro sana con su sombra (h. 1425); Políptico de Pisa (1426)

piero-della-francesca | Piero della Francesca | h. 1415 – 1492 | Sansepolcro, Arezzo, Urbino | Piero della Francesca | piero della francesca
Pintor y matemático que escribió tratados de geometría y perspectiva. Sus escenas parecen detenidas en una luz clara y silenciosa. El siglo XX lo redescubrió como un precursor de la forma pura.
La leyenda de la Vera Cruz (h. 1452–1466); La resurrección (h. 1463); El bautismo de Cristo (h. 1440–1450)

jan-van-eyck | Jan van Eyck | h. 1390 – 1441 | Brujas | Jan van Eyck | jan van eyck
Pintor de la corte de Borgoña. No inventó el óleo, como se creyó, pero lo llevó a un nivel nuevo con capas transparentes que imitan metal, pelo o vidrio. Firmaba algunos cuadros con su lema: «Como yo puedo».
La Virgen del canciller Rolin (h. 1435); Hombre con turbante rojo (1433)

el-bosco | El Bosco | h. 1450 – 1516 | Bolduque | El Bosco | el bosco
Jheronimus van Aken pintó pecados, tentaciones e infiernos con criaturas imposibles. Vivió como un ciudadano respetado de Bolduque. Felipe II reunió muchas de sus obras, por eso las principales están en Madrid.
El carro de heno (h. 1512–1515); Las tentaciones de san Antonio (h. 1501)

alberto-durero | Alberto Durero | 1471 – 1528 | Núremberg | Durero | durero|durer
Llevó el Renacimiento italiano al norte y convirtió el grabado en un gran arte. Sus estampas circularon por toda Europa y lo hicieron famoso. Fue de los primeros en retratarse a sí mismo una y otra vez.
Los cuatro jinetes del Apocalipsis (1498); El caballero, la muerte y el diablo (1513); Melancolía I (1514)

pieter-bruegel | Pieter Bruegel el Viejo | h. 1525 – 1569 | Amberes, Bruselas | Bruegel | pieter bruegel
Pintó a los campesinos con humor y precisión cuando casi nadie los consideraba un tema digno. Sus paisajes, vistos desde lo alto, están llenos de pequeñas historias y refranes. Sus hijos continuaron el oficio.
Proverbios flamencos (1559); El triunfo de la muerte (h. 1562); Boda campesina (h. 1567)

pontormo | Pontormo | 1494 – 1557 | Pontorme, Florencia | Pontormo | pontormo
Jacopo Carucci rompió la calma del Renacimiento con colores ácidos, cuerpos sin peso y espacios inquietos. Era solitario y obsesivo: dejó un diario en el que anotaba lo que comía y lo que pintaba cada día.
La visitación (h. 1528–1529)

parmigianino | Parmigianino | 1503 – 1540 | Parma, Roma | Parmigianino | parmigianino
Francesco Mazzola triunfó en Roma siendo muy joven gracias a su autorretrato en un espejo curvo. Alargó las figuras hasta lograr una elegancia artificial y refinada. Según Vasari, la alquimia acabó por consumirlo.
Antea (h. 1535); Cupido tallando su arco (h. 1533–1535)

el-greco | El Greco | 1541 – 1614 | Candía (Creta), Venecia, Roma, Toledo | El Greco | el greco
Doménikos Theotokópoulos empezó como pintor de iconos en Creta y pasó por Venecia y Roma antes de instalarse en Toledo. Sus figuras alargadas y sus luces fantasmales no gustaron a Felipe II, pero sí a los pintores modernos.
El caballero de la mano en el pecho (h. 1580); El quinto sello del Apocalipsis (1608–1614); Laocoonte (h. 1610–1614)

caravaggio | Caravaggio | 1571 – 1610 | Milán, Roma, Nápoles, Malta | Caravaggio | caravaggio | caravaggismo
Michelangelo Merisi pintó santos con rostros de la calle, iluminados por un foco violento en plena oscuridad. En 1606 mató a un hombre en Roma y huyó. Murió cuatro años después, mientras esperaba el indulto.
Cabeza de Medusa (h. 1597); La muerte de la Virgen (h. 1601–1606); La decapitación de san Juan Bautista (1608)

gian-lorenzo-bernini | Gian Lorenzo Bernini | 1598 – 1680 | Nápoles, Roma | Bernini | bernini
Escultor, arquitecto y hombre de teatro que transformó Roma para los papas. Hacía que el mármol pareciera carne, tela o aire en pleno movimiento, y unía escultura, luz y arquitectura en una sola escena.
David (1623–1624); Fuente de los Cuatro Ríos (1648–1651); Columnata de San Pedro (1656–1667)

peter-paul-rubens | Peter Paul Rubens | 1577 – 1640 | Siegen, Amberes | Rubens | rubens
Pintor, coleccionista y diplomático que hablaba varios idiomas y negociaba entre reyes. Dirigió en Amberes un taller enorme del que salieron cuadros llenos de energía, color y cuerpos en movimiento para media Europa.
El descendimiento de la cruz (1612–1614); El jardín del Amor (h. 1633); El juicio de Paris (h. 1638)

diego-velazquez | Diego Velázquez | 1599 – 1660 | Sevilla, Madrid | Velázquez | velazquez | siglo_oro_es
Pintor de Felipe IV durante casi cuarenta años. Retrató con la misma dignidad a reyes, bufones y aguadores. De cerca, sus cuadros son manchas sueltas; de lejos, aire y luz. Manet lo llamó «el pintor de los pintores».
El triunfo de Baco (1628–1629); La fragua de Vulcano (1630); Inocencio X (1650)

rembrandt | Rembrandt | 1606 – 1669 | Leiden, Ámsterdam | Rembrandt | rembrandt
Rembrandt van Rijn buscó en la luz y la sombra la vida interior de las personas. Tuvo éxito pronto y se arruinó en 1656. Dejó decenas de autorretratos que cuentan, sin adornos, cómo fue envejeciendo.
La tormenta en el mar de Galilea (1633, robado); La novia judía (h. 1665–1669); Los síndicos de los pañeros (1662)

artemisia-gentileschi | Artemisia Gentileschi | 1593 – h. 1654 | Roma, Florencia, Nápoles | Artemisia Gentileschi | artemisia gentileschi
Fue la primera mujer admitida en la academia de dibujo de Florencia y tuvo clientes en las cortes de Europa. Pintó heroínas fuertes y decididas con la luz dramática que aprendió de Caravaggio.
Susana y los viejos (1610); Autorretrato como alegoría de la Pintura (h. 1638–1639)

jose-de-ribera | José de Ribera | 1591 – 1652 | Játiva, Nápoles | Ribera | ribera
Valenciano instalado en Nápoles, donde lo llamaban lo Spagnoletto. Pintó mártires, filósofos y mendigos con una piel tan real que parece tocarse. Con los años aclaró la paleta y suavizó las sombras.
El martirio de san Felipe (1639); El sueño de Jacob (1639); El pie varo (1642)

johannes-vermeer | Johannes Vermeer | 1632 – 1675 | Delft | Vermeer | vermeer
Pintó muy poco: se conservan unos 35 cuadros. Casi todos muestran un cuarto tranquilo, una ventana y alguien absorto en una tarea. Murió con deudas y quedó olvidado hasta que el siglo XIX lo recuperó.
La callejuela (h. 1658); Muchacha leyendo una carta (h. 1657–1659); La encajera (h. 1669–1670)

frans-hals | Frans Hals | h. 1582 – 1666 | Amberes, Haarlem | Frans Hals | frans hals
Retratista de Haarlem capaz de atrapar una risa o un gesto en unas pocas pinceladas rápidas. Pintó burgueses, músicos y milicias llenas de vida. Dos siglos después, su soltura fascinó a Manet y a Van Gogh.
Banquete de los oficiales de San Jorge (1616); Malle Babbe (h. 1633–1635); Las regentes del asilo de ancianos (h. 1664)

francisco-de-zurbaran | Francisco de Zurbarán | 1598 – 1664 | Fuente de Cantos, Sevilla, Madrid | Zurbarán | zurbaran
Pintor de monjes, santos y silencios. Trabajó para los conventos de Sevilla con fondos oscuros, telas blancas casi escultóricas y una devoción sobria. Sus bodegones tratan una taza con la misma gravedad que un altar.
San Hugo en el refectorio (h. 1655); San Serapio (1628); Santa Casilda (h. 1630–1635)

bartolome-esteban-murillo | Bartolomé Esteban Murillo | 1617 – 1682 | Sevilla | Murillo | murillo
El pintor más querido de la Sevilla del siglo XVII. Suavizó el barroco con luz cálida y ternura, tanto en sus Inmaculadas como en sus niños de la calle. Fue el primer artista español con fama en toda Europa.
Inmaculada de los Venerables (h. 1678); Niño espulgándose (h. 1650); Dos mujeres en la ventana (h. 1655–1660)

antoine-watteau | Antoine Watteau | 1684 – 1721 | Valenciennes, París | Watteau | watteau
Creó un género propio, la fiesta galante: grupos elegantes que conversan y coquetean en un parque. Bajo la ligereza asoma la melancolía. Enfermo de tuberculosis, murió a los 36 años.
Los placeres del baile (h. 1715–1717); Fiestas venecianas (h. 1718–1719)

francois-boucher | François Boucher | 1703 – 1770 | París | Boucher | boucher
Pintor favorito de Madame de Pompadour y primer pintor de Luis XV. Llenó palacios de diosas rosadas, pastores y nubes, y diseñó también tapices, porcelanas y decorados. Definió el gusto rococó.
El desayuno (1739); El triunfo de Venus (1740); Madame de Pompadour (1756)

jean-honore-fragonard | Jean-Honoré Fragonard | 1732 – 1806 | Grasse, París | Fragonard | fragonard
Discípulo de Boucher, pintó el amor y el juego con una pincelada veloz y luminosa. La Revolución acabó con su clientela aristocrática y su estilo pasó de moda. Murió casi olvidado.
Los progresos del amor (1771–1773); El beso robado (h. 1787)

jacques-louis-david | Jacques-Louis David | 1748 – 1825 | París, Bruselas | Jacques-Louis David | jacques.louis david
Puso el arte al servicio de la política. Fue pintor de la Revolución, votó la muerte de Luis XVI y después retrató a Napoleón como héroe. Con la vuelta de los Borbones se exilió en Bruselas, donde murió.
El juramento del Juego de Pelota (1790–1794); El rapto de las sabinas (1799); Madame Récamier (1800)

antonio-canova | Antonio Canova | 1757 – 1822 | Possagno, Roma, Venecia | Canova | canova
El escultor más famoso de su tiempo. Pulía el mármol hasta darle aspecto de piel y buscaba la calma de las estatuas antiguas. En 1815 consiguió que Francia devolviera a Italia muchas obras saqueadas por Napoleón.
Paulina Borghese como Venus vencedora (1805–1808); Las tres Gracias (1813–1816)

jean-auguste-dominique-ingres | Jean-Auguste-Dominique Ingres | 1780 – 1867 | Montauban, Roma, París | Ingres | ingres
Alumno de David y defensor de la línea por encima del color. Deformaba la anatomía cuando el dibujo lo pedía: a su odalisca le contaron vértebras de más. Tocaba tan bien el violín que dio origen a una expresión francesa.
La apoteosis de Homero (1827); Monsieur Bertin (1832); El baño turco (1862)

francisco-de-goya | Francisco de Goya | 1746 – 1828 | Fuendetodos, Madrid, Burdeos | Goya | goya
Pasó de pintar alegres cartones para tapices a mostrar la guerra y la locura como nadie antes. Una enfermedad lo dejó sordo en 1793. En las paredes de su casa pintó las Pinturas negras, solo para sí mismo.
La maja desnuda (h. 1795–1800); La familia de Carlos IV (1800); El sueño de la razón produce monstruos (1799)

eugene-delacroix | Eugène Delacroix | 1798 – 1863 | Charenton, París | Delacroix | delacroix
Jefe de filas del Romanticismo francés. Confiaba en el color y en la pasión frente a la línea fría de Ingres. Un viaje a Marruecos en 1832 llenó su pintura de luz y de temas que usó toda la vida.
La matanza de Quíos (1824); La muerte de Sardanápalo (1827); Mujeres de Argel (1834)

j-m-w-turner | J. M. W. Turner | 1775 – 1851 | Londres | Turner | turner
Hijo de un barbero de Londres, entró en la Royal Academy a los 14 años. Fue disolviendo barcos, trenes y montañas en luz y vapor hasta rozar la abstracción. Legó a la nación miles de obras.
Aníbal cruzando los Alpes (1812); El incendio de las Cámaras (1834–1835); El barco de esclavos (1840)

caspar-david-friedrich | Caspar David Friedrich | 1774 – 1840 | Greifswald, Dresde | Friedrich | caspar david friedrich
Pintó el paisaje como una experiencia espiritual: ruinas, niebla, mares helados y personas de espaldas ante la inmensidad. Murió pobre y casi olvidado; el siglo XX lo convirtió en símbolo del Romanticismo.
La cruz en la montaña (1808); Abadía en el robledal (1809–1810); Acantilados blancos en Rügen (1818)

theodore-gericault | Théodore Géricault | 1791 – 1824 | Ruan, París | Géricault | gericault
Apasionado de los caballos y de los temas de actualidad. Para pintar un naufragio real habló con supervivientes y estudió cadáveres. Murió a los 32 años, después de varias caídas de caballo, y marcó a toda una generación.
Oficial de cazadores a la carga (1812); El derbi de Epsom (1821); Retratos de enajenados (h. 1821–1823)

dante-gabriel-rossetti | Dante Gabriel Rossetti | 1828 – 1882 | Londres, Birchington | Rossetti | rossetti
Poeta y pintor, hijo de un exiliado italiano y fundador de la Hermandad Prerrafaelita. Desde la muerte de su esposa, Elizabeth Siddal, pintó mujeres absortas y sensuales cargadas de símbolos.
Ecce Ancilla Domini (1849–1850); Bocca Baciata (1859); Venus Verticordia (1864–1868)

john-everett-millais | John Everett Millais | 1829 – 1896 | Southampton, Londres | Millais | millais
Niño prodigio: entró en las escuelas de la Royal Academy con 11 años. Cofundó la Hermandad Prerrafaelita y pintó la naturaleza hoja por hoja. Más tarde fue un retratista rico y popular, y presidió la Academia.
Cristo en casa de sus padres (1849–1850); La huida de un hugonote (1851–1852); Pompas de jabón (1886)

edward-burne-jones | Edward Burne-Jones | 1833 – 1898 | Birmingham, Londres | Burne-Jones | burne.jones
Pintó leyendas medievales y mitos con figuras lánguidas de belleza soñada. Con su amigo William Morris diseñó vidrieras, tapices y libros que impulsaron el movimiento Arts and Crafts.
El rey Cophetua y la mendiga (1884); La escalera dorada (1880); La rueda de la Fortuna (1883)

gustave-courbet | Gustave Courbet | 1819 – 1877 | Ornans, París, La Tour-de-Peilz | Courbet | courbet
Quiso pintar solo lo que veía, y a tamaño de epopeya: campesinos, canteros, entierros de pueblo. Participó en la Comuna de París, fue encarcelado por el derribo de la columna Vendôme y murió exiliado en Suiza.
Los picapedreros (1849, destruido); El origen del mundo (1866); La ola (1869–1870)

jean-francois-millet | Jean-François Millet | 1814 – 1875 | Gruchy, Barbizon | Millet | millet
Hijo de campesinos normandos, dio a la vida del campo la solemnidad de una escena sagrada. Se instaló en Barbizon en 1849. Van Gogh lo admiraba tanto que copió sus figuras una y otra vez.
El hombre de la azada (1860–1862); La pastora con su rebaño (h. 1863)

honore-daumier | Honoré Daumier | 1808 – 1879 | Marsella, París, Valmondois | Daumier | daumier
Caricaturista temible que hizo unas 4000 litografías para la prensa. Una burla del rey Luis Felipe le costó la cárcel. Su pintura, sobria y compasiva con la gente humilde, apenas se conoció en vida.
Gargantúa (1831); Calle Transnonain (1834); La lavandera (h. 1863)

camille-corot | Camille Corot | 1796 – 1875 | París, Ville-d'Avray | Corot | corot
Puente entre el paisaje clásico y el impresionismo. Pintaba al aire libre en Italia y Francia, y en el taller creaba bosques plateados y brumosos. Fue generoso con sus colegas: ayudó a Daumier cuando estaba arruinado.
El puente de Narni (1826); La catedral de Chartres (1830); La mujer de la perla (h. 1868–1870)

theodore-rousseau | Théodore Rousseau | 1812 – 1867 | París, Barbizon | Théodore Rousseau | theodore rousseau
Líder de la escuela de Barbizon. El Salón lo rechazó tantas veces que lo apodaron «el gran rechazado». Amaba los árboles del bosque de Fontainebleau y logró que Napoleón III protegiera una parte.
La avenida de los castaños (1837); Salida del bosque de Fontainebleau, puesta de sol (1848–1850)

claude-monet | Claude Monet | 1840 – 1926 | París, Giverny | Monet | monet
Uno de sus cuadros dio nombre al impresionismo. Pintaba el mismo motivo a distintas horas para seguir los cambios de la luz. En su jardín de Giverny, casi ciego por las cataratas, cubrió de nenúfares paredes enteras.
Mujeres en el jardín (1866); La catedral de Ruan (1892–1894); Los nenúfares de la Orangerie (1914–1926)

pierre-auguste-renoir | Pierre-Auguste Renoir | 1841 – 1919 | Limoges, París, Cagnes-sur-Mer | Renoir | renoir
Empezó decorando porcelana y fue el impresionista de la alegría: bailes, almuerzos, niños y piel bajo la luz. En sus últimos años, con las manos deformadas por la artritis, siguió pintando a diario.
El palco (1874); Los paraguas (h. 1881–1886); Las grandes bañistas (1884–1887)

edgar-degas | Edgar Degas | 1834 – 1917 | París | Degas | degas
Prefería el taller al aire libre y se decía realista, no impresionista. Observó bailarinas, carreras y lavanderas desde ángulos inesperados, como los de una foto. Al perder la vista se volcó en el pastel y la escultura.
La familia Bellelli (1858–1867); La pequeña bailarina de catorce años (h. 1881); La bañera (1886)

camille-pissarro | Camille Pissarro | 1830 – 1903 | Santo Tomás (Antillas), Pontoise, París | Pissarro | pissarro
El único que participó en las ocho exposiciones impresionistas y un maestro paciente para Cézanne y Gauguin. Pintó campos, huertos y, al final de su vida, bulevares vistos desde la ventana de un hotel.
Los tejados rojos (1877); La recolección de manzanas (1886)

berthe-morisot | Berthe Morisot | 1841 – 1895 | Bourges, París | Berthe Morisot | berthe morisot
Fundadora del grupo impresionista: estuvo en siete de sus ocho exposiciones. Pintó la vida privada de las mujeres con una pincelada libre y transparente. Fue amiga de Manet y se casó con su hermano Eugène.
Día de verano (h. 1879); Mujer en su tocador (h. 1875–1880)

georges-seurat | Georges Seurat | 1859 – 1891 | París, Gravelines | Seurat | seurat
Estudió la ciencia del color y creó el puntillismo: miles de puntos puros que se mezclan en el ojo. Trabajaba despacio, con decenas de estudios previos. Murió a los 31 años y dejó muy pocos cuadros grandes.
Las modelos (1886–1888); La torre Eiffel (1889); Le Chahut (1889–1890)

paul-signac | Paul Signac | 1863 – 1935 | París, Saint-Tropez | Signac | signac
Amigo de Seurat y teórico del neoimpresionismo, que siguió difundiendo tras su muerte. Era navegante y llenó sus telas de puertos y velas. Sus ideas sobre el color influyeron en Matisse.
En tiempos de armonía (1893–1895); El puerto de Marsella (1905)

vincent-van-gogh | Vincent van Gogh | 1853 – 1890 | Zundert, París, Arlés, Auvers-sur-Oise | Van Gogh | van gogh
Fue marchante, maestro y predicador antes de empezar a pintar a los 27 años. En una década hizo unos 2000 trabajos entre cuadros y dibujos, de color y trazo cada vez más intensos, y vendió muy pocos. Su hermano Theo lo sostuvo.
Los comedores de patatas (1885); Los girasoles (1888); Autorretrato con la oreja vendada (1889)

paul-cezanne | Paul Cézanne | 1839 – 1906 | Aix-en-Provence | Cézanne | cezanne
Quiso hacer del impresionismo «algo sólido». Pintó decenas de veces la montaña Sainte-Victoire y construyó manzanas y rostros con planos de color. El cubismo partió de él.
La casa del ahorcado (1873); Muchacho del chaleco rojo (h. 1888–1890); Las grandes bañistas (1898–1905)

paul-gauguin | Paul Gauguin | 1848 – 1903 | París, Pont-Aven, Tahití, Islas Marquesas | Gauguin | gauguin
Dejó la bolsa de París por la pintura. Buscó en Bretaña y en Polinesia un mundo que imaginaba más puro, con colores planos y contornos fuertes. Hoy se revisa con dureza su trato con las adolescentes tahitianas.
El Cristo amarillo (1889); Mujeres de Tahití (1891); El espíritu de los muertos vela (1892)

henri-de-toulouse-lautrec | Henri de Toulouse-Lautrec | 1864 – 1901 | Albi, París | Toulouse-Lautrec | toulouse.lautrec
Aristócrata que hizo de los cabarets de Montmartre su casa. Dibujó a bailarinas, cantantes y prostitutas sin juzgarlas y convirtió el cartel publicitario en arte. Murió con 36 años.
Moulin Rouge: La Goulue (1891); Jane Avril (1893); En el salón de la rue des Moulins (h. 1894)

gustave-moreau | Gustave Moreau | 1826 – 1898 | París | Gustave Moreau | gustave moreau
Pintó mitos y relatos bíblicos como visiones cubiertas de joyas. Vivió apartado y dejó su casa convertida en museo. Fue un maestro abierto: de su aula salieron Matisse y Rouault.
Orfeo (1865); Júpiter y Sémele (1894–1895)

odilon-redon | Odilon Redon | 1840 – 1916 | Burdeos, París | Odilon Redon | odilon redon
Durante años trabajó solo en negro, con ojos flotantes y seres de pesadilla. Hacia los 50 descubrió el pastel y el color, y su mundo se llenó de flores y rostros soñados. El surrealismo lo tuvo como precursor.
Los ojos cerrados (1890); La araña sonriente (1881)

gustav-klimt | Gustav Klimt | 1862 – 1918 | Viena | Klimt | klimt
Hijo de un grabador de oro, encabezó la Secesión vienesa contra el arte académico. En su etapa dorada envolvió a sus modelos en mosaicos y pan de oro. Sus murales para la universidad causaron escándalo.
Friso de Beethoven (1902); Dánae (1907–1908); La muerte y la vida (1908–1915)

edvard-munch | Edvard Munch | 1863 – 1944 | Løten, Berlín, Oslo | Munch | munch | expresionismo
La enfermedad y la muerte marcaron su infancia en Noruega y se volvieron su tema: angustia, celos, soledad. Trabajó cada motivo en varias versiones, pintadas y grabadas. Su obra abrió el camino al expresionismo.
La niña enferma (1885–1886); Vampiro (1893–1895); Entre el reloj y la cama (1940–1943)

antoni-gaudi | Antoni Gaudí | 1852 – 1926 | Reus o Riudoms, Barcelona | Gaudí | gaudi
Arquitecto catalán que tomó de la naturaleza sus columnas, curvas y colores. Probaba las estructuras con maquetas de hilos y pesos. Dedicó sus últimos años a la Sagrada Familia y murió atropellado por un tranvía.
Sagrada Familia (desde 1883); Casa Milà (1906–1912); Cripta de la Colonia Güell (1908–1914)

alphonse-mucha | Alphonse Mucha | 1860 – 1939 | Ivančice, París, Praga | Mucha | mucha
Un cartel para la actriz Sarah Bernhardt lo hizo famoso casi de la noche a la mañana. Sus mujeres rodeadas de flores y arabescos definieron el Art Nouveau. Después dedicó casi veinte años a pintar la historia de los eslavos.
Las estaciones (1896); La epopeya eslava (1910–1928)

pierre-bonnard | Pierre Bonnard | 1867 – 1947 | Fontenay-aux-Roses, París, Le Cannet | Bonnard | bonnard
Los nabis lo apodaban «el nabi muy japonés» por su gusto por las estampas. Pintó interiores, jardines y a su esposa Marthe en el baño, casi siempre de memoria, con colores cada vez más encendidos.
France-Champagne (1891); El baño (1925); El taller con mimosas (1939–1946)

edouard-vuillard | Édouard Vuillard | 1868 – 1940 | Cuiseaux, París, La Baule | Vuillard | vuillard
Vivió con su madre, costurera, hasta que ella murió, y de aquel taller lleno de telas salieron sus interiores. En ellos las personas se confunden con el papel pintado. También hizo decorados y grandes paneles.
Jardines públicos (1894); Autorretrato octogonal (h. 1890)

paul-serusier | Paul Sérusier | 1864 – 1927 | París, Pont-Aven, Morlaix | Sérusier | serusier
En 1888 pintó un pequeño paisaje bajo las indicaciones de Gauguin y lo llevó a París. Sus amigos lo llamaron El talismán y de ahí nació el grupo de los nabis. Más tarde escribió sobre color y proporción.
La barrera florida (1889); ABC de la pintura (libro, 1921)

ernst-ludwig-kirchner | Ernst Ludwig Kirchner | 1880 – 1938 | Aschaffenburg, Dresde, Berlín, Davos | Kirchner | kirchner | die_brucke
Fundó Die Brücke en 1905 con otros estudiantes de arquitectura. Pintó Berlín con ángulos nerviosos y colores agrios. La guerra lo quebró, y los nazis retiraron cientos de sus obras de los museos. Se quitó la vida en Suiza.
Muchacha bajo sombrilla japonesa (1909); Calle, Dresde (1908); Davos en invierno (1923)

vasili-kandinsky | Vasili Kandinsky | 1866 – 1944 | Moscú, Múnich, Weimar, Neuilly-sur-Seine | Kandinsky | kandinsky | abstraccion
Dejó una carrera de derecho a los 30 años para pintar. Asociaba los colores con sonidos y fue uno de los primeros en renunciar a la figura. Cofundó El Jinete Azul y enseñó en la Bauhaus.
De lo espiritual en el arte (libro, 1911); Composición IV (1911); Composición X (1939)

egon-schiele | Egon Schiele | 1890 – 1918 | Tulln, Viena | Schiele | schiele
Protegido de Klimt, dibujó cuerpos retorcidos y desnudos con una línea cortante, empezando por el suyo. En 1912 pasó 24 días en la cárcel por sus dibujos. Murió de gripe a los 28 años, tres días después que su esposa.
Los ermitaños (1912); El abrazo (1917); La familia (1918)

franz-marc | Franz Marc | 1880 – 1916 | Múnich, Verdún | Franz Marc | franz marc
Veía en los animales una pureza que la gente había perdido y les dio colores simbólicos: azul para lo espiritual, amarillo para la alegría. Cofundó El Jinete Azul. Murió en la batalla de Verdún, a los 36 años.
Ciervos en el bosque (1913–1914); Formas en lucha (1914)

paul-klee | Paul Klee | 1879 – 1940 | Münchenbuchsee, Múnich, Weimar, Berna | Paul Klee; Klee | paul klee | bauhaus
Violinista y pintor, trataba la línea como si saliera a pasear. Un viaje a Túnez en 1914 le reveló el color. Enseñó diez años en la Bauhaus; en 1933 los nazis lo expulsaron de su cátedra y volvió a Suiza.
Ad Parnassum (1932); Muerte y fuego (1940)

juan-gris | Juan Gris | 1887 – 1927 | Madrid, París, Boulogne-sur-Seine | Juan Gris | juan gris
José Victoriano González llegó a París en 1906 y fue vecino de Picasso. Llevó al cubismo orden, claridad y colores vivos, y construyó sus naturalezas muertas casi como un arquitecto. Murió a los 40 años.
El lavabo (1912); La persiana (1914); La guitarra ante el mar (1925)

robert-delaunay | Robert Delaunay | 1885 – 1941 | París, Montpellier | Robert Delaunay | robert delaunay
Creía que el color, por sí solo, podía crear forma, ritmo y movimiento. Junto a Sonia Delaunay desarrolló un arte de discos y contrastes que Apollinaire llamó orfismo. La torre Eiffel fue su motivo favorito.
La torre Eiffel (serie, 1909–1912); Ritmo, alegría de vivir (1930)

umberto-boccioni | Umberto Boccioni | 1882 – 1916 | Reggio Calabria, Milán, Verona | Boccioni | boccioni
La gran figura del futurismo en pintura y escultura. Quería mostrar no las cosas, sino su energía: velocidad, ruido, ciudad. Se alistó en la guerra que su grupo había exaltado y murió al caer de un caballo durante unos ejercicios.
Desarrollo de una botella en el espacio (1912–1913); Materia (1912)

kazimir-malevich | Kazimir Malévich | 1879 – 1935 | Kiev, Moscú, Leningrado | Malévich | malevich | suprematismo
En 1915 colgó un cuadrado negro en la esquina que las casas rusas reservan al icono y anunció el suprematismo, la «supremacía de la sensación pura». El estalinismo lo apartó y al final volvió a la figura.
El afilador (1912–1913); Victoria sobre el sol (decorados, 1913); Arkhitektones (1923–1927)

piet-mondrian | Piet Mondrian | 1872 – 1944 | Amersfoort, París, Nueva York | Mondrian | mondrian | de_stijl
Partió de árboles y molinos y fue eliminando todo hasta quedarse con líneas rectas y colores primarios. Buscaba una armonía universal. En Nueva York, el jazz y la cuadrícula de las calles dieron ritmo a sus últimos cuadros.
Noche, el árbol rojo (1908–1910); Broadway Boogie Woogie (1942–1943); Victory Boogie Woogie (1942–1944)

hilma-af-klint | Hilma af Klint | 1862 – 1944 | Solna, Estocolmo | Hilma af Klint | hilma af klint
Pintó cuadros abstractos desde 1906, antes que Kandinsky o Mondrian, guiada por sus creencias espiritistas. Pidió que no se mostraran hasta veinte años después de su muerte. Su reconocimiento llegó casi un siglo más tarde.
Caos primigenio (1906–1907); Los diez mayores (serie, 1907); Retablos (1915)

el-lissitzky | El Lissitzky | 1890 – 1941 | Póchinok, Vítebsk, Moscú | El Lissitzky | el lissitzky | constructivismo
Arquitecto, diseñador y tipógrafo que llevó la vanguardia rusa a Alemania. Llamó Proun a sus composiciones a medio camino entre pintura y arquitectura. Sus libros y exposiciones cambiaron el diseño gráfico.
Historia de dos cuadrados (libro, 1922); Sala Proun (1923); Autorretrato: El constructor (1924)

liubov-popova | Liubov Popova | 1889 – 1924 | Ivánovskoye, Moscú | Popova | popova
Pasó por el cubismo en París y creó en Moscú planos de color que se cruzan como piezas de una máquina. En 1921 dejó la pintura para diseñar telas, ropa y teatro para la nueva sociedad. Murió de escarlatina a los 35 años.
El magnífico cornudo (decorado, 1922); Construcción espacial de fuerzas (1921)

theo-van-doesburg | Theo van Doesburg | 1883 – 1931 | Utrecht, Leiden, Davos | Theo van Doesburg | theo van doesburg
Pintor, escritor y agitador que fundó la revista De Stijl en 1917. Difundió sus ideas por Europa y las aplicó a la arquitectura. Introdujo la diagonal, y por ella Mondrian rompió con el grupo.
Café Aubette, Estrasburgo (1926–1928); Composición aritmética (1929–1930)
`;

export const ARTISTS: Artist[] = TEXT.trim().split(/\n\n+/).map((block) => {
  const [head, bio, key] = block.split("\n");
  const f = head.split(" | ").map((s) => s.trim());
  return {
    slug: f[0], name: f[1], dates: f[2], places: f[3].replaceAll(", ", " · "), listed: f[4].split("; "), match: new RegExp(`\\b(${f[5]})\\b`),
    main: f[6], bio, key: key.split("; "),
  };
});
export const artistBySlug: Record<string, Artist> = Object.fromEntries(ARTISTS.map((a) => [a.slug, a]));
const byListed = new Map(ARTISTS.flatMap((a) => a.listed.map((n) => [n, a] as const)));
/** Ficha de un nombre de la lista "Artistas" de una corriente, si existe. */
export const artistFor = (listed: string) => byListed.get(listed);

const norm = (s: string) => s.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase();
const isBy = (a: Artist, w: Work) => a.match.test(norm(w.artist));

/** Obras del artista que ya están en el sitio, sin repetir, con las representativas primero. */
export function worksOf(a: Artist, extras: Record<string, Extra>): Work[] {
  const own = LAYOUT.nodes.flatMap((m) => extras[m.id].works.filter((w) => isBy(a, w)));
  const heroes = new Set(LAYOUT.nodes.map((m) => extras[m.id].hero?.url));
  const unique = own.filter((w, i) => own.findIndex((x) => x.url === w.url) === i);
  return [...unique.filter((w) => heroes.has(w.url)), ...unique.filter((w) => !heroes.has(w.url))];
}

/** Corrientes en las que figura, por orden cronológico. */
export function movementsOf(a: Artist, extras: Record<string, Extra>): Node[] {
  return LAYOUT.nodes
    .filter((m) => m.artists.some((n) => a.listed.includes(n)) || extras[m.id].works.some((w) => isBy(a, w)))
    .sort((x, y) => x.start - y.start);
}
/** Corriente que acompaña a la ficha en el lienzo. */
export const mainMovement = (a: Artist) => a.main ?? LAYOUT.nodes.find((m) => m.artists.some((n) => a.listed.includes(n)))!.id;

/** Artista con ficha que firma una obra. */
export const artistOf = (w: Pick<Work, "artist">) => (w.artist ? ARTISTS.find((a) => a.match.test(norm(w.artist))) : undefined);

// Nombres con ficha, del más largo al más corto para que "Miguel Ángel" gane a cualquier parte suya
const byName = new Map(ARTISTS.flatMap((a) => [a.name, ...a.listed].map((n) => [n, a] as const)));
const NAMES = new RegExp(`(?<!\\p{L})(${[...byName.keys()].sort((x, y) => y.length - x.length).join("|")})(?!\\p{L})`, "u");
/** Parte un texto en trozos y señala los que nombran a un artista con ficha. */
export const artistsIn = (text: string): { text: string; artist?: Artist }[] =>
  text.split(NAMES).filter(Boolean).map((t) => ({ text: t, artist: byName.get(t) }));
