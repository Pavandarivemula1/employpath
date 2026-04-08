<script lang="ts">
  import '../landing.css';
  import {
    Clock, Calendar, Wifi, MapPin, AlertCircle,
    TrendingUp, Users, Timer, ChevronLeft, ChevronRight, Share, Box
  } from 'lucide-svelte';

  const metrics = [
    { label: 'Present Today',      value: '318',  subtitle: 'out of 342 employees', icon: Users,    c: 'rgba(16,185,129,0.1)', t: '#10b981' },
    { label: 'Remote Working',     value: '124',  subtitle: 'across 14 countries',  icon: Wifi,     c: 'rgba(59,130,246,0.1)', t: '#3b82f6' },
    { label: 'Overtime This Month',value: '842h', trend: '+12% vs last month', trendUp: false, icon: Timer, c: 'rgba(245,158,11,0.1)', t: '#f59e0b' },
    { label: 'Avg. Check-in Time', value: '9:04',  subtitle: 'AM (last 30 days)', icon: Clock,   c: 'rgba(139,92,246,0.1)', t: '#8b5cf6'  },
  ];

  // Calendar heatmap data Apr 2026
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
    const map: Record<string, { bg: string; color: string; hover?: string }> = {
      present: { bg: 'rgba(16,185,129,0.1)', color: '#10b981', hover: 'rgba(16,185,129,0.2)' },
      absent:  { bg: 'rgba(239,68,68,0.1)', color: '#ef4444', hover: 'rgba(239,68,68,0.2)' },
      leave:   { bg: 'rgba(245,158,11,0.1)', color: '#f59e0b' },
      weekend: { bg: 'var(--surface)', color: 'var(--ink-muted)' },
    };
    return map[status] ?? { bg: '', color: '' };
  }

  const teamLog = [
    { name:'Alex Torres',  avatar:'AT', c:'#6366f1', dept:'Engineering', checkIn:'8:52 AM', checkOut:'6:10 PM', hours:'9h 18m', status:'Present',  overtime:'1h 18m' },
    { name:'Priya Sharma', avatar:'PS', c:'#ec4899',   dept:'Design',      checkIn:'9:15 AM', checkOut:'',       hours:'--',      status:'Present',  overtime:'--'      },
    { name:'Sofia Reyes',  avatar:'SR', c:'#14b8a6',   dept:'Platform',    checkIn:'--',       checkOut:'--',       hours:'--',      status:'On Leave',  overtime:'--'      },
    { name:'Marcus J.',    avatar:'MJ', c:'#f97316', dept:'Data',        checkIn:'--',       checkOut:'--',       hours:'--',      status:'Remote',   overtime:'--'      },
    { name:'Lena Fischer', avatar:'LF', c:'#a855f7', dept:'Marketing',   checkIn:'8:45 AM', checkOut:'5:30 PM', hours:'8h 45m', status:'Present',  overtime:'--'      },
    { name:'James Kim',    avatar:'JK', c:'#059669',dept:'DevOps',      checkIn:'7:55 AM', checkOut:'6:40 PM', hours:'10h 45m',status:'Present',  overtime:'2h 45m' },
  ];

  const shifts = [
    { shift:'Morning Shift',  time:'8:00 AM - 4:00 PM', count: 156, color: '#3b82f6'   },
    { shift:'Standard Shift', time:'9:00 AM - 6:00 PM', count: 142, color: '#10b981'},
    { shift:'Evening Shift',  time:'2:00 PM - 10:00 PM',count:  28, color: '#8b5cf6' },
    { shift:'Night Shift',    time:'10:00 PM - 6:00 AM', count: 16, color: '#475569'  },
  ];

  let calMonth = 'April 2026';
  const startDay = 2; // April 1, 2026 is Wednesday (day index 2)
  let days = Array.from({ length: daysInMonth }, (_, i) => i + 1);
</script>

<svelte:head>
  <title>Attendance & Workforce Tracking — EmployPath</title>
  <link href="https://fonts.googleapis.com/css2?family=Instrument+Serif:ital@0;1&family=DM+Sans:wght@300;400;500;600&display=swap" rel="stylesheet">
