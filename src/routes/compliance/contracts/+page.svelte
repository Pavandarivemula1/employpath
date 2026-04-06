<script lang="ts">
  import { FileSignature, CheckCircle2, Clock, ShieldAlert } from 'lucide-svelte';

  const contracts = [
    { target: 'Alex Torres (At-Will)', executed: 'Jan 01, 2026', expires: 'No Expiry', status: 'Compliant' },
    { target: 'Vendor: Stripe Inc.', executed: 'Mar 15, 2024', expires: 'Mar 15, 2026', status: 'Expiring Soon' },
    { target: 'Contractor: David Kim', executed: 'Aug 01, 2025', expires: 'Jan 31, 2026', status: 'Expired Violation' },
  ];
</script>

<svelte:head><title>Contract Compliance — EmployPath</title></svelte:head>

<div style="background:var(--surface);padding:28px 32px 36px;position:relative;overflow:hidden;flex-shrink:0;border-bottom:1px solid var(--border);">
  <div style="position:relative;z-index:1;display:flex;align-items:flex-end;justify-content:space-between;flex-wrap:wrap;gap:12px;">
    <div>
      <span style="color:var(--accent);display:block;margin-bottom:8px;font-size:11px;font-weight:700;text-transform:uppercase;letter-spacing:.12em;">Legally Binding Execution</span>
      <h1 style="font-family:'Instrument Serif',serif;font-size:clamp(20px,2.5vw,30px);color:var(--ink);line-height:1.1;letter-spacing:-.02em;">
        Contract <em style="color:var(--accent);">Compliance</em>
      </h1>
      <p style="font-size:12px;color:var(--ink-muted);margin-top:4px;">Monitor external vendor deadlines and track ongoing Internal/Contractor validity timelines</p>
    </div>
  </div>
</div>

<div style="padding:20px 32px 48px;overflow-y:auto;flex:1;">
  <div class="mini-card" style="border-radius:var(--r-lg);">
    <div class="mini-card-title">Validity Check Monitors</div>
    
    <div style="display:flex;flex-direction:column;gap:16px;">
      {#each contracts as c}
        <div style="padding:20px;border:1px solid {c.status.includes('Expired')?'#fca5a5':c.status.includes('Expiring')?'#fcd34d':'var(--border)'};border-radius:var(--r-md);background:{c.status.includes('Expired')?'#fef2f2':c.status.includes('Expiring')?'#fffbeb':'var(--white)'};display:flex;align-items:center;justify-content:space-between;">
          <div style="display:flex;align-items:center;gap:16px;">
            <div style="width:40px;height:40px;border-radius:10px;background:var(--surface);color:{c.status.includes('Expired')?'#ef4444':c.status.includes('Expiring')?'#f59e0b':'#16a34a'};border:1px solid var(--border);display:flex;align-items:center;justify-content:center;">
              {#if c.status.includes('Expired')} <ShieldAlert size={20}/> {:else if c.status.includes('Expiring')} <Clock size={20}/> {:else} <CheckCircle2 size={20}/> {/if}
            </div>
            <div>
              <div style="font-size:15px;font-weight:700;color:var(--ink);">{c.target}</div>
              <div style="font-size:11px;font-weight:600;color:var(--ink-soft);text-transform:uppercase;margin-top:4px;">Executed: {c.executed}</div>
            </div>
          </div>
          
          <div style="display:flex;align-items:center;gap:32px;">
            <div style="text-align:right;">
              <div style="font-size:11px;color:var(--ink-soft);font-weight:600;text-transform:uppercase;">Termination Trajectory</div>
              <div style="font-size:14px;font-weight:700;color:{c.status.includes('Expired')?'#ef4444':'var(--ink)'};margin-top:2px;">{c.expires}</div>
            </div>
            <div style="text-align:right;width:120px;">
              <div style="font-size:11px;font-weight:700;color:{c.status.includes('Expired')?'#b91c1c':c.status.includes('Expiring')?'#b45309':'#16a34a'};text-transform:uppercase;margin-top:2px;display:inline-flex;background:white;border:1px solid var(--border);padding:4px 8px;border-radius:100px;">
                {c.status}
              </div>
            </div>
            <button class="btn btn-outline" style="font-size:11px;padding:6px 12px;background:white;"><FileSignature size={14}/> Execute Renewal</button>
          </div>
        </div>
      {/each}
    </div>

  </div>
</div>
