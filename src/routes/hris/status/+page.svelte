<script lang="ts">
  import { Activity, XOctagon, PauseCircle, CheckCircle2 } from 'lucide-svelte';

  const statusTags = [
    { name: 'Active Permanent', desc: 'Standard full-time or part-time W2 equivalents.', icon: CheckCircle2, color: '#16a34a', bg: '#dcfce7' },
    { name: 'On Probation', desc: 'New hires within the initial 90-180 day vetting window.', icon: Activity, color: '#f59e0b', bg: '#fef3c7' },
    { name: 'Leave of Absence', desc: 'Sabbatical, long-term medical, or parental tracking.', icon: PauseCircle, color: '#6366f1', bg: '#e0e7ff' },
    { name: 'Terminated / Resigned', desc: 'Offboarded personnel maintained for historical/compliance.', icon: XOctagon, color: '#ef4444', bg: '#fef2f2' },
  ];
</script>

<svelte:head><title>Employee Status — EmployPath</title></svelte:head>

<div style="background:var(--surface);padding:28px 32px 36px;position:relative;overflow:hidden;flex-shrink:0;border-bottom:1px solid var(--border);">
  <div style="position:relative;z-index:1;display:flex;align-items:flex-end;justify-content:space-between;flex-wrap:wrap;gap:12px;">
    <div>
      <span style="color:var(--accent);display:block;margin-bottom:8px;font-size:11px;font-weight:700;text-transform:uppercase;letter-spacing:.12em;">Designations</span>
      <h1 style="font-family:'Instrument Serif',serif;font-size:clamp(20px,2.5vw,30px);color:var(--ink);line-height:1.1;letter-spacing:-.02em;">
        Status <em style="color:var(--accent);">Management</em>
      </h1>
      <p style="font-size:12px;color:var(--ink-muted);margin-top:4px;">Define core platform operational states determining system access and payroll logic</p>
    </div>
  </div>
</div>

<div style="padding:20px 32px 48px;overflow-y:auto;flex:1;">
  <div class="mini-card" style="border-radius:var(--r-lg);">
    <div class="mini-card-title">Core Operating Flags</div>
    <div style="display:grid;grid-template-columns:repeat(auto-fit, minmax(280px, 1fr));gap:20px;">
      {#each statusTags as s}
        <div style="padding:20px;border:1px solid var(--border);border-radius:var(--r-md);background:var(--white);display:flex;flex-direction:column;gap:12px;">
          <div style="width:40px;height:40px;border-radius:10px;background:{s.bg};color:{s.color};display:flex;align-items:center;justify-content:center;"><s.icon size={20}/></div>
          <div style="font-size:15px;font-weight:700;color:var(--ink);">{s.name}</div>
          <div style="font-size:12px;color:var(--ink-soft);line-height:1.4;flex:1;">{s.desc}</div>
          <button class="btn btn-outline" style="width:100%;justify-content:center;font-size:12px;margin-top:8px;">Manage Members</button>
        </div>
      {/each}
    </div>
  </div>
</div>
