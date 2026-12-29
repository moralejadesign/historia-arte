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

henri-matisse | Henri Matisse | 1869 – 1954 | Le Cateau-Cambrésis, París, Niza | Matisse | matisse
Dejó el derecho por la pintura y en 1905 escandalizó París con colores que no imitaban la realidad. Buscaba un arte de equilibrio y calma. Ya mayor y enfermo, cambió los pinceles por las tijeras y compuso con papeles de colores recortados.
La alegría de vivir (1905–1906); La danza (1909–1910); El estudio rojo (1911); Jazz (libro, 1947)

andre-derain | André Derain | 1880 – 1954 | Chatou, París, Garches | Derain | derain
Pintó junto a Matisse en Collioure en el verano de 1905, y de allí salió el fauvismo. Después retrató Londres con puentes y cielos de colores imposibles. Más tarde volvió a un estilo clásico. Su viaje a la Alemania nazi en 1941 dañó su reputación.
Retrato de Matisse (1905); Montañas en Collioure (1905); El puente de Charing Cross (1906)

maurice-de-vlaminck | Maurice de Vlaminck | 1876 – 1958 | París, Chatou, Rueil-la-Gadelière | Vlaminck | vlaminck
Fue ciclista y violinista antes que pintor, y aprendió solo. Compartió taller con Derain en Chatou. Una exposición de Van Gogh en 1901 lo marcó: empezó a aplicar el color casi directo del tubo. Con los años sus paisajes se volvieron oscuros y tormentosos.
Restaurante de la Machine en Bougival (h. 1905); El Sena en Chatou (1906)

pablo-picasso | Pablo Picasso | 1881 – 1973 | Málaga, Barcelona, París, Mougins | Picasso | pablo picasso | cubismo
Cambió de estilo tantas veces que su obra parece de varios artistas. Con Braque inventó el cubismo, que muestra un objeto desde varios lados a la vez. En 1937 respondió al bombardeo de Guernica con uno de los cuadros contra la guerra más conocidos del mundo.
Retrato de Gertrude Stein (1905–1906); Las señoritas de Avignon (1907); Guernica (1937)

georges-braque | Georges Braque | 1882 – 1963 | Argenteuil, El Havre, París | Braque | braque | cubismo
Hijo y nieto de pintores decoradores, conocía los trucos para imitar madera y mármol. Trabajó tan cerca de Picasso que a veces cuesta distinguirlos. En 1912 pegó papel pintado en un dibujo e inició el papier collé. Volvió herido de la Primera Guerra Mundial.
Casas en L'Estaque (1908); Violín y candelabro (1910); Frutero y vaso (1912)

marcel-duchamp | Marcel Duchamp | 1887 – 1968 | Blainville-Crevon, París, Nueva York | Duchamp | duchamp
Propuso que una obra podía ser una idea y no algo hecho a mano. Eligió objetos corrientes, los llamó ready-mades y abrió una discusión que sigue viva. Dedicó largas temporadas al ajedrez y dejó creer que había abandonado el arte mientras trabajaba en secreto.
Desnudo bajando una escalera, n.º 2 (1912); Fuente (1917); El gran vidrio (1915–1923)

salvador-dali | Salvador Dalí | 1904 – 1989 | Figueras, París, Nueva York, Portlligat | Dalí | dali
Pintó sueños y obsesiones con una técnica minuciosa, casi fotográfica. El paisaje del cabo de Creus aparece en muchos de sus cuadros. Colaboró con Buñuel en el cine y convirtió su propio personaje en espectáculo. El grupo surrealista acabó expulsándolo.
La persistencia de la memoria (1931); Construcción blanda con judías hervidas (1936); Teatro-Museo Dalí, Figueras (1974)

rene-magritte | René Magritte | 1898 – 1967 | Lessines, Bruselas | Magritte | magritte
Pintaba cosas normales en situaciones imposibles, con la claridad de un anuncio. Trabajó en publicidad y llevó una vida tranquila en Bruselas. Sus cuadros recuerdan que una imagen no es la cosa que representa y que las palabras tampoco lo son.
La traición de las imágenes (1929); El imperio de las luces (1954); El hijo del hombre (1964)

max-ernst | Max Ernst | 1891 – 1976 | Brühl, Colonia, París, Sedona | Max Ernst | max ernst
Fundó el grupo dadá de Colonia y después fue una figura central del surrealismo. Buscaba imágenes por azar: frotaba lápiz sobre madera, raspaba pintura o recortaba grabados antiguos. Huyó de la Francia ocupada y vivió en Estados Unidos.
El elefante de las Célebes (1921); Una semana de bondad (1934); Europa después de la lluvia II (1940–1942)

remedios-varo | Remedios Varo | 1908 – 1963 | Anglès, Madrid, París, Ciudad de México | Remedios Varo | remedios varo
Hija de un ingeniero, llenó sus cuadros de máquinas delicadas, torres y viajeros solitarios. La guerra la llevó de España a Francia y después a México. Allí pintó casi toda su obra madura, en la que ciencia, magia y humor conviven sin conflicto.
La creación de las aves (1957); Mujer saliendo del psicoanalista (1960); Naturaleza muerta resucitando (1963)

leonora-carrington | Leonora Carrington | 1917 – 2011 | Lancashire, París, Ciudad de México | Leonora Carrington | leonora carrington
Rompió con su familia, de la alta sociedad inglesa, para dedicarse al arte. Tras la guerra encontró en México su casa y una amiga cercana en Remedios Varo. Pintó y escribió sobre un mundo de animales, cocinas y rituales, a menudo guiado por mujeres.
Autorretrato (La posada del caballo del alba) (h. 1937–1938); La giganta (h. 1947); El mundo mágico de los mayas (1963)

man-ray | Man Ray | 1890 – 1976 | Filadelfia, Nueva York, París | Man Ray | man ray
Emmanuel Radnitzky se inventó un nombre y casi un oficio. Vivía de los retratos y la moda, pero experimentaba sin parar. Ponía objetos sobre papel sensible, sin cámara, y llamó rayografías al resultado. Fue puente entre dadá y surrealismo.
Regalo (1921); El violín de Ingres (1924); Las lágrimas (1932)

