<script lang="ts">
  const statuses = [
    { project:'Cloud Migration Strategy',    freelancer:'Vikram Patel',  status:'Negotiating', updated:'Apr 5' },
    { project:'SEO & Content Strategy',      freelancer:'Tanya Singh',   status:'Shortlisted', updated:'Apr 4' },
    { project:'React Native App Build',      freelancer:'Dhruv Kapoor',  status:'Under Review',updated:'Apr 6' },
    { project:'Cybersecurity Audit',         freelancer:'James Okoro',   status:'Accepted',    updated:'Apr 3' },
    { project:'Data Viz Dashboard',          freelancer:'Priya Nair',    status:'Rejected',    updated:'Apr 2' },
  ];
  const sc: Record<string,string> = { Negotiating:'#7c3aed', Shortlisted:'#2563eb', 'Under Review':'#d97706', Accepted:'#10b981', Rejected:'#ef4444' };
</script>
<svelte:head><title>Proposal Status — Freelance Marketplace</title></svelte:head>
<div style="background:var(--surface);padding:28px 32px 36px;flex-shrink:0;border-bottom:1px solid var(--border);">
  <span style="color:#7c3aed;display:block;margin-bottom:8px;font-size:11px;font-weight:700;text-transform:uppercase;letter-spacing:.12em;">Proposals</span>
  <h1 style="font-family:'Instrument Serif',serif;font-size:clamp(20px,2.5vw,30px);color:var(--ink);letter-spacing:-.02em;">Proposal <em style="color:#7c3aed;">Status</em></h1>
</div>
<div style="padding:20px 32px 48px;overflow-y:auto;flex:1;">
  <div class="mini-card" style="border-radius:var(--r-lg);">
    <table style="width:100%;border-collapse:collapse;font-size:12.5px;">
      <thead><tr style="border-bottom:1px solid var(--border);">{#each ['Project','Freelancer','Status','Last Updated'] as h}<th style="padding:8px 10px;text-align:left;font-size:10px;font-weight:700;text-transform:uppercase;color:var(--ink-muted);">{h}</th>{/each}</tr></thead>
      <tbody>
        {#each statuses as s}
          <tr style="border-bottom:1px solid var(--border);" class="hover-row">
            <td style="padding:14px 10px;font-weight:700;color:var(--ink);">{s.project}</td>
            <td style="padding:14px 10px;color:var(--ink-soft);">{s.freelancer}</td>
            <td style="padding:14px 10px;"><span style="background:{sc[s.status]}18;color:{sc[s.status]};font-size:10px;font-weight:700;padding:3px 8px;border-radius:100px;">{s.status}</span></td>
            <td style="padding:14px 10px;color:var(--ink-muted);font-size:11px;">{s.updated}</td>
          </tr>
        {/each}
      </tbody>
    </table>
  </div>
</div>
