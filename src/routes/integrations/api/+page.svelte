<script lang="ts">
  import { Webhook, Key, CodeXml, Copy } from 'lucide-svelte';

  const keys = [
    { name: 'Production Data Warehouse Feed', prefix: 'ep_live_8f3a...', created: 'Aug 14, 2026', scope: 'Read Only' },
    { name: 'Internal QA Testing Suite', prefix: 'ep_test_2b9c...', created: 'Oct 02, 2026', scope: 'Read / Write' },
  ];
</script>

<svelte:head><title>Developer API — EmployPath</title></svelte:head>

<div style="background:var(--surface);padding:28px 32px 36px;position:relative;overflow:hidden;flex-shrink:0;border-bottom:1px solid var(--border);">
  <div style="position:relative;z-index:1;display:flex;align-items:flex-end;justify-content:space-between;flex-wrap:wrap;gap:12px;">
    <div>
      <span style="color:var(--accent);display:block;margin-bottom:8px;font-size:11px;font-weight:700;text-transform:uppercase;letter-spacing:.12em;">Endpoint Architecture</span>
      <h1 style="font-family:'Instrument Serif',serif;font-size:clamp(20px,2.5vw,30px);color:var(--ink);line-height:1.1;letter-spacing:-.02em;">
        Developer <em style="color:var(--accent);">API Access</em>
      </h1>
      <p style="font-size:12px;color:var(--ink-muted);margin-top:4px;">Generate cryptographic bearer tokens allowing custom code to hit the primary graph programmatically</p>
    </div>
    <div style="display:flex;gap:8px;">
      <button class="btn btn-accent" style="font-size:12px;padding:8px 14px;"><Key size={14}/> Mint New Bearer Token</button>
    </div>
  </div>
</div>

<div style="padding:20px 32px 48px;overflow-y:auto;flex:1;">
  <div class="mini-card" style="border-radius:var(--r-lg);">
    <div class="mini-card-title"><CodeXml size={16}/> Active Authentication Keys</div>
    
    <table style="width:100%;border-collapse:collapse;font-size:12.5px;">
      <thead>
        <tr style="border-bottom:1px solid var(--border);">
          <th style="padding:12px 10px;text-align:left;font-size:10px;font-weight:700;text-transform:uppercase;color:var(--ink-muted);">Key Label / Application</th>
          <th style="padding:12px 10px;text-align:left;font-size:10px;font-weight:700;text-transform:uppercase;color:var(--ink-muted);">Token Prefix Hash</th>
          <th style="padding:12px 10px;text-align:left;font-size:10px;font-weight:700;text-transform:uppercase;color:var(--ink-muted);">Granted Scope Rule</th>
          <th style="padding:12px 10px;text-align:right;"></th>
        </tr>
      </thead>
      <tbody>
        {#each keys as k}
          <tr style="border-bottom:1px solid var(--border);transition:all .2s;" class="hover-row">
            <td style="padding:16px 10px;">
              <div style="font-weight:700;color:var(--ink);font-size:13px;">{k.name}</div>
              <div style="font-size:11px;color:var(--ink-soft);margin-top:2px;">Minted: {k.created}</div>
            </td>
            <td style="padding:16px 10px;font-family:monospace;font-weight:600;color:var(--ink-soft);">{k.prefix}</td>
            <td style="padding:16px 10px;">
              <div style="display:inline-flex;font-size:11px;font-weight:700;color:{k.scope.includes('Write')?'#ef4444':'var(--accent)'};background:var(--surface);border:1px solid var(--border);padding:4px 8px;border-radius:4px;">
                {k.scope}
              </div>
            </td>
            <td style="padding:16px 10px;text-align:right;">
              <button class="btn btn-outline" style="padding:6px 12px;font-size:11px;background:white;"><Copy size={14}/> Copy Key ID</button>
            </td>
          </tr>
        {/each}
      </tbody>
    </table>

  </div>

  <div class="mini-card" style="border-radius:var(--r-lg);margin-top:24px;background:#f0f9ff;border-color:#bae6fd;">
    <div class="mini-card-title" style="color:#0369a1;border-bottom:1px solid #bae6fd;"><Webhook size={16}/> Base URL Documentation</div>
    <div style="padding-top:16px;">
      <div style="font-family:monospace;font-size:13px;color:#0284c7;background:white;padding:12px;border:1px dashed #7dd3fc;border-radius:var(--r-md);margin-bottom:12px;">
        https://api.employpath.com/v1/core/
      </div>
      <button class="btn btn-outline" style="color:#0369a1;border-color:#7dd3fc;background:white;font-size:12px;">View Comprehensive Swagger Docs</button>
    </div>
  </div>
</div>
