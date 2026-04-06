<script lang="ts">
  import AppLayout from '$lib/components/AppLayout.svelte';
  import {
    LayoutDashboard, Target, CalendarClock, ActivitySquare, Users, MessageSquareHeart,
    Award, TrendingUp, AlertTriangle, BarChart3, Settings
  } from 'lucide-svelte';

  let { children } = $props();

  const navItems = [
    { href: '/performance/dashboard',  label: 'Dashboard',             icon: LayoutDashboard },
    { href: '/performance/goals',      label: 'Goal Management',       icon: Target },
    { href: '/performance/cycles',     label: 'Review Cycles',         icon: CalendarClock },
    { href: '/performance/reviews',    label: 'Performance Reviews',   icon: ActivitySquare },
    { href: '/performance/feedback',   label: '360° Feedback',         icon: Users },
    { href: '/performance/continuous', label: 'Continuous Feedback',   icon: MessageSquareHeart },
    { href: '/performance/scorecards', label: 'Scorecards',            icon: Award },
    { href: '/performance/promotions', label: 'Promotions & Appraisals', icon: TrendingUp },
    { href: '/performance/pip',        label: 'Improvement Plans',     icon: AlertTriangle },
    { href: '/performance/reports',    label: 'Reports & Analytics',   icon: BarChart3 },
    { href: '/performance/settings',   label: 'Settings',              icon: Settings },
  ];
</script>

<AppLayout
  moduleName="Performance"
  moduleSubtitle="Talent Strategy"
  {navItems}
  accentColor="#8b5cf6"
>
  {@render children?.()}
</AppLayout>
