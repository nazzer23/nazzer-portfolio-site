<script>
    import {analyticsConsent, Consent, saveConsent} from '#lib/analytics.svelte.js';
    import Button from '#lib/components/Button.svelte';
</script>

{#if analyticsConsent.isBannerOpen}
    <section aria-label="Analytics Cookies" class="sticky bottom-0 z-40 border-t border-line bg-panel">
        <div class="site-container flex flex-col gap-4 py-4 md:flex-row md:items-center md:justify-between">
            <p class="max-w-2xl text-sm leading-relaxed text-ink">
                We'd like to use Google Analytics cookies to see how people use this site. They're only set if you accept.
                <a class="policy-link" href="/legal/cookies">Read our Cookie Policy</a>.
            </p>
            <div class="flex shrink-0 gap-3">
                <Button class="flex-1" onclick={() => saveConsent(Consent.DENIED)} variant="secondary">Reject</Button>
                <Button class="flex-1" onclick={() => saveConsent(Consent.GRANTED)} variant="secondary">Accept</Button>
            </div>
        </div>
    </section>
{/if}
