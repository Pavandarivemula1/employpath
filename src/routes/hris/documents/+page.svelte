<script lang="ts">
  import { FileText, ShieldAlert, Upload, Download, History, EyeOff } from 'lucide-svelte';

  const docs = [
    { name: 'Employment Agreement 2023', type: 'Contract', user: 'Alex Torres', date: 'Jan 10, 2023', size: '1.2 MB', secure: true },
    { name: 'W-4 Tax Declaration', type: 'Tax & Payroll', user: 'Alex Torres', date: 'Jan 12, 2023', size: '420 KB', secure: true },
    { name: 'AWS Cloud Architect Cert', type: 'Certification', user: 'David Kim', date: 'Mar 15, 2024', size: '2.1 MB', secure: false },
    { name: 'Q4 2025 Performance Review', type: 'Appraisal', user: 'Lena Fischer', date: 'Dec 02, 2025', size: '850 KB', secure: true },
  ];
</script>

<svelte:head><title>Secure Documents — EmployPath</title></svelte:head>

<div style="background:var(--surface);padding:28px 32px 36px;position:relative;overflow:hidden;flex-shrink:0;border-bottom:1px solid var(--border);">
  <div style="position:relative;z-index:1;display:flex;align-items:flex-end;justify-content:space-between;flex-wrap:wrap;gap:12px;">
    <div>
      <span style="color:var(--accent);display:block;margin-bottom:8px;font-size:11px;font-weight:700;text-transform:uppercase;letter-spacing:.12em;">Secure Vault</span>
      <h1 style="font-family:'Instrument Serif',serif;font-size:clamp(20px,2.5vw,30px);color:var(--ink);line-height:1.1;letter-spacing:-.02em;">
        Employee <em style="color:var(--accent);">Documents</em>
      </h1>
      <p style="font-size:12px;color:var(--ink-muted);margin-top:4px;">Manage contracts, identifying legal documents, and private appraisals securely</p>
    </div>
    <div style="display:flex;gap:8px;">
      <button class="btn btn-accent" style="font-size:12px;padding:8px 14px;"><Upload size={14}/> Encrypt & Upload</button>
    </div>
  </div>
</div>

<div style="padding:20px 32px 48px;overflow-y:auto;flex:1;">
  <div class="mini-card" style="border-radius:var(--r-lg);">
    <div class="mini-card-title">Enterprise Digital Archive</div>
    
    <div style="display:flex;flex-direction:column;gap:12px;">
      {#each docs as d}
        <div style="padding:16px 20px;border:1px solid var(--border);border-radius:var(--r-md);background:var(--white);display:flex;align-items:center;justify-content:space-between;">
          <div style="display:flex;align-items:center;gap:16px;">
            <div style="width:40px;height:40px;background:var(--surface);border:1px solid var(--border);border-radius:8px;color:var(--ink-soft);display:flex;align-items:center;justify-content:center;"><FileText size={20}/></div>
            <div>
              <div style="display:flex;align-items:center;gap:8px;">
                <div style="font-size:14px;font-weight:700;color:var(--ink);">{d.name}</div>
                {#if d.secure}
                  <span style="display:inline-flex;align-items:center;gap:4px;font-size:10px;font-weight:700;color:#ef4444;background:#fef2f2;padding:2px 6px;border-radius:4px;"><ShieldAlert size={12}/> RESTRICTED</span>
                {/if}
              </div>
              <div style="font-size:11.5px;color:var(--ink-muted);margin-top:4px;">Belongs to <span style="font-weight:600;color:var(--ink-soft);">{d.user}</span> • {d.size}</div>
            </div>
          </div>
          
          <div style="display:flex;align-items:center;gap:24px;">
            <div style="text-align:right;">
              <div style="font-size:11px;color:var(--ink-soft);font-weight:600;text-transform:uppercase;">Category</div>
              <div style="font-size:12px;font-weight:600;color:var(--ink);margin-top:2px;">{d.type}</div>
            </div>
            <div style="text-align:right;">
              <div style="font-size:11px;color:var(--ink-soft);font-weight:600;text-transform:uppercase;">Uploaded</div>
              <div style="font-size:12px;font-weight:600;color:var(--ink);margin-top:2px;">{d.date}</div>
            </div>
            <div style="display:flex;align-items:center;gap:8px;">
              <button class="btn btn-ghost" style="padding:6px;color:var(--ink-muted);" title="Versions"><History size={16}/></button>
              <button class="btn btn-outline" style="padding:6px;color:var(--ink-soft);border-color:var(--border);" title="Download"><Download size={14}/></button>
            </div>
          </div>
        </div>
      {/each}
    </div>

  </div>
</div>
