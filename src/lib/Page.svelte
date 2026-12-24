<script lang="ts">
  import {
    clips, codeOf, cvHref, drone, droneHref, email, figures, githubHref, intro, knowsAbout, linkedinHref, locales, meta, movement, name,
    panelsAfter, panelsBefore, paths, savage, savageBars, savageImage, site, solanum, solanumHref, solanumImages, ui, workTitle,
    type Lang, type Panel,
  } from "./content.ts";
  import Gallery from "./Gallery.svelte";
  import Nombre from "./Nombre.svelte";
  import Thumbs from "./Thumbs.svelte";

  let { lang }: { lang: Lang } = $props();
  const other: Lang = $derived(lang === "en" ? "es" : "en");
  const url = $derived(site + paths[lang]);
  const seconds = (value: number) => `${value.toLocaleString(lang)} s`;
  const card = $derived(
    JSON.stringify({
      "@context": "https://schema.org",
      "@type": "ProfilePage",
      url,
      inLanguage: lang,
      mainEntity: {
        "@type": "Person",
        name,
        url: `${site}/`,
        jobTitle: intro.job[lang],
        description: meta.description[lang],
        email: `mailto:${email}`,
        address: { "@type": "PostalAddress", addressLocality: "Jaén", addressCountry: "ES" },
        knowsLanguage: ["es", "en", "fr"],
        knowsAbout: knowsAbout[lang],
        sameAs: [linkedinHref, githubHref],
      },
    }),
  );
</script>

<svelte:head>
  <title>{meta.title[lang]}</title>
  <meta name="description" content={meta.description[lang]} />
  <link rel="canonical" href={url} />
  <link rel="alternate" hreflang="en" href={site + paths.en} />
  <link rel="alternate" hreflang="es" href={site + paths.es} />
  <link rel="alternate" hreflang="x-default" href={site + paths.en} />
  <meta property="og:type" content="website" />
  <meta property="og:site_name" content={name} />
  <meta property="og:title" content={meta.title[lang]} />
  <meta property="og:description" content={meta.description[lang]} />
  <meta property="og:url" content={url} />
  <meta property="og:locale" content={locales[lang]} />
  <meta property="og:locale:alternate" content={locales[other]} />
  <meta property="og:image" content="{site}/og-{lang}.jpg" />
  <meta property="og:image:width" content="1200" />
  <meta property="og:image:height" content="630" />
  <meta property="og:image:alt" content={meta.ogAlt[lang]} />
  <meta name="twitter:card" content="summary_large_image" />
  {@html `<script type="application/ld+json">${card}</` + "script>"}
</svelte:head>

