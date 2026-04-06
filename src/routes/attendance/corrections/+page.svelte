<script lang="ts">
  import { ShieldAlert, CheckCircle2, XCircle, Clock8 } from 'lucide-svelte';

  const requests = [
    { employee: 'Priya Sharma', date: 'Apr 26, 2026', type: 'Missed Check-out', old: '--', proposed: '06:00 PM', reason: 'Mobile app crashed', status: 'Pending Review' },
    { employee: 'Marcus Johnson', date: 'Apr 25, 2026', type: 'Forgot to end break', old: '2h 15m (break)', proposed: '1h 00m (break)', reason: 'Returned to desk but forgot to punch', status: 'Pending Review' },
    { employee: 'Lena Fischer', date: 'Apr 24, 2026', type: 'Missed Check-in', old: '--', proposed: '09:00 AM', reason: 'Badge scanner error at lobby', status: 'Approved' },
  ];
</script>

<svelte:head><title>Attendance Corrections — EmployPath</title></svelte:head>

<div style="background:var(--surface);padding:28px 32px 36px;position:relative;overflow:hidden;flex-shrink:0;border-bottom:1px solid var(--border);">
  <div style="position:relative;z-index:1;display:flex;align-items:flex-end;justify-content:space-between;flex-wrap:wrap;gap:12px;">
    <div>
      <span style="color:var(--accent);display:block;margin-bottom:8px;font-size:11px;font-weight:700;text-transform:uppercase;letter-spacing:.12em;">Timesheet Appeals</span>
      <h1 style="font-family:'Instrument Serif',serif;font-size:clamp(20px,2.5vw,30px);color:var(--ink);line-height:1.1;letter-spacing:-.02em;">
        Attendance <em style="color:var(--accent);">Corrections</em>
      </h1>
      <p style="font-size:12px;color:var(--ink-muted);margin-top:4px;">Review workflows for missed punches and miscalculated working hours</p>
    </div>
  </div>
</div>

<div style="padding:20px 32px 48px;overflow-y:auto;flex:1;">
  <div class="mini-card" style="border-radius:var(--r-lg);">
    <div class="mini-card-title">Pending Adjudication Queue</div>
    
    <div style="display:flex;flex-direction:column;gap:16px;">
      {#each requests as r}
        <div style="border:1px solid var(--border);border-radius:var(--r-md);background:var(--white);padding:20px;">
          <div style="display:flex;justify-content:space-between;align-items:flex-start;margin-bottom:16px;">
            <div style="display:flex;align-items:center;gap:12px;">
              <div style="width:40px;height:40px;border-radius:50%;background:var(--surface);display:flex;align-items:center;justify-content:center;color:var(--ink-soft);font-weight:700;">{r.employee.split(' ').map(n=>n[0]).join('')}</div>
              <div>
                <div style="font-size:14px;font-weight:600;color:var(--ink);">{r.employee}</div>
                <div style="font-size:11.5px;color:var(--ink-muted);margin-top:2px;">{r.date} • <span style="font-weight:600;color:var(--ink-soft);">{r.type}</span></div>
              </div>
            </div>
            {#if r.status === 'Approved'}
              <span style="display:inline-flex;align-items:center;gap:4px;font-size:11px;font-weight:600;color:#16a34a;background:#dcfce7;padding:4px 10px;border-radius:100px;"><CheckCircle2 size={12}/> Approved</span>
            {:else}
              <div style="display:flex;gap:8px;">
                <button class="btn btn-outline" style="border-color:#fecaca;color:#ef4444;font-size:11px;padding:6px 12px;"><XCircle size={14}/> Deny</button>
                <button class="btn btn-accent" style="font-size:11px;padding:6px 12px;"><CheckCircle2 size={14}/> Approve</button>
              </div>
            {/if}
          </div>

          <div style="background:var(--surface);border-radius:var(--r-sm);padding:14px;display:flex;gap:24px;">
            <div>
              <div style="font-size:10.5px;text-transform:uppercase;font-weight:700;color:var(--ink-muted);margin-bottom:4px;">Original Value</div>
              <div style="font-size:13px;font-weight:600;color:var(--ink-soft);">{r.old}</div>
            </div>
            <div>
              <div style="font-size:10.5px;text-transform:uppercase;font-weight:700;color:var(--ink-muted);margin-bottom:4px;">Proposed Value</div>
              <div style="font-size:13px;font-weight:600;color:var(--accent);display:flex;align-items:center;gap:4px;"><Clock8 size={14}/> {r.proposed}</div>
            </div>
            <div style="flex:1;">
              <div style="font-size:10.5px;text-transform:uppercase;font-weight:700;color:var(--ink-muted);margin-bottom:4px;">Employee Justification</div>
              <div style="font-size:12px;color:var(--ink-soft);font-style:italic;">"{r.reason}"</div>
            </div>
          </div>
        </div>
      {/each}
    </div>

  </div>
</div>
