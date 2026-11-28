<script>
    import {getContext} from 'svelte';
    import PageSeo from '#lib/components/PageSeo.svelte';

    const company = getContext('company');
    const title = 'Privacy Policy';
    const description = 'How nazzer.dev handles website visits and correspondence, and how to exercise your privacy rights.';
</script>

<PageSeo {title} {description}/>

<header class="space-y-3">
    <h1 class="section-title">{title}</h1>
    <p>{company.name} operates nazzer.dev and is the data controller for the personal information covered by this
        policy. The portfolio has no contact forms or user accounts.</p>
</header>

<section class="space-y-3">
    <h2 class="text-lg font-semibold text-heading">Visiting the site</h2>
    <p>When you load a page, your browser sends technical information, such as your IP address, to our hosting provider.
        We have a legitimate interest in delivering the site, keeping it secure and diagnosing faults. The hosting
        provider may record request information for those purposes.</p>
</section>

<section class="space-y-3">
    <h2 class="text-lg font-semibold text-heading">Google Analytics</h2>
    <p>Google Analytics is planned for this site. Once enabled, we will use it with your consent to understand which
        pages people visit and how they use the portfolio. Google Analytics can receive information about pages viewed,
        referral sources, browser and device type, and approximate location.</p>
    <p>The <a class="policy-link" href="/legal/cookies">Cookie Policy</a> explains analytics cookies and how consent
        will be managed. Google explains <a class="policy-link"
                                            href="https://policies.google.com/technologies/partner-sites">how it uses
            information from sites that use its services</a>.</p>
</section>

<section class="space-y-3">
    <h2 class="text-lg font-semibold text-heading">Contacting us</h2>
    <p>If you write to us, we use the information you provide to deal with your enquiry. Our legitimate interest is
        responding to correspondence. We also use that information when we need to meet a legal obligation, such as
        handling a request about your personal data. We keep correspondence for as long as we need it to deal with the
        matter or meet a legal requirement.</p>
</section>

<section class="space-y-3">
    <h2 class="text-lg font-semibold text-heading">Who receives information</h2>
    <p>Our hosting and email providers process information to deliver those services. Google will receive analytics
        information from visitors who consent once analytics is enabled. We may disclose information to authorities when
        the law requires it.</p>
</section>

<section class="space-y-3">
    <h2 class="text-lg font-semibold text-heading">Your rights</h2>
    <p>Depending on the circumstances, you can ask to access, correct or erase your personal information, restrict or
        object to its use, or receive a portable copy. You can withdraw consent at any time where we rely on it.</p>
    <p>To make a privacy enquiry, exercise a right or raise a complaint, email <a class="policy-link"
                                                                                  href={`mailto:${company.legalEmail}`}>{company.legalEmail}</a>.
        You can also <a class="policy-link" href="https://ico.org.uk/make-a-complaint/">complain to the Information
            Commissioner’s Office</a>.</p>
</section>

<section class="space-y-3">
    <h2 class="text-lg font-semibold text-heading">Other websites</h2>
    <p>Linked websites, including LinkedIn and the products featured here, have their own privacy notices.</p>
</section>
