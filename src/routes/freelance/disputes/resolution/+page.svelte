<svelte:head><title>Resolution Status — Dispute Management</title></svelte:head>
<div style="background:var(--surface);padding:28px 32px 36px;flex-shrink:0;border-bottom:1px solid var(--border);">
  <span style="color:#7c3aed;display:block;margin-bottom:8px;font-size:11px;font-weight:700;text-transform:uppercase;letter-spacing:.12em;">Disputes</span>
  <h1 style="font-family:'Instrument Serif',serif;font-size:clamp(20px,2.5vw,30px);color:var(--ink);letter-spacing:-.02em;">Resolution <em style="color:#7c3aed;">Status</em></h1>
</div>
<div style="padding:20px 32px 48px;overflow-y:auto;flex:1;max-width:680px;">
  <div style="background:#f0fdf4;border:1px solid #bbf7d0;border-radius:var(--r-lg);padding:20px;margin-bottom:20px;display:flex;gap:14px;align-items:center;">
    <span style="font-size:32px;">✅</span>
    <div><div style="font-size:14px;font-weight:700;color:#15803d;">Resolved in Client's Favour</div><div style="font-size:12px;color:#16a34a;margin-top:2px;">Partial refund of ₹17,500 approved. Funds released from escrow.</div></div>
  </div>
  <div class="mini-card" style="border-radius:var(--r-lg);">
    <div style="font-size:13px;font-weight:700;color:var(--ink);margin-bottom:14px;">Case Summary</div>
    {#each [['Case ID','EP-D-2241'],['Filed By','Client (EmployPath Technologies)'],['Against','Priya Nair'],['Filed Date','Apr 2, 2026'],['Resolved Date','Apr 6, 2026'],['Original Dispute','₹35,000'],['Refund Awarded','₹17,500'],['Verdict','Partial — scope change partially accepted']] as [k,v]}
      <div style="display:flex;justify-content:space-between;padding:8px 0;border-bottom:1px solid var(--border);font-size:12.5px;"><span style="color:var(--ink-muted);">{k}</span><span style="font-weight:700;color:var(--ink);">{v}</span></div>
    {/each}
  </div>
</div>
