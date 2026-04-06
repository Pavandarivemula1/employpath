<script lang="ts">
  import '../../landing.css';

  const candidates = [
    { id:1, name:'Sarah Chen',      email:'sarah.c@example.com',   role:'Sr. Product Designer',  dept:'Design',      stage:'Interview', score:98, initials:'SC', color:'#6366f1' },
    { id:2, name:'Marcus Johnson',  email:'mjohnson@example.com',  role:'Full Stack Engineer',   dept:'Engineering', stage:'Screening', score:84, initials:'MJ', color:'#0ea5e9' },
    { id:3, name:'Emily Davis',     email:'emily.d@example.com',   role:'Marketing Director',   dept:'Marketing',   stage:'Offered',   score:91, initials:'ED', color:'#10b981' },
    { id:4, name:'David Kim',       email:'dkim.dev@example.com',  role:'DevOps Architect',      dept:'Engineering', stage:'Applied',   score:76, initials:'DK', color:'#f59e0b' },
    { id:5, name:'Priya Sharma',    email:'priya.s@example.com',   role:'Product Designer',      dept:'Design',      stage:'Interview', score:88, initials:'PS', color:'#ec4899' },
    { id:6, name:'Alex Torres',     email:'alex.t@example.com',    role:'Sr. Frontend Engineer', dept:'Engineering', stage:'Interview', score:94, initials:'AT', color:'#8b5cf6' },
    { id:7, name:'Daniel Osei',     email:'dosei@example.com',     role:'Staff iOS Engineer',    dept:'Mobile',      stage:'Applied',   score:95, initials:'DO', color:'#06b6d4' },
    { id:8, name:'James Kim',       email:'jkim@example.com',      role:'DevOps Engineer',       dept:'Engineering', stage:'Hired',     score:89, initials:'JK', color:'#16a34a' },
  ];

  let search = $state('');
  let stageFilter = $state('All');

  const stages = ['All','Applied','Screening','Interview','Offered','Hired'];

  function stageStyle(s: string) {
    const m: Record<string,{bg:string,color:string}> = {
      Interview: { bg:'#eff6ff', color:'#2563eb' },
      Screening: { bg:'#fffbeb', color:'#d97706' },
      Offered:   { bg:'#f5f3ff', color:'#7c3aed' },
      Applied:   { bg:'var(--surface)', color:'var(--ink-soft)' },
      Hired:     { bg:'#f0fdf4', color:'#16a34a' },
    };
    return m[s] ?? { bg:'var(--surface)', color:'var(--ink-soft)' };
  }

  let filtered = $derived(candidates.filter(c => {
    const q = search.toLowerCase();
    const matchSearch = !q || c.name.toLowerCase().includes(q) || c.role.toLowerCase().includes(q);
    const matchStage = stageFilter === 'All' || c.stage === stageFilter;
    return matchSearch && matchStage;
  }));
</script>

<svelte:head>
  <title>Applications — EmployPath ATS</title>
  <link href="https://fonts.googleapis.com/css2?family=Instrument+Serif:ital@0;1&family=DM+Sans:wght@300;400;500;600&display=swap" rel="stylesheet">
</svelte:head>

<!-- Hero -->
<div style="background:var(--surface);padding:28px 32px 36px;position:relative;overflow:hidden;flex-shrink:0;border-bottom:1px solid var(--border);">
  <div style="position:absolute;top:-80px;right:-80px;width:300px;height:300px;background:radial-gradient(circle,rgba(37,99,235,.07) 0%,transparent 70%);pointer-events:none;"></div>
  <div style="position:relative;z-index:1;">
    <span class="section-label" style="color:rgba(96,165,250,.9);display:block;margin-bottom:8px;">Candidate Applications</span>
    <h1 style="font-family:'Instrument Serif',serif;font-size:clamp(20px,2.5vw,30px);color:var(--ink);line-height:1.1;letter-spacing:-.02em;">
      All <em style="color:rgba(96,165,250,1);">Candidates</em>
    </h1>
    <p style="font-size:12px;color:var(--ink-muted);margin-top:4px;">{candidates.length} total · {candidates.filter(c=>c.stage==='Interview').length} interviewing</p>
  </div>
