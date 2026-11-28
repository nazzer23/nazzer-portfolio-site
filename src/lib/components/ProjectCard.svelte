<script lang="ts">
    import Badge from "./Badge.svelte";
    import Tag from "./Tag.svelte";

    let {title, description, tags = [], href, status = 'In development'}: {
        title: string;
        description: string;
        tags?: string[];
        href?: string;
        status?: string
    } = $props();
</script>
<article class="content-panel card">
    <div class="card__header">
        <span aria-hidden="true" class="card__icon">{title[0]}</span>
        <Badge>{status}</Badge>
    </div>
    <h3 class="card__title">{title}</h3>
    <p class="card__description">{description}</p>
    <div class="card__tags">
        {#each tags as tag}
            <Tag>{tag}</Tag>
        {/each}
    </div>
    {#if href}
        <div class="card-footer">
            <a class="content-link" {href} target="_blank">View Project</a>
        </div>
    {/if}
</article>
