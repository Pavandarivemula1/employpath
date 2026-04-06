<script lang="ts">
  import { FileCheck2, Download, CheckCircle2, XCircle, Building2 } from 'lucide-svelte';

  let accepted = $state<boolean | null>(null);
</script>

<svelte:head><title>Offer Review — Candidate Portal</title></svelte:head>

<div style="background:var(--surface);padding:28px 32px 36px;position:relative;overflow:hidden;flex-shrink:0;border-bottom:1px solid var(--border);">
  <div style="position:relative;z-index:1;">
    <span style="color:var(--accent);display:block;margin-bottom:8px;font-size:11px;font-weight:700;text-transform:uppercase;letter-spacing:.12em;">Job Offer</span>
    <h1 style="font-family:'Instrument Serif',serif;font-size:clamp(20px,2.5vw,30px);color:var(--ink);line-height:1.1;letter-spacing:-.02em;">
      Offer <em style="color:var(--accent);">Review</em>
    </h1>
    <p style="font-size:12px;color:var(--ink-muted);margin-top:4px;">Review your job offer details, download the letter, and formally accept or decline</p>
  </div>
</div>

<div style="padding:20px 32px 48px;overflow-y:auto;flex:1;">
  <div style="max-width:720px;margin:0 auto;display:flex;flex-direction:column;gap:20px;">

    <div style="background:var(--white);border:2px solid #fde68a;border-radius:var(--r-lg);padding:32px;">
      <div style="display:flex;align-items:center;gap:16px;margin-bottom:28px;padding-bottom:20px;border-bottom:1px solid var(--border);">
        <div style="width:52px;height:52px;border-radius:12px;background:#fffbeb;display:flex;align-items:center;justify-content:center;color:var(--accent);border:1px solid #fde68a;">
          <Building2 size={26}/>
        </div>
        <div>
          <div style="font-size:18px;font-weight:700;color:var(--ink);">EmployPath Technologies</div>
          <div style="font-size:13px;color:var(--ink-soft);margin-top:3px;">Official Employment Offer</div>
        </div>
        <div style="margin-left:auto;font-size:11px;font-weight:700;color:#d97706;background:#fffbeb;padding:6px 12px;border-radius:4px;border:1px solid #fde68a;">
          Expires Apr 12, 2026
        </div>
      </div>

      <div style="display:grid;grid-template-columns:1fr 1fr;gap:16px;margin-bottom:24px;">
        {#each [['Position', 'Senior Frontend Engineer'], ['Department', 'Engineering'], ['Start Date', 'May 1, 2026'], ['Employment Type', 'Full-Time'], ['Location', 'Hybrid — Bangalore, India'], ['Reporting To', 'Rajesh Kumar, VP Engineering']] as [label, val]}
          <div style="padding:14px;background:var(--surface);border-radius:var(--r-md);border:1px solid var(--border);">
            <div style="font-size:10px;font-weight:700;text-transform:uppercase;color:var(--ink-muted);">{label}</div>
            <div style="font-size:13px;font-weight:700;color:var(--ink);margin-top:4px;">{val}</div>
          </div>
        {/each}
      </div>

      <div style="padding:20px;background:#f0fdf4;border:1px solid #bbf7d0;border-radius:var(--r-md);margin-bottom:24px;text-align:center;">
        <div style="font-size:11px;font-weight:700;text-transform:uppercase;color:#15803d;margin-bottom:6px;">Annual Compensation</div>
        <div style="font-size:36px;font-weight:700;color:#15803d;font-family:'Instrument Serif',serif;">₹28,00,000</div>
        <div style="font-size:12px;color:#16a34a;margin-top:4px;">+ Performance Bonus · + Stock Options (800 units vested over 4 years)</div>
      </div>

      {#if accepted === true}
        <div style="text-align:center;padding:20px;background:#f0fdf4;border:1px solid #bbf7d0;border-radius:var(--r-md);color:#16a34a;font-weight:700;font-size:15px;">
          ✓ Offer Accepted! Welcome to the team.
        </div>
      {:else if accepted === false}
        <div style="text-align:center;padding:20px;background:#fef2f2;border:1px solid #fecaca;border-radius:var(--r-md);color:#b91c1c;font-weight:700;font-size:15px;">
          ✗ Offer Declined. Our team will be in touch.
        </div>
      {:else}
        <div style="display:flex;gap:12px;">
          <button class="btn btn-accent" onclick={() => accepted = true} style="flex:1;justify-content:center;font-size:13px;padding:12px;background:#16a34a;border:none;border-radius:var(--r-md);">
            <CheckCircle2 size={16}/> Accept Offer
          </button>
          <button class="btn btn-outline" onclick={() => accepted = false} style="flex:1;justify-content:center;font-size:13px;padding:12px;border-color:#fca5a5;color:#b91c1c;background:white;border-radius:var(--r-md);">
            <XCircle size={16}/> Decline
          </button>
        </div>
      {/if}
    </div>

    <button class="btn btn-outline" style="justify-content:center;font-size:12.5px;background:var(--white);">
      <Download size={14}/> Download Offer Letter PDF
    </button>

  </div>
</div>
