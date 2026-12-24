import type { icons } from "./icons.ts";

export type Lang = "en" | "es";
export type Tag = keyof typeof icons;
type Text = Record<Lang, string>;
export type Image = { src: string; alt: Text; width: number; height: number };

const image = (name: string, width: number, height: number, en: string, es: string): Image => ({
  src: `/projects/${name}.webp`,
  alt: { en, es },
  width,
  height,
});

export const site = "https://dibogomez.com";
export const paths: Record<Lang, string> = { en: "/", es: "/es/" };
export const locales: Record<Lang, string> = { en: "en_US", es: "es_ES" };

export const meta = {
  title: {
    en: "Javier Dibo Gómez — Software Engineer",
    es: "Javier Dibo Gómez — Ingeniero de software",
  },
  description: {
    en: "Software engineer. Edge-AI research. MSc Computer Engineering + MSc Cybersecurity, Universidad de Jaén.",
    es: "Ingeniero de software. Investigación en edge AI. Máster en Ingeniería Informática + Máster en Ciberseguridad, Universidad de Jaén.",
  },
  langName: { en: "English", es: "Español" },
  langPicker: { en: "Language", es: "Idioma" },
  enlarge: { en: "Enlarge the picture", es: "Ampliar la foto" },
  picture: { en: "Picture", es: "Foto" },
  previous: { en: "Previous picture", es: "Foto anterior" },
  next: { en: "Next picture", es: "Foto siguiente" },
  close: { en: "Close", es: "Cerrar" },
  onGithub: { en: "on GitHub", es: "en GitHub" },
} satisfies Record<string, Text>;

export const header = {
  tagline: {
    en: "Software engineer & edge-AI researcher",
    es: "Ingeniero de software e investigador en edge AI",
  },
  ledeBefore: {
    en: "Currently completing a double master's — Computer Engineering and Cybersecurity — at the ",
    es: "Termino un doble máster —Ingeniería Informática y Ciberseguridad— en la ",
  },
  ledeLink: { en: "Universidad de Jaén", es: "Universidad de Jaén" },
  ledeAfter: {
    en: ". I build systems end-to-end and prefer them simple and correct — and I deploy and run my own services on Linux servers.",
    es: ". Construyo sistemas de principio a fin y los prefiero simples y correctos, y despliego y gestiono mis propios servicios en servidores Linux.",
  },
} satisfies Record<string, Text>;

export const ledeHref = "https://www.ujaen.es";

export const thesis = {
  kicker: { en: "Master's thesis · featured", es: "Trabajo de fin de máster · destacado" },
  title: { en: "A drone you fly by talking to it", es: "Un dron que pilotas hablándole" },
  status: { en: "In progress", es: "En curso" },
  bodyBefore: { en: "Say ", es: "Dile " },
  bodyQuote: {
    en: '"follow the white car" or "switch to the motorbike"',
    es: "«sigue al coche blanco» o «cambia a la moto»",
  },
  bodyAfter: {
    en: ", and the system finds the target, locks on and steers the drone to keep it in frame. It all runs on a 15 W Jetson Orin Nano, with no cloud: a fine-tuned Qwen2-VL-2B, quantized to 1.65 GB, finds the target again about every two seconds, and a lightweight tracker holds it in between. I close the flight loop in simulation, and measure every stage on held-out data, failures included.",
    es: ", y el sistema encuentra el objetivo, lo fija y mueve el dron para tenerlo en el encuadre. Todo corre en una Jetson Orin Nano de 15 W, sin nube: un Qwen2-VL-2B con fine-tuning, cuantizado a 1,65 GB, vuelve a localizar el objetivo cada dos segundos, más o menos, y un tracker ligero lo mantiene entre medias. Cierro el bucle de vuelo en simulación, y mido cada fase con datos reservados, con sus fallos.",
  },
  caption: {
    en: "Green: the box the system holds. Red: the reference. Video from the UAV123 dataset.",
    es: "En verde, la caja que mantiene el sistema; en rojo, la referencia. Vídeo del dataset UAV123.",
  },
} satisfies Record<string, Text>;