hannah-hoch | Hannah Höch | 1889 – 1978 | Gotha, Berlín | Hannah Höch | hannah hoch
Una de las pioneras del fotomontaje. Cortaba revistas ilustradas para burlarse de la política alemana y de la imagen de la «mujer nueva». Fue la única mujer del núcleo dadá de Berlín. Pasó el nazismo casi escondida, en una casa con jardín donde salvó obras del grupo.
Corte con el cuchillo de cocina (1919); La muchacha hermosa (1920); De un museo etnográfico (serie, 1924–1930)

tristan-tzara | Tristan Tzara | 1896 – 1963 | Moinești, Zúrich, París | Tristan Tzara | tristan tzara
Poeta y gran agitador de dadá. En el Cabaret Voltaire de Zúrich leía versos simultáneos en varios idiomas, entre ruidos y risas. Propuso escribir poemas con palabras recortadas y sacadas de una bolsa. Más tarde se acercó al surrealismo y luchó en la Resistencia.
Manifiesto dadá (1918); El corazón a gas (teatro, 1921); El hombre aproximado (poema, 1931)

sonia-delaunay | Sonia Delaunay | 1885 – 1979 | Ucrania, San Petersburgo, París | Sonia Delaunay | sonia delaunay
Llevó el color abstracto a cuadros, libros, telas, trajes y hasta coches. Con su marido, Robert, estudió cómo vibran los colores al ponerlos juntos. En 1964 fue la primera mujer con una retrospectiva en el Louvre en vida.
El baile Bullier (1913); La prosa del Transiberiano (con Blaise Cendrars, 1913); Prismas eléctricos (1914)

frantisek-kupka | František Kupka | 1871 – 1957 | Opočno, Viena, París | Kupka | kupka
Ilustrador satírico y médium en su juventud, buscó en la pintura algo parecido a la música. En 1912 expuso en París uno de los primeros cuadros abstractos vistos en público. Trabajó aparte de los grupos y su papel se reconoció tarde.
Amorfa, fuga en dos colores (1912); Discos de Newton (1912); Planos verticales (1912–1913)

giacomo-balla | Giacomo Balla | 1871 – 1958 | Turín, Roma | Balla | giacomo balla
Maestro de Boccioni y Severini, se unió después a la aventura de sus alumnos. Estudió la luz y el movimiento como si pudiera descomponerlos en pasos. Diseñó también ropa, muebles y juguetes futuristas.
Dinamismo de un perro con correa (1912); Niña corriendo en el balcón (1912); Velocidad abstracta (1913)

gino-severini | Gino Severini | 1883 – 1966 | Cortona, París | Severini | severini
Unió a los futuristas italianos con los cubistas de París, donde vivía. Prefería los cabarés y los bailes a las máquinas. Después volvió al orden clásico, escribió sobre proporción y número e hizo mosaicos y frescos para iglesias.
Jeroglífico dinámico del Bal Tabarin (1912); La bailarina azul (1912); Tren blindado en acción (1915)

filippo-tommaso-marinetti | Filippo Tommaso Marinetti | 1876 – 1944 | Alejandría, Milán, Bellagio | Marinetti | marinetti
Escritor que inventó el futurismo antes de que existieran sus cuadros. En 1909 publicó en París un manifiesto que celebraba la velocidad, la máquina y también la guerra. Liberó las palabras de la sintaxis y de la línea recta. Apoyó el fascismo de Mussolini.
Manifiesto del futurismo (1909); Zang Tumb Tumb (1914)

wyndham-lewis | Wyndham Lewis | 1882 – 1957 | Nueva Escocia, Londres | Wyndham Lewis | wyndham lewis
Pintor y novelista de carácter combativo que fundó el vorticismo y dirigió su revista, BLAST. Sus figuras parecen hechas de acero. Sirvió como artillero y artista de guerra. Sus simpatías políticas de los años treinta le costaron muchos amigos.
Taller (h. 1914–1915); Una batería bombardeada (1919); Retrato de Edith Sitwell (1923–1935)

david-bomberg | David Bomberg | 1890 – 1957 | Birmingham, Londres, Ronda | David Bomberg | bomberg
Hijo de inmigrantes judíos polacos, creció en el barrio londinense de Whitechapel. Redujo los cuerpos a ángulos de color, cerca del vorticismo aunque sin unirse a él. Tras la guerra pintó paisajes intensos y enseñó a Frank Auerbach y Leon Kossoff.
Ju-Jitsu (h. 1913); En la bodega (h. 1913–1914); El baño de barro (1914)

vladimir-tatlin | Vladímir Tatlin | 1885 – 1953 | Járkov, Moscú | Tatlin | tatlin
Pasó de los iconos y la marinería a construir relieves con hierro, vidrio y madera. Diseñó una torre giratoria más alta que la Eiffel que nunca se levantó, pero que se volvió símbolo de la vanguardia soviética. También ideó una máquina para volar a brazo.
Contrarrelieve de esquina (1914); Maqueta del Monumento a la Tercera Internacional (1919–1920); Letatlin (1929–1932)

aleksandr-rodchenko | Aleksandr Ródchenko | 1891 – 1956 | San Petersburgo, Kazán, Moscú | Ródchenko | rodchenko
En 1921 pintó tres lienzos, rojo, amarillo y azul, y declaró que la pintura había terminado. Desde entonces hizo carteles, muebles, libros y fotografías. Sus encuadres desde arriba o desde abajo enseñaron a mirar la ciudad moderna.
Rojo puro, amarillo puro, azul puro (1921); Libros (cartel, 1924); Escalera (fotografía, 1930)

gerrit-rietveld | Gerrit Rietveld | 1888 – 1964 | Utrecht | Rietveld | rietveld
Aprendió carpintería en el taller de su padre. Con unos listones y dos tableros hizo una silla que parece un cuadro de Mondrian en tres dimensiones. La casa que diseñó con Truus Schröder tiene paredes que se deslizan y es Patrimonio Mundial.
Silla roja y azul (1918–1923); Casa Schröder, Utrecht (1924); Silla Zig-Zag (h. 1934)

walter-gropius | Walter Gropius | 1883 – 1969 | Berlín, Weimar, Dessau, Boston | Gropius | gropius
Arquitecto que fundó la Bauhaus en 1919 para reunir arte, oficio e industria. Diseñó su sede de Dessau, con una gran fachada de vidrio. Dejó Alemania en 1934 y enseñó en Harvard, desde donde difundió la arquitectura moderna.
Fábrica Fagus, Alfeld (1911); Edificio de la Bauhaus, Dessau (1925–1926); Casa Gropius, Lincoln (1938)

