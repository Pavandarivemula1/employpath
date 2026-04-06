<script lang="ts">
  const projects = [
    { title:'EmployPath ATS Platform',    cat:'Web App',   tech:['React','Node.js','Postgres'], year:2025, desc:'Built the full ATS module for EmployPath — 14 pages, role-based access, real-time pipeline.' },
    { title:'StyleMart E-Commerce',       cat:'Web App',   tech:['Next.js','Redis','Stripe'],    year:2025, desc:'Full e-commerce revamp with SSR, cart, checkout, and 40% faster load times.' },
    { title:'DataFlow Dashboard',         cat:'Dashboard', tech:['React','D3.js','WebSocket'],   year:2024, desc:'Real-time analytics dashboard with 12 chart types and live WebSocket feeds.' },
    { title:'BeatSync Mobile App',        cat:'Mobile',    tech:['React Native','Firebase'],     year:2024, desc:'Cross-platform music-discovery app with Spotify API integration, 50K downloads.' },
  ];
</script>
<svelte:head><title>Portfolio — My Profile</title></svelte:head>
<div style="background:var(--surface);padding:28px 32px 36px;flex-shrink:0;border-bottom:1px solid var(--border);">
  <span style="color:#7c3aed;display:block;margin-bottom:8px;font-size:11px;font-weight:700;text-transform:uppercase;letter-spacing:.12em;">My Profile</span>
  <h1 style="font-family:'Instrument Serif',serif;font-size:clamp(20px,2.5vw,30px);color:var(--ink);letter-spacing:-.02em;">My <em style="color:#7c3aed;">Portfolio</em></h1>
</div>
<div style="padding:20px 32px 48px;overflow-y:auto;flex:1;">
  <div style="display:grid;grid-template-columns:repeat(auto-fill,minmax(300px,1fr));gap:16px;">
    {#each projects as p}
      <div class="pipeline-card" style="border-radius:var(--r-lg);padding:20px;display:flex;flex-direction:column;gap:10px;">
        <div style="height:120px;background:linear-gradient(135deg,#f5f3ff,#ede9fe);border-radius:var(--r-sm);display:flex;align-items:center;justify-content:center;font-size:36px;">🖥️</div>
        <div>
          <div style="display:flex;justify-content:space-between;align-items:flex-start;"><span style="font-size:13px;font-weight:700;color:var(--ink);">{p.title}</span><span style="font-size:10px;color:var(--ink-muted);">{p.year}</span></div>
          <div style="font-size:10px;font-weight:700;color:#7c3aed;text-transform:uppercase;letter-spacing:.06em;margin-top:2px;">{p.cat}</div>
        </div>
        <p style="font-size:12px;color:var(--ink-soft);line-height:1.5;">{p.desc}</p>
        <div style="display:flex;flex-wrap:wrap;gap:5px;">
          {#each p.tech as t}<span style="padding:3px 8px;background:#f5f3ff;color:#7c3aed;border-radius:100px;font-size:10px;font-weight:600;">{t}</span>{/each}
        </div>
      </div>
    {/each}
  </div>
</div>
