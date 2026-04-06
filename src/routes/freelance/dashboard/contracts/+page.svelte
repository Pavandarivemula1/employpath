<script lang="ts">
  import { FileCheck2 } from 'lucide-svelte';
  const contracts = [
    { id: 'EP-C-881', project: 'Cloud Migration Strategy',    freelancer: 'Vikram Patel',   value: '₹4,50,000', type: 'Fixed Price', expires: 'Apr 12, 2026', action: 'Awaiting Signature' },
    { id: 'EP-C-880', project: 'SEO & Content Strategy',      freelancer: 'Meera Joshi',    value: '₹60,000',   type: 'Hourly',      expires: 'Apr 10, 2026', action: 'Client Review' },
    { id: 'EP-C-879', project: 'Cybersecurity Audit',         freelancer: 'James Okoro',    value: '₹2,20,000', type: 'Fixed Price', expires: 'Apr 9, 2026',  action: 'Awaiting Signature' },
    { id: 'EP-C-878', project: 'React Native App Build',      freelancer: 'Divya Agarwal',  value: '₹1,85,000', type: 'Milestone',   expires: 'Apr 8, 2026',  action: 'Legal Review' },
  ];
  const ac: Record<string,string> = { 'Awaiting Signature':'#d97706', 'Client Review':'#2563eb', 'Legal Review':'#7c3aed' };
</script>
<svelte:head><title>Pending Contracts — Freelance Marketplace</title></svelte:head>

<div style="background:var(--surface);padding:28px 32px 36px;flex-shrink:0;border-bottom:1px solid var(--border);">
  <span style="color:#7c3aed;display:block;margin-bottom:8px;font-size:11px;font-weight:700;text-transform:uppercase;letter-spacing:.12em;">Dashboard</span>
  <h1 style="font-family:'Instrument Serif',serif;font-size:clamp(20px,2.5vw,30px);color:var(--ink);letter-spacing:-.02em;">Pending <em style="color:#7c3aed;">Contracts</em></h1>
  <p style="font-size:12px;color:var(--ink-muted);margin-top:4px;">Contracts awaiting signature, legal review, or client approval before activation</p>
</div>

<div style="padding:20px 32px 48px;overflow-y:auto;flex:1;">
  <div style="background:#fffbeb;border:1px solid #fde68a;border-radius:var(--r);padding:14px 18px;margin-bottom:18px;font-size:12.5px;color:#92400e;font-weight:600;">
    ⚠ {contracts.length} contracts require action before their expiry dates.
  </div>
  <div class="mini-card" style="border-radius:var(--r-lg);">
    <div class="mini-card-title" style="font-size:13px;font-weight:700;margin-bottom:14px;display:flex;align-items:center;gap:8px;"><FileCheck2 size={15} style="color:#7c3aed;"/> Pending Contracts</div>
    <table style="width:100%;border-collapse:collapse;font-size:12.5px;">
      <thead>
        <tr style="border-bottom:1px solid var(--border);">
          {#each ['Contract ID','Project','Freelancer','Value','Type','Expires','Status'] as h}
            <th style="padding:8px 10px;text-align:left;font-size:10px;font-weight:700;text-transform:uppercase;color:var(--ink-muted);">{h}</th>
          {/each}
        </tr>
      </thead>
      <tbody>
        {#each contracts as c}
          <tr style="border-bottom:1px solid var(--border);" class="hover-row">
            <td style="padding:12px 10px;font-family:monospace;font-size:11px;color:var(--ink-muted);">{c.id}</td>
            <td style="padding:12px 10px;font-weight:600;color:var(--ink);">{c.project}</td>
            <td style="padding:12px 10px;color:var(--ink-soft);">{c.freelancer}</td>
            <td style="padding:12px 10px;font-weight:700;color:var(--ink);">{c.value}</td>
            <td style="padding:12px 10px;color:var(--ink-muted);">{c.type}</td>
            <td style="padding:12px 10px;color:#ef4444;font-weight:600;font-size:11px;">{c.expires}</td>
            <td style="padding:12px 10px;"><span style="background:{ac[c.action]}18;color:{ac[c.action]};font-size:10px;font-weight:700;padding:3px 8px;border-radius:100px;">{c.action}</span></td>
          </tr>
        {/each}
      </tbody>
    </table>
  </div>
</div>
