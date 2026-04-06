<script lang="ts">
  import '../landing.css';

  interface Candidate {
    id: number; name: string; role: string; stage: string;
    score: number; initials: string; color: string; date: string;
  }

  const stages = [
    { id: 'applied',   label: 'Applied',    color: 'var(--ink-muted)'  },
    { id: 'screening', label: 'Screening',  color: '#d97706'           },
    { id: 'interview', label: 'Interview',  color: 'var(--accent)'     },
    { id: 'offer',     label: 'Offer Sent', color: '#8b5cf6'           },
    { id: 'hired',     label: 'Hired',      color: '#10b981'           },
  ];

  let candidates = $state<Candidate[]>([
    { id:1, name:'Alex Torres',    role:'Senior Frontend Engineer',  stage:'interview', score:94, initials:'AT', color:'#6366f1', date:'2d ago' },
    { id:2, name:'Priya Sharma',   role:'Product Designer',         stage:'screening',  score:88, initials:'PS', color:'#ec4899', date:'3d ago' },
    { id:3, name:'Marcus Johnson', role:'Data Scientist',            stage:'applied',    score:76, initials:'MJ', color:'#f59e0b', date:'1d ago' },
    { id:4, name:'Sofia Reyes',    role:'Backend Engineer',          stage:'offer',      score:91, initials:'SR', color:'#0ea5e9', date:'5d ago' },
    { id:5, name:'James Kim',      role:'DevOps Engineer',           stage:'hired',      score:89, initials:'JK', color:'#10b981', date:'1w ago' },
    { id:6, name:'Lena Fischer',   role:'Growth Marketing Manager',  stage:'screening',  score:82, initials:'LF', color:'#8b5cf6', date:'2d ago' },
    { id:7, name:'Daniel Osei',    role:'Staff iOS Engineer',        stage:'applied',    score:95, initials:'DO', color:'#2563eb', date:'4h ago' },
    { id:8, name:'Yuki Tanaka',    role:'Security Engineer',         stage:'interview',  score:87, initials:'YT', color:'#ef4444', date:'1d ago' },
    { id:9, name:'Carlos Mendes',  role:'Senior Frontend Engineer',  stage:'hired',      score:90, initials:'CM', color:'#06b6d4', date:'2w ago' },
  ]);

  const activities = [
    { text: 'Alex Torres scheduled for Panel Interview',      time: '1h ago',  type: 'interview' },
    { text: 'Offer letter sent to Sofia Reyes ($165k)',       time: '3h ago',  type: 'offer'     },
    { text: 'AI shortlisted 12 candidates for DevOps role',   time: '5h ago',  type: 'ai'        },
    { text: 'James Kim accepted offer — Onboarding Apr 15',   time: '1d ago',  type: 'hired'     },
  ];

  const playbooks = [
    { label: 'Schedule Interviews',  href: '/ats/interviews'  },
    { label: 'Send Offer Letter',    href: '/ats/offers'      },
    { label: 'AI Resume Scan',       href: '/ats/resume-analysis' },
    { label: 'Bulk Email List',      href: '/ats/communication'   },
    { label: 'Post Referral Bonus',  href: '/ats/referrals'   },
  ];

  function forStage(id: string) { return candidates.filter(c => c.stage === id); }
  function matchLevel(n: number) { return n >= 90 ? 'high' : 'med'; }
</script>

<svelte:head>
  <title>Talent Acquisition — EmployPath</title>
</svelte:head>

<!-- Dark ink hero -->
<div style="background:var(--surface);padding:28px 32px 36px;position:relative;overflow:hidden;flex-shrink:0;border-bottom:1px solid var(--border);">
  <div style="position:absolute;top:-80px;right:-80px;width:320px;height:320px;background:radial-gradient(circle,rgba(37,99,235,.07) 0%,transparent 70%);pointer-events:none;"></div>
  <div style="position:relative;z-index:1;display:flex;align-items:flex-end;justify-content:space-between;flex-wrap:wrap;gap:12px;">
    <div>
      <span class="section-label" style="color:rgba(96,165,250,.9);display:block;margin-bottom:8px;">Talent Acquisition</span>
      <h1 style="font-family:'Instrument Serif',serif;font-size:clamp(20px,2.5vw,30px);color:var(--ink);line-height:1.1;letter-spacing:-.02em;">
        Hiring <em style="color:rgba(96,165,250,1);">Pipeline</em>
      </h1>
      <p style="font-size:12px;color:var(--ink-muted);margin-top:4px;">24 open positions · 1,248 candidates in pipeline</p>
    </div>
    <div style="display:flex;gap:8px;">
      <a href="/ats/jobs" class="btn btn-outline" style="border-color:var(--ink-muted);;color:var(--ink);;font-size:12px;padding:8px 14px;">Post Job</a>
      <a href="/ats/applications" class="btn btn-accent" style="font-size:12px;padding:8px 14px;">All Candidates</a>
    </div>
  </div>
</div>

