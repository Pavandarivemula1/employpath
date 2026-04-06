<script lang="ts">
  let released = $state(false);
</script>
<svelte:head><title>Contract Completion — Freelance Marketplace</title></svelte:head>
<div style="background:var(--surface);padding:28px 32px 36px;flex-shrink:0;border-bottom:1px solid var(--border);">
  <span style="color:#7c3aed;display:block;margin-bottom:8px;font-size:11px;font-weight:700;text-transform:uppercase;letter-spacing:.12em;">Contracts</span>
  <h1 style="font-family:'Instrument Serif',serif;font-size:clamp(20px,2.5vw,30px);color:var(--ink);letter-spacing:-.02em;">Contract <em style="color:#7c3aed;">Completion</em></h1>
  <p style="font-size:12px;color:var(--ink-muted);margin-top:4px;">EP-C-868 · Brand Identity System · Lucía García</p>
</div>
<div style="padding:20px 32px 48px;overflow-y:auto;flex:1;max-width:640px;">
  <div style="background:#f0fdf4;border:1px solid #bbf7d0;border-radius:var(--r-lg);padding:20px;margin-bottom:20px;display:flex;gap:14px;align-items:center;">
    <span style="font-size:32px;">✅</span>
    <div><div style="font-size:14px;font-weight:700;color:#15803d;">All deliverables accepted!</div><div style="font-size:12px;color:#16a34a;margin-top:2px;">All 4 milestones completed and approved. Final payment pending release.</div></div>
  </div>
  <div class="mini-card" style="border-radius:var(--r-lg);margin-bottom:16px;">
    {#each [['Contract','EP-C-868'],['Freelancer','Lucía García'],['Project','Brand Identity System'],['Duration','4 days'],['Total Value','₹72,000'],['Your Rating','4.8★']] as [k,v]}
      <div style="display:flex;justify-content:space-between;padding:8px 0;border-bottom:1px solid var(--border);font-size:12.5px;"><span style="color:var(--ink-muted);">{k}</span><span style="font-weight:700;color:var(--ink);">{v}</span></div>
    {/each}
  </div>
  {#if !released}
    <button onclick={() => released = true} class="btn btn-accent" style="background:#7c3aed;border:none;width:100%;justify-content:center;font-size:14px;">Release Final Payment & Close Contract</button>
  {:else}
    <div style="padding:16px;background:#f0fdf4;border:1px solid #bbf7d0;border-radius:var(--r-lg);color:#16a34a;font-weight:700;text-align:center;">✓ ₹18,000 released. Contract closed successfully.</div>
  {/if}
</div>
