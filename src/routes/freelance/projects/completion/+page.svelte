<script lang="ts">
  import { CheckCircle2, Star } from 'lucide-svelte';
  let reviewSubmitted = $state(false);
  let rating = $state(5);
</script>
<svelte:head><title>Project Completion — Freelance Marketplace</title></svelte:head>
<div style="background:var(--surface);padding:28px 32px 36px;flex-shrink:0;border-bottom:1px solid var(--border);">
  <span style="color:#7c3aed;display:block;margin-bottom:8px;font-size:11px;font-weight:700;text-transform:uppercase;letter-spacing:.12em;">Project Management</span>
  <h1 style="font-family:'Instrument Serif',serif;font-size:clamp(20px,2.5vw,30px);color:var(--ink);letter-spacing:-.02em;">Project <em style="color:#7c3aed;">Completion</em></h1>
  <p style="font-size:12px;color:var(--ink-muted);margin-top:4px;">Brand Identity Design System has been completed — close project and release final payment</p>
</div>
<div style="padding:20px 32px 48px;overflow-y:auto;flex:1;max-width:680px;">
  <div style="background:#f0fdf4;border:1px solid #bbf7d0;border-radius:var(--r-lg);padding:24px;margin-bottom:20px;display:flex;gap:16px;align-items:center;">
    <CheckCircle2 size={32} style="color:#10b981;flex-shrink:0;"/>
    <div><div style="font-size:15px;font-weight:700;color:#15803d;">All milestones delivered and approved!</div><div style="font-size:12px;color:#16a34a;margin-top:3px;">Lucía García completed all 4 milestones on time. Final payment of ₹72,000 is ready for release.</div></div>
  </div>

  <div class="mini-card" style="border-radius:var(--r-lg);margin-bottom:16px;">
    <div style="font-size:13px;font-weight:700;color:var(--ink);margin-bottom:14px;">Completion Summary</div>
    {#each [['Project','Brand Identity Design System'],['Freelancer','Lucía García'],['Duration','Apr 1 – Apr 4, 2026 (4 days)'],['Total Paid','₹72,000 (4 milestones)'],['Final Payment','₹18,000']] as [k,v]}
      <div style="display:flex;justify-content:space-between;padding:8px 0;border-bottom:1px solid var(--border);font-size:12.5px;">
        <span style="color:var(--ink-muted);">{k}</span><span style="font-weight:700;color:var(--ink);">{v}</span>
      </div>
    {/each}
  </div>

  {#if !reviewSubmitted}
    <div class="mini-card" style="border-radius:var(--r-lg);">
      <div style="font-size:13px;font-weight:700;color:var(--ink);margin-bottom:12px;">Rate your experience</div>
      <div style="display:flex;gap:6px;margin-bottom:16px;">
        {#each [1,2,3,4,5] as s}
          <button onclick={() => rating = s} style="font-size:24px;background:none;border:none;cursor:pointer;filter:{s<=rating?'none':'grayscale(1) opacity(0.4)'};">⭐</button>
        {/each}
      </div>
      <textarea rows={3} placeholder="Share your experience working with this freelancer..." style="width:100%;padding:10px 14px;border:1px solid var(--border);border-radius:var(--r-sm);font-size:13px;background:var(--surface);margin-bottom:12px;resize:vertical;"></textarea>
      <button onclick={() => reviewSubmitted = true} class="btn btn-accent" style="background:#7c3aed;border:none;width:100%;justify-content:center;">Release Payment & Submit Review</button>
    </div>
  {:else}
    <div style="padding:20px;background:#f0fdf4;border:1px solid #bbf7d0;border-radius:var(--r-lg);font-weight:700;color:#16a34a;text-align:center;">✓ Payment released & review submitted. Project closed!</div>
  {/if}
</div>
