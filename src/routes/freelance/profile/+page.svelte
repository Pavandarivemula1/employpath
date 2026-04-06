<script lang="ts">
  import { UserCircle, MapPin, BadgeCheck, Briefcase, Clock } from 'lucide-svelte';
</script>
<svelte:head><title>My Profile — Freelance Marketplace</title></svelte:head>
<div style="background:var(--surface);padding:28px 32px 36px;flex-shrink:0;border-bottom:1px solid var(--border);">
  <span style="color:#7c3aed;display:block;margin-bottom:8px;font-size:11px;font-weight:700;text-transform:uppercase;letter-spacing:.12em;">My Profile</span>
  <h1 style="font-family:'Instrument Serif',serif;font-size:clamp(20px,2.5vw,30px);color:var(--ink);letter-spacing:-.02em;">Freelancer <em style="color:#7c3aed;">Profile</em></h1>
  <p style="font-size:12px;color:var(--ink-muted);margin-top:4px;">Your public marketplace profile — visible to all client organisations</p>
</div>
<div style="padding:20px 32px 48px;overflow-y:auto;flex:1;">
  <div style="display:grid;grid-template-columns:1fr 260px;gap:20px;">
    <div style="display:flex;flex-direction:column;gap:16px;">
      <div class="mini-card" style="border-radius:var(--r-lg);">
        <div style="display:flex;align-items:center;gap:16px;margin-bottom:16px;">
          <div style="width:64px;height:64px;border-radius:50%;background:#7c3aed;color:white;display:flex;align-items:center;justify-content:center;font-size:24px;font-weight:700;">P</div>
          <div>
            <div style="display:flex;align-items:center;gap:8px;"><span style="font-size:18px;font-weight:700;color:var(--ink);">Priya Nair</span><BadgeCheck size={16} style="color:#2563eb;"/></div>
            <div style="font-size:13px;color:var(--ink-muted);">Full-Stack Developer · <MapPin size={11} style="display:inline;"/> Bangalore, India</div>
            <div style="font-size:12px;margin-top:2px;color:#f59e0b;font-weight:700;">4.9★ <span style="color:var(--ink-muted);font-weight:400;">· 41 jobs · Member since Jan 2024</span></div>
          </div>
        </div>
        <p style="font-size:13px;color:var(--ink-soft);line-height:1.7;margin-bottom:14px;">Experienced full-stack developer specialising in React, Node.js, and cloud-native architectures. I help startups and enterprises build robust, scalable web products with clean code and fast delivery.</p>
        <button class="btn btn-outline" style="font-size:12px;padding:7px 14px;">Edit Profile</button>
      </div>
      <div class="mini-card" style="border-radius:var(--r-lg);">
        <div style="font-size:13px;font-weight:700;color:var(--ink);margin-bottom:10px;">Hourly Rate</div>
        <div style="font-family:'Instrument Serif',serif;font-size:32px;color:#7c3aed;font-weight:700;">₹3,200<span style="font-size:14px;color:var(--ink-muted);font-weight:400;">/hr</span></div>
      </div>
    </div>
    <div style="display:flex;flex-direction:column;gap:12px;">
      {#each [[Briefcase,'Jobs Done','41'],[Clock,'Response Time','< 2 hrs'],['🇮🇳','Location','Bangalore, India'],['📅','Availability','Available Now']] as [Icon,lbl,val]}
        <div class="mini-card" style="border-radius:var(--r);display:flex;align-items:center;gap:12px;">
          <div style="width:34px;height:34px;border-radius:8px;background:#f5f3ff;display:flex;align-items:center;justify-content:center;font-size:14px;flex-shrink:0;">
            {#if typeof Icon === 'string'}{Icon}{:else}<Icon size={15} style="color:#7c3aed;"/>{/if}
          </div>
          <div><div style="font-size:10px;font-weight:700;color:var(--ink-muted);text-transform:uppercase;">{lbl}</div><div style="font-size:12px;font-weight:700;color:var(--ink);">{val}</div></div>
        </div>
      {/each}
    </div>
  </div>
</div>
