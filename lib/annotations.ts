// "Qué mirar": puntos numerados sobre la imagen que encabeza cada corriente, con lo que hay que observar.
// Posición en % de la imagen: sobre la obra real (lib/heroes.json) o, si la corriente no tiene, sobre su ilustración.
type Pos = [number, number];
export type Annotation = { at: Pos; title: string; note: string };

const a = (at: Pos, title: string, note: string): Annotation => ({ at, title, note });

export const ANNOTATIONS: Record<string, Annotation[]> = {
  prehistorico: [
    a([50, 40], "Ocre rojo", "El cuerpo se rellena con pigmento mineral, más intenso en unas zonas que en otras."),
    a([47, 17], "Contorno negro", "La joroba y el lomo se perfilan con carbón."),
    a([76, 32], "Relieve de la roca", "Los bultos y las grietas del techo se aprovechan para dar volumen al animal."),
  ],
  rupestre: [
    a([23, 36], "Mano en negativo", "Se soplaba pigmento alrededor de la mano apoyada en la roca."),
    a([60, 54], "Superposición", "Unas manos tapan a otras: el lugar se pintó muchas veces durante siglos."),
    a([13, 24], "Pigmentos minerales", "Rojos, ocres, blancos y negros: los colores de la tierra."),
  ],
  megalitico: [
    a([50, 47], "Dintel", "Una piedra horizontal sobre dos verticales: el trilito."),
    a([40, 62], "Bloques de sarsen", "Piedras de unas 25 toneladas, traídas de unos 25 km de distancia."),
    a([80, 60], "Orientación solar", "El conjunto se alinea con los solsticios."),
  ],
  mesopotamico: [
    a([76, 38], "Ladrillo vidriado", "El azul imita el lapislázuli, una piedra de lujo."),
    a([21, 45], "Dragones y toros", "Animales sagrados en relieve, repetidos en filas como guardianes."),
    a([50, 32], "Puerta de la ciudad", "La entrada ceremonial de Babilonia, reconstruida con ladrillos originales."),
  ],
  egipcio: [
    a([40, 16], "Buitre y cobra", "Las diosas protectoras del Alto y el Bajo Egipto."),
    a([50, 65], "Barba postiza", "Signo de que el faraón es un dios."),
    a([78, 45], "Nemes", "El tocado de rayas azules y doradas reservado al rey."),
  ],
  griego: [
    a([44, 24], "Figuras negras", "Silueta negra sobre la arcilla; solo Aquiles lleva puesto el casco."),
    a([50, 80], "La partida", "Los héroes juegan en una pausa de la guerra, con las lanzas a mano."),
    a([14, 48], "Incisión", "Los detalles del manto se rayan con un punzón, finos como un bordado."),
  ],
  geometrico: [
    a([50, 27], "El difunto", "Un funeral: el muerto yace en alto, rodeado de figuras que lloran."),
    a([62, 36], "Desfile de carros", "Guerreros y caballos reducidos a triángulos y líneas."),
    a([45, 17], "Meandro", "La greca que recorre el borde, motivo típico del estilo."),
  ],
  arcaico: [
    a([43, 17], "Cabello en cuentas", "Rizos ordenados como un patrón, sin buscar naturalidad."),
    a([50, 33], "Frontalidad", "Cuerpo simétrico y rígido, heredado de Egipto."),
    a([56, 84], "Pierna adelantada", "El primer paso hacia el movimiento."),
  ],
  clasico: [
    a([36, 8], "Rostro sereno", "Ni el galope altera el gesto: es el ideal clásico."),
    a([54, 24], "Manto al viento", "La tela sugiere velocidad en la piedra."),
    a([48, 60], "Planos superpuestos", "Caballos y jinetes se solapan en muy pocos centímetros de relieve."),
  ],
  helenistico: [
    a([48, 9], "Dolor en el rostro", "El sufrimiento se muestra sin contención."),
    a([62, 38], "La serpiente", "Enlaza a las tres figuras y guía la mirada por el grupo."),
    a([81, 38], "El hijo mira al padre", "El relato se cuenta a través de los gestos."),
  ],
  romano: [
    a([66, 27], "Darío", "El rey persa huye en su carro con el brazo extendido."),
    a([22, 45], "Alejandro", "Avanza a caballo desde la izquierda, en la zona más dañada."),
    a([59, 63], "Caballo de espaldas", "Un escorzo audaz, hecho solo con teselas diminutas."),
  ],
  bizantino: [
    a([56, 24], "Nimbo y púrpura", "El emperador aparece con halo, casi como un santo."),
    a([26, 52], "Crismón", "El monograma de Cristo en el escudo de la guardia."),
    a([64, 48], "Maximiano", "El obispo de Rávena, el único con su nombre escrito."),
  ],
  paleocristiano: [
    a([67, 21], "Cordero a hombros", "Un tema pastoril antiguo que pasa a representar a Cristo."),
    a([43, 7], "Joven sin barba", "La imagen de Cristo aún no estaba fijada."),
    a([57, 47], "Zurrón", "Es un pastor corriente, sin signos de poder."),
  ],
  islamico: [
    a([20, 71], "Leones", "Doce leones de mármol sostienen la fuente."),
    a([52, 41], "Mocárabes", "El yeso tallado cuelga en celdillas, como estalactitas."),
    a([52, 61], "Agua", "El centro del patio: sonido, frescor y reflejos."),
  ],
  mudejar: [
    a([48, 41], "Ladrillo en relieve", "Arcos entrecruzados y rombos de tradición islámica."),
    a([48, 32], "Cerámica vidriada", "Piezas verdes y blancas que brillan al sol."),
    a([48, 14], "Campanario", "Forma de alminar, función de iglesia cristiana."),
  ],
  romanico: [
    a([48, 61], "Cristo en majestad", "Frontal, enorme y sin emoción: así se representa lo divino."),
    a([57, 51], "Ego sum lux mundi", "\"Yo soy la luz del mundo\", escrito en el libro."),
    a([18, 73], "Apóstoles", "En fila bajo arcos, de menor tamaño por jerarquía."),
  ],
  gotico: [
    a([27, 64], "El abrazo", "La Virgen acerca su cara a la de Cristo: entra la emoción humana."),
    a([46, 23], "Ángeles en duelo", "Cada uno llora con un gesto distinto."),
    a([88, 38], "Roca en diagonal", "Baja y lleva la mirada hacia los rostros."),
  ],
  gotico_int: [
    a([50, 45], "El Louvre", "El castillo medieval, retratado torre a torre."),
    a([82, 82], "Sembrador", "El trabajo del mes: la siembra de octubre."),
    a([50, 12], "Cielo del calendario", "Azul de lapislázuli y oro para los signos del zodiaco."),
  ],
  precolombino: [
    a([53, 21], "El cacique", "La figura central, más grande que las demás por rango."),
    a([40, 60], "Acompañantes", "Rodean al jefe en la ceremonia de El Dorado."),
    a([76, 70], "Cera perdida", "Cada hilo de oro se modeló antes en cera."),
  ],
  renacimiento: [
    a([46, 12], "Venus", "El desnudo vuelve al arte con la postura de una estatua antigua."),
    a([27, 20], "Céfiro", "El viento empuja a la diosa hacia la orilla."),
    a([50, 80], "La concha", "Símbolo del nacimiento de Venus en el mar."),
  ],
  quattrocento: [
    a([43, 29], "Punto de fuga", "Las líneas del edificio convergen en la cabeza de Cristo."),
    a([5, 66], "Pedro y el pez", "La misma historia en tres momentos: aquí saca la moneda."),
    a([83, 55], "El pago", "A la derecha, Pedro entrega la moneda al recaudador."),
  ],
  alto_renacimiento: [
    a([51, 51], "Platón y Aristóteles", "Uno señala al cielo y el otro a la tierra."),
    a([44, 69], "Heráclito", "Se cree que tiene los rasgos de Miguel Ángel."),
    a([51, 22], "Perspectiva", "Las bóvedas conducen la mirada al centro."),
  ],
  ren_nordico: [
    a([58, 23], "Espejo", "Refleja la habitación entera y a dos personas en la puerta."),
    a([40, 92], "Perro", "Cada pelo está pintado: el óleo permite un detalle minucioso."),
    a([51, 11], "Una sola vela", "Encendida de día; su sentido aún se discute."),
  ],
  manierismo: [
    a([59, 21], "Cuello largo", "La proporción se estira a propósito, en busca de elegancia."),
    a([78, 30], "Columna", "No sostiene nada: el espacio deja de ser lógico."),
    a([92, 82], "Figura diminuta", "El salto de escala desconcierta."),
  ],
  barroco: [
    a([48, 56], "El capitán", "Su mano parece salir del cuadro y dar la orden."),
    a([31, 71], "La niña", "Un foco de luz la destaca entre las sombras."),
    a([23, 78], "Diagonales", "Lanzas, mosquetes y banderas ponen la escena en movimiento."),
  ],
  caravaggismo: [
    a([76, 36], "Rayo de luz", "Entra desde fuera del cuadro y señala a Mateo."),
    a([65, 48], "La mano de Cristo", "Recuerda a la de Adán en la Capilla Sixtina."),
    a([27, 62], "Personas corrientes", "Lo sagrado sucede en una mesa con ropa de la época."),
  ],
  siglo_oro_nl: [
    a([68, 57], "La perla", "Apenas dos toques de blanco."),
    a([60, 28], "Azul ultramar", "Pigmento de lapislázuli, carísimo, en el turbante."),
    a([29, 53], "Labios húmedos", "Un punto de luz les da vida."),
  ],
  siglo_oro_es: [
    a([17, 56], "Velázquez", "El pintor se retrata trabajando."),
    a([35, 59], "El espejo", "Refleja a los reyes, que estarían donde estás tú."),
    a([49, 77], "La infanta Margarita", "El centro de luz de la escena."),
    a([58, 50], "La puerta", "Una figura a contraluz da profundidad."),
  ],
  rococo: [
    a([23, 54], "El zapato", "Sale volando: un guiño pícaro."),
    a([55, 57], "Vestido rosa", "El color y los volantes concentran toda la luz."),
    a([16, 79], "El amante", "Observa escondido entre las flores."),
  ],
  neoclasicismo: [
    a([47, 45], "Las espadas", "Todo converge en el juramento, en el centro exacto."),
    a([24, 52], "Los hermanos", "Cuerpos tensos en líneas rectas: el deber."),
    a([86, 76], "Las mujeres", "Curvas y abatimiento: el dolor frente al deber."),
  ],
  romanticismo: [
    a([50, 51], "De espaldas", "Vemos el paisaje a través de sus ojos."),
    a([22, 60], "Mar de niebla", "Lo sublime: la naturaleza nos supera."),
    a([29, 31], "Montaña lejana", "El horizonte se pierde en el infinito."),
  ],
  prerrafaelitas: [
    a([21, 67], "Ofelia", "El personaje de Hamlet, justo antes de hundirse."),
    a([42, 74], "Flores", "Cada una tiene un significado; la amapola alude a la muerte."),
    a([66, 16], "Del natural", "Millais pasó meses pintando la vegetación junto al río."),
  ],
  realismo: [
    a([34, 45], "Espigadoras", "Recogen lo que sobra tras la cosecha: trabajo pobre, tamaño monumental."),
    a([31, 28], "La abundancia", "Al fondo, montones de grano que no son para ellas."),
    a([69, 45], "Tres momentos", "Buscar, recoger y levantarse: un mismo gesto en tres tiempos."),
  ],
  barbizon: [
    a([37, 45], "Árboles", "La trama de ramas organiza toda la escena."),
    a([51, 86], "Figura", "Pequeña, integrada en el paisaje."),
    a([60, 58], "Luz plateada", "Corot suaviza los tonos hasta lograr una bruma."),
  ],
  muralismo: [
    a([56, 40], "Danza ceremonial", "Figuras con tocados de plumas ocupan el centro de la fiesta."),
    a([58, 10], "Ciudad de pirámides", "Al fondo, El Tajín reconstruido: el pasado indígena, contado con orgullo."),
    a([14, 68], "Gente que trabaja", "Mercaderes y cargadores comparten el primer plano con los poderosos."),
  ],
  impresionismo: [
    a([67, 30], "Sol", "Tiene casi el mismo brillo que el cielo: destaca por color, no por luz."),
    a([61, 62], "Reflejo", "Unas pocas pinceladas sueltas bastan para el agua."),
    a([20, 46], "El puerto", "Grúas y mástiles de El Havre, apenas sugeridos."),
  ],
  neoimpresionismo: [
    a([60, 68], "Puntos de color", "Los colores se mezclan en el ojo, no en la paleta."),
    a([82, 45], "Perfil rígido", "Figuras quietas como en un friso antiguo."),
    a([49, 17], "Contraste", "El naranja vibra junto a su complementario, el azul."),
  ],
  postimpresionismo: [
    a([49, 32], "Remolino", "El cielo se mueve al ritmo de la pincelada."),
    a([22, 60], "Ciprés", "Una llama oscura que une la tierra y el cielo."),
    a([57, 80], "El pueblo", "Quieto y en calma bajo el cielo agitado."),
  ],
  simbolismo: [
    a([26, 25], "Pan de oro", "Un fondo sin lugar ni tiempo, como en un icono."),
    a([38, 45], "Rectángulos", "Las formas duras visten al hombre."),
    a([56, 36], "Círculos y flores", "Las formas curvas visten a la mujer."),
  ],
  art_nouveau: [
    a([70, 72], "Cabello", "La línea en látigo convertida en ornamento."),
    a([37, 47], "Humo", "Sube y se enreda con las letras: el cartel vende papel de fumar."),
    a([52, 22], "Letras", "El texto forma parte de la imagen."),
  ],
  nabis: [
    a([42, 18], "Color plano", "El amarillo no imita: Gauguin aconsejó usar el tono más puro."),
    a([50, 47], "Reflejos", "El agua se reduce a manchas verticales."),
    a([26, 41], "Hacia la abstracción", "El paisaje casi desaparece entre los colores."),
  ],
  fauvismo: [
    a([50, 20], "Rostro verde", "El color expresa, no copia la piel."),
    a([62, 55], "Rojo dominante", "Una gran mancha plana ocupa el centro."),
    a([32, 28], "Pincelada suelta", "El fondo se resuelve con toques rápidos y zonas casi vacías."),
  ],
  expresionismo: [
    a([63, 54], "El rostro", "Una calavera que grita, sin rasgos personales."),
    a([50, 17], "Cielo rojo", "El paisaje ondula con la angustia de la figura."),
    a([10, 38], "Dos paseantes", "Siguen su camino, ajenos a todo."),
  ],
  die_brucke: [
    a([30, 34], "Rostros afilados", "Parecen máscaras: la ciudad vuelve anónima a la gente."),
    a([55, 72], "Suelo rosa", "El color crea tensión, no describe la calle."),
    a([70, 45], "Trazo nervioso", "Pinceladas en punta que transmiten prisa."),
  ],
  blaue_reiter: [
    a([35, 22], "Caballo azul", "Para Marc, el azul era el color de lo espiritual."),
    a([72, 47], "Colinas curvas", "El paisaje repite las curvas del animal."),
    a([83, 68], "Planta", "Formas simplificadas, camino de la abstracción."),
  ],
  nueva_objetividad: [
    a([70, 45], "Volante", "La máquina se pinta con precisión de plano técnico."),
    a([62, 28], "Sin personas", "Una ciudad limpia, fría y vacía."),
    a([22, 78], "Contornos nítidos", "Sin rastro de la pincelada: lo contrario del expresionismo."),
  ],
  cubismo: [
    a([48, 37], "Guitarra", "Se reconoce por la boca y las cuerdas; el resto son planos."),
    a([76, 48], "Partitura", "Cada objeto se ve desde un ángulo distinto."),
    a([20, 84], "Madera fingida", "La veta pintada imita la mesa."),
  ],
  cubismo_analitico: [
    a([32, 25], "Rostro facetado", "La cara de Picasso, vista desde varios lados a la vez."),
    a([80, 65], "La paleta", "La pista que lo identifica como pintor."),
    a([62, 35], "Color reducido", "Grises, azules y ocres para no distraer de la forma."),
  ],
  cubismo_sintetico: [
    a([78, 70], "Le Journal", "El periódico entra en el cuadro como un objeto más."),
    a([48, 28], "Uvas", "Pintadas con realismo entre planos geométricos."),
    a([25, 49], "Imagen oculta", "Los objetos forman también una cabeza de toro: este es el ojo."),
  ],
  orfismo: [
    a([43, 36], "El sol", "Un disco de luz como centro de todo."),
    a([32, 17], "Contraste simultáneo", "Rojos y verdes que se intensifican al estar juntos."),
    a([78, 45], "Giro", "Los arcos de color producen sensación de rotación."),
  ],
  futurismo: [
    a([45, 47], "Cuerpo y máquina", "El ciclista y la bicicleta se funden en una sola fuerza."),
    a([74, 20], "Planos en choque", "El espacio se rompe al paso de la figura."),
    a([12, 24], "Líneas de fuerza", "Trazos que prolongan la dirección del movimiento."),
  ],
  vorticismo: [
    a([36, 42], "Nariz en cuña", "El rostro se reduce a volúmenes geométricos."),
    a([52, 29], "Ojos en hendidura", "Dos cortes horizontales bastan."),
    a([66, 70], "Talla directa", "Esculpido en el mármol sin modelo previo."),
  ],
  abstraccion: [
    a([41, 54], "Núcleo", "Un óvalo del que parece salir todo el movimiento."),
    a([82, 22], "Líneas y color", "Valen por sí mismos, como las notas en la música."),
    a([12, 88], "Sin figura", "No hay un tema que reconocer: importa la sensación."),
  ],
  suprematismo: [
    a([50, 55], "El grado cero", "Una pintura que no representa nada."),
    a([54, 27], "Craquelado", "Con el tiempo, el negro se ha agrietado y deja ver capas anteriores."),
    a([8, 45], "Margen blanco", "El cuadrado flota en un espacio sin límites."),
  ],
  constructivismo: [
    a([32, 42], "Cuña roja", "El Ejército Rojo, convertido en triángulo."),
    a([68, 60], "Círculo blanco", "Las fuerzas blancas, a punto de romperse."),
    a([13, 16], "Tipografía", "Las palabras siguen la acción: \"Con la cuña roja…\"."),
  ],
  de_stijl: [
    a([60, 35], "Rojo", "Un solo color pesa más que todo el resto."),
    a([24, 55], "Líneas negras", "Solo horizontales y verticales, de distinto grosor."),
    a([50, 85], "Blanco", "El vacío también equilibra la composición."),
  ],
  bauhaus: [
    a([53, 30], "Ojos", "Dos círculos desiguales dan vida al rostro."),
    a([69, 27], "Ceja", "Un triángulo y un arco crean la expresión."),
    a([50, 47], "Geometría", "Una cara hecha con las formas básicas."),
  ],
  op_art: [
    a([55, 50], "Rombos que se abren", "Los cuadrados giran y parecen salir del muro."),
    a([82, 60], "Ritmo", "Las franjas blancas se estrechan y se ensanchan: el ojo no encuentra reposo."),
    a([48, 20], "Arte en la fachada", "Cerámica a escala de edificio, para quien pasa por la calle."),
  ],
  dadaismo: [
    a([46, 27], "Una cañería", "Un objeto encontrado, elevado a obra de arte."),
    a([35, 66], "Título: God", "Llamar \"Dios\" a un desagüe: la provocación es la obra."),
    a([57, 88], "Sin oficio", "No hay talla ni pintura: basta con elegir."),
  ],
  surrealismo: [
    a([66, 40], "Un hueco", "Un cilindro abierto y hueco que sugiere cabeza, pájaro o cuerpo a la vez."),
    a([52, 85], "Cerámica rota", "Rojo, amarillo y negro en trozos de azulejo, a la manera de Gaudí."),
    a([60, 14], "Amarillo que asoma", "Una punta que brota sin explicación, como en un sueño."),
  ],
  exp_abstracto: [
    a([30, 40], "Masa sin contorno", "Cuesta decir dónde empieza el cuerpo."),
    a([74, 40], "Un brazo", "El miembro se estira como una pincelada en el aire."),
    a([52, 62], "Huella de la mano", "El bronce conserva los dedos que apretaron la arcilla."),
  ],
  action_painting: [
    a([50, 50], "Sin centro", "Ninguna zona manda: la mirada recorre todo el lienzo."),
    a([24, 30], "Hilos de pintura", "Negro chorreado desde arriba, con el lienzo en el suelo."),
    a([76, 72], "Capas", "Blanco, rosa y azul grisáceo se cruzan hasta parecer niebla."),
  ],
  color_field: [
    a([50, 30], "Campo de color", "Bordes difusos que envuelven."),
    a([50, 52.5], "Límite", "Dos colores que respiran juntos."),
  ],
  informalismo: [
    a([53, 22], "Una silla", "Apenas dibujada en el aire: el signo de sentarse a contemplar."),
    a([22, 38], "La nube", "Kilómetros de alambre enredado, un garabato sobre el cielo."),
    a([83, 60], "Material de obra", "Metal industrial sin disimular, como en sus cuadros de materia."),
  ],
  pop_art: [
    a([80, 48], "Puntos de imprenta", "La trama barata del cómic, convertida en cerámica."),
    a([40, 33], "Un trazo por ojo", "Pinceladas dibujadas, congeladas en tres dimensiones."),
    a([66, 80], "Escala de anuncio", "Unos quince metros de altura junto al puerto, como un cartel publicitario."),
  ],
  nuevo_realismo: [
    a([60, 50], "Cuerpo enorme", "Una figura femenina redonda, alegre y sin pedir permiso."),
    a([18, 52], "Color plano", "Dianas y franjas brillantes, casi de juguete."),
    a([47, 84], "Sobre un pie", "Tanto volumen se apoya en muy poco: parece bailar."),
  ],
  minimalismo: [
    a([60, 55], "Acero desnudo", "Cuatro planchas apoyadas entre sí, sin pedestal ni adornos."),
    a([74, 46], "Óxido", "El tiempo y la lluvia ponen el color."),
    a([52, 20], "La ciudad", "La escultura compite con las torres y obliga a rodearla."),
  ],
  land_art: [
    a([68, 55], "Medio círculo de agua", "Un canal curvo entra en la tierra."),
    a([82, 63], "Medio círculo de arena", "El dique completa la figura dentro del lago."),
    a([30, 51], "Una cantera", "El paisaje dañado por la industria es el lienzo."),
  ],
  conceptual: [
    a([48, 82], "La piedra", "Una columna de basalto que no cambia."),
    a([68, 45], "El árbol", "Crece junto a ella: la obra sigue haciéndose cada año."),
    a([22, 72], "La idea", "Plantar 7000 robles, uno por piedra, para transformar la ciudad."),
  ],
  fluxus: [
    a([50, 30], "Ruedas al aire", "Una locomotora volcada, como una tortuga boca arriba."),
    a([20, 62], "Óxido", "La máquina, ya inútil, se deja envejecer a la vista."),
    a([72, 62], "Objeto real", "No representa nada: es la cosa misma, sacada de su sitio."),
  ],
  performance: [
    a([27, 22], "La artista", "Marina Abramović, inmóvil y en silencio durante horas."),
    a([82, 30], "El público", "Cualquiera podía sentarse frente a ella: sin esa persona no hay obra."),
    a([50, 45], "La mesa", "Casi nada entre las dos: solo tiempo y mirada."),
  ],
  arte_povera: [
    a([54, 46], "Losas", "Piedra sin pulir, colocada como un refugio."),
    a([66, 62], "El iglú", "La casa más elemental: un espacio para vivir con lo que hay."),
    a([20, 65], "El bosque", "La luz y el musgo también entran en la obra."),
  ],
  contemporaneo: [
    a([60, 30], "El cuerpo", "Una araña de unos nueve metros; bajo él lleva un saco con huevos de mármol."),
    a([84, 55], "Patas de aguja", "Protegen y amenazan a la vez."),
    a([18, 45], "El museo", "El titanio del Guggenheim convierte la plaza en parte de la obra."),
  ],
  neoexpresionismo: [
    a([48, 14], "Rostro", "Tosco y pintado a brochazos: la emoción antes que el parecido."),
    a([56, 48], "Otra cabeza", "Un segundo Beethoven, casi una máscara azul."),
    a([38, 32], "Cuerpo roto", "Un torso incompleto, lejos del monumento heroico."),
  ],
  street_art: [
    a([30, 35], "Cuerpos encajados", "Cientos de figuras rosas forman un único gigante."),
    a([84, 18], "Línea negra", "Rodillo y brocha: un dibujo simple que se lee desde lejos."),
    a([56, 85], "Firmas", "Otros pintan encima: en la calle nadie es dueño del muro."),
  ],
  digital: [
    a([50, 50], "Píxel", "La pantalla como lienzo."),
    a([50, 20], "Glitch", "El error como estética."),
  ],
  arte_ia: [
    a([56, 18], "Rostro borroso", "La red imita retratos antiguos, pero no sabe qué es una cara."),
    a([82, 60], "Bordes sin acabar", "La imagen se deshace donde el modelo no tiene respuesta."),
    a([74, 90], "La firma", "En lugar de un nombre, parte de la fórmula del algoritmo."),
  ],
};
