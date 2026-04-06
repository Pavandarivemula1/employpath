<script lang="ts">
  import { MonitorSmartphone, CheckSquare, MessageSquare, Folder } from 'lucide-svelte';
  const tasks = [
    { name:'Set up project repo & CI/CD', assignee:'Priya Nair',  status:'Done',        due:'Apr 3' },
    { name:'Design system components',     assignee:'Arjun Mehta', status:'In Progress', due:'Apr 9' },
    { name:'API route architecture',       assignee:'Priya Nair',  status:'In Progress', due:'Apr 12' },
    { name:'Database schema v2',           assignee:'Priya Nair',  status:'Pending',     due:'Apr 13' },
    { name:'Frontend auth flow',           assignee:'Priya Nair',  status:'Pending',     due:'Apr 14' },
  ];
  const sc: Record<string,string> = { Done:'#10b981','In Progress':'#7c3aed',Pending:'#6b7280' };
</script>
<svelte:head><title>Project Workspace — Freelance Marketplace</title></svelte:head>
<div style="background:var(--surface);padding:28px 32px 36px;flex-shrink:0;border-bottom:1px solid var(--border);">
  <span style="color:#7c3aed;display:block;margin-bottom:8px;font-size:11px;font-weight:700;text-transform:uppercase;letter-spacing:.12em;">Workspace</span>
  <h1 style="font-family:'Instrument Serif',serif;font-size:clamp(20px,2.5vw,30px);color:var(--ink);letter-spacing:-.02em;">Project <em style="color:#7c3aed;">Workspace</em></h1>
  <p style="font-size:12px;color:var(--ink-muted);margin-top:4px;">E-Commerce Platform Revamp · Priya Nair · Apr 1 – Apr 18, 2026</p>
</div>
<div style="padding:20px 32px 48px;overflow-y:auto;flex:1;">
  <div style="display:grid;grid-template-columns:1fr 1fr;gap:16px;margin-bottom:16px;">
    {#each [[CheckSquare,'Tasks','5 total · 1 done','#7c3aed'],[MessageSquare,'Messages','12 unread','#2563eb'],[Folder,'Files','8 shared','#0d9488'],[MonitorSmartphone,'Status','In Progress','#10b981']] as [Icon,lbl,val,color]}
      <div class="mini-card" style="border-radius:var(--r-lg);display:flex;align-items:center;gap:12px;">
        <div style="width:38px;height:38px;border-radius:9px;background:{color}18;color:{color};display:flex;align-items:center;justify-content:center;flex-shrink:0;"><Icon size={16}/></div>
        <div><div style="font-size:11px;font-weight:700;color:var(--ink-muted);text-transform:uppercase;">{lbl}</div><div style="font-size:13px;font-weight:700;color:var(--ink);">{val}</div></div>
      </div>
    {/each}
  </div>
  <div class="mini-card" style="border-radius:var(--r-lg);">
    <div style="font-size:13px;font-weight:700;color:var(--ink);margin-bottom:14px;">Task Board</div>
    <table style="width:100%;border-collapse:collapse;font-size:12.5px;">
      <thead><tr style="border-bottom:1px solid var(--border);">{#each ['Task','Assignee','Status','Due'] as h}<th style="padding:8px 10px;text-align:left;font-size:10px;font-weight:700;text-transform:uppercase;color:var(--ink-muted);">{h}</th>{/each}</tr></thead>
      <tbody>
        {#each tasks as t}
          <tr style="border-bottom:1px solid var(--border);" class="hover-row">
            <td style="padding:12px 10px;font-weight:600;color:var(--ink);">{t.name}</td>
            <td style="padding:12px 10px;color:var(--ink-soft);">{t.assignee}</td>
            <td style="padding:12px 10px;"><span style="background:{sc[t.status]}18;color:{sc[t.status]};font-size:10px;font-weight:700;padding:3px 8px;border-radius:100px;">{t.status}</span></td>
            <td style="padding:12px 10px;color:var(--ink-muted);font-size:11px;">{t.due}</td>
          </tr>
        {/each}
      </tbody>
    </table>
  </div>
</div>
