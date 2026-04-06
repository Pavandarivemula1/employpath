<svelte:head><title>Dispute Details — Freelance Marketplace</title></svelte:head>
<div style="background:var(--surface);padding:28px 32px 36px;flex-shrink:0;border-bottom:1px solid var(--border);">
  <div style="display:flex;align-items:flex-start;justify-content:space-between;gap:12px;flex-wrap:wrap;">
    <div><span style="color:#7c3aed;display:block;margin-bottom:8px;font-size:11px;font-weight:700;text-transform:uppercase;letter-spacing:.12em;">Disputes</span><h1 style="font-family:'Instrument Serif',serif;font-size:clamp(20px,2.5vw,30px);color:var(--ink);letter-spacing:-.02em;">Dispute <em style="color:#7c3aed;">Details</em></h1><p style="font-size:12px;color:var(--ink-muted);margin-top:4px;">Case EP-D-2241 · Raised Apr 2, 2026</p></div>
    <span style="background:#d9770618;color:#d97706;font-size:11px;font-weight:700;padding:6px 14px;border-radius:100px;">Mediation in Progress</span>
  </div>
</div>
<div style="padding:20px 32px 48px;overflow-y:auto;flex:1;">
  <div style="display:grid;grid-template-columns:1fr 260px;gap:20px;">
    <div style="display:flex;flex-direction:column;gap:16px;">
      <div class="mini-card" style="border-radius:var(--r-lg);">
        <div style="font-size:13px;font-weight:700;color:var(--ink);margin-bottom:12px;">Dispute Description</div>
        <p style="font-size:13px;color:var(--ink-soft);line-height:1.7;">The freelancer delivered the backend API 5 days past the agreed milestone date of March 28, 2026 without prior communication. The agreed SLA penalty of 5% per day should apply. We request a refund of ₹35,000 from the milestone payment of ₹80,000.</p>
      </div>
      <div class="mini-card" style="border-radius:var(--r-lg);">
        <div style="font-size:13px;font-weight:700;color:var(--ink);margin-bottom:12px;">Timeline of Events</div>
        {#each [['Mar 28','Milestone due date per contract'],['Apr 2','Client raised dispute after no delivery'],['Apr 3','Mediator assigned — team@employpath.com'],['Apr 4','Freelancer submitted response + evidence'],['Apr 6','Second review in progress']] as [d,e]}
          <div style="display:flex;gap:14px;padding:8px 0;border-bottom:1px solid var(--border);font-size:12px;">
            <span style="color:#7c3aed;font-weight:700;width:40px;flex-shrink:0;">{d}</span><span style="color:var(--ink-soft);">{e}</span>
          </div>
        {/each}
      </div>
    </div>
    <div style="display:flex;flex-direction:column;gap:12px;">
      {#each [['Project','E-Commerce Revamp'],['Freelancer','Priya Nair'],['Disputed Amount','₹35,000'],['Funds In Hold','₹35,000'],['Dispute Type','Missed Milestone']] as [k,v]}
        <div class="mini-card" style="border-radius:var(--r);display:flex;justify-content:space-between;align-items:center;">
          <span style="font-size:11px;color:var(--ink-muted);">{k}</span>
          <span style="font-size:12.5px;font-weight:700;color:var(--ink);">{v}</span>
        </div>
      {/each}
    </div>
  </div>
</div>
