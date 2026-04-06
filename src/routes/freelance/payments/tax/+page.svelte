<svelte:head><title>Tax Documents — Freelance Marketplace</title></svelte:head>
<div style="background:var(--surface);padding:28px 32px 36px;flex-shrink:0;border-bottom:1px solid var(--border);">
  <span style="color:#7c3aed;display:block;margin-bottom:8px;font-size:11px;font-weight:700;text-transform:uppercase;letter-spacing:.12em;">Payments</span>
  <h1 style="font-family:'Instrument Serif',serif;font-size:clamp(20px,2.5vw,30px);color:var(--ink);letter-spacing:-.02em;">Tax <em style="color:#7c3aed;">Documents</em></h1>
  <p style="font-size:12px;color:var(--ink-muted);margin-top:4px;">GST invoices, TDS certificates, and annual income statements</p>
</div>
<div style="padding:20px 32px 48px;overflow-y:auto;flex:1;">
  <div style="display:grid;grid-template-columns:repeat(auto-fill,minmax(220px,1fr));gap:14px;">
    {#each [['Form 16A — FY 2025-26','TDS Certificate','Apr 1, 2026','🧾'],['GST Invoice Summary Q4','GST Report','Mar 31, 2026','📊'],['Annual Income Statement 2025','Income','Mar 15, 2026','💰'],['TDS Certificate Q4 FY25','TDS Certificate','Mar 31, 2026','📄'],['GST Returns Oct–Dec 2025','GST Report','Jan 15, 2026','📊']] as [name,type,date,icon]}
      <div class="pipeline-card" style="border-radius:var(--r-lg);padding:18px;display:flex;flex-direction:column;gap:10px;">
        <div style="font-size:28px;">{icon}</div>
        <div><div style="font-size:12.5px;font-weight:700;color:var(--ink);">{name}</div><div style="font-size:10px;color:#7c3aed;font-weight:700;margin-top:2px;">{type}</div><div style="font-size:10px;color:var(--ink-muted);margin-top:2px;">{date}</div></div>
        <button class="btn btn-outline" style="font-size:11px;padding:6px 12px;justify-content:center;">Download</button>
      </div>
    {/each}
  </div>
</div>
