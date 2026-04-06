<script lang="ts">
  import {
    Wallet, Receipt, CreditCard, DollarSign,
    ArrowUpRight, ArrowDownRight, Clock, CheckCircle, Plus, Download
  } from 'lucide-svelte';
  import MetricCard from '$lib/components/MetricCard.svelte';
  import StatusBadge from '$lib/components/StatusBadge.svelte';
  import PageHeader from '$lib/components/PageHeader.svelte';

  const metrics = [
    { label: 'Total Disbursed (MTD)', value: '$2.4M', trend: '+8.5% vs last month',  trendUp: true, icon: DollarSign,  color: 'green'   },
    { label: 'Expense Claims Open',   value: '47',    subtitle: 'Total $18,240',                    icon: Receipt,     color: 'amber'   },
    { label: 'Reimbursements Due',    value: '$8,420',subtitle: 'This week',                        icon: Wallet,      color: 'blue'    },
    { label: 'Payroll Financing',     value: '$0',    subtitle: 'No credit drawn',                  icon: CreditCard,  color: 'emerald' },
  ];

  const summary = [
    { label:'Salary Payments',      amount:'$1,840,000', pct:76, color:'bg-emerald-500', trend:'+5.2%',  up: true  },
    { label:'Benefits Costs',       amount:'$185,000',   pct:8,  color:'bg-blue-500',    trend:'+1.1%',  up: true  },
    { label:'Contractor Payments',  amount:'$152,000',   pct:6,  color:'bg-violet-500',  trend:'+3.8%',  up: true  },
    { label:'Bonuses & Incentives', amount:'$240,000',   pct:10, color:'bg-amber-500',   trend:'+22.4%', up: true  },
    { label:'Tax Withholdings',     amount:'$-432,000',  pct:18, color:'bg-red-500',     trend:'+4.1%',  up: true  },
  ];

  const expenses = $state([
    { id:1, emp:'James Kim',    cat:'Equipment',  desc:'MacBook Pro M3',              amount:'$2,499', date:'Apr 2, 2026',  status:'Pending',  receipt: true  },
    { id:2, emp:'Lena Fischer', cat:'Travel',     desc:'NYC  Berlin flights',         amount:'$1,245', date:'Apr 1, 2026',  status:'Approved', receipt: true  },
    { id:3, emp:'Yuki Tanaka',  cat:'Wellness',   desc:'Gym membership (annual)',      amount:'$480',   date:'Mar 30, 2026', status:'Approved', receipt: true  },
    { id:4, emp:'Alex Torres',  cat:'Software',   desc:'Figma Pro annual subscription',amount:'$144',   date:'Mar 28, 2026', status:'Pending',  receipt: false },
    { id:5, emp:'Sofia Reyes',  cat:'Learning',   desc:'AWS certification exam fee',   amount:'$300',   date:'Mar 25, 2026', status:'Approved', receipt: true  },
    { id:6, emp:'Marcus J.',    cat:'Conference', desc:'Data + AI Summit ticket',      amount:'$895',   date:'Mar 20, 2026', status:'Rejected', receipt: true  },
  ]);

  // Payroll-linked accounting entries
  const accountingEntries = [
    { date:'Apr 3, 2026',   description:'Payroll Remittance  April 2026', debit:'$2,412,000', credit:'',         account:'Payroll Expense' },
    { date:'Apr 3, 2026',   description:'Tax Withholding Payment  IRS',   debit:'$432,000',   credit:'',         account:'Tax Liability'   },
    { date:'Apr 3, 2026',   description:'Benefits Premium  BCBS',         debit:'$185,000',   credit:'',         account:'Benefits Expense' },
    { date:'Mar 31, 2026',  description:'March Payroll Reconciliation',     debit:'',          credit:'$2,387,000',account:'Cash & Bank'     },
  ];
</script>

<svelte:head>
  <title>Financial Infrastructure  EmployPath</title>
</svelte:head>

