<script>
    import {getContext} from 'svelte';
    import PageSeo from '#lib/components/PageSeo.svelte';

    const company = getContext('company');
    const title = 'Terms of Service';
    const description = 'Terms for using the nazzer.dev portfolio, including website content and links to other services.';
</script>

<PageSeo {title} {description}/>

<header class="space-y-3">
    <h1 class="section-title">{title}</h1>
    <p>These terms apply to your use of nazzer.dev, Ben Vernazza’s portfolio website.</p>
</header>

<section class="space-y-3">
    <h2 class="text-lg font-semibold text-heading">Who runs this site</h2>
    <p>{company.name} operates this site. The company is registered in England and Wales under
        number {company.registrationNumber}. Its registered office is {company.registeredOffice}.</p>
</section>

<section class="space-y-3">
    <h2 class="text-lg font-semibold text-heading">Using this site</h2>
    <p>You may browse the site and share links to its pages. You must not introduce malicious code, attempt unauthorised
        access or disrupt the site. We may change or withdraw content and cannot guarantee that the site will always be
        available.</p>
</section>

<section class="space-y-3">
    <h2 class="text-lg font-semibold text-heading">Intellectual property</h2>
    <p>The site’s text, images and branding belong to their respective rights holders. Ask the relevant owner for
        permission before reproducing material unless the law or a licence allows you to reuse it.</p>
</section>

<section class="space-y-3">
    <h2 class="text-lg font-semibold text-heading">Linked websites and services</h2>
    <p>The portfolio links to other websites, including the products it features. Any terms for using those products or
        websites apply separately.</p>
</section>

<section class="space-y-3">
    <h2 class="text-lg font-semibold text-heading">Liability and governing law</h2>
    <p>The portfolio provides general information. Nothing in these terms limits your statutory rights or excludes
        liability where the law prohibits it. The laws of England and Wales govern these terms, subject to any mandatory
        protections that apply where you live.</p>
</section>

<p>For questions about these terms, email <a class="policy-link"
                                             href={`mailto:${company.legalEmail}`}>{company.legalEmail}</a>.</p>
