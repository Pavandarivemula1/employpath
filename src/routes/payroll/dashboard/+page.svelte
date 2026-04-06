<script lang="ts">
  import {
    DollarSign, TrendingUp, TrendingDown, AlertCircle, CheckCircle2,
    Clock, Users, FileText, Building2, Wallet
  } from 'lucide-svelte';

  const kpis = [
    { label: 'Total Payroll Cost', value: '$842,500', delta: '+2.4% vs last mo', up: true, icon: DollarSign },
    { label: 'Upcoming Payments', value: '$680,200', delta: 'Due in 3 days', up: null, icon: Wallet },
    { label: 'Pending Approvals', value: '4', delta: 'Requires action', up: null, icon: CheckCircle2, alert: true },
    { label: 'Tax Deductions', value: '$162,300', delta: 'Withheld to date', up: true, icon: TrendingDown },
  ];

  const alerts = [
    { text: 'Missing bank details for 3 new hires', type: 'error' },
    { text: 'Finance approval pending for Engineering payroll', type: 'warning' },
    { text: 'Q2 Bonus calculations ready for review', type: 'info' }
  ];

  const departments = [
    { name: 'Engineering', count: 42, cost: '$412,000', percentage: 48 },
    { name: 'Sales & Marketing', count: 28, cost: '$210,000', percentage: 25 },
    { name: 'Product & Design', count: 18, cost: '$145,000', percentage: 17 },
    { name: 'G&A', count: 12, cost: '$75,500', percentage: 10 },
  ];
</script>

<svelte:head>
  <title>Payroll Dashboard — EmployPath</title>
</svelte:head>

<!-- Hero Section -->
<div style="background:var(--surface);padding:28px 32px 36px;position:relative;overflow:hidden;flex-shrink:0;border-bottom:1px solid var(--border);">
  <div style="position:absolute;top:-80px;right:-80px;width:300px;height:300px;background:radial-gradient(circle,rgba(5, 150, 105,.07) 0%,transparent 70%);pointer-events:none;"></div>
  <div style="position:relative;z-index:1;display:flex;align-items:flex-end;justify-content:space-between;flex-wrap:wrap;gap:12px;">
    <div>
      <span style="color:var(--accent);display:block;margin-bottom:8px;font-size:11px;font-weight:700;text-transform:uppercase;letter-spacing:.12em;">Current Month Processing</span>
      <h1 style="font-family:'Instrument Serif',serif;font-size:clamp(20px,2.5vw,30px);color:var(--ink);line-height:1.1;letter-spacing:-.02em;">
        Payroll <em style="color:var(--accent);">Dashboard</em>
      </h1>
      <p style="font-size:12px;color:var(--ink-muted);margin-top:4px;">Overview of salary expenses and active processing tasks</p>
    </div>
    <div style="display:flex;gap:8px;">
      <button class="btn btn-outline" style="font-size:12px;padding:8px 14px;">Run Payroll</button>
      <button class="btn btn-accent" style="font-size:12px;padding:8px 14px;">View Payslips</button>
    </div>
  </div>
</div>

