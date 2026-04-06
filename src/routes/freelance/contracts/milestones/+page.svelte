<script lang="ts">
  const milestones = [
    { num:1, title:'Phase 1 — Audit & Architecture', due:'May 8, 2026',  amount:'₹80,000',   status:'Upcoming' },
    { num:2, title:'Phase 2 — Pilot Migration',      due:'May 29, 2026', amount:'₹1,20,000', status:'Upcoming' },
    { num:3, title:'Phase 3 — Full Migration',        due:'Jul 3, 2026',  amount:'₹2,00,000', status:'Upcoming' },
    { num:4, title:'Phase 4 — Optimisation',          due:'Jul 10, 2026', amount:'₹20,000',   status:'Upcoming' },
  ];
</script>
<svelte:head><title>Contract Milestones — Freelance Marketplace</title></svelte:head>
<div style="background:var(--surface);padding:28px 32px 36px;flex-shrink:0;border-bottom:1px solid var(--border);">
  <span style="color:#7c3aed;display:block;margin-bottom:8px;font-size:11px;font-weight:700;text-transform:uppercase;letter-spacing:.12em;">Contracts</span>
  <h1 style="font-family:'Instrument Serif',serif;font-size:clamp(20px,2.5vw,30px);color:var(--ink);letter-spacing:-.02em;">Contract <em style="color:#7c3aed;">Milestones</em></h1>
  <p style="font-size:12px;color:var(--ink-muted);margin-top:4px;">Payment gates for EP-C-881 · Cloud Migration Strategy · Vikram Patel</p>
</div>
<div style="padding:20px 32px 48px;overflow-y:auto;flex:1;max-width:720px;">
  <div style="display:flex;flex-direction:column;gap:12px;">
    {#each milestones as m}
      <div class="mini-card" style="border-radius:var(--r-lg);display:flex;gap:16px;align-items:center;">
        <div style="width:36px;height:36px;border-radius:50%;background:#f5f3ff;color:#7c3aed;display:flex;align-items:center;justify-content:center;font-size:14px;font-weight:800;flex-shrink:0;">{m.num}</div>
        <div style="flex:1;">
          <div style="font-size:13px;font-weight:700;color:var(--ink);">{m.title}</div>
          <div style="font-size:11px;color:var(--ink-muted);margin-top:2px;">Due: {m.due}</div>
        </div>
        <div style="text-align:right;">
          <div style="font-size:14px;font-weight:700;color:#7c3aed;">{m.amount}</div>
          <span style="font-size:10px;color:#6b7280;background:var(--surface);padding:2px 8px;border-radius:100px;">{m.status}</span>
        </div>
      </div>
    {/each}
    <div style="padding:14px;background:#f5f3ff;border:1px solid #e9d5ff;border-radius:var(--r-lg);text-align:center;font-size:12.5px;color:#7c3aed;font-weight:700;">Total Contract Value: ₹4,20,000 across 4 milestones</div>
  </div>
</div>
