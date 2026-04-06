<script lang="ts">
  import AppLayout from '$lib/components/AppLayout.svelte';
  import {
    LayoutDashboard, CalendarOff, Target, WalletCards, GraduationCap, Megaphone
  } from 'lucide-svelte';

  let { children } = $props();

  const navItems = [
    { href: '/employee/dashboard',       label: 'My Dashboard',          icon: LayoutDashboard },
    { href: '/employee/leave',           label: 'Leave & Attendance',    icon: CalendarOff },
    { href: '/employee/performance',     label: 'My Performance',        icon: Target },
    { href: '/employee/expenses',        label: 'Expenses & Benefits',   icon: WalletCards },
    { href: '/employee/learning',        label: 'Learning & Growth',     icon: GraduationCap },
    { href: '/employee/communications',  label: 'Company Updates',       icon: Megaphone },
  ];
</script>

<AppLayout
  moduleName="My Space"
  moduleSubtitle="Employee"
  {navItems}
  accentColor="#0284c7"
>
  {@render children?.()}
</AppLayout>
