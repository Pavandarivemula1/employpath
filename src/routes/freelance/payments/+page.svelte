<script lang="ts">
  import { Wallet } from 'lucide-svelte';
  const stats = [
    { label:'Total Released',     val:'₹4,27,000', color:'#7c3aed' },
    { label:'In Escrow',          val:'₹9,60,000', color:'#2563eb' },
    { label:'Pending Approval',   val:'₹1,80,000', color:'#d97706' },
    { label:'Available Balance',  val:'₹12,400',   color:'#10b981' },
  ];
  const recent = [
    { desc:'Milestone 3 — Priya Nair',    amount:'₹80,000',   status:'Released', date:'Apr 5' },
    { desc:'Escrow Lock — Sarah Kim',     amount:'₹1,40,000', status:'Escrowed', date:'Apr 4' },
    { desc:'Final Pay — Lucía García',    amount:'₹18,000',   status:'Released', date:'Apr 4' },
    { desc:'Milestone 1 — Rohan Sharma',  amount:'₹40,000',   status:'Released', date:'Apr 3' },
  ];
  const sc: Record<string,string> = { Released:'#10b981', Escrowed:'#2563eb', 'On Hold':'#ef4444' };
</script>
<svelte:head><title>Payment Dashboard — Freelance Marketplace</title></svelte:head>
<div style="background:var(--surface);padding:28px 32px 36px;flex-shrink:0;border-bottom:1px solid var(--border);">
  <span style="color:#7c3aed;display:block;margin-bottom:8px;font-size:11px;font-weight:700;text-transform:uppercase;letter-spacing:.12em;">Payments</span>
  <h1 style="font-family:'Instrument Serif',serif;font-size:clamp(20px,2.5vw,30px);color:var(--ink);letter-spacing:-.02em;">Payment <em style="color:#7c3aed;">Dashboard</em></h1>
</div>
<div style="padding:20px 32px 48px;overflow-y:auto;flex:1;">
  <div style="display:grid;grid-template-columns:repeat(4,1fr);gap:14px;margin-bottom:20px;">
    {#each stats as s}
      <div class="mini-card" style="border-radius:var(--r-lg);text-align:center;">
        <div style="font-size:10px;font-weight:700;text-transform:uppercase;color:var(--ink-muted);margin-bottom:6px;">{s.label}</div>
        <div style="font-family:'Instrument Serif',serif;font-size:22px;color:{s.color};font-weight:700;">{s.val}</div>
      </div>
    {/each}
  </div>
  <div class="mini-card" style="border-radius:var(--r-lg);">
    <div style="font-size:13px;font-weight:700;margin-bottom:14px;display:flex;align-items:center;gap:8px;"><Wallet size={15} style="color:#7c3aed;"/> Recent Transactions</div>
    <table style="width:100%;border-collapse:collapse;font-size:12.5px;">
      <thead><tr style="border-bottom:1px solid var(--border);">{#each ['Description','Amount','Status','Date'] as h}<th style="padding:8px 10px;text-align:left;font-size:10px;font-weight:700;text-transform:uppercase;color:var(--ink-muted);">{h}</th>{/each}</tr></thead>
      <tbody>
        {#each recent as t}
          <tr style="border-bottom:1px solid var(--border);" class="hover-row">
            <td style="padding:12px 10px;font-weight:600;color:var(--ink);">{t.desc}</td>
            <td style="padding:12px 10px;font-weight:700;color:#7c3aed;">{t.amount}</td>
            <td style="padding:12px 10px;"><span style="background:{sc[t.status]}18;color:{sc[t.status]};font-size:10px;font-weight:700;padding:3px 8px;border-radius:100px;">{t.status}</span></td>
            <td style="padding:12px 10px;color:var(--ink-muted);font-size:11px;">{t.date}</td>
          </tr>
        {/each}
      </tbody>
    </table>
  </div>
</div>
