<script lang="ts">
  import AppLayout from '$lib/components/AppLayout.svelte';
  import {
    LayoutDashboard, DollarSign, HeartPulse, ShieldPlus, PiggyBank,
    Gift, Receipt, CandlestickChart, PartyPopper, BarChart3, Settings
  } from 'lucide-svelte';

  let { children } = $props();

  const navItems = [
    { href: '/benefits/dashboard',  label: 'Dashboard',             icon: LayoutDashboard },
    { href: '/benefits/profiles',   label: 'Compensation Profiles', icon: DollarSign },
    { href: '/benefits/enrollment', label: 'Benefits Enrollment',   icon: HeartPulse },
    { href: '/benefits/health',     label: 'Health Insurance',      icon: ShieldPlus },
    { href: '/benefits/retirement', label: 'Retirement Plans',      icon: PiggyBank },
    { href: '/benefits/allowances', label: 'Allowances',            icon: Gift },
    { href: '/benefits/expenses',   label: 'Expense Reimbursements',icon: Receipt },
    { href: '/benefits/equity',     label: 'Stock Options & Equity',icon: CandlestickChart },
    { href: '/benefits/bonuses',    label: 'Bonus Programs',        icon: PartyPopper },
    { href: '/benefits/reports',    label: 'Reports & Analytics',   icon: BarChart3 },
    { href: '/benefits/settings',   label: 'Policies & Settings',   icon: Settings },
  ];
</script>

<AppLayout
  moduleName="Benefits"
  moduleSubtitle="Rewards & Perks"
  {navItems}
  accentColor="#10b981"
>
  {@render children?.()}
</AppLayout>
