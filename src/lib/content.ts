export type Lang = "en" | "es";
type Text = Record<Lang, string>;
type File = { src: string; width: number; height: number };
export type Image = File & { alt: Text; mini: string; phone?: File };
export type Clip = { name: string; alt: Text; caption: Text };
export type Moves = "cilindro" | "diagonal" | "sube" | "esquinas";

const file = (name: string, width: number, height: number): File => ({ src: `/img/${name}.webp`, width, height });

const image = (name: string, width: number, height: number, en: string, es: string, phone?: File): Image => ({
  ...file(name, width, height),
  mini: `/img/${name}-mini.webp`,
  alt: { en, es },
  phone,
});

export const site = "https://dibogomez.com";
export const paths: Record<Lang, string> = { en: "/", es: "/es/" };
export const locales: Record<Lang, string> = { en: "en_US", es: "es_ES" };
export const name = "Javier Dibo Gómez";
export const email = "contact@dibogomez.com";
export const githubHref = "https://github.com/jfdg01";
export const linkedinHref = "https://www.linkedin.com/in/jfdg01/";
export const cvHref: Record<Lang, string> = {
  en: "/cv/javier-dibo-gomez-en.pdf",
  es: "/cv/javier-dibo-gomez-es.pdf",
};

export const meta = {
  title: { en: `${name}, software & AI engineer`, es: `${name}, ingeniero de software e IA` },
  description: {
    en: "Software & AI engineer. My thesis runs a vision-language model on a 15 W board, with no cloud, to steer a drone.",
    es: "Ingeniero de software e IA. Mi TFM ejecuta un modelo de visión y lenguaje en una placa de 15 W, sin nube, para guiar un dron.",
  },
  ogAlt: {
    en: `A motorboat tracked by a green box, seen from a drone, with the name ${name}`,
    es: `Una lancha seguida por una caja verde, vista desde un dron, con el nombre de ${name}`,
  },
} satisfies Record<string, Text>;

export const knowsAbout: Record<Lang, string[]> = {
  en: ["Vision-language models", "AI on embedded devices", "Software development"],
  es: ["Modelos de visión y lenguaje", "IA en dispositivos embebidos", "Desarrollo de software"],
};

export const ui = {
  nav: { en: "Main", es: "Principal" },
  contact: { en: "Contact", es: "Contacto" },
  langName: { en: "English", es: "Español" },
  enlarge: { en: "Enlarge the picture", es: "Ampliar la foto" },
  enlarged: { en: "Enlarged picture", es: "Foto ampliada" },
  picture: { en: "Picture", es: "Foto" },
  video: { en: "Video", es: "Vídeo" },
  previous: { en: "Previous picture", es: "Foto anterior" },
  next: { en: "Next picture", es: "Foto siguiente" },
  close: { en: "Close", es: "Cerrar" },
} satisfies Record<string, Text>;

export const movement: Record<Lang, Record<"busca" | "objeto" | "voz" | "destino" | "para" | "mueve", string>> = {
  en: { busca: "searching…", objeto: "the drone", voz: "your voice", destino: "here", para: "Stop the carousel", mueve: "Move the carousel" },
  es: { busca: "buscando…", objeto: "el dron", voz: "tu voz", destino: "aquí", para: "Parar el carrusel", mueve: "Mover el carrusel" },
};

export const intro = {
  job: { en: "Software & AI engineer", es: "Ingeniero de software e IA" },
  tagline: {
    en: "My thesis runs a vision-language model on a 15 W board, with no cloud, to steer a drone.",
    es: "Mi TFM ejecuta un modelo de visión y lenguaje en una placa de 15 W, sin nube, para guiar un dron.",
  },
  video: {
    en: "A motorboat turns in front of some buildings, seen from a drone, with a green box that follows it",
    es: "Una lancha gira frente a unos edificios, vista desde un dron, con una caja verde que la sigue",
  },
  facts: {
    en: "100% remote from Spain, available from summer 2027. Native Spanish, English C1 (Cambridge) and French B2.",
    es: "100 % remoto desde España, disponible desde el verano de 2027. Español nativo, inglés C1 (Cambridge) y francés B2.",
  },
  cv: { en: "CV (PDF)", es: "CV en PDF" },
  place: { en: "Jaén, Spain", es: "Jaén, España" },
} satisfies Record<string, Text>;

