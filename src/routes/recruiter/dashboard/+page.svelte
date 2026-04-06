<script lang="ts">
  import { GitMerge, Clock, Send, TrendingUp } from 'lucide-svelte';

  const stats = [
    { label: 'Active Candidates', value: '204', sub: 'Across 12 Pipeline Stages', icon: GitMerge },
    { label: 'Avg. Time to Hire', value: '24 Days', sub: '↓ 3 days vs last quarter', icon: Clock },
    { label: 'Pending Offer Letters', value: '6 Drafts', sub: '2 Expiring in 48h', icon: Send, warn: true },
    { label: 'Roles Filled (Q2)', value: '18 / 32', sub: '56% of Open Requisitions', icon: TrendingUp },
  ];

  const pipeline = ['Applied', 'Screening', 'Technical Interview', 'HR Interview', 'Offer', 'Hired'];
  const counts =  [48, 31, 22, 14, 6, 83];
</script>

<svelte:head><title>Recruiter Overview — EmployPath</title></svelte:head>

<div style="background:var(--surface);padding:28px 32px 36px;position:relative;overflow:hidden;flex-shrink:0;border-bottom:1px solid var(--border);">
  <div style="position:absolute;top:-80px;right:-80px;width:300px;height:300px;background:radial-gradient(circle,rgba(124,58,237,.06) 0%,transparent 70%);pointer-events:none;"></div>
  <div style="position:relative;z-index:1;">
    <span style="color:var(--accent);display:block;margin-bottom:8px;font-size:11px;font-weight:700;text-transform:uppercase;letter-spacing:.12em;">ATS Command</span>
    <h1 style="font-family:'Instrument Serif',serif;font-size:clamp(20px,2.5vw,30px);color:var(--ink);line-height:1.1;letter-spacing:-.02em;">
      Recruitment <em style="color:var(--accent);">Overview</em>
    </h1>
    <p style="font-size:12px;color:var(--ink-muted);margin-top:4px;">Your hiring pipeline at a glance — candidates, roles, and active offer status</p>
  </div>
</div>

<div style="padding:20px 32px 48px;overflow-y:auto;flex:1;">
  <div style="display:grid;grid-template-columns:repeat(auto-fit, minmax(220px, 1fr));gap:16px;margin-bottom:24px;">
    {#each stats as s}
      <div style="background:var(--surface);border:1px solid {s.warn?'#fde68a':'var(--border)'};border-radius:var(--r-md);padding:18px;">
        <div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:10px;">
          <span style="font-size:11px;font-weight:600;color:var(--ink-soft);">{s.label}</span>
          <div style="color:{s.warn?'#d97706':'var(--accent)'}"><s.icon size={15}/></div>
        </div>
        <div style="font-size:24px;font-weight:700;color:{s.warn?'#92400e':'var(--ink)'};font-family:'Instrument Serif',serif;">{s.value}</div>
        <div style="font-size:11px;color:var(--ink-muted);margin-top:4px;">{s.sub}</div>
      </div>
    {/each}
  </div>

  <div class="mini-card" style="border-radius:var(--r-lg);">
    <div class="mini-card-title"><GitMerge size={16}/> Live Candidate Funnel</div>
    <div style="display:flex;gap:0;overflow:hidden;border-radius:var(--r-md);border:1px solid var(--border);margin-top:4px;">
      {#each pipeline as stage, i}
        <div style="flex:1;padding:14px 8px;text-align:center;background:{i===pipeline.length-1?'#dcfce7':i%2===0?'var(--white)':'var(--surface)'};border-right:{i<pipeline.length-1?'1px solid var(--border)':'none'};">
          <div style="font-size:18px;font-weight:700;color:{i===pipeline.length-1?'#16a34a':'var(--ink)'};">{counts[i]}</div>
          <div style="font-size:10px;font-weight:600;color:var(--ink-muted);margin-top:4px;text-transform:uppercase;">{stage}</div>
        </div>
      {/each}
    </div>
  </div>
</div>
