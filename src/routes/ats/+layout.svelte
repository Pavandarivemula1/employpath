<script lang="ts">
  import AppLayout from '$lib/components/AppLayout.svelte';
  import {
    LayoutDashboard, Briefcase, Users, FileText,
    Calendar, MessageSquare, UserPlus, Database, FileBadge,
    PieChart, Boxes, Home
  } from 'lucide-svelte';

  let { children } = $props()

  const navItems = [
    { href: '/ats',              label: 'ATS Home',         icon: Home,            exact: true },
    { href: '/ats/dashboard',    label: 'Dashboard',        icon: LayoutDashboard  },
    { href: '/ats/jobs',         label: 'Job Listings',     icon: Briefcase        },
    { href: '/ats/applications', label: 'Applications',     icon: Users,  badge: '12' },
    { href: '/ats/resume-analysis', label: 'Resume Analyzer', icon: FileText       },
    { href: '/ats/interviews',   label: 'Interviews',       icon: Calendar         },
    { href: '/ats/communication',label: 'Communication',    icon: MessageSquare    },
    { href: '/ats/referrals',    label: 'Referrals',        icon: UserPlus         },
    { href: '/ats/talent-pool',  label: 'Talent Pool',      icon: Database         },
    { href: '/ats/offers',       label: 'Offers',           icon: FileBadge        },
    { href: '/ats/analytics',    label: 'Analytics',        icon: PieChart         },
    { href: '/ats/integrations', label: 'Integrations',     icon: Boxes            },
  ];
</script>

<AppLayout
  moduleName="Talent ATS"
  moduleSubtitle="Acquisition Suite"
  {navItems}
>
  {@render children?.()}
</AppLayout>
