<script lang="ts">
  interface Props {
    title: string;
    subtitle?: string;
    icon: any;
    color?: string;
    primaryAction?: { label: string; href?: string; onclick?: () => void };
    secondaryAction?: { label: string; href?: string; onclick?: () => void };
    breadcrumb?: { label: string; href: string }[];
  }
  let {
    title, subtitle, icon: Icon, color = 'blue',
    primaryAction, secondaryAction, breadcrumb
  }: Props = $props();

  let btnClass = $derived('bg-[var(--color-accent)] hover:bg-[var(--color-accent-glow)] shadow-md text-white font-medium border border-transparent');
  let iconBg = $derived('bg-[var(--color-accent-soft)] text-[var(--color-accent)] border border-[var(--color-border)] shadow-sm');
</script>

<div class="bg-[var(--color-white)] border-b border-[var(--color-border)] px-6 sm:px-8 py-5 sm:py-6 sticky top-0 z-40 shrink-0">
  <div class="max-w-7xl mx-auto">
    {#if breadcrumb}
      <nav class="flex flex-wrap items-center gap-1.5 text-xs font-bold uppercase tracking-widest text-[var(--color-ink-muted)] mb-3 sm:mb-4">
        {#each breadcrumb as crumb, i}
          {#if i > 0}<span class="text-[var(--color-border-dark)]">/</span>{/if}
          <a href={crumb.href} class="hover:text-[var(--color-accent)] transition-colors">{crumb.label}</a>
        {/each}
      </nav>
    {/if}
    <div class="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
      <div class="flex flex-col sm:flex-row sm:items-center gap-4 sm:gap-6 flex-1">
        <div class="w-14 h-14 sm:w-16 sm:h-16 rounded-[1.25rem] {iconBg} flex items-center justify-center shrink-0">
          <Icon size={28} />
        </div>
        <div>
          <h1 class="text-2xl sm:text-3xl font-black text-[var(--color-ink)] tracking-tight leading-none mb-1.5">{title}</h1>
          {#if subtitle}
            <p class="text-sm font-semibold text-[var(--color-ink-soft)] max-w-2xl text-balance">{subtitle}</p>
          {/if}
        </div>
      </div>
      <div class="flex items-center flex-wrap gap-3 w-full lg:w-auto shrink-0 border-t lg:border-t-0 border-[var(--color-border)] pt-5 lg:pt-0">
        {#if secondaryAction}
          {#if secondaryAction.href}
            <a href={secondaryAction.href} class="flex-1 lg:flex-auto flex justify-center text-center px-4 sm:px-6 py-2.5 rounded-xl font-bold text-sm bg-white border border-[var(--color-border-dark)] text-[var(--color-ink-soft)] hover:bg-[var(--color-surface)] shadow-sm transition-all">
              {secondaryAction.label}
            </a>
          {:else}
            <button onclick={secondaryAction.onclick} class="flex-1 lg:flex-auto flex justify-center text-center px-4 sm:px-6 py-2.5 rounded-xl font-bold text-sm bg-white border border-[var(--color-border-dark)] text-[var(--color-ink-soft)] hover:bg-[var(--color-surface)] shadow-sm transition-all">
              {secondaryAction.label}
            </button>
          {/if}
        {/if}
        {#if primaryAction}
          {#if primaryAction.href}
            <a href={primaryAction.href} class="w-full sm:w-auto flex justify-center text-center px-5 sm:px-8 py-2.5 rounded-xl font-bold text-sm text-white {btnClass} shadow-lg active:scale-95 transition-all">
              {primaryAction.label}
            </a>
          {:else}
            <button onclick={primaryAction.onclick} class="w-full sm:w-auto flex justify-center text-center px-5 sm:px-8 py-2.5 rounded-xl font-bold text-sm text-white {btnClass} shadow-lg active:scale-95 transition-all">
              {primaryAction.label}
            </button>
          {/if}
        {/if}
      </div>
    </div>
  </div>
</div>

