<script lang="ts">
  import { Link, CheckSquare, XSquare, Settings2, Trash2 } from 'lucide-svelte';

  const apps = [
    { title: 'Slack Enterprise Grid', scope: 'Chat, Notifications, Polls', active: true },
    { title: 'Google Workspace', scope: 'SSO, Calendar Sync, Directory', active: true },
    { title: 'DocuSign API', scope: 'Legal Contracts, Offer Letters', active: false },
  ];
</script>

<svelte:head><title>Connected Apps — EmployPath</title></svelte:head>

<div style="background:var(--surface);padding:28px 32px 36px;position:relative;overflow:hidden;flex-shrink:0;border-bottom:1px solid var(--border);">
  <div style="position:relative;z-index:1;display:flex;align-items:flex-end;justify-content:space-between;flex-wrap:wrap;gap:12px;">
    <div>
      <span style="color:var(--accent);display:block;margin-bottom:8px;font-size:11px;font-weight:700;text-transform:uppercase;letter-spacing:.12em;">Active Adapters</span>
      <h1 style="font-family:'Instrument Serif',serif;font-size:clamp(20px,2.5vw,30px);color:var(--ink);line-height:1.1;letter-spacing:-.02em;">
        Connected <em style="color:var(--accent);">Applications</em>
      </h1>
      <p style="font-size:12px;color:var(--ink-muted);margin-top:4px;">Manage specific OAuth bindings, scope thresholds, and active permission grids for external tools</p>
    </div>
  </div>
</div>

<div style="padding:20px 32px 48px;overflow-y:auto;flex:1;">
  <div class="mini-card" style="border-radius:var(--r-lg);">
    <div class="mini-card-title"><Link size={16}/> Permitted Adapters</div>
    
    <table style="width:100%;border-collapse:collapse;font-size:12.5px;">
      <thead>
        <tr style="border-bottom:1px solid var(--border);">
          <th style="padding:12px 10px;text-align:left;font-size:10px;font-weight:700;text-transform:uppercase;color:var(--ink-muted);">App Service</th>
          <th style="padding:12px 10px;text-align:left;font-size:10px;font-weight:700;text-transform:uppercase;color:var(--ink-muted);">Granted Scope Array</th>
          <th style="padding:12px 10px;text-align:left;font-size:10px;font-weight:700;text-transform:uppercase;color:var(--ink-muted);">Connection Status</th>
          <th style="padding:12px 10px;text-align:right;"></th>
        </tr>
      </thead>
      <tbody>
        {#each apps as a}
          <tr style="border-bottom:1px solid var(--border);transition:all .2s;" class="hover-row">
            <td style="padding:16px 10px;font-weight:700;color:var(--ink);">{a.title}</td>
            <td style="padding:16px 10px;font-weight:600;color:var(--ink-soft);">{a.scope}</td>
            <td style="padding:16px 10px;">
              <div style="display:inline-flex;align-items:center;gap:6px;font-size:11px;font-weight:700;color:{a.active?'#16a34a':'var(--ink-muted)'};background:{a.active?'#dcfce7':'var(--surface)'};padding:4px 8px;border-radius:4px;border:1px solid {a.active?'#bbf7d0':'var(--border)'};">
                {#if a.active} <CheckSquare size={12}/> Connected {:else} <XSquare size={12}/> Paused {/if}
              </div>
            </td>
            <td style="padding:16px 10px;text-align:right;display:flex;justify-content:flex-end;gap:8px;">
              <button class="btn btn-outline" style="padding:6px;background:white;"><Settings2 size={14}/></button>
              <button class="btn btn-outline" style="padding:6px;background:#fef2f2;border-color:#fecaca;color:#ef4444;"><Trash2 size={14}/></button>
            </td>
          </tr>
        {/each}
      </tbody>
    </table>
  </div>
</div>
