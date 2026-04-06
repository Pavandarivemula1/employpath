<script lang="ts">
  import { Plus, Search } from 'lucide-svelte';
  const projects = [
    { name: 'Mobile App Redesign',      cat: 'Design',    budget: '₹1,20,000', btype: 'Fixed',   proposals: 7,  posted: 'Apr 3', status: 'Open' },
    { name: 'Backend API Development',  cat: 'Web Dev',   budget: '₹2,50/hr',  btype: 'Hourly',  proposals: 4,  posted: 'Apr 4', status: 'Open' },
    { name: 'Cloud Migration Strategy', cat: 'DevOps',    budget: '₹4,50,000', btype: 'Fixed',   proposals: 12, posted: 'Apr 1', status: 'Hiring' },
    { name: 'Data Visualization Dashboard', cat:'Data',   budget: '₹90,000',   btype: 'Fixed',   proposals: 3,  posted: 'Apr 5', status: 'Open' },
    { name: 'Security Penetration Test',cat: 'Security',  budget: '₹1,75,000', btype: 'Fixed',   proposals: 6,  posted: 'Mar 30',status: 'Review' },
  ];
  const sc: Record<string,string> = { Open:'#10b981', Hiring:'#7c3aed', Review:'#d97706' };
</script>
<svelte:head><title>Project Listings — Freelance Marketplace</title></svelte:head>

<div style="background:var(--surface);padding:28px 32px 36px;flex-shrink:0;border-bottom:1px solid var(--border);">
  <div style="display:flex;align-items:flex-end;justify-content:space-between;gap:12px;flex-wrap:wrap;">
    <div>
      <span style="color:#7c3aed;display:block;margin-bottom:8px;font-size:11px;font-weight:700;text-transform:uppercase;letter-spacing:.12em;">Project Management</span>
      <h1 style="font-family:'Instrument Serif',serif;font-size:clamp(20px,2.5vw,30px);color:var(--ink);letter-spacing:-.02em;">Project <em style="color:#7c3aed;">Listings</em></h1>
      <p style="font-size:12px;color:var(--ink-muted);margin-top:4px;">All posted projects with proposal counts and current status</p>
    </div>
    <a href="/freelance/projects/new" class="btn btn-accent" style="font-size:13px;background:#7c3aed;border:none;gap:6px;"><Plus size={14}/> Post New Project</a>
  </div>
</div>

<div style="padding:20px 32px 48px;overflow-y:auto;flex:1;">
  <div class="mini-card" style="border-radius:var(--r-lg);">
    <table style="width:100%;border-collapse:collapse;font-size:12.5px;">
      <thead>
        <tr style="border-bottom:1px solid var(--border);">
          {#each ['Project','Category','Budget','Type','Proposals','Posted','Status'] as h}
            <th style="padding:8px 10px;text-align:left;font-size:10px;font-weight:700;text-transform:uppercase;color:var(--ink-muted);">{h}</th>
          {/each}
        </tr>
      </thead>
      <tbody>
        {#each projects as p}
          <tr style="border-bottom:1px solid var(--border);" class="hover-row">
            <td style="padding:14px 10px;font-weight:700;color:var(--ink);">{p.name}</td>
            <td style="padding:14px 10px;color:var(--ink-muted);">{p.cat}</td>
            <td style="padding:14px 10px;font-weight:700;color:#7c3aed;">{p.budget}</td>
            <td style="padding:14px 10px;color:var(--ink-soft);">{p.btype}</td>
            <td style="padding:14px 10px;font-weight:700;color:var(--ink);">{p.proposals}</td>
            <td style="padding:14px 10px;color:var(--ink-muted);font-size:11px;">{p.posted}</td>
            <td style="padding:14px 10px;"><span style="background:{sc[p.status]}18;color:{sc[p.status]};font-size:10px;font-weight:700;padding:3px 8px;border-radius:100px;">{p.status}</span></td>
          </tr>
        {/each}
      </tbody>
    </table>
  </div>
</div>
