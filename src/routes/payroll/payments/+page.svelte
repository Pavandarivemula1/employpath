<script lang="ts">
  import { Landmark, ArrowRightLeft, CreditCard, Send } from 'lucide-svelte';

  const batches = [
    { method: 'ACH Transfer (Domestic)', routing: 'Wells Fargo Corp', amount: '$840,000', count: 128, status: 'Ready to clear' },
    { method: 'SWIFT International', routing: 'Cross-border Gateway', amount: '$24,000', count: 6, status: 'Pending Approval' },
    { method: 'Digital Wallet Load', routing: 'Expense Card System', amount: '$6,200', count: 4, status: 'Ready to clear' }
  ];
</script>

<svelte:head><title>Payment Processing — EmployPath</title></svelte:head>

<div style="background:var(--surface);padding:28px 32px 36px;position:relative;overflow:hidden;flex-shrink:0;border-bottom:1px solid var(--border);">
  <div style="position:relative;z-index:1;display:flex;align-items:flex-end;justify-content:space-between;flex-wrap:wrap;gap:12px;">
    <div>
      <span style="color:var(--accent);display:block;margin-bottom:8px;font-size:11px;font-weight:700;text-transform:uppercase;letter-spacing:.12em;">Disbursement Gateway</span>
      <h1 style="font-family:'Instrument Serif',serif;font-size:clamp(20px,2.5vw,30px);color:var(--ink);line-height:1.1;letter-spacing:-.02em;">
        Payment <em style="color:var(--accent);">Processing</em>
      </h1>
      <p style="font-size:12px;color:var(--ink-muted);margin-top:4px;">Bulk execute authorized multi-currency salary deposits via central banking integrations</p>
    </div>
    <div style="display:flex;gap:8px;">
      <button class="btn btn-accent" style="font-size:12px;padding:8px 14px;"><Send size={14}/> Submit All Batches</button>
    </div>
  </div>
</div>

<div style="padding:20px 32px 48px;overflow-y:auto;flex:1;">
  <div class="mini-card" style="border-radius:var(--r-lg);">
    <div class="mini-card-title">Pending Payment Batches (April 30, 2026)</div>
    <div style="display:flex;flex-direction:column;gap:16px;">
      {#each batches as b}
        <div style="display:flex;align-items:center;justify-content:space-between;padding:16px;border:1px solid var(--border);border-radius:var(--r-md);background:var(--white);">
          <div style="display:flex;align-items:center;gap:16px;">
            <div style="width:40px;height:40px;background:var(--surface);border-radius:10px;display:flex;align-items:center;justify-content:center;color:var(--ink-muted);border:1px solid var(--border);">
              {#if b.method.includes('ACH')}<Landmark size={20}/>
              {:else if b.method.includes('SWIFT')}<ArrowRightLeft size={20}/>
              {:else}<CreditCard size={20}/>{/if}
            </div>
            <div>
              <div style="font-size:14px;font-weight:600;color:var(--ink);">{b.method}</div>
              <div style="font-size:11.5px;color:var(--ink-soft);margin-top:2px;">{b.routing} • {b.count} Employees</div>
            </div>
          </div>
          <div style="text-align:right;">
            <div style="font-size:15px;font-weight:700;color:var(--ink);">{b.amount}</div>
            <div style="font-size:11px;font-weight:600;color:{b.status==='Ready to clear'?'#16a34a':'#d97706'};margin-top:2px;">{b.status}</div>
          </div>
        </div>
      {/each}
    </div>
  </div>
</div>
