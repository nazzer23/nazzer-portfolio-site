<script>
    import HeroSection from "#lib/components/Homepage/HeroSection.svelte";
    import FeaturedWork from "#lib/components/Homepage/FeaturedWork.svelte";
    import PageSeo from '#lib/components/PageSeo.svelte';
    import ProfessionalExperience from "#lib/components/Homepage/ProfessionalExperience.svelte";

    const title = 'Software Engineer';
    const description = 'I build and maintain software, including Sentinel for uptime monitoring and BeBooked for reservations.';
</script>

<PageSeo {title} {description}/>

<HeroSection/>

<FeaturedWork/>

<ProfessionalExperience/>