<script lang="ts">
  const reviews = [
    { client:'Raji Kumar',    project:'E-Commerce Platform',    rating:5, comment:'Priya is exceptional — delivered ahead of schedule with perfect code quality.', date:'Apr 5, 2026' },
    { client:'Sunita Rao',    project:'Brand Identity System',  rating:5, comment:'Lucía understood our brand vision immediately. Creative, responsive, and professional.', date:'Apr 4, 2026' },
    { client:'Dev Anand',     project:'Data Pipeline Build',    rating:4, comment:'Rohan set up our entire Spark pipeline in 2 weeks. Solid work, minor comms delays.', date:'Mar 30, 2026' },
    { client:'Meena Pillai',  project:'Mobile App Design',      rating:5, comment:'Arjun delivered stunning UI screens that users love. Would 100% hire again.', date:'Mar 28, 2026' },
  ];
</script>
<svelte:head><title>Freelancer Reviews — Freelance Marketplace</title></svelte:head>
<div style="background:var(--surface);padding:28px 32px 36px;flex-shrink:0;border-bottom:1px solid var(--border);">
  <span style="color:#7c3aed;display:block;margin-bottom:8px;font-size:11px;font-weight:700;text-transform:uppercase;letter-spacing:.12em;">Freelancer Discovery</span>
  <h1 style="font-family:'Instrument Serif',serif;font-size:clamp(20px,2.5vw,30px);color:var(--ink);letter-spacing:-.02em;">Freelancer <em style="color:#7c3aed;">Reviews</em></h1>
  <p style="font-size:12px;color:var(--ink-muted);margin-top:4px;">Real client reviews from verified completed projects on EmployPath Marketplace</p>
</div>
<div style="padding:20px 32px 48px;overflow-y:auto;flex:1;max-width:760px;">
  <div style="display:flex;flex-direction:column;gap:14px;">
    {#each reviews as r}
      <div class="mini-card" style="border-radius:var(--r-lg);">
        <div style="display:flex;justify-content:space-between;align-items:flex-start;margin-bottom:10px;">
          <div><div style="font-size:13px;font-weight:700;color:var(--ink);">{r.client}</div><div style="font-size:11px;color:var(--ink-muted);">on {r.project} · {r.date}</div></div>
          <div style="color:#f59e0b;font-size:14px;font-weight:700;">{'★'.repeat(r.rating)}</div>
        </div>
        <p style="font-size:13px;color:var(--ink-soft);line-height:1.6;font-style:italic;">"{r.comment}"</p>
      </div>
    {/each}
  </div>
</div>
