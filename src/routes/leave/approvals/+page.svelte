<script lang="ts">
  import { CheckCircle2, XCircle, AlertTriangle, AlertCircle, Edit3 } from 'lucide-svelte';

  const requests = [
    { employee: 'Alex Torres', dates: 'May 10 - May 14 (5 Days)', type: 'Annual Leave', overlap: true, status: 'Pending' },
    { employee: 'Lena Fischer', dates: 'May 12 (1 Day)', type: 'Sick Leave', overlap: true, status: 'Pending' },
    { employee: 'David Kim', dates: 'May 20 - May 22 (3 Days)', type: 'Casual Leave', overlap: false, status: 'Pending' },
  ];
</script>

<svelte:head><title>Leave Approvals — EmployPath</title></svelte:head>

<div style="background:var(--surface);padding:28px 32px 36px;position:relative;overflow:hidden;flex-shrink:0;border-bottom:1px solid var(--border);">
  <div style="position:relative;z-index:1;display:flex;align-items:flex-end;justify-content:space-between;flex-wrap:wrap;gap:12px;">
    <div>
      <span style="color:var(--accent);display:block;margin-bottom:8px;font-size:11px;font-weight:700;text-transform:uppercase;letter-spacing:.12em;">Manager Hub</span>
      <h1 style="font-family:'Instrument Serif',serif;font-size:clamp(20px,2.5vw,30px);color:var(--ink);line-height:1.1;letter-spacing:-.02em;">
        Leave <em style="color:var(--accent);">Approvals</em>
      </h1>
      <p style="font-size:12px;color:var(--ink-muted);margin-top:4px;">Review direct report requests and resolve overlap warnings</p>
    </div>
    <div style="display:flex;gap:8px;">
      <button class="btn btn-outline" style="font-size:12px;padding:8px 14px;"><CheckCircle2 size={14}/> Bulk Approve All</button>
    </div>
  </div>
</div>

<div style="padding:20px 32px 48px;overflow-y:auto;flex:1;">
  <div class="mini-card" style="border-radius:var(--r-lg);">
    <div class="mini-card-title">Pending Authorization Queue</div>
    
    <div style="display:flex;flex-direction:column;gap:16px;">
      {#each requests as r}
        <div style="border:1px solid {r.overlap?'#fde68a':'var(--border)'};border-radius:var(--r-md);background:var(--white);padding:20px;box-shadow:{r.overlap?'0 0 0 2px rgba(245,158,11,.15)':'none'};">
          <div style="display:flex;justify-content:space-between;align-items:flex-start;margin-bottom:16px;">
            <div style="display:flex;align-items:center;gap:12px;">
              <div style="width:40px;height:40px;border-radius:50%;background:rgba(99,102,241,.1);color:var(--accent);display:flex;align-items:center;justify-content:center;font-weight:700;">{r.employee.split(' ').map(n=>n[0]).join('')}</div>
              <div>
                <div style="font-size:14px;font-weight:600;color:var(--ink);">{r.employee} <span style="font-size:12px;font-weight:500;color:var(--ink-soft);margin-left:4px;">— {r.type}</span></div>
                <div style="font-size:12px;font-weight:600;color:var(--ink);margin-top:4px;">{r.dates}</div>
              </div>
            </div>
            <div style="display:flex;gap:8px;">
              <button class="btn btn-outline" style="border-color:#fecaca;color:#ef4444;font-size:11px;padding:6px 12px;"><XCircle size={14}/> Reject</button>
              <button class="btn btn-accent" style="font-size:11px;padding:6px 12px;"><CheckCircle2 size={14}/> Approve</button>
            </div>
          </div>

          {#if r.overlap}
            <div style="background:#fffbeb;border:1px solid #fde68a;border-radius:var(--r-sm);padding:12px;display:flex;align-items:flex-start;gap:10px;margin-bottom:16px;">
              <AlertTriangle size={16} style="color:#d97706;margin-top:2px;"/>
              <div>
                <div style="font-size:12px;font-weight:700;color:#92400e;">Schedule Conflict Detected</div>
                <div style="font-size:11px;color:#b45309;margin-top:2px;">This request overlaps with 2 other approved leaves in the Engineering department during May 10 - May 14.</div>
              </div>
            </div>
          {/if}

          <div style="display:flex;gap:8px;">
            <input type="text" placeholder="Add optional manager comment before adjudicating..." style="flex:1;padding:8px 12px;border-radius:var(--r-sm);border:1px solid var(--border);background:var(--surface);font-size:12px;outline:none;font-family:inherit;"/>
            <button class="btn btn-ghost" style="padding:8px;" title="Save Comment"><Edit3 size={14}/></button>
          </div>
        </div>
      {/each}
    </div>

  </div>
</div>