</div>

<!-- Body -->
<div style="padding:20px 32px 48px;">

  <!-- Toolbar -->
  <div style="display:flex;gap:10px;align-items:center;margin-bottom:16px;flex-wrap:wrap;">
    <div style="position:relative;flex:1;max-width:300px;">
      <svg style="position:absolute;left:10px;top:50%;transform:translateY(-50%);color:var(--ink-muted);" width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></svg>
      <input type="text" bind:value={search} placeholder="Search candidates..." style="width:100%;padding:8px 12px 8px 30px;background:var(--white);border:1px solid var(--border);border-radius:var(--r-sm);font-size:13px;color:var(--ink);font-family:'DM Sans',sans-serif;outline:none;"/>
    </div>
    <div style="display:flex;gap:6px;flex-wrap:wrap;">
      {#each stages as s}
        <button onclick={() => stageFilter = s}
          class="btn btn-ghost"
          style="font-size:12px;padding:6px 12px;background:{stageFilter===s ? 'var(--accent)' : 'var(--white)'};color:{stageFilter===s ? 'var(--white)' : 'var(--ink-soft)'};border:1px solid {stageFilter===s ? 'var(--accent)' : 'var(--border)'};">
          {s}
        </button>
      {/each}
    </div>
    <a href="/ats/jobs" class="btn btn-primary" style="font-size:12px;padding:8px 14px;margin-left:auto;">Post Job</a>
  </div>

  <!-- Table -->
  <div class="preview-card" style="border-radius:var(--r-lg);overflow:hidden;">
    <table style="width:100%;border-collapse:collapse;font-size:12px;">
      <thead>
        <tr style="background:var(--surface);border-bottom:1px solid var(--border);">
          <th style="padding:10px 20px;text-align:left;font-size:10px;font-weight:700;text-transform:uppercase;letter-spacing:.08em;color:var(--ink-muted);">Candidate</th>
          <th style="padding:10px 20px;text-align:left;font-size:10px;font-weight:700;text-transform:uppercase;letter-spacing:.08em;color:var(--ink-muted);">Role</th>
          <th style="padding:10px 20px;text-align:left;font-size:10px;font-weight:700;text-transform:uppercase;letter-spacing:.08em;color:var(--ink-muted);">Stage</th>
          <th style="padding:10px 20px;text-align:left;font-size:10px;font-weight:700;text-transform:uppercase;letter-spacing:.08em;color:var(--ink-muted);">AI Match</th>
          <th style="padding:10px 20px;"></th>
        </tr>
      </thead>
      <tbody>
        {#each filtered as c}
          <tr style="border-bottom:1px solid var(--border);cursor:pointer;transition:background .15s;"
            onmouseenter={e => (e.currentTarget as HTMLElement).style.background='var(--surface)'}
            onmouseleave={e => (e.currentTarget as HTMLElement).style.background='transparent'}
          >
            <td style="padding:12px 20px;">
              <div style="display:flex;align-items:center;gap:10px;">
                <div class="avatar" style="background:{c.color};width:32px;height:32px;font-size:11px;">{c.initials}</div>
                <div>
                  <div style="font-weight:600;color:var(--ink);">{c.name}</div>
                  <div style="font-size:10px;color:var(--ink-muted);margin-top:1px;">{c.email}</div>
                </div>
              </div>
            </td>
            <td style="padding:12px 20px;">
              <div style="font-weight:500;color:var(--ink);">{c.role}</div>
              <div style="font-size:10px;color:var(--ink-muted);margin-top:1px;">{c.dept}</div>
            </td>
            <td style="padding:12px 20px;">
              <span class="risk-badge" style="background:{stageStyle(c.stage).bg};color:{stageStyle(c.stage).color};">{c.stage}</span>
            </td>
            <td style="padding:12px 20px;">
              <div style="display:flex;align-items:center;gap:8px;">
                <div class="funnel-track" style="width:72px;">
                  <div class="funnel-fill" style="width:{c.score}%;background:{c.score>=90?'var(--accent)':'#60a5fa'};"></div>
                </div>
                <span class="ai-match {c.score>=90?'high':'med'}" style="font-size:10px;">{c.score}%</span>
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
