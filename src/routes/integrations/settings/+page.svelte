<script lang="ts">
  import { Settings, ShieldAlert, Globe } from 'lucide-svelte';
</script>

<svelte:head><title>Integration Settings — EmployPath</title></svelte:head>

<div style="background:var(--surface);padding:28px 32px 36px;position:relative;overflow:hidden;flex-shrink:0;border-bottom:1px solid var(--border);">
  <div style="position:relative;z-index:1;display:flex;align-items:flex-end;justify-content:space-between;flex-wrap:wrap;gap:12px;">
    <div>
      <span style="color:var(--accent);display:block;margin-bottom:8px;font-size:11px;font-weight:700;text-transform:uppercase;letter-spacing:.12em;">Network Limits</span>
      <h1 style="font-family:'Instrument Serif',serif;font-size:clamp(20px,2.5vw,30px);color:var(--ink);line-height:1.1;letter-spacing:-.02em;">
        Global <em style="color:var(--accent);">Settings</em>
      </h1>
      <p style="font-size:12px;color:var(--ink-muted);margin-top:4px;">Define absolute system ceilings for bandwidth limits, firewall barriers, and active connection IP restrictions</p>
    </div>
  </div>
</div>

<div style="padding:20px 32px 48px;overflow-y:auto;flex:1;">
  <div style="display:flex;flex-direction:column;gap:20px;max-width:800px;margin:0 auto;">
    
    <div class="mini-card" style="border-radius:var(--r-lg);">
      <div class="mini-card-title"><ShieldAlert size={14}/> Security Logic Gates</div>
      <div style="display:flex;flex-direction:column;gap:12px;">
        <div style="display:flex;align-items:center;gap:12px;background:var(--surface);border:1px solid var(--border);border-radius:var(--r-md);padding:14px;">
          <input type="checkbox" checked style="accent-color:var(--accent);"/>
          <div>
            <div style="font-size:13px;font-weight:600;color:var(--ink);">Strict Whitelist Enforcement</div>
            <div style="font-size:11px;color:var(--ink-soft);">If checked, Developer APIs will drop ANY packet originating from an IP not explicitly defined inside our routing whitelist.</div>
          </div>
        </div>
        <div style="display:flex;align-items:center;gap:12px;background:var(--surface);border:1px solid var(--border);border-radius:var(--r-md);padding:14px;">
          <input type="checkbox" checked style="accent-color:var(--accent);"/>
          <div>
            <div style="font-size:13px;font-weight:600;color:var(--ink);">Automatic Throttle Detection</div>
            <div style="font-size:11px;color:var(--ink-soft);">Detect when external services are rate-limiting EmployPath's endpoints and proactively sever webhook traffic to prevent ban locking.</div>
          </div>
        </div>
      </div>
    </div>

    <div class="mini-card" style="border-radius:var(--r-lg);">
      <div class="mini-card-title"><Globe size={14}/> Node Location Binding</div>
      <div style="font-size:12.5px;color:var(--ink-muted);line-height:1.5;margin-bottom:16px;">
        Lock data sync processing exclusively to EU servers to guarantee GDPR isolation vectors during cross-app communication.
      </div>
      <button class="btn btn-outline" style="width:100%;justify-content:center;font-size:12px;">Lock to EU Datacenters</button>
    </div>

  </div>
</div>
