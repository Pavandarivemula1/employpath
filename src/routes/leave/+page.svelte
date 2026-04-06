<script lang="ts">
  import {
    CalendarOff, PalmtreeIcon, Plane, Heart,
    CheckCircle, XCircle, Clock, BarChart2, ChevronRight, Plus
  } from 'lucide-svelte';
  import MetricCard from '$lib/components/MetricCard.svelte';
  import StatusBadge from '$lib/components/StatusBadge.svelte';
  import PageHeader from '$lib/components/PageHeader.svelte';

  const metrics = [
    { label: 'Pending Requests', value: '7',   subtitle: 'Awaiting approval',    icon: Clock,       color: 'amber'   },
    { label: 'On Leave Today',   value: '24',  subtitle: '7% of workforce',      icon: CalendarOff, color: 'violet'  },
    { label: 'Avg Leave Balance',value: '12d', subtitle: 'Per employee',         icon: BarChart2,   color: 'blue'    },
    { label: 'Leaves This Month',value: '48',  trend: '+4 vs last month', trendUp: false, icon: Plane, color: 'teal' },
  ];

  const leaveTypes = [
    { type:'Annual Leave',   icon: Plane,        balance: 18, taken: 5,  color: 'blue'    },
    { type:'Sick Leave',     icon: Heart,        balance: 10, taken: 2,  color: 'red'     },
    { type:'Personal Days',  icon: PalmtreeIcon, balance: 5,  taken: 1,  color: 'amber'   },
    { type:'Parental Leave', icon: CheckCircle,  balance: 90, taken: 0,  color: 'violet'  },
  ];

  const balanceColors: Record<string, string> = {
    blue: 'bg-blue-500', red: 'bg-red-500', amber: 'bg-amber-500', violet: 'bg-violet-500'
  };
  const badgeColors: Record<string, string> = {
    blue: 'bg-blue-100 text-blue-700', red: 'bg-red-100 text-red-700',
    amber: 'bg-amber-100 text-amber-700', violet: 'bg-violet-100 text-violet-700',
  };

  const requests = $state([
    { id:1, name:'Priya Sharma',  avatar:'PS', c:'bg-pink-500',   type:'Annual Leave',  from:'Apr 10',  to:'Apr 14', days:5,  status:'Pending',     reason:'Family vacation' },
    { id:2, name:'Marcus Johnson',avatar:'MJ', c:'bg-orange-500', type:'Sick Leave',    from:'Apr 3',   to:'Apr 4',  days:2,  status:'Approved',    reason:'Medical appointment' },
    { id:3, name:'Lena Fischer',  avatar:'LF', c:'bg-purple-500', type:'Annual Leave',  from:'Apr 21',  to:'Apr 25', days:5,  status:'Pending',     reason:'International travel' },
    { id:4, name:'James Kim',     avatar:'JK', c:'bg-emerald-600',type:'Personal Days', from:'Apr 7',   to:'Apr 7',  days:1,  status:'Approved',    reason:'Personal errand' },
    { id:5, name:'Sofia Reyes',   avatar:'SR', c:'bg-teal-500',   type:'Annual Leave',  from:'May 1',   to:'May 5',  days:5,  status:'Pending',     reason:'Wedding trip' },
    { id:6, name:'Alex Torres',   avatar:'AT', c:'bg-indigo-500', type:'Sick Leave',    from:'Mar 31',  to:'Apr 1',  days:2,  status:'Rejected',    reason:'Flu' },
  ]);

  function updateStatus(id: number, status: string) {
    const r = requests.find(r => r.id === id);
    if (r) r.status = status;
  }

  const teamCalendar = [
    { name:'Marcus Johnson', dates:'Apr 34',  type:'Sick Leave',    color:'bg-red-100' },
    { name:'James Kim',      dates:'Apr 7',    type:'Personal Day',  color:'bg-amber-100' },
    { name:'Priya Sharma',   dates:'Apr 1014',type:'Annual Leave',  color:'bg-blue-100' },
    { name:'Lena Fischer',   dates:'Apr 2125',type:'Annual Leave',  color:'bg-blue-100' },
    { name:'Sofia Reyes',    dates:'May 15',  type:'Annual Leave',  color:'bg-blue-100' },
  ];

  const publicHolidays = [
    { name: 'Good Friday',         date: 'Apr 18, 2026' },
    { name: 'Easter Monday',       date: 'Apr 21, 2026' },
    { name: 'Memorial Day',        date: 'May 25, 2026' },
    { name: 'Independence Day',    date: 'Jul 4, 2026'  },
  ];
