<script lang="ts">
  import { meta, type Image, type Lang } from "./content.ts";

  let { id, images, lang, class: size }: { id: string; images: Image[]; lang: Lang; class: string } = $props();
  const arrow = "absolute top-1/2 grid size-11 -translate-y-1/2 cursor-pointer place-items-center rounded-full bg-fg/75 font-sans text-xl text-bg hover:bg-accent";
</script>

<div class="gallery {size}">
  <button
    class="block w-full cursor-zoom-in overflow-hidden rounded-lg border border-line"
    popovertarget="{id}-view"
    title={meta.enlarge[lang]}
  >
    {#each images as image (image.src)}
      <img
        class="slide h-auto w-full"
        src={image.src}
        alt={image.alt[lang]}
        width={image.width}
        height={image.height}
        loading="lazy"
      />
    {/each}
  </button>

  {#if images.length > 1}
    <div class="mt-3 flex justify-center gap-2.5">
      {#each images as image, i (image.src)}
        <label
          class="thumb relative cursor-pointer overflow-hidden rounded-md border border-line opacity-60 outline-offset-2 transition-opacity hover:opacity-100 has-checked:border-accent has-checked:opacity-100 has-focus-visible:outline-2 has-focus-visible:outline-accent"
        >
          <input
            class="absolute inset-0 opacity-0"
            type="radio"
            name={id}
            id="{id}-{i}"
            checked={i === 0}
            aria-label="{meta.picture[lang]} {i + 1}"
          />
          <img class="h-12 w-16 object-cover" src={image.src} alt="" loading="lazy" />
        </label>
      {/each}
    </div>
  {/if}

  <div class="view" id="{id}-view" popover>
    {#each images as image, i (image.src)}
      <div class="slide relative">
        <img src={image.src} alt={image.alt[lang]} width={image.width} height={image.height} loading="lazy" />
        {#if images.length > 1}
          <label class="{arrow} left-3" for="{id}-{(i + images.length - 1) % images.length}" title={meta.previous[lang]}
            >←</label
          >
          <label class="{arrow} right-3" for="{id}-{(i + 1) % images.length}" title={meta.next[lang]}>→</label>
        {/if}
        <button
          class="absolute top-3 right-3 grid size-11 cursor-pointer place-items-center rounded-full bg-fg/75 font-sans text-xl text-bg hover:bg-accent"
          popovertarget="{id}-view"
          popovertargetaction="hide"
          aria-label={meta.close[lang]}>×</button
        >
      </div>
    {/each}
  </div>
</div>