export const thesisHref = "https://github.com/jfdg01/jetson";

export const thesisTags: Tag[] = ["Python", "PyTorch", "NVIDIA Jetson"];

export const thesisImages: Image[] = [
  image("drone", 1120, 630, "A road seen from a drone, with a red car inside a green box and a red box", "Una carretera vista desde un dron, con un coche rojo dentro de una caja verde y otra roja"),
  image("drone-road", 1120, 630, "A road between palm trees seen from a drone: the boxes hold the grey car, next to a white one", "Una carretera entre palmeras vista desde un dron: las cajas siguen al coche gris, junto a uno blanco"),
  image("drone-close", 1120, 630, "The red car from closer, inside the two boxes", "El coche rojo más cerca, dentro de las dos cajas"),
];

export const figures: { value: Text; label: Text }[] = [
  {
    value: { en: "62.6%", es: "62,6 %" },
    label: {
      en: "language grounding on-device — no measurable loss against the GPU reference",
      es: "localización por lenguaje en el dispositivo, sin pérdida medible frente a la referencia en GPU",
    },
  },
  {
    value: { en: "85.2%", es: "85,2 %" },
    label: {
      en: "when it finds the target again near where it last was — 63.1% on the full frame",
      es: "al volver a localizar el objetivo cerca de donde estaba; 63,1 % con el fotograma entero",
    },
  },
  {
    value: { en: "15 W", es: "15 W" },
    label: {
      en: "whole pipeline, on-device, no cloud",
      es: "todo el sistema en el dispositivo, sin nube",
    },
  },
];

export const exams = {
  title: { en: "Solanum: study to remember it a year from now", es: "Solanum: estudia para acordarte dentro de un año" },
  status: { en: "In use", es: "En uso" },
  body: {
    en: "AI turns the course slides into questions. You answer and get feedback on the spot: why each option is right or wrong, next to its slide. A memory model predicts your odds of getting each question right, and the app picks the ones you need to review today by itself. One Rust core runs on the server and, as WebAssembly, in the browser.",
    es: "La IA convierte las diapositivas de clase en preguntas. Respondes y tienes el feedback al momento: por qué cada opción es buena o mala, junto a su diapositiva. Un modelo de memoria predice la probabilidad de que aciertes cada pregunta, y la app elige sola las que te toca repasar hoy. Un solo núcleo en Rust corre en el servidor y, como WebAssembly, en el navegador.",
  },
  caption: {
    en: "A made-up subject. The app is in Spanish.",
    es: "La materia es inventada.",
  },
} satisfies Record<string, Text>;

export const examsHref = "https://github.com/jfdg01/examenes";

export const examsTags: Tag[] = ["Rust", "WebAssembly", "Svelte"];

export const examsImages: Image[] = [
  image("exams-slide", 2000, 1032, "A question about the Moon with the wrong and the right answer explained, next to the slide it came from", "Una pregunta sobre la Luna con la respuesta mala y la buena explicadas, junto a la diapositiva de la que sale"),
  image("exams-start", 2000, 1032, "The start page of a subject: what you know, your odds of passing and the topics", "La portada de una materia: lo que sabes, tu probabilidad de aprobar y los temas"),
  image("exams-phone", 2000, 1032, "The start page and the question about the Moon on a phone", "La portada y la pregunta sobre la Luna en el móvil"),
];

export const workKicker: Text = { en: "Selected work", es: "Proyectos seleccionados" };

