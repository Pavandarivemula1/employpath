<script lang="ts">
  import { ShieldAlert, Users, TrendingUp, Filter, Sparkles } from 'lucide-svelte';

  const overview = [
    { label: 'Total Global Headcount', value: '1,248', diff: '+12.4% Net Growth (YoY)', icon: Users },
    { label: 'Firmwide Attrition Rate', value: '8.2%', diff: 'Down -2.1% (Trailing 12Mo)', icon: TrendingUp },
    { label: 'Avg Time-to-Hire (Engineering)', value: '42 Days', diff: 'Critical SLA Risk', icon: Filter, alert: true },
  ];
</script>

<svelte:head><title>Analytics Dashboard — EmployPath</title></svelte:head>

<div style="background:var(--surface);padding:28px 32px 36px;position:relative;overflow:hidden;flex-shrink:0;border-bottom:1px solid var(--border);">
  <div style="position:absolute;top:-80px;right:-80px;width:300px;height:300px;background:radial-gradient(circle,rgba(217, 70, 239,.07) 0%,transparent 70%);pointer-events:none;"></div>
  <div style="position:relative;z-index:1;display:flex;align-items:flex-end;justify-content:space-between;flex-wrap:wrap;gap:12px;">
    <div>
      <span style="color:var(--accent);display:block;margin-bottom:8px;font-size:11px;font-weight:700;text-transform:uppercase;letter-spacing:.12em;">Entity Intelligence</span>
      <h1 style="font-family:'Instrument Serif',serif;font-size:clamp(20px,2.5vw,30px);color:var(--ink);line-height:1.1;letter-spacing:-.02em;">
        Analytics <em style="color:var(--accent);">Dashboard</em>
      </h1>
      <p style="font-size:12px;color:var(--ink-muted);margin-top:4px;">High-level real-time data abstraction tracking the physiological health of the organization</p>
    </div>
    <div style="display:flex;gap:8px;">
      <button class="btn btn-accent" style="font-size:12px;padding:8px 14px;background:#c026d3;border:none;"><Sparkles size={14}/> Synthesize with AI</button>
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
        <div style="display:flex;align-items:center;gap:4px;font-size:11px;color:{o.alert?'#ef4444':'#16a34a'};font-weight:600;">
          {o.diff}
        </div>
      </div>
    {/each}
  </div>

  <div class="preview-row" style="gap:20px;align-items:flex-start;">
    
    <div class="mini-card" style="border-radius:var(--r-lg);flex:1;">
      <div class="mini-card-title">YoY Workforce Expansion</div>
      <div style="display:flex;align-items:flex-end;height:120px;gap:8px;padding-top:20px;border-bottom:1px solid var(--border);margin-bottom:12px;">
        <div style="flex:1;background:var(--surface);border-radius:4px 4px 0 0;height:45%;"></div>
        <div style="flex:1;background:var(--surface);border-radius:4px 4px 0 0;height:55%;"></div>
        <div style="flex:1;background:var(--surface);border-radius:4px 4px 0 0;height:65%;"></div>
        <div style="flex:1;background:var(--surface);border-radius:4px 4px 0 0;height:70%;"></div>
        <div style="flex:1;background:var(--accent);border-radius:4px 4px 0 0;height:95%;"></div>
      </div>
      <div style="display:flex;justify-content:space-between;font-size:10.5px;font-weight:700;color:var(--ink-muted);">
        <span>Q1 '25</span><span>Q1 '26</span>
      </div>
    </div>

    <div class="mini-card" style="border-radius:var(--r-lg);flex:1;background:#fdf4ff;border-color:#f5d0fe;">
      <div class="mini-card-title" style="color:#a21caf;border-bottom:1px solid #f5d0fe;"><Sparkles size={16}/> AI Predictive Insight</div>
      <div style="display:flex;flex-direction:column;gap:12px;padding-top:16px;">
        <div style="font-size:12.5px;color:#86198f;font-weight:600;line-height:1.5;">
          Our models indicate a highly probable <strong style="color:#701a75;">15% spike in Engineering attrition</strong> going into Q3 if average base salary bands are not adjusted to match local market inflation thresholds.
        </div>
        <button class="btn btn-outline" style="border-color:#e879f9;color:#a21caf;font-size:12px;background:white;margin-top:8px;">View Suggested Salary Mitigations</button>
      </div>
    </div>

  </div>
</div>
