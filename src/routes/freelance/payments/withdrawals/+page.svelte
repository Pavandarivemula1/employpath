<script lang="ts">
  let submitted = $state(false);
</script>
<svelte:head><title>Withdrawal Requests — Freelance Marketplace</title></svelte:head>
<div style="background:var(--surface);padding:28px 32px 36px;flex-shrink:0;border-bottom:1px solid var(--border);">
  <span style="color:#7c3aed;display:block;margin-bottom:8px;font-size:11px;font-weight:700;text-transform:uppercase;letter-spacing:.12em;">Payments</span>
  <h1 style="font-family:'Instrument Serif',serif;font-size:clamp(20px,2.5vw,30px);color:var(--ink);letter-spacing:-.02em;">Withdrawal <em style="color:#7c3aed;">Requests</em></h1>
</div>
<div style="padding:20px 32px 48px;overflow-y:auto;flex:1;max-width:560px;">
  <div class="mini-card" style="border-radius:var(--r-lg);margin-bottom:16px;">
    <div style="font-size:12px;color:var(--ink-muted);margin-bottom:4px;">Available to Withdraw</div>
    <div style="font-family:'Instrument Serif',serif;font-size:32px;color:#7c3aed;font-weight:700;">₹12,400</div>
  </div>
  {#if submitted}
    <div style="padding:20px;background:#f0fdf4;border:1px solid #bbf7d0;border-radius:var(--r-lg);color:#16a34a;font-weight:700;text-align:center;">✓ Withdrawal request submitted. Expected 2–3 business days.</div>
  {:else}
    <div class="mini-card" style="border-radius:var(--r-lg);display:flex;flex-direction:column;gap:14px;">
      <div><label style="display:block;font-size:11px;font-weight:700;text-transform:uppercase;color:var(--ink-muted);margin-bottom:6px;">Withdrawal Amount (₹)</label><input placeholder="e.g. 10,000" style="width:100%;padding:10px 14px;border:1px solid var(--border);border-radius:var(--r-sm);font-size:13px;background:var(--surface);"/></div>
      <div><label style="display:block;font-size:11px;font-weight:700;text-transform:uppercase;color:var(--ink-muted);margin-bottom:6px;">Bank Account</label><select style="width:100%;padding:10px 14px;border:1px solid var(--border);border-radius:var(--r-sm);font-size:13px;background:var(--surface);"><option>HDFC ····4821</option><option>ICICI ····7732</option></select></div>
      <button onclick={() => submitted=true} class="btn btn-accent" style="background:#7c3aed;border:none;justify-content:center;">Request Withdrawal</button>
    </div>
  {/if}
</div>