export const drone = {
  title: { en: "A drone you fly by talking to it", es: "Un dron que pilotas hablándole" },
  located: { en: "drone talking", es: "dron hablándole" },
  body: {
    en: "Say “follow the white car” or “switch to the motorbike”: it finds the target and moves the drone to keep it in sight. For now, the flight is in simulation.",
    es: "Dile «sigue al coche blanco» o «cambia a la moto»: encuentra el objetivo y mueve el dron para no perderlo. El vuelo, de momento, es en simulación.",
  },
  code: { en: "Drone code", es: "Código del dron" },
  note: {
    en: "The videos are real, from public datasets, and the box is the one the system gave. In the ones with a green box, the model runs on the board, and the tracking in between, on my PC.",
    es: "Los vídeos son reales, de datasets públicos, y la caja es la que dio el sistema. En los de caja verde, el modelo corre en la placa, y el seguimiento entre medias, en mi PC.",
  },
} satisfies Record<string, Text>;

export const droneHref = "https://github.com/jfdg01/jetson";

export const clips: Clip[] = [
  {
    name: "estela",
    alt: {
      en: "A motorboat with a green box tows a person on a wakeboard",
      es: "Una lancha con una caja verde arrastra a una persona en wakeboard",
    },
    caption: {
      en: "“The white boat”, from closer. The person behind it does not confuse it.",
      es: "«La lancha blanca», más de cerca. La persona que va detrás no la confunde.",
    },
  },
  {
    name: "deportivo",
    alt: {
      en: "A red sports car with a green box on a track, seen from a drone",
      es: "Un deportivo rojo con una caja verde en una pista, visto desde un dron",
    },
    caption: {
      en: "“The red car”, while it laps an empty track.",
      es: "«El coche rojo», mientras da vueltas a una pista vacía.",
    },
  },
  {
    name: "cruce",
    alt: {
      en: "A junction full of cars and bikes, with a blue box on a light blue car",
      es: "Un cruce lleno de coches y bicis, con una caja azul en un coche azul claro",
    },
    caption: {
      en: "“The light blue car between the white one and the black one”. It finds it at a busy junction, with an earlier version of the system.",
      es: "«El coche azul claro entre el blanco y el negro». Lo encuentra en un cruce lleno, con una versión anterior del sistema.",
    },
  },
];

export const figures: { value: Text; label: Text }[] = [
  {
    value: { en: "62.6%", es: "62,6 %" },
    label: {
      en: "accuracy when locating by language on the board, with no measurable loss against the GPU",
      es: "de acierto al localizar por lenguaje en la placa, sin pérdida medible frente a la GPU",
    },
  },
  {
    value: { en: "85.2%", es: "85,2 %" },
    label: {
      en: "when it looks for the target again near where it was",
      es: "al volver a buscar el objetivo cerca de donde estaba",
    },
  },
  {
    value: { en: "15 W", es: "15 W" },
    label: { en: "for the whole system, with no cloud", es: "para todo el sistema, sin nube" },
  },
];

export const solanum = {
  title: { en: "Solanum: study to remember it a year from now", es: "Solanum: estudia para acordarte dentro de un año" },
  body: {
    en: "An agent turns the class slides into questions, and the app picks the ones you need to review today. It is already in use.",
    es: "Un agente convierte las diapositivas de clase en preguntas, y la app elige las que te toca repasar hoy. Ya está en uso.",
  },
  code: { en: "Solanum code", es: "Código de Solanum" },
  note: {
    en: "Each option says why it is right or wrong. The subject is made up, and the app is in Spanish.",
    es: "Cada opción dice por qué es buena o mala. La materia es inventada.",
  },
} satisfies Record<string, Text>;

export const solanumHref = "https://github.com/jfdg01/examenes";

