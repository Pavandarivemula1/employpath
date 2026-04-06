<script lang="ts">
  const kpis = [
    { label:'Total Projects',          val:'18',          trend:'+3 vs last month' },
    { label:'Platform Spend',          val:'₹27,82,000',  trend:'+12% vs last month' },
    { label:'Avg Freelancer Rating',   val:'4.8★',        trend:'Stable' },
    { label:'On-time Delivery Rate',   val:'91%',         trend:'+4% vs last month' },
    { label:'Active Freelancers',      val:'7',           trend:'+2 new this month' },
    { label:'Avg Project Duration',    val:'18 days',     trend:'-2 days vs avg' },
  ];
</script>
<svelte:head><title>Marketplace Analytics — Freelance Marketplace</title></svelte:head>
<div style="background:var(--surface);padding:28px 32px 36px;flex-shrink:0;border-bottom:1px solid var(--border);">
  <span style="color:#7c3aed;display:block;margin-bottom:8px;font-size:11px;font-weight:700;text-transform:uppercase;letter-spacing:.12em;">Analytics</span>
  <h1 style="font-family:'Instrument Serif',serif;font-size:clamp(20px,2.5vw,30px);color:var(--ink);letter-spacing:-.02em;">Marketplace <em style="color:#7c3aed;">Analytics</em></h1>
  <p style="font-size:12px;color:var(--ink-muted);margin-top:4px;">90-day performance summary across all freelance activities</p>
</div>
<div style="padding:20px 32px 48px;overflow-y:auto;flex:1;">
  <div style="display:grid;grid-template-columns:repeat(3,1fr);gap:14px;margin-bottom:24px;">
    {#each kpis as k}
      <div class="mini-card" style="border-radius:var(--r-lg);">
        <div style="font-size:10px;font-weight:700;text-transform:uppercase;color:var(--ink-muted);margin-bottom:4px;">{k.label}</div>
        <div style="font-family:'Instrument Serif',serif;font-size:24px;color:#7c3aed;font-weight:700;margin-bottom:2px;">{k.val}</div>
        <div style="font-size:10px;color:#10b981;font-weight:600;">{k.trend}</div>
      </div>
    {/each}
  </div>
  <div class="mini-card" style="border-radius:var(--r-lg);">
    <div style="font-size:13px;font-weight:700;color:var(--ink);margin-bottom:16px;">Spend by Category (Apr 2026)</div>
    <div style="display:flex;flex-direction:column;gap:12px;">
      {#each [['Web Development','₹12,40,000',67],['AI & Data','₹5,00,000',27],['Design','₹72,000',4],['Security','₹1,70,000',9]] as [cat,val,pct]}
        <div>
          <div style="display:flex;justify-content:space-between;font-size:12px;margin-bottom:4px;"><span style="font-weight:600;color:var(--ink);">{cat}</span><span style="color:#7c3aed;font-weight:700;">{val}</span></div>
          <div style="height:6px;background:var(--surface);border-radius:3px;overflow:hidden;border:1px solid var(--border);"><div style="height:100%;width:{pct}%;background:linear-gradient(90deg,#7c3aed,#a78bfa);border-radius:3px;"></div></div>
        </div>
      {/each}
    </div>
  </div>
</div>
