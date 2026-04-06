<script lang="ts">
  const skills = [
    { name:'React 18',     level:95, cat:'Frontend' },
    { name:'TypeScript',   level:90, cat:'Frontend' },
    { name:'Next.js',      level:88, cat:'Frontend' },
    { name:'Node.js',      level:92, cat:'Backend'  },
    { name:'PostgreSQL',   level:85, cat:'Backend'  },
    { name:'GraphQL',      level:80, cat:'Backend'  },
    { name:'Docker',       level:78, cat:'DevOps'   },
    { name:'AWS',          level:70, cat:'DevOps'   },
  ];
  const cats = [...new Set(skills.map(s => s.cat))];
</script>
<svelte:head><title>Skills & Expertise — My Profile</title></svelte:head>
<div style="background:var(--surface);padding:28px 32px 36px;flex-shrink:0;border-bottom:1px solid var(--border);">
  <span style="color:#7c3aed;display:block;margin-bottom:8px;font-size:11px;font-weight:700;text-transform:uppercase;letter-spacing:.12em;">My Profile</span>
  <h1 style="font-family:'Instrument Serif',serif;font-size:clamp(20px,2.5vw,30px);color:var(--ink);letter-spacing:-.02em;">Skills & <em style="color:#7c3aed;">Expertise</em></h1>
</div>
<div style="padding:20px 32px 48px;overflow-y:auto;flex:1;max-width:720px;">
  {#each cats as cat}
    <div class="mini-card" style="border-radius:var(--r-lg);margin-bottom:16px;">
      <div style="font-size:12px;font-weight:700;text-transform:uppercase;letter-spacing:.08em;color:#7c3aed;margin-bottom:14px;">{cat}</div>
      <div style="display:flex;flex-direction:column;gap:12px;">
        {#each skills.filter(s=>s.cat===cat) as sk}
          <div>
            <div style="display:flex;justify-content:space-between;font-size:12px;margin-bottom:5px;"><span style="font-weight:600;color:var(--ink);">{sk.name}</span><span style="color:var(--ink-muted);">{sk.level}%</span></div>
            <div style="height:7px;background:var(--surface);border-radius:4px;overflow:hidden;border:1px solid var(--border);"><div style="height:100%;width:{sk.level}%;background:linear-gradient(90deg,#7c3aed,#a78bfa);border-radius:4px;"></div></div>
          </div>
        {/each}
      </div>
    </div>
  {/each}
</div>
