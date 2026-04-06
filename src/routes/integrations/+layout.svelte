<script lang="ts">
  import AppLayout from '$lib/components/AppLayout.svelte';
  import {
    LayoutDashboard, Store, Link, Calculator, MessageSquare, ShieldCheck,
    CalendarDays, Landmark, Webhook, RefreshCw, ActivitySquare, Settings
  } from 'lucide-svelte';

  let { children } = $props();

  const navItems = [
    { href: '/integrations/dashboard',     label: 'Integrations Dashboard', icon: LayoutDashboard },
    { href: '/integrations/marketplace',   label: 'Marketplace',            icon: Store },
    { href: '/integrations/connected',     label: 'Connected Apps',         icon: Link },
    { href: '/integrations/accounting',    label: 'Accounting Adapters',    icon: Calculator },
    { href: '/integrations/communication', label: 'Communication Hubs',     icon: MessageSquare },
    { href: '/integrations/identity',      label: 'Identity & Access',      icon: ShieldCheck },
    { href: '/integrations/calendar',      label: 'Calendar & Scheduling',  icon: CalendarDays },
    { href: '/integrations/banking',       label: 'Payroll & Banking',      icon: Landmark },
    { href: '/integrations/api',           label: 'Developer API',          icon: Webhook },
    { href: '/integrations/sync',          label: 'Data Sync Automation',   icon: RefreshCw },
    { href: '/integrations/logs',          label: 'Logs & Monitoring',      icon: ActivitySquare },
    { href: '/integrations/settings',      label: 'Global Settings',        icon: Settings },
  ];
</script>

<AppLayout
  moduleName="Connections"
  moduleSubtitle="API Integrations"
  {navItems}
  accentColor="#06b6d4"
>
  {@render children?.()}
</AppLayout>
