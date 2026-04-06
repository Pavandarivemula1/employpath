<script lang="ts">
  const templates = [
    { name:'Fixed-Price Project',      desc:'Lump sum on delivery with milestone checkpoints.',          uses:142 },
    { name:'Hourly Rate Agreement',    desc:'Time-tracked billing with weekly payment cycles.',           uses:89 },
    { name:'Milestone-Based Contract', desc:'Payments tied to defined deliverable approvals.',            uses:214 },
    { name:'Retainer Agreement',       desc:'Monthly recurring engagement with defined hour caps.',       uses:56 },
    { name:'NDA + Work Agreement',     desc:'Includes non-disclosure clause and IP ownership transfer.', uses:37 },
  ];
</script>
<svelte:head><title>Contract Templates — Freelance Marketplace</title></svelte:head>
<div style="background:var(--surface);padding:28px 32px 36px;flex-shrink:0;border-bottom:1px solid var(--border);">
  <span style="color:#7c3aed;display:block;margin-bottom:8px;font-size:11px;font-weight:700;text-transform:uppercase;letter-spacing:.12em;">Contracts</span>
  <h1 style="font-family:'Instrument Serif',serif;font-size:clamp(20px,2.5vw,30px);color:var(--ink);letter-spacing:-.02em;">Contract <em style="color:#7c3aed;">Templates</em></h1>
</div>
<div style="padding:20px 32px 48px;overflow-y:auto;flex:1;">
  <div style="display:grid;grid-template-columns:repeat(auto-fill,minmax(260px,1fr));gap:16px;">
    {#each templates as t}
      <div class="pipeline-card" style="border-radius:var(--r-lg);padding:20px;display:flex;flex-direction:column;gap:10px;">
        <div style="width:40px;height:40px;border-radius:10px;background:#f5f3ff;display:flex;align-items:center;justify-content:center;font-size:20px;">📋</div>
        <div style="font-size:13px;font-weight:700;color:var(--ink);">{t.name}</div>
        <div style="font-size:12px;color:var(--ink-muted);line-height:1.5;flex:1;">{t.desc}</div>
        <div style="display:flex;justify-content:space-between;align-items:center;">
          <span style="font-size:10px;color:var(--ink-muted);">{t.uses} uses</span>
          <button class="btn btn-outline" style="font-size:11px;padding:5px 12px;">Use Template</button>
        </div>
      </div>
    {/each}
  </div>
</div>
