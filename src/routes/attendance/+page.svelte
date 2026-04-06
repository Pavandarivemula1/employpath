<script lang="ts">
  import {
    Clock, Calendar, Wifi, MapPin, AlertCircle,
    TrendingUp, Users, Timer, ChevronLeft, ChevronRight
  } from 'lucide-svelte';
  import MetricCard from '$lib/components/MetricCard.svelte';
  import StatusBadge from '$lib/components/StatusBadge.svelte';
  import PageHeader from '$lib/components/PageHeader.svelte';

  const metrics = [
    { label: 'Present Today',      value: '318',  subtitle: 'out of 342 employees', icon: Users,    color: 'emerald' },
    { label: 'Remote Working',     value: '124',  subtitle: 'across 14 countries',  icon: Wifi,     color: 'blue'    },
    { label: 'Overtime This Month',value: '842h', trend: '+12% vs last month', trendUp: false, icon: Timer, color: 'amber' },
    { label: 'Avg. Check-in Time', value: '9:04',  subtitle: 'AM (last 30 days)', icon: Clock,   color: 'violet'  },
  ];

  // Calendar heatmap data  Apr 2026
  const today = new Date('2026-04-03');
  const daysInMonth = 30;

  const dayData: Record<number, { status: string; checkIn: string; checkOut: string }> = {
    1: { status: 'Present',  checkIn: '8:52 AM', checkOut: '6:10 PM' },
    2: { status: 'Present',  checkIn: '9:05 AM', checkOut: '5:55 PM' },
    3: { status: 'Present',  checkIn: '9:15 AM', checkOut: '6:30 PM' },
    28:{ status: 'Absent',   checkIn: '',       checkOut: ''       },
    29:{ status: 'On Leave', checkIn: '',       checkOut: ''       },
    30:{ status: 'Present',  checkIn: '8:48 AM', checkOut: '5:50 PM' },
  };

  function dayStatus(day: number) {
    if (!dayData[day]) {
      const d = new Date(2026, 3, day);
      if (d.getDay() === 0 || d.getDay() === 6) return 'weekend';
      if (day < 3) return 'present';
      if (day === 28) return 'absent';
      if (day === 29) return 'leave';
      if (day <= 3) return 'present';
      return 'present';
    }
    const s = dayData[day].status;
    if (s === 'Present')  return 'present';
    if (s === 'Absent')   return 'absent';
    if (s === 'On Leave') return 'leave';
    return 'weekend';
  }

  function dayCls(status: string) {
    const map: Record<string, string> = {
      present: 'bg-emerald-100 text-emerald-700 hover:bg-emerald-200 cursor-pointer',
      absent:  'bg-red-100 text-red-600 hover:bg-red-200 cursor-pointer',
      leave:   'bg-amber-100 text-amber-700 cursor-pointer',
      weekend: 'bg-slate-100 text-slate-300 cursor-default',
    };
    return map[status] ?? '';
  }

  const teamLog = [
    { name:'Alex Torres',  avatar:'AT', c:'bg-indigo-500', dept:'Engineering', checkIn:'8:52 AM', checkOut:'6:10 PM', hours:'9h 18m', status:'Present',  overtime:'1h 18m' },
    { name:'Priya Sharma', avatar:'PS', c:'bg-pink-500',   dept:'Design',      checkIn:'9:15 AM', checkOut:'',       hours:'',      status:'Present',  overtime:''      },
    { name:'Sofia Reyes',  avatar:'SR', c:'bg-teal-500',   dept:'Platform',    checkIn:'',       checkOut:'',       hours:'',      status:'On Leave',  overtime:''      },
    { name:'Marcus J.',    avatar:'MJ', c:'bg-orange-500', dept:'Data',        checkIn:'',       checkOut:'',       hours:'',      status:'Remote',   overtime:''      },
    { name:'Lena Fischer', avatar:'LF', c:'bg-purple-500', dept:'Marketing',   checkIn:'8:45 AM', checkOut:'5:30 PM', hours:'8h 45m', status:'Present',  overtime:''      },
    { name:'James Kim',    avatar:'JK', c:'bg-emerald-600',dept:'DevOps',      checkIn:'7:55 AM', checkOut:'6:40 PM', hours:'10h 45m',status:'Present',  overtime:'2h 45m' },
  ];

  const shifts = [
    { shift:'Morning Shift',  time:'8:00 AM  4:00 PM', count: 156, color: 'bg-blue-500'   },
    { shift:'Standard Shift', time:'9:00 AM  6:00 PM', count: 142, color: 'bg-emerald-500'},
    { shift:'Evening Shift',  time:'2:00 PM  10:00 PM',count:  28, color: 'bg-violet-500' },
    { shift:'Night Shift',    time:'10:00 PM  6:00 AM', count: 16, color: 'bg-slate-600'  },
  ];

  let calMonth = $state('April 2026');
  const startDay = 2; // April 1, 2026 is Wednesday (day index 2)
  let days = $derived(Array.from({ length: daysInMonth }, (_, i) => i + 1));
</script>

<svelte:head>
  <title>Attendance & Workforce Tracking  EmployPath</title>
</svelte:head>

