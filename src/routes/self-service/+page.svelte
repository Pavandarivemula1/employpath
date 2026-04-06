<script lang="ts">
  import {
    User, Download, CalendarOff, Receipt, Lock,
    CheckCircle, Edit, Bell, FileText, ChevronRight, Clock
  } from 'lucide-svelte';
  import StatusBadge from '$lib/components/StatusBadge.svelte';
  import PageHeader from '$lib/components/PageHeader.svelte';

  const payslips = [
    { period:'March 2026',   gross:'$13,500', tax:'$3,037', net:'$10,463', date:'Mar 31, 2026', status:'Paid' },
    { period:'February 2026',gross:'$13,500', tax:'$3,037', net:'$10,463', date:'Feb 28, 2026', status:'Paid' },
    { period:'January 2026', gross:'$13,500', tax:'$3,037', net:'$10,463', date:'Jan 31, 2026', status:'Paid' },
    { period:'December 2025',gross:'$14,200', tax:'$3,195', net:'$11,005', date:'Dec 31, 2025', status:'Paid' },
  ];

  let activeSection = $state<'payslips'|'leave'|'details'|'expenses'|'performance'>('payslips');

  // Personal Details Form
  let details = $state({
    name: 'Jordan Smith',
    email: 'jordan.smith@company.com',
    phone: '+1 (415) 555-0182',
    address: '742 Market St, San Francisco, CA 94102',
    emergencyContact: 'Taylor Smith  +1 (415) 555-0900',
    bankAccount: '4521 (Checking, Chase)',
  });
  let editMode = $state(false);

  const leaveRequests = $state([
    { type:'Annual Leave',  from:'Apr 10', to:'Apr 14', days:5, status:'Pending',  reason:'Family vacation' },
    { type:'Sick Leave',    from:'Mar 31', to:'Apr 1',  days:2, status:'Approved', reason:'Flu'             },
  ]);

  const expenseClaims = $state([
    { desc:'Home Office  Ergonomic Chair', cat:'Equipment', amount:'$349', date:'Apr 1, 2026',  status:'Pending'  },
    { desc:'Learning  TypeScript Course',  cat:'Learning',  amount:'$49',  date:'Mar 28, 2026', status:'Approved' },
    { desc:'Conference  FrontendConf 2026',cat:'Travel',    amount:'$895', date:'Mar 20, 2026', status:'Approved' },
  ]);

  const perfGoals = [
    { goal:'Launch mobile onboarding v2', progress:65, status:'In Progress' },
    { goal:'TypeScript migration  100%',  progress:88, status:'In Progress' },
    { goal:'Mentor 2 junior engineers',    progress:100,status:'Completed'   },
  ];

  const navItems = [
    { id:'payslips',    label:' Pay & Payslips'    },
    { id:'leave',       label:' Leave Requests'    },
    { id:'details',     label:' Personal Details'  },
    { id:'expenses',    label:' Expense Claims'    },
    { id:'performance', label:'My Performance'    },
  ];
</script>

<svelte:head>
  <title>Employee Self-Service  EmployPath</title>
</svelte:head>

