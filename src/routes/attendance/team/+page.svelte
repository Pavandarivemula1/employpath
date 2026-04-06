<script lang="ts">
  import { ShieldCheck, BarChart3 } from 'lucide-svelte';

  const team = [
    { name: 'Sarah Jenkins', role: 'Frontend Lead', status: 'Working', in: '08:45 AM', hours: '4h 15m' },
    { name: 'Michael Chen', role: 'Backend Engineer', status: 'Late', in: '09:30 AM', hours: '3h 30m' },
    { name: 'Alice Robertson', role: 'Product Manager', status: 'On Leave', in: '--', hours: '--' },
  ];
</script>

<svelte:head><title>Team Attendance — EmployPath</title></svelte:head>

<div style="background:var(--surface);padding:28px 32px 36px;position:relative;overflow:hidden;flex-shrink:0;border-bottom:1px solid var(--border);">
  <div style="position:relative;z-index:1;display:flex;align-items:flex-end;justify-content:space-between;flex-wrap:wrap;gap:12px;">
    <div>
      <span style="color:var(--accent);display:block;margin-bottom:8px;font-size:11px;font-weight:700;text-transform:uppercase;letter-spacing:.12em;">Manager Hub</span>
      <h1 style="font-family:'Instrument Serif',serif;font-size:clamp(20px,2.5vw,30px);color:var(--ink);line-height:1.1;letter-spacing:-.02em;">
        Team <em style="color:var(--accent);">Attendance</em>
      </h1>
      <p style="font-size:12px;color:var(--ink-muted);margin-top:4px;">Approve timesheet overrides and monitor direct reports</p>
    </div>
    <div style="display:flex;gap:8px;">
      <button class="btn btn-outline" style="font-size:12px;padding:8px 14px;"><BarChart3 size={14}/> Team Stats</button>
      <button class="btn btn-accent" style="font-size:12px;padding:8px 14px;"><ShieldCheck size={14}/> Edit Approvals</button>
    </div>
  </div>
</div>

<div style="padding:20px 32px 48px;overflow-y:auto;flex:1;">
  <div class="mini-card" style="border-radius:var(--r-lg);">
    <div class="mini-card-title">Live Team Status (Today)</div>
    <div style="display:grid;gap:16px;">
      {#each team as t}
        <div style="padding:16px;border:1px solid var(--border);border-radius:var(--r-md);display:flex;align-items:center;justify-content:space-between;background:var(--white);">
          <div style="display:flex;align-items:center;gap:12px;">
            <div style="width:36px;height:36px;border-radius:50%;background:rgba(245,158,11,.15);color:var(--accent);display:flex;align-items:center;justify-content:center;font-size:12px;font-weight:700;">{t.name.split(' ').map(n=>n[0]).join('')}</div>
            <div>
              <div style="font-size:13.5px;font-weight:600;color:var(--ink);">{t.name}</div>
              <div style="font-size:11px;color:var(--ink-soft);margin-top:2px;">{t.role}</div>
            </div>
          </div>
          <div>
            <div style="font-size:12px;font-weight:600;color:var(--ink);">In: {t.in}</div>
            <div style="font-size:11px;color:var(--ink-muted);margin-top:2px;">Hours accumulated: {t.hours}</div>
          </div>
          <div>
            <span style="font-size:11px;font-weight:600;padding:4px 10px;border-radius:100px;
              background:{t.status==='Working'?'#fffbeb':t.status==='Late'?'#fef2f2':'var(--surface)'};
              color:{t.status==='Working'?'#d97706':t.status==='Late'?'#ef4444':'var(--ink-muted)'};
            ">{t.status}</span>
          </div>
        </div>
      {/each}
    </div>
  </div>
</div>