laszlo-moholy-nagy | László Moholy-Nagy | 1895 – 1946 | Bácsborsód, Weimar, Dessau, Chicago | Moholy-Nagy | moholy-nagy
Creía que el artista moderno debía trabajar con luz, metal, plástico y fotografía. Dio el curso inicial de la Bauhaus y diseñó sus libros. En Chicago fundó en 1937 una escuela que continuó aquellas ideas.
Fotogramas (desde 1922); Composición A XX (1924); Modulador de luz y espacio (1930)

anni-albers | Anni Albers | 1899 – 1994 | Berlín, Dessau, Black Mountain, Orange | Anni Albers | anni albers
Entró en el taller textil de la Bauhaus sin entusiasmo y allí encontró su lenguaje. Trató el tejido como arte abstracto y aprendió de los telares andinos. En 1949 fue la primera artista textil con una exposición individual en el MoMA.
Escritura antigua (1936); Sobre el tejido (libro, 1965); Seis oraciones (1966–1967)

oskar-kokoschka | Oskar Kokoschka | 1886 – 1980 | Pöchlarn, Viena, Dresde, Villeneuve | Kokoschka | kokoschka
Sus retratos parecen mostrar los nervios bajo la piel. Pintó su relación tormentosa con Alma Mahler en un lienzo de amantes arrastrados por el viento. Los nazis lo llamaron degenerado y él respondió con un autorretrato que llevaba ese título.
Retrato de Adolf Loos (1909); La novia del viento (1913–1914); Autorretrato de un artista degenerado (1937)

erich-heckel | Erich Heckel | 1883 – 1970 | Döbeln, Dresde, Berlín, Hemmenhofen | Heckel | heckel
Estudiante de arquitectura, fundó Die Brücke en 1905 con tres compañeros y consiguió su primer local. Sus xilografías, de cortes bruscos, son de las más potentes del grupo. En 1937 cientos de obras suyas fueron retiradas de los museos alemanes.
Dos hombres a la mesa (1912); Día de cristal (1913); Retrato de un hombre (xilografía, 1919)

karl-schmidt-rottluff | Karl Schmidt-Rottluff | 1884 – 1976 | Rottluff, Dresde, Berlín | Schmidt-Rottluff | schmidt-rottluff
Añadió a su apellido el de su pueblo natal y dio nombre a Die Brücke, «el puente». Usaba colores puros en grandes planos y formas duras. El nazismo le prohibió pintar. Más tarde impulsó el museo dedicado al grupo, que abrió en Berlín en 1967.
Autorretrato con monóculo (1910); Cristo (xilografía, 1918)

otto-dix | Otto Dix | 1891 – 1969 | Gera, Dresde, Hemmenhofen | Otto Dix | otto dix
Fue soldado en las trincheras y nunca dejó de pintar lo que vio. Retrató con frialdad a mutilados, burgueses y noches de cabaré. En 1933 los nazis lo echaron de su cátedra de Dresde y tuvo que refugiarse en el paisaje.
La guerra (grabados, 1924); Retrato de la periodista Sylvia von Harden (1926); Metrópolis (1927–1928); La guerra (tríptico, 1929–1932)

george-grosz | George Grosz | 1893 – 1959 | Berlín, Nueva York | George Grosz | george grosz
Cambió la grafía de su nombre en plena guerra como protesta contra el nacionalismo alemán. Sus dibujos atacaban a militares, especuladores y políticos, y le costaron varios juicios. Emigró a Estados Unidos en 1933, donde fue profesor.
Dedicado a Oskar Panizza (1917–1918); Los pilares de la sociedad (1926); Eclipse de sol (1926)

victor-horta | Victor Horta | 1861 – 1947 | Gante, Bruselas | Horta | victor horta
Arquitecto que llevó las curvas del mundo vegetal a la casa urbana. Dejó el hierro a la vista y abrió los interiores a la luz con patios de vidrio. Cuatro de sus casas en Bruselas son Patrimonio Mundial. Varias de sus obras mayores fueron demolidas.
Casa Tassel (1893); Casa Solvay (1895–1900); Casa y taller de Horta (1898–1901)

diego-rivera | Diego Rivera | 1886 – 1957 | Guanajuato, París, Ciudad de México | Diego Rivera | diego rivera
Pasó por el cubismo en París y volvió a México para contar su historia en las paredes. Sus murales mezclan pueblos indígenas, obreros, máquinas y política. El que pintó en el Rockefeller Center fue destruido por incluir a Lenin. Se casó dos veces con Frida Kahlo.
Murales de la industria de Detroit (1932–1933); El hombre controlador del universo (1934); Sueño de una tarde dominical en la Alameda Central (1947)

jose-clemente-orozco | José Clemente Orozco | 1883 – 1949 | Zapotlán, Guadalajara, Ciudad de México | Orozco | orozco
El más sombrío de los grandes muralistas mexicanos. Perdió la mano izquierda en un accidente de juventud. Desconfiaba de las ideologías y pintó la historia como tragedia, con fuego, cuerpos rotos y máquinas.
Prometeo, Pomona College (1930); La épica de la civilización americana (1932–1934); El hombre en llamas, Hospicio Cabañas (1936–1939)

david-alfaro-siqueiros | David Alfaro Siqueiros | 1896 – 1974 | México, Los Ángeles, Cuernavaca | Siqueiros | siqueiros
Muralista y militante comunista que probó pinturas industriales, pistolas de aire y perspectivas para un público en movimiento. Luchó en la guerra civil española, participó en un ataque contra Trotski en 1940 y pasó varios años en prisión.
América tropical, Los Ángeles (1932); El coronelazo (1945); Polyforum Cultural Siqueiros (1971)

jackson-pollock | Jackson Pollock | 1912 – 1956 | Cody, Nueva York, Springs | Pollock | jackson pollock | action_painting
Ponía el lienzo en el suelo y dejaba caer la pintura mientras se movía alrededor. El cuadro quedaba como huella de un gesto. Las fotos de Hans Namuth lo hicieron famoso. Luchó contra el alcoholismo y murió en un accidente de coche a los 44 años.
Mural (1943); Número 1A, 1948 (1948); Ritmo de otoño (1950); Postes azules (1952)

