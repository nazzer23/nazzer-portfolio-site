<script lang="ts">
	import {resolve} from '$app/paths';
	import type {ErrorProps} from '$types';

	const {error}: ErrorProps = $props();

    const messages: Partial<Record<number, { title: string; description: string }>> = {
        401: {
            title: 'Sign-in required',
            description: 'You need to sign in to view this page.'
        },
        403: {
            title: 'Access denied',
            description: 'You don’t have permission to view this page.'
        },
        404: {
            title: 'Page not found',
            description: 'Check the address or return to the homepage.'
        },
        429: {
            title: 'Too many requests',
            description: 'Wait a moment and try again.'
        },
        503: {
            title: 'Site temporarily unavailable',
            description: 'Try again in a few minutes.'
        }
    };

    const message = $derived(messages[error.status] ?? {
        title: 'This page couldn’t load',
        description: error.status >= 500
            ? 'Try again in a moment.'
            : 'Check the address or return to the homepage.'
    });
</script>

<svelte:head>
    <title>{error.status} | {message.title}</title>
</svelte:head>

<section class="site-section" aria-labelledby="error-title">
    <div class="site-container site-container--narrow">
        <div class="content-panel content-panel--spacious section-heading section-heading--centered">
            <h1 id="error-title" class="hero-title">{message.title} <span>({error.status})</span></h1>
            <p class="section-description">{message.description}</p>
            <div class="hero-actions">
                <a class="btn btn-primary" href={resolve('/')}>Back to home</a>
            </div>
        </div>
    </div>
</section>
