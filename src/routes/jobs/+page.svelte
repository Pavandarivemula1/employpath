<script lang="ts">
  import { onMount } from 'svelte';
  import '../landing.css';

  const jobs = [
    { title: 'Senior Frontend Engineer', company: 'EmployPath',  initials: 'EP', color: '#6366f1', location: 'San Francisco, CA (Hybrid)', type: 'Full-time',  salary: '$140k – $180k', posted: '2 days ago',  match: 94 },
    { title: 'Product Designer',          company: 'TechNova',   initials: 'TN', color: '#8b5cf6', location: 'Remote',                    type: 'Full-time',  salary: '$120k – $150k', posted: '4 hours ago', match: 88 },
    { title: 'Backend Software Engineer', company: 'DataStream', initials: 'DS', color: '#0ea5e9', location: 'New York, NY',              type: 'Contract',   salary: '$90k – $130k',  posted: '1 day ago',   match: 72 },
    { title: 'Growth Marketing Lead',     company: 'Acme Corp',  initials: 'AC', color: '#f59e0b', location: 'Austin, TX',               type: 'Full-time',  salary: '$110k – $140k', posted: '3 days ago',  match: 65 },
    { title: 'Security Architect',        company: 'SecureNet',  initials: 'SN', color: '#10b981', location: 'Remote',                    type: 'Full-time',  salary: '$160k – $210k', posted: '1 week ago',  match: 91 },
    { title: 'Staff iOS Engineer',        company: 'Velocity',   initials: 'VL', color: '#ec4899', location: 'Hybrid (NYC)',             type: 'Full-time',  salary: '$150k – $190k', posted: '5 days ago',  match: 83 },
  ];

  const filters = [
    { name: 'Job Type',     options: ['Full-time', 'Part-time', 'Contract', 'Internship'] },
    { name: 'Experience',   options: ['Entry Level', 'Mid Level', 'Senior', 'Director'] },
    { name: 'Department',   options: ['Engineering', 'Design', 'Marketing', 'Product'] },
    { name: 'Salary Range', options: ['$50k–$80k', '$80k–$120k', '$120k–$160k', '$160k+'] },
  ];

  let activeFilters = $state<Record<string, string[]>>({});
  let search = $state('');

  function toggle(cat: string, opt: string) {
    if (!activeFilters[cat]) activeFilters[cat] = [];
    activeFilters[cat] = activeFilters[cat].includes(opt)
      ? activeFilters[cat].filter(o => o !== opt)
      : [...activeFilters[cat], opt];
  }

  let expandedSection = $state<string | null>(null);

  function matchLevel(n: number) {
    return n >= 90 ? 'high' : 'med';
  }
</script>

<svelte:head>
  <title>Find Jobs — EmployPath</title>
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link href="https://fonts.googleapis.com/css2?family=Instrument+Serif:ital@0;1&family=DM+Sans:wght@300;400;500;600&display=swap" rel="stylesheet">
</svelte:head>


