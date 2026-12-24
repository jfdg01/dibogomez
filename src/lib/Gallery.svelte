<script lang="ts">
  import { ui, type Image, type Lang, type Moves } from "./content.ts";
  import Thumbs from "./Thumbs.svelte";

  let { id, images, lang, moves }: { id: string; images: Image[]; lang: Lang; moves?: Moves } = $props();
  const view = $derived(`${id}-view`);
</script>

{#snippet picture(image: Image, slide: boolean)}
  <picture class={{ slide }}>
    {#if image.phone}
      <source srcset={image.phone.src} media="(max-width: 640px)" width={image.phone.width} height={image.phone.height} />
    {/if}
    <img src={image.src} alt={image.alt[lang]} width={image.width} height={image.height} loading="lazy" />
  </picture>
{/snippet}

<div class="gallery" data-coreografia={moves}>
  <button class="marco" popovertarget={view} title={ui.enlarge[lang]}>
    {#each images as image (image.src)}{@render picture(image, true)}{/each}
  </button>
  {#if images.length > 1}
    <Thumbs {id} label={ui.picture[lang]} minis={images.map((image) => image.mini)} />
  {/if}
  <div class="view" id={view} popover="auto">
    {#each images as image, i (image.src)}
      <div class="slide">
        <!-- svelte-ignore a11y_no_noninteractive_tabindex -->
        <div class="lienzo" tabindex="0" role="group" aria-label={ui.enlarged[lang]}>{@render picture(image, false)}</div>
        {#if images.length > 1}
          <label class="flecha izq" for="{id}-{(i + images.length - 1) % images.length}" title={ui.previous[lang]}>←</label>
          <label class="flecha der" for="{id}-{(i + 1) % images.length}" title={ui.next[lang]}>→</label>
        {/if}
        <button class="cerrar" popovertarget={view} popovertargetaction="hide" aria-label={ui.close[lang]}>×</button>
      </div>
    {/each}
  </div>
</div>
