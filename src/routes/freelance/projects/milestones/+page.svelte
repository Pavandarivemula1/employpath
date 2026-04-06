<script lang="ts">
  const milestones = [
    { num: 1, title: 'Project Setup & Architecture', due: 'Apr 5, 2026',  amount: '₹40,000', status: 'Paid',       pct: 100 },
    { num: 2, title: 'Frontend Components',          due: 'Apr 10, 2026', amount: '₹60,000', status: 'Paid',       pct: 100 },
    { num: 3, title: 'Backend API Development',      due: 'Apr 14, 2026', amount: '₹80,000', status: 'In Review',  pct: 90  },
    { num: 4, title: 'Integration & QA Testing',     due: 'Apr 16, 2026', amount: '₹40,000', status: 'Pending',   pct: 0   },
    { num: 5, title: 'Deployment & Handoff',         due: 'Apr 18, 2026', amount: '₹20,000', status: 'Pending',   pct: 0   },
  ];
  const sc: Record<string,string> = { Paid:'#10b981','In Review':'#d97706',Pending:'#6b7280' };
</script>
<svelte:head><title>Project Milestones — Freelance Marketplace</title></svelte:head>
<div style="background:var(--surface);padding:28px 32px 36px;flex-shrink:0;border-bottom:1px solid var(--border);">
  <span style="color:#7c3aed;display:block;margin-bottom:8px;font-size:11px;font-weight:700;text-transform:uppercase;letter-spacing:.12em;">Project Management</span>
  <h1 style="font-family:'Instrument Serif',serif;font-size:clamp(20px,2.5vw,30px);color:var(--ink);letter-spacing:-.02em;">Project <em style="color:#7c3aed;">Milestones</em></h1>
  <p style="font-size:12px;color:var(--ink-muted);margin-top:4px;">Track delivery milestones and linked payment gates for E-Commerce Platform Revamp</p>
</div>
<div style="padding:20px 32px 48px;overflow-y:auto;flex:1;max-width:760px;">
  <div style="display:flex;flex-direction:column;gap:14px;">
    {#each milestones as m}
      <div class="mini-card" style="border-radius:var(--r-lg);display:flex;gap:16px;align-items:center;">
        <div style="width:36px;height:36px;border-radius:50%;background:{sc[m.status]}18;color:{sc[m.status]};display:flex;align-items:center;justify-content:center;font-size:14px;font-weight:800;flex-shrink:0;">{m.num}</div>
        <div style="flex:1;">
          <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:4px;">
            <span style="font-size:13px;font-weight:700;color:var(--ink);">{m.title}</span>
            <span style="font-size:12px;font-weight:700;color:#7c3aed;">{m.amount}</span>
          </div>
          <div style="font-size:11px;color:var(--ink-muted);margin-bottom:8px;">Due: {m.due}</div>
          <div style="height:5px;background:var(--surface);border-radius:3px;overflow:hidden;border:1px solid var(--border);">
            <div style="height:100%;width:{m.pct}%;background:{sc[m.status]};border-radius:3px;"></div>
          </div>
        </div>
        <span style="font-size:10px;font-weight:700;padding:3px 8px;border-radius:100px;background:{sc[m.status]}18;color:{sc[m.status]};white-space:nowrap;">{m.status}</span>
      </div>
    {/each}
  </div>
</div>
