<script lang="ts">
  import { AlertTriangle, MessageCircle, FilePenLine, Clock8 } from 'lucide-svelte';

  const pips = [
    { target: 'Unknown Engineer', manager: 'Sarah Jenkins', start: 'May 01, 2026', duration: '60 Days', status: 'Active Evaluation' },
  ];
</script>

<svelte:head><title>Improvement Plans — EmployPath</title></svelte:head>

<div style="background:var(--surface);padding:28px 32px 36px;position:relative;overflow:hidden;flex-shrink:0;border-bottom:1px solid var(--border);">
  <div style="position:relative;z-index:1;display:flex;align-items:flex-end;justify-content:space-between;flex-wrap:wrap;gap:12px;">
    <div>
      <span style="color:var(--accent);display:block;margin-bottom:8px;font-size:11px;font-weight:700;text-transform:uppercase;letter-spacing:.12em;">Correction Workflows</span>
      <h1 style="font-family:'Instrument Serif',serif;font-size:clamp(20px,2.5vw,30px);color:var(--ink);line-height:1.1;letter-spacing:-.02em;">
        Improvement <em style="color:var(--accent);">Plans (PIP)</em>
      </h1>
      <p style="font-size:12px;color:var(--ink-muted);margin-top:4px;">Manage sensitive corrective action workflows mapping employee retention tracking</p>
    </div>
    <div style="display:flex;gap:8px;">
      <button class="btn btn-outline" style="border-color:#fecaca;color:#ef4444;font-size:12px;padding:8px 14px;"><AlertTriangle size={14}/> Initiate PIP</button>
    </div>
  </div>
</div>

<div style="padding:20px 32px 48px;overflow-y:auto;flex:1;">
  <div class="mini-card" style="border-radius:var(--r-lg);">
    <div class="mini-card-title">Live Corrective Action Monitoring (Confidential)</div>
    
    <div style="display:flex;flex-direction:column;gap:16px;">
      {#each pips as p}
        <div style="padding:24px;border:1px solid #fecaca;border-radius:var(--r-md);background:#fef2f2;position:relative;">
          <div style="display:flex;justify-content:space-between;align-items:flex-start;margin-bottom:20px;">
            <div style="display:flex;align-items:center;gap:12px;">
              <div style="width:40px;height:40px;background:var(--white);border:1px solid #fca5a5;border-radius:8px;display:flex;align-items:center;justify-content:center;color:#ef4444;"><AlertTriangle size={20}/></div>
              <div>
                <div style="font-size:11px;font-weight:700;color:#ef4444;text-transform:uppercase;">Identified At-Risk Record</div>
                <div style="font-size:15px;font-weight:700;color:#991b1b;margin-top:2px;">[REDACTED for HR Privacy]</div>
              </div>
            </div>
            <div style="font-size:11.5px;font-weight:600;color:#b91c1c;background:#fee2e2;padding:6px 12px;border-radius:100px;border:1px solid #fca5a5;">
              {p.status}
            </div>
          </div>

          <div style="display:grid;grid-template-columns:1fr 1fr;gap:16px;background:var(--white);border-radius:var(--r-sm);padding:16px;margin-bottom:20px;border:1px solid #fca5a5;">
            <div>
              <div style="font-size:10px;font-weight:700;color:#b91c1c;text-transform:uppercase;">Managing Architect</div>
              <div style="font-size:13px;font-weight:700;color:#991b1b;margin-top:2px;">{p.manager}</div>
            </div>
            <div>
              <div style="font-size:10px;font-weight:700;color:#b91c1c;text-transform:uppercase;">Probationary Timer</div>
              <div style="font-size:13px;font-weight:700;color:#991b1b;margin-top:2px;display:flex;align-items:center;gap:6px;"><Clock8 size={14}/> {p.start} <span style="font-weight:500;">({p.duration})</span></div>
            </div>
          </div>

          <div style="display:flex;gap:12px;">
            <button class="btn btn-outline" style="border-color:#fca5a5;color:#b91c1c;font-size:12px;flex:1;justify-content:center;background:var(--white);"><FilePenLine size={14}/> Define Recovery Criteria</button>
            <button class="btn btn-outline" style="border-color:#fca5a5;color:#b91c1c;font-size:12px;flex:1;justify-content:center;background:var(--white);"><MessageCircle size={14}/> Log 1-on-1 Feedback</button>
          </div>
        </div>
      {/each}
    </div>
  </div>
</div>
