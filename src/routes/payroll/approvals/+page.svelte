<script lang="ts">
  import { CheckCircle2, AlertCircle, Clock, FileSignature, Landmark } from 'lucide-svelte';

  const approvals = [
    { name: 'Engineering Department', employees: 42, amount: '$412,000', manager: 'Sarah Jenkins', fin: 'Pending', type: 'Regular' },
    { name: 'Sales & Marketing', employees: 28, amount: '$210,000', manager: 'Approved', fin: 'Pending', type: 'Regular + Comms' },
  ];
</script>

<svelte:head><title>Payroll Approvals — EmployPath</title></svelte:head>

<div style="background:var(--surface);padding:28px 32px 36px;position:relative;overflow:hidden;flex-shrink:0;border-bottom:1px solid var(--border);">
  <div style="position:relative;z-index:1;display:flex;align-items:flex-end;justify-content:space-between;flex-wrap:wrap;gap:12px;">
    <div>
      <span style="color:var(--accent);display:block;margin-bottom:8px;font-size:11px;font-weight:700;text-transform:uppercase;letter-spacing:.12em;">Gatekeeping & Audit</span>
      <h1 style="font-family:'Instrument Serif',serif;font-size:clamp(20px,2.5vw,30px);color:var(--ink);line-height:1.1;letter-spacing:-.02em;">
        Payroll <em style="color:var(--accent);">Approvals</em>
      </h1>
      <p style="font-size:12px;color:var(--ink-muted);margin-top:4px;">Multi-tier authorization workflows before central disbursement</p>
    </div>
  </div>
</div>

<div style="padding:20px 32px 48px;overflow-y:auto;flex:1;">
  <div class="mini-card" style="border-radius:var(--r-lg);">
    <div class="mini-card-title">Run ID: PR-2026-04-A Pending Actions</div>
    <div style="display:flex;flex-direction:column;gap:16px;">
      {#each approvals as a}
        <div style="padding:20px;border:1px solid var(--border);border-radius:var(--r-md);background:var(--white);">
          <div style="display:flex;justify-content:space-between;align-items:flex-start;margin-bottom:24px;">
            <div>
              <div style="font-size:15px;font-weight:600;color:var(--ink);">{a.name}</div>
              <div style="font-size:12px;color:var(--ink-soft);margin-top:2px;">{a.employees} Employees • {a.type}</div>
            </div>
            <div style="font-size:18px;font-weight:700;color:var(--ink);">{a.amount}</div>
          </div>
          
          <div style="display:flex;align-items:center;gap:12px;">
            <div style="flex:1;background:var(--surface);padding:12px 16px;border-radius:var(--r-sm);border:1px solid var(--border);display:flex;align-items:center;justify-content:space-between;">
              <div style="display:flex;align-items:center;gap:8px;"><FileSignature size={16} style="color:var(--ink-muted);"/><span style="font-size:12.5px;font-weight:500;color:var(--ink-soft);">Dept Manager</span></div>
              <span style="font-size:11.5px;font-weight:600;color:{a.manager==='Approved'?'#16a34a':'#d97706'};">{a.manager}</span>
            </div>
            <div style="width:24px;border-top:2px dashed var(--border);"></div>
            <div style="flex:1;background:var(--surface);padding:12px 16px;border-radius:var(--r-sm);border:1px solid var(--border);display:flex;align-items:center;justify-content:space-between;">
              <div style="display:flex;align-items:center;gap:8px;"><Landmark size={16} style="color:var(--ink-muted);"/><span style="font-size:12.5px;font-weight:500;color:var(--ink-soft);">Finance Controller</span></div>
              <span style="font-size:11.5px;font-weight:600;color:{a.fin==='Approved'?'#16a34a':'#d97706'};">{a.fin}</span>
            </div>
          </div>
        </div>
      {/each}
    </div>
  </div>
</div>
