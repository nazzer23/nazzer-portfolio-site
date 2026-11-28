<script lang="ts">
    import type {Snippet} from 'svelte';

    let {variant = 'info', children}: {
        variant?: 'info' | 'success' | 'warning' | 'danger';
        children: Snippet
    } = $props();
</script>
<span class="badge" class:badge-info={variant === 'info'} class:badge-success={variant === 'success'}
      class:badge-warning={variant === 'warning'} class:badge-danger={variant === 'danger'}>{@render children()}</span>
