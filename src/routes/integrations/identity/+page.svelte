<script lang="ts">
  import { ShieldCheck, ToggleRight, Key } from 'lucide-svelte';
</script>

<svelte:head><title>Identity & Access — EmployPath</title></svelte:head>

<div style="background:var(--surface);padding:28px 32px 36px;position:relative;overflow:hidden;flex-shrink:0;border-bottom:1px solid var(--border);">
  <div style="position:relative;z-index:1;display:flex;align-items:flex-end;justify-content:space-between;flex-wrap:wrap;gap:12px;">
    <div>
      <span style="color:var(--accent);display:block;margin-bottom:8px;font-size:11px;font-weight:700;text-transform:uppercase;letter-spacing:.12em;">SSO & Directory Sync</span>
      <h1 style="font-family:'Instrument Serif',serif;font-size:clamp(20px,2.5vw,30px);color:var(--ink);line-height:1.1;letter-spacing:-.02em;">
        Identity & <em style="color:var(--accent);">Access</em>
      </h1>
      <p style="font-size:12px;color:var(--ink-muted);margin-top:4px;">Map SAML protocols, configure SCIM provisioning, and map external IdP groups to internal roles</p>
    </div>
  </div>
</div>

<div style="padding:20px 32px 48px;overflow-y:auto;flex:1;">
  <div style="max-width:800px;margin:0 auto;display:flex;flex-direction:column;gap:20px;">
    
    <div class="mini-card" style="border-radius:var(--r-lg);">
      <div class="mini-card-title"><ShieldCheck size={16}/> Primary Identity Provider (IdP)</div>
      <div style="border:1px solid #6366f1;border-radius:var(--r-md);background:#e0e7ff;padding:24px;display:flex;align-items:center;justify-content:space-between;">
        <div style="display:flex;align-items:center;gap:16px;">
          <div style="width:48px;height:48px;border-radius:12px;background:white;border:1px solid #c7d2fe;display:flex;align-items:center;justify-content:center;color:#6366f1;">
            <ShieldCheck size={24}/>
          </div>
          <div>
            <div style="font-size:18px;font-weight:700;color:#4338ca;">Microsoft Entra ID (Azure AD)</div>
            <div style="font-size:12px;font-weight:600;color:#6366f1;display:flex;align-items:center;gap:6px;margin-top:4px;"><div style="width:8px;height:8px;border-radius:50%;background:#818cf8;"></div> SCIM + SAML Active</div>
          </div>
        </div>
        <button class="btn btn-outline" style="border-color:#c7d2fe;color:#4338ca;background:white;">Manage SAML Certs</button>
      </div>
    </div>

    <div class="preview-row" style="gap:20px;align-items:flex-start;">
      <div class="mini-card" style="border-radius:var(--r-lg);flex:1;">
        <div class="mini-card-title"><ToggleRight size={16}/> SCIM Push Provisioning</div>
        <div style="display:flex;align-items:center;justify-content:space-between;background:var(--surface);border:1px solid var(--border);border-radius:var(--r-md);padding:14px;margin-bottom:12px;">
           <div>
             <div style="font-size:13px;font-weight:600;color:var(--ink);">Bi-Directional Attribute Sync</div>
             <div style="font-size:11px;color:var(--ink-soft);margin-top:2px;">Sync Job Titles, Managers, & Phone numbers</div>
           </div>
           <input type="checkbox" checked style="accent-color:var(--accent);"/>
        </div>
      </div>

      <div class="mini-card" style="border-radius:var(--r-lg);flex:1;">
        <div class="mini-card-title"><Key size={16}/> Group-to-Role Mapping</div>
        <div style="font-size:12.5px;color:var(--ink-muted);line-height:1.5;margin-bottom:16px;">
          Map specific deep Entra ID groups (e.g., `APP-HR-Admins`) to root-level structural groups within EmployPath natively.
        </div>
        <button class="btn btn-outline" style="width:100%;justify-content:center;font-size:12px;">Configure IAM Matrices</button>
      </div>
    </div>

  </div>
</div>
