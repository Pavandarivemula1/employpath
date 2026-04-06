<script lang="ts">
  import '../landing.css';
  const kpis = [
    { label:'New Hires',        value:'14',   delta:'+2 this month', up:true  },
    { label:'Avg. Completion',  value:'87%',  delta:'+4% vs Q1',    up:true  },
    { label:'Pending Approvals',value:'3',    delta:'Action needed', up:null  },
    { label:'Days to Onboard',  value:'5.2d', delta:'-0.8d vs avg', up:true  },
  ];
  const steps = [
    'Registration','Employee Info','Documents','Verification',
    'Contracts','Workflow','Equipment','Training',
    'Policy','Welcome','Access','HR Approval',
  ];
  const hires = [
    { name:'Ananya Rao',    role:'Data Engineer',           pct:92, initials:'AR', color:'#6366f1' },
    { name:'Ben Torres',    role:'Product Designer',        pct:75, initials:'BT', color:'#ec4899' },
    { name:'Carlos Lima',   role:'Backend Engineer',        pct:58, initials:'CL', color:'#0ea5e9' },
    { name:'Diana Patel',   role:'Marketing Specialist',    pct:100,initials:'DP', color:'#10b981' },
  ];
</script>
<svelte:head><title>Onboarding — EmployPath</title></svelte:head>

<div style="background:var(--surface);padding:28px 32px 36px;position:relative;overflow:hidden;flex-shrink:0;border-bottom:1px solid var(--border);">
  <div style="position:absolute;top:-80px;right:-80px;width:320px;height:320px;background:radial-gradient(circle,rgba(37,99,235,.07) 0%,transparent 70%);pointer-events:none;"></div>
  <div style="position:relative;z-index:1;display:flex;align-items:flex-end;justify-content:space-between;flex-wrap:wrap;gap:12px;margin-bottom:24px;">
    <div>
      <span class="section-label" style="color:rgba(96,165,250,.9);display:block;margin-bottom:8px;">Employee Onboarding</span>
      <h1 style="font-family:'Instrument Serif',serif;font-size:clamp(20px,2.5vw,30px);color:var(--ink);line-height:1.1;letter-spacing:-.02em;">
        Onboarding <em style="color:rgba(96,165,250,1);">Suite</em>
      </h1>
      <p style="font-size:12px;color:var(--ink-muted);margin-top:4px;">14-step automated employee onboarding workflow</p>
    </div>
  </div>
  <div class="stat-grid" style="grid-template-columns:repeat(4,1fr);">
    {#each kpis as k}
      <div style="background:var(--surface);border:1px solid var(--border);border-radius:var(--r-sm);padding:14px;">
        <div class="stat-label" style="color:var(--ink-muted);">{k.label}</div>
        <div class="stat-val" style="color:var(--ink);font-size:22px;">{k.value}</div>
        <div class="stat-delta {k.up===true?'up':''}" style="{k.up===null?'color:var(--ink-muted);':''}">
          {#if k.up===true}<svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3"><polyline points="18 15 12 9 6 15"/></svg>{/if}
          {k.delta}
        </div>
      </div>
    {/each}
  </div>
</div>

<div style="padding:20px 32px 48px;">
  <!-- Pipeline stages for 12 steps -->
  <div class="mini-card" style="border-radius:var(--r-lg);padding:20px 24px;margin-bottom:20px;">
    <div class="mini-card-title">Onboarding Workflow Steps</div>
    <div class="pipeline-stages" style="margin-top:20px;flex-wrap:wrap;gap:12px 0;">
      {#each steps as step, i}
        <div class="pipeline-stage {i<4?'active':''}">
          <div class="pipeline-stage-dot">
            {#if i<4}<svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><polyline points="20 6 9 17 4 12"/></svg>{:else}{i+1}{/if}
          </div>
          <div class="pipeline-stage-name">{step}</div>
        </div>
      {/each}
    </div>
  </div>

  <!-- New hires progress -->
  <div class="mini-card" style="border-radius:var(--r-lg);padding:20px 24px;">
    <div class="mini-card-title">New Hire Progress</div>
    {#each hires as h}
      <div style="display:flex;align-items:center;gap:12px;padding:10px 0;border-bottom:1px solid var(--border);">
        <div class="avatar" style="background:{h.color};width:32px;height:32px;font-size:11px;">{h.initials}</div>
        <div style="flex:1;min-width:0;">
          <div style="font-size:13px;font-weight:600;color:var(--ink);">{h.name}</div>
          <div style="font-size:11px;color:var(--ink-muted);">{h.role}</div>
        </div>
        <div style="display:flex;align-items:center;gap:8px;flex-shrink:0;">
          <div class="funnel-track" style="width:100px;"><div class="funnel-fill" style="width:{h.pct}%;background:{h.pct===100?'#10b981':h.pct>70?'var(--accent)':'#f59e0b'};"></div></div>
          <span style="font-size:12px;font-weight:600;color:var(--ink);min-width:32px;">{h.pct}%</span>
        </div>
      </div>
    {/each}
  </div>
</div>
