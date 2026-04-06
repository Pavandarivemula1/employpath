<script lang="ts">
  import { BadgeCheck, Star, Briefcase, MapPin } from 'lucide-svelte';
</script>
<svelte:head><title>Freelancer Profile — Freelance Marketplace</title></svelte:head>
<div style="background:var(--surface);padding:28px 32px 36px;flex-shrink:0;border-bottom:1px solid var(--border);">
  <span style="color:#7c3aed;display:block;margin-bottom:8px;font-size:11px;font-weight:700;text-transform:uppercase;letter-spacing:.12em;">Freelancer Discovery</span>
  <h1 style="font-family:'Instrument Serif',serif;font-size:clamp(20px,2.5vw,30px);color:var(--ink);letter-spacing:-.02em;">Freelancer <em style="color:#7c3aed;">Profile</em></h1>
</div>
<div style="padding:20px 32px 48px;overflow-y:auto;flex:1;">
  <div style="display:grid;grid-template-columns:1fr 260px;gap:20px;">
    <div style="display:flex;flex-direction:column;gap:16px;">
      <div class="mini-card" style="border-radius:var(--r-lg);">
        <div style="display:flex;align-items:center;gap:16px;margin-bottom:16px;">
          <div style="width:60px;height:60px;border-radius:50%;background:#7c3aed;color:white;display:flex;align-items:center;justify-content:center;font-size:22px;font-weight:700;flex-shrink:0;">P</div>
          <div>
            <div style="display:flex;align-items:center;gap:8px;"><span style="font-size:18px;font-weight:700;color:var(--ink);">Priya Nair</span><BadgeCheck size={16} style="color:#2563eb;"/></div>
            <div style="font-size:13px;color:var(--ink-muted);">Full-Stack Developer · <MapPin size={11} style="display:inline;"/> Bangalore, India</div>
            <div style="display:flex;align-items:center;gap:8px;margin-top:4px;font-size:13px;"><span style="color:#f59e0b;font-weight:700;">4.9★</span><span style="color:var(--ink-muted);">41 completed jobs</span></div>
          </div>
        </div>
        <p style="font-size:13px;color:var(--ink-soft);line-height:1.7;">Experienced full-stack developer specialising in React, Node.js, and cloud-native architectures. I help startups and enterprises build robust, scalable web products with clean code and fast delivery.</p>
      </div>
      <div class="mini-card" style="border-radius:var(--r-lg);">
        <div style="font-size:13px;font-weight:700;color:var(--ink);margin-bottom:12px;">Core Skills</div>
        <div style="display:flex;flex-wrap:wrap;gap:7px;">
          {#each ['React 18','Next.js','Node.js','TypeScript','PostgreSQL','Docker','AWS','Redis','GraphQL','Prisma'] as sk}
            <span style="padding:5px 12px;background:#f5f3ff;color:#7c3aed;border-radius:100px;font-size:11px;font-weight:600;">{sk}</span>
          {/each}
        </div>
      </div>
    </div>
    <div style="display:flex;flex-direction:column;gap:14px;">
      <div class="mini-card" style="border-radius:var(--r-lg);text-align:center;">
        <div style="font-size:28px;font-weight:800;color:#7c3aed;font-family:'Instrument Serif',serif;">₹3,200<span style="font-size:14px;color:var(--ink-muted);font-weight:500;">/hr</span></div>
        <div style="font-size:11px;color:var(--ink-muted);margin:4px 0 14px;">Hourly Rate</div>
        <button class="btn btn-accent" style="background:#7c3aed;border:none;width:100%;justify-content:center;font-size:13px;">Hire Priya</button>
      </div>
      {#each [['Jobs Completed','41'],['On-time Rate','97%'],['Repeat Clients','14'],['Avg. Response','< 2 hrs']] as [k,v]}
        <div class="mini-card" style="border-radius:var(--r);display:flex;justify-content:space-between;align-items:center;">
          <span style="font-size:11px;color:var(--ink-muted);">{k}</span>
          <span style="font-size:14px;font-weight:700;color:var(--ink);">{v}</span>
        </div>
      {/each}
    </div>
  </div>
</div>
