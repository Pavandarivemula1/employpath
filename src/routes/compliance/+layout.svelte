<script lang="ts">
  import AppLayout from '$lib/components/AppLayout.svelte';
  import {
    LayoutDashboard, Scale, FileText, FolderLock, FileSignature, Landmark,
    Network, AlertTriangle, GraduationCap, BarChart3, Settings
  } from 'lucide-svelte';

  let { children } = $props();

  const navItems = [
    { href: '/compliance/dashboard',  label: 'Dashboard',             icon: LayoutDashboard },
    { href: '/compliance/tracker',    label: 'Regulatory Tracker',    icon: Scale },
    { href: '/compliance/policy',     label: 'Policy Management',     icon: FileText },
    { href: '/compliance/documents',  label: 'Legal Documents',       icon: FolderLock },
    { href: '/compliance/contracts',  label: 'Contract Compliance',   icon: FileSignature },
    { href: '/compliance/filings',    label: 'Government Filings',    icon: Landmark },
    { href: '/compliance/audit',      label: 'Audit Logs',            icon: Network },
    { href: '/compliance/incidents',  label: 'Incident Reporting',    icon: AlertTriangle },
    { href: '/compliance/training',   label: 'Compliance Training',   icon: GraduationCap },
    { href: '/compliance/reports',    label: 'Reports & Analytics',   icon: BarChart3 },
    { href: '/compliance/settings',   label: 'Policies & Settings',   icon: Settings },
  ];
</script>

<AppLayout
  moduleName="Compliance"
  moduleSubtitle="Legal Automation"
  {navItems}
  accentColor="#475569"
>
  {@render children?.()}
</AppLayout>
