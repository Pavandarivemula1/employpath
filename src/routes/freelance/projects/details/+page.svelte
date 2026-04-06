<script lang="ts">
  import { Briefcase, Clock, Users, CheckCircle2 } from 'lucide-svelte';
</script>
<svelte:head><title>Project Details — Freelance Marketplace</title></svelte:head>

<div style="background:var(--surface);padding:28px 32px 36px;flex-shrink:0;border-bottom:1px solid var(--border);">
  <div style="display:flex;align-items:flex-start;justify-content:space-between;gap:12px;flex-wrap:wrap;">
    <div>
      <span style="color:#7c3aed;display:block;margin-bottom:8px;font-size:11px;font-weight:700;text-transform:uppercase;letter-spacing:.12em;">Project Details</span>
      <h1 style="font-family:'Instrument Serif',serif;font-size:clamp(20px,2.5vw,28px);color:var(--ink);letter-spacing:-.02em;">E-Commerce Platform <em style="color:#7c3aed;">Revamp</em></h1>
      <p style="font-size:12px;color:var(--ink-muted);margin-top:4px;">Project ID: EP-P-1042 · Posted Apr 1, 2026 · Web Development</p>
    </div>
    <span style="background:#2563eb18;color:#2563eb;font-size:11px;font-weight:700;padding:6px 14px;border-radius:100px;">In Progress</span>
  </div>
</div>

<div style="padding:20px 32px 48px;overflow-y:auto;flex:1;">
  <div style="display:grid;grid-template-columns:1fr 280px;gap:20px;">
    <div style="display:flex;flex-direction:column;gap:16px;">
      <div class="mini-card" style="border-radius:var(--r-lg);">
        <div style="font-size:13px;font-weight:700;color:var(--ink);margin-bottom:12px;">Project Description</div>
        <p style="font-size:13px;color:var(--ink-soft);line-height:1.7;">Re-architect and redesign the existing e-commerce platform to improve performance, UX, and scalability. The project includes migrating from a monolith to microservices, implementing a new React frontend, and building a robust Node.js + PostgreSQL backend with a target of 99.9% uptime.</p>
        <div style="margin-top:16px;">
          <div style="font-size:11px;font-weight:700;text-transform:uppercase;color:var(--ink-muted);margin-bottom:8px;">Required Skills</div>
          <div style="display:flex;flex-wrap:wrap;gap:6px;">
            {#each ['React 18','Node.js','PostgreSQL','Docker','AWS','Redis','TypeScript'] as sk}
              <span style="padding:4px 10px;background:#f5f3ff;color:#7c3aed;border-radius:100px;font-size:11px;font-weight:600;">{sk}</span>
            {/each}
          </div>
        </div>
      </div>

      <div class="mini-card" style="border-radius:var(--r-lg);">
        <div style="font-size:13px;font-weight:700;color:var(--ink);margin-bottom:14px;">Milestones</div>
        {#each [['M1 — Project Setup & Architecture','Completed','₹40,000'],['M2 — Frontend Components','Completed','₹60,000'],['M3 — Backend API','In Review','₹80,000'],['M4 — Integration & Testing','Pending','₹40,000'],['M5 — Deployment & Handoff','Pending','₹20,000']] as [m,s,v]}
          <div style="display:flex;align-items:center;justify-content:space-between;padding:10px 0;border-bottom:1px solid var(--border);">
            <div style="display:flex;align-items:center;gap:10px;">
              <div style="width:8px;height:8px;border-radius:50%;background:{s==='Completed'?'#10b981':s==='In Review'?'#d97706':'var(--border)'}"></div>
              <span style="font-size:12.5px;color:var(--ink);font-weight:600;">{m}</span>
            </div>
            <div style="display:flex;align-items:center;gap:12px;">
              <span style="font-size:11px;font-weight:700;color:var(--ink);">{v}</span>
              <span style="font-size:10px;color:{s==='Completed'?'#10b981':s==='In Review'?'#d97706':'var(--ink-muted)'};font-weight:700;">{s}</span>
            </div>
          </div>
        {/each}
      </div>
    </div>

    <div style="display:flex;flex-direction:column;gap:14px;">
      {#each [[Briefcase,'Budget','₹2,40,000 Fixed'],[Clock,'Timeline','Apr 1 – Apr 18, 2026'],[Users,'Freelancer','Priya Nair'],[CheckCircle2,'Milestones','5 total · 2 done']] as [Icon, lbl, val]}
        <div class="mini-card" style="border-radius:var(--r-lg);display:flex;align-items:center;gap:12px;">
          <div style="width:36px;height:36px;border-radius:8px;background:#f5f3ff;color:#7c3aed;display:flex;align-items:center;justify-content:center;flex-shrink:0;"><Icon size={16}/></div>
          <div><div style="font-size:10px;font-weight:700;color:var(--ink-muted);text-transform:uppercase;">{lbl}</div><div style="font-size:13px;font-weight:700;color:var(--ink);">{val}</div></div>
        </div>
      {/each}
    </div>
  </div>
</div>
