<script lang="ts">
  const history = [
    { id:'TXN-4421', desc:'M3 — Priya Nair',    amount:'₹80,000',  type:'Release',   date:'Apr 5, 2026', project:'E-Commerce Revamp' },
    { id:'TXN-4420', desc:'Escrow — Sarah Kim',  amount:'₹1,40,000',type:'Escrow',    date:'Apr 4, 2026', project:'AI Chatbot' },
    { id:'TXN-4419', desc:'Final — Lucía García',amount:'₹18,000',  type:'Release',   date:'Apr 4, 2026', project:'Brand Identity' },
    { id:'TXN-4418', desc:'M1 — Rohan Sharma',  amount:'₹40,000',  type:'Release',   date:'Apr 3, 2026', project:'Data Pipeline' },
    { id:'TXN-4417', desc:'Dispute Hold',        amount:'₹35,000',  type:'Hold',      date:'Apr 2, 2026', project:'Project EP-2241' },
  ];
  const tc: Record<string,string> = { Release:'#10b981', Escrow:'#2563eb', Hold:'#ef4444' };
</script>
<svelte:head><title>Payment History — Freelance Marketplace</title></svelte:head>
<div style="background:var(--surface);padding:28px 32px 36px;flex-shrink:0;border-bottom:1px solid var(--border);">
  <span style="color:#7c3aed;display:block;margin-bottom:8px;font-size:11px;font-weight:700;text-transform:uppercase;letter-spacing:.12em;">Payments</span>
  <h1 style="font-family:'Instrument Serif',serif;font-size:clamp(20px,2.5vw,30px);color:var(--ink);letter-spacing:-.02em;">Payment <em style="color:#7c3aed;">History</em></h1>
</div>
<div style="padding:20px 32px 48px;overflow-y:auto;flex:1;">
  <div class="mini-card" style="border-radius:var(--r-lg);">
    <table style="width:100%;border-collapse:collapse;font-size:12.5px;">
      <thead><tr style="border-bottom:1px solid var(--border);">{#each ['TXN ID','Description','Project','Amount','Type','Date'] as h}<th style="padding:8px 10px;text-align:left;font-size:10px;font-weight:700;text-transform:uppercase;color:var(--ink-muted);">{h}</th>{/each}</tr></thead>
      <tbody>
        {#each history as t}
          <tr style="border-bottom:1px solid var(--border);" class="hover-row">
            <td style="padding:12px 10px;font-family:monospace;font-size:11px;color:var(--ink-muted);">{t.id}</td>
            <td style="padding:12px 10px;font-weight:600;color:var(--ink);">{t.desc}</td>
            <td style="padding:12px 10px;color:var(--ink-soft);">{t.project}</td>
            <td style="padding:12px 10px;font-weight:700;color:#7c3aed;">{t.amount}</td>
            <td style="padding:12px 10px;"><span style="background:{tc[t.type]}18;color:{tc[t.type]};font-size:10px;font-weight:700;padding:3px 8px;border-radius:100px;">{t.type}</span></td>
            <td style="padding:12px 10px;color:var(--ink-muted);font-size:11px;">{t.date}</td>
          </tr>
        {/each}
      </tbody>
    </table>
  </div>
</div>
