<script lang="ts">
  let submitted = $state(false);
  let rating = $state(5);
</script>
<svelte:head><title>Submit Review — Freelance Marketplace</title></svelte:head>
<div style="background:var(--surface);padding:28px 32px 36px;flex-shrink:0;border-bottom:1px solid var(--border);">
  <span style="color:#7c3aed;display:block;margin-bottom:8px;font-size:11px;font-weight:700;text-transform:uppercase;letter-spacing:.12em;">Reviews & Ratings</span>
  <h1 style="font-family:'Instrument Serif',serif;font-size:clamp(20px,2.5vw,30px);color:var(--ink);letter-spacing:-.02em;">Submit <em style="color:#7c3aed;">Review</em></h1>
  <p style="font-size:12px;color:var(--ink-muted);margin-top:4px;">Review Priya Nair for E-Commerce Platform Revamp</p>
</div>
<div style="padding:20px 32px 48px;overflow-y:auto;flex:1;max-width:560px;">
  {#if submitted}
    <div style="padding:32px;text-align:center;background:#f5f3ff;border:1px solid #e9d5ff;border-radius:var(--r-lg);">
      <div style="font-size:40px;margin-bottom:12px;">🌟</div>
      <div style="font-size:17px;font-weight:700;color:#7c3aed;">Review Submitted!</div>
      <div style="font-size:13px;color:var(--ink-muted);margin-top:6px;">Thank you! Your review helps the marketplace stay trustworthy.</div>
    </div>
  {:else}
    <div class="mini-card" style="border-radius:var(--r-lg);display:flex;flex-direction:column;gap:16px;">
      <div>
        <label style="display:block;font-size:11px;font-weight:700;text-transform:uppercase;color:var(--ink-muted);margin-bottom:10px;">Overall Rating</label>
        <div style="display:flex;gap:6px;">{#each [1,2,3,4,5] as s}<button onclick={() => rating=s} style="font-size:28px;background:none;border:none;cursor:pointer;filter:{s<=rating?'none':'grayscale(1) opacity(0.3)'};">⭐</button>{/each}</div>
      </div>
      {#each [['Quality of Work','Was the quality up to your standards?'],['Communication','How responsive and clear was the freelancer?'],['On-time Delivery','Did they meet agreed deadlines?']] as [cat,q]}
        <div>
          <label style="display:block;font-size:11px;font-weight:700;text-transform:uppercase;color:var(--ink-muted);margin-bottom:4px;">{cat}</label>
          <div style="font-size:11px;color:var(--ink-muted);margin-bottom:6px;">{q}</div>
          <input type="range" min="1" max="5" style="width:100%;accent-color:#7c3aed;"/>
        </div>
      {/each}
      <div>
        <label style="display:block;font-size:11px;font-weight:700;text-transform:uppercase;color:var(--ink-muted);margin-bottom:6px;">Written Review</label>
        <textarea rows={4} placeholder="Share your honest experience…" style="width:100%;padding:10px 14px;border:1px solid var(--border);border-radius:var(--r-sm);font-size:13px;background:var(--surface);resize:vertical;"></textarea>
      </div>
      <button onclick={() => submitted=true} class="btn btn-accent" style="background:#7c3aed;border:none;justify-content:center;">Submit Review</button>
    </div>
  {/if}
</div>
