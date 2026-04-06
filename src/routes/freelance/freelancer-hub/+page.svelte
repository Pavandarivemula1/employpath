<script lang="ts">
  import { Briefcase, Clock, Star, TrendingUp } from 'lucide-svelte';
</script>
<svelte:head><title>Freelancer Hub — Freelance Marketplace</title></svelte:head>
<div style="background:var(--surface);padding:28px 32px 36px;flex-shrink:0;border-bottom:1px solid var(--border);">
  <span style="color:#7c3aed;display:block;margin-bottom:8px;font-size:11px;font-weight:700;text-transform:uppercase;letter-spacing:.12em;">Freelancer Hub</span>
  <h1 style="font-family:'Instrument Serif',serif;font-size:clamp(20px,2.5vw,30px);color:var(--ink);letter-spacing:-.02em;">Freelancer <em style="color:#7c3aed;">Dashboard</em></h1>
  <p style="font-size:12px;color:var(--ink-muted);margin-top:4px;">Welcome back, Priya! Here's your full marketplace overview.</p>
</div>
<div style="padding:20px 32px 48px;overflow-y:auto;flex:1;">
  <div style="display:grid;grid-template-columns:repeat(4,1fr);gap:14px;margin-bottom:20px;">
    {#each [[Briefcase,'Active Projects','3','#7c3aed'],[Clock,'Hours This Month','142','#2563eb'],[Star,'Avg Rating','4.9','#f59e0b'],[TrendingUp,'Earned (Apr)','₹2,20,000','#10b981']] as [Icon,lbl,val,color]}
      <div class="mini-card" style="border-radius:var(--r-lg);text-align:center;">
        <div style="width:36px;height:36px;border-radius:9px;background:{color}18;color:{color};display:flex;align-items:center;justify-content:center;margin:0 auto 8px;"><Icon size={16}/></div>
        <div style="font-size:10px;font-weight:700;text-transform:uppercase;color:var(--ink-muted);">{lbl}</div>
        <div style="font-family:'Instrument Serif',serif;font-size:22px;color:{color};font-weight:700;">{val}</div>
      </div>
    {/each}
  </div>
  <div class="mini-card" style="border-radius:var(--r-lg);">
    <div style="font-size:13px;font-weight:700;color:var(--ink);margin-bottom:14px;">Active Projects</div>
    {#each [['E-Commerce Platform Revamp','Apr 18','60%'],['Cloud Migration Strategy','Jul 10','5%'],['AI Chatbot Integration','Apr 25','40%']] as [p,due,pct]}
      <div style="display:flex;align-items:center;gap:14px;padding:10px 0;border-bottom:1px solid var(--border);">
        <div style="flex:1;"><div style="font-size:12.5px;font-weight:700;color:var(--ink);">{p}</div><div style="font-size:11px;color:var(--ink-muted);">Due {due}</div></div>
        <div style="width:120px;"><div style="height:5px;background:var(--surface);border-radius:3px;overflow:hidden;border:1px solid var(--border);"><div style="height:100%;width:{pct};background:#7c3aed;border-radius:3px;"></div></div><div style="font-size:10px;color:#7c3aed;font-weight:700;text-align:right;margin-top:2px;">{pct}</div></div>
      </div>
    {/each}
  </div>
</div>
