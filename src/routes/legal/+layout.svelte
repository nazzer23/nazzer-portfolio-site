<script>
    let {children} = $props();
</script>

<div class="site-container site-container--narrow site-section">
    <article class="space-y-8 text-base leading-relaxed text-ink">
        {@render children()}
    </article>
</div>
