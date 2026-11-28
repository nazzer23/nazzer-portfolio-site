<script lang="ts">
    let {title, description}: { title: string; description?: string } = $props();
</script>
<div class="section-heading">
    <h2 class="section-title">{title}</h2>
    {#if description}<p class="section-description">{description}</p>{/if}
</div>
