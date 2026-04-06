<script lang="ts">
  import { BarChart3, TrendingDown, MapPin } from 'lucide-svelte';

  const sources = [
    { name: 'LinkedIn', hires: 34, pct: 68 },
    { name: 'Career Site', hires: 18, pct: 36 },
    { name: 'Employee Referrals', hires: 22, pct: 44 },
    { name: 'Job Boards', hires: 9, pct: 18 },
  ];

  const funnel = [
    { stage: 'Applied → Screened', rate: '64%' },
    { stage: 'Screened → Technical', rate: '71%' },
    { stage: 'Technical → HR Round', rate: '64%' },
    { stage: 'HR Round → Offer', rate: '43%' },
    { stage: 'Offer → Accepted', rate: '89%' },
  ];
</script>

<svelte:head><title>Recruitment Reports — Recruiter</title></svelte:head>

<div style="background:var(--surface);padding:28px 32px 36px;position:relative;overflow:hidden;flex-shrink:0;border-bottom:1px solid var(--border);">
  <div style="position:relative;z-index:1;">
    <span style="color:var(--accent);display:block;margin-bottom:8px;font-size:11px;font-weight:700;text-transform:uppercase;letter-spacing:.12em;">Hiring Intelligence</span>
    <h1 style="font-family:'Instrument Serif',serif;font-size:clamp(20px,2.5vw,30px);color:var(--ink);line-height:1.1;letter-spacing:-.02em;">
      Recruitment <em style="color:var(--accent);">Reports</em>
    </h1>
    <p style="font-size:12px;color:var(--ink-muted);margin-top:4px;">Funnel conversion rates, candidate source analysis, and recruiter performance analytics</p>
  </div>
</div>

<div style="padding:20px 32px 48px;overflow-y:auto;flex:1;">
  <div style="display:grid;grid-template-columns:1fr 1fr;gap:20px;">

    <div class="mini-card" style="border-radius:var(--r-lg);">
      <div class="mini-card-title"><TrendingDown size={16}/> Funnel Conversion Rates</div>
      <div style="display:flex;flex-direction:column;gap:10px;padding-top:4px;">
        {#each funnel as f}
          <div style="display:flex;align-items:center;gap:12px;">
            <div style="flex:1;font-size:12px;font-weight:600;color:var(--ink-soft);">{f.stage}</div>
            <div style="width:40px;text-align:right;font-size:13px;font-weight:700;color:{parseInt(f.rate)<50?'#ef4444':'#16a34a'};">{f.rate}</div>
          </div>
        {/each}
      </div>
    </div>

    <div class="mini-card" style="border-radius:var(--r-lg);">
      <div class="mini-card-title"><MapPin size={16}/> Candidate Source Analytics</div>
      <div style="display:flex;flex-direction:column;gap:12px;padding-top:4px;">
        {#each sources as s}
          <div>
            <div style="display:flex;justify-content:space-between;margin-bottom:4px;">
              <span style="font-size:12px;font-weight:600;color:var(--ink-soft);">{s.name}</span>
              <span style="font-size:12px;font-weight:700;color:var(--ink);">{s.hires} hires</span>
            </div>
            <div style="height:6px;background:var(--surface);border-radius:4px;overflow:hidden;">
              <div style="height:100%;width:{s.pct}%;background:var(--accent);border-radius:4px;transition:width .4s;"></div>
            </div>
          </div>
        {/each}
      </div>
    </div>

  </div>
</div>
