<script>
    import PageSeo from '#lib/components/PageSeo.svelte';
    import ProfessionalExperience from '#lib/components/Homepage/ProfessionalExperience.svelte';

    const title = 'About';
    const description = 'Read about my work as a software developer at iCede and Elbah Group, and explore my side projects on GitHub.';
</script>

<PageSeo {title} {description}/>

<section class="hero site-section site-section--alternate" aria-labelledby="about-title">
    <div class="site-container split-layout">
        <div class="split-layout__content">
            <h1 class="hero-title" id="about-title">About me</h1>
            <div class="mt-5 space-y-4 text-base leading-relaxed">
                <p>
                    I’m Ben Vernazza, a software developer based in the UK.
                </p>
                <p>
                    I like working on a feature from the screen someone uses through to the database and deployment.
                    I favour straightforward designs and automate the jobs I’d otherwise have to do over and over.
                </p>
            </div>
        </div>

        <div class="split-layout__media">
            <img class="hero-image" src="/1679908639838.jpg" alt="Portrait of Ben Vernazza" width="400" height="400"/>
        </div>
    </div>
</section>

<ProfessionalExperience newest/>

<div class="site-section site-section--alternate">
    <div class="site-container content-grid">
        <section class="content-panel flex flex-col gap-4 p-6 sm:p-8" aria-labelledby="side-projects">
            <h2 class="section-title" id="side-projects">Side projects</h2>
            <p class="section-description">
                On GitHub you’ll find a Node.js Spotify playlist generator, a C# game server and earlier versions
                of this site in Laravel and Svelte.
            </p>
            <a class="btn btn-secondary mt-auto self-start" href="https://github.com/nazzer23?tab=repositories">
                Explore my GitHub repositories
            </a>
        </section>

        <section class="content-panel flex flex-col gap-4 p-6 sm:p-8" aria-labelledby="get-in-touch">
            <h2 class="section-title" id="get-in-touch">Get in touch</h2>
            <p class="section-description">
                For collaborations or project enquiries, send a message on LinkedIn.
            </p>
            <a class="btn btn-primary mt-auto self-start" href="https://www.linkedin.com/in/nazzer23/">
                Connect on LinkedIn
            </a>
        </section>
    </div>
</div>
