<script lang="ts">
  let generated = $state(false);
</script>
<svelte:head><title>Invoice Generation — Freelance Marketplace</title></svelte:head>
<div style="background:var(--surface);padding:28px 32px 36px;flex-shrink:0;border-bottom:1px solid var(--border);">
  <span style="color:#7c3aed;display:block;margin-bottom:8px;font-size:11px;font-weight:700;text-transform:uppercase;letter-spacing:.12em;">Payments</span>
  <h1 style="font-family:'Instrument Serif',serif;font-size:clamp(20px,2.5vw,30px);color:var(--ink);letter-spacing:-.02em;">Invoice <em style="color:#7c3aed;">Generation</em></h1>
</div>
<div style="padding:20px 32px 48px;overflow-y:auto;flex:1;max-width:680px;">
  {#if generated}
    <div style="padding:32px;text-align:center;background:#f5f3ff;border:1px solid #e9d5ff;border-radius:var(--r-lg);">
      <div style="font-size:40px;margin-bottom:12px;">🧾</div>
      <div style="font-size:17px;font-weight:700;color:#7c3aed;">Invoice INV-2026-0081 Generated!</div>
      <div style="font-size:13px;color:var(--ink-muted);margin-top:6px;">PDF sent to freelancer and archived in Contract Documents.</div>
    </div>
  {:else}
    <div class="mini-card" style="border-radius:var(--r-lg);display:flex;flex-direction:column;gap:16px;">
      {#each [['Client / Organisation','EmployPath Technologies Pvt. Ltd.'],['Freelancer','Priya Nair'],['Invoice Date','Apr 6, 2026'],['Due Date','Apr 13, 2026'],['Project','E-Commerce Platform Revamp'],['Milestone','Milestone 3 — Backend API']] as [lbl,val]}
        <div>
          <label style="display:block;font-size:11px;font-weight:700;text-transform:uppercase;color:var(--ink-muted);margin-bottom:6px;">{lbl}</label>
          <input value={val} style="width:100%;padding:10px 14px;border:1px solid var(--border);border-radius:var(--r-sm);font-size:13px;background:var(--surface);"/>
        </div>
      {/each}
      <div><label style="display:block;font-size:11px;font-weight:700;text-transform:uppercase;color:var(--ink-muted);margin-bottom:6px;">Amount (₹)</label><input value="80,000" style="width:100%;padding:10px 14px;border:1px solid var(--border);border-radius:var(--r-sm);font-size:13px;background:var(--surface);"/></div>
      <button onclick={() => generated = true} class="btn btn-accent" style="background:#7c3aed;border:none;justify-content:center;">Generate Invoice PDF</button>
    </div>
  {/if}
</div>
