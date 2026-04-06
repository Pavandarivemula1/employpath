<script lang="ts">
  interface NavItem {
    href: string;
    label: string;
    icon: any;
    badge?: string | number;
    exact?: boolean;
  }
  interface Props {
    items: NavItem[];
    currentPath: string;
    color?: string;
  }
  let { items, currentPath, color = 'blue' }: Props = $props();

  let activeClass = $derived('text-blue-700 bg-blue-50 border-l-2 border-blue-600 font-semibold shadow-sm');
</script>

<nav class="flex flex-col gap-0.5">
  {#each items as item}
    {@const isActive = item.exact ? currentPath === item.href : (currentPath === item.href || currentPath.startsWith(item.href + '/'))}
    <a
      href={item.href}
      class="flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-sm font-medium transition-all duration-150
        {isActive ? activeClass : 'text-slate-600 hover:text-slate-900 hover:bg-slate-100'}"
    >
      <item.icon size={17} class="flex-shrink-0" />
      <span class="flex-1">{item.label}</span>
      {#if item.badge}
        <span class="text-[10px] font-bold bg-slate-200 text-slate-600 rounded-full px-1.5 py-0.5 leading-none">{item.badge}</span>
      {/if}
    </a>
  {/each}
</nav>