<div class="bg-slate-50 min-h-screen">
  <PageHeader
    title="Employee Self-Service"
    subtitle="Manage your payslips, leave, details, and expenses"
    icon={User}
    color="blue"
    breadcrumb={[{ label: 'EmployPath', href: '/' }, { label: 'Self-Service', href: '/self-service' }]}
  />

  <div class="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
    <!-- Employee Profile header -->
    <div class="bg-white rounded-2xl border border-slate-200 shadow-sm p-5 mb-6 flex items-center gap-4">
      <div class="w-16 h-16 rounded-2xl bg-gradient-to-br from-blue-500 to-teal-400 text-white text-xl font-bold flex items-center justify-center shadow-md flex-shrink-0">JS</div>
      <div class="flex-1">
        <h2 class="font-bold text-slate-800 text-lg">Jordan Smith</h2>
        <p class="text-sm text-slate-500">Senior Frontend Engineer · Engineering · EP-0042</p>
        <p class="text-xs text-slate-400 mt-0.5">San Francisco, CA · Joined Jan 2024</p>
      </div>
      <div class="hidden sm:flex flex-col items-end gap-1">
        <span class="text-xs bg-emerald-100 text-emerald-700 font-semibold px-2.5 py-0.5 rounded-full">Active</span>
        <span class="text-xs text-slate-400">Annual: $162,000</span>
      </div>
    </div>

    <div class="grid grid-cols-1 lg:grid-cols-4 gap-6">
      <!-- Sidebar Nav -->
      <div class="bg-white rounded-2xl border border-slate-200 shadow-sm p-3 h-fit">
        <nav class="flex flex-col gap-0.5">
          {#each navItems as item}
            <button
              onclick={() => activeSection = item.id as typeof activeSection}
              class="text-left px-3.5 py-2.5 rounded-xl text-sm font-medium transition-all duration-150
                {activeSection === item.id ? 'bg-blue-50 text-blue-700 border-l-2 border-blue-600' : 'text-slate-600 hover:bg-slate-50 hover:text-slate-800'}"
            >{item.label}</button>
          {/each}
        </nav>
      </div>

      <!-- Main Content -->
      <div class="lg:col-span-3">

        <!-- Payslips -->
        {#if activeSection === 'payslips'}
          <div class="bg-white rounded-2xl border border-slate-200 shadow-sm p-5">
            <h2 class="font-semibold text-slate-800 mb-4">Pay History & Payslips</h2>
            <div class="flex flex-col gap-3">
              {#each payslips as p}
                <div class="flex items-center gap-4 p-4 rounded-xl border border-slate-100 hover:border-blue-200 hover:bg-blue-50/20 transition-all group">
                  <div class="w-10 h-10 rounded-xl bg-emerald-100 text-emerald-600 flex items-center justify-center flex-shrink-0">
                    <FileText size={18} />
                  </div>
                  <div class="flex-1">
                    <p class="font-semibold text-slate-800">{p.period}</p>
                    <p class="text-xs text-slate-400">Gross: {p.gross} · Tax: {p.tax} · <span class="font-semibold text-emerald-700">Net: {p.net}</span></p>
                  </div>
                  <div class="text-right">
                    <StatusBadge status={p.status} />
                    <p class="text-xs text-slate-400 mt-1">{p.date}</p>
                  </div>
                  <button class="p-2 rounded-lg text-slate-400 group-hover:text-blue-600 group-hover:bg-blue-100 transition-all">
                    <Download size={15} />
                  </button>
                </div>
              {/each}
            </div>
          </div>

        <!-- Leave Requests -->
        {:else if activeSection === 'leave'}
          <div class="bg-white rounded-2xl border border-slate-200 shadow-sm p-5">
            <div class="flex items-center justify-between mb-4">
              <h2 class="font-semibold text-slate-800">My Leave Requests</h2>
              <button class="bg-blue-600 hover:bg-blue-500 text-white text-xs font-semibold px-3.5 py-2 rounded-xl transition-colors shadow-sm">
                + Apply for Leave
              </button>
            </div>
            <div class="flex flex-col gap-3">
              {#each leaveRequests as req}
                <div class="p-4 rounded-xl border border-slate-100 bg-slate-50 hover:border-slate-200 transition-all">
                  <div class="flex items-center justify-between mb-1">
                    <p class="font-semibold text-slate-800">{req.type}</p>
                    <StatusBadge status={req.status} />
                  </div>
                  <p class="text-xs text-slate-500">{req.from}  {req.to} ({req.days} days) · {req.reason}</p>
                </div>
              {/each}
            </div>
          </div>

        <!-- Personal Details -->
        {:else if activeSection === 'details'}
          <div class="bg-white rounded-2xl border border-slate-200 shadow-sm p-5">
            <div class="flex items-center justify-between mb-5">
              <h2 class="font-semibold text-slate-800">Personal Details</h2>
              <button onclick={() => editMode = !editMode} class="flex items-center gap-1.5 text-sm font-medium border border-slate-200 px-3 py-1.5 rounded-xl hover:border-blue-300 hover:text-blue-600 transition-all">
                <Edit size={13} /> {editMode ? 'Cancel' : 'Edit'}
              </button>
            </div>
            <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {#each Object.entries(details) as [key, value]}
                <div>
                  <label for="field-{key}" class="text-xs font-semibold text-slate-400 uppercase tracking-wide mb-1 block">{key.replace(/([A-Z])/g,' $1').trim()}</label>
                  {#if editMode && key !== 'bankAccount'}
                    <input id="field-{key}" class="w-full text-sm text-slate-800 border border-slate-200 focus:border-blue-400 focus:ring-2 focus:ring-blue-100 rounded-xl px-3.5 py-2.5 outline-none transition-all" value={value} />
                  {:else}
                    <p class="text-sm text-slate-700 py-1.5 flex items-center gap-1.5">
                      {#if key === 'bankAccount'}<Lock size={12} class="text-slate-400" />{/if}
                      {value}
                    </p>
                  {/if}
                </div>
              {/each}
            </div>
            {#if editMode}
              <button class="mt-5 bg-blue-600 hover:bg-blue-500 text-white font-semibold px-5 py-2.5 rounded-xl transition-colors shadow-sm text-sm">
                Save Changes
              </button>
            {/if}
          </div>

        <!-- Expense Claims -->
        {:else if activeSection === 'expenses'}
          <div class="bg-white rounded-2xl border border-slate-200 shadow-sm p-5">
            <div class="flex items-center justify-between mb-4">
              <h2 class="font-semibold text-slate-800">My Expense Claims</h2>
              <button class="bg-blue-600 hover:bg-blue-500 text-white text-xs font-semibold px-3.5 py-2 rounded-xl transition-colors shadow-sm">+ Submit Claim</button>
            </div>
            <div class="flex flex-col gap-3">
              {#each expenseClaims as claim}
                <div class="flex items-center gap-3 p-4 rounded-xl border border-slate-100 hover:border-slate-200 transition-all">
                  <div class="w-9 h-9 rounded-xl bg-slate-100 flex items-center justify-center flex-shrink-0">
                    <Receipt size={16} class="text-slate-500" />
                  </div>
                  <div class="flex-1 min-w-0">
                    <p class="text-sm font-semibold text-slate-800 truncate">{claim.desc}</p>
                    <p class="text-xs text-slate-400">{claim.cat} · {claim.date}</p>
                  </div>
                  <p class="font-bold text-slate-800">{claim.amount}</p>
                  <StatusBadge status={claim.status} />
                </div>
              {/each}
            </div>
          </div>

        <!-- Performance -->
        {:else if activeSection === 'performance'}
          <div class="bg-white rounded-2xl border border-slate-200 shadow-sm p-5">
            <h2 class="font-semibold text-slate-800 mb-4">My Goals & Performance</h2>
            <div class="flex flex-col gap-4">
              {#each perfGoals as g}
                <div class="p-4 rounded-xl border border-slate-100 bg-slate-50">
                  <div class="flex items-center justify-between mb-2">
                    <p class="text-sm font-semibold text-slate-800">{g.goal}</p>
                    <StatusBadge status={g.status} />
                  </div>
                  <div class="h-2.5 bg-slate-200 rounded-full overflow-hidden">
                    <div class="{g.progress === 100 ? 'bg-emerald-500' : 'bg-blue-500'} h-full rounded-full" style="width: {g.progress}%"></div>
                  </div>
                  <p class="text-xs text-right text-slate-400 mt-1">{g.progress}%</p>
                </div>
              {/each}
            </div>
          </div>
        {/if}
      </div>
    </div>
  </div>
</div>
