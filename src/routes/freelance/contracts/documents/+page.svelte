<script lang="ts">
  import { Paperclip, Download } from 'lucide-svelte';
  const docs = [
    { name:'EP-C-881_Contract.pdf',         type:'Contract',   date:'Apr 5', signed:true  },
    { name:'EP-C-881_NDA.pdf',              type:'NDA',        date:'Apr 5', signed:true  },
    { name:'EP-C-881_SOW.pdf',              type:'SOW',        date:'Apr 5', signed:false },
    { name:'EP-C-877_Contract_Signed.pdf',  type:'Contract',   date:'Apr 1', signed:true  },
  ];
</script>
<svelte:head><title>Contract Documents — Freelance Marketplace</title></svelte:head>
<div style="background:var(--surface);padding:28px 32px 36px;flex-shrink:0;border-bottom:1px solid var(--border);">
  <span style="color:#7c3aed;display:block;margin-bottom:8px;font-size:11px;font-weight:700;text-transform:uppercase;letter-spacing:.12em;">Contracts</span>
  <h1 style="font-family:'Instrument Serif',serif;font-size:clamp(20px,2.5vw,30px);color:var(--ink);letter-spacing:-.02em;">Contract <em style="color:#7c3aed;">Documents</em></h1>
</div>
<div style="padding:20px 32px 48px;overflow-y:auto;flex:1;">
  <div class="mini-card" style="border-radius:var(--r-lg);">
    <table style="width:100%;border-collapse:collapse;font-size:12.5px;">
      <thead><tr style="border-bottom:1px solid var(--border);">{#each ['Document','Type','Date','Signature','' ] as h}<th style="padding:8px 10px;text-align:left;font-size:10px;font-weight:700;text-transform:uppercase;color:var(--ink-muted);">{h}</th>{/each}</tr></thead>
      <tbody>
        {#each docs as d}
          <tr style="border-bottom:1px solid var(--border);" class="hover-row">
            <td style="padding:12px 10px;"><div style="display:flex;align-items:center;gap:8px;"><Paperclip size={12} style="color:#7c3aed;"/><span style="font-weight:600;color:var(--ink);">{d.name}</span></div></td>
            <td style="padding:12px 10px;color:var(--ink-muted);">{d.type}</td>
            <td style="padding:12px 10px;color:var(--ink-muted);font-size:11px;">{d.date}</td>
            <td style="padding:12px 10px;"><span style="font-size:10px;font-weight:700;background:{d.signed?'#f0fdf4':'#fffbeb'};color:{d.signed?'#16a34a':'#d97706'};padding:3px 8px;border-radius:100px;">{d.signed?'Signed':'Pending'}</span></td>
            <td style="padding:12px 10px;text-align:right;"><button class="btn btn-outline" style="font-size:11px;padding:5px 10px;"><Download size={11}/> Download</button></td>
          </tr>
        {/each}
      </tbody>
    </table>
  </div>
</div>
