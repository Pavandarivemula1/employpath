<script lang="ts">
  import { FolderLock, File, Lock, Download, EyeOff } from 'lucide-svelte';

  const docs = [
    { title: 'Standard Bilateral NDA (Template)', type: 'Confidentiality', access: 'HR & Legal Only', size: '45 KB' },
    { title: 'Intellectual Property Assignment', type: 'IP Transfer', access: 'Global Read', size: '112 KB' },
    { title: 'Termination Release Form', type: 'Separation', access: 'Strictly Restricted', size: '28 KB' },
  ];
</script>

<svelte:head><title>Legal Documents — EmployPath</title></svelte:head>

<div style="background:var(--surface);padding:28px 32px 36px;position:relative;overflow:hidden;flex-shrink:0;border-bottom:1px solid var(--border);">
  <div style="position:relative;z-index:1;display:flex;align-items:flex-end;justify-content:space-between;flex-wrap:wrap;gap:12px;">
    <div>
      <span style="color:var(--accent);display:block;margin-bottom:8px;font-size:11px;font-weight:700;text-transform:uppercase;letter-spacing:.12em;">Entity Data Vault</span>
      <h1 style="font-family:'Instrument Serif',serif;font-size:clamp(20px,2.5vw,30px);color:var(--ink);line-height:1.1;letter-spacing:-.02em;">
        Legal <em style="color:var(--accent);">Documents</em>
      </h1>
      <p style="font-size:12px;color:var(--ink-muted);margin-top:4px;">Secure internal repository mapped with extremely tight Role Framework encryption logic</p>
    </div>
  </div>
</div>

<div style="padding:20px 32px 48px;overflow-y:auto;flex:1;">
  <div class="mini-card" style="border-radius:var(--r-lg);">
    <div class="mini-card-title">Encrypted Storage Repository</div>
    
    <table style="width:100%;border-collapse:collapse;font-size:12.5px;">
      <thead>
        <tr style="border-bottom:1px solid var(--border);">
          <th style="padding:12px 10px;text-align:left;font-size:10px;font-weight:700;text-transform:uppercase;color:var(--ink-muted);">Document Descriptor</th>
          <th style="padding:12px 10px;text-align:left;font-size:10px;font-weight:700;text-transform:uppercase;color:var(--ink-muted);">Classification</th>
          <th style="padding:12px 10px;text-align:left;font-size:10px;font-weight:700;text-transform:uppercase;color:var(--ink-muted);">Clearance Required</th>
          <th style="padding:12px 10px;text-align:right;"></th>
        </tr>
      </thead>
      <tbody>
        {#each docs as d}
          <tr style="border-bottom:1px solid var(--border);transition:all .2s;" class="hover-row">
            <td style="padding:16px 10px;">
              <div style="display:flex;align-items:center;gap:12px;">
                <div style="width:36px;height:36px;border-radius:8px;background:var(--surface);display:flex;align-items:center;justify-content:center;color:var(--ink-soft);"><File size={16}/></div>
                <div>
                  <div style="font-weight:700;color:var(--ink);font-size:13px;">{d.title}</div>
                  <div style="font-size:11px;color:var(--ink-soft);margin-top:2px;">Size: {d.size}</div>
                </div>
              </div>
            </td>
            <td style="padding:16px 10px;font-weight:600;color:var(--ink-soft);">{d.type}</td>
            <td style="padding:16px 10px;font-weight:600;">
              {#if d.access.includes('Restricted')}
                <span style="display:inline-flex;align-items:center;gap:4px;background:#fef2f2;color:#ef4444;border:1px solid #fecaca;padding:4px 8px;border-radius:100px;font-size:10px;text-transform:uppercase;"><EyeOff size={12}/> {d.access}</span>
              {:else}
                <span style="display:inline-flex;align-items:center;gap:4px;background:var(--surface);color:var(--ink-muted);border:1px solid var(--border);padding:4px 8px;border-radius:100px;font-size:10px;text-transform:uppercase;"><Lock size={12}/> {d.access}</span>
              {/if}
            </td>
            <td style="padding:16px 10px;text-align:right;">
              <button class="btn btn-outline" style="padding:6px 12px;font-size:11px;"><Download size={14}/> Dump PDF</button>
            </td>
          </tr>
        {/each}
      </tbody>
    </table>
  </div>
</div>
