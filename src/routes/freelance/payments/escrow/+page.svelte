<script lang="ts">
  const escrow = [
    { id:'ESC-441', project:'Cloud Migration Strategy', freelancer:'Vikram Patel',  locked:'₹4,20,000', released:'₹0',        held:'₹4,20,000', status:'Active' },
    { id:'ESC-440', project:'AI Chatbot Integration',   freelancer:'Sarah Kim',     locked:'₹3,80,000', released:'₹1,20,000', held:'₹2,60,000', status:'Active' },
    { id:'ESC-438', project:'E-Commerce Revamp',         freelancer:'Priya Nair',   locked:'₹2,40,000', released:'₹1,40,000', held:'₹1,00,000', status:'Active' },
    { id:'ESC-430', project:'Brand Identity System',     freelancer:'Lucía García', locked:'₹72,000',   released:'₹72,000',   held:'₹0',        status:'Closed' },
  ];
</script>
<svelte:head><title>Escrow Management — Freelance Marketplace</title></svelte:head>
<div style="background:var(--surface);padding:28px 32px 36px;flex-shrink:0;border-bottom:1px solid var(--border);">
  <span style="color:#7c3aed;display:block;margin-bottom:8px;font-size:11px;font-weight:700;text-transform:uppercase;letter-spacing:.12em;">Payments</span>
  <h1 style="font-family:'Instrument Serif',serif;font-size:clamp(20px,2.5vw,30px);color:var(--ink);letter-spacing:-.02em;">Escrow <em style="color:#7c3aed;">Management</em></h1>
</div>
<div style="padding:20px 32px 48px;overflow-y:auto;flex:1;">
  <div class="mini-card" style="border-radius:var(--r-lg);">
    <table style="width:100%;border-collapse:collapse;font-size:12.5px;">
      <thead><tr style="border-bottom:1px solid var(--border);">{#each ['Escrow ID','Project','Freelancer','Locked','Released','In Hold','Status'] as h}<th style="padding:8px 10px;text-align:left;font-size:10px;font-weight:700;text-transform:uppercase;color:var(--ink-muted);">{h}</th>{/each}</tr></thead>
      <tbody>
        {#each escrow as e}
          <tr style="border-bottom:1px solid var(--border);" class="hover-row">
            <td style="padding:12px 10px;font-family:monospace;font-size:11px;color:var(--ink-muted);">{e.id}</td>
            <td style="padding:12px 10px;font-weight:700;color:var(--ink);">{e.project}</td>
            <td style="padding:12px 10px;color:var(--ink-soft);">{e.freelancer}</td>
            <td style="padding:12px 10px;font-weight:700;color:#7c3aed;">{e.locked}</td>
            <td style="padding:12px 10px;color:#10b981;font-weight:700;">{e.released}</td>
            <td style="padding:12px 10px;color:#d97706;font-weight:700;">{e.held}</td>
            <td style="padding:12px 10px;"><span style="background:{e.status==='Active'?'#10b98118':'var(--surface)'};color:{e.status==='Active'?'#10b981':'#6b7280'};font-size:10px;font-weight:700;padding:3px 8px;border-radius:100px;">{e.status}</span></td>
          </tr>
        {/each}
      </tbody>
    </table>
  </div>
</div>
