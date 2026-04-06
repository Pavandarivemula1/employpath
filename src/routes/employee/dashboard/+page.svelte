<script lang="ts">
  import { Download, CalendarOff, Target, Bell } from 'lucide-svelte';

  const info = [
    { label: 'Employee ID', value: 'EMP-10842' },
    { label: 'Department', value: 'Engineering' },
    { label: 'Manager', value: 'Rajesh Kumar' },
    { label: 'Employment Type', value: 'Full-Time' },
    { label: 'Joining Date', value: 'March 15, 2022' },
  ];

  const quickStats = [
    { label: 'Leave Balance', value: '12 Days', icon: CalendarOff, href: '/employee/leave' },
    { label: 'Current Score', value: '88 / 100', icon: Target, href: '/employee/performance' },
    { label: 'Pending Claims', value: '1 Claim', icon: Download, href: '/employee/expenses' },
  ];

  const notifications = [
    { text: 'Your Q2 performance review is now available', time: '2h ago', unread: true },
    { text: 'Leave request approved by Rajesh Kumar', time: 'Yesterday', unread: true },
    { text: 'New course assigned: Advanced System Design', time: '2 days ago', unread: false },
  ];
</script>

<svelte:head><title>My Dashboard — EmployPath</title></svelte:head>

<div style="background:var(--surface);padding:28px 32px 36px;position:relative;overflow:hidden;flex-shrink:0;border-bottom:1px solid var(--border);">
  <div style="position:absolute;top:-80px;right:-80px;width:300px;height:300px;background:radial-gradient(circle,rgba(2,132,199,.06) 0%,transparent 70%);pointer-events:none;"></div>
  <div style="position:relative;z-index:1;display:flex;align-items:center;gap:20px;flex-wrap:wrap;">
    <div style="width:64px;height:64px;border-radius:50%;background:var(--accent);color:white;display:flex;align-items:center;justify-content:center;font-size:24px;font-weight:700;flex-shrink:0;">P</div>
    <div>
      <span style="color:var(--accent);display:block;margin-bottom:4px;font-size:11px;font-weight:700;text-transform:uppercase;letter-spacing:.12em;">Self-Service Portal</span>
      <h1 style="font-family:'Instrument Serif',serif;font-size:clamp(18px,2.5vw,28px);color:var(--ink);line-height:1.1;letter-spacing:-.02em;">
        Welcome back, <em style="color:var(--accent);">Priya Nair</em>
      </h1>
      <p style="font-size:12px;color:var(--ink-muted);margin-top:4px;">Senior Engineer · EMP-10842 · Engineering</p>
    </div>
  </div>
</div>

<div style="padding:20px 32px 48px;overflow-y:auto;flex:1;">
  <div style="display:grid;grid-template-columns:repeat(auto-fit, minmax(200px, 1fr));gap:14px;margin-bottom:24px;">
    {#each quickStats as s}
      <a href={s.href} style="background:var(--surface);border:1px solid var(--border);border-radius:var(--r-md);padding:18px;display:flex;flex-direction:column;text-decoration:none;">
        <div style="color:var(--accent);margin-bottom:10px;"><s.icon size={18}/></div>
        <div style="font-size:22px;font-weight:700;color:var(--ink);font-family:'Instrument Serif',serif;">{s.value}</div>
        <div style="font-size:11px;color:var(--ink-soft);margin-top:4px;">{s.label}</div>
      </a>
    {/each}
  </div>

  <div style="display:grid;grid-template-columns:1fr 340px;gap:20px;">
    <div class="mini-card" style="border-radius:var(--r-lg);">
      <div class="mini-card-title">My Employment Profile</div>
      <div style="display:flex;flex-direction:column;gap:0;">
        {#each info as i}
          <div style="display:flex;justify-content:space-between;padding:12px 0;border-bottom:1px solid var(--border);">
            <span style="font-size:12px;font-weight:600;color:var(--ink-soft);">{i.label}</span>
            <span style="font-size:12px;font-weight:700;color:var(--ink);">{i.value}</span>
          </div>
        {/each}
      </div>
      <button class="btn btn-outline" style="width:100%;justify-content:center;font-size:12px;margin-top:16px;background:var(--white);">
        <Download size={14}/> Download Latest Payslip
      </button>
    </div>

    <div class="mini-card" style="border-radius:var(--r-lg);">
      <div class="mini-card-title"><Bell size={16}/> Notifications</div>
      <div style="display:flex;flex-direction:column;gap:8px;padding-top:8px;">
        {#each notifications as n}
          <div style="padding:12px;border-radius:var(--r-md);background:{n.unread?'rgba(2,132,199,.04)':'var(--white)'};border:1px solid {n.unread?'#bae6fd':'var(--border)'};">
            <div style="font-size:12.5px;font-weight:{n.unread?'600':'500'};color:var(--ink);line-height:1.4;">{n.text}</div>
            <div style="font-size:10px;color:var(--ink-muted);margin-top:4px;">{n.time}</div>
          </div>
        {/each}
      </div>
    </div>
  </div>
</div>
