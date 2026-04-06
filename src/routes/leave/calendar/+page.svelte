<script lang="ts">
  import { Filter, Search, CalendarDays, MousePointerClick } from 'lucide-svelte';

  const days = ['Mon, May 10', 'Tue, May 11', 'Wed, May 12', 'Thu, May 13', 'Fri, May 14'];
  const teamLogs = [
    { name: 'Sarah Jenkins', role: 'Engineering', span: [true, true, true, false, false], type: 'Annual' },
    { name: 'Marcus Johnson', role: 'Design', span: [false, true, true, true, true], type: 'Sick' },
    { name: 'Alex Torres', role: 'Engineering', span: [true, false, false, false, false], type: 'Personal' }
  ];
</script>

<svelte:head><title>Team Leave Calendar — EmployPath</title></svelte:head>

<div style="background:var(--surface);padding:28px 32px 36px;position:relative;overflow:hidden;flex-shrink:0;border-bottom:1px solid var(--border);">
  <div style="position:relative;z-index:1;display:flex;align-items:flex-end;justify-content:space-between;flex-wrap:wrap;gap:12px;">
    <div>
      <span style="color:var(--accent);display:block;margin-bottom:8px;font-size:11px;font-weight:700;text-transform:uppercase;letter-spacing:.12em;">Manager Hub</span>
      <h1 style="font-family:'Instrument Serif',serif;font-size:clamp(20px,2.5vw,30px);color:var(--ink);line-height:1.1;letter-spacing:-.02em;">
        Team Leave <em style="color:var(--accent);">Calendar</em>
      </h1>
      <p style="font-size:12px;color:var(--ink-muted);margin-top:4px;">Visualize overlapping schedules and ensure consistent workforce availability</p>
    </div>
    <div style="display:flex;gap:8px;">
      <button class="btn btn-outline" style="font-size:12px;padding:8px 14px;"><CalendarDays size={14}/> Sync to Google Calendar</button>
    </div>
  </div>
</div>

<div style="padding:20px 32px 48px;overflow-y:auto;flex:1;">
  <div style="display:flex;gap:10px;margin-bottom:20px;align-items:center;">
    <div style="position:relative;flex:1;max-width:320px;">
      <Search style="position:absolute;left:10px;top:50%;transform:translateY(-50%);color:var(--ink-muted);" size={14}/>
      <input placeholder="Search employees..." style="width:100%;padding:9px 12px 9px 32px;background:var(--white);border:1px solid var(--border);border-radius:var(--r-sm);font-size:12.5px;color:var(--ink);font-family:'DM Sans',sans-serif;outline:none;"/>
    </div>
    <select style="padding:9px 12px;background:var(--white);border:1px solid var(--border);border-radius:var(--r-sm);font-size:12px;color:var(--ink-soft);font-family:inherit;outline:none;">
      <option value="">All Departments</option>
      <option value="eng">Engineering</option>
    </select>
  </div>

  <div class="preview-card" style="border-radius:var(--r-lg);overflow:hidden;padding:0;background:var(--white);">
    <div style="display:grid;grid-template-columns:180px repeat(5, 1fr);border-bottom:1px solid var(--border);background:var(--surface);">
      <div style="padding:16px;font-size:11px;font-weight:700;color:var(--ink-muted);text-transform:uppercase;border-right:1px solid var(--border);">Employee</div>
      {#each days as d}
        <div style="padding:16px;font-size:11px;font-weight:700;color:var(--ink);text-align:center;border-right:1px solid var(--border);">{d}</div>
      {/each}
    </div>

    {#each teamLogs as t}
      <div style="display:grid;grid-template-columns:180px repeat(5, 1fr);border-bottom:1px solid var(--border);">
        <div style="padding:16px;border-right:1px solid var(--border);display:flex;flex-direction:column;justify-content:center;">
          <div style="font-size:13px;font-weight:600;color:var(--ink);">{t.name}</div>
          <div style="font-size:11px;color:var(--ink-soft);margin-top:2px;">{t.role}</div>
        </div>
        {#each t.span as s}
          <div style="padding:8px;border-right:1px solid var(--border);display:flex;align-items:center;justify-content:center;position:relative;">
            {#if s}
              <div style="position:absolute;left:0;right:0;height:32px;background:{t.type==='Annual'?'rgba(99,102,241,.15)':t.type==='Sick'?'rgba(239,68,68,.15)':'rgba(245,158,11,.15)'};border-radius:4px;margin:0 4px;border:1px solid {t.type==='Annual'?'#c7d2fe':t.type==='Sick'?'#fecaca':'#fde68a'};display:flex;align-items:center;justify-content:center;">
                <span style="font-size:10px;font-weight:700;color:{t.type==='Annual'?'#4f46e5':t.type==='Sick'?'#dc2626':'#d97706'};">{t.type}</span>
              </div>
            {/if}
          </div>
        {/each}
      </div>
    {/each}
  </div>

</div>
