<script lang="ts">
  import AppLayout from '$lib/components/AppLayout.svelte';
  import { LayoutDashboard, ScrollText, ShieldCheck } from 'lucide-svelte';

  let { children } = $props();

  const navItems = [
    { href: '/contractor/dashboard',   label: 'Invoices & Payments',  icon: LayoutDashboard },
    { href: '/contractor/agreements',  label: 'Work Agreements',      icon: ScrollText },
    { href: '/contractor/compliance',  label: 'Compliance & Tax',     icon: ShieldCheck },
  ];
</script>

<AppLayout
  moduleName="Freelancer Hub"
  moduleSubtitle="Contractor Portal"
  {navItems}
  accentColor="#7e22ce"
>
  {@render children?.()}
</AppLayout>
