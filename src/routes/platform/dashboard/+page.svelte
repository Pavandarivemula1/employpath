<script lang="ts">
  import { Building2, CreditCard, UsersRound, TerminalSquare } from 'lucide-svelte';

  const metrics = [
    { label: 'Active Organization Tenants', value: '412', delta: '+14 New MRR', icon: Building2 },
    { label: 'Global Authenticated Users', value: '284K', delta: 'Concurrent: 14.1K', icon: UsersRound },
    { label: 'Trailing Platform ARR', value: '$84.2M', delta: 'Processing 422 Charges', icon: CreditCard },
  ];
</script>

<svelte:head><title>Platform Root — EmployPath</title></svelte:head>

<div style="background:var(--surface);padding:28px 32px 36px;position:relative;overflow:hidden;flex-shrink:0;border-bottom:1px solid var(--border);">
  <div style="position:absolute;top:-80px;right:-80px;width:300px;height:300px;background:radial-gradient(circle,rgba(24, 24, 27,.07) 0%,transparent 70%);pointer-events:none;"></div>
  <div style="position:relative;z-index:1;display:flex;align-items:flex-end;justify-content:space-between;flex-wrap:wrap;gap:12px;">
    <div>
      <span style="color:var(--accent);display:block;margin-bottom:8px;font-size:11px;font-weight:700;text-transform:uppercase;letter-spacing:.12em;">Master Tenancy</span>
      <h1 style="font-family:'Instrument Serif',serif;font-size:clamp(20px,2.5vw,30px);color:var(--ink);line-height:1.1;letter-spacing:-.02em;">
        EmployPath <em style="color:var(--accent);">Dashboard</em>
      </h1>
      <p style="font-size:12px;color:var(--ink-muted);margin-top:4px;">Ultimate macro abstraction over the massive multi-tenant SaaS architecture infrastructure</p>
    </div>
  </div>
</div>

<div style="padding:20px 32px 48px;overflow-y:auto;flex:1;">
  <div style="display:grid;grid-template-columns:repeat(auto-fit, minmax(280px, 1fr));gap:16px;margin-bottom:24px;">
    {#each metrics as m}
      <div style="background:var(--surface);border:1px solid var(--border);border-radius:var(--r-md);padding:20px;display:flex;flex-direction:column;min-height:140px;">
        <div style="display:flex;align-items:center;justify-content:space-between;">
          <div style="font-size:11.5px;font-weight:600;color:var(--ink-soft);text-transform:uppercase;">{m.label}</div>
          <div style="color:var(--accent);"><m.icon size={16}/></div>
        </div>
        <div style="font-size:32px;font-weight:700;color:var(--ink);font-family:'Instrument Serif',serif;margin-top:12px;">{m.value}</div>
        <div style="margin-top:auto;font-size:11.5px;font-weight:600;color:var(--ink-muted);">
          {m.delta}
        </div>
      </div>
    {/each}
  </div>

  <div class="mini-card" style="border-radius:var(--r-lg);">
    <div class="mini-card-title"><TerminalSquare size={16}/> System Health Diagnostic Stream</div>
    
    <div style="display:flex;flex-direction:column;gap:8px;font-family:monospace;font-size:12px;">
       <div style="display:flex;justify-content:space-between;padding:12px;background:var(--white);border:1px solid var(--border);border-radius:4px;">
         <div style="color:var(--ink);"><strong style="color:var(--accent);">[SYS_OK]</strong> Postgres Shard Matrix 01-14 Operating Nominally</div>
         <div style="color:#16a34a;">Ping: 12ms</div>
       </div>
       <div style="display:flex;justify-content:space-between;padding:12px;background:var(--white);border:1px solid var(--border);border-radius:4px;">
         <div style="color:var(--ink);"><strong style="color:var(--accent);">[SYS_OK]</strong> US-East Compute Provisioning Load Stable</div>
         <div style="color:#16a34a;">Capacity: 48%</div>
       </div>
       <div style="display:flex;justify-content:space-between;padding:12px;background:#fef2f2;border:1px solid #fecaca;border-radius:4px;">
         <div style="color:var(--ink);"><strong style="color:#ef4444;">[SYS_WARN]</strong> EU-West Rate Limiter Triggered Continuously</div>
         <div style="color:#ef4444;">DDoS Auto-Mitigation: ACTIVE</div>
       </div>
    </div>
  </div>
</div>
