export type Lang = "en" | "es";
type Text = Record<Lang, string>;
export type Image = { src: string; alt: Text; width: number; height: number };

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
  bodyBefore: {
    en: "You watch the drone's live feed and just say what you mean — ",
    es: "Ves el vídeo en directo del dron y dices lo que quieres —",
  },
  bodyQuote: {
    en: '"follow the white car," "switch to the motorbike," "look at that bird"',
    es: "«sigue al coche blanco», «cambia a la moto», «mira ese pájaro»",
  },
  bodyAfter: {
    en: " — and the system turns the phrase into a bounding box, holds the lock through motion and occlusion, and drives the drone and gimbal to keep the target framed. Under the hood: a fine-tuned Qwen2-VL-2B, quantized to Q8_0 (1.65 GB) so the whole loop fits a 15 W Jetson Orin Nano with no cloud. A two-tier follow loop re-anchors with the VLM roughly every two seconds and coasts on a lightweight tracker in between, re-grounding on loss. I build it in pre-registered stages — single-frame grounding, then persistent tracking, then closing the loop to flight in simulation — each measured on held-out data at IoU@0.25, with the failures kept in the record rather than swept under it.",
    es: "— y el sistema convierte la frase en una caja delimitadora, mantiene el objetivo fijado a través del movimiento y las oclusiones, y mueve el dron y el gimbal para tenerlo en el encuadre. Por dentro: un Qwen2-VL-2B ajustado con fine-tuning y cuantizado a Q8_0 (1,65 GB), para que todo el bucle quepa en una Jetson Orin Nano de 15 W, sin nube. Un bucle de seguimiento de dos niveles vuelve a localizar el objetivo con el VLM cada dos segundos, más o menos, y entre medias avanza con un tracker ligero, que vuelve a localizarlo si lo pierde. Lo construyo por fases registradas de antemano —localización en un solo fotograma, después seguimiento persistente, después el bucle cerrado hasta el vuelo en simulación—, cada una medida con datos reservados a IoU@0.25, y los fallos se quedan en el registro en vez de esconderse.",
  },
  caption: {
    en: "Green: the box the system holds. Red: the reference. Video from the UAV123 dataset.",
    es: "En verde, la caja que mantiene el sistema; en rojo, la referencia. Vídeo del dataset UAV123.",
  },
  more: { en: "Read the repository →", es: "Lee el repositorio →" },
} satisfies Record<string, Text>;

export const thesisHref = "https://github.com/jfdg01/jetson";

export const thesisFrame: Image = {
  src: "/projects/drone.webp",
  alt: {
    en: "A road seen from a drone, with a red car inside a green box and a red box",
    es: "Una carretera vista desde un dron, con un coche rojo dentro de una caja verde y otra roja",
  },
  width: 1120,
  height: 630,
};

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
  title: { en: "Exams that show you the slide", es: "Exámenes que te enseñan la diapositiva" },
  status: { en: "In use", es: "En uso" },
  body: {
    en: "I built it to study for my own exams. Every question shows the slide it came from as soon as you answer, and says why the option you picked is wrong. The ones you miss come back until you know them, and the start page gives your odds of passing today. The core is written in Rust and runs both on the server and, as WebAssembly, in the browser.",
    es: "La hice para preparar mis propios exámenes. Cada pregunta enseña la diapositiva de la que sale en cuanto respondes, y dice por qué falla la opción que elegiste. Las que fallas vuelven hasta que las sabes, y la portada da tu probabilidad de aprobar hoy. El núcleo está en Rust, y corre en el servidor y, como WebAssembly, en el navegador.",
  },
  caption: {
    en: "A made-up subject. The app is in Spanish.",
    es: "La materia es inventada.",
  },
  more: { en: "Read the repository →", es: "Lee el repositorio →" },
} satisfies Record<string, Text>;

export const examsHref = "https://github.com/jfdg01/examenes";

export const examsSlide: Image = {
  src: "/projects/exams-slide.webp",
  alt: {
    en: "A question about the Moon with the wrong and the right answer explained, next to the slide it came from",
    es: "Una pregunta sobre la Luna con la respuesta mala y la buena explicadas, junto a la diapositiva de la que sale",
  },
  width: 2000,
  height: 1032,
};

export const examsPhone: Image[] = [
  {
    src: "/projects/exams-home.webp",
    alt: {
      en: "The start page of a subject on a phone: what you know, your odds of passing and the topics",
      es: "La portada de una materia en el móvil: lo que sabes, tu probabilidad de aprobar y los temas",
    },
    width: 700,
    height: 1514,
  },
  {
    src: "/projects/exams-answer.webp",
    alt: {
      en: "The same question about the Moon on a phone",
      es: "La misma pregunta sobre la Luna en el móvil",
    },
    width: 700,
    height: 1514,
  },
];