<div style="min-height:100vh; background:var(--surface); font-family:'DM Sans',sans-serif;">


  <!-- Page hero — dark ink banner matching landing CTA card pattern -->
  <div style="background:var(--surface); padding:48px 48px 56px; position:relative; overflow:hidden;">
    <div style="position:absolute;top:-100px;right:-100px;width:440px;height:440px;background:radial-gradient(circle,rgba(37,99,235,0.28) 0%,transparent 70%);pointer-events:none;"></div>
    <div style="max-width:1100px;margin:0 auto;position:relative;z-index:1;">
      <span class="section-label" style="color:rgba(96,165,250,.9);display:block;margin-bottom:12px;">Talent Network</span>
      <h1 style="font-family:'Instrument Serif',serif;font-size:clamp(28px,4vw,46px);color:var(--ink);line-height:1.1;letter-spacing:-.02em;margin-bottom:10px;">
        Find your next <em style="color:rgba(96,165,250,1);">opportunity</em>
      </h1>
      <p style="font-size:15px;color:var(--ink-soft);margin-bottom:32px;max-width:480px;line-height:1.65;">
        412 open positions at top companies — matched by AI to your profile.
      </p>

      <!-- Search bar — white card on dark bg like landing preview-topbar -->
      <div style="background:var(--white);border:1px solid var(--border);border-radius:var(--r);padding:6px 6px 6px 18px;display:flex;align-items:center;gap:12px;max-width:640px;box-shadow:var(--shadow-md);">
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" style="color:var(--ink-muted);flex-shrink:0;"><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></svg>
        <input
          type="text"
          bind:value={search}
          placeholder="Search role, company, or skill…"
          style="flex:1;border:none;outline:none;font-size:14px;font-family:'DM Sans',sans-serif;color:var(--ink);background:transparent;"
        />
        <button class="btn btn-accent" style="padding:10px 20px;font-size:14px;">Search</button>
      </div>
    </div>
  </div>

  <!-- Body: sidebar + job list -->
  <div style="max-width:1100px;margin:0 auto;padding:40px 48px 80px;display:grid;grid-template-columns:240px 1fr;gap:28px;align-items:start;">

    <!-- FILTERS SIDEBAR — mini-card style -->
    <aside style="position:sticky;top:80px;">
      <div class="mini-card" style="border-radius:var(--r-lg);">
        <div class="mini-card-title" style="font-size:11px;text-transform:uppercase;letter-spacing:.1em;margin-bottom:20px;color:var(--ink);">Filter Results</div>

        {#each filters as f}
          <div style="border-bottom:1px solid var(--border);padding-bottom:18px;margin-bottom:18px;">
            <button
              onclick={() => expandedSection = expandedSection === f.name ? null : f.name}
              style="display:flex;align-items:center;justify-content:space-between;width:100%;background:none;border:none;cursor:pointer;padding:0;font-size:13px;font-weight:600;color:var(--ink);font-family:'DM Sans',sans-serif;"
            >
              {f.name}
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" style="color:var(--ink-muted);transition:transform .2s;transform:{expandedSection===f.name ? 'rotate(180deg)' : 'none'}"><polyline points="6 9 12 15 18 9"/></svg>
            </button>

            {#if expandedSection === f.name || true}
              <div style="margin-top:12px;display:flex;flex-direction:column;gap:8px;">
                {#each f.options as opt}
                  <button
                    onclick={() => toggle(f.name, opt)}
                    style="display:flex;align-items:center;gap:9px;background:none;border:none;cursor:pointer;padding:0;text-align:left;font-family:'DM Sans',sans-serif;"
                  >
                    <div style="width:16px;height:16px;border-radius:4px;border:1.5px solid {activeFilters[f.name]?.includes(opt) ? 'var(--accent)' : 'var(--border-dark)'};background:{activeFilters[f.name]?.includes(opt) ? 'var(--accent)' : 'var(--white)'};display:flex;align-items:center;justify-content:center;flex-shrink:0;transition:all .15s;">
                      {#if activeFilters[f.name]?.includes(opt)}
                        <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3.5"><polyline points="20 6 9 17 4 12"/></svg>
                      {/if}
                    </div>
                    <span style="font-size:13px;font-weight:500;color:{activeFilters[f.name]?.includes(opt) ? 'var(--ink)' : 'var(--ink-soft)'};">{opt}</span>
                  </button>
                {/each}
              </div>
            {/if}
          </div>
        {/each}

        <button
          onclick={() => activeFilters = {}}
          class="btn btn-outline"
          style="width:100%;justify-content:center;font-size:12px;padding:8px 12px;margin-top:4px;">
          Clear All Filters
        </button>
      </div>
    </aside>

    <!-- JOB FEED — pipeline-card style -->
    <div>
      <!-- Results count -->
      <div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:20px;">
        <span style="font-size:13px;color:var(--ink-muted);font-weight:500;">{jobs.length} positions found</span>
        <div style="display:flex;gap:8px;align-items:center;">
          <span style="font-size:12px;color:var(--ink-muted);">Sort by:</span>
          <select style="font-size:13px;font-weight:500;color:var(--ink);border:1px solid var(--border);border-radius:var(--r-sm);padding:5px 10px;background:var(--white);font-family:'DM Sans',sans-serif;outline:none;cursor:pointer;">
            <option>Best Match</option>
            <option>Most Recent</option>
            <option>Salary High–Low</option>
          </select>
        </div>
      </div>

      <div style="display:flex;flex-direction:column;gap:12px;">
        {#each jobs as job}
          <div
            class="pipeline-card"
            style="padding:20px 24px;border-radius:var(--r-lg);display:flex;align-items:center;gap:20px;cursor:pointer;transition:box-shadow .2s,transform .2s;"
            onmouseenter={e => { (e.currentTarget as HTMLElement).style.transform='translateY(-2px)'; (e.currentTarget as HTMLElement).style.boxShadow='var(--shadow-md)'; }}
            onmouseleave={e => { (e.currentTarget as HTMLElement).style.transform='none'; (e.currentTarget as HTMLElement).style.boxShadow='none'; }}
          >
            <!-- Company avatar -->
            <div class="avatar" style="background:{job.color};width:48px;height:48px;font-size:15px;border-radius:14px;flex-shrink:0;">{job.initials}</div>

            <!-- Main info -->
            <div style="flex:1;min-width:0;">
              <div style="font-size:15px;font-weight:600;color:var(--ink);margin-bottom:4px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">{job.title}</div>
              <div style="display:flex;flex-wrap:wrap;align-items:center;gap:12px;font-size:12.5px;color:var(--ink-muted);margin-bottom:10px;">
                <span style="font-weight:600;color:var(--ink-soft);">{job.company}</span>
                <span style="display:flex;align-items:center;gap:4px;">
                  <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M21 10c0 7-9 13-9 13S3 17 3 10a9 9 0 1 1 18 0z"/><circle cx="12" cy="10" r="3"/></svg>
                  {job.location}
                </span>
                <span style="display:flex;align-items:center;gap:4px;">
                  <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>
                  {job.posted}
                </span>
              </div>
              <div style="display:flex;gap:8px;flex-wrap:wrap;">
                <span style="font-size:11.5px;font-weight:500;padding:3px 10px;background:var(--surface);border:1px solid var(--border);border-radius:100px;color:var(--ink-soft);">{job.type}</span>
                <span style="font-size:11.5px;font-weight:600;padding:3px 10px;background:#f0fdf4;border:1px solid rgba(16,185,129,.2);border-radius:100px;color:#16a34a;">{job.salary}</span>
              </div>
            </div>

            <!-- AI match + apply -->
            <div style="display:flex;flex-direction:column;align-items:flex-end;gap:12px;flex-shrink:0;">
              <span class="ai-match {matchLevel(job.match)}" style="font-size:12px;">AI {job.match}%</span>
              <button class="btn btn-primary" style="font-size:13px;padding:8px 16px;">
                Apply
                <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><line x1="5" y1="12" x2="19" y2="12"/><polyline points="12 5 19 12 12 19"/></svg>
              </button>
            </div>
          </div>
        {/each}
      </div>

      <!-- Load more -->
      <div style="text-align:center;margin-top:32px;">
        <button class="btn btn-outline btn-lg" style="font-size:14px;">
          Load more positions
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="6 9 12 15 18 9"/></svg>
        </button>
      </div>
    </div>
  </div>

  <!-- Footer -->
  <footer style="margin:0;border-top:1px solid var(--border);">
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
    div[style*="grid-template-columns:240px"] {
      grid-template-columns: 1fr !important;
      padding: 24px 20px 60px !important;
    }
    div[style*="padding:48px 48px"] {
      padding: 40px 20px 48px !important;
    }
    nav :global(.nav-links) { display: none; }
    aside { position: static !important; }
  }
</style>
