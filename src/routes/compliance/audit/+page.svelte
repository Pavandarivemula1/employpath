<script lang="ts">
  import { Network, Terminal, Database, KeyRound, DownloadCloud } from 'lucide-svelte';

  const logs = [
    { time: '10:42:15 AM PST', user: 'Alex Torres (ID: 4122)', action: 'Downloaded Form I-9 PII File', ip: '192.168.1.1', level: 'HIGH RISK', icon: Database },
    { time: '09:12:00 AM PST', user: 'SYSTEM CRON', action: 'Executed Auto-Backup Sequence', ip: '10.0.0.4', level: 'INFO', icon: Terminal },
    { time: 'Yday 16:30 PM PST', user: 'Sarah Jenkins (ID: 1004)', action: 'Modified Stripe Payment Configuration', ip: '198.51.100.2', level: 'CRITICAL', icon: KeyRound },
  ];
</script>

<svelte:head><title>Audit Logs — EmployPath</title></svelte:head>

<div style="background:var(--surface);padding:28px 32px 36px;position:relative;overflow:hidden;flex-shrink:0;border-bottom:1px solid var(--border);">
  <div style="position:relative;z-index:1;display:flex;align-items:flex-end;justify-content:space-between;flex-wrap:wrap;gap:12px;">
    <div>
      <span style="color:var(--accent);display:block;margin-bottom:8px;font-size:11px;font-weight:700;text-transform:uppercase;letter-spacing:.12em;">Forensic Transparency</span>
      <h1 style="font-family:'Instrument Serif',serif;font-size:clamp(20px,2.5vw,30px);color:var(--ink);line-height:1.1;letter-spacing:-.02em;">
        Immutable <em style="color:var(--accent);">Audit Logs</em>
      </h1>
      <p style="font-size:12px;color:var(--ink-muted);margin-top:4px;">Read-only chronological ledger tracking all administrative access and destructive mutations</p>
    </div>
    <div style="display:flex;gap:8px;">
      <button class="btn btn-outline" style="font-size:12px;padding:8px 14px;"><DownloadCloud size={14}/> Dump JSON Stream</button>
    </div>
  </div>
</div>

<div style="padding:20px 32px 48px;overflow-y:auto;flex:1;">
  <div class="mini-card" style="border-radius:var(--r-lg);">
    <div class="mini-card-title"><Network size={16}/> Live Network Trace</div>
    
    <div style="background:#0f172a;border-radius:var(--r-md);overflow:hidden;color:#e2e8f0;font-family:monospace;font-size:12px;">
      <div style="display:flex;background:#1e293b;padding:12px 16px;border-bottom:1px solid #334155;font-weight:700;color:#94a3b8;font-size:11px;text-transform:uppercase;letter-spacing:.05em;">
        <div style="width:160px;">Timestamp</div>
        <div style="width:120px;">Threat Lvl</div>
        <div style="flex:1;">Mutation / Execution Trajectory</div>
        <div style="width:200px;">Internal Identifier [IP]</div>
      </div>
      
      <div style="display:flex;flex-direction:column;">
        {#each logs as l}
          <div style="display:flex;padding:16px;border-bottom:1px solid #1e293b;align-items:flex-start;">
            <div style="width:160px;color:#cbd5e1;">{l.time}</div>
            <div style="width:120px;">
              <span style="display:inline-block;padding:2px 8px;border-radius:4px;font-size:10px;font-weight:700;
                  background:{l.level==='INFO'?'#334155':l.level==='HIGH RISK'?'#7f1d1d':'#991b1b'};
                  color:{l.level==='INFO'?'#94a3b8':l.level==='HIGH RISK'?'#fca5a5':'#fecaca'};">
                {l.level}
              </span>
            </div>
            <div style="flex:1;display:flex;align-items:flex-start;gap:12px;">
              <l.icon size={16} color="#64748b"/>
              <div>
                <div style="color:#f8fafc;font-weight:600;margin-bottom:4px;">{l.user}</div>
                <div style="color:#10b981;">> {l.action}</div>
              </div>
            </div>
            <div style="width:200px;color:#64748b;text-align:right;">[{l.ip}]</div>
          </div>
        {/each}
      </div>
    </div>
  </div>
</div>
