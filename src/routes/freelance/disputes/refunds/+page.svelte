<script lang="ts">
  let processed = $state(false);
</script>
<svelte:head><title>Refund Processing — Dispute Management</title></svelte:head>
<div style="background:var(--surface);padding:28px 32px 36px;flex-shrink:0;border-bottom:1px solid var(--border);">
  <span style="color:#7c3aed;display:block;margin-bottom:8px;font-size:11px;font-weight:700;text-transform:uppercase;letter-spacing:.12em;">Disputes</span>
  <h1 style="font-family:'Instrument Serif',serif;font-size:clamp(20px,2.5vw,30px);color:var(--ink);letter-spacing:-.02em;">Refund <em style="color:#7c3aed;">Processing</em></h1>
</div>
<div style="padding:20px 32px 48px;overflow-y:auto;flex:1;max-width:560px;">
  <div class="mini-card" style="border-radius:var(--r-lg);margin-bottom:16px;">
    {#each [['Case','EP-D-2241'],['Approved Refund','₹17,500'],['To Account','HDFC ····4821'],['Est. Processing','2-3 business days']] as [k,v]}
      <div style="display:flex;justify-content:space-between;padding:9px 0;border-bottom:1px solid var(--border);font-size:12.5px;"><span style="color:var(--ink-muted);">{k}</span><span style="font-weight:700;color:var(--ink);">{v}</span></div>
    {/each}
  </div>
  {#if !processed}
    <button onclick={() => processed = true} class="btn btn-accent" style="background:#7c3aed;border:none;width:100%;justify-content:center;font-size:14px;">Process Refund →</button>
  {:else}
    <div style="padding:20px;background:#f0fdf4;border:1px solid #bbf7d0;border-radius:var(--r-lg);font-weight:700;color:#16a34a;text-align:center;">✓ Refund of ₹17,500 initiated. Expected in 2-3 business days.</div>
  {/if}
</div>
