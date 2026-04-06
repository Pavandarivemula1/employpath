<script lang="ts">
  import { Image, Building2, Mails, CheckSquare } from 'lucide-svelte';
</script>

<svelte:head><title>Global Settings — EmployPath</title></svelte:head>

<div style="background:var(--surface);padding:28px 32px 36px;position:relative;overflow:hidden;flex-shrink:0;border-bottom:1px solid var(--border);">
  <div style="position:relative;z-index:1;display:flex;align-items:flex-end;justify-content:space-between;flex-wrap:wrap;gap:12px;">
    <div>
      <span style="color:var(--accent);display:block;margin-bottom:8px;font-size:11px;font-weight:700;text-transform:uppercase;letter-spacing:.12em;">Root Tenant Profile</span>
      <h1 style="font-family:'Instrument Serif',serif;font-size:clamp(20px,2.5vw,30px);color:var(--ink);line-height:1.1;letter-spacing:-.02em;">
        Organization <em style="color:var(--accent);">Settings</em>
      </h1>
      <p style="font-size:12px;color:var(--ink-muted);margin-top:4px;">Manage core white-labeling, legal entity domains, and explicit custom field mappings</p>
    </div>
  </div>
</div>

<div style="padding:20px 32px 48px;overflow-y:auto;flex:1;">
  <div style="max-width:800px;margin:0 auto;display:flex;flex-direction:column;gap:20px;">
    
    <div class="mini-card" style="border-radius:var(--r-lg);">
       <div class="mini-card-title"><Building2 size={16}/> Default Entity Branding</div>
       <div style="display:flex;align-items:center;gap:24px;padding:24px 0 12px;">
         <div style="width:80px;height:80px;border-radius:var(--r-sm);border:2px dashed var(--border);display:flex;align-items:center;justify-content:center;color:var(--ink-muted);background:var(--surface);">
           <Image size={24}/>
         </div>
         <div style="flex:1;">
           <div style="font-size:14px;font-weight:700;color:var(--ink);">Global Logo Upload</div>
           <div style="font-size:12px;color:var(--ink-soft);margin-top:4px;">Will push to all ATS Careers pages and Onboarding portals natively. Max 2MB, transparent PNG.</div>
           <button class="btn btn-outline" style="margin-top:12px;font-size:11px;background:var(--white);">Upload Image Matrix</button>
         </div>
       </div>
    </div>

    <div class="preview-row" style="gap:20px;align-items:flex-start;">
      <div class="mini-card" style="border-radius:var(--r-lg);flex:1;">
        <div class="mini-card-title"><Mails size={16}/> Whitelabel System Emails</div>
        <div style="font-size:12.5px;color:var(--ink-muted);line-height:1.5;margin-bottom:16px;">
          Configure all automated `no-reply@` domains to point to your explicit registered corporate SES servers.
        </div>
        <button class="btn btn-outline" style="width:100%;justify-content:center;font-size:12px;">Configure DNS & DKIM Maps</button>
      </div>

      <div class="mini-card" style="border-radius:var(--r-lg);flex:1;">
        <div class="mini-card-title"><CheckSquare size={16}/> Inject Custom Demographics</div>
        <div style="font-size:12.5px;color:var(--ink-muted);line-height:1.5;margin-bottom:16px;">
          Attach proprietary custom database fields (e.g. `Union Delegate ID`) rigidly across the entire HRIS table schema.
        </div>
        <button class="btn btn-outline" style="width:100%;justify-content:center;font-size:12px;">Modify Table Schema Arrays</button>
      </div>
    </div>

  </div>
</div>
