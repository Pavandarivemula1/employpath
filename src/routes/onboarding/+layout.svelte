<script lang="ts">
  import AppLayout from '$lib/components/AppLayout.svelte';
  import {
    LayoutDashboard, UserPlus, FileArchive, FolderOpen, ShieldCheck, PenTool,
    Workflow, Laptop, GraduationCap, Book, Handshake, Key,
    CheckSquare, CheckCircle2
  } from 'lucide-svelte';

  let { children } = $props();

  const navItems: Array<{href: string, label: string, icon: any, exact?: boolean}> = [
    { href: '/onboarding/dashboard',    label: 'Dashboard',             icon: LayoutDashboard  },
    { href: '/onboarding/registration', label: 'New Hire Registration', icon: UserPlus         },
    { href: '/onboarding/information',  label: 'Employee Information',  icon: FileArchive      },
    { href: '/onboarding/documents',    label: 'Document Submission',   icon: FolderOpen       },
    { href: '/onboarding/verification', label: 'Identity Verification', icon: ShieldCheck      },
    { href: '/onboarding/contracts',    label: 'Contract Signing',      icon: PenTool          },
    { href: '/onboarding/workflow',     label: 'Workflow Manager',      icon: Workflow         },
    { href: '/onboarding/equipment',    label: 'Equipment Allocation',  icon: Laptop           },
    { href: '/onboarding/training',     label: 'Training Assignment',   icon: GraduationCap    },
    { href: '/onboarding/policy',       label: 'Policy Acknowledgment', icon: Book             },
    { href: '/onboarding/welcome',      label: 'Welcome Portal',        icon: Handshake        },
    { href: '/onboarding/access',       label: 'Access Setup',          icon: Key              },
    { href: '/onboarding/progress',     label: 'Progress Tracker',      icon: CheckSquare      },
    { href: '/onboarding/approval',     label: 'HR Approval',           icon: CheckCircle2     },
  ];

</script>

<AppLayout
  moduleName="Onboarding"
  moduleSubtitle="Employee Suite"
  {navItems}
>
  {@render children?.()}
</AppLayout>
