<script lang="ts">
  import { TrendingUp, Target, ActivitySquare, CheckCircle2, AlertCircle } from 'lucide-svelte';

  const overview = [
    { label: 'Avg Org Score (H1)', value: '4.2/5', diff: '+0.3 vs H2 2025', icon: TrendingUp },
    { label: 'Goals on Track', value: '78%', diff: '12% Overdue', icon: Target, alert: true },
    { label: 'Completed Reviews', value: '840', diff: 'Of 1,248 Expected', icon: ActivitySquare },
  ];

  const topPerformers = [
    { name: 'Alex Torres', dept: 'Engineering', score: '4.9/5', tag: 'Exceptional' },
    { name: 'David Kim', dept: 'Infrastructure', score: '4.8/5', tag: 'Exceptional' },
    { name: 'Priya Sharma', dept: 'Design', score: '4.7/5', tag: 'Exceeds Expectations' },
  ];
</script>

<svelte:head><title>Performance Dashboard — EmployPath</title></svelte:head>

<div style="background:var(--surface);padding:28px 32px 36px;position:relative;overflow:hidden;flex-shrink:0;border-bottom:1px solid var(--border);">
  <div style="position:absolute;top:-80px;right:-80px;width:300px;height:300px;background:radial-gradient(circle,rgba(139, 92, 246,.07) 0%,transparent 70%);pointer-events:none;"></div>
  <div style="position:relative;z-index:1;display:flex;align-items:flex-end;justify-content:space-between;flex-wrap:wrap;gap:12px;">
    <div>
      <span style="color:var(--accent);display:block;margin-bottom:8px;font-size:11px;font-weight:700;text-transform:uppercase;letter-spacing:.12em;">Analytics & Tracking</span>
      <h1 style="font-family:'Instrument Serif',serif;font-size:clamp(20px,2.5vw,30px);color:var(--ink);line-height:1.1;letter-spacing:-.02em;">
        Performance <em style="color:var(--accent);">Dashboard</em>
      </h1>
      <p style="font-size:12px;color:var(--ink-muted);margin-top:4px;">Global overview of evaluation statuses, organizational scoring averages, and OKR completion</p>
    </div>
  </div>
</div>

<div style="padding:20px 32px 48px;overflow-y:auto;flex:1;">
  <div style="display:grid;grid-template-columns:repeat(auto-fit, minmax(240px, 1fr));gap:16px;margin-bottom:24px;">
    {#each overview as o}
      <div style="background:var(--surface);border:1px solid var(--border);border-radius:var(--r-md);padding:18px;">
        <div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:12px;">
          <span style="font-size:11.5px;font-weight:600;color:var(--ink-soft);">{o.label}</span>
          <span style="width:28px;height:28px;border-radius:8px;background:{o.alert?'#fef2f2':'var(--white)'};border:1px solid {o.alert?'#fecaca':'var(--border)'};display:flex;align-items:center;justify-content:center;color:{o.alert?'#ef4444':'var(--ink-muted)'};">
            <o.icon size={14} />
          </span>
        </div>
        <div style="font-size:24px;font-weight:600;color:var(--ink);letter-spacing:-.02em;margin-bottom:6px;">{o.value}</div>
        <div style="display:flex;align-items:center;gap:4px;font-size:11px;color:{o.alert?'#ef4444':'var(--ink-muted)'};font-weight:500;">
          {o.diff}
        </div>
      </div>
    {/each}
  </div>

  <div class="preview-row" style="gap:20px;align-items:flex-start;">
    
    <div class="mini-card" style="border-radius:var(--r-lg);flex:1;">
      <div class="mini-card-title">Score Distribution (Q1)</div>
      <div style="display:flex;align-items:flex-end;height:120px;gap:8px;padding-top:20px;border-bottom:1px solid var(--border);margin-bottom:12px;">
        <div style="flex:1;background:var(--surface);border-radius:4px 4px 0 0;height:15%;"></div>
        <div style="flex:1;background:var(--surface);border-radius:4px 4px 0 0;height:30%;"></div>
        <div style="flex:1;background:var(--accent);border-radius:4px 4px 0 0;height:65%;"></div>
        <div style="flex:1;background:var(--surface);border-radius:4px 4px 0 0;height:45%;"></div>
        <div style="flex:1;background:var(--surface);border-radius:4px 4px 0 0;height:20%;"></div>
      </div>
      <div style="display:flex;justify-content:space-between;font-size:10.5px;font-weight:700;color:var(--ink-muted);">
        <span>1 (Low)</span><span>3 (Meets)</span><span>5 (Exceptional)</span>
      </div>
    </div>

    <div class="mini-card" style="border-radius:var(--r-lg);flex:1.5;">
      <div class="mini-card-title">Hall of Fame: Top Performers</div>
      <div style="display:flex;flex-direction:column;gap:12px;">
        {#each topPerformers as t}
          <div style="padding:16px;border:1px solid var(--border);border-radius:var(--r-md);background:var(--white);display:flex;align-items:center;justify-content:space-between;">
            <div style="display:flex;align-items:center;gap:12px;">
              <div style="width:36px;height:36px;border-radius:10px;background:var(--surface);display:flex;align-items:center;justify-content:center;color:var(--ink-soft);font-weight:700;">{t.name.split(' ').map(n=>n[0]).join('')}</div>
              <div>
                <div style="font-size:13.5px;font-weight:600;color:var(--ink);">{t.name} <span style="font-weight:400;color:var(--ink-muted);font-size:11px;margin-left:4px;">({t.dept})</span></div>
                <div style="font-size:11px;color:var(--accent);font-weight:600;margin-top:2px;">{t.tag}</div>
              </div>
            </div>
            <div style="font-size:14px;font-weight:700;color:var(--ink);background:var(--surface);padding:4px 10px;border-radius:100px;border:1px solid var(--border);">
              {t.score}
            </div>
          </div>
        {/each}
      </div>
    </div>

  </div>
</div>
