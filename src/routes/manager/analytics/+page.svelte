<script lang="ts">
  import { BarChart3, TrendingUp, AlertTriangle } from 'lucide-svelte';

  const members = [
    { name: 'Priya Nair', score: 94, trend: '+4%', risk: false },
    { name: 'James Wu', score: 81, trend: '+1%', risk: false },
    { name: 'Tom Reyes', score: 58, trend: '-12%', risk: true },
    { name: 'Sarah Chen', score: 88, trend: '+2%', risk: false },
  ];

  const productivity = [
    { week: 'Wk 1', pct: 82 },
    { week: 'Wk 2', pct: 76 },
    { week: 'Wk 3', pct: 91 },
    { week: 'Wk 4', pct: 88 },
  ];
</script>

<svelte:head><title>Team Analytics — Manager</title></svelte:head>

<div style="background:var(--surface);padding:28px 32px 36px;position:relative;overflow:hidden;flex-shrink:0;border-bottom:1px solid var(--border);">
  <div style="position:relative;z-index:1;">
    <span style="color:var(--accent);display:block;margin-bottom:8px;font-size:11px;font-weight:700;text-transform:uppercase;letter-spacing:.12em;">Team Intelligence</span>
    <h1 style="font-family:'Instrument Serif',serif;font-size:clamp(20px,2.5vw,30px);color:var(--ink);line-height:1.1;letter-spacing:-.02em;">
      Team <em style="color:var(--accent);">Analytics</em>
    </h1>
    <p style="font-size:12px;color:var(--ink-muted);margin-top:4px;">Individual performance scores, weekly productivity trends, and early risk detection</p>
  </div>
</div>

<div style="padding:20px 32px 48px;overflow-y:auto;flex:1;">
  <div style="display:grid;grid-template-columns:1fr 1fr;gap:20px;">

    <div class="mini-card" style="border-radius:var(--r-lg);">
      <div class="mini-card-title"><BarChart3 size={16}/> Individual Performance Scores</div>
      <div style="display:flex;flex-direction:column;gap:14px;padding-top:8px;">
        {#each members as m}
          <div>
            <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:6px;">
              <div>
                <span style="font-size:13px;font-weight:700;color:var(--ink);">{m.name}</span>
                {#if m.risk}
                  <span style="margin-left:8px;font-size:10px;font-weight:700;color:#ef4444;background:#fef2f2;padding:2px 6px;border-radius:4px;"><AlertTriangle size={10} style="display:inline;vertical-align:middle;"/> At Risk</span>
                {/if}
              </div>
              <div style="display:flex;align-items:center;gap:8px;">
                <span style="font-size:11px;font-weight:700;color:{m.trend.startsWith('-')?'#ef4444':'#16a34a'};">{m.trend}</span>
                <span style="font-size:14px;font-weight:700;color:var(--ink);">{m.score}</span>
              </div>
            </div>
            <div style="height:6px;background:var(--surface);border-radius:4px;overflow:hidden;">
              <div style="height:100%;width:{m.score}%;background:{m.risk?'#ef4444':'var(--accent)'};border-radius:4px;"></div>
            </div>
          </div>
        {/each}
      </div>
    </div>

    <div class="mini-card" style="border-radius:var(--r-lg);">
      <div class="mini-card-title"><TrendingUp size={16}/> Weekly Team Productivity</div>
      <div style="display:flex;align-items:flex-end;gap:12px;height:140px;padding-top:24px;">
        {#each productivity as p}
          <div style="flex:1;display:flex;flex-direction:column;align-items:center;gap:6px;height:100%;justify-content:flex-end;">
            <div style="font-size:11px;font-weight:700;color:var(--ink);">{p.pct}%</div>
            <div style="width:100%;background:var(--accent);border-radius:4px 4px 0 0;height:{p.pct}%;opacity:.85;"></div>
            <div style="font-size:10px;font-weight:600;color:var(--ink-muted);">{p.week}</div>
          </div>
        {/each}
      </div>
    </div>

  </div>
</div>
