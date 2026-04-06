<script lang="ts">
  import { DollarSign, Search, Coins, ArrowUpRight } from 'lucide-svelte';

  const profiles = [
    { name: 'Alex Torres', title: 'Senior Frontend Engineer', base: '$140,000', bonus: '$14,000 (10%)', equity: '4,000 RSU', status: 'Locked' },
    { name: 'Priya Sharma', title: 'Product Designer', base: '$115,000', bonus: '$8,000 (7%)', equity: '2,500 RSU', status: 'Pending Cycle' },
    { name: 'David Kim', title: 'Cloud Infrastructure Architect', base: '$165,000', bonus: '$24,750 (15%)', equity: '8,000 RSU', status: 'Locked' },
  ];
</script>

<svelte:head><title>Compensation Profiles — EmployPath</title></svelte:head>

<div style="background:var(--surface);padding:28px 32px 36px;position:relative;overflow:hidden;flex-shrink:0;border-bottom:1px solid var(--border);">
  <div style="position:relative;z-index:1;display:flex;align-items:flex-end;justify-content:space-between;flex-wrap:wrap;gap:12px;">
    <div>
      <span style="color:var(--accent);display:block;margin-bottom:8px;font-size:11px;font-weight:700;text-transform:uppercase;letter-spacing:.12em;">Financial Base</span>
      <h1 style="font-family:'Instrument Serif',serif;font-size:clamp(20px,2.5vw,30px);color:var(--ink);line-height:1.1;letter-spacing:-.02em;">
        Compensation <em style="color:var(--accent);">Profiles</em>
      </h1>
      <p style="font-size:12px;color:var(--ink-muted);margin-top:4px;">Manage exact salary constructs, bonus arrays, and total rewards calculations per user</p>
    </div>
    <div style="display:flex;gap:8px;">
      <div class="search-bar" style="background:var(--white);border:1px solid var(--border);border-radius:var(--r-md);display:flex;align-items:center;padding:0 12px;width:240px;">
        <Search size={14} color="var(--ink-soft)"/>
        <input type="text" placeholder="Search entity profiles..." style="border:none;outline:none;background:transparent;padding:10px;font-size:13px;width:100%;color:var(--ink);"/>
      </div>
    </div>
  </div>
</div>

<div style="padding:20px 32px 48px;overflow-y:auto;flex:1;">
  <div class="mini-card" style="border-radius:var(--r-lg);">
    <div class="mini-card-title">Employee Package Ledger</div>
    
    <table style="width:100%;border-collapse:collapse;font-size:12.5px;">
      <thead>
        <tr style="border-bottom:1px solid var(--border);">
          <th style="padding:12px 10px;text-align:left;font-size:10px;font-weight:700;text-transform:uppercase;color:var(--ink-muted);">Identity</th>
          <th style="padding:12px 10px;text-align:right;font-size:10px;font-weight:700;text-transform:uppercase;color:var(--ink-muted);">Base Package</th>
          <th style="padding:12px 10px;text-align:right;font-size:10px;font-weight:700;text-transform:uppercase;color:var(--ink-muted);">O.T.E. / Bonus</th>
          <th style="padding:12px 10px;text-align:right;font-size:10px;font-weight:700;text-transform:uppercase;color:var(--ink-muted);">Equity Position</th>
          <th style="padding:12px 10px;text-align:right;font-size:10px;font-weight:700;text-transform:uppercase;color:var(--ink-muted);">Actions</th>
        </tr>
      </thead>
      <tbody>
        {#each profiles as p}
          <tr style="border-bottom:1px solid var(--border);transition:all .2s;" class="hover-row">
            <td style="padding:16px 10px;">
              <div style="display:flex;align-items:center;gap:12px;">
                <div style="width:36px;height:36px;border-radius:8px;background:var(--surface);display:flex;align-items:center;justify-content:center;color:var(--ink);font-weight:700;">{p.name.charAt(0)}</div>
                <div>
                  <div style="font-weight:600;color:var(--ink);">{p.name}</div>
                  <div style="font-size:11px;color:var(--ink-soft);margin-top:2px;">{p.title}</div>
                </div>
              </div>
            </td>
            <td style="padding:16px 10px;text-align:right;font-weight:700;color:var(--ink);font-size:14px;">{p.base}</td>
            <td style="padding:16px 10px;text-align:right;color:var(--ink-soft);">{p.bonus}</td>
            <td style="padding:16px 10px;text-align:right;font-weight:600;color:var(--ink-soft);">
              <span style="display:inline-flex;align-items:center;gap:4px;background:rgba(16,185,129,.1);color:var(--accent);padding:2px 8px;border-radius:100px;font-size:11px;"><Coins size={12}/> {p.equity}</span>
            </td>
            <td style="padding:16px 10px;text-align:right;">
              <button class="btn btn-ghost" style="padding:6px;color:var(--ink-muted);"><ArrowUpRight size={16}/></button>
            </td>
          </tr>
        {/each}
      </tbody>
    </table>
  </div>
</div>
