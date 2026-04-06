<script lang="ts">
  import { LineChart, WalletCards, BookOpen, FileText, CheckCircle2 } from 'lucide-svelte';

  const claims = [
    { name: 'Alex Torres', dept: 'Sales', amount: '$4,250', category: 'Client T&E', date: 'Apr 2' },
    { name: 'Sarah Chen', dept: 'Engineering', amount: '$1,299', category: 'Hardware', date: 'Apr 1' },
    { name: 'Rohan Menon', dept: 'Marketing', amount: '$620', category: 'Ads Spend', date: 'Mar 31' },
  ];
</script>

<svelte:head><title>Financial Management — Finance</title></svelte:head>

<div style="background:var(--surface);padding:28px 32px 36px;position:relative;overflow:hidden;flex-shrink:0;border-bottom:1px solid var(--border);">
  <div style="position:relative;z-index:1;">
    <span style="color:var(--accent);display:block;margin-bottom:8px;font-size:11px;font-weight:700;text-transform:uppercase;letter-spacing:.12em;">Payroll Accounting</span>
    <h1 style="font-family:'Instrument Serif',serif;font-size:clamp(20px,2.5vw,30px);color:var(--ink);line-height:1.1;letter-spacing:-.02em;">
      Financial <em style="color:var(--accent);">Management</em>
    </h1>
    <p style="font-size:12px;color:var(--ink-muted);margin-top:4px;">Approve reimbursements, manage payroll journal entries, and generate financial reports</p>
  </div>
</div>

<div style="padding:20px 32px 48px;overflow-y:auto;flex:1;">
  <div style="display:grid;grid-template-columns:1fr 300px;gap:20px;">

    <div class="mini-card" style="border-radius:var(--r-lg);">
      <div class="mini-card-title"><WalletCards size={16}/> Pending Reimbursement Approvals</div>
      <div style="display:flex;flex-direction:column;gap:10px;padding-top:8px;">
        {#each claims as c}
          <div style="display:flex;align-items:center;justify-content:space-between;padding:14px;background:var(--white);border:1px solid var(--border);border-radius:var(--r-md);">
            <div>
              <div style="font-size:13px;font-weight:700;color:var(--ink);">{c.name} <span style="font-weight:500;color:var(--ink-soft);font-size:12px;">· {c.dept}</span></div>
              <div style="font-size:11px;color:var(--ink-soft);margin-top:2px;">{c.category} — {c.date}</div>
            </div>
            <div style="display:flex;align-items:center;gap:10px;">
              <div style="font-size:15px;font-weight:700;color:var(--ink);font-family:'Instrument Serif',serif;">{c.amount}</div>
              <button class="btn btn-outline" style="font-size:11px;padding:5px 10px;background:#f0fdf4;border-color:#bbf7d0;color:#15803d;">
                <CheckCircle2 size={13}/> Approve
              </button>
              <button class="btn btn-outline" style="font-size:11px;padding:5px 10px;background:#fef2f2;border-color:#fecaca;color:#b91c1c;">Reject</button>
            </div>
          </div>
        {/each}
      </div>
    </div>

    <div style="display:flex;flex-direction:column;gap:16px;">
      <a href="/payroll/dashboard" style="display:flex;flex-direction:column;gap:12px;padding:20px;background:var(--white);border:1px solid var(--border);border-radius:var(--r-md);text-decoration:none;" class="hover-card">
        <div style="color:var(--accent);"><BookOpen size={20}/></div>
        <div style="font-size:14px;font-weight:700;color:var(--ink);">Payroll Journal Entries</div>
        <div style="font-size:12px;color:var(--ink-soft);">Push approved payroll lines to QuickBooks GL automatically.</div>
        <div style="font-size:11.5px;font-weight:700;color:var(--accent);">Open Ledger →</div>
      </a>

      <a href="/payroll/dashboard" style="display:flex;flex-direction:column;gap:12px;padding:20px;background:var(--white);border:1px solid var(--border);border-radius:var(--r-md);text-decoration:none;" class="hover-card">
        <div style="color:var(--accent);"><FileText size={20}/></div>
        <div style="font-size:14px;font-weight:700;color:var(--ink);">Financial Reports</div>
        <div style="font-size:12px;color:var(--ink-soft);">Generate payroll cost reports by department, period, or employee group.</div>
        <div style="font-size:11.5px;font-weight:700;color:var(--accent);">Run Report →</div>
      </a>
    </div>

  </div>
</div>
