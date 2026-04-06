<script lang="ts">
  let submitted = $state(false);
</script>
<svelte:head><title>Create Contract — Freelance Marketplace</title></svelte:head>
<div style="background:var(--surface);padding:28px 32px 36px;flex-shrink:0;border-bottom:1px solid var(--border);">
  <span style="color:#7c3aed;display:block;margin-bottom:8px;font-size:11px;font-weight:700;text-transform:uppercase;letter-spacing:.12em;">Contracts</span>
  <h1 style="font-family:'Instrument Serif',serif;font-size:clamp(20px,2.5vw,30px);color:var(--ink);letter-spacing:-.02em;">Create <em style="color:#7c3aed;">Contract</em></h1>
</div>
<div style="padding:20px 32px 48px;overflow-y:auto;flex:1;max-width:680px;">
  {#if submitted}
    <div style="padding:32px;text-align:center;background:#f5f3ff;border:1px solid #e9d5ff;border-radius:var(--r-lg);">
      <div style="font-size:40px;margin-bottom:12px;">📄</div>
      <div style="font-size:17px;font-weight:700;color:#7c3aed;">Contract Created & Sent for Signature</div>
    </div>
  {:else}
    <div class="mini-card" style="border-radius:var(--r-lg);display:flex;flex-direction:column;gap:16px;">
      {#each [['Project Title','text','e.g. Cloud Migration Strategy'],['Freelancer Name','text','e.g. Vikram Patel'],['Contract Value (₹)','number','e.g. 4,20,000'],['Start Date','date',''],['End Date','date','']] as [lbl, type, ph]}
        <div>
          <label style="display:block;font-size:11px;font-weight:700;text-transform:uppercase;color:var(--ink-muted);margin-bottom:6px;">{lbl}</label>
          <input type={type} placeholder={ph} style="width:100%;padding:10px 14px;border:1px solid var(--border);border-radius:var(--r-sm);font-size:13px;background:var(--surface);"/>
        </div>
      {/each}
      <div>
        <label style="display:block;font-size:11px;font-weight:700;text-transform:uppercase;color:var(--ink-muted);margin-bottom:6px;">Payment Terms</label>
        <select style="width:100%;padding:10px 14px;border:1px solid var(--border);border-radius:var(--r-sm);font-size:13px;background:var(--surface);">
          {#each ['Milestone-based','On Completion','Bi-weekly','Monthly'] as t}<option>{t}</option>{/each}
        </select>
      </div>
      <div>
        <label style="display:block;font-size:11px;font-weight:700;text-transform:uppercase;color:var(--ink-muted);margin-bottom:6px;">Scope of Work</label>
        <textarea rows={4} placeholder="Describe deliverables, acceptance criteria, and exclusions…" style="width:100%;padding:10px 14px;border:1px solid var(--border);border-radius:var(--r-sm);font-size:13px;background:var(--surface);resize:vertical;"></textarea>
      </div>
      <button onclick={() => submitted = true} class="btn btn-accent" style="background:#7c3aed;border:none;justify-content:center;">Generate & Send Contract →</button>
    </div>
  {/if}
</div>
