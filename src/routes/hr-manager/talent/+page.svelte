<script lang="ts">
  import { UserPlus, Briefcase, GitCommitHorizontal, CalendarDays, Database, Users2 } from 'lucide-svelte';

  const submodules = [
    { title: 'Job Postings', desc: '32 Open Roles — 8 Drafts Pending Approval', href: '/ats/jobs', icon: Briefcase },
    { title: 'Candidate Pipeline', desc: '204 Active Candidates across 12 Stages', href: '/ats/pipeline', icon: GitCommitHorizontal },
    { title: 'Interview Scheduling', desc: '14 Interviews Pending Recruiter Confirmation', href: '/ats/screening', icon: CalendarDays },
    { title: 'Resume Database', desc: '4,021 Stored CVs — 112 Unread AI Matches', href: '/ats/database', icon: Database },
    { title: 'Referral Management', desc: '22 Employee Referrals — In Active Stages', href: '/ats/referrals', icon: Users2 },
  ];
</script>

<svelte:head><title>Talent Acquisition — HR Manager</title></svelte:head>

<div style="background:var(--surface);padding:28px 32px 36px;position:relative;overflow:hidden;flex-shrink:0;border-bottom:1px solid var(--border);">
  <div style="position:relative;z-index:1;display:flex;align-items:flex-end;justify-content:space-between;flex-wrap:wrap;gap:12px;">
    <div>
      <span style="color:var(--accent);display:block;margin-bottom:8px;font-size:11px;font-weight:700;text-transform:uppercase;letter-spacing:.12em;">Full Hiring Lifecycle</span>
      <h1 style="font-family:'Instrument Serif',serif;font-size:clamp(20px,2.5vw,30px);color:var(--ink);line-height:1.1;letter-spacing:-.02em;">
        Talent <em style="color:var(--accent);">Acquisition</em>
      </h1>
      <p style="font-size:12px;color:var(--ink-muted);margin-top:4px;">Manage every stage of recruiting — from posting to offer — in a single workspace</p>
    </div>
    <a href="/ats/jobs/new" class="btn btn-accent" style="font-size:12px;padding:8px 14px;text-decoration:none;">
      <UserPlus size={14}/> New Job Requisition
    </a>
  </div>
</div>

<div style="padding:20px 32px 48px;overflow-y:auto;flex:1;">
  <div style="display:grid;grid-template-columns:repeat(auto-fit, minmax(300px, 1fr));gap:20px;">
    {#each submodules as s}
      <a href={s.href} style="background:var(--white);border:1px solid var(--border);border-radius:var(--r-md);padding:24px;display:flex;flex-direction:column;gap:16px;text-decoration:none;transition:box-shadow .2s;" class="hover-card">
        <div style="width:44px;height:44px;background:rgba(8,145,178,.08);color:var(--accent);border-radius:10px;display:flex;align-items:center;justify-content:center;">
          <s.icon size={22}/>
        </div>
        <div>
          <div style="font-size:15px;font-weight:700;color:var(--ink);">{s.title}</div>
          <div style="font-size:12px;color:var(--ink-soft);margin-top:4px;line-height:1.4;">{s.desc}</div>
        </div>
        <div style="margin-top:auto;font-size:11.5px;font-weight:700;color:var(--accent);">Open Module →</div>
      </a>
    {/each}
  </div>
</div>
