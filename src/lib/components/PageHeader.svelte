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

  let btnClass = $derived('bg-blue-600 hover:bg-blue-700 shadow-md shadow-blue-600/20 text-white font-medium border border-transparent');
  let iconBg = $derived('bg-blue-50 text-blue-600 border border-blue-100 shadow-sm');
</script>

<div class="bg-white/95 backdrop-blur-md border-b border-slate-200 px-6 sm:px-8 py-5 sm:py-6 sticky top-0 z-40 shrink-0">
  <div class="max-w-7xl mx-auto">
    {#if breadcrumb}
      <nav class="flex flex-wrap items-center gap-1.5 text-xs font-bold uppercase tracking-widest text-slate-400 mb-3 sm:mb-4">
        {#each breadcrumb as crumb, i}
          {#if i > 0}<span class="text-slate-300">/</span>{/if}
          <a href={crumb.href} class="hover:text-blue-600 transition-colors">{crumb.label}</a>
        {/each}
      </nav>
    {/if}
    <div class="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
      <div class="flex flex-col sm:flex-row sm:items-center gap-4 sm:gap-6 flex-1">
        <div class="w-14 h-14 sm:w-16 sm:h-16 rounded-[1.25rem] {iconBg} flex items-center justify-center shrink-0">
          <Icon size={28} />
        </div>
        <div>
          <h1 class="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight leading-none mb-1.5">{title}</h1>
          {#if subtitle}
            <p class="text-sm font-semibold text-slate-500 max-w-2xl text-balance">{subtitle}</p>
          {/if}
        </div>
      </div>
      <div class="flex items-center flex-wrap gap-3 w-full lg:w-auto shrink-0 border-t lg:border-t-0 border-slate-100 pt-5 lg:pt-0">
        {#if secondaryAction}
          {#if secondaryAction.href}
            <a href={secondaryAction.href} class="flex-1 lg:flex-auto flex justify-center text-center px-4 sm:px-6 py-2.5 rounded-xl font-bold text-sm bg-white border border-slate-200 text-slate-700 hover:bg-slate-50 shadow-sm transition-all">
              {secondaryAction.label}
            </a>
          {:else}
            <button onclick={secondaryAction.onclick} class="flex-1 lg:flex-auto flex justify-center text-center px-4 sm:px-6 py-2.5 rounded-xl font-bold text-sm bg-white border border-slate-200 text-slate-700 hover:bg-slate-50 shadow-sm transition-all">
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