export const solanumImages: Image[] = [
  image("solanum-solucion", 2000, 1250, "A question about the Moon with the wrong and the right answer explained, next to the slide it came from", "Una pregunta sobre la Luna con la respuesta mala y la buena explicadas, junto a la diapositiva de la que sale", file("solanum-solucion-movil", 1170, 1920)),
  image("solanum-inicio", 2000, 1250, "The start page of a subject: what you know and your odds of passing", "La portada de una materia: lo que sabes y tu probabilidad de aprobar", file("solanum-inicio-movil", 1170, 1920)),
  image("solanum-trio", 2000, 1250, "Solanum on a phone: the start page, a question and its solution", "Solanum en el móvil: la portada, una pregunta y su solución", file("solanum-pregunta-movil", 1170, 1920)),
];

export const workTitle: Text = { en: "More projects", es: "Más proyectos" };
export const codeOf: Text = { en: "code", es: "Código de" };

export type Panel = {
  id: string;
  look: string;
  name: string;
  desc: Text;
  repo?: string;
  moves?: Moves;
  images: Image[];
  credit?: { before: Text; links?: { text: string; href: string }[]; after?: Text };
};

export const panelsBefore: Panel[] = [
  {
    id: "atelier",
    look: "ancho atelier",
    name: "Atelier",
    desc: {
      en: "From prompt to layered artwork, running locally on my RTX 3090.",
      es: "Del prompt a la ilustración por capas, en local en mi RTX 3090.",
    },
    moves: "sube",
    images: [
      image("atelier-app", 2000, 1250, "The page of an illustration in Atelier, with its actions and its recipe", "La ficha de una ilustración en Atelier, con sus acciones y su receta", file("atelier-app-movil", 1170, 1920)),
      image("atelier-obra", 2000, 1250, "The illustration: a woman with curly hair and an emerald headdress comes out of the water at sunset, whole and up close", "La ilustración: una mujer con el pelo rizado y un tocado de esmeraldas sale del agua al atardecer, entera y de cerca", file("atelier-obra-movil", 928, 1232)),
    ],
    credit: {
      before: {
        en: "Sample illustration: Simbi, made with Midjourney, public domain.",
        es: "Ilustración de muestra: Simbi, hecha con Midjourney, dominio público.",
      },
    },
  },
  {
    id: "rebusca",
    look: "verde",
    name: "Rebusca",
    repo: "https://github.com/jfdg01/rebusca",
    desc: {
      en: "An agent sifts the listings on Wallapop, a second-hand marketplace, and keeps the best bargains.",
      es: "Un agente criba los anuncios de Wallapop y se queda con los mejores chollos.",
    },
    images: [
      image("rebusca-lista", 1170, 1920, "A search for bicycles in Rebusca, with its filters", "Una búsqueda de bicicletas en Rebusca, con sus filtros"),
      image("rebusca-anuncio", 1170, 1920, "The listing of a red and blue children's bicycle for €52.50", "El anuncio de una bicicleta infantil roja y azul a 52,5 €"),
    ],
    credit: {
      before: { en: "Photo: ", es: "Foto: " },
      links: [
        { text: "Monroe", href: "https://commons.wikimedia.org/wiki/File:Kinderfahrrad.jpg" },
        { text: "CC BY 4.0", href: "https://creativecommons.org/licenses/by/4.0/" },
      ],
      after: { en: ", cropped", es: ", recortada" },
    },
  },
  {
    id: "fitbit",
    look: "rojo",
    name: "Fitbit Air Alerts",
    repo: "https://github.com/jfdg01/fitbit-air-heart-rate-alerts",
    desc: {
      en: "Reads your resting heart rate from Health Connect, works out your zones with the Karvonen formula and warns you when you leave them.",
      es: "Lee tu pulso en reposo de Health Connect, calcula tus zonas con la fórmula de Karvonen y te avisa si te sales.",
    },
    images: [
      image("fitbit-zonas", 700, 1149, "Zones Z1 to Z5, worked out from the age and the resting heart rate", "Las zonas Z1 a Z5, calculadas con la edad y el pulso en reposo"),
      image("fitbit-pulso", 700, 1149, "The live heart rate: 128 beats per minute, in the zone", "El pulso en directo: 128 pulsaciones por minuto, en zona"),
    ],
  },
  {
    id: "gym",
    look: "menta",
    name: "Gym App",
    desc: {
      en: "Works out the weight of the next set by itself, and knows the plates of each machine.",
      es: "Calcula sola el peso de la siguiente serie, y conoce las placas de cada máquina.",
    },
    images: [
      image("gym-placas", 1080, 1773, "Editing a plate machine: minimum, increment, maximum and a drawing of the weight stack", "La edición de una máquina de placas: mínimo, incremento, máximo y la pila de pesos dibujada"),
      image("gym-calendario", 1080, 1773, "The calendar for December, with the sessions done", "El calendario de diciembre, con las sesiones hechas"),
      image("gym-serie", 1080, 1773, "Assisted pull-ups: two sets with the weight and the repetitions already filled in", "Dominadas asistidas: dos series con el peso y las repeticiones ya puestos"),
    ],
  },
  {
    id: "cardenas-pacheco",
    look: "ancho arena",
    name: "Cárdenas Pacheco",
    desc: {
      en: "Commission: an artist shows their work to buyers in two languages.",
      es: "Encargo: una artista enseña su obra a sus compradores en dos idiomas.",
    },
    moves: "esquinas",
    images: [
      image("cardenas-todas", 2000, 1250, "The whole portrait gallery: fifteen works", "La galería completa de retratos: quince obras", file("cardenas-todas-movil", 780, 1280)),
      image("cardenas-paseo", 2000, 1250, "The entrance to the portrait room", "La entrada a la sala de retratos", file("cardenas-paseo-movil", 780, 1280)),
      image("cardenas-dama", 2000, 1250, "The page of the painting Dama, a woman seen from behind", "La ficha del cuadro Dama, una mujer de espaldas", file("cardenas-dama-movil", 780, 1280)),
    ],
  },
  {
    id: "turnon",
    look: "lila",
    name: "turnon",
    desc: {
      en: "I turn on my PC from my phone, over a private network.",
      es: "Enciendo mi PC desde el móvil, por una red privada.",
    },
    images: [
      image("turnon-ubuntu", 700, 926, "The remote with the PC in Ubuntu", "El mando con el PC en Ubuntu"),
      image("turnon-windows", 700, 926, "The remote with the PC in Windows", "El mando con el PC en Windows"),
    ],
  },
  {
    id: "bombilla",
    look: "tostado",
    name: "Bombilla",
    desc: {
      en: "A smart bulb that works without the cloud.",
      es: "Una bombilla inteligente que funciona sin la nube.",
    },
    images: [
      image("bombilla-color", 700, 766, "The remote for the bulb, in orange", "El mando de la bombilla en color naranja"),
      image("bombilla-blanca", 700, 766, "The remote for the bulb, in white light", "El mando de la bombilla en luz blanca"),
    ],
  },
];

