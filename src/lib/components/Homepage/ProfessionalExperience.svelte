<script lang="ts">
    import SectionHeading from "#lib/components/SectionHeading.svelte";
    import Timeline from "#lib/components/Timeline.svelte";

    let {newest = false, alternate = false}: { newest?: boolean; alternate?: boolean } = $props();

    const experience = [
        {
            date: '2020',
            title: 'My first Commercial Project',
            subtitle: 'Freelance Project',
            description: 'I built a service monitoring tool for a game studio - this planted the idea of what would eventually become Sentinel.'
        },
        {
            date: '2020 to 2022',
            title: 'Bachelors of Science in Computer Science',
            subtitle: 'University of Central Lancashire',
            description: 'I studied at Wigan & Leigh College on a University of Central Lancashire programme and earned a 2:1.'
        },
        {
            date: '2022 to 2024',
            title: 'Junior Software Developer',
            subtitle: 'ATTAIN Group Limited',
            description: 'I joined ATTAIN Group Limited after university as a software developer on an in-house project within the FinTech Space around Sanction Compliance. I also worked on client projects on a range of things between WordPress, Laravel and Infrastructure.',
        },
        {
            date: '2023 to present',
            title: 'Co-Founder',
            subtitle: 'Elbah Group Limited',
            description: 'Me and Kyle started Elbah Group Limited with the goal of taking our combined knowledge within the tech industry to take what we enjoy doing and pushing it to new bounds.',
            current: true
        },
        {
            date: '2024 to present',
            title: 'Senior Software Developer',
            subtitle: 'iCede Solutions Limited',
            description: 'I currently develop iCede - the company’s main product. It helps insurers in different countries work together on multinational insurance programmes.',
            current: true
        }
    ];

    const items = $derived(newest ? [...experience].reverse() : experience);
</script>

<section class="site-section" class:site-section--alternate={alternate}>
    <div class="site-container section-content">
        <SectionHeading
                description="A look at my journey through software engineering and product development."
                title="Professional Experience"
        />

        <Timeline items={items}/>
    </div>
</section>
