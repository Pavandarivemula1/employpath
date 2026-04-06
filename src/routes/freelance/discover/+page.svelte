<script lang="ts">
  import { Search, Star, BadgeCheck, Bookmark } from 'lucide-svelte';
  let query = $state('');
  const freelancers = [
    { name: 'Priya Nair',    role: 'Full-Stack Developer',  skills: ['React','Node.js','PostgreSQL'], rate: '₹3,200/hr', rating: 4.9, jobs: 41, verified: true,  avail: true  },
    { name: 'Arjun Mehta',   role: 'UI/UX Designer',        skills: ['Figma','Prototyping','CSS'],    rate: '₹2,500/hr', rating: 4.7, jobs: 28, verified: true,  avail: true  },
    { name: 'Sarah Kim',     role: 'AI/ML Engineer',         skills: ['PyTorch','LLM','FastAPI'],      rate: '₹4,500/hr', rating: 5.0, jobs: 15, verified: true,  avail: false },
    { name: 'Rohan Sharma',  role: 'Data Engineer',          skills: ['Spark','dbt','Airflow'],        rate: '₹2,800/hr', rating: 4.6, jobs: 33, verified: false, avail: true  },
    { name: 'Divya Agarwal', role: 'React Native Developer', skills: ['RN','Expo','Firebase'],         rate: '₹2,200/hr', rating: 4.5, jobs: 19, verified: true,  avail: true  },
    { name: 'James Okoro',   role: 'Cybersecurity Expert',   skills: ['PenTest','ISO27001','SIEM'],    rate: '₹5,000/hr', rating: 4.8, jobs: 22, verified: true,  avail: false },
  ];
  const filtered = $derived(freelancers.filter(f => !query || f.name.toLowerCase().includes(query.toLowerCase()) || f.role.toLowerCase().includes(query.toLowerCase())));
</script>
<svelte:head><title>Browse Freelancers — Freelance Marketplace</title></svelte:head>

<div style="background:var(--surface);padding:28px 32px 36px;flex-shrink:0;border-bottom:1px solid var(--border);">
  <span style="color:#7c3aed;display:block;margin-bottom:8px;font-size:11px;font-weight:700;text-transform:uppercase;letter-spacing:.12em;">Freelancer Discovery</span>
  <h1 style="font-family:'Instrument Serif',serif;font-size:clamp(20px,2.5vw,30px);color:var(--ink);letter-spacing:-.02em;">Browse <em style="color:#7c3aed;">Freelancers</em></h1>
  <div style="margin-top:14px;position:relative;max-width:480px;">
    <Search size={14} style="position:absolute;left:12px;top:50%;transform:translateY(-50%);color:var(--ink-muted);"/>
    <input bind:value={query} placeholder="Search by name, role, or skill…" style="width:100%;padding:10px 14px 10px 36px;border:1px solid var(--border);border-radius:var(--r);font-size:13px;background:white;color:var(--ink);outline:none;"/>
  </div>
</div>

<div style="padding:20px 32px 48px;overflow-y:auto;flex:1;">
  <div style="display:grid;grid-template-columns:repeat(auto-fill,minmax(280px,1fr));gap:16px;">
    {#each filtered as f}
      <div class="pipeline-card" style="border-radius:var(--r-lg);padding:20px;display:flex;flex-direction:column;gap:12px;">
        <div style="display:flex;align-items:center;gap:12px;">
          <div style="width:44px;height:44px;border-radius:50%;background:#7c3aed;color:white;display:flex;align-items:center;justify-content:center;font-size:16px;font-weight:700;flex-shrink:0;">{f.name[0]}</div>
          <div style="flex:1;">
            <div style="display:flex;align-items:center;gap:6px;">
              <span style="font-size:13px;font-weight:700;color:var(--ink);">{f.name}</span>
              {#if f.verified}<BadgeCheck size={13} style="color:#2563eb;"/>{/if}
            </div>
            <div style="font-size:11px;color:var(--ink-muted);">{f.role}</div>
          </div>
          <button style="background:none;border:none;cursor:pointer;color:var(--ink-muted);"><Bookmark size={15}/></button>
        </div>
        <div style="display:flex;flex-wrap:wrap;gap:5px;">
          {#each f.skills as sk}<span style="padding:3px 8px;background:#f5f3ff;color:#7c3aed;border-radius:100px;font-size:10px;font-weight:600;">{sk}</span>{/each}
        </div>
        <div style="display:flex;justify-content:space-between;align-items:center;font-size:12px;">
          <span style="font-weight:700;color:var(--ink);">{f.rate}</span>
          <span style="color:#f59e0b;font-weight:700;">{f.rating}★ <span style="color:var(--ink-muted);font-weight:400;">({f.jobs} jobs)</span></span>
          <span style="font-size:10px;font-weight:700;color:{f.avail?'#10b981':'#6b7280'};background:{f.avail?'#f0fdf4':'var(--surface)'};padding:3px 8px;border-radius:100px;">{f.avail?'Available':'Busy'}</span>
        </div>
      </div>
    {/each}
  </div>
</div>
