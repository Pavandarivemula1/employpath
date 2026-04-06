<script lang="ts">
  let submitted = $state(false);
</script>
<svelte:head><title>Submit Proposal — Freelance Marketplace</title></svelte:head>
<div style="background:var(--surface);padding:28px 32px 36px;flex-shrink:0;border-bottom:1px solid var(--border);">
  <span style="color:#7c3aed;display:block;margin-bottom:8px;font-size:11px;font-weight:700;text-transform:uppercase;letter-spacing:.12em;">Proposals</span>
  <h1 style="font-family:'Instrument Serif',serif;font-size:clamp(20px,2.5vw,30px);color:var(--ink);letter-spacing:-.02em;">Submit <em style="color:#7c3aed;">Proposal</em></h1>
  <p style="font-size:12px;color:var(--ink-muted);margin-top:4px;">Apply for: Cloud Migration Strategy · Budget: ₹4,50,000</p>
</div>
<div style="padding:20px 32px 48px;overflow-y:auto;flex:1;max-width:640px;">
  {#if submitted}
    <div style="text-align:center;padding:48px;background:#f5f3ff;border:1px solid #e9d5ff;border-radius:var(--r-lg);">
      <div style="font-size:40px;margin-bottom:12px;">📤</div>
      <div style="font-size:17px;font-weight:700;color:#7c3aed;">Proposal Submitted!</div>
      <div style="font-size:13px;color:var(--ink-muted);margin-top:6px;">The client will review and respond within 48 hours.</div>
    </div>
  {:else}
    <div class="mini-card" style="border-radius:var(--r-lg);display:flex;flex-direction:column;gap:16px;">
      <div style="display:grid;grid-template-columns:1fr 1fr;gap:14px;">
        <div><label style="display:block;font-size:11px;font-weight:700;text-transform:uppercase;color:var(--ink-muted);margin-bottom:6px;">Bid Amount (₹)</label><input placeholder="e.g. 3,80,000" style="width:100%;padding:10px 14px;border:1px solid var(--border);border-radius:var(--r-sm);font-size:13px;background:var(--surface);"/></div>
        <div><label style="display:block;font-size:11px;font-weight:700;text-transform:uppercase;color:var(--ink-muted);margin-bottom:6px;">Estimated Timeline</label><input placeholder="e.g. 8 weeks" style="width:100%;padding:10px 14px;border:1px solid var(--border);border-radius:var(--r-sm);font-size:13px;background:var(--surface);"/></div>
      </div>
      <div><label style="display:block;font-size:11px;font-weight:700;text-transform:uppercase;color:var(--ink-muted);margin-bottom:6px;">Cover Letter *</label><textarea rows={6} placeholder="Explain your approach, relevant experience, and why you're the best fit for this project…" style="width:100%;padding:10px 14px;border:1px solid var(--border);border-radius:var(--r-sm);font-size:13px;background:var(--surface);resize:vertical;"></textarea></div>
      <div><label style="display:block;font-size:11px;font-weight:700;text-transform:uppercase;color:var(--ink-muted);margin-bottom:6px;">Relevant Portfolio link</label><input placeholder="https://…" style="width:100%;padding:10px 14px;border:1px solid var(--border);border-radius:var(--r-sm);font-size:13px;background:var(--surface);"/></div>
      <button onclick={() => submitted = true} class="btn btn-accent" style="background:#7c3aed;border:none;justify-content:center;font-size:14px;">Submit Proposal →</button>
    </div>
  {/if}
</div>
