<script lang="ts">
  import { BadgeCheck } from 'lucide-svelte';
  const verified = [
    { name:'Priya Nair',   role:'Full-Stack Developer', checks:['ID Verified','Tax Compliant','NDA Signed','Portfolio Reviewed'], rate:'₹3,200/hr', rating:4.9 },
    { name:'James Okoro',  role:'Cybersecurity Expert',  checks:['ID Verified','Tax Compliant','NDA Signed','Certification Verified','Portfolio Reviewed'], rate:'₹5,000/hr', rating:4.9 },
    { name:'Sarah Kim',    role:'AI/ML Engineer',         checks:['ID Verified','Tax Compliant','NDA Signed','Portfolio Reviewed'], rate:'₹4,500/hr', rating:5.0 },
    { name:'Arjun Mehta',  role:'UI/UX Designer',         checks:['ID Verified','Tax Compliant','Portfolio Reviewed'], rate:'₹2,500/hr', rating:4.7 },
  ];
</script>
<svelte:head><title>Verified Freelancers — Freelance Marketplace</title></svelte:head>
<div style="background:var(--surface);padding:28px 32px 36px;flex-shrink:0;border-bottom:1px solid var(--border);">
  <span style="color:#7c3aed;display:block;margin-bottom:8px;font-size:11px;font-weight:700;text-transform:uppercase;letter-spacing:.12em;">Freelancer Discovery</span>
  <h1 style="font-family:'Instrument Serif',serif;font-size:clamp(20px,2.5vw,30px);color:var(--ink);letter-spacing:-.02em;">Verified <em style="color:#7c3aed;">Freelancers</em></h1>
  <p style="font-size:12px;color:var(--ink-muted);margin-top:4px;">EmployPath-verified professionals with confirmed identity, tax compliance, and portfolio review</p>
</div>
<div style="padding:20px 32px 48px;overflow-y:auto;flex:1;">
  <div style="display:grid;grid-template-columns:repeat(auto-fill,minmax(300px,1fr));gap:16px;">
    {#each verified as f}
      <div class="pipeline-card" style="border-radius:var(--r-lg);padding:20px;">
        <div style="display:flex;align-items:center;gap:12px;margin-bottom:14px;">
          <div style="width:44px;height:44px;border-radius:50%;background:#7c3aed;color:white;display:flex;align-items:center;justify-content:center;font-size:16px;font-weight:700;">{f.name[0]}</div>
          <div>
            <div style="display:flex;align-items:center;gap:6px;font-size:13px;font-weight:700;color:var(--ink);">{f.name}<BadgeCheck size={14} style="color:#2563eb;"/></div>
            <div style="font-size:11px;color:var(--ink-muted);">{f.role}</div>
          </div>
        </div>
        <div style="display:flex;flex-direction:column;gap:5px;margin-bottom:14px;">
          {#each f.checks as c}
            <div style="display:flex;align-items:center;gap:7px;font-size:11.5px;color:#16a34a;font-weight:600;">
              <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="#10b981" stroke-width="3"><path d="M20 6L9 17 4 12"/></svg>{c}
            </div>
          {/each}
        </div>
        <div style="display:flex;justify-content:space-between;align-items:center;border-top:1px solid var(--border);padding-top:12px;">
          <span style="font-size:13px;font-weight:700;color:#7c3aed;">{f.rate}</span>
          <span style="font-size:12px;color:#f59e0b;font-weight:700;">{f.rating}★</span>
        </div>
      </div>
    {/each}
  </div>
</div>
