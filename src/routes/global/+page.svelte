<script lang="ts">
  import {
    Globe, MapPin, Users, DollarSign, Shield,
    Building2, CheckCircle, AlertCircle, TrendingUp
  } from 'lucide-svelte';
  import MetricCard from '$lib/components/MetricCard.svelte';
  import StatusBadge from '$lib/components/StatusBadge.svelte';
  import PageHeader from '$lib/components/PageHeader.svelte';

  const metrics = [
    { label: 'Countries Active',      value: '22',  trend: '3 new this year',    trendUp: true, icon: Globe,     color: 'sky'     },
    { label: 'Global Headcount',      value: '342', subtitle: 'Across all entities', icon: Users,  color: 'blue'  },
    { label: 'EOR Employees',         value: '89',  subtitle: 'via Employer of Record', icon: Building2, color: 'teal' },
    { label: 'Global Payroll Cost',   value: '$2.4M',trend: 'per month',         trendUp: true, icon: DollarSign,color: 'emerald' },
  ];

  const countries = [
    { country:'United States',  flag:'', emp:156, entity:'Direct Subsidiary', currency:'USD', status:'Active',  compliance:' Compliant'  },
    { country:'United Kingdom', flag:'', emp:42,  entity:'EOR (Deel)',        currency:'GBP', status:'Active',  compliance:' Compliant'  },
    { country:'Germany',        flag:'', emp:31,  entity:'EOR (Deel)',        currency:'EUR', status:'Active',  compliance:' Compliant'  },
    { country:'India',          flag:'', emp:54,  entity:'Direct Subsidiary', currency:'INR', status:'Active',  compliance:' Compliant'  },
    { country:'Canada',         flag:'', emp:18,  entity:'EOR (Remote)',      currency:'CAD', status:'Active',  compliance:' Compliant'  },
    { country:'Singapore',      flag:'SG', emp:14,  entity:'EOR (Remote)',      currency:'SGD', status:'Active',  compliance:'Review Needed'},
    { country:'Australia',      flag:'', emp:11,  entity:'Contractor',        currency:'AUD', status:'Active',  compliance:' Compliant'  },
    { country:'UAE',            flag:'', emp:8,   entity:'Contractor',        currency:'AED', status:'Pending', compliance:' In Setup'   },
    { country:'Brazil',         flag:'', emp:5,   entity:'EOR (Deel)',        currency:'BRL', status:'Pending', compliance:' In Setup'   },
    { country:'Netherlands',    flag:'', emp:3,   entity:'EOR (Remote)',      currency:'EUR', status:'Active',  compliance:' Compliant'  },
  ];

  const eorServices = [
    { service:'Deel',   countries:8,  employees:65, status:'Active',  features:['Payroll', 'Compliance', 'Benefits', 'Visas'] },
    { service:'Remote', countries:5,  employees:24, status:'Active',  features:['Payroll', 'Equity', 'Time Off', 'Expenses'] },
    { service:'Rippling',countries:2, employees:12, status:'Active',  features:['HR', 'IT', 'Finance', 'Compliance'] },
  ];

  const contractors = [
    { name:'Carlos V.',  country:' Brazil',    role:'Senior Developer',  rate:'$80/hr', status:'Active',  invoice:'Apr 15' },
    { name:'Preet K.',   country:' India',     role:'Data Engineer',     rate:'$45/hr', status:'Active',  invoice:'Apr 15' },
    { name:'Maria F.',   country:' Spain',     role:'UX Researcher',     rate:'$65/hr', status:'Pending', invoice:''      },
    { name:'Liu W.',     country:' Singapore', role:'Mobile Developer',  rate:'$75/hr', status:'Active',  invoice:'Apr 30' },
  ];
</script>

<svelte:head>
  <title>Global Workforce  EmployPath</title>
</svelte:head>

