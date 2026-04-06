<script lang="ts">
  import { Settings, Save, Map, Scale } from 'lucide-svelte';
</script>

<svelte:head><title>Compliance Configuration — EmployPath</title></svelte:head>

<div style="background:var(--surface);padding:28px 32px 36px;position:relative;overflow:hidden;flex-shrink:0;border-bottom:1px solid var(--border);">
  <div style="position:relative;z-index:1;display:flex;align-items:flex-end;justify-content:space-between;flex-wrap:wrap;gap:12px;">
    <div>
      <span style="color:var(--accent);display:block;margin-bottom:8px;font-size:11px;font-weight:700;text-transform:uppercase;letter-spacing:.12em;">Logic Gates</span>
      <h1 style="font-family:'Instrument Serif',serif;font-size:clamp(20px,2.5vw,30px);color:var(--ink);line-height:1.1;letter-spacing:-.02em;">
        Settings & <em style="color:var(--accent);">Policies</em>
      </h1>
      <p style="font-size:12px;color:var(--ink-muted);margin-top:4px;">Set strict operational borders and jurisdictional overrides for the whole platform</p>
    </div>
    <div style="display:flex;gap:8px;">
      <button class="btn btn-accent" style="font-size:12px;padding:8px 14px;background:#16a34a;border:none;"><Save size={14}/> Persist Settings</button>
    </div>
  </div>
</div>

<div style="padding:20px 32px 48px;overflow-y:auto;flex:1;">
  <div style="display:flex;flex-direction:column;gap:20px;max-width:800px;margin:0 auto;">
    
    <div class="mini-card" style="border-radius:var(--r-lg);">
      <div class="mini-card-title"><Map size={14}/> Active Jurisdictional Targets</div>
      <div style="font-size:12.5px;color:var(--ink-muted);line-height:1.5;margin-bottom:16px;">
        EmployPath runs internal algorithms against configured jurisdictions. The system automatically fetches external Government APIs if applicable.
      </div>
      <div style="display:grid;grid-template-columns:1fr 1fr;gap:20px;">
        <div style="display:flex;flex-direction:column;gap:6px;">
          <label style="font-size:11.5px;font-weight:600;color:var(--ink-soft);">Primary Federal Host</label>
          <select style="width:100%;padding:10px;border-radius:var(--r-sm);border:1px solid var(--border);background:var(--surface);color:var(--ink);font-family:inherit;font-size:13px;outline:none;">
            <option selected>United States Dept. of Labor</option>
            <option>Canadian Employment Authority</option>
            <option>UK Government Work Compliance</option>
          </select>
        </div>
        <div style="display:flex;flex-direction:column;gap:6px;">
          <label style="font-size:11.5px;font-weight:600;color:var(--ink-soft);">Active Restricted State Mandates</label>
          <div style="display:flex;gap:8px;flex-wrap:wrap;">
            <span style="background:white;border:1px solid var(--border);padding:6px 12px;border-radius:100px;font-size:12px;font-weight:600;">California (CCPA)</span>
            <span style="background:white;border:1px solid var(--border);padding:6px 12px;border-radius:100px;font-size:12px;font-weight:600;">New York (SHIELD)</span>
            <button style="background:var(--surface);border:1px dashed var(--border);padding:6px 12px;border-radius:100px;font-size:12px;color:var(--accent);">+</button>
          </div>
        </div>
      </div>
    </div>

    <div class="mini-card" style="border-radius:var(--r-lg);">
      <div class="mini-card-title"><Scale size={14}/> Escalation & Logging Configuration</div>
      <div style="display:flex;flex-direction:column;gap:12px;">
        <div style="display:flex;align-items:center;gap:12px;background:var(--surface);border:1px solid var(--border);border-radius:var(--r-md);padding:14px;">
          <input type="checkbox" checked style="accent-color:var(--accent);"/>
          <div>
            <div style="font-size:13px;font-weight:600;color:var(--ink);">Force Audit Logs into Cold Storage every 30 Days</div>
            <div style="font-size:11px;color:var(--ink-soft);">Encrypts standard administrative logs dumping them into an immutable AWS Glacier instance.</div>
          </div>
        </div>
        <div style="display:flex;align-items:center;gap:12px;background:var(--surface);border:1px solid var(--border);border-radius:var(--r-md);padding:14px;">
          <input type="checkbox" checked style="accent-color:var(--accent);"/>
          <div>
            <div style="font-size:13px;font-weight:600;color:var(--ink);">Disable Edit access for Contract Expiration parameters</div>
            <div style="font-size:11px;color:var(--ink-soft);">Only certified Super Administrators can alter dates after a standard contract executes.</div>
          </div>
        </div>
      </div>
    </div>

  </div>
</div>
