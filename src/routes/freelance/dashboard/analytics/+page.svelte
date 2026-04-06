<script lang="ts">
  import { BarChart3 } from 'lucide-svelte';
  const kpis = [
    { label: 'Projects Posted',      val: '38',   sub: 'Last 90 days', color: '#7c3aed' },
    { label: 'Freelancers Hired',    val: '61',   sub: 'Last 90 days', color: '#2563eb' },
    { label: 'Total Marketplace Spend', val: '₹42.6L', sub: 'Last 90 days', color: '#10b981' },
    { label: 'Avg. Project Rating',  val: '4.73★',sub: 'Across 38 projects', color: '#f59e0b' },
  ];
  const categoryData = [
    { cat: 'Web Development',   projects: 14, pct: 85 },
    { cat: 'UI / UX Design',    projects: 9,  pct: 55 },
    { cat: 'AI / ML',           projects: 5,  pct: 30 },
    { cat: 'Data Engineering',  projects: 4,  pct: 24 },
    { cat: 'DevOps / Cloud',    projects: 3,  pct: 18 },
    { cat: 'Content & SEO',     projects: 3,  pct: 18 },
  ];
</script>
<svelte:head><title>Marketplace Analytics — Freelance Dashboard</title></svelte:head>

<div style="background:var(--surface);padding:28px 32px 36px;flex-shrink:0;border-bottom:1px solid var(--border);">
  <span style="color:#7c3aed;display:block;margin-bottom:8px;font-size:11px;font-weight:700;text-transform:uppercase;letter-spacing:.12em;">Dashboard</span>
  <h1 style="font-family:'Instrument Serif',serif;font-size:clamp(20px,2.5vw,30px);color:var(--ink);letter-spacing:-.02em;">Marketplace <em style="color:#7c3aed;">Analytics</em></h1>
  <p style="font-size:12px;color:var(--ink-muted);margin-top:4px;">90-day performance summary across all marketplace dimensions</p>
</div>

<div style="padding:20px 32px 48px;overflow-y:auto;flex:1;">
  <div style="display:grid;grid-template-columns:repeat(4,1fr);gap:14px;margin-bottom:20px;">
    {#each kpis as k}
      <div class="mini-card" style="border-radius:var(--r-lg);text-align:center;">
        <div style="font-size:10px;font-weight:700;text-transform:uppercase;color:var(--ink-muted);margin-bottom:8px;">{k.label}</div>
        <div style="font-family:'Instrument Serif',serif;font-size:28px;color:{k.color};font-weight:700;margin-bottom:4px;">{k.val}</div>
        <div style="font-size:10px;color:var(--ink-muted);">{k.sub}</div>
      </div>
    {/each}
  </div>

  <div class="mini-card" style="border-radius:var(--r-lg);">
    <div class="mini-card-title" style="font-size:13px;font-weight:700;margin-bottom:18px;display:flex;align-items:center;gap:8px;"><BarChart3 size={15} style="color:#7c3aed;"/> Projects by Category</div>
    <div style="display:flex;flex-direction:column;gap:14px;">
      {#each categoryData as c}
        <div>
          <div style="display:flex;justify-content:space-between;font-size:12px;margin-bottom:5px;">
            <span style="font-weight:600;color:var(--ink);">{c.cat}</span>
            <span style="color:var(--ink-muted);">{c.projects} projects</span>
          </div>
          <div style="height:8px;background:var(--surface);border-radius:4px;overflow:hidden;border:1px solid var(--border);">
            <div style="height:100%;width:{c.pct}%;background:linear-gradient(90deg,#7c3aed,#a78bfa);border-radius:4px;"></div>
          </div>
        </div>
      {/each}
    </div>
  </div>
</div>
