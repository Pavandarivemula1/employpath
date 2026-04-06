<script lang="ts">
  import { TerminalSquare, Eye, ShieldAlert } from 'lucide-svelte';

  const logs = [
    { time: '14:22:04 UTC', node: 'API Gateway', ev: 'WAF BLOCKED IP 192.168.1.1 (Rate Limit Violation)' },
    { time: '14:20:11 UTC', node: 'Postgres RDS', ev: 'Slow Query Detected > 2,000ms inside Org ID: acme' },
    { time: '14:15:00 UTC', node: 'Stripe Hook', ev: 'Successfully captured MRR payment for Org ID: hooli-corp' },
  ];
</script>

<svelte:head><title>System Logs & Audit — EmployPath</title></svelte:head>

<div style="background:var(--surface);padding:28px 32px 36px;position:relative;overflow:hidden;flex-shrink:0;border-bottom:1px solid var(--border);">
  <div style="position:relative;z-index:1;display:flex;align-items:flex-end;justify-content:space-between;flex-wrap:wrap;gap:12px;">
    <div>
      <span style="color:var(--accent);display:block;margin-bottom:8px;font-size:11px;font-weight:700;text-transform:uppercase;letter-spacing:.12em;">Absolute Observability</span>
      <h1 style="font-family:'Instrument Serif',serif;font-size:clamp(20px,2.5vw,30px);color:var(--ink);line-height:1.1;letter-spacing:-.02em;">
        System Logs & <em style="color:var(--accent);">Audit</em>
      </h1>
      <p style="font-size:12px;color:var(--ink-muted);margin-top:4px;">Read purely immutable infrastructure logs trailing execution loops through the application layers</p>
    </div>
  </div>
</div>

<div style="padding:20px 32px 48px;overflow-y:auto;flex:1;">
  <div class="mini-card" style="border-radius:var(--r-lg);background:#18181b;border:none;">
    <div class="mini-card-title" style="color:#a1a1aa;border-bottom:1px solid #3f3f46;"><TerminalSquare size={16}/> Datadog Telemetry Stream (Live Trace)</div>
    
    <div style="font-family:monospace;font-size:12px;display:flex;flex-direction:column;gap:2px;padding:4px 0;">
      {#each logs as l}
        <div style="display:flex;gap:16px;padding:8px 12px;border-radius:4px;transition:background .2s;color:{l.ev.includes('BLOCKED')?'#fca5a5':(l.ev.includes('Slow')?'#fde047':'#a1a1aa')};background:{l.ev.includes('BLOCKED')?'rgba(248, 113, 113, 0.1)':'transparent'};">
          <div style="width:120px;flex-shrink:0;opacity:.7;">[{l.time}]</div>
          <div style="width:140px;flex-shrink:0;color:white;">{l.node}</div>
          <div style="flex:1;">{l.ev}</div>
        </div>
      {/each}
    </div>
  </div>
</div>
