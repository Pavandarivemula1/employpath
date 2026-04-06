<script lang="ts">
  import { Clock, CalendarOff, ScrollText, ArrowLeftRight } from 'lucide-svelte';

  const submodules = [
    { title: 'Attendance Tracking', desc: '96.2% On-Time Today — 12 Late Check-Ins Flagged', href: '/attendance/dashboard', icon: Clock },
    { title: 'Leave Management', desc: '14 Pending Leave Approvals — 3 Conflicts Detected', href: '/leave/dashboard', icon: CalendarOff },
    { title: 'Policy Management', desc: 'Company Policies, Code of Conduct, Handbooks', href: '/compliance/policies', icon: ScrollText },
    { title: 'Employee Lifecycle', desc: 'Hire → Transfers → Promotions → Offboarding Tracker', href: '/hris/lifecycle', icon: ArrowLeftRight },
  ];
</script>

<svelte:head><title>HR Operations — HR Manager</title></svelte:head>

<div style="background:var(--surface);padding:28px 32px 36px;position:relative;overflow:hidden;flex-shrink:0;border-bottom:1px solid var(--border);">
  <div style="position:relative;z-index:1;">
    <span style="color:var(--accent);display:block;margin-bottom:8px;font-size:11px;font-weight:700;text-transform:uppercase;letter-spacing:.12em;">Daily Administration</span>
    <h1 style="font-family:'Instrument Serif',serif;font-size:clamp(20px,2.5vw,30px);color:var(--ink);line-height:1.1;letter-spacing:-.02em;">
      HR <em style="color:var(--accent);">Operations</em>
    </h1>
    <p style="font-size:12px;color:var(--ink-muted);margin-top:4px;">Day-to-day HR admin — attendance, leave, policies, and the full employee lifecycle</p>
  </div>
</div>

<div style="padding:20px 32px 48px;overflow-y:auto;flex:1;">
  <div style="display:grid;grid-template-columns:repeat(auto-fit, minmax(300px, 1fr));gap:20px;">
    {#each submodules as s}
      <a href={s.href} style="background:var(--white);border:1px solid var(--border);border-radius:var(--r-md);padding:24px;display:flex;flex-direction:column;gap:16px;text-decoration:none;transition:box-shadow .2s;" class="hover-card">
        <div style="width:44px;height:44px;background:rgba(8,145,178,.08);color:var(--accent);border-radius:10px;display:flex;align-items:center;justify-content:center;">
          <s.icon size={22}/>
        </div>
        <div>
          <div style="font-size:15px;font-weight:700;color:var(--ink);">{s.title}</div>
          <div style="font-size:12px;color:var(--ink-soft);margin-top:4px;line-height:1.4;">{s.desc}</div>
        </div>
        <div style="margin-top:auto;font-size:11.5px;font-weight:700;color:var(--accent);">Open Module →</div>
      </a>
    {/each}
  </div>

  <div class="mini-card" style="border-radius:var(--r-lg);margin-top:24px;background:#f0f9ff;border-color:#bae6fd;">
    <div class="mini-card-title" style="color:#0369a1;border-bottom:1px solid #bae6fd;">📋 Access Boundary</div>
    <p style="font-size:12.5px;color:#0369a1;line-height:1.5;padding-top:12px;">
      As an HR Manager, you have full authority over attendance, leave, and lifecycle events. 
      <strong>Payroll processing, tax configuration, and billing</strong> require Organization Admin access.
    </p>
  </div>
</div>