willem-de-kooning | Willem de Kooning | 1904 – 1997 | Róterdam, Nueva York, East Hampton | De Kooning | willem de kooning
Llegó a Estados Unidos como polizón en 1926 y trabajó pintando casas. Nunca eligió del todo entre abstracción y figura. Sus mujeres, hechas a brochazos y corregidas durante meses, causaron escándalo en 1953.
Excavación (1950); Mujer I (1950–1952); Puerta al río (1960)

mark-rothko | Mark Rothko | 1903 – 1970 | Daugavpils, Portland, Nueva York | Rothko | rothko | color_field
Llegó de niño a Estados Unidos desde el Imperio ruso. Redujo la pintura a unos rectángulos de bordes borrosos que parecen respirar. Quería que se vieran de cerca y en silencio. Devolvió un gran encargo para no decorar un restaurante de lujo.
Murales Seagram (1958–1959); Naranja, rojo, amarillo (1961); Capilla Rothko, Houston (1964–1967)

lee-krasner | Lee Krasner | 1908 – 1984 | Nueva York, Springs | Lee Krasner | lee krasner
Tenía formación cubista y prestigio propio antes de casarse con Pollock, cuya fama la dejó en segundo plano. Destruía cuadros antiguos y usaba los trozos en collages nuevos. Tras la muerte de Pollock pintó sus obras más grandes.
Pequeñas imágenes (serie, 1946–1950); Las estaciones (1957); Gaea (1966)

franz-kline | Franz Kline | 1910 – 1962 | Wilkes-Barre, Londres, Nueva York | Franz Kline | franz kline
Conocido por grandes signos negros sobre blanco que recuerdan vigas, puentes o trenes. Parecen hechos de un golpe, pero muchas veces partían de bocetos ampliados. Pintaba también el blanco, que no era un simple fondo.
Chief (1950); Nijinsky (1950); Mahoning (1956)

barnett-newman | Barnett Newman | 1905 – 1970 | Nueva York | Barnett Newman | barnett newman
Cubría lienzos enormes con un solo color cortado por líneas verticales que llamaba zips. Quería que el espectador se sintiera presente ante algo sublime. La crítica tardó años en tomarlo en serio.
Onement I (1948); Vir Heroicus Sublimis (1950–1951); Obelisco roto (1963–1967)

helen-frankenthaler | Helen Frankenthaler | 1928 – 2011 | Nueva York, Darien | Helen Frankenthaler | frankenthaler
A los 23 años diluyó el óleo y lo vertió sobre una tela sin preparar, que lo absorbió como un tinte. Esa técnica abrió el camino a la pintura de campos de color. También renovó la xilografía.
Montañas y mar (1952); La bahía (1963)

antoni-tapies | Antoni Tàpies | 1923 – 2012 | Barcelona | Tàpies | tapies
Una larga enfermedad de juventud lo llevó a leer y dibujar. Mezclaba pintura con polvo de mármol, tierra y objetos pobres hasta que el cuadro parecía un muro con señales. Cruces, letras y huellas vuelven una y otra vez. Se opuso al franquismo.
Gris y verde (1957); Gran pintura (1958); Homenaje a Picasso, Barcelona (1983)

jean-dubuffet | Jean Dubuffet | 1901 – 1985 | El Havre, París | Dubuffet | dubuffet
Vendía vino hasta que, pasados los 40, se dedicó del todo al arte. Admiraba lo que hacían niños, presos y enfermos mentales, y lo llamó art brut. Pintaba con arena, alquitrán y grava contra la idea de buen gusto.
La vaca de nariz sutil (1954); La Closerie Falbala (1971–1973); Grupo de cuatro árboles, Nueva York (1972)

alberto-burri | Alberto Burri | 1915 – 1995 | Città di Castello, Roma, Niza | Burri | alberto burri
Era médico y empezó a pintar en un campo de prisioneros de Texas. Cosió sacos rotos, quemó plástico y agrietó superficies. En Sicilia cubrió con cemento blanco las ruinas de Gibellina, destruida por un terremoto, siguiendo el trazado de sus calles.
Saco 5P (1953); Combustiones plásticas (años sesenta); Gran Cretto, Gibellina (1984–1989, completado en 2015)

antonio-saura | Antonio Saura | 1930 – 1998 | Huesca, Madrid, Cuenca | Saura | antonio saura
Empezó a pintar solo, durante una larga enfermedad. En 1957 fundó en Madrid el grupo El Paso. Sus retratos y crucifixiones, casi siempre en blanco y negro, deforman la figura con gestos violentos y dialogan con Velázquez y Goya. Era hermano del cineasta Carlos Saura.
Brigitte Bardot (1959); Crucifixiones (serie, desde 1957); Retratos imaginarios de Goya (serie)

victor-vasarely | Victor Vasarely | 1906 – 1997 | Pécs, Budapest, París | Victor Vasarely | vasarely
Trabajó como diseñador gráfico antes de convertir la ilusión óptica en arte. Creó un alfabeto de formas y colores para combinar sin fin. Quería un arte reproducible y para todos, en edificios, carteles y objetos.
Cebra (1937); Vega-Nor (1969); Fundación Vasarely, Aix-en-Provence (1976)

bridget-riley | Bridget Riley | n. 1931 | Londres, Cornualles, Provenza | Bridget Riley | bridget riley
Con líneas y curvas en blanco y negro hizo cuadros que parecen moverse. En 1965 una exposición del MoMA la volvió famosa, y le disgustó ver sus dibujos copiados en vestidos. Desde 1967 investiga el color. En 1968 ganó el gran premio de pintura de la Bienal de Venecia.
Movimiento en cuadrados (1961); Caída (1963); Corriente (1964)

carlos-cruz-diez | Carlos Cruz-Diez | 1923 – 2019 | Caracas, París | Carlos Cruz-Diez | cruz-diez
Pensaba que el color no es algo pintado, sino algo que ocurre ante nuestros ojos. Sus Fisicromías cambian cuando el espectador camina. El suelo que hizo para el aeropuerto de Caracas se volvió un símbolo de la emigración venezolana.
Fisicromías (serie, desde 1959); Cromosaturación (1965); Cromointerferencia de color aditivo, aeropuerto de Maiquetía (1974–1978)

