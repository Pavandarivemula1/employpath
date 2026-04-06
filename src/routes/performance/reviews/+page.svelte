<script lang="ts">
  import { ActivitySquare, CheckCircle, Edit3, MessageSquare } from 'lucide-svelte';

  const reviews = [
    { target: 'Alex Torres', type: 'Manager Evaluation', status: 'Draft Saved', due: 'May 10', completed: false },
    { target: 'Self Assessment', type: 'Self Evaluation', status: 'Submitted', due: 'May 10', completed: true },
    { target: 'Priya Sharma', type: 'Peer 360 Review', status: 'Pending Action', due: 'May 12', completed: false },
  ];
</script>

<svelte:head><title>Performance Reviews — EmployPath</title></svelte:head>

<div style="background:var(--surface);padding:28px 32px 36px;position:relative;overflow:hidden;flex-shrink:0;border-bottom:1px solid var(--border);">
  <div style="position:relative;z-index:1;display:flex;align-items:flex-end;justify-content:space-between;flex-wrap:wrap;gap:12px;">
    <div>
      <span style="color:var(--accent);display:block;margin-bottom:8px;font-size:11px;font-weight:700;text-transform:uppercase;letter-spacing:.12em;">My Tasks</span>
      <h1 style="font-family:'Instrument Serif',serif;font-size:clamp(20px,2.5vw,30px);color:var(--ink);line-height:1.1;letter-spacing:-.02em;">
        Pending <em style="color:var(--accent);">Reviews</em>
      </h1>
      <p style="font-size:12px;color:var(--ink-muted);margin-top:4px;">Execute required self-assessments and direct-report scoring forms</p>
    </div>
  </div>
</div>

<div style="padding:20px 32px 48px;overflow-y:auto;flex:1;">
  <div class="mini-card" style="border-radius:var(--r-lg);">
    <div class="mini-card-title">Action Items (H1 2026 Cycle)</div>
    
    <div style="display:flex;flex-direction:column;gap:16px;">
      {#each reviews as r}
        <div style="padding:20px;border:1px solid var(--border);border-radius:var(--r-md);background:var(--white);display:flex;align-items:center;justify-content:space-between;opacity:{r.completed?'.6':'1'};">
          <div style="display:flex;align-items:center;gap:16px;">
            <div style="width:40px;height:40px;border-radius:10px;background:var(--surface);border:1px solid var(--border);color:{r.completed?'#16a34a':'var(--ink-soft)'};display:flex;align-items:center;justify-content:center;">
              {#if r.completed} <CheckCircle size={20}/> {:else} <ActivitySquare size={20}/> {/if}
            </div>
            <div>
              <div style="font-size:11px;font-weight:700;color:var(--accent);text-transform:uppercase;letter-spacing:.05em;">{r.type}</div>
              <div style="font-size:15px;font-weight:600;color:var(--ink);margin-top:4px;">Target: {r.target}</div>
            </div>
          </div>
          
          <div style="display:flex;align-items:center;gap:24px;">
            <div style="text-align:right;">
              <div style="font-size:11px;color:var(--ink-soft);font-weight:600;text-transform:uppercase;">Deadline</div>
              <div style="font-size:13px;font-weight:600;color:var(--ink);margin-top:2px;">{r.due}</div>
            </div>
            <div style="text-align:right;width:120px;">
              <div style="font-size:11px;color:var(--ink-soft);font-weight:600;text-transform:uppercase;">Status</div>
              <div style="font-size:12px;font-weight:600;color:{r.completed?'#16a34a':'var(--ink)'};margin-top:2px;">{r.status}</div>
            </div>
            {#if !r.completed}
              <button class="btn btn-accent" style="padding:8px 14px;font-size:12px;"><Edit3 size={14}/> Execute Form</button>
            {:else}
              <button class="btn btn-outline" style="padding:8px 14px;font-size:12px;"><MessageSquare size={14}/> View Signed Copy</button>
            {/if}
          </div>
        </div>
      {/each}
    </div>

  </div>
</div>
