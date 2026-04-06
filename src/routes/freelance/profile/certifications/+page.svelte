<script lang="ts">
  const certs = [
    { name:'AWS Certified Solutions Architect',     issuer:'Amazon Web Services', date:'Jan 2025', valid:'Jan 2028', badge:'☁️' },
    { name:'MongoDB Developer Certification',        issuer:'MongoDB University',  date:'Mar 2024', valid:'Mar 2027', badge:'🍃' },
    { name:'React Advanced Patterns (Level 3)',      issuer:'Meta / Coursera',     date:'Nov 2024', valid:'Lifetime', badge:'⚛️' },
    { name:'Node.js Application Developer (JSNAD)', issuer:'OpenJS Foundation',   date:'Aug 2024', valid:'Aug 2027', badge:'🟩' },
  ];
</script>
<svelte:head><title>Certifications — My Profile</title></svelte:head>
<div style="background:var(--surface);padding:28px 32px 36px;flex-shrink:0;border-bottom:1px solid var(--border);">
  <span style="color:#7c3aed;display:block;margin-bottom:8px;font-size:11px;font-weight:700;text-transform:uppercase;letter-spacing:.12em;">My Profile</span>
  <h1 style="font-family:'Instrument Serif',serif;font-size:clamp(20px,2.5vw,30px);color:var(--ink);letter-spacing:-.02em;">My <em style="color:#7c3aed;">Certifications</em></h1>
</div>
<div style="padding:20px 32px 48px;overflow-y:auto;flex:1;max-width:720px;">
  <div style="display:flex;flex-direction:column;gap:12px;">
    {#each certs as c}
      <div class="mini-card" style="border-radius:var(--r-lg);display:flex;align-items:center;gap:16px;">
        <div style="width:48px;height:48px;border-radius:12px;background:#f5f3ff;display:flex;align-items:center;justify-content:center;font-size:22px;flex-shrink:0;">{c.badge}</div>
        <div style="flex:1;">
          <div style="font-size:13px;font-weight:700;color:var(--ink);">{c.name}</div>
          <div style="font-size:11px;color:var(--ink-muted);margin-top:2px;">{c.issuer} · Issued {c.date}</div>
        </div>
        <div style="text-align:right;"><div style="font-size:10px;font-weight:700;color:#10b981;background:#f0fdf4;padding:4px 10px;border-radius:100px;">Valid until {c.valid}</div></div>
      </div>
    {/each}
  </div>
</div>
