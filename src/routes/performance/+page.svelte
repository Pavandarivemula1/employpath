<script lang="ts">
  import {
    Target, Star, TrendingUp, Users, MessageSquare,
    CheckCircle, Circle, Plus, ChevronRight, Award
  } from 'lucide-svelte';
  import MetricCard from '$lib/components/MetricCard.svelte';
  import StatusBadge from '$lib/components/StatusBadge.svelte';
  import PageHeader from '$lib/components/PageHeader.svelte';

  const metrics = [
    { label: 'Goals On Track',       value: '74%', trend: '+6% vs last quarter', trendUp: true,  icon: Target,      color: 'orange' },
    { label: 'Reviews Due This Cycle',value: '38', subtitle: '12 submitted',                     icon: Star,        color: 'amber'  },
    { label: '360° Feedback Pending', value: '21', subtitle: 'Requests outstanding',             icon: MessageSquare,color:'violet' },
    { label: 'Avg Performance Score', value: '82', trend: '+3 vs last quarter',   trendUp: true,  icon: TrendingUp,  color: 'blue'   },
  ];

  let activeTab = $state<'okrs'|'reviews'|'feedback'>('okrs');

  const okrs = $state([
    { goal:'Launch mobile app v2.0',       owner:'Alex Torres',  progress:78, status:'In Progress', due:'Q2 2026', dept:'Engineering' },
    { goal:'Reduce page load time to <1s', owner:'Sofia Reyes',  progress:92, status:'In Progress', due:'Q1 2026', dept:'Platform'    },
    { goal:'Grow ARR to $10M',             owner:'Carlos Mendes',progress:65, status:'In Progress', due:'Q4 2026', dept:'Sales'       },
    { goal:'Hire 20 engineers',            owner:'Aisha Patel',  progress:45, status:'In Progress', due:'Q2 2026', dept:'HR'          },
    { goal:'Launch EU compliance program', owner:'Yuki Tanaka',  progress:100,status:'Completed',   due:'Q1 2026', dept:'Engineering' },
    { goal:'Implement 360° feedback tool', owner:'Priya Sharma', progress:30, status:'In Progress', due:'Q2 2026', dept:'Design'      },
  ]);

  function progressColor(p: number) {
    if (p >= 80) return 'bg-emerald-500';
    if (p >= 50) return 'bg-blue-500';
    return 'bg-amber-500';
  }

  const reviews = [
    { name:'Alex Torres',   avatar:'AT', color:'bg-indigo-500', rating:4.7, reviewer:'Mike Ross',   status:'Active',      period:'Q1 2026', score:94 },
    { name:'Priya Sharma',  avatar:'PS', color:'bg-pink-500',   rating:4.3, reviewer:'Mike Ross',   status:'Pending',     period:'Q1 2026', score:0  },
    { name:'Marcus Johnson',avatar:'MJ', color:'bg-orange-500', rating:4.5, reviewer:'Mike Ross',   status:'Pending',     period:'Q1 2026', score:0  },
    { name:'Lena Fischer',  avatar:'LF', color:'bg-purple-500', rating:4.1, reviewer:'Aisha Patel', status:'Completed',   period:'Q1 2026', score:82 },
  ];

  const feedbackRequests = [
    { from:'James Kim', to:'Alex Torres',  relation:'Peer',        status:'Pending', sent:'Mar 25, 2026' },
    { from:'Aisha Patel',to:'Lena Fischer',relation:'Manager',     status:'Completed',sent:'Mar 20, 2026'},
    { from:'Carlos M.', to:'Tom Bradley',  relation:'Peer',        status:'Pending', sent:'Mar 28, 2026' },
    { from:'Sofia Reyes',to:'James Kim',   relation:'Peer',        status:'Completed',sent:'Mar 15, 2026'},
  ];
</script>

<svelte:head>
  <title>Performance Management  EmployPath</title>
</svelte:head>

