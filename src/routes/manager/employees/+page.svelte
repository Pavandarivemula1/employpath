<script lang="ts">
  import { ClipboardList, Star, MessageCircle, Plus } from 'lucide-svelte';

  const tasks = [
    { assignee: 'James Wu', task: 'Deploy staging environment v2.4', due: 'Today', done: false },
    { assignee: 'Priya Nair', task: 'Complete Q1 API audit documentation', due: 'Apr 8', done: true },
    { assignee: 'Tom Reyes', task: 'Fix rate limiter edge case #2291', due: 'Apr 9', done: false },
  ];
</script>

<svelte:head><title>Employee Management — Manager</title></svelte:head>

<div style="background:var(--surface);padding:28px 32px 36px;position:relative;overflow:hidden;flex-shrink:0;border-bottom:1px solid var(--border);">
  <div style="position:relative;z-index:1;display:flex;align-items:flex-end;justify-content:space-between;flex-wrap:wrap;gap:12px;">
    <div>
      <span style="color:var(--accent);display:block;margin-bottom:8px;font-size:11px;font-weight:700;text-transform:uppercase;letter-spacing:.12em;">Growth & Guidance</span>
      <h1 style="font-family:'Instrument Serif',serif;font-size:clamp(20px,2.5vw,30px);color:var(--ink);line-height:1.1;letter-spacing:-.02em;">
        Employee <em style="color:var(--accent);">Management</em>
      </h1>
      <p style="font-size:12px;color:var(--ink-muted);margin-top:4px;">Assign tasks, run performance reviews, and provide structured 1:1 feedback to your team</p>
    </div>
    <button class="btn btn-accent" style="font-size:12px;padding:8px 14px;"><Plus size={14}/> Assign New Task</button>
  </div>
</div>

<div style="padding:20px 32px 48px;overflow-y:auto;flex:1;">
  <div style="display:grid;grid-template-columns:1fr 320px;gap:20px;align-items:start;">

    <div class="mini-card" style="border-radius:var(--r-lg);">
      <div class="mini-card-title"><ClipboardList size={16}/> Active Task Assignments</div>
      <div style="display:flex;flex-direction:column;gap:10px;padding-top:8px;">
        {#each tasks as t}
          <div style="display:flex;align-items:center;gap:14px;padding:14px;border-radius:var(--r-md);background:{t.done?'var(--surface)':'var(--white)'};border:1px solid var(--border);opacity:{t.done?.65:1};">
            <input type="checkbox" checked={t.done} style="accent-color:var(--accent);flex-shrink:0;"/>
            <div style="flex:1;">
              <div style="font-size:13px;font-weight:600;color:var(--ink);text-decoration:{t.done?'line-through':'none'};">{t.task}</div>
              <div style="font-size:11px;color:var(--ink-soft);margin-top:2px;">→ <strong>{t.assignee}</strong> — Due: {t.due}</div>
            </div>
          </div>
        {/each}
      </div>
    </div>

    <div style="display:flex;flex-direction:column;gap:16px;">
      <a href="/performance/reviews" style="display:flex;flex-direction:column;gap:12px;padding:20px;background:var(--white);border:1px solid var(--border);border-radius:var(--r-md);text-decoration:none;" class="hover-card">
        <div style="color:var(--accent);"><Star size={20}/></div>
        <div style="font-size:14px;font-weight:700;color:var(--ink);">Performance Reviews</div>
        <div style="font-size:12px;color:var(--ink-soft);">2 reviews pending submission for Q2 cycle.</div>
        <div style="font-size:11.5px;font-weight:700;color:var(--accent);">Start Reviews →</div>
      </a>

      <a href="/performance/feedback" style="display:flex;flex-direction:column;gap:12px;padding:20px;background:var(--white);border:1px solid var(--border);border-radius:var(--r-md);text-decoration:none;" class="hover-card">
        <div style="color:var(--accent);"><MessageCircle size={20}/></div>
        <div style="font-size:14px;font-weight:700;color:var(--ink);">1:1 Feedback Sessions</div>
        <div style="font-size:12px;color:var(--ink-soft);">Schedule structured, private 1:1 sessions with each team member.</div>
        <div style="font-size:11.5px;font-weight:700;color:var(--accent);">Open Feedback →</div>
      </a>
    </div>

  </div>
</div>
