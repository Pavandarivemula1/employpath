<script lang="ts">
  import { PartyPopper, Target, Gift, HelpCircle } from 'lucide-svelte';

  const bonuses = [
    { target: 'Q1 Sales Commission (Tier B)', status: 'Calculating Pool', amount: '$4,200',  icon: Target },
    { target: '2025 Annual Performance Bonus', status: 'Paid Out', amount: '$14,500',  icon: PartyPopper },
    { target: 'New Hire Engineering Referral', status: 'Pending 90-Day Mark', amount: '$2,500', icon: Gift },
  ];
</script>

<svelte:head><title>Bonus & Incentives — EmployPath</title></svelte:head>

<div style="background:var(--surface);padding:28px 32px 36px;position:relative;overflow:hidden;flex-shrink:0;border-bottom:1px solid var(--border);">
  <div style="position:relative;z-index:1;display:flex;align-items:flex-end;justify-content:space-between;flex-wrap:wrap;gap:12px;">
    <div>
      <span style="color:var(--accent);display:block;margin-bottom:8px;font-size:11px;font-weight:700;text-transform:uppercase;letter-spacing:.12em;">Performance Payouts</span>
      <h1 style="font-family:'Instrument Serif',serif;font-size:clamp(20px,2.5vw,30px);color:var(--ink);line-height:1.1;letter-spacing:-.02em;">
        Bonus & Incentive <em style="color:var(--accent);">Programs</em>
      </h1>
      <p style="font-size:12px;color:var(--ink-muted);margin-top:4px;">Monitor your variable OTE pipelines, discretionary payouts, and specific talent referral matrices</p>
    </div>
  </div>
</div>

<div style="padding:20px 32px 48px;overflow-y:auto;flex:1;">
  <div class="mini-card" style="border-radius:var(--r-lg);">
    <div class="mini-card-title">My Variable Compensation History</div>
    
    <div style="display:flex;flex-direction:column;gap:16px;">
      {#each bonuses as b}
        <div style="padding:20px;border:1px solid var(--border);border-radius:var(--r-md);background:var(--white);display:flex;align-items:center;justify-content:space-between;opacity:{b.status.includes('Paid')?'.5':'1'};">
          <div style="display:flex;align-items:center;gap:16px;">
            <div style="width:40px;height:40px;border-radius:10px;background:rgba(16,185,129,.1);color:var(--accent);border:1px solid var(--border);display:flex;align-items:center;justify-content:center;">
              <b.icon size={20}/>
            </div>
            <div>
              <div style="font-size:14.5px;font-weight:700;color:var(--ink);">{b.target}</div>
              <div style="font-size:11px;font-weight:600;color:var(--ink-soft);text-transform:uppercase;margin-top:4px;">{b.status}</div>
            </div>
          </div>
          
          <div style="display:flex;align-items:center;gap:24px;">
            <div style="font-size:20px;font-weight:700;font-family:'Instrument Serif',serif;color:{b.status.includes('Paid')?'var(--ink-soft)':'#10b981'};">{b.amount}</div>
            <button class="btn btn-ghost" style="padding:6px;color:var(--ink-muted);" title="View Calculation Metric"><HelpCircle size={16}/></button>
          </div>
        </div>
      {/each}
    </div>

  </div>
</div>
