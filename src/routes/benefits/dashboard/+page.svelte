<script lang="ts">
  import { Gift, HeartPulse, Receipt, TrendingUp, PiggyBank } from 'lucide-svelte';

  const overview = [
    { label: 'Total Benefits Valuation', value: '$4.2M', diff: '+2.4% vs Last Year', icon: TrendingUp },
    { label: 'Employees Enrolled', value: '94%', diff: 'Company Match Limits', icon: HeartPulse },
    { label: 'Pending Reimbursements', value: '42', diff: '$12,450 Liability', icon: Receipt, alert: true },
  ];

  const breakdown = [
    { name: 'Health & Dental', percent: 45, color: '#10b981' },
    { name: 'Retirement (401k Match)', percent: 25, color: '#eab308' },
    { name: 'Allowances & Perks', percent: 20, color: '#3b82f6' },
    { name: 'Equity & Vesting', percent: 10, color: '#8b5cf6' },
  ];
</script>

<svelte:head><title>Benefits Dashboard — EmployPath</title></svelte:head>

<div style="background:var(--surface);padding:28px 32px 36px;position:relative;overflow:hidden;flex-shrink:0;border-bottom:1px solid var(--border);">
  <div style="position:absolute;top:-80px;right:-80px;width:300px;height:300px;background:radial-gradient(circle,rgba(16, 185, 129,.07) 0%,transparent 70%);pointer-events:none;"></div>
  <div style="position:relative;z-index:1;display:flex;align-items:flex-end;justify-content:space-between;flex-wrap:wrap;gap:12px;">
    <div>
      <span style="color:var(--accent);display:block;margin-bottom:8px;font-size:11px;font-weight:700;text-transform:uppercase;letter-spacing:.12em;">Compensation Mapping</span>
      <h1 style="font-family:'Instrument Serif',serif;font-size:clamp(20px,2.5vw,30px);color:var(--ink);line-height:1.1;letter-spacing:-.02em;">
        Benefits <em style="color:var(--accent);">Dashboard</em>
      </h1>
      <p style="font-size:12px;color:var(--ink-muted);margin-top:4px;">Global macro-metrics of reward distribution, enrollment velocities, and liabilities</p>
    </div>
  </div>
</div>

<div style="padding:20px 32px 48px;overflow-y:auto;flex:1;">
  <div style="display:grid;grid-template-columns:repeat(auto-fit, minmax(240px, 1fr));gap:16px;margin-bottom:24px;">
    {#each overview as o}
      <div style="background:var(--surface);border:1px solid var(--border);border-radius:var(--r-md);padding:18px;">
        <div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:12px;">
          <span style="font-size:11.5px;font-weight:600;color:var(--ink-soft);">{o.label}</span>
          <span style="width:28px;height:28px;border-radius:8px;background:{o.alert?'#fef2f2':'var(--white)'};border:1px solid {o.alert?'#fecaca':'var(--border)'};display:flex;align-items:center;justify-content:center;color:{o.alert?'#ef4444':'var(--ink-muted)'};">
            <o.icon size={14} />
          </span>
        </div>
        <div style="font-size:24px;font-weight:600;color:var(--ink);letter-spacing:-.02em;margin-bottom:6px;">{o.value}</div>
        <div style="display:flex;align-items:center;gap:4px;font-size:11px;color:{o.alert?'#ef4444':'var(--ink-muted)'};font-weight:500;">
          {o.diff}
        </div>
      </div>
    {/each}
  </div>

  <div class="preview-row" style="gap:20px;align-items:flex-start;">
    
    <div class="mini-card" style="border-radius:var(--r-lg);flex:1.5;">
      <div class="mini-card-title">Corporate Package Distribution</div>
      <div style="display:flex;flex-direction:column;gap:12px;">
        {#each breakdown as b}
          <div style="display:flex;align-items:center;gap:16px;">
            <div style="width:140px;font-size:12px;font-weight:600;color:var(--ink);text-align:right;">{b.name}</div>
            <div style="flex:1;height:8px;background:var(--surface);border:1px solid var(--border);border-radius:10px;overflow:hidden;">
              <div style="height:100%;width:{b.percent}%;background:{b.color};border-right:1px solid rgba(0,0,0,0.1);"></div>
            </div>
            <div style="width:40px;font-size:12px;font-weight:700;color:var(--ink-muted);">{b.percent}%</div>
          </div>
        {/each}
      </div>
    </div>

    <div class="mini-card" style="border-radius:var(--r-lg);flex:1;background:var(--accent);color:white;border:none;">
      <PiggyBank size={32} style="margin-bottom:12px;opacity:0.8;"/>
      <div style="font-size:18px;font-family:'Instrument Serif',serif;line-height:1.2;margin-bottom:8px;">Open Enrollment Closes in 14 Days</div>
      <div style="font-size:12px;opacity:0.8;line-height:1.4;">Ensure all enterprise staff lock their medical and dental allocations before the Q4 boundary strictly enforces rules.</div>
    </div>

  </div>
</div>
