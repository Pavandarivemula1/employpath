<script lang="ts">
  import '../../landing.css';
  const offers = [
    { id:1, name:'Sofia Reyes',   role:'Backend Engineer',      salary:'$165k',  equity:'0.10%', status:'Pending',  initials:'SR', color:'#0ea5e9', deadline:'Apr 8' },
    { id:2, name:'James Kim',     role:'DevOps Engineer',       salary:'$145k',  equity:'0.08%', status:'Accepted', initials:'JK', color:'#10b981', deadline:'Mar 31' },
    { id:3, name:'Lisa Park',     role:'Data Scientist',        salary:'$160k',  equity:'0.12%', status:'Declined', initials:'LP', color:'#ef4444', deadline:'Apr 2' },
    { id:4, name:'Carlos Mendes', role:'Sr. Frontend Engineer', salary:'$178k',  equity:'0.15%', status:'Accepted', initials:'CM', color:'#8b5cf6', deadline:'Apr 1' },
  ];
  function sStyle(s:string) {
    if(s==='Accepted') return {bg:'#f0fdf4',color:'#16a34a'};
    if(s==='Declined') return {bg:'#fef2f2',color:'#dc2626'};
    return {bg:'#fffbeb',color:'#d97706'};
  }
</script>
<svelte:head><title>Offer Management — EmployPath ATS</title></svelte:head>

<div style="background:var(--surface);padding:28px 32px 36px;position:relative;overflow:hidden;flex-shrink:0;border-bottom:1px solid var(--border);">
  <div style="position:absolute;top:-80px;right:-80px;width:300px;height:300px;background:radial-gradient(circle,rgba(37,99,235,.07) 0%,transparent 70%);pointer-events:none;"></div>
  <div style="position:relative;z-index:1;display:flex;align-items:flex-end;justify-content:space-between;flex-wrap:wrap;gap:12px;">
    <div>
      <span class="section-label" style="color:rgba(96,165,250,.9);display:block;margin-bottom:8px;">Offer Management</span>
      <h1 style="font-family:'Instrument Serif',serif;font-size:clamp(20px,2.5vw,30px);color:var(--ink);line-height:1.1;letter-spacing:-.02em;">Offer <em style="color:rgba(96,165,250,1);">Letters</em></h1>
    </div>
    <div class="stat-grid" style="grid-template-columns:repeat(3,1fr);max-width:400px;">
      {#each [{label:'Sent',val:'4'},{label:'Accepted',val:'2'},{label:'Declined',val:'1'}] as s}
        <div style="background:var(--surface);border:1px solid var(--border);border-radius:var(--r-sm);padding:10px 12px;">
          <div class="stat-label" style="color:var(--ink-muted);">{s.label}</div>
          <div class="stat-val" style="color:var(--ink);font-size:22px;">{s.val}</div>
        </div>
      {/each}
    </div>
  </div>
</div>
<div style="padding:20px 32px 48px;">
  <div class="preview-card" style="border-radius:var(--r-lg);overflow:hidden;">
    <table style="width:100%;border-collapse:collapse;font-size:12px;">
      <thead>
        <tr style="background:var(--surface);border-bottom:1px solid var(--border);">
          {#each ['Candidate','Role','Compensation','Deadline','Status',''] as h}
            <th style="padding:10px 20px;text-align:left;font-size:10px;font-weight:700;text-transform:uppercase;letter-spacing:.08em;color:var(--ink-muted);">{h}</th>
          {/each}
        </tr>
      </thead>
      <tbody>
        {#each offers as o}
          <tr style="border-bottom:1px solid var(--border);transition:background .15s;"
            onmouseenter={e=>(e.currentTarget as HTMLElement).style.background='var(--surface)'}
            onmouseleave={e=>(e.currentTarget as HTMLElement).style.background='transparent'}>
            <td style="padding:12px 20px;">
              <div style="display:flex;align-items:center;gap:10px;">
                <div class="avatar" style="background:{o.color};width:32px;height:32px;font-size:11px;">{o.initials}</div>
                <span style="font-weight:600;color:var(--ink);">{o.name}</span>
              </div>
            </td>
            <td style="padding:12px 20px;color:var(--ink-soft);">{o.role}</td>
            <td style="padding:12px 20px;">
              <span style="font-weight:600;color:var(--ink);">{o.salary}</span>
              <span style="color:var(--ink-muted);margin-left:6px;">+ {o.equity} equity</span>
            </td>
            <td style="padding:12px 20px;color:var(--ink-soft);">{o.deadline}</td>
            <td style="padding:12px 20px;"><span class="risk-badge" style="background:{sStyle(o.status).bg};color:{sStyle(o.status).color};">{o.status}</span></td>
            <td style="padding:12px 20px;text-align:right;"><button class="btn btn-ghost" style="font-size:11px;padding:5px 10px;">View</button></td>
          </tr>
        {/each}
      </tbody>
    </table>
  </div>
</div>
