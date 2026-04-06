<script lang="ts">
  import AppLayout from '$lib/components/AppLayout.svelte';
  import {
    LayoutDashboard, Users, Construction, Calculator, FileText,
    Receipt, TrendingDown, Gift, Briefcase, CheckCircle2,
    Landmark, PieChart, ShieldCheck, Settings
  } from 'lucide-svelte';

  let { children } = $props();

  const navItems = [
    { href: '/payroll/dashboard',      label: 'Dashboard',                icon: LayoutDashboard },
    { href: '/payroll/profiles',       label: 'Employee Salary Profiles', icon: Users },
    { href: '/payroll/builder',        label: 'Salary Structure Builder', icon: Construction },
    { href: '/payroll/processing',     label: 'Payroll Processing',       icon: Calculator },
    { href: '/payroll/payslips',       label: 'Payslips',                 icon: FileText },
    { href: '/payroll/taxes',          label: 'Tax Management',           icon: Receipt },
    { href: '/payroll/deductions',     label: 'Deductions',               icon: TrendingDown },
    { href: '/payroll/bonuses',        label: 'Bonuses & Incentives',     icon: Gift },
    { href: '/payroll/contractors',    label: 'Contractor Payments',      icon: Briefcase },
    { href: '/payroll/approvals',      label: 'Payroll Approvals',        icon: CheckCircle2 },
    { href: '/payroll/payments',       label: 'Payment Processing',       icon: Landmark },
    { href: '/payroll/reports',        label: 'Payroll Reports',          icon: PieChart },
    { href: '/payroll/compliance',     label: 'Compliance',               icon: ShieldCheck },
    { href: '/payroll/settings',       label: 'Payroll Settings',         icon: Settings },
  ];
</script>

<AppLayout
  moduleName="Payroll"
  moduleSubtitle="Compensation Suite"
  {navItems}
  accentColor="#059669"
>
  {@render children?.()}
</AppLayout>
