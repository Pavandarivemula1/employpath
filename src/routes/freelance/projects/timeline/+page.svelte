<script lang="ts">
  const phases = [
    { label: 'Discovery & Planning',  start: 'Apr 1',  end: 'Apr 3',  pct: 100, color: '#10b981' },
    { label: 'Architecture Setup',    start: 'Apr 3',  end: 'Apr 5',  pct: 100, color: '#10b981' },
    { label: 'Frontend Development',  start: 'Apr 5',  end: 'Apr 10', pct: 100, color: '#10b981' },
    { label: 'Backend API',           start: 'Apr 10', end: 'Apr 14', pct: 70,  color: '#7c3aed' },
    { label: 'Integration & QA',      start: 'Apr 14', end: 'Apr 16', pct: 0,   color: '#e4e7ed' },
    { label: 'Deployment',            start: 'Apr 16', end: 'Apr 18', pct: 0,   color: '#e4e7ed' },
  ];
</script>
<svelte:head><title>Project Timeline — Freelance Marketplace</title></svelte:head>
<div style="background:var(--surface);padding:28px 32px 36px;flex-shrink:0;border-bottom:1px solid var(--border);">
  <span style="color:#7c3aed;display:block;margin-bottom:8px;font-size:11px;font-weight:700;text-transform:uppercase;letter-spacing:.12em;">Project Management</span>
  <h1 style="font-family:'Instrument Serif',serif;font-size:clamp(20px,2.5vw,30px);color:var(--ink);letter-spacing:-.02em;">Project <em style="color:#7c3aed;">Timeline</em></h1>
  <p style="font-size:12px;color:var(--ink-muted);margin-top:4px;">Gantt-style timeline for E-Commerce Platform Revamp · Apr 1 – Apr 18, 2026</p>
</div>
<div style="padding:20px 32px 48px;overflow-y:auto;flex:1;">
  <div class="mini-card" style="border-radius:var(--r-lg);">
    <div style="display:flex;flex-direction:column;gap:16px;">
      {#each phases as p, i}
        <div>
          <div style="display:flex;justify-content:space-between;font-size:12px;margin-bottom:6px;">
            <span style="font-weight:700;color:var(--ink);">{p.label}</span>
            <span style="color:var(--ink-muted);">{p.start} → {p.end}</span>
          </div>
          <div style="height:22px;background:var(--surface);border-radius:5px;overflow:hidden;border:1px solid var(--border);position:relative;">
            <div style="height:100%;width:{p.pct}%;background:{p.color};border-radius:5px;display:flex;align-items:center;justify-content:flex-end;padding-right:8px;transition:width .6s;">
              {#if p.pct > 15}<span style="font-size:9px;font-weight:700;color:white;">{p.pct}%</span>{/if}
            </div>
          </div>
        </div>
      {/each}
    </div>
    <div style="margin-top:20px;padding-top:16px;border-top:1px solid var(--border);display:flex;gap:20px;font-size:11px;">
      <span style="display:flex;align-items:center;gap:6px;"><span style="width:10px;height:10px;background:#10b981;border-radius:2px;display:inline-block;"></span>Completed</span>
      <span style="display:flex;align-items:center;gap:6px;"><span style="width:10px;height:10px;background:#7c3aed;border-radius:2px;display:inline-block;"></span>In Progress</span>
      <span style="display:flex;align-items:center;gap:6px;"><span style="width:10px;height:10px;background:#e4e7ed;border-radius:2px;border:1px solid var(--border);display:inline-block;"></span>Upcoming</span>
    </div>
  </div>
</div>
