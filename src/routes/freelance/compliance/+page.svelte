<svelte:head><title>Compliance Center — Freelance Marketplace</title></svelte:head>
<div style="background:var(--surface);padding:28px 32px 36px;flex-shrink:0;border-bottom:1px solid var(--border);">
  <span style="color:#7c3aed;display:block;margin-bottom:8px;font-size:11px;font-weight:700;text-transform:uppercase;letter-spacing:.12em;">Compliance</span>
  <h1 style="font-family:'Instrument Serif',serif;font-size:clamp(20px,2.5vw,30px);color:var(--ink);letter-spacing:-.02em;">Compliance <em style="color:#7c3aed;">Center</em></h1>
  <p style="font-size:12px;color:var(--ink-muted);margin-top:4px;">Your marketplace compliance status and outstanding actions</p>
</div>
<div style="padding:20px 32px 48px;overflow-y:auto;flex:1;">
  <div style="display:grid;grid-template-columns:repeat(3,1fr);gap:14px;margin-bottom:20px;">
    {#each [['KYC Status','Verified ✓','#10b981'],['GST Registration','Active ✓','#10b981'],['TDS Compliance','Action Needed','#d97706']] as [l,v,c]}
      <div class="mini-card" style="border-radius:var(--r-lg);text-align:center;">
        <div style="font-size:11px;font-weight:700;text-transform:uppercase;color:var(--ink-muted);margin-bottom:6px;">{l}</div>
        <div style="font-size:14px;font-weight:700;color:{c};">{v}</div>
      </div>
    {/each}
  </div>
  <div class="mini-card" style="border-radius:var(--r-lg);">
    <div style="font-size:13px;font-weight:700;color:var(--ink);margin-bottom:14px;">Compliance Checklist</div>
    {#each [['ID Verification (KYC)','Completed','#10b981'],['GST Registration','Completed','#10b981'],['PAN Card Submission','Completed','#10b981'],['TDS Form 15G/H Submission','Action Required','#d97706'],['Bank Account Verification','Completed','#10b981'],['NDA Acknowledgement','Completed','#10b981']] as [item,status,color]}
      <div style="display:flex;align-items:center;justify-content:space-between;padding:10px 0;border-bottom:1px solid var(--border);">
        <span style="font-size:12.5px;color:var(--ink);">{item}</span>
        <span style="font-size:10px;font-weight:700;background:{color}18;color:{color};padding:3px 10px;border-radius:100px;">{status}</span>
      </div>
    {/each}
  </div>
</div>