jesus-rafael-soto | Jesús Rafael Soto | 1923 – 2005 | Ciudad Bolívar, París | Jesús Soto | jesus (rafael )?soto
Pintó carteles de cine de joven y en París tocó la guitarra para vivir. Superponía tramas y varillas que vibran con el paso del espectador. En sus Penetrables se entra en la obra, entre cientos de hilos colgantes.
Penetrables (serie, desde 1967); Museo de Arte Moderno Jesús Soto, Ciudad Bolívar (1973); Esfera de Caracas (1997)

andy-warhol | Andy Warhol | 1928 – 1987 | Pittsburgh, Nueva York | Andy Warhol | warhol
Hijo de inmigrantes rutenos, triunfó primero como ilustrador publicitario. Llevó al museo sopas, estrellas y accidentes de coche, repetidos en serigrafía como productos. Su taller, la Factory, fue también estudio de cine y punto de encuentro. En 1968 sobrevivió a un disparo.
Latas de sopa Campbell (1962); Díptico de Marilyn (1962); Empire (película, 1964)

roy-lichtenstein | Roy Lichtenstein | 1923 – 1997 | Nueva York, Southampton | Roy Lichtenstein | lichtenstein
Amplió viñetas de cómic hasta el tamaño de un gran cuadro, con sus contornos negros y sus puntos de imprenta. Parecían copias mecánicas, pero las pintaba y recomponía con cuidado. Después aplicó el mismo lenguaje a Monet, Picasso y a la propia pincelada.
Look Mickey (1961); Whaam! (1963); Muchacha ahogándose (1963)

richard-hamilton | Richard Hamilton | 1922 – 2011 | Londres, Northend | Richard Hamilton | richard hamilton
Con un pequeño collage lleno de anuncios, músculos y electrodomésticos adelantó el pop en 1956. Lo definió como popular, efímero, barato y joven. Diseñó la cubierta blanca del disco The Beatles de 1968 y reconstruyó El gran vidrio de Duchamp.
¿Qué es lo que hace que los hogares de hoy sean tan diferentes, tan atractivos? (1956); Swingeing London 67 (1968–1969)

marisol-escobar | Marisol Escobar | 1930 – 2016 | París, Caracas, Nueva York | Marisol | marisol
Firmaba solo Marisol. Hacía grupos de figuras en bloques de madera, con dibujo, ropa real y moldes de su propia cara. Miraba con ironía a la familia, el poder y la imagen de la mujer. Fue muy famosa en los años sesenta y después quedó casi olvidada.
La familia (1962); La fiesta (1965–1966); Autorretrato mirando la última cena (1982–1984)

yves-klein | Yves Klein | 1928 – 1962 | Niza, París | Yves Klein | yves klein
Cinturón negro de judo, buscó lo inmaterial a través de un solo color. Logró un azul ultramar intenso y lo llamó International Klein Blue. Usó cuerpos como pinceles, pintó con fuego y vendió zonas de vacío. Murió de un infarto a los 34 años.
Monocromos azules (serie, desde 1956); Salto al vacío (1960); Antropometrías (1960)

arman | Arman | 1928 – 2005 | Niza, Nueva York | Arman | arman
Armand Fernandez perdió la «d» de su firma por una errata y le gustó. Llenaba cajas con objetos iguales, de dentaduras a máscaras de gas, y cortaba o quemaba violines. En 1960 llenó una galería de basura hasta el techo.
Home, Sweet Home (1960); Lo lleno (1960); Aparcamiento a largo plazo, Jouy-en-Josas (1982)

niki-de-saint-phalle | Niki de Saint Phalle | 1930 – 2002 | Neuilly-sur-Seine, París, San Diego | Niki de Saint Phalle | niki de saint phalle
Se dio a conocer disparando con rifle a relieves que sangraban pintura. Después creó las Nanas, mujeres enormes, bailarinas y de colores. Dedicó más de veinte años a un jardín de esculturas habitables en la Toscana, inspirado en el tarot.
Disparos (serie, 1961–1963); Hon (1966); Jardín del Tarot, Capalbio (abierto en 1998)

donald-judd | Donald Judd | 1928 – 1994 | Excelsior Springs, Nueva York, Marfa | Donald Judd | donald judd
Crítico antes que escultor, no quería llamar esculturas a sus cajas de metal y plexiglás, sino objetos específicos. Los encargaba a talleres y los repetía a intervalos exactos. En Marfa, un pueblo de Texas, instaló su obra y la de otros de forma permanente.
Sin título (pilas, desde 1965); 15 obras sin título en hormigón, Marfa (1980–1984); 100 obras sin título en aluminio, Marfa (1982–1986)

agnes-martin | Agnes Martin | 1912 – 2004 | Macklin, Nueva York, Taos | Agnes Martin | agnes martin
Trazaba a lápiz retículas finísimas sobre lienzos cuadrados de colores pálidos. No hablaba de geometría, sino de inocencia y felicidad. En 1967 dejó Nueva York y la pintura, se construyó una casa de adobe en Nuevo México y volvió a pintar años después.
Amistad (1963); El árbol (1964); En un día claro (1973)

dan-flavin | Dan Flavin | 1933 – 1996 | Nueva York, Riverhead | Dan Flavin | flavin
Desde 1963 trabajó casi solo con tubos fluorescentes de los que se venden en cualquier ferretería. La obra no es solo la lámpara, sino la luz que cambia la sala. Dedicaba sus piezas a amigos y a artistas que admiraba.
La diagonal del 25 de mayo de 1963 (1963); «Monumentos» para V. Tatlin (serie, 1964–1990)

sol-lewitt | Sol LeWitt | 1928 – 2007 | Hartford, Nueva York, Chester | Sol LeWitt | lewitt | minimalismo
Defendió que la idea es la máquina que hace el arte. Escribía instrucciones para dibujos murales que podían ejecutar otras personas, como una partitura. Sus estructuras repiten el cubo hasta agotar todas sus variantes.
Párrafos sobre arte conceptual (texto, 1967); Dibujo mural n.º 1 (1968); Cubos abiertos incompletos (1974)

robert-smithson | Robert Smithson | 1938 – 1973 | Passaic, Nueva York, Amarillo | Robert Smithson | smithson
Llevó el arte fuera de la galería, a canteras, lagos salados y tierras usadas. Le interesaba la entropía, la forma en que todo se desgasta. Murió a los 35 años en un accidente de avioneta mientras estudiaba el terreno de una obra.
Cobertizo parcialmente enterrado (1970); Spiral Jetty (1970); Amarillo Ramp (1973, terminada tras su muerte)

