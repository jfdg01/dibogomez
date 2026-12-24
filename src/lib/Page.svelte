<script lang="ts">
  import {
    email,
    exams,
    examsHref,
    examsImages,
    examsTags,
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
    thesisHref,
    thesisImages,
    thesisTags,
    work,
    workKicker,
    type Lang,
    type Tag,
  } from "./content.ts";
  import Gallery from "./Gallery.svelte";
  import { icons } from "./icons.ts";

  let { lang }: { lang: Lang } = $props();
  const other: Lang = $derived(lang === "en" ? "es" : "en");
  const url = $derived(site + paths[lang]);

  const wide = "relative left-1/2 my-[38px] w-[min(1000px,100vw-56px)] max-w-none -translate-x-1/2";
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
  {#snippet icon(name: Tag, size: string)}
    <svg class="shrink-0 {size}" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d={icons[name]} /></svg>
  {/snippet}

  {#snippet repoLink(name: string, href: string)}
    <a
      class="inline-flex items-center gap-1 font-sans text-base text-muted transition-colors hover:text-accent"
      {href}
      aria-label="{name} {meta.onGithub[lang]}"
      title="{name} {meta.onGithub[lang]}">{@render icon("GitHub", "size-5")}<span aria-hidden="true">↗</span></a
    >
  {/snippet}

  {#snippet tagList(tags: Tag[])}
    <ul class="mt-3 flex flex-wrap gap-x-5 gap-y-1.5 font-mono text-[0.72rem] tracking-[0.04em] text-muted">
      {#each tags as tag (tag)}
        <li class="flex items-center gap-1.5">{@render icon(tag, "size-3.5")}{tag}</li>
      {/each}
    </ul>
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
    <div class="mb-2.5 flex items-start justify-between gap-5">
      <h2 class="text-balance font-sans text-[clamp(1.7rem,5vw,2.4rem)] leading-[1.08] font-medium tracking-[-0.02em]">
        {thesis.title[lang]}
      </h2>
      <span class="mt-1.5">{@render repoLink(thesis.title[lang], thesisHref)}</span>
    </div>
    <span class="font-mono text-[0.78rem] tracking-[0.06em] text-accent uppercase"
      >{thesis.status[lang]}</span
    >
    <p class="mt-5 max-w-[34em] text-body">
      {thesis.bodyBefore[lang]}<em>{thesis.bodyQuote[lang]}</em>{thesis.bodyAfter[lang]}
    </p>
    {@render tagList(thesisTags)}
    <Gallery id="thesis" images={thesisImages} {lang} class={wide} />
    <p class="font-mono text-[0.72rem] tracking-[0.04em] text-muted">{thesis.caption[lang]}</p>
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
  </section>

  <hr class="my-[60px] border-0 border-t border-line" />

  <section>
    <div class="mb-2.5 flex items-start justify-between gap-5">
      <h2 class="text-balance font-sans text-[clamp(1.7rem,5vw,2.4rem)] leading-[1.08] font-medium tracking-[-0.02em]">
        {exams.title[lang]}
      </h2>
      <span class="mt-1.5">{@render repoLink(exams.title[lang], examsHref)}</span>
    </div>
    <span class="font-mono text-[0.78rem] tracking-[0.06em] text-accent uppercase">{exams.status[lang]}</span>
    <p class="mt-5 max-w-[34em] text-body">{exams.body[lang]}</p>
    {@render tagList(examsTags)}
    <Gallery id="exams" images={examsImages} {lang} class={wide} />
    <p class="font-mono text-[0.72rem] tracking-[0.04em] text-muted">{exams.caption[lang]}</p>
  </section>

  <hr class="my-[60px] border-0 border-t border-line" />

  <section>
    <p class="mb-[26px] font-mono text-[0.72rem] tracking-[0.18em] text-muted uppercase">
      {workKicker[lang]}
    </p>
    <ul>
      {#each work as item, i (item.name)}
        {@const href = item.site ?? item.repo}
        {@const name = "font-sans text-[1.45rem] leading-tight font-medium tracking-[-0.015em]"}
        <li class="border-t border-line pt-8 pb-12 last:border-b">
          <div class="flex items-center justify-between gap-5">
            {#if href}
              <a class="{name} transition-colors hover:text-accent" {href}>{item.name}</a>
            {:else}
              <span class={name}>{item.name}</span>
            {/if}
            {#if item.repo}{@render repoLink(item.name, item.repo)}{/if}
          </div>
          <p class="mt-1.5 text-[1.08rem] leading-snug text-body">{item.desc[lang]}</p>
          {@render tagList(item.tags)}
          <Gallery
            id="work-{i}"
            images={item.images}
            {lang}
            class="mt-6 {item.images[0].width > item.images[0].height ? 'w-full' : 'mx-auto w-[280px]'}"
          />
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
