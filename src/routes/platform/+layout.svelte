<script lang="ts">
  import AppLayout from '$lib/components/AppLayout.svelte';
  import {
    LayoutDashboard, Building2, CreditCard, UsersRound, ShieldAlert,
    Network, Store, TerminalSquare, Settings2, HardDriveUpload, Scale, ToggleLeft
  } from 'lucide-svelte';

  let { children } = $props();

  const navItems = [
    { href: '/platform/dashboard',     label: 'Platform Overview',     icon: LayoutDashboard },
    { href: '/platform/organizations', label: 'Organization Tenants',  icon: Building2 },
    { href: '/platform/billing',       label: 'Subscription & Billing',icon: CreditCard },
    { href: '/platform/users',         label: 'Global Authentications',icon: UsersRound },
    { href: '/platform/security',      label: 'Root Security',         icon: ShieldAlert },
    { href: '/platform/api',           label: 'Root Integrations',     icon: Network },
    { href: '/platform/marketplace',   label: 'App Store Core',        icon: Store },
    { href: '/platform/logs',          label: 'System Audit Logs',     icon: TerminalSquare },
    { href: '/platform/settings',      label: 'Platform Core Config',  icon: Settings2 },
    { href: '/platform/backups',       label: 'Data Sync & Recovery',  icon: HardDriveUpload },
    { href: '/platform/compliance',    label: 'Platform Compliance',   icon: Scale },
    { href: '/platform/features',      label: 'Feature Flag Toggles',  icon: ToggleLeft },
  ];
</script>

<AppLayout
  moduleName="EmployPath Root"
  moduleSubtitle="Platform Admin"
  {navItems}
  accentColor="#18181b"
>
  {@render children?.()}
</AppLayout>