<div class="bg-slate-50 min-h-screen">
  <PageHeader
    title="Financial Infrastructure"
    subtitle="Payroll-linked accounting, expense management, and reimbursements"
    icon={Wallet}
    color="green"
    breadcrumb={[{ label: 'EmployPath', href: '/' }, { label: 'Finance', href: '/finance' }]}
    primaryAction={{ label: '+ Submit Expense' }}
    secondaryAction={{ label: 'Export Ledger' }}
  />

  <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">

    <!-- Metrics -->
    <div class="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
      {#each metrics as m}
        <MetricCard label={m.label} value={m.value} trend={m.trend} trendUp={m.trendUp} icon={m.icon} color={m.color} subtitle={m.subtitle} />
      {/each}
    </div>

    <div class="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
      <!-- Cost Breakdown -->
      <div class="bg-white rounded-2xl border border-slate-200 shadow-sm p-5">
        <h2 class="font-semibold text-slate-800 mb-4">Monthly Payroll Cost Breakdown</h2>
        <div class="flex flex-col gap-4">
          {#each summary as s}
            <div class="flex items-center gap-3">
              <div class="w-3 h-3 rounded-full {s.color} flex-shrink-0"></div>
              <div class="flex-1">
                <div class="flex justify-between mb-1">
                  <span class="text-sm font-medium text-slate-600">{s.label}</span>
                  <span class="text-sm font-bold text-slate-800">{s.amount}</span>
                </div>
                <div class="h-2 bg-slate-100 rounded-full overflow-hidden">
                  <div class="{s.color} h-full rounded-full" style="width: {s.pct}%"></div>
                </div>
              </div>
              <span class="flex items-center gap-0.5 text-xs font-semibold {s.up ? 'text-emerald-600' : 'text-red-500'} w-14 justify-end flex-shrink-0">
                {#if s.up}<ArrowUpRight size={11} />{:else}<ArrowDownRight size={11} />{/if}{s.trend}
              </span>
            </div>
          {/each}
        </div>
      </div>

      <!-- Payroll Financing CTA + Cash Position -->
      <div class="flex flex-col gap-4">
        <div class="bg-gradient-to-br from-green-600 to-emerald-500 rounded-2xl p-5 text-white shadow-lg">
          <h3 class="font-bold text-lg mb-1">Payroll Financing</h3>
          <p class="text-green-100 text-sm mb-4">Ensure on-time salary payments with our instant payroll credit facility. No interest for the first 30 days.</p>
          <div class="flex items-center gap-3">
            <div class="bg-white/20 rounded-xl px-3 py-1.5 text-sm font-semibold">Credit limit: $500,000</div>
            <div class="bg-white/20 rounded-xl px-3 py-1.5 text-sm font-semibold">Drawn: $0</div>
          </div>
          <button class="mt-4 bg-white text-emerald-700 font-bold px-5 py-2.5 rounded-xl text-sm hover:bg-green-50 transition-colors shadow-sm">
            Apply for Credit Line
          </button>
        </div>
        <div class="bg-white rounded-2xl border border-slate-200 shadow-sm p-5 flex items-center gap-4">
          <div class="w-12 h-12 rounded-2xl bg-emerald-100 text-emerald-600 flex items-center justify-center flex-shrink-0">
            <CheckCircle size={24} />
          </div>
          <div>
            <p class="font-semibold text-slate-800">Cash Position: Healthy</p>
            <p class="text-sm text-slate-500">Runway: <span class="font-bold text-emerald-700">16+ months</span> at current burn rate</p>
          </div>
        </div>
      </div>
    </div>

    <!-- Expense Management -->
    <div class="bg-white rounded-2xl border border-slate-200 shadow-sm p-5 mb-6">
      <div class="flex items-center justify-between mb-4">
        <div>
          <h2 class="font-semibold text-slate-800">Expense Claims</h2>
          <p class="text-xs text-slate-400 mt-0.5">Review and approve employee expense submissions</p>
        </div>
        <button class="flex items-center gap-1.5 bg-green-600 hover:bg-green-500 text-white px-3.5 py-2 rounded-xl text-sm font-semibold transition-colors shadow-sm">
          <Plus size={14} /> New Claim
        </button>
      </div>
      <div class="overflow-x-auto">
        <table class="w-full text-sm">
          <thead>
            <tr class="bg-slate-50 border-b border-slate-100 text-xs font-semibold text-slate-400 uppercase tracking-wide">
              {#each ['Employee','Category','Description','Amount','Date','Receipt','Status'] as h}
                <th class="text-left px-4 py-3 whitespace-nowrap">{h}</th>
              {/each}
            </tr>
          </thead>
          <tbody class="divide-y divide-slate-100">
            {#each expenses as e}
              <tr class="hover:bg-slate-50 transition-colors">
                <td class="px-4 py-3.5 font-medium text-slate-800">{e.emp}</td>
                <td class="px-4 py-3.5"><span class="text-xs font-semibold bg-slate-100 text-slate-600 px-2 py-0.5 rounded">{e.cat}</span></td>
                <td class="px-4 py-3.5 text-slate-600 max-w-[200px] truncate">{e.desc}</td>
                <td class="px-4 py-3.5 font-bold text-slate-800">{e.amount}</td>
                <td class="px-4 py-3.5 text-slate-400 text-xs">{e.date}</td>
                <td class="px-4 py-3.5">
                  {#if e.receipt}
                    <CheckCircle size={15} class="text-emerald-500" />
                  {:else}
                    <span class="text-xs text-red-400">Missing</span>
                  {/if}
                </td>
                <td class="px-4 py-3.5"><StatusBadge status={e.status} /></td>
              </tr>
            {/each}
          </tbody>
        </table>
      </div>
    </div>

    <!-- Accounting Journal -->
    <div class="bg-white rounded-2xl border border-slate-200 shadow-sm p-5">
      <div class="flex items-center justify-between mb-4">
        <h2 class="font-semibold text-slate-800">Payroll-Linked Accounting Journal</h2>
        <button class="flex items-center gap-1.5 text-sm text-green-600 font-medium hover:text-green-500 transition-colors">
          <Download size={14} /> Export to QuickBooks
        </button>
      </div>
      <div class="overflow-x-auto">
        <table class="w-full text-sm">
          <thead>
            <tr class="bg-slate-50 border-b border-slate-100 text-xs font-semibold text-slate-400 uppercase tracking-wide">
              {#each ['Date','Description','Debit','Credit','Account'] as h}
                <th class="text-left px-4 py-3 whitespace-nowrap">{h}</th>
              {/each}
            </tr>
          </thead>
          <tbody class="divide-y divide-slate-100">
            {#each accountingEntries as entry}
              <tr class="hover:bg-slate-50 transition-colors">
                <td class="px-4 py-3.5 text-slate-400 text-xs font-mono">{entry.date}</td>
                <td class="px-4 py-3.5 font-medium text-slate-800">{entry.description}</td>
                <td class="px-4 py-3.5 font-bold text-red-600">{entry.debit}</td>
                <td class="px-4 py-3.5 font-bold text-emerald-600">{entry.credit}</td>
                <td class="px-4 py-3.5"><span class="text-xs bg-slate-100 text-slate-600 font-medium px-2 py-0.5 rounded">{entry.account}</span></td>
              </tr>
            {/each}
          </tbody>
        </table>
      </div>
    </div>
  </div>
</div>
