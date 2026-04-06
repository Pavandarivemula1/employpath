<script lang="ts">
  import { Users, Clock, CalendarOff, Target } from 'lucide-svelte';

  const submodules = [
    {
      title: 'Team Dashboard',
      desc: '14 Members — 12 Present, 2 Late Today',
      href: '/manager/dashboard',
      icon: Users,
    },
    {
      title: 'Team Attendance',
      desc: 'Check-ins, Check-outs, Remote flags — Daily Rollup',
      href: '/attendance/team',
      icon: Clock,
    },
    {
      title: 'Leave Approvals',
      desc: '3 Pending Requests — 1 Overlapping with Sprint Week',
      href: '/leave/team',
      icon: CalendarOff,
      warn: true,
    },
    {
      title: 'Team Performance',
      desc: '74% Avg Goal Progress — Q2 Review Cycle Open',
      href: '/performance/dashboard',
      icon: Target,
    },
  ];
</script>

<svelte:head><title>Team Management — Manager</title></svelte:head>

<div style="background:var(--surface);padding:28px 32px 36px;position:relative;overflow:hidden;flex-shrink:0;border-bottom:1px solid var(--border);">
  <div style="position:relative;z-index:1;">
    <span style="color:var(--accent);display:block;margin-bottom:8px;font-size:11px;font-weight:700;text-transform:uppercase;letter-spacing:.12em;">Supervision Controls</span>
    <h1 style="font-family:'Instrument Serif',serif;font-size:clamp(20px,2.5vw,30px);color:var(--ink);line-height:1.1;letter-spacing:-.02em;">
      Team <em style="color:var(--accent);">Management</em>
    </h1>
    <p style="font-size:12px;color:var(--ink-muted);margin-top:4px;">Monitor attendance, process leave requests, and track performance across your entire team</p>
  </div>
</div>

<div style="padding:20px 32px 48px;overflow-y:auto;flex:1;">
  <div style="display:grid;grid-template-columns:repeat(auto-fit, minmax(300px, 1fr));gap:20px;">
    {#each submodules as s}
      <a href={s.href} style="background:var(--white);border:1px solid {s.warn?'#fde68a':'var(--border)'};border-radius:var(--r-md);padding:24px;display:flex;flex-direction:column;gap:16px;text-decoration:none;transition:box-shadow .2s;" class="hover-card">
        <div style="width:44px;height:44px;background:{s.warn?'#fef3c7':'rgba(5,150,105,.08)'};color:{s.warn?'#d97706':'var(--accent)'};border-radius:10px;display:flex;align-items:center;justify-content:center;">
          <s.icon size={22}/>
        </div>
        <div>
          <div style="font-size:15px;font-weight:700;color:var(--ink);">{s.title}</div>
          <div style="font-size:12px;color:var(--ink-soft);margin-top:4px;line-height:1.4;">{s.desc}</div>
        </div>
        <div style="margin-top:auto;font-size:11.5px;font-weight:700;color:{s.warn?'#d97706':'var(--accent)'};">Open Module →</div>
      </a>
    {/each}
  </div>
</div>