<div class="bg-slate-50 min-h-screen">
  <PageHeader
    title="Global Workforce Infrastructure"
    subtitle="EOR services, multi-country payroll, and international compliance"
    icon={Globe}
    color="sky"
    breadcrumb={[{ label: 'EmployPath', href: '/' }, { label: 'Global', href: '/global' }]}
    primaryAction={{ label: '+ Add Country' }}
    secondaryAction={{ label: 'EOR Dashboard' }}
  />

  <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">

    <!-- Metrics -->
    <div class="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
      {#each metrics as m}
        <MetricCard label={m.label} value={m.value} trend={m.trend} trendUp={m.trendUp} icon={m.icon} color={m.color} subtitle={m.subtitle} />
      {/each}
    </div>

    <!-- World Map Placeholder -->
    <div class="bg-white rounded-2xl border border-slate-200 shadow-sm p-5 mb-6">
      <h2 class="font-semibold text-slate-800 mb-4">Global Footprint</h2>
      <div class="bg-gradient-to-br from-sky-50 to-blue-100 rounded-xl border border-sky-200 h-48 flex items-center justify-center relative overflow-hidden">
        <div class="absolute inset-0 opacity-10 bg-[radial-gradient(circle_at_30%_50%,_#3b82f6_0%,_transparent_50%),radial-gradient(circle_at_70%_30%,_#0ea5e9_0%,_transparent_40%)]"></div>
        <Globe size={48} class="text-sky-300 absolute opacity-20" />
        <div class="relative z-10 flex flex-wrap gap-2 justify-center px-8">
          {#each countries.filter(c => c.status === 'Active') as c}
            <span class="flex items-center gap-1.5 bg-white/80 backdrop-blur-sm border border-sky-200 text-sky-800 text-xs font-semibold px-3 py-1.5 rounded-full shadow-sm">
              {c.flag} {c.country} <span class="text-sky-400">·</span> {c.emp}
            </span>
          {/each}
        </div>
      </div>
    </div>

    <!-- EOR Partners + Country Table -->
    <div class="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-6">
      <!-- EOR Partners -->
      <div class="bg-white rounded-2xl border border-slate-200 shadow-sm p-5">
        <h2 class="font-semibold text-slate-800 mb-4">EOR Partners</h2>
        <div class="flex flex-col gap-3">
          {#each eorServices as svc}
            <div class="p-4 rounded-xl border border-slate-100 bg-slate-50 hover:border-sky-200 hover:bg-sky-50/30 transition-all">
              <div class="flex items-center justify-between mb-2">
                <p class="font-bold text-slate-800">{svc.service}</p>
                <StatusBadge status={svc.status} />
              </div>
              <p class="text-xs text-slate-400 mb-2">{svc.countries} countries · {svc.employees} employees</p>
              <div class="flex flex-wrap gap-1">
                {#each svc.features as f}
                  <span class="text-[10px] font-semibold bg-sky-100 text-sky-700 px-1.5 py-0.5 rounded">{f}</span>
                {/each}
              </div>
            </div>
          {/each}
        </div>
      </div>

      <!-- Country Table -->
      <div class="lg:col-span-2 bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
        <div class="px-5 py-4 border-b border-slate-100">
          <h2 class="font-semibold text-slate-800">Country Coverage</h2>
        </div>
        <div class="overflow-x-auto">
          <table class="w-full text-sm">
            <thead>
              <tr class="bg-slate-50 border-b border-slate-100 text-xs font-semibold text-slate-400 uppercase tracking-wide">
                {#each ['Country','Employees','Entity Type','Currency','Compliance'] as h}
                  <th class="text-left px-4 py-3 whitespace-nowrap">{h}</th>
                {/each}
              </tr>
            </thead>
            <tbody class="divide-y divide-slate-100">
              {#each countries as c}
                <tr class="hover:bg-slate-50 transition-colors">
                  <td class="px-4 py-3 font-medium text-slate-800">{c.flag} {c.country}</td>
                  <td class="px-4 py-3 font-semibold text-slate-700">{c.emp}</td>
                  <td class="px-4 py-3"><span class="text-xs bg-slate-100 text-slate-600 font-medium px-2 py-0.5 rounded">{c.entity}</span></td>
                  <td class="px-4 py-3 text-slate-500 font-mono text-xs">{c.currency}</td>
                  <td class="px-4 py-3 text-sm">{c.compliance}</td>
                </tr>
              {/each}
            </tbody>
          </table>
        </div>
      </div>
    </div>

    <!-- International Contractors -->
    <div class="bg-white rounded-2xl border border-slate-200 shadow-sm p-5">
      <h2 class="font-semibold text-slate-800 mb-4">International Contractors</h2>
      <div class="overflow-x-auto">
        <table class="w-full text-sm">
          <thead>
            <tr class="bg-slate-50 border-b border-slate-100 text-xs font-semibold text-slate-400 uppercase tracking-wide">
              {#each ['Name','Country','Role','Rate','Status','Next Invoice'] as h}
                <th class="text-left px-4 py-3 whitespace-nowrap">{h}</th>
              {/each}
            </tr>
          </thead>
          <tbody class="divide-y divide-slate-100">
            {#each contractors as c}
              <tr class="hover:bg-slate-50 transition-colors">
                <td class="px-4 py-3.5 font-medium text-slate-800">{c.name}</td>
                <td class="px-4 py-3.5 text-slate-600">{c.country}</td>
                <td class="px-4 py-3.5 text-slate-600">{c.role}</td>
                <td class="px-4 py-3.5 font-semibold text-emerald-700">{c.rate}</td>
                <td class="px-4 py-3.5"><StatusBadge status={c.status} /></td>
                <td class="px-4 py-3.5 text-slate-400 text-xs">{c.invoice}</td>
              </tr>
            {/each}
          </tbody>
        </table>
      </div>
    </div>
  </div>
</div>
