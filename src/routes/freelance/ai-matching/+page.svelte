<script lang="ts">
  import { Brain, Zap } from 'lucide-svelte';
  const matches = [
    { name:'Priya Nair',    role:'Full-Stack Developer',  score:97, reason:'10+ projects matching your tech stack. 4.9★ rating. Immediate availability.', rate:'₹3,200/hr' },
    { name:'Arjun Mehta',   role:'UI/UX Designer',        score:91, reason:'Expert in Figma & prototyping. Verified brand designer with 28 past projects.', rate:'₹2,500/hr' },
    { name:'Sarah Kim',     role:'AI/ML Engineer',         score:88, reason:'Deep expertise in LLMs and RAG pipelines. 5.0★ rating, 15 verified projects.', rate:'₹4,500/hr' },
    { name:'Rohan Sharma',  role:'Data Engineer',          score:84, reason:'Spark, dbt, and Airflow expert. 33 projects in your industry vertical.',      rate:'₹2,800/hr' },
  ];
</script>
<svelte:head><title>AI Matching — Freelance Marketplace</title></svelte:head>
<div style="background:var(--surface);padding:28px 32px 36px;flex-shrink:0;border-bottom:1px solid var(--border);">
  <div style="display:flex;align-items:center;gap:12px;margin-bottom:8px;"><Brain size={20} style="color:#7c3aed;"/><span style="color:#7c3aed;font-size:11px;font-weight:700;text-transform:uppercase;letter-spacing:.12em;">AI Matching</span></div>
  <h1 style="font-family:'Instrument Serif',serif;font-size:clamp(20px,2.5vw,30px);color:var(--ink);letter-spacing:-.02em;">AI-Powered <em style="color:#7c3aed;">Talent Matches</em></h1>
  <p style="font-size:12px;color:var(--ink-muted);margin-top:4px;">Ranked by AI compatibility score for your active job: E-Commerce Platform Revamp</p>
</div>
<div style="padding:20px 32px 48px;overflow-y:auto;flex:1;max-width:760px;">
  <div style="display:flex;flex-direction:column;gap:14px;">
    {#each matches as m, i}
      <div class="mini-card" style="border-radius:var(--r-lg);display:flex;gap:16px;align-items:center;">
        <div style="width:44px;height:44px;border-radius:50%;background:#7c3aed;color:white;display:flex;align-items:center;justify-content:center;font-size:16px;font-weight:700;flex-shrink:0;">{m.name[0]}</div>
        <div style="flex:1;">
          <div style="display:flex;align-items:center;gap:8px;margin-bottom:4px;">
            <span style="font-size:13px;font-weight:700;color:var(--ink);">{m.name}</span>
            <span style="font-size:10px;color:var(--ink-muted);">{m.role}</span>
            {#if i===0}<span style="font-size:9px;background:#7c3aed;color:white;padding:2px 7px;border-radius:100px;">Best Match</span>{/if}
          </div>
          <div style="font-size:11.5px;color:var(--ink-soft);margin-bottom:8px;">{m.reason}</div>
          <div style="display:flex;align-items:center;gap:10px;">
            <div style="flex:1;height:5px;background:var(--surface);border-radius:3px;overflow:hidden;border:1px solid var(--border);">
              <div style="height:100%;width:{m.score}%;background:linear-gradient(90deg,#7c3aed,#06b6d4);border-radius:3px;"></div>
            </div>
            <span style="font-size:12px;font-weight:800;color:#7c3aed;min-width:48px;text-align:right;">{m.score}/100</span>
          </div>
        </div>
        <div style="text-align:right;flex-shrink:0;">
          <div style="font-size:13px;font-weight:700;color:#7c3aed;margin-bottom:8px;">{m.rate}</div>
          <button class="btn btn-accent" style="background:#7c3aed;border:none;font-size:11px;padding:6px 12px;"><Zap size={11}/> Invite</button>
        </div>
      </div>
    {/each}
  </div>
</div>
