<script lang="ts">
  import AppLayout from '$lib/components/AppLayout.svelte';
  import {
    LayoutDashboard, PlusCircle, History, WalletCards, CheckCircle2,
    CalendarDays, FolderOpen, Settings, Palmtree, BarChart3
  } from 'lucide-svelte';

  let { children } = $props();

  const navItems = [
    { href: '/leave/dashboard', label: 'Dashboard',           icon: LayoutDashboard },
    { href: '/leave/apply',     label: 'Apply Leave',         icon: PlusCircle },
    { href: '/leave/mine',      label: 'My Leave Requests',   icon: History },
    { href: '/leave/balance',   label: 'Leave Balance',       icon: WalletCards },
    { href: '/leave/approvals', label: 'Leave Approvals',     icon: CheckCircle2 },
    { href: '/leave/calendar',  label: 'Team Leave Calendar', icon: CalendarDays },
    { href: '/leave/records',   label: 'Leave Records',       icon: FolderOpen },
    { href: '/leave/policies',  label: 'Leave Policies',      icon: Settings },
    { href: '/leave/holidays',  label: 'Holiday Calendar',    icon: Palmtree },
    { href: '/leave/reports',   label: 'Leave Reports',       icon: BarChart3 },
  ];
</script>

<AppLayout
  moduleName="Time Off"
  moduleSubtitle="Leave Management"
  {navItems}
  accentColor="#6366f1"
>
  {@render children?.()}
</AppLayout>
