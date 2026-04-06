<script lang="ts">
  const reviews = [
    { client:'Raji Kumar',   project:'E-Commerce Platform', rating:5, comment:'Priya is exceptional — delivered ahead of schedule with perfect code quality. The new platform handles 10x our previous load.', date:'Apr 5, 2026' },
    { client:'Sunita Rao',   project:'ATS Dashboard',       rating:5, comment:'Brilliant developer. Understood complex requirements immediately and delivered beyond expectations.', date:'Mar 15, 2026' },
    { client:'Arun Mehta',   project:'Analytics Module',    rating:5, comment:'Clean code, great communication, on-time delivery. Would hire again without hesitation.', date:'Feb 22, 2026' },
    { client:'Meena Pillai', project:'API Integration',     rating:4, comment:'Very skilled developer. Minor delay on one milestone but final quality was outstanding.', date:'Jan 10, 2026' },
  ];
</script>
<svelte:head><title>Ratings & Reviews — My Profile</title></svelte:head>
<div style="background:var(--surface);padding:28px 32px 36px;flex-shrink:0;border-bottom:1px solid var(--border);">
  <div style="display:flex;align-items:flex-end;gap:24px;flex-wrap:wrap;">
    <div>
      <span style="color:#7c3aed;display:block;margin-bottom:8px;font-size:11px;font-weight:700;text-transform:uppercase;letter-spacing:.12em;">My Profile</span>
      <h1 style="font-family:'Instrument Serif',serif;font-size:clamp(20px,2.5vw,30px);color:var(--ink);letter-spacing:-.02em;">Ratings & <em style="color:#7c3aed;">Reviews</em></h1>
    </div>
    <div style="display:flex;align-items:center;gap:10px;padding-bottom:4px;">
      <span style="font-family:'Instrument Serif',serif;font-size:40px;color:#f59e0b;line-height:1;">4.9</span>
      <div><div style="color:#f59e0b;font-size:18px;">★★★★★</div><div style="font-size:11px;color:var(--ink-muted);">Based on 41 reviews</div></div>
    </div>
  </div>
</div>
<div style="padding:20px 32px 48px;overflow-y:auto;flex:1;max-width:720px;">
  <div style="display:flex;flex-direction:column;gap:14px;">
    {#each reviews as r}
      <div class="mini-card" style="border-radius:var(--r-lg);">
        <div style="display:flex;justify-content:space-between;margin-bottom:8px;flex-wrap:wrap;gap:6px;">
          <div><span style="font-size:13px;font-weight:700;color:var(--ink);">{r.client}</span><span style="font-size:11px;color:var(--ink-muted);"> · {r.project} · {r.date}</span></div>
          <span style="color:#f59e0b;font-weight:700;">{'★'.repeat(r.rating)}</span>
        </div>
        <p style="font-size:13px;color:var(--ink-soft);font-style:italic;line-height:1.6;">"{r.comment}"</p>
      </div>
    {/each}
  </div>
</div>
