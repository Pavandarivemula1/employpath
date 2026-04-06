<script lang="ts">
  import '../../landing.css';
  const referrals = [
    { referee:'James Kim',   candidate:'Daniel Osei',   role:'Staff iOS Engineer',    bonus:'$5,000', status:'Pending',  initials:'JK', rInitials:'DO', color:'#10b981', rColor:'#2563eb' },
    { referee:'Sarah Chen',  candidate:'Yuki Tanaka',   role:'Security Engineer',     bonus:'$4,000', status:'Approved', initials:'SC', rInitials:'YT', color:'#6366f1', rColor:'#ef4444' },
    { referee:'Alex Torres', candidate:'Ben Okafor',    role:'Staff Backend Engineer', bonus:'$5,000', status:'Pending',  initials:'AT', rInitials:'BO', color:'#8b5cf6', rColor:'#10b981' },
  ];
  function sStyle(s:string) { return s==='Approved' ? {bg:'#f0fdf4',color:'#16a34a'} : {bg:'#fffbeb',color:'#d97706'}; }
</script>
<svelte:head><title>Referrals — EmployPath ATS</title></svelte:head>

<div style="background:var(--surface);padding:28px 32px 36px;position:relative;overflow:hidden;flex-shrink:0;border-bottom:1px solid var(--border);">
  <div style="position:absolute;top:-80px;right:-80px;width:300px;height:300px;background:radial-gradient(circle,rgba(37,99,235,.07) 0%,transparent 70%);pointer-events:none;"></div>
  <div style="position:relative;z-index:1;display:flex;align-items:flex-end;justify-content:space-between;flex-wrap:wrap;gap:12px;">
    <div>
      <span class="section-label" style="color:rgba(96,165,250,.9);display:block;margin-bottom:8px;">Referral Management</span>
      <h1 style="font-family:'Instrument Serif',serif;font-size:clamp(20px,2.5vw,30px);color:var(--ink);line-height:1.1;letter-spacing:-.02em;">Employee <em style="color:rgba(96,165,250,1);">Referrals</em></h1>
    </div>
    <div class="stat-grid" style="grid-template-columns:repeat(3,1fr);max-width:360px;">
      {#each [{l:'Total',v:'3'},{l:'Pending',v:'2'},{l:'Bonus Paid',v:'$4k'}] as s}
        <div style="background:var(--surface);border:1px solid var(--border);border-radius:var(--r-sm);padding:10px 12px;">
          <div class="stat-label" style="color:var(--ink-muted);">{s.l}</div>
          <div class="stat-val" style="color:var(--ink);font-size:20px;">{s.v}</div>
        </div>
      {/each}
    </div>
  </div>
</div>
<div style="padding:20px 32px 48px;">
  <div style="display:flex;flex-direction:column;gap:10px;">
    {#each referrals as r}
      <div class="pipeline-card" style="padding:16px 20px;display:flex;align-items:center;gap:16px;border-radius:var(--r);">
        <div style="display:flex;flex-direction:column;align-items:center;gap:4px;">
          <div class="avatar" style="background:{r.color};width:36px;height:36px;font-size:11px;">{r.initials}</div>
          <div style="font-size:9px;color:var(--ink-muted);">Referee</div>
        </div>
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" style="color:var(--border-dark);flex-shrink:0;"><line x1="5" y1="12" x2="19" y2="12"/><polyline points="12 5 19 12 12 19"/></svg>
        <div style="display:flex;flex-direction:column;align-items:center;gap:4px;">
          <div class="avatar" style="background:{r.rColor};width:36px;height:36px;font-size:11px;">{r.rInitials}</div>
          <div style="font-size:9px;color:var(--ink-muted);">Candidate</div>
        </div>
        <div style="flex:1;min-width:0;margin-left:4px;">
          <div style="font-size:13px;font-weight:600;color:var(--ink);">{r.referee} referred {r.candidate}</div>
          <div style="font-size:11.5px;color:var(--ink-muted);margin-top:2px;">{r.role}</div>
        </div>
        <div style="display:flex;flex-direction:column;align-items:flex-end;gap:6px;flex-shrink:0;">
          <span class="risk-badge" style="background:{sStyle(r.status).bg};color:{sStyle(r.status).color};">{r.status}</span>
          <span style="font-size:11px;font-weight:600;color:var(--ink);">Bonus: {r.bonus}</span>
        </div>
      </div>
    {/each}
  </div>
</div>