export const savage = {
  cut: { en: "−42%", es: "−42 %" },
  cutLabel: { en: "waiting on every fast travel", es: "de espera en cada viaje rápido" },
  before: { en: "Before", es: "Antes" },
  now: { en: "Now", es: "Ahora" },
  body: {
    en: "Breath of the Wild, native on PC. It is my fork of ",
    es: "Breath of the Wild, nativo en PC. Es mi fork de ",
  },
  bodyAfter: {
    en: ", an external project: I cut the loading times and make it run on old graphics cards.",
    es: ", un proyecto externo: recorto las cargas y lo hago correr en gráficas viejas.",
  },
  code: { en: "Code of my fork", es: "Código de mi fork" },
  card: { en: "GTX 660, from 2012", es: "GTX 660, de 2012" },
  cardLabel: {
    en: "2560×1440 at 60 fps, with one generated frame for each real frame.",
    es: "2560×1440 a 60 fps, con un frame generado por cada frame real.",
  },
  credit: { en: "Artwork: © Nintendo", es: "Ilustración: © Nintendo" },
} satisfies Record<string, Text>;

export const savageBars: { title: Text; before: number; now: number }[] = [
  { title: { en: "Fast travel", es: "Viaje rápido" }, before: 4.5, now: 2.6 },
  { title: { en: "Loading a saved game", es: "Cargar la partida" }, before: 3.8, now: 2.3 },
];