</script>

<svelte:head>
  <title>Leave Management  EmployPath</title>
</svelte:head>

<div class="bg-slate-50 min-h-screen">
  <PageHeader
    title="Leave Management"
    subtitle="Leave requests, approvals, balances, and team calendar"
    icon={CalendarOff}
    color="amber"
    breadcrumb={[{ label: 'EmployPath', href: '/' }, { label: 'Leave', href: '/leave' }]}
    primaryAction={{ label: '+ Apply for Leave' }}
    secondaryAction={{ label: 'Configure Policies' }}
  />

  <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">

    <!-- Metrics -->
    <div class="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
      {#each metrics as m}
        <MetricCard label={m.label} value={m.value} trend={m.trend} trendUp={m.trendUp} icon={m.icon} color={m.color} subtitle={m.subtitle} />
      {/each}
    </div>

    <!-- Leave Balance Cards + Holidays -->
    <div class="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-6">
      <!-- My Leave Balances -->
      <div class="lg:col-span-2 bg-white rounded-2xl border border-slate-200 shadow-sm p-5">
        <div class="flex items-center justify-between mb-4">
          <h2 class="font-semibold text-slate-800">My Leave Balances</h2>
          <button class="flex items-center gap-1.5 bg-amber-600 hover:bg-amber-500 text-white text-xs font-semibold px-3 py-1.5 rounded-lg transition-colors shadow-sm">
            <Plus size={12} /> Apply for Leave
          </button>
        </div>
        <div class="grid grid-cols-2 gap-4">
          {#each leaveTypes as lt}
            {@const pct = Math.round(((lt.balance - lt.taken) / lt.balance) * 100)}
            <div class="p-4 rounded-xl border border-slate-100 bg-slate-50 hover:border-slate-200 transition-all">
              <div class="flex items-center gap-2.5 mb-3">
                <div class="w-8 h-8 rounded-lg {badgeColors[lt.color]} flex items-center justify-center flex-shrink-0">
                  <lt.icon size={15} />
                </div>
                <div>
                  <p class="text-sm font-semibold text-slate-800">{lt.type}</p>
                  <p class="text-xs text-slate-400">{lt.balance - lt.taken} of {lt.balance} days left</p>
                </div>
              </div>
              <div class="h-2 bg-slate-200 rounded-full overflow-hidden mb-1">
                <div class="{balanceColors[lt.color]} h-full rounded-full" style="width: {pct}%"></div>
              </div>
              <div class="flex justify-between text-xs text-slate-400 mt-1">
                <span>Used: {lt.taken}d</span>
                <span>Remaining: {lt.balance - lt.taken}d</span>
              </div>
            </div>
          {/each}
        </div>
      </div>

      <!-- Public Holidays -->
      <div class="bg-white rounded-2xl border border-slate-200 shadow-sm p-5">
        <h2 class="font-semibold text-slate-800 mb-4">Upcoming Holidays</h2>
        <div class="flex flex-col gap-3">
          {#each publicHolidays as h}
            <div class="flex items-center gap-3 p-3 rounded-xl bg-slate-50 border border-slate-100">
              <div class="w-9 h-9 rounded-xl bg-amber-100 text-amber-700 flex items-center justify-center flex-shrink-0">
                <CalendarOff size={16} />
              </div>
              <div>
                <p class="text-sm font-semibold text-slate-800">{h.name}</p>
                <p class="text-xs text-slate-400">{h.date}</p>
              </div>
            </div>
          {/each}
        </div>
      </div>
    </div>

    <!-- Pending Requests -->
    <div class="bg-white rounded-2xl border border-slate-200 shadow-sm p-5 mb-6">
      <div class="flex items-center justify-between mb-4">
        <h2 class="font-semibold text-slate-800">Leave Requests</h2>
        <div class="flex gap-2">
          {#each ['All', 'Pending', 'Approved', 'Rejected'] as tab}
            <button class="text-xs font-semibold px-3 py-1.5 rounded-lg {tab === 'All' ? 'bg-amber-600 text-white' : 'bg-slate-100 text-slate-600 hover:bg-slate-200'} transition-all">
              {tab}
            </button>
          {/each}
        </div>
      </div>
      <div class="overflow-x-auto">
        <table class="w-full text-sm">
          <thead>
            <tr class="bg-slate-50 border-b border-slate-100 text-xs font-semibold text-slate-400 uppercase tracking-wide">
              {#each ['Employee','Type','Duration','Days','Reason','Status','Actions'] as h}
                <th class="text-left px-4 py-3 whitespace-nowrap">{h}</th>
              {/each}
            </tr>
          </thead>
          <tbody class="divide-y divide-slate-100">
            {#each requests as r}
              <tr class="hover:bg-slate-50 transition-colors">
                <td class="px-4 py-3.5">
                  <div class="flex items-center gap-2.5">
                    <div class="w-7 h-7 rounded-full {r.c} text-white text-xs font-bold flex items-center justify-center flex-shrink-0">{r.avatar}</div>
                    <span class="font-medium text-slate-800">{r.name}</span>
                  </div>
                </td>
                <td class="px-4 py-3.5">
                  <span class="text-slate-600">{r.type}</span>
                </td>
                <td class="px-4 py-3.5 text-slate-500 whitespace-nowrap">{r.from}  {r.to}</td>
                <td class="px-4 py-3.5 font-semibold text-slate-800">{r.days}d</td>
                <td class="px-4 py-3.5 text-slate-500 max-w-[160px] truncate">{r.reason}</td>
                <td class="px-4 py-3.5"><StatusBadge status={r.status} /></td>
                <td class="px-4 py-3.5">
                  {#if r.status === 'Pending'}
                    <div class="flex items-center gap-1.5">
                      <button onclick={() => updateStatus(r.id, 'Approved')} class="p-1.5 rounded-lg bg-emerald-50 text-emerald-600 hover:bg-emerald-100 transition-colors" title="Approve">
                        <CheckCircle size={15} />
                      </button>
                      <button onclick={() => updateStatus(r.id, 'Rejected')} class="p-1.5 rounded-lg bg-red-50 text-red-500 hover:bg-red-100 transition-colors" title="Reject">
                        <XCircle size={15} />
                      </button>
                    </div>
                  {:else}
                    <span class="text-xs text-slate-300 italic">No actions</span>
                  {/if}
                </td>
              </tr>
            {/each}
          </tbody>
        </table>
      </div>
    </div>

    <!-- Team Calendar Timeline -->
    <div class="bg-white rounded-2xl border border-slate-200 shadow-sm p-5">
      <h2 class="font-semibold text-slate-800 mb-4">Team Leave Calendar  April / May 2026</h2>
      <div class="flex flex-col gap-2.5">
        {#each teamCalendar as item}
          <div class="flex items-center gap-4 p-3 rounded-xl {item.color} border border-slate-100">
            <span class="text-sm font-semibold text-slate-800 w-36 flex-shrink-0">{item.name}</span>
            <span class="text-xs text-slate-500 w-20 flex-shrink-0">{item.dates}</span>
            <span class="text-xs font-medium text-slate-600 bg-white border border-slate-200 px-2.5 py-0.5 rounded-full">{item.type}</span>
          </div>
        {/each}
      </div>
    </div>
  </div>
</div>