<div style="padding:20px 32px 48px;overflow-y:auto;flex:1;">
  
  <!-- KPI Cards -->
  <div style="display:grid;grid-template-columns:repeat(auto-fit, minmax(200px, 1fr));gap:16px;margin-bottom:24px;">
    {#each kpis as k}
      <div style="background:var(--surface);border:1px solid var(--border);border-radius:var(--r-md);padding:18px;">
        <div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:12px;">
          <span style="font-size:11.5px;font-weight:600;color:var(--ink-soft);">{k.label}</span>
          <span style="width:28px;height:28px;border-radius:8px;background:{k.alert ? '#fef2f2' : 'var(--surface)'};border:1px solid {k.alert ? '#fecaca' : 'var(--border)'};display:flex;align-items:center;justify-content:center;color:{k.alert ? '#ef4444' : 'var(--ink-muted)'};">
            <k.icon size={14} />
          </span>
        </div>
        <div style="font-size:24px;font-weight:600;color:var(--ink);letter-spacing:-.02em;margin-bottom:6px;">{k.value}</div>
        <div style="display:flex;align-items:center;gap:4px;font-size:11px;color:{k.up ? 'var(--accent)' : 'var(--ink-muted)'};font-weight:500;">
          {#if k.up}
            <TrendingUp size={12} />
          {/if}
          {k.delta}
        </div>
      </div>
    {/each}
  </div>

  <div class="preview-row" style="gap:20px;align-items:flex-start;">
    
    <!-- Left Column -->
    <div style="flex:2;display:flex;flex-direction:column;gap:20px;">
      
      <!-- Processing Status -->
      <div class="mini-card" style="border-radius:var(--r-lg);">
        <div class="mini-card-title">Processing Status (April 2026)</div>
        <div style="display:flex;align-items:center;gap:12px;margin-bottom:20px;">
          <div style="flex:1;height:6px;background:var(--surface);border-radius:10px;overflow:hidden;border:1px solid var(--border);">
            <div style="width:75%;height:100%;background:var(--accent);"></div>
          </div>
          <span style="font-size:12px;font-weight:600;color:var(--ink);">Step 3 of 4</span>
        </div>
        
        <div style="display:flex;flex-direction:column;gap:16px;">
          <div style="display:flex;align-items:center;gap:12px;">
            <div style="width:24px;height:24px;border-radius:50%;background:#dcfce7;color:#16a34a;display:flex;align-items:center;justify-content:center;"><CheckCircle2 size={12} stroke-width="3"/></div>
            <div style="flex:1;"><div style="font-size:13px;font-weight:600;color:var(--ink);">Time & Attendance Sync</div><div style="font-size:11px;color:var(--ink-muted);">Completed Apr 28, 10:00 AM</div></div>
          </div>
          <div style="display:flex;align-items:center;gap:12px;">
            <div style="width:24px;height:24px;border-radius:50%;background:#dcfce7;color:#16a34a;display:flex;align-items:center;justify-content:center;"><CheckCircle2 size={12} stroke-width="3"/></div>
            <div style="flex:1;"><div style="font-size:13px;font-weight:600;color:var(--ink);">Deductions & Taxes Applied</div><div style="font-size:11px;color:var(--ink-muted);">Completed Apr 28, 11:30 AM</div></div>
          </div>
          <div style="display:flex;align-items:center;gap:12px;">
            <div style="width:24px;height:24px;border-radius:50%;background:#fef3c7;color:#d97706;display:flex;align-items:center;justify-content:center;"><Clock size={12} stroke-width="3"/></div>
            <div style="flex:1;"><div style="font-size:13px;font-weight:600;color:var(--ink);">Pending Approvals</div><div style="font-size:11px;color:var(--ink-muted);">Waiting on Department Heads (4)</div></div>
            <button class="btn btn-ghost" style="font-size:11px;padding:4px 8px;">Review</button>
          </div>
          <div style="display:flex;align-items:center;gap:12px;opacity:0.5;">
            <div style="width:24px;height:24px;border-radius:50%;background:var(--surface);border:1px solid var(--border);color:var(--ink-muted);display:flex;align-items:center;justify-content:center;font-size:10px;font-weight:700;">4</div>
            <div style="flex:1;"><div style="font-size:13px;font-weight:600;color:var(--ink);">Final Disbursement</div><div style="font-size:11px;color:var(--ink-muted);">Scheduled for Apr 30</div></div>
          </div>
        </div>
      </div>
    </div>

    <!-- Right Column -->
    <div style="flex:1;display:flex;flex-direction:column;gap:20px;">
      
      <!-- Alerts -->
      <div class="mini-card" style="border-radius:var(--r-lg);">
        <div class="mini-card-title">Payroll Alerts</div>
        <div style="display:flex;flex-direction:column;gap:8px;">
          {#each alerts as a}
            <div style="padding:10px 12px;border-radius:var(--r-sm);border:1px solid {a.type==='error'?'#fecaca':a.type==='warning'?'#fde68a':'var(--border)'};background:{a.type==='error'?'#fef2f2':a.type==='warning'?'#fffbeb':'var(--surface)'};display:flex;align-items:flex-start;gap:8px;">
              <AlertCircle size={14} style="color:{a.type==='error'?'#ef4444':a.type==='warning'?'#d97706':'var(--ink-muted)'};margin-top:1px;"/>
              <span style="font-size:12px;color:var(--ink-soft);line-height:1.4;">{a.text}</span>
            </div>
          {/each}
        </div>
      </div>

      <!-- Department Breakdown -->
      <div class="mini-card" style="border-radius:var(--r-lg);">
        <div class="mini-card-title">Department Breakdown</div>
        <div style="display:flex;flex-direction:column;gap:12px;">
          {#each departments as d}
            <div>
              <div style="display:flex;justify-content:space-between;align-items:center;font-size:12px;margin-bottom:6px;">
                <span style="font-weight:500;color:var(--ink);">{d.name} <span style="color:var(--ink-muted);">({d.count})</span></span>
                <span style="font-weight:600;color:var(--ink-soft);">{d.cost}</span>
              </div>
              <div style="height:4px;background:var(--surface);border:1px solid var(--border);border-radius:10px;overflow:hidden;">
                <div style="height:100%;width:{d.percentage}%;background:var(--accent);"></div>
              </div>
            </div>
          {/each}
        </div>
      </div>

    </div>
  </div>
</div>
