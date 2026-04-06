<script lang="ts">
  import { TrendingUp, Scale, DownloadCloud } from 'lucide-svelte';

  const models = [
    { title: 'L3 Senior Frontend Engineer', avg: '$145,000', market: '$150,000', delta: '-3.3%', state: 'Trailing Market' },
    { title: 'Enterprise Account Executive', avg: '$120,000 Base', market: '$110,000 Base', delta: '+9.0%', state: 'Leading Market' },
    { title: 'Tier 1 Support Specialist', avg: '$55,000', market: '$58,000', delta: '-5.1%', state: 'Trailing Market' },
  ];
</script>

<svelte:head><title>Salary Benchmarking — EmployPath</title></svelte:head>

<div style="background:var(--surface);padding:28px 32px 36px;position:relative;overflow:hidden;flex-shrink:0;border-bottom:1px solid var(--border);">
  <div style="position:relative;z-index:1;display:flex;align-items:flex-end;justify-content:space-between;flex-wrap:wrap;gap:12px;">
    <div>
      <span style="color:var(--accent);display:block;margin-bottom:8px;font-size:11px;font-weight:700;text-transform:uppercase;letter-spacing:.12em;">Compensation Architecture</span>
      <h1 style="font-family:'Instrument Serif',serif;font-size:clamp(20px,2.5vw,30px);color:var(--ink);line-height:1.1;letter-spacing:-.02em;">
        Salary <em style="color:var(--accent);">Benchmarking</em>
      </h1>
      <p style="font-size:12px;color:var(--ink-muted);margin-top:4px;">Cross-analyze internal payout matrices against real-time global market data aggregates</p>
    </div>
  </div>
</div>

<div style="padding:20px 32px 48px;overflow-y:auto;flex:1;">
  <div class="mini-card" style="border-radius:var(--r-lg);">
    <div class="mini-card-title">Role-based Compensation Parity</div>
    
    <div style="display:flex;flex-direction:column;gap:16px;">
      {#each models as m}
        <div style="padding:20px;border:1px solid var(--border);border-radius:var(--r-md);background:var(--white);display:flex;justify-content:space-between;align-items:center;">
          <div>
            <div style="font-size:15px;font-weight:700;color:var(--ink);">{m.title}</div>
            <div style="font-size:11px;font-weight:600;color:var(--ink-soft);text-transform:uppercase;margin-top:4px;">Parity: <span style="color:{m.state.includes('Leading')?'#16a34a':'#ef4444'};">{m.state}</span></div>
          </div>
          
          <div style="display:flex;align-items:center;gap:32px;">
            <div style="text-align:right;">
              <div style="font-size:10px;color:var(--ink-muted);font-weight:700;text-transform:uppercase;">Internal Avg</div>
              <div style="font-size:14px;font-weight:700;color:var(--ink);margin-top:2px;">{m.avg}</div>
            </div>
            
            <div style="width:24px;color:var(--ink-soft);display:flex;justify-content:center;"><Scale size={16}/></div>
            
            <div style="text-align:left;">
              <div style="font-size:10px;color:var(--ink-muted);font-weight:700;text-transform:uppercase;">Market Rate</div>
              <div style="font-size:14px;font-weight:700;color:var(--ink);margin-top:2px;">{m.market}</div>
            </div>
            
            <div style="width:100px;text-align:right;">
              <div style="font-size:12px;font-weight:700;color:{m.state.includes('Leading')?'#16a34a':'#ef4444'};background:{m.state.includes('Leading')?'#dcfce7':'#fef2f2'};display:inline-flex;padding:4px 8px;border-radius:4px;">
                {m.delta}
              </div>
            </div>
          </div>
        </div>
      {/each}
    </div>

  </div>
</div>
