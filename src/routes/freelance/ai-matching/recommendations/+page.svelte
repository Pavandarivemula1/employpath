<script lang="ts">
  import { Brain, Zap } from 'lucide-svelte';
  const recs = [
    { title:'Cloud Infrastructure Architect',  company:'HashiCorp Systems',  budget:'₹6,00,000', match:94, why:'Matches your DevOps skills (AWS, Terraform, Kubernetes). Top quartile budget.' },
    { title:'Full-Stack Developer — FinTech',  company:'PayRoute India',      budget:'₹4,50,000', match:91, why:'Requires React + Node.js expertise. You have 12 similar completed projects.' },
    { title:'Backend Engineer — E-Commerce',   company:'Centric Commerce',    budget:'₹3,20,000', match:87, why:'PostgreSQL + Redis requirement aligns with 85% of your past work.' },
  ];
</script>
<svelte:head><title>AI Recommendations — Freelance Marketplace</title></svelte:head>
<div style="background:var(--surface);padding:28px 32px 36px;flex-shrink:0;border-bottom:1px solid var(--border);">
  <div style="display:flex;align-items:center;gap:10px;margin-bottom:8px;"><Brain size={18} style="color:#7c3aed;"/><span style="color:#7c3aed;font-size:11px;font-weight:700;text-transform:uppercase;letter-spacing:.12em;">AI Matching</span></div>
  <h1 style="font-family:'Instrument Serif',serif;font-size:clamp(20px,2.5vw,30px);color:var(--ink);letter-spacing:-.02em;">AI <em style="color:#7c3aed;">Recommendations</em></h1>
  <p style="font-size:12px;color:var(--ink-muted);margin-top:4px;">Projects curated by AI based on your skills, history, and preferences</p>
</div>
<div style="padding:20px 32px 48px;overflow-y:auto;flex:1;max-width:760px;">
  <div style="display:flex;flex-direction:column;gap:14px;">
    {#each recs as r}
      <div class="mini-card" style="border-radius:var(--r-lg);">
        <div style="display:flex;justify-content:space-between;align-items:flex-start;flex-wrap:wrap;gap:8px;margin-bottom:8px;">
          <div><div style="font-size:14px;font-weight:700;color:var(--ink);">{r.title}</div><div style="font-size:11px;color:var(--ink-muted);">{r.company} · {r.budget}</div></div>
          <span style="font-size:13px;font-weight:800;color:#7c3aed;">{r.match}/100 match</span>
        </div>
        <div style="height:5px;background:var(--surface);border-radius:3px;overflow:hidden;border:1px solid var(--border);margin-bottom:10px;">
          <div style="height:100%;width:{r.match}%;background:linear-gradient(90deg,#7c3aed,#06b6d4);border-radius:3px;"></div>
        </div>
        <p style="font-size:12px;color:var(--ink-soft);margin-bottom:12px;">{r.why}</p>
        <button class="btn btn-accent" style="background:#7c3aed;border:none;font-size:12px;"><Zap size={12}/> Apply Now</button>
      </div>
    {/each}
  </div>
</div>
