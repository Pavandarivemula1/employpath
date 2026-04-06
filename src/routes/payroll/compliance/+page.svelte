<script lang="ts">
  import { ShieldCheck, FileText, CheckCircle2, AlertTriangle } from 'lucide-svelte';

  const filings = [
    { type: 'Provident Fund (ECR)', due: 'May 15, 2026', status: 'Pending Generation', late: false },
    { type: 'ESI Contributions', due: 'May 15, 2026', status: 'Pending Generation', late: false },
    { type: 'Professional Tax (PT)', due: 'Apr 30, 2026', status: 'Filed', late: false },
    { type: 'TDS (Form 24Q)', due: 'May 31, 2026', status: 'Action Required', late: true },
  ];
</script>

<svelte:head><title>Compliance & Filings — EmployPath</title></svelte:head>

<div style="background:var(--surface);padding:28px 32px 36px;position:relative;overflow:hidden;flex-shrink:0;border-bottom:1px solid var(--border);">
  <div style="position:relative;z-index:1;display:flex;align-items:flex-end;justify-content:space-between;flex-wrap:wrap;gap:12px;">
    <div>
      <span style="color:var(--accent);display:block;margin-bottom:8px;font-size:11px;font-weight:700;text-transform:uppercase;letter-spacing:.12em;">Statutory Reporting</span>
      <h1 style="font-family:'Instrument Serif',serif;font-size:clamp(20px,2.5vw,30px);color:var(--ink);line-height:1.1;letter-spacing:-.02em;">
        Filings & <em style="color:var(--accent);">Compliance</em>
      </h1>
      <p style="font-size:12px;color:var(--ink-muted);margin-top:4px;">Manage critical regulatory filings, ECR files, and tax documentation</p>
    </div>
  </div>
</div>

<div style="padding:20px 32px 48px;overflow-y:auto;flex:1;">
  <div class="mini-card" style="border-radius:var(--r-lg);">
    <div class="mini-card-title">Filing Calendar & Deadlines</div>
    <div style="display:flex;flex-direction:column;gap:12px;">
      {#each filings as f}
        <div style="display:flex;align-items:center;justify-content:space-between;padding:16px;border:1px solid {f.late?'#fecaca':'var(--border)'};border-radius:var(--r-md);background:{f.late?'#fef2f2':'var(--white)'};">
          <div style="display:flex;align-items:center;gap:16px;">
            <div style="color:{f.status==='Filed'?'#16a34a':f.late?'#ef4444':'var(--ink-muted)'};">
              {#if f.status==='Filed'}<CheckCircle2 size={20}/>
              {:else if f.late}<AlertTriangle size={20}/>
              {:else}<FileText size={20}/>{/if}
            </div>
            <div>
              <div style="font-size:14px;font-weight:600;color:var(--ink);">{f.type}</div>
              <div style="font-size:11.5px;color:{f.late?'#ef4444':'var(--ink-soft)'};margin-top:2px;">Due: {f.due}</div>
            </div>
          </div>
          <div>
            <span style="font-size:11px;font-weight:600;color:{f.status==='Filed'?'#16a34a':f.late?'#ef4444':'var(--ink-muted)'};background:{f.status==='Filed'?'#dcfce7':f.late?'#fee2e2':'var(--surface)'};border:1px solid {f.status==='Filed'?'#bbf7d0':f.late?'#fecaca':'var(--border)'};padding:4px 10px;border-radius:100px;">
              {f.status}
            </span>
          </div>
        </div>
      {/each}
    </div>
  </div>
</div>
