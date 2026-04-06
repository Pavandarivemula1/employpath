<script lang="ts">
  let title = $state('E-Commerce Platform Revamp'); let budget = $state('2,40,000'); let desc = $state('Re-architect the existing e-commerce platform to improve performance, UX, and scalability.'); let saved = $state(false);
</script>
<svelte:head><title>Edit Project — Freelance Marketplace</title></svelte:head>
<div style="background:var(--surface);padding:28px 32px 36px;flex-shrink:0;border-bottom:1px solid var(--border);">
  <span style="color:#7c3aed;display:block;margin-bottom:8px;font-size:11px;font-weight:700;text-transform:uppercase;letter-spacing:.12em;">Project Management</span>
  <h1 style="font-family:'Instrument Serif',serif;font-size:clamp(20px,2.5vw,30px);color:var(--ink);letter-spacing:-.02em;">Edit <em style="color:#7c3aed;">Project</em></h1>
  <p style="font-size:12px;color:var(--ink-muted);margin-top:4px;">Update project details, budget, or scope for EP-P-1042</p>
</div>
<div style="padding:20px 32px 48px;overflow-y:auto;flex:1;max-width:720px;">
  {#if saved}
    <div style="padding:20px;background:#f0fdf4;border:1px solid #bbf7d0;border-radius:var(--r-lg);color:#16a34a;font-weight:700;font-size:14px;">✓ Project updated successfully.</div>
  {:else}
    <div class="mini-card" style="border-radius:var(--r-lg);display:flex;flex-direction:column;gap:16px;">
      <div><label style="display:block;font-size:11px;font-weight:700;text-transform:uppercase;color:var(--ink-muted);margin-bottom:6px;">Project Title</label><input bind:value={title} style="width:100%;padding:10px 14px;border:1px solid var(--border);border-radius:var(--r-sm);font-size:13px;color:var(--ink);background:var(--surface);"/></div>
      <div><label style="display:block;font-size:11px;font-weight:700;text-transform:uppercase;color:var(--ink-muted);margin-bottom:6px;">Budget (₹)</label><input bind:value={budget} style="width:100%;padding:10px 14px;border:1px solid var(--border);border-radius:var(--r-sm);font-size:13px;color:var(--ink);background:var(--surface);"/></div>
      <div><label style="display:block;font-size:11px;font-weight:700;text-transform:uppercase;color:var(--ink-muted);margin-bottom:6px;">Description</label><textarea bind:value={desc} rows={5} style="width:100%;padding:10px 14px;border:1px solid var(--border);border-radius:var(--r-sm);font-size:13px;color:var(--ink);background:var(--surface);resize:vertical;"></textarea></div>
      <button onclick={() => saved = true} class="btn btn-accent" style="background:#7c3aed;border:none;justify-content:center;font-size:14px;">Save Changes</button>
    </div>
  {/if}
</div>
