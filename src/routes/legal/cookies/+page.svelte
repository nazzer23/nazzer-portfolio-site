<script>
    import {getContext} from 'svelte';
    import PageSeo from '#lib/components/PageSeo.svelte';

    const company = getContext('company');
    const title = 'Cookie Policy';
    const description = 'How nazzer.dev uses cookies and browser storage.';
</script>

<PageSeo {title} {description}/>

<header class="space-y-3">
    <h1 class="section-title">{title}</h1>
    <p>The portfolio uses optional Google Analytics cookies to measure visits and use of the site. They are only set if
        you accept them.</p>
</header>

<section class="space-y-3">
    <h2 class="text-lg font-semibold text-heading">Analytics cookies</h2>
    <p>With your permission, Google Analytics 4 can set two first-party cookies. <code>_ga</code> distinguishes
        visitors. <code>_ga_&lt;container-id&gt;</code> keeps track of the visit. Google’s default expiry is two years
        for both cookies, although browsers can shorten it. The final expiry depends on the site’s analytics settings.
    </p>
</section>

<section class="space-y-3">
    <h2 class="text-lg font-semibold text-heading">Managing your choice</h2>
    <p>You can accept or reject analytics cookies in the banner shown on your first visit. To change your decision, select
        Cookie Settings at the bottom of any page. If you reject after accepting, the site stops using Google Analytics
        and deletes its cookies.</p>
    <p>The site keeps your choice in your browser’s local storage so it can honour it on later visits. You can also block
        or remove cookies in your browser settings.</p>
</section>

<section class="space-y-3">
    <h2 class="text-lg font-semibold text-heading">Links to other websites</h2>
    <p>Other websites may use cookies when you follow a link from this portfolio. Check their cookie policies for
        details.</p>
</section>

<p>See the <a class="policy-link" href="/legal/privacy">Privacy Policy</a> for how we handle personal information. For
    questions about cookies, email <a class="policy-link" href={`mailto:${company.legalEmail}`}>{company.legalEmail}</a>.
</p>
