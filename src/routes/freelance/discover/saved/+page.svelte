<script lang="ts">
  import { Bookmark, Trash2 } from 'lucide-svelte';
  let saved = $state([
    { name:'Sarah Kim',    role:'AI/ML Engineer',        rate:'₹4,500/hr', rating:5.0, savedOn:'Apr 3' },
    { name:'James Okoro',  role:'Cybersecurity Expert',   rate:'₹5,000/hr', rating:4.9, savedOn:'Apr 2' },
    { name:'Divya Agarwal',role:'React Native Developer', rate:'₹2,200/hr', rating:4.5, savedOn:'Apr 1' },
  ]);
</script>
<svelte:head><title>Saved Freelancers — Freelance Marketplace</title></svelte:head>
<div style="background:var(--surface);padding:28px 32px 36px;flex-shrink:0;border-bottom:1px solid var(--border);">
  <span style="color:#7c3aed;display:block;margin-bottom:8px;font-size:11px;font-weight:700;text-transform:uppercase;letter-spacing:.12em;">Freelancer Discovery</span>
  <h1 style="font-family:'Instrument Serif',serif;font-size:clamp(20px,2.5vw,30px);color:var(--ink);letter-spacing:-.02em;">Saved <em style="color:#7c3aed;">Freelancers</em></h1>
  <p style="font-size:12px;color:var(--ink-muted);margin-top:4px;">Your bookmarked freelancers — ready to invite when the right project comes up</p>
</div>
<div style="padding:20px 32px 48px;overflow-y:auto;flex:1;max-width:680px;">
  {#if saved.length === 0}
    <div style="text-align:center;padding:48px;color:var(--ink-muted);">No saved freelancers yet. Browse and bookmark talent to build your shortlist.</div>
  {:else}
    <div style="display:flex;flex-direction:column;gap:12px;">
      {#each saved as f, i}
        <div class="mini-card" style="border-radius:var(--r-lg);display:flex;align-items:center;gap:14px;">
          <div style="width:42px;height:42px;border-radius:50%;background:#7c3aed;color:white;display:flex;align-items:center;justify-content:center;font-size:15px;font-weight:700;flex-shrink:0;">{f.name[0]}</div>
          <div style="flex:1;"><div style="font-size:13px;font-weight:700;color:var(--ink);">{f.name}</div><div style="font-size:11px;color:var(--ink-muted);">{f.role} · Saved {f.savedOn}</div></div>
          <div style="text-align:right;margin-right:8px;"><div style="font-size:13px;font-weight:700;color:#7c3aed;">{f.rate}</div><div style="font-size:11px;color:#f59e0b;font-weight:600;">{f.rating}★</div></div>
          <button onclick={() => saved = saved.filter((_,j) => j!==i)} style="background:none;border:none;cursor:pointer;color:#ef4444;padding:4px;"><Trash2 size={14}/></button>
        </div>
      {/each}
    </div>
  {/if}
</div>
