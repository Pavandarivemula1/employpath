<svelte:head><title>Review Management — Freelance Marketplace</title></svelte:head>
<div style="background:var(--surface);padding:28px 32px 36px;flex-shrink:0;border-bottom:1px solid var(--border);">
  <span style="color:#7c3aed;display:block;margin-bottom:8px;font-size:11px;font-weight:700;text-transform:uppercase;letter-spacing:.12em;">Reviews & Ratings</span>
  <h1 style="font-family:'Instrument Serif',serif;font-size:clamp(20px,2.5vw,30px);color:var(--ink);letter-spacing:-.02em;">Review <em style="color:#7c3aed;">Management</em></h1>
</div>
<div style="padding:20px 32px 48px;overflow-y:auto;flex:1;">
  <div class="mini-card" style="border-radius:var(--r-lg);">
    <table style="width:100%;border-collapse:collapse;font-size:12.5px;">
      <thead><tr style="border-bottom:1px solid var(--border);">{#each ['Freelancer','Project','Rating','Date','Action'] as h}<th style="padding:8px 10px;text-align:left;font-size:10px;font-weight:700;text-transform:uppercase;color:var(--ink-muted);">{h}</th>{/each}</tr></thead>
      <tbody>
        {#each [['Priya Nair','E-Commerce Revamp',5,'Apr 5',true],['Lucía García','Brand Identity',5,'Apr 4',true],['Rohan Sharma','Data Pipeline',4,'Mar 30',true],['Sarah Kim','AI Chatbot','—','—',false]] as [f,p,r,d,done]}
          <tr style="border-bottom:1px solid var(--border);" class="hover-row">
            <td style="padding:12px 10px;font-weight:700;color:var(--ink);">{f}</td>
            <td style="padding:12px 10px;color:var(--ink-soft);">{p}</td>
            <td style="padding:12px 10px;font-weight:700;color:#f59e0b;">{r !== '—' ? r + '★' : '—'}</td>
            <td style="padding:12px 10px;color:var(--ink-muted);font-size:11px;">{d}</td>
            <td style="padding:12px 10px;">{#if done}<span style="font-size:10px;font-weight:700;background:#f0fdf418;color:#10b981;padding:3px 8px;border-radius:100px;">Submitted</span>{:else}<button class="btn btn-accent" style="background:#7c3aed;border:none;font-size:11px;padding:5px 10px;">Review Now</button>{/if}</td>
          </tr>
        {/each}
      </tbody>
    </table>
  </div>
</div>
