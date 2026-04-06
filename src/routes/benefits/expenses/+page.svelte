<script lang="ts">
  import { Receipt, CheckCircle, UploadCloud, Clock8, XOctagon } from 'lucide-svelte';

  const expenses = [
    { target: 'Q2 Offsite Team Dinner', category: 'Client/Meals', amount: '$425.50', status: 'Pending Approval', date: 'May 10', icon: Clock8, color: '#f59e0b', bg: '#fef3c7' },
    { target: 'AWS Certification Exam', category: 'Education R&D', amount: '$150.00', status: 'Approved & Paid', date: 'Apr 20', icon: CheckCircle, color: '#10b981', bg: '#dcfce7' },
    { target: 'Home Office Ergonomic Chair', category: 'Equipment', amount: '$850.00', status: 'Rejected (Over Limit)', date: 'Mar 15', icon: XOctagon, color: '#ef4444', bg: '#fef2f2' },
  ];
</script>

<svelte:head><title>Expense Reimbursements — EmployPath</title></svelte:head>

<div style="background:var(--surface);padding:28px 32px 36px;position:relative;overflow:hidden;flex-shrink:0;border-bottom:1px solid var(--border);">
  <div style="position:relative;z-index:1;display:flex;align-items:flex-end;justify-content:space-between;flex-wrap:wrap;gap:12px;">
    <div>
      <span style="color:var(--accent);display:block;margin-bottom:8px;font-size:11px;font-weight:700;text-transform:uppercase;letter-spacing:.12em;">Entity Claims</span>
      <h1 style="font-family:'Instrument Serif',serif;font-size:clamp(20px,2.5vw,30px);color:var(--ink);line-height:1.1;letter-spacing:-.02em;">
        Expense <em style="color:var(--accent);">Reimbursements</em>
      </h1>
      <p style="font-size:12px;color:var(--ink-muted);margin-top:4px;">Upload receipts and track operational/travel claim approvals back to personal accounts</p>
    </div>
    <div style="display:flex;gap:8px;">
      <button class="btn btn-accent" style="font-size:12px;padding:8px 14px;"><UploadCloud size={14}/> Submit New Claim</button>
    </div>
  </div>
</div>

<div style="padding:20px 32px 48px;overflow-y:auto;flex:1;">
  <div class="mini-card" style="border-radius:var(--r-lg);">
    <div class="mini-card-title">My Reimbursement Ledger</div>
    
    <div style="display:flex;flex-direction:column;gap:16px;">
      {#each expenses as e}
        <div style="padding:20px;border:1px solid var(--border);border-radius:var(--r-md);background:var(--white);display:flex;align-items:center;justify-content:space-between;opacity:{e.status.includes('Paid')?'.6':'1'};">
          <div style="display:flex;align-items:center;gap:16px;">
            <div style="width:40px;height:40px;border-radius:10px;background:var(--surface);border:1px solid var(--border);color:var(--ink-soft);display:flex;align-items:center;justify-content:center;">
              <Receipt size={20}/>
            </div>
            <div>
              <div style="font-size:14.5px;font-weight:700;color:var(--ink);">{e.target}</div>
              <div style="font-size:11px;font-weight:700;color:var(--ink-muted);text-transform:uppercase;margin-top:4px;letter-spacing:.05em;">{e.category}</div>
            </div>
          </div>
          
          <div style="display:flex;align-items:center;gap:32px;">
            <div style="text-align:right;">
              <div style="font-size:11px;color:var(--ink-soft);font-weight:600;text-transform:uppercase;">Amount</div>
              <div style="font-size:14px;font-weight:700;color:var(--ink);margin-top:2px;">{e.amount}</div>
            </div>
            <div style="text-align:right;width:140px;">
              <div style="font-size:11px;color:var(--ink-soft);font-weight:600;text-transform:uppercase;">Status</div>
              <div style="font-size:11px;font-weight:700;color:{e.color};background:{e.bg};border:1px solid {e.color};padding:4px 8px;border-radius:100px;margin-top:2px;display:inline-flex;align-items:center;gap:4px;"><e.icon size={12}/> {e.status}</div>
            </div>
          </div>
        </div>
      {/each}
    </div>

  </div>
</div>
