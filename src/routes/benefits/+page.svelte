<script lang="ts">
  import {
    Heart, Landmark, TrendingUp, Gift, DollarSign,
    ShieldPlus, Briefcase, Plus, Check, ChevronRight
  } from 'lucide-svelte';
  import MetricCard from '$lib/components/MetricCard.svelte';
  import StatusBadge from '$lib/components/StatusBadge.svelte';
  import PageHeader from '$lib/components/PageHeader.svelte';

  const metrics = [
    { label: 'Benefits Enrolled',   value: '318', subtitle: '93% participation rate',       icon: Heart,       color: 'pink'    },
    { label: 'Total Benefits Cost',  value: '$86K',trend: 'per month', trendUp: true,        icon: DollarSign,  color: 'emerald' },
    { label: 'Claims This Month',    value: '147', trend: 'vs 131 last month', trendUp: true, icon: ShieldPlus,  color: 'blue'    },
    { label: 'Reimbursements Pending',value: '23', subtitle: 'Total $8,400',                icon: Gift,        color: 'amber'   },
  ];

  const benefitPlans = [
    {
      id: 'health', title: 'Health Insurance', provider: 'Blue Cross Blue Shield',
      icon: Heart, color: 'pink', enrolled: 312, total: 342, cost: '$520/mo',
      coverage: 'Individual + Family', deductible: '$1,000',
      features: ['Dental', 'Vision', 'Mental Health', 'Rx Coverage'],
      enrolled_pct: 91
    },
    {
      id: '401k', title: '401(k) Retirement', provider: 'Fidelity Investments',
      icon: Landmark, color: 'indigo', enrolled: 298, total: 342, cost: '4% match',
      coverage: 'Up to 4% employer match', deductible: '',
      features: ['Traditional 401k', 'Roth IRA', 'Employer Match', 'Vesting: 3yr'],
      enrolled_pct: 87
    },
    {
      id: 'stock', title: 'Stock Options (ISO)', provider: 'Carta',
      icon: TrendingUp, color: 'violet', enrolled: 124, total: 150, cost: 'Strike: $12.40',
      coverage: 'ISO options + RSUs for senior staff', deductible: '4yr vest, 1yr cliff',
      features: ['4-year vesting', '90-day exercise', 'RSUs for lead+', 'Carta dashboard'],
      enrolled_pct: 83
    },
    {
      id: 'perks', title: 'Employee Perks Program', provider: 'Compt',
      icon: Gift, color: 'amber', enrolled: 335, total: 342, cost: '$200/year',
      coverage: 'Spending account for wellness / tech', deductible: '',
      features: ['Home office setup', 'Gym & Wellness', 'Learning budget', 'Meal delivery'],
      enrolled_pct: 98
    },
  ];

  const colorMap: Record<string, string> = {
    pink:   'bg-pink-100 text-pink-700',
    indigo: 'bg-indigo-100 text-indigo-700',
    violet: 'bg-violet-100 text-violet-700',
    amber:  'bg-amber-100 text-amber-700',
  };
  const barMap: Record<string, string> = {
    pink:   'bg-pink-500', indigo: 'bg-indigo-500',
    violet: 'bg-violet-500', amber: 'bg-amber-500',
  };

  const reimbursements = $state([
    { emp:'James Kim',    type:'Home Office', amount:'$483', date:'Apr 1, 2026', status:'Pending'   },
    { emp:'Lena Fischer', type:'Learning',    amount:'$299', date:'Apr 1, 2026', status:'Approved'  },
    { emp:'Yuki Tanaka',  type:'Wellness',    amount:'$150', date:'Mar 28, 2026',status:'Pending'   },
    { emp:'Priya Sharma', type:'Travel',      amount:'$1,245',date:'Mar 25, 2026',status:'Approved' },
    { emp:'Alex Torres',  type:'Equipment',   amount:'$856', date:'Mar 20, 2026',status:'Approved'  },
  ]);
</script>

<svelte:head>
  <title>Benefits & Compensation  EmployPath</title>
</svelte:head>

