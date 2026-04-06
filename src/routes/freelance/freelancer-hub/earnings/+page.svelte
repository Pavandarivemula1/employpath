<script lang="ts">
  import { DollarSign, TrendingUp, Wallet, Clock } from 'lucide-svelte';
</script>
<svelte:head><title>Earnings Overview — Freelancer Hub</title></svelte:head>
<div style="background:var(--surface);padding:28px 32px 36px;flex-shrink:0;border-bottom:1px solid var(--border);">
  <span style="color:#7c3aed;display:block;margin-bottom:8px;font-size:11px;font-weight:700;text-transform:uppercase;letter-spacing:.12em;">Freelancer Hub</span>
  <h1 style="font-family:'Instrument Serif',serif;font-size:clamp(20px,2.5vw,30px);color:var(--ink);letter-spacing:-.02em;">Earnings <em style="color:#7c3aed;">Overview</em></h1>
</div>
<div style="padding:20px 32px 48px;overflow-y:auto;flex:1;">
  <div style="display:grid;grid-template-columns:repeat(4,1fr);gap:14px;margin-bottom:20px;">
    {#each [[DollarSign,'Total Earned','₹8,40,000','#7c3aed'],[TrendingUp,'This Month','₹2,20,000','#10b981'],[Wallet,'In Escrow','₹6,20,000','#2563eb'],[Clock,'Pending Release','₹80,000','#d97706']] as [Icon,lbl,val,color]}
      <div class="mini-card" style="border-radius:var(--r-lg);text-align:center;">
        <div style="width:36px;height:36px;border-radius:9px;background:{color}18;color:{color};display:flex;align-items:center;justify-content:center;margin:0 auto 8px;"><Icon size={16}/></div>
        <div style="font-size:10px;font-weight:700;text-transform:uppercase;color:var(--ink-muted);">{lbl}</div>
        <div style="font-family:'Instrument Serif',serif;font-size:20px;color:{color};font-weight:700;">{val}</div>
      </div>
    {/each}
  </div>
  <div class="mini-card" style="border-radius:var(--r-lg);">
    <div style="font-size:13px;font-weight:700;color:var(--ink);margin-bottom:14px;">Monthly Earnings (2026)</div>
    <div style="display:flex;align-items:flex-end;gap:8px;height:80px;">
      {#each [[180,'Jan'],[220,'Feb'],[140,'Mar'],[220,'Apr']] as [h,m]}
        <div style="flex:1;display:flex;flex-direction:column;align-items:center;gap:4px;">
          <div style="width:100%;height:{h/3}px;background:#7c3aed;border-radius:4px 4px 0 0;opacity:{m==='Apr'?1:.6};"></div>
          <span style="font-size:10px;color:var(--ink-muted);">{m}</span>
        </div>
      {/each}
    </div>
  </div>
</div>
