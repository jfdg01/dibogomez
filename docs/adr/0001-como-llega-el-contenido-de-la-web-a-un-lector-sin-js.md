# Cómo llega el contenido de la web a un lector sin JS

¿Cómo llega el contenido de `dibogomez.com` a un lector que no ejecuta JavaScript, como Google o el bot de la previsualización de LinkedIn o WhatsApp? La pregunta cubre el HTML que sirve GitHub Pages para cada idioma, con su texto y sus metadatos. No cubre el diseño ni el despliegue.

SvelteKit con `adapter-static` prerenderiza cada página en el build: `/` y `/es/` son archivos HTML completos, con el texto, el `<title>`, los `og:*` y el `hreflang`. La web sale sin el JS de SvelteKit (`csr = false`). El movimiento vive en un solo archivo sin dependencias, `static/movimiento.js`, que anima lo que ya está en el HTML: sin él, un lector ve el mismo texto, las mismas fotos y las mismas galerías, quietas.

## Lo que se descartó

- Svelte con Vite a pelo, como turnon y examenes: el `index.html` llega con el `<body>` vacío, y el contenido aparece solo al ejecutar el JS.
- La hidratación de Svelte (`csr = true`): vuelve a enviar toda la página como JS para mover unas galerías.
- Un HTML escrito a mano por idioma: duplica el diseño, y una traducción que falta no rompe nada.

## Los fallos que lo motivan

De la migración, [#1](https://github.com/jfdg01/dibogomez/issues/1):

> Google y los bots de las previsualizaciones (LinkedIn, WhatsApp) leen el HTML sin ejecutar JS. Con Svelte a pelo el `<body>` llega vacío.

## El trade-off

SvelteKit trae un router, los hooks y una config propia para una web de 2 páginas. A cambio, cada idioma sale como HTML estático, y los textos viven en un solo archivo tipado. El movimiento queda fuera de los tipos y de los componentes: encuentra sus elementos por clase y por `data-*`, y un cambio de nombre en el HTML lo rompe sin fallar en el build.
