<script lang="ts">
  const top = [
    { rank:1, name:'Sarah Kim',    role:'AI/ML Engineer',          rating:5.0, jobs:15, rate:'₹4,500/hr', badge:'Top 1%' },
    { rank:2, name:'James Okoro',  role:'Cybersecurity Expert',     rating:4.9, jobs:22, rate:'₹5,000/hr', badge:'Expert' },
    { rank:3, name:'Priya Nair',   role:'Full-Stack Developer',     rating:4.9, jobs:41, rate:'₹3,200/hr', badge:'Rising' },
    { rank:4, name:'Lucía García', role:'Brand Designer',           rating:4.8, jobs:36, rate:'₹1,800/hr', badge:'Top 5%' },
    { rank:5, name:'Arjun Mehta',  role:'UI/UX Designer',           rating:4.7, jobs:28, rate:'₹2,500/hr', badge:'Rising' },
  ];
</script>
<svelte:head><title>Top Rated Freelancers — Freelance Marketplace</title></svelte:head>
<div style="background:var(--surface);padding:28px 32px 36px;flex-shrink:0;border-bottom:1px solid var(--border);">
  <span style="color:#7c3aed;display:block;margin-bottom:8px;font-size:11px;font-weight:700;text-transform:uppercase;letter-spacing:.12em;">Freelancer Discovery</span>
  <h1 style="font-family:'Instrument Serif',serif;font-size:clamp(20px,2.5vw,30px);color:var(--ink);letter-spacing:-.02em;">Top Rated <em style="color:#7c3aed;">Freelancers</em></h1>
  <p style="font-size:12px;color:var(--ink-muted);margin-top:4px;">EmployPath's highest-rated talent ranked by review score and delivery record</p>
</div>
<div style="padding:20px 32px 48px;overflow-y:auto;flex:1;max-width:760px;">
  <div style="display:flex;flex-direction:column;gap:12px;">
    {#each top as f}
      <div class="mini-card" style="border-radius:var(--r-lg);display:flex;align-items:center;gap:16px;">
        <div style="font-family:'Instrument Serif',serif;font-size:24px;color:#7c3aed;font-weight:700;width:28px;text-align:center;flex-shrink:0;">#{f.rank}</div>
        <div style="width:44px;height:44px;border-radius:50%;background:#7c3aed;color:white;display:flex;align-items:center;justify-content:center;font-size:16px;font-weight:700;flex-shrink:0;">{f.name[0]}</div>
        <div style="flex:1;">
          <div style="font-size:13px;font-weight:700;color:var(--ink);">{f.name}<span style="margin-left:8px;font-size:9px;font-weight:700;background:{f.badge==='Top 1%'?'#7c3aed':f.badge==='Expert'?'#2563eb':'#10b981'};color:white;padding:2px 7px;border-radius:100px;">{f.badge}</span></div>
          <div style="font-size:11px;color:var(--ink-muted);">{f.role} · {f.jobs} completed jobs</div>
        </div>
        <div style="text-align:right;"><div style="font-size:15px;font-weight:800;color:#f59e0b;">{f.rating}★</div><div style="font-size:12px;font-weight:700;color:#7c3aed;">{f.rate}</div></div>
      </div>
    {/each}
  </div>
</div>
