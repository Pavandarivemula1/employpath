<script lang="ts">
  import {
    DollarSign, Users, Calendar, FileText, AlertCircle,
    Play, Download, Globe, CheckCircle, Clock
  } from 'lucide-svelte';
  import MetricCard from '$lib/components/MetricCard.svelte';
  import StatusBadge from '$lib/components/StatusBadge.svelte';
  import DataTable from '$lib/components/DataTable.svelte';
  import PageHeader from '$lib/components/PageHeader.svelte';

  const metrics = [
    { label: 'Total Monthly Payroll', value: '$2.4M',  trend: 'vs $2.2M last month', trendUp: true,  icon: DollarSign, color: 'emerald' },
    { label: 'Employees on Payroll',  value: '342',    trend: '8 new this cycle',    trendUp: true,  icon: Users,       color: 'blue'    },
    { label: 'Next Run Date',         value: 'Apr 28', subtitle: '25 days away',     icon: Calendar, color: 'violet'  },
    { label: 'Payslips Pending',      value: '18',     subtitle: 'Awaiting approval', icon: FileText, color: 'amber'   },
  ];

  let selectedCurrency = $state('USD');
  const currencies = ['USD', 'EUR', 'GBP', 'INR', 'AED', 'SGD'];

  const payrollRuns = [
    { period:'Mar 2026', employees:342, gross:'$2,412,000', deductions:'$541,080', net:'$1,870,920', status:'Paid',       date:'Mar 31, 2026' },
    { period:'Feb 2026', employees:336, gross:'$2,355,000', deductions:'$528,375', net:'$1,826,625', status:'Paid',       date:'Feb 28, 2026' },
    { period:'Jan 2026', employees:331, gross:'$2,318,000', deductions:'$520,155', net:'$1,797,845', status:'Paid',       date:'Jan 31, 2026' },
    { period:'Apr 2026', employees:350, gross:'$2,520,000', deductions:'$560,000', net:'$1,960,000', status:'Processing', date:'Apr 28, 2026' },
  ];
  const columns = [
    { key:'period',     label:'Pay Period',    type:'text' as const },
    { key:'employees',  label:'Employees',     type:'number' as const },
    { key:'gross',      label:'Gross Pay',     type:'text' as const },
    { key:'deductions', label:'Deductions',    type:'text' as const },
    { key:'net',        label:'Net Pay',       type:'text' as const },
    { key:'status',     label:'Status',        type:'badge' as const },
    { key:'date',       label:'Run Date',      type:'date' as const },
  ];

  // Breakdown donut-like bars
  const breakdown = [
    { label: 'Base Salaries',   amount: '$1,840,000', pct: 76, color: 'bg-emerald-500' },
    { label: 'Bonuses',         amount: '$240,000',   pct: 10, color: 'bg-blue-500'    },
    { label: 'Benefits',        amount: '$180,000',   pct: 7,  color: 'bg-violet-500'  },
    { label: 'Contractors',     amount: '$152,000',   pct: 6,  color: 'bg-amber-500'   },
    { label: 'Tax Deductions',  amount: '$-432,000',  pct: 18, color: 'bg-red-400'     },
  ];

  const topEarners = [
    { name:'Alex Torres',  dept:'Engineering', base:'$18,000', bonus:'$4,500', total:'$22,500', avatar:'AT', c:'bg-indigo-500' },
    { name:'Sofia Reyes',  dept:'Platform',    base:'$16,500', bonus:'$2,000', total:'$18,500', avatar:'SR', c:'bg-teal-500'   },
    { name:'James Kim',    dept:'DevOps',      base:'$16,000', bonus:'$2,500', total:'$18,500', avatar:'JK', c:'bg-emerald-600'},
  ];
</script>

<svelte:head>
  <title>Payroll  EmployPath</title>
</svelte:head>

