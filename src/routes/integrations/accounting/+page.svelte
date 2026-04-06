<script lang="ts">
  import { Calculator, SendToBack, ArrowRightLeft } from 'lucide-svelte';
</script>

<svelte:head><title>Accounting Adapters — EmployPath</title></svelte:head>

<div style="background:var(--surface);padding:28px 32px 36px;position:relative;overflow:hidden;flex-shrink:0;border-bottom:1px solid var(--border);">
  <div style="position:relative;z-index:1;display:flex;align-items:flex-end;justify-content:space-between;flex-wrap:wrap;gap:12px;">
    <div>
      <span style="color:var(--accent);display:block;margin-bottom:8px;font-size:11px;font-weight:700;text-transform:uppercase;letter-spacing:.12em;">Financial Sync Arrays</span>
      <h1 style="font-family:'Instrument Serif',serif;font-size:clamp(20px,2.5vw,30px);color:var(--ink);line-height:1.1;letter-spacing:-.02em;">
        Accounting <em style="color:var(--accent);">Adapters</em>
      </h1>
      <p style="font-size:12px;color:var(--ink-muted);margin-top:4px;">Pipeline executed payroll ledgers, automated expenses, and reimbursement logic into primary accounting software</p>
    </div>
  </div>
</div>

<div style="padding:20px 32px 48px;overflow-y:auto;flex:1;">
  <div style="max-width:800px;margin:0 auto;display:flex;flex-direction:column;gap:20px;">
    
    <div class="mini-card" style="border-radius:var(--r-lg);">
      <div class="mini-card-title"><Calculator size={16}/> Assigned Global Accounting Platform</div>
      <div style="border:1px solid #16a34a;border-radius:var(--r-md);background:#f0fdf4;padding:24px;display:flex;align-items:center;justify-content:space-between;">
        <div style="display:flex;align-items:center;gap:16px;">
          <div style="width:48px;height:48px;border-radius:12px;background:white;border:1px solid #bbf7d0;display:flex;align-items:center;justify-content:center;color:#16a34a;">
            <Calculator size={24}/>
          </div>
          <div>
            <div style="font-size:18px;font-weight:700;color:#15803d;">QuickBooks Enterprise</div>
            <div style="font-size:12px;font-weight:600;color:#16a34a;display:flex;align-items:center;gap:6px;margin-top:4px;"><div style="width:8px;height:8px;border-radius:50%;background:#22c55e;"></div> Secure Node Connected</div>
          </div>
        </div>
        <button class="btn btn-outline" style="border-color:#bbf7d0;color:#15803d;background:white;">Disconnect Ledger</button>
      </div>
    </div>

    <div class="preview-row" style="gap:20px;align-items:flex-start;">
      <div class="mini-card" style="border-radius:var(--r-lg);flex:1;">
        <div class="mini-card-title"><SendToBack size={16}/> Push Payroll Journal Entry</div>
        <div style="font-size:12.5px;color:var(--ink-muted);line-height:1.5;margin-bottom:16px;">
          Map specific EmployPath wage codes (Base, Bonus, Overtime) to explicit GL numbers on the QuickBooks schema.
        </div>
        <button class="btn btn-outline" style="width:100%;justify-content:center;font-size:12px;">Configure GL Mapping Chart</button>
      </div>
      <div class="mini-card" style="border-radius:var(--r-lg);flex:1;">
        <div class="mini-card-title"><ArrowRightLeft size={16}/> Corporate Expense Sync</div>
        <div style="font-size:12.5px;color:var(--ink-muted);line-height:1.5;margin-bottom:16px;">
          Automate the creation of accounts payable bills inside the ledger whenever an EmployPath expense gets approved.
        </div>
        <button class="btn btn-outline" style="width:100%;justify-content:center;font-size:12px;">Configure Payables Mapping</button>
      </div>
    </div>

  </div>
</div>
