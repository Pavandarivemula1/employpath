<script lang="ts">
  import { Store, Plus, Search } from 'lucide-svelte';

  const marketplace = [
    { name: 'Gusto Sync', vendor: 'Gusto Inc.', verified: true },
    { name: 'Lattice Goals', vendor: 'Lattice', verified: true },
    { name: 'Custom Jira Parser', vendor: 'Internal Scripting', verified: false },
  ];
</script>

<svelte:head><title>App Store Core — EmployPath</title></svelte:head>

<div style="background:var(--surface);padding:28px 32px 36px;position:relative;overflow:hidden;flex-shrink:0;border-bottom:1px solid var(--border);">
  <div style="position:relative;z-index:1;display:flex;align-items:flex-end;justify-content:space-between;flex-wrap:wrap;gap:12px;">
    <div>
      <span style="color:var(--accent);display:block;margin-bottom:8px;font-size:11px;font-weight:700;text-transform:uppercase;letter-spacing:.12em;">Ecosystem Verification</span>
      <h1 style="font-family:'Instrument Serif',serif;font-size:clamp(20px,2.5vw,30px);color:var(--ink);line-height:1.1;letter-spacing:-.02em;">
        Marketplace & <em style="color:var(--accent);">Apps</em>
      </h1>
      <p style="font-size:12px;color:var(--ink-muted);margin-top:4px;">Approve or reject third-party developers hoping to publish plugins onto the core store</p>
    </div>
    <div style="display:flex;gap:8px;">
      <button class="btn btn-accent" style="font-size:12px;padding:8px 14px;"><Plus size={14}/> Submit 1P Integration</button>
    </div>
  </div>
</div>

<div style="padding:20px 32px 48px;overflow-y:auto;flex:1;">
  <div class="mini-card" style="border-radius:var(--r-lg);">
    <div class="mini-card-title"><Store size={16}/> Marketplace Database Code Listing</div>
    
    <table style="width:100%;border-collapse:collapse;font-size:12.5px;">
      <thead>
        <tr style="border-bottom:1px solid var(--border);">
          <th style="padding:12px 10px;text-align:left;font-size:10px;font-weight:700;text-transform:uppercase;color:var(--ink-muted);">App Manifest Name</th>
          <th style="padding:12px 10px;text-align:left;font-size:10px;font-weight:700;text-transform:uppercase;color:var(--ink-muted);">Developer Entity</th>
          <th style="padding:12px 10px;text-align:left;font-size:10px;font-weight:700;text-transform:uppercase;color:var(--ink-muted);">Audit Quality</th>
          <th style="padding:12px 10px;text-align:right;">Global Control</th>
        </tr>
      </thead>
      <tbody>
        {#each marketplace as m}
          <tr style="border-bottom:1px solid var(--border);transition:all .2s;" class="hover-row">
            <td style="padding:16px 10px;font-weight:700;color:var(--ink);">{m.name}</td>
            <td style="padding:16px 10px;font-weight:600;color:var(--ink-soft);">{m.vendor}</td>
            <td style="padding:16px 10px;">
              {#if m.verified}
                <span style="font-size:11px;font-weight:700;color:#16a34a;background:#dcfce7;padding:4px 8px;border-radius:4px;">Verified Clean</span>
              {:else}
                <span style="font-size:11px;font-weight:700;color:#d97706;background:#fef3c7;padding:4px 8px;border-radius:4px;">Manual Code Audit Reqd</span>
              {/if}
            </td>
            <td style="padding:16px 10px;text-align:right;">
             {#if m.verified}
               <button class="btn btn-outline" style="font-size:11.5px;padding:6px 12px;background:#fef2f2;border-color:#fecaca;color:#ef4444;">Delist App</button>
             {:else}
               <button class="btn btn-outline" style="font-size:11.5px;padding:6px 12px;background:var(--white);">Start Code Audit</button>
             {/if}
            </td>
          </tr>
        {/each}
      </tbody>
    </table>
  </div>
</div>
