<script lang="ts">
  import AppLayout from '$lib/components/AppLayout.svelte';
  import {
    LayoutDashboard, Users, UserSquare2, Network, Building2, Briefcase,
    Files, History, Activity, Sliders, BarChart3, KeyRound
  } from 'lucide-svelte';

  let { children } = $props();

  const navItems = [
    { href: '/hris/dashboard',     label: 'Dashboard',            icon: LayoutDashboard },
    { href: '/hris/directory',     label: 'Employee Directory',   icon: Users },
    { href: '/hris/profiles',      label: 'Employee Profiles',    icon: UserSquare2 },
    { href: '/hris/org-chart',     label: 'Organizational Chart', icon: Network },
    { href: '/hris/departments',   label: 'Departments',          icon: Building2 },
    { href: '/hris/roles',         label: 'Roles & Positions',    icon: Briefcase },
    { href: '/hris/documents',     label: 'Employee Documents',   icon: Files },
    { href: '/hris/history',       label: 'Employment History',   icon: History },
    { href: '/hris/status',        label: 'Employee Status',      icon: Activity },
    { href: '/hris/custom-fields', label: 'Custom Fields',        icon: Sliders },
    { href: '/hris/reports',       label: 'HR Reports',           icon: BarChart3 },
    { href: '/hris/permissions',   label: 'Access & Permissions', icon: KeyRound },
  ];
</script>

<AppLayout
  moduleName="HRIS"
  moduleSubtitle="Core Data Hub"
  {navItems}
  accentColor="#06b6d4"
>
  {@render children?.()}
</AppLayout>
