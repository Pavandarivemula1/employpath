<script lang="ts">
  import '../../landing.css';

  const kpis = [
    { label: 'Hiring Efficiency', value: '18d',    delta: '-3d vs last quarter', up: true  },
    { label: 'Retention Rate',    value: '94.2%',  delta: '+1.4% YoY',            up: true  },
    { label: 'Avg Cost / Hire',   value: '$4,800', delta: '-$320 vs target',       up: true  },
    { label: 'AI Attrition Risk', value: '23',     delta: 'Employees flagged',     up: null  },
  ];

  const funnel = [
    { label: 'Applications', count: '1,248', pct: 100,  color: '#e4e7ed' },
    { label: 'Screened',     count: '624',   pct: 50,   color: '#60a5fa' },
    { label: 'Interviewed',  count: '187',   pct: 15,   color: '#818cf8' },
    { label: 'Offer Sent',   count: '24',    pct: 2,    color: '#a855f7' },
    { label: 'Hired',        count: '9',     pct: 1,    color: '#10b981' },
  ];

  const risks = [
    { name: 'Emma Wilson',  dept: 'Finance · Low engagement',       pct: 88, level: 'high' },
    { name: 'Tom Bradley',  dept: 'Operations · No promotion 3yr',  pct: 82, level: 'high' },
    { name: 'Yuki Tanaka',  dept: 'Engineering · Competitor offers', pct: 61, level: 'med'  },
  ];

  const candidates = [
    { id:1, name:'Sarah Chen',      email:'sarah.c@example.com',   role:'Sr. Product Designer',  dept:'Design',      stage:'Interview', match:98, color:'#6366f1' },
    { id:2, name:'Marcus Johnson',  email:'mjohnson@example.com',  role:'Full Stack Engineer',   dept:'Engineering', stage:'Screening', match:84, color:'#0ea5e9' },
    { id:3, name:'Emily Davis',     email:'emily.d@example.com',   role:'Marketing Director',   dept:'Marketing',   stage:'Offered',   match:91, color:'#10b981' },
    { id:4, name:'David Kim',       email:'dkim.dev@example.com',  role:'DevOps Architect',      dept:'Engineering', stage:'Applied',   match:76, color:'#f59e0b' },
  ];

  const pipeline = [
    { stage:'Applied',    count:'1,248 total', active:true  },
    { stage:'Screening',  count:'7 active',    active:false },
    { stage:'Interview',  count:'2 scheduled', active:false },
    { stage:'Offer Sent', count:'1 pending',   active:false },
    { stage:'Hired',      count:'9 this month',active:false },
  ];

  const pipelineCards = [
    { initials:'MJ', color:'#6366f1', name:'Marcus Johnson',  role:'Data Scientist',       match:76,  matchLevel:'med'  },
    { initials:'PS', color:'#ec4899', name:'Priya Sharma',    role:'Product Designer',     match:88,  matchLevel:'high' },
    { initials:'AT', color:'#0ea5e9', name:'Alex Torres',     role:'Sr. Frontend Engineer',match:94,  matchLevel:'high' },
    { initials:'DO', color:'#10b981', name:'Daniel Osei',     role:'Staff iOS Engineer',   match:95,  matchLevel:'high' },
  ];

  function stageStyle(stage: string) {
    const m: Record<string,{bg:string,color:string}> = {
      'Interview': { bg:'#eff6ff', color:'#2563eb'  },
      'Screening': { bg:'#fffbeb', color:'#d97706'  },
      'Offered':   { bg:'#f0fdf4', color:'#16a34a'  },
      'Applied':   { bg:'var(--surface)', color:'var(--ink-soft)' },
    };
    return m[stage] ?? { bg:'var(--surface)', color:'var(--ink-soft)' };
  }

  let search = '';
</script>

<svelte:head>
  <title>ATS Dashboard — EmployPath</title>
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link href="https://fonts.googleapis.com/css2?family=Instrument+Serif:ital@0;1&family=DM+Sans:wght@300;400;500;600&display=swap" rel="stylesheet">
</svelte:head>