<div class="bg-slate-50 min-h-screen">
  <PageHeader
    title="Attendance & Workforce Tracking"
    subtitle="Real-time presence, shift scheduling, and overtime management"
    icon={Clock}
    color="violet"
    breadcrumb={[{ label: 'EmployPath', href: '/' }, { label: 'Attendance', href: '/attendance' }]}
    primaryAction={{ label: 'Export Timesheet' }}
    secondaryAction={{ label: 'Manage Shifts' }}
  />

  <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
    <!-- Metrics -->
    <div class="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
      {#each metrics as m}
        <MetricCard label={m.label} value={m.value} trend={m.trend} trendUp={m.trendUp} icon={m.icon} color={m.color} subtitle={m.subtitle} />
      {/each}
    </div>

    <div class="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-6">
      <!-- Attendance Calendar Heatmap -->
      <div class="lg:col-span-2 bg-white rounded-2xl border border-slate-200 shadow-sm p-5">
        <div class="flex items-center justify-between mb-4">
          <h2 class="font-semibold text-slate-800">Monthly Attendance  {calMonth}</h2>
          <div class="flex gap-2">
            <button class="p-1.5 rounded-lg hover:bg-slate-100 text-slate-500 transition-colors"><ChevronLeft size={16} /></button>
            <button class="p-1.5 rounded-lg hover:bg-slate-100 text-slate-500 transition-colors"><ChevronRight size={16} /></button>
          </div>
        </div>
        <!-- Weekday headers -->
        <div class="grid grid-cols-7 gap-1.5 mb-1.5">
          {#each ['Sun','Mon','Tue','Wed','Thu','Fri','Sat'] as d}
            <div class="text-[11px] font-semibold text-slate-400 text-center py-1">{d}</div>
          {/each}
        </div>
        <!-- Day grid -->
        <div class="grid grid-cols-7 gap-1.5">
          {#each Array(startDay) as _}
            <div></div>
          {/each}
          {#each days as day}
            {@const st = dayStatus(day)}
            <div class="aspect-square flex flex-col items-center justify-center rounded-xl text-xs font-semibold {dayCls(st)} transition-colors duration-150">
              {day}
            </div>
          {/each}
        </div>
        <!-- Legend -->
        <div class="flex flex-wrap gap-4 mt-4 pt-3 border-t border-slate-100">
          {#each [['bg-emerald-100 text-emerald-700','Present'],['bg-red-100 text-red-600','Absent'],['bg-amber-100 text-amber-700','On Leave'],['bg-slate-100 text-slate-400','Weekend']] as [cls, label]}
            <div class="flex items-center gap-1.5">
              <div class="w-4 h-4 rounded-md {cls.split(' ')[0]}"></div>
              <span class="text-xs text-slate-500">{label}</span>
            </div>
          {/each}
        </div>
      </div>

      <!-- Shift Schedule -->
      <div class="bg-white rounded-2xl border border-slate-200 shadow-sm p-5">
        <h2 class="font-semibold text-slate-800 mb-4">Shift Schedule Today</h2>
        <div class="flex flex-col gap-3 mb-5">
          {#each shifts as s}
            <div class="flex items-center gap-3 p-3 rounded-xl bg-slate-50 border border-slate-100">
              <div class="w-2.5 h-10 rounded-full {s.color} flex-shrink-0"></div>
              <div class="flex-1">
                <p class="text-sm font-semibold text-slate-800">{s.shift}</p>
                <p class="text-xs text-slate-400">{s.time}</p>
              </div>
              <span class="text-sm font-bold text-slate-700">{s.count}</span>
            </div>
          {/each}
        </div>
        <div class="p-4 rounded-xl bg-amber-50 border border-amber-200">
          <div class="flex items-center gap-2 text-amber-700 font-semibold text-sm mb-1">
            <AlertCircle size={14} /> Overtime Alert
          </div>
          <p class="text-xs text-amber-600">6 employees exceeded 10 hours today. Review required.</p>
        </div>
      </div>
    </div>

    <!-- Team Attendance Log -->
    <div class="bg-white rounded-2xl border border-slate-200 shadow-sm p-5">
      <h2 class="font-semibold text-slate-800 mb-4">Today's Team Log</h2>
      <div class="overflow-x-auto">
        <table class="w-full text-sm">
          <thead>
            <tr class="border-b border-slate-100 bg-slate-50 text-xs font-semibold text-slate-400 uppercase tracking-wide">
              {#each ['Employee','Department','Check-in','Check-out','Hours','Status','Overtime'] as h}
                <th class="text-left px-4 py-3 whitespace-nowrap">{h}</th>
              {/each}
            </tr>
          </thead>
          <tbody class="divide-y divide-slate-100">
            {#each teamLog as r}
              <tr class="hover:bg-slate-50 transition-colors">
                <td class="px-4 py-3">
                  <div class="flex items-center gap-2.5">
                    <div class="w-7 h-7 rounded-full {r.c} text-white text-xs font-bold flex items-center justify-center flex-shrink-0">{r.avatar}</div>
                    <span class="font-medium text-slate-800">{r.name}</span>
                  </div>
                </td>
                <td class="px-4 py-3 text-slate-500">{r.dept}</td>
                <td class="px-4 py-3 text-slate-600 font-medium">{r.checkIn}</td>
                <td class="px-4 py-3 text-slate-600">{r.checkOut}</td>
                <td class="px-4 py-3 font-semibold text-slate-800">{r.hours}</td>
                <td class="px-4 py-3"><StatusBadge status={r.status} /></td>
                <td class="px-4 py-3 text-amber-600 font-semibold">{r.overtime}</td>
              </tr>
            {/each}
          </tbody>
        </table>
      </div>
    </div>
  </div>
</div>
