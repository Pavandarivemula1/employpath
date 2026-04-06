<script lang="ts">
  import { Scale, FileBadge, AlertTriangle, CheckCircle2, Upload } from 'lucide-svelte';

  const deadlines = [
    { filing: 'Q1 TDS Return (Form 24Q)', due: 'April 17, 2026', status: 'Due Soon', days: 12 },
    { filing: 'EPF/ESIC Monthly Contribution', due: 'April 15, 2026', status: 'Due Soon', days: 10 },
    { filing: 'Professional Tax (PT) Challan', due: 'April 30, 2026', status: 'On Track', days: 25 },
    { filing: 'Q3 GST Reconciliation', due: 'Completed', status: 'Filed', days: 0 },
  ];
</script>

<svelte:head><title>Tax & Compliance — Finance</title></svelte:head>

<div style="background:var(--surface);padding:28px 32px 36px;position:relative;overflow:hidden;flex-shrink:0;border-bottom:1px solid var(--border);">
  <div style="position:relative;z-index:1;display:flex;align-items:flex-end;justify-content:space-between;flex-wrap:wrap;gap:12px;">
    <div>
      <span style="color:var(--accent);display:block;margin-bottom:8px;font-size:11px;font-weight:700;text-transform:uppercase;letter-spacing:.12em;">Regulatory Obligations</span>
      <h1 style="font-family:'Instrument Serif',serif;font-size:clamp(20px,2.5vw,30px);color:var(--ink);line-height:1.1;letter-spacing:-.02em;">
        Tax & <em style="color:var(--accent);">Compliance</em>
      </h1>
      <p style="font-size:12px;color:var(--ink-muted);margin-top:4px;">Track upcoming government filings, manage TDS returns, and maintain audit-ready records</p>
    </div>
    <button class="btn btn-accent" style="font-size:12px;padding:8px 14px;background:#15803d;border:none;">
      <Upload size={14}/> File Submission
    </button>
  </div>
</div>

<div style="padding:20px 32px 48px;overflow-y:auto;flex:1;">
  <div class="mini-card" style="border-radius:var(--r-lg);">
    <div class="mini-card-title"><Scale size={16}/> Government Filing Calendar</div>
    <div style="display:flex;flex-direction:column;gap:12px;padding-top:8px;">
      {#each deadlines as d}
        <div style="display:flex;align-items:center;justify-content:space-between;padding:16px;border-radius:var(--r-md);border:1px solid {d.status==='Due Soon'?'#fde68a':d.status==='Filed'?'#bbf7d0':'var(--border)'};background:{d.status==='Due Soon'?'#fffbeb':d.status==='Filed'?'#f0fdf4':'var(--white)'};">
          <div style="display:flex;align-items:center;gap:12px;">
            <div style="width:36px;height:36px;border-radius:8px;background:var(--surface);display:flex;align-items:center;justify-content:center;color:{d.status==='Filed'?'#16a34a':d.status==='Due Soon'?'#d97706':'var(--accent)'};">
              {#if d.status === 'Filed'} <CheckCircle2 size={18}/> {:else if d.status === 'Due Soon'} <AlertTriangle size={18}/> {:else} <FileBadge size={18}/> {/if}
            </div>
            <div>
              <div style="font-size:13px;font-weight:700;color:var(--ink);">{d.filing}</div>
              <div style="font-size:11.5px;color:var(--ink-soft);margin-top:2px;">Due: {d.due}</div>
            </div>
          </div>
          <div style="text-align:right;display:flex;align-items:center;gap:12px;">
            {#if d.days > 0}
              <div style="font-size:11px;font-weight:700;color:{d.status==='Due Soon'?'#b45309':'var(--ink-soft)'};">{d.days} days left</div>
            {/if}
            <span style="font-size:11px;font-weight:700;padding:3px 8px;border-radius:4px;
              background:{d.status==='Filed'?'#dcfce7':d.status==='Due Soon'?'#fef3c7':'#e0f2fe'};
              color:{d.status==='Filed'?'#16a34a':d.status==='Due Soon'?'#a16207':'#0369a1'};">
              {d.status}
            </span>
          </div>
        </div>
      {/each}
    </div>
  </div>

  <div class="mini-card" style="border-radius:var(--r-lg);margin-top:20px;background:#fef2f2;border-color:#fecaca;">
    <div class="mini-card-title" style="color:#b91c1c;border-bottom:1px solid #fca5a5;"><AlertTriangle size={16}/> Audit Readiness Check</div>
    <div style="padding-top:12px;font-size:13px;color:#991b1b;line-height:1.5;">
      2 statutory filings are due within 10 days. Ensure all payroll data is finalized and reconciled before submission to avoid penalties.
    </div>
    <button class="btn btn-outline" style="margin-top:14px;font-size:12px;border-color:#fca5a5;color:#b91c1c;background:white;">Run Pre-Filing Audit Check</button>
  </div>
</div>
