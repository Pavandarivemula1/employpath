<script lang="ts">
  let submitted = $state(false);
</script>
<svelte:head><title>Raise Dispute — Freelance Marketplace</title></svelte:head>
<div style="background:var(--surface);padding:28px 32px 36px;flex-shrink:0;border-bottom:1px solid var(--border);">
  <span style="color:#7c3aed;display:block;margin-bottom:8px;font-size:11px;font-weight:700;text-transform:uppercase;letter-spacing:.12em;">Disputes</span>
  <h1 style="font-family:'Instrument Serif',serif;font-size:clamp(20px,2.5vw,30px);color:var(--ink);letter-spacing:-.02em;">Raise <em style="color:#7c3aed;">Dispute</em></h1>
</div>
<div style="padding:20px 32px 48px;overflow-y:auto;flex:1;max-width:640px;">
  <div style="background:#fef2f2;border:1px solid #fecaca;border-radius:var(--r);padding:14px 18px;margin-bottom:18px;font-size:12.5px;color:#b91c1c;">Disputes are reviewed by the EmployPath Mediation Team within 3 business days. Funds in dispute are held in escrow until resolution.</div>
  {#if submitted}
    <div style="padding:24px;text-align:center;background:#fff7f0;border:1px solid #fed7aa;border-radius:var(--r-lg);">
      <div style="font-size:36px;margin-bottom:10px;">⚖️</div>
      <div style="font-size:16px;font-weight:700;color:#d97706;">Dispute Raised — Case EP-D-2242</div>
      <div style="font-size:12px;color:var(--ink-muted);margin-top:4px;">Our mediation team will contact both parties within 3 business days.</div>
    </div>
  {:else}
    <div class="mini-card" style="border-radius:var(--r-lg);display:flex;flex-direction:column;gap:14px;">
      <div><label style="display:block;font-size:11px;font-weight:700;text-transform:uppercase;color:var(--ink-muted);margin-bottom:6px;">Project</label><select style="width:100%;padding:10px 14px;border:1px solid var(--border);border-radius:var(--r-sm);font-size:13px;background:var(--surface);"><option>E-Commerce Platform Revamp</option><option>AI Chatbot Integration</option></select></div>
      <div><label style="display:block;font-size:11px;font-weight:700;text-transform:uppercase;color:var(--ink-muted);margin-bottom:6px;">Dispute Type</label><select style="width:100%;padding:10px 14px;border:1px solid var(--border);border-radius:var(--r-sm);font-size:13px;background:var(--surface);"><option>Missed Milestone</option><option>Poor Quality Work</option><option>No Delivery</option><option>Scope Creep</option><option>Billing Dispute</option></select></div>
      <div><label style="display:block;font-size:11px;font-weight:700;text-transform:uppercase;color:var(--ink-muted);margin-bottom:6px;">Disputed Amount (₹)</label><input placeholder="e.g. 35,000" style="width:100%;padding:10px 14px;border:1px solid var(--border);border-radius:var(--r-sm);font-size:13px;background:var(--surface);"/></div>
      <div><label style="display:block;font-size:11px;font-weight:700;text-transform:uppercase;color:var(--ink-muted);margin-bottom:6px;">Description *</label><textarea rows={5} placeholder="Describe the dispute in detail…" style="width:100%;padding:10px 14px;border:1px solid var(--border);border-radius:var(--r-sm);font-size:13px;background:var(--surface);resize:vertical;"></textarea></div>
      <button onclick={() => submitted = true} class="btn" style="background:#ef4444;color:white;border:none;justify-content:center;font-size:14px;padding:12px;">File Dispute →</button>
    </div>
  {/if}
</div>
