<script lang="ts">
  import AppLayout from '$lib/components/AppLayout.svelte';
  import { LayoutDashboard, Users, UserCheck, BarChart3 } from 'lucide-svelte';

  let { children } = $props();

  const navItems = [
    { href: '/manager/dashboard',  label: 'Team Overview',       icon: LayoutDashboard },
    { href: '/manager/team',       label: 'Team Management',     icon: Users },
    { href: '/manager/employees',  label: 'Employee Management', icon: UserCheck },
    { href: '/manager/analytics',  label: 'Team Analytics',      icon: BarChart3 },
  ];
</script>

<AppLayout
  moduleName="Team Lead"
  moduleSubtitle="Manager"
  {navItems}
  accentColor="#059669"
>
  {@render children?.()}
</AppLayout>
