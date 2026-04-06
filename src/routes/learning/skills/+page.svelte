<script lang="ts">
  import { Star, Zap, Network, GitBranch } from 'lucide-svelte';

  const skills = [
    { name: 'React Development', level: 'Advanced (L4)', uses: 'Primary Output', icon: GitBranch },
    { name: 'Distributed Caching', level: 'Intermediate (L2)', uses: 'Active Studying', icon: Network },
    { name: 'Public Speaking', level: 'Beginner (L1)', uses: 'Upcoming OKR', icon: Zap },
  ];
</script>

<svelte:head><title>Skill Development — EmployPath</title></svelte:head>

<div style="background:var(--surface);padding:28px 32px 36px;position:relative;overflow:hidden;flex-shrink:0;border-bottom:1px solid var(--border);">
  <div style="position:relative;z-index:1;display:flex;align-items:flex-end;justify-content:space-between;flex-wrap:wrap;gap:12px;">
    <div>
      <span style="color:var(--accent);display:block;margin-bottom:8px;font-size:11px;font-weight:700;text-transform:uppercase;letter-spacing:.12em;">Talent Architecture</span>
      <h1 style="font-family:'Instrument Serif',serif;font-size:clamp(20px,2.5vw,30px);color:var(--ink);line-height:1.1;letter-spacing:-.02em;">
        Skill <em style="color:var(--accent);">Development</em>
      </h1>
      <p style="font-size:12px;color:var(--ink-muted);margin-top:4px;">Map individual subjective proficiencies and establish granular skill progression pipelines</p>
    </div>
  </div>
</div>

<div style="padding:20px 32px 48px;overflow-y:auto;flex:1;">
  <div class="mini-card" style="border-radius:var(--r-lg);">
    <div class="mini-card-title"><Star size={16}/> My Tagged Proficiencies</div>
    
    <div style="display:grid;grid-template-columns:repeat(auto-fit, minmax(300px, 1fr));gap:20px;">
      {#each skills as s}
        <div style="padding:20px;border:1px solid var(--border);border-radius:var(--r-md);background:var(--white);display:flex;align-items:center;justify-content:space-between;">
          <div style="display:flex;align-items:center;gap:16px;">
            <div style="width:40px;height:40px;border-radius:10px;background:var(--surface);border:1px solid var(--border);color:var(--ink-soft);display:flex;align-items:center;justify-content:center;">
              <s.icon size={20}/>
            </div>
            <div>
              <div style="font-size:14.5px;font-weight:700;color:var(--ink);">{s.name}</div>
              <div style="font-size:11px;font-weight:600;color:var(--ink-soft);text-transform:uppercase;margin-top:4px;">Status: {s.uses}</div>
            </div>
          </div>
          
          <div style="text-align:right;">
            <div style="font-size:10px;color:var(--ink-muted);font-weight:700;text-transform:uppercase;">Mapped Rank</div>
            <div style="font-size:13px;font-weight:700;color:var(--accent);margin-top:2px;">{s.level}</div>
          </div>
        </div>
      {/each}
    </div>

  </div>
</div>
