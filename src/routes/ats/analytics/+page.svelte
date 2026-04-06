<script lang="ts">
  import '../../landing.css';
  const funnel = [
    { label:'Applications', count:'1,248', pct:100, color:'#e4e7ed' },
    { label:'Screened',     count:'624',   pct:50,  color:'#60a5fa' },
    { label:'Interviewed',  count:'187',   pct:15,  color:'#818cf8' },
    { label:'Offer Sent',   count:'24',    pct:2,   color:'#a855f7' },
    { label:'Hired',        count:'9',     pct:1,   color:'#10b981' },
  ];
  const sources = [
    { label:'LinkedIn',    pct:42, color:'#0ea5e9' },
    { label:'Referral',    pct:28, color:'#10b981' },
    { label:'Job Boards',  pct:18, color:'#8b5cf6' },
    { label:'Direct',      pct:12, color:'#f59e0b' },
  ];
  const kpis = [
    { label:'Time to Hire',    value:'18d',    delta:'-3d vs Q1', up:true  },
    { label:'Offer Accept Rate',value:'83%',   delta:'+5% YoY',   up:true  },
    { label:'Cost per Hire',   value:'$4.8k',  delta:'-$320',     up:true  },
    { label:'Active Roles',    value:'24',     delta:'4 new',     up:true  },
  ];
</script>
<svelte:head><title>Hiring Analytics — EmployPath ATS</title></svelte:head>

<div style="background:var(--surface);padding:28px 32px 36px;position:relative;overflow:hidden;flex-shrink:0;border-bottom:1px solid var(--border);">
  <div style="position:absolute;top:-80px;right:-80px;width:300px;height:300px;background:radial-gradient(circle,rgba(37,99,235,.07) 0%,transparent 70%);pointer-events:none;"></div>
  <div style="position:relative;z-index:1;margin-bottom:24px;">
    <span class="section-label" style="color:rgba(96,165,250,.9);display:block;margin-bottom:8px;">Hiring Analytics</span>
    <h1 style="font-family:'Instrument Serif',serif;font-size:clamp(20px,2.5vw,30px);color:var(--ink);line-height:1.1;letter-spacing:-.02em;">Recruitment <em style="color:rgba(96,165,250,1);">Insights</em></h1>
  </div>
  <div class="stat-grid" style="grid-template-columns:repeat(4,1fr);">
    {#each kpis as k}
      <div style="background:var(--surface);border:1px solid var(--border);border-radius:var(--r-sm);padding:14px;">
        <div class="stat-label" style="color:var(--ink-muted);">{k.label}</div>
        <div class="stat-val" style="color:var(--ink);font-size:24px;">{k.value}</div>
        <div class="stat-delta up"><svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3"><polyline points="18 15 12 9 6 15"/></svg>{k.delta}</div>
      </div>
    {/each}
  </div>
</div>
<div style="padding:20px 32px 48px;">
  <div class="preview-row" style="gap:20px;align-items:flex-start;">
    <div class="mini-card" style="border-radius:var(--r-lg);flex:1;">
      <div class="mini-card-title">Hiring Funnel · Q2 2026</div>
      {#each funnel as f}
        <div class="funnel-bar">
          <div class="funnel-bar-label"><span>{f.label}</span><span>{f.count}</span></div>
          <div class="funnel-track"><div class="funnel-fill" style="width:{f.pct}%;background:{f.color};"></div></div>
        </div>
      {/each}
    </div>
    <div class="mini-card" style="border-radius:var(--r-lg);flex:1;">
      <div class="mini-card-title">Candidate Sources</div>
      {#each sources as s}
        <div class="funnel-bar">
          <div class="funnel-bar-label"><span>{s.label}</span><span>{s.pct}%</span></div>
          <div class="funnel-track"><div class="funnel-fill" style="width:{s.pct}%;background:{s.color};"></div></div>
        </div>
      {/each}
    </div>
  </div>
</div>
