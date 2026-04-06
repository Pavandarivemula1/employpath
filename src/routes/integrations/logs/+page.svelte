<script lang="ts">
  import { ActivitySquare, AlertTriangle, Eye, ShieldAlert } from 'lucide-svelte';

  const logs = [
    { time: '14:22:04 UTC', node: 'Quickbooks Sync', type: 'SUCCESS', details: 'Status 200: Successfully verified 42 vendor arrays' },
    { time: '14:20:11 UTC', node: 'Azure AD Provision', type: 'ERROR 401', details: 'Status 401: Unauthorized. Token expiration detected.' },
    { time: '14:15:00 UTC', node: 'Slack Bot Hook', type: 'SUCCESS', details: 'Status 202: Accepted asynchronous message payload' },
  ];
</script>

<svelte:head><title>Logs & Monitoring — EmployPath</title></svelte:head>

<div style="background:var(--surface);padding:28px 32px 36px;position:relative;overflow:hidden;flex-shrink:0;border-bottom:1px solid var(--border);">
  <div style="position:relative;z-index:1;display:flex;align-items:flex-end;justify-content:space-between;flex-wrap:wrap;gap:12px;">
    <div>
      <span style="color:var(--accent);display:block;margin-bottom:8px;font-size:11px;font-weight:700;text-transform:uppercase;letter-spacing:.12em;">Telemetry Extraction</span>
      <h1 style="font-family:'Instrument Serif',serif;font-size:clamp(20px,2.5vw,30px);color:var(--ink);line-height:1.1;letter-spacing:-.02em;">
        Logs & <em style="color:var(--accent);">Monitoring</em>
      </h1>
      <p style="font-size:12px;color:var(--ink-muted);margin-top:4px;">Read incoming/outgoing raw JSON payload bursts in real-time to debug system disconnects</p>
    </div>
  </div>
</div>

<div style="padding:20px 32px 48px;overflow-y:auto;flex:1;">
  <div class="mini-card" style="border-radius:var(--r-lg);background:#1e293b;border:none;">
    <div class="mini-card-title" style="color:#94a3b8;border-bottom:1px solid #334155;"><ActivitySquare size={16}/> Live Network Diagnostic Stream</div>
    
    <div style="font-family:monospace;font-size:12px;display:flex;flex-direction:column;gap:2px;padding:4px 0;">
      {#each logs as l}
        <div style="display:flex;gap:16px;padding:8px 12px;border-radius:4px;transition:background .2s;color:{l.type.includes('ERROR')?'#fca5a5':'#94a3b8'};background:{l.type.includes('ERROR')?'rgba(248, 113, 113, 0.1)':'transparent'};">
          <div style="width:120px;flex-shrink:0;">[{l.time}]</div>
          <div style="width:140px;flex-shrink:0;color:white;">{l.node}</div>
          <div style="width:80px;flex-shrink:0;font-weight:700;color:{l.type.includes('ERROR')?'#ef4444':'#10b981'};">{l.type}</div>
          <div style="flex:1;">{l.details}</div>
          <div style="width:40px;text-align:right;"><button class="btn btn-ghost" style="padding:4px;color:#cbd5e1;"><Eye size={14}/></button></div>
        </div>
      {/each}
    </div>
  </div>

  <div class="mini-card" style="border-radius:var(--r-lg);margin-top:24px;background:#fef2f2;border-color:#fecaca;">
    <div class="mini-card-title" style="color:#b91c1c;border-bottom:1px solid #fca5a5;"><ShieldAlert size={16}/> Anomalistic Burst Detection</div>
    <div style="padding-top:16px;font-size:13px;color:#991b1b;line-height:1.5;">
      Our AI heuristics note a <strong>340% spike in Azure AD failed authentication requests</strong> within the trailing 15-minute window. We highly advise an immediate credential rotation or throttling maneuver.
    </div>
  </div>
</div>