<div class="bg-slate-50 min-h-screen">
  <PageHeader
    title="Payroll Infrastructure"
    subtitle="Automated salary processing, tax, and compliance"
    icon={DollarSign}
    color="emerald"
    breadcrumb={[{ label: 'EmployPath', href: '/' }, { label: 'Payroll', href: '/payroll' }]}
    primaryAction={{ label: ' Run Payroll Now' }}
    secondaryAction={{ label: 'Download Reports' }}
  />

  <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">

    <!-- Metrics -->
    <div class="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
      {#each metrics as m}
        <MetricCard label={m.label} value={m.value} trend={m.trend} trendUp={m.trendUp} icon={m.icon} color={m.color} subtitle={m.subtitle} />
      {/each}
    </div>

    <!-- Currency Selector + Alert -->
    <div class="flex flex-wrap items-center gap-3 mb-6">
      <Globe size={16} class="text-slate-400" />
      <span class="text-sm font-medium text-slate-600">Currency:</span>
      <div class="flex flex-wrap gap-2">
        {#each currencies as cur}
          <button
            onclick={() => selectedCurrency = cur}
            class="px-3 py-1 rounded-lg text-sm font-semibold transition-all duration-150
              {selectedCurrency === cur ? 'bg-emerald-600 text-white shadow-sm' : 'bg-white border border-slate-200 text-slate-600 hover:border-emerald-300'}"
          >{cur}</button>
        {/each}
      </div>
      <div class="ml-auto flex items-center gap-1.5 bg-amber-50 border border-amber-200 text-amber-700 text-xs font-semibold px-3.5 py-2 rounded-xl">
        <AlertCircle size={14} /> April payroll approval due in 25 days
      </div>
    </div>

    <div class="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-6">
      <!-- Payroll Breakdown -->
      <div class="bg-white rounded-2xl border border-slate-200 shadow-sm p-5">
        <h2 class="font-semibold text-slate-800 mb-4">March 2026 Breakdown</h2>
        <div class="space-y-3">
          {#each breakdown as item}
            <div>
              <div class="flex items-center justify-between mb-1">
                <span class="text-sm text-slate-600">{item.label}</span>
                <span class="text-sm font-semibold text-slate-800">{item.amount}</span>
              </div>
              <div class="h-2 bg-slate-100 rounded-full overflow-hidden">
                <div class="{item.color} h-full rounded-full transition-all duration-500" style="width: {item.pct}%"></div>
              </div>
            </div>
          {/each}
        </div>
      </div>

      <!-- Top Earners -->
      <div class="lg:col-span-2 bg-white rounded-2xl border border-slate-200 shadow-sm p-5">
        <h2 class="font-semibold text-slate-800 mb-4">Top Compensation This Month</h2>
        <div class="flex flex-col gap-3">
          {#each topEarners as e}
            <div class="flex items-center gap-3 p-3.5 rounded-xl border border-slate-100 hover:border-slate-200 hover:bg-slate-50 transition-all">
              <div class="w-9 h-9 rounded-full {e.c} text-white text-sm font-bold flex items-center justify-center flex-shrink-0">{e.avatar}</div>
              <div class="flex-1">
                <p class="text-sm font-semibold text-slate-800">{e.name}</p>
                <p class="text-xs text-slate-400">{e.dept}</p>
              </div>
              <div class="text-right">
                <p class="text-sm font-bold text-emerald-700">{e.total}</p>
                <p class="text-[11px] text-slate-400">Base {e.base} + Bonus {e.bonus}</p>
              </div>
              <button class="ml-2 p-1.5 rounded-lg text-slate-400 hover:text-slate-600 hover:bg-slate-100 transition-all">
                <Download size={14} />
              </button>
            </div>
          {/each}
        </div>
      </div>
    </div>

    <!-- Payroll Run History -->
    <div class="bg-white rounded-2xl border border-slate-200 shadow-sm p-5">
      <div class="flex items-center justify-between mb-4">
        <h2 class="font-semibold text-slate-800">Payroll Run History</h2>
        <button class="flex items-center gap-1.5 text-sm text-emerald-600 font-medium hover:text-emerald-500 transition-colors">
          <Download size={14} /> Export All
        </button>
      </div>
      <DataTable columns={columns} rows={payrollRuns} />
    </div>
  </div>
</div>
