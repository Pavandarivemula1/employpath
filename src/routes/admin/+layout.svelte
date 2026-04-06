<script lang="ts">
  import AppLayout from '$lib/components/AppLayout.svelte';
  import {
    LayoutDashboard, Users, UserPlus, FileSpreadsheet, HandCoins, Clock,
    CalendarOff, Target, HeartHandshake, GraduationCap, Scale, BarChart3,
    LineChart, Network, Settings, ShieldAlert
  } from 'lucide-svelte';

  let { children } = $props();

  const navItems = [
    { href: '/admin/dashboard',        label: 'Admin Hub',           icon: LayoutDashboard },
    { href: '/hris/dashboard',         label: 'Workforce (HRIS)',    icon: Users },
    { href: '/ats/dashboard',          label: 'Talent Acquisition',  icon: UserPlus },
    { href: '/onboarding/dashboard',   label: 'Employee Onboarding', icon: FileSpreadsheet },
    { href: '/payroll/dashboard',      label: 'Payroll Management',  icon: HandCoins },
    { href: '/attendance/dashboard',   label: 'Attendance Tracking', icon: Clock },
    { href: '/leave/dashboard',        label: 'Leave Management',    icon: CalendarOff },
    { href: '/performance/dashboard',  label: 'Performance Goals',   icon: Target },
    { href: '/benefits/dashboard',     label: 'Benefits & Comp',     icon: HeartHandshake },
    { href: '/learning/dashboard',     label: 'Learning & Dev',      icon: GraduationCap },
    { href: '/compliance/dashboard',   label: 'Compliance & Legal',  icon: Scale },
    { href: '/analytics/dashboard',    label: 'Workforce Analytics', icon: BarChart3 },
    { href: '/admin/finance',          label: 'Finance & Expense',   icon: LineChart },
    { href: '/integrations/dashboard', label: 'Integrations & API',  icon: Network },
    { href: '/admin/settings',         label: 'Global Settings',     icon: Settings },
    { href: '/admin/security',         label: 'Security & Access',   icon: ShieldAlert },
  ];
</script>

<AppLayout
  moduleName="Command Center"
  moduleSubtitle="Organization Admin"
  {navItems}
  accentColor="#4f46e5"
>
  {@render children?.()}
</AppLayout>
