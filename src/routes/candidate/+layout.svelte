<script lang="ts">
  import AppLayout from '$lib/components/AppLayout.svelte';
  import { LayoutDashboard, FolderUp, FileCheck2, MessageSquare } from 'lucide-svelte';

  let { children } = $props();

  const navItems = [
    { href: '/candidate/dashboard', label: 'My Applications',   icon: LayoutDashboard },
    { href: '/candidate/documents', label: 'My Documents',      icon: FolderUp },
    { href: '/candidate/offer',     label: 'Offer Review',      icon: FileCheck2 },
    { href: '/candidate/messages',  label: 'Recruiter Inbox',   icon: MessageSquare },
  ];
</script>

<AppLayout
  moduleName="Applicant Hub"
  moduleSubtitle="Candidate Portal"
  {navItems}
  accentColor="#d97706"
>
  {@render children?.()}
</AppLayout>
