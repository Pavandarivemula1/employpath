<script lang="ts">
  import { TrendingUp, PieChart, CandlestickChart, Download, BarChart3 } from 'lucide-svelte';

  const reports = [
    { title: 'Enrollment Distribution Synthesis', desc: 'Predictive map tracking Health, Dental, and Vision option tiering', icon: PieChart },
    { title: 'Global Reimbursement Analytics', desc: 'Isolate heavy travel liabilities vs. wellness perk exploitation rates', icon: TrendingUp },
    { title: 'Equity Pool Extraction', desc: 'Cap table modeling illustrating full RSU dilution across active employee pools', icon: CandlestickChart },
    { title: 'Compensation Salary Mapping', desc: 'Macro-scale analysis indicating base salary drift amongst identical job codes', icon: BarChart3 },
  ];
</script>

<svelte:head><title>Rewards Analytics — EmployPath</title></svelte:head>

<div style="background:var(--surface);padding:28px 32px 36px;position:relative;overflow:hidden;flex-shrink:0;border-bottom:1px solid var(--border);">
  <div style="position:relative;z-index:1;display:flex;align-items:flex-end;justify-content:space-between;flex-wrap:wrap;gap:12px;">
    <div>
      <span style="color:var(--accent);display:block;margin-bottom:8px;font-size:11px;font-weight:700;text-transform:uppercase;letter-spacing:.12em;">Analytics & Exports</span>
      <h1 style="font-family:'Instrument Serif',serif;font-size:clamp(20px,2.5vw,30px);color:var(--ink);line-height:1.1;letter-spacing:-.02em;">
        Benefits <em style="color:var(--accent);">Reports</em>
      </h1>
      <p style="font-size:12px;color:var(--ink-muted);margin-top:4px;">Generate detailed models measuring enterprise gross expenditure against total reward structures</p>
    </div>
  </div>
</div>

<div style="padding:20px 32px 48px;overflow-y:auto;flex:1;">
  <div style="display:grid;grid-template-columns:repeat(auto-fit, minmax(300px, 1fr));gap:20px;">
    {#each reports as r}
      <div style="background:var(--white);border:1px solid var(--border);border-radius:var(--r-md);padding:24px;display:flex;flex-direction:column;gap:16px;">
        <div style="width:48px;height:48px;background:rgba(16,185,129,.1);color:var(--accent);border-radius:12px;display:flex;align-items:center;justify-content:center;">
          <r.icon size={24}/>
        </div>
        <div>
          <div style="font-size:15px;font-weight:600;color:var(--ink);">{r.title}</div>
          <div style="font-size:12px;color:var(--ink-soft);margin-top:4px;line-height:1.4;">{r.desc}</div>
        </div>
        <button class="btn btn-outline" style="width:100%;justify-content:center;margin-top:auto;font-size:12px;"><Download size={14}/> Run Generator</button>
      </div>
    {/each}
  </div>
</div>