</svelte:head>

<!-- Hero Section (ATS Style) -->
<div style="background:var(--surface);padding:28px 32px 36px;position:relative;overflow:hidden;flex-shrink:0;border-bottom:1px solid var(--border);">
  <div style="position:absolute;top:-80px;right:-80px;width:300px;height:300px;background:radial-gradient(circle,rgba(37,99,235,.07) 0%,transparent 70%);pointer-events:none;"></div>
  <div style="position:relative;z-index:1;display:flex;align-items:flex-end;justify-content:space-between;flex-wrap:wrap;gap:12px;">
    <div>
      <span class="section-label" style="color:var(--accent);display:block;margin-bottom:8px;">Attendance Tracker</span>
      <h1 style="font-family:'Instrument Serif',serif;font-size:clamp(20px,2.5vw,30px);color:var(--ink);line-height:1.1;letter-spacing:-.02em;">
        Workforce <em style="color:var(--accent);">Presence Engine</em>
      </h1>
      <p style="font-size:12px;color:var(--ink-muted);margin-top:4px;">Real-time presence, shift scheduling, and overtime management active overview.</p>
    </div>
    <div style="display:flex;gap:8px;">
      <button class="btn" style="background:var(--white);border:1px solid var(--border);font-size:12px;padding:8px 14px;">Manage Shifts</button>
      <button class="btn btn-accent" style="font-size:12px;padding:8px 14px;">Export Timesheet</button>
    </div>
  </div>
</div>

