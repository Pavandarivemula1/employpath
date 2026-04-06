<script lang="ts">
  import { BarChart2, Users, Briefcase, TrendingUp } from 'lucide-svelte';
</script>
<svelte:head><title>Client Hub Dashboard — Freelance Marketplace</title></svelte:head>
<div style="background:var(--surface);padding:28px 32px 36px;flex-shrink:0;border-bottom:1px solid var(--border);">
  <span style="color:#7c3aed;display:block;margin-bottom:8px;font-size:11px;font-weight:700;text-transform:uppercase;letter-spacing:.12em;">Client Hub</span>
  <h1 style="font-family:'Instrument Serif',serif;font-size:clamp(20px,2.5vw,30px);color:var(--ink);letter-spacing:-.02em;">Client <em style="color:#7c3aed;">Dashboard</em></h1>
  <p style="font-size:12px;color:var(--ink-muted);margin-top:4px;">Complete view of your organisation's freelance spending and project pipeline</p>
</div>
<div style="padding:20px 32px 48px;overflow-y:auto;flex:1;">
  <div style="display:grid;grid-template-columns:repeat(4,1fr);gap:14px;margin-bottom:20px;">
    {#each [[Briefcase,'Active Projects','5','#7c3aed'],[Users,'Active Freelancers','7','#2563eb'],[BarChart2,'Total Spend','₹17,82,000','#10b981'],[TrendingUp,'Budgeted Remaining','₹9,40,000','#d97706']] as [Icon,lbl,val,color]}
      <div class="mini-card" style="border-radius:var(--r-lg);text-align:center;">
        <div style="width:36px;height:36px;border-radius:9px;background:{color}18;color:{color};display:flex;align-items:center;justify-content:center;margin:0 auto 8px;"><Icon size={16}/></div>
        <div style="font-size:10px;font-weight:700;text-transform:uppercase;color:var(--ink-muted);">{lbl}</div>
        <div style="font-family:'Instrument Serif',serif;font-size:20px;color:{color};font-weight:700;">{val}</div>
      </div>
    {/each}
  </div>
  <div class="mini-card" style="border-radius:var(--r-lg);">
    <div style="font-size:13px;font-weight:700;color:var(--ink);margin-bottom:14px;">Active Projects by Budget</div>
    {#each [['E-Commerce Revamp','₹2,40,000','₹2,40,000',100],['Cloud Migration','₹4,50,000','₹4,20,000',93],['AI Chatbot','₹3,80,000','₹1,20,000',32],['Data Pipeline','₹1,20,000','₹40,000',33]] as [p,budget,spent,pct]}
      <div style="display:flex;align-items:center;gap:14px;padding:10px 0;border-bottom:1px solid var(--border);">
        <div style="flex:1;"><div style="font-size:12.5px;font-weight:700;color:var(--ink);">{p}</div><div style="font-size:11px;color:var(--ink-muted);">{spent} of {budget}</div></div>
        <div style="width:130px;">
          <div style="height:6px;background:var(--surface);border-radius:3px;overflow:hidden;border:1px solid var(--border);"><div style="height:100%;width:{pct}%;background:{pct>80?'#ef4444':'#7c3aed'};border-radius:3px;"></div></div>
        </div>
      </div>
    {/each}
  </div>
</div>
