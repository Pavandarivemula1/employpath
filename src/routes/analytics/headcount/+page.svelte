<script lang="ts">
  import { Users, Building2, MapPin, DownloadCloud } from 'lucide-svelte';

  const depts = [
    { name: 'Engineering & Product', head: 420, percent: 34, growth: '+15%' },
    { name: 'Sales & Revenue', head: 380, percent: 30, growth: '+2%' },
    { name: 'Customer Success', head: 250, percent: 20, growth: '+8%' },
    { name: 'G&A / HR / Legal', head: 198, percent: 16, growth: 'Flat' },
  ];
</script>

<svelte:head><title>Headcount Analytics — EmployPath</title></svelte:head>

<div style="background:var(--surface);padding:28px 32px 36px;position:relative;overflow:hidden;flex-shrink:0;border-bottom:1px solid var(--border);">
  <div style="position:relative;z-index:1;display:flex;align-items:flex-end;justify-content:space-between;flex-wrap:wrap;gap:12px;">
    <div>
      <span style="color:var(--accent);display:block;margin-bottom:8px;font-size:11px;font-weight:700;text-transform:uppercase;letter-spacing:.12em;">Scale Tracking</span>
      <h1 style="font-family:'Instrument Serif',serif;font-size:clamp(20px,2.5vw,30px);color:var(--ink);line-height:1.1;letter-spacing:-.02em;">
        Group <em style="color:var(--accent);">Headcount</em>
      </h1>
      <p style="font-size:12px;color:var(--ink-muted);margin-top:4px;">Drill down into precise departmental and locational employee density maps</p>
    </div>
    <div style="display:flex;gap:8px;">
      <button class="btn btn-outline" style="font-size:12px;padding:8px 14px;"><DownloadCloud size={14}/> Export CSV Array</button>
    </div>
  </div>
</div>

<div style="padding:20px 32px 48px;overflow-y:auto;flex:1;">
  <div class="mini-card" style="border-radius:var(--r-lg);">
    <div class="mini-card-title"><Building2 size={16}/> Departmental Split</div>
    
    <div style="display:flex;flex-direction:column;gap:16px;">
      {#each depts as d}
        <div style="display:flex;align-items:center;justify-content:space-between;background:var(--white);border:1px solid var(--border);border-radius:var(--r-md);padding:16px;">
          <div style="width:200px;">
            <div style="font-size:14px;font-weight:600;color:var(--ink);">{d.name}</div>
            <div style="font-size:11px;color:var(--ink-soft);margin-top:2px;">YoY Growth: <span style="font-weight:600;color:{d.growth.includes('+')?'#16a34a':'var(--ink-muted)'};">{d.growth}</span></div>
          </div>
          
          <div style="flex:1;margin:0 24px;">
            <div style="display:flex;justify-content:space-between;font-size:11px;font-weight:700;color:var(--ink-soft);margin-bottom:6px;text-transform:uppercase;">
              <span>{d.head} Employees</span>
              <span>{d.percent}% Firm Share</span>
            </div>
            <div style="height:8px;background:var(--surface);border:1px solid var(--border);border-radius:10px;overflow:hidden;">
              <div style="height:100%;width:{d.percent}%;background:var(--accent);"></div>
            </div>
          </div>
        </div>
      {/each}
    </div>
  </div>
</div>
