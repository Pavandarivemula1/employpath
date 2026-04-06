<script lang="ts">
  import { onMount } from 'svelte';
  import '../landing.css';

  const applications = [
    { title: 'Senior Frontend Engineer', company: 'EmployPath', date: '2 days ago', status: 'Interviewing', progress: 65, nextStep: 'Technical Panel on Thursday', initials: 'EP', color: '#6366f1' },
    { title: 'Growth Marketing Lead', company: 'Acme Corp', date: '1 week ago', status: 'Applied', progress: 20, nextStep: 'Awaiting review', initials: 'AC', color: '#ec4899' },
    { title: 'Security Architect', company: 'SecureNet', date: '2 weeks ago', status: 'Screening', progress: 40, nextStep: 'HR call scheduled', initials: 'SN', color: '#0ea5e9' },
    { title: 'Director of Product', company: 'TechNova', date: '3 weeks ago', status: 'Rejected', progress: 100, nextStep: 'Position closed', initials: 'TN', color: '#94a3b8' },
  ];

  const recs = [
    { title: 'Lead UI/UX Designer', company: 'CreativeBlock', location: 'Remote', salary: '$130k+', match: 96, initials: 'CB', color: '#10b981' },
    { title: 'Frontend Team Lead', company: 'Velocity', location: 'New York', salary: '$160k+', match: 91, initials: 'VL', color: '#8b5cf6' },
    { title: 'Principal Engineer', company: 'DataStream', location: 'Hybrid', salary: '$180k+', match: 86, initials: 'DS', color: '#f59e0b' },
  ];

  const stats = [
    { label: 'Active Applications', value: '14', delta: '+2 this week', up: true },
    { label: 'Profile Views', value: '1,284', delta: '+42%', up: true },
    { label: 'Saved Jobs', value: '8', delta: '3 closing soon', up: false },
    { label: 'AI Match Score', value: '91%', delta: 'Top 5% candidates', up: true },
  ];

  function statusColor(s: string) {
    if (s === 'Interviewing') return { bg: '#f0fdf4', color: '#16a34a' };
    if (s === 'Applied') return { bg: '#eff6ff', color: '#2563eb' };
    if (s === 'Screening') return { bg: '#fffbeb', color: '#d97706' };
    return { bg: '#fef2f2', color: '#dc2626' };
  }

  function progressColor(s: string) {
    if (s === 'Interviewing') return '#10b981';
    if (s === 'Applied') return '#3b82f6';
    if (s === 'Screening') return '#f59e0b';
    return '#e4e7ed';
  }

  let visible = $state(false);
  onMount(() => setTimeout(() => visible = true, 100));
</script>

<svelte:head>
  <title>Candidate Dashboard — EmployPath</title>
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link href="https://fonts.googleapis.com/css2?family=Instrument+Serif:ital@0;1&family=DM+Sans:wght@300;400;500;600&display=swap" rel="stylesheet">
</svelte:head>

