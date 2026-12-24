<script lang="ts">
  import {
    email,
    exams,
    examsHref,
    examsPhone,
    examsSlide,
    figures,
    footer,
    githubHref,
    header,
    ledeHref,
    locales,
    meta,
    paths,
    site,
    thesis,
    thesisFrame,
    thesisHref,
    work,
    workKicker,
    type Image,
    type Lang,
  } from "./content.ts";

  let { lang }: { lang: Lang } = $props();
  const other: Lang = $derived(lang === "en" ? "es" : "en");
  const url = $derived(site + paths[lang]);

  const row =
    "flex flex-wrap items-baseline justify-between gap-x-5 gap-y-1 min-[541px]:flex-nowrap px-1 py-[22px] transition-[padding-left,color] duration-200 ease-[ease]";
  const wide = "relative left-1/2 mt-[38px] w-[min(1000px,100vw-56px)] max-w-none -translate-x-1/2";
</script>

<svelte:head>
  <title>{meta.title[lang]}</title>
  <meta name="description" content={meta.description[lang]} />
  <link rel="canonical" href={url} />
  <link rel="alternate" hreflang="en" href={site + paths.en} />
  <link rel="alternate" hreflang="es" href={site + paths.es} />
  <link rel="alternate" hreflang="x-default" href={site + paths.en} />
  <meta property="og:title" content={meta.title[lang]} />
  <meta property="og:description" content={meta.description[lang]} />
  <meta property="og:locale" content={locales[lang]} />
  <meta property="og:url" content={url} />
</svelte:head>

