<script lang="ts">
  import { FileClock, UserCircle, MessageSquare, XCircle, Edit } from 'lucide-svelte';

  const requests = [
    { type: 'Casual Leave', dates: 'May 10 - May 12', duration: '3 Days', status: 'Pending Approval', manager: 'Sarah Jenkins' },
    { type: 'Sick Leave', dates: 'Mar 14', duration: '1 Day', status: 'Approved', comments: 'Take rest, log tracked.', manager: 'Sarah Jenkins' },
    { type: 'Casual Leave', dates: 'Feb 02', duration: '1 Day', status: 'Rejected', comments: 'Release deadline overlaps.', manager: 'Sarah Jenkins' },
  ];
</script>

<svelte:head><title>My Leave Requests — EmployPath</title></svelte:head>

<div style="background:var(--surface);padding:28px 32px 36px;position:relative;overflow:hidden;flex-shrink:0;border-bottom:1px solid var(--border);">
  <div style="position:relative;z-index:1;display:flex;align-items:flex-end;justify-content:space-between;flex-wrap:wrap;gap:12px;">
    <div>
      <span style="color:var(--accent);display:block;margin-bottom:8px;font-size:11px;font-weight:700;text-transform:uppercase;letter-spacing:.12em;">Self Service</span>
      <h1 style="font-family:'Instrument Serif',serif;font-size:clamp(20px,2.5vw,30px);color:var(--ink);line-height:1.1;letter-spacing:-.02em;">
        My <em style="color:var(--accent);">Requests</em>
      </h1>
      <p style="font-size:12px;color:var(--ink-muted);margin-top:4px;">Track pending applications, approvals, and manager feedback logs</p>
    </div>
  </div>
</div>

<div style="padding:20px 32px 48px;overflow-y:auto;flex:1;">
  <div class="mini-card" style="border-radius:var(--r-lg);">
    <div class="mini-card-title">Leave History & Outstanding Tracking</div>
    
    <div style="display:flex;flex-direction:column;gap:16px;">
      {#each requests as r}
        <div style="padding:20px;border:1px solid var(--border);border-radius:var(--r-md);background:var(--white);">
          <div style="display:flex;justify-content:space-between;align-items:flex-start;margin-bottom:16px;">
            <div style="display:flex;align-items:center;gap:16px;">
              <div style="width:40px;height:40px;border-radius:10px;background:var(--surface);border:1px solid var(--border);display:flex;align-items:center;justify-content:center;color:var(--ink-soft);"><FileClock size={20}/></div>
              <div>
                <div style="font-size:14px;font-weight:600;color:var(--ink);">{r.type} <span style="font-weight:400;color:var(--ink-soft);font-size:13px;margin-left:4px;">({r.duration})</span></div>
                <div style="font-size:11.5px;font-weight:600;color:var(--ink);margin-top:4px;">{r.dates}</div>
              </div>
            </div>
            <div style="text-align:right;">
              <span style="display:inline-block;padding:4px 10px;border-radius:100px;font-size:11px;font-weight:600;
                  background:{r.status==='Approved'?'#dcfce7':r.status==='Pending Approval'?'#fef3c7':'#fee2e2'};
                  color:{r.status==='Approved'?'#16a34a':r.status==='Pending Approval'?'#d97706':'#ef4444'};">
                  {r.status}
              </span>
              {#if r.status === 'Pending Approval'}
                <div style="display:flex;gap:4px;margin-top:8px;justify-content:flex-end;">
                  <button class="btn btn-ghost" style="padding:4px;color:var(--ink-muted);"><Edit size={14}/></button>
                  <button class="btn btn-ghost" style="padding:4px;color:#ef4444;"><XCircle size={14}/></button>
                </div>
              {/if}
            </div>
          </div>
          <div style="background:var(--surface);padding:12px 14px;border-radius:var(--r-sm);display:flex;align-items:flex-start;gap:12px;">
            <UserCircle size={16} style="color:var(--ink-muted);margin-top:2px;"/>
            <div>
              <div style="font-size:11px;font-weight:600;color:var(--ink-muted);margin-bottom:2px;">Reviewed by {r.manager}</div>
              <div style="font-size:12px;color:var(--ink-soft);font-style:{r.comments?'italic':'normal'};">{r.comments || 'Awaiting manager response...'}</div>
            </div>
          </div>
        </div>
      {/each}
    </div>

  </div>
</div>
