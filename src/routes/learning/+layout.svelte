<script lang="ts">
  import AppLayout from '$lib/components/AppLayout.svelte';
  import {
    LayoutDashboard, Layers, LibraryBig, PenTool, ClipboardList, TrendingUp,
    Star, Award, CheckSquare, BarChart, Sparkles, Settings
  } from 'lucide-svelte';

  let { children } = $props();

  const navItems = [
    { href: '/learning/dashboard',     label: 'Learning Dashboard',   icon: LayoutDashboard },
    { href: '/learning/programs',      label: 'Training Programs',    icon: Layers },
    { href: '/learning/library',       label: 'Course Library',       icon: LibraryBig },
    { href: '/learning/management',    label: 'Course Management',    icon: PenTool },
    { href: '/learning/assignments',   label: 'Training Assignments', icon: ClipboardList },
    { href: '/learning/progress',      label: 'Learning Progress',    icon: TrendingUp },
    { href: '/learning/skills',        label: 'Skill Development',    icon: Star },
    { href: '/learning/certifications',label: 'Certifications',       icon: Award },
    { href: '/learning/assessments',   label: 'Learning Assessments', icon: CheckSquare },
    { href: '/learning/reports',       label: 'Reports & Analytics',  icon: BarChart },
    { href: '/learning/ai',            label: 'AI Career Pathing',    icon: Sparkles },
    { href: '/learning/settings',      label: 'Learning Settings',    icon: Settings },
  ];
</script>

<AppLayout
  moduleName="Academia"
  moduleSubtitle="Internal L&D"
  {navItems}
  accentColor="#f59e0b"
>
  {@render children?.()}
</AppLayout>
