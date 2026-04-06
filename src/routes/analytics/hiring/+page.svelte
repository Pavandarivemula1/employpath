<script lang="ts">
  import { Filter, CalendarClock, DollarSign, Crosshair, HelpCircle } from 'lucide-svelte';

  const efficiency = [
    { label: 'Avg Time-to-Offer', value: '28 Days', benchmark: 'Target: 21 Days', icon: CalendarClock, critical: true },
    { label: 'Avg Cost-per-Hire', value: '$4,250', benchmark: 'Target: <$5k', icon: DollarSign, critical: false },
    { label: 'Offer Acceptance Rate', value: '82%', benchmark: 'Target: >85%', icon: Crosshair, critical: false },
  ];
</script>

<svelte:head><title>Hiring Efficiency — EmployPath</title></svelte:head>

<div style="background:var(--surface);padding:28px 32px 36px;position:relative;overflow:hidden;flex-shrink:0;border-bottom:1px solid var(--border);">
  <div style="position:relative;z-index:1;display:flex;align-items:flex-end;justify-content:space-between;flex-wrap:wrap;gap:12px;">
    <div>
      <span style="color:var(--accent);display:block;margin-bottom:8px;font-size:11px;font-weight:700;text-transform:uppercase;letter-spacing:.12em;">Pipeline Analysis</span>
      <h1 style="font-family:'Instrument Serif',serif;font-size:clamp(20px,2.5vw,30px);color:var(--ink);line-height:1.1;letter-spacing:-.02em;">
        Hiring <em style="color:var(--accent);">Efficiency</em>
      </h1>
      <p style="font-size:12px;color:var(--ink-muted);margin-top:4px;">Examine precise ATS funnel conversion bottlenecks and strict cost metrics</p>
    </div>
  </div>
</div>

<div style="padding:20px 32px 48px;overflow-y:auto;flex:1;">
  <div style="display:grid;grid-template-columns:repeat(auto-fit, minmax(280px, 1fr));gap:16px;margin-bottom:24px;">
    {#each efficiency as e}
      <div style="background:var(--white);border:1px solid var(--border);border-radius:var(--r-md);padding:20px;display:flex;align-items:center;justify-content:space-between;">
        <div>
          <div style="display:flex;align-items:center;gap:8px;color:var(--ink-soft);margin-bottom:8px;">
            <e.icon size={16} />
            <span style="font-size:11px;font-weight:700;text-transform:uppercase;">{e.label}</span>
          </div>
          <div style="font-size:28px;font-weight:700;font-family:'Instrument Serif',serif;color:{e.critical?'#ef4444':'var(--ink)'};line-height:1;">{e.value}</div>
          <div style="font-size:11.5px;font-weight:600;color:var(--ink-muted);margin-top:8px;">{e.benchmark}</div>
        </div>
        {#if e.critical}
          <div style="width:36px;height:36px;background:#fef2f2;border:1px solid #fecaca;color:#ef4444;border-radius:8px;display:flex;align-items:center;justify-content:center;">
             <HelpCircle size={18}/>
          </div>
        {/if}
      </div>
    {/each}
  </div>

  <div class="mini-card" style="border-radius:var(--r-lg);">
    <div class="mini-card-title"><Filter size={16}/> Sourcing Channel Effectiveness</div>
    
    <div style="display:flex;flex-direction:column;gap:12px;">
      <div style="display:flex;align-items:center;justify-content:space-between;background:var(--surface);border:1px solid var(--border);border-radius:var(--r-md);padding:14px;">
        <div style="font-size:13px;font-weight:600;color:var(--ink);width:200px;">Internal Employee Referrals</div>
        <div style="flex:1;background:var(--white);height:6px;border-radius:4px;overflow:hidden;border:1px solid var(--border);"><div style="width:45%;height:100%;background:var(--accent);"></div></div>
        <div style="width:120px;text-align:right;font-size:13px;font-weight:700;color:var(--ink);">45% (<span style="color:#16a34a;">High Conv.</span>)</div>
      </div>
      <div style="display:flex;align-items:center;justify-content:space-between;background:var(--surface);border:1px solid var(--border);border-radius:var(--r-md);padding:14px;">
        <div style="font-size:13px;font-weight:600;color:var(--ink);width:200px;">LinkedIn Inbound & Outbound</div>
        <div style="flex:1;background:var(--white);height:6px;border-radius:4px;overflow:hidden;border:1px solid var(--border);"><div style="width:35%;height:100%;background:var(--accent);"></div></div>
        <div style="width:120px;text-align:right;font-size:13px;font-weight:700;color:var(--ink);">35%</div>
      </div>
    </div>
  </div>
</div>
