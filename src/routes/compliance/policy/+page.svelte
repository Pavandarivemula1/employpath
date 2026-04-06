<script lang="ts">
  import { FileText, Plus, FileEdit, ArchiveRestore, RefreshCcw } from 'lucide-svelte';

  const policies = [
    { title: 'Global Code of Conduct', version: 'v3.2', updated: 'Jan 01, 2026', requiresSig: true, signed: '1,120 / 1,200' },
    { title: 'Remote Work Data Security', version: 'v1.4', updated: 'Mar 15, 2025', requiresSig: false, signed: 'N/A' },
    { title: 'Anti-Harassment & Discrimination', version: 'v4.0', updated: 'Feb 10, 2026', requiresSig: true, signed: '1,190 / 1,200' },
  ];
</script>

<svelte:head><title>Policy Management — EmployPath</title></svelte:head>

<div style="background:var(--surface);padding:28px 32px 36px;position:relative;overflow:hidden;flex-shrink:0;border-bottom:1px solid var(--border);">
  <div style="position:relative;z-index:1;display:flex;align-items:flex-end;justify-content:space-between;flex-wrap:wrap;gap:12px;">
    <div>
      <span style="color:var(--accent);display:block;margin-bottom:8px;font-size:11px;font-weight:700;text-transform:uppercase;letter-spacing:.12em;">Internal Doctrine</span>
      <h1 style="font-family:'Instrument Serif',serif;font-size:clamp(20px,2.5vw,30px);color:var(--ink);line-height:1.1;letter-spacing:-.02em;">
        Policy <em style="color:var(--accent);">Management</em>
      </h1>
      <p style="font-size:12px;color:var(--ink-muted);margin-top:4px;">Draft, version control, and force global digital signatures on company bylaws</p>
    </div>
    <div style="display:flex;gap:8px;">
      <button class="btn btn-accent" style="font-size:12px;padding:8px 14px;"><Plus size={14}/> Draft New Policy</button>
    </div>
  </div>
</div>

<div style="padding:20px 32px 48px;overflow-y:auto;flex:1;">
  <div class="mini-card" style="border-radius:var(--r-lg);">
    <div class="mini-card-title">Corporate Handbook Base</div>
    
    <div style="display:grid;grid-template-columns:repeat(auto-fit, minmax(350px, 1fr));gap:20px;">
      {#each policies as p}
        <div style="padding:20px;border:1px solid var(--border);border-radius:var(--r-md);background:var(--white);position:relative;">
          <div style="display:flex;justify-content:space-between;align-items:flex-start;margin-bottom:16px;">
            <div style="display:flex;align-items:center;gap:12px;">
              <div style="width:36px;height:36px;border-radius:8px;background:var(--surface);color:var(--accent);display:flex;align-items:center;justify-content:center;border:1px solid var(--border);"><FileText size={18}/></div>
              <div>
                <div style="font-size:14px;font-weight:700;color:var(--ink);">{p.title}</div>
                <div style="font-size:11.5px;font-weight:600;color:var(--ink-soft);text-transform:uppercase;margin-top:2px;">Revision {p.version} • {p.updated}</div>
              </div>
            </div>
          </div>

          <div style="background:#f8fafc;border:1px dashed var(--border);border-radius:var(--r-sm);padding:16px;margin-bottom:16px;display:flex;justify-content:space-between;align-items:center;">
            {#if p.requiresSig}
              <div>
                <div style="font-size:10px;font-weight:700;color:#b91c1c;text-transform:uppercase;">Signature Required Status</div>
                <div style="font-size:14px;font-weight:700;color:var(--ink);margin-top:2px;">{p.signed} Collected</div>
              </div>
              <button class="btn btn-outline" style="font-size:11px;padding:4px 8px;border-color:#fca5a5;color:#b91c1c;"><RefreshCcw size={12}/> Chase Missing</button>
            {:else}
              <div>
                <div style="font-size:10px;font-weight:700;color:var(--ink-muted);text-transform:uppercase;">Signature Enforcement</div>
                <div style="font-size:13px;font-weight:600;color:var(--ink-soft);margin-top:2px;">Read-Only Context</div>
              </div>
            {/if}
          </div>

          <div style="display:flex;gap:8px;">
            <button class="btn btn-outline" style="width:100%;justify-content:center;font-size:11.5px;"><FileEdit size={14}/> Edit Markdown</button>
            <button class="btn btn-ghost" style="padding:8px;color:var(--ink-muted);" title="Versions"><ArchiveRestore size={16}/></button>
          </div>
        </div>
      {/each}
    </div>
  </div>
</div>
