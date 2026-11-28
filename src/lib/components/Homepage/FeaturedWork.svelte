<script>
    import SectionHeading from "#lib/components/SectionHeading.svelte";
    import ProjectCard from "#lib/components/ProjectCard.svelte";

    const projects = [
        {
            title: "Sentinel By Elbah Group | Uptime and Observability Platform",
            description: "Sentinel shows teams how their websites, APIs and servers are running, what’s changed and what needs attention",
            tags: [
                "SaaS",
                "Monitoring",
                "Observability",
            ],
            href: "https://www.senti.solutions/",
            status: "Launched"
        },
        {
            title: "BeBooked",
            description: "BeBooked helps businesses take bookings, manage availability and automate confirmations and reminders.",
            tags: [
                "SaaS",
                "Reservations",
                "Event Management",
            ],
            href: "https://www.bebooked.co.uk/",
            status: "Launched"
        },
    ];
</script>

<section class="site-section site-section--alternate">
    <div class="site-container section-content">
        <SectionHeading
                title="Featured Work"
                description="A look at the products I’ve built and continue to develop."
        />
        <div class="content-grid">
            {#each projects as project}
                <ProjectCard
                        title={project.title}
                        description={project.description}
                        tags={project.tags}
                        href={project.href}
                        status={project.status}
                />
            {/each}
        </div>
    </div>
</section>
