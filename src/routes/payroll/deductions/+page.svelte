<script lang="ts">
  import { TrendingDown, ShieldAlert, CreditCard, Stethoscope, Landmark } from 'lucide-svelte';

  const deductions = [
    { name: 'Provident Fund (PF)', type: 'Statutory', employees: 142, amount: '$34,080', icon: Landmark, color: '#4338ca' },
    { name: 'Professional Tax (PT)', type: 'Statutory', employees: 142, amount: '$5,680', icon: Receipt, color: '#d97706' },
    { name: 'Health Insurance', type: 'Benefits', employees: 120, amount: '$12,000', icon: Stethoscope, color: '#16a34a' },
    { name: 'Loan Deductions', type: 'Repayment', employees: 14, amount: '$4,250', icon: CreditCard, color: '#ef4444' },
  ];
  import { Receipt } from 'lucide-svelte';
</script>

<svelte:head><title>Deduction Processing — EmployPath</title></svelte:head>

<div style="background:var(--surface);padding:28px 32px 36px;position:relative;overflow:hidden;flex-shrink:0;border-bottom:1px solid var(--border);">
  <div style="position:relative;z-index:1;display:flex;align-items:flex-end;justify-content:space-between;flex-wrap:wrap;gap:12px;">
    <div>
      <span style="color:var(--accent);display:block;margin-bottom:8px;font-size:11px;font-weight:700;text-transform:uppercase;letter-spacing:.12em;">Withholdings</span>
      <h1 style="font-family:'Instrument Serif',serif;font-size:clamp(20px,2.5vw,30px);color:var(--ink);line-height:1.1;letter-spacing:-.02em;">
        Deductions & <em style="color:var(--accent);">Liabilities</em>
      </h1>
      <p style="font-size:12px;color:var(--ink-muted);margin-top:4px;">Statutory and voluntary payroll deductions across the organization</p>
    </div>
  </div>
</div>

<div style="padding:20px 32px 48px;overflow-y:auto;flex:1;">
  <div class="mini-card" style="border-radius:var(--r-lg);">
    <div class="mini-card-title">April 2026 Liabilities Map</div>
    <div style="display:grid;grid-template-columns:repeat(auto-fit, minmax(240px, 1fr));gap:20px;">
      {#each deductions as d}
        <div style="padding:16px;border:1px solid var(--border);border-radius:var(--r-md);display:flex;flex-direction:column;gap:12px;">
          <div style="display:flex;align-items:center;justify-content:space-between;">
            <div style="display:flex;align-items:center;gap:8px;">
              <div style="background:{d.color}15;color:{d.color};padding:6px;border-radius:8px;"><d.icon size={16}/></div>
              <div style="font-size:13px;font-weight:600;color:var(--ink);">{d.name}</div>
            </div>
          </div>
          <div>
            <div style="font-size:20px;font-weight:700;color:var(--ink);">{d.amount}</div>
            <div style="font-size:11px;color:var(--ink-soft);margin-top:2px;">{d.employees} Employees • {d.type}</div>
          </div>
        </div>
      {/each}
    </div>
  </div>
</div>
