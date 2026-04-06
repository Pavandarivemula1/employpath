<script lang="ts">
  import AppLayout from '$lib/components/AppLayout.svelte';
  import {
    LayoutDashboard, Users, UserMinus, Filter, GaugeCircle, Activity,
    TrendingUp, LineChart, PieChart, PenTool, LayoutTemplate, BrainCircuit
  } from 'lucide-svelte';

  let { children } = $props();

  const navItems = [
    { href: '/analytics/dashboard',     label: 'Analytics Dashboard',  icon: LayoutDashboard },
    { href: '/analytics/headcount',     label: 'Headcount Analytics',  icon: Users },
    { href: '/analytics/retention',     label: 'Retention Analysis',   icon: UserMinus },
    { href: '/analytics/hiring',        label: 'Hiring Efficiency',    icon: Filter },
    { href: '/analytics/productivity',  label: 'Productivity Suite',   icon: GaugeCircle },
    { href: '/analytics/utilization',   label: 'Utilization & Time',   icon: Activity },
    { href: '/analytics/salary',        label: 'Salary Benchmarking',  icon: TrendingUp },
    { href: '/analytics/forecasting',   label: 'Workforce Forecasting',icon: LineChart },
    { href: '/analytics/diversity',     label: 'Diversity Analytics',  icon: PieChart },
    { href: '/analytics/custom',        label: 'Custom Reports',       icon: PenTool },
    { href: '/analytics/hr-dashboards', label: 'HR Layouts',           icon: LayoutTemplate },
    { href: '/analytics/ai',            label: 'AI Intelligence',      icon: BrainCircuit },
  ];
</script>

<AppLayout
  moduleName="Intelligence"
  moduleSubtitle="Data Analytics"
  {navItems}
  accentColor="#d946ef"
>
  {@render children?.()}
</AppLayout>