<div style="padding:20px 32px 48px;display:flex;flex-direction:column;gap:32px;overflow-y:auto;flex:1;">
  
  <div style="display:grid;grid-template-columns:repeat(auto-fit, minmax(240px, 1fr));gap:24px;">
    {#each metrics as m}
       {@const MetricIcon = m.icon}
       <div style="background:var(--white);border:1px solid var(--border);border-radius:var(--r-lg);padding:24px;box-shadow:var(--shadow-sm);display:flex;flex-direction:column;">
          <div style="display:flex;align-items:center;margin-bottom:16px;">
             <div style="width:40px;height:40px;background:{m.c};border-radius:var(--r-sm);display:flex;align-items:center;justify-content:center;color:{m.t};">
               <MetricIcon size={20}/>
             </div>
          </div>
          <h4 style="font-size:13px;font-weight:600;color:var(--ink);margin-bottom:4px;">{m.label}</h4>
          <div style="font-size:24px;font-weight:700;color:var(--ink);line-height:1.1;font-family:'Instrument Serif', serif;display:flex;align-items:baseline;gap:8px;margin-bottom:8px;">
            {m.value}
            {#if m.trend}
              <span style="font-family:'DM Sans', sans-serif;font-size:11px;font-weight:700;color:{m.trendUp ? '#10b981' : '#f59e0b'};background:{m.trendUp ? '#ecfdf5' : '#fffbeb'};padding:2px 8px;border-radius:100px;">
                {m.trend}
              </span>
            {/if}
          </div>
          {#if m.subtitle}
            <p style="font-size:12px;color:var(--ink-muted);font-weight:500;">{m.subtitle}</p>
          {/if}
       </div>
    {/each}
  </div>

  <div style="display:grid;grid-template-columns:repeat(auto-fit, minmax(360px, 1fr));gap:32px;">
     
     <div style="grid-column:1 / -1;">
        <div style="display:grid;grid-template-columns:repeat(auto-fit, minmax(320px, 1fr));gap:32px;">
          
          <div style="background:var(--white);border:1px solid var(--border);border-radius:var(--r-lg);padding:24px;box-shadow:var(--shadow-sm);">
             <div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:20px;">
                <h3 style="font-size:16px;font-weight:700;color:var(--ink);">Monthly Attendance • {calMonth}</h3>
                <div style="display:flex;gap:8px;">
                   <button style="border:none;background:var(--surface);width:28px;height:28px;border-radius:var(--r-sm);display:flex;align-items:center;justify-content:center;color:var(--ink-muted);cursor:pointer;"><ChevronLeft size={16}/></button>
                   <button style="border:none;background:var(--surface);width:28px;height:28px;border-radius:var(--r-sm);display:flex;align-items:center;justify-content:center;color:var(--ink-muted);cursor:pointer;"><ChevronRight size={16}/></button>
                </div>
             </div>
             
             <div style="display:grid;grid-template-columns:repeat(7, 1fr);gap:4px;margin-bottom:4px;">
               {#each ['Sun','Mon','Tue','Wed','Thu','Fri','Sat'] as d}
                 <div style="font-size:10px;font-weight:700;color:var(--ink-muted);text-transform:uppercase;text-align:center;padding-bottom:4px;">{d}</div>
               {/each}
             </div>

             <div style="display:grid;grid-template-columns:repeat(7, 1fr);gap:4px;">
               {#each Array(startDay) as _}
                 <div></div>
               {/each}
               {#each days as day}
                 {@const st = dayStatus(day)}
                 {@const styling = dayCls(st)}
                 <div style="aspect-ratio:1/1;border-radius:var(--r-sm);display:flex;align-items:center;justify-content:center;font-size:11px;font-weight:700;background:{styling.bg};color:{styling.color};">
                    {day}
                 </div>
               {/each}
             </div>

             <div style="display:flex;flex-wrap:wrap;gap:16px;margin-top:20px;padding-top:16px;border-top:1px solid var(--border);">
               {#each [{bg:'rgba(16,185,129,0.1)',color:'#10b981', l:'Present'},{bg:'rgba(239,68,68,0.1)',color:'#ef4444', l:'Absent'},{bg:'rgba(245,158,11,0.1)',color:'#f59e0b', l:'On Leave'},{bg:'var(--surface)',color:'var(--ink-muted)', l:'Weekend'}] as legend}
                 <div style="display:flex;align-items:center;gap:6px;">
                    <div style="width:12px;height:12px;border-radius:4px;background:{legend.bg};border:1px solid {legend.color};opacity:0.6;"></div>
                    <span style="font-size:11px;color:var(--ink-muted);font-weight:600;">{legend.l}</span>
                 </div>
               {/each}
             </div>
          </div>

          <div style="background:var(--white);border:1px solid var(--border);border-radius:var(--r-lg);padding:24px;box-shadow:var(--shadow-sm);display:flex;flex-direction:column;">
             <h3 style="font-size:16px;font-weight:700;color:var(--ink);margin-bottom:20px;">Shift Schedule Today</h3>
             <div style="display:flex;flex-direction:column;gap:12px;flex:1;">
               {#each shifts as s}
                 <div style="display:flex;align-items:center;gap:16px;background:var(--surface);border:1px solid var(--border);border-radius:var(--r-sm);padding:12px;">
                    <div style="width:4px;height:24px;border-radius:4px;background:{s.color};flex-shrink:0;"></div>
                    <div style="flex:1;">
                       <h4 style="font-size:13px;font-weight:700;color:var(--ink);">{s.shift}</h4>
                       <p style="font-size:11px;color:var(--ink-muted);margin-top:2px;">{s.time}</p>
                    </div>
                    <span style="font-size:13px;font-weight:700;color:var(--ink);">{s.count} <span style="font-size:11px;color:var(--ink-muted);font-weight:600;">pax</span></span>
                 </div>
               {/each}
             </div>

             <div style="margin-top:24px;background:#fffbeb;border:1px solid #fde68a;border-radius:var(--r-sm);padding:16px;">
                <div style="display:flex;align-items:center;gap:8px;color:#d97706;font-size:12px;font-weight:700;margin-bottom:4px;">
                   <AlertCircle size={14}/> Overtime Alert
                </div>
                <p style="font-size:12px;color:#b45309;">6 employees exceeded 10 hours today. Review required.</p>
             </div>
          </div>
        </div>
     </div>

     <div style="grid-column: 1 / -1; background:var(--white);border:1px solid var(--border);border-radius:var(--r-lg);padding:24px;box-shadow:var(--shadow-sm);overflow-x:auto;">
        <h3 style="font-size:16px;font-weight:700;color:var(--ink);margin-bottom:20px;">Today's Team Log</h3>
        
        <table style="width:100%;min-width:700px;border-collapse:collapse;">
           <thead>
             <tr>
               <th style="text-align:left;font-size:10px;font-weight:700;color:var(--ink-muted);text-transform:uppercase;letter-spacing:.05em;padding:12px;border-bottom:1px solid var(--border);">Employee</th>
               <th style="text-align:left;font-size:10px;font-weight:700;color:var(--ink-muted);text-transform:uppercase;letter-spacing:.05em;padding:12px;border-bottom:1px solid var(--border);">Department</th>
               <th style="text-align:left;font-size:10px;font-weight:700;color:var(--ink-muted);text-transform:uppercase;letter-spacing:.05em;padding:12px;border-bottom:1px solid var(--border);">Check-In</th>
               <th style="text-align:left;font-size:10px;font-weight:700;color:var(--ink-muted);text-transform:uppercase;letter-spacing:.05em;padding:12px;border-bottom:1px solid var(--border);">Check-Out</th>
               <th style="text-align:left;font-size:10px;font-weight:700;color:var(--ink-muted);text-transform:uppercase;letter-spacing:.05em;padding:12px;border-bottom:1px solid var(--border);">Hours</th>
               <th style="text-align:left;font-size:10px;font-weight:700;color:var(--ink-muted);text-transform:uppercase;letter-spacing:.05em;padding:12px;border-bottom:1px solid var(--border);">Status</th>
               <th style="text-align:left;font-size:10px;font-weight:700;color:var(--ink-muted);text-transform:uppercase;letter-spacing:.05em;padding:12px;border-bottom:1px solid var(--border);">Overtime</th>
             </tr>
           </thead>
           <tbody>
             {#each teamLog as r}
               <tr style="transition:background .2s;" onmouseenter={e => (e.currentTarget as HTMLElement).style.background='var(--surface)'} onmouseleave={e => (e.currentTarget as HTMLElement).style.background='transparent'}>
                 <td style="padding:12px;border-bottom:1px solid var(--border);">
                   <div style="display:flex;align-items:center;gap:12px;">
                      <div style="width:28px;height:28px;border-radius:50%;background:{r.c};color:#fff;font-size:10px;font-weight:700;display:flex;align-items:center;justify-content:center;">{r.avatar}</div>
                      <span style="font-size:13px;font-weight:600;color:var(--ink);">{r.name}</span>
                   </div>
                 </td>
                 <td style="padding:12px;border-bottom:1px solid var(--border);font-size:13px;color:var(--ink-muted);">{r.dept}</td>
                 <td style="padding:12px;border-bottom:1px solid var(--border);font-size:13px;font-weight:500;color:var(--ink);">{r.checkIn}</td>
                 <td style="padding:12px;border-bottom:1px solid var(--border);font-size:13px;color:var(--ink-muted);">{r.checkOut}</td>
                 <td style="padding:12px;border-bottom:1px solid var(--border);font-size:13px;font-weight:600;color:var(--ink);">{r.hours}</td>
                 <td style="padding:12px;border-bottom:1px solid var(--border);">
                   {#if r.status === 'Present'}
                     <span style="font-size:10px;font-weight:700;color:#10b981;background:#ecfdf5;padding:4px 8px;border-radius:100px;">Present</span>
                   {:else if r.status === 'On Leave'}
                     <span style="font-size:10px;font-weight:700;color:#f59e0b;background:#fffbeb;padding:4px 8px;border-radius:100px;">On Leave</span>
                   {:else}
                     <span style="font-size:10px;font-weight:700;color:#3b82f6;background:#eff6ff;padding:4px 8px;border-radius:100px;">{r.status}</span>
                   {/if}
                 </td>
                 <td style="padding:12px;border-bottom:1px solid var(--border);font-size:13px;font-weight:600;color:#d97706;">{r.overtime !== '--' ? r.overtime : ''}</td>
               </tr>
             {/each}
           </tbody>
        </table>
     </div>
  </div>

</div>