richard-long | Richard Long | n. 1945 | Bristol | Richard Long | richard long
Convirtió caminar en una forma de escultura. De estudiante fue y vino por un prado hasta marcar una línea en la hierba y la fotografió. Ha recorrido desiertos y montañas dejando círculos de piedras. Ganó el premio Turner en 1989.
Una línea hecha al caminar (1967); Un círculo en Irlanda (1975); Círculo de pizarra roja (1988)

christo-y-jeanne-claude | Christo y Jeanne-Claude | 1935 – 2020 y 1935 – 2009 | Gabrovo, Casablanca, París, Nueva York | Christo y Jeanne-Claude | christo y jeanne-claude
Pareja nacida el mismo día del mismo año. Envolvían edificios, puentes y costas durante unas semanas y luego lo retiraban todo. Cada proyecto exigía años de permisos y lo pagaban ellos con la venta de dibujos. El último se hizo tras la muerte de ambos.
El Reichstag empaquetado, Berlín (1995); The Gates, Nueva York (2005); El Arco de Triunfo empaquetado, París (2021)

joseph-kosuth | Joseph Kosuth | n. 1945 | Toledo (Ohio), Nueva York | Joseph Kosuth | kosuth
Con 20 años juntó una silla, su foto y su definición de diccionario, y preguntó cuál era la silla. Sostiene que el arte es una forma de preguntar qué es el arte. Desde entonces trabaja sobre todo con textos y neón.
Una y tres sillas (1965); El arte después de la filosofía (ensayo, 1969)

yoko-ono | Yoko Ono | n. 1933 | Tokio, Nueva York, Londres | Yoko Ono | yoko ono | conceptual
Artista y música cercana a Fluxus que escribe obras como instrucciones, a veces imposibles. En Pieza cortada dejó que el público le cortara la ropa con unas tijeras. Con John Lennon convirtió su luna de miel en una protesta por la paz.
Pieza cortada (1964); Pomelo (libro, 1964); Árbol de los deseos (desde 1996)

beatriz-gonzalez | Beatriz González | 1932 – 2026 | Bucaramanga, Bogotá | Beatriz González | beatriz gonzalez
Tomó fotos de prensa, estampas populares y obras maestras y las repintó con colores planos sobre lienzos, camas, mesas y cortinas. Con ese lenguaje habló del gusto, del poder y, desde los años ochenta, del duelo por la violencia en Colombia.
Los suicidas del Sisga (1965); Decoración de interiores (1981); Auras anónimas, Cementerio Central de Bogotá (2009)

george-maciunas | George Maciunas | 1931 – 1978 | Kaunas, Wiesbaden, Nueva York | George Maciunas | maciunas
Diseñador lituano que dio nombre, imagen y desorden organizado a Fluxus. Montó festivales, cajas llenas de juegos y objetos baratos, y listas interminables. También impulsó cooperativas de artistas en los edificios vacíos del SoHo.
Manifiesto Fluxus (1963); Fluxkits (desde 1964)

nam-june-paik | Nam June Paik | 1932 – 2006 | Seúl, Wuppertal, Nueva York, Miami | Nam June Paik | paik | fluxus
Músico de formación, puso imanes sobre televisores y descubrió un medio nuevo. Se le considera el padre del videoarte. Construyó robots, jardines y mapas con pantallas, y ya en 1974 hablaba de una autopista electrónica.
TV Buda (1974); Buenos días, señor Orwell (1984); Electronic Superhighway (1995)

joseph-beuys | Joseph Beuys | 1921 – 1986 | Krefeld, Düsseldorf | Joseph Beuys | beuys
Usaba grasa, fieltro y miel como materiales con energía propia. Contaba una historia sobre su accidente de guerra en Crimea que los historiadores han puesto en duda. Decía que toda persona es artista y entendía la sociedad como una escultura común.
Silla con grasa (1964); Cómo explicar los cuadros a una liebre muerta (1965); Me gusta América y a América le gusto yo (1974)

marina-abramovic | Marina Abramović | n. 1946 | Belgrado, Ámsterdam, Nueva York | Marina Abramović | marina abramovic
Usa su cuerpo para probar los límites del dolor, la confianza y el tiempo. Trabajó doce años con Ulay, y se despidieron caminando uno hacia el otro por la Gran Muralla china. En 2010 pasó tres meses sentada en el MoMA frente a quien quisiera mirarla.
Ritmo 0 (1974); Energía en reposo (con Ulay, 1980); Balkan Baroque (1997)

ana-mendieta | Ana Mendieta | 1948 – 1985 | La Habana, Iowa, Nueva York | Ana Mendieta | mendieta
A los 12 años salió de Cuba hacia Estados Unidos sin sus padres. Marcó la forma de su cuerpo en tierra, barro, flores y fuego, y lo registró en foto y película. Su obra une exilio, naturaleza y violencia contra las mujeres. Murió a los 36 años.
Siluetas (serie, 1973–1980); Esculturas rupestres (1981)

maria-jose-arjona | María José Arjona | n. 1973 | Bogotá | María José Arjona | arjona
Llegó a la performance desde la danza y aprendió de María Teresa Hincapié. Hace acciones de larga duración sobre el cuerpo, la memoria y el poder. En 2010 participó en la retrospectiva de Marina Abramović en el MoMA como intérprete de sus piezas históricas.
Todos los otros en mí (2018)

michelangelo-pistoletto | Michelangelo Pistoletto | n. 1933 | Biella, Turín | Pistoletto | pistoletto
Aprendió restaurando cuadros con su padre. Pegó figuras de tamaño real sobre acero pulido, de modo que quien mira entra en la obra. Con una Venus de cemento ante un montón de trapos resumió el arte povera. En Biella dirige una fundación de arte y sociedad.
Cuadros espejo (serie, desde 1962); Venus de los trapos (1967); Tercer Paraíso (desde 2003)

jannis-kounellis | Jannis Kounellis | 1936 – 2017 | El Pireo, Roma | Kounellis | kounellis
Dejó Grecia por Roma a los 20 años y siempre se llamó pintor, aunque usara carbón, sacos, fuego o café. En 1969 ató doce caballos vivos en una galería romana. Sus materiales recuerdan los puertos, los viajes y el trabajo.
Sin título (carbonera) (1967); Sin título (12 caballos) (1969)