<!-- Dark ink hero header — mirrors landing page stats-bar / payroll-visual section -->
<div style="background:var(--surface);padding:32px 32px 40px;position:relative;overflow:hidden;flex-shrink:0;border-bottom:1px solid var(--border);">
  <div style="position:absolute;top:-80px;right:-80px;width:320px;height:320px;background:radial-gradient(circle,rgba(37,99,235,.07) 0%,transparent 70%);pointer-events:none;"></div>
  <div style="position:relative;z-index:1;">
    <span class="section-label" style="color:rgba(96,165,250,.9);display:block;margin-bottom:10px;">Talent Acquisition</span>
    <div style="display:flex;align-items:flex-end;justify-content:space-between;margin-bottom:28px;flex-wrap:wrap;gap:12px;">
      <div>
        <h1 style="font-family:'Instrument Serif',serif;font-size:clamp(22px,3vw,34px);color:var(--ink);line-height:1.1;letter-spacing:-.02em;">
          Workforce <em style="color:rgba(96,165,250,1);">Analytics</em>
        </h1>
        <p style="font-size:12px;color:var(--ink-muted);margin-top:4px;">Hiring metrics, retention analysis, and AI insights</p>
      </div>
      <div style="display:flex;gap:8px;">
        <a href="/ats/jobs" class="btn btn-outline" style="border-color:var(--ink-muted);;color:var(--ink-soft);;font-size:12px;padding:8px 14px;">
          Post a Job
        </a>
        <a href="/ats/applications" class="btn btn-accent" style="font-size:12px;padding:8px 14px;">
          View Candidates
        </a>
      </div>
    </div>

    <!-- stat-grid — exact class from landing page, glass effect on dark bg -->
    <div class="stat-grid" style="grid-template-columns:repeat(4,1fr);">
      {#each kpis as k}
        <div style="background:var(--surface);border:1px solid var(--border);border-radius:var(--r-sm);padding:14px;">
          <div class="stat-label" style="color:var(--ink-muted);">{k.label}</div>
          <div class="stat-val" style="color:var(--ink);font-size:24px;">{k.value}</div>
          <div class="stat-delta {k.up === true ? 'up' : ''}" style="{k.up === null ? 'color:var(--ink-muted);' : ''}">
            {#if k.up === true}<svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3"><polyline points="18 15 12 9 6 15"/></svg>{/if}
            {k.delta}
          </div>
        </div>
      {/each}
    </div>
  </div>
</div>

<!-- Body content -->
<div style="padding:24px 32px 48px;flex:1;">

  <!-- Pipeline stages — exact landing pipeline-stages pattern -->
  <div class="mini-card" style="margin-bottom:20px;border-radius:var(--r-lg);padding:20px 24px;">
    <div class="mini-card-title">Hiring Pipeline · Q2 2026</div>
    <div class="pipeline-stages" style="margin-top:24px;">
      {#each pipeline as s}
        <div class="pipeline-stage {s.active ? 'active' : ''}">
          <div class="pipeline-stage-dot">
            {#if s.active}
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><polyline points="20 6 9 17 4 12"/></svg>
            {/if}
          </div>
          <div class="pipeline-stage-name">{s.stage}</div>
          <div class="pipeline-stage-count">{s.count}</div>
        </div>
      {/each}
    </div>
  </div>

  <!-- Two-col: Funnel + Attrition Risk -->
  <div class="preview-row" style="margin-bottom:20px;">

    <!-- Funnel — funnel-bar / funnel-track pattern -->
    <div class="mini-card" style="border-radius:var(--r);">
      <div class="mini-card-title">Hiring Funnel · Q2 2026</div>
      {#each funnel as f}
        <div class="funnel-bar">
          <div class="funnel-bar-label"><span>{f.label}</span><span>{f.count}</span></div>
          <div class="funnel-track"><div class="funnel-fill" style="width:{f.pct}%;background:{f.color};"></div></div>
        </div>
      {/each}
    </div>

    <!-- Attrition risk — risk-item / risk-badge pattern -->
    <div class="mini-card" style="border-radius:var(--r);">
      <div class="mini-card-title">AI Attrition Risk</div>
      {#each risks as r}
        <div class="risk-item">
          <div>
            <div class="risk-name">{r.name}</div>
            <div class="risk-dept">{r.dept}</div>
          </div>
          <span class="risk-badge {r.level === 'high' ? 'risk-high' : 'risk-medium'}">{r.pct}% {r.level === 'high' ? 'High' : 'Med'}</span>
        </div>
      {/each}
    </div>
  </div>

  <!-- Pipeline cards — exact pipeline-cards from landing page -->
  <div class="mini-card" style="margin-bottom:20px;border-radius:var(--r-lg);padding:20px 24px;">
    <div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:16px;">
      <div class="mini-card-title" style="margin-bottom:0;">Top Candidates</div>
      <a href="/ats/applications" style="font-size:12px;font-weight:500;color:var(--accent);text-decoration:none;">View all</a>
    </div>
    <div class="pipeline-cards">
      {#each pipelineCards as c}
        <div class="pipeline-card" style="border-radius:var(--r);">
          <div class="pipeline-card-header">
            <div class="avatar" style="background:{c.color};">{c.initials}</div>
            <div>
              <div class="pipeline-card-name">{c.name}</div>
              <div class="pipeline-card-role">{c.role}</div>
            </div>
          </div>
          <span class="ai-match {c.matchLevel}">AI Match {c.match}%</span>
        </div>
      {/each}
    </div>
  </div>

  <!-- Active Applications table -->
  <div class="preview-card" style="border-radius:var(--r-lg);overflow:hidden;">
    <!-- Table header -->
    <div style="padding:16px 20px;border-bottom:1px solid var(--border);display:flex;align-items:center;justify-content:space-between;gap:12px;flex-wrap:wrap;">
      <div>
        <div style="font-size:13px;font-weight:600;color:var(--ink);">Active Applications</div>
        <div style="font-size:11px;color:var(--ink-muted);margin-top:2px;">Recently active candidates in your workflows</div>
      </div>
      <div style="display:flex;gap:8px;align-items:center;">
        <div style="position:relative;">
          <svg style="position:absolute;left:10px;top:50%;transform:translateY(-50%);color:var(--ink-muted);" width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></svg>
          <input type="text" bind:value={search} placeholder="Search candidates..." style="padding:7px 12px 7px 30px;background:var(--surface);border:1px solid var(--border);border-radius:var(--r-sm);font-size:12px;color:var(--ink);font-family:'DM Sans',sans-serif;outline:none;width:200px;"/>
        </div>
        <button class="btn btn-outline" style="font-size:12px;padding:7px 14px;">
          <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polygon points="22 3 2 3 10 12.46 10 19 14 21 14 12.46 22 3"/></svg>
          Filter
        </button>
      </div>
    </div>

    <!-- Table using preview-topbar row style -->
    <div style="overflow-x:auto;">
      <table style="width:100%;border-collapse:collapse;font-size:12px;">
        <thead>
          <tr style="background:var(--surface);border-bottom:1px solid var(--border);">
            <th style="padding:10px 20px;text-align:left;font-size:10px;font-weight:700;text-transform:uppercase;letter-spacing:.08em;color:var(--ink-muted);">Candidate</th>
            <th style="padding:10px 20px;text-align:left;font-size:10px;font-weight:700;text-transform:uppercase;letter-spacing:.08em;color:var(--ink-muted);">Requisition</th>
            <th style="padding:10px 20px;text-align:left;font-size:10px;font-weight:700;text-transform:uppercase;letter-spacing:.08em;color:var(--ink-muted);">Stage</th>
            <th style="padding:10px 20px;text-align:left;font-size:10px;font-weight:700;text-transform:uppercase;letter-spacing:.08em;color:var(--ink-muted);">AI Match</th>
            <th style="padding:10px 20px;"></th>
          </tr>
        </thead>
        <tbody>
          {#each candidates.filter(c => !search || c.name.toLowerCase().includes(search.toLowerCase())) as c}
            <tr style="border-bottom:1px solid var(--border);transition:background .15s;cursor:pointer;"
              onmouseenter={e => (e.currentTarget as HTMLElement).style.background='var(--surface)'}
              onmouseleave={e => (e.currentTarget as HTMLElement).style.background='transparent'}
            >
              <td style="padding:12px 20px;">
                <div style="display:flex;align-items:center;gap:10px;">
                  <div class="avatar" style="background:{c.color};width:30px;height:30px;font-size:11px;">{c.name.charAt(0)}</div>
                  <div>
                    <div style="font-weight:600;color:var(--ink);">{c.name}</div>
                    <div style="font-size:10px;color:var(--ink-muted);margin-top:1px;">{c.email}</div>
                  </div>
                </div>
              </td>
              <td style="padding:12px 20px;">
                <div style="font-weight:500;color:var(--ink);">{c.role}</div>
                <div style="font-size:10px;color:var(--ink-muted);margin-top:1px;">{c.dept} Dept.</div>
              </td>
              <td style="padding:12px 20px;">
                <span class="risk-badge" style="background:{stageStyle(c.stage).bg};color:{stageStyle(c.stage).color};">{c.stage}</span>
              </td>
              <td style="padding:12px 20px;">
                <div style="display:flex;align-items:center;gap:8px;">
                  <div class="funnel-track" style="width:80px;flex-shrink:0;">
                    <div class="funnel-fill" style="width:{c.match}%;background:{c.match>90 ? 'var(--accent)' : '#60a5fa'};"></div>
                  </div>
                  <span style="font-weight:600;color:var(--ink);font-size:11px;">{c.match}%</span>
                </div>
              </td>
              <td style="padding:12px 20px;text-align:right;">
                <a href="/ats/applications/{c.id}" class="btn btn-ghost" style="font-size:11px;padding:5px 10px;">View</a>
              </td>
            </tr>
          {/each}
        </tbody>
      </table>
    </div>
  </div>
</div>