<!-- Page body -->
<div style="min-height:100vh; background:var(--surface); font-family:'DM Sans',sans-serif;">

  <!-- Page Hero — mirrors landing hero layout at smaller scale -->
  <div style="background:var(--surface); padding:48px 48px 56px; position:relative; overflow:hidden;">
    <div style="position:absolute;top:-120px;right:-120px;width:480px;height:480px;background:radial-gradient(circle,rgba(37,99,235,0.25) 0%,transparent 70%);pointer-events:none;"></div>
    <div style="position:absolute;bottom:-80px;left:20%;width:300px;height:300px;background:radial-gradient(circle,rgba(16,185,129,0.12) 0%,transparent 65%);pointer-events:none;"></div>

    <div style="max-width:1100px; margin:0 auto; position:relative; z-index:1;">
      <span class="section-label" style="color:rgba(96,165,250,0.9); display:block; margin-bottom:12px;">Candidate Dashboard</span>
      <h1 style="font-family:'Instrument Serif',serif; font-size:clamp(30px,4vw,46px); color:var(--ink); line-height:1.1; letter-spacing:-0.02em; margin-bottom:10px;">
        Welcome back, <em style="color:rgba(96,165,250,1);">Sarah</em>
      </h1>
      <p style="font-size:15px; color:var(--ink-soft); margin-bottom:36px; max-width:480px; line-height:1.65;">
        Here's a breakdown of your current recruitment activity and applications.
      </p>

      <!-- Stat grid — exact landing stat-grid inside preview-card -->
      <div class="stat-grid" style="grid-template-columns:repeat(4,1fr); max-width:960px;">
        {#each stats as s}
          <div style="background:var(--surface); border:1px solid var(--border); border-radius:var(--r-sm); padding:16px;">
            <div class="stat-label" style="color:var(--ink-muted);">{s.label}</div>
            <div class="stat-val" style="color:var(--ink); font-size:26px;">{s.value}</div>
            <div class="stat-delta {s.up ? 'up' : ''}" style="{s.up ? '' : 'color:var(--ink-muted);'}">
              {#if s.up}<svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3"><polyline points="18 15 12 9 6 15"/></svg>{/if}
              {s.delta}
            </div>
          </div>
        {/each}
      </div>
    </div>
  </div>

  <!-- Main content area -->
  <div style="max-width:1100px; margin:0 auto; padding:40px 48px 80px; display:grid; grid-template-columns:1fr 340px; gap:24px; align-items:start;">

    <!-- LEFT: Applications — preview-card style -->
    <div>
      <div style="display:flex; align-items:center; justify-content:space-between; margin-bottom:18px;">
        <div>
          <span class="section-label">Active Applications</span>
          <div style="font-size:11px; color:var(--ink-muted); margin-top:2px;">Your current hiring pipeline</div>
        </div>
        <a href="/jobs" class="btn btn-outline" style="font-size:13px; padding:8px 16px;">Browse Jobs</a>
      </div>

      <div class="preview-card" style="border-radius:var(--r-lg); overflow:visible;">
        {#each applications as app, i}
          <div
            class="pipeline-card"
            style="border-radius:0; border-left:none; border-right:none; border-top:{i===0 ? 'none' : '1px solid var(--border)'}; border-bottom:none; padding:20px 24px; transition:background 0.15s, transform 0s; cursor:pointer;"
            onmouseenter={e => (e.currentTarget as HTMLElement).style.background='var(--surface)'}
            onmouseleave={e => (e.currentTarget as HTMLElement).style.background='var(--white)'}
          >
            <!-- Header row -->
            <div class="pipeline-card-header" style="justify-content:space-between; margin-bottom:14px;">
              <div style="display:flex; align-items:center; gap:12px; flex:1;">
                <div class="avatar" style="background:{app.color}; width:38px; height:38px; font-size:12px;">{app.initials}</div>
                <div>
                  <div class="pipeline-card-name" style="font-size:14px;">{app.title}</div>
                  <div class="pipeline-card-role">{app.company} &nbsp;·&nbsp; Applied {app.date}</div>
                </div>
              </div>
              <!-- Status badge using landing risk-badge pattern -->
              <span class="risk-badge" style="background:{statusColor(app.status).bg}; color:{statusColor(app.status).color}; font-size:11px; padding:3px 10px;">
                {app.status}
              </span>
            </div>

            <!-- Progress bar — funnel-track pattern -->
            <div style="background:var(--surface); border:1px solid var(--border); border-radius:var(--r-sm); padding:14px 16px;">
              <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:8px;">
                <span style="font-size:10px; text-transform:uppercase; letter-spacing:0.08em; font-weight:600; color:var(--ink-muted);">Application Progress</span>
                <span style="font-size:11px; font-weight:600; color:var(--ink);">{app.progress}%</span>
              </div>
              <div class="funnel-track" style="height:5px; margin-bottom:10px;">
                <div class="funnel-fill" style="width:{app.progress}%; background:{progressColor(app.status)};"></div>
              </div>
              <div style="font-size:12px; color:var(--ink-soft); display:flex; align-items:center; gap:6px;">
                <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9"/><path d="M13.73 21a2 2 0 0 1-3.46 0"/></svg>
                <span style="color:var(--ink);">Next:</span> {app.nextStep}
              </div>
            </div>
          </div>
        {/each}
      </div>
    </div>

    <!-- RIGHT: Recommended Roles -->
    <div>
      <div style="margin-bottom:18px;">
        <span class="section-label">AI Recommendations</span>
        <div style="font-size:11px; color:var(--ink-muted); margin-top:2px;">Roles matching your profile</div>
      </div>

      <!-- Cards using landing pipeline-card style -->
      <div style="display:flex; flex-direction:column; gap:12px;">
        {#each recs as rec}
          <div
            class="pipeline-card"
            style="padding:18px 20px; cursor:pointer; border-radius:var(--r);"
            onmouseenter={e => { (e.currentTarget as HTMLElement).style.transform='translateY(-2px)'; (e.currentTarget as HTMLElement).style.boxShadow='var(--shadow-md)'; }}
            onmouseleave={e => { (e.currentTarget as HTMLElement).style.transform='none'; (e.currentTarget as HTMLElement).style.boxShadow='none'; }}
          >
            <div style="display:flex; align-items:flex-start; gap:12px; margin-bottom:12px;">
              <div class="avatar" style="background:{rec.color}; width:36px; height:36px; font-size:11px; border-radius:10px;">{rec.initials}</div>
              <div style="flex:1; min-width:0;">
                <div class="pipeline-card-name" style="font-size:13px; margin-bottom:2px;">{rec.title}</div>
                <div class="pipeline-card-role">{rec.company} · {rec.location}</div>
              </div>
            </div>
            <div style="display:flex; align-items:center; justify-content:space-between;">
              <span style="font-size:12px; font-weight:600; color:var(--ink); background:var(--surface); border:1px solid var(--border); padding:3px 10px; border-radius:6px;">{rec.salary}</span>
              <span class="ai-match {rec.match >= 90 ? 'high' : 'med'}" style="font-size:11px;">AI Match {rec.match}%</span>
            </div>
          </div>
        {/each}
      </div>

      <!-- Quick actions card — mini-card pattern -->
      <div class="mini-card" style="margin-top:16px; border-radius:var(--r);">
        <div class="mini-card-title">Quick Actions</div>
        <div style="display:flex; flex-direction:column; gap:8px;">
          {#each [
            ['Browse all jobs', '/jobs'],
            ['Update your profile', '/hris'],
            ['View payslips', '/payroll'],
            ['Check leave balance', '/leave'],
          ] as [label, href]}
            <a {href} style="display:flex; align-items:center; justify-content:space-between; padding:9px 12px; background:var(--surface); border:1px solid var(--border); border-radius:var(--r-sm); font-size:13px; font-weight:500; color:var(--ink-soft); text-decoration:none; transition:border-color 0.15s, color 0.15s;"
              onmouseenter={e => { (e.currentTarget as HTMLElement).style.borderColor='var(--accent)'; (e.currentTarget as HTMLElement).style.color='var(--accent)'; }}
              onmouseleave={e => { (e.currentTarget as HTMLElement).style.borderColor='var(--border)'; (e.currentTarget as HTMLElement).style.color='var(--ink-soft)'; }}
            >
              {label}
              <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><polyline points="9 18 15 12 9 6"/></svg>
            </a>
          {/each}
        </div>
      </div>
    </div>
  </div>

  <!-- Footer — exact landing footer -->
  <footer style="margin:0; border-top:1px solid var(--border);">
    <div>
      <div class="footer-brand"><span></span>EmployPath</div>
      <div class="footer-copy">2026 EmployPath · All rights reserved.</div>
    </div>
    <div class="footer-links">
      <a href="/terms">Privacy</a>
      <a href="/terms">Terms</a>
      <a href="/">Home</a>
    </div>
  </footer>
</div>

<style>
  @media (max-width: 900px) {
    div[style*="grid-template-columns:1fr 340px"] {
      grid-template-columns: 1fr !important;
      padding: 24px 20px 60px !important;
    }
    div[style*="grid-template-columns:repeat(4"] {
      grid-template-columns: repeat(2, 1fr) !important;
    }

    div[style*="padding:48px 48px"] {
      padding: 40px 20px 48px !important;
    }
  }
</style>
