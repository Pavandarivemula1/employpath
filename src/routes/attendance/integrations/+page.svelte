<script lang="ts">
  import { ShieldCheck, Cpu, Database, Fingerprint, Coins } from 'lucide-svelte';

  const integrations = [
    { name: 'EmployPath Payroll', type: 'Core Sync', desc: 'Native push. Connects Net Hours directly to Salary Calculator.', status: 'Active', icon: Coins },
    { name: 'Biometric Kiosk Protocol', type: 'Hardware Interface', desc: 'Secure fingerprint ingestion over local network nodes.', status: 'Active', icon: Fingerprint },
    { name: 'Global HRIS Database', type: 'System Auth', desc: 'Live employee Roster polling for on/off-boarding logic.', status: 'Active', icon: Database },
    { name: 'EmployPath Mobile SDK', type: 'Client Geofence', desc: 'Tracks location-verified logins from iOS/Android agents.', status: 'Passive', icon: Cpu },
  ];
</script>

<svelte:head><title>Ecosystem Integrations — EmployPath</title></svelte:head>

<div style="background:var(--surface);padding:28px 32px 36px;position:relative;overflow:hidden;flex-shrink:0;border-bottom:1px solid var(--border);">
  <div style="position:relative;z-index:1;display:flex;align-items:flex-end;justify-content:space-between;flex-wrap:wrap;gap:12px;">
    <div>
      <span style="color:var(--accent);display:block;margin-bottom:8px;font-size:11px;font-weight:700;text-transform:uppercase;letter-spacing:.12em;">Ecosystem Control</span>
      <h1 style="font-family:'Instrument Serif',serif;font-size:clamp(20px,2.5vw,30px);color:var(--ink);line-height:1.1;letter-spacing:-.02em;">
        Data <em style="color:var(--accent);">Integrations</em>
      </h1>
      <p style="font-size:12px;color:var(--ink-muted);margin-top:4px;">Manage connections to physical entry hardware and peripheral enterprise systems</p>
    </div>
  </div>
</div>

<div style="padding:20px 32px 48px;overflow-y:auto;flex:1;">
  <div class="mini-card" style="border-radius:var(--r-lg);">
    <div class="mini-card-title">Secured Connections</div>
    
    <div style="display:grid;grid-template-columns:repeat(auto-fit, minmax(320px, 1fr));gap:20px;">
      {#each integrations as i}
        <div style="padding:20px;border:1px solid var(--border);border-radius:var(--r-md);background:var(--white);display:flex;flex-direction:column;">
          <div style="display:flex;align-items:center;gap:12px;margin-bottom:12px;">
            <div style="width:44px;height:44px;border-radius:12px;background:var(--surface);border:1px solid var(--border);display:flex;align-items:center;justify-content:center;color:var(--ink-soft);"><i.icon size={22}/></div>
            <div>
              <div style="font-size:14.5px;font-weight:600;color:var(--ink);">{i.name}</div>
              <div style="font-size:11px;color:var(--accent);font-weight:600;text-transform:uppercase;margin-top:2px;">{i.type}</div>
            </div>
          </div>
          <div style="font-size:12px;color:var(--ink-soft);line-height:1.5;margin-bottom:20px;flex:1;">
            {i.desc}
          </div>
          <div style="display:flex;align-items:center;justify-content:space-between;border-top:1px solid var(--border);padding-top:16px;">
            <span style="display:inline-flex;align-items:center;gap:4px;font-size:11px;font-weight:600;color:{i.status==='Active'?'#16a34a':'var(--ink-muted)'};"><ShieldCheck size={14}/> {i.status} Webhook</span>
            <button class="btn btn-outline" style="font-size:11px;padding:4px 10px;">Configure</button>
          </div>
        </div>
      {/each}
    </div>

  </div>
</div>
