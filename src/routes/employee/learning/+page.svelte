<script lang="ts">
  import { GraduationCap, CheckCircle2, PlayCircle, Clock } from 'lucide-svelte';

  const courses = [
    { title: 'Advanced System Design', assigned: true, progress: 60, type: 'Video Course' },
    { title: 'AWS Solutions Architect', assigned: false, progress: 0, type: 'Certification' },
    { title: 'Effective Communication for Engineers', assigned: true, progress: 100, type: 'Interactive' },
  ];

  const certs = [
    { name: 'AWS Developer Associate', date: 'Jan 2026', status: 'Valid' },
    { name: 'Kubernetes Fundamentals', date: 'Aug 2025', status: 'Valid' },
  ];
</script>

<svelte:head><title>Learning & Growth — Employee</title></svelte:head>

<div style="background:var(--surface);padding:28px 32px 36px;position:relative;overflow:hidden;flex-shrink:0;border-bottom:1px solid var(--border);">
  <div style="position:relative;z-index:1;">
    <span style="color:var(--accent);display:block;margin-bottom:8px;font-size:11px;font-weight:700;text-transform:uppercase;letter-spacing:.12em;">Skill Development</span>
    <h1 style="font-family:'Instrument Serif',serif;font-size:clamp(20px,2.5vw,30px);color:var(--ink);line-height:1.1;letter-spacing:-.02em;">
      Learning & <em style="color:var(--accent);">Growth</em>
    </h1>
    <p style="font-size:12px;color:var(--ink-muted);margin-top:4px;">Your assigned courses, learning progress, and earned certifications</p>
  </div>
</div>

<div style="padding:20px 32px 48px;overflow-y:auto;flex:1;">
  <div style="display:flex;flex-direction:column;gap:20px;">

    <div class="mini-card" style="border-radius:var(--r-lg);">
      <div class="mini-card-title"><GraduationCap size={16}/> My Courses</div>
      <div style="display:flex;flex-direction:column;gap:16px;padding-top:8px;">
        {#each courses as c}
          <div style="padding:16px;background:var(--white);border:1px solid var(--border);border-radius:var(--r-md);display:flex;align-items:center;gap:16px;">
            <div style="width:44px;height:44px;border-radius:10px;background:{c.progress===100?'#dcfce7':'rgba(2,132,199,.08)'};color:{c.progress===100?'#16a34a':'var(--accent)'};display:flex;align-items:center;justify-content:center;flex-shrink:0;">
              {#if c.progress === 100} <CheckCircle2 size={20}/> {:else} <PlayCircle size={20}/> {/if}
            </div>
            <div style="flex:1;min-width:0;">
              <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:6px;">
                <div style="font-size:13px;font-weight:700;color:var(--ink);">{c.title}</div>
                <span style="font-size:10px;font-weight:600;color:var(--ink-muted);background:var(--surface);padding:2px 6px;border-radius:4px;">{c.type}</span>
              </div>
              {#if c.progress < 100}
                <div style="height:5px;background:var(--surface);border-radius:4px;overflow:hidden;">
                  <div style="height:100%;width:{c.progress}%;background:var(--accent);border-radius:4px;"></div>
                </div>
                <div style="font-size:10px;color:var(--ink-muted);margin-top:4px;display:flex;align-items:center;gap:4px;"><Clock size={10}/> {c.assigned?c.progress+'% Complete':'Not Started'}</div>
              {:else}
                <div style="font-size:11px;font-weight:700;color:#16a34a;">✓ Completed</div>
              {/if}
            </div>
          </div>
        {/each}
      </div>
    </div>

    <div class="mini-card" style="border-radius:var(--r-lg);">
      <div class="mini-card-title">My Certifications</div>
      <div style="display:flex;gap:14px;flex-wrap:wrap;padding-top:8px;">
        {#each certs as c}
          <div style="padding:14px 20px;background:#f0fdf4;border:1px solid #bbf7d0;border-radius:var(--r-md);">
            <div style="font-size:13px;font-weight:700;color:#15803d;">{c.name}</div>
            <div style="font-size:11px;color:#16a34a;margin-top:4px;">Issued: {c.date} · {c.status}</div>
          </div>
        {/each}
      </div>
    </div>

  </div>
</div>
