<script lang="ts">
    import type {Snippet} from 'svelte';
    import type {HTMLButtonAttributes} from 'svelte/elements';

    type Props = HTMLButtonAttributes & { variant?: 'primary' | 'secondary' | 'ghost' | 'danger'; children?: Snippet };
    let {variant = 'primary', children, class: extra = '', type = 'button', ...rest}: Props = $props();

</script>
<button {...rest} {type} class={['btn', extra]} class:btn-primary={variant === 'primary'}
        class:btn-secondary={variant === 'secondary'} class:btn-ghost={variant === 'ghost'}
        class:btn-danger={variant === 'danger'}>
    {@render children?.()}
</button>
