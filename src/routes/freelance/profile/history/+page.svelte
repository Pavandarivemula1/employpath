<script lang="ts">
  const jobs = [
    { client:'EmployPath Technologies', role:'Lead Full-Stack Engineer', duration:'Jan 2026 – Present', amount:'₹8,40,000', rating:5.0, review:'Outstanding work. Delivered complex ATS platform ahead of schedule.' },
    { client:'StyleMart India',          role:'Full-Stack Developer',    duration:'Sep 2025 – Dec 2025', amount:'₹3,20,000', rating:4.9, review:'Excellent results. The new storefront boosted our conversion by 38%.' },
    { client:'DataFlow Analytics',       role:'Frontend Engineer',        duration:'Apr 2025 – Aug 2025', amount:'₹2,60,000', rating:4.8, review:'Built our entire BI dashboard. Clean code, great communication.' },
  ];
</script>
<svelte:head><title>Work History — My Profile</title></svelte:head>
<div style="background:var(--surface);padding:28px 32px 36px;flex-shrink:0;border-bottom:1px solid var(--border);">
  <span style="color:#7c3aed;display:block;margin-bottom:8px;font-size:11px;font-weight:700;text-transform:uppercase;letter-spacing:.12em;">My Profile</span>
  <h1 style="font-family:'Instrument Serif',serif;font-size:clamp(20px,2.5vw,30px);color:var(--ink);letter-spacing:-.02em;">Work <em style="color:#7c3aed;">History</em></h1>
</div>
<div style="padding:20px 32px 48px;overflow-y:auto;flex:1;max-width:720px;">
  <div style="display:flex;flex-direction:column;gap:14px;">
    {#each jobs as j}
      <div class="mini-card" style="border-radius:var(--r-lg);">
        <div style="display:flex;justify-content:space-between;align-items:flex-start;margin-bottom:10px;flex-wrap:wrap;gap:8px;">
          <div><div style="font-size:14px;font-weight:700;color:var(--ink);">{j.role}</div><div style="font-size:12px;color:var(--ink-muted);">{j.client} · {j.duration}</div></div>
          <div style="text-align:right;"><div style="font-size:14px;font-weight:700;color:#7c3aed;">{j.amount}</div><div style="font-size:12px;color:#f59e0b;font-weight:700;">{j.rating}★</div></div>
        </div>
        <p style="font-size:12.5px;color:var(--ink-soft);font-style:italic;line-height:1.6;">"{j.review}"</p>
      </div>
    {/each}
  </div>
</div>
