<script lang="ts">
  import { HandCoins, WalletCards, TrendingUp, AlertTriangle, Play } from 'lucide-svelte';

  const stats = [
    { label: 'Total Payroll (April)', value: '$8.42M', delta: 'Run in 4 Days', icon: HandCoins, warn: true },
    { label: 'Pending Reimbursements', value: '14 Claims', delta: '$22,450 Total', icon: WalletCards, warn: true },
    { label: 'Payroll YTD (2026)', value: '$24.3M', delta: '+6.2% vs 2025', icon: TrendingUp },
    { label: 'Tax Filing Deadline', value: '12 Days', delta: 'Apr 17 — Q1 TDS', icon: AlertTriangle, warn: true },
  ];

  const recentRuns = [
    { period: 'March 2026', employees: 1248, total: '$8.20M', status: 'Completed' },
    { period: 'February 2026', employees: 1241, total: '$8.14M', status: 'Completed' },
    { period: 'April 2026', employees: 1251, total: '$8.42M', status: 'Pending' },
  ];
</script>

<svelte:head><title>Finance Overview — EmployPath</title></svelte:head>

<div style="background:var(--surface);padding:28px 32px 36px;position:relative;overflow:hidden;flex-shrink:0;border-bottom:1px solid var(--border);">
  <div style="position:absolute;top:-80px;right:-80px;width:300px;height:300px;background:radial-gradient(circle,rgba(21,128,61,.06) 0%,transparent 70%);pointer-events:none;"></div>
  <div style="position:relative;z-index:1;display:flex;align-items:flex-end;justify-content:space-between;flex-wrap:wrap;gap:12px;">
    <div>
      <span style="color:var(--accent);display:block;margin-bottom:8px;font-size:11px;font-weight:700;text-transform:uppercase;letter-spacing:.12em;">Corporate Treasury</span>
      <h1 style="font-family:'Instrument Serif',serif;font-size:clamp(20px,2.5vw,30px);color:var(--ink);line-height:1.1;letter-spacing:-.02em;">
        Finance <em style="color:var(--accent);">Overview</em>
      </h1>
      <p style="font-size:12px;color:var(--ink-muted);margin-top:4px;">Payroll processing status, pending approvals, and upcoming tax deadlines</p>
    </div>
    <button class="btn btn-accent" style="font-size:12px;padding:8px 14px;background:#15803d;border:none;">
      <Play size={14}/> Run April Payroll
    </button>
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
        <div style="font-size:11px;color:{s.warn?'#d97706':'var(--ink-muted)'};margin-top:4px;font-weight:600;">{s.delta}</div>
      </div>
    {/each}
  </div>

  <div class="mini-card" style="border-radius:var(--r-lg);">
    <div class="mini-card-title"><HandCoins size={16}/> Recent Payroll Runs</div>
    <table style="width:100%;border-collapse:collapse;font-size:12.5px;">
      <thead>
        <tr style="border-bottom:1px solid var(--border);">
          <th style="padding:10px;text-align:left;font-size:10px;font-weight:700;text-transform:uppercase;color:var(--ink-muted);">Period</th>
          <th style="padding:10px;text-align:left;font-size:10px;font-weight:700;text-transform:uppercase;color:var(--ink-muted);">Employees</th>
          <th style="padding:10px;text-align:left;font-size:10px;font-weight:700;text-transform:uppercase;color:var(--ink-muted);">Total Disbursed</th>
          <th style="padding:10px;text-align:right;">Status</th>
        </tr>
      </thead>
      <tbody>
        {#each recentRuns as r}
          <tr style="border-bottom:1px solid var(--border);" class="hover-row">
            <td style="padding:14px 10px;font-weight:700;color:var(--ink);">{r.period}</td>
            <td style="padding:14px 10px;font-weight:600;color:var(--ink-soft);">{r.employees.toLocaleString()}</td>
            <td style="padding:14px 10px;font-weight:700;color:var(--ink);font-family:'Instrument Serif',serif;font-size:15px;">{r.total}</td>
            <td style="padding:14px 10px;text-align:right;">
              {#if r.status === 'Completed'}
                <span style="font-size:11px;font-weight:700;color:#16a34a;background:#dcfce7;padding:3px 8px;border-radius:4px;">{r.status}</span>
              {:else}
                <button class="btn btn-outline" style="font-size:11px;padding:5px 12px;background:#fffbeb;border-color:#fde68a;color:#a16207;">
                  <Play size={12}/> Run Now
                </button>
              {/if}
            </td>
          </tr>
        {/each}
      </tbody>
    </table>
  </div>
</div>
