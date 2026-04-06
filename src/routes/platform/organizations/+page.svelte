<script lang="ts">
  import { Building2, Settings2, ShieldOff, LogIn } from 'lucide-svelte';

  const tenants = [
    { name: 'Acme Global Manufacturing', slug: 'acme', seats: '14,281', status: 'Active', mrr: '$124,000' },
    { name: 'Hooli Cloud Solutions', slug: 'hooli-corp', seats: '2,109', status: 'Active', mrr: '$45,000' },
    { name: 'PiedPiper Compression', slug: 'piedpiper', seats: '14', status: 'Trial Expiring', mrr: '$0' },
  ];
</script>

<svelte:head><title>Tenant Organizations — EmployPath</title></svelte:head>

<div style="background:var(--surface);padding:28px 32px 36px;position:relative;overflow:hidden;flex-shrink:0;border-bottom:1px solid var(--border);">
  <div style="position:relative;z-index:1;display:flex;align-items:flex-end;justify-content:space-between;flex-wrap:wrap;gap:12px;">
    <div>
      <span style="color:var(--accent);display:block;margin-bottom:8px;font-size:11px;font-weight:700;text-transform:uppercase;letter-spacing:.12em;">Corporate Directory</span>
      <h1 style="font-family:'Instrument Serif',serif;font-size:clamp(20px,2.5vw,30px);color:var(--ink);line-height:1.1;letter-spacing:-.02em;">
        Organization <em style="color:var(--accent);">Management</em>
      </h1>
      <p style="font-size:12px;color:var(--ink-muted);margin-top:4px;">Master list mapping every distinct tenant corporate database running within the software</p>
    </div>
  </div>
</div>

<div style="padding:20px 32px 48px;overflow-y:auto;flex:1;">
  <div class="mini-card" style="border-radius:var(--r-lg);">
    <div class="mini-card-title"><Building2 size={16}/> Configured Tenants</div>
    
    <table style="width:100%;border-collapse:collapse;font-size:12.5px;">
      <thead>
        <tr style="border-bottom:1px solid var(--border);">
          <th style="padding:12px 10px;text-align:left;font-size:10px;font-weight:700;text-transform:uppercase;color:var(--ink-muted);">Organization Tenant</th>
          <th style="padding:12px 10px;text-align:left;font-size:10px;font-weight:700;text-transform:uppercase;color:var(--ink-muted);">Current Block</th>
          <th style="padding:12px 10px;text-align:left;font-size:10px;font-weight:700;text-transform:uppercase;color:var(--ink-muted);">Revenue State</th>
          <th style="padding:12px 10px;text-align:right;">Admin Actions</th>
        </tr>
      </thead>
      <tbody>
        {#each tenants as t}
          <tr style="border-bottom:1px solid var(--border);transition:all .2s;" class="hover-row">
            <td style="padding:16px 10px;">
              <div style="font-weight:700;color:var(--ink);font-size:13px;">{t.name}</div>
              <div style="font-size:11px;color:var(--ink-soft);font-family:monospace;margin-top:2px;">employpath.com/{t.slug}</div>
            </td>
            <td style="padding:16px 10px;">
              <div style="font-size:13px;font-weight:700;color:var(--ink);">{t.seats} Users</div>
              <div style="font-size:11px;color:{t.status.includes('Active')?'#16a34a':'#d97706'};font-weight:600;margin-top:2px;">{t.status}</div>
            </td>
            <td style="padding:16px 10px;font-weight:700;color:var(--ink);font-family:'Instrument Serif',serif;font-size:16px;">
              {t.mrr} <span style="font-family:inter,sans-serif;font-weight:600;color:var(--ink-soft);font-size:10px;vertical-align:bottom;text-transform:uppercase;">/mo</span>
            </td>
            <td style="padding:16px 10px;text-align:right;display:flex;justify-content:flex-end;gap:8px;">
              <button class="btn btn-outline" style="padding:6px;background:white;" title="Configure Routing"><Settings2 size={14}/></button>
              <button class="btn btn-outline" style="padding:6px;background:white;" title="Assume Identity"><LogIn size={14}/></button>
              <button class="btn btn-outline" style="padding:6px;background:#fef2f2;border-color:#fecaca;color:#ef4444;" title="Suspend Org"><ShieldOff size={14}/></button>
            </td>
          </tr>
        {/each}
      </tbody>
    </table>
  </div>
</div>
