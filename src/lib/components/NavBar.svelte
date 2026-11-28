<script lang="ts">
    import {page} from '$app/state';
    import {afterNavigate} from '$app/navigation';
    import {slide} from 'svelte/transition';

    let open = $state(false);
    let menuButton: HTMLButtonElement;

    const links = [
        {label: 'Home', href: '/'},
        {label: 'About', href: '/about'},
    ];

    function isActive(href: string) {
        return href === '/'
            ? page.url.pathname === '/'
            : page.url.pathname === href ||
            page.url.pathname.startsWith(`${href}/`);
    }

    afterNavigate(() => {
        open = false;
    });

    function handleKeydown(event: KeyboardEvent) {
        if (event.key === 'Escape' && open) {
            open = false;
            menuButton?.focus();
        }
    }
</script>

<svelte:window onkeydown={handleKeydown}/>

<header class="sticky top-0 z-50 border-b border-line bg-panel/90 backdrop-blur-xl">

    <nav aria-label="Main navigation" class="mx-auto flex h-20 max-w-7xl items-center justify-between px-6 lg:px-8">
        <!-- Brand -->
        <a class="text-xl font-bold tracking-tight text-heading" href="/">
            Ben <span class="text-primary">Vernazza</span>
        </a>

        <!-- Desktop navigation -->
        <div class="tablet:hidden items-center gap-8 flex">

            {#each links as link}
                <a
                        href={link.href}
                        aria-current={isActive(link.href) ? 'page' : undefined}
                        class={[
                        'text-sm font-bold transition-colors',
                        isActive(link.href)
                            ? 'text-primary'
                            : 'text-muted hover:text-primary'
                    ]}
                >
                    {link.label}
                </a>
            {/each}
        </div>

        <!-- Mobile navigation toggle -->
        <button
                aria-controls="mobile-navigation"
                aria-expanded={open}
                aria-label={open ? 'Close menu' : 'Open menu'}
                bind:this={menuButton}
                class="hidden rounded-lg p-2 text-heading
                   transition-colors hover:bg-surface tablet:block"
                onclick={() => open = !open}
                type="button"
        >
            <svg
                    aria-hidden="true"
                    class="size-6"
                    fill="none"
                    stroke="currentColor"
                    stroke-linecap="round"
                    stroke-width="1.75"
                    viewBox="0 0 24 24"
            >
                {#if open}
                    <path d="M6 6l12 12M18 6L6 18"/>
                {:else}
                    <path d="M4 6h16M4 12h16M4 18h16"/>
                {/if}
            </svg>
        </button>

    </nav>

    <!-- Mobile navigation -->
    <div class="hidden tablet:block" id="mobile-navigation">
        {#if open}
            <nav
                    aria-label="Mobile navigation"
                    transition:slide={{ duration: 180 }}
                    class="flex flex-col gap-2 border-t
                       border-line bg-panel px-6 py-4"
            >
                {#each links as link}
                    <a
                            href={link.href}
                            onclick={() => open = false}
                            aria-current={isActive(link.href) ? 'page' : undefined}
                            class={[
                            'rounded-lg px-4 py-3 text-sm font-medium transition-colors',
                            isActive(link.href)
                                ? 'bg-primary-soft text-primary-active'
                                : 'text-muted hover:bg-surface hover:text-heading'
                        ]}
                    >
                        {link.label}
                    </a>
                {/each}
            </nav>
        {/if}
    </div>

</header>
