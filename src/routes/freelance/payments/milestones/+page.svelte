<script lang="ts">
  const milestones = [
    { project:'E-Commerce Revamp',   m:'Milestone 3 — Backend API',   freelancer:'Priya Nair',  amount:'₹80,000',  status:'Under Review', due:'Apr 14' },
    { project:'Cloud Migration',     m:'Phase 1 — Architecture',      freelancer:'Vikram Patel', amount:'₹80,000',  status:'Upcoming',     due:'May 8' },
    { project:'AI Chatbot',          m:'Milestone 1 — Prototype',     freelancer:'Sarah Kim',    amount:'₹1,20,000',status:'Upcoming',     due:'Apr 12' },
  ];
  const sc: Record<string,string> = { 'Under Review':'#d97706', Upcoming:'#6b7280', Paid:'#10b981' };
</script>
<svelte:head><title>Milestone Payments — Freelance Marketplace</title></svelte:head>
<div style="background:var(--surface);padding:28px 32px 36px;flex-shrink:0;border-bottom:1px solid var(--border);">
  <span style="color:#7c3aed;display:block;margin-bottom:8px;font-size:11px;font-weight:700;text-transform:uppercase;letter-spacing:.12em;">Payments</span>
  <h1 style="font-family:'Instrument Serif',serif;font-size:clamp(20px,2.5vw,30px);color:var(--ink);letter-spacing:-.02em;">Milestone <em style="color:#7c3aed;">Payments</em></h1>
  <p style="font-size:12px;color:var(--ink-muted);margin-top:4px;">All payment gates tied to project delivery milestones</p>
</div>
<div style="padding:20px 32px 48px;overflow-y:auto;flex:1;">
  <div style="display:flex;flex-direction:column;gap:12px;">
    {#each milestones as m}
      <div class="mini-card" style="border-radius:var(--r-lg);">
        <div style="display:flex;justify-content:space-between;align-items:flex-start;flex-wrap:wrap;gap:8px;margin-bottom:8px;">
          <div><div style="font-size:13px;font-weight:700;color:var(--ink);">{m.m}</div><div style="font-size:11px;color:var(--ink-muted);">{m.project} · {m.freelancer} · Due {m.due}</div></div>
          <div style="display:flex;align-items:center;gap:10px;">
            <span style="font-size:15px;font-weight:800;color:#7c3aed;">{m.amount}</span>
            <span style="background:{sc[m.status]}18;color:{sc[m.status]};font-size:10px;font-weight:700;padding:3px 8px;border-radius:100px;">{m.status}</span>
          </div>
        </div>
        {#if m.status === 'Under Review'}
          <button class="btn btn-accent" style="background:#7c3aed;border:none;font-size:12px;padding:7px 16px;">Approve & Release Payment</button>
        {/if}
      </div>
    {/each}
  </div>
</div>
