<script lang="ts">
  import { Users, HandCoins, AlertTriangle, Play } from 'lucide-svelte';

  const metrics = [
    { label: 'Total Global Employees', value: '1,248', link: 'View in HRIS', url: '/hris/dashboard', icon: Users },
    { label: 'Trailing Monthly Payroll', value: '$8.4M', link: 'View Treasury', url: '/payroll/dashboard', icon: HandCoins },
    { label: 'Critical Compliance Alerts', value: '3 Action Required', link: 'Resolve Now', url: '/compliance/dashboard', icon: AlertTriangle, danger: true },
  ];
</script>

<svelte:head><title>Admin Hub — EmployPath</title></svelte:head>

<div style="background:var(--surface);padding:28px 32px 36px;position:relative;overflow:hidden;flex-shrink:0;border-bottom:1px solid var(--border);">
  <div style="position:absolute;top:-80px;right:-80px;width:300px;height:300px;background:radial-gradient(circle,rgba(79, 70, 229,.07) 0%,transparent 70%);pointer-events:none;"></div>
  <div style="position:relative;z-index:1;display:flex;align-items:flex-end;justify-content:space-between;flex-wrap:wrap;gap:12px;">
    <div>
      <span style="color:var(--accent);display:block;margin-bottom:8px;font-size:11px;font-weight:700;text-transform:uppercase;letter-spacing:.12em;">Root Hierarchy</span>
      <h1 style="font-family:'Instrument Serif',serif;font-size:clamp(20px,2.5vw,30px);color:var(--ink);line-height:1.1;letter-spacing:-.02em;">
        Organization <em style="color:var(--accent);">Dashboard</em>
      </h1>
      <p style="font-size:12px;color:var(--ink-muted);margin-top:4px;">Master command center controlling 15 independent organizational intelligence tools</p>
    </div>
  </div>
</div>

<div style="padding:20px 32px 48px;overflow-y:auto;flex:1;">
  <div style="display:grid;grid-template-columns:repeat(auto-fit, minmax(280px, 1fr));gap:16px;margin-bottom:24px;">
    {#each metrics as m}
      <div style="background:var(--surface);border:1px solid {m.danger?'#fecaca':'var(--border)'};border-radius:var(--r-md);padding:20px;display:flex;flex-direction:column;min-height:140px;">
        <div style="display:flex;align-items:center;justify-content:space-between;">
          <div style="font-size:11.5px;font-weight:600;color:var(--ink-soft);text-transform:uppercase;">{m.label}</div>
          <div style="color:{m.danger?'#ef4444':'var(--accent)'};"><m.icon size={16}/></div>
        </div>
        <div style="font-size:32px;font-weight:700;color:{m.danger?'#b91c1c':'var(--ink)'};font-family:'Instrument Serif',serif;margin-top:12px;">{m.value}</div>
        <a href={m.url} style="margin-top:auto;font-size:11px;font-weight:700;color:{m.danger?'#b91c1c':'var(--accent)'};text-decoration:none;display:flex;align-items:center;gap:4px;">
          {m.link} <Play size={10} fill="currentColor"/>
        </a>
      </div>
    {/each}
  </div>

  <div class="mini-card" style="border-radius:var(--r-lg);">
    <div class="mini-card-title">Orchestration Links</div>
    
    <div style="display:grid;grid-template-columns:repeat(auto-fit, minmax(200px, 1fr));gap:12px;">
      <a href="/ats/dashboard" style="display:block;padding:16px;border:1px solid var(--border);border-radius:var(--r-md);background:var(--white);text-decoration:none;">
        <div style="font-size:13px;font-weight:700;color:var(--ink);">Talent Acquisition</div>
        <div style="font-size:11px;color:var(--ink-soft);margin-top:4px;">32 Open Requisitions</div>
      </a>
      <a href="/leave/dashboard" style="display:block;padding:16px;border:1px solid var(--border);border-radius:var(--r-md);background:var(--white);text-decoration:none;">
        <div style="font-size:13px;font-weight:700;color:var(--ink);">Leave Management</div>
        <div style="font-size:11px;color:var(--ink-soft);margin-top:4px;">14 Pending Approvals</div>
      </a>
      <a href="/learning/dashboard" style="display:block;padding:16px;border:1px solid var(--border);border-radius:var(--r-md);background:var(--white);text-decoration:none;">
        <div style="font-size:13px;font-weight:700;color:var(--ink);">Learning Base</div>
        <div style="font-size:11px;color:var(--ink-soft);margin-top:4px;">Course Library Access</div>
      </a>
    </div>
  </div>
</div>
