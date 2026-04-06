<script lang="ts">
  import { Webhook, Activity, DatabaseZap } from 'lucide-svelte';
</script>

<svelte:head><title>Root Integrations — EmployPath</title></svelte:head>

<div style="background:var(--surface);padding:28px 32px 36px;position:relative;overflow:hidden;flex-shrink:0;border-bottom:1px solid var(--border);">
  <div style="position:relative;z-index:1;display:flex;align-items:flex-end;justify-content:space-between;flex-wrap:wrap;gap:12px;">
    <div>
      <span style="color:var(--accent);display:block;margin-bottom:8px;font-size:11px;font-weight:700;text-transform:uppercase;letter-spacing:.12em;">GraphQL Super-Graph</span>
      <h1 style="font-family:'Instrument Serif',serif;font-size:clamp(20px,2.5vw,30px);color:var(--ink);line-height:1.1;letter-spacing:-.02em;">
        API & <em style="color:var(--accent);">Integrations</em>
      </h1>
      <p style="font-size:12px;color:var(--ink-muted);margin-top:4px;">Manage the core programmatic schema that third-party tenant applications consume securely</p>
    </div>
  </div>
</div>

<div style="padding:20px 32px 48px;overflow-y:auto;flex:1;">
  <div class="mini-card" style="border-radius:var(--r-lg);">
    <div class="mini-card-title"><Activity size={16}/> Live API Endpoint Health</div>
    
    <div style="display:flex;flex-direction:column;gap:12px;">
      <div style="display:flex;align-items:center;justify-content:space-between;background:var(--white);border:1px solid var(--border);border-radius:var(--r-md);padding:14px;">
        <div style="font-size:13px;font-weight:700;color:var(--ink);font-family:monospace;width:240px;">POST /v2/core/graphql</div>
        <div style="font-size:11px;font-weight:600;color:var(--ink-soft);flex:1;">RPS: 4,192 (~14ms Avg)</div>
        <div style="width:120px;text-align:right;font-size:11px;font-weight:700;color:#16a34a;">Operational</div>
      </div>
      <div style="display:flex;align-items:center;justify-content:space-between;background:var(--white);border:1px solid var(--border);border-radius:var(--r-md);padding:14px;">
        <div style="font-size:13px;font-weight:700;color:var(--ink);font-family:monospace;width:240px;">GET /v2/ats/candidates</div>
        <div style="font-size:11px;font-weight:600;color:var(--ink-soft);flex:1;">RPS: 219 (~211ms Avg)</div>
        <div style="width:120px;text-align:right;font-size:11px;font-weight:700;color:#16a34a;">Operational</div>
      </div>
      <div style="display:flex;align-items:center;justify-content:space-between;background:#fef2f2;border:1px solid #fecaca;border-radius:var(--r-md);padding:14px;">
        <div style="font-size:13px;font-weight:700;color:#b91c1c;font-family:monospace;width:240px;">PUT /v2/payroll/ledger</div>
        <div style="font-size:11px;font-weight:600;color:#991b1b;flex:1;">RPS: 1,411 (~842ms Avg)</div>
        <div style="width:120px;text-align:right;font-size:11px;font-weight:700;color:#ef4444;">Latency Degraded</div>
      </div>
    </div>
  </div>
</div>
