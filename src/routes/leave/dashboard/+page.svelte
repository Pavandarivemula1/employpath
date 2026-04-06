<script lang="ts">
  import { Palmtree, UserCircle, Umbrella, Coffee, Activity, ArrowRight, UserPlus } from 'lucide-svelte';

  const kpis = [
    { label: 'On Leave Today', value: '42', delta: '4% of Workforce', up: null, icon: Palmtree },
    { label: 'Pending Requests', value: '14', delta: 'Requires Manager Review', up: true, icon: UserPlus, alert: true },
    { label: 'Total Sick Leave', value: '18', delta: 'This week active', up: true, icon: Activity },
    { label: 'Upcoming Out of Office', value: '45', delta: 'Next 14 Days', up: null, icon: Umbrella },
  ];

  const upcoming = [
    { name: 'Sarah Jenkins', dept: 'Engineering', dates: 'May 1 - May 4', type: 'Annual Leave' },
    { name: 'Marcus Johnson', dept: 'Design', dates: 'Tomorrow (Half Day)', type: 'Personal' },
    { name: 'David Kim', dept: 'Sales', dates: 'May 10 - May 14', type: 'Vacation' },
  ];
</script>

<svelte:head><title>Time-Off Dashboard — EmployPath</title></svelte:head>

<div style="background:var(--surface);padding:28px 32px 36px;position:relative;overflow:hidden;flex-shrink:0;border-bottom:1px solid var(--border);">
  <div style="position:absolute;top:-80px;right:-80px;width:300px;height:300px;background:radial-gradient(circle,rgba(99, 102, 241,.07) 0%,transparent 70%);pointer-events:none;"></div>
  <div style="position:relative;z-index:1;display:flex;align-items:flex-end;justify-content:space-between;flex-wrap:wrap;gap:12px;">
    <div>
      <span style="color:var(--accent);display:block;margin-bottom:8px;font-size:11px;font-weight:700;text-transform:uppercase;letter-spacing:.12em;">Entity Time-Off</span>
      <h1 style="font-family:'Instrument Serif',serif;font-size:clamp(20px,2.5vw,30px);color:var(--ink);line-height:1.1;letter-spacing:-.02em;">
        Leave <em style="color:var(--accent);">Dashboard</em>
      </h1>
      <p style="font-size:12px;color:var(--ink-muted);margin-top:4px;">Global overview of active absenteeism and scheduled time off</p>
    </div>
    <div style="display:flex;gap:8px;">
      <button class="btn btn-outline" style="font-size:12px;padding:8px 14px;">Review Pending (14)</button>
      <button class="btn btn-accent" style="font-size:12px;padding:8px 14px;">Apply Leave</button>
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
    <div class="mini-card" style="border-radius:var(--r-lg);flex:1;">
      <div class="mini-card-title">My Leave Balances</div>
      <div style="display:flex;flex-direction:column;gap:16px;">
        <div>
          <div style="display:flex;justify-content:space-between;font-size:13px;font-weight:600;color:var(--ink);margin-bottom:6px;">
            Casual/Paid Leave <span>12 left</span>
          </div>
          <div style="height:6px;border-radius:10px;background:var(--surface);border:1px solid var(--border);overflow:hidden;">
            <div style="width:60%;height:100%;background:var(--accent);"></div>
          </div>
          <div style="display:flex;justify-content:space-between;font-size:11px;color:var(--ink-muted);margin-top:4px;">
            <span>Accrued: 24</span><span>Used: 12</span>
          </div>
        </div>
        <div>
          <div style="display:flex;justify-content:space-between;font-size:13px;font-weight:600;color:var(--ink);margin-bottom:6px;">
            Sick Leave <span>6 left</span>
          </div>
          <div style="height:6px;border-radius:10px;background:var(--surface);border:1px solid var(--border);overflow:hidden;">
            <div style="width:40%;height:100%;background:#ef4444;"></div>
          </div>
          <div style="display:flex;justify-content:space-between;font-size:11px;color:var(--ink-muted);margin-top:4px;">
            <span>Total: 10</span><span>Used: 4</span>
          </div>
        </div>
      </div>
    </div>
    
    <div class="mini-card" style="border-radius:var(--r-lg);flex:1.5;">
      <div class="mini-card-title">Upcoming Leave Calendar (Global)</div>
      <div style="display:flex;flex-direction:column;gap:12px;">
        {#each upcoming as u}
          <div style="padding:16px;border:1px solid var(--border);border-radius:var(--r-md);display:flex;align-items:center;justify-content:space-between;background:var(--white);">
            <div style="display:flex;align-items:center;gap:12px;">
              <div style="width:36px;height:36px;border-radius:50%;background:var(--surface);display:flex;align-items:center;justify-content:center;color:var(--ink-soft);font-weight:700;">{u.name.split(' ').map(n=>n[0]).join('')}</div>
              <div>
                <div style="font-size:13.5px;font-weight:600;color:var(--ink);">{u.name} <span style="font-weight:400;color:var(--ink-muted);font-size:12px;margin-left:4px;">({u.dept})</span></div>
                <div style="font-size:11.5px;color:var(--accent);font-weight:600;margin-top:2px;">{u.dates}</div>
              </div>
            </div>
            <div style="font-size:11.5px;color:var(--ink-muted);background:var(--surface);padding:4px 10px;border-radius:100px;border:1px solid var(--border);">
              {u.type}
            </div>
          </div>
        {/each}
      </div>
    </div>
  </div>
</div>
