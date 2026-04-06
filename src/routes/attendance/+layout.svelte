<script lang="ts">
  import AppLayout from '$lib/components/AppLayout.svelte';
  import {
    LayoutDashboard, LogIn, UserCircle, UsersRound, CalendarDays,
    AlertCircle, FileText, Settings, Blocks
  } from 'lucide-svelte';

  let { children } = $props();

  const navItems = [
    { href: '/attendance/dashboard',   label: 'Dashboard',              icon: LayoutDashboard },
    { href: '/attendance/check-in',    label: 'Check-In / Check-Out', icon: LogIn },
    { href: '/attendance/mine',        label: 'My Attendance',          icon: UserCircle },
    { href: '/attendance/team',        label: 'Team Attendance',        icon: UsersRound },
    { href: '/attendance/records',     label: 'Attendance Records',     icon: CalendarDays },
    { href: '/attendance/corrections', label: 'Attendance Corrections', icon: AlertCircle },
    { href: '/attendance/reports',     label: 'Reports',                icon: FileText },
    { href: '/attendance/policies',    label: 'Attendance Policies',    icon: Settings },
    { href: '/attendance/integrations',label: 'Integrations',           icon: Blocks },
  ];
</script>

<AppLayout
  moduleName="Attendance"
  moduleSubtitle="Time & Attendance"
  {navItems}
  accentColor="#f59e0b"
>
  {@render children?.()}
</AppLayout>
