export type Lang = "en" | "es";
type Text = Record<Lang, string>;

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
  switchTo: { en: "Cambiar a español", es: "Switch to English" },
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
  more: { en: "Read the repository →", es: "Lee el repositorio →" },
} satisfies Record<string, Text>;

export const thesisHref = "https://github.com/jfdg01/jetson";

export const figures: { value: Text; label: Text }[] = [
  {
    value: { en: "62%", es: "62 %" },
    label: {
      en: "language grounding on-device — beats the full-precision GPU reference",
      es: "localización por lenguaje en el dispositivo; supera a la referencia en GPU a precisión completa",
    },
  },
  {
    value: { en: "85%", es: "85 %" },
    label: {
      en: "tracking lock held through motion and occlusion",
      es: "objetivo fijado a través del movimiento y las oclusiones",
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

export const workKicker: Text = { en: "Selected work", es: "Proyectos seleccionados" };

export const work: { name: string; href?: string; desc: Text; meta: string }[] = [
  {
    name: "Academy Management",
    href: "https://github.com/jfdg01/academy-management-app",
    desc: {
      en: "Full-stack platform — enrolment, grading, Stripe payments",
      es: "Plataforma full-stack: matrículas, notas y pagos con Stripe",
    },
    meta: "Spring Boot · SvelteKit",
  },
  {
    name: "Rebusca",
    href: "https://github.com/jfdg01/rebusca",
    desc: {
      en: "Wallapop deal hunter, live 24/7 on my own VPS — systemd, Cloudflare Tunnel, health-checked deploys",
      es: "Cazador de chollos de Wallapop, en marcha 24/7 en mi propio VPS: systemd, Cloudflare Tunnel y despliegues con health checks",
    },
    meta: "Python · Linux",
  },
  {
    name: "Lumina",
    href: "https://github.com/jfdg01/lumina-mobile",
    desc: {
      en: "Turns a tablet into a digital lightbox for artists",
      es: "Convierte una tableta en una mesa de luz digital para artistas",
    },
    meta: "React Native",
  },
  {
    name: "Cárdenas Pacheco",
    href: "https://cardenaspacheco.com",
    desc: {
      en: "Artist portfolio with instant loads and multilingual support",
      es: "Portfolio de una artista, con cargas instantáneas y varios idiomas",
    },
    meta: "SvelteKit · Tailwind",
  },
  {
    name: "Gym App",
    desc: {
      en: "Guides each set and adjusts the weights itself; one profile per person, self-hosted behind Caddy with HTTPS",
      es: "Guía cada serie y ajusta los pesos sola; un perfil por persona, alojada en mi servidor tras Caddy con HTTPS",
    },
    meta: "FastAPI · SQLite",
  },
];

export const footer = {
  place: { en: "Jaén, Spain", es: "Jaén, España" },
} satisfies Record<string, Text>;

export const githubHref = "https://github.com/jfdg01";
export const email = "contact@dibogomez.com";
