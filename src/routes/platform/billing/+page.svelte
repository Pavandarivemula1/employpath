<script lang="ts">
  import { CreditCard, ArrowUpRight, TrendingDown } from 'lucide-svelte';

  const blocks = [
    { title: 'Global SaaS Processing Volume (MRR)', val: '$8.42M', delta: '+14% YoY', icon: ArrowUpRight, color: '#16a34a' },
    { title: 'Failed Subscription Dunning', val: '$14,200', delta: '-2%', icon: TrendingDown, color: '#ef4444' }
  ];
</script>

<svelte:head><title>Platform Billing — EmployPath</title></svelte:head>

<div style="background:var(--surface);padding:28px 32px 36px;position:relative;overflow:hidden;flex-shrink:0;border-bottom:1px solid var(--border);">
  <div style="position:relative;z-index:1;display:flex;align-items:flex-end;justify-content:space-between;flex-wrap:wrap;gap:12px;">
    <div>
      <span style="color:var(--accent);display:block;margin-bottom:8px;font-size:11px;font-weight:700;text-transform:uppercase;letter-spacing:.12em;">Enterprise Revenue Pipelines</span>
      <h1 style="font-family:'Instrument Serif',serif;font-size:clamp(20px,2.5vw,30px);color:var(--ink);line-height:1.1;letter-spacing:-.02em;">
        Subscription & <em style="color:var(--accent);">Billing</em>
      </h1>
      <p style="font-size:12px;color:var(--ink-muted);margin-top:4px;">Stripe gateway orchestration mapping per-user seat capacities against corporate invoices</p>
    </div>
  </div>
</div>

<div style="padding:20px 32px 48px;overflow-y:auto;flex:1;">
  <div style="display:grid;grid-template-columns:repeat(auto-fit, minmax(300px, 1fr));gap:20px;">
    {#each blocks as b}
      <div style="background:var(--white);border:1px solid var(--border);border-radius:var(--r-md);padding:24px;display:flex;flex-direction:column;">
         <div style="font-size:11px;font-weight:700;text-transform:uppercase;color:var(--ink-muted);margin-bottom:12px;">{b.title}</div>
         <div style="display:flex;align-items:center;justify-content:space-between;margin-top:auto;">
           <div style="font-size:32px;font-weight:700;font-family:'Instrument Serif',serif;color:var(--ink);">{b.val}</div>
           <div style="display:flex;align-items:center;gap:4px;font-size:12px;font-weight:700;color:{b.color};padding:4px 8px;background:var(--surface);border:1px solid var(--border);border-radius:100px;">
             <b.icon size={14}/> {b.delta}
           </div>
         </div>
      </div>
    {/each}
  </div>

  <div class="mini-card" style="border-radius:var(--r-lg);margin-top:24px;">
    <div class="mini-card-title"><CreditCard size={16}/> Enterprise Invoicing (Trailing 30 Days)</div>
    <div style="display:flex;align-items:center;justify-content:center;height:240px;border:1px dashed var(--border);background:var(--surface);border-radius:var(--r-md);color:var(--ink-soft);font-size:12px;font-weight:600;">
      [Chart Component Canvas: Stripe MRR Arrays]
    </div>
  </div>
</div>
