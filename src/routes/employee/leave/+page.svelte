<script lang="ts">
  import { CalendarOff, Send, Clock } from 'lucide-svelte';

  const balances = [
    { type: 'Annual Leave', used: 6, total: 18 },
    { type: 'Sick Leave', used: 1, total: 10 },
    { type: 'Casual Leave', used: 2, total: 6 },
  ];

  const history = [
    { dates: 'Mar 28 – Apr 1', type: 'Annual Leave', days: 5, status: 'Approved' },
    { dates: 'Feb 14', type: 'Sick Leave', days: 1, status: 'Approved' },
    { dates: 'Apr 10', type: 'Casual Leave', days: 1, status: 'Pending' },
  ];
</script>

<svelte:head><title>Leave & Attendance — Employee</title></svelte:head>

<div style="background:var(--surface);padding:28px 32px 36px;position:relative;overflow:hidden;flex-shrink:0;border-bottom:1px solid var(--border);">
  <div style="position:relative;z-index:1;display:flex;align-items:flex-end;justify-content:space-between;flex-wrap:wrap;gap:12px;">
    <div>
      <span style="color:var(--accent);display:block;margin-bottom:8px;font-size:11px;font-weight:700;text-transform:uppercase;letter-spacing:.12em;">Time Off & Attendance</span>
      <h1 style="font-family:'Instrument Serif',serif;font-size:clamp(20px,2.5vw,30px);color:var(--ink);line-height:1.1;letter-spacing:-.02em;">
        Leave & <em style="color:var(--accent);">Attendance</em>
      </h1>
      <p style="font-size:12px;color:var(--ink-muted);margin-top:4px;">Apply for leave, track your balances, and review your daily attendance records</p>
    </div>
    <button class="btn btn-accent" style="font-size:12px;padding:8px 14px;">
      <Send size={14}/> Apply for Leave
    </button>
  </div>
</div>

<div style="padding:20px 32px 48px;overflow-y:auto;flex:1;">
  <div style="display:grid;grid-template-columns:1fr 1fr;gap:20px;">

    <div class="mini-card" style="border-radius:var(--r-lg);">
      <div class="mini-card-title"><CalendarOff size={16}/> Leave Balances</div>
      <div style="display:flex;flex-direction:column;gap:16px;padding-top:8px;">
        {#each balances as b}
          <div>
            <div style="display:flex;justify-content:space-between;margin-bottom:6px;">
              <span style="font-size:12.5px;font-weight:600;color:var(--ink);">{b.type}</span>
              <span style="font-size:12px;font-weight:700;color:var(--ink-soft);">{b.total - b.used} <span style="font-weight:500;color:var(--ink-muted);">/ {b.total} days left</span></span>
            </div>
            <div style="height:8px;background:var(--surface);border-radius:4px;overflow:hidden;">
              <div style="height:100%;width:{(b.used/b.total)*100}%;background:var(--accent);border-radius:4px;"></div>
            </div>
          </div>
        {/each}
      </div>
    </div>

    <div class="mini-card" style="border-radius:var(--r-lg);">
      <div class="mini-card-title"><Clock size={16}/> Attendance — This Week</div>
      <div style="display:flex;flex-direction:column;gap:10px;padding-top:8px;">
        {#each [['Mon', '9:02 AM', '6:14 PM', '9h 12m'], ['Tue', '8:58 AM', '6:30 PM', '9h 32m'], ['Wed', '9:11 AM', 'Active', '—'], ['Thu', '—', '—', 'Leave'], ['Fri', '—', '—', 'Upcoming']] as [d, i, o, h]}
          <div style="display:flex;align-items:center;justify-content:space-between;padding:10px 12px;background:{d==='Wed'?'#f0f9ff':d==='Thu'?'#f0fdf4':'var(--white)'};border:1px solid var(--border);border-radius:var(--r-md);">
            <div style="width:36px;font-size:12px;font-weight:700;color:var(--ink);">{d}</div>
            <div style="flex:1;font-size:11.5px;color:var(--ink-soft);">{i} → {o}</div>
            <div style="font-size:11px;font-weight:700;color:{d==='Thu'?'#16a34a':d==='Fri'?'var(--ink-muted)':'var(--ink)'};">{h}</div>
          </div>
        {/each}
      </div>
    </div>

  </div>

  <div class="mini-card" style="border-radius:var(--r-lg);margin-top:20px;">
    <div class="mini-card-title">Leave History</div>
    <table style="width:100%;border-collapse:collapse;font-size:12.5px;">
      <thead>
        <tr style="border-bottom:1px solid var(--border);">
          <th style="padding:10px;text-align:left;font-size:10px;font-weight:700;text-transform:uppercase;color:var(--ink-muted);">Period</th>
          <th style="padding:10px;text-align:left;font-size:10px;font-weight:700;text-transform:uppercase;color:var(--ink-muted);">Type</th>
          <th style="padding:10px;text-align:left;font-size:10px;font-weight:700;text-transform:uppercase;color:var(--ink-muted);">Days</th>
          <th style="padding:10px;text-align:right;font-size:10px;font-weight:700;text-transform:uppercase;color:var(--ink-muted);">Status</th>
        </tr>
      </thead>
      <tbody>
        {#each history as h}
          <tr style="border-bottom:1px solid var(--border);" class="hover-row">
            <td style="padding:12px 10px;font-weight:600;color:var(--ink);">{h.dates}</td>
            <td style="padding:12px 10px;color:var(--ink-soft);">{h.type}</td>
            <td style="padding:12px 10px;font-weight:600;color:var(--ink);">{h.days}</td>
            <td style="padding:12px 10px;text-align:right;">
              <span style="font-size:11px;font-weight:700;padding:3px 8px;border-radius:4px;
                background:{h.status==='Approved'?'#dcfce7':'#fef9c3'};
                color:{h.status==='Approved'?'#16a34a':'#a16207'};">
                {h.status}
              </span>
            </td>
          </tr>
        {/each}
      </tbody>
    </table>
  </div>
</div>
