<script lang="ts">
  import { WalletCards, Plus, HeartHandshake } from 'lucide-svelte';

  const claims = [
    { desc: 'Client dinner — Q1 Strategy', amount: '$142.50', date: 'Mar 28', status: 'Pending' },
    { desc: 'AWS Certification Exam Fee', amount: '$300.00', date: 'Feb 14', status: 'Approved' },
  ];

  const benefits = [
    { title: 'Health Insurance', detail: 'Covered — Premium Plan', active: true },
    { title: 'Dental Coverage', detail: 'Covered — Base Plan', active: true },
    { title: 'Stock Options', detail: '200 Vested (of 800 Total)', active: true },
    { title: 'Gym Reimbursement', detail: '$50/mo — Enrollment Open', active: false },
  ];
</script>

<svelte:head><title>Expenses & Benefits — Employee</title></svelte:head>

<div style="background:var(--surface);padding:28px 32px 36px;position:relative;overflow:hidden;flex-shrink:0;border-bottom:1px solid var(--border);">
  <div style="position:relative;z-index:1;display:flex;align-items:flex-end;justify-content:space-between;flex-wrap:wrap;gap:12px;">
    <div>
      <span style="color:var(--accent);display:block;margin-bottom:8px;font-size:11px;font-weight:700;text-transform:uppercase;letter-spacing:.12em;">Reimbursements & Perks</span>
      <h1 style="font-family:'Instrument Serif',serif;font-size:clamp(20px,2.5vw,30px);color:var(--ink);line-height:1.1;letter-spacing:-.02em;">
        Expenses & <em style="color:var(--accent);">Benefits</em>
      </h1>
      <p style="font-size:12px;color:var(--ink-muted);margin-top:4px;">Submit expense claims, track approval status, and view your enrolled benefits</p>
    </div>
    <button class="btn btn-accent" style="font-size:12px;padding:8px 14px;"><Plus size={14}/> Submit Claim</button>
  </div>
</div>

<div style="padding:20px 32px 48px;overflow-y:auto;flex:1;">
  <div style="display:grid;grid-template-columns:1fr 1fr;gap:20px;">

    <div class="mini-card" style="border-radius:var(--r-lg);">
      <div class="mini-card-title"><WalletCards size={16}/> My Expense Claims</div>
      <div style="display:flex;flex-direction:column;gap:10px;padding-top:8px;">
        {#each claims as c}
          <div style="display:flex;align-items:center;justify-content:space-between;padding:14px;background:var(--white);border:1px solid var(--border);border-radius:var(--r-md);">
            <div>
              <div style="font-size:13px;font-weight:600;color:var(--ink);">{c.desc}</div>
              <div style="font-size:11px;color:var(--ink-soft);margin-top:2px;">{c.date}</div>
            </div>
            <div style="text-align:right;">
              <div style="font-size:14px;font-weight:700;color:var(--ink);font-family:'Instrument Serif',serif;">{c.amount}</div>
              <span style="font-size:11px;font-weight:700;
                color:{c.status==='Approved'?'#16a34a':'#d97706'};
                background:{c.status==='Approved'?'#dcfce7':'#fef3c7'};
                padding:2px 6px;border-radius:4px;">{c.status}</span>
            </div>
          </div>
        {/each}
      </div>
    </div>

    <div class="mini-card" style="border-radius:var(--r-lg);">
      <div class="mini-card-title"><HeartHandshake size={16}/> My Benefits</div>
      <div style="display:flex;flex-direction:column;gap:10px;padding-top:8px;">
        {#each benefits as b}
          <div style="display:flex;align-items:center;justify-content:space-between;padding:12px 14px;background:var(--white);border:1px solid var(--border);border-radius:var(--r-md);">
            <div>
              <div style="font-size:13px;font-weight:600;color:var(--ink);">{b.title}</div>
              <div style="font-size:11px;color:var(--ink-soft);margin-top:2px;">{b.detail}</div>
            </div>
            {#if b.active}
              <div style="width:8px;height:8px;border-radius:50%;background:#22c55e;flex-shrink:0;"></div>
            {:else}
              <button class="btn btn-outline" style="font-size:10px;padding:4px 8px;background:var(--white);">Enroll</button>
            {/if}
          </div>
        {/each}
      </div>
    </div>

  </div>
</div>
