<script lang="ts">
  import { PiggyBank, Settings, TrendingUp, DollarSign } from 'lucide-svelte';
</script>

<svelte:head><title>Retirement Plans — EmployPath</title></svelte:head>

<div style="background:var(--surface);padding:28px 32px 36px;position:relative;overflow:hidden;flex-shrink:0;border-bottom:1px solid var(--border);">
  <div style="position:relative;z-index:1;display:flex;align-items:flex-end;justify-content:space-between;flex-wrap:wrap;gap:12px;">
    <div>
      <span style="color:var(--accent);display:block;margin-bottom:8px;font-size:11px;font-weight:700;text-transform:uppercase;letter-spacing:.12em;">Long-Term Savings</span>
      <h1 style="font-family:'Instrument Serif',serif;font-size:clamp(20px,2.5vw,30px);color:var(--ink);line-height:1.1;letter-spacing:-.02em;">
        Retirement <em style="color:var(--accent);">Plans</em>
      </h1>
      <p style="font-size:12px;color:var(--ink-muted);margin-top:4px;">Control personal 401(k) / Provident Fund deduction percentages and view matching metrics</p>
    </div>
  </div>
</div>

<div style="padding:20px 32px 48px;overflow-y:auto;flex:1;">
  <div class="preview-row" style="gap:24px;align-items:flex-start;">
    
    <div style="flex:1;">
      <div class="mini-card" style="border-radius:var(--r-lg);margin-bottom:20px;">
        <div class="mini-card-title"><PiggyBank size={16}/> Employer Match Program</div>
        <div style="font-size:13px;color:var(--ink-soft);line-height:1.5;margin-bottom:16px;">EmployPath currently matches 100% of your contributions up to <strong style="color:var(--ink);">5%</strong> of your base salary.</div>
        <div style="display:flex;align-items:center;justify-content:space-between;background:var(--surface);padding:16px;border-radius:var(--r-md);border:1px solid var(--border);">
          <div style="display:flex;align-items:center;gap:12px;">
            <div style="width:36px;height:36px;border-radius:50%;background:#10b981;color:white;display:flex;align-items:center;justify-content:center;"><DollarSign size={16}/></div>
            <div>
              <div style="font-size:11px;font-weight:700;color:var(--ink-muted);text-transform:uppercase;">YTD Matched Free Logic</div>
              <div style="font-size:16px;font-weight:700;color:var(--ink);">$4,250.00</div>
            </div>
          </div>
        </div>
      </div>
    </div>

    <div style="flex:1;">
      <div class="mini-card" style="border-radius:var(--r-lg);">
        <div class="mini-card-title"><Settings size={16}/> Adjust Deduction Strategy</div>
        
        <div style="display:flex;flex-direction:column;gap:16px;">
          <div>
            <div style="display:flex;justify-content:space-between;font-size:12px;font-weight:600;margin-bottom:8px;">
              <span style="color:var(--ink);">Pre-Tax (Traditional 401k)</span>
              <span style="color:var(--accent);">5% deduction</span>
            </div>
            <input type="range" min="0" max="25" value="5" style="width:100%;accent-color:#10b981;"/>
          </div>
          <div>
            <div style="display:flex;justify-content:space-between;font-size:12px;font-weight:600;margin-bottom:8px;">
              <span style="color:var(--ink);">Post-Tax (Roth 401k)</span>
              <span style="color:var(--accent);">2% deduction</span>
            </div>
            <input type="range" min="0" max="25" value="2" style="width:100%;accent-color:#10b981;"/>
          </div>
          
          <button class="btn btn-outline" style="width:100%;justify-content:center;font-size:12px;margin-top:8px;">Execute Change via Fidelity</button>
        </div>
      </div>
    </div>

  </div>
</div>
