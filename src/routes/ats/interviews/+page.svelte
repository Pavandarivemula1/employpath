<script lang="ts">
  import '../../landing.css';
  const interviews = [
    { id:1, candidate:'Alex Torres',   role:'Sr. Frontend Engineer', date:'Apr 5, 2026', time:'10:00 AM',  panel:'Sarah Chen, Mike R.', type:'Technical Panel', initials:'AT', color:'#6366f1', status:'Confirmed' },
    { id:2, candidate:'Priya Sharma',  role:'Product Designer',      date:'Apr 6, 2026', time:'2:00 PM',   panel:'Jake D.',             type:'Design Review',  initials:'PS', color:'#ec4899', status:'Confirmed' },
    { id:3, candidate:'Yuki Tanaka',   role:'Security Engineer',     date:'Apr 7, 2026', time:'11:30 AM',  panel:'Compliance Team',     type:'Behavioral',     initials:'YT', color:'#ef4444', status:'Pending'   },
    { id:4, candidate:'Marcus Johnson',role:'Data Scientist',         date:'Apr 8, 2026', time:'3:30 PM',   panel:'Data Team',           type:'Case Study',     initials:'MJ', color:'#f59e0b', status:'Confirmed' },
  ];
  function sStyle(s:string) { return s==='Confirmed' ? {bg:'#f0fdf4',color:'#16a34a'} : {bg:'#fffbeb',color:'#d97706'}; }
</script>
<svelte:head><title>Interviews — EmployPath ATS</title></svelte:head>

<div style="background:var(--surface);padding:28px 32px 36px;position:relative;overflow:hidden;flex-shrink:0;border-bottom:1px solid var(--border);">
  <div style="position:absolute;top:-80px;right:-80px;width:300px;height:300px;background:radial-gradient(circle,rgba(37,99,235,.07) 0%,transparent 70%);pointer-events:none;"></div>
  <div style="position:relative;z-index:1;">
    <span class="section-label" style="color:rgba(96,165,250,.9);display:block;margin-bottom:8px;">Interview Management</span>
    <h1 style="font-family:'Instrument Serif',serif;font-size:clamp(20px,2.5vw,30px);color:var(--ink);line-height:1.1;letter-spacing:-.02em;">Scheduled <em style="color:rgba(96,165,250,1);">Interviews</em></h1>
    <p style="font-size:12px;color:var(--ink-muted);margin-top:4px;">{interviews.length} interviews this week</p>
  </div>
</div>
<div style="padding:20px 32px 48px;">
  <div style="display:flex;flex-direction:column;gap:10px;">
    {#each interviews as iv}
      <div class="pipeline-card" style="padding:16px 20px;display:flex;align-items:center;gap:16px;border-radius:var(--r);">
        <div class="avatar" style="background:{iv.color};width:40px;height:40px;flex-shrink:0;">{iv.initials}</div>
        <div style="flex:1;min-width:0;">
          <div style="font-size:14px;font-weight:600;color:var(--ink);">{iv.candidate}</div>
          <div style="font-size:11.5px;color:var(--ink-muted);margin-top:2px;">{iv.role} · {iv.type}</div>
          <div style="font-size:11px;color:var(--ink-soft);margin-top:4px;display:flex;gap:12px;">
            <span style="display:flex;align-items:center;gap:4px;">
              <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="4" width="18" height="18" rx="2"/><line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/></svg>
              {iv.date} at {iv.time}
            </span>
            <span>Panel: {iv.panel}</span>
          </div>
        </div>
        <span class="risk-badge" style="background:{sStyle(iv.status).bg};color:{sStyle(iv.status).color};flex-shrink:0;">{iv.status}</span>
      </div>
    {/each}
  </div>
</div>
