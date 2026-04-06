<script lang="ts">
  import { BarChart3, PieChart, LineChart, TrendingDown, Download } from 'lucide-svelte';

  const reports = [
    { title: 'Organizational Absenteeism', desc: 'Predictive modeling tracking unexcused vs sanctioned absence velocities', icon: TrendingDown },
    { title: 'Leave Spend Liabilities', desc: 'Financial quantification of untaken accumulated PTO across the company', icon: PieChart },
    { title: 'Department Utilization', desc: 'Leave adoption tracking Engineering vs. Marketing metrics', icon: BarChart3 },
    { title: 'Historical Allowance Trajectory', desc: 'Macro view of approved PTO allocations mapped against previous years', icon: LineChart },
  ];
</script>

<svelte:head><title>Leave Analytics — EmployPath</title></svelte:head>

<div style="background:var(--surface);padding:28px 32px 36px;position:relative;overflow:hidden;flex-shrink:0;border-bottom:1px solid var(--border);">
  <div style="position:relative;z-index:1;display:flex;align-items:flex-end;justify-content:space-between;flex-wrap:wrap;gap:12px;">
    <div>
      <span style="color:var(--accent);display:block;margin-bottom:8px;font-size:11px;font-weight:700;text-transform:uppercase;letter-spacing:.12em;">Analytics & Exports</span>
      <h1 style="font-family:'Instrument Serif',serif;font-size:clamp(20px,2.5vw,30px);color:var(--ink);line-height:1.1;letter-spacing:-.02em;">
        Leave <em style="color:var(--accent);">Reports</em>
      </h1>
      <p style="font-size:12px;color:var(--ink-muted);margin-top:4px;">Generate data insights spanning sick-leave trajectories and financial liabilities</p>
    </div>
  </div>
</div>

<div style="padding:20px 32px 48px;overflow-y:auto;flex:1;">
  <div style="display:grid;grid-template-columns:repeat(auto-fit, minmax(300px, 1fr));gap:20px;">
    {#each reports as r}
      <div style="background:var(--white);border:1px solid var(--border);border-radius:var(--r-md);padding:24px;display:flex;flex-direction:column;gap:16px;">
        <div style="width:48px;height:48px;background:rgba(99,102,241,.1);color:var(--accent);border-radius:12px;display:flex;align-items:center;justify-content:center;">
          <r.icon size={24}/>
        </div>
        <div>
          <div style="font-size:15px;font-weight:600;color:var(--ink);">{r.title}</div>
          <div style="font-size:12px;color:var(--ink-soft);margin-top:4px;line-height:1.4;">{r.desc}</div>
        </div>
        <button class="btn btn-outline" style="width:100%;justify-content:center;margin-top:auto;font-size:12px;"><Download size={14}/> Generate Report</button>
      </div>
    {/each}
  </div>
</div>
