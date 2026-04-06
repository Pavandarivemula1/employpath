<script lang="ts">
  import { CheckCircle2, Circle, ShieldCheck, HeartPulse, Stethoscope, ArrowRight } from 'lucide-svelte';

  const benefits = [
    { title: 'Premium Health & Vision', provider: 'BlueCross Shield', cover: 'Full Family + Dependents', cost: '$0 / month (Company Paid)', status: 'Enrolled', icon: HeartPulse },
    { title: 'Standard Dental Plan', provider: 'Delta Dental PPO', cover: 'Employee Only', cost: '$12 / month', status: 'Pending Selection', icon: Stethoscope },
    { title: 'Life Insurance ($500k)', provider: 'MetLife Assurance', cover: 'Primary Beneficiary', cost: '$0 / month', status: 'Enrolled', icon: ShieldCheck },
  ];
</script>

<svelte:head><title>Benefits Enrollment — EmployPath</title></svelte:head>

<div style="background:var(--surface);padding:28px 32px 36px;position:relative;overflow:hidden;flex-shrink:0;border-bottom:1px solid var(--border);">
  <div style="position:relative;z-index:1;display:flex;align-items:flex-end;justify-content:space-between;flex-wrap:wrap;gap:12px;">
    <div>
      <span style="color:var(--accent);display:block;margin-bottom:8px;font-size:11px;font-weight:700;text-transform:uppercase;letter-spacing:.12em;">My Coverage</span>
      <h1 style="font-family:'Instrument Serif',serif;font-size:clamp(20px,2.5vw,30px);color:var(--ink);line-height:1.1;letter-spacing:-.02em;">
        Benefits <em style="color:var(--accent);">Enrollment</em>
      </h1>
      <p style="font-size:12px;color:var(--ink-muted);margin-top:4px;">Select, verify, and declare your mandatory insurance configurations for the fiscal year</p>
    </div>
  </div>
</div>

<div style="padding:20px 32px 48px;overflow-y:auto;flex:1;">
  <div class="mini-card" style="border-radius:var(--r-lg);">
    <div class="mini-card-title">Fiscal Year 2026 Packet</div>
    
    <div style="display:flex;flex-direction:column;gap:16px;">
      {#each benefits as b}
        <div style="padding:24px;border:1px solid {b.status==='Enrolled'?'#10b981':'var(--border)'};border-radius:var(--r-md);background:{b.status==='Enrolled'?'#f0fdf4':'var(--white)'};display:flex;align-items:center;justify-content:space-between;transition:all .2s;">
          <div style="display:flex;align-items:center;gap:20px;">
            <div style="color:{b.status==='Enrolled'?'#10b981':'var(--ink-muted)'};"><b.icon size={28}/></div>
            <div>
              <div style="font-size:16px;font-weight:700;color:var(--ink);">{b.title}</div>
              <div style="font-size:12px;color:var(--ink-soft);margin-top:4px;display:flex;gap:12px;">
                <span>Provider: <strong style="color:var(--ink);">{b.provider}</strong></span>
                <span>•</span>
                <span>Coverage: <strong style="color:var(--ink);">{b.cover}</strong></span>
              </div>
            </div>
          </div>
          
          <div style="display:flex;align-items:center;gap:32px;">
            <div style="text-align:right;">
              <div style="font-size:11px;color:var(--ink-soft);font-weight:600;text-transform:uppercase;">Cost Deduction</div>
              <div style="font-size:14px;font-weight:700;color:{b.cost.includes('$0')?'#10b981':'var(--ink)'};margin-top:2px;">{b.cost}</div>
            </div>
            
            <div style="width:160px;display:flex;justify-content:flex-end;">
              {#if b.status === 'Enrolled'}
                <div style="display:flex;align-items:center;gap:6px;color:#10b981;font-weight:700;font-size:13px;"><CheckCircle2 size={16}/> Enrolled</div>
              {:else}
                <button class="btn btn-accent" style="font-size:12px;padding:8px 14px;">Select Plan <ArrowRight size={14}/></button>
              {/if}
            </div>
          </div>
        </div>
      {/each}
    </div>

  </div>
</div>
