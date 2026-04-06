<script lang="ts">
  import { UserPlus, Users, CalendarOff, Target, AlertCircle } from 'lucide-svelte';

  const stats = [
    { label: 'Open Requisitions', value: '32 Roles', link: '/hr-manager/talent', icon: UserPlus },
    { label: 'Active Employees', value: '1,248 Headcount', link: '/hr-manager/employees', icon: Users },
    { label: 'Pending Leave Approvals', value: '14 Requests', link: '/hr-manager/operations', icon: CalendarOff },
    { label: 'Overdue Reviews', value: '8 Pending', link: '/hr-manager/performance', icon: Target, warn: true },
  ];

  const alerts = [
    { text: 'Alex Torres — Offer Letter Expires in 48 Hours', type: 'warn' },
    { text: 'Q2 Performance Review Cycle Deadline: April 15', type: 'info' },
    { text: 'Maria Santos — Probation Period Ending Tomorrow', type: 'warn' },
  ];
</script>

<svelte:head><title>HR Dashboard — EmployPath</title></svelte:head>

<div style="background:var(--surface);padding:28px 32px 36px;position:relative;overflow:hidden;flex-shrink:0;border-bottom:1px solid var(--border);">
  <div style="position:absolute;top:-80px;right:-80px;width:300px;height:300px;background:radial-gradient(circle,rgba(8,145,178,.06) 0%,transparent 70%);pointer-events:none;"></div>
  <div style="position:relative;z-index:1;">
    <span style="color:var(--accent);display:block;margin-bottom:8px;font-size:11px;font-weight:700;text-transform:uppercase;letter-spacing:.12em;">People Operations</span>
    <h1 style="font-family:'Instrument Serif',serif;font-size:clamp(20px,2.5vw,30px);color:var(--ink);line-height:1.1;letter-spacing:-.02em;">
      HR Manager <em style="color:var(--accent);">Overview</em>
    </h1>
    <p style="font-size:12px;color:var(--ink-muted);margin-top:4px;">Your daily people-operations snapshot — hiring, team health, attendance, and reviews</p>
  </div>
</div>

<div style="padding:20px 32px 48px;overflow-y:auto;flex:1;">
  <div style="display:grid;grid-template-columns:repeat(auto-fit, minmax(240px, 1fr));gap:16px;margin-bottom:24px;">
    {#each stats as s}
      <a href={s.link} style="background:var(--surface);border:1px solid {s.warn?'#fde68a':'var(--border)'};border-radius:var(--r-md);padding:20px;display:flex;flex-direction:column;text-decoration:none;min-height:120px;transition:box-shadow .2s;" class="hover-card">
        <div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:12px;">
          <span style="font-size:11px;font-weight:600;color:var(--ink-soft);">{s.label}</span>
          <div style="color:{s.warn?'#d97706':'var(--accent)'}"><s.icon size={15}/></div>
        </div>
        <div style="font-size:22px;font-weight:700;color:{s.warn?'#92400e':'var(--ink)'};font-family:'Instrument Serif',serif;">{s.value}</div>
      </a>
    {/each}
  </div>

  <div class="mini-card" style="border-radius:var(--r-lg);">
    <div class="mini-card-title"><AlertCircle size={16}/> Priority HR Alerts</div>
    <div style="display:flex;flex-direction:column;gap:10px;">
      {#each alerts as a}
        <div style="display:flex;align-items:center;gap:12px;padding:12px 14px;background:{a.type==='warn'?'#fffbeb':'#f0f9ff'};border:1px solid {a.type==='warn'?'#fde68a':'#bae6fd'};border-radius:var(--r-md);font-size:13px;font-weight:600;color:{a.type==='warn'?'#92400e':'#0e7490'};">
          <div style="width:6px;height:6px;border-radius:50%;background:{a.type==='warn'?'#f59e0b':'#0ea5e9'};flex-shrink:0;"></div>
          {a.text}
        </div>
      {/each}
    </div>
  </div>
</div>
