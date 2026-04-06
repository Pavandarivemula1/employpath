<script lang="ts">
  import AppLayout from '$lib/components/AppLayout.svelte';
  import { LayoutDashboard, GitMerge, MessageSquare, BarChart3 } from 'lucide-svelte';

  let { children } = $props();

  const navItems = [
    { href: '/recruiter/dashboard',     label: 'Recruitment Overview', icon: LayoutDashboard },
    { href: '/recruiter/hiring',        label: 'Hiring & Pipeline',    icon: GitMerge },
    { href: '/recruiter/communication', label: 'Candidate Comms',      icon: MessageSquare },
    { href: '/recruiter/reports',       label: 'Recruitment Reports',  icon: BarChart3 },
  ];
</script>

<AppLayout
  moduleName="Talent Scout"
  moduleSubtitle="Recruiter"
  {navItems}
  accentColor="#7c3aed"
>
  {@render children?.()}
</AppLayout>
