<script lang="ts">
  const contracts = [
    { id:'EP-C-881', project:'Cloud Migration Strategy',    freelancer:'Vikram Patel',   value:'₹4,20,000', type:'Fixed', start:'May 1, 2026',  end:'Jul 10, 2026', status:'Active' },
    { id:'EP-C-877', project:'E-Commerce Platform Revamp', freelancer:'Priya Nair',     value:'₹2,40,000', type:'Fixed', start:'Apr 1, 2026',  end:'Apr 18, 2026', status:'Active' },
    { id:'EP-C-874', project:'AI Chatbot Integration',     freelancer:'Sarah Kim',       value:'₹3,80,000', type:'Fixed', start:'Apr 3, 2026',  end:'Apr 25, 2026', status:'Active' },
    { id:'EP-C-868', project:'Brand Identity System',      freelancer:'Lucía García',    value:'₹72,000',   type:'Fixed', start:'Apr 1, 2026',  end:'Apr 4, 2026',  status:'Completed' },
  ];
  const sc: Record<string,string> = { Active:'#10b981', Completed:'#6b7280', Pending:'#d97706' };
</script>
<svelte:head><title>Active Contracts — Freelance Marketplace</title></svelte:head>
<div style="background:var(--surface);padding:28px 32px 36px;flex-shrink:0;border-bottom:1px solid var(--border);">
  <div style="display:flex;align-items:flex-end;justify-content:space-between;gap:12px;flex-wrap:wrap;">
    <div>
      <span style="color:#7c3aed;display:block;margin-bottom:8px;font-size:11px;font-weight:700;text-transform:uppercase;letter-spacing:.12em;">Contracts</span>
      <h1 style="font-family:'Instrument Serif',serif;font-size:clamp(20px,2.5vw,30px);color:var(--ink);letter-spacing:-.02em;">Active <em style="color:#7c3aed;">Contracts</em></h1>
    </div>
    <a href="/freelance/contracts/new" class="btn btn-accent" style="background:#7c3aed;border:none;font-size:13px;">+ New Contract</a>
  </div>
</div>
<div style="padding:20px 32px 48px;overflow-y:auto;flex:1;">
  <div class="mini-card" style="border-radius:var(--r-lg);">
    <table style="width:100%;border-collapse:collapse;font-size:12.5px;">
      <thead><tr style="border-bottom:1px solid var(--border);">{#each ['ID','Project','Freelancer','Value','Type','Period','Status'] as h}<th style="padding:8px 10px;text-align:left;font-size:10px;font-weight:700;text-transform:uppercase;color:var(--ink-muted);">{h}</th>{/each}</tr></thead>
      <tbody>
        {#each contracts as c}
          <tr style="border-bottom:1px solid var(--border);" class="hover-row">
            <td style="padding:12px 10px;font-family:monospace;font-size:11px;color:var(--ink-muted);">{c.id}</td>
            <td style="padding:12px 10px;font-weight:700;color:var(--ink);">{c.project}</td>
            <td style="padding:12px 10px;color:var(--ink-soft);">{c.freelancer}</td>
            <td style="padding:12px 10px;font-weight:700;color:#7c3aed;">{c.value}</td>
            <td style="padding:12px 10px;color:var(--ink-muted);">{c.type}</td>
            <td style="padding:12px 10px;font-size:11px;color:var(--ink-soft);">{c.start} → {c.end}</td>
            <td style="padding:12px 10px;"><span style="background:{sc[c.status]}18;color:{sc[c.status]};font-size:10px;font-weight:700;padding:3px 8px;border-radius:100px;">{c.status}</span></td>
          </tr>
        {/each}
      </tbody>
    </table>
  </div>
</div>
