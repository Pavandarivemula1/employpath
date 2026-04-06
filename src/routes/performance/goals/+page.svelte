<script lang="ts">
  import { Plus, Target, Focus, CheckCircle2 } from 'lucide-svelte';

  const goals = [
    { title: 'Launch EmployPath Native App', type: 'Objective (OKR)', progress: 75, deadline: 'Sep 30, 2026', owner: 'Alex Torres' },
    { title: 'Achieve 99.99% Uptime', type: 'KPI Metrics', progress: 100, deadline: 'Ongoing', owner: 'David Kim' },
    { title: 'Refactor Design System Components', type: 'Objective', progress: 30, deadline: 'Jul 15, 2026', owner: 'Priya Sharma' },
  ];
</script>

<svelte:head><title>Goal Management — EmployPath</title></svelte:head>

<div style="background:var(--surface);padding:28px 32px 36px;position:relative;overflow:hidden;flex-shrink:0;border-bottom:1px solid var(--border);">
  <div style="position:relative;z-index:1;display:flex;align-items:flex-end;justify-content:space-between;flex-wrap:wrap;gap:12px;">
    <div>
      <span style="color:var(--accent);display:block;margin-bottom:8px;font-size:11px;font-weight:700;text-transform:uppercase;letter-spacing:.12em;">Strategic Tracking</span>
      <h1 style="font-family:'Instrument Serif',serif;font-size:clamp(20px,2.5vw,30px);color:var(--ink);line-height:1.1;letter-spacing:-.02em;">
        Goal <em style="color:var(--accent);">Management</em>
      </h1>
      <p style="font-size:12px;color:var(--ink-muted);margin-top:4px;">Define cascading OKRs, granular KPIs, and measure real-time completion progress</p>
    </div>
    <div style="display:flex;gap:8px;">
      <button class="btn btn-accent" style="font-size:12px;padding:8px 14px;"><Plus size={14}/> Define Objective</button>
    </div>
  </div>
</div>

<div style="padding:20px 32px 48px;overflow-y:auto;flex:1;">
  <div class="mini-card" style="border-radius:var(--r-lg);">
    <div class="mini-card-title">Active Global Priorities</div>
    <div style="display:flex;flex-direction:column;gap:16px;">
      {#each goals as g}
        <div style="padding:20px;border:1px solid var(--border);border-radius:var(--r-md);background:var(--white);">
          <div style="display:flex;justify-content:space-between;align-items:flex-start;margin-bottom:16px;">
            <div style="display:flex;align-items:center;gap:12px;">
              <div style="width:40px;height:40px;background:var(--surface);border:1px solid var(--border);border-radius:8px;display:flex;align-items:center;justify-content:center;color:var(--ink-soft);"><Target size={20}/></div>
              <div>
                <div style="font-size:14.5px;font-weight:600;color:var(--ink);">{g.title}</div>
                <div style="font-size:11px;font-weight:600;color:var(--accent);text-transform:uppercase;margin-top:4px;">{g.type}</div>
              </div>
            </div>
            <div style="text-align:right;">
              <div style="font-size:11px;color:var(--ink-muted);">Owner</div>
              <div style="font-size:12px;font-weight:600;color:var(--ink);margin-top:2px;">{g.owner}</div>
            </div>
          </div>
          
          <div style="display:flex;align-items:center;gap:16px;">
            <div style="flex:1;">
              <div style="display:flex;justify-content:space-between;font-size:12px;margin-bottom:6px;font-weight:600;">
                <span style="color:var(--ink-soft);">Completion Trajectory</span>
                <span style="color:{g.progress===100?'#16a34a':'var(--ink)'};">{g.progress}%</span>
              </div>
              <div style="height:6px;background:var(--surface);border-radius:10px;border:1px solid var(--border);overflow:hidden;">
                <div style="height:100%;background:{g.progress===100?'#22c55e':'var(--accent)'};width:{g.progress}%;"></div>
              </div>
            </div>
            <div style="font-size:12px;font-weight:600;color:var(--ink);background:var(--surface);padding:6px 12px;border-radius:var(--r-sm);border:1px solid var(--border);">
              Due: <span style="color:var(--ink-soft);">{g.deadline}</span>
            </div>
          </div>
        </div>
      {/each}
    </div>
  </div>
</div>
