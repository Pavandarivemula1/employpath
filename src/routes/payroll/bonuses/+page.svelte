<script lang="ts">
  import { Gift, Target, Sparkles, Plus, Award } from 'lucide-svelte';

  const bonuses = [
    { name: 'Q1 Performance Bonus', type: 'KPI Linked', amount: '$45,000 pool', approved: 24, pending: 4 },
    { name: 'Festival Bonus (Diwali)', type: 'Fixed Percentage', amount: '8.33% Basic', approved: 142, pending: 0 },
    { name: 'Referral Bonus', type: 'Flat Amount', amount: '$5,000 each', approved: 3, pending: 1 },
  ];
</script>

<svelte:head><title>Bonuses & Incentives — EmployPath</title></svelte:head>

<div style="background:var(--surface);padding:28px 32px 36px;position:relative;overflow:hidden;flex-shrink:0;border-bottom:1px solid var(--border);">
  <div style="position:relative;z-index:1;display:flex;align-items:flex-end;justify-content:space-between;flex-wrap:wrap;gap:12px;">
    <div>
      <span style="color:var(--accent);display:block;margin-bottom:8px;font-size:11px;font-weight:700;text-transform:uppercase;letter-spacing:.12em;">Variable Comp</span>
      <h1 style="font-family:'Instrument Serif',serif;font-size:clamp(20px,2.5vw,30px);color:var(--ink);line-height:1.1;letter-spacing:-.02em;">
        Bonuses & <em style="color:var(--accent);">Incentives</em>
      </h1>
      <p style="font-size:12px;color:var(--ink-muted);margin-top:4px;">Manage performance pools, referral payouts, and structural festival bonuses</p>
    </div>
    <div style="display:flex;gap:8px;">
      <button class="btn btn-accent" style="font-size:12px;padding:8px 14px;"><Plus size={14}/> Declare Bonus</button>
    </div>
  </div>
</div>

<div style="padding:20px 32px 48px;overflow-y:auto;flex:1;">
  <div class="mini-card" style="border-radius:var(--r-lg);">
    <div class="mini-card-title">Active Bonus Programs</div>
    
    <div style="display:flex;flex-direction:column;gap:12px;">
      {#each bonuses as b}
        <div style="padding:16px 20px;border:1px solid var(--border);border-radius:var(--r-md);display:flex;align-items:center;justify-content:space-between;background:var(--white);">
          <div style="display:flex;align-items:center;gap:16px;">
            <div style="width:40px;height:40px;background:#fef3c7;border-radius:10px;display:flex;align-items:center;justify-content:center;color:#d97706;">
              <Award size={20} />
            </div>
            <div>
              <div style="font-size:14px;font-weight:600;color:var(--ink);">{b.name}</div>
              <div style="font-size:11.5px;color:var(--ink-soft);margin-top:2px;">{b.type} • <span style="font-weight:600;color:var(--ink);">{b.amount}</span></div>
            </div>
          </div>
          <div style="text-align:right;">
            <div style="font-size:12px;font-weight:600;color:#16a34a;">{b.approved} Approved</div>
            {#if b.pending > 0}
              <div style="font-size:11px;color:#d97706;margin-top:2px;">{b.pending} Pending Review</div>
            {:else}
              <div style="font-size:11px;color:var(--ink-muted);margin-top:2px;">Fully Processed</div>
            {/if}
          </div>
        </div>
      {/each}
    </div>

  </div>
</div>
