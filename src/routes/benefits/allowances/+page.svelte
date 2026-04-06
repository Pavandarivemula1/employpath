<script lang="ts">
  import { Wallet, Home, Plane, Wifi, CheckCircle2 } from 'lucide-svelte';

  const allowances = [
    { name: 'Remote Internet Stipend', type: 'Monthly Auto', amount: '$75.00', used: 75, limit: 75, icon: Wifi },
    { name: 'Wellness & Gym Cover', type: 'Annual Claim', amount: '$450.00', used: 150, limit: 600, icon: Wallet },
    { name: 'Commuter & Travel Tolls', type: 'Monthly Cap', amount: '$120.00', used: 0, limit: 200, icon: Plane },
  ];
</script>

<svelte:head><title>Company Allowances — EmployPath</title></svelte:head>

<div style="background:var(--surface);padding:28px 32px 36px;position:relative;overflow:hidden;flex-shrink:0;border-bottom:1px solid var(--border);">
  <div style="position:relative;z-index:1;display:flex;align-items:flex-end;justify-content:space-between;flex-wrap:wrap;gap:12px;">
    <div>
      <span style="color:var(--accent);display:block;margin-bottom:8px;font-size:11px;font-weight:700;text-transform:uppercase;letter-spacing:.12em;">Corporate Perks</span>
      <h1 style="font-family:'Instrument Serif',serif;font-size:clamp(20px,2.5vw,30px);color:var(--ink);line-height:1.1;letter-spacing:-.02em;">
        Available <em style="color:var(--accent);">Allowances</em>
      </h1>
      <p style="font-size:12px;color:var(--ink-muted);margin-top:4px;">Monitor structural limits applied automatically independent of traditional payroll</p>
    </div>
  </div>
</div>

<div style="padding:20px 32px 48px;overflow-y:auto;flex:1;">
  <div class="mini-card" style="border-radius:var(--r-lg);">
    <div class="mini-card-title">My Allowance Limits</div>
    
    <div style="display:grid;grid-template-columns:repeat(auto-fit, minmax(300px, 1fr));gap:20px;">
      {#each allowances as a}
        <div style="padding:20px;border:1px solid var(--border);border-radius:var(--r-md);background:var(--white);display:flex;flex-direction:column;">
          <div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:16px;">
            <div style="display:flex;align-items:center;gap:12px;">
              <div style="width:40px;height:40px;background:var(--surface);color:var(--ink-soft);border:1px solid var(--border);border-radius:10px;display:flex;align-items:center;justify-content:center;"><a.icon size={20}/></div>
              <div>
                <div style="font-size:14px;font-weight:700;color:var(--ink);">{a.name}</div>
                <div style="font-size:11px;font-weight:600;color:var(--ink-soft);text-transform:uppercase;margin-top:4px;">{a.type}</div>
              </div>
            </div>
          </div>
          
          <div style="flex:1;background:var(--surface);border:1px solid var(--border);border-radius:var(--r-sm);padding:14px;">
            <div style="display:flex;justify-content:space-between;font-size:12px;margin-bottom:8px;font-weight:600;">
              <span style="color:var(--ink-soft);">Usage Trajectory</span>
              <span style="color:var(--ink);">${a.used} <span style="font-weight:400;color:var(--ink-muted);">of ${a.limit}</span></span>
            </div>
            <div style="height:6px;background:var(--white);border-radius:10px;border:1px solid var(--border);overflow:hidden;">
              <div style="height:100%;background:{a.used === a.limit ? '#10b981' : 'var(--accent)'};width:{(a.used/a.limit)*100}%;"></div>
            </div>
            {#if a.used === a.limit}
              <div style="font-size:11px;color:#10b981;font-weight:700;margin-top:8px;display:flex;align-items:center;gap:4px;"><CheckCircle2 size={12}/> Fully Utilized Limit</div>
            {/if}
          </div>
        </div>
      {/each}
    </div>
  </div>
</div>
