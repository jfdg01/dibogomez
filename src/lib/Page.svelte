<script lang="ts">
  import {
    email,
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
    work,
    workKicker,
    type Lang,
  } from "./content.ts";

  let { lang }: { lang: Lang } = $props();
  const other: Lang = $derived(lang === "en" ? "es" : "en");
  const url = $derived(site + paths[lang]);

  const row =
    "flex items-baseline justify-between gap-5 px-1 py-[22px] transition-[padding-left,color] duration-200 ease-[ease]";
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
  <a
    class="absolute top-7 right-7 font-mono text-[0.72rem] tracking-[0.18em] text-muted uppercase transition-colors hover:text-accent"
    href={paths[other]}
    hreflang={other}
    lang={other}>{meta.switchLabel[lang]}</a
  >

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
    <p class="mb-[26px] font-mono text-[0.72rem] tracking-[0.18em] text-muted uppercase">
      {workKicker[lang]}
    </p>
    <ul>
      {#each work as item (item.name)}
        <li class="border-t border-line last:border-b">
          {#snippet cells()}
            <span class="font-sans text-[1.2rem] font-medium tracking-[-0.01em]">{item.name}</span
            ><span class="flex-1 text-[0.95rem] text-muted max-[540px]:hidden">{item.desc[lang]}</span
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
