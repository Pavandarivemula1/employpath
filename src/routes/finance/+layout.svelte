<script lang="ts">
  import AppLayout from '$lib/components/AppLayout.svelte';
  import { LayoutDashboard, HandCoins, LineChart, Scale } from 'lucide-svelte';

  let { children } = $props();

  const navItems = [
    { href: '/finance/dashboard',   label: 'Finance Overview',       icon: LayoutDashboard },
    { href: '/finance/payroll',     label: 'Payroll Management',     icon: HandCoins },
    { href: '/finance/financial',   label: 'Financial Management',   icon: LineChart },
    { href: '/finance/compliance',  label: 'Tax & Compliance',       icon: Scale },
  ];
</script>

<AppLayout
  moduleName="Treasury"
  moduleSubtitle="Finance Team"
  {navItems}
  accentColor="#15803d"
>
  {@render children?.()}
</AppLayout>
