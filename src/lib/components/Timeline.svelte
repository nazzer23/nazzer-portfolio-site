<script>
    let { items = [] } = $props();
</script>

<ol class="timeline" aria-label="Timeline">
    {#each items as item}
        <li
                class="timeline-item"
                class:timeline-item--current={item.current}
        >
            <p class="timeline-date">
                {item.date}
            </p>

            <article class="timeline-content">
                <div class="timeline-header">
                    <h3 class="timeline-title">
                        {item.title}
                    </h3>

                    {#if item.current}
                        <span class="badge badge-info">
                            Current
                        </span>
                    {/if}
                </div>

                {#if item.subtitle}
                    <p class="timeline-subtitle">
                        {item.subtitle}
                    </p>
                {/if}

                {#if item.description}
                    <p class="timeline-description">
                        {item.description}
                    </p>
                {/if}

                {#if item.link}
                    <a class="content-link self-start" href={item.link.href}>{item.link.label}</a>
                {/if}

                {#if item.tags?.length}
                    <div class="timeline-tags">
                        {#each item.tags as tag}
                            <span class="tag">{tag}</span>
                        {/each}
                    </div>
                {/if}
            </article>
        </li>
    {/each}
</ol>
