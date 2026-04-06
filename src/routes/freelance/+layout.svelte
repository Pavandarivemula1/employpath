<script lang="ts">
  import AppLayout from '$lib/components/AppLayout.svelte';
  import {
    LayoutDashboard, FolderKanban, Search, UserCircle, FileText,
    FileCheck2, MonitorSmartphone, Wallet, ShieldAlert, Star,
    BadgeCheck, UserCog, Building2, BarChart3, Sparkles
  } from 'lucide-svelte';

  let { children } = $props();

  const navItems = [
    { href: '/freelance/dashboard',   label: 'Marketplace Hub',     icon: LayoutDashboard },
    { href: '/freelance/projects',    label: 'Project Management',  icon: FolderKanban },
    { href: '/freelance/discover',    label: 'Browse Freelancers',  icon: Search },
    { href: '/freelance/profile',     label: 'My Profile',          icon: UserCircle },
    { href: '/freelance/proposals',   label: 'Proposals',           icon: FileText },
    { href: '/freelance/contracts',   label: 'Contracts',           icon: FileCheck2 },
    { href: '/freelance/workspace',   label: 'Workspace',           icon: MonitorSmartphone },
    { href: '/freelance/payments',    label: 'Payments',            icon: Wallet },
    { href: '/freelance/disputes',    label: 'Disputes',            icon: ShieldAlert },
    { href: '/freelance/reviews',     label: 'Reviews',             icon: Star },
    { href: '/freelance/compliance',  label: 'Compliance',          icon: BadgeCheck },
    { href: '/freelance/freelancer',  label: 'Freelancer Hub',      icon: UserCog },
    { href: '/freelance/client',      label: 'Client Hub',          icon: Building2 },
    { href: '/freelance/analytics',   label: 'Analytics',           icon: BarChart3 },
    { href: '/freelance/ai',          label: 'AI Matching',         icon: Sparkles },
  ];
</script>

<AppLayout
  moduleName="Freelance Market"
  moduleSubtitle="Marketplace Portal"
  {navItems}
  accentColor="#7c3aed"
>
  {@render children?.()}
</AppLayout>