{#snippet twoSizes(long: string, short: string)}
  <span class="largo">{long}</span><span class="corto">{short}</span>
{/snippet}

{#snippet video(file: string, alt: string, phone?: string)}
  <video class="mueve" autoplay muted loop playsinline controls poster="/video/{file}.webp" width="1280" height="720" aria-label={alt}>
    {#if phone}
      <source src="/video/{phone}.mp4" type="video/mp4" media="(max-width: 640px) and (prefers-reduced-motion: no-preference)" />
    {/if}
    <source src="/video/{file}.mp4" type="video/mp4" media="(prefers-reduced-motion: no-preference)" />
  </video>
  <video class="quieto" preload="none" muted loop playsinline controls poster="/video/{file}.webp" width="1280" height="720" aria-label={alt}>
    <source src="/video/{file}.mp4" type="video/mp4" />
  </video>
{/snippet}

{#snippet panel(p: Panel)}
  <article class="panel {p.look}" id={p.id}>
    <div class="texto">
      <h3>{p.name}</h3>
      <p>
        {p.desc[lang]}
        {#if p.repo}<a href={p.repo}>{lang === "es" ? `${codeOf.es} ${p.name}` : `${p.name} ${codeOf.en}`}</a>{/if}
      </p>
    </div>
    <Gallery id="{p.id}-fotos" images={p.images} {lang} moves={p.moves} />
    {#if p.credit}
      <p class="credito">
        {p.credit.before[lang]}{#each p.credit.links ?? [] as link, i (link.href)}{i ? ", " : ""}<a href={link.href}>{link.text}</a>{/each}{p.credit.after?.[lang]}
      </p>
    {/if}
  </article>
{/snippet}

<header class="barra">
  <nav class="wide" aria-label={ui.nav[lang]}>
    <a class="nombre" href="#inicio">{@render twoSizes(name, "Javier Dibo")}</a>
    <a class="contacto" href="#contacto">{ui.contact[lang]}</a>
    <span class="idiomas">
      <a href="#inicio" {lang} aria-current="true">{@render twoSizes(ui.langName[lang], lang.toUpperCase())}</a>
      <a href={paths[other]} lang={other}>{@render twoSizes(ui.langName[other], other.toUpperCase())}</a>
    </span>
  </nav>
</header>

<main id="inicio" data-textos={JSON.stringify(movement[lang])}>
  <section class="apertura">
    {@render video("lancha", intro.video[lang], "lancha-movil")}
    <div class="encima">
      <div class="pista"><h1 class="vuelo"><span class="oculto">{name}</span><Nombre /></h1></div>
      <div class="wide">
        <p class="oficio">{intro.job[lang]}</p>
        <p class="titular">{intro.tagline[lang]}</p>
      </div>
    </div>
  </section>

  <section class="wide intro">
    <p class="datos">{intro.facts[lang]}</p>
    <p class="enlaces">
      <a href={cvHref[lang]}>{intro.cv[lang]}</a>
      <a href={linkedinHref}>LinkedIn</a>
      <a href={githubHref}>GitHub</a>
    </p>
  </section>

  <section class="wide destacado">
    <h2 data-localiza={drone.located[lang]}>{drone.title[lang]}</h2>
    <p class="texto">{drone.body[lang]} <a href={droneHref}>{drone.code[lang]}</a></p>
    <div class="gallery" data-coreografia="cilindro">
      <div class="marco">
        {#each clips as clip (clip.name)}
          <figure class="slide">
            {@render video(clip.name, clip.alt[lang])}
            <figcaption>{clip.caption[lang]}</figcaption>
          </figure>
        {/each}
      </div>
      <Thumbs id="clips" label={ui.video[lang]} minis={clips.map((clip) => `/video/${clip.name}.webp`)} />
    </div>
    <p class="nota">{drone.note[lang]}</p>
    <dl class="cifras">
      {#each figures as figure (figure.value.en)}
        <div><dt>{figure.label[lang]}</dt><dd>{figure.value[lang]}</dd></div>
      {/each}
    </dl>
  </section>

  <section class="solanum">
    <div class="wide">
      <h2>{solanum.title[lang]}</h2>
      <p class="texto">{solanum.body[lang]} <a href={solanumHref}>{solanum.code[lang]}</a></p>
      <Gallery id="solanum" images={solanumImages} {lang} moves="diagonal" />
      <p class="nota">{solanum.note[lang]}</p>
    </div>
  </section>

  <section class="wide proyectos">
    <h2>{workTitle[lang]}</h2>
    <div class="paneles">
      {#each panelsBefore as p (p.id)}{@render panel(p)}{/each}
      <article class="panel savage" id="savage-wind">
        <figure><img src={savageImage.src} alt={savageImage.alt[lang]} width={savageImage.width} height={savageImage.height} loading="lazy" /></figure>
        <div class="cuenta">
          <p class="rebaja"><strong>{savage.cut[lang]}</strong> <span>{savage.cutLabel[lang]}</span></p>
          {#each savageBars as bar (bar.title.en)}
            <div class="barras">
              <p>{bar.title[lang]}</p>
              <dl>
                <div style:--v={bar.before}><dt>{savage.before[lang]}</dt><dd>{seconds(bar.before)}</dd></div>
                <div class="ahora" style:--v={bar.now}><dt>{savage.now[lang]}</dt><dd>{seconds(bar.now)}</dd></div>
              </dl>
            </div>
          {/each}
        </div>
        <div class="texto">
          <h3>Savage Wind</h3>
          <p>
            {savage.body[lang]}<a href="https://github.com/Revivedx/SavageWindRecomp">SavageWindRecomp</a>{savage.bodyAfter[lang]}
            <a href="https://github.com/jfdg01/SavageWindRecomp">{savage.code[lang]}</a>
          </p>
          <p class="gtx"><strong>{savage.card[lang]}</strong> {savage.cardLabel[lang]}</p>
          <p class="credito">{savage.credit[lang]}</p>
        </div>
      </article>
      {#each panelsAfter as p (p.id)}{@render panel(p)}{/each}
    </div>
  </section>
</main>

<footer>
  <div class="wide">
    <h2>{ui.contact[lang]}</h2>
    <a id="contacto" class="correo destino" href="mailto:{email}">{email}</a>
    <p class="enlaces">
      <a href={linkedinHref}>LinkedIn</a>
      <a href={githubHref}>GitHub</a>
      <a href={cvHref[lang]}>{intro.cv[lang]}</a>
    </p>
    <p>{intro.place[lang]}</p>
  </div>
  <p class="firma">{name}</p>
</footer>