<div style="padding:20px 32px 48px;overflow-y:auto;flex:1;">

  <!-- Kanban board -->
  <div style="margin-bottom:24px;">
    <div style="display:flex;gap:16px;overflow-x:auto;padding-bottom:8px;">
      {#each stages as stage}
        {@const cols = forStage(stage.id)}
        <div style="min-width:240px;flex-shrink:0;">
          <!-- Column header — pipeline-stage style -->
          <div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:10px;padding:0 4px;">
            <span style="font-size:10px;font-weight:700;text-transform:uppercase;letter-spacing:.1em;color:{stage.color};">{stage.label}</span>
            <span style="font-size:11px;font-weight:600;background:var(--surface);border:1px solid var(--border);border-radius:100px;padding:1px 8px;color:var(--ink-muted);">{cols.length}</span>
          </div>

          <!-- Cards -->
          <div style="display:flex;flex-direction:column;gap:8px;">
            {#each cols as c}
              <div
                class="pipeline-card"
                style="padding:14px 16px;border-radius:var(--r);cursor:pointer;"
                onmouseenter={e => { (e.currentTarget as HTMLElement).style.transform='translateY(-2px)'; (e.currentTarget as HTMLElement).style.boxShadow='var(--shadow-md)'; }}
                onmouseleave={e => { (e.currentTarget as HTMLElement).style.transform='none'; (e.currentTarget as HTMLElement).style.boxShadow='none'; }}
              >
                <div style="display:flex;align-items:center;gap:10px;margin-bottom:10px;">
                  <div class="avatar" style="background:{c.color};width:34px;height:34px;font-size:11px;">{c.initials}</div>
                  <div style="min-width:0;">
                    <div class="pipeline-card-name" style="font-size:13px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">{c.name}</div>
                    <div class="pipeline-card-role" style="font-size:11px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">{c.role}</div>
                  </div>
                </div>
                <div style="display:flex;align-items:center;justify-content:space-between;">
                  <span style="font-size:11px;color:var(--ink-muted);">{c.date}</span>
                  <span class="ai-match {matchLevel(c.score)}" style="font-size:10px;">AI {c.score}%</span>
                </div>
              </div>
            {/each}
            {#if cols.length === 0}
              <div style="border:1.5px dashed var(--border);border-radius:var(--r);padding:24px 12px;text-align:center;font-size:11px;color:var(--ink-muted);">No candidates</div>
            {/if}
          </div>
        </div>
      {/each}
    </div>
  </div>

  <!-- Bottom: Activity + Playbooks -->
  <div class="preview-row" style="gap:20px;">

    <!-- Recent Activity -->
    <div class="mini-card" style="border-radius:var(--r-lg);flex:2;">
      <div class="mini-card-title">Recent Activity</div>
      {#each activities as act}
        <div style="display:flex;align-items:flex-start;gap:12px;padding:11px 0;border-bottom:1px solid var(--border);cursor:pointer;"
          onmouseenter={e => (e.currentTarget as HTMLElement).style.background='var(--surface)'}
          onmouseleave={e => (e.currentTarget as HTMLElement).style.background='transparent'}
        >
          <div style="width:32px;height:32px;border-radius:10px;background:var(--surface);display:flex;align-items:center;justify-content:center;flex-shrink:0;">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="var(--accent)" stroke-width="2">
              {#if act.type === 'hired'}<polyline points="20 6 9 17 4 12"/>
              {:else if act.type === 'offer'}<path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/>
              {:else if act.type === 'ai'}<path d="M12 5a3 3 0 1 0-5.997.125 4 4 0 0 0-2.526 5.77 4 4 0 0 0 .556 6.588A4 4 0 1 0 12 18Z"/>
              {:else}<rect x="3" y="4" width="18" height="18" rx="2" ry="2"/><line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/>
              {/if}
            </svg>
          </div>
          <div style="flex:1;">
            <div style="font-size:13px;font-weight:500;color:var(--ink);">{act.text}</div>
            <div style="font-size:11px;color:var(--ink-muted);margin-top:2px;">{act.time}</div>
          </div>
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" style="color:var(--ink-muted);margin-top:2px;flex-shrink:0;"><polyline points="9 18 15 12 9 6"/></svg>
        </div>
      {/each}
    </div>

    <!-- Playbooks — dark ink mini-card -->
    <div style="flex:1;background:var(--surface);border-radius:var(--r-lg);padding:20px 22px;position:relative;overflow:hidden;">
      <div style="position:absolute;top:-60px;right:-60px;width:200px;height:200px;background:radial-gradient(circle,rgba(37,99,235,.07) 0%,transparent 70%);pointer-events:none;"></div>
      <div style="position:relative;z-index:1;">
        <div style="font-size:10px;font-weight:700;text-transform:uppercase;letter-spacing:.12em;color:var(--ink-soft);;margin-bottom:14px;">Playbooks</div>
        <div style="display:flex;flex-direction:column;gap:8px;">
          {#each playbooks as p}
            <a href={p.href} style="display:flex;align-items:center;justify-content:space-between;background:var(--surface);border:1px solid var(--border);border-radius:var(--r-sm);padding:11px 14px;font-size:13px;font-weight:500;color:var(--ink);text-decoration:none;transition:background .15s;"
              onmouseenter={e => (e.currentTarget as HTMLElement).style.background='rgba(255,255,255,.13)'}
              onmouseleave={e => (e.currentTarget as HTMLElement).style.background='rgba(255,255,255,.07)'}
            >
              {p.label}
              <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><polyline points="9 18 15 12 9 6"/></svg>
            </a>
          {/each}
        </div>
      </div>
    </div>
  </div>
</div>
