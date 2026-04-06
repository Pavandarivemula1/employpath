<svelte:head><title>Proposal Details — Freelance Marketplace</title></svelte:head>
<div style="background:var(--surface);padding:28px 32px 36px;flex-shrink:0;border-bottom:1px solid var(--border);">
  <span style="color:#7c3aed;display:block;margin-bottom:8px;font-size:11px;font-weight:700;text-transform:uppercase;letter-spacing:.12em;">Proposals</span>
  <h1 style="font-family:'Instrument Serif',serif;font-size:clamp(20px,2.5vw,30px);color:var(--ink);letter-spacing:-.02em;">Proposal <em style="color:#7c3aed;">Details</em></h1>
  <p style="font-size:12px;color:var(--ink-muted);margin-top:4px;">Proposal from Vikram Patel for Cloud Migration Strategy</p>
</div>
<div style="padding:20px 32px 48px;overflow-y:auto;flex:1;">
  <div style="display:grid;grid-template-columns:1fr 260px;gap:20px;">
    <div style="display:flex;flex-direction:column;gap:16px;">
      <div class="mini-card" style="border-radius:var(--r-lg);">
        <div style="display:flex;align-items:center;gap:14px;margin-bottom:16px;">
          <div style="width:48px;height:48px;border-radius:50%;background:#7c3aed;color:white;display:flex;align-items:center;justify-content:center;font-size:18px;font-weight:700;">V</div>
          <div><div style="font-size:15px;font-weight:700;color:var(--ink);">Vikram Patel</div><div style="font-size:12px;color:var(--ink-muted);">DevOps & Cloud Architect · 4.8★ · 34 jobs</div></div>
        </div>
        <p style="font-size:13px;color:var(--ink-soft);line-height:1.7;">I have successfully led 12 cloud migration projects in the past 3 years, moving monolith architectures to AWS/GCP microservices. My approach is phased: assessment, architecture design, pilot migration, full rollout, and optimisation. I estimate 12 weeks for this project with zero downtime.</p>
      </div>
      <div class="mini-card" style="border-radius:var(--r-lg);">
        <div style="font-size:13px;font-weight:700;color:var(--ink);margin-bottom:12px;">Proposed Milestones</div>
        {#each [['Phase 1 — Audit & Architecture','₹80,000','2 weeks'],['Phase 2 — Pilot Migration (20%)','₹1,20,000','3 weeks'],['Phase 3 — Full Migration','₹2,00,000','5 weeks'],['Phase 4 — Optimisation','₹20,000','2 weeks']] as [m,v,t]}
          <div style="display:flex;justify-content:space-between;padding:9px 0;border-bottom:1px solid var(--border);font-size:12.5px;">
            <span style="color:var(--ink);font-weight:600;">{m}</span>
            <span><strong style="color:#7c3aed;">{v}</strong> <span style="color:var(--ink-muted);">· {t}</span></span>
          </div>
        {/each}
      </div>
    </div>
    <div style="display:flex;flex-direction:column;gap:12px;">
      <div class="mini-card" style="border-radius:var(--r-lg);text-align:center;">
        <div style="font-size:10px;font-weight:700;color:var(--ink-muted);text-transform:uppercase;margin-bottom:6px;">Total Bid</div>
        <div style="font-family:'Instrument Serif',serif;font-size:28px;color:#7c3aed;font-weight:700;">₹4,20,000</div>
        <div style="font-size:11px;color:var(--ink-muted);margin-bottom:14px;">12 weeks · Fixed Price</div>
        <button class="btn btn-accent" style="background:#7c3aed;border:none;width:100%;justify-content:center;margin-bottom:8px;">Shortlist</button>
        <button class="btn btn-outline" style="width:100%;justify-content:center;font-size:12px;">Decline</button>
      </div>
    </div>
  </div>
</div>
