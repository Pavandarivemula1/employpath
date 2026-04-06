<script lang="ts">
  import { Paperclip, Download, Upload } from 'lucide-svelte';
  const files = [
    { name: 'Project_Brief_v2.pdf',         type: 'PDF',  size: '1.2 MB', by: 'Client',       date: 'Apr 1' },
    { name: 'Wireframes_Mobile.fig',         type: 'FIG',  size: '4.8 MB', by: 'Arjun Mehta',  date: 'Apr 6' },
    { name: 'Architecture_Diagram.png',      type: 'PNG',  size: '890 KB', by: 'Priya Nair',   date: 'Apr 3' },
    { name: 'API_Spec_v1.json',              type: 'JSON', size: '240 KB', by: 'Priya Nair',   date: 'Apr 7' },
    { name: 'Design_Tokens_Handbook.pdf',    type: 'PDF',  size: '3.1 MB', by: 'Lucía García', date: 'Apr 2' },
  ];
  const tc: Record<string,string> = { PDF:'#ef4444', FIG:'#7c3aed', PNG:'#2563eb', JSON:'#10b981' };
</script>
<svelte:head><title>Project Files — Freelance Marketplace</title></svelte:head>
<div style="background:var(--surface);padding:28px 32px 36px;flex-shrink:0;border-bottom:1px solid var(--border);">
  <div style="display:flex;align-items:flex-end;justify-content:space-between;gap:12px;flex-wrap:wrap;">
    <div>
      <span style="color:#7c3aed;display:block;margin-bottom:8px;font-size:11px;font-weight:700;text-transform:uppercase;letter-spacing:.12em;">Project Management</span>
      <h1 style="font-family:'Instrument Serif',serif;font-size:clamp(20px,2.5vw,30px);color:var(--ink);letter-spacing:-.02em;">Project <em style="color:#7c3aed;">Files</em></h1>
      <p style="font-size:12px;color:var(--ink-muted);margin-top:4px;">Shared documents and deliverables for E-Commerce Platform Revamp</p>
    </div>
    <button class="btn btn-accent" style="background:#7c3aed;border:none;font-size:13px;"><Upload size={13}/> Upload File</button>
  </div>
</div>
<div style="padding:20px 32px 48px;overflow-y:auto;flex:1;">
  <div class="mini-card" style="border-radius:var(--r-lg);">
    <table style="width:100%;border-collapse:collapse;font-size:12.5px;">
      <thead><tr style="border-bottom:1px solid var(--border);">{#each ['File Name','Type','Size','Uploaded By','Date',''] as h}<th style="padding:8px 10px;text-align:left;font-size:10px;font-weight:700;text-transform:uppercase;color:var(--ink-muted);">{h}</th>{/each}</tr></thead>
      <tbody>
        {#each files as f}
          <tr style="border-bottom:1px solid var(--border);" class="hover-row">
            <td style="padding:14px 10px;"><div style="display:flex;align-items:center;gap:10px;"><Paperclip size={13} style="color:#7c3aed;"/><span style="font-weight:600;color:var(--ink);">{f.name}</span></div></td>
            <td style="padding:14px 10px;"><span style="background:{tc[f.type]}18;color:{tc[f.type]};font-size:10px;font-weight:700;padding:3px 8px;border-radius:4px;">{f.type}</span></td>
            <td style="padding:14px 10px;color:var(--ink-muted);">{f.size}</td>
            <td style="padding:14px 10px;color:var(--ink-soft);">{f.by}</td>
            <td style="padding:14px 10px;color:var(--ink-muted);font-size:11px;">{f.date}</td>
            <td style="padding:14px 10px;text-align:right;"><button class="btn btn-outline" style="padding:5px 10px;font-size:11px;"><Download size={11}/> Download</button></td>
          </tr>
        {/each}
      </tbody>
    </table>
  </div>
</div>
