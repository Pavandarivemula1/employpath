<script lang="ts">
  import { Users, UserX, Clock, Activity, BarChart3 } from 'lucide-svelte';

  const kpis = [
    { label: 'Present Today', value: '1,124', delta: '89.4%', up: true, icon: Users },
    { label: 'Absent', value: '42', delta: 'Leaves & Unplanned', up: false, icon: UserX, alert: true },
    { label: 'Late Arrivals', value: '86', delta: 'Missed 9:00 AM', up: false, icon: Clock, alert: true },
    { label: 'Currently Active', value: '1,012', delta: 'Online & Working', up: true, icon: Activity },
  ];

  const breakdown = [
    { name: 'Engineering', present: 320, total: 340, perc: 94 },
    { name: 'Sales & Marketing', present: 180, total: 210, perc: 85 },
    { name: 'Customer Support', present: 450, total: 470, perc: 95 },
    { name: 'Operations', present: 174, total: 228, perc: 76 },
  ];
</script>

<svelte:head><title>Attendance Dashboard — EmployPath</title></svelte:head>

<div style="background:var(--surface);padding:28px 32px 36px;position:relative;overflow:hidden;flex-shrink:0;border-bottom:1px solid var(--border);">
  <div style="position:absolute;top:-80px;right:-80px;width:300px;height:300px;background:radial-gradient(circle,rgba(245, 158, 11,.07) 0%,transparent 70%);pointer-events:none;"></div>
  <div style="position:relative;z-index:1;display:flex;align-items:flex-end;justify-content:space-between;flex-wrap:wrap;gap:12px;">
    <div>
      <span style="color:var(--accent);display:block;margin-bottom:8px;font-size:11px;font-weight:700;text-transform:uppercase;letter-spacing:.12em;">Entity Workforce</span>
      <h1 style="font-family:'Instrument Serif',serif;font-size:clamp(20px,2.5vw,30px);color:var(--ink);line-height:1.1;letter-spacing:-.02em;">
        Attendance <em style="color:var(--accent);">Dashboard</em>
      </h1>
      <p style="font-size:12px;color:var(--ink-muted);margin-top:4px;">Real-time overview of global employee check-ins and active shifts</p>
    </div>
    <div style="display:flex;gap:8px;">
      <button class="btn btn-outline" style="font-size:12px;padding:8px 14px;">View Live Logs</button>
    </div>
  </div>
</div>

<div style="padding:20px 32px 48px;overflow-y:auto;flex:1;">
  <div style="display:grid;grid-template-columns:repeat(auto-fit, minmax(200px, 1fr));gap:16px;margin-bottom:24px;">
    {#each kpis as k}
      <div style="background:var(--surface);border:1px solid var(--border);border-radius:var(--r-md);padding:18px;">
        <div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:12px;">
          <span style="font-size:11.5px;font-weight:600;color:var(--ink-soft);">{k.label}</span>
          <span style="width:28px;height:28px;border-radius:8px;background:{k.alert ? '#fef2f2' : 'var(--surface)'};border:1px solid {k.alert ? '#fecaca' : 'var(--border)'};display:flex;align-items:center;justify-content:center;color:{k.alert ? '#ef4444' : 'var(--ink-muted)'};">
            <k.icon size={14} />
          </span>
        </div>
        <div style="font-size:24px;font-weight:600;color:var(--ink);letter-spacing:-.02em;margin-bottom:6px;">{k.value}</div>
        <div style="display:flex;align-items:center;gap:4px;font-size:11px;color:{k.alert ? '#ef4444' : 'var(--ink-muted)'};font-weight:500;">
          {k.delta}
        </div>
      </div>
    {/each}
  </div>

  <div class="preview-row" style="gap:20px;align-items:flex-start;">
    <div class="mini-card" style="border-radius:var(--r-lg);flex:2;">
      <div class="mini-card-title">Department Real-Time Distribution</div>
      <div style="display:flex;flex-direction:column;gap:16px;">
        {#each breakdown as b}
          <div>
            <div style="display:flex;justify-content:space-between;align-items:center;font-size:12px;margin-bottom:6px;">
              <span style="font-weight:600;color:var(--ink);">{b.name}</span>
              <span style="font-size:11px;color:var(--ink-soft);">{b.present} / {b.total} Present (<span style="color:{b.perc < 80 ? '#ef4444' : 'var(--ink)'};">{b.perc}%</span>)</span>
            </div>
            <div style="height:6px;background:var(--surface);border:1px solid var(--border);border-radius:10px;overflow:hidden;">
              <div style="height:100%;width:{b.perc}%;background:{b.perc < 80 ? '#f59e0b' : 'var(--accent)'};"></div>
            </div>
          </div>
        {/each}
      </div>
    </div>
    
    <div class="mini-card" style="border-radius:var(--r-lg);flex:1;">
      <div class="mini-card-title">Weekly Trend</div>
      <div style="background:#f8fafc;border:1px dashed var(--border);border-radius:var(--r-md);padding:32px 20px;text-align:center;">
        <BarChart3 size={24} style="color:var(--ink-muted);margin:0 auto 12px;"/>
        <div style="font-size:13px;font-weight:600;color:var(--ink);">Metrics Syncing</div>
        <div style="font-size:11.5px;color:var(--ink-soft);margin-top:4px;">Rolling 7-day attendance availability graph generating context...</div>
      </div>
    </div>
  </div>
</div>