export const work: { name: string; site?: string; repo?: string; desc: Text; tags: Tag[]; images: Image[] }[] = [
  {
    name: "Atelier",
    desc: {
      en: "From prompt to layered artwork: a diffusion model fine-tuned on Danbooru tags, running locally on my RTX 3090",
      es: "Del prompt a la ilustración por capas: un modelo de difusión con fine-tuning sobre tags de Danbooru, en local en mi RTX 3090",
    },
    tags: ["FastAPI", "Svelte", "SQLite"],
    images: [
      image("atelier", 1280, 800, "Atelier showing a drawing of a lighthouse at night, with its actions and its recipe", "Atelier con un dibujo de un faro de noche, sus acciones y su receta"),
      image("atelier-drafts", 1280, 800, "The start page of Atelier, with the prompt, the settings and six drafts", "La portada de Atelier, con el prompt, los ajustes y seis bocetos"),
      image("atelier-sunset", 1280, 800, "Another draft in Atelier: the same lighthouse at sunset", "Otro boceto en Atelier: el mismo faro al atardecer"),
    ],
  },
  {
    name: "Claude Code setup",
    desc: {
      en: "Linter-style hooks in Rust hold my coding agent to the rules in code, not in prose. Its memories live apart, in a private repo that syncs between my machines",
      es: "Hooks estilo linter, en Rust: las reglas de mi agente de programación son código, no texto. Sus memorias van aparte, en un repo privado que se sincroniza entre mis máquinas",
    },
    tags: ["Rust", "Claude Code", "Git"],
    images: [
      image("claude-setup", 1280, 628, "The three paths of a change: Ship goes straight to main, Show is reviewed after main, and Ask waits for an approval before the merge", "Los tres caminos de un cambio: Ship va directo a main, Show se revisa después de main y Ask espera una aprobación antes del merge"),
    ],
  },
  {
    name: "Rebusca",
    repo: "https://github.com/jfdg01/rebusca",
    desc: {
      en: "An automated Wallapop scraper wired to an AI, which sifts every batch of listings and keeps the best bargains",
      es: "Un scraper automatizado de Wallapop conectado a la IA, que criba cada tanda de anuncios y se queda con los mejores chollos",
    },
    tags: ["Python", "Linux", "Cloudflare"],
    images: [
      image("rebusca", 700, 1148, "Rebusca on a phone: a made-up listing for a bicycle, with its price and buttons to keep or discard it", "Rebusca en el móvil: un anuncio inventado de una bicicleta, con su precio y los botones para guardarlo o descartarlo"),
      image("rebusca-list", 700, 1148, "A search for bicycles in Rebusca, with its filters and the count of listings to review", "Una búsqueda de bicicletas en Rebusca, con sus filtros y la cuenta de anuncios por ver"),
    ],
  },
  {
    name: "turnon",
    desc: {
      en: "My PC's power button, on my phone: my home server wakes it with Wake-on-LAN. All on my own machines, over a private Tailscale network with Pi-hole as its DNS",
      es: "El botón de encendido de mi PC, en el móvil: mi servidor de casa lo despierta por Wake-on-LAN. Todo en mis máquinas, por una red privada de Tailscale con Pi-hole como DNS",
    },
    tags: ["Rust", "Svelte", "Tailscale"],
    images: [
      image("turnon", 700, 926, "turnon on a phone with the PC in Ubuntu: buttons to start an agent, reboot into Windows and shut down", "turnon en el móvil con el PC en Ubuntu: botones para abrir un agente, reiniciar en Windows y apagar"),
      image("turnon-windows", 700, 926, "turnon with the PC in Windows, and a button to reboot into Ubuntu", "turnon con el PC en Windows, y un botón para reiniciar en Ubuntu"),
      image("turnon-off", 700, 926, "turnon with the PC off, and a single button to wake it", "turnon con el PC apagado, y un solo botón para encenderlo"),
    ],
  },
  {
    name: "Cárdenas Pacheco",
    site: "https://cardenaspacheco.com",
    repo: "https://github.com/jfdg01/art-porfolio-cardenas-pachecho",
    desc: {
      en: "Freelance commission: a portfolio that puts an artist's work in front of buyers, in English and Spanish",
      es: "Encargo como freelance: un portfolio que pone la obra de una artista delante de sus compradores, en español e inglés",
    },
    tags: ["SvelteKit", "Tailwind CSS", "Vercel"],
    images: [
      image("cardenas-pacheco", 1280, 800, "The home page of the portfolio of Cárdenas Pacheco", "La portada del portfolio de Cárdenas Pacheco"),
      image("cardenas-pacheco-dama", 1280, 800, "The page of the drawing Dama, with a button to ask about it", "La página del dibujo Dama, con un botón para preguntar por la obra"),
      image("cardenas-pacheco-albor", 1280, 800, "The page of the painting Albor, marked as sold", "La página de la pintura Albor, marcada como vendida"),
    ],
  },
  {
    name: "Voodoo",
    desc: {
      en: "Freelance commission for a real shop: stock and sales in one point of sale, built on Odoo — in development",
      es: "Encargo como freelance para una tienda real: el stock y las ventas en un solo TPV, sobre Odoo; en desarrollo",
    },
    tags: ["Odoo", "Python", "PostgreSQL"],
    images: [
      image("voodoo", 1280, 666, "The till with a sale of made-up products on the left and the product buttons on the right", "La caja con una venta de productos inventados a la izquierda y los botones de los productos a la derecha"),
      image("voodoo-payment", 1280, 666, "The payment of a made-up sale of 9.90 euros, with 10 euros in cash and the change", "El cobro de una venta inventada de 9,90 euros, con 10 euros en efectivo y el cambio"),
    ],
  },
  {
    name: "Fitbit Air Alerts",
    repo: "https://github.com/jfdg01/fitbit-air-heart-rate-alerts",
    desc: {
      en: "Talks straight to the Fitbit Air, a closed band, through my own Bluetooth client, and warns you when your heart rate leaves the zone — a fork of Heart Alert",
      es: "Conecto directo con la Fitbit Air, una pulsera cerrada, con mi propio cliente Bluetooth: te avisa si el pulso se sale de la zona. Fork de Heart Alert",
    },
    tags: ["Kotlin", "Jetpack Compose", "Android"],
    images: [
      image("fitbit-air-alerts", 700, 1502, "The app on a phone, with a demo heart rate and the target zone", "La app en el móvil, con un pulso de demostración y la zona elegida"),
      image("fitbit-air-alerts-settings", 700, 1502, "The settings: the heart rate zones, the limits and the alert volume, with made-up data", "Los ajustes: las zonas de pulso, los límites y el volumen de la alerta, con datos inventados"),
      image("fitbit-air-alerts-home", 700, 1502, "The start screen, with a button to connect the band", "La pantalla de inicio, con el botón para conectar la pulsera"),
    ],
  },
  {
    name: "Savage Wind",
    repo: "https://github.com/jfdg01/SavageWindRecomp",
    desc: {
      en: "Fast travel in Breath of the Wild on PC with 42% less waiting: from 4.5 s to 2.6 s — a fork",
      es: "El viaje rápido de Breath of the Wild en PC, con un 42 % menos de espera: de 4,5 a 2,6 s; es un fork",
    },
    tags: ["C++", "Vulkan", "Python"],
    images: [
      image("savage-wind", 1280, 494, "Bar chart of the fast travel time at 60 fps: 4.5 s without load_fast and 2.6 s with it, 42% less", "Gráfico de barras del tiempo del viaje rápido a 60 fps: 4,5 s sin load_fast y 2,6 s con él, un 42 % menos"),
      image("savage-wind-load", 1280, 494, "Bar chart of the time to load a saved game at 60 fps: 3.8 s without load_fast and 2.3 s with it, 40% less", "Gráfico de barras del tiempo de cargar una partida a 60 fps: 3,8 s sin load_fast y 2,3 s con él, un 40 % menos"),
    ],
  },
  {
    name: "Academy Management",
    repo: "https://github.com/jfdg01/academy-management-app",
    desc: {
      en: "A whole academy in one app: enrolment, grades and Stripe payments",
      es: "Una academia entera en una app: matrículas, notas y pagos con Stripe",
    },
    tags: ["Spring Boot", "SvelteKit", "PostgreSQL"],
    images: [
      image("academy", 1280, 1018, "The class list of the academy, with made-up classes, levels and prices", "La lista de clases de la academia, con clases, niveles y precios inventados"),
      image("academy-students", 1280, 1018, "The student list, with made-up students and their enrolment", "La lista de alumnos, con alumnos inventados y su matrícula"),
      image("academy-home", 1280, 1018, "The administrator's start page, with a card for each section", "La portada del administrador, con una tarjeta por sección"),
    ],
  },
  {
    name: "Bombilla",
    desc: {
      en: "A smart bulb that works without the cloud",
      es: "Una bombilla inteligente que funciona sin la nube",
    },
    tags: ["Tauri", "Rust", "Svelte"],
    images: [
      image("bulb", 700, 766, "The bulb app, with sliders for colour, saturation and brightness", "La app de la bombilla, con el color, la saturación y la intensidad"),
      image("bulb-white", 700, 766, "The app in white mode, with only the brightness", "La app en modo normal, solo con la intensidad"),
      image("bulb-off", 700, 766, "The app with the bulb off, and a button to turn it on", "La app con la bombilla apagada, y el botón para encenderla"),
    ],
  },
  {
    name: "Price Watch",
    desc: {
      en: "Runs by itself twice a day, on a schedule from my server: scrapes the HSN store, builds a price report and emails me only the real deals",
      es: "Corre sola dos veces al día, programada desde mi servidor: scrapea la tienda de HSN, genera un reporte de precios y me manda al correo solo las ofertas de verdad",
    },
    tags: ["Python", "Playwright", "SQLite"],
    images: [
      image("price-watch", 1280, 1208, "An email from Price Watch with made-up offers, each compared with its median price", "Un correo de Price Watch con ofertas inventadas, cada una comparada con su precio mediano"),
    ],
  },
  {
    name: "md-to-pdf",
    repo: "https://github.com/jfdg01/md-to-pdf",
    desc: {
      en: "Markdown in, finished report out: cover, contents and running headers",
      es: "Entra Markdown y sale un informe acabado, con portada, índice y cabeceras",
    },
    tags: ["Python", "Markdown", "CSS"],
    images: [
      image("md-to-pdf", 1280, 810, "Two pages of a PDF made with md-to-pdf: the cover and a page with a table", "Dos páginas de un PDF hecho con md-to-pdf: la portada y una página con una tabla"),
      image("md-to-pdf-contents", 1280, 810, "Two more pages of the PDF: the contents and a page with a block of code", "Otras dos páginas del PDF: el índice y una página con un bloque de código"),
    ],
  },
  {
    name: "Lumina",
    repo: "https://github.com/jfdg01/lumina-mobile",
    desc: {
      en: "Turns a tablet into a lightbox for artists",
      es: "Convierte una tableta en una mesa de luz para artistas",
    },
    tags: ["React Native", "Expo", "TypeScript"],
    images: [
      image("lumina", 1280, 760, "Lumina in edit mode: a flower inside a dashed frame over a grid, with its controls", "Lumina en modo edición: una flor en un marco discontinuo sobre una cuadrícula, con sus controles"),
      image("lumina-lightbox", 1280, 760, "Lumina as a lightbox: only the flower on the screen, ready to trace", "Lumina como mesa de luz: solo la flor en la pantalla, lista para calcar"),
    ],
  },
  {
    name: "Gym App",
    desc: {
      en: "Tells you the next set and the weight to lift, with a custom double-progression algorithm, from my own server",
      es: "Te dice la siguiente serie y el peso que toca, con un algoritmo de doble progresión personalizado, desde mi propio servidor",
    },
    tags: ["FastAPI", "SQLite", "Caddy"],
    images: [
      image("gym", 700, 1364, "The gym app on a phone, with a finished set and the rest timer", "La app del gimnasio en el móvil, con una serie hecha y el descanso en marcha"),
      image("gym-home", 700, 1364, "The start page of the app, with a routine for each kind of training", "La portada de la app, con una rutina por cada tipo de entrenamiento"),
      image("gym-set", 700, 1364, "The app before the first set, with the weight and the repetitions", "La app antes de la primera serie, con el peso y las repeticiones"),
    ],
  },
];

export const footer = {
  place: { en: "Jaén, Spain", es: "Jaén, España" },
} satisfies Record<string, Text>;

export const githubHref = "https://github.com/jfdg01";
export const email = "contact@dibogomez.com";
