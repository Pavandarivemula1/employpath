<script lang="ts">
  import {
    BarChart2, TrendingUp, Users, DollarSign,
    Brain, Globe, ArrowUpRight, ArrowDownRight, Download
  } from 'lucide-svelte';
  import MetricCard from '$lib/components/MetricCard.svelte';
  import PageHeader from '$lib/components/PageHeader.svelte';

  const metrics = [
    { label: 'Hiring Efficiency',    value: '18d',  trend: '-3d vs last quarter', trendUp: true,  icon: TrendingUp, color: 'cyan'    },
    { label: 'Retention Rate',       value: '94.2%',trend: '+1.4% YoY',          trendUp: true,  icon: Users,      color: 'emerald' },
    { label: 'Avg Cost Per Hire',    value: '$4,800',trend: '-$320 vs target',   trendUp: true,  icon: DollarSign, color: 'blue'    },
    { label: 'AI Attrition Risk',    value: '23',   subtitle: 'Employees flagged', icon: Brain,   color: 'violet'  },
  ];

  // Hiring funnel (percentage of each stage)
  const funnel = [
    { stage:'Applications',     count: 1248, pct: 100, color: 'bg-slate-300'   },
    { stage:'Screened',         count: 624,  pct: 50,  color: 'bg-blue-400'    },
    { stage:'Interviewed',      count: 187,  pct: 15,  color: 'bg-indigo-500'  },
    { stage:'Offer Sent',       count: 31,   pct: 2.5, color: 'bg-violet-500'  },
    { stage:'Hired',            count: 21,   pct: 1.7, color: 'bg-emerald-500' },
  ];

  // Monthly headcount trend (mock data points)
  const headcountData = [295,306,315,322,328,334,334,336,338,342,348,355];
  const months = ['May','Jun','Jul','Aug','Sep','Oct','Nov','Dec','Jan','Feb','Mar','Apr'];
  const maxHC = Math.max(...headcountData);

  // Salary benchmarking
  const salaryBenchmarks = [
    { role:'Senior Frontend Engineer', internal:'$162k', market:'$158k', delta:'+2.5%', above: true },
    { role:'Product Designer',         internal:'$135k', market:'$142k', delta:'-4.9%', above: false },
    { role:'Data Scientist',           internal:'$196k', market:'$188k', delta:'+4.3%', above: true  },
    { role:'DevOps Engineer',          internal:'$130k', market:'$135k', delta:'-3.7%', above: false },
    { role:'Marketing Manager',        internal:'$112k', market:'$108k', delta:'+3.7%', above: true  },
  ];

  // Dept headcount distribution
  const deptBreakdown = [
    { dept:'Engineering', count: 142, pct: 41, color: 'bg-blue-500'    },
    { dept:'Sales',       count:  62, pct: 18, color: 'bg-emerald-500' },
    { dept:'Product',     count:  45, pct: 13, color: 'bg-violet-500'  },
    { dept:'Marketing',   count:  38, pct: 11, color: 'bg-pink-500'    },
    { dept:'Finance',     count:  28, pct:  8, color: 'bg-amber-500'   },
    { dept:'HR & Ops',    count:  27, pct:  8, color: 'bg-teal-500'    },
  ];
</script>

<svelte:head>
  <title>Workforce Analytics  EmployPath</title>
</svelte:head>

