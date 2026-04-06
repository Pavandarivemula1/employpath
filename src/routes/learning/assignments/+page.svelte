<script lang="ts">
  import { ClipboardList, Users, Activity, PlaySquare } from 'lucide-svelte';

  const assignments = [
    { target: 'Q3 Product Sales Enablement', group: 'Sales North America', deadline: 'Sep 30, 2026', total: 110, done: 42 },
    { target: 'ISO-27001 Engineering Protocols', group: 'All R&D Engineers', deadline: 'Oct 15, 2026', total: 420, done: 12 },
  ];
</script>

<svelte:head><title>Training Assignments — EmployPath</title></svelte:head>

<div style="background:var(--surface);padding:28px 32px 36px;position:relative;overflow:hidden;flex-shrink:0;border-bottom:1px solid var(--border);">
  <div style="position:relative;z-index:1;display:flex;align-items:flex-end;justify-content:space-between;flex-wrap:wrap;gap:12px;">
    <div>
      <span style="color:var(--accent);display:block;margin-bottom:8px;font-size:11px;font-weight:700;text-transform:uppercase;letter-spacing:.12em;">Directed Mandates</span>
      <h1 style="font-family:'Instrument Serif',serif;font-size:clamp(20px,2.5vw,30px);color:var(--ink);line-height:1.1;letter-spacing:-.02em;">
        Training <em style="color:var(--accent);">Assignments</em>
      </h1>
      <p style="font-size:12px;color:var(--ink-muted);margin-top:4px;">Force particular programs to isolated departments governed by explicit deadline engines</p>
    </div>
    <div style="display:flex;gap:8px;">
      <button class="btn btn-accent" style="font-size:12px;padding:8px 14px;"><ClipboardList size={14}/> Execute New Assignment</button>
    </div>
  </div>
</div>

<div style="padding:20px 32px 48px;overflow-y:auto;flex:1;">
  <div class="mini-card" style="border-radius:var(--r-lg);">
    <div class="mini-card-title">Live Group Assignment Tracking</div>
    
    <div style="display:flex;flex-direction:column;gap:16px;">
      {#each assignments as a}
        <div style="padding:20px;border:1px solid var(--border);border-radius:var(--r-md);background:var(--white);display:flex;align-items:center;justify-content:space-between;">
          <div style="width:300px;">
            <div style="font-size:15px;font-weight:700;color:var(--ink);">{a.target}</div>
            <div style="display:flex;align-items:center;gap:6px;font-size:11.5px;color:var(--ink-soft);font-weight:600;margin-top:4px;"><Users size={12}/> Assigned to: <strong style="color:var(--ink);">{a.group}</strong></div>
            <div style="font-size:11px;color:#d97706;background:#fffbeb;padding:2px 6px;border-radius:4px;border:1px solid #fde68a;display:inline-flex;margin-top:8px;">Deadline: {a.deadline}</div>
          </div>
          
          <div style="flex:1;margin:0 32px;">
            <div style="display:flex;justify-content:space-between;font-size:11px;font-weight:700;color:var(--ink-soft);margin-bottom:6px;text-transform:uppercase;">
              <span>{a.done} Completed</span>
              <span>{a.total - a.done} Pending</span>
            </div>
            <div style="height:8px;background:var(--surface);border:1px solid var(--border);border-radius:10px;overflow:hidden;">
              <div style="height:100%;width:{(a.done/a.total)*100}%;background:var(--accent);"></div>
            </div>
            <div style="text-align:right;font-size:11.5px;font-weight:700;color:var(--ink);margin-top:4px;">{Math.round((a.done/a.total)*100)}% Execution Rate</div>
          </div>

          <div style="display:flex;gap:8px;">
            <button class="btn btn-outline" style="font-size:11px;padding:6px 12px;"><Activity size={14}/> Ping Pending Users</button>
          </div>
        </div>
      {/each}
    </div>

  </div>
</div>
