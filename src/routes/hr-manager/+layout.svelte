<script lang="ts">
  import AppLayout from '$lib/components/AppLayout.svelte';
  import {
    LayoutDashboard, UserPlus, Users, ClipboardList, Target, BarChart3
  } from 'lucide-svelte';

  let { children } = $props();

  const navItems = [
    { href: '/hr-manager/dashboard',   label: 'HR Overview',           icon: LayoutDashboard },
    { href: '/hr-manager/talent',      label: 'Talent Acquisition',    icon: UserPlus },
    { href: '/hr-manager/employees',   label: 'Employee Management',   icon: Users },
    { href: '/hr-manager/operations',  label: 'HR Operations',         icon: ClipboardList },
    { href: '/hr-manager/performance', label: 'Performance Management',icon: Target },
    { href: '/hr-manager/analytics',   label: 'HR Analytics',          icon: BarChart3 },
  ];
</script>

<AppLayout
  moduleName="People First"
  moduleSubtitle="HR Manager"
  {navItems}
  accentColor="#0891b2"
>
  {@render children?.()}
</AppLayout>
