<script lang="ts">
  import { Search } from 'lucide-svelte';
  let query = $state('');
  const skills = ['React','Next.js','Vue','Angular','Svelte','Node.js','Python','Django','FastAPI','Go','Rust','TypeScript','PostgreSQL','MongoDB','Redis','GraphQL','Docker','Kubernetes','AWS','GCP','Azure','Figma','Illustrator','After Effects','Blender','PyTorch','TensorFlow','LangChain','Spark','dbt'];
  const filtered = $derived(skills.filter(s => !query || s.toLowerCase().includes(query.toLowerCase())));
  const results = [
    { name: 'Priya Nair',  role: 'Full-Stack Developer', rate: '₹3,200/hr', rating: 4.9, match: ['React','Node.js','TypeScript'] },
    { name: 'Arjun Mehta', role: 'UI/UX Designer',        rate: '₹2,500/hr', rating: 4.7, match: ['Figma'] },
    { name: 'Sarah Kim',   role: 'AI Engineer',            rate: '₹4,500/hr', rating: 5.0, match: ['Python','PyTorch'] },
  ];
</script>
<svelte:head><title>Skill Search — Freelance Marketplace</title></svelte:head>
<div style="background:var(--surface);padding:28px 32px 36px;flex-shrink:0;border-bottom:1px solid var(--border);">
  <span style="color:#7c3aed;display:block;margin-bottom:8px;font-size:11px;font-weight:700;text-transform:uppercase;letter-spacing:.12em;">Freelancer Discovery</span>
  <h1 style="font-family:'Instrument Serif',serif;font-size:clamp(20px,2.5vw,30px);color:var(--ink);letter-spacing:-.02em;">Skill <em style="color:#7c3aed;">Search</em></h1>
  <div style="margin-top:14px;position:relative;max-width:480px;">
    <Search size={14} style="position:absolute;left:12px;top:50%;transform:translateY(-50%);color:var(--ink-muted);"/>
    <input bind:value={query} placeholder="Search skills e.g. React, Python, Figma…" style="width:100%;padding:10px 14px 10px 36px;border:1px solid var(--border);border-radius:var(--r);font-size:13px;background:white;outline:none;"/>
  </div>
</div>
<div style="padding:20px 32px 48px;overflow-y:auto;flex:1;">
  <div style="display:flex;flex-wrap:wrap;gap:7px;margin-bottom:24px;">
    {#each filtered as sk}
      <button onclick={() => query = sk} style="padding:6px 14px;background:{query===sk?'#7c3aed':'var(--white)'};color:{query===sk?'white':'var(--ink-soft)'};border:1.5px solid {query===sk?'#7c3aed':'var(--border)'};border-radius:100px;font-size:12px;font-weight:600;cursor:pointer;">{sk}</button>
    {/each}
  </div>
  {#if query}
    <div style="font-size:13px;font-weight:700;color:var(--ink);margin-bottom:12px;">Freelancers skilled in "{query}"</div>
    <div style="display:flex;flex-direction:column;gap:12px;">
      {#each results as r}
        <div class="mini-card" style="border-radius:var(--r-lg);display:flex;align-items:center;gap:14px;">
          <div style="width:40px;height:40px;border-radius:50%;background:#7c3aed;color:white;display:flex;align-items:center;justify-content:center;font-weight:700;flex-shrink:0;">{r.name[0]}</div>
          <div style="flex:1;"><div style="font-size:13px;font-weight:700;color:var(--ink);">{r.name}</div><div style="font-size:11px;color:var(--ink-muted);">{r.role}</div></div>
          <div style="text-align:right;"><div style="font-size:13px;font-weight:700;color:#7c3aed;">{r.rate}</div><div style="font-size:11px;color:#f59e0b;font-weight:600;">{r.rating}★</div></div>
        </div>
      {/each}
    </div>
  {/if}
</div>
