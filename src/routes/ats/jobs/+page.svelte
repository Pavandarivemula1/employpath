<script lang="ts">
  import '../../landing.css';

  const jobs = [
    { id:1, title:'Senior Frontend Engineer', dept:'Engineering', location:'San Francisco (Hybrid)', type:'Full-time', salary:'$140k–$180k', posted:'2d ago',  applicants:42, status:'Active',  color:'#6366f1' },
    { id:2, title:'Product Designer',          dept:'Design',      location:'Remote',               type:'Full-time', salary:'$120k–$150k', posted:'4h ago',  applicants:28, status:'Active',  color:'#ec4899' },
    { id:3, title:'Backend Engineer',          dept:'Engineering', location:'New York (On-site)',    type:'Contract',  salary:'$90k–$130k',  posted:'1d ago',  applicants:17, status:'Active',  color:'#0ea5e9' },
    { id:4, title:'Growth Marketing Lead',     dept:'Marketing',   location:'Austin, TX',            type:'Full-time', salary:'$110k–$140k', posted:'3d ago',  applicants:56, status:'Paused',  color:'#f59e0b' },
    { id:5, title:'Security Architect',        dept:'Security',    location:'Remote',               type:'Full-time', salary:'$160k–$210k', posted:'1w ago',  applicants:9,  status:'Active',  color:'#10b981' },
    { id:6, title:'Staff iOS Engineer',        dept:'Mobile',      location:'NYC (Hybrid)',          type:'Full-time', salary:'$150k–$190k', posted:'5d ago',  applicants:31, status:'Active',  color:'#8b5cf6' },
  ];

  let search = $state('');
  function statusStyle(s: string) {
    return s === 'Active'
      ? { bg:'#f0fdf4', color:'#16a34a' }
      : { bg:'#fffbeb', color:'#d97706' };
  }
</script>

<svelte:head>
  <title>Job Listings — EmployPath ATS</title>
  <link href="https://fonts.googleapis.com/css2?family=Instrument+Serif:ital@0;1&family=DM+Sans:wght@300;400;500;600&display=swap" rel="stylesheet">
</svelte:head>

<div style="background:var(--surface);padding:28px 32px 36px;position:relative;overflow:hidden;flex-shrink:0;border-bottom:1px solid var(--border);">
  <div style="position:absolute;top:-80px;right:-80px;width:300px;height:300px;background:radial-gradient(circle,rgba(37,99,235,.07) 0%,transparent 70%);pointer-events:none;"></div>
  <div style="position:relative;z-index:1;display:flex;align-items:flex-end;justify-content:space-between;flex-wrap:wrap;gap:12px;">
    <div>
      <span class="section-label" style="color:rgba(96,165,250,.9);display:block;margin-bottom:8px;">Job Listings</span>
      <h1 style="font-family:'Instrument Serif',serif;font-size:clamp(20px,2.5vw,30px);color:var(--ink);line-height:1.1;letter-spacing:-.02em;">Open <em style="color:rgba(96,165,250,1);">Positions</em></h1>
      <p style="font-size:12px;color:var(--ink-muted);margin-top:4px;">{jobs.length} active requisitions</p>
    </div>
    <a href="/ats/jobs/ai-generator" class="btn btn-accent" style="font-size:12px;padding:8px 14px;">AI Job Post</a>
  </div>
</div>

<div style="padding:20px 32px 48px;">

  <!-- Search -->
  <div style="display:flex;gap:10px;align-items:center;margin-bottom:16px;">
    <div style="position:relative;flex:1;max-width:320px;">
      <svg style="position:absolute;left:10px;top:50%;transform:translateY(-50%);color:var(--ink-muted);" width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></svg>
      <input type="text" bind:value={search} placeholder="Search positions..." style="width:100%;padding:8px 12px 8px 30px;background:var(--white);border:1px solid var(--border);border-radius:var(--r-sm);font-size:13px;color:var(--ink);font-family:'DM Sans',sans-serif;outline:none;"/>
    </div>
  </div>

  <!-- Job cards — pipeline-card style -->
  <div style="display:flex;flex-direction:column;gap:10px;">
    {#each jobs.filter(j => !search || j.title.toLowerCase().includes(search.toLowerCase())) as job}
      <div
        class="pipeline-card"
        style="padding:16px 20px;display:flex;align-items:center;gap:16px;border-radius:var(--r);"
        onmouseenter={e => { (e.currentTarget as HTMLElement).style.transform='translateY(-2px)'; (e.currentTarget as HTMLElement).style.boxShadow='var(--shadow-md)'; }}
        onmouseleave={e => { (e.currentTarget as HTMLElement).style.transform='none'; (e.currentTarget as HTMLElement).style.boxShadow='none'; }}
      >
        <div class="avatar" style="background:{job.color};width:40px;height:40px;font-size:13px;border-radius:12px;flex-shrink:0;">{job.title.charAt(0)}</div>
        <div style="flex:1;min-width:0;">
          <div style="font-size:14px;font-weight:600;color:var(--ink);margin-bottom:3px;">{job.title}</div>
          <div style="display:flex;flex-wrap:wrap;gap:10px;font-size:11.5px;color:var(--ink-muted);">
            <span>{job.dept}</span>
            <span style="display:flex;align-items:center;gap:3px;">
              <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M21 10c0 7-9 13-9 13S3 17 3 10a9 9 0 1 1 18 0z"/><circle cx="12" cy="10" r="3"/></svg>
              {job.location}
            </span>
            <span>{job.type}</span>
            <span style="color:var(--accent);font-weight:600;">{job.salary}</span>
          </div>
        </div>
        <div style="display:flex;flex-direction:column;align-items:flex-end;gap:8px;flex-shrink:0;">
          <span class="risk-badge" style="background:{statusStyle(job.status).bg};color:{statusStyle(job.status).color};">{job.status}</span>
          <span style="font-size:11px;color:var(--ink-muted);">{job.applicants} applicants · {job.posted}</span>
        </div>
      </div>
    {/each}
  </div>
</div>
