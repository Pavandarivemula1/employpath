<script lang="ts">
  interface Props {
    label: string;
    value: string;
    trend?: string;
    trendUp?: boolean;
    icon: any;
    color?: string;
    subtitle?: string;
  }
  let { label, value, trend, trendUp = true, icon: Icon, color = 'blue', subtitle }: Props = $props();

  let iconClass = $derived('bg-slate-50 text-slate-600 border border-slate-200');
</script>

<div class="bg-white rounded-[1.25rem] border border-slate-200 shadow-sm hover:shadow-md hover:border-slate-300 transition-all duration-300 p-5 flex items-start gap-4 group">
  <div class="w-11 h-11 rounded-xl {iconClass} flex items-center justify-center flex-shrink-0">
    <Icon size={22} />
  </div>
  <div class="flex-1 min-w-0">
    <p class="text-xs font-medium text-slate-500 uppercase tracking-wide mb-0.5">{label}</p>
    <p class="text-2xl font-bold text-slate-800 leading-tight">{value}</p>
    {#if subtitle}
      <p class="text-xs text-slate-400 mt-0.5">{subtitle}</p>
    {/if}
    {#if trend}
      <p class="text-xs font-semibold mt-1 {trendUp ? 'text-emerald-600' : 'text-red-500'}">
        {trendUp ? '' : ''} {trend}
      </p>
    {/if}
  </div>
</div>
