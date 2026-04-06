<script lang="ts">
  import { Award, Target, ActivitySquare, Users, Download } from 'lucide-svelte';

  const metrics = [
    { label: 'Goal & OKR Density', score: '92%', icon: Target, optimal: true },
    { label: 'H1 Manager Rating', score: '4.7 / 5.0', icon: ActivitySquare, optimal: true },
    { label: '360° Peer Consensus', score: '4.4 / 5.0', icon: Users, optimal: true },
  ];
</script>

<svelte:head><title>My Scorecard — EmployPath</title></svelte:head>

<div style="background:var(--surface);padding:28px 32px 36px;position:relative;overflow:hidden;flex-shrink:0;border-bottom:1px solid var(--border);">
  <div style="position:relative;z-index:1;display:flex;align-items:flex-end;justify-content:space-between;flex-wrap:wrap;gap:12px;">
    <div>
      <span style="color:var(--accent);display:block;margin-bottom:8px;font-size:11px;font-weight:700;text-transform:uppercase;letter-spacing:.12em;">My Analytics</span>
      <h1 style="font-family:'Instrument Serif',serif;font-size:clamp(20px,2.5vw,30px);color:var(--ink);line-height:1.1;letter-spacing:-.02em;">
        Dynamic <em style="color:var(--accent);">Scorecard</em>
      </h1>
      <p style="font-size:12px;color:var(--ink-muted);margin-top:4px;">Cumulative automatic calculation measuring your ultimate net rating</p>
    </div>
    <div style="display:flex;gap:8px;">
      <button class="btn btn-outline" style="font-size:12px;padding:8px 14px;"><Download size={14}/> PDF Report</button>
    </div>
  </div>
</div>

<div style="padding:20px 32px 48px;overflow-y:auto;flex:1;">
  <div class="preview-row" style="gap:24px;align-items:flex-start;">
    
    <div style="flex:1;background:linear-gradient(135deg, rgba(139,92,246,.9), rgba(99,102,241,.9));border-radius:var(--r-lg);padding:40px;color:white;display:flex;flex-direction:column;align-items:center;justify-content:center;text-align:center;box-shadow:var(--shadow-md);">
      <Award size={48} style="margin-bottom:16px;color:#ddd6fe;"/>
      <div style="font-size:12px;text-transform:uppercase;font-weight:700;letter-spacing:.1em;color:#e0e7ff;margin-bottom:8px;">Consolidated Rating</div>
      <div style="font-size:64px;font-family:'Instrument Serif',serif;line-height:1;margin-bottom:8px;">4.6<span style="font-size:32px;color:#ddd6fe;">/5</span></div>
      <div style="font-size:14px;font-weight:600;color:white;background:rgba(255,255,255,.2);padding:4px 12px;border-radius:100px;">Exceeds Expectations</div>
    </div>

    <div style="flex:1.5;display:flex;flex-direction:column;gap:16px;">
      {#each metrics as m}
        <div style="padding:20px 24px;border:1px solid var(--border);border-radius:var(--r-md);background:var(--white);display:flex;align-items:center;justify-content:space-between;">
          <div style="display:flex;align-items:center;gap:16px;">
            <div style="width:40px;height:40px;background:var(--surface);border:1px solid var(--border);border-radius:10px;display:flex;align-items:center;justify-content:center;color:var(--ink-soft);"><m.icon size={20}/></div>
            <div style="font-size:15px;font-weight:600;color:var(--ink);">{m.label}</div>
          </div>
          <div style="font-size:18px;font-weight:700;color:{m.optimal?'#16a34a':'var(--ink)'};">{m.score}</div>
        </div>
      {/each}
      <div style="background:#f8fafc;border:1px dashed var(--border);border-radius:var(--r-md);padding:24px;font-size:12px;color:var(--ink-soft);line-height:1.6;text-align:center;">
        Scorecard algorithms triangulate metrics evenly across OKRs built in Goal Management, quantitative Manager inputs, and averaged 360 arrays.
      </div>
    </div>
    
  </div>
</div>