mario-merz | Mario Merz | 1925 – 2003 | Milán, Turín | Mario Merz | mario merz
Empezó a dibujar en la cárcel, donde estuvo por militar contra el fascismo. Desde 1968 construyó iglús de vidrio, piedra o ramas como refugio y como mundo. Añadía en neón los números de Fibonacci, que crecen como las plantas.
Iglú de Giap (1968); ¿Qué hacer? (1968); El vuelo de los números, Mole Antonelliana, Turín

doris-salcedo | Doris Salcedo | n. 1958 | Bogotá | Doris Salcedo | doris salcedo
Convierte muebles, ropa y grietas en memoria de las víctimas de la violencia. Escucha testimonios antes de empezar cada obra. En 2007 abrió una grieta de 167 metros en el suelo de la Tate Modern. En Bogotá hizo un suelo con las armas fundidas de las FARC.
Atrabiliarios (1992–2004); Noviembre 6 y 7 (2002); Shibboleth (2007); Fragmentos (2018)

ai-weiwei | Ai Weiwei | n. 1957 | Pekín, Nueva York, Berlín, Portugal | Ai Weiwei | ai weiwei
Hijo de un poeta desterrado, creció lejos de Pekín. Une tradición china, arte conceptual y activismo. Investigó las muertes de escolares en el terremoto de Sichuan de 2008. En 2011 estuvo detenido 81 días, y dejó China cuando recuperó el pasaporte en 2015.
Dejar caer una urna de la dinastía Han (1995); Recordar (2009); Semillas de girasol (2010)

kara-walker | Kara Walker | n. 1969 | Stockton, Atlanta, Nueva York | Kara Walker | kara walker
Recupera la silueta recortada, un arte amable del siglo XVIII, para contar la esclavitud y el racismo en Estados Unidos. De lejos parece un cuento; de cerca, una pesadilla. En 2014 instaló una esfinge cubierta de azúcar en una refinería de Brooklyn.
Gone (1994); Una sutileza (2014); Fons Americanus (2019)

yayoi-kusama | Yayoi Kusama | 1929 – 2026 | Matsumoto, Nueva York, Tokio | Yayoi Kusama | kusama
Desde niña tuvo alucinaciones de puntos y redes que lo cubrían todo, y las convirtió en su lenguaje. En los años sesenta fue parte de la vanguardia de Nueva York. Desde los años setenta vivió por decisión propia en un hospital psiquiátrico de Tokio, cerca de su estudio.
Redes infinitas (serie, desde 1958); Sala de espejos infinitos: Campo de falos (1965); Calabaza, Naoshima (1994)

jean-michel-basquiat | Jean-Michel Basquiat | 1960 – 1988 | Nueva York | Basquiat | basquiat
De padre haitiano y madre de origen puertorriqueño, empezó escribiendo frases en las paredes como SAMO. Sus cuadros reúnen anatomía, jazz, boxeo, coronas y palabras tachadas, con la historia negra en el centro. Murió por sobredosis a los 27 años.
Sin título (Calavera) (1981); Hollywood Africans (1983); Cabalgando con la muerte (1988)

anselm-kiefer | Anselm Kiefer | n. 1945 | Donaueschingen, Barjac, París | Anselm Kiefer | kiefer
Nació en los últimos meses de la guerra y ha dedicado su obra a la memoria alemana. Trabaja con plomo, paja, ceniza y barro en lienzos que parecen campos quemados. Los poemas de Paul Celan y la mística judía son fuentes constantes.
Margarete (1981); Shulamith (1983); Los siete palacios celestiales, Milán (2004)

georg-baselitz | Georg Baselitz | 1938 – 2026 | Deutschbaselitz, Berlín, Baviera | Georg Baselitz | baselitz
Tomó su apellido artístico de su pueblo natal, en Sajonia. Expulsado de la academia de Berlín Este, se pasó al Oeste. Desde 1969 pintó los motivos cabeza abajo para que se mirara la pintura antes que el tema. También talló madera con motosierra.
La gran noche por el desagüe (1962–1963); El bosque de cabeza (1969)

keith-haring | Keith Haring | 1958 – 1990 | Reading, Nueva York | Keith Haring | keith haring
Dibujaba con tiza en los paneles vacíos del metro de Nueva York, ante los pasajeros. Sus bebés radiantes y perros que ladran son un alfabeto que cualquiera entiende. Pintó murales con niños y contra el racismo, las drogas y el sida, enfermedad de la que murió.
Dibujos del metro (1980–1985); Crack is Wack (1986); Tuttomondo, Pisa (1989)

banksy | Banksy | Activo desde los años noventa | Bristol, Londres | Banksy | banksy
Firma anónima del arte urbano, surgida en Bristol. Usa plantillas para trabajar rápido y dejar bromas políticas en muros de todo el mundo. En 2018 una de sus obras se destruyó en parte sola, justo después de venderse en una subasta.
Niña con globo (2002); Dismaland (2015); El amor está en la papelera (2018)

os-gemeos | Os Gêmeos | n. 1974 | São Paulo | Os Gêmeos | os gemeos
Los gemelos Gustavo y Otávio Pandolfo empezaron con el hip hop y el grafiti en su barrio de São Paulo. Sus personajes de piel amarilla y ropa estampada salen de un mundo soñado y del folclore brasileño. Cubren fachadas, trenes y hasta un avión.
El extranjero, São Paulo (2009); Gigantes, Vancouver (2014)

rafael-lozano-hemmer | Rafael Lozano-Hemmer | n. 1967 | Ciudad de México, Montreal | Rafael Lozano-Hemmer | lozano-hemmer
Químico de formación, crea obras que solo funcionan si alguien participa. El pulso, la voz o la sombra del público encienden luces en salas y plazas. En 2007 representó a México en su primer pabellón oficial en la Bienal de Venecia.
Alzado vectorial (1999); Sala de pulsos (2006); Sintonizador fronterizo (2019)

refik-anadol | Refik Anadol | n. 1985 | Estambul, Los Ángeles | Refik Anadol | anadol | arte_ia
Usa datos como si fueran pigmento. Entrena sistemas de inteligencia artificial con archivos de imágenes, del clima o de museos, y proyecta el resultado como un fluido en movimiento. En 2022 llenó el vestíbulo del MoMA con una pieza hecha a partir de su colección.
WDCH Dreams, Los Ángeles (2018); Machine Hallucinations (serie, desde 2019); Unsupervised (2022)

