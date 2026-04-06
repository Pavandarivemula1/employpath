<script lang="ts">
  import { GaugeCircle, ArrowUpRight, ArrowDownRight, Target } from 'lucide-svelte';

  const metrics = [
    { target: 'Global Code Commits (R&D)', current: '4,281 PRs/Mo', delta: '+12%', icon: ArrowUpRight, color: '#16a34a' },
    { target: 'Customer Support SLA Adherence', current: '98.2%', delta: '-0.4%', icon: ArrowDownRight, color: '#ef4444' },
    { target: 'Sales Quota Execution Velocity', current: '112% to Target', delta: '+8%', icon: ArrowUpRight, color: '#16a34a' },
  ];
</script>

<svelte:head><title>Productivity Suite — EmployPath</title></svelte:head>

<div style="background:var(--surface);padding:28px 32px 36px;position:relative;overflow:hidden;flex-shrink:0;border-bottom:1px solid var(--border);">
  <div style="position:relative;z-index:1;display:flex;align-items:flex-end;justify-content:space-between;flex-wrap:wrap;gap:12px;">
    <div>
      <span style="color:var(--accent);display:block;margin-bottom:8px;font-size:11px;font-weight:700;text-transform:uppercase;letter-spacing:.12em;">Output Matrices</span>
      <h1 style="font-family:'Instrument Serif',serif;font-size:clamp(20px,2.5vw,30px);color:var(--ink);line-height:1.1;letter-spacing:-.02em;">
        Productivity <em style="color:var(--accent);">Suite</em>
      </h1>
      <p style="font-size:12px;color:var(--ink-muted);margin-top:4px;">Cross-reference global task completion velocities mapped against internal group OKRs</p>
    </div>
  </div>
</div>

<div style="padding:20px 32px 48px;overflow-y:auto;flex:1;">
  <div class="mini-card" style="border-radius:var(--r-lg);">
    <div class="mini-card-title"><Target size={16}/> Group Execution Output</div>
    
    <div style="display:grid;grid-template-columns:repeat(auto-fit, minmax(280px, 1fr));gap:16px;">
      {#each metrics as m}
        <div style="padding:20px;border:1px solid var(--border);border-radius:var(--r-md);background:var(--white);">
          <div style="font-size:11px;font-weight:600;color:var(--ink-soft);text-transform:uppercase;margin-bottom:8px;">{m.target}</div>
          <div style="display:flex;align-items:flex-end;justify-content:space-between;">
            <div style="font-size:24px;font-weight:700;color:var(--ink);font-family:'Instrument Serif',serif;">{m.current}</div>
            <div style="display:flex;align-items:center;gap:4px;font-size:12px;font-weight:700;color:{m.color};background:{m.color==='#ef4444'?'#fef2f2':'#dcfce7'};padding:4px 8px;border-radius:100px;">
              <m.icon size={14}/> {m.delta}
            </div>
          </div>
        </div>
      {/each}
    </div>

  </div>
</div>
