<script>
    import {setContext} from 'svelte';
    import './layout.css';
    import favicon from '#lib/assets/favicon.svg';

    import NavBar from '#lib/components/NavBar.svelte';
    import Footer from "#lib/components/Footer.svelte";
    import ConsentBanner from '#lib/components/ConsentBanner.svelte';
    import {initialiseAnalytics} from '#lib/analytics.svelte.js';

    let {children} = $props();

    initialiseAnalytics();

    setContext('company', {
        name: 'Nazzer Development Limited',
        registrationNumber: '15957846',
        registeredOffice: '3rd Floor, 86–90 Paul Street, London, EC2A 4NE, United Kingdom',
        legalEmail: 'legal@nazzer.dev'
    });
</script>

<svelte:head>
    <link href={favicon} rel="icon"/>
</svelte:head>

<div class="flex min-h-screen flex-col bg-canvas text-ink">

    <NavBar/>

    <main class="flex-1">
        {@render children()}
    </main>

    <Footer/>

    <ConsentBanner/>

</div>
