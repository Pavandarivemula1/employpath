<script lang="ts">
  import { Users, Clock, CalendarOff, Target, CheckCircle2 } from 'lucide-svelte';

  const stats = [
    { label: 'Team Headcount', value: '14 Members', icon: Users },
    { label: 'Present Today', value: '12 On-Time', sub: '2 Late Check-Ins', icon: Clock },
    { label: 'Pending Leave Approvals', value: '3 Requests', icon: CalendarOff, warn: true },
    { label: 'Goals On Track', value: '11 / 14', sub: '3 At Risk', icon: Target },
  ];

  const members = [
    { name: 'Priya Nair', role: 'Senior Engineer', status: 'Present', task: 'Sprint Backlog Review' },
    { name: 'James Wu', role: 'DevOps Engineer', status: 'Remote', task: 'Pipeline Migration' },
    { name: 'Sarah Chen', role: 'Data Analyst', status: 'On Leave', task: '—' },
    { name: 'Tom Reyes', role: 'Engineer II', status: 'Late', task: 'API Integration Work' },
  ];
</script>

<svelte:head><title>Team Overview — Manager</title></svelte:head>

<div style="background:var(--surface);padding:28px 32px 36px;position:relative;overflow:hidden;flex-shrink:0;border-bottom:1px solid var(--border);">
  <div style="position:absolute;top:-80px;right:-80px;width:300px;height:300px;background:radial-gradient(circle,rgba(5,150,105,.06) 0%,transparent 70%);pointer-events:none;"></div>
  <div style="position:relative;z-index:1;">
    <span style="color:var(--accent);display:block;margin-bottom:8px;font-size:11px;font-weight:700;text-transform:uppercase;letter-spacing:.12em;">Team Supervision</span>
    <h1 style="font-family:'Instrument Serif',serif;font-size:clamp(20px,2.5vw,30px);color:var(--ink);line-height:1.1;letter-spacing:-.02em;">
      Team <em style="color:var(--accent);">Overview</em>
    </h1>
    <p style="font-size:12px;color:var(--ink-muted);margin-top:4px;">Your team's attendance, task workload, and pending approvals at a single glance</p>
  </div>
</div>

<div style="padding:20px 32px 48px;overflow-y:auto;flex:1;">
  <div style="display:grid;grid-template-columns:repeat(auto-fit, minmax(220px, 1fr));gap:16px;margin-bottom:24px;">
    {#each stats as s}
      <div style="background:var(--surface);border:1px solid {s.warn?'#fde68a':'var(--border)'};border-radius:var(--r-md);padding:18px;">
        <div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:10px;">
          <span style="font-size:11px;font-weight:600;color:var(--ink-soft);">{s.label}</span>
          <div style="color:{s.warn?'#d97706':'var(--accent)'}"><s.icon size={15}/></div>
        </div>
        <div style="font-size:22px;font-weight:700;color:{s.warn?'#92400e':'var(--ink)'};font-family:'Instrument Serif',serif;">{s.value}</div>
        {#if s.sub}<div style="font-size:11px;color:var(--ink-muted);margin-top:4px;">{s.sub}</div>{/if}
      </div>
    {/each}
  </div>

  <div class="mini-card" style="border-radius:var(--r-lg);">
    <div class="mini-card-title"><Users size={16}/> Team Status — Today</div>
    <table style="width:100%;border-collapse:collapse;font-size:12.5px;">
      <thead>
        <tr style="border-bottom:1px solid var(--border);">
          <th style="padding:10px;text-align:left;font-size:10px;font-weight:700;text-transform:uppercase;color:var(--ink-muted);">Member</th>
          <th style="padding:10px;text-align:left;font-size:10px;font-weight:700;text-transform:uppercase;color:var(--ink-muted);">Status</th>
          <th style="padding:10px;text-align:left;font-size:10px;font-weight:700;text-transform:uppercase;color:var(--ink-muted);">Current Task</th>
          <th style="padding:10px;text-align:right;"></th>
        </tr>
      </thead>
      <tbody>
        {#each members as m}
          <tr style="border-bottom:1px solid var(--border);" class="hover-row">
            <td style="padding:14px 10px;">
              <div style="font-weight:700;color:var(--ink);">{m.name}</div>
              <div style="font-size:11px;color:var(--ink-soft);margin-top:2px;">{m.role}</div>
            </td>
            <td style="padding:14px 10px;">
              <span style="font-size:11px;font-weight:700;padding:3px 8px;border-radius:4px;
                background:{m.status==='Present'?'#dcfce7':m.status==='Remote'?'#e0f2fe':m.status==='Late'?'#fef9c3':'#fef2f2'};
                color:{m.status==='Present'?'#16a34a':m.status==='Remote'?'#0369a1':m.status==='Late'?'#a16207':'#b91c1c'};">
                {m.status}
              </span>
            </td>
            <td style="padding:14px 10px;font-size:12px;color:var(--ink-soft);">{m.task}</td>
            <td style="padding:14px 10px;text-align:right;">
              <button class="btn btn-outline" style="font-size:11px;padding:5px 10px;background:white;"><CheckCircle2 size={13}/> 1:1</button>
            </td>
          </tr>
        {/each}
      </tbody>
    </table>
  </div>
</div>
