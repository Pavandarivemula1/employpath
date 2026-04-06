<script lang="ts">
  import { ShieldAlert, Fingerprint, Network, Key } from 'lucide-svelte';
</script>

<svelte:head><title>Root Security — EmployPath</title></svelte:head>

<div style="background:var(--surface);padding:28px 32px 36px;position:relative;overflow:hidden;flex-shrink:0;border-bottom:1px solid var(--border);">
  <div style="position:relative;z-index:1;display:flex;align-items:flex-end;justify-content:space-between;flex-wrap:wrap;gap:12px;">
    <div>
      <span style="color:var(--accent);display:block;margin-bottom:8px;font-size:11px;font-weight:700;text-transform:uppercase;letter-spacing:.12em;">Root Firewalls</span>
      <h1 style="font-family:'Instrument Serif',serif;font-size:clamp(20px,2.5vw,30px);color:var(--ink);line-height:1.1;letter-spacing:-.02em;">
        Platform <em style="color:var(--accent);">Security</em>
      </h1>
      <p style="font-size:12px;color:var(--ink-muted);margin-top:4px;">Define strict cryptographic master keys traversing the entire SaaS architecture independent of tenants</p>
    </div>
  </div>
</div>

<div style="padding:20px 32px 48px;overflow-y:auto;flex:1;">
  <div style="max-width:800px;margin:0 auto;display:flex;flex-direction:column;gap:20px;">
    
    <div class="mini-card" style="border-radius:var(--r-lg);background:#fef2f2;border-color:#fecaca;">
      <div class="mini-card-title" style="color:#b91c1c;border-bottom:1px solid #fca5a5;"><ShieldAlert size={16}/> Global Throttling Mitigation</div>
      <div style="display:flex;flex-direction:column;gap:12px;padding-top:16px;">
        <div style="display:flex;align-items:center;justify-content:space-between;background:var(--white);border:1px solid #fecaca;border-radius:var(--r-md);padding:14px;">
           <div>
             <div style="font-size:13px;font-weight:600;color:#991b1b;">WAF DDoS Edge Blocking</div>
             <div style="font-size:11px;color:#b91c1c;margin-top:2px;">Automatically blackhole anomalous edge traffic spiking over 10K RPS per distinct IP node.</div>
           </div>
           <input type="checkbox" checked style="accent-color:#ef4444;"/>
        </div>
      </div>
    </div>

    <div class="preview-row" style="gap:20px;align-items:flex-start;">
      <div class="mini-card" style="border-radius:var(--r-lg);flex:1;">
        <div class="mini-card-title"><Fingerprint size={16}/> Identity Scrypt Hashing</div>
        <div style="font-size:12.5px;color:var(--ink-muted);line-height:1.5;margin-bottom:16px;">
          Architect intense salted cryptographic hashing algorithms parsing globally stored OAuth tokens continuously.
        </div>
        <button class="btn btn-outline" style="width:100%;justify-content:center;font-size:12px;">Trigger Re-Hash Wave</button>
      </div>

      <div class="mini-card" style="border-radius:var(--r-lg);flex:1;">
        <div class="mini-card-title"><Key size={16}/> Master HSM Key Rotation</div>
        <div style="font-size:12.5px;color:var(--ink-muted);line-height:1.5;margin-bottom:16px;">
          Track raw cryptographic root certs stored dynamically within AWS KMS ensuring data stays fully encrypted at rest.
        </div>
        <button class="btn btn-outline" style="width:100%;justify-content:center;font-size:12px;">Rotate AWS Matrices</button>
      </div>
    </div>

  </div>
</div>
