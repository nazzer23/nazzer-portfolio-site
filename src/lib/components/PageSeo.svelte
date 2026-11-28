<script>
    import {page} from '$app/state';

    let {title, description} = $props();

    const siteName = 'Ben Vernazza';
    const siteOrigin = new URL(import.meta.env.VITE_SITE_URL || 'https://nazzer.dev').origin;
    const imageUrl = new URL('/1679908639838.jpg', siteOrigin).href;
    const fullTitle = $derived(`${title} | ${siteName}`);
    const canonical = $derived(`${siteOrigin}${page.url.pathname}`);
</script>

<svelte:head>
    <title>{fullTitle}</title>
    <meta name="description" content={description}/>
    <link rel="canonical" href={canonical}/>
    <meta property="og:type" content="website"/>
    <meta property="og:site_name" content={siteName}/>
    <meta property="og:title" content={fullTitle}/>
    <meta property="og:description" content={description}/>
    <meta property="og:url" content={canonical}/>
    <meta property="og:image" content={imageUrl}/>
    <meta property="og:image:alt" content={`Portrait of ${siteName}`}/>
    <meta name="twitter:card" content="summary"/>
</svelte:head>