<div class="bg-slate-50 min-h-screen">
  <PageHeader
    title="Benefits & Compensation"
    subtitle="Health insurance, retirement, stock options, perks, and reimbursements"
    icon={Heart}
    color="pink"
    breadcrumb={[{ label: 'EmployPath', href: '/' }, { label: 'Benefits', href: '/benefits' }]}
    primaryAction={{ label: 'Open Enrollment' }}
    secondaryAction={{ label: 'Configure Plans' }}
  />

  <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">

    <!-- Metrics -->
    <div class="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
      {#each metrics as m}
        <MetricCard label={m.label} value={m.value} trend={m.trend} trendUp={m.trendUp} icon={m.icon} color={m.color} subtitle={m.subtitle} />
      {/each}
    </div>

    <!-- Benefit Plan Cards -->
    <div class="grid grid-cols-1 md:grid-cols-2 gap-5 mb-6">
      {#each benefitPlans as plan}
        <div class="bg-white rounded-2xl border border-slate-200 hover:border-pink-200 shadow-sm hover:shadow-md transition-all duration-200 p-5">
          <div class="flex items-start gap-3 mb-4">
            <div class="w-11 h-11 rounded-xl {colorMap[plan.color]} flex items-center justify-center flex-shrink-0">
              <plan.icon size={20} />
            </div>
            <div class="flex-1">
              <div class="flex items-center justify-between">
                <h3 class="font-bold text-slate-800">{plan.title}</h3>
                <span class="text-xs font-semibold text-slate-500">{plan.cost}</span>
              </div>
              <p class="text-xs text-slate-400">{plan.provider}</p>
            </div>
          </div>

          <!-- Enrollment bar -->
          <div class="mb-3">
            <div class="flex justify-between text-xs mb-1">
              <span class="text-slate-500">Enrolled: <span class="font-semibold text-slate-700">{plan.enrolled}/{plan.total}</span></span>
              <span class="font-bold {plan.enrolled_pct >= 90 ? 'text-emerald-600' : 'text-blue-600'}">{plan.enrolled_pct}%</span>
            </div>
            <div class="h-2 bg-slate-100 rounded-full overflow-hidden">
              <div class="{barMap[plan.color]} h-full rounded-full" style="width: {plan.enrolled_pct}%"></div>
            </div>
          </div>

          <!-- Features -->
          <div class="flex flex-wrap gap-1.5">
            {#each plan.features as f}
              <span class="flex items-center gap-1 text-[11px] font-medium bg-slate-100 text-slate-600 px-2 py-0.5 rounded-md">
                <Check size={9} class="text-emerald-500" /> {f}
              </span>
            {/each}
          </div>

          <p class="text-xs text-slate-400 mt-3">Coverage: {plan.coverage}</p>
        </div>
      {/each}
    </div>

    <!-- Reimbursement Queue -->
    <div class="bg-white rounded-2xl border border-slate-200 shadow-sm p-5">
      <div class="flex items-center justify-between mb-4">
        <div>
          <h2 class="font-semibold text-slate-800">Reimbursement Queue</h2>
          <p class="text-xs text-slate-400 mt-0.5">Pending employee expense claims</p>
        </div>
        <button class="flex items-center gap-1.5 text-sm font-semibold text-pink-700 bg-pink-50 hover:bg-pink-100 px-3.5 py-2 rounded-xl transition-colors">
          <Plus size={14} /> New Claim
        </button>
      </div>
      <div class="overflow-x-auto">
        <table class="w-full text-sm">
          <thead>
            <tr class="bg-slate-50 border-b border-slate-100 text-xs font-semibold text-slate-400 uppercase tracking-wide">
              {#each ['Employee','Type','Amount','Date','Status',''] as h}
                <th class="text-left px-4 py-3 whitespace-nowrap">{h}</th>
              {/each}
            </tr>
          </thead>
          <tbody class="divide-y divide-slate-100">
            {#each reimbursements as r}
              <tr class="hover:bg-slate-50 transition-colors">
                <td class="px-4 py-3.5 font-medium text-slate-800">{r.emp}</td>
                <td class="px-4 py-3.5 text-slate-600">{r.type}</td>
                <td class="px-4 py-3.5 font-bold text-emerald-700">{r.amount}</td>
                <td class="px-4 py-3.5 text-slate-400 text-xs">{r.date}</td>
                <td class="px-4 py-3.5"><StatusBadge status={r.status} /></td>
                <td class="px-4 py-3.5">
                  <button class="text-xs font-medium text-pink-600 hover:text-pink-500 transition-colors">Review</button>
                </td>
              </tr>
            {/each}
          </tbody>
        </table>
      </div>
    </div>
  </div>
</div>
