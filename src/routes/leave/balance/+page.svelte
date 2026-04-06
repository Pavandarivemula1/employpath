<script lang="ts">
  import { ShieldCheck, History, ArrowRightCircle } from 'lucide-svelte';

  const balances = [
    { type: 'Casual / Paid Leave', accrued: 12, used: 4, remaining: 8, carry: 2, total: 10, color: '#6366f1' },
    { type: 'Sick Leave', accrued: 8, used: 2, remaining: 6, carry: 0, total: 6, color: '#ef4444' },
    { type: 'Unpaid Leave (LWP)', accrued: '--', used: 3, remaining: '--', carry: '--', total: '--', color: '#64748b' },
  ];
</script>

<svelte:head><title>Leave Balances — EmployPath</title></svelte:head>

<div style="background:var(--surface);padding:28px 32px 36px;position:relative;overflow:hidden;flex-shrink:0;border-bottom:1px solid var(--border);">
  <div style="position:relative;z-index:1;display:flex;align-items:flex-end;justify-content:space-between;flex-wrap:wrap;gap:12px;">
    <div>
      <span style="color:var(--accent);display:block;margin-bottom:8px;font-size:11px;font-weight:700;text-transform:uppercase;letter-spacing:.12em;">Entity Workforce</span>
      <h1 style="font-family:'Instrument Serif',serif;font-size:clamp(20px,2.5vw,30px);color:var(--ink);line-height:1.1;letter-spacing:-.02em;">
        Leave <em style="color:var(--accent);">Balances</em>
      </h1>
      <p style="font-size:12px;color:var(--ink-muted);margin-top:4px;">Analyze global organizational accruals and carry-forward allocations</p>
    </div>
  </div>
</div>

<div style="padding:20px 32px 48px;overflow-y:auto;flex:1;">
  <div style="display:grid;grid-template-columns:repeat(auto-fit, minmax(320px, 1fr));gap:20px;">
    
    {#each balances as b}
      <div class="mini-card" style="border-radius:var(--r-lg);">
        <div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:24px;">
          <div style="display:flex;align-items:center;gap:10px;">
            <div style="width:16px;height:16px;border-radius:4px;background:{b.color};"></div>
            <div style="font-size:15px;font-weight:600;color:var(--ink);">{b.type}</div>
          </div>
          <div style="font-size:24px;font-weight:700;color:var(--ink);">{b.total} <span style="font-size:12px;font-weight:500;color:var(--ink-muted);">Left</span></div>
        </div>

        <div style="display:grid;grid-template-columns:1fr 1fr;gap:16px;background:var(--surface);border-radius:var(--r-md);padding:16px;margin-bottom:16px;border:1px solid var(--border);">
          <div>
            <div style="font-size:11px;font-weight:600;color:var(--ink-soft);text-transform:uppercase;letter-spacing:.05em;">Accrued YTD</div>
            <div style="font-size:16px;font-weight:600;color:var(--ink);margin-top:4px;">{b.accrued}</div>
          </div>
          <div>
            <div style="font-size:11px;font-weight:600;color:var(--ink-soft);text-transform:uppercase;letter-spacing:.05em;">Used YTD</div>
            <div style="font-size:16px;font-weight:600;color:{b.used > 0 ? b.color : 'var(--ink)'};margin-top:4px;">{b.used}</div>
          </div>
          <div style="grid-column:1 / -1;border-top:1px dashed var(--border);padding-top:12px;display:flex;justify-content:space-between;">
            <div style="font-size:11px;color:var(--ink-muted);">Carry-Forward from 2025:</div>
            <div style="font-size:12px;font-weight:600;color:var(--ink);">{b.carry} Days</div>
          </div>
        </div>

        <button class="btn btn-outline" style="width:100%;justify-content:center;font-size:12px;"><History size={14}/> View Usage History</button>
      </div>
    {/each}

  </div>
</div>
