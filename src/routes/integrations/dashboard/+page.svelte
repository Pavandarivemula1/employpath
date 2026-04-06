<script lang="ts">
  import { Link, RefreshCw, AlertTriangle, Blocks } from 'lucide-svelte';

  const overview = [
    { label: 'Active Live Connections', value: '14 Apps', diff: 'All Systems Operational', icon: Link },
    { label: 'Successful Syncs (24h)', value: '1.2M API Hits', diff: '0.01% Error Rate', icon: RefreshCw },
    { label: 'Critical Connection Drops', value: '1 Down', diff: 'Azure AD Sync Failed', icon: AlertTriangle, alert: true },
  ];
</script>

<svelte:head><title>Integrations Dashboard — EmployPath</title></svelte:head>

<div style="background:var(--surface);padding:28px 32px 36px;position:relative;overflow:hidden;flex-shrink:0;border-bottom:1px solid var(--border);">
  <div style="position:absolute;top:-80px;right:-80px;width:300px;height:300px;background:radial-gradient(circle,rgba(6, 182, 212,.07) 0%,transparent 70%);pointer-events:none;"></div>
  <div style="position:relative;z-index:1;display:flex;align-items:flex-end;justify-content:space-between;flex-wrap:wrap;gap:12px;">
    <div>
      <span style="color:var(--accent);display:block;margin-bottom:8px;font-size:11px;font-weight:700;text-transform:uppercase;letter-spacing:.12em;">Network Topology</span>
      <h1 style="font-family:'Instrument Serif',serif;font-size:clamp(20px,2.5vw,30px);color:var(--ink);line-height:1.1;letter-spacing:-.02em;">
        Integrations <em style="color:var(--accent);">Dashboard</em>
      </h1>
      <p style="font-size:12px;color:var(--ink-muted);margin-top:4px;">Macro perspective of connected applications, API traffic, and critical sync blockages</p>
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

  <div class="mini-card" style="border-radius:var(--r-lg);">
    <div class="mini-card-title"><Blocks size={16}/> Recent API Node Syncs</div>
    
    <div style="display:flex;flex-direction:column;gap:12px;">
      <div style="display:flex;align-items:center;justify-content:space-between;background:var(--white);border:1px solid var(--border);border-radius:var(--r-md);padding:14px;">
        <div style="font-size:13px;font-weight:600;color:var(--ink);width:200px;">QuickBooks Global Ledger</div>
        <div style="font-size:11px;font-weight:600;color:var(--ink-soft);flex:1;">Payload: 4,021 Processed Payroll Lines</div>
        <div style="width:120px;text-align:right;font-size:11px;font-weight:700;color:#16a34a;">2 Min Ago</div>
      </div>
      <div style="display:flex;align-items:center;justify-content:space-between;background:#fef2f2;border:1px solid #fecaca;border-radius:var(--r-md);padding:14px;">
        <div style="font-size:13px;font-weight:600;color:#b91c1c;width:200px;">Microsoft Azure AD</div>
        <div style="font-size:11px;font-weight:600;color:#991b1b;flex:1;">Payload: Identity Token Expired (401 Auth)</div>
        <div style="width:120px;text-align:right;font-size:11px;font-weight:700;color:#ef4444;">18 Min Ago</div>
      </div>
      <div style="display:flex;align-items:center;justify-content:space-between;background:var(--white);border:1px solid var(--border);border-radius:var(--r-md);padding:14px;">
        <div style="font-size:13px;font-weight:600;color:var(--ink);width:200px;">Slack Enterprise Grid</div>
        <div style="font-size:11px;font-weight:600;color:var(--ink-soft);flex:1;">Payload: 42 Notification Packets Delivered</div>
        <div style="width:120px;text-align:right;font-size:11px;font-weight:700;color:#16a34a;">45 Min Ago</div>
      </div>
    </div>
  </div>
</div>
