<script lang="ts">
  let { id, label, minis }: { id: string; label: string; minis: string[] } = $props();
</script>

<div class="thumbs">
  {#each minis as mini, i (mini)}
    <label class="thumb"><input type="radio" name={id} id="{id}-{i}" checked={i === 0} aria-label="{label} {i + 1}" /><img src={mini} alt="" loading="lazy" /></label>
  {/each}
  <span class="marca" aria-hidden="true"></span>
</div>
