<script lang="ts">
  import { Users } from 'lucide-svelte';
  const freelancers = [
    { name: 'Priya Nair',    role: 'Full-Stack Developer',   project: 'E-Commerce Revamp',   hours: 42, status: 'Active',  rate: '₹3,200/hr', rating: 4.9 },
    { name: 'Arjun Mehta',   role: 'UI/UX Designer',         project: 'Mobile App Design',   hours: 28, status: 'Review',  rate: '₹2,500/hr', rating: 4.7 },
    { name: 'Sarah Kim',     role: 'AI/ML Engineer',          project: 'AI Chatbot',          hours: 19, status: 'Active',  rate: '₹4,500/hr', rating: 5.0 },
    { name: 'Rohan Sharma',  role: 'Data Engineer',           project: 'Data Pipeline',       hours: 35, status: 'Active',  rate: '₹2,800/hr', rating: 4.6 },
    { name: 'Lucía García',  role: 'Brand Designer',          project: 'Brand Identity',      hours: 60, status: 'Done',   rate: '₹1,800/hr', rating: 4.8 },
  ];
  const sc: Record<string,string> = { Active:'#10b981', Review:'#d97706', Done:'#6b7280' };
</script>
<svelte:head><title>Freelancer Activity — Freelance Marketplace</title></svelte:head>

<div style="background:var(--surface);padding:28px 32px 36px;flex-shrink:0;border-bottom:1px solid var(--border);">
  <span style="color:#7c3aed;display:block;margin-bottom:8px;font-size:11px;font-weight:700;text-transform:uppercase;letter-spacing:.12em;">Dashboard</span>
  <h1 style="font-family:'Instrument Serif',serif;font-size:clamp(20px,2.5vw,30px);color:var(--ink);letter-spacing:-.02em;">Freelancer <em style="color:#7c3aed;">Activity</em></h1>
  <p style="font-size:12px;color:var(--ink-muted);margin-top:4px;">Live activity tracking for all engaged freelancers across your active projects</p>
</div>

<div style="padding:20px 32px 48px;overflow-y:auto;flex:1;">
  <div class="mini-card" style="border-radius:var(--r-lg);">
    <div class="mini-card-title" style="display:flex;align-items:center;gap:8px;font-size:13px;font-weight:700;margin-bottom:14px;"><Users size={15} style="color:#7c3aed;"/> All Engaged Freelancers</div>
    <table style="width:100%;border-collapse:collapse;font-size:12.5px;">
      <thead>
        <tr style="border-bottom:1px solid var(--border);">
          {#each ['Freelancer','Specialisation','Project','Hours This Week','Rate','Rating','Status'] as h}
            <th style="padding:8px 10px;text-align:left;font-size:10px;font-weight:700;text-transform:uppercase;color:var(--ink-muted);">{h}</th>
          {/each}
        </tr>
      </thead>
      <tbody>
        {#each freelancers as f}
          <tr style="border-bottom:1px solid var(--border);" class="hover-row">
            <td style="padding:14px 10px;">
              <div style="display:flex;align-items:center;gap:10px;">
                <div style="width:32px;height:32px;border-radius:50%;background:#7c3aed;color:white;display:flex;align-items:center;justify-content:center;font-size:12px;font-weight:700;flex-shrink:0;">{f.name[0]}</div>
                <span style="font-weight:600;color:var(--ink);">{f.name}</span>
              </div>
            </td>
            <td style="padding:14px 10px;color:var(--ink-soft);">{f.role}</td>
            <td style="padding:14px 10px;color:var(--ink-soft);">{f.project}</td>
            <td style="padding:14px 10px;font-weight:700;color:var(--ink);">{f.hours}h</td>
            <td style="padding:14px 10px;color:var(--ink-soft);">{f.rate}</td>
            <td style="padding:14px 10px;color:#f59e0b;font-weight:700;">{f.rating}★</td>
            <td style="padding:14px 10px;">
              <span style="background:{sc[f.status]}18;color:{sc[f.status]};font-size:10px;font-weight:700;padding:3px 8px;border-radius:100px;">{f.status}</span>
            </td>
          </tr>
        {/each}
      </tbody>
    </table>
  </div>
</div>
