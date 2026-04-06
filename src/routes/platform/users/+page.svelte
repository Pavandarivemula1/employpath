<script lang="ts">
  import { UsersRound, Search, ShieldCheck } from 'lucide-svelte';

  const globalUsers = [
    { auth: 'user_4f92a1...', email: 'ceo@acme.global', org: 'Acme Global', status: 'MFA Verified' },
    { auth: 'user_1b88e1...', email: 'richard@piedpiper.com', org: 'PiedPiper', status: 'Pending OAuth' },
  ];
</script>

<svelte:head><title>Global Users — EmployPath</title></svelte:head>

<div style="background:var(--surface);padding:28px 32px 36px;position:relative;overflow:hidden;flex-shrink:0;border-bottom:1px solid var(--border);">
  <div style="position:relative;z-index:1;display:flex;align-items:flex-end;justify-content:space-between;flex-wrap:wrap;gap:12px;">
    <div>
      <span style="color:var(--accent);display:block;margin-bottom:8px;font-size:11px;font-weight:700;text-transform:uppercase;letter-spacing:.12em;">Root Authentication Matrix</span>
      <h1 style="font-family:'Instrument Serif',serif;font-size:clamp(20px,2.5vw,30px);color:var(--ink);line-height:1.1;letter-spacing:-.02em;">
        Global User <em style="color:var(--accent);">Management</em>
      </h1>
      <p style="font-size:12px;color:var(--ink-muted);margin-top:4px;">Cross-tenant database parsing 284,000 specific login identies unattached to respective organization nodes</p>
    </div>
    <div style="position:relative;width:280px;">
      <div style="position:absolute;left:12px;top:50%;transform:translateY(-50%);color:var(--ink-muted);"><Search size={14}/></div>
      <input type="text" placeholder="Global UUID Search..." style="width:100%;padding:8px 12px 8px 32px;font-size:12px;border-radius:4px;border:1px solid var(--border);outline:none;font-family:monospace;" />
    </div>
  </div>
</div>

<div style="padding:20px 32px 48px;overflow-y:auto;flex:1;">
  <div class="mini-card" style="border-radius:var(--r-lg);">
    <div class="mini-card-title"><UsersRound size={16}/> Omniscient Identity Store</div>
    
    <table style="width:100%;border-collapse:collapse;font-size:12.5px;">
      <thead>
        <tr style="border-bottom:1px solid var(--border);">
          <th style="padding:12px 10px;text-align:left;font-size:10px;font-weight:700;text-transform:uppercase;color:var(--ink-muted);">Root UUID String</th>
          <th style="padding:12px 10px;text-align:left;font-size:10px;font-weight:700;text-transform:uppercase;color:var(--ink-muted);">Attached Tenant Map</th>
          <th style="padding:12px 10px;text-align:left;font-size:10px;font-weight:700;text-transform:uppercase;color:var(--ink-muted);">Cryptographic State</th>
        </tr>
      </thead>
      <tbody>
        {#each globalUsers as u}
          <tr style="border-bottom:1px solid var(--border);transition:all .2s;" class="hover-row">
            <td style="padding:16px 10px;">
              <div style="font-family:monospace;font-weight:700;color:var(--ink);font-size:12px;">{u.auth}</div>
              <div style="font-size:11.5px;color:var(--ink-soft);font-weight:600;margin-top:2px;">{u.email}</div>
            </td>
            <td style="padding:16px 10px;font-weight:600;color:var(--ink);">{u.org}</td>
            <td style="padding:16px 10px;">
              <span style="font-size:11px;font-weight:700;color:{u.status.includes('Verified')?'#16a34a':'var(--ink-soft)'};display:inline-flex;align-items:center;gap:4px;">
                 {#if u.status.includes('Verified')} <ShieldCheck size={12}/> {/if} {u.status}
              </span>
            </td>
          </tr>
        {/each}
      </tbody>
    </table>
  </div>
</div>
