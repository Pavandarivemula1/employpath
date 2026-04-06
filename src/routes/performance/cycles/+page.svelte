<script lang="ts">
  import { CalendarClock, Play, Pause, FileCheck2 } from 'lucide-svelte';

  const cycles = [
    { name: 'H1 2026 Performance Review', state: 'Active Phase', end: 'June 30, 2026', completion: 42 },
    { name: 'Q4 2025 Retrospective', state: 'Closed & Locked', end: 'Dec 31, 2025', completion: 100 },
    { name: 'H2 2025 Calibration', state: 'Closed & Locked', end: 'Dec 31, 2025', completion: 98 },
  ];
</script>

<svelte:head><title>Review Cycles — EmployPath</title></svelte:head>

<div style="background:var(--surface);padding:28px 32px 36px;position:relative;overflow:hidden;flex-shrink:0;border-bottom:1px solid var(--border);">
  <div style="position:relative;z-index:1;display:flex;align-items:flex-end;justify-content:space-between;flex-wrap:wrap;gap:12px;">
    <div>
      <span style="color:var(--accent);display:block;margin-bottom:8px;font-size:11px;font-weight:700;text-transform:uppercase;letter-spacing:.12em;">Entity Administration</span>
      <h1 style="font-family:'Instrument Serif',serif;font-size:clamp(20px,2.5vw,30px);color:var(--ink);line-height:1.1;letter-spacing:-.02em;">
        Review <em style="color:var(--accent);">Cycles</em>
      </h1>
      <p style="font-size:12px;color:var(--ink-muted);margin-top:4px;">Define, trigger, and shut down global company-wide evaluation periods</p>
    </div>
    <div style="display:flex;gap:8px;">
      <button class="btn btn-accent" style="font-size:12px;padding:8px 14px;"><Play size={14}/> Initiate New Cycle</button>
    </div>
  </div>
</div>

<div style="padding:20px 32px 48px;overflow-y:auto;flex:1;">
  <div class="mini-card" style="border-radius:var(--r-lg);">
    <div class="mini-card-title">Registered Cycles Master List</div>
    <div style="display:grid;grid-template-columns:repeat(auto-fit, minmax(300px, 1fr));gap:20px;">
      {#each cycles as c}
        <div style="padding:20px;border:1px solid var(--border);border-radius:var(--r-md);background:var(--white);display:flex;flex-direction:column;">
          <div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:16px;">
            <div style="display:flex;align-items:center;gap:12px;">
              <div style="width:40px;height:40px;background:rgba(139,92,246,.1);color:var(--accent);border-radius:10px;display:flex;align-items:center;justify-content:center;"><CalendarClock size={20}/></div>
              <div>
                <div style="font-size:14px;font-weight:700;color:var(--ink);">{c.name}</div>
                <div style="font-size:11px;font-weight:600;color:{c.state.includes('Active')?'#16a34a':'var(--ink-soft)'};text-transform:uppercase;margin-top:4px;">{c.state}</div>
              </div>
            </div>
          </div>
          
          <div style="flex:1;background:var(--surface);border:1px solid var(--border);border-radius:var(--r-sm);padding:14px;margin-bottom:16px;">
            <div style="display:flex;justify-content:space-between;font-size:12px;margin-bottom:6px;font-weight:600;">
              <span style="color:var(--ink-soft);">Firmwide Completion Rate</span>
              <span style="color:var(--ink);">{c.completion}%</span>
            </div>
            <div style="height:6px;background:var(--white);border-radius:10px;border:1px solid var(--border);overflow:hidden;">
              <div style="height:100%;background:{c.completion===100?'#22c55e':c.state.includes('Active')?'var(--accent)':'#9ca3af'};width:{c.completion}%;"></div>
            </div>
            <div style="font-size:11px;color:var(--ink-muted);margin-top:8px;">End Date Logic Cutoff: <span style="font-weight:600;color:var(--ink);">{c.end}</span></div>
          </div>

          <div style="display:flex;justify-content:space-between;">
            <button class="btn btn-outline" style="font-size:11.5px;padding:6px 12px;"><FileCheck2 size={14}/> Reporting Matrix</button>
            {#if c.state.includes('Active')}
              <button class="btn btn-outline" style="font-size:11.5px;padding:6px 12px;color:#ef4444;border-color:#fecaca;"><Pause size={14}/> Force Close</button>
            {/if}
          </div>
        </div>
      {/each}
    </div>
  </div>
</div>