<div class="bg-slate-50 min-h-screen">
  <PageHeader
    title="Workforce Analytics & Intelligence"
    subtitle="Hiring metrics, retention analysis, salary benchmarking, and AI insights"
    icon={BarChart2}
    color="cyan"
    breadcrumb={[{ label: 'EmployPath', href: '/' }, { label: 'Analytics', href: '/analytics' }]}
    primaryAction={{ label: 'Export Report' }}
    secondaryAction={{ label: 'Schedule Report' }}
  />

  <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">

    <!-- Metrics -->
    <div class="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
      {#each metrics as m}
        <MetricCard label={m.label} value={m.value} trend={m.trend} trendUp={m.trendUp} icon={m.icon} color={m.color} subtitle={m.subtitle} />
      {/each}
    </div>

    <div class="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
      <!-- Headcount Trend Chart (CSS) -->
      <div class="bg-white rounded-2xl border border-slate-200 shadow-sm p-5">
        <div class="flex items-center justify-between mb-5">
          <div>
            <h2 class="font-semibold text-slate-800">Headcount Trend</h2>
            <p class="text-xs text-slate-400">Last 12 months</p>
          </div>
          <span class="text-2xl font-bold text-slate-800">342 <span class="text-sm font-normal text-emerald-600"> +47</span></span>
        </div>
        <div class="flex items-end gap-1.5 h-36">
          {#each headcountData as val, i}
            {@const pct = (val / maxHC) * 100}
            <div class="flex-1 flex flex-col items-center gap-1 group">
              <div class="relative w-full" style="height: {pct}%">
                <div class="absolute bottom-0 w-full bg-gradient-to-t from-cyan-500 to-cyan-300 rounded-t-md group-hover:from-cyan-600 group-hover:to-cyan-400 transition-colors duration-150"></div>
              </div>
              <span class="text-[9px] text-slate-400 mt-auto">{months[i]}</span>
            </div>
          {/each}
        </div>
      </div>

      <!-- Hiring Funnel -->
      <div class="bg-white rounded-2xl border border-slate-200 shadow-sm p-5">
        <h2 class="font-semibold text-slate-800 mb-5">Hiring Funnel  Q2 2026</h2>
        <div class="flex flex-col gap-3">
          {#each funnel as f}
            <div class="flex items-center gap-3">
              <span class="text-xs text-slate-500 w-28 flex-shrink-0">{f.stage}</span>
              <div class="flex-1 h-6 bg-slate-100 rounded-lg overflow-hidden relative">
                <div class="{f.color} h-full rounded-lg flex items-center justify-end pr-2 transition-all duration-500"
                  style="width: {Math.max(f.pct, 3)}%">
                  <span class="text-[10px] font-bold text-white">{f.count}</span>
                </div>
              </div>
            </div>
          {/each}
        </div>
      </div>
    </div>

    <div class="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-6">
      <!-- Dept Breakdown -->
      <div class="bg-white rounded-2xl border border-slate-200 shadow-sm p-5">
        <h2 class="font-semibold text-slate-800 mb-4">Headcount by Department</h2>
        <div class="flex flex-col gap-3">
          {#each deptBreakdown as d}
            <div>
              <div class="flex justify-between text-xs mb-1">
                <span class="text-slate-600 font-medium">{d.dept}</span>
                <span class="text-slate-500">{d.count} ({d.pct}%)</span>
              </div>
              <div class="h-2.5 bg-slate-100 rounded-full overflow-hidden">
                <div class="{d.color} h-full rounded-full" style="width: {d.pct}%"></div>
              </div>
            </div>
          {/each}
        </div>
      </div>

      <!-- AI Attrition Risk -->
      <div class="lg:col-span-2 bg-white rounded-2xl border border-slate-200 shadow-sm p-5">
        <div class="flex items-center gap-2 mb-4">
          <Brain size={18} class="text-violet-600" />
          <h2 class="font-semibold text-slate-800">AI Attrition Risk Predictions</h2>
          <span class="ml-auto text-xs bg-violet-100 text-violet-700 font-semibold px-2.5 py-0.5 rounded-full">Beta</span>
        </div>
        <div class="flex flex-col gap-3">
          {#each [
            { name:'Emma Wilson',   avatar:'EW', color:'bg-cyan-500',risk:'High',  score:88, dept:'Finance',     reason:'Low engagement, salary gap' },
            { name:'Tom Bradley',   avatar:'TB', color:'bg-slate-600',risk:'High',  score:82, dept:'Operations',  reason:'No promotion in 3 years' },
            { name:'Yuki Tanaka',   avatar:'YT', color:'bg-red-500',  risk:'Medium',score:61, dept:'Engineering', reason:'Competitor offers detected' },
          ] as r}
            <div class="flex items-center gap-3 p-3.5 rounded-xl border border-slate-100 hover:border-violet-200 hover:bg-violet-50/30 transition-all">
              <div class="w-9 h-9 rounded-full {r.color} text-white text-sm font-bold flex items-center justify-center flex-shrink-0">{r.avatar}</div>
              <div class="flex-1">
                <p class="text-sm font-semibold text-slate-800">{r.name} <span class="text-xs font-normal text-slate-400">· {r.dept}</span></p>
                <p class="text-xs text-slate-400">{r.reason}</p>
              </div>
              <div class="text-right">
                <p class="text-sm font-bold {r.risk === 'High' ? 'text-red-600' : 'text-amber-600'}">{r.score}% risk</p>
                <span class="text-[10px] font-bold px-1.5 py-0.5 rounded {r.risk === 'High' ? 'bg-red-100 text-red-700' : 'bg-amber-100 text-amber-700'}">{r.risk}</span>
              </div>
            </div>
          {/each}
        </div>
      </div>
    </div>

    <!-- Salary Benchmarking -->
    <div class="bg-white rounded-2xl border border-slate-200 shadow-sm p-5">
      <div class="flex items-center justify-between mb-4">
        <h2 class="font-semibold text-slate-800">Salary Benchmarking vs. Market</h2>
        <button class="flex items-center gap-1.5 text-sm text-cyan-600 font-medium hover:text-cyan-500 transition-colors">
          <Download size={14} /> Export
        </button>
      </div>
      <div class="overflow-x-auto">
        <table class="w-full text-sm">
          <thead>
            <tr class="bg-slate-50 border-b border-slate-100 text-xs font-semibold text-slate-400 uppercase tracking-wide">
              {#each ['Role','Internal Avg.','Market Median','Variance',''] as h}
                <th class="text-left px-4 py-3 whitespace-nowrap">{h}</th>
              {/each}
            </tr>
          </thead>
          <tbody class="divide-y divide-slate-100">
            {#each salaryBenchmarks as b}
              <tr class="hover:bg-slate-50 transition-colors">
                <td class="px-4 py-3.5 font-medium text-slate-800">{b.role}</td>
                <td class="px-4 py-3.5 font-semibold text-slate-700">{b.internal}</td>
                <td class="px-4 py-3.5 text-slate-500">{b.market}</td>
                <td class="px-4 py-3.5">
                  <span class="flex items-center gap-1 font-semibold {b.above ? 'text-emerald-600' : 'text-red-500'}">
                    {#if b.above}<ArrowUpRight size={14} />{:else}<ArrowDownRight size={14} />{/if}
                    {b.delta}
                  </span>
                </td>
                <td class="px-4 py-3.5">
                  <span class="text-xs font-semibold px-2 py-0.5 rounded-full {b.above ? 'bg-emerald-100 text-emerald-700' : 'bg-red-100 text-red-700'}">
                    {b.above ? 'Above Market' : 'Below Market'}
                  </span>
                </td>
              </tr>
            {/each}
          </tbody>
        </table>
      </div>
    </div>
  </div>
</div>
