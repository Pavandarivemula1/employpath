<script lang="ts">
  import { RefreshCw, Play, Pause, FastForward } from 'lucide-svelte';

  const automations = [
    { title: 'Global Headcount Sync to SCIM User Store', interval: 'Every 5 Minutes', target: 'Azure AD', status: 'Running' },
    { title: 'Deduce Missing Timesheet Approvals', interval: 'Daily @ 5PM EST', target: 'Slack API', status: 'Running' },
    { title: 'Export Settled Payroll Log', interval: 'Bi-Weekly Friday', target: 'QuickBooks Ledger', status: 'Paused' },
  ];
</script>

<svelte:head><title>Data Sync & Automation — EmployPath</title></svelte:head>

<div style="background:var(--surface);padding:28px 32px 36px;position:relative;overflow:hidden;flex-shrink:0;border-bottom:1px solid var(--border);">
  <div style="position:relative;z-index:1;display:flex;align-items:flex-end;justify-content:space-between;flex-wrap:wrap;gap:12px;">
    <div>
      <span style="color:var(--accent);display:block;margin-bottom:8px;font-size:11px;font-weight:700;text-transform:uppercase;letter-spacing:.12em;">Cron Chronology</span>
      <h1 style="font-family:'Instrument Serif',serif;font-size:clamp(20px,2.5vw,30px);color:var(--ink);line-height:1.1;letter-spacing:-.02em;">
        Data Sync <em style="color:var(--accent);">Automation</em>
      </h1>
      <p style="font-size:12px;color:var(--ink-muted);margin-top:4px;">Orchestrate automated massive data push/pull requests firing chronologically at tight intervals</p>
    </div>
    <div style="display:flex;gap:8px;">
      <button class="btn btn-accent" style="font-size:12px;padding:8px 14px;"><FastForward size={14}/> Force All Syncs Now</button>
    </div>
  </div>
</div>

<div style="padding:20px 32px 48px;overflow-y:auto;flex:1;">
  <div class="mini-card" style="border-radius:var(--r-lg);">
    <div class="mini-card-title"><RefreshCw size={16}/> Active Automation Pipelines</div>
    
    <div style="display:flex;flex-direction:column;gap:16px;">
      {#each automations as a}
        <div style="padding:20px;border:1px solid {a.status === 'Running'?'var(--border)':'#fecaca'};border-radius:var(--r-md);background:{a.status === 'Running'?'var(--white)':'#fef2f2'};display:flex;align-items:center;justify-content:space-between;">
          <div style="display:flex;align-items:flex-start;gap:16px;">
            <div style="width:40px;height:40px;border-radius:10px;background:var(--surface);color:{a.status === 'Running'?'var(--accent)':'#ef4444'};border:1px solid var(--border);display:flex;align-items:center;justify-content:center;margin-top:4px;">
              {#if a.status === 'Running'} <RefreshCw size={18}/> {:else} <Pause size={18}/> {/if}
            </div>
            <div>
              <div style="font-size:15px;font-weight:700;color:var(--ink);">{a.title}</div>
              <div style="font-size:12px;font-weight:600;color:var(--ink-soft);margin-top:6px;">Target Vector: <span style="color:var(--ink);">{a.target}</span></div>
            </div>
          </div>
          
          <div style="display:flex;align-items:center;gap:32px;">
            <div style="text-align:right;">
               <div style="font-size:10px;color:var(--ink-muted);font-weight:700;text-transform:uppercase;">Looping Interval</div>
               <div style="font-size:13px;font-weight:700;color:var(--ink);margin-top:2px;">{a.interval}</div>
            </div>
            <div style="display:flex;gap:8px;">
               {#if a.status === 'Running'}
                 <button class="btn btn-outline" style="padding:8px;font-size:11px;background:white;"><Pause size={14}/></button>
               {:else}
                 <button class="btn btn-outline" style="padding:8px;font-size:11px;background:white;color:var(--accent);border-color:var(--accent);"><Play size={14}/></button>
               {/if}
            </div>
          </div>
        </div>
      {/each}
    </div>

  </div>
</div>
