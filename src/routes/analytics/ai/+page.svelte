<script lang="ts">
  import { BrainCircuit, Sparkles, Activity, Search } from 'lucide-svelte';
</script>

<svelte:head><title>AI Intelligence — EmployPath</title></svelte:head>

<div style="background:var(--surface);padding:28px 32px 36px;position:relative;overflow:hidden;flex-shrink:0;border-bottom:1px solid var(--border);">
  <div style="position:relative;z-index:1;display:flex;align-items:flex-end;justify-content:space-between;flex-wrap:wrap;gap:12px;">
    <div>
      <span style="color:var(--accent);display:block;margin-bottom:8px;font-size:11px;font-weight:700;text-transform:uppercase;letter-spacing:.12em;">Algorithmic Forecasting</span>
      <h1 style="font-family:'Instrument Serif',serif;font-size:clamp(20px,2.5vw,30px);color:var(--ink);line-height:1.1;letter-spacing:-.02em;">
        AI Workforce <em style="color:var(--accent);">Intelligence</em>
      </h1>
      <p style="font-size:12px;color:var(--ink-muted);margin-top:4px;">Unleash intense Large Language Models against the unified organizational graph databases</p>
    </div>
  </div>
</div>

<div style="padding:20px 32px 48px;overflow-y:auto;flex:1;display:flex;flex-direction:column;gap:24px;">
  
  <div style="max-width:800px;margin:0 auto;width:100%;">
    <div style="position:relative;">
      <div style="position:absolute;left:20px;top:20px;color:var(--accent);"><Sparkles size={24}/></div>
      <input type="text" placeholder="Ask the Intelligence Engine... e.g. 'Predict Q4 Turnover for Engineering'" style="width:100%;padding:22px 20px 22px 56px;border-radius:24px;border:1px solid #e879f9;background:var(--white);box-shadow:0 12px 30px -10px rgba(217, 70, 239, 0.15);font-size:16px;color:var(--ink);outline:none;font-family:inherit;font-weight:500;" />
      <button class="btn btn-accent" style="position:absolute;right:12px;top:12px;bottom:12px;border-radius:18px;font-size:13px;padding:0 24px;"><Search size={16}/> Map Context</button>
    </div>

    <div style="display:flex;gap:12px;margin-top:16px;flex-wrap:wrap;">
      <button style="background:var(--surface);border:1px solid var(--border);border-radius:100px;padding:6px 14px;font-size:11.5px;font-weight:600;color:var(--ink-soft);transition:all .2s;">Compare Salary Parity vs Market</button>
      <button style="background:var(--surface);border:1px solid var(--border);border-radius:100px;padding:6px 14px;font-size:11.5px;font-weight:600;color:var(--ink-soft);transition:all .2s;">Who are our top 5 Flight Risks?</button>
      <button style="background:var(--surface);border:1px solid var(--border);border-radius:100px;padding:6px 14px;font-size:11.5px;font-weight:600;color:var(--ink-soft);transition:all .2s;">Audit Overlap in Role Definitions</button>
    </div>
  </div>

  <div class="mini-card" style="border-radius:var(--r-lg);max-width:800px;margin:32px auto 0;width:100%;">
    <div class="mini-card-title"><BrainCircuit size={16}/> Active Neural Projections</div>
    
    <div style="display:flex;flex-direction:column;gap:16px;">
      <div style="background:#fdf4ff;border:1px solid #f5d0fe;border-radius:var(--r-md);padding:24px;display:flex;gap:16px;">
        <div style="color:#a21caf;margin-top:2px;"><Activity size={24}/></div>
        <div>
          <div style="font-size:15px;font-weight:700;color:#701a75;margin-bottom:8px;">Optimization Matrix Ready</div>
          <div style="font-size:13px;line-height:1.6;color:#86198f;">
            I have analyzed 12,000 internal Slack communications across the Support tier mapped against their Jira closure SLA metrics. Recommending a structural shift in shift-handover intervals to cut resolution time by <strong>18% globally</strong>.
          </div>
          <div style="margin-top:16px;display:flex;gap:8px;">
            <button class="btn btn-outline" style="background:white;color:#a21caf;border-color:#e879f9;font-size:12px;">Draft Procedural Policy</button>
            <button class="btn btn-ghost" style="color:#a21caf;font-size:12px;">Dismiss Alert</button>
          </div>
        </div>
      </div>
    </div>
  </div>

</div>
