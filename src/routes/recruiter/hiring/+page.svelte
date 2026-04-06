<script lang="ts">
  import { Briefcase, Database, Sparkles, CalendarDays, GitMerge, Plus } from 'lucide-svelte';

  const submodules = [
    { title: 'Job Postings', desc: '32 Open Roles — 8 Drafts Awaiting Publish', href: '/ats/jobs', icon: Briefcase },
    { title: 'Candidate Database', desc: '4,021 Profiles — Search, Tag, and Sort', href: '/ats/database', icon: Database },
    { title: 'AI Resume Parsing & Matching', desc: '112 New AI-Matched Candidates This Week', href: '/ats/pipeline', icon: Sparkles },
    { title: 'Interview Scheduling', desc: '14 Interviews Pending Recruiter Confirmation', href: '/ats/screening', icon: CalendarDays },
    { title: 'Hiring Pipeline View', desc: 'Drag-and-drop Kanban across 6 Pipeline Stages', href: '/ats/pipeline', icon: GitMerge },
  ];
</script>

<svelte:head><title>Hiring & Pipeline — Recruiter</title></svelte:head>

<div style="background:var(--surface);padding:28px 32px 36px;position:relative;overflow:hidden;flex-shrink:0;border-bottom:1px solid var(--border);">
  <div style="position:relative;z-index:1;display:flex;align-items:flex-end;justify-content:space-between;flex-wrap:wrap;gap:12px;">
    <div>
      <span style="color:var(--accent);display:block;margin-bottom:8px;font-size:11px;font-weight:700;text-transform:uppercase;letter-spacing:.12em;">Sourcing & Pipeline</span>
      <h1 style="font-family:'Instrument Serif',serif;font-size:clamp(20px,2.5vw,30px);color:var(--ink);line-height:1.1;letter-spacing:-.02em;">
        Hiring & <em style="color:var(--accent);">Pipeline</em>
      </h1>
      <p style="font-size:12px;color:var(--ink-muted);margin-top:4px;">Post roles, parse resumes, match candidates using AI, and track every stage of the funnel</p>
    </div>
    <a href="/ats/jobs/new" class="btn btn-accent" style="font-size:12px;padding:8px 14px;text-decoration:none;">
      <Plus size={14}/> New Job Requisition
    </a>
  </div>
</div>

<div style="padding:20px 32px 48px;overflow-y:auto;flex:1;">
  <div style="display:grid;grid-template-columns:repeat(auto-fit, minmax(300px, 1fr));gap:20px;">
    {#each submodules as s}
      <a href={s.href} style="background:var(--white);border:1px solid var(--border);border-radius:var(--r-md);padding:24px;display:flex;flex-direction:column;gap:16px;text-decoration:none;transition:box-shadow .2s;" class="hover-card">
        <div style="width:44px;height:44px;background:rgba(124,58,237,.08);color:var(--accent);border-radius:10px;display:flex;align-items:center;justify-content:center;">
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

  <div class="mini-card" style="border-radius:var(--r-lg);margin-top:24px;background:#faf5ff;border-color:#e9d5ff;">
    <div class="mini-card-title" style="color:#7c3aed;border-bottom:1px solid #e9d5ff;">⚡ Access Boundary</div>
    <p style="font-size:12.5px;color:#6d28d9;line-height:1.5;padding-top:12px;">
      As a Recruiter, you have full access to the hiring pipeline and candidate data.
      <strong>Employee records, payroll, leave, and HR policies</strong> require HR Manager or higher access.
    </p>
  </div>
</div>