export const workKicker: Text = { en: "Selected work", es: "Proyectos seleccionados" };

export const work: { name: string; href?: string; desc: Text; meta: string; image: Image }[] = [
  {
    name: "Atelier",
    desc: {
      en: "An illustration studio on my own GPU: draft, refine, extend and split a picture into layers",
      es: "Un taller de ilustración en mi propia GPU: boceto, retoque, ampliación y separación en capas",
    },
    meta: "FastAPI · Svelte",
    image: {
      src: "/projects/atelier.webp",
      alt: {
        en: "Atelier showing a drawing of a lighthouse at night, with its actions and its recipe",
        es: "Atelier con un dibujo de un faro de noche, sus acciones y su receta",
      },
      width: 1280,
      height: 800,
    },
  },
  {
    name: "Claude Code setup",
    desc: {
      en: "One Rust binary keeps my agent's rules, skills and hooks the same on every machine; each change is Ship, Show or Ask, and its memories live in their own Git repo",
      es: "Un binario en Rust mantiene iguales las reglas, las skills y los hooks de mi agente en cada máquina; cada cambio es Ship, Show o Ask, y sus memorias viven en su propio repo de Git",
    },
    meta: "Rust · Claude Code",
    image: {
      src: "/projects/claude-setup.webp",
      alt: {
        en: "The three paths of a change: Ship goes straight to main, Show is reviewed after main, and Ask waits for an approval before the merge",
        es: "Los tres caminos de un cambio: Ship va directo a main, Show se revisa después de main y Ask espera una aprobación antes del merge",
      },
      width: 1280,
      height: 628,
    },
  },
  {
    name: "Rebusca",
    href: "https://github.com/jfdg01/rebusca",
    desc: {
      en: "Wallapop deal hunter, live 24/7 on my own VPS — systemd, Cloudflare Tunnel, health-checked deploys",
      es: "Cazador de chollos de Wallapop, en marcha 24/7 en mi propio VPS: systemd, Cloudflare Tunnel y despliegues con health checks",
    },
    meta: "Python · Linux",
    image: {
      src: "/projects/rebusca.webp",
      alt: {
        en: "Rebusca on a phone: a made-up listing for a bicycle, with its price and buttons to keep or discard it",
        es: "Rebusca en el móvil: un anuncio inventado de una bicicleta, con su precio y los botones para guardarlo o descartarlo",
      },
      width: 700,
      height: 1148,
    },
  },
  {
    name: "turnon",
    desc: {
      en: "Wakes, reboots and shuts down my PC from my phone, and opens a coding agent on it",
      es: "Enciende, reinicia y apaga mi PC desde el móvil, y abre en él un agente de programación",
    },
    meta: "Rust · Svelte",
    image: {
      src: "/projects/turnon.webp",
      alt: {
        en: "turnon on a phone: buttons to start an agent, reboot into Windows and shut down",
        es: "turnon en el móvil: botones para abrir un agente, reiniciar en Windows y apagar",
      },
      width: 700,
      height: 926,
    },
  },
  {
    name: "Cárdenas Pacheco",
    href: "https://cardenaspacheco.com",
    desc: {
      en: "Artist portfolio with instant loads and multilingual support",
      es: "Portfolio de una artista, con cargas instantáneas y varios idiomas",
    },
    meta: "SvelteKit · Tailwind",
    image: {
      src: "/projects/cardenas-pacheco.webp",
      alt: {
        en: "The home page of the portfolio of Cárdenas Pacheco",
        es: "La portada del portfolio de Cárdenas Pacheco",
      },
      width: 1280,
      height: 800,
    },
  },
  {
    name: "Voodoo",
    desc: {
      en: "Point of sale for a real shop, built as an Odoo module; in development",
      es: "El punto de venta de una tienda real, hecho como un módulo de Odoo; en desarrollo",
    },
    meta: "Odoo · Python",
    image: {
      src: "/projects/voodoo.webp",
      alt: {
        en: "The till with a sale of made-up products on the left and the product buttons on the right",
        es: "La caja con una venta de productos inventados a la izquierda y los botones de los productos a la derecha",
      },
      width: 1280,
      height: 666,
    },
  },
  {
    name: "Fitbit Air Alerts",
    href: "https://github.com/jfdg01/fitbit-air-heart-rate-alerts",
    desc: {
      en: "Alerts you when your heart rate leaves the target zone, with no Internet permission — a fork of Heart Alert",
      es: "Avisa cuando el pulso sale de la zona elegida, sin permiso de Internet; es un fork de Heart Alert",
    },
    meta: "Android",
    image: {
      src: "/projects/fitbit-air-alerts.webp",
      alt: {
        en: "The app on a phone, with the heart rate and the target zone",
        es: "La app en el móvil, con el pulso y la zona elegida",
      },
      width: 700,
      height: 1502,
    },
  },
  {
    name: "Savage Wind",
    href: "https://github.com/jfdg01/SavageWindRecomp",
    desc: {
      en: "Performance work on a native PC port of Breath of the Wild: fast travel down from 4.5 s to 2.6 s — a fork",
      es: "Rendimiento de un port nativo a PC de Breath of the Wild: el viaje rápido baja de 4,5 a 2,6 s; es un fork",
    },
    meta: "C++",
    image: {
      src: "/projects/savage-wind.webp",
      alt: {
        en: "Bar chart of the fast travel time at 60 fps: 4.5 s without load_fast and 2.6 s with it",
        es: "Gráfico de barras del tiempo del viaje rápido a 60 fps: 4,5 s sin load_fast y 2,6 s con él",
      },
      width: 1280,
      height: 494,
    },
  },
  {
    name: "Academy Management",
    href: "https://github.com/jfdg01/academy-management-app",
    desc: {
      en: "Full-stack platform — enrolment, grading, Stripe payments",
      es: "Plataforma full-stack: matrículas, notas y pagos con Stripe",
    },
    meta: "Spring Boot · SvelteKit",
    image: {
      src: "/projects/academy.webp",
      alt: {
        en: "The class list of the academy, with made-up classes, levels and prices",
        es: "La lista de clases de la academia, con clases, niveles y precios inventados",
      },
      width: 1280,
      height: 1018,
    },
  },
  {
    name: "Bombilla",
    desc: {
      en: "Controls a Tuya light bulb over the local network, without the cloud",
      es: "Controla una bombilla Tuya por la red local, sin la nube",
    },
    meta: "Tauri · Rust",
    image: {
      src: "/projects/bulb.webp",
      alt: {
        en: "The bulb app, with sliders for colour, saturation and brightness",
        es: "La app de la bombilla, con el color, la saturación y la intensidad",
      },
      width: 700,
      height: 766,
    },
  },
  {
    name: "Price Watch",
    desc: {
      en: "Checks the prices of a supplement shop twice a day and emails me the real deals, against the median and what I paid last time",
      es: "Mira dos veces al día los precios de una tienda de suplementos y me manda por correo las ofertas de verdad, frente a la mediana y a lo que pagué la última vez",
    },
    meta: "Python · Playwright",
    image: {
      src: "/projects/price-watch.webp",
      alt: {
        en: "An email from Price Watch with made-up offers, each compared with its median price",
        es: "Un correo de Price Watch con ofertas inventadas, cada una comparada con su precio mediano",
      },
      width: 1280,
      height: 1208,
    },
  },
  {
    name: "md-to-pdf",
    href: "https://github.com/jfdg01/md-to-pdf",
    desc: {
      en: "Turns Markdown into a PDF with a cover, contents and running headers",
      es: "Convierte Markdown en un PDF con portada, índice y cabeceras",
    },
    meta: "Python",
    image: {
      src: "/projects/md-to-pdf.webp",
      alt: {
        en: "Two pages of a PDF made with md-to-pdf: the cover and a page with a table",
        es: "Dos páginas de un PDF hecho con md-to-pdf: la portada y una página con una tabla",
      },
      width: 1280,
      height: 810,
    },
  },
  {
    name: "Lumina",
    href: "https://github.com/jfdg01/lumina-mobile",
    desc: {
      en: "Turns a tablet into a digital lightbox for artists",
      es: "Convierte una tableta en una mesa de luz digital para artistas",
    },
    meta: "React Native",
    image: {
      src: "/projects/lumina.webp",
      alt: {
        en: "Lumina in edit mode: a flower inside a dashed frame over a grid, with its controls",
        es: "Lumina en modo edición: una flor en un marco discontinuo sobre una cuadrícula, con sus controles",
      },
      width: 1280,
      height: 760,
    },
  },
  {
    name: "Gym App",
    desc: {
      en: "Guides each set and adjusts the weights itself; one profile per person, self-hosted behind Caddy with HTTPS",
      es: "Guía cada serie y ajusta los pesos sola; un perfil por persona, alojada en mi servidor tras Caddy con HTTPS",
    },
    meta: "FastAPI · SQLite",
    image: {
      src: "/projects/gym.webp",
      alt: {
        en: "The gym app on a phone, guiding a set",
        es: "La app del gimnasio en el móvil, guiando una serie",
      },
      width: 700,
      height: 1364,
    },
  },
];

export const footer = {
  place: { en: "Jaén, Spain", es: "Jaén, España" },
} satisfies Record<string, Text>;

export const githubHref = "https://github.com/jfdg01";
export const email = "contact@dibogomez.com";
