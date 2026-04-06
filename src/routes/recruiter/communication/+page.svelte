<script lang="ts">
  import { MessageSquare, Reply, Send, Bell } from 'lucide-svelte';

  const threads = [
    { name: 'Alex Torres', role: 'Sr. Frontend Engineer', stage: 'Offer', last: '2h ago', unread: true },
    { name: 'Priya Nair', role: 'Product Manager', stage: 'HR Interview', last: '4h ago', unread: true },
    { name: 'James Wu', role: 'DevOps Engineer', stage: 'Technical Interview', last: 'Yesterday', unread: false },
    { name: 'Sarah Chen', role: 'Data Scientist', stage: 'Screening', last: 'Yesterday', unread: false },
  ];
</script>

<svelte:head><title>Candidate Comms — Recruiter</title></svelte:head>

<div style="background:var(--surface);padding:28px 32px 36px;position:relative;overflow:hidden;flex-shrink:0;border-bottom:1px solid var(--border);">
  <div style="position:relative;z-index:1;display:flex;align-items:flex-end;justify-content:space-between;flex-wrap:wrap;gap:12px;">
    <div>
      <span style="color:var(--accent);display:block;margin-bottom:8px;font-size:11px;font-weight:700;text-transform:uppercase;letter-spacing:.12em;">Candidate Engagement</span>
      <h1 style="font-family:'Instrument Serif',serif;font-size:clamp(20px,2.5vw,30px);color:var(--ink);line-height:1.1;letter-spacing:-.02em;">
        Candidate <em style="color:var(--accent);">Communication</em>
      </h1>
      <p style="font-size:12px;color:var(--ink-muted);margin-top:4px;">Message candidates, collect interview feedback, and generate offer letters — all in one inbox</p>
    </div>
    <button class="btn btn-accent" style="font-size:12px;padding:8px 14px;">
      <Send size={14}/> New Message
    </button>
  </div>
</div>

<div style="padding:20px 32px 48px;overflow-y:auto;flex:1;">
  <div style="display:grid;grid-template-columns:1fr 320px;gap:20px;align-items:start;">

    <div class="mini-card" style="border-radius:var(--r-lg);">
      <div class="mini-card-title"><MessageSquare size={16}/> Message Threads</div>
      <div style="display:flex;flex-direction:column;gap:2px;padding-top:8px;">
        {#each threads as t}
          <div style="display:flex;align-items:center;gap:14px;padding:14px;border-radius:var(--r-md);background:{t.unread?'rgba(124,58,237,.04)':'transparent'};border:1px solid {t.unread?'#e9d5ff':'transparent'};cursor:pointer;transition:background .15s;">
            <div style="width:40px;height:40px;border-radius:50%;background:var(--accent);color:white;display:flex;align-items:center;justify-content:center;font-weight:700;font-size:14px;flex-shrink:0;">
              {t.name.charAt(0)}
            </div>
            <div style="flex:1;min-width:0;">
              <div style="display:flex;align-items:center;justify-content:space-between;">
                <div style="font-size:13px;font-weight:{t.unread?'700':'600'};color:var(--ink);">{t.name}</div>
                <div style="font-size:10px;color:var(--ink-muted);">{t.last}</div>
              </div>
              <div style="font-size:11.5px;color:var(--ink-soft);margin-top:2px;">{t.role} — <span style="font-weight:600;color:var(--accent);">{t.stage}</span></div>
            </div>
            {#if t.unread}
              <div style="width:8px;height:8px;border-radius:50%;background:var(--accent);flex-shrink:0;"></div>
            {/if}
          </div>
        {/each}
      </div>
    </div>

    <div style="display:flex;flex-direction:column;gap:16px;">
      <div class="mini-card" style="border-radius:var(--r-lg);">
        <div class="mini-card-title"><Reply size={16}/> Quick Templates</div>
        <div style="display:flex;flex-direction:column;gap:10px;padding-top:8px;">
          {#each ['Interview Invitation', 'Application Received', 'Offer Letter', 'Regret Notice'] as t}
            <button class="btn btn-outline" style="width:100%;justify-content:flex-start;font-size:12px;background:var(--white);">{t}</button>
          {/each}
        </div>
      </div>

      <div class="mini-card" style="border-radius:var(--r-lg);background:#faf5ff;border-color:#e9d5ff;">
        <div class="mini-card-title" style="color:#7c3aed;border-bottom:1px solid #e9d5ff;"><Bell size={14}/> Pending Feedback</div>
        <div style="font-size:12.5px;color:#6d28d9;line-height:1.5;padding-top:12px;">
          <strong>3 Hiring Managers</strong> have not yet submitted interview scorecards for this week's panels.
        </div>
        <button class="btn btn-outline" style="width:100%;justify-content:center;font-size:12px;margin-top:12px;border-color:#c4b5fd;color:#7c3aed;background:white;">Send Reminder</button>
      </div>
    </div>

  </div>
</div>
