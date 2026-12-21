<script>
    import {page} from '$app/state';
    import {getContext} from 'svelte';
    import {openConsentBanner} from '#lib/analytics.svelte.js';

    const company = getContext('company');
</script>

<footer class="site-footer">
    <div class="site-container footer-inner">
        <div>
            <p class="font-medium text-ink">&copy; {company.name}</p>
            <p>Registered in England and Wales, no. {company.registrationNumber}</p>
        </div>
        <div class="md:text-right">
            <nav aria-label="Legal" class="footer-links">
                <a class="footer-link" href="/legal/terms"
                   aria-current={page.url.pathname === '/legal/terms' ? 'page' : undefined}>Terms of Service</a>
                <a class="footer-link" href="/legal/privacy"
                   aria-current={page.url.pathname === '/legal/privacy' ? 'page' : undefined}>Privacy</a>
                <a class="footer-link" href="/legal/cookies"
                   aria-current={page.url.pathname === '/legal/cookies' ? 'page' : undefined}>Cookies</a>
                <button class="footer-link cursor-pointer" onclick={openConsentBanner} type="button">Cookie Settings</button>
            </nav>
            <p>
                Made by <a class="footer-link items-start pb-0" href="https://elbah.group/">Elbah Group</a>
            </p>
        </div>
    </div>
</footer>
