<script lang="ts">
  import { LayoutTemplate, MonitorPlay, Users, Zap } from 'lucide-svelte';

  const dashboards = [
    { title: 'C-Suite Executive Overview', blocks: 12, scope: 'Global Organization', icon: Zap },
    { title: 'Recruitment Funnel Output (Q2)', blocks: 6, scope: 'Talent Acquisition Team', icon: Users },
  ];
</script>

<svelte:head><title>HR Dashboards — EmployPath</title></svelte:head>

<div style="background:var(--surface);padding:28px 32px 36px;position:relative;overflow:hidden;flex-shrink:0;border-bottom:1px solid var(--border);">
  <div style="position:relative;z-index:1;display:flex;align-items:flex-end;justify-content:space-between;flex-wrap:wrap;gap:12px;">
    <div>
      <span style="color:var(--accent);display:block;margin-bottom:8px;font-size:11px;font-weight:700;text-transform:uppercase;letter-spacing:.12em;">Presentational Layouts</span>
      <h1 style="font-family:'Instrument Serif',serif;font-size:clamp(20px,2.5vw,30px);color:var(--ink);line-height:1.1;letter-spacing:-.02em;">
        HR Dashboard <em style="color:var(--accent);">Builder</em>
      </h1>
      <p style="font-size:12px;color:var(--ink-muted);margin-top:4px;">Construct presentation-ready HUD overlays combining multiple independent analytics nodes</p>
    </div>
  </div>
</div>

<div style="padding:20px 32px 48px;overflow-y:auto;flex:1;">
  <div style="display:grid;grid-template-columns:repeat(auto-fit, minmax(320px, 1fr));gap:20px;">
    {#each dashboards as d}
      <div style="background:var(--surface);border:1px solid var(--border);border-radius:var(--r-lg);display:flex;flex-direction:column;overflow:hidden;">
        <div style="height:120px;background:#1e293b;position:relative;display:flex;align-items:center;justify-content:center;color:#475569;">
          <LayoutTemplate size={48} strokeWidth={1} />
        </div>
        <div style="padding:20px;background:var(--white);flex:1;display:flex;flex-direction:column;">
          <div style="display:flex;align-items:center;gap:10px;margin-bottom:8px;">
            <div style="color:var(--accent);"><d.icon size={18}/></div>
            <div style="font-size:15px;font-weight:700;color:var(--ink);">{d.title}</div>
          </div>
          <div style="font-size:12px;color:var(--ink-soft);font-weight:600;">{d.scope} • {d.blocks} Connected Widgets</div>
          <button class="btn btn-outline" style="width:100%;margin-top:20px;justify-content:center;font-size:12px;"><MonitorPlay size={14}/> Launch Fullscreen Presenter</button>
        </div>
      </div>
    {/each}
  </div>
</div>
