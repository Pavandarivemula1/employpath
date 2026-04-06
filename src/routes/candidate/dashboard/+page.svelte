<script lang="ts">
  import { Briefcase, CalendarDays, Bell } from 'lucide-svelte';

  const stages = ['Applied', 'Screening', 'Technical', 'HR Round', 'Offer', 'Hired'];

  const applications = [
    {
      role: 'Senior Frontend Engineer',
      company: 'EmployPath',
      applied: 'Mar 28, 2026',
      stage: 'HR Round',
      stageIdx: 3,
    },
  ];

  const notifications = [
    { text: 'Interview confirmed — April 8 at 11:00 AM IST', time: '2h ago', urgent: true },
    { text: 'Your application moved to HR Round', time: 'Yesterday', urgent: false },
    { text: 'Resume successfully parsed by our AI system', time: '2 days ago', urgent: false },
  ];
</script>

<svelte:head><title>My Applications — Candidate Portal</title></svelte:head>

<div style="background:var(--surface);padding:28px 32px 36px;position:relative;overflow:hidden;flex-shrink:0;border-bottom:1px solid var(--border);">
  <div style="position:absolute;top:-80px;right:-80px;width:300px;height:300px;background:radial-gradient(circle,rgba(217,119,6,.06) 0%,transparent 70%);pointer-events:none;"></div>
  <div style="position:relative;z-index:1;display:flex;align-items:center;gap:20px;flex-wrap:wrap;">
    <div style="width:56px;height:56px;border-radius:50%;background:var(--accent);color:white;display:flex;align-items:center;justify-content:center;font-size:20px;font-weight:700;flex-shrink:0;">A</div>
    <div>
      <span style="color:var(--accent);display:block;margin-bottom:4px;font-size:11px;font-weight:700;text-transform:uppercase;letter-spacing:.12em;">Candidate Portal</span>
      <h1 style="font-family:'Instrument Serif',serif;font-size:clamp(18px,2.5vw,28px);color:var(--ink);line-height:1.1;letter-spacing:-.02em;">
        Welcome back, <em style="color:var(--accent);">Alex Torres</em>
      </h1>
      <p style="font-size:12px;color:var(--ink-muted);margin-top:4px;">Applying for: Senior Frontend Engineer at EmployPath</p>
    </div>
  </div>
</div>

<div style="padding:20px 32px 48px;overflow-y:auto;flex:1;">
  <div style="display:grid;grid-template-columns:1fr 320px;gap:20px;">

    <div style="display:flex;flex-direction:column;gap:20px;">
      {#each applications as app}
        <div class="mini-card" style="border-radius:var(--r-lg);">
          <div style="display:flex;align-items:flex-start;gap:14px;margin-bottom:24px;">
            <div style="width:44px;height:44px;border-radius:10px;background:rgba(217,119,6,.08);color:var(--accent);display:flex;align-items:center;justify-content:center;">
              <Briefcase size={20}/>
            </div>
            <div>
              <div style="font-size:16px;font-weight:700;color:var(--ink);">{app.role}</div>
              <div style="font-size:12px;color:var(--ink-soft);margin-top:2px;">{app.company} · Applied {app.applied}</div>
            </div>
          </div>

          <!-- Pipeline tracker -->
          <div style="position:relative;padding:0 8px;">
            <div style="display:flex;justify-content:space-between;position:relative;z-index:1;">
              {#each stages as s, i}
                <div style="display:flex;flex-direction:column;align-items:center;gap:6px;flex:1;">
                  <div style="width:28px;height:28px;border-radius:50%;border:2px solid {i<=app.stageIdx?'var(--accent)':'var(--border)'};background:{i<app.stageIdx?'var(--accent)':i===app.stageIdx?'var(--accent)':'var(--white)'};display:flex;align-items:center;justify-content:center;position:relative;z-index:2;">
                    {#if i < app.stageIdx}
                      <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="white" stroke-width="3"><path d="M20 6L9 17l-5-5"/></svg>
                    {:else if i === app.stageIdx}
                      <div style="width:8px;height:8px;border-radius:50%;background:white;"></div>
                    {/if}
                  </div>
                  <div style="font-size:9px;font-weight:700;text-transform:uppercase;color:{i<=app.stageIdx?'var(--accent)':'var(--ink-muted)'};text-align:center;line-height:1.2;">{s}</div>
                </div>
              {/each}
            </div>
            <!-- Progress line -->
            <div style="position:absolute;top:14px;left:22px;right:22px;height:2px;background:var(--border);z-index:0;">
              <div style="height:100%;width:{(app.stageIdx/(stages.length-1))*100}%;background:var(--accent);transition:width .5s;"></div>
            </div>
          </div>

          <div style="margin-top:20px;padding:12px;background:#fffbeb;border:1px solid #fde68a;border-radius:var(--r-md);font-size:12.5px;color:#92400e;font-weight:600;display:flex;align-items:center;gap:8px;">
            <CalendarDays size={14}/> Next: HR Round Interview — April 8, 2026 at 11:00 AM IST with Sunita Rao
          </div>
        </div>
      {/each}
    </div>

    <div class="mini-card" style="border-radius:var(--r-lg);">
      <div class="mini-card-title"><Bell size={16}/> Updates & Notifications</div>
      <div style="display:flex;flex-direction:column;gap:8px;padding-top:8px;">
        {#each notifications as n}
          <div style="padding:12px;border-radius:var(--r-md);background:{n.urgent?'#fffbeb':'var(--white)'};border:1px solid {n.urgent?'#fde68a':'var(--border)'};">
            <div style="font-size:12.5px;font-weight:{n.urgent?'600':'500'};color:var(--ink);line-height:1.4;">{n.text}</div>
            <div style="font-size:10px;color:var(--ink-muted);margin-top:4px;">{n.time}</div>
          </div>
        {/each}
      </div>
    </div>
  </div>
</div>
