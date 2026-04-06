<script lang="ts">
  const proposals = [
    { from:'Vikram Patel',    project:'Cloud Migration Strategy',  amount:'₹4,20,000', time:'12 days', rating:4.8, status:'New',      date:'Apr 5' },
    { from:'Asha Reddy',      project:'Cloud Migration Strategy',  amount:'₹3,90,000', time:'10 days', rating:4.6, status:'New',      date:'Apr 5' },
    { from:'Neel Bose',       project:'SEO & Content Strategy',    amount:'₹55,000',   time:'3 weeks', rating:4.4, status:'Reviewed', date:'Apr 4' },
    { from:'Tanya Singh',     project:'SEO & Content Strategy',    amount:'₹70,000',   time:'4 weeks', rating:4.9, status:'Shortlisted',date:'Apr 4' },
    { from:'Dhruv Kapoor',    project:'React Native App Build',    amount:'₹1,80,000', time:'6 weeks', rating:4.5, status:'New',      date:'Apr 6' },
  ];
  const sc: Record<string,string> = { New:'#7c3aed', Reviewed:'#2563eb', Shortlisted:'#10b981', Rejected:'#ef4444' };
</script>
<svelte:head><title>Proposal Inbox — Freelance Marketplace</title></svelte:head>
<div style="background:var(--surface);padding:28px 32px 36px;flex-shrink:0;border-bottom:1px solid var(--border);">
  <span style="color:#7c3aed;display:block;margin-bottom:8px;font-size:11px;font-weight:700;text-transform:uppercase;letter-spacing:.12em;">Proposals</span>
  <h1 style="font-family:'Instrument Serif',serif;font-size:clamp(20px,2.5vw,30px);color:var(--ink);letter-spacing:-.02em;">Proposal <em style="color:#7c3aed;">Inbox</em></h1>
  <p style="font-size:12px;color:var(--ink-muted);margin-top:4px;">All incoming freelancer proposals across your open projects</p>
</div>
<div style="padding:20px 32px 48px;overflow-y:auto;flex:1;">
  <div class="mini-card" style="border-radius:var(--r-lg);">
    <table style="width:100%;border-collapse:collapse;font-size:12.5px;">
      <thead><tr style="border-bottom:1px solid var(--border);">{#each ['Freelancer','Project','Bid Amount','Timeline','Rating','Received','Status'] as h}<th style="padding:8px 10px;text-align:left;font-size:10px;font-weight:700;text-transform:uppercase;color:var(--ink-muted);">{h}</th>{/each}</tr></thead>
      <tbody>
        {#each proposals as p}
          <tr style="border-bottom:1px solid var(--border);" class="hover-row">
            <td style="padding:12px 10px;font-weight:700;color:var(--ink);">{p.from}</td>
            <td style="padding:12px 10px;color:var(--ink-soft);">{p.project}</td>
            <td style="padding:12px 10px;font-weight:700;color:#7c3aed;">{p.amount}</td>
            <td style="padding:12px 10px;color:var(--ink-muted);">{p.time}</td>
            <td style="padding:12px 10px;color:#f59e0b;font-weight:700;">{p.rating}★</td>
            <td style="padding:12px 10px;color:var(--ink-muted);font-size:11px;">{p.date}</td>
            <td style="padding:12px 10px;"><span style="background:{sc[p.status]}18;color:{sc[p.status]};font-size:10px;font-weight:700;padding:3px 8px;border-radius:100px;">{p.status}</span></td>
          </tr>
        {/each}
      </tbody>
    </table>
  </div>
</div>