<main class="relative mx-auto max-w-[640px] px-7">
  {#snippet shot(image: Image, size: string)}
    <img
      class="h-auto rounded-lg border border-line {size}"
      src={image.src}
      alt={image.alt[lang]}
      width={image.width}
      height={image.height}
      loading="lazy"
    />
  {/snippet}

  {#snippet flag(l: Lang)}
    <span class="size-4 shrink-0 overflow-hidden rounded-full border border-line">
      {#if l === "es"}
        <svg class="size-full" viewBox="0 0 3 2" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
          <rect width="3" height="2" fill="#aa151b" />
          <rect y="0.5" width="3" height="1" fill="#f1bf00" />
        </svg>
      {:else}
        <svg class="size-full" viewBox="0 0 60 30" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
          <clipPath id="uk-diagonals"><path d="M30,15 h30 v15 z v15 h-30 z h-30 v-15 z v-15 h30 z" /></clipPath>
          <rect width="60" height="30" fill="#012169" />
          <path d="M0,0 L60,30 M60,0 L0,30" stroke="#fff" stroke-width="6" />
          <path d="M0,0 L60,30 M60,0 L0,30" clip-path="url(#uk-diagonals)" stroke="#c8102e" stroke-width="4" />
          <path d="M30,0 v30 M0,15 h60" stroke="#fff" stroke-width="10" />
          <path d="M30,0 v30 M0,15 h60" stroke="#c8102e" stroke-width="6" />
        </svg>
      {/if}
    </span>
    {meta.langName[l]}
  {/snippet}

  <nav
    class="absolute top-7 right-7 grid grid-cols-2 rounded-full border border-line p-1 font-mono text-[0.72rem] tracking-[0.12em] uppercase"
    aria-label={meta.langPicker[lang]}
  >
    <span
      class="absolute inset-y-1 w-[calc(50%-0.25rem)] rounded-full bg-line [view-transition-name:lang-pill] {lang ===
      'es'
        ? 'left-1'
        : 'right-1'}"
    ></span>
    {#each ["es", "en"] as const as l (l)}
      {#if l === lang}
        <span class="relative flex items-center justify-center gap-1.5 px-3 py-1 text-fg" lang={l} aria-current="page"
          >{@render flag(l)}</span
        >
      {:else}
        <a
          class="relative flex items-center justify-center gap-1.5 px-3 py-1 text-muted transition-colors hover:text-accent"
          href={paths[l]}
          hreflang={l}
          lang={l}>{@render flag(l)}</a
        >
      {/if}
    {/each}
  </nav>

  <header class="pt-24 pb-2">
    <h1
      class="font-sans text-[clamp(2.7rem,8.5vw,4.2rem)] leading-[0.98] font-bold tracking-[-0.035em]"
    >
      Javier Francisco<br />Dibo Gómez
    </h1>
    <p class="mt-[22px] font-serif text-[clamp(1.2rem,3.6vw,1.55rem)] text-muted italic">
      {header.tagline[lang]}
    </p>
    <p class="mt-[26px] max-w-[32em] text-[1.12rem]">
      {header.ledeBefore[lang]}<a class="border-b border-accent-soft text-accent" href={ledeHref}
        >{header.ledeLink[lang]}</a
      >{header.ledeAfter[lang]}
    </p>
  </header>

  <hr class="my-[60px] border-0 border-t border-line" />

  <section>
    <p class="mt-5 max-w-[34em] font-mono text-[0.72rem] tracking-[0.18em] text-body uppercase">
      {thesis.kicker[lang]}
    </p>
    <h2
      class="mb-2.5 font-sans text-[clamp(1.7rem,5vw,2.4rem)] leading-[1.08] font-medium tracking-[-0.02em]"
    >
      {thesis.title[lang]}
    </h2>
    <span class="font-mono text-[0.78rem] tracking-[0.06em] text-accent uppercase"
      >{thesis.status[lang]}</span
    >
    <p class="mt-5 max-w-[34em] text-body">
      {thesis.bodyBefore[lang]}<em>{thesis.bodyQuote[lang]}</em>{thesis.bodyAfter[lang]}
    </p>
    {@render shot(thesisFrame, wide)}
    <p class="mt-4 font-mono text-[0.72rem] tracking-[0.04em] text-muted">{thesis.caption[lang]}</p>
    <div class="mt-[38px] flex flex-wrap gap-10">
      {#each figures as figure (figure.value.en)}
        <div>
          <div class="font-sans text-[2.2rem] leading-none font-bold tracking-[-0.03em]">
            {figure.value[lang]}
          </div>
          <div
            class="mt-2.5 max-w-[13em] font-mono text-[0.72rem] leading-[1.5] tracking-[0.04em] text-muted uppercase"
          >
            {figure.label[lang]}
          </div>
        </div>
      {/each}
    </div>
    <a
      class="mt-[30px] inline-block border-b border-accent-soft pb-0.5 font-mono text-[0.82rem] tracking-[0.04em] text-accent"
      href={thesisHref}>{thesis.more[lang]}</a
    >
  </section>

  <hr class="my-[60px] border-0 border-t border-line" />

  <section>
    <h2
      class="mb-2.5 font-sans text-[clamp(1.7rem,5vw,2.4rem)] leading-[1.08] font-medium tracking-[-0.02em]"
    >
      {exams.title[lang]}
    </h2>
    <span class="font-mono text-[0.78rem] tracking-[0.06em] text-accent uppercase">{exams.status[lang]}</span>
    <p class="mt-5 max-w-[34em] text-body">{exams.body[lang]}</p>
    {@render shot(examsSlide, wide)}
    <div class="mt-5 grid grid-cols-2 gap-5">
      {#each examsPhone as image (image.src)}
        {@render shot(image, "w-full")}
      {/each}
    </div>
    <p class="mt-4 font-mono text-[0.72rem] tracking-[0.04em] text-muted">{exams.caption[lang]}</p>
    <a
      class="mt-[30px] inline-block border-b border-accent-soft pb-0.5 font-mono text-[0.82rem] tracking-[0.04em] text-accent"
      href={examsHref}>{exams.more[lang]}</a
    >
  </section>

  <hr class="my-[60px] border-0 border-t border-line" />

  <section>
    <p class="mb-[26px] font-mono text-[0.72rem] tracking-[0.18em] text-muted uppercase">
      {workKicker[lang]}
    </p>
    <ul>
      {#each work as item (item.name)}
        <li class="border-t border-line last:border-b">
          {#snippet cells()}
            <span class="font-sans text-[1.2rem] font-medium tracking-[-0.01em]">{item.name}</span
            ><span class="flex-1 text-[0.95rem] text-muted max-[540px]:order-last max-[540px]:basis-full">{item.desc[lang]}</span
            ><span
              class="font-mono text-[0.72rem] tracking-[0.05em] whitespace-nowrap text-muted uppercase"
              >{item.meta}</span
            >
          {/snippet}
          {#if item.href}
            <a class="{row} hover:pl-3.5 hover:text-accent" href={item.href}>{@render cells()}</a>
          {:else}
            <div class={row}>{@render cells()}</div>
          {/if}
          {@render shot(item.image, item.image.width > item.image.height ? "mb-7 w-full" : "mx-auto mb-7 w-[280px]")}
        </li>
      {/each}
    </ul>
  </section>

  <footer class="pt-[70px] pb-24 font-mono text-[0.8rem] tracking-[0.03em] text-muted">
    {footer.place[lang]} ·
    <a class="border-b border-line hover:text-accent" href={githubHref}
      >{githubHref.replace("https://", "")}</a
    >
    ·
    <a class="border-b border-line hover:text-accent" href="mailto:{email}">{email}</a>
  </footer>
</main>
