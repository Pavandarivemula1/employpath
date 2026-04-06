<script lang="ts">
  import { LineChart, Network, Activity } from 'lucide-svelte';
</script>

<svelte:head><title>Workforce Forecasting — EmployPath</title></svelte:head>

<div style="background:var(--surface);padding:28px 32px 36px;position:relative;overflow:hidden;flex-shrink:0;border-bottom:1px solid var(--border);">
  <div style="position:relative;z-index:1;display:flex;align-items:flex-end;justify-content:space-between;flex-wrap:wrap;gap:12px;">
    <div>
      <span style="color:var(--accent);display:block;margin-bottom:8px;font-size:11px;font-weight:700;text-transform:uppercase;letter-spacing:.12em;">Predictive Modeling</span>
      <h1 style="font-family:'Instrument Serif',serif;font-size:clamp(20px,2.5vw,30px);color:var(--ink);line-height:1.1;letter-spacing:-.02em;">
        Workforce <em style="color:var(--accent);">Forecasting</em>
      </h1>
      <p style="font-size:12px;color:var(--ink-muted);margin-top:4px;">Leverage internal expansion directives mapped backwards into hiring requirement algorithms</p>
    </div>
  </div>
</div>

<div style="padding:20px 32px 48px;overflow-y:auto;flex:1;">
  <div class="mini-card" style="border-radius:var(--r-lg);">
    <div class="mini-card-title"><LineChart size={16}/> 18-Month Resource Predictor</div>
    <div style="display:flex;align-items:flex-end;height:240px;gap:8px;padding-top:20px;border-bottom:1px solid var(--border);margin-bottom:16px;">
      <div style="flex:1;background:var(--surface);border:1px solid var(--border);border-radius:4px 4px 0 0;height:45%;"></div>
      <div style="flex:1;background:var(--surface);border:1px solid var(--border);border-radius:4px 4px 0 0;height:55%;"></div>
      <div style="flex:1;background:var(--surface);border:1px solid var(--border);border-radius:4px 4px 0 0;height:65%;"></div>
      <div style="flex:1;background:var(--surface);border:1px solid var(--border);border-radius:4px 4px 0 0;height:70%;"></div>
      <div style="flex:1;background:var(--accent);border:1px solid var(--border);border-radius:4px 4px 0 0;height:95%;position:relative;">
        <span style="position:absolute;top:-20px;left:50%;transform:translateX(-50%);font-size:10px;font-weight:700;color:var(--accent);">Q3 2026 Target</span>
      </div>
    </div>
    
    <div style="background:var(--surface);padding:16px;border-radius:var(--r-md);border:1px solid var(--border);display:flex;justify-content:space-between;align-items:center;">
      <div>
        <div style="font-size:14px;font-weight:700;color:var(--ink);">Projected Requirements</div>
        <div style="font-size:11.5px;color:var(--ink-soft);margin-top:4px;">Achieving Q3 growth quotas necessitates <strong style="color:var(--ink);">142 Net-New Hires</strong> primarily in Sales & Success nodes.</div>
      </div>
      <button class="btn btn-accent" style="font-size:12px;padding:8px 14px;"><Network size={14}/> Execute Requisition Plan</button>
    </div>
  </div>
</div>
