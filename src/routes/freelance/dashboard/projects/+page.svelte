<script lang="ts">
  import { FolderKanban } from 'lucide-svelte';
  const projects = [
    { name: 'E-Commerce Platform Revamp',   cat: 'Web Dev',     freelancer: 'Priya Nair',   budget: '₹2,40,000', spent: '₹1,60,000', pct: 67, status: 'In Progress',   due: 'Apr 18, 2026' },
    { name: 'Mobile App UI/UX Design',      cat: 'Design',      freelancer: 'Arjun Mehta',  budget: '₹95,000',   spent: '₹75,000',   pct: 79, status: 'Review',        due: 'Apr 10, 2026' },
    { name: 'AI Chatbot Integration',       cat: 'AI/ML',       freelancer: 'Sarah Kim',     budget: '₹3,80,000', spent: '₹1,20,000', pct: 32, status: 'In Progress',   due: 'Apr 25, 2026' },
    { name: 'Data Pipeline Architecture',   cat: 'Data Eng',    freelancer: 'Rohan Sharma',  budget: '₹1,60,000', spent: '₹80,000',   pct: 50, status: 'Milestone Due', due: 'Apr 8, 2026'  },
    { name: 'Brand Identity Design System', cat: 'Design',      freelancer: 'Lucía García',  budget: '₹72,000',   spent: '₹72,000',   pct: 100,status: 'Completed',    due: 'Apr 4, 2026'  },
    { name: 'Cloud Migration Strategy',     cat: 'DevOps',      freelancer: 'TBD',           budget: '₹4,50,000', spent: '₹0',        pct: 0,  status: 'Hiring',        due: 'May 1, 2026'  },
  ];
  const sc: Record<string,string> = { 'In Progress':'#2563eb','Review':'#d97706','Milestone Due':'#ef4444','Completed':'#10b981','Hiring':'#7c3aed' };
</script>
<svelte:head><title>Active Projects — Freelance Marketplace</title></svelte:head>

<div style="background:var(--surface);padding:28px 32px 36px;flex-shrink:0;border-bottom:1px solid var(--border);">
  <span style="color:#7c3aed;display:block;margin-bottom:8px;font-size:11px;font-weight:700;text-transform:uppercase;letter-spacing:.12em;">Dashboard</span>
  <h1 style="font-family:'Instrument Serif',serif;font-size:clamp(20px,2.5vw,30px);color:var(--ink);letter-spacing:-.02em;">Active <em style="color:#7c3aed;">Projects</em></h1>
  <p style="font-size:12px;color:var(--ink-muted);margin-top:4px;">All ongoing marketplace projects with budget tracking and delivery status</p>
</div>

<div style="padding:20px 32px 48px;overflow-y:auto;flex:1;">
  <div style="display:flex;flex-direction:column;gap:14px;">
    {#each projects as p}
      <div class="mini-card" style="border-radius:var(--r-lg);">
        <div style="display:flex;align-items:flex-start;justify-content:space-between;gap:16px;margin-bottom:14px;flex-wrap:wrap;">
          <div>
            <div style="font-size:14px;font-weight:700;color:var(--ink);">{p.name}</div>
            <div style="font-size:11px;color:var(--ink-muted);margin-top:3px;">{p.cat} · {p.freelancer} · Due {p.due}</div>
          </div>
          <span style="background:{sc[p.status]}18;color:{sc[p.status]};font-size:10px;font-weight:700;padding:4px 10px;border-radius:100px;white-space:nowrap;">{p.status}</span>
        </div>
        <div style="display:flex;justify-content:space-between;font-size:11px;color:var(--ink-muted);margin-bottom:6px;">
          <span>Budget: <strong style="color:var(--ink);">{p.budget}</strong></span>
          <span>Spent: <strong style="color:var(--ink);">{p.spent}</strong> ({p.pct}%)</span>
        </div>
        <div style="height:6px;background:var(--surface);border-radius:3px;overflow:hidden;border:1px solid var(--border);">
          <div style="height:100%;width:{p.pct}%;background:{p.pct===100?'#10b981':p.pct>75?'#d97706':'#7c3aed'};border-radius:3px;transition:width .5s;"></div>
        </div>
      </div>
    {/each}
  </div>
</div>
