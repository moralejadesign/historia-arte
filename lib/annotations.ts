// "Qué mirar": puntos sobre la composición (coordenadas en el lienzo de 300×200) con lo que hay que observar.
// La posición puede ser fija [x, y] o un ancla que registra el generador cuando el elemento cae en un lugar aleatorio.
type Pos = [number, number] | string;
export type Annotation = { at: Pos; title: string; note: string };

const a = (at: Pos, title: string, note: string): Annotation => ({ at, title, note });

export const ANNOTATIONS: Record<string, Annotation[]> = {
  prehistorico: [
    a([105, 80], "Bisonte", "La caza es el motivo central del arte paleolítico."),
    a([245, 45], "Signos", "Puntos y marcas cuyo sentido aún se discute."),
    a([40, 175], "Roca", "La pared de la cueva es el soporte y su relieve da volumen."),
  ],
  rupestre: [
    a("h0", "Mano en negativo", "Se soplaba pigmento alrededor de la mano apoyada en la roca."),
    a("h1", "Pigmentos minerales", "Ocre rojo, carbón y caolín: los colores de la tierra."),
  ],
  megalitico: [
    a([52, 72], "Dintel", "Una piedra horizontal sobre dos verticales: el trilito."),
    a([150, 120], "Orientación solar", "Alineados con solsticios y equinoccios."),
  ],
  mesopotamico: [
    a([150, 110], "Zigurat", "Templo escalonado de adobe que acerca a los dioses."),
    a([150, 182], "Ladrillo vidriado", "Azul lapislázuli con rosetas, como la Puerta de Ishtar."),
  ],
  egipcio: [
    a([232, 115], "Pirámide", "Arquitectura funeraria pensada para la eternidad."),
    a([38, 70], "Jeroglíficos", "Escritura en columnas y registros ordenados."),
    a([210, 183], "Ojo de Horus", "Símbolo de protección y salud."),
  ],
  griego: [
    a([122, 104], "Figuras negras", "Silueta negra sobre el naranja de la arcilla."),
    a([150, 13], "Greca", "El meandro, motivo geométrico griego por excelencia."),
  ],
  geometrico: [
    a([150, 23], "Meandro", "Líneas quebradas continuas, sin principio ni fin."),
    a([150, 100], "Franjas", "La vasija se decora en bandas horizontales."),
  ],
  arcaico: [
    a([150, 54], "Sonrisa arcaica", "Una sonrisa fija que da vida al rostro."),
    a([150, 100], "Frontalidad", "Simetría rígida heredada de Egipto."),
    a([138, 160], "Pierna adelantada", "El primer paso hacia el movimiento."),
  ],
  clasico: [
    a([150, 110], "Relieve", "Jinetes en procesión, como en el friso del Partenón."),
    a([150, 10], "Policromía", "Los relieves griegos estaban pintados, no eran blancos."),
  ],
  helenistico: [
    a([84, 66], "Alas desplegadas", "Movimiento y dramatismo frente a la calma clásica."),
    a([150, 128], "Paños mojados", "La tela se pega al cuerpo y lo revela."),
    a([150, 180], "Proa", "Escenografía teatral, como la Victoria de Samotracia."),
  ],
  romano: [
    a([150, 160], "Arco de medio punto", "La base de acueductos, puentes y anfiteatros."),
    a([150, 80], "Arquería superpuesta", "Ingeniería al servicio del Estado."),
  ],
  bizantino: [
    a([40, 40], "Teselas doradas", "El oro crea un espacio sin tiempo ni lugar."),
    a([111, 80], "Nimbo", "Figura frontal, plana y sagrada."),
  ],
  paleocristiano: [
    a([150, 88], "Crismón", "Monograma de Cristo formado por X y P."),
    a([116, 160], "Pez", "Símbolo cristiano usado en secreto."),
    a([209, 152], "Paloma", "El alma y la paz."),
  ],
  islamico: [
    a([150, 100], "Estrella de ocho puntas", "Geometría que se repite hasta el infinito."),
    a([175, 100], "Teselado", "Sin figura humana en lo religioso: solo patrón."),
  ],
  mudejar: [
    a([150, 96], "Sebka", "Red de rombos de ladrillo de origen islámico."),
    a([130, 24], "Cerámica vidriada", "Discos verdes y blancos incrustados en el muro."),
  ],
  romanico: [
    a([150, 66], "Pantocrátor", "Cristo en majestad dentro de una mandorla."),
    a([150, 172], "Arco de medio punto", "Muros gruesos y poca luz."),
  ],
  gotico: [
    a([150, 90], "Rosetón", "La vidriera circular tiñe la luz de color."),
    a([33, 120], "Arco apuntado", "Permite muros más altos y ventanales enormes."),
  ],
  gotico_int: [
    a([150, 80], "Azul ultramar", "Pigmento de lapislázuli, más caro que el oro."),
    a([150, 12], "Orla", "Margen dorado con hojas y bayas."),
    a([201, 90], "Castillo", "La vida cortesana, en detalle de miniatura."),
  ],
  precolombino: [
    a([150, 90], "Figura frontal", "Orfebrería en oro y tumbaga."),
    a([38, 112], "Espiral", "Motivo cósmico recurrente."),
  ],
  renacimiento: [
    a([150, 104], "Círculo y cuadrado", "El cuerpo humano como medida del mundo."),
    a([150, 189], "Escala", "Proporción medida con precisión."),
    a([150, 16], "Notas", "Ciencia y arte comparten la misma hoja."),
  ],
  quattrocento: [
    a([150, 92], "Punto de fuga", "Todas las líneas convergen en un solo punto."),
    a([150, 172], "Retícula", "El suelo en perspectiva mide la profundidad."),
  ],
  alto_renacimiento: [
    a([150, 122], "Composición piramidal", "Equilibrio y estabilidad."),
    a([150, 66], "Sfumato", "Contornos difuminados, sin línea dura."),
  ],
  ren_nordico: [
    a([231, 70], "Luz de ventana", "Veladuras de óleo que dan una luz minuciosa."),
    a([238, 158], "Detalle", "Objetos cotidianos con simbolismo oculto."),
  ],
  manierismo: [
    a([150, 100], "Figura serpentinata", "Cuerpo alargado y retorcido."),
    a([206, 130], "Color ácido", "Tonos irreales que inquietan."),
  ],
  barroco: [
    a([70, 150], "Diagonal", "La composición se mueve en diagonal."),
    a([190, 58], "Rompimiento de gloria", "El cielo se abre lleno de luz."),
  ],
  caravaggismo: [
    a([90, 40], "Foco de luz", "Luz dirigida desde fuera del cuadro."),
    a([138, 82], "Tenebrismo", "Las figuras emergen de la oscuridad."),
  ],
  siglo_oro_nl: [
    a([50, 70], "Luz de ventana", "Luz natural lateral sobre la escena."),
    a([80, 172], "Suelo ajedrezado", "Un interior burgués y cotidiano."),
  ],
  siglo_oro_es: [
    a([150, 50], "Fondo negro", "Objetos humildes en silencio."),
    a([85, 74], "Membrillo colgado", "Geometría y devoción en lo cotidiano."),
  ],
  rococo: [
    a([161, 88], "Columpio", "Escena galante y despreocupada."),
    a([20, 20], "Rocalla", "Curvas y conchas decorativas."),
  ],
  neoclasicismo: [
    a([150, 40], "Frontón", "Vuelta a la Antigüedad clásica."),
    a([150, 106], "Columnas", "Orden, simetría y razón."),
  ],
  romanticismo: [
    a([100, 50], "Cielo tormentoso", "Lo sublime: la naturaleza sobrecoge."),
    a([152, 112], "Caminante", "El ser humano frente a la inmensidad."),
  ],
  prerrafaelitas: [
    a([160, 146], "Figura en el agua", "Tema literario, pintado con detalle de joyero."),
    a([150, 30], "Verde brillante", "Vegetación pintada del natural."),
  ],
  realismo: [
    a([140, 150], "Campesinos", "El trabajo, sin idealizar."),
    a([150, 108], "Horizonte bajo", "Un paisaje cotidiano y plano."),
  ],
  barbizon: [
    a([70, 90], "Árboles", "Pintados al aire libre, del natural."),
    a([220, 180], "Agua", "Luz real del bosque."),
  ],
  muralismo: [
    a([150, 150], "Pueblo", "Figuras monumentales para todos."),
    a([50, 80], "Arte público", "Muros de edificios públicos como soporte."),
  ],
  impresionismo: [
    a([200, 92], "Sol", "Color puro, sin mezclar en la paleta."),
    a([200, 140], "Reflejo", "Pinceladas sueltas que vibran sobre el agua."),
    a([90, 148], "Instante", "Una escena captada al aire libre."),
  ],
  neoimpresionismo: [
    a([60, 40], "Puntos de color", "Los colores se mezclan en el ojo, no en la paleta."),
    a([206, 150], "Silueta", "Formas sólidas y quietas."),
  ],
  postimpresionismo: [
    a([196, 58], "Remolino", "Pincelada expresiva cargada de emoción."),
    a([55, 120], "Ciprés", "Una forma que sube como una llama."),
  ],
  simbolismo: [
    a([150, 56], "Oro", "Atmósfera sagrada y misteriosa."),
    a([150, 84], "Figura enigmática", "Sueño, mito y misterio."),
  ],
  art_nouveau: [
    a([150, 172], "Línea en látigo", "Curvas inspiradas en tallos y raíces."),
    a([53, 52], "Motivo vegetal", "La naturaleza como ornamento."),
  ],
  nabis: [
    a([60, 40], "Patrón decorativo", "Superficies tratadas como papel pintado."),
    a([148, 140], "Color plano", "Sin volumen ni sombras."),
  ],
  fauvismo: [
    a([60, 60], "Color arbitrario", "El color ya no imita la realidad."),
    a([108, 98], "Forma simplificada", "Manchas planas y contundentes."),
  ],
  expresionismo: [
    a([150, 80], "Rostro distorsionado", "La angustia deforma la figura."),
    a([60, 150], "Contorno negro", "Línea dura y violenta."),
  ],
  die_brucke: [
    a([150, 172], "Marcas de gubia", "Xilografía: la imagen se talla en madera."),
    a([150, 100], "Formas angulosas", "Figuras tensas y quebradas."),
    a([250, 40], "Segunda tinta", "Un color extra impreso aparte."),
  ],
  blaue_reiter: [
    a([150, 128], "Caballo azul", "El azul como color espiritual."),
    a([50, 76], "Color plano", "Planos de color hacia la abstracción."),
  ],
  nueva_objetividad: [
    a([150, 86], "Retrato frío", "Contornos duros y mirada crítica."),
    a([150, 172], "Sobriedad", "Colores apagados de la República de Weimar."),
  ],
  cubismo: [
    a([118, 110], "Guitarra", "El objeto visto desde varios ángulos a la vez."),
    a([224, 65], "Letras", "Fragmentos de periódico en el cuadro."),
  ],
  cubismo_analitico: [
    a([150, 100], "Facetas", "El objeto se descompone en planos."),
    a([60, 160], "Paleta reducida", "Ocres y grises para no distraer de la forma."),
  ],
  cubismo_sintetico: [
    a([150, 100], "Papel pegado", "Nace el collage."),
    a([80, 140], "Letras", "Tipografía como elemento plástico."),
  ],
  orfismo: [
    a([110, 100], "Contraste simultáneo", "Complementarios que vibran juntos."),
    a([240, 60], "Ritmo", "Círculos que giran como música."),
  ],
  futurismo: [
    a([120, 112], "Simultaneidad", "El movimiento descompuesto en fases."),
    a([220, 60], "Velocidad", "Diagonales que empujan hacia adelante."),
  ],
  vorticismo: [a("v", "Vórtice", "Energía mecánica que converge en un punto.")],
  abstraccion: [
    a("c0", "Forma pura", "No representa nada del mundo visible."),
    a("c1", "Color autónomo", "El color vale por sí mismo, como la música."),
  ],
  suprematismo: [
    a([150, 80], "Cuadrado negro", "El grado cero de la pintura."),
    a([40, 40], "Fondo blanco", "Un espacio infinito y sin peso."),
  ],
  constructivismo: [
    a([190, 70], "Círculo rojo", "Geometría con mensaje político."),
    a([150, 127], "Diagonal", "Dinamismo revolucionario."),
    a([80, 172], "Tipografía", "Arte útil: carteles y propaganda."),
  ],
  de_stijl: [a("g", "Retícula ortogonal", "Solo horizontales, verticales y colores primarios.")],
  bauhaus: [
    a([75, 75], "Cuadrado azul", "Formas básicas, colores básicos."),
    a([190, 76], "Círculo rojo", "La forma sigue a la función."),
    a([210, 160], "Triángulo amarillo", "Una gramática para el diseño."),
  ],
  op_art: [a("c", "Ilusión óptica", "Líneas estáticas que el ojo percibe en movimiento.")],
  dadaismo: [
    a([150, 100], "Azar", "Palabras y recortes sin lógica."),
    a([60, 40], "Antiarte", "Burla de las reglas del arte."),
  ],
  surrealismo: [
    a([150, 188], "Sombra larga", "La luz irreal de un sueño."),
    a([210, 130], "Forma blanda", "Objetos imposibles."),
    a([128, 126], "Horizonte infinito", "Un paisaje del inconsciente."),
  ],
  exp_abstracto: [
    a([150, 100], "Gesto", "La pincelada como huella del cuerpo."),
    a([40, 170], "Gran formato", "El cuadro envuelve al espectador."),
  ],
  action_painting: [
    a([150, 100], "Dripping", "Pintura chorreada sobre un lienzo en el suelo."),
    a([60, 160], "Salpicaduras", "El azar controlado del gesto."),
  ],
  color_field: [
    a([150, 60], "Campo de color", "Bordes difusos que envuelven."),
    a([150, 105], "Límite", "Dos colores que respiran juntos."),
  ],
  informalismo: [
    a([150, 100], "Signo", "Una marca sobre la materia."),
    a([50, 50], "Materia", "Textura espesa y oscura."),
  ],
  pop_art: [
    a([150, 105], "Onomatopeya", "El lenguaje del cómic llega al museo."),
    a([30, 30], "Puntos Ben-Day", "La trama de la impresión barata."),
  ],
  nuevo_realismo: [
    a([150, 90], "Antropometría", "El cuerpo como pincel."),
    a([262, 167], "Azul Klein", "Un pigmento patentado por el artista."),
  ],
  minimalismo: [
    a([150, 100], "Repetición", "Unidades idénticas en serie."),
    a([150, 168], "Espacio", "El vacío también forma parte de la obra."),
  ],
  land_art: [a([150, 100], "Espiral", "La obra se construye en el paisaje.")],
  conceptual: [
    a([80, 80], "Definición", "La idea es la obra."),
    a([242, 78], "Objeto", "La representación frente a la cosa."),
  ],
  fluxus: [a([45, 38], "Partitura de evento", "Instrucciones para una acción cotidiana.")],
  performance: [
    a([150, 140], "Cuerpo", "El artista, en vivo ante el público."),
    a([150, 60], "Foco", "El tiempo real es el material."),
  ],
  arte_povera: [
    a([200, 150], "Trapos", "Materiales pobres contra el consumo."),
    a([200, 30], "Neón", "Lo industrial junto a lo natural."),
    a([70, 165], "Piedras", "La naturaleza en bruto."),
  ],
  contemporaneo: [
    a([125, 110], "Columna", "Cita del pasado, sin jerarquías."),
    a([40, 40], "Mezcla", "Estilos y medios conviven."),
  ],
  neoexpresionismo: [
    a([150, 40], "Corona", "Iconografía cruda y directa."),
    a([150, 110], "Rostro", "Vuelta a la figura con gesto violento."),
  ],
  street_art: [
    a([40, 30], "Muro", "La ciudad como soporte."),
    a([150, 100], "Spray", "Trazo rápido y público."),
  ],
  digital: [
    a([150, 100], "Píxel", "La pantalla como lienzo."),
    a([150, 40], "Glitch", "El error como estética."),
  ],
  arte_ia: [
    a([150, 100], "Espacio latente", "Imágenes generadas por modelos."),
    a([288, 12], "Retícula", "Datos y estructura bajo la imagen."),
  ],
};
