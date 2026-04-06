<script lang="ts">
  import { ToggleLeft, GitBranch, FlaskConical } from 'lucide-svelte';

  const flags = [
    { title: 'AI Prediction Algorithm (V2)', scope: '10% Target Beta Tenants', active: true },
    { title: 'Global Payroll SWIFT Routing', scope: 'All Production Nodes', active: true },
    { title: 'Experimental HR Intake Portal', scope: 'Internal Test Org Only', active: false },
  ];
</script>

<svelte:head><title>Feature Flags & Code — EmployPath</title></svelte:head>

<div style="background:var(--surface);padding:28px 32px 36px;position:relative;overflow:hidden;flex-shrink:0;border-bottom:1px solid var(--border);">
  <div style="position:relative;z-index:1;display:flex;align-items:flex-end;justify-content:space-between;flex-wrap:wrap;gap:12px;">
    <div>
      <span style="color:var(--accent);display:block;margin-bottom:8px;font-size:11px;font-weight:700;text-transform:uppercase;letter-spacing:.12em;">CI/CD Orchestration</span>
      <h1 style="font-family:'Instrument Serif',serif;font-size:clamp(20px,2.5vw,30px);color:var(--ink);line-height:1.1;letter-spacing:-.02em;">
        Feature <em style="color:var(--accent);">Flags & Deployments</em>
      </h1>
      <p style="font-size:12px;color:var(--ink-muted);margin-top:4px;">Decouple code merging from live product releases using binary algorithmic toggle arrays</p>
    </div>
  </div>
</div>

<div style="padding:20px 32px 48px;overflow-y:auto;flex:1;">
  <div class="mini-card" style="border-radius:var(--r-lg);">
    <div class="mini-card-title"><ToggleLeft size={16}/> Live Global Feature Flags</div>
    
    <table style="width:100%;border-collapse:collapse;font-size:12.5px;">
      <thead>
        <tr style="border-bottom:1px solid var(--border);">
          <th style="padding:12px 10px;text-align:left;font-size:10px;font-weight:700;text-transform:uppercase;color:var(--ink-muted);">Flag Parameter Reference</th>
          <th style="padding:12px 10px;text-align:left;font-size:10px;font-weight:700;text-transform:uppercase;color:var(--ink-muted);">Resolution Scope</th>
          <th style="padding:12px 10px;text-align:left;font-size:10px;font-weight:700;text-transform:uppercase;color:var(--ink-muted);">Switch State</th>
          <th style="padding:12px 10px;text-align:right;">Control Matrix</th>
        </tr>
      </thead>
      <tbody>
        {#each flags as f}
          <tr style="border-bottom:1px solid var(--border);transition:all .2s;" class="hover-row">
            <td style="padding:16px 10px;">
              <div style="font-weight:700;color:var(--ink);font-size:13px;display:flex;align-items:center;gap:6px;">
                {#if !f.active} <FlaskConical size={14} color="#0ea5e9"/> {/if} {f.title}
              </div>
            </td>
            <td style="padding:16px 10px;font-weight:600;color:var(--ink-soft);">{f.scope}</td>
            <td style="padding:16px 10px;">
              <div style="display:inline-flex;align-items:center;gap:6px;font-size:11px;font-weight:700;color:{f.active?'#16a34a':'var(--ink-muted)'};">
                <div style="width:32px;height:16px;border-radius:10px;background:{f.active?'#22c55e':'#e2e8f0'};position:relative;display:flex;align-items:center;">
                   <div style="width:12px;height:12px;border-radius:50%;background:white;position:absolute;left:{f.active?'18px':'2px'};transition:all .2s;"></div>
                </div>
                {f.active ? 'True' : 'False'}
              </div>
            </td>
            <td style="padding:16px 10px;text-align:right;display:flex;justify-content:flex-end;gap:8px;">
              <button class="btn btn-outline" style="padding:6px;background:var(--white);"><GitBranch size={14}/></button>
            </td>
          </tr>
        {/each}
      </tbody>
    </table>
  </div>
</div>