export const savageImage = image("zelda", 1920, 1080, "Cover art of The Legend of Zelda: Breath of the Wild: Link looks over Hyrule from the top of a rock", "Carátula de The Legend of Zelda: Breath of the Wild: Link mira Hyrule desde lo alto de una roca");

export const panelsAfter: Panel[] = [
  {
    id: "lumina",
    look: "negro",
    name: "Lumina",
    repo: "https://github.com/jfdg01/lumina-mobile",
    desc: {
      en: "A light table for artists: you cast the drawing on the canvas with a projector, and move it and scale it from the tablet.",
      es: "Una mesa de luz para artistas: proyectas el dibujo sobre el lienzo con un proyector, y lo mueves y lo escalas desde la tableta.",
    },
    images: [
      image("lumina-edicion", 2000, 1251, "Edit mode: the drawing of a flower with the grid and the controls", "Modo edición: el dibujo de una flor con la cuadrícula y los controles"),
      image("lumina-vista", 2000, 1251, "View mode: only the flower, ready to project", "Modo visualización: solo la flor, lista para proyectar"),
    ],
  },
  {
    id: "md-to-pdf",
    look: "cielo",
    name: "md-to-pdf",
    repo: "https://github.com/jfdg01/md-to-pdf",
    desc: {
      en: "Markdown goes in, and a report comes out with a cover, contents and running headers.",
      es: "Entra Markdown y sale un informe con portada, índice y cabeceras.",
    },
    images: [
      image("md-texto", 2000, 1250, "The Markdown of a guide, with a title, a paragraph and a table", "El Markdown de una guía, con un título, un párrafo y una tabla"),
      image("md-pagina", 1519, 950, "The same section in the PDF, typeset and with the table numbered", "La misma sección en el PDF, maquetada y con la tabla numerada"),
    ],
  },
  {
    id: "voodoo",
    look: "ancho salvia",
    name: "Voodoo",
    desc: {
      en: "Commission in development: the stock and the sales of a shop in a single point of sale.",
      es: "Encargo en desarrollo: el stock y las ventas de una tienda en un solo TPV.",
    },
    images: [
      image("voodoo", 1280, 666, "The point of sale: the ticket on the left and the products by colour on the right", "El TPV: el tique a la izquierda y los productos por colores a la derecha"),
    ],
  },
  {
    id: "academy",
    look: "indigo",
    name: "Academy Management",
    repo: "https://github.com/jfdg01/academy-management-app",
    desc: {
      en: "The enrolments, grades and payments of an academy in one app.",
      es: "Matrículas, notas y pagos de una academia en una app.",
    },
    images: [
      image("academy-inicio", 1280, 1018, "The administrator's panel, with classes, students and teachers", "El panel del administrador, con clases, alumnos y profesores"),
      image("academy-clases", 1280, 1018, "The list of classes, with level, hours and price", "La lista de clases, con nivel, horas y precio"),
    ],
  },
  {
    id: "price-watch",
    look: "rosa",
    name: "Price Watch",
    desc: {
      en: "Checks a shop twice a day and writes to me only when there is a real deal.",
      es: "Mira una tienda dos veces al día y me escribe solo si hay una oferta de verdad.",
    },
    images: [
      image("price-watch", 1280, 1208, "The email with the deals, sorted from S to C", "El correo de ofertas, ordenadas de la S a la C"),
    ],
  },
  {
    id: "claude-setup",
    look: "ancho mostaza",
    name: "Claude Code setup",
    desc: {
      en: "The rules of my coding agent are code in Rust, not text.",
      es: "Las reglas de mi agente de programación son código en Rust, no texto.",
    },
    images: [
      image("claude-setup", 1280, 628, "The three paths of a change: Ship, Show and Ask", "Los tres caminos de un cambio: Ship, Show y Ask"),
    ],
  },
];