<div class="bg-slate-50 min-h-screen">
  <PageHeader
    title="Performance Management"
    subtitle="OKRs, performance reviews, 360° feedback, and appraisals"
    icon={Target}
    color="orange"
    breadcrumb={[{ label: 'EmployPath', href: '/' }, { label: 'Performance', href: '/performance' }]}
    primaryAction={{ label: '+ Create Goal' }}
    secondaryAction={{ label: 'Start Review Cycle' }}
  />

  <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">

    <!-- Metrics -->
    <div class="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
      {#each metrics as m}
        <MetricCard label={m.label} value={m.value} trend={m.trend} trendUp={m.trendUp} icon={m.icon} color={m.color} subtitle={m.subtitle} />
      {/each}
    </div>

    <!-- Tabs -->
    <div class="flex gap-1 bg-white border border-slate-200 rounded-2xl p-1.5 shadow-sm mb-6 w-fit">
      {#each [['okrs','OKRs / Goals'],['reviews','Performance Reviews'],['feedback','360° Feedback']] as [id, label]}
        <button
          onclick={() => activeTab = id as typeof activeTab}
          class="px-4 py-2 rounded-xl text-sm font-semibold transition-all duration-150
            {activeTab === id ? 'bg-orange-600 text-white shadow-sm' : 'text-slate-500 hover:text-slate-700 hover:bg-slate-50'}"
        >{label}</button>
      {/each}
    </div>

    <!-- OKRs Tab -->
    {#if activeTab === 'okrs'}
      <div class="flex flex-col gap-4">
        {#each okrs as goal}
          <div class="bg-white rounded-2xl border border-slate-200 shadow-sm p-5 hover:border-orange-200 transition-all">
            <div class="flex items-start justify-between gap-4 mb-3">
              <div>
                <h3 class="font-semibold text-slate-800">{goal.goal}</h3>
                <p class="text-xs text-slate-400 mt-0.5">Owner: <span class="text-slate-600 font-medium">{goal.owner}</span> · {goal.dept} · Due {goal.due}</p>
              </div>
              <div class="flex items-center gap-2 flex-shrink-0">
                <StatusBadge status={goal.status} />
                <span class="text-sm font-bold {goal.progress >= 80 ? 'text-emerald-700' : goal.progress >= 50 ? 'text-blue-700' : 'text-amber-700'}">{goal.progress}%</span>
              </div>
            </div>
            <div class="h-2.5 bg-slate-100 rounded-full overflow-hidden">
              <div class="{progressColor(goal.progress)} h-full rounded-full transition-all duration-500" style="width: {goal.progress}%"></div>
            </div>
          </div>
        {/each}
      </div>

    <!-- Reviews Tab -->
    {:else if activeTab === 'reviews'}
      <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
        {#each reviews as r}
          <div class="bg-white rounded-2xl border border-slate-200 shadow-sm p-5 hover:border-orange-200 transition-all flex items-start gap-4">
            <div class="w-12 h-12 rounded-2xl {r.color} text-white font-bold text-lg flex items-center justify-center flex-shrink-0">{r.avatar}</div>
            <div class="flex-1">
              <div class="flex items-center justify-between mb-1">
                <h3 class="font-semibold text-slate-800">{r.name}</h3>
                <StatusBadge status={r.status} />
              </div>
              <p class="text-xs text-slate-400">Reviewer: {r.reviewer} · {r.period}</p>
              {#if r.score > 0}
                <div class="mt-3 flex items-center gap-2">
                  <div class="flex">
                    {#each Array(5) as _, i}
                      <Star size={14} class="{i < Math.floor(r.rating) ? 'text-amber-400 fill-amber-400' : 'text-slate-200'}" />
                    {/each}
                  </div>
                  <span class="text-sm font-bold text-slate-700">{r.rating}/5</span>
                  <span class="ml-auto text-lg font-bold text-orange-600">{r.score}</span>
                </div>
              {:else}
                <button class="mt-3 text-xs font-semibold text-orange-700 bg-orange-50 hover:bg-orange-100 px-3 py-1.5 rounded-lg transition-colors">
                  Start Review 
                </button>
              {/if}
            </div>
          </div>
        {/each}
      </div>

    <!-- 360° Feedback Tab -->
    {:else}
      <div class="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
        <table class="w-full text-sm">
          <thead>
            <tr class="bg-slate-50 border-b border-slate-100 text-xs font-semibold text-slate-400 uppercase tracking-wide">
              {#each ['From','To','Relation','Date Sent','Status',''] as h}
                <th class="text-left px-5 py-3 whitespace-nowrap">{h}</th>
              {/each}
            </tr>
          </thead>
          <tbody class="divide-y divide-slate-100">
            {#each feedbackRequests as f}
              <tr class="hover:bg-slate-50 transition-colors">
                <td class="px-5 py-3.5 font-medium text-slate-800">{f.from}</td>
                <td class="px-5 py-3.5 text-slate-600">{f.to}</td>
                <td class="px-5 py-3.5">
                  <span class="text-xs font-semibold bg-violet-100 text-violet-700 px-2.5 py-0.5 rounded-full">{f.relation}</span>
                </td>
                <td class="px-5 py-3.5 text-slate-400 text-xs">{f.sent}</td>
                <td class="px-5 py-3.5"><StatusBadge status={f.status} /></td>
                <td class="px-5 py-3.5">
                  <button class="text-xs font-medium text-orange-600 hover:text-orange-500 transition-colors">View</button>
                </td>
              </tr>
            {/each}
          </tbody>
        </table>
      </div>
    {/if}
  </div>
</div>
