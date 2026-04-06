<script lang="ts">
  import { Settings, Save, Lock, MapPip } from 'lucide-svelte';
</script>

<svelte:head><title>Academy Configuration — EmployPath</title></svelte:head>

<div style="background:var(--surface);padding:28px 32px 36px;position:relative;overflow:hidden;flex-shrink:0;border-bottom:1px solid var(--border);">
  <div style="position:relative;z-index:1;display:flex;align-items:flex-end;justify-content:space-between;flex-wrap:wrap;gap:12px;">
    <div>
      <span style="color:var(--accent);display:block;margin-bottom:8px;font-size:11px;font-weight:700;text-transform:uppercase;letter-spacing:.12em;">Logic Gates</span>
      <h1 style="font-family:'Instrument Serif',serif;font-size:clamp(20px,2.5vw,30px);color:var(--ink);line-height:1.1;letter-spacing:-.02em;">
        Settings & <em style="color:var(--accent);">Policies</em>
      </h1>
      <p style="font-size:12px;color:var(--ink-muted);margin-top:4px;">Enforce severe permission locks limiting what distinct employees can upload to the centralized library</p>
    </div>
    <div style="display:flex;gap:8px;">
      <button class="btn btn-accent" style="font-size:12px;padding:8px 14px;background:#16a34a;border:none;"><Save size={14}/> Persist Ruleset</button>
    </div>
  </div>
</div>

<div style="padding:20px 32px 48px;overflow-y:auto;flex:1;">
  <div style="display:flex;flex-direction:column;gap:20px;max-width:800px;margin:0 auto;">
    
    <div class="mini-card" style="border-radius:var(--r-lg);">
      <div class="mini-card-title"><Lock size={14}/> Access Permissions</div>
      <div style="display:flex;flex-direction:column;gap:12px;">
        <div style="display:flex;align-items:center;gap:12px;background:var(--surface);border:1px solid var(--border);border-radius:var(--r-md);padding:14px;">
          <input type="checkbox" checked style="accent-color:var(--accent);"/>
          <div>
            <div style="font-size:13px;font-weight:600;color:var(--ink);">Limit Video Component Uploads to HR L&D Role Only</div>
            <div style="font-size:11px;color:var(--ink-soft);">Prevents random employees from pushing extreme bandwidth files consuming S3 storage arrays.</div>
          </div>
        </div>
        <div style="display:flex;align-items:center;gap:12px;background:var(--surface);border:1px solid var(--border);border-radius:var(--r-md);padding:14px;">
          <input type="checkbox" checked style="accent-color:var(--accent);"/>
          <div>
            <div style="font-size:13px;font-weight:600;color:var(--ink);">Strict Sequencing Lock</div>
            <div style="font-size:11px;color:var(--ink-soft);">If checked, employees cannot jump straight to an Assessment test without allowing the media vector to complete running.</div>
          </div>
        </div>
      </div>
    </div>

  </div>
</div>