sougwen-chung | Sougwen Chung | n. 1985 | Toronto, Nueva York, Londres | Sougwen Chung | sougwen
Dibuja junto a robots que han aprendido de sus propios trazos. El proyecto empezó en 2015 con un brazo que imitaba su mano en directo. Más que delegar en la máquina, explora cómo es crear con ella. El museo V&A de Londres compró una de estas obras.
Drawing Operations (serie, desde 2015); Memory (adquirida por el V&A en 2022)

holly-herndon | Holly Herndon | n. 1980 | Johnson City, Berlín | Holly Herndon | herndon
Compositora que canta con una inteligencia artificial entrenada por su propio coro. Con Mat Dryhurst creó un doble digital de su voz que otros pueden usar. Defiende que cada artista decida si su obra sirve para entrenar modelos.
PROTO (disco, 2019); Holly+ (2021); The Call (con Mat Dryhurst, 2024)

imhotep | Imhotep | s. XXVII a. C. | Menfis, Saqqara | Imhotep (arquitecto) | imhotep
Alto funcionario del faraón Zoser, a quien se atribuye la primera gran construcción de piedra tallada de la historia. Apiló seis plataformas y nació la pirámide. Siglos después los egipcios lo veneraron como sabio y dios de la medicina.
Conjunto funerario de Zoser, Saqqara (s. XXVII a. C.)

pintor-del-dipylon | Pintor del Dípylon | Activo h. 760–750 a. C. | Atenas | Pintor del Dípylon | dipylon
No sabemos su nombre: se lo llama así por el cementerio ateniense donde aparecieron sus vasos. Decoró ánforas más altas que una persona, que marcaban tumbas. Entre meandros y bandas colocó figuras humanas hechas de triángulos, de las primeras del arte griego.
Vasos funerarios del Dípylon (h. 760–750 a. C.)

lisipo | Lisipo | s. IV a. C. | Sición | Lisipo | lisipo
Escultor favorito de Alejandro Magno, que solo quería ser retratado por él. Alargó el cuerpo y achicó la cabeza respecto al canon de Policleto. Sus figuras invaden el espacio y piden que se las rodee. Trabajó en bronce y solo quedan copias.
Eros tensando el arco (copias romanas); Retratos de Alejandro (copias romanas)

vitruvio | Vitruvio | s. I a. C. | Roma, Fano | Vitruvio | vitruvio
Ingeniero militar de César y arquitecto. Escribió el único tratado de arquitectura que nos llegó entero de la Antigüedad. Pedía que todo edificio fuera sólido, útil y bello. Sus proporciones del cuerpo inspiraron el famoso dibujo de Leonardo.
Los diez libros de arquitectura (h. 30–20 a. C.); Basílica de Fano (perdida)

apolodoro-de-damasco | Apolodoro de Damasco | s. I – s. II | Damasco, Roma | Apolodoro de Damasco | apolodoro
Arquitecto e ingeniero del emperador Trajano. Levantó un puente enorme sobre el Danubio y el foro más grande de Roma. Según el historiador Dion Casio, criticó los diseños de Adriano y lo pagó con el destierro y la vida.
Puente de Trajano sobre el Danubio (103–105); Foro de Trajano, Roma (112)

sinan | Mimar Sinan | h. 1490 – 1588 | Ağırnas, Estambul | Sinán | sinan
Hijo de una familia cristiana de Anatolia, entró en el ejército otomano y fue ingeniero antes que arquitecto. Sirvió a tres sultanes durante unos cincuenta años y dirigió cientos de obras. Consideraba la mezquita de Edirne su obra maestra.
Mezquita Şehzade, Estambul (1543–1548); Puente de Mehmed Pachá Sokolović, Visegrado (1577)

filippo-brunelleschi | Filippo Brunelleschi | 1377 – 1446 | Florencia | Brunelleschi | brunelleschi
Orfebre que se hizo arquitecto y cubrió la catedral de Florencia con una cúpula que nadie sabía cómo construir. Inventó grúas y un sistema de ladrillos que se sostenía sin andamiaje completo. También demostró las reglas de la perspectiva.
Basílica de San Lorenzo (desde 1419); Capilla Pazzi (desde 1442)

donatello | Donatello | h. 1386 – 1466 | Florencia, Padua | Donatello | donatello
El escultor más influyente de su siglo. Trabajó mármol, bronce, madera y barro con una libertad nueva, del relieve casi plano a la figura exenta. Su David fue el primer gran desnudo en bronce desde la Antigüedad.
San Jorge (h. 1417); El banquete de Herodes (h. 1427); Magdalena penitente (h. 1455)

donato-bramante | Donato Bramante | 1444 – 1514 | Fermignano, Milán, Roma | Bramante | bramante
Empezó como pintor y en Milán creó un falso ábside con un relieve de pocos centímetros. En Roma, un pequeño templo redondo fijó el ideal del Alto Renacimiento. Julio II le encargó la nueva basílica de San Pedro, que otros terminaron muy cambiada.
Falso ábside de Santa Maria presso San Satiro, Milán (h. 1480); Proyecto para la basílica de San Pedro (1506)

giambattista-tiepolo | Giambattista Tiepolo | 1696 – 1770 | Venecia, Wurzburgo, Madrid | Tiepolo | tiepolo
El último gran fresquista veneciano. Abría los techos a cielos luminosos llenos de dioses, telas y nubes, y trabajaba a gran velocidad con sus hijos. Lo llamaron a Alemania y a España, y murió en Madrid tras decorar el Palacio Real.
Historia de Antonio y Cleopatra, Palacio Labia (h. 1746–1747); La apoteosis de la monarquía española, Madrid (1762–1766)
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
const NAMES = new RegExp(`(?<!\\p{L})(${[...byName.keys()].sort((x, y) => y.length - x.length).map((n) => n.replace(/[()]/g, "\\$&")).join("|")})(?!\\p{L})`, "u");
/** Parte un texto en trozos y señala los que nombran a un artista con ficha. */
export const artistsIn = (text: string): { text: string; artist?: Artist }[] =>
  text.split(NAMES).filter(Boolean).map((t) => ({ text: t, artist: byName.get(t) }));
